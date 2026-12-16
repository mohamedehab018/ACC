const dns = require('dns');
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const MenuItem = require('./models/MenuItem');
const Reservation = require('./models/Reservation');

const app = express();
const frontendPath = path.join(__dirname, '..', 'frontend');
const categories = ['Coffee', 'Pastries', 'Desserts'];

app.use(cors());
app.use(express.json());

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

function sendValidationError(error, res) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    const details = error.errors
      ? Object.values(error.errors).map((item) => item.message)
      : [error.message];
    return res.status(400).json({ error: 'Invalid input.', details });
  }
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must be valid JSON.' });
  }
  console.error(error);
  return res.status(500).json({ error: 'An unexpected server error occurred.' });
}

function requireId(req, res, next) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid menu item ID.' });
  }
  return next();
}

function requireObjectBody(req, res, next) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Request body must be a JSON object.' });
  }
  return next();
}

app.get('/api/menu', async (req, res) => {
  try {
    const filter = {};
    const { category, available, featured, search, name, q } = req.query;

    if (category !== undefined) {
      if (!categories.includes(category)) {
        return res.status(400).json({ error: 'Category must be Coffee, Pastries, or Desserts.' });
      }
      filter.category = category;
    }

    const availability = available ?? req.query.isAvailable;
    if (availability !== undefined) {
      if (availability !== 'true' && availability !== 'false') {
        return res.status(400).json({ error: 'Availability must be true or false.' });
      }
      filter.isAvailable = availability === 'true';
    }

    if (featured !== undefined) {
      if (featured !== 'true' && featured !== 'false') {
        return res.status(400).json({ error: 'Featured must be true or false.' });
      }
      filter.isFeatured = featured === 'true';
    }

    const term = search ?? name ?? q;
    if (term !== undefined) {
      if (typeof term !== 'string') {
        return res.status(400).json({ error: 'Name search must be a string.' });
      }
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.name = { $regex: escaped, $options: 'i' };
    }

    const items = await MenuItem.find(filter).sort({ category: 1, name: 1 });
    return res.json(items);
  } catch (error) {
    return sendValidationError(error, res);
  }
});

app.get('/api/menu/:id', requireId, async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Menu item not found.' });
    return res.json(item);
  } catch (error) {
    return sendValidationError(error, res);
  }
});

app.post('/api/menu', requireObjectBody, async (req, res) => {
  try {
    const item = new MenuItem(req.body);
    await item.save();
    return res.status(201).json(item);
  } catch (error) {
    return sendValidationError(error, res);
  }
});

app.put('/api/menu/:id', requireId, requireObjectBody, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
      overwrite: false
    });
    if (!item) return res.status(404).json({ error: 'Menu item not found.' });
    return res.json(item);
  } catch (error) {
    return sendValidationError(error, res);
  }
});

app.delete('/api/menu/:id', requireId, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Menu item not found.' });
    return res.json({ message: 'Menu item deleted.', item });
  } catch (error) {
    return sendValidationError(error, res);
  }
});

app.get('/api/reservations', async (req, res) => {
  try {
    const filter = {};
    if (req.query.email !== undefined) {
      if (typeof req.query.email !== 'string') {
        return res.status(400).json({ error: 'Email must be a single address.' });
      }
      const email = req.query.email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Enter a valid email address.' });
      }
      filter.email = email;
    }

    const reservations = await Reservation.find(filter).sort({ createdAt: -1 });
    return res.json(reservations);
  } catch (error) {
    return sendValidationError(error, res);
  }
});

app.post('/api/reservations', requireObjectBody, async (req, res) => {
  try {
    const reservation = new Reservation(req.body);
    await reservation.save();
    return res.status(201).json(reservation);
  } catch (error) {
    return sendValidationError(error, res);
  }
});

app.patch('/api/reservations/:id/cancel', (req, res, next) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid reservation ID.' });
  }
  return next();
}, async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true, runValidators: true }
    );
    if (!reservation) return res.status(404).json({ error: 'Reservation not found.' });
    return res.json(reservation);
  } catch (error) {
    return sendValidationError(error, res);
  }
});

app.use(express.static(frontendPath));
app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));
app.use((error, req, res, next) => sendValidationError(error, res));

async function connectDatabase(uri) {
  try {
    await mongoose.connect(uri);
  } catch (error) {
    if (uri.startsWith('mongodb+srv://') && /querySrv\s+E(CONNREFUSED|SERVFAIL|TIMEOUT)/i.test(error.message)) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      await mongoose.connect(uri);
      return;
    }
    throw error;
  }
}

async function startServer() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing. Add it to backend/.env.');
  }

  await connectDatabase(process.env.MONGODB_URI);
  const port = Number(process.env.PORT) || 3000;
  const server = app.listen(port, () => {
    console.log(`ACC server listening at http://localhost:${port}`);
  });

  server.on('error', (error) => {
    console.error('Server error:', error.message);
    process.exitCode = 1;
  });

  mongoose.connection.on('error', (error) => {
    console.error('MongoDB connection error:', error.message);
  });

  return server;
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Could not start ACC server:', error.message);
    process.exitCode = 1;
  });
}

module.exports = { app, startServer };
