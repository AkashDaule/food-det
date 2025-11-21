import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../Context/StoreContext';
import { UserContext } from '../../Context/UserContext';

type MenuKey = 'home' | 'menu' | 'Contact-us';

interface NavbarProps {
  setShowLogin: React.Dispatch<React.SetStateAction<boolean>>;
}

const Navbar: React.FC<NavbarProps> = ({ setShowLogin }) => {
  const storeContext = useContext(StoreContext);
  const userContext = useContext(UserContext);
  const navigate = useNavigate();

  if (!storeContext) {
    throw new Error('StoreContext must be used within StoreContextProvider');
  }

  if (!userContext) {
    throw new Error('UserContext must be used within UserContextProvider');
  }

  const { getTotalCartAmount, setSearchQuery } = storeContext;
  const { isLoggedIn, logout } = userContext;
  const [menu, setMenu] = useState<MenuKey>('home');
  const [localSearchQuery, setLocalSearchQuery] = useState<string>('');

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Trigger search in StoreContext which will fetch foods from API
    setSearchQuery(localSearchQuery);
    // Scroll to food display section
    const foodDisplay = document.getElementById('food-display');
    if (foodDisplay) {
      foodDisplay.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearSearch = () => {
    setLocalSearchQuery('');
    setSearchQuery('');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="navbar">
      <Link to="/">
        <img src={assets.logo} alt="" className="logo" />
      </Link>
      <ul className="navbar-menu">
        <Link to="/" onClick={() => setMenu('home')} className={menu === 'home' ? 'active' : ''}>
          Home
        </Link>
        <a href="#explore-menu" onClick={() => setMenu('menu')} className={menu === 'menu' ? 'active' : ''}>
          Menu
        </a>
        <a
          href="#footer"
          onClick={() => setMenu('Contact-us')}
          className={menu === 'Contact-us' ? 'active' : ''}
        >
          Contact-us
        </a>
      </ul>
      <div className="navbar-right">
        <form className="navbar-search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search foods..."
            value={localSearchQuery}
            onChange={(e) => setLocalSearchQuery(e.target.value)}
          />
          {localSearchQuery && (
            <button type="button" onClick={handleClearSearch} className="clear-search-btn" aria-label="Clear search">
              ×
            </button>
          )}
          <button type="submit">Search</button>
        </form>
        <div className="navbar-search-icon">
          <Link to="/cart">
            <img src={assets.basket_icon} alt="" />
          </Link>
          <div className={getTotalCartAmount() === 0 ? '' : 'dot'}></div>
        </div>
        {isLoggedIn ? (
          <>
            <Link to="/profile" className="navbar-profile-link">
              <img src={assets.profile_icon} alt="Profile" />
              <span>Profile</span>
            </Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <button onClick={() => setShowLogin(true)}>sign in</button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
