export type WalletOwnerType = 'user' | 'business';
export type WalletStatus = 'active' | 'frozen' | 'closed';
export type WalletTransactionType = 'top_up' | 'payment' | 'refund' | 'transfer_in' | 'transfer_out' | 'subscription' | 'donation' | 'tip' | 'payout';
export type WalletTransactionStatus = 'pending' | 'authorized' | 'completed' | 'failed' | 'reversed';
export type PaymentMethodKind = 'card' | 'mpesa' | 'paypal' | 'bank_account' | 'wallet_balance';
export type SubscriptionStatus = 'active' | 'paused' | 'cancelled' | 'expired';

export interface Wallet {
  readonly walletId: string;
  readonly ownerType: WalletOwnerType;
  readonly ownerId: string;
  readonly currency: string;
  readonly balanceMinorUnits: number;
  readonly status: WalletStatus;
  readonly custody: 'none' | 'provider_authorized';
}

export interface OpenWalletInput {
  readonly ownerType: WalletOwnerType;
  readonly ownerId: string;
  readonly currency: string;
  readonly custody?: 'none' | 'provider_authorized';
}

export interface WalletTransaction {
  readonly transactionId: string;
  readonly walletId: string;
  readonly type: WalletTransactionType;
  readonly amountMinorUnits: number;
  readonly currency: string;
  readonly category: string;
  readonly reference: string;
  readonly status: WalletTransactionStatus;
  readonly createdAt: string;
  readonly settledAt?: string;
  readonly reversalOfTransactionId?: string;
}

export interface PaymentMethod {
  readonly paymentMethodId: string;
  readonly ownerId: string;
  readonly kind: PaymentMethodKind;
  readonly providerReference?: string;
  readonly last4?: string;
  readonly expiry?: string;
  readonly isDefault?: boolean;
  readonly status: 'active' | 'suspended' | 'removed';
}

export interface Receipt {
  readonly receiptId: string;
  readonly transactionId: string;
  readonly format: 'pdf';
  readonly status: 'pending' | 'available' | 'blocked';
  readonly documentReference?: string;
}

export interface Subscription {
  readonly subscriptionId: string;
  readonly walletId: string;
  readonly userId: string;
  readonly businessId: string;
  readonly planId: string;
  readonly category: string;
  readonly reference: string;
  readonly amountMinorUnits: number;
  readonly currency: string;
  readonly status: SubscriptionStatus;
  readonly nextChargeAt: string;
  readonly nextBillingAt: string;
  readonly createdAt: string;
}

export interface PaymentRequest {
  readonly requestId: string;
  readonly walletId: string;
  readonly category: string;
  readonly reference: string;
  readonly amountMinorUnits: number;
  readonly currency: string;
  readonly paymentMethodId: string;
}

export interface RefundRequest {
  readonly transactionId: string;
  readonly amountMinorUnits: number;
  readonly currency: string;
  readonly reference: string;
}

export interface PayoutRequest {
  readonly walletId: string;
  readonly amountMinorUnits: number;
  readonly currency: string;
  readonly destination: string;
  readonly reference: string;
}

export interface PaymentProviderAdapter {
  authorize(request: PaymentRequest): Promise<{ status: 'authorized' | 'unconfigured' | 'declined'; providerReference?: string }>;
  charge(request: PaymentRequest): Promise<{ status: 'charged' | 'unconfigured' | 'declined'; providerReference?: string }>;
  refund(request: RefundRequest): Promise<{ status: 'refunded' | 'unconfigured' | 'failed'; providerReference?: string }>;
  payout(request: PayoutRequest): Promise<{ status: 'paid' | 'unconfigured' | 'failed'; providerReference?: string }>;
  verify(input: { readonly providerReference: string }): Promise<{ status: 'verified' | 'unconfigured' | 'failed' }>;
}

export class UnconfiguredPaymentProviderAdapter implements PaymentProviderAdapter {
  async authorize(_request: PaymentRequest): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }

  async charge(_request: PaymentRequest): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }

  async refund(_request: RefundRequest): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }

  async payout(_request: PayoutRequest): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }

  async verify(_input: { readonly providerReference: string }): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
}

export class SharedWalletStore {
  private readonly wallets = new Map<string, Wallet>();
  private readonly transactions = new Map<string, WalletTransaction>();
  private readonly paymentMethods = new Map<string, PaymentMethod>();
  private readonly receipts = new Map<string, Receipt>();
  private readonly subscriptions = new Map<string, Subscription>();
  private readonly appliedRequests = new Set<string>();
  private readonly appliedIdempotencyKeys = new Set<string>();

  openWallet(input: OpenWalletInput, walletId = crypto.randomUUID(), _now = new Date().toISOString()): Wallet {
    // The default is a domain-neutral ledger record, not custody or an approved spendable account.
    if (!input.ownerId.trim() || !input.currency.trim()) {
      throw new TypeError('Wallet owner and currency are required');
    }
    if ([...this.wallets.values()].some((wallet) => wallet.ownerType === input.ownerType && wallet.ownerId === input.ownerId && wallet.currency === input.currency.toUpperCase())) {
      throw new TypeError('One wallet already exists for this owner and currency');
    }
    const wallet: Wallet = Object.freeze({
      walletId,
      ownerType: input.ownerType,
      ownerId: input.ownerId,
      currency: input.currency.toUpperCase(),
      balanceMinorUnits: 0,
      status: 'active',
      custody: input.custody ?? 'none',
    });
    this.wallets.set(walletId, wallet);
    return wallet;
  }

  getWallet(walletId: string): Wallet | undefined {
    return this.wallets.get(walletId);
  }

  listWalletsForOwner(ownerId: string): readonly Wallet[] {
    return Object.freeze([...this.wallets.values()].filter((wallet) => wallet.ownerId === ownerId));
  }

  getWalletForOwner(ownerType: WalletOwnerType, ownerId: string, requesterId: string): Wallet | undefined {
    if (ownerId !== requesterId) throw new TypeError('Unauthorized wallet owner');
    return [...this.wallets.values()].find((wallet) => wallet.ownerType === ownerType && wallet.ownerId === ownerId);
  }

  topUp(ownerId: string, amountMinorUnits: number, methodReference: string, reference: string, idempotencyKey: string): WalletTransaction {
    if (!methodReference.trim() || !idempotencyKey.trim()) throw new TypeError('Payment method and idempotency key are required');
    if (this.appliedIdempotencyKeys.has(idempotencyKey)) throw new TypeError('Wallet idempotency key replay is rejected');
    const wallet = [...this.wallets.values()].find((item) => item.ownerType === 'user' && item.ownerId === ownerId);
    if (!wallet) throw new TypeError('Unknown or unauthorized wallet owner');
    const transaction = this.recordTransaction({ walletId: wallet.walletId, type: 'top_up', amountMinorUnits, currency: wallet.currency, category: 'wallet', reference, status: 'completed' });
    this.appliedIdempotencyKeys.add(idempotencyKey);
    return transaction;
  }

  pay(ownerId: string, amountMinorUnits: number, methodReference: string, category: string, reference: string, idempotencyKey: string): WalletTransaction {
    if (!methodReference.trim() || !idempotencyKey.trim()) throw new TypeError('Payment method and idempotency key are required');
    if (this.appliedIdempotencyKeys.has(idempotencyKey)) throw new TypeError('Wallet idempotency key replay is rejected');
    const wallet = [...this.wallets.values()].find((item) => item.ownerType === 'user' && item.ownerId === ownerId);
    if (!wallet) throw new TypeError('Unknown or unauthorized wallet owner');
    const transaction = this.recordTransaction({ walletId: wallet.walletId, type: 'payment', amountMinorUnits, currency: wallet.currency, category, reference, status: 'completed' });
    this.appliedIdempotencyKeys.add(idempotencyKey);
    return transaction;
  }

