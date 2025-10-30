import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookie_consent');
      if (!consent) {
        setVisible(true);
      }
    } catch (error) {
      console.error('Could not access local storage:', error);
      // Fallback for environments where local storage is disabled
      // You might want to show the banner anyway or handle it differently
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('cookie_consent', 'true');
      setVisible(false);
    } catch (error) {
      console.error('Could not write to local storage:', error);
      setVisible(false); // Hide banner even if storage fails
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#0F172A]/80 backdrop-blur-sm z-[100] flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 20 }}
            className="bg-surface dark:bg-dark_surface p-8 rounded-2xl shadow-2xl max-w-lg w-full text-center border border-border dark:border-dark_border mx-4"
          >
            <h2 className="text-2xl font-bold text-textPrimary dark:text-dark_textPrimary mb-4">We Value Your Privacy</h2>
            <p className="text-textSecondary dark:text-dark_textSecondary mb-6">
              We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
            </p>
            <button
              onClick={handleAccept}
              className="bg-gradient-to-r from-primary to-primary-dark text-white font-semibold px-8 py-3 rounded-lg hover:shadow-lg hover:shadow-primary/20 hover:scale-105 transform transition-all duration-300"
            >
              Accept All
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;