"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { categories } from "../../../lib/data/categories";
import { use } from "react";
import { ArrowLeft, Sparkles, Star, Zap, Shield, Truck, Gift, ShoppingCart, Heart, Plus, Minus } from "lucide-react";
import { useCart } from "../../../context/CartContext";
import { useState, useContext } from "react";
import { SettingsContext } from "../../../context/SettingsContext";

export default function CategoryPage({ params }) {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const { category } = use(params);
  const categoryData = categories.find((c) => c.id === category);
  const { addToCart } = useCart();
  const [quantities, setQuantities] = useState({});
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [notificationProduct, setNotificationProduct] = useState(null);

  if (!categoryData) {
    return (
      <div className={`flex flex-col items-center justify-center min-h-screen px-4 text-center ${
        isDarkMode ? 'bg-gradient-to-b from-gray-900 to-gray-800' : 'bg-gradient-to-b from-amber-50 to-gray-100'
      }`}>
        <div className={`p-8 rounded-2xl shadow-lg max-w-md ${
          isDarkMode ? 'bg-gray-800' : 'bg-white'
        }`}>
          <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-amber-400' : 'text-amber-800'}`}>Category Not Found</h2>
          <p className={`mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>The category you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Categories
          </Link>
        </div>
      </div>
    );
  }

  // Sample products for demonstration
  const categoryProducts = [
    {
      id: 1,
      title: 'Premium Rocket Pack',
      image: '/Products/rockets.jpg',
      price: 2499,
      originalPrice: 2999,
      rating: 4.9,
      discount: 17,
      inStock: true,
    },
    {
      id: 2,
      title: 'Deluxe Sparkler Box',
      image: '/Products/sparklers.jpg',
      price: 899,
      originalPrice: 1099,
      rating: 4.7,
      discount: 18,
      inStock: true,
    },
    {
      id: 3,
      title: 'Golden Fountain',
      image: '/Products/flowerpots.jpg',
      price: 1499,
      originalPrice: 1799,
      rating: 4.8,
      discount: 17,
      inStock: true,
    },
    {
      id: 4,
      title: 'Platinum Cracker Set',
      image: '/Products/100wala.jpg',
      price: 1999,
      originalPrice: 2499,
      rating: 4.9,
      discount: 20,
      inStock: true,
    },
    {
      id: 5,
      title: 'Special Edition Pack',
      image: '/Products/special.jpg',
      price: 3499,
      originalPrice: 3999,
      rating: 5.0,
      discount: 13,
      inStock: true,
    },
    {
      id: 6,
      title: 'Grand Finale Collection',
      image: '/Products/GroundChakkar.jpg',
      price: 4499,
      originalPrice: 4999,
      rating: 4.9,
      discount: 10,
      inStock: true,
    },
  ];

  // Initialize quantities
  if (Object.keys(quantities).length === 0) {
    const initialQuantities = {};
    categoryProducts.forEach(product => {
      initialQuantities[product.id] = 1;
    });
    setQuantities(initialQuantities);
  }

  // Show cart notification
  const showNotification = (product) => {
    setNotificationProduct(product);
    setShowCartNotification(true);
    setTimeout(() => {
      setShowCartNotification(false);
    }, 3000);
  };

  // Handle add to cart
  const handleAddToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    addToCart(product, quantity);
    showNotification(product);
    
    // Reset quantity to 1 after adding to cart
    setQuantities(prev => ({
      ...prev,
      [product.id]: 1
    }));
  };

  // Handle quantity changes
  const increaseQuantity = (productId) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: (prev[productId] || 1) + 1
    }));
  };

  const decreaseQuantity = (productId) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) - 1)
    }));
  };

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-300 ${
      isDarkMode ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-b from-amber-50 via-white to-amber-50'
    }`}>
      {/* Cart Notification */}
      {showCartNotification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2 animate-fade-in">
          <ShoppingCart size={20} />
          <span>
            Added {quantities[notificationProduct?.id] || 1} x {notificationProduct?.title} to cart!
          </span>
        </div>
      )}
      
      {/* Animated background elements */}
      <div className={`absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-amber-900/10 to-transparent -z-10 ${
        isDarkMode ? 'opacity-20' : ''
      }`}></div>
      
      {/* Floating particles */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-2 h-2 rounded-full opacity-30 ${
              isDarkMode ? 'bg-amber-500' : 'bg-amber-400'
            }`}
            initial={{ 
              y: Math.random() * 100, 
              x: Math.random() * 100 
            }}
            animate={{
              y: [null, Math.random() * 100 + 100],
              x: [null, Math.random() * 50 - 25],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Floating Back Button */}
      <div className="absolute top-6 left-6 z-20">
        <Link
          href="/categories"
          className={`inline-flex items-center gap-2 backdrop-blur-md px-4 py-2 rounded-full text-base font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all group ${
            isDarkMode 
              ? 'bg-gray-800/90 text-amber-400 hover:bg-gray-700/90' 
              : 'bg-white/90 text-amber-700 hover:bg-white'
          }`}
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Collections
        </Link>
      </div>

      {/* Banner */}
      <section className={`relative py-16 px-6 md:px-16 rounded-b-3xl shadow-2xl overflow-hidden border mt-20 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-gray-800 to-gray-700' 
          : 'bg-gradient-to-r from-amber-900 to-amber-700'
      } text-white`}>
        {/* Animated sparkles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-yellow-300 rounded-full"
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              style={{
                top: `${10 + Math.random() * 80}%`,
                left: `${10 + Math.random() * 80}%`,
              }}
            />
          ))}
        </div>
        
        {/* Decorative pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjQiLz48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxMiIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjIwIi8+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.h1 
            className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {categoryData.name}
          </motion.h1>
          <motion.p 
            className={`text-xl md:text-2xl font-medium max-w-2xl ${isDarkMode ? 'text-gray-300' : 'text-amber-100'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Premium {categoryData.name.toLowerCase()} for unforgettable celebrations
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className={`flex items-center backdrop-blur-sm px-4 py-2 rounded-full ${
              isDarkMode ? 'bg-gray-700/50' : 'bg-amber-800/30'
            }`}>
              <Sparkles className="w-5 h-5 mr-2 text-amber-300" />
              <span>Premium Quality</span>
            </div>
            <div className={`flex items-center backdrop-blur-sm px-4 py-2 rounded-full ${
              isDarkMode ? 'bg-gray-700/50' : 'bg-amber-800/30'
            }`}>
              <Shield className="w-5 h-5 mr-2 text-amber-300" />
              <span>Safety Certified</span>
            </div>
            <div className={`flex items-center backdrop-blur-sm px-4 py-2 rounded-full ${
              isDarkMode ? 'bg-gray-700/50' : 'bg-amber-800/30'
            }`}>
              <Truck className="w-5 h-5 mr-2 text-amber-300" />
              <span>Fast Delivery</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <motion.h2 
          className={`text-2xl md:text-3xl font-bold mb-8 text-center ${
            isDarkMode ? 'text-gray-200' : 'text-gray-800'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Premium Collection
        </motion.h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`rounded-2xl shadow-lg hover:shadow-xl overflow-hidden border group ${
                isDarkMode 
                  ? 'bg-gray-800 border-gray-700 hover:border-amber-600' 
                  : 'bg-white border-gray-100'
              }`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
                  -{product.discount}%
                </div>
                <button className={`absolute top-4 right-4 rounded-full p-2 transition-colors ${
                  isDarkMode ? 'bg-gray-700/90 hover:bg-gray-600' : 'bg-white/90 hover:bg-white'
                }`}>
                  <Heart className={`w-5 h-5 transition-colors ${
                    isDarkMode ? 'text-gray-400 hover:text-red-400' : 'text-gray-600 hover:text-red-500'
                  }`} />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <h3 className="font-semibold text-white text-lg">{product.title}</h3>
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex items-center mb-3">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < Math.floor(product.rating) ? "fill-amber-400" : ""} 
                      />
                    ))}
                  </div>
                  <span className={`text-sm ml-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{product.rating}</span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className={`text-xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                      ₹{product.price.toLocaleString()}
                    </span>
                    <span className={`text-sm line-through ml-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
                
                {/* Quantity Selector */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex items-center border rounded-lg overflow-hidden ${
                    isDarkMode ? 'border-gray-600' : 'border-gray-300'
                  }`}>
                    <button 
                      onClick={() => decreaseQuantity(product.id)}
                      className={`px-3 py-1 transition-colors ${
                        isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                      disabled={quantities[product.id] <= 1}
                    >
                      <Minus size={16} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
                    </button>
                    <span className={`px-3 py-1 text-sm font-medium min-w-[2rem] text-center ${
                      isDarkMode ? 'text-gray-200' : 'text-gray-700'
                    }`}>
                      {quantities[product.id] || 1}
                    </span>
                    <button 
                      onClick={() => increaseQuantity(product.id)}
                      className={`px-3 py-1 transition-colors ${
                        isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                    >
                      <Plus size={16} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
                    </button>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleAddToCart(product)}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-16 px-4 sm:px-6 lg:px-8 mt-16 ${
        isDarkMode ? 'bg-gradient-to-r from-gray-800 to-gray-700' : 'bg-gradient-to-r from-amber-50 to-amber-100'
      }`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-2xl md:text-3xl font-bold mb-12 text-center ${
            isDarkMode ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Why Choose Our {categoryData.name}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className={`p-6 rounded-xl shadow-md text-center ${
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 ${
                isDarkMode ? 'bg-gray-700' : 'bg-amber-100'
              }`}>
                <Sparkles className={`w-7 h-7 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />
              </div>
              <h3 className={`font-semibold text-lg mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Premium Quality</h3>
              <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Handpicked, premium fireworks with guaranteed performance and spectacular effects.</p>
            </motion.div>
            
            <motion.div 
              className={`p-6 rounded-xl shadow-md text-center ${
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 ${
                isDarkMode ? 'bg-gray-700' : 'bg-amber-100'
              }`}>
                <Shield className={`w-7 h-7 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />
              </div>
              <h3 className={`font-semibold text-lg mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Safety First</h3>
              <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>All our products meet strict safety standards with proper instructions for safe usage.</p>
            </motion.div>
            
            <motion.div 
              className={`p-6 rounded-xl shadow-md text-center ${
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 ${
                isDarkMode ? 'bg-gray-700' : 'bg-amber-100'
              }`}>
                <Zap className={`w-7 h-7 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />
              </div>
              <h3 className={`font-semibold text-lg mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Instant Delivery</h3>
              <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Quick and discreet delivery to your doorstep with professional handling.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}