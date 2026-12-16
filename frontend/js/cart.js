window.ACCCart = (() => {
  const KEY = 'accCart';
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (error) {
      return [];
    }
  };
  const write = (cart) => localStorage.setItem(KEY, JSON.stringify(cart));

  return {
    get: read,
    count: () => read().reduce((total, item) => total + item.qty, 0),
    add(item, qty = 1) {
      const cart = read();
      const id = item._id || item.id;
      const found = cart.find((entry) => entry.id === id);
      if (found) found.qty += qty;
      else cart.push({ id, name: item.name, price: item.price, image: item.image, qty });
      write(cart);
      return cart;
    }
  };
})();
