const menuItems = [
  {
    name: 'Espresso',
    category: 'Coffee',
    price: 55,
    description: 'A short, bold shot with a thick golden crema.',
    image: '/images/menu/coffee/espresso.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Americano',
    category: 'Coffee',
    price: 60,
    description: 'Espresso lengthened with hot water for a smooth, clean cup.',
    image: '/images/menu/coffee/americano.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Macchiato',
    category: 'Coffee',
    price: 65,
    description: 'Espresso marked with a spoonful of steamed milk foam.',
    image: '/images/menu/coffee/macchiato.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Corretto',
    category: 'Coffee',
    price: 70,
    description: 'Espresso finished with a little sweet cream and a pinch of spice.',
    image: '/images/menu/coffee/corretto.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Cappuccino',
    category: 'Coffee',
    price: 80,
    description: 'Equal parts espresso, steamed milk and soft foam.',
    image: '/images/menu/coffee/cappuccino.jpeg',
    isAvailable: true,
    isFeatured: true
  },
  {
    name: 'Flat White',
    category: 'Coffee',
    price: 85,
    description: 'A double espresso with velvety milk and a thin microfoam.',
    image: '/images/menu/coffee/flat-white.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Latte',
    category: 'Coffee',
    price: 85,
    description: 'Espresso with plenty of steamed milk, light and creamy.',
    image: '/images/menu/coffee/latte.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Mocha',
    category: 'Coffee',
    price: 95,
    description: 'Espresso, dark chocolate and steamed milk, topped with cream.',
    image: '/images/menu/coffee/mocha-coffee-class.jpeg',
    isAvailable: true,
    isFeatured: true
  },
  {
    name: 'Butter Croissant',
    category: 'Pastries',
    price: 55,
    description: 'Flaky, golden and baked fresh every morning.',
    image: '/images/menu/pastries/butter-croissant.jpeg',
    isAvailable: true,
    isFeatured: true
  },
  {
    name: 'Chocolate Almond Croissant',
    category: 'Pastries',
    price: 85,
    description: 'Filled with chocolate and almond cream, finished with sliced almonds.',
    image: '/images/menu/pastries/chocolate-almond-croissant.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Toffee Praline Croissant',
    category: 'Pastries',
    price: 90,
    description: 'Crisp croissant layered with toffee and praline crunch.',
    image: '/images/menu/pastries/toffee-praline-croissant.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Brownie Croissant',
    category: 'Pastries',
    price: 90,
    description: 'A croissant baked around a fudgy brownie centre.',
    image: '/images/menu/pastries/brownie-croissant.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Chocolate Babka',
    category: 'Pastries',
    price: 80,
    description: 'Twisted, buttery brioche swirled with dark chocolate.',
    image: '/images/menu/pastries/chocolate-babka.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Chocolate Walnut Tart',
    category: 'Pastries',
    price: 95,
    description: 'Short pastry shell with a rich chocolate and walnut filling.',
    image: '/images/menu/pastries/chocolate-walnut-tart.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Cheesecake',
    category: 'Desserts',
    price: 110,
    description: 'Creamy baked cheesecake on a buttery biscuit base.',
    image: '/images/menu/desserts/cheesecake.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Tiramisu',
    category: 'Desserts',
    price: 115,
    description: 'Coffee-soaked sponge and mascarpone cream, dusted with cocoa.',
    image: '/images/menu/desserts/tiramisu.jpeg',
    isAvailable: true,
    isFeatured: true
  },
  {
    name: 'Carrot Cake',
    category: 'Desserts',
    price: 95,
    description: 'Spiced carrot cake with cream cheese frosting.',
    image: '/images/menu/desserts/carrot-cake.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Black Forest Cake',
    category: 'Desserts',
    price: 110,
    description: 'Chocolate sponge, whipped cream and dark cherries.',
    image: '/images/menu/desserts/black-forest-cake.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Chocolate Mousse Cake',
    category: 'Desserts',
    price: 110,
    description: 'Light chocolate mousse over a soft cocoa sponge.',
    image: '/images/menu/desserts/chocolate-mousse-cake.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    price: 120,
    description: 'Warm chocolate cake with a molten centre.',
    image: '/images/menu/desserts/chocolate-lava-cake.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Brownies',
    category: 'Desserts',
    price: 80,
    description: 'Dense, fudgy chocolate brownies with a crackly top.',
    image: '/images/menu/desserts/brownies.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Cinnamon Rolls',
    category: 'Desserts',
    price: 85,
    description: 'Soft rolls swirled with cinnamon sugar and glazed while warm.',
    image: '/images/menu/desserts/cinnamon-rolls.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Chocolate Drizzle Éclair',
    category: 'Desserts',
    price: 85,
    description: 'Choux pastry filled with cream and drizzled with chocolate.',
    image: '/images/menu/desserts/chocolate-drizzle-eclair.jpeg',
    isAvailable: true,
    isFeatured: false
  },
  {
    name: 'Fruit Custard Tart',
    category: 'Desserts',
    price: 90,
    description: 'Vanilla custard in a crisp tart shell, topped with fresh fruit.',
    image: '/images/menu/desserts/fruit-custard-tart.jpeg',
    isAvailable: true,
    isFeatured: false
  }
];

module.exports = menuItems;
