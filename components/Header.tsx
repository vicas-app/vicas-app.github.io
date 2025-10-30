import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LogoIcon, EditSiteIcon } from './icons';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../contexts/AuthContext';
import { useEditMode } from '../contexts/EditModeContext';
import { useData } from '../contexts/DataContext';
import Modal from './Modal';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Programmes', path: '/programmes' },
  { name: 'About Us', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

const mobileMenuVariants = {
  hidden: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3, ease: 'easeInOut' }
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeInOut', staggerChildren: 0.05 }
  }
};

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [lastLogoClick, setLastLogoClick] = useState(0);

  const { isAuthenticated, logout } = useAuth();
  const { isEditMode, toggleEditMode } = useEditMode();
  const { siteData, updateData } = useData();

  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);
  const [newLogoUrl, setNewLogoUrl] = useState('');
  

  const activeLinkStyle = {
    color: '#6a996d',
    fontWeight: '600',
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    if (isEditMode) {
      e.preventDefault();
      setNewLogoUrl(siteData.global?.logoUrl || '');
      setIsLogoModalOpen(true);
      return;
    }

    const now = Date.now();
    const newCount = (now - lastLogoClick < 1000) ? logoClickCount + 1 : 1;
    
    setLogoClickCount(newCount);
    setLastLogoClick(now);

    if (newCount === 3) {
      e.preventDefault();
      setLogoClickCount(0);
      navigate('/login');
    }
  };
  
  const handleSaveLogoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    updateData('global/logoUrl', newLogoUrl);
    setIsLogoModalOpen(false);
  };

  const handleLogout = () => {
    if (isEditMode) {
      toggleEditMode(); // Exit edit mode on logout
    }
    logout();
    navigate('/');
  };
  
  const logoUrl = siteData.global?.logoUrl;

  return (
    <>
      <header className="sticky top-0 bg-background/80 dark:bg-dark_background/80 backdrop-blur-lg z-50 border-b border-border dark:border-dark_border/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <NavLink to="/" className="flex items-center gap-2" onClick={handleLogoClick}>
              <div className={`relative ${isEditMode ? 'p-1 border-2 border-dashed border-primary/50 rounded-md' : ''}`}>
                {isEditMode && <span className="absolute -top-2.5 -left-1 bg-surface dark:bg-dark_background px-1 text-xs text-primary font-semibold z-10 whitespace-nowrap">Edit Logo</span>}
                {logoUrl ? (
                  <img src={logoUrl} alt="V.I.C.A.S Logo" className="w-10 h-10 object-contain" />
                ) : (
                  <LogoIcon className="w-10 h-10 text-primary" />
                )}
              </div>
              <span className="text-2xl font-bold text-textPrimary dark:text-dark_textPrimary">V.I.C.A.S</span>
            </NavLink>

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  style={({ isActive }) => (isActive ? activeLinkStyle : {})}
                  className="text-textSecondary dark:text-dark_textSecondary hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <ThemeToggle />
              {isAuthenticated && (
                <button
                  onClick={toggleEditMode}
                  className={`flex items-center gap-2 font-semibold px-4 py-2 rounded-lg transition-colors duration-300 text-sm ${isEditMode ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' : 'bg-primary/10 text-primary hover:bg-primary/20'}`}
                >
                  <EditSiteIcon className="w-4 h-4" /> {isEditMode ? 'Exit Edit Mode' : 'Edit Site'}
                </button>
              )}
              {isAuthenticated && (
                <button
                  onClick={handleLogout}
                  className="bg-primary/90 text-white font-semibold px-4 py-2 rounded-lg hover:bg-primary transition-colors duration-300 text-sm"
                >
                  Logout
                </button>
              )}
            </div>

            <div className="md:hidden flex items-center gap-4">
              <ThemeToggle />
              <button onClick={() => setIsOpen(!isOpen)} className="text-textPrimary dark:text-dark_textPrimary focus:outline-none z-50 relative">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                </svg>
              </button>
            </div>
          </div>
          
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="md:hidden mt-4"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={mobileMenuVariants}
              >
                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <motion.div key={link.name} variants={mobileMenuVariants}>
                      <NavLink
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        style={({ isActive }) => (isActive ? activeLinkStyle : {})}
                        className="text-textSecondary dark:text-dark_textSecondary hover:text-primary transition-colors duration-300 py-2 block"
                      >
                        {link.name}
                      </NavLink>
                    </motion.div>
                  ))}
                   {isAuthenticated && (
                    <motion.div variants={mobileMenuVariants}>
                      <button
                        onClick={() => {
                          toggleEditMode();
                          setIsOpen(false);
                        }}
                        className={`py-2 block w-full text-left font-semibold ${isEditMode ? 'text-red-500' : 'text-primary'}`}
                      >
                        {isEditMode ? 'Exit Edit Mode' : 'Edit Site'}
                      </button>
                    </motion.div>
                  )}
                  {isAuthenticated && (
                    <motion.div variants={mobileMenuVariants}>
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsOpen(false);
                        }}
                        className="text-textSecondary dark:text-dark_textSecondary hover:text-primary transition-colors duration-300 py-2 block w-full text-left"
                      >
                        Logout
                      </button>
                    </motion.div>
                  )}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
      <Modal isOpen={isLogoModalOpen} onClose={() => setIsLogoModalOpen(false)} title="Update Logo URL">
        <form onSubmit={handleSaveLogoUrl} className="space-y-4">
          <div>
            <label htmlFor="logoUrl" className="block text-sm font-medium text-textSecondary dark:text-dark_textSecondary mb-1">
              Logo Image URL
            </label>
            <input
              id="logoUrl"
              name="logoUrl"
              type="url"
              value={newLogoUrl}
              onChange={(e) => setNewLogoUrl(e.target.value)}
              placeholder="https://example.com/logo.png"
              className="w-full px-4 py-2 bg-background dark:bg-dark_background border border-border dark:border-dark_border rounded-lg focus:ring-primary focus:border-primary text-textPrimary dark:text-dark_textPrimary"
            />
             <p className="text-xs text-textSecondary dark:text-dark_textSecondary mt-2">Leave empty to use the default SVG logo.</p>
          </div>
          <div className="flex justify-end pt-4">
            <button type="submit" className="bg-primary text-white font-semibold px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors">
              Save Logo
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default Header;