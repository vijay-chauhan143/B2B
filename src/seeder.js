const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('./config/db');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Item = require('./models/Item');

const categories = ['Residential', 'Commercial', 'Agricultural', 'Industrial'];
const areaCodes = ['560001', '110001', '400001', '160055', '600001', '700001'];
const statuses = ['Available', 'Pending', 'Sold', 'Inactive'];

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function seed() {
  try {
    await connectDB(process.env.MONGO_URI);
    console.log('Seeding DB...');

    // Clear
    await User.deleteMany({});
    await Item.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const adminPass = await bcrypt.hash('Admin123!', salt);
    const userPass = await bcrypt.hash('User123!', salt);

    const admin = await User.create({ name: 'Admin User', email: 'admin@example.com', password: adminPass, role: 'admin' });
    const normal = await User.create({ name: 'Normal User', email: 'user@example.com', password: userPass, role: 'user' });

    const items = [];
    for (let i = 0; i < 100; i++) {
      const category = categories[i % categories.length];
      const areaCode = areaCodes[i % areaCodes.length];
      const price = rand(500000, 20000000);
      const status = statuses[rand(0, statuses.length - 1)];
      const title = `${category} Property ${i + 1}`;
      const description = `${title} located in area ${areaCode}, priced at ${price}`;
      const sellerId = i % 2 === 0 ? admin._id : normal._id;

      items.push({ title, category, areaCode, price, status, description, sellerId });
    }

    await Item.insertMany(items);

    console.log('Seed complete.');
    console.log('Admin:', { email: 'admin@example.com', password: 'Admin123!' });
    console.log('User:', { email: 'user@example.com', password: 'User123!' });
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
