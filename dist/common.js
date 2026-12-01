"use strict";
const ASSET_BASE = window.location.pathname.replace(/\\/g, '/').includes('/pages/') ? '../' : '';
// Absolute project root, so saved images work from any page (root or /pages/).
const SITE_ROOT = new URL(ASSET_BASE || './', window.location.href);
function resolveImageUrl(image) {
    if (!image)
        return image;
    try {
        return new URL(image, SITE_ROOT).href;
    }
    catch (error) {
        return image;
    }
}
function normalizeProductForStorage(product) {
    return { product, image: resolveImageUrl(product.image) };
}
// Fallback only: used when a product has no valid price (e.g. from MongoDB).
const SAMPLE_PRICE = 999;
const PRODUCTS = [
    // Men's Collection
    { id: 1, name: 'Midnight Velvet Blazer', price: 4999, category: 'men', image: ASSET_BASE + 'assets/images/products/1.jpg' },
    { id: 2, name: 'Urban Street Jacket', price: 3499, category: 'men', image: ASSET_BASE + 'assets/images/products/2.jpg' },
    { id: 4, name: 'Essential Noir Tee', price: 1299, category: 'men', image: ASSET_BASE + 'assets/images/products/4.jpg' },
    { id: 8, name: 'Slim Fit Chinos', price: 2499, category: 'men', image: ASSET_BASE + 'assets/images/products/8.jpg' },
    // Accessories
    { id: 5, name: 'Classic Silk Scarf', price: 1499, category: 'accessories', image: ASSET_BASE + 'assets/images/products/5.jpg' },
    { id: 6, name: 'Leather Crossbody', price: 3999, category: 'accessories', image: ASSET_BASE + 'assets/images/products/6.jpg' },
    // Women's Collection
    { id: 3, name: 'Golden Hour Dress', price: 4599, category: 'women', image: ASSET_BASE + 'assets/images/products/3.jpg' },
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
const FEATURED_PRODUCTS = [
    { id: 1, name: 'Midnight Velvet Blazer', price: 4999, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop' },
    { id: 2, name: 'Urban Street Jacket', price: 3499, image: ASSET_BASE + 'assets/images/products/2.jpg' },
    { id: 3, name: 'Golden Hour Dress', price: 4599, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983&auto=format&fit=crop' },
    { id: 4, name: 'Essential Noir Tee', price: 1299, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1887&auto=format&fit=crop' }
];
// MongoDB documents that have no price yet fall back to the sample price.
function normalizePrice(value) {
    const price = Number(value);
    return Number.isFinite(price) && price >= 0 ? price : SAMPLE_PRICE;
}
function formatPrice(amount) {
    return '₹' + normalizePrice(amount).toLocaleString('en-IN', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}
/* Cart */
const Cart = {
    getItems() {
        const data = localStorage.getItem('cartItems');
        if (!data)
            return [];
        try {
            const items = JSON.parse(data);
            return Array.isArray(items)
                ? items.map((item) => ({ ...item, image: resolveImageUrl(item.image) }))
                : [];
        }
        catch (error) {
            return [];
        }
    },
    save(items) {
        localStorage.setItem('cartItems', JSON.stringify(items));
    },
    add(product) {
        const items = this.getItems();
        const existing = items.find((item) => item.id === product.id);
        if (existing) {
            existing.quantity += 1;
        }
        else {
            items.push({ ...normalizeProductForStorage(product), quantity: 1 });
        }
        this.save(items);
        this.updateBadge();
    },
    remove(productId) {
        const items = this.getItems().filter((item) => item.id !== productId);
        this.save(items);
        this.updateBadge();
    },
    updateQuantity(productId, amount) {
        const items = this.getItems().map((item) => {
            if (item.id === productId) {
                const newQuantity = Math.max(1, item.quantity + amount);
                return { ...item, quantity: newQuantity };
            }
            return item;
        });
        this.save(items);
        this.updateBadge();
    },
    clear() {
        this.save([]);
        this.updateBadge();
    },
    getTotal() {
        return this.getItems().reduce((total, item) => total + normalizePrice(item.price) * item.quantity, 0);
    },
    getCount() {
        return this.getItems().reduce((count, item) => count + item.quantity, 0);
    },
    updateBadge() {
        const badge = document.getElementById('cart-badge');
        if (badge)
            badge.textContent = this.getCount();
    }
};
/* Wishlist */
const Wishlist = {
    getItems() {
        try {
            const data = localStorage.getItem('wishlistItems');
            const items = data ? JSON.parse(data) : [];
            return Array.isArray(items)
                ? items.map((item) => ({ ...item, image: resolveImageUrl(item.image) }))
                : [];
        }
        catch (error) {
            return [];
        }
    },
    save(items) {
        localStorage.setItem('wishlistItems', JSON.stringify(items));
    },
    has(productId) {
        return this.getItems().some((item) => item.id === Number(productId));
    },
    add(product) {
        if (this.has(product.id))
            return;
        const items = this.getItems();
        items.push(normalizeProductForStorage(product));
        this.save(items);
        this.updateUI();
    },
    remove(productId) {
        const id = Number(productId);
        this.save(this.getItems().filter((item) => item.id !== id));
        this.updateUI();
    },
    toggle(product) {
        if (this.has(product.id)) {
            this.remove(product.id);
        }
        else {
            this.add(product);
        }
    },
    clear() {
        this.save([]);
        this.updateUI();
    },
    getCount() {
        return this.getItems().length;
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
        const savedIds = new Set(this.getItems().map((item) => item.id));
        document.querySelectorAll('.wishlist-btn[data-wishlist-id]').forEach((button) => {
            this.updateButton(button, savedIds.has(Number(button.dataset.wishlistId)));
        });
        document.querySelectorAll('#wishlist-badge').forEach((badge) => {
            badge.textContent = savedIds.size.toString();
        });
    }
};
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
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        }
        else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (menuIcon)
                menuIcon.style.display = isOpen ? 'none' : 'block';
            if (closeIcon)
                closeIcon.style.display = isOpen ? 'block' : 'none';
        });
        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuBtn.setAttribute('aria-expanded', 'false');
                if (menuIcon)
                    menuIcon.style.display = 'block';
                if (closeIcon)
                    closeIcon.style.display = 'none';
            });
        });
    }
    // Active link
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a[data-page]').forEach((link) => {
        if (link.dataset.page === current) {
            link.classList.add('active');
        }
    });
    Cart.updateBadge();
    Wishlist.updateUI();
}
/* Product card */
function createProductCard(product) {
    console.log("loaded");
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
    <div class="product-image-wrapper">
      <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
      <div class="product-actions">
        <button class="card-action-btn add-cart-btn" aria-label="Add to cart" title="Add to cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
        </button>
        <button class="card-action-btn wishlist-btn" data-wishlist-id="${product.id}" aria-label="Add to wishlist" aria-pressed="false" title="Add to wishlist">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>
      </div>
    </div>
    <div class="product-info">
      <h3 class="product-name">${product.name}</h3>
      <p class="product-price">${formatPrice(product.price)}</p>
    </div>
  `;
    const addCartBtn = card.querySelector('.add-cart-btn');
    if (addCartBtn) {
        addCartBtn.addEventListener('click', () => {
            Cart.add(product);
            addCartBtn.classList.add('added');
            addCartBtn.setAttribute('aria-label', 'Added to cart');
            setTimeout(() => {
                addCartBtn.classList.remove('added');
                addCartBtn.setAttribute('aria-label', 'Add to cart');
            }, 1000);
        });
    }
    const wishlistBtn = card.querySelector('.wishlist-btn');
    if (wishlistBtn) {
        Wishlist.updateButton(wishlistBtn, Wishlist.has(product.id));
        wishlistBtn.addEventListener('click', () => Wishlist.toggle(product));
    }
    return card;
}
const initRun = () => {
    console.log("init run loaded");
    try {
        PRODUCTS.forEach((product) => {
            createProductCard(product); // Preload product cards for wishlist buttons
        });
    }
    catch (error) {
        console.log(error);
    }
};
initRun();
/* Footer year */
function initFooter() {
    // Auth pages (login/signup) fill the viewport, so they have no footer.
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
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initFooter();
    // Keep counts in sync when another tab changes storage.
    window.addEventListener('storage', (event) => {
        if (event.key === 'cartItems')
            Cart.updateBadge();
        if (event.key === 'wishlistItems')
            Wishlist.updateUI();
    });
});
