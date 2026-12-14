declare const dhwaniReady: Promise<void>;
declare const Auth: {
  user: { id: string; name: string; email: string } | null;
  isLoggedIn(): boolean;
  logout(): Promise<void>;
};
declare function apiFetch(path: string, options?: RequestInit): Promise<any>;
declare function formatPrice(price: number): string;
declare function escapeHtml(text: unknown): string;
declare function resolveImageUrl(image: string): string;

document.addEventListener('DOMContentLoaded', async () => {
  await dhwaniReady;

  if (!Auth.isLoggedIn()) {
    window.location.href = 'login.html?redirect=orders.html';
    return;
  }

  const profileEl = document.getElementById('account-profile-bar');
  if (profileEl && Auth.user) {
    profileEl.innerHTML = `
      <div>
        <p class="eyebrow">Signed In</p>
        <h1>Welcome, ${escapeHtml(Auth.user.name)}</h1>
        <p class="account-email">${escapeHtml(Auth.user.email)}</p>
      </div>
      <div class="account-actions">
        <a href="shop.html" class="btn btn-outline">Continue Shopping</a>
        <button type="button" class="btn btn-primary" id="logout-btn">Logout</button>
      </div>
    `;
    document.getElementById('logout-btn')?.addEventListener('click', async () => {
      await Auth.logout();
      window.location.href = '../index.html';
    });
  }

  const params = new URLSearchParams(window.location.search);
  const placedOrder = params.get('placed');
  const bannerEl = document.getElementById('order-placed-banner');
  if (bannerEl && placedOrder) {
    bannerEl.style.display = 'block';
    bannerEl.innerHTML = `
      <strong>Order Confirmed!</strong> Thank you for shopping with Dhwani. Your order
      <strong>${escapeHtml(placedOrder)}</strong> has been verified and recorded.
    `;
  }

  const listEl = document.getElementById('orders-list');
  if (!listEl) return;

  try {
    const data = await apiFetch('/api/orders');
    const orders = data.orders || [];

    if (orders.length === 0) {
      listEl.innerHTML = `
        <div class="empty-cart">
          <h2>No orders placed yet</h2>
          <p>Explore our collection and complete a test checkout to see your orders here.</p>
          <br>
          <a href="shop.html" class="shop-now-btn">Explore Shop</a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = orders
      .map((order: any) => {
        const placedDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        });
        return `
        <article class="order-card">
          <div class="order-card-header">
            <div>
              <p class="order-number">${escapeHtml(order.orderNumber)}</p>
              <p class="order-meta">Placed on ${escapeHtml(placedDate)} &middot; Payment ID: ${escapeHtml(order.razorpayPaymentId || 'Verified')}</p>
            </div>
            <div class="order-header-right">
              <span class="order-status-badge">${escapeHtml(order.orderStatus)}</span>
              <span class="order-total-value">${formatPrice(order.totalAmount)}</span>
            </div>
          </div>
          <div class="order-items-list">
            ${order.items
              .map(
                (item: any) => `
              <div class="order-item-row">
                <img src="${resolveImageUrl(item.image)}" alt="${escapeHtml(item.name)}" class="order-item-img">
                <div>
                  <p class="order-item-name">${escapeHtml(item.name)}</p>
                  <p class="order-item-sub">Size: ${escapeHtml(item.size)} &middot; Qty: ${item.quantity}</p>
                </div>
                <span class="order-item-price">${formatPrice(item.price * item.quantity)}</span>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="order-shipping-footer" style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.75rem;">
            <span>Ship to: ${escapeHtml(order.shippingAddress.fullName)}, ${escapeHtml(order.shippingAddress.line1)}, ${escapeHtml(order.shippingAddress.city)}, ${escapeHtml(order.shippingAddress.state)} - ${escapeHtml(order.shippingAddress.postalCode)}</span>
            <span>Subtotal: ${formatPrice(order.subtotal ?? order.totalAmount)} &middot; Shipping: ${order.shippingFee === 0 ? 'Free' : formatPrice(order.shippingFee ?? 0)}</span>
          </div>
        </article>
      `;
      })
      .join('');
  } catch (err: any) {
    listEl.innerHTML = `<p class="empty-cart">${escapeHtml(err.message || 'Unable to load orders.')}</p>`;
  }
});
