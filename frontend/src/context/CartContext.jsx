import React, { createContext, useState, useContext, useEffect } from 'react';
import { cartAPI } from '../services/api';

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const savedCart = cartAPI.get();
    setCart(savedCart);
  };

  const addToCart = (bot) => {
    const updatedCart = cartAPI.add(bot);
    setCart(updatedCart);
    setIsOpen(true);
    
    // Show notification
    showNotification('Added to cart!', 'success');
  };

  const removeFromCart = (botId) => {
    const updatedCart = cartAPI.remove(botId);
    setCart(updatedCart);
    
    showNotification('Removed from cart', 'info');
  };

  const clearCart = () => {
    const updatedCart = cartAPI.clear();
    setCart(updatedCart);
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const getItemCount = () => {
    return cart.length;
  };

  const isInCart = (botId) => {
    return cart.some(item => item._id === botId);
  };

  const toggleCart = () => {
    setIsOpen(!isOpen);
  };

  const showNotification = (message, type = 'info') => {
    // You can integrate a toast library here
    console.log(`[${type}] ${message}`);
  };

  const value = {
    cart,
    isOpen,
    addToCart,
    removeFromCart,
    clearCart,
    getTotal,
    getItemCount,
    isInCart,
    toggleCart,
    setIsOpen,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};