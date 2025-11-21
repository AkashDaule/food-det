const express = require('express');
const router = express.Router();
const {
  createPayment,
  verifyPayment,
  getPaymentStatus,
  cancelPayment,
} = require('../controllers/paymentController');
const { authenticate } = require('../middleware/auth');

// All payment routes require authentication
router.use(authenticate);

router.post('/create', createPayment);
router.post('/verify/:paymentId', verifyPayment);
router.get('/:paymentId', getPaymentStatus);
router.post('/:paymentId/cancel', cancelPayment);

module.exports = router;

