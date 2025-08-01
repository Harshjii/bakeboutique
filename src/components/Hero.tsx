import React from 'react';
import { ArrowRight, Heart } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-cream to-pink-100 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Premium Cake"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pink-100/90 to-cream/90"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-bounce">
        <Heart className="w-8 h-8 text-pink-300 fill-current" />
      </div>
      <div className="absolute top-40 right-20 animate-pulse">
        <div className="w-4 h-4 bg-mocha rounded-full"></div>
      </div>
      <div className="absolute bottom-32 left-20 animate-bounce delay-1000">
        <div className="w-6 h-6 bg-pink-200 rounded-full"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="transform hover:scale-105 transition-transform duration-700">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-mocha mb-6 leading-tight">
            <span className="block">the</span>
            <span className="block text-pink-600 bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent">
              bakeboutique
            </span>
          </h1>
        </div>

        <div className="animate-fade-in-up delay-300">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-mocha mb-4">
            100% Eggless. 100% Happiness.
          </p>
          <p className="text-lg sm:text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
            Home-baked with love, delivered fresh to your doorstep. Experience the joy of premium eggless cakes that taste extraordinary.
          </p>
        </div>

        <div className="animate-fade-in-up delay-500">
          <a 
            href="https://wa.me/919779907700?text=Hi! I'd like to order a cake from The Bake Boutique"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Order Now on WhatsApp
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-up delay-700">
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-600">500+</div>
            <div className="text-sm text-gray-600">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-600">100%</div>
            <div className="text-sm text-gray-600">Eggless</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-600">50+</div>
            <div className="text-sm text-gray-600">Cake Varieties</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-600">2+</div>
            <div className="text-sm text-gray-600">Years Experience</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-pink-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-pink-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;