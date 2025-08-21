import React from 'react';
import { Gem, Crown, Heart, Sparkles, Shield, Star } from 'lucide-react';

const Products = () => {
  const products = [
    {
      icon: <Gem className="text-gold-600" size={32} />,
      title: "Precious Stones & Pearls",
      description: "Semi-precious and precious real stones with natural pearls for timeless elegance"
    },
    {
      icon: <Crown className="text-gold-600" size={32} />,
      title: "Gold Jewelry",
      description: "1gm & 5 gram collections in 18k, 22k, and 24k gold for every occasion"
    },
    {
      icon: <Heart className="text-gold-600" size={32} />,
      title: "Bridal Collections",
      description: "Handcrafted & designer bridal jewelry including Menakari, Jadau, ED & Bentex designs"
    },
    {
      icon: <Shield className="text-gold-600" size={32} />,
      title: "Silver & Oxidized",
      description: "Anti-tarnish jewelry, oxidized and silver replicas for contemporary style"
    },
    {
      icon: <Sparkles className="text-gold-600" size={32} />,
      title: "Healing Stones",
      description: "Charged stones and crystals for personal healing and spiritual wellness"
    },
    {
      icon: <Star className="text-gold-600" size={32} />,
      title: "Custom Designs",
      description: "Personalized jewelry designed to match your unique taste and style"
    }
  ];

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-800 mb-6">
            Our Exquisite Collection
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From traditional craftsmanship to modern designs, discover jewelry that speaks to your soul
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="flex flex-col items-center text-center">
                <div className="bg-gold-50 p-4 rounded-full mb-6 group-hover:bg-gold-100 transition-colors">
                  {product.icon}
                </div>
                <h3 className="text-xl font-semibold text-navy-800 mb-4">
                  {product.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="#contact" 
            className="inline-flex items-center bg-gold-600 text-white px-8 py-3 rounded-lg hover:bg-gold-700 transition-all duration-300 transform hover:-translate-y-1 font-medium"
          >
            <Heart className="mr-2" size={20} />
            Request Custom Design
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;