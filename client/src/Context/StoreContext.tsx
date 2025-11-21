import React, { createContext, useState, useEffect, useContext } from 'react';
import { foodAPI, cartAPI, deliveryFeeAPI } from '../services/api';
import { UserContext } from './UserContext';

export interface FoodItemData {
  _id: string;
  name: string;
  image: string;
  price: number;
  description: string;
  category: string;
  available?: boolean;
}

export interface CartItem {
  _id: string;
  food: FoodItemData;
  quantity: number;
}

export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
}

export interface StoreContextValue {
  food_list: FoodItemData[];
  cart: Cart | null;
  loading: boolean;
  searchQuery: string;
  deliveryFee: number;
  setSearchQuery: (query: string) => void;
  addToCart: (itemId: string) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  deleteFromCart: (itemId: string) => Promise<void>;
  updateCartItem: (itemId: string, quantity: number) => Promise<void>;
  getTotalCartAmount: () => number;
  fetchFoods: (params?: { category?: string; sort?: string; search?: string }) => Promise<void>;
  fetchCart: () => Promise<void>;
  fetchDeliveryFee: () => Promise<void>;
}

export const StoreContext = createContext<StoreContextValue | null>(null);

const StoreContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [food_list, setFoodList] = useState<FoodItemData[]>([]);
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [deliveryFee, setDeliveryFee] = useState<number>(40); // Default fallback
  const userContext = useContext(UserContext);

  // Fetch foods and delivery fee on mount
  useEffect(() => {
    fetchFoods();
    fetchDeliveryFee();
  }, []);

  // Fetch cart when user logs in
  useEffect(() => {
    if (userContext?.isLoggedIn) {
      fetchCart();
    } else {
      setCart(null);
    }
  }, [userContext?.isLoggedIn]);

  const fetchFoods = async (params?: { category?: string; sort?: string; search?: string }) => {
    try {
      setLoading(true);
      const response = await foodAPI.getAll(params);
      if (response.success && response.data) {
        setFoodList(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch foods:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await cartAPI.get();
      if (response.success && response.data) {
        setCart(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    }
  };

  const addToCart = async (itemId: string) => {
    try {
      await cartAPI.addItem(itemId, 1);
      await fetchCart();
    } catch (error) {
      console.error('Failed to add to cart:', error);
      throw error;
    }
  };

  const removeFromCart = async (itemId: string) => {
    try {
      const cartItem = cart?.items.find((item) => item.food && item.food._id === itemId);
      if (cartItem && cartItem.quantity > 1) {
        await cartAPI.updateItem(cartItem._id, cartItem.quantity - 1);
      } else if (cartItem) {
        await cartAPI.removeItem(cartItem._id);
      }
      await fetchCart();
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      throw error;
    }
  };

  const deleteFromCart = async (itemId: string) => {
    try {
      const cartItem = cart?.items.find((item) => item.food && item.food._id === itemId);
      if (cartItem) {
        await cartAPI.removeItem(cartItem._id);
        await fetchCart();
      }
    } catch (error) {
      console.error('Failed to delete from cart:', error);
      throw error;
    }
  };

  const updateCartItem = async (itemId: string, quantity: number) => {
    try {
      await cartAPI.updateItem(itemId, quantity);
      await fetchCart();
    } catch (error) {
      console.error('Failed to update cart item:', error);
      throw error;
    }
  };

  const getTotalCartAmount = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => {
      if (!item.food || !item.food.price) return total;
      return total + item.food.price * item.quantity;
    }, 0);
  };

  const fetchDeliveryFee = async () => {
    try {
      const response = await deliveryFeeAPI.get();
      if (response.success && response.data) {
        setDeliveryFee(response.data.amount);
      }
    } catch (error) {
      console.error('Failed to fetch delivery fee:', error);
      // Keep default value if API fails
    }
  };

  const contextValue: StoreContextValue = {
    food_list,
    cart,
    loading,
    searchQuery,
    deliveryFee,
    setSearchQuery,
    addToCart,
    removeFromCart,
    deleteFromCart,
    updateCartItem,
    getTotalCartAmount,
    fetchFoods,
    fetchCart,
    fetchDeliveryFee,
  };

  return <StoreContext.Provider value={contextValue}>{children}</StoreContext.Provider>;
};

export default StoreContextProvider;