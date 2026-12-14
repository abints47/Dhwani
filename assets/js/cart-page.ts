interface CartItem {
  id: number;
  productId?: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
  maxStock?: number;
}

declare const dhwaniReady: Promise<void>;
declare const Auth: { isLoggedIn(): boolean };
declare const Cart: {
  getItems(): CartItem[];
  getTotal(): number;
  updateQuantity(id: number, size: string, delta: number): Promise<void>;
  remove(id: number, size: string): Promise<void>;
};
declare function formatPrice(price: number): string;
declare function escapeHtml(text: unknown): string;

const FREE_SHIPPING_MIN = 1999;
const SHIPPING_CHARGE = 99;

function renderCart(): void {
  const root = document.getElementById('cart-root');
  if (!root) return;

  const items = Cart.getItems();

  if (items.length === 0) {
    root.innerHTML = `
      <div class="empty-cart">
        <h2>Your shopping bag is empty</h2>
        <p>Looks like you haven't added anything to your bag yet.</p>
        <br>
        <a href="shop.html" class="shop-now-btn">Explore Collection</a>
      </div>
    `;
    return;
  }

  const subtotal = Cart.getTotal();
  const shipping = subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_CHARGE;
  const total = subtotal + shipping;
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  root.innerHTML = `
    <div class="cart-header">
      <span class="eyebrow">Your Selection</span>
      <h1>Shopping Bag (${itemCount} ${itemCount === 1 ? 'item' : 'items'})</h1>
    </div>
    <div class="cart-content">
      <div class="cart-items">
        ${items
          .map(
            (item) => `
          <div class="cart-item" data-id="${item.id}" data-size="${escapeHtml(item.size || 'M')}">
            <a href="product.html?id=${encodeURIComponent(String(item.id))}">
              <img src="${item.image}" alt="${escapeHtml(item.name)}" class="cart-item-image">
            </a>
            <div class="item-details">
              <h3><a href="product.html?id=${encodeURIComponent(String(item.id))}">${escapeHtml(item.name)}</a></h3>
              <p class="item-size-tag">Size: ${escapeHtml(item.size || 'M')}</p>
              <p class="item-price">${formatPrice(item.price)}</p>
            </div>
            <div class="quantity-controls">
              <button class="qty-btn qty-decrease" aria-label="Decrease quantity" ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
              <span>${item.quantity}</span>
              <button class="qty-btn qty-increase" aria-label="Increase quantity" ${item.maxStock && item.quantity >= item.maxStock ? 'disabled' : ''}>+</button>
            </div>
            <button class="remove-btn" aria-label="Remove item" title="Remove item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>
            </button>
          </div>
        `
          )
          .join('')}
      </div>
      <div class="cart-summary">
        <h2>Order Summary</h2>
        <div class="summary-row">
          <span>Subtotal</span>
          <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span>${shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
        </div>
        ${
          shipping > 0
            ? `<p class="shipping-hint">Add ${formatPrice(FREE_SHIPPING_MIN - subtotal)} more for free shipping</p>`
            : ''
        }
        <div class="total-row">
          <span>Total</span>
          <span>${formatPrice(total)}</span>
        </div>
        <button class="checkout-btn" id="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  `;

  root.querySelectorAll<HTMLElement>('.cart-item').forEach((el) => {
    const id = Number(el.dataset.id);
    const size = el.dataset.size || 'M';

    el.querySelector<HTMLButtonElement>('.qty-decrease')?.addEventListener('click', async () => {
      await Cart.updateQuantity(id, size, -1);
      renderCart();
    });

    el.querySelector<HTMLButtonElement>('.qty-increase')?.addEventListener('click', async () => {
      await Cart.updateQuantity(id, size, 1);
      renderCart();
    });

    el.querySelector<HTMLButtonElement>('.remove-btn')?.addEventListener('click', async () => {
      await Cart.remove(id, size);
      renderCart();
    });
  });

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (Auth.isLoggedIn()) {
        window.location.href = 'checkout.html';
      } else {
        window.location.href = 'login.html?redirect=checkout.html';
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  await dhwaniReady;
  renderCart();
});
