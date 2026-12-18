'use client';

import { useEffect, useState } from 'react';

export default function CartPage() {
  const [cart, setCart] = useState<{ items: readonly { id: string; title: string; quantity: number; unitPrice: number }[] } | null>(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch('/api/feed/cart', { headers: { 'x-bidhaalink-user-id': 'demo-public-user', 'x-bidhaalink-role': 'public' } })
      .then(async (response) => response.ok ? response.json() : { cart: { items: [] } })
      .then((payload) => setCart(payload.cart));
  }, []);

  const checkout = async () => {
    const response = await fetch('/api/feed/cart/checkout', {
      method: 'POST',
      headers: { 'x-bidhaalink-user-id': 'demo-public-user', 'x-bidhaalink-role': 'public' },
    });
    const payload = await response.json();
    setStatus(payload.error ?? 'Checkout unavailable');
  };

  return (
    <section className="cart-page" aria-labelledby="cart-title">
      <p className="eyebrow">Cart</p>
      <h1 id="cart-title">Your feed cart</h1>
      {!cart || cart.items.length === 0 ? <p>No cart items yet.</p> : (
        <div className="cart-items">{cart.items.map((item) => <article key={item.id}><strong>{item.title}</strong><span>Qty: {item.quantity}</span><span>KES {Number(item.unitPrice).toLocaleString()}</span></article>)}</div>
      )}
      <button type="button" onClick={() => void checkout()} disabled={!cart?.items.length}>Checkout</button>
      {status && <p role="status">{status}</p>}
    </section>
  );
}
