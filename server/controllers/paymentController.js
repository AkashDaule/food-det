const Payment = require('../models/Payment');
const QRCode = require('qrcode');
const crypto = require('crypto');

// @desc    Create payment request
// @route   POST /api/payments/create
// @access  Private
const createPayment = async (req, res) => {
  try {
    const { amount, paymentMethod = 'UPI' } = req.body;
    const upiId = process.env.RAZORPAY_UPI_ID || 'razorpay.me/@kiransanjaytarate';

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid amount',
      });
    }

    // Create payment record
    const payment = await Payment.create({
      user: req.userId,
      amount,
      upiId,
      paymentMethod,
      status: 'pending',
    });

    // Generate UPI payment string in Bharat QR standard format for all UPI apps
    // Format: UPI://pay?pa=<UPI_ID>&pn=<Payee Name>&am=<Amount>&cu=<Currency>&tn=<Transaction Note>
    const payeeName = 'KIRAN SANJAY TARATE';
    const transactionNote = 'Tomato Food Delivery';
    
    // Format amount to 2 decimal places for UPI (required by Bharat QR standard)
    const formattedAmount = amount.toFixed(2);
    
    // Create UPI payment URI in Bharat QR format (uppercase UPI:// for better compatibility)
    // This format works with GPay, PhonePe, Paytm and all UPI apps
    const upiString = `UPI://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${formattedAmount}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;

    // Generate QR code with high error correction for better scanning
    let qrCodeDataUrl = '';
    try {
      qrCodeDataUrl = await QRCode.toDataURL(upiString, {
        errorCorrectionLevel: 'H', // High error correction for better scanning
        type: 'image/png',
        quality: 1,
        margin: 2, // Increased margin for better scanning
        width: 300, // Fixed width for consistency
        color: {
          dark: '#000000',
          light: '#FFFFFF',
        },
      });
    } catch (error) {
      console.error('QR code generation error:', error);
    }

    res.status(201).json({
      success: true,
      message: 'Payment request created',
      data: {
        paymentId: payment._id,
        amount,
        upiId,
        upiString,
        qrCodeDataUrl,
        status: payment.status,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create payment',
    });
  }
};

// @desc    Verify payment
// @route   POST /api/payments/verify/:paymentId
// @access  Private
const verifyPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { transactionId } = req.body;

    const payment = await Payment.findById(paymentId);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }

    // Check if payment belongs to user
    if (payment.user.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    // For now, we'll mark as success if transactionId is provided
    // In production, verify with Razorpay API
    if (transactionId) {
      payment.status = 'success';
      payment.transactionId = transactionId;
      payment.verifiedAt = new Date();
      await payment.save();

      return res.status(200).json({
        success: true,
        message: 'Payment verified successfully',
        data: payment,
      });
    }

    // If no transactionId, check if payment is still pending
    if (payment.status === 'pending') {
      return res.status(200).json({
        success: false,
        message: 'Payment pending. Please complete the payment.',
        data: payment,
      });
    }

    res.status(200).json({
      success: true,
      message: `Payment status: ${payment.status}`,
      data: payment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to verify payment',
    });
  }
};

// @desc    Get payment status
// @route   GET /api/payments/:paymentId
// @access  Private
const getPaymentStatus = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await Payment.findById(paymentId).populate('orderId');

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }

    // Check if payment belongs to user
    if (payment.user.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    res.status(200).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch payment status',
    });
  }
};

// @desc    Cancel payment
// @route   POST /api/payments/:paymentId/cancel
// @access  Private
const cancelPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await Payment.findById(paymentId);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }

    if (payment.user.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    if (payment.status === 'success') {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel completed payment',
      });
    }

    payment.status = 'cancelled';
    await payment.save();

    res.status(200).json({
      success: true,
      message: 'Payment cancelled',
      data: payment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to cancel payment',
    });
  }
};

module.exports = {
  createPayment,
  verifyPayment,
  getPaymentStatus,
  cancelPayment,
};

