const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const PDFDocument = require('pdfkit');
const { protect, authorize } = require('../middlewares/authMiddleware');
const Ticket = require('../models/Ticket');
const Event = require('../models/Event');

// @desc    Purchase a ticket
// @route   POST /api/tickets/purchase
// @access  Private
router.post('/purchase', protect, async (req, res) => {
  const { eventId, ticketType, quantity = 1, seatNumber = '' } = req.body;

  if (!eventId || !ticketType) {
    return res.status(400).json({ message: 'Event ID and ticket type are required' });
  }

  try {
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    // Find ticket type and check availability
    const typeIndex = event.ticketTypes.findIndex(t => t.type === ticketType);
    if (typeIndex === -1) return res.status(404).json({ message: 'Ticket type not found' });

    const ticketTypeObj = event.ticketTypes[typeIndex];
    const available = ticketTypeObj.total - ticketTypeObj.sold;

    if (available < quantity) {
      return res.status(400).json({
        message: `Only ${available} ticket(s) remaining for ${ticketType}`
      });
    }

    // Deduct ticket count
    event.ticketTypes[typeIndex].sold += quantity;
    await event.save();

    // Calculate total price
    const totalPrice = ticketTypeObj.price * quantity;

    // Create ticket document
    const ticket = await Ticket.create({
      userId: req.user._id,
      eventId,
      ticketType,
      quantity,
      totalPrice,
      seatNumber
    });

    // Generate QR Code
    const qrData = JSON.stringify({
      ticketId: ticket._id,
      eventId,
      type: ticketType,
      seat: seatNumber
    });
    const qrCode = await QRCode.toDataURL(qrData);

    ticket.qrCode = qrCode;
    await ticket.save();

    // Populate event details for response
    const populatedTicket = await Ticket.findById(ticket._id).populate('eventId', 'title date venue bannerImage');

    res.status(201).json(populatedTicket);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Get current user tickets
// @route   GET /api/tickets/my
// @access  Private
router.get('/my', protect, async (req, res) => {
  try {
    const tickets = await Ticket.find({ userId: req.user._id })
      .populate('eventId', 'title date venue bannerImage category')
      .sort({ purchaseDate: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Get tickets for an event
// @route   GET /api/tickets/event/:eventId
// @access  Private/Organizer
router.get('/event/:eventId', protect, authorize('organizer', 'admin'), async (req, res) => {
  try {
    const tickets = await Ticket.find({ eventId: req.params.eventId })
      .populate('userId', 'name email')
      .sort({ purchaseDate: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Generate and download PDF ticket
// @route   GET /api/tickets/pdf/:ticketId
// @access  Private
router.get('/pdf/:ticketId', protect, async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.ticketId).populate('eventId');
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    // Check ownership
    if (ticket.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin' && req.user.role !== 'organizer') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const doc = new PDFDocument({ size: 'A4', margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=tixzone-ticket-${ticket._id}.pdf`);

    doc.pipe(res);

    // Header
    doc.fontSize(28).fillColor('#FF7A45').text('TixZone', { align: 'center' });
    doc.fontSize(10).fillColor('#A0A0A0').text('Digital Event Ticket', { align: 'center' });
    doc.moveDown(2);

    // Divider
    doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#FFE5D9').lineWidth(2).stroke();
    doc.moveDown();

    // Event Info
    doc.fontSize(20).fillColor('#2C2C2C').text(ticket.eventId.title, { align: 'center' });
    doc.moveDown();

    doc.fontSize(12).fillColor('#6B6B6B');
    doc.text(`Venue: ${ticket.eventId.venue}`);
    doc.text(`Date: ${new Date(ticket.eventId.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`);
    doc.text(`Time: ${ticket.eventId.time}`);
    doc.moveDown();

    doc.fontSize(14).fillColor('#FF7A45').text(`Ticket Type: ${ticket.ticketType}`);
    if (ticket.seatNumber) {
      doc.text(`Seat: ${ticket.seatNumber}`);
    }
    doc.fontSize(12).fillColor('#6B6B6B');
    doc.text(`Quantity: ${ticket.quantity}`);
    doc.text(`Total Paid: $${ticket.totalPrice.toFixed(2)}`);
    doc.text(`Purchase Date: ${new Date(ticket.purchaseDate).toLocaleDateString()}`);
    doc.moveDown(2);

    // QR Code
    if (ticket.qrCode) {
      const qrBuffer = Buffer.from(ticket.qrCode.split(',')[1], 'base64');
      doc.image(qrBuffer, { fit: [180, 180], align: 'center' });
    }

    doc.moveDown(2);
    doc.fontSize(8).fillColor('#A0A0A0').text(`Ticket ID: ${ticket._id}`, { align: 'center' });
    doc.text('This is your digital ticket. Present the QR code at the venue for entry.', { align: 'center' });

    doc.end();

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @desc    Validate a ticket via QR
// @route   POST /api/tickets/validate
// @access  Private/Organizer
router.post('/validate', protect, authorize('organizer', 'admin'), async (req, res) => {
  try {
    const { ticketId } = req.body;

    if (!ticketId) {
      return res.status(400).json({ message: 'Ticket ID is required' });
    }

    const ticket = await Ticket.findById(ticketId).populate('eventId').populate('userId', 'name email');

    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    // Check organizer owns this event (unless admin)
    if (ticket.eventId.organizerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized for this event' });
    }

    if (ticket.used) {
      return res.status(400).json({ message: 'Ticket has already been used', ticket });
    }

    ticket.used = true;
    await ticket.save();

    res.json({ message: 'Ticket validated successfully', ticket });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid ticket ID format' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
