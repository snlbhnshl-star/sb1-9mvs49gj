import React, { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top contact bar */}
        <div className="border-b border-gray-100 py-2 text-sm text-gray-600">
          <div className="flex justify-between items-center">
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Phone size={14} />
                <span>8980187866</span>
              </div>
              <div className="flex items-center space-x-1">
                <Mail size={14} />
                <span>cc.ssbjewels@gmail.com</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-gold-600 font-medium">Global Shipping Available</span>
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">SSB</span>
              </div>
              <div>
                <h1 className="text-2xl font-serif font-bold text-navy-800">SSB Jewels</h1>
                <p className="text-sm text-gray-600">by Sonali S. Bhanushali</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-gold-600 transition-colors font-medium">Home</a>
              <a href="#about" className="text-gray-700 hover:text-gold-600 transition-colors font-medium">About</a>
              <a href="#products" className="text-gray-700 hover:text-gold-600 transition-colors font-medium">Products</a>
              <a href="#services" className="text-gray-700 hover:text-gold-600 transition-colors font-medium">Services</a>
              <a href="#contact" className="text-gray-700 hover:text-gold-600 transition-colors font-medium">Contact</a>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-gold-600 transition-colors font-medium">Home</a>
              <a href="#about" className="text-gray-700 hover:text-gold-600 transition-colors font-medium">About</a>
              <a href="#products" className="text-gray-700 hover:text-gold-600 transition-colors font-medium">Products</a>
              <a href="#services" className="text-gray-700 hover:text-gold-600 transition-colors font-medium">Services</a>
              <a href="#contact" className="text-gray-700 hover:text-gold-600 transition-colors font-medium">Contact</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;