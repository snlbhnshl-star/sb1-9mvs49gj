import React from 'react';
import { Award, Heart, Sparkles, Star } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-800 mb-6">
              About SSB Jewels
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specializing in timeless jewelry with a perfect blend of tradition, craftsmanship, and modern elegance
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-gold-100 p-3 rounded-full">
                  <Award className="text-gold-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy-800 mb-2">Years of Excellence</h3>
                  <p className="text-gray-600">
                    For years, we have been successfully running our offline business, earning the trust of countless happy clients.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-gold-100 p-3 rounded-full">
                  <Heart className="text-gold-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy-800 mb-2">Personalized Service</h3>
                  <p className="text-gray-600">
                    We provide customized and designer jewelry to match every client's unique taste, ensuring complete satisfaction.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-gold-100 p-3 rounded-full">
                  <Sparkles className="text-gold-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy-800 mb-2">Global Expansion</h3>
                  <p className="text-gray-600">
                    Now expanding globally, bringing exquisite jewelry straight to your doorstep for all occasions and festivals.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gold-50 to-cream-100 p-8 rounded-2xl">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-navy-800 mb-4">
                  Sonali S. Bhanushali
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p className="font-medium text-gold-600">Former Miss India Charity 2022</p>
                  <p>Fashion Model</p>
                  <p>Physical Healer</p>
                  <p>Tarot Master</p>
                  <p>Legal Consultant</p>
                </div>
                <p className="mt-6 text-gray-600 italic">
                  "Creating beautiful jewelry that tells your story and enhances your natural beauty."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;