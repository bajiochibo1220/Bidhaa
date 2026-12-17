export interface HandoffLink {
  readonly handoffId?: string;
  readonly institutionId: string;
  readonly businessId?: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly url: string;
  readonly category: string;
  readonly disclaimerRequired: boolean;
  readonly openedInNewTab: boolean;
  readonly active: boolean;
  readonly order: number;
  readonly createdAt?: string;
}

export function getHandoffInstitutionTypes(): Readonly<Record<'university' | 'hospital' | 'bank' | 'hotel' | 'airline' | 'government' | 'retail', readonly string[]>> {
  return Object.freeze({
    university: Object.freeze(['Student Portal', 'E-Learning', 'Library', 'Examination Portal', 'Fee Payment', 'Results', 'Hostel Booking', 'Transcript', 'Alumni', 'Email']),
    hospital: Object.freeze(['Patient Portal', 'Book Appointment', 'Lab Results', 'Insurance Claims', 'Telehealth', 'Health Records', 'Prescription Refill']),
    bank: Object.freeze(['Online Banking', 'Mobile Banking', 'Register', 'Loan Application', 'Card Application', 'Report Lost Card', 'Branch Locator', 'ATM Locator']),
    hotel: Object.freeze(['Book Room', 'Manage Booking', 'Check-In Online', 'Loyalty', 'Restaurant', 'Spa']),
    airline: Object.freeze(['Book Flight', 'Manage Booking', 'Check-In', 'Baggage', 'Loyalty', 'Flight Status']),
    government: Object.freeze(['eCitizen', 'Tax Filing', 'License Renewal', 'Applications']),
    retail: Object.freeze(['Shop Online', 'Track Order', 'Loyalty']),
  });
}

export function getHandoffDisclaimerText(institutionName: string, platformName = 'Platform'): string {
  return `You are being redirected to ${institutionName}'s own system. ${platformName} does not manage, store, or process your data on that system. Your data is subject to ${institutionName}'s privacy policy and terms. You will now leave ${platformName}.`;
}

export interface HandoffClick {
  readonly clickId: string;
  readonly handoffId?: string;
  readonly userId: string;
  readonly institutionId: string;
  readonly title: string;
  readonly clickedAt: string;
  readonly consentCaptured: boolean;
  readonly sourcePage?: string;
  readonly ip?: string;
  readonly device?: string;
  readonly acceptedDisclaimer?: boolean;
}

export class SharedHandoffStore {
  private readonly links = new Map<string, HandoffLink>();
  private readonly clicks: HandoffClick[] = [];

  registerLink(link: HandoffLink): HandoffLink {
    if (!link.institutionId.trim() || !link.title.trim() || !link.url.trim() || !link.category.trim()) throw new TypeError('Handoff link fields are required');
    if (!/^https:\/\//.test(link.url)) throw new TypeError('Handoff destination must use HTTPS');
    if (link.order < 0) throw new TypeError('Handoff order must not be negative');
    let parsed: URL;
    try {
      parsed = new URL(link.url);
    } catch {
      throw new TypeError('Handoff destination URL is invalid');
    }
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password) throw new TypeError('Handoff destination must use HTTPS without embedded credentials');
    if (parsed.search) throw new TypeError('Handoff destination must not include query parameters that could carry PII');
    const saved = Object.freeze({ ...link, handoffId: link.handoffId ?? crypto.randomUUID(), createdAt: link.createdAt ?? new Date().toISOString() });
    this.links.set(`${link.institutionId}:${link.title}`, saved);
    this.links.set(`id:${saved.handoffId}`, saved);
    return saved;
  }

