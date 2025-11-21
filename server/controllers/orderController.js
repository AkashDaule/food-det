const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Food = require('../models/Food');
const DeliveryFee = require('../models/DeliveryFee');
const Payment = require('../models/Payment');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const { deliveryAddress, paymentMethod, paymentId } = req.body;

    // Get user's cart
    const cart = await Cart.findOne({ user: req.userId }).populate('items.food');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty',
      });
    }

    // Calculate total amount
    let totalAmount = 0;
    const orderItems = cart.items.map((item) => {
      const itemTotal = item.food.price * item.quantity;
      totalAmount += itemTotal;
      return {
        food: item.food._id,
        name: item.food.name,
        price: item.food.price,
        quantity: item.quantity,
      };
    });

    // Get delivery fee from database
    const deliveryFeeDoc = await DeliveryFee.getActiveFee();
    const deliveryFee = deliveryFeeDoc.amount;
    const finalTotal = totalAmount + deliveryFee;

    // Determine payment status based on payment method
    let paymentStatus = 'pending';
    let paymentRecord = null;

    // If paymentId is provided, verify payment
    if (paymentId && (paymentMethod === 'UPI' || paymentMethod === 'Cards' || paymentMethod === 'Wallets' || paymentMethod === 'Netbanking')) {
      paymentRecord = await Payment.findById(paymentId);
      
      if (!paymentRecord) {
        return res.status(404).json({
          success: false,
          message: 'Payment record not found',
        });
      }

      // Check if payment belongs to user
      if (paymentRecord.user.toString() !== req.userId) {
        return res.status(403).json({
          success: false,
          message: 'Payment does not belong to user',
        });
      }

      // Check if payment is successful
      if (paymentRecord.status !== 'success') {
        return res.status(400).json({
          success: false,
          message: 'Payment not completed. Please complete the payment first.',
        });
      }

      // Verify payment amount matches order amount
      if (paymentRecord.amount !== finalTotal) {
        return res.status(400).json({
          success: false,
          message: 'Payment amount mismatch',
        });
      }

      paymentStatus = 'paid';
    } else if (paymentMethod === 'UPI' || paymentMethod === 'Cards' || paymentMethod === 'Wallets' || paymentMethod === 'Netbanking') {
      // Online payment method but no payment verification
      return res.status(400).json({
        success: false,
        message: 'Payment verification required for online payments',
      });
    }

    // Create order
    const order = await Order.create({
      user: req.userId,
      items: orderItems,
      deliveryAddress,
      totalAmount: finalTotal,
      deliveryFee,
      paymentMethod: paymentMethod || 'Cash on Delivery',
      paymentStatus,
    });

    // Link payment to order if exists
    if (paymentRecord) {
      paymentRecord.orderId = order._id;
      await paymentRecord.save();
    }

    // Clear cart
    cart.items = [];
    await cart.save();

    await order.populate('user', 'name email');

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: order,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create order',
    });
  }
};

// @desc    Get user's orders
// @route   GET /api/orders
// @access  Private
const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .populate('items.food')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch orders',
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.food').populate('user', 'name email');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if order belongs to user
    if (order.user._id.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this order',
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch order',
    });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    ).populate('items.food');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      data: order,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update order status',
    });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
};

