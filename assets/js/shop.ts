interface Product {
  id: number | string;
  category: string;
  [key: string]: any;
}

declare const PRODUCTS: Product[];
declare function createProductCard(product: Product): HTMLElement;

document.addEventListener('DOMContentLoaded', () => {
  // Must match the id used in pages/shop.html
  const grid = document.getElementById('shop-products');
  if (!grid) return;

  // If the shared data file failed to load, show a message instead of a blank page.
  if (typeof PRODUCTS === 'undefined') {
    grid.innerHTML =
      '<p class="empty-cart">Products could not be loaded. Please refresh the page.</p>';
    return;
  }

  const filterButtons = document.querySelectorAll<HTMLButtonElement>('.filter-btn');
  // These match the filter buttons and product categories used on the site.
  const allowed = ['all', 'men', 'women', 'accessories'];

  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  let activeCategory: string = cat && allowed.includes(cat) ? cat : 'all';

  function renderProducts(): void {
    const list =
      activeCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    grid!.innerHTML = '';
    list.forEach((product) => {
      grid!.appendChild(createProductCard(product));
    });
  }

  function setActive(category: string): void {
    activeCategory = category;
    filterButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });
    renderProducts();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => setActive(btn.dataset.category || 'all'));
  });

  setActive(activeCategory);
});
