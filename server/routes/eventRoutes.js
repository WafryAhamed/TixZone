const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect, authorize } = require('../middlewares/authMiddleware');
const Event = require('../models/Event');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif|webp/;
  const extMatch = allowed.test(path.extname(file.originalname).toLowerCase());
  const mimeMatch = allowed.test(file.mimetype);
  if (extMatch && mimeMatch) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });

// @desc    Get all events (with optional filters)
// @route   GET /api/events?search=&category=&location=
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { search, category, location } = req.query;
    let filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Only show published events to public
    filter.status = 'published';

    const events = await Event.find(filter)
      .populate('organizerId', 'name email')
      .sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Get current organizer's events
// @route   GET /api/events/organizer/my
// @access  Private/Organizer
router.get('/organizer/my', protect, authorize('organizer', 'admin'), async (req, res) => {
  try {
    const events = await Event.find({ organizerId: req.user._id })
      .populate('organizerId', 'name email')
      .sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizerId', 'name email');
    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid event ID' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Create an event
// @route   POST /api/events
// @access  Private/Organizer
router.post('/', protect, authorize('organizer', 'admin'), upload.single('bannerImage'), async (req, res) => {
  try {
    const { title, description, category, date, time, venue, location, ticketTypes } = req.body;

    if (!title || !description || !category || !date || !time || !venue) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    let parsedTicketTypes = [];
    if (ticketTypes) {
      parsedTicketTypes = typeof ticketTypes === 'string' ? JSON.parse(ticketTypes) : ticketTypes;
    }

    const event = new Event({
      title,
      description,
      category,
      date,
      time,
      venue,
      location: location || '',
      bannerImage: req.file ? `/uploads/${req.file.filename}` : '',
      organizerId: req.user._id,
      ticketTypes: parsedTicketTypes,
      status: 'published'
    });

    const createdEvent = await event.save();
    res.status(201).json(createdEvent);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private/Organizer/Admin
router.put('/:id', protect, authorize('organizer', 'admin'), upload.single('bannerImage'), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this event' });
    }

    event.title = req.body.title || event.title;
    event.description = req.body.description || event.description;
    event.category = req.body.category || event.category;
    event.date = req.body.date || event.date;
    event.time = req.body.time || event.time;
    event.venue = req.body.venue || event.venue;
    event.location = req.body.location !== undefined ? req.body.location : event.location;
    event.status = req.body.status || event.status;

    if (req.file) {
      event.bannerImage = `/uploads/${req.file.filename}`;
    }

    if (req.body.ticketTypes) {
      event.ticketTypes = typeof req.body.ticketTypes === 'string'
        ? JSON.parse(req.body.ticketTypes)
        : req.body.ticketTypes;
    }

    const updatedEvent = await event.save();
    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private/Organizer/Admin
router.delete('/:id', protect, authorize('organizer', 'admin'), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    if (event.organizerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await event.deleteOne();
    res.json({ message: 'Event removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
