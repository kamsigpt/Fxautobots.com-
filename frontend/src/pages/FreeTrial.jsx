import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Check, ChevronDown, ChevronUp, Zap, BarChart3, Shield, Users, Award, Lock, HeadphonesIcon, ArrowRight } from 'lucide-react';

const FreeTrial = () => {
  const { isDarkMode } = useTheme();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    broker: ''
  });

  const brokers = [
    'IC Markets',
    'Exness',
    'XM',
    'FXTM',
    'HotForex',
    'OctaFX',
    'FBS',
    'Other'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    const result = await register({
      name: formData.name,
      email: formData.email,
      password: formData.password
    });
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const features = [
    {
      icon: Zap,
      title: 'Full Bot Access',
      description: 'Test any of our premium AI bots risk-free on your demo or live account.'
    },
    {
      icon: BarChart3,
      title: 'Live Performance Dashboard',
      description: 'Monitor real-time trades, profit tracking, and detailed analytics instantly.'
    },
    {
      icon: Shield,
      title: 'Risk Control Settings',
      description: 'Adjust risk levels and trading strategies to match your capital and goals.'
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Active Users', icon: Users },
    { value: '70%', label: 'Average Win Rate', icon: Award },
    { value: '256-bit', label: 'Encryption', icon: Lock },
    { value: '24/7', label: 'Support', icon: HeadphonesIcon }
  ];

  const steps = [
    { number: '01', title: 'Create Account', description: 'Sign up in less than 2 minutes.' },
    { number: '02', title: 'Connect Broker', description: 'Link your existing broker account.' },
    { number: '03', title: 'Activate Bot', description: 'Select a bot and click start.' },
    { number: '04', title: 'Monitor Performance', description: 'Watch profits grow in real-time.' }
  ];

  const faqs = [
    {
      question: 'Is the free trial really free?',
      answer: 'Yes, our 7-day free trial is completely free. No hidden fees or charges. You get full access to all premium features during the trial period.'
    },
    {
      question: 'Do I need a credit card?',
      answer: 'No, we do not require a credit card to start your free trial. Simply sign up with your email and you can begin using our AI trading bots immediately.'
    },
    {
      question: 'What happens after 7 days?',
      answer: 'After your 7-day free trial ends, you can choose to subscribe to one of our premium plans to continue using the service. Your settings and data will be saved.'
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes, you can cancel your subscription at any time with no cancellation fees. Your access will continue until the end of your billing period.'
    },
    {
      question: 'Is my broker account safe?',
      answer: 'Absolutely. We use bank-level 256-bit encryption to protect your data. Our platform only executes trades based on your configured parameters and never accesses your funds directly.'
    }
  ];

  const bgMain = isDarkMode ? 'bg-black' : 'bg-gray-50';
  const bgSection = isDarkMode ? 'bg-dark-800/50' : 'bg-white';
  const bgCard = isDarkMode ? 'bg-dark-800/50 backdrop-blur-lg border border-gray-800' : 'bg-white border border-gray-200 shadow-xl';
  const bgInput = isDarkMode ? 'bg-dark-800 border-gray-700 text-gray-100 placeholder-gray-500' : 'bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400';
  const textMain = isDarkMode ? 'text-white' : 'text-gray-900';
  const textMuted = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const textAccent = isDarkMode ? 'text-primary' : 'text-amber-500';
  const bgAccent = isDarkMode ? 'bg-primary/20' : 'bg-amber-100';
  const iconAccent = isDarkMode ? 'text-primary' : 'text-amber-600';
  const borderColor = isDarkMode ? 'border-gray-800' : 'border-gray-200';

  return (
    <div className={`min-h-screen ${bgMain} ${textMain} transition-colors duration-300`}>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${isDarkMode ? 'from-primary/5' : 'from-amber-50'} via-transparent ${isDarkMode ? 'to-primary/5' : 'to-amber-50'}`} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Side - Headline & Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Start Your{' '}
                <span className={textAccent}>7-Day Free Trial</span>{' '}
                Today
              </h1>
              
              <p className={`text-xl ${textMuted} mb-8 max-w-lg`}>
                Experience fully automated AI trading with zero risk. No credit card required.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  'No credit card required',
                  'Cancel anytime',
                  'Instant bot activation',
                  'Full dashboard access'
                ].map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className={`w-6 h-6 rounded-full ${isDarkMode ? 'bg-green-500/20' : 'bg-green-100'} flex items-center justify-center`}>
                      <Check className={`w-4 h-4 ${isDarkMode ? 'text-green-500' : 'text-green-600'}`} />
                    </div>
                    <span className={textMuted}>{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Right Side - Signup Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={bgCard + " rounded-2xl p-8"}
            >
              <h2 className="text-2xl font-bold mb-6">Create Your Free Account</h2>
              
              {error && (
                <div className={`mb-6 p-4 rounded-lg ${isDarkMode ? 'bg-red-500/20 border border-red-500 text-red-400' : 'bg-red-50 border border-red-200 text-red-600'}`}>
                  {error}
                </div>
              )}

              <form id="signup-form" onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 ${bgInput} rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all duration-300`}
                    required
                    placeholder="Full Name"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 ${bgInput} rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all duration-300`}
                    required
                    placeholder="Email Address"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 ${bgInput} rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all duration-300`}
                    required
                    placeholder="Password"
                    minLength="6"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 ${bgInput} rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all duration-300`}
                    required
                    placeholder="Confirm Password"
                    minLength="6"
                  />
                </div>

                <div>
                  <select
                    name="broker"
                    value={formData.broker}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 ${bgInput} rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all duration-300`}
                    required
                  >
                    <option value="">Select Broker</option>
                    {brokers.map((broker) => (
                      <option key={broker} value={broker}>
                        {broker}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full text-lg"
                >
                  {loading ? 'Creating Account...' : 'Start Free Trial'}
                </button>
              </form>

              <p className={`text-sm mt-4 text-center ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                By signing up, you agree to our{' '}
                <Link to="/terms" className="text-primary hover:underline">Terms</Link>
                {' '} &{' '}
                <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-20 ${bgSection}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${textMain}`}>
              What You Get With Your Free Trial
            </h2>
            <p className={`text-xl ${textMuted}`}>
              Full access to our premium features for 7 days.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${bgCard} rounded-xl p-8 text-center hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300`}
              >
                <div className={`w-16 h-16 rounded-xl ${bgAccent} flex items-center justify-center mx-auto mb-6`}>
                  <feature.icon className={`w-8 h-8 ${iconAccent}`} />
                </div>
                <h3 className={`text-xl font-bold mb-4 ${textMain}`}>{feature.title}</h3>
                <p className={textMuted}>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${textMain}`}>
              Secure & Transparent Trading
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className={`w-14 h-14 rounded-xl ${bgAccent} flex items-center justify-center mx-auto mb-4`}>
                  <stat.icon className={`w-7 h-7 ${iconAccent}`} />
                </div>
                <div className={`text-3xl md:text-4xl font-bold ${iconAccent} mb-2`}>
                  {stat.value}
                </div>
                <div className={textMuted}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={`py-20 ${bgSection}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${textMain}`}>
              How Your Free Trial Works
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center relative"
              >
                <div className={`w-16 h-16 rounded-full ${bgAccent} flex items-center justify-center mx-auto mb-6`}>
                  <span className={`text-2xl font-bold ${iconAccent}`}>{step.number}</span>
                </div>
                <h3 className={`text-xl font-bold mb-3 ${textMain}`}>{step.title}</h3>
                <p className={textMuted}>{step.description}</p>
                {index < steps.length - 1 && (
                  <ArrowRight className={`hidden md:block absolute top-8 -right-4 ${isDarkMode ? 'text-gray-700' : 'text-gray-300'} w-8 h-8`} />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${textMain}`}>
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`border ${borderColor} rounded-xl overflow-hidden`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className={`w-full px-6 py-4 flex items-center justify-between text-left ${bgSection} hover:opacity-80 transition-colors`}
                >
                  <span className={`font-semibold text-lg ${textMain}`}>{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className={`w-5 h-5 ${iconAccent}`} />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className={isDarkMode ? 'px-6 py-4 bg-black/50' : 'px-6 py-4 bg-gray-50'}
                  >
                    <p className={textMuted}>{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-b from-transparent ${isDarkMode ? 'via-primary/10' : 'via-amber-50'} to-transparent`} />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${textMain}`}>
              Ready to Experience AI Trading?
            </h2>
            <p className={`text-xl ${textMuted} mb-8`}>
              No credit card required.
            </p>
            <button
              onClick={() => {
                const form = document.querySelector('form');
                if (form) {
                  form.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-primary text-xl px-12 py-4 pulse-glow"
            >
              Start Free Trial Now
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FreeTrial;
