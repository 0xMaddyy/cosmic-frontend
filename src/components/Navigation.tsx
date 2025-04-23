import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PopupNotification } from './PopupNotification';

export const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const location = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-indigo-500/20">
      <PopupNotification show={showPopup} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link to="/" className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                Cosmic Capybaras
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-20 flex items-center text-center space-x-5">
              <Link to="/" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'} transition-colors`}>Home</Link>
              <Link to="/about" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/about') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'} transition-colors`}>About</Link>
              <Link to="/lore" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/lore') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'} transition-colors`}>Lore</Link>
              <Link to="/pro-pass" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/pro-pass') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'} transition-colors`}>Pro Pass</Link>
              <Link to="/clans" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/clans') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'} transition-colors`}>Capybara Clans</Link>
              <Link to="/voidbeasts" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/voidbeasts') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'} transition-colors`}>Voidbeast Clans</Link>
              <Link to="/community" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/community') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'} transition-colors`}>Community</Link>
              <Link to="/sacred-waters" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/sacred-waters') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'} transition-colors`}>Sacred Waters</Link>
              <Link to="/faq" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/faq') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'} transition-colors`}>FAQ</Link>
              <button
                onClick={handleComingSoon}
                className="px-4 py-2 rounded-md text-sm font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/50"
              >
                Connect Wallet
              </button>
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-md text-gray-400 hover:text-white focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-900 border-b border-indigo-500/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'}`}>Home</Link>
            <Link to="/about" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/about') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'}`}>About</Link>
            <Link to="/lore" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/lore') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'}`}>Lore</Link>
            <Link to="/pro-pass" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/pro-pass') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'}`}>Pro Pass</Link>
            <Link to="/clans" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/clans') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'}`}>Capybara Clans</Link>
            <Link to="/voidbeasts" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/voidbeasts') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'}`}>Voidbeast Clans</Link>
            <Link to="/community" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/community') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'}`}>Community</Link>
            <Link to="/faq" className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/faq') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'}`}>FAQ</Link>
            <Link to="/sacred-waters" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/sacred-waters') ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'} transition-colors`}>Sacred Waters</Link>
            <button
              onClick={handleComingSoon}
              className="w-full mt-2 px-4 py-2 rounded-md text-sm font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white"
            >
              Connect Wallet
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};