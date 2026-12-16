(() => {
  'use strict';

  const categories = ['Coffee', 'Pastries', 'Desserts'];
  const state = { category: 'All', search: '' };
  const grid = document.getElementById('menu-grid');
  const count = document.getElementById('menu-count');
  const searchInput = document.getElementById('search');
  const buttons = Array.from(document.querySelectorAll('.category-btn'));
  if (!grid) return;

  let menuItems = [];
  let loadNumber = 0;

  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  function filteredItems() {
    const query = state.search.trim().toLowerCase();
    return menuItems.filter((item) => !query ||
      String(item.name || '').toLowerCase().includes(query) ||
      String(item.description || '').toLowerCase().includes(query));
  }

  function itemHTML(item) {
    const id = encodeURIComponent(item._id || item.id || '');
    const image = item.image
      ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" width="112" height="112" loading="lazy" />`
      : '<span class="menu-item__placeholder" aria-hidden="true">ACC</span>';
    return `
      <a class="menu-item menu-item--link" href="menu-item.html?id=${id}" aria-label="View ${escapeHTML(item.name)} details">
        <div class="menu-item__media">${image}</div>
        <div class="menu-item__body">
          <div class="menu-item__top">
            <h3>${escapeHTML(item.name)}</h3>
            <span class="menu-item__dots" aria-hidden="true"></span>
            <span class="menu-item__price">${escapeHTML(item.price)} EGP</span>
          </div>
          <p>${escapeHTML(item.description)}</p>
          <span class="menu-item__details-link">View details →</span>
        </div>
      </a>`;
  }

  function showMessage(title, description, buttonText, action) {
    grid.innerHTML = `<div class="menu-empty" role="status"><h2>${escapeHTML(title)}</h2><p>${escapeHTML(description)}</p><button class="menu-empty__btn" type="button">${escapeHTML(buttonText)}</button></div>`;
    grid.querySelector('button').addEventListener('click', action);
  }

  function renderMenu() {
    const items = filteredItems();
    if (!items.length) {
      showMessage('No items found', 'Nothing on the menu matches your search. Try another word or category.', 'Show all items', () => {
        state.search = '';
        if (searchInput) searchInput.value = '';
        setCategory('All');
      });
      if (count) count.textContent = 'No menu items match your filters.';
      return;
    }

    const groups = state.category === 'All' ? categories : [state.category];
    grid.innerHTML = groups.map((category) => {
      const group = items.filter((item) => item.category === category);
      if (!group.length) return '';
      const headingId = `cat-${category.toLowerCase()}`;
      return `<section class="menu-group" aria-labelledby="${headingId}">
        <h2 class="menu-group__title" id="${headingId}">${escapeHTML(category)}<small>${group.length} ${group.length === 1 ? 'item' : 'items'}</small></h2>
        <div class="menu-group__list">${group.map(itemHTML).join('')}</div>
      </section>`;
    }).join('');
    if (count) count.textContent = `Showing ${items.length} ${items.length === 1 ? 'item' : 'items'}`;
  }

  async function loadMenu() {
    const thisLoad = ++loadNumber;
    if (count) count.textContent = 'Loading menu…';
    grid.innerHTML = '<div class="menu-empty" role="status"><h2>Loading the menu</h2><p>Please wait a moment.</p></div>';
    try {
      if (!window.ACCApi) throw new Error('Menu API is unavailable.');
      const filters = state.category === 'All' ? {} : { category: state.category };
      const items = await window.ACCApi.getMenu(filters);
      if (thisLoad !== loadNumber) return;
      if (!Array.isArray(items)) throw new Error('Unexpected menu response.');
      menuItems = items;
      renderMenu();
    } catch (error) {
      if (thisLoad !== loadNumber) return;
      if (count) count.textContent = 'Menu could not be loaded.';
      showMessage('Menu unavailable', error.message || 'Please try again.', 'Try again', loadMenu);
    }
  }

  function setCategory(category) {
    if (!['All', ...categories].includes(category)) category = 'All';
    state.category = category;
    buttons.forEach((button) => {
      const active = button.dataset.category === category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    loadMenu();
  }

  buttons.forEach((button) => button.addEventListener('click', () => setCategory(button.dataset.category)));
  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      state.search = event.target.value;
      renderMenu();
    });
  }

  const requested = new URLSearchParams(window.location.search).get('category');
  const initial = requested && ['All', ...categories].find((value) => value.toLowerCase() === requested.toLowerCase());
  setCategory(initial || 'All');
})();
