import React from 'react';
import { Link } from 'react-router-dom';
import { LogoIcon, TwitterIcon, LinkedInIcon } from './icons';
import { useData } from '../contexts/DataContext';

const Footer: React.FC = () => {
  const { siteData } = useData();
  const products = siteData?.products || [];
  const logoUrl = siteData?.global?.logoUrl;

  return (
    <footer className="bg-background/50 dark:bg-dark_background/50 border-t border-border dark:border-dark_border/50">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              {logoUrl ? (
                <img src={logoUrl} alt="V.I.C.A.S Logo" className="w-8 h-8 object-contain" />
              ) : (
                <LogoIcon className="w-8 h-8 text-primary" />
              )}
              <span className="text-2xl font-bold text-textPrimary dark:text-dark_textPrimary">V.I.C.A.S</span>
            </Link>
            <p className="text-textSecondary dark:text-dark_textSecondary">Empowering businesses with future-proof software solutions.</p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary transition-all duration-300 hover:scale-110 hover:-translate-y-1 inline-block"><TwitterIcon className="w-6 h-6" /></a>
              <a href="#" className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary transition-all duration-300 hover:scale-110 hover:-translate-y-1 inline-block"><LinkedInIcon className="w-6 h-6" /></a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-textPrimary dark:text-dark_textPrimary">Products</h3>
            <ul className="space-y-2">
               {products.map((product: any) => (
                 <li key={product.id}>
                   <Link to={product.url} className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary transition-colors">{product.name}</Link>
                 </li>
               ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-textPrimary dark:text-dark_textPrimary">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-textPrimary dark:text-dark_textPrimary">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border dark:border-dark_border pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-textSecondary dark:text-dark_textSecondary">&copy; {new Date().getFullYear()} V.I.C.A.S Nigeria Limited. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" className="h-10" />
             <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Get it on Google Play" className="h-10" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;