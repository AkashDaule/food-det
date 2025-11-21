const express = require('express');
const router = express.Router();
const {
  getDeliveryFee,
  getAllDeliveryFees,
  createDeliveryFee,
  updateDeliveryFee,
  deleteDeliveryFee,
} = require('../controllers/deliveryFeeController');
const { authenticate } = require('../middleware/auth');

// Public route - Get active delivery fee
router.get('/', getDeliveryFee);

// Protected routes (Admin only - add admin check middleware later)
router.get('/all', authenticate, getAllDeliveryFees);
router.post('/', authenticate, createDeliveryFee);
router.put('/:id', authenticate, updateDeliveryFee);
router.delete('/:id', authenticate, deleteDeliveryFee);

module.exports = router;

