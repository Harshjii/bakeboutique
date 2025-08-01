import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Heart, Cake } from 'lucide-react';

const Footer = () => {
  const deliveryHours = [
    { day: 'Monday - Friday', time: '10:00 AM - 8:00 PM' },
    { day: 'Saturday - Sunday', time: '9:00 AM - 9:00 PM' }
  ];

  const faqs = [
    {
      question: 'Are all cakes really eggless?',
      answer: 'Yes! 100% of our cakes are eggless, perfect for vegetarians and those with egg allergies.'
    },
    {
      question: 'How much advance notice do you need?',
      answer: 'Minimum 24 hours for regular cakes, 48+ hours for custom designs.'
    },
    {
      question: 'Do you deliver?',
      answer: 'Yes, we deliver fresh cakes across the city. Delivery charges may apply.'
    },
    {
      question: 'Can I customize any cake?',
      answer: 'Absolutely! We love creating custom designs for your special occasions.'
    }
  ];

  const quickLinks = [
    { name: 'Our Cakes', href: '#cakes' },
    { name: 'Custom Orders', href: '#custom-order' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Instagram', href: 'https://instagram.com/the_bakeboutique' }
  ];

  return (
    <footer className="bg-gradient-to-br from-mocha to-pink-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Cake className="w-8 h-8 text-pink-300" />
              <h3 className="text-2xl font-bold">the bakeboutique</h3>
            </div>
            <p className="text-pink-100 mb-6 leading-relaxed">
              Premium 100% eggless cakes made with love and delivered fresh to your doorstep. Making your celebrations sweeter since 2022.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/the_bakeboutique"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-pink-600 hover:bg-pink-500 p-3 rounded-full transition-colors duration-300 transform hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/919779907700"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-500 p-3 rounded-full transition-colors duration-300 transform hover:scale-110"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-pink-200">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-pink-300 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <a
                    href="tel:+919779907700"
                    className="text-pink-100 hover:text-white transition-colors duration-300"
                  >
                    +91 97799 07700
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-pink-300 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a
                    href="mailto:orders@thebakeboutique.com"
                    className="text-pink-100 hover:text-white transition-colors duration-300"
                  >
                    orders@thebakeboutique.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-300 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Service Area</p>
                  <p className="text-pink-100">
                    Mumbai, Pune, Delhi & NCR
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Hours */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-pink-200">
              <Clock className="inline w-5 h-5 mr-2" />
              Delivery Hours
            </h4>
            <div className="space-y-3">
              {deliveryHours.map((schedule, index) => (
                <div key={index} className="bg-pink-800/30 rounded-lg p-3">
                  <p className="font-semibold text-sm">{schedule.day}</p>
                  <p className="text-pink-100 text-sm">{schedule.time}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-green-800/30 rounded-lg">
              <p className="text-sm font-semibold text-green-200">
                💚 Same-day delivery available!
              </p>
              <p className="text-xs text-green-100">
                Order before 2 PM for same-day delivery
              </p>
            </div>
          </div>

          {/* Quick Links & FAQs */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-pink-200">Quick Links</h4>
            <div className="space-y-3 mb-8">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : '_self'}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="block text-pink-100 hover:text-white hover:translate-x-2 transition-all duration-300"
                >
                  → {link.name}
                </a>
              ))}
            </div>

            <div className="bg-pink-800/30 rounded-lg p-4">
              <h5 className="font-semibold mb-3 text-pink-200">Quick FAQ</h5>
              <div className="space-y-2 text-xs">
                <p><strong>Minimum order:</strong> ₹499</p>
                <p><strong>Advance notice:</strong> 24-48 hours</p>
                <p><strong>All eggless:</strong> 100% guaranteed</p>
                <p><strong>Custom designs:</strong> Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed FAQ Section */}
        <div className="mt-16 pt-12 border-t border-pink-700">
          <h4 className="text-2xl font-bold mb-8 text-center text-pink-200">
            Frequently Asked Questions
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-pink-800/30 rounded-lg p-6">
                <h5 className="font-semibold mb-3 text-pink-200">
                  {faq.question}
                </h5>
                <p className="text-pink-100 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold mb-4">
              Have More Questions?
            </h4>
            <p className="text-green-100 mb-6">
              Chat with us on WhatsApp for instant support and personalized cake recommendations!
            </p>
            <a
              href="https://wa.me/919779907700?text=Hi! I have some questions about your cakes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white hover:bg-green-50 text-green-700 px-8 py-4 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Chat on WhatsApp
              <Heart className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-pink-700 bg-pink-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-pink-200 text-sm">
                © 2024 The Bake Boutique. All rights reserved.
              </p>
              <p className="text-pink-300 text-xs">
                Made with <Heart className="inline w-3 h-3 fill-current" /> for cake lovers everywhere
              </p>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-pink-200 hover:text-white transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-pink-200 hover:text-white transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-pink-200 hover:text-white transition-colors duration-300">
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;