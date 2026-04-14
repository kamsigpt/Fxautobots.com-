import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Cart = () => {
  const { cart, isOpen, setIsOpen, removeFromCart, getTotal } = useCart();
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed right-0 top-0 h-full w-full max-w-md shadow-2xl z-50 flex flex-col ${
              isDarkMode 
                ? 'bg-dark-800 border-l border-gray-800' 
                : 'bg-white border-l border-gray-200'
            }`}
          >
            {/* Header */}
            <div className={`flex items-center justify-between p-6 ${
              isDarkMode ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <div className="flex items-center space-x-3">
                <ShoppingBag className="text-primary" size={24} />
                <h2 className={`text-xl font-bold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Cart ({cart.length})
                </h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}
              >
                <X className={isDarkMode ? 'text-gray-400' : 'text-gray-500'} size={24} />
              </motion.button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                  >
                    <ShoppingBag size={64} className={isDarkMode ? 'text-gray-600 mb-4' : 'text-gray-300 mb-4'} />
                  </motion.div>
                  <h3 className={`text-xl font-semibold mb-2 ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Your cart is empty
                  </h3>
                  <p className={isDarkMode ? 'text-gray-500 mb-6' : 'text-gray-400 mb-6'}>
                    Add some bots to get started!
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setIsOpen(false);
                      navigate('/bots');
                    }}
                    className="btn-primary"
                  >
                    Browse Bots
                  </motion.button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {cart.map((item) => (
                      <motion.div
                        key={item._id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        className={`rounded-lg p-4 border transition-colors ${
                          isDarkMode 
                            ? 'bg-dark-700 border-gray-700 hover:border-primary/50' 
                            : 'bg-gray-50 border-gray-200 hover:border-primary/50'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1">
                            <h3 className={`font-semibold mb-1 ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                              {item.name}
                            </h3>
                            <p className={`text-sm line-clamp-2 ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-500'
                            }`}>
                              {item.description}
                            </p>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeFromCart(item._id)}
                            className={`ml-4 p-2 rounded-lg transition-colors group ${
                              isDarkMode ? 'hover:bg-red-500/20' : 'hover:bg-red-50'
                            }`}
                          >
                            <Trash2 size={18} className={isDarkMode ? 'text-gray-400 group-hover:text-red-500' : 'text-gray-400 group-hover:text-red-500'} />
                          </motion.button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-2">
                            {item.platforms?.slice(0, 2).map((platform, idx) => (
                              <span
                                key={idx}
                                className={`px-2 py-1 text-xs rounded ${
                                  isDarkMode 
                                    ? 'bg-dark-800 text-gray-400' 
                                    : 'bg-gray-200 text-gray-600'
                                }`}
                              >
                                {platform}
                              </span>
                            ))}
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold text-primary">
                              ${item.price}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className={`border-t p-6 ${
                isDarkMode 
                  ? 'border-gray-700 bg-dark-900' 
                  : 'border-gray-200 bg-gray-50'
              }`}>
                <div className="space-y-3 mb-6">
                  <div className={`flex justify-between ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    <span>Subtotal</span>
                    <span>${getTotal().toFixed(2)}</span>
                  </div>
                  <div className={`flex justify-between ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    <span>Tax</span>
                    <span>$0.00</span>
                  </div>
                  <div className={`flex justify-between text-xl font-bold pt-3 border-t ${
                    isDarkMode 
                      ? 'border-gray-700 text-white' 
                      : 'border-gray-200 text-gray-900'
                  }`}>
                    <span>Total</span>
                    <span className="text-primary">${getTotal().toFixed(2)}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCheckout}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={20} />
                </motion.button>

                <button
                  onClick={() => setIsOpen(false)}
                  className={`w-full mt-3 px-6 py-3 transition-colors ${
                    isDarkMode 
                      ? 'text-gray-400 hover:text-white' 
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
