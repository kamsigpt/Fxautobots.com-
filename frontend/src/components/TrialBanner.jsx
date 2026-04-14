import React from 'react';
import { motion } from 'framer-motion';
import { Gift, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const TrialBanner = () => {
  const { isDarkMode } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/30 via-primary/20 to-primary/30 border-2 border-primary/50 p-8 mb-12 ${
        isDarkMode ? '' : 'shadow-xl shadow-primary/20'
      }`}
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-40">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="w-full h-full"
          style={{
            backgroundImage: 'linear-gradient(45deg, transparent 25%, rgba(252, 211, 77, 0.3) 25%, rgba(252, 211, 77, 0.3) 50%, transparent 50%, transparent 75%, rgba(252, 211, 77, 0.3) 75%, rgba(252, 211, 77, 0.3))',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center mb-6 md:mb-0">
          <motion.div
            animate={{
              rotate: [0, 10, -10, 10, 0],
              scale: [1, 1.1, 1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
            }}
            className={`w-16 h-16 rounded-2xl flex items-center justify-center mr-6 shadow-lg ${
              isDarkMode ? 'bg-primary' : 'bg-amber-400'
            }`}
          >
            <Gift size={32} className="text-black" />
          </motion.div>

          <div>
            <h3 className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Try Our Free Trading Bot
            </h3>
            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
              Get 7 days of automated trading - no credit card required!
            </p>
          </div>
        </div>

        <Link to="/bots?trial=true">
          <motion.button
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className={`btn-primary flex items-center space-x-2 whitespace-nowrap ${
              isDarkMode ? 'pulse-glow' : 'shadow-lg shadow-primary/40'
            }`}
          >
            <span>Start Free Trial</span>
            <ArrowRight size={20} />
          </motion.button>
        </Link>
      </div>

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-2 h-2 rounded-full ${
            isDarkMode ? 'bg-primary' : 'bg-amber-500'
          }`}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          style={{
            left: `${20 + i * 15}%`,
            bottom: '20%',
          }}
        />
      ))}
    </motion.div>
  );
};

export default TrialBanner;