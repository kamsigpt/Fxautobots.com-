import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { paystackAPI, orderAPI } from '../services/api';

const PaystackHook = {
  initialized: false,
};

export const initializePaystack = (publicKey) => {
  if (typeof window !== 'undefined' && !PaystackHook.initialized) {
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    document.body.appendChild(script);
    PaystackHook.initialized = true;
  }
  return publicKey;
};

export const paymentConfig = {
  key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_xxxxxxxxxxxxx',
  label: 'FxAutoBots Payment',
};

const Checkout = () => {
  const { isDarkMode } = useTheme();
  const { cart, getTotal, clearCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [billingInfo, setBillingInfo] = useState({
    country: '',
    zipCode: '',
  });

  React.useEffect(() => {
    initializePaystack(paymentConfig.key);
  }, []);

  const handleChange = (e) => {
    setBillingInfo({ ...billingInfo, [e.target.name]: e.target.value });
    setError('');
  };

  const handlePaystackPayment = async () => {
    setLoading(true);
    setError('');

    try {
      const orderData = {
        items: cart.map(bot => ({ bot: bot._id, price: bot.price })),
        billingInfo,
        amount: getTotal() * 100,
        currency: 'USD',
      };

      const response = await paystackAPI.initialize(orderData);
      const { authorization_url, reference } = response.data.data;

      window.location.href = authorization_url;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to initialize payment. Please try again.');
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handlePaystackPayment();
  };

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (cart.length === 0) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        isDarkMode ? 'bg-black' : 'bg-white'
      }`}>
        <div className="text-center">
          <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Your cart is empty</h2>
          <button onClick={() => navigate('/bots')} className="btn-primary">
            Browse Bots
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen py-12 transition-colors duration-300 ${
      isDarkMode ? 'bg-black' : 'bg-gray-50'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className={`flex items-center mb-8 ${
            isDarkMode ? 'text-gray-400 hover:text-primary' : 'text-gray-600 hover:text-amber-600'
          }`}
        >
          <ArrowLeft size={20} className="mr-2" />
          Back
        </button>

        <h1 className={`text-4xl font-bold mb-8 ${isDarkMode ? '' : 'text-gray-900'}`}>Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className={`card ${isDarkMode ? '' : 'border-2 border-primary/30'}`}>
              <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? '' : 'text-gray-900'}`}>Payment Information</h2>

              {error && (
                <div className={`mb-6 p-4 rounded-lg text-sm ${
                  isDarkMode 
                    ? 'bg-red-500/10 border border-red-500/50 text-red-400' 
                    : 'bg-red-50 border border-red-200 text-red-600'
                }`}>
                  {error}
                </div>
              )}

              <div className="space-y-4">
                {/* Payment Method Selection */}
                <div className="mb-6">
                  <label className={`block text-sm font-medium mb-3 ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Select Payment Method
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      isDarkMode 
                        ? 'bg-dark-700 border-primary/50' 
                        : 'bg-amber-50 border-primary'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          isDarkMode ? 'bg-primary/20' : 'bg-amber-100'
                        }`}>
                          <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12z"/>
                            <path d="M12.5 11.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
                          </svg>
                        </div>
                        <div>
                          <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Card Payment</p>
                          <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Visa, Mastercard, Verve</p>
                        </div>
                        <Check className="ml-auto text-primary" size={20} />
                      </div>
                    </div>
                    
                    <div className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      isDarkMode 
                        ? 'bg-dark-700 border-gray-700 hover:border-gray-600' 
                        : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          isDarkMode ? 'bg-dark-600' : 'bg-gray-100'
                        }`}>
                          <svg className={`w-6 h-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                          </svg>
                        </div>
                        <div>
                          <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>USSD</p>
                          <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>All Nigerian Banks</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Billing Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Country
                    </label>
                    <select
                      name="country"
                      value={billingInfo.country}
                      onChange={handleChange}
                      className={`input ${isDarkMode ? '' : 'bg-white border-gray-300 text-gray-900'}`}
                      required
                    >
                      <option value="">Select country</option>
                      <option value="NG">Nigeria</option>
                      <option value="US">United States</option>
                      <option value="GB">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="GH">Ghana</option>
                      <option value="KE">Kenya</option>
                      <option value="ZA">South Africa</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      ZIP / Postal Code
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={billingInfo.zipCode}
                      onChange={handleChange}
                      placeholder="12345"
                      className={`input ${isDarkMode ? '' : 'bg-white border-gray-300 text-gray-900'}`}
                      required
                    />
                  </div>
                </div>

                {/* Email (pre-filled from user) */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    readOnly
                    className={`input ${isDarkMode ? '' : 'bg-gray-100 border-gray-300 text-gray-500'}`}
                  />
                  <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    Your payment receipt will be sent to this email
                  </p>
                </div>
              </div>

              {/* Security Notice */}
              <div className={`mt-6 p-4 rounded-lg flex items-start ${
                isDarkMode ? 'bg-dark-700' : 'bg-amber-50 border border-primary/20'
              }`}>
                <Lock className="text-primary mr-3 flex-shrink-0" size={20} />
                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <p className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Secure Payment via Paystack</p>
                  <p>Your payment is processed securely by Paystack. We never store your card details.</p>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading || !billingInfo.country || !billingInfo.zipCode}
                className="w-full mt-6 btn-primary flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <LoadingSpinner size="sm" />
                    <span className="ml-2">Redirecting to Payment...</span>
                  </>
                ) : (
                  `Pay $${getTotal().toFixed(2)} with Paystack`
                )}
              </motion.button>

              {/* Paystack Badge */}
              <div className="mt-4 flex items-center justify-center gap-2">
                <Lock size={14} className="text-gray-400" />
                <span className="text-xs text-gray-400">Secured by</span>
                <span className="text-sm font-bold text-primary">Paystack</span>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className={`card sticky top-24 ${isDarkMode ? '' : 'border-2 border-primary/30'}`}>
              <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? '' : 'text-gray-900'}`}>Order Summary</h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item._id} className="flex justify-between">
                    <div>
                      <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{item.name}</p>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Digital Download</p>
                    </div>
                    <p className="font-bold text-primary">${item.price}</p>
                  </div>
                ))}
              </div>

              <div className={`border-t pt-4 space-y-2 ${
                isDarkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <div className={`flex justify-between ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <span>Subtotal</span>
                  <span>${getTotal().toFixed(2)}</span>
                </div>
                <div className={`flex justify-between ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <span>Tax</span>
                  <span>$0.00</span>
                </div>
                <div className={`flex justify-between text-xl font-bold pt-2 border-t ${
                  isDarkMode ? 'border-gray-700' : 'border-gray-200'
                }`}>
                  <span>Total</span>
                  <span className="text-primary">${getTotal().toFixed(2)}</span>
                </div>
              </div>

              {/* Features */}
              <div className={`mt-6 pt-6 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-green-500" />
                    <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Instant delivery</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-green-500" />
                    <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Lifetime updates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-green-500" />
                    <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>24/7 Support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
