interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

declare const Cart: {
  getItems(): CartItem[];
  getTotal(): number;
  updateQuantity(id: number, delta: number): void;
  remove(id: number): void;
};

declare function formatPrice(price: number): string;

function renderCart(): void {
  const root = document.getElementById('cart-root');
  if (!root) return;

  const items = Cart.getItems();

  if (items.length === 0) {
    root.innerHTML = `
      <div class="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <br>
        <a href="shop.html" class="shop-now-btn">Start Shopping</a>
      </div>
    `;
    return;
  }

  const total = Cart.getTotal();
  const itemCount = items.length;

  root.innerHTML = `
    <div class="cart-header">
      <h1>Shopping Cart (${itemCount} ${itemCount === 1 ? 'item' : 'items'})</h1>
    </div>
    <div class="cart-content">
      <div class="cart-items">
        ${items.map((item) => `
          <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="item-details">
              <h3>${item.name}</h3>
              <p class="item-price">${formatPrice(item.price)}</p>
            </div>
            <div class="quantity-controls">
              <button class="qty-btn qty-decrease" aria-label="Decrease quantity" ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
              <span>${item.quantity}</span>
              <button class="qty-btn qty-increase" aria-label="Increase quantity">+</button>
            </div>
            <button class="remove-btn" aria-label="Remove item" title="Remove item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>
            </button>
          </div>
        `).join('')}
      </div>
      <div class="cart-summary">
        <h2>Order Summary</h2>
        <div class="summary-row">
          <span>Subtotal</span>
          <span>${formatPrice(total)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span>Free</span>
        </div>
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

    el.querySelector<HTMLButtonElement>('.qty-decrease')?.addEventListener('click', () => {
      Cart.updateQuantity(id, -1);
      renderCart();
    });

    el.querySelector<HTMLButtonElement>('.qty-increase')?.addEventListener('click', () => {
      Cart.updateQuantity(id, 1);
      renderCart();
    });

    el.querySelector<HTMLButtonElement>('.remove-btn')?.addEventListener('click', () => {
      Cart.remove(id);
      renderCart();
    });
  });

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      alert('Checkout functionality coming soon!');
    });
  }
}

document.addEventListener('DOMContentLoaded', renderCart);