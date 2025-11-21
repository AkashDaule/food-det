import React, { useContext, useEffect, useState } from 'react';
import './Profile.css';
import { assets } from '../../assets/assets';
import { UserContext } from '../../Context/UserContext';
import { useNavigate } from 'react-router-dom';
import { orderAPI } from '../../services/api';
import { formatCurrency } from '../../utils/currency';

const savedAddresses = [
  {
    label: 'Home',
    details: 'Flat 804, Palm Residency, HSR Layout, Bengaluru - 560102',
  },
  {
    label: 'Work',
    details: 'Floor 5, Innov8 Towers, Koramangala, Bengaluru - 560034',
  },
];

const paymentOptions = [
  {
    title: 'UPI',
    description: 'Pay via BHIM, PhonePe, Google Pay, Paytm UPI or any UPI app.',
  },
  {
    title: 'Cards',
    description: 'Save your credit & debit cards for instant checkout.',
  },
  {
    title: 'Wallets',
    description: 'Link Paytm, Amazon Pay, Mobikwik or other wallets.',
  },
  {
    title: 'Netbanking',
    description: 'Supports all major Indian banks for secure payments.',
  },
  {
    title: 'Cash on Delivery',
    description: 'Pay in cash or UPI when the order gets delivered.',
  },
];

const settingsLinks = [
  'Notification preferences',
  'Security & privacy',
  'Help & support',
  'Legal & policies',
];

const Profile: React.FC = () => {
  const userContext = useContext(UserContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  if (!userContext) {
    throw new Error('UserContext must be used within UserContextProvider');
  }

  const { user, logout, isLoggedIn } = userContext;

  useEffect(() => {
    if (isLoggedIn) {
      fetchOrders();
    }
  }, [isLoggedIn]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getAll();
      if (response.success && response.data) {
        setOrders(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const lastOrder = orders.length > 0 ? orders[0] : null;

  // Get user's registered address
  const userAddress = user?.address
    ? {
        label: 'Registered Address',
        details: `${user.address.street}, ${user.address.city}, ${user.address.state} - ${user.address.zipCode}`,
      }
    : null;

  // Combine user address with saved addresses
  const allAddresses = userAddress ? [userAddress, ...savedAddresses] : savedAddresses;

  return (
    <div className="profile-page">
      <aside className="profile-sidebar">
        <div className="profile-user-card">
          <img src={assets.profile_icon} alt="Profile" />
          <div>
            <h2>{user?.name || 'Namaste Foodie'}</h2>
            <p>{user?.address?.phoneNumber || '+91 98765 43210'}</p>
            <span>{user?.email || 'you@example.com'}</span>
          </div>
        </div>
        <nav className="profile-nav">
          <a href="#orders">Your orders</a>
          <a href="#address">Saved addresses</a>
          <a href="#gift-card">Buy gift card</a>
          <a href="#payments">Payment settings</a>
          <a href="#feedback">Send feedback</a>
          <a href="#settings">Settings</a>
        </nav>
        <button className="profile-logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>
      <main className="profile-content">
        <section id="orders" className="profile-card">
          <header>
            <h3>Your orders</h3>
            <button type="button">View order history</button>
          </header>
          <p>Track current orders, reorder your favourites or rate past deliveries.</p>
          {loading ? (
            <p>Loading orders...</p>
          ) : lastOrder ? (
            <div className="profile-order-highlight">
              <div>
                <strong>Last order</strong>
                <p>
                  {lastOrder.items.length} item(s) · {lastOrder.status} ·{' '}
                  {formatCurrency(lastOrder.totalAmount)}
                </p>
              </div>
              <button type="button">Order again</button>
            </div>
          ) : (
            <p>No orders yet. Start ordering!</p>
          )}
        </section>

        <section id="address" className="profile-card">
          <header>
            <h3>Saved addresses</h3>
            <button type="button">Add new address</button>
          </header>
          <div className="profile-address-list">
            {allAddresses.map((address, index) => (
              <div key={`${address.label}-${index}`} className="profile-address-card">
                <h4>{address.label}</h4>
                <p>{address.details}</p>
                {index === 0 && userAddress ? (
                  <div className="profile-address-actions">
                    <span className="profile-address-badge">Registered Address</span>
                  </div>
                ) : (
                  <div className="profile-address-actions">
                    <button type="button">Edit</button>
                    <button type="button">Remove</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="gift-card" className="profile-card">
          <header>
            <h3>Buy a gift card</h3>
          </header>
          <p>Surprise friends & family with delicious meals. Gift cards start at ₹250 and never expire.</p>
          <button type="button" className="profile-primary-btn">
            Explore gift cards
          </button>
        </section>

        <section id="payments" className="profile-card">
          <header>
            <h3>Payment settings</h3>
          </header>
          <div className="profile-payment-options">
            {paymentOptions.map((option) => (
              <div key={option.title} className="profile-payment-card">
                <h4>{option.title}</h4>
                <p>{option.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="feedback" className="profile-card profile-feedback">
          <header>
            <h3>Send feedback</h3>
          </header>
          <p>Tell us what you love or what could be better. We respond within 24 hours.</p>
          <textarea placeholder="Share your thoughts..." rows={4}></textarea>
          <button type="button" className="profile-primary-btn">
            Submit feedback
          </button>
        </section>

        <section id="settings" className="profile-card">
          <header>
            <h3>Settings</h3>
          </header>
          <ul className="profile-settings-list">
            {settingsLinks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default Profile;

