import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css';
import { StoreContext } from '../../Context/StoreContext';
import { UserContext } from '../../Context/UserContext';
import { formatCurrency } from '../../utils/currency';
import { getImagePath } from '../../utils/imageMapper';

const Cart: React.FC = () => {
  const storeContext = useContext(StoreContext);
  const userContext = useContext(UserContext);
  const navigate = useNavigate();

  if (!storeContext) {
    throw new Error('StoreContext must be used within StoreContextProvider');
  }

  if (!userContext) {
    throw new Error('UserContext must be used within UserContextProvider');
  }

  const { cart, addToCart, removeFromCart, deleteFromCart, updateCartItem, getTotalCartAmount, fetchCart, deliveryFee } = storeContext;
  const { isLoggedIn } = userContext;

  useEffect(() => {
    if (isLoggedIn) {
      fetchCart();
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className="cart">
        <p>Please login to view your cart.</p>
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="cart">
        <p>Your cart is empty.</p>
      </div>
    );
  }

  const handleRemove = async (itemId: string) => {
    try {
      await removeFromCart(itemId);
    } catch (error) {
      console.error('Failed to remove item:', error);
    }
  };

  const handleAdd = async (foodId: string) => {
    try {
      await addToCart(foodId);
    } catch (error) {
      console.error('Failed to add item:', error);
    }
  };

  const handleDelete = async (itemId: string) => {
    try {
      await deleteFromCart(itemId);
    } catch (error) {
      console.error('Failed to delete item:', error);
    }
  };

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      await handleDelete(itemId);
    } else {
      try {
        await updateCartItem(itemId, newQuantity);
      } catch (error) {
        console.error('Failed to update quantity:', error);
      }
    }
  };

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
      </div>
      <br />
      <hr />
      {cart.items
        .filter((cartItem) => cartItem.food !== null && cartItem.food !== undefined)
        .map((cartItem) => {
          const { food, quantity, _id } = cartItem;
          if (!food) return null;
          return (
            <div key={_id}>
              <div className="cart-items-title cart-items-item">
                <img src={getImagePath(food.image)} alt={food.name} />
                <p>{food.name}</p>
                <p>{formatCurrency(food.price)}</p>
                <div className="cart-quantity-controls">
                  <button type="button" onClick={() => handleQuantityChange(_id, quantity - 1)}>
                    -
                  </button>
                  <span>{quantity}</span>
                  <button type="button" onClick={() => handleQuantityChange(_id, quantity + 1)}>
                    +
                  </button>
                </div>
                <p>{formatCurrency(food.price * quantity)}</p>
                <button type="button" onClick={() => handleDelete(food._id)} className="cart-remove-btn">
                  Remove
                </button>
              </div>
              <hr />
            </div>
          );
        })}

      <div className="cart-bottom">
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
          <button onClick={() => navigate('/order')}>PROCEED TO CHECKOUT</button>
        </div>
        <div className="cart-promo-code">
          <div>
            <p>If you have promo code, Enter it here</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder="promocode" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
