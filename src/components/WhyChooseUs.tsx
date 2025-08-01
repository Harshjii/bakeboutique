import React from 'react';
import { Shield, Clock, Palette, DollarSign, Heart, Award } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: '100% Eggless Guarantee',
      description: 'All our cakes are completely eggless, perfect for vegetarians and those with egg allergies.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Clock,
      title: 'Fresh Daily, No Preservatives',
      description: 'Baked fresh every day with natural ingredients. No artificial preservatives or additives.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Palette,
      title: 'Custom Designs Available',
      description: 'Bring your dream cake to life. We create custom designs for any occasion or theme.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: DollarSign,
      title: 'Affordable Luxury',
      description: 'Premium quality cakes at affordable prices. Luxury shouldn\'t break the bank.',
      color: 'from-yellow-400 to-yellow-600'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every cake is crafted with passion and attention to detail by our expert bakers.',
      color: 'from-pink-400 to-pink-600'
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'We use only the finest ingredients and maintain the highest quality standards.',
      color: 'from-orange-400 to-orange-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-white to-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-mocha mb-6">
            Why Choose <span className="text-pink-600">The Bake Boutique?</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            We're not just another bakery. We're passionate about creating extraordinary eggless cakes that exceed your expectations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 border border-pink-100"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-mocha mb-4 group-hover:text-pink-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Line */}
                <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${feature.color} w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl`}></div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-pink-100 to-cream rounded-2xl p-12 shadow-lg">
            <h3 className="text-3xl font-bold text-mocha mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied customers who have made us their go-to bakery for all special occasions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919779907700?text=Hi! I'd like to know more about your cakes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-8 py-4 rounded-full font-semibold transform hover:scale-105 transition-all duration-300"
              >
                Chat with Us on WhatsApp
              </a>
              <a
                href="#cakes"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-pink-50 text-pink-600 border-2 border-pink-600 px-8 py-4 rounded-full font-semibold transform hover:scale-105 transition-all duration-300"
              >
                Browse Our Cakes
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;