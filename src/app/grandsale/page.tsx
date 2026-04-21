// app/grandsale/page.tsx
'use client';
import { useState, useEffect, useContext } from 'react';
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, Star, Heart, Clock, Zap, Filter, X, ChevronRight } from "lucide-react";
import { categories } from "../../lib/data/categories";
import { SettingsContext } from "../../context/SettingsContext";

// Sample product data with 50% discount for Grand Sale
// You can replace this with your actual product data structure
const getGrandSaleProducts = () => {
  // This should fetch products that have 50% discount
  // For now, I'll create sample products based on your categories
  const allProducts = [
    // Rockets Category
    { id: 1, title: "Skyshot Rocket", category: "rockets", image: "/Products/rockets.jpg", price: 499, originalPrice: 998, discount: 50, rating: 4.5, inStock: true },
    { id: 2, title: "Thunder Rocket", category: "rockets", image: "/Products/rockets.jpg", price: 599, originalPrice: 1198, discount: 50, rating: 4.8, inStock: true },
    { id: 3, title: "Whistling Rocket", category: "rockets", image: "/Products/rockets.jpg", price: 399, originalPrice: 798, discount: 50, rating: 4.3, inStock: true },
    
    // Sky Crackers Category
    { id: 4, title: "2\" Sky Shot", category: "sky-crackers", image: "/Products/skycrackers.jpg", price: 699, originalPrice: 1398, discount: 50, rating: 4.7, inStock: true },
    { id: 5, title: "Aerial Bomb", category: "sky-crackers", image: "/Products/skycrackers.jpg", price: 799, originalPrice: 1598, discount: 50, rating: 4.9, inStock: true },
    { id: 6, title: "Color Burst", category: "sky-crackers", image: "/Products/skycrackers.jpg", price: 899, originalPrice: 1798, discount: 50, rating: 4.6, inStock: true },
    
    // 100 Wala Category
    { id: 7, title: "100 Wala Classic", category: "100-wala", image: "/Products/100wala.jpg", price: 299, originalPrice: 598, discount: 50, rating: 4.4, inStock: true },
    { id: 8, title: "100 Wala Deluxe", category: "100-wala", image: "/Products/100wala.jpg", price: 399, originalPrice: 798, discount: 50, rating: 4.6, inStock: true },
    
    // Big Crackers Category
    { id: 9, title: "1000 Wala", category: "big-crackers", image: "/Products/bigcrackers.jpg", price: 1499, originalPrice: 2998, discount: 50, rating: 4.9, inStock: true },
    { id: 10, title: "5000 Wala", category: "big-crackers", image: "/Products/bigcrackers.jpg", price: 2499, originalPrice: 4998, discount: 50, rating: 5.0, inStock: false },
    
    // Sparklers Category
    { id: 11, title: "Gold Sparkler", category: "sparklers", image: "/Products/sparklers.jpg", price: 199, originalPrice: 398, discount: 50, rating: 4.5, inStock: true },
    { id: 12, title: "Green Sparkler", category: "sparklers", image: "/Products/sparklers.jpg", price: 199, originalPrice: 398, discount: 50, rating: 4.4, inStock: true },
    { id: 13, title: "Magic Sparkler", category: "sparklers", image: "/Products/sparklers.jpg", price: 249, originalPrice: 498, discount: 50, rating: 4.7, inStock: true },
  ];
  
  return allProducts;
};

