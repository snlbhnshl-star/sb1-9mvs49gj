import React from 'react';
import { Sparkles, Crown, Heart, Globe } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-cream-50 to-gold-100 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center space-x-2">
              <Crown className="text-gold-600" size={32} />
              <Sparkles className="text-gold-500" size={28} />
              <Heart className="text-gold-600" size={30} />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-navy-800 mb-6">
            SSB Jewels
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-4 font-light">
            <span className="text-gold-600 font-medium">Where Tradition Meets Elegance</span>
          </p>
          
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            By Sonali S. Bhanushali - Former Miss India Charity 2022, Fashion Model, Physical Healer, Tarot Master & Legal Consultant
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
            <div className="flex items-center space-x-2 text-navy-800">
              <Globe className="text-gold-600" size={20} />
              <span className="font-medium">Now Expanding Globally</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-gray-300"></div>
            <div className="text-gray-600">
              Exquisite Jewelry Straight to Your Doorstep
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#products" 
              className="bg-gold-600 text-white px-8 py-3 rounded-lg hover:bg-gold-700 transition-all duration-300 transform hover:-translate-y-1 font-medium"
            >
              Explore Collection
            </a>
            <a 
              href="#contact" 
              className="bg-white text-gold-600 border-2 border-gold-600 px-8 py-3 rounded-lg hover:bg-gold-50 transition-all duration-300 transform hover:-translate-y-1 font-medium"
            >
              Get Custom Design
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;