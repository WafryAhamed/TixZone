const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');

// Load env vars
dotenv.config({ path: ['.env.local', '.env'] });

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const User = require('./models/User');
const Event = require('./models/Event');
const Ticket = require('./models/Ticket');

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Event.deleteMany();
    await Ticket.deleteMany();

    console.log('Existing DB records cleared.');

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('123456', salt);

    // Seed Sri Lankan Users
    const users = await User.insertMany([
      {
        name: 'Kasun Silva',
        email: 'kasun.silva@example.lk',
        password: passwordHash,
        role: 'user',
        phone: '+94 77 123 4567'
      },
      {
        name: 'Nimal Perera',
        email: 'nimal.perera@example.lk',
        password: passwordHash,
        role: 'user',
        phone: '+94 71 987 6543'
      },
      {
        name: 'Sahan Wijesinghe',
        email: 'sahan@tixzone.lk',
        password: passwordHash,
        role: 'organizer',
        isApprovedOrganizer: true,
        phone: '+94 75 111 2222',
        bio: 'Premier Event Organizer in Colombo.'
      },
      {
        name: 'Dilan Jayasuriya',
        email: 'dilan@tixzone.lk',
        password: passwordHash,
        role: 'organizer',
        isApprovedOrganizer: true,
        phone: '+94 78 333 4444'
      },
      {
        name: 'Admin Admin',
        email: 'admin@tixzone.lk',
        password: passwordHash,
        role: 'admin',
        isApprovedOrganizer: true
      }
    ]);

    const sahan = users.find(u => u.name === 'Sahan Wijesinghe');
    const dilan = users.find(u => u.name === 'Dilan Jayasuriya');

    // Seed Sri Lankan Events
    const events = await Event.insertMany([
      {
        title: 'Live Musical Show',
        description: 'Get ready for a night of unforgettable music! Join us for a spectacular live musical show featuring Sri Lanka’s top artists. Experience an amazing blend of classic Sinhala pop, Baila, and modern hits. Food and beverage stalls will be available at the venue.',
        date: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000), // Next week
        time: '19:00',
        venue: 'Nelum Pokuna Theatre, Colombo',
        location: 'Colombo',
        category: 'Music',
        organizerId: sahan._id,
        status: 'published',
        ticketTypes: [
          { type: 'VIP', price: 5000, total: 100, sold: 10 },
          { type: 'Gold', price: 3500, total: 200, sold: 25 },
          { type: 'Silver', price: 2500, total: 500, sold: 100 }
        ],
        bannerImage: 'https://images.unsplash.com/photo-1540039155732-d674140af32a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Unawatuna Beach Party',
        description: 'The biggest beach party of the year in Galle! Unwind with top DJs, fiery fire dancers, and amazing seafood on the beach. Do not miss it.',
        date: new Date(new Date().getTime() + 14 * 24 * 60 * 60 * 1000),
        time: '18:00',
        venue: 'Unawatuna Beach, Galle',
        location: 'Galle',
        category: 'Music',
        organizerId: dilan._id,
        status: 'published',
        ticketTypes: [
          { type: 'General', price: 3000, total: 1000, sold: 150 },
          { type: 'VIP Tables', price: 15000, total: 50, sold: 5 }
        ],
        bannerImage: 'https://images.unsplash.com/photo-1582715011681-67f7074fb3ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Tech Meetup Colombo',
        description: 'Join the premier developer conference in Sri Lanka. Connect with top engineers, watch amazing keynotes, and network with leading IT companies. Open to everyone.',
        date: new Date(new Date().getTime() + 3 * 24 * 60 * 60 * 1000),
        time: '09:00',
        venue: 'BMICH, Colombo',
        location: 'Colombo',
        category: 'Tech',
        organizerId: sahan._id,
        status: 'published',
        ticketTypes: [
          { type: 'Standard', price: 1000, total: 300, sold: 290 },
          { type: 'Student', price: 500, total: 200, sold: 200 } // Sold out example
        ],
        bannerImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'Kandy Esala Perahera Viewing',
        description: 'Experience the grand Kandy Esala Perahera from the most comfortable seating. Balcony view seats with refreshments included. A majestic cultural experience.',
        date: new Date(new Date().getTime() + 45 * 24 * 60 * 60 * 1000),
        time: '18:30',
        venue: 'Kandy City Centre Grounds, Kandy',
        location: 'Kandy',
        category: 'Other',
        organizerId: dilan._id,
        status: 'published',
        ticketTypes: [
          { type: 'Front Row', price: 5000, total: 50, sold: 0 },
          { type: 'Balcony', price: 3000, total: 150, sold: 10 }
        ],
        bannerImage: 'https://images.unsplash.com/photo-1579222409548-c84edc9d2f62?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
      }
    ]);

    console.log('Database successfully seeded with Sri Lankan profiles and events.');
    process.exit();
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

connectDB().then(seedData);
