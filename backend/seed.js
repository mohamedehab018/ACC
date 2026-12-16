require('dotenv').config();

const dns = require('dns');
const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
const menuItems = require('./data');

async function seed() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not set. Add it to backend/.env before seeding.');
    }

    if (menuItems.length !== 24) {
      throw new Error(`Expected 24 menu items, found ${menuItems.length}.`);
    }

    try {
      await mongoose.connect(process.env.MONGODB_URI);
    } catch (connectError) {
      if (process.env.MONGODB_URI.startsWith('mongodb+srv://') && /querySrv\s+E(CONNREFUSED|SERVFAIL|TIMEOUT)/i.test(connectError.message)) {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
        await mongoose.connect(process.env.MONGODB_URI);
      } else {
        throw connectError;
      }
    }
    await MenuItem.deleteMany({});
    const insertedItems = await MenuItem.insertMany(menuItems);

    if (insertedItems.length !== 24) {
      throw new Error(`Expected to insert 24 menu items, inserted ${insertedItems.length}.`);
    }

    console.log(`Successfully seeded ${insertedItems.length} menu products.`);
  } catch (error) {
    console.error('Menu seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      try {
        await mongoose.disconnect();
      } catch (error) {
        console.error('Could not close the MongoDB connection:', error.message);
        process.exitCode = 1;
      }
    }
  }
}

seed();