  refund(transactionId: string, requesterId: string, reason: string): WalletTransaction {
    const original = this.transactions.get(transactionId);
    if (!original) throw new TypeError('Unknown transaction');
    const wallet = this.wallets.get(original.walletId);
    if (!wallet || wallet.ownerId !== requesterId) throw new TypeError('Unauthorized wallet refund');
    if (!reason.trim()) throw new TypeError('Refund reason is required');
    return this.recordTransaction({ walletId: wallet.walletId, type: 'refund', amountMinorUnits: original.amountMinorUnits, currency: original.currency, category: original.category, reference: `refund:${transactionId}`, status: 'completed', reversalOfTransactionId: transactionId });
  }

  payout(businessId: string, amountMinorUnits: number, methodReference: string, reference: string, idempotencyKey: string): WalletTransaction {
    if (!methodReference.trim() || !idempotencyKey.trim()) throw new TypeError('Payout method and idempotency key are required');
    if (this.appliedIdempotencyKeys.has(idempotencyKey)) throw new TypeError('Wallet idempotency key replay is rejected');
    const wallet = [...this.wallets.values()].find((item) => item.ownerType === 'business' && item.ownerId === businessId);
    if (!wallet) throw new TypeError('Unknown or unauthorized business wallet');
    const transaction = this.recordTransaction({ walletId: wallet.walletId, type: 'payout', amountMinorUnits, currency: wallet.currency, category: 'business', reference, status: 'completed' });
    this.appliedIdempotencyKeys.add(idempotencyKey);
    return transaction;
  }

  generateReceipt(transactionId: string): Receipt | undefined {
    return this.getReceipt(transactionId);
  }

  reconcileTransactions(actorRole: string, providerConfirmations: readonly { readonly transactionId: string; readonly providerStatus: 'pending' | 'completed' | 'failed' | 'reversed' }[]) {
    if (actorRole !== 'Super Admin') throw new TypeError('Unauthorized reconciliation role');
    const mismatches = providerConfirmations.flatMap((confirmation) => {
      const transaction = this.transactions.get(confirmation.transactionId);
      if (!transaction || transaction.status !== confirmation.providerStatus) {
        return [{ transactionId: confirmation.transactionId, localStatus: transaction?.status ?? 'missing', providerStatus: confirmation.providerStatus }];
      }
      return [];
    });
    return Object.freeze({ reconciledAt: new Date().toISOString(), mismatches: Object.freeze(mismatches) });
  }

  addPaymentMethod(input: Omit<PaymentMethod, 'paymentMethodId' | 'status'>, paymentMethodId = crypto.randomUUID()): PaymentMethod {
    if (!input.ownerId.trim()) {
      throw new TypeError('Payment method owner is required');
    }
    const method: PaymentMethod = Object.freeze({ ...input, paymentMethodId, status: 'active' });
    this.paymentMethods.set(paymentMethodId, method);
    return method;
  }

  getPaymentMethod(paymentMethodId: string): PaymentMethod | undefined {
    return this.paymentMethods.get(paymentMethodId);
  }

  listPaymentMethods(ownerId: string, requesterId: string): readonly PaymentMethod[] {
    if (ownerId !== requesterId) throw new TypeError('Unauthorized payment method owner');
    return Object.freeze([...this.paymentMethods.values()].filter((method) => method.ownerId === ownerId && method.status !== 'removed'));
  }

  removePaymentMethod(paymentMethodId: string, requesterId: string): PaymentMethod {
    const current = this.paymentMethods.get(paymentMethodId);
    if (!current || current.ownerId !== requesterId) throw new TypeError('Unknown or unauthorized payment method');
    const removed = Object.freeze({ ...current, status: 'removed' as const });
    this.paymentMethods.set(paymentMethodId, removed);
    return removed;
  }

