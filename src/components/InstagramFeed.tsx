import React from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';

const InstagramFeed = () => {
  const instagramPosts = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      likes: 124,
      comments: 18,
      caption: 'Birthday special chocolate cake! 🎂✨ #egglesscakes #birthday'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      likes: 89,
      comments: 12,
      caption: 'Anniversary bliss in every bite 💕 #anniversary #love'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      likes: 156,
      comments: 23,
      caption: 'Unicorn dreams come true! 🦄🌈 #unicorncake #kids'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      likes: 98,
      comments: 15,
      caption: 'Rich chocolate indulgence 🍫 #chocolate #eggless'
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/1983204/pexels-photo-1983204.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      likes: 145,
      comments: 20,
      caption: 'Custom design perfection ✨ #customcake #design'
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      likes: 112,
      comments: 16,
      caption: 'Red velvet heaven 💖 #redvelvet #delicious'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Instagram className="w-12 h-12 text-pink-600" />
            <h2 className="text-4xl sm:text-5xl font-bold text-mocha">
              Follow Us on <span className="text-pink-600">Instagram</span>
            </h2>
          </div>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            Get daily inspiration and see our latest creations. Tag us in your photos for a chance to be featured!
          </p>
          <a
            href="https://instagram.com/the_bakeboutique"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-4 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <Instagram className="w-5 h-5" />
            @the_bakeboutique
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {instagramPosts.map((post, index) => (
            <div
              key={post.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={`Instagram post ${post.id}`}
                  className="w-full h-64 sm:h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center justify-center gap-6 mb-4">
                      <div className="flex items-center gap-2">
                        <Heart className="w-6 h-6 fill-current" />
                        <span className="font-semibold">{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-6 h-6" />
                        <span className="font-semibold">{post.comments}</span>
                      </div>
                    </div>
                    <a
                      href="https://instagram.com/the_bakeboutique"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-pink-600 hover:bg-pink-700 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300"
                    >
                      View on Instagram
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Instagram Icon */}
                <div className="absolute top-4 right-4">
                  <Instagram className="w-6 h-6 text-white drop-shadow-lg" />
                </div>
              </div>

              {/* Caption */}
              <div className="p-4">
                <p className="text-gray-700 text-sm leading-relaxed">
                  {post.caption}
                </p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4 text-pink-500" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4 text-blue-500" />
                      <span>{post.comments}</span>
                    </div>
                  </div>
                  <a
                    href="https://instagram.com/the_bakeboutique"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-600 hover:text-pink-700 font-medium text-sm transition-colors duration-300"
                  >
                    View Post
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-pink-100 to-cream rounded-2xl p-12 shadow-lg">
            <Instagram className="w-16 h-16 text-pink-600 mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-mocha mb-4">
              Share Your Sweet Moments
            </h3>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Order your perfect cake and share your celebration with us! Tag @the_bakeboutique in your posts and stories.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://instagram.com/the_bakeboutique"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold transform hover:scale-105 transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
                Follow @the_bakeboutique
              </a>
              <a
                href="https://wa.me/919779907700?text=Hi! I saw your Instagram and would love to order a cake"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-pink-50 text-pink-600 border-2 border-pink-600 px-8 py-4 rounded-full font-semibold transform hover:scale-105 transition-all duration-300"
              >
                Order Your Cake Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;