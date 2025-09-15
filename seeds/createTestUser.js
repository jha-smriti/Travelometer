const mongoose = require('mongoose');
const User = require('../models/user');
const Campground = require('../models/campground');
const Itinerary = require('../models/itinerary');

require('dotenv').config();

const dbUrl = process.env.DB_URL || 'mongodb://localhost:27017/takeatrip';

mongoose.connect(dbUrl, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('DB connected')).catch(err => console.error(err));

const seed = async () => {
  await User.deleteMany({ email: 'test@example.com' });
  await Campground.deleteMany({ title: /Test Camp/ });
  await Itinerary.deleteMany({ title: /Test Itinerary/ });

  const user = new User({ username: 'testuser', email: 'test@example.com' });
  await User.register(user, 'testpassword');

  const camp = new Campground({
    title: 'Test Campground',
    location: 'Testville, TS',
    price: 10,
    description: 'A test campground',
    geometry: { type: 'Point', coordinates: [0, 0] },
    images: []
  });
  await camp.save();

  // add to favorites
  const foundUser = await User.findOne({ email: 'test@example.com' });
  foundUser.favorites.push(camp._id);
  await foundUser.save();

  // create an itinerary
  const itin = new Itinerary({
    title: 'Test Itinerary',
    author: foundUser._id,
    public: true,
    stops: [{ campground: camp._id, notes: 'First stop' }]
  });
  await itin.save();

  console.log('Seed complete. Test user: test@example.com / testpassword');
  mongoose.connection.close();
}

seed();
