/* Cart */
const Cart = {
  getItems() {
    const data = localStorage.getItem('cartItems');
    return data ? JSON.parse(data) : [];
  },

  save(items) {
    localStorage.setItem('cartItems', JSON.stringify(items));
  },

  add(product) {
    const items = this.getItems();
    const existing = items.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ ...product, quantity: 1 });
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
    return this.getItems().reduce((total, item) => total + item.price * item.quantity, 0);
  },

  getCount() {
    return this.getItems().reduce((count, item) => count + item.quantity, 0);
  },

  updateBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) badge.textContent = this.getCount();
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
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll);
  onScroll();

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (menuIcon) menuIcon.style.display = isOpen ? 'none' : 'block';
      if (closeIcon) closeIcon.style.display = isOpen ? 'block' : 'none';
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
        if (menuIcon) menuIcon.style.display = 'block';
        if (closeIcon) closeIcon.style.display = 'none';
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
}

/* Product card */
function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';

  card.innerHTML = `
    <div class="product-image-wrapper">
      <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
      <div class="product-actions">
        <button class="card-action-btn add-cart-btn" aria-label="Add to cart" title="Add to cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
        </button>
        <button class="card-action-btn wishlist-btn" aria-label="Add to wishlist" title="Add to wishlist">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>
      </div>
    </div>
    <div class="product-info">
      <h3 class="product-name">${product.name}</h3>
      <p class="product-price">$${product.price.toFixed(2)}</p>
    </div>
  `;

  card.querySelector('.add-cart-btn').addEventListener('click', () => {
    Cart.add(product);
    const btn = card.querySelector('.add-cart-btn');
    btn.classList.add('added');
    btn.setAttribute('aria-label', 'Added to cart');
    setTimeout(() => {
      btn.classList.remove('added');
      btn.setAttribute('aria-label', 'Add to cart');
    }, 1000);
  });

  return card;
}

/* Footer year */
function initFooter() {
  const year = document.getElementById('footer-year');
  if (year) year.textContent = new Date().getFullYear();

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input && input.value) {
        input.value = '';
        alert('Thanks for subscribing!');
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFooter();
});