  recordTransaction(input: Omit<WalletTransaction, 'transactionId' | 'createdAt'>, transactionId = crypto.randomUUID(), now = new Date().toISOString(), nowDate = new Date(now)): WalletTransaction {
    if (this.appliedRequests.has(input.reference)) {
      throw new TypeError('Payment reference replay is rejected');
    }
    if (!Number.isSafeInteger(input.amountMinorUnits) || input.amountMinorUnits <= 0) {
      throw new TypeError('Transaction amount must be a positive integer in minor units');
    }
    if (!input.category.trim() || !input.reference.trim()) {
      throw new TypeError('Transaction category and reference are required');
    }
    const wallet = this.wallets.get(input.walletId);
    if (!wallet || wallet.status !== 'active') {
      throw new TypeError('Unknown or inactive wallet');
    }
    if (wallet.currency !== input.currency.toUpperCase()) {
      throw new TypeError('Transaction currency must match wallet currency');
    }
    if (input.status === 'completed' && (input.type === 'payment' || input.type === 'payout')) {
      const available = wallet.balanceMinorUnits;
      if (available < input.amountMinorUnits) {
        throw new TypeError('Insufficient wallet balance');
      }
      this.wallets.set(wallet.walletId, Object.freeze({ ...wallet, balanceMinorUnits: available - input.amountMinorUnits }));
    }
    if (input.status === 'completed' && (input.type === 'top_up' || input.type === 'refund')) {
      this.wallets.set(wallet.walletId, Object.freeze({ ...wallet, balanceMinorUnits: wallet.balanceMinorUnits + input.amountMinorUnits }));
    }
    const transaction: WalletTransaction = Object.freeze({
      ...input,
      transactionId,
      currency: input.currency.toUpperCase(),
      createdAt: now,
      ...(input.status === 'completed' ? { settledAt: now } : {}),
    });
    this.transactions.set(transactionId, transaction);
    this.appliedRequests.add(input.reference);
    if (input.status === 'completed') {
      this.receipts.set(transactionId, Object.freeze({
        receiptId: crypto.randomUUID(),
        transactionId,
        format: 'pdf',
        status: 'blocked',
      }));
    }
    return transaction;
  }

  getTransaction(transactionId: string): WalletTransaction | undefined {
    return this.transactions.get(transactionId);
  }

  listTransactions(walletId: string, category?: string): readonly WalletTransaction[] {
    return Object.freeze([...this.transactions.values()].filter((transaction) => transaction.walletId === walletId && (!category || transaction.category === category)));
  }

  getReceipt(transactionId: string): Receipt | undefined {
    return this.receipts.get(transactionId);
  }

  createSubscription(input: Omit<Subscription, 'subscriptionId'>, subscriptionId = crypto.randomUUID()): Subscription {
    const wallet = this.wallets.get(input.walletId);
    if (!wallet || wallet.status !== 'active') {
      throw new TypeError('Unknown or inactive wallet');
    }
    if (!input.category.trim() || !input.reference.trim() || !Number.isSafeInteger(input.amountMinorUnits) || input.amountMinorUnits <= 0) {
      throw new TypeError('Subscription fields and positive amount are required');
    }
    if (wallet.currency !== input.currency.toUpperCase()) {
      throw new TypeError('Subscription currency must match wallet currency');
    }
    const subscription: Subscription = Object.freeze({ ...input, subscriptionId, currency: input.currency.toUpperCase() });
    this.subscriptions.set(subscriptionId, subscription);
    return subscription;
  }

  getSubscription(subscriptionId: string): Subscription | undefined {
    return this.subscriptions.get(subscriptionId);
  }

  listSubscriptions(walletId: string): readonly Subscription[] {
    return Object.freeze([...this.subscriptions.values()].filter((subscription) => subscription.walletId === walletId));
  }
}

