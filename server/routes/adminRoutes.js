const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middlewares/authMiddleware');
const User = require('../models/User');
const Event = require('../models/Event');
const Ticket = require('../models/Ticket');

// @desc    Get admin stats
// @route   GET /api/admin/stats
// @access  Private/Admin
router.get('/stats', protect, authorize('admin'), async (req, res) => {
  try {
    const usersCount = await User.countDocuments({ role: 'user' });
    const organizersCount = await User.countDocuments({ role: 'organizer' });
    const eventsCount = await Event.countDocuments();
    const ticketsCount = await Ticket.countDocuments();

    // Calculate total revenue
    const revenueResult = await Ticket.aggregate([
      { $group: { _id: null, totalRevenue: { $sum: '$totalPrice' } } }
    ]);
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    res.json({
      activeUsers: usersCount,
      activeOrganizers: organizersCount,
      totalEvents: eventsCount,
      totalTicketsSold: ticketsCount,
      totalRevenue
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Get all users list
// @route   GET /api/admin/users
// @access  Private/Admin
router.get('/users', protect, authorize('admin'), async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Get all events (admin)
// @route   GET /api/admin/events
// @access  Private/Admin
router.get('/events', protect, authorize('admin'), async (req, res) => {
  try {
    const events = await Event.find({})
      .populate('organizerId', 'name email')
      .sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Get all tickets (admin)
// @route   GET /api/admin/tickets
// @access  Private/Admin
router.get('/tickets', protect, authorize('admin'), async (req, res) => {
  try {
    const tickets = await Ticket.find({})
      .populate('userId', 'name email')
      .populate('eventId', 'title date venue')
      .sort({ purchaseDate: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Get reports / analytics
// @route   GET /api/admin/reports
// @access  Private/Admin
router.get('/reports', protect, authorize('admin'), async (req, res) => {
  try {
    // Category breakdown
    const categoryStats = await Event.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Monthly ticket sales (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlySales = await Ticket.aggregate([
      { $match: { purchaseDate: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$purchaseDate' } },
          count: { $sum: '$quantity' },
          revenue: { $sum: '$totalPrice' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Top events by sales
    const topEvents = await Ticket.aggregate([
      { $group: { _id: '$eventId', ticketsSold: { $sum: '$quantity' }, revenue: { $sum: '$totalPrice' } } },
      { $sort: { revenue: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'events',
          localField: '_id',
          foreignField: '_id',
          as: 'event'
        }
      },
      { $unwind: '$event' },
      {
        $project: {
          eventTitle: '$event.title',
          ticketsSold: 1,
          revenue: 1
        }
      }
    ]);

    res.json({
      categoryStats,
      monthlySales,
      topEvents
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Approve organizer
// @route   PUT /api/admin/approve-organizer/:id
// @access  Private/Admin
router.put('/approve-organizer/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.role !== 'organizer') return res.status(400).json({ message: 'User is not an organizer' });

    user.verified = true;
    await user.save();

    res.json({ message: 'Organizer approved successfully', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Update user role
// @route   PUT /api/admin/update-role/:id
// @access  Private/Admin
router.put('/update-role/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const { role } = req.body;
    if (!['user', 'organizer', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.role = role;
    await user.save();

    res.json({ message: 'User role updated', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Delete user
// @route   DELETE /api/admin/delete-user/:id
// @access  Private/Admin
router.delete('/delete-user/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.role === 'admin') {
      return res.status(400).json({ message: 'Cannot delete admin users' });
    }

    await user.deleteOne();
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Admin delete any event
// @route   DELETE /api/admin/events/:id
// @access  Private/Admin
router.delete('/events/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    await event.deleteOne();
    res.json({ message: 'Event deleted by admin' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
