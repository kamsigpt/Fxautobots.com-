import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Twitter, Facebook, Linkedin, Github } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { isDarkMode } = useTheme();
  const currentYear = new Date().getFullYear();

const footerLinks = {
    Product: [
      { name: 'All Bots', path: '/bots' },
      { name: 'Free Trial', path: '/bots?trial=true' },
      { name: 'Pricing', path: '/bots' },
      { name: 'Features', path: '/features' },
    ],
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Contact', path: '/contact' },
    ],
    Legal: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Risk Disclaimer', path: '/disclaimer' },
      { name: 'Refund Policy', path: '/refund' },
    ],
    Support: [
      { name: 'Help Center', path: '/help-center' },
      { name: 'Documentation', path: '/documentation' },
      { name: 'API Reference', path: '/api-docs' },
      { name: 'Community', path: '/community' },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
  ];

  return (
    <footer className={`mt-20 border-t ${
      isDarkMode 
        ? 'bg-dark-800 border-gray-800' 
        : 'bg-gray-200 border-gray-300'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 group mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center"
              >
                <span className="text-black font-bold text-xl">Fx</span>
              </motion.div>
              <span className="text-xl font-bold text-gradient">AutoBots</span>
            </Link>
            <p className={`mb-4 max-w-xs ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Professional automated forex trading solutions. Start your journey to profitable trading today.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    isDarkMode 
                      ? 'bg-dark-700 text-gray-400 hover:text-primary hover:bg-primary/10' 
                      : 'bg-gray-300 text-gray-600 hover:text-primary hover:bg-primary/10'
                  }`}
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-primary font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className={`hover:text-primary transition-colors duration-200 text-sm ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter section */}
        <div className={`border-t pt-8 mb-8 ${
          isDarkMode ? 'border-gray-700' : 'border-gray-300'
        }`}>
          <div className="max-w-md">
            <h3 className={`text-lg font-semibold mb-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Subscribe to our newsletter
            </h3>
            <p className={`text-sm mb-4 ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Get the latest updates on new bots and trading strategies.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="input flex-1"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="btn-primary whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom section */}
        <div className={`border-t pt-8 flex flex-col md:flex-row justify-between items-center ${
          isDarkMode ? 'border-gray-700' : 'border-gray-300'
        }`}>
          <p className={`text-sm mb-4 md:mb-0 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            © {currentYear} FxAutoBots. All rights reserved.
          </p>
          <p className={`text-xs ${
            isDarkMode ? 'text-gray-500' : 'text-gray-500'
          }`}>
            ⚠️ Trading forex involves substantial risk. Past performance does not guarantee future results.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;