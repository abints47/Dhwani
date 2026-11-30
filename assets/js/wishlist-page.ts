interface Product {
  id: string | number;
  [key: string]: any;
}

declare const Wishlist: {
  getItems(): Product[];
  clear(): void;
};

declare function createProductCard(product: Product): HTMLElement;

function renderWishlist(): void {
  const root = document.getElementById('wishlist-root');
  if (!root) return;

  const items = Wishlist.getItems();

  if (items.length === 0) {
    root.innerHTML = `
      <div class="empty-cart">
        <h2>Your wishlist is empty</h2>
        <p>Save the pieces you love by tapping the heart on any product.</p>
        <br>
        <a href="shop.html" class="shop-now-btn">Start Shopping</a>
      </div>
    `;
    return;
  }

  root.innerHTML = `
    <div class="wishlist-header">
      <div>
        <h1>My Wishlist</h1>
        <p>${items.length} ${items.length === 1 ? 'item' : 'items'} saved</p>
      </div>
      <button class="clear-wishlist-btn" id="clear-wishlist">Clear wishlist</button>
    </div>
    <div class="products-grid" id="wishlist-grid"></div>
  `;

  const grid = document.getElementById('wishlist-grid');
  if (grid) {
    items.forEach((product) => grid.appendChild(createProductCard(product)));
  }

  const clearBtn = document.getElementById('clear-wishlist');
  clearBtn?.addEventListener('click', () => {
    Wishlist.clear();
    renderWishlist();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderWishlist();

  const root = document.getElementById('wishlist-root');
  root?.addEventListener('click', (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('.wishlist-btn')) {
      renderWishlist();
    }
  });
});