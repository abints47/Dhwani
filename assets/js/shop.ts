declare const dhwaniReady: Promise<void>;
declare function fetchCatalogProducts(params?: {
  category?: string;
  search?: string;
  featured?: boolean;
  sort?: string;
}): Promise<any[]>;
declare function createProductCard(product: any): HTMLElement;
declare function escapeHtml(text: unknown): string;

document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('shop-products');
  if (!grid) return;

  const filterButtons = document.querySelectorAll<HTMLButtonElement>('.filter-btn');
  const sortSelect = document.getElementById('shop-sort') as HTMLSelectElement | null;
  const searchBanner = document.getElementById('shop-search-status');
  const allowed = ['all', 'men', 'women', 'accessories'];

  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  let activeCategory: string = cat && allowed.includes(cat) ? cat : 'all';
  let activeSearch: string = (params.get('search') || '').trim();
  let activeSort: string = '';

  function updateSearchBanner(count: number): void {
    if (!searchBanner) return;
    if (!activeSearch) {
      searchBanner.innerHTML = '';
      searchBanner.style.display = 'none';
      return;
    }
    searchBanner.style.display = 'flex';
    searchBanner.innerHTML = `
      <span>Showing ${count} ${count === 1 ? 'result' : 'results'} for "<strong>${escapeHtml(activeSearch)}</strong>"</span>
      <button type="button" class="clear-search-btn" id="clear-search-btn">Clear search</button>
    `;
    document.getElementById('clear-search-btn')?.addEventListener('click', () => {
      activeSearch = '';
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.delete('search');
      window.history.replaceState({}, '', nextUrl.toString());
      renderProducts();
    });
  }

  async function renderProducts(): Promise<void> {
    grid!.innerHTML = '<p class="loading-state">Loading collection...</p>';
    await dhwaniReady;

    const list = await fetchCatalogProducts({
      category: activeCategory,
      search: activeSearch,
      sort: activeSort
    });

    updateSearchBanner(list.length);
    grid!.innerHTML = '';

    if (list.length === 0) {
      grid!.innerHTML = `
        <div class="empty-cart" style="grid-column: 1 / -1;">
          <h2>No pieces matched your filter</h2>
          <p>Try clearing your search or choosing another category.</p>
        </div>
      `;
      return;
    }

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

  sortSelect?.addEventListener('change', () => {
    activeSort = sortSelect.value;
    renderProducts();
  });

  setActive(activeCategory);
});
