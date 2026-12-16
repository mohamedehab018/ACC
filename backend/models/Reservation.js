const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address.']
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true,
    trim: true,
    match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Enter a valid time in HH:mm format.']
  },
  guests: {
    type: Number,
    required: true,
    min: [1, 'A reservation must have at least 1 guest.'],
    max: [20, 'A reservation can have at most 20 guests.']
  },
  note: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['requested', 'confirmed', 'cancelled'],
    default: 'requested'
  }
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);
