(() => {
  'use strict';
  const CART_KEY = 'accCart';
  const params = new URLSearchParams(window.location.search);
  const itemId = params.get('id');
  const message = document.getElementById('item-message');
  const details = document.getElementById('item-details');
  const image = document.getElementById('item-image');
  const name = document.getElementById('item-name');
  const category = document.getElementById('item-category');
  const price = document.getElementById('item-price');
  const description = document.getElementById('item-description');
  const availability = document.getElementById('item-availability');
  const quantity = document.getElementById('item-quantity');
  const addButton = document.getElementById('add-to-cart');
  const feedback = document.getElementById('cart-feedback');
  const cartItems = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartTotal = document.getElementById('cart-total');
  const clearCartButton = document.getElementById('clear-cart');
  let currentItem = null;

  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  function readCart() {
    try {
      const value = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (_) { return []; }
  }
  function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

  function renderCart() {
    const cart = readCart();
    const totalQuantity = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const total = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0);
    cartCount.textContent = `${totalQuantity} ${totalQuantity === 1 ? 'item' : 'items'}`;
    cartTotal.textContent = `${total.toFixed(2)} EGP`;
    if (!cart.length) {
      cartItems.innerHTML = '<p>Your cart is empty.</p>';
      return;
    }
    cartItems.innerHTML = cart.map((item) => `<div class="cart-row" data-id="${escapeHTML(item.id)}">
      <div><strong>${escapeHTML(item.name)}</strong><small>${Number(item.price).toFixed(2)} EGP each</small></div>
      <div class="cart-row-actions"><button type="button" data-action="minus" aria-label="Decrease quantity">−</button><span>${Number(item.quantity)}</span><button type="button" data-action="plus" aria-label="Increase quantity">+</button><button type="button" data-action="remove" aria-label="Remove item">×</button></div>
    </div>`).join('');
  }

  async function loadItem() {
    if (!itemId) {
      message.textContent = 'No product was selected. Return to the menu and choose an item.';
      return;
    }
    try {
      currentItem = await window.ACCApi.getMenuItem(itemId);
      if (!currentItem || !currentItem._id) throw new Error('Menu item was not found.');
      document.title = `${currentItem.name} | Alex Coffee Corner`;
      image.src = currentItem.image || '';
      image.alt = currentItem.name || 'Menu item';
      name.textContent = currentItem.name;
      category.textContent = currentItem.category || '';
      price.textContent = `${currentItem.price} EGP`;
      description.textContent = currentItem.description || '';
      availability.textContent = currentItem.isAvailable === false ? 'Currently unavailable' : 'Available';
      if (currentItem.isAvailable === false) addButton.disabled = true;
      details.hidden = false;
      message.hidden = true;
    } catch (error) {
      message.textContent = error.message || 'Could not load this menu item.';
    }
  }

  addButton.addEventListener('click', () => {
    if (!currentItem) return;
    const amount = Math.max(1, Math.min(20, Number.parseInt(quantity.value, 10) || 1));
    const cart = readCart();
    const id = String(currentItem._id);
    const existing = cart.find((entry) => String(entry.id) === id);
    if (existing) existing.quantity = Math.min(99, Number(existing.quantity) + amount);
    else cart.push({ id, name: currentItem.name, price: Number(currentItem.price), image: currentItem.image, quantity: amount });
    saveCart(cart);
    feedback.textContent = `${currentItem.name} added to your order.`;
    renderCart();
  });

  cartItems.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const row = button.closest('.cart-row');
    const id = row && row.dataset.id;
    let cart = readCart();
    const item = cart.find((entry) => String(entry.id) === String(id));
    if (!item) return;
    if (button.dataset.action === 'plus') item.quantity = Math.min(99, Number(item.quantity) + 1);
    if (button.dataset.action === 'minus') item.quantity = Number(item.quantity) - 1;
    if (button.dataset.action === 'remove' || item.quantity <= 0) cart = cart.filter((entry) => String(entry.id) !== String(id));
    saveCart(cart);
    renderCart();
  });

  clearCartButton.addEventListener('click', () => { saveCart([]); renderCart(); });
  renderCart();
  loadItem();
})();
