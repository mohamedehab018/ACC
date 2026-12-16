(() => {
  const root = document.getElementById('item-root');
  if (!root) return;

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const imgSrc = (path) => (!path ? '' : /^(https?:)?\//.test(path) ? path : '/' + path);

  function showError(title, text) {
    root.innerHTML = `
      <div class="menu-empty">
        <h2>${escapeHTML(title)}</h2>
        <p>${escapeHTML(text)}</p>
        <a class="menu-empty__btn" href="menu.html">Back to menu</a>
      </div>`;
  }

  function render(item) {
    const available = item.isAvailable !== false;
    const image = item.image
      ? `<img src="${escapeHTML(imgSrc(item.image))}" alt="${escapeHTML(item.name)}" />`
      : '';

    root.innerHTML = `
      <article class="item-detail">
        <div class="item-detail__media">${image}</div>
        <div class="item-detail__body">
          <p class="eyebrow">${escapeHTML(item.category)}</p>
          <h1>${escapeHTML(item.name)}</h1>
          <p class="item-detail__price">${escapeHTML(item.price)} EGP</p>
          <p class="item-detail__desc">${escapeHTML(item.description || '')}</p>
          <button class="menu-empty__btn" type="button" data-add ${available ? '' : 'disabled'}>
            ${available ? 'Add to order' : 'Currently unavailable'}
          </button>
          <p class="item-detail__msg" data-msg hidden></p>
        </div>
      </article>`;

    const addButton = root.querySelector('[data-add]');
    addButton.addEventListener('click', () => {
      ACCCart.add(item);
      const message = root.querySelector('[data-msg]');
      message.textContent = `Added! You have ${ACCCart.count()} item(s) in your order.`;
      message.hidden = false;
    });
  }

  async function init() {
    const id = new URLSearchParams(window.location.search).get('id');
    if (!id) {
      showError('No item selected', 'Choose an item from the menu.');
      return;
    }

    root.innerHTML = '<div class="menu-empty" role="status"><h2>Loading…</h2></div>';
    try {
      if (!window.ACCApi) throw new Error('The menu service is unavailable. Refresh the page and try again.');
      render(await window.ACCApi.getMenuItem(id));
    } catch (error) {
      if (error.status === 400 || error.status === 404) {
        showError('Item not found', 'This item does not exist or was removed.');
      } else {
        showError("Couldn't load the item", error.message || 'Please check your connection and try again.');
      }
    }
  }

  init();
})();
