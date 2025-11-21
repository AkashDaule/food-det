const DeliveryFee = require('../models/DeliveryFee');

const seedDeliveryFee = async () => {
  try {
    // Check if active fee exists
    const existingFee = await DeliveryFee.findOne({ isActive: true });
    
    if (existingFee) {
      console.log('✅ Delivery fee already exists');
      return;
    }

    // Create default delivery fee
    await DeliveryFee.create({
      amount: 40,
      isActive: true,
      description: 'Standard delivery fee',
    });

    console.log('✅ Delivery fee seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding delivery fee:', error);
    throw error;
  }
};

module.exports = { seedDeliveryFee };

