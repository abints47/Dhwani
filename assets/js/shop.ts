interface Product {
  id: number | string;
  category: string;
  [key: string]: any;
}

declare const PRODUCTS: Product[];
declare function createProductCard(product: Product): HTMLElement;

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('shop-grid'); // adjust ID if yours differs
  if (!grid) return;

  const filterButtons = document.querySelectorAll<HTMLButtonElement>('.filter-btn'); // adjust selector if needed
  const allowed = ['all', 'rings', 'necklaces', 'earrings', 'bracelets']; // keep your existing array

  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  let activeCategory: string = cat && allowed.includes(cat) ? cat : 'all';

  function renderProducts(): void {
    if (!grid) return;

    const list =
      activeCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    grid.innerHTML = '';
    list.forEach((product) => {
      grid.appendChild(createProductCard(product));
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