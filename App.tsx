import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import ProgrammesPage from './pages/ProgrammesPage';
import CustomCursor from './components/CustomCursor';
import PageTransition from './components/PageTransition';
import CookieConsent from './components/CookieConsent';
import LoginPage from './pages/LoginPage';
import { useData } from './contexts/DataContext';
import Atom from './components/Atom';
import AIAssistant from './components/AIAssistant';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/products" element={<PageTransition><ProductsPage /></PageTransition>} />
        <Route path="/programmes" element={<PageTransition><ProgrammesPage /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
        <Route path="/blog" element={<PageTransition><BlogPage /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
        <Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

const App: React.FC = () => {
  const { isLoading } = useData();
  
  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background dark:bg-dark_background">
        <Atom className="scale-150" />
        <span className="sr-only">Loading Application...</span>
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />
      <div className="bg-transparent text-textPrimary font-sans flex flex-col min-h-screen">
        <CookieConsent />
        <CustomCursor />
        <Header />
        <main className="flex-grow [perspective:2000px]">
          <AnimatedRoutes />
        </main>
        <AIAssistant />
        <Footer />
      </div>
    </>
  );
};

export default App;