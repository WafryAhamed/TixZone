const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Event = require('./models/Event');

dotenv.config({ path: ['.env.local', '.env'] });

async function diagnose() {
  try {
    console.log('Connecting to', process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected.');

    console.log('Querying first user...');
    const user = await User.findOne();
    console.log('User found:', user ? user.email : 'none');

    console.log('Querying first event...');
    const event = await Event.findOne();
    console.log('Event found:', event ? event.title : 'none');

    if (user && event) {
        console.log(`Querying event by ID ${event._id} with organizer population...`);
        const fullEvent = await Event.findById(event._id).populate('organizerId');
        console.log('Full event found:', fullEvent ? fullEvent.title : 'none');
        console.log('Organizer populated:', fullEvent.organizerId ? fullEvent.organizerId.name : 'NO');
    }

    console.log('Diagnosis complete.');
    process.exit(0);
  } catch (err) {
    console.error('Diagnosis failed:', err);
    process.exit(1);
  }
}

diagnose();
