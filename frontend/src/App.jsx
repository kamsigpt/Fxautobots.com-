import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cart from './components/Cart';
import AnimatedBackground from './components/AnimatedBackground';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import BotCatalog from './pages/BotCatalog';
import BotDetail from './pages/BotDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Documentation from './pages/documentation';
import HelpCenter from './pages/helpcenter';
import Features from './pages/Features';
import APIDocs from './pages/APIDocs';
import Community from './pages/Community';
import MarketAnalyzer from './pages/MarketAnalyzer';
import FreeTrial from './pages/FreeTrial';

// Styles
import './styles/index.css';

// Scroll to top component
const ScrollToTop = () => {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location.pathname]);
  
  return null;
};

const AppContent = () => {
  const { isDarkMode } = useTheme();
  
  return (
    <>
      <ScrollToTop />
      <div className={`relative min-h-screen flex flex-col transition-colors duration-300 ${
        isDarkMode ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'
      }`}>
        <AnimatedBackground />
        
        <div className="fixed top-0 left-0 right-0 z-40">
          <Navbar />
        </div>
        
        <Cart />
        
        <main className="relative z-10 flex-grow mt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bots" element={<BotCatalog />} />
            <Route path="/bots/:id" element={<BotDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="/help-center" element={<HelpCenter />} />
            <Route path="/features" element={<Features />} />
            <Route path="/api-docs" element={<APIDocs />} />
            <Route path="/community" element={<Community />} />
            <Route path="/market-analyzer" element={<MarketAnalyzer />} />
            <Route path="/free-trial" element={<FreeTrial />} />

            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/checkout" 
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/admin" 
              element={
                <ProtectedRoute requireAdmin>
                  <Admin />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="*" 
              element={
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
                    <p className="text-2xl text-gray-400 mb-8">Page Not Found</p>
                    <a href="/" className="btn-primary">Go Home</a>
                  </div>
                </div>
              } 
            />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <AppContent />
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
