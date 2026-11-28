document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('shop-products');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const params = new URLSearchParams(window.location.search);
  const allowed = ['all', 'men', 'women', 'accessories'];
  let activeCategory = allowed.includes(params.get('cat')) ? params.get('cat') : 'all';

  function renderProducts() {
    const filtered = activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

    grid.innerHTML = '';
    filtered.forEach((product) => {
      grid.appendChild(createProductCard(product));
    });
  }

  function setActive(category) {
    activeCategory = category;
    filterButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });
    renderProducts();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => setActive(btn.dataset.category));
  });

  setActive(activeCategory);
});
