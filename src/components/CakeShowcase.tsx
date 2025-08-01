import React, { useState } from 'react';
import { ShoppingCart, Heart, Star } from 'lucide-react';

const CakeShowcase = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Cakes' },
    { id: 'birthday', name: 'Birthday' },
    { id: 'anniversary', name: 'Anniversary' },
    { id: 'chocolate', name: 'Chocolate' },
    { id: 'custom', name: 'Custom' },
    { id: 'kids', name: "Kids' Cakes" }
  ];

  const cakes = [
    {
      id: 1,
      name: 'Chocolate Dream Cake',
      price: 599,
      category: 'chocolate',
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      rating: 4.9,
      reviews: 24
    },
    {
      id: 2,
      name: 'Birthday Celebration',
      price: 499,
      category: 'birthday',
      image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      rating: 4.8,
      reviews: 31
    },
    {
      id: 3,
      name: 'Anniversary Special',
      price: 799,
      category: 'anniversary',
      image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      rating: 5.0,
      reviews: 18
    },
    {
      id: 4,
      name: 'Unicorn Fantasy',
      price: 699,
      category: 'kids',
      image: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      rating: 4.9,
      reviews: 27
    },
    {
      id: 5,
      name: 'Custom Design Cake',
      price: 899,
      category: 'custom',
      image: 'https://images.pexels.com/photos/1983204/pexels-photo-1983204.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      rating: 4.7,
      reviews: 15
    },
    {
      id: 6,
      name: 'Red Velvet Delight',
      price: 649,
      category: 'chocolate',
      image: 'https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      rating: 4.8,
      reviews: 22
    }
  ];

  const filteredCakes = activeCategory === 'all' 
    ? cakes 
    : cakes.filter(cake => cake.category === activeCategory);

  return (
    <section id="cakes" className="py-20 bg-gradient-to-b from-cream to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-mocha mb-6">
            Our Delicious <span className="text-pink-600">Eggless</span> Collection
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Every cake is crafted with love, using only the finest ingredients. 100% eggless, 100% delicious.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                activeCategory === category.id
                  ? 'bg-pink-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-pink-100 border border-pink-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Cake Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCakes.map((cake, index) => (
            <div
              key={cake.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <button className="p-2 bg-white/90 rounded-full hover:bg-pink-100 transition-colors duration-300">
                    <Heart className="w-5 h-5 text-pink-500 hover:fill-current" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    100% Eggless
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-mocha mb-2 group-hover:text-pink-600 transition-colors duration-300">
                  {cake.name}
                </h3>
                
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(cake.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">
                    {cake.rating} ({cake.reviews} reviews)
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-pink-600">
                    ₹{cake.price}
                    <span className="text-sm text-gray-500 font-normal"> onwards</span>
                  </div>
                  <a
                    href={`https://wa.me/919779907700?text=Hi! I'd like to order the ${cake.name} cake`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Buy Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="#custom-order"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-mocha to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Design Your Custom Cake
            <Heart className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CakeShowcase;