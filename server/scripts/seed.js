require('dotenv').config();
const mongoose = require('mongoose');
const { seedFoods } = require('../utils/seedData');
const { seedDeliveryFee } = require('../utils/seedDeliveryFee');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fooddelivery', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');
    await seedFoods();
    await seedDeliveryFee();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

connectDB();