  updateLink(handoffId: string, updates: Readonly<{ title?: string; description?: string; icon?: string; url?: string; category?: string; disclaimerRequired?: boolean; openedInNewTab?: boolean; active?: boolean; order?: number }>): HandoffLink {
    const existing = [...this.links.values()].find((link) => link.handoffId === handoffId);
    if (!existing) throw new TypeError('Handoff link is missing');
    if (updates.url !== undefined) {
      const parsed = new URL(updates.url);
      if (parsed.protocol !== 'https:' || parsed.search || parsed.username || parsed.password) throw new TypeError('Handoff destination must use HTTPS without credentials or PII query parameters');
    }
    if (updates.order !== undefined && (!Number.isSafeInteger(updates.order) || updates.order < 0)) throw new TypeError('Handoff order must be a non-negative integer');
    const updated = Object.freeze({ ...existing, ...updates });
    this.links.delete(`${existing.institutionId}:${existing.title}`);
    this.links.set(`${existing.institutionId}:${updated.title}`, updated);
    this.links.set(`id:${handoffId}`, updated);
    return updated;
  }

  deleteLink(handoffId: string): boolean {
    const existing = [...this.links.values()].find((link) => link.handoffId === handoffId);
    if (!existing) return false;
    this.links.delete(`${existing.institutionId}:${existing.title}`);
    this.links.delete(`id:${handoffId}`);
    return true;
  }

  listLinks(institutionId: string): readonly HandoffLink[] {
    const links = [...this.links.values()].filter((link) => link.institutionId === institutionId && link.active);
    const unique = [...new Map(links.map((link) => [link.handoffId ?? `${link.institutionId}:${link.title}`, link])).values()];
    return Object.freeze(unique.sort((left, right) => left.order - right.order));
  }

  prepareHandoff(input: { readonly institutionId: string; readonly title: string; readonly userId: string; readonly returnContext: string; readonly consentCaptured?: boolean }):
    Readonly<{ readonly status: 'consent-required'; readonly institutionId: string; readonly title: string; readonly returnContext: string; readonly destinationOwnedByInstitution: true; readonly externalOpened: false }> |
    Readonly<{ readonly status: 'ready'; readonly institutionId: string; readonly title: string; readonly returnContext: string; readonly url: string; readonly destinationOwnedByInstitution: true; readonly externalOpened: false }> {
    if (!input.userId.trim()) throw new TypeError('Handoff user is required');
    if (!input.returnContext.startsWith('/') || input.returnContext.startsWith('//') || input.returnContext.includes('\\') || input.returnContext.includes('\n')) {
      throw new TypeError('Handoff return context must be rooted and safe');
    }
    const link = [...this.links.values()].find((item) => item.institutionId === input.institutionId && item.title === input.title);
    if (!link) throw new TypeError('Handoff link is missing or inactive');
    if (!link.active) throw new TypeError('Handoff link is inactive');
    const base = Object.freeze({
      institutionId: input.institutionId,
      title: input.title,
      returnContext: input.returnContext,
      destinationOwnedByInstitution: true as const,
      externalOpened: false as const,
    });
    if (link.disclaimerRequired && input.consentCaptured !== true) {
      return Object.freeze({ ...base, status: 'consent-required' as const });
    }
    return Object.freeze({ ...base, status: 'ready' as const, url: link.url });
  }

  recordClick(input: Omit<HandoffClick, 'clickedAt'>, clickedAt = new Date().toISOString()): HandoffClick {
    const link = [...this.links.values()].find((item) => item.institutionId === input.institutionId && item.title === input.title);
    if (!link) throw new TypeError('Handoff link is missing or inactive');
    if (!link.active) throw new TypeError('Handoff link is inactive');
    if (link.disclaimerRequired && !input.consentCaptured) throw new TypeError('Handoff disclaimer consent is required');
    if (!input.clickId.trim() || !input.userId.trim()) throw new TypeError('Handoff click id and user are required');
    const click = Object.freeze({ ...input, acceptedDisclaimer: input.consentCaptured, clickedAt });
    this.clicks.push(click);
    return click;
  }

  listClicks(userId: string): readonly HandoffClick[] {
    return Object.freeze(this.clicks.filter((click) => click.userId === userId));
  }

  listClicksForHandoff(handoffId: string): readonly HandoffClick[] {
    return Object.freeze(this.clicks.filter((click) => click.handoffId === handoffId));
  }
}