export default function GrandSalePage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const { addToCart, cartItems } = useCart();
  const { wishlistItems, toggleWishlist } = useWishlist();
  const [recentlyAdded, setRecentlyAdded] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 12,
    minutes: 30,
    seconds: 45
  });
  const [showFilters, setShowFilters] = useState(false);
  
  const products = getGrandSaleProducts();
  
  // Filter products by category
  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => p.category === selectedCategory);
  
  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const handleAddToCart = (item) => {
    addToCart(item);
    setRecentlyAdded(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setRecentlyAdded(prev => ({ ...prev, [item.id]: false }));
    }, 2000);
  };
  
  const isItemInCart = (itemId) => {
    return cartItems.some(item => item.id === itemId);
  };
  
  const isInWishlist = (itemId) => {
    return wishlistItems.some(item => item.id === itemId);
  };
  
  // Get category name from id
  const getCategoryName = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : categoryId;
  };
  
  return (
    <div className={`min-h-screen transition-colors duration-300 pt-20 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-gray-100'
    }`}>
      {/* Hero Banner Section */}
      <div className="relative bg-gradient-to-r from-red-600 via-amber-500 to-red-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)'
        }}></div>
        
        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-1 mb-4">
              <Zap className="w-4 h-4 mr-2 text-yellow-300" />
              <span className="text-sm font-semibold">MEGA SALE EVENT</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              GRAND SALE
            </h1>
            <p className="text-2xl md:text-4xl font-bold text-yellow-300 mb-4">
              UP TO 50% OFF
            </p>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Biggest fireworks sale of the year! Grab your favorite crackers at half price.
            </p>
            
            {/* Countdown Timer */}
            <div className="inline-flex gap-4 md:gap-8 bg-black/30 backdrop-blur-sm rounded-2xl p-6 mb-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">{String(timeLeft.days).padStart(2, '0')}</div>
                <div className="text-xs md:text-sm uppercase">Days</div>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-300">:</div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs md:text-sm uppercase">Hours</div>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-300">:</div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs md:text-sm uppercase">Minutes</div>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-300">:</div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs md:text-sm uppercase">Seconds</div>
              </div>
            </div>
            
            <Link 
              href="#products" 
              className="inline-flex items-center bg-white text-red-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              Shop Now
              <ChevronRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8" id="products">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-center text-sm">
            <Link href="/" className={`${isDarkMode ? 'text-gray-400 hover:text-amber-400' : 'text-gray-600 hover:text-amber-600'}`}>
              Home
            </Link>
            <ChevronRight className={`w-4 h-4 mx-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <span className={`font-semibold ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>Grand Sale</span>
          </div>
          
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`md:hidden flex items-center gap-2 px-4 py-2 rounded-lg shadow-sm transition-colors ${
              isDarkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden md:block w-64 flex-shrink-0">
            <div className={`rounded-xl shadow-md p-4 sticky top-24 ${
              isDarkMode ? 'bg-gray-800' : 'bg-white'
            }`}>
              <h3 className={`font-semibold mb-4 flex items-center ${
                isDarkMode ? 'text-gray-200' : 'text-gray-800'
              }`}>
                <Filter className="w-4 h-4 mr-2" />
                Categories
              </h3>
              
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === "all" 
                      ? "bg-amber-500 text-white" 
                      : isDarkMode 
                        ? "hover:bg-gray-700 text-gray-300" 
                        : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  All Products
                </button>
                
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id 
                        ? "bg-amber-500 text-white" 
                        : isDarkMode 
                          ? "hover:bg-gray-700 text-gray-300" 
                          : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
              
              <div className={`mt-6 pt-6 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <h3 className={`font-semibold mb-3 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Discount</h3>
                <div className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-sm font-semibold">
                  50% OFF on all items!
                </div>
              </div>
            </div>
          </div>
          
          {/* Mobile Filter Modal */}
          {showFilters && (
            <div className="fixed inset-0 z-50 md:hidden">
              <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)}></div>
              <div className={`absolute bottom-0 left-0 right-0 rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto ${
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              }`}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Filters</h3>
                  <button onClick={() => setShowFilters(false)} className="p-1">
                    <X className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  </button>
                </div>
                
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setShowFilters(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg ${
                      isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    All Products
                  </button>
                  
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setShowFilters(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg ${
                        isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {/* Products Grid */}
          <div className="flex-1">
            {/* Results count */}
            <div className={`rounded-lg shadow-sm p-4 mb-4 ${
              isDarkMode ? 'bg-gray-800' : 'bg-white'
            }`}>
              <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Showing <span className="font-semibold">{filteredProducts.length}</span> products 
                {selectedCategory !== "all" && ` in ${getCategoryName(selectedCategory)}`}
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((item) => {
                const isInCart = isItemInCart(item.id);
                const wasRecentlyAdded = recentlyAdded[item.id];
                const inWishlist = isInWishlist(item.id);
                
                return (
                  <div key={item.id} className={`rounded-xl shadow-md overflow-hidden group relative transition-transform hover:scale-105 duration-300 ${
                    isDarkMode ? 'bg-gray-800' : 'bg-white'
                  }`}>
                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(item)}
                      className={`absolute top-3 right-3 rounded-full p-2 shadow-md z-10 transition-colors ${
                        isDarkMode ? 'bg-gray-700 hover:bg-red-900' : 'bg-white hover:bg-red-50'
                      }`}
                      aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart className={`w-5 h-5 ${inWishlist ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
                    </button>
                    
                    {/* Discount Badge */}
                    <div className="absolute top-3 left-3 bg-gradient-to-r from-red-600 to-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                      {item.discount}% OFF
                    </div>
                    
                    {/* Limited Stock Badge */}
                    {!item.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
                        <span className="bg-white text-red-600 px-3 py-1 rounded-full font-semibold text-sm">
                          Out of Stock
                        </span>
                      </div>
                    )}
                    
                    {/* Product Image */}
                    <div className="relative overflow-hidden h-48">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    
                    <div className="p-4">
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {getCategoryName(item.category)}
                      </div>
                      <h3 className={`font-semibold text-sm mb-2 line-clamp-2 ${
                        isDarkMode ? 'text-gray-200' : 'text-gray-800'
                      }`}>{item.title}</h3>
                      
                      <div className="flex items-center mb-2">
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              size={14} 
                              className={i < Math.floor(item.rating) ? "fill-amber-400" : ""} 
                            />
                          ))}
                        </div>
                        <span className={`text-xs ml-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{item.rating}</span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div>
                          <span className={`text-lg font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                            ₹{item.price.toLocaleString()}
                          </span>
                          <span className={`text-xs line-through ml-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                            ₹{item.originalPrice.toLocaleString()}
                          </span>
                        </div>
                        
                        <button 
                          onClick={() => handleAddToCart(item)}
                          disabled={!item.inStock || isInCart || wasRecentlyAdded}
                          className={`p-2 rounded-full transition-colors ${
                            !item.inStock
                              ? "bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-gray-600 dark:text-gray-400"
                              : isInCart || wasRecentlyAdded
                                ? "bg-green-500 text-white cursor-default"
                                : "bg-amber-500 hover:bg-amber-600 text-white"
                          }`}
                          aria-label={isInCart ? "Item in cart" : "Add to cart"}
                        >
                          <ShoppingBag size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className={`text-center py-12 rounded-xl ${
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              }`}>
                <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>No products found in this category.</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Banner Section */}
        <div className="mt-12 bg-gradient-to-r from-amber-500 to-red-600 rounded-2xl overflow-hidden">
          <div className="p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-2">Hurry Up! Offer Ends Soon</h3>
            <p className="mb-4">Don't miss out on this incredible 50% discount on all fireworks!</p>
            <Link 
              href="/" 
              className="inline-flex items-center bg-white text-red-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Shop More Products
              <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}