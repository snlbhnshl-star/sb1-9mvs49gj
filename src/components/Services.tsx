import React from 'react';
import { Truck, Users, Palette, Award } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Truck className="text-gold-600" size={32} />,
      title: "Global Shipping",
      description: "Worldwide delivery bringing our exquisite jewelry straight to your doorstep, just like a trusted neighbor."
    },
    {
      icon: <Palette className="text-gold-600" size={32} />,
      title: "Custom Designs",
      description: "Personalized jewelry crafted to match your unique style and preferences for complete satisfaction."
    },
    {
      icon: <Users className="text-gold-600" size={32} />,
      title: "Personal Consultation",
      description: "Expert guidance from Sonali, combining fashion expertise with healing stone consultation."
    },
    {
      icon: <Award className="text-gold-600" size={32} />,
      title: "Quality Guarantee",
      description: "Years of trust-building with offline clients, now extended to our global family."
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-800 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive jewelry services designed to make your experience exceptional
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="bg-gold-50 p-6 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-100 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-navy-800 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;