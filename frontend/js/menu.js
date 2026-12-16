(() => {
  const categories = ['Coffee', 'Pastries', 'Desserts'];
  const state = { category: 'All', search: '' };
  const grid = document.getElementById('menu-grid');
  const count = document.getElementById('menu-count');
  const searchInput = document.getElementById('search');
  const buttons = Array.from(document.querySelectorAll('.category-btn'));

  if (!grid) return;

  let menuItems = [];
  let menuLoaded = false;
  let loadNumber = 0;

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  function filteredItems() {
    const query = state.search.trim().toLowerCase();
    return menuItems.filter((item) =>
      (state.category === 'All' || item.category === state.category) &&
      (!query || item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query))
    );
  }

  function itemHTML(item) {
    const image = item.image
      ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" width="112" height="112" loading="lazy" />`
      : '<span class="menu-item__placeholder" aria-hidden="true">ACC</span>';

    return `
      <a class="menu-item" href="menu-item.html?id=${encodeURIComponent(item._id)}">
        <div class="menu-item__media">${image}</div>
        <div class="menu-item__body">
          <div class="menu-item__top">
            <h3>${escapeHTML(item.name)}</h3>
            <span class="menu-item__dots" aria-hidden="true"></span>
            <span class="menu-item__price">${escapeHTML(item.price)} EGP</span>
          </div>
          <p>${escapeHTML(item.description)}</p>
        </div>
      </a>`;
  }

  function showEmpty(title, description, buttonText, action) {
    grid.innerHTML = `
      <div class="menu-empty" role="status">
        <h2>${escapeHTML(title)}</h2>
        <p></p>
        <button class="menu-empty__btn" type="button"></button>
      </div>`;
    grid.querySelector('p').textContent = description;
    const button = grid.querySelector('button');
    button.textContent = buttonText;
    button.addEventListener('click', action);
  }

  function renderMenu() {
    const items = filteredItems();
    if (items.length === 0) {
      showEmpty('No items found', 'Nothing on the menu matches your search. Try a different word or show everything.', 'Show full menu', () => {
        state.search = '';
        if (searchInput) searchInput.value = '';
        setCategory('All');
      });
      if (count) count.textContent = menuItems.length ? 'No items match these filters.' : 'No menu items are available.';
      return;
    }

    grid.innerHTML = categories.map((category) => {
      const group = items.filter((item) => item.category === category);
      if (!group.length) return '';
      const headingId = `cat-${category.toLowerCase()}`;
      return `
        <section class="menu-group" aria-labelledby="${headingId}">
          <h2 class="menu-group__title" id="${headingId}">${category}<small>${group.length} ${group.length === 1 ? 'item' : 'items'}</small></h2>
          <div class="menu-group__list">${group.map(itemHTML).join('')}</div>
        </section>`;
    }).join('');

    if (count) {
      count.textContent = items.length === menuItems.length
        ? `Showing all ${menuItems.length} items`
        : `Showing ${items.length} of ${menuItems.length} items`;
    }
  }

  function setCategory(category) {
    state.category = category;
    buttons.forEach((button) => {
      const active = button.dataset.category === category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (menuLoaded) renderMenu();
  }

  async function loadMenu() {
    const currentLoad = ++loadNumber;
    if (count) count.textContent = 'Loading menu…';
    grid.innerHTML = '<div class="menu-empty" role="status"><h2>Loading the menu</h2><p>Please wait a moment.</p></div>';

    try {
      if (!window.ACCApi) throw new Error('The menu service is unavailable. Refresh the page and try again.');
      const items = await window.ACCApi.getMenu();
      if (currentLoad !== loadNumber) return;
      if (!Array.isArray(items)) throw new Error('The menu response was not in the expected format.');
      menuItems = items;
      menuLoaded = true;
      renderMenu();
    } catch (error) {
      if (currentLoad !== loadNumber) return;
      if (count) count.textContent = 'Menu could not be loaded.';
      showEmpty('Menu unavailable', error.message || 'Please check your connection and try again.', 'Try again', loadMenu);
    }
  }

  buttons.forEach((button) => button.addEventListener('click', () => setCategory(button.dataset.category)));
  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      state.search = event.target.value;
      if (menuLoaded) renderMenu();
    });
  }

  const requestedCategory = new URLSearchParams(window.location.search).get('category');
  const initialCategory = requestedCategory && ['All', ...categories].find((category) =>
    category.toLowerCase() === requestedCategory.toLowerCase()
  );
  setCategory(initialCategory || 'All');
  loadMenu();
})();
