const DeliveryFee = require('../models/DeliveryFee');

// @desc    Get active delivery fee
// @route   GET /api/delivery-fee
// @access  Public
const getDeliveryFee = async (req, res) => {
  try {
    const deliveryFee = await DeliveryFee.getActiveFee();

    res.status(200).json({
      success: true,
      data: deliveryFee,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch delivery fee',
    });
  }
};

// @desc    Get all delivery fees (Admin)
// @route   GET /api/delivery-fee/all
// @access  Private/Admin
const getAllDeliveryFees = async (req, res) => {
  try {
    const fees = await DeliveryFee.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: fees.length,
      data: fees,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch delivery fees',
    });
  }
};

// @desc    Create delivery fee (Admin)
// @route   POST /api/delivery-fee
// @access  Private/Admin
const createDeliveryFee = async (req, res) => {
  try {
    const { amount, description } = req.body;

    // Deactivate all existing fees
    await DeliveryFee.updateMany({}, { isActive: false });

    // Create new active fee
    const deliveryFee = await DeliveryFee.create({
      amount,
      description: description || 'Standard delivery fee',
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: 'Delivery fee created successfully',
      data: deliveryFee,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create delivery fee',
    });
  }
};

// @desc    Update delivery fee (Admin)
// @route   PUT /api/delivery-fee/:id
// @access  Private/Admin
const updateDeliveryFee = async (req, res) => {
  try {
    const { amount, description, isActive } = req.body;

    // If setting this fee as active, deactivate all others
    if (isActive) {
      await DeliveryFee.updateMany({ _id: { $ne: req.params.id } }, { isActive: false });
    }

    const deliveryFee = await DeliveryFee.findByIdAndUpdate(
      req.params.id,
      {
        amount,
        description,
        isActive,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!deliveryFee) {
      return res.status(404).json({
        success: false,
        message: 'Delivery fee not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Delivery fee updated successfully',
      data: deliveryFee,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update delivery fee',
    });
  }
};

// @desc    Delete delivery fee (Admin)
// @route   DELETE /api/delivery-fee/:id
// @access  Private/Admin
const deleteDeliveryFee = async (req, res) => {
  try {
    const deliveryFee = await DeliveryFee.findByIdAndDelete(req.params.id);

    if (!deliveryFee) {
      return res.status(404).json({
        success: false,
        message: 'Delivery fee not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Delivery fee deleted successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to delete delivery fee',
    });
  }
};

module.exports = {
  getDeliveryFee,
  getAllDeliveryFees,
  createDeliveryFee,
  updateDeliveryFee,
  deleteDeliveryFee,
};

