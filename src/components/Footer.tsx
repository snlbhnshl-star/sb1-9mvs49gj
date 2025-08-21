import React from 'react';
import { Heart, Crown, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">SSB</span>
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold">SSB Jewels</h3>
              <p className="text-sm text-gray-400">by Sonali S. Bhanushali</p>
            </div>
          </div>
          
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Where tradition meets elegance. Creating timeless jewelry with perfect blend of craftsmanship and modern design.
          </p>
          
          <div className="flex justify-center items-center space-x-2 mb-6">
            <Crown className="text-gold-500" size={20} />
            <span className="text-gold-400">Former Miss India Charity 2022</span>
            <Sparkles className="text-gold-500" size={20} />
          </div>
          
          <div className="border-t border-gray-700 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © 2025 SSB Jewels. All rights reserved.
              </p>
              <div className="flex items-center space-x-1 text-sm text-gray-400 mt-2 md:mt-0">
                <span>Made with</span>
                <Heart className="text-red-500" size={16} />
                <span>for jewelry lovers worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;