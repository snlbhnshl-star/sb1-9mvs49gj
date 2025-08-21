import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-navy-800 to-navy-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to create something beautiful? Contact us for custom designs or inquiries
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="text-center">
            <div className="bg-gold-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Phone size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Customer Care</h3>
            <p className="text-gray-300">8980187866</p>
          </div>

          <div className="text-center">
            <div className="bg-gold-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Phone size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Owner Direct</h3>
            <p className="text-gray-300">9712015553</p>
          </div>

          <div className="text-center">
            <div className="bg-gold-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Mail size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Customer Care</h3>
            <p className="text-gray-300">cc.ssbjewels@gmail.com</p>
          </div>

          <div className="text-center">
            <div className="bg-gold-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Mail size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Owner Direct</h3>
            <p className="text-gray-300">snlbhnshl@gmail.com</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-6">Send us a message</h3>
              <form className="space-y-4">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full p-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email"
                    className="w-full p-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
                <div>
                  <input 
                    type="tel" 
                    placeholder="Your Phone"
                    className="w-full p-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
                <div>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your jewelry requirements..."
                    className="w-full p-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500 resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-gold-600 text-white py-3 rounded-lg hover:bg-gold-700 transition-colors font-medium"
                >
                  Send Message
                </button>
              </form>
            </div>
            
            <div className="flex flex-col justify-center space-y-6">
              <div>
                <h4 className="text-xl font-semibold mb-4">Why Choose SSB Jewels?</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>✓ Former Miss India Charity 2022 expertise</li>
                  <li>✓ Years of trusted offline business</li>
                  <li>✓ Global shipping available</li>
                  <li>✓ Custom designs for every occasion</li>
                  <li>✓ Healing stones and crystals</li>
                  <li>✓ Complete satisfaction guarantee</li>
                </ul>
              </div>
              
              <div className="flex items-center space-x-2 text-gold-400">
                <Clock size={20} />
                <span>Available for consultations and custom orders</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;