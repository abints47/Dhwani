"use strict";
const ASSET_BASE = window.location.pathname.replace(/\\/g, '/').includes('/pages/') ? '../' : '';
const SITE_ROOT = new URL(ASSET_BASE || './', window.location.href);
function resolveImageUrl(image) {
    if (!image)
        return image;
    if (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('/')) {
        return image;
    }
    try {
        return new URL(image, SITE_ROOT).href;
    }
    catch {
        return image;
    }
}
function normalizeProductForStorage(product) {
    return { ...product, image: resolveImageUrl(product.image) };
}
function escapeHtml(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
const SAMPLE_PRICE = 999;
// Fallback catalog if loaded statically without backend server
const PRODUCTS = [
    { id: 1, name: 'Midnight Velvet Blazer', price: 4999, category: 'men', image: ASSET_BASE + 'assets/images/products/1.jpg', description: 'Tailored evening blazer crafted in plush midnight velvet with satin peak lapels.', featured: true },
    { id: 2, name: 'Urban Street Jacket', price: 3499, category: 'men', image: ASSET_BASE + 'assets/images/products/2.jpg', description: 'Structured cotton-twill utility jacket designed for crisp layering and everyday wear.', featured: true },
    { id: 4, name: 'Essential Noir Tee', price: 1299, category: 'men', image: ASSET_BASE + 'assets/images/products/4.jpg', description: 'Heavyweight 240 GSM combed cotton crew-neck tee with a clean relaxed drape.', featured: true },
    { id: 8, name: 'Slim Fit Chinos', price: 2499, category: 'men', image: ASSET_BASE + 'assets/images/products/8.jpg' },
    { id: 5, name: 'Classic Silk Scarf', price: 1499, category: 'accessories', image: ASSET_BASE + 'assets/images/products/5.jpg' },
    { id: 6, name: 'Leather Crossbody', price: 3999, category: 'accessories', image: ASSET_BASE + 'assets/images/products/6.jpg' },
    { id: 3, name: 'Golden Hour Dress', price: 4599, category: 'women', image: ASSET_BASE + 'assets/images/products/3.jpg', description: 'Fluid midi silhouette in warm satin finish designed to move effortlessly from day to dusk.', featured: true },
    { id: 7, name: 'Summer Breeze Top', price: 1799, category: 'women', image: ASSET_BASE + 'assets/images/products/7.jpg' },
    { id: 9, name: 'Boho Chic Maxi', price: 3899, category: 'women', image: ASSET_BASE + 'assets/images/products/9.jpg' },
    { id: 10, name: 'Everyday Denim Jacket', price: 3299, category: 'women', image: ASSET_BASE + 'assets/images/products/10.jpg' },
    { id: 11, name: 'Soft Knit Sweater', price: 2299, category: 'women', image: ASSET_BASE + 'assets/images/products/11.jpg' },
    { id: 12, name: 'Flowy Floral Skirt', price: 1999, category: 'women', image: ASSET_BASE + 'assets/images/products/12.jpg' },
    { id: 13, name: 'Casual White Tee', price: 999, category: 'women', image: ASSET_BASE + 'assets/images/products/13.jpg' },
    { id: 14, name: 'Elegant Evening Gown', price: 7999, category: 'women', image: ASSET_BASE + 'assets/images/products/14.jpg' },
    { id: 15, name: 'Urban Cargo Pants', price: 2799, category: 'women', image: ASSET_BASE + 'assets/images/products/15.jpg' },
    { id: 16, name: 'Cozy Oversized Hoodie', price: 2499, category: 'women', image: ASSET_BASE + 'assets/images/products/16.jpg' },
    { id: 17, name: 'Satin Slip Dress', price: 3599, category: 'women', image: ASSET_BASE + 'assets/images/products/17.jpg' },
    { id: 18, name: 'Minimalist Linen Shirt', price: 1899, category: 'women', image: ASSET_BASE + 'assets/images/products/18.jpg' },
    { id: 19, name: 'Vintage High-Waist Jeans', price: 2699, category: 'women', image: ASSET_BASE + 'assets/images/products/19.jpg' },
    { id: 20, name: 'Modern Trench Coat', price: 6499, category: 'women', image: ASSET_BASE + 'assets/images/products/20.jpg' },
    { id: 21, name: 'Pleated Midi Skirt', price: 2199, category: 'women', image: ASSET_BASE + 'assets/images/products/21.jpg' },
    { id: 22, name: 'Oversized Denim Shirt', price: 2099, category: 'women', image: ASSET_BASE + 'assets/images/products/22.jpg' },
    { id: 23, name: 'Ribbed Tank Top', price: 899, category: 'women', image: ASSET_BASE + 'assets/images/products/23.jpg' },
    { id: 24, name: 'High-Neck Bodysuit', price: 1599, category: 'women', image: ASSET_BASE + 'assets/images/products/24.jpg' },
    { id: 25, name: 'Wide-Leg Trousers', price: 2599, category: 'women', image: ASSET_BASE + 'assets/images/products/25.jpg' },
    { id: 26, name: 'Chunky Knit Cardigan', price: 2899, category: 'women', image: ASSET_BASE + 'assets/images/products/26.jpg' },
    { id: 27, name: 'Floral Wrap Dress', price: 3399, category: 'women', image: ASSET_BASE + 'assets/images/products/27.jpg' },
    { id: 28, name: 'Faux Leather Leggings', price: 1899, category: 'women', image: ASSET_BASE + 'assets/images/products/28.jpg' },
    { id: 29, name: 'Cropped Puffer Jacket', price: 4299, category: 'women', image: ASSET_BASE + 'assets/images/products/29.jpg' },
    { id: 30, name: 'Silk Blouse', price: 2999, category: 'women', image: ASSET_BASE + 'assets/images/products/30.jpg' },
    { id: 31, name: 'Athleisure Leggings', price: 1499, category: 'women', image: ASSET_BASE + 'assets/images/products/31.jpg' },
    { id: 32, name: 'Boyfriend Blazer', price: 4499, category: 'women', image: ASSET_BASE + 'assets/images/products/32.jpg' },
    { id: 33, name: 'Printed Jumpsuit', price: 3799, category: 'women', image: ASSET_BASE + 'assets/images/products/33.jpg' },
    { id: 34, name: 'Off-Shoulder Top', price: 1699, category: 'women', image: ASSET_BASE + 'assets/images/products/34.jpg' }
];
const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);
function normalizePrice(value) {
    const price = Number(value);
    return Number.isFinite(price) && price >= 0 ? price : SAMPLE_PRICE;
}
function formatPrice(amount) {
    return ('₹' +
        normalizePrice(amount).toLocaleString('en-IN', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        }));
}
function pageUrl(pagePath) {
    return ASSET_BASE ? ASSET_BASE + pagePath : pagePath;
}
function showToast(message, type = 'info') {
    let container = document.getElementById('dhwani-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'dhwani-toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `dhwani-toast dhwani-toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('visible'));
    setTimeout(() => {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 250);
    }, 3200);
}
async function apiFetch(path, options = {}) {
    const headers = {
        ...options.headers
    };
    if (options.body && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
    }
    const res = await fetch(path, {
        credentials: 'include',
        ...options,
        headers
    });
    let data = null;
    try {
        data = await res.json();
    }
    catch {
        data = null;
    }
    if (!res.ok) {
        const err = new Error(data?.error || `Request failed (${res.status})`);
        err.status = res.status;
        throw err;
    }
    return data;
}
/* Auth */
const Auth = {
    user: null,
    _checked: false,
    _promise: null,
    isLoggedIn() {
        return Boolean(this.user);
    },
    async ensureChecked() {
        if (this._checked)
            return this.user;
        if (this._promise)
            return this._promise;
        this._promise = (async () => {
            try {
                const data = await apiFetch('/api/auth/me');
                this.user = data.user || null;
            }
            catch {
                this.user = null;
            }
            finally {
                this._checked = true;
                this.updateNavbarUI();
            }
            return this.user;
        })();
        return this._promise;
    },
    setUser(user) {
        this.user = user;
        this._checked = true;
        this.updateNavbarUI();
    },
    async logout() {
        try {
            await apiFetch('/api/auth/logout', { method: 'POST' });
        }
        catch {
            // ignore network error on logout
        }
        this.user = null;
        Cart._serverItems = null;
        Wishlist._serverItems = null;
        this.updateNavbarUI();
        Cart.updateBadge();
        Wishlist.updateUI();
        showToast('Signed out successfully.', 'info');
    },
    updateNavbarUI() {
        const desktopLoginLink = document.querySelector('.nav-actions a.desktop-only');
        const mobileActions = document.querySelector('.mobile-actions');
        if (this.user) {
            const firstName = this.user.name.split(' ')[0] || 'Account';
            if (desktopLoginLink) {
                desktopLoginLink.href = pageUrl('pages/orders.html');
                desktopLoginLink.setAttribute('aria-label', `Account (${firstName})`);
                desktopLoginLink.setAttribute('title', `Signed in as ${this.user.name} — View Orders`);
                desktopLoginLink.classList.add('auth-active');
            }
            if (mobileActions) {
                mobileActions.innerHTML = `<a href="${pageUrl('pages/orders.html')}">Orders (${escapeHtml(firstName)})</a>`;
            }
        }
        else {
            if (desktopLoginLink) {
                desktopLoginLink.href = pageUrl('pages/login.html');
                desktopLoginLink.setAttribute('aria-label', 'Login');
                desktopLoginLink.removeAttribute('title');
                desktopLoginLink.classList.remove('auth-active');
            }
            if (mobileActions) {
                mobileActions.innerHTML = `<a href="${pageUrl('pages/login.html')}">Login</a>`;
            }
        }
    }
};
function getDefaultProductSize(product) {
    if (Array.isArray(product?.sizes) && product.sizes.length > 0) {
        const inStock = product.sizes.find((s) => s.stock > 0);
        return (inStock || product.sizes[0]).size;
    }
    return product?.category === 'accessories' ? 'One Size' : 'M';
}
/* Cart */
const Cart = {
    _serverItems: null,
    getLocalItems() {
        const data = localStorage.getItem('cartItems');
        if (!data)
            return [];
        try {
            const items = JSON.parse(data);
            return Array.isArray(items)
                ? items.map((item) => ({
                    ...item,
                    size: item.size || (item.category === 'accessories' ? 'One Size' : 'M'),
                    image: resolveImageUrl(item.image)
                }))
                : [];
        }
        catch {
            return [];
        }
    },
    saveLocal(items) {
        localStorage.setItem('cartItems', JSON.stringify(items));
    },
    async syncFromServer() {
        if (!Auth.isLoggedIn())
            return this.getLocalItems();
        const data = await apiFetch('/api/cart');
        this._serverItems = (data.items || []).map((item) => ({
            ...item,
            image: resolveImageUrl(item.image)
        }));
        this.updateBadge();
        return this._serverItems;
    },
    getItems() {
        if (Auth.isLoggedIn() && this._serverItems !== null) {
            return this._serverItems;
        }
        return this.getLocalItems();
    },
    async add(product, size, quantity = 1) {
        const chosenSize = size || getDefaultProductSize(product);
        if (Auth.isLoggedIn()) {
            try {
                const data = await apiFetch('/api/cart', {
                    method: 'POST',
                    body: JSON.stringify({
                        productId: product._id || product.id,
                        size: chosenSize,
                        quantity
                    })
                });
                this._serverItems = (data.items || []).map((item) => ({
                    ...item,
                    image: resolveImageUrl(item.image)
                }));
                this.updateBadge();
                showToast(`Added ${product.name} (${chosenSize}) to cart`, 'success');
                window.dispatchEvent(new CustomEvent('dhwani:cart-updated'));
                return;
            }
            catch (err) {
                showToast(err.message || 'Could not add item to cart', 'error');
                return;
            }
        }
        const items = this.getLocalItems();
        const existing = items.find((item) => item.id === product.id && item.size === chosenSize);
        if (existing) {
            existing.quantity += quantity;
        }
        else {
            items.push({
                ...normalizeProductForStorage(product),
                size: chosenSize,
                quantity
            });
        }
        this.saveLocal(items);
        this.updateBadge();
        showToast(`Added ${product.name} (${chosenSize}) to cart`, 'success');
        window.dispatchEvent(new CustomEvent('dhwani:cart-updated'));
    },
    async remove(productId, size) {
        if (Auth.isLoggedIn()) {
            const qs = size ? `?size=${encodeURIComponent(size)}` : '';
            const data = await apiFetch(`/api/cart/${encodeURIComponent(String(productId))}${qs}`, {
                method: 'DELETE'
            });
            this._serverItems = (data.items || []).map((item) => ({
                ...item,
                image: resolveImageUrl(item.image)
            }));
            this.updateBadge();
            window.dispatchEvent(new CustomEvent('dhwani:cart-updated'));
            return;
        }
        const items = this.getLocalItems().filter((item) => {
            if (String(item.id) !== String(productId))
                return true;
            return size ? item.size !== size : false;
        });
        this.saveLocal(items);
        this.updateBadge();
        window.dispatchEvent(new CustomEvent('dhwani:cart-updated'));
    },
    async updateQuantity(productId, deltaOrSize, maybeDelta) {
        const size = typeof deltaOrSize === 'string' ? deltaOrSize : '';
        const amount = typeof deltaOrSize === 'number' ? deltaOrSize : (maybeDelta ?? 0);
        if (Auth.isLoggedIn()) {
            const target = this.getItems().find((item) => String(item.id) === String(productId) && (!size || item.size === size));
            if (!target)
                return;
            const newQuantity = Math.max(1, target.quantity + amount);
            try {
                const data = await apiFetch('/api/cart/item', {
                    method: 'PATCH',
                    body: JSON.stringify({
                        productId: target.productId || target.id,
                        size: target.size,
                        quantity: newQuantity
                    })
                });
                this._serverItems = (data.items || []).map((item) => ({
                    ...item,
                    image: resolveImageUrl(item.image)
                }));
                this.updateBadge();
                window.dispatchEvent(new CustomEvent('dhwani:cart-updated'));
            }
            catch (err) {
                showToast(err.message || 'Unable to update quantity', 'error');
            }
            return;
        }
        const items = this.getLocalItems().map((item) => {
            if (String(item.id) === String(productId) && (!size || item.size === size)) {
                return { ...item, quantity: Math.max(1, item.quantity + amount) };
            }
            return item;
        });
        this.saveLocal(items);
        this.updateBadge();
        window.dispatchEvent(new CustomEvent('dhwani:cart-updated'));
    },
    async clear() {
        if (Auth.isLoggedIn()) {
            await apiFetch('/api/cart', { method: 'DELETE' });
            this._serverItems = [];
            this.updateBadge();
            window.dispatchEvent(new CustomEvent('dhwani:cart-updated'));
            return;
        }
        this.saveLocal([]);
        this.updateBadge();
        window.dispatchEvent(new CustomEvent('dhwani:cart-updated'));
    },
    getTotal() {
        return this.getItems().reduce((total, item) => total + normalizePrice(item.price) * item.quantity, 0);
    },
    getCount() {
        return this.getItems().reduce((count, item) => count + item.quantity, 0);
    },
    updateBadge() {
        const count = String(this.getCount());
        document.querySelectorAll('#cart-badge').forEach((badge) => {
            badge.textContent = count;
        });
    }
};
/* Wishlist */
const Wishlist = {
    _serverItems: null,
    getLocalItems() {
        try {
            const data = localStorage.getItem('wishlistItems');
            const items = data ? JSON.parse(data) : [];
            return Array.isArray(items)
                ? items.map((item) => ({ ...item, image: resolveImageUrl(item.image) }))
                : [];
        }
        catch {
            return [];
        }
    },
    saveLocal(items) {
        localStorage.setItem('wishlistItems', JSON.stringify(items));
    },
    async syncFromServer() {
        if (!Auth.isLoggedIn())
            return this.getLocalItems();
        const data = await apiFetch('/api/wishlist');
        this._serverItems = (data.items || []).map((item) => ({
            ...item,
            image: resolveImageUrl(item.image)
        }));
        this.updateUI();
        return this._serverItems;
    },
    getItems() {
        if (Auth.isLoggedIn() && this._serverItems !== null) {
            return this._serverItems;
        }
        return this.getLocalItems();
    },
    has(productId) {
        return this.getItems().some((item) => Number(item.id) === Number(productId));
    },
    async toggle(product) {
        if (Auth.isLoggedIn()) {
            try {
                const data = await apiFetch('/api/wishlist/toggle', {
                    method: 'POST',
                    body: JSON.stringify({ productId: product._id || product.id })
                });
                this._serverItems = (data.items || []).map((item) => ({
                    ...item,
                    image: resolveImageUrl(item.image)
                }));
                this.updateUI();
                showToast(data.saved ? `Saved ${product.name} to wishlist` : `Removed ${product.name} from wishlist`, 'info');
                window.dispatchEvent(new CustomEvent('dhwani:wishlist-updated'));
            }
            catch (err) {
                showToast(err.message || 'Unable to update wishlist', 'error');
            }
            return;
        }
        if (this.has(product.id)) {
            this.saveLocal(this.getLocalItems().filter((item) => Number(item.id) !== Number(product.id)));
            showToast(`Removed ${product.name} from wishlist`, 'info');
        }
        else {
            const items = this.getLocalItems();
            items.push(normalizeProductForStorage(product));
            this.saveLocal(items);
            showToast(`Saved ${product.name} to wishlist`, 'info');
        }
        this.updateUI();
        window.dispatchEvent(new CustomEvent('dhwani:wishlist-updated'));
    },
    async clear() {
        if (Auth.isLoggedIn()) {
            await apiFetch('/api/wishlist', { method: 'DELETE' });
            this._serverItems = [];
            this.updateUI();
            window.dispatchEvent(new CustomEvent('dhwani:wishlist-updated'));
            return;
        }
        this.saveLocal([]);
        this.updateUI();
        window.dispatchEvent(new CustomEvent('dhwani:wishlist-updated'));
    },
    updateButton(button, isSaved) {
        button.classList.toggle('active', isSaved);
        button.setAttribute('aria-label', isSaved ? 'Remove from wishlist' : 'Add to wishlist');
        button.setAttribute('title', isSaved ? 'Remove from wishlist' : 'Add to wishlist');
        button.setAttribute('aria-pressed', String(isSaved));
        const heart = button.querySelector('svg path');
        if (heart)
            heart.setAttribute('fill', isSaved ? 'currentColor' : 'none');
    },
    updateUI() {
        const savedIds = new Set(this.getItems().map((item) => Number(item.id)));
        document.querySelectorAll('.wishlist-btn[data-wishlist-id]').forEach((button) => {
            this.updateButton(button, savedIds.has(Number(button.dataset.wishlistId)));
        });
        document.querySelectorAll('#wishlist-badge').forEach((badge) => {
            badge.textContent = savedIds.size.toString();
        });
    }
};
/* Catalog API helper */
async function fetchCatalogProducts(params = {}) {
    const qs = new URLSearchParams();
    if (params.category && params.category !== 'all')
        qs.set('category', params.category);
    if (params.search)
        qs.set('search', params.search);
    if (params.featured)
        qs.set('featured', 'true');
    if (params.sort)
        qs.set('sort', params.sort);
    try {
        const data = await apiFetch(`/api/products${qs.toString() ? '?' + qs.toString() : ''}`);
        return (data.products || []).map((p) => ({
            ...p,
            image: resolveImageUrl(p.image)
        }));
    }
    catch {
        // Graceful fallback if opened without backend
        let list = params.featured ? FEATURED_PRODUCTS : PRODUCTS;
        if (params.category && params.category !== 'all') {
            list = list.filter((p) => p.category === params.category);
        }
        if (params.search) {
            const q = params.search.toLowerCase();
            list = list.filter((p) => p.name.toLowerCase().includes(q));
        }
        return list;
    }
}
async function fetchProductById(id) {
    try {
        const data = await apiFetch(`/api/products/${encodeURIComponent(String(id))}`);
        if (!data?.product)
            return null;
        return {
            ...data.product,
            image: resolveImageUrl(data.product.image)
        };
    }
    catch {
        const match = PRODUCTS.find((p) => String(p.id) === String(id) || String(p._id) === String(id));
        return match ? { ...match, image: resolveImageUrl(match.image) } : null;
    }
}
/* Product Quick-View & Size Modal */
function openProductModal(product) {
    let modal = document.getElementById('dhwani-product-modal');
    if (modal)
        modal.remove();
    const sizes = Array.isArray(product.sizes) && product.sizes.length > 0
        ? product.sizes
        : product.category === 'accessories'
            ? [{ size: 'One Size', stock: 15 }]
            : [
                { size: 'S', stock: 8 },
                { size: 'M', stock: 12 },
                { size: 'L', stock: 10 },
                { size: 'XL', stock: 6 }
            ];
    let selectedSize = (sizes.find((s) => s.stock > 0) || sizes[0]).size;
    const detailHref = pageUrl(`pages/product.html?id=${encodeURIComponent(String(product.id))}`);
    modal = document.createElement('div');
    modal.id = 'dhwani-product-modal';
    modal.className = 'product-modal-backdrop';
    modal.innerHTML = `
    <div class="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-product-title">
      <button class="modal-close-btn" aria-label="Close modal">&times;</button>
      <div class="product-modal-grid">
        <div class="product-modal-image-wrap">
          <img src="${resolveImageUrl(product.image)}" alt="${escapeHtml(product.name)}" class="product-modal-image">
        </div>
        <div class="product-modal-body">
          <p class="eyebrow">${escapeHtml((product.category || 'Collection').toUpperCase())}</p>
          <h2 id="modal-product-title">${escapeHtml(product.name)}</h2>
          <p class="product-modal-price">${formatPrice(product.price)}</p>
          <p class="product-modal-desc">${escapeHtml(product.description || 'Crafted with fine fabrics and timeless tailoring for effortless everyday style.')}</p>
          <div class="size-selector-wrap">
            <div class="size-selector-header">
              <span>Select Size</span>
              <span class="size-stock-label" id="modal-stock-label"></span>
            </div>
            <div class="size-options">
              ${sizes
        .map((s) => `
                  <button
                    type="button"
                    class="size-pill ${s.size === selectedSize ? 'active' : ''}"
                    data-size="${escapeHtml(s.size)}"
                    data-stock="${s.stock}"
                    ${s.stock <= 0 ? 'disabled' : ''}
                  >
                    ${escapeHtml(s.size)}
                  </button>`)
        .join('')}
            </div>
          </div>
          <div class="product-modal-actions">
            <button type="button" class="btn btn-primary modal-add-cart-btn">Add to Bag</button>
            <button type="button" class="btn btn-outline modal-wishlist-btn">
              ${Wishlist.has(product.id) ? 'Saved' : 'Save'}
            </button>
          </div>
          <a href="${detailHref}" class="modal-full-link">View Full Product Details</a>
        </div>
      </div>
    </div>
  `;
    document.body.appendChild(modal);
    const stockLabel = modal.querySelector('#modal-stock-label');
    const updateStockText = () => {
        const chosen = sizes.find((s) => s.size === selectedSize);
        if (stockLabel && chosen) {
            stockLabel.textContent = chosen.stock > 0 ? `${chosen.stock} in stock` : 'Out of stock';
        }
    };
    updateStockText();
    const closeModal = () => modal?.remove();
    modal.querySelector('.modal-close-btn')?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal)
            closeModal();
    });
    modal.querySelectorAll('.size-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
            selectedSize = btn.dataset.size || selectedSize;
            modal?.querySelectorAll('.size-pill').forEach((p) => p.classList.remove('active'));
            btn.classList.add('active');
            updateStockText();
        });
    });
    modal.querySelector('.modal-add-cart-btn')?.addEventListener('click', async () => {
        await Cart.add(product, selectedSize, 1);
        closeModal();
    });
    const wishBtn = modal.querySelector('.modal-wishlist-btn');
    wishBtn?.addEventListener('click', async () => {
        await Wishlist.toggle(product);
        wishBtn.textContent = Wishlist.has(product.id) ? 'Saved' : 'Save';
    });
}
/* Search Overlay */
function initSearchOverlay() {
    const searchButtons = document.querySelectorAll('.nav-actions button[aria-label="Search"]');
    if (searchButtons.length === 0)
        return;
    let overlay = document.getElementById('dhwani-search-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'dhwani-search-overlay';
        overlay.className = 'search-overlay';
        overlay.innerHTML = `
      <form class="search-overlay-form container" id="dhwani-search-form">
        <input
          type="search"
          id="dhwani-search-input"
          class="search-overlay-input"
          placeholder="Search tailored blazers, dresses, tees, leather..."
          aria-label="Search products"
          autocomplete="off"
        >
        <button type="submit" class="btn btn-primary">Search</button>
        <button type="button" class="search-close-btn" id="dhwani-search-close" aria-label="Close search">&times;</button>
      </form>
    `;
        document.body.appendChild(overlay);
        const input = document.getElementById('dhwani-search-input');
        document.getElementById('dhwani-search-close')?.addEventListener('click', () => {
            overlay?.classList.remove('active');
        });
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay)
                overlay?.classList.remove('active');
        });
        document.getElementById('dhwani-search-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const q = input.value.trim();
            const target = pageUrl('pages/shop.html') + (q ? `?search=${encodeURIComponent(q)}` : '');
            window.location.href = target;
        });
    }
    searchButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            overlay?.classList.add('active');
            setTimeout(() => {
                document.getElementById('dhwani-search-input')?.focus();
            }, 60);
        });
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            overlay?.classList.remove('active');
            document.getElementById('dhwani-product-modal')?.remove();
        }
    });
}
/* Navbar */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    function onScroll() {
        if (!navbar)
            return;
        if (window.scrollY > 24) {
            navbar.classList.add('scrolled');
        }
        else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    if (menuBtn && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove('active');
            menuBtn.setAttribute('aria-expanded', 'false');
            if (menuIcon)
                menuIcon.style.display = 'block';
            if (closeIcon)
                closeIcon.style.display = 'none';
        };
        menuBtn.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (menuIcon)
                menuIcon.style.display = isOpen ? 'none' : 'block';
            if (closeIcon)
                closeIcon.style.display = isOpen ? 'block' : 'none';
        });
        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                closeMenu();
            }
        });
    }
    const current = window.location.pathname.split('/').pop() || 'index.html';
    const currentCat = new URLSearchParams(window.location.search).get('cat');
    document.querySelectorAll('.nav-links a[data-page]').forEach((link) => {
        const linkCat = link.dataset.cat;
        if (current === 'shop.html' && currentCat && linkCat) {
            if (linkCat === currentCat)
                link.classList.add('active');
        }
        else if (link.dataset.page === current && !linkCat && (!currentCat || current !== 'shop.html')) {
            link.classList.add('active');
        }
    });
    initSearchOverlay();
    Cart.updateBadge();
    Wishlist.updateUI();
}
/* Product card */
function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    const imgSrc = resolveImageUrl(product.image);
    const detailHref = pageUrl(`pages/product.html?id=${encodeURIComponent(String(product.id))}`);
    const categoryLabel = product.category ? String(product.category) : 'Collection';
    card.innerHTML = `
    <div class="product-image-wrapper">
      <a href="${detailHref}" class="product-image-link" aria-label="${escapeHtml(product.name)}">
        <img src="${imgSrc}" alt="${escapeHtml(product.name)}" class="product-image" loading="lazy">
      </a>
      <div class="product-actions">
        <button type="button" class="card-action-btn quick-view-btn" aria-label="Quick view" title="Quick view">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
        </button>
        <button type="button" class="card-action-btn add-cart-btn" aria-label="Add to bag" title="Add to bag">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
        </button>
        <button type="button" class="card-action-btn wishlist-btn" data-wishlist-id="${product.id}" aria-label="Add to wishlist" aria-pressed="false" title="Add to wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>
      </div>
    </div>
    <div class="product-info">
      <span class="product-category-tag">${escapeHtml(categoryLabel)}</span>
      <h3 class="product-name"><a href="${detailHref}">${escapeHtml(product.name)}</a></h3>
      <p class="product-price">${formatPrice(product.price)}</p>
    </div>
  `;
    card.querySelector('.quick-view-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openProductModal(product);
    });
    const addCartBtn = card.querySelector('.add-cart-btn');
    if (addCartBtn) {
        addCartBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();
            await Cart.add(product);
            addCartBtn.classList.add('added');
            addCartBtn.setAttribute('aria-label', 'Added to bag');
            setTimeout(() => {
                addCartBtn.classList.remove('added');
                addCartBtn.setAttribute('aria-label', 'Add to bag');
            }, 1000);
        });
    }
    const wishlistBtn = card.querySelector('.wishlist-btn');
    if (wishlistBtn) {
        Wishlist.updateButton(wishlistBtn, Wishlist.has(product.id));
        wishlistBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();
            await Wishlist.toggle(product);
        });
    }
    return card;
}
function initFooter() {
    if (document.querySelector('.auth-page')) {
        const footer = document.querySelector('.footer');
        if (footer)
            footer.remove();
        return;
    }
    const year = document.getElementById('footer-year');
    if (year)
        year.textContent = new Date().getFullYear().toString();
}
const dhwaniReady = (async () => {
    const user = await Auth.ensureChecked();
    if (user) {
        await Promise.all([Cart.syncFromServer(), Wishlist.syncFromServer()]);
    }
})();
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initFooter();
    dhwaniReady.then(() => {
        Cart.updateBadge();
        Wishlist.updateUI();
    });
    window.addEventListener('storage', (event) => {
        if (event.key === 'cartItems')
            Cart.updateBadge();
        if (event.key === 'wishlistItems')
            Wishlist.updateUI();
    });
});
