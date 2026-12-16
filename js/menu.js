
(() => {
  const IMG = '../images/menu/';

  const menuItems = [
    { id: 1,  name: 'Espresso',           category: 'Coffee',   price: 55,  image: IMG + 'coffee/espresso.jpeg',     description: 'A short, bold shot with a thick golden crema.' },
    { id: 2,  name: 'Americano',          category: 'Coffee',   price: 60,  image: IMG + 'coffee/americano.jpeg',    description: 'Espresso lengthened with hot water for a smooth, clean cup.' },
    { id: 3,  name: 'Macchiato',          category: 'Coffee',   price: 65,  image: IMG + 'coffee/macchiato.jpeg',    description: 'Espresso marked with a spoonful of steamed milk foam.' },
    { id: 4,  name: 'Corretto',           category: 'Coffee',   price: 70,  image: IMG + 'coffee/corretto.jpeg',     description: 'Espresso finished with a little sweet cream and a pinch of spice.' },
    { id: 5,  name: 'Cappuccino',         category: 'Coffee',   price: 80,  image: IMG + 'coffee/cappuccino.jpeg',   description: 'Equal parts espresso, steamed milk and soft foam.' },
    { id: 6,  name: 'Flat White',         category: 'Coffee',   price: 85,  image: IMG + 'coffee/flat-white.jpeg',   description: 'A double espresso with velvety milk and a thin microfoam.' },
    { id: 7,  name: 'Latte',              category: 'Coffee',   price: 85,  image: IMG + 'coffee/latte.jpeg',        description: 'Espresso with plenty of steamed milk, light and creamy.' },
    { id: 8,  name: 'Mocha',              category: 'Coffee',   price: 95,  image: IMG + 'coffee/mocha-coffee-class.jpeg', description: 'Espresso, dark chocolate and steamed milk, topped with cream.' },
    { id: 9,  name: 'Butter Croissant',            category: 'Pastries', price: 55, image: IMG + 'pastries/butter-croissant.jpeg',           description: 'Flaky, golden and baked fresh every morning.' },
    { id: 10, name: 'Chocolate Almond Croissant',  category: 'Pastries', price: 85, image: IMG + 'pastries/chocolate-almond-croissant.jpeg', description: 'Filled with chocolate and almond cream, finished with sliced almonds.' },
    { id: 11, name: 'Toffee Praline Croissant',    category: 'Pastries', price: 90, image: IMG + 'pastries/toffee-praline-croissant.jpeg',   description: 'Crisp croissant layered with toffee and praline crunch.' },
    { id: 12, name: 'Brownie Croissant',           category: 'Pastries', price: 90, image: IMG + 'pastries/brownie-croissant.jpeg',          description: 'A croissant baked around a fudgy brownie centre.' },
    { id: 13, name: 'Chocolate Babka',             category: 'Pastries', price: 80, image: IMG + 'pastries/chocolate-babka.jpeg',            description: 'Twisted, buttery brioche swirled with dark chocolate.' },
    { id: 14, name: 'Chocolate Walnut Tart',       category: 'Pastries', price: 95, image: IMG + 'pastries/chocolate-walnut-tart.jpeg',      description: 'Short pastry shell with a rich chocolate and walnut filling.' },
    { id: 15, name: 'Cheesecake',              category: 'Desserts', price: 110, image: IMG + 'desserts/cheesecake.jpeg',               description: 'Creamy baked cheesecake on a buttery biscuit base.' },
    { id: 16, name: 'Tiramisu',                category: 'Desserts', price: 115, image: IMG + 'desserts/tiramisu.jpeg',                 description: 'Coffee-soaked sponge and mascarpone cream, dusted with cocoa.' },
    { id: 17, name: 'Carrot Cake',             category: 'Desserts', price: 95,  image: IMG + 'desserts/carrot-cake.jpeg',              description: 'Spiced carrot cake with cream cheese frosting.' },
    { id: 18, name: 'Black Forest Cake',       category: 'Desserts', price: 110, image: IMG + 'desserts/black-forest-cake.jpeg',        description: 'Chocolate sponge, whipped cream and dark cherries.' },
    { id: 19, name: 'Chocolate Mousse Cake',   category: 'Desserts', price: 110, image: IMG + 'desserts/chocolate-mousse-cake.jpeg',    description: 'Light chocolate mousse over a soft cocoa sponge.' },
    { id: 20, name: 'Chocolate Lava Cake',     category: 'Desserts', price: 120, image: IMG + 'desserts/chocolate-lava-cake.jpeg',      description: 'Warm chocolate cake with a molten centre.' },
    { id: 21, name: 'Brownies',                category: 'Desserts', price: 80,  image: IMG + 'desserts/brownies.jpeg',                 description: 'Dense, fudgy chocolate brownies with a crackly top.' },
    { id: 22, name: 'Cinnamon Rolls',          category: 'Desserts', price: 85,  image: IMG + 'desserts/cinnamon-rolls.jpeg',           description: 'Soft rolls swirled with cinnamon sugar and glazed while warm.' },
    { id: 23, name: 'Chocolate Drizzle Éclair', category: 'Desserts', price: 85, image: IMG + 'desserts/chocolate-drizzle-eclair.jpeg', description: 'Choux pastry filled with cream and drizzled with chocolate.' },
    { id: 24, name: 'Fruit Custard Tart',      category: 'Desserts', price: 90,  image: IMG + 'desserts/fruit-custard-tart.jpeg',       description: 'Vanilla custard in a crisp tart shell, topped with fresh fruit.' }
  ];

  const CATEGORY_ORDER = ['Coffee', 'Pastries', 'Desserts'];
  const state = { category: 'All', search: '' };

  const grid = document.getElementById('menu-grid');
  const searchInput = document.getElementById('search');
  const buttons = Array.from(document.querySelectorAll('.category-btn'));
  if (!grid) return;

  const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function getFiltered() 
  {
    const query = state.search.trim().toLowerCase();
    return menuItems.filter((item) =>
      (state.category === 'All' || item.category === state.category) &&
      (!query || item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query))
    );
  }

  function itemHTML(item) 
  {
    const img = item.image
      ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" width="112" height="112" loading="lazy" />`
      : `<span class="menu-item__placeholder" aria-hidden="true">ACC</span>`;
    return `
    <article class="menu-item">
    <div class="menu-item__media">${img}</div>
    <div class="menu-item__body">
      <div class="menu-item__top">
        <h3>${escapeHTML(item.name)}</h3>
        <span class="menu-item__dots" aria-hidden="true"></span>
        <span class="menu-item__price">${item.price} EGP</span>
      </div>
          <p>${escapeHTML(item.description)}</p>
    </div>
      </article>`;
  }

  function renderMenu() 
  {
    const items = getFiltered();
    const total = menuItems.length;

    if (items.length === 0) 
    {
      grid.innerHTML = `
        <div class="menu-empty">
          <h2>No items found</h2>
          <p>Nothing on the menu matches your search. Try a different word or show everything.</p>
          <button class="menu-empty__btn" type="button" data-reset>Show full menu</button>
        </div>`;
      countEl.textContent = 'No items found';
      return;
    }

    grid.innerHTML = CATEGORY_ORDER
      .map((cat) => {
        const group = items.filter((item) => item.category === cat);
        if (!group.length) return '';
        const id = `cat-${cat.toLowerCase()}`;
        return `
          <section class="menu-group" aria-labelledby="${id}">
            <h2 class="menu-group__title" id="${id}">${cat}<small>${group.length} ${group.length === 1 ? 'item' : 'items'}</small></h2>
            <div class="menu-group__list">${group.map(itemHTML).join('')}</div>
          </section>`;
      })
      .join('');

    countEl.textContent = items.length === total
      ? `Showing all ${total} items`
      : `Showing ${items.length} of ${total} items`;
  }

  function setCategory(category)
   {
    state.category = category;
    buttons.forEach((btn) => {
      const active = btn.dataset.category === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderMenu();
  }

  buttons.forEach((btn) => btn.addEventListener('click', () => setCategory(btn.dataset.category)));

  searchInput.addEventListener('input', (event) => {
    state.search = event.target.value;
    renderMenu();
  });

  grid.addEventListener('click', (event) => {
    if (!event.target.closest('[data-reset]')) return;
    state.search = '';
    searchInput.value = '';
    setCategory('All');
    searchInput.focus();
  });
  const requested = new URLSearchParams(window.location.search).get('category');
  const match = requested && ['All', ...CATEGORY_ORDER].find((c) => c.toLowerCase() === requested.toLowerCase());
  setCategory(match || 'All');
})();