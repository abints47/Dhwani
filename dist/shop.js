"use strict";
document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.getElementById('shop-products');
    if (!grid)
        return;
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('shop-sort');
    const searchBanner = document.getElementById('shop-search-status');
    const headingEl = document.getElementById('shop-heading');
    const countEl = document.getElementById('shop-count');
    const paginationWrap = document.getElementById('shop-pagination');
    const loadMoreBtn = document.getElementById('load-more-btn');
    const allowed = ['all', 'men', 'women', 'accessories'];
    const PAGE_SIZE = 12;
    const categoryTitles = {
        all: 'All Pieces',
        men: "Men's Edit",
        women: "Women's Edit",
        accessories: 'Accessories'
    };
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    let activeCategory = cat && allowed.includes(cat) ? cat : 'all';
    let activeSearch = (params.get('search') || '').trim();
    let activeSort = '';
    let currentList = [];
    let visibleCount = PAGE_SIZE;
    function updateHeading(count) {
        if (headingEl) {
            headingEl.textContent = categoryTitles[activeCategory] || 'Shop Collection';
        }
        if (countEl) {
            countEl.textContent = `${count} ${count === 1 ? 'piece' : 'pieces'}`;
        }
    }
    function updateSearchBanner(count) {
        if (!searchBanner)
            return;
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
    function renderSlice() {
        grid.innerHTML = '';
        if (currentList.length === 0) {
            if (paginationWrap)
                paginationWrap.style.display = 'none';
            grid.innerHTML = `
        <div class="empty-cart" style="grid-column: 1 / -1;">
          <h2>No pieces matched your filter</h2>
          <p>Try clearing your search or choosing another category.</p>
        </div>
      `;
            return;
        }
        const slice = currentList.slice(0, visibleCount);
        slice.forEach((product) => {
            grid.appendChild(createProductCard(product));
        });
        if (paginationWrap && loadMoreBtn) {
            if (visibleCount < currentList.length) {
                const remaining = currentList.length - visibleCount;
                paginationWrap.style.display = 'block';
                loadMoreBtn.textContent = `Load More (${remaining} remaining)`;
            }
            else {
                paginationWrap.style.display = 'none';
            }
        }
    }
    async function renderProducts() {
        grid.innerHTML = '<p class="loading-state">Loading collection...</p>';
        if (paginationWrap)
            paginationWrap.style.display = 'none';
        await dhwaniReady;
        currentList = await fetchCatalogProducts({
            category: activeCategory,
            search: activeSearch,
            sort: activeSort
        });
        visibleCount = PAGE_SIZE;
        updateHeading(currentList.length);
        updateSearchBanner(currentList.length);
        renderSlice();
    }
    function setActive(category) {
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
    loadMoreBtn?.addEventListener('click', () => {
        visibleCount += PAGE_SIZE;
        renderSlice();
    });
    setActive(activeCategory);
});
