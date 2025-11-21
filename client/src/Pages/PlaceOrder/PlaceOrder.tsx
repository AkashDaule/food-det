import React, { useContext, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './PlaceOrder.css';
import { StoreContext } from '../../Context/StoreContext';
import { UserContext } from '../../Context/UserContext';
import { formatCurrency } from '../../utils/currency';
import { orderAPI, paymentAPI } from '../../services/api';
import Toast from '../../Components/Toast/Toast';
import qrCodeImage from '../../assets/QrCode.jpeg';

const PlaceOrder: React.FC = () => {
  const storeContext = useContext(StoreContext);
  const userContext = useContext(UserContext);
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Payment states
  const [paymentId, setPaymentId] = useState<string | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'success' | 'failed' | 'cancelled'>('pending');
  const [isVerifyingPayment, setIsVerifyingPayment] = useState(false);
  const paymentPollInterval = useRef<NodeJS.Timeout | null>(null);

  if (!storeContext) {
    throw new Error('StoreContext must be used within StoreContextProvider');
  }

  if (!userContext) {
    throw new Error('UserContext must be used within UserContextProvider');
  }

  const { getTotalCartAmount, cart, fetchCart, deliveryFee } = storeContext;
  const { user, isLoggedIn } = userContext;

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/');
    }
    if (isLoggedIn && storeContext) {
      storeContext.fetchCart();
    }
  }, [isLoggedIn]);

  // Cleanup payment polling on unmount
  useEffect(() => {
    return () => {
      if (paymentPollInterval.current) {
        clearInterval(paymentPollInterval.current);
      }
    };
  }, []);

  // Create payment when UPI is selected
  useEffect(() => {
    const createPaymentRequest = async () => {
      if (paymentMethod === 'UPI' && !paymentId && cart && cart.items.length > 0) {
        try {
          const totalAmount = getTotalCartAmount() + deliveryFee;
          if (totalAmount <= 0) return;
          
          const response = await paymentAPI.create(totalAmount, 'UPI');
          
          if (response.success && response.data) {
            setPaymentId(response.data.paymentId);
            setPaymentStatus('pending');
            startPaymentPolling(response.data.paymentId);
          }
        } catch (error: any) {
          setToastMessage(error.message || 'Failed to create payment');
          setIsError(true);
          setShowToast(true);
        }
      } else if (paymentMethod !== 'UPI') {
        // Reset payment when switching away from UPI
        if (paymentPollInterval.current) {
          clearInterval(paymentPollInterval.current);
          paymentPollInterval.current = null;
        }
        setPaymentId(null);
        setPaymentStatus('pending');
      }
    };

    createPaymentRequest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentMethod]);

  // Poll payment status
  const startPaymentPolling = (pId: string) => {
    if (paymentPollInterval.current) {
      clearInterval(paymentPollInterval.current);
    }

    paymentPollInterval.current = setInterval(async () => {
      try {
        const response = await paymentAPI.getStatus(pId);
        if (response.success && response.data) {
          const status = response.data.status;
          setPaymentStatus(status);

          if (status === 'success') {
            if (paymentPollInterval.current) {
              clearInterval(paymentPollInterval.current);
              paymentPollInterval.current = null;
            }
            setToastMessage('Payment successful! You can now place your order.');
            setIsError(false);
            setShowToast(true);
          } else if (status === 'failed' || status === 'cancelled') {
            if (paymentPollInterval.current) {
              clearInterval(paymentPollInterval.current);
              paymentPollInterval.current = null;
            }
            setToastMessage(`Payment ${status}. Please try again.`);
            setIsError(true);
            setShowToast(true);
          }
        }
      } catch (error) {
        console.error('Payment status check error:', error);
      }
    }, 3000); // Check every 3 seconds
  };

  const handleVerifyPayment = async () => {
    if (!paymentId) return;

    setIsVerifyingPayment(true);
    try {
      const response = await paymentAPI.verify(paymentId);
      if (response.success && response.data.status === 'success') {
        setPaymentStatus('success');
        setToastMessage('Payment verified successfully!');
        setIsError(false);
        setShowToast(true);
        if (paymentPollInterval.current) {
          clearInterval(paymentPollInterval.current);
          paymentPollInterval.current = null;
        }
      } else {
        setToastMessage('Payment not completed. Please complete the payment first.');
        setIsError(true);
        setShowToast(true);
      }
    } catch (error: any) {
      setToastMessage(error.message || 'Failed to verify payment');
      setIsError(true);
      setShowToast(true);
    } finally {
      setIsVerifyingPayment(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || !cart || cart.items.length === 0) {
      setToastMessage('Cart is empty');
      setIsError(true);
      setShowToast(true);
      return;
    }

    // For UPI, check if payment is verified
    if (paymentMethod === 'UPI') {
      if (!paymentId) {
        setToastMessage('Please wait for payment to be initialized');
        setIsError(true);
        setShowToast(true);
        return;
      }

      if (paymentStatus !== 'success') {
        setToastMessage('Please complete the payment before placing order');
        setIsError(true);
        setShowToast(true);
        return;
      }
    }

    setIsProcessing(true);

    try {
      const response = await orderAPI.create({
        deliveryAddress: user.address,
        paymentMethod,
        paymentId: paymentMethod === 'UPI' ? (paymentId || undefined) : undefined,
      });

      if (response.success) {
        // Stop payment polling
        if (paymentPollInterval.current) {
          clearInterval(paymentPollInterval.current);
          paymentPollInterval.current = null;
        }

        setToastMessage('Order placed successfully!');
        setIsError(false);
        setShowToast(true);
        await fetchCart();
        setTimeout(() => {
          navigate('/profile');
        }, 2000);
      }
    } catch (error: any) {
      setToastMessage(error.message || 'Failed to place order');
      setIsError(true);
      setShowToast(true);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isLoggedIn || !user) {
    return null;
  }

  return (
    <>
      <form className="place-order" onSubmit={handleSubmit}>
        <div className="place-order-left">
          <p className="title">Delivery Information</p>
          <div className="multi-fields">
            <input type="text" value={user.name.split(' ')[0] || ''} readOnly />
            <input type="text" value={user.name.split(' ').slice(1).join(' ') || ''} readOnly />
          </div>
          <input type="email" value={user.email} readOnly />
          <input type="text" value={user.address.street} readOnly />
          <div className="multi-fields">
            <input type="text" value={user.address.city} readOnly />
            <input type="text" value={user.address.state} readOnly />
          </div>
          <div className="multi-fields">
            <input type="text" value={user.address.zipCode} readOnly />
            <input type="text" value="India" readOnly />
          </div>
          <input type="text" value={user.address.phoneNumber} readOnly />
          <div className="payment-section">
            <label className="payment-label">Payment Method:</label>
            <select
              value={paymentMethod}
              onChange={(e) => {
                setPaymentMethod(e.target.value);
              }}
              className="payment-select"
            >
              <option value="Cash on Delivery">Cash on Delivery</option>
              <option value="UPI">UPI (Razorpay)</option>
              <option value="Cards">Cards</option>
              <option value="Wallets">Wallets</option>
              <option value="Netbanking">Netbanking</option>
            </select>

            {paymentMethod === 'UPI' && (
              <div className="upi-payment-box">
                <div className="qr-code-container">
                  <div className="qr-code-header">
                    <h3>Scan & Pay</h3>
                    <p>Powered by Razorpay</p>
                  </div>
                  <div className="qr-code-wrapper">
                    <img src={qrCodeImage} alt="UPI QR Code" className="qr-code-image" />
                  </div>
                  <div className="qr-code-info">
                    <p className="qr-amount">Amount: {formatCurrency(getTotalCartAmount() + deliveryFee)}</p>
                    <p className="qr-payee-name">Pay to: KIRAN SANJAY TARATE</p>
                    <p className="qr-upi-id">razorpay.me/@kiransanjaytarate</p>
                    <p className="qr-instruction">Scan with GPay, PhonePe, Paytm or any UPI app</p>
                  </div>
                  <div className="qr-apps">
                    <div className="qr-app-icon">GPay</div>
                    <div className="qr-app-icon">PhonePe</div>
                    <div className="qr-app-icon">Paytm</div>
                  </div>
                </div>
                <div className="payment-status-section">
                  <div className={`payment-status payment-status-${paymentStatus}`}>
                    {paymentStatus === 'pending' && (
                      <>
                        <p>⏳ Payment Pending</p>
                        <p className="status-message">Scan QR code and complete payment</p>
                        <button
                          type="button"
                          onClick={handleVerifyPayment}
                          disabled={isVerifyingPayment}
                          className="verify-payment-btn"
                        >
                          {isVerifyingPayment ? 'Verifying...' : 'I Have Paid - Verify'}
                        </button>
                      </>
                    )}
                    {paymentStatus === 'success' && (
                      <>
                        <p>✅ Payment Successful!</p>
                        <p className="status-message">You can now place your order</p>
                      </>
                    )}
                    {paymentStatus === 'failed' && (
                      <>
                        <p>❌ Payment Failed</p>
                        <p className="status-message">Please try again</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'Cash on Delivery' && (
              <div className="cod-info">
                <p>You will pay in cash when the order is delivered.</p>
              </div>
            )}
          </div>
        </div>
        <div className="place-order-right">
          <div className="cart-total">
            <h2>Cart Totals</h2>
            <div>
              <div className="cart-total-details">
                <p>Subtotal</p>
                <p>{formatCurrency(getTotalCartAmount())}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <p>Delivery Fee</p>
                <p>{formatCurrency(getTotalCartAmount() === 0 ? 0 : deliveryFee)}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <b>Total</b>
                <b>
                  {formatCurrency(
                    getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + deliveryFee,
                  )}
                </b>
              </div>
            </div>
            <button
              type="submit"
              disabled={isProcessing || (paymentMethod === 'UPI' && paymentStatus !== 'success')}
              className={isProcessing ? 'processing' : ''}
            >
              {isProcessing
                ? 'Processing...'
                : paymentMethod === 'Cash on Delivery'
                  ? 'PLACE ORDER'
                  : paymentStatus === 'success'
                    ? 'CONFIRM ORDER'
                    : 'WAITING FOR PAYMENT'}
            </button>
          </div>
        </div>
      </form>
      <Toast message={toastMessage} show={showToast} onClose={() => setShowToast(false)} isError={isError} />
    </>
  );
};

export default PlaceOrder;
