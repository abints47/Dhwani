declare const dhwaniReady: Promise<void>;
declare const Cart: {
  add(product: any, size?: string, quantity?: number): Promise<void>;
};
declare const Wishlist: {
  has(productId: number | string): boolean;
  toggle(product: any): Promise<void>;
};
declare function fetchProductById(id: string | number): Promise<any | null>;
declare function fetchCatalogProducts(params?: {
  category?: string;
  search?: string;
  featured?: boolean;
  sort?: string;
}): Promise<any[]>;
declare function createProductCard(product: any): HTMLElement;
declare function formatPrice(amount: unknown): string;
declare function escapeHtml(text: unknown): string;
declare function resolveImageUrl(image: string): string;

document.addEventListener('DOMContentLoaded', async () => {
  const root = document.getElementById('product-detail-root');
  if (!root) return;

  await dhwaniReady;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  if (!productId) {
    root.innerHTML = `
      <div class="empty-cart">
        <h2>Piece not specified</h2>
        <p>Explore our full collection to select a garment.</p>
        <br>
        <a href="shop.html" class="shop-now-btn">Return to Shop</a>
      </div>
    `;
    return;
  }

  const product = await fetchProductById(productId);
  if (!product) {
    root.innerHTML = `
      <div class="empty-cart">
        <h2>Piece not found</h2>
        <p>This item may no longer be available in our current archive.</p>
        <br>
        <a href="shop.html" class="shop-now-btn">Browse Collection</a>
      </div>
    `;
    return;
  }

  document.title = `${product.name} — DHWANI`;

  const sizes: { size: string; stock: number }[] =
    Array.isArray(product.sizes) && product.sizes.length > 0
      ? product.sizes
      : product.category === 'accessories'
        ? [{ size: 'One Size', stock: 15 }]
        : [
            { size: 'S', stock: 8 },
            { size: 'M', stock: 12 },
            { size: 'L', stock: 10 },
            { size: 'XL', stock: 6 }
          ];

  let selectedSizeObj = sizes.find((s) => s.stock > 0) || sizes[0];
  let selectedQty = 1;

  const categoryName = product.category
    ? String(product.category).charAt(0).toUpperCase() + String(product.category).slice(1)
    : 'Collection';

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html">Home</a>
      <span>/</span>
      <a href="shop.html?cat=${encodeURIComponent(String(product.category || 'all'))}">${escapeHtml(categoryName)}</a>
      <span>/</span>
      <span aria-current="page">${escapeHtml(product.name)}</span>
    </nav>

    <section class="product-detail-grid">
      <div class="product-detail-gallery">
        <img src="${resolveImageUrl(product.image)}" alt="${escapeHtml(product.name)}">
      </div>

      <div class="product-detail-info">
        <span class="eyebrow">${escapeHtml(categoryName)}</span>
        <h1 class="product-detail-title">${escapeHtml(product.name)}</h1>
        <p class="product-detail-price">${formatPrice(product.price)}</p>
        <p class="product-detail-desc">
          ${escapeHtml(product.description || 'Crafted with fine fabrics and timeless tailoring for effortless everyday style.')}
        </p>

        <div class="size-selector-wrap">
          <div class="size-selector-header">
            <span>Select Size</span>
            <span id="detail-stock-label"></span>
          </div>
          <div class="size-options" id="detail-size-options">
            ${sizes
              .map(
                (s) => `
                <button
                  type="button"
                  class="size-pill ${s.size === selectedSizeObj.size ? 'active' : ''}"
                  data-size="${escapeHtml(s.size)}"
                  data-stock="${s.stock}"
                  ${s.stock <= 0 ? 'disabled' : ''}
                >
                  ${escapeHtml(s.size)}
                </button>`
              )
              .join('')}
          </div>
        </div>

        <div class="detail-qty-row">
          <span class="detail-qty-label">Quantity</span>
          <div class="quantity-controls">
            <button type="button" class="qty-btn" id="detail-qty-dec" aria-label="Decrease quantity">&#8722;</button>
            <span id="detail-qty-value">1</span>
            <button type="button" class="qty-btn" id="detail-qty-inc" aria-label="Increase quantity">+</button>
          </div>
        </div>

        <div class="product-detail-actions">
          <button type="button" class="btn btn-primary" id="detail-add-cart" ${selectedSizeObj.stock <= 0 ? 'disabled' : ''}>
            ${selectedSizeObj.stock <= 0 ? 'Out of Stock' : 'Add to Bag'}
          </button>
          <button type="button" class="btn btn-outline" id="detail-wishlist-btn">
            ${Wishlist.has(product.id) ? 'Saved in Wishlist' : 'Add to Wishlist'}
          </button>
        </div>

        <div class="product-meta-notes">
          <span>&bull; Complimentary shipping on orders above &#8377;1,999</span>
          <span>&bull; Thoughtfully tailored in small batches</span>
          <span>&bull; Easy 14-day exchanges &amp; returns</span>
        </div>
      </div>
    </section>

    <section class="related-section" aria-labelledby="related-heading">
      <div class="section-header-split">
        <div>
          <span class="eyebrow">Pair With</span>
          <h2 class="section-title" id="related-heading">Related Pieces</h2>
        </div>
        <a href="shop.html?cat=${encodeURIComponent(String(product.category || 'all'))}" class="text-link">View More</a>
      </div>
      <div class="products-grid" id="related-products-grid">
        <p class="loading-state">Loading related pieces...</p>
      </div>
    </section>
  `;

  const stockLabel = document.getElementById('detail-stock-label');
  const qtyValueEl = document.getElementById('detail-qty-value');
  const decBtn = document.getElementById('detail-qty-dec') as HTMLButtonElement | null;
  const incBtn = document.getElementById('detail-qty-inc') as HTMLButtonElement | null;
  const addBtn = document.getElementById('detail-add-cart') as HTMLButtonElement | null;
  const wishBtn = document.getElementById('detail-wishlist-btn') as HTMLButtonElement | null;

  const syncControls = () => {
    const maxStock = Math.max(0, selectedSizeObj.stock);
    if (selectedQty > maxStock && maxStock > 0) selectedQty = maxStock;
    if (selectedQty < 1) selectedQty = 1;

    if (stockLabel) {
      stockLabel.textContent = maxStock > 0 ? `${maxStock} in stock` : 'Out of stock';
    }
    if (qtyValueEl) qtyValueEl.textContent = String(selectedQty);
    if (decBtn) decBtn.disabled = selectedQty <= 1 || maxStock <= 0;
    if (incBtn) incBtn.disabled = selectedQty >= maxStock || maxStock <= 0;
    if (addBtn) {
      addBtn.disabled = maxStock <= 0;
      addBtn.textContent = maxStock <= 0 ? 'Out of Stock' : 'Add to Bag';
    }
  };
  syncControls();

  document.querySelectorAll<HTMLButtonElement>('#detail-size-options .size-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sizeName = btn.dataset.size || selectedSizeObj.size;
      const found = sizes.find((s) => s.size === sizeName);
      if (!found) return;
      selectedSizeObj = found;
      document.querySelectorAll('#detail-size-options .size-pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      syncControls();
    });
  });

  decBtn?.addEventListener('click', () => {
    if (selectedQty > 1) {
      selectedQty -= 1;
      syncControls();
    }
  });

  incBtn?.addEventListener('click', () => {
    if (selectedQty < selectedSizeObj.stock) {
      selectedQty += 1;
      syncControls();
    }
  });

  addBtn?.addEventListener('click', async () => {
    await Cart.add(product, selectedSizeObj.size, selectedQty);
  });

  wishBtn?.addEventListener('click', async () => {
    await Wishlist.toggle(product);
    wishBtn.textContent = Wishlist.has(product.id) ? 'Saved in Wishlist' : 'Add to Wishlist';
  });

  window.addEventListener('dhwani:wishlist-updated', () => {
    if (wishBtn) {
      wishBtn.textContent = Wishlist.has(product.id) ? 'Saved in Wishlist' : 'Add to Wishlist';
    }
  });

  const relatedGrid = document.getElementById('related-products-grid');
  if (relatedGrid) {
    const relatedAll = await fetchCatalogProducts({ category: product.category });
    const related = relatedAll.filter((p) => Number(p.id) !== Number(product.id)).slice(0, 4);
    relatedGrid.innerHTML = '';
    if (related.length === 0) {
      relatedGrid.innerHTML = '<p class="loading-state">Explore the full shop for more curated garments.</p>';
    } else {
      related.forEach((p) => relatedGrid.appendChild(createProductCard(p)));
    }
  }
});
