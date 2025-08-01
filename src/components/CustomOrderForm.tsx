import React, { useState } from 'react';
import { Calendar, Upload, MessageSquare, Send, Cake, Heart } from 'lucide-react';

const CustomOrderForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    occasion: '',
    deliveryDate: '',
    flavor: '',
    size: '',
    specialNotes: '',
    budget: ''
  });

  const [uploadedImage, setUploadedImage] = useState(null);

  const occasions = [
    'Birthday', 'Anniversary', 'Wedding', 'Baby Shower', 'Graduation',
    'Farewell', 'Corporate Event', 'Festival', 'Just Because', 'Other'
  ];

  const flavors = [
    'Chocolate', 'Vanilla', 'Strawberry', 'Red Velvet', 'Black Forest',
    'Pineapple', 'Butterscotch', 'Coffee', 'Lemon', 'Mixed Fruit'
  ];

  const sizes = [
    '0.5 kg (2-4 people)', '1 kg (4-6 people)', '1.5 kg (6-8 people)',
    '2 kg (8-12 people)', '2.5 kg (12-15 people)', '3 kg+ (15+ people)'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setUploadedImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const orderMessage = `Hi! I'd like to place a custom cake order:

Name: ${formData.name}
Phone: ${formData.phone}
Occasion: ${formData.occasion}
Delivery Date: ${formData.deliveryDate}
Flavor: ${formData.flavor}
Size: ${formData.size}
Budget: ${formData.budget}
Special Notes: ${formData.specialNotes}

${uploadedImage ? 'I have uploaded a reference image.' : ''}

Looking forward to your response!`;

    const whatsappURL = `https://wa.me/919779907700?text=${encodeURIComponent(orderMessage)}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <section id="custom-order" className="py-20 bg-gradient-to-b from-pink-100 to-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Cake className="w-16 h-16 text-pink-600 mx-auto mb-6" />
          <h2 className="text-4xl sm:text-5xl font-bold text-mocha mb-6">
            Design Your <span className="text-pink-600">Dream Cake</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Tell us about your vision and we'll create the perfect eggless cake for your special occasion. Every detail matters to us!
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-pink-500 to-pink-600 p-6 text-center">
            <h3 className="text-2xl font-bold text-white mb-2">Custom Cake Order Form</h3>
            <p className="text-pink-100">Let's create something magical together!</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-mocha mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-mocha mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                  placeholder="+91 XXXXXXXXXX"
                />
              </div>
            </div>

            {/* Occasion and Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-mocha mb-2">
                  Occasion *
                </label>
                <select
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                >
                  <option value="">Select an occasion</option>
                  {occasions.map(occasion => (
                    <option key={occasion} value={occasion}>{occasion}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-mocha mb-2">
                  <Calendar className="inline w-4 h-4 mr-1" />
                  Delivery Date *
                </label>
                <input
                  type="date"
                  name="deliveryDate"
                  value={formData.deliveryDate}
                  onChange={handleInputChange}
                  required
                  min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                />
              </div>
            </div>

            {/* Flavor and Size */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-mocha mb-2">
                  Flavor Preference *
                </label>
                <select
                  name="flavor"
                  value={formData.flavor}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                >
                  <option value="">Choose a flavor</option>
                  {flavors.map(flavor => (
                    <option key={flavor} value={flavor}>{flavor}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-mocha mb-2">
                  Cake Size *
                </label>
                <select
                  name="size"
                  value={formData.size}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                >
                  <option value="">Select size</option>
                  {sizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-semibold text-mocha mb-2">
                Budget Range
              </label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
              >
                <option value="">Select your budget (optional)</option>
                <option value="₹500-1000">₹500 - ₹1,000</option>
                <option value="₹1000-2000">₹1,000 - ₹2,000</option>
                <option value="₹2000-3000">₹2,000 - ₹3,000</option>
                <option value="₹3000-5000">₹3,000 - ₹5,000</option>
                <option value="₹5000+">₹5,000+</option>
              </select>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-mocha mb-2">
                <Upload className="inline w-4 h-4 mr-1" />
                Upload Reference Image
              </label>
              <div className="border-2 border-dashed border-pink-200 rounded-xl p-6 text-center hover:border-pink-400 transition-colors duration-300">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  {uploadedImage ? (
                    <div>
                      <img
                        src={uploadedImage}
                        alt="Reference"
                        className="w-32 h-32 object-cover rounded-lg mx-auto mb-4"
                      />
                      <p className="text-green-600 font-medium">Image uploaded successfully!</p>
                      <p className="text-sm text-gray-500">Click to change</p>
                    </div>
                  ) : (
                    <div>
                      <Upload className="w-12 h-12 text-pink-400 mx-auto mb-4" />
                      <p className="text-gray-600">Click to upload a reference image</p>
                      <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Special Notes */}
            <div>
              <label className="block text-sm font-semibold text-mocha mb-2">
                <MessageSquare className="inline w-4 h-4 mr-1" />
                Special Notes & Requirements
              </label>
              <textarea
                name="specialNotes"
                value={formData.specialNotes}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 resize-none"
                placeholder="Tell us about colors, themes, text on cake, dietary restrictions, or any other special requirements..."
              />
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Send className="w-5 h-5" />
                Send Order via WhatsApp
                <Heart className="w-5 h-5" />
              </button>
              <p className="text-sm text-gray-600 mt-4">
                We'll contact you within 2 hours to confirm your order and discuss pricing.
              </p>
            </div>
          </form>
        </div>

        {/* Order Information */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-6 h-6 text-pink-600" />
            </div>
            <h4 className="font-bold text-mocha mb-2">Minimum Notice</h4>
            <p className="text-gray-600 text-sm">24 hours for simple designs, 48+ hours for custom designs</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="font-bold text-mocha mb-2">100% Eggless</h4>
            <p className="text-gray-600 text-sm">All cakes are completely eggless without compromising taste</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-bold text-mocha mb-2">Free Consultation</h4>
            <p className="text-gray-600 text-sm">We'll help you design the perfect cake within your budget</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomOrderForm;