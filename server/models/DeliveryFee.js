const mongoose = require('mongoose');

const deliveryFeeSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, 'Delivery fee amount is required'],
      min: [0, 'Delivery fee must be positive'],
      default: 40,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    description: {
      type: String,
      default: 'Standard delivery fee',
    },
  },
  {
    timestamps: true,
  }
);

// Ensure only one active delivery fee exists
deliveryFeeSchema.statics.getActiveFee = async function () {
  const activeFee = await this.findOne({ isActive: true });
  if (!activeFee) {
    // Create default fee if none exists
    return await this.create({ amount: 40, isActive: true });
  }
  return activeFee;
};

module.exports = mongoose.model('DeliveryFee', deliveryFeeSchema);

