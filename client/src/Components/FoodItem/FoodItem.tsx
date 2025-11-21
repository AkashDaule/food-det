import React, { useContext, useState, useEffect } from 'react';
import './FoodItem.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../Context/StoreContext';
import { UserContext } from '../../Context/UserContext';
import { formatCurrency } from '../../utils/currency';
import { getImagePath } from '../../utils/imageMapper';
import Toast from '../Toast/Toast';

interface FoodItemProps {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

const FoodItem: React.FC<FoodItemProps> = ({ id, name, price, description, image }) => {
  const storeContext = useContext(StoreContext);
  const userContext = useContext(UserContext);
  const [showToast, setShowToast] = useState(false);
  const [quantity, setQuantity] = useState(0);

  if (!storeContext) {
    throw new Error('StoreContext must be used within StoreContextProvider');
  }

  if (!userContext) {
    throw new Error('UserContext must be used within UserContextProvider');
  }

  const { cart, addToCart, removeFromCart, fetchCart } = storeContext;
  const { isLoggedIn } = userContext;

  useEffect(() => {
    if (cart && cart.items) {
      const cartItem = cart.items.find((item) => item.food && item.food._id === id);
      setQuantity(cartItem ? cartItem.quantity : 0);
    }
  }, [cart, id]);

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      setShowToast(true);
      return;
    }
    try {
      await addToCart(id);
      setShowToast(true);
      await fetchCart();
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  const handleRemoveFromCart = async () => {
    try {
      await removeFromCart(id);
      await fetchCart();
    } catch (error) {
      console.error('Failed to remove from cart:', error);
    }
  };

  return (
    <>
      <div className="food-item">
        <div className="food-item-img-container">
          <img className="food-item-image" src={getImagePath(image)} alt={name} />

          {quantity === 0 ? (
            <img className="add" onClick={handleAddToCart} src={assets.add_icon_white} alt="Add" />
          ) : (
            <div className="food-item-counter">
              <img onClick={handleRemoveFromCart} src={assets.remove_icon_red} alt="Remove" />
              <p>{quantity}</p>
              <img onClick={handleAddToCart} src={assets.add_icon_green} alt="Add" />
            </div>
          )}
        </div>
        <div className="food-item-info">
          <div className="food-item-rating">
            <p>{name}</p>
            <img src={assets.rating_starts} alt="Rating" />
          </div>
          <p className="food-item-desc">{description}</p>
          <p className="food-item-prize">{formatCurrency(price)}</p>
        </div>
      </div>
      <Toast
        message={isLoggedIn ? `${name} added successfully!` : 'Please login to add items to cart'}
        show={showToast}
        onClose={() => setShowToast(false)}
        isError={!isLoggedIn}
      />
    </>
  );
};

export default FoodItem;
