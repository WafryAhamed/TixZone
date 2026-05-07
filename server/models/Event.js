const mongoose = require('mongoose');

const ticketTypeSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  total: {
    type: Number,
    required: true,
    min: 1,
  },
  sold: {
    type: Number,
    default: 0,
    min: 0,
  }
});

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Music', 'Tech', 'Sports', 'Art', 'Food', 'Business', 'Education', 'Health', 'Other'],
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  venue: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    default: '',
  },
  bannerImage: {
    type: String,
  },
  organizerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'cancelled'],
    default: 'published',
  },
  ticketTypes: [ticketTypeSchema]
}, { timestamps: true });

// Virtual for total capacity
eventSchema.virtual('totalCapacity').get(function () {
  return this.ticketTypes.reduce((acc, t) => acc + t.total, 0);
});

// Virtual for total sold
eventSchema.virtual('totalSold').get(function () {
  return this.ticketTypes.reduce((acc, t) => acc + t.sold, 0);
});

eventSchema.set('toJSON', { virtuals: true });
eventSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Event', eventSchema);
