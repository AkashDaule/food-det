const express = require('express');
const router = express.Router();
const {
  getAllFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
} = require('../controllers/foodController');
const { authenticate } = require('../middleware/auth');

// Public routes
router.get('/', getAllFoods);
router.get('/:id', getFoodById);

// Protected routes (Admin only - add admin check middleware later)
router.post('/', authenticate, createFood);
router.put('/:id', authenticate, updateFood);
router.delete('/:id', authenticate, deleteFood);

module.exports = router;

