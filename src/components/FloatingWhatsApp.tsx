import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Phone } from 'lucide-react';

const FloatingWhatsApp = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000); // Show after 2 seconds

    return () => clearTimeout(timer);
  }, []);

  const quickMessages = [
    {
      text: "I want to order a birthday cake 🎂",
      message: "Hi! I'd like to order a birthday cake. Can you help me with the options?"
    },
    {
      text: "Custom cake design inquiry 🎨",
      message: "Hi! I'm interested in a custom cake design. Can we discuss the details?"
    },
    {
      text: "Check pricing & availability 💰",
      message: "Hi! Could you please share your cake pricing and current availability?"
    },
    {
      text: "Same day delivery? ⚡",
      message: "Hi! Do you offer same-day delivery? I need a cake today."
    }
  ];

  const handleQuickMessage = (message) => {
    const whatsappURL = `https://wa.me/919779907700?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
    setIsOpen(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Widget */}
      {isOpen && (
        <div className="mb-4 bg-white rounded-2xl shadow-2xl border border-green-200 overflow-hidden animate-fade-in-up w-80 sm:w-96">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold">The Bake Boutique</h4>
                  <p className="text-xs text-green-100">Typically replies instantly</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-green-600 rounded-full transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="mb-4">
              <div className="bg-gray-100 rounded-2xl p-3 mb-3">
                <p className="text-sm text-gray-700">
                  👋 Hi there! Welcome to The Bake Boutique!
                </p>
              </div>
              <div className="bg-gray-100 rounded-2xl p-3">
                <p className="text-sm text-gray-700">
                  How can we make your day sweeter with our 100% eggless cakes? 🎂✨
                </p>
              </div>
            </div>

            {/* Quick Messages */}
            <div className="space-y-2">
              <p className="text-xs text-gray-500 font-medium mb-3">Quick actions:</p>
              {quickMessages.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickMessage(item.message)}
                  className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-xl text-sm text-gray-700 transition-colors duration-200 border border-green-100 hover:border-green-200"
                >
                  {item.text}
                </button>
              ))}
            </div>

            {/* Call to Action */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <a
                href="https://wa.me/919779907700?text=Hi! I'm interested in ordering a cake from The Bake Boutique"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium transition-colors duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                Start Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 animate-bounce"
        style={{ animationDuration: '2s', animationIterationCount: '3' }}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
        
        {/* Notification Badge */}
        {!isOpen && (
          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
            1
          </div>
        )}

        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chat with us on WhatsApp
          <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-800 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
        </div>
      </button>

      {/* Ripple Effect */}
      <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20"></div>
    </div>
  );
};

export default FloatingWhatsApp;