'use client';
import { useState, useEffect, useContext } from "react";
import Link from "next/link";
import { Search, ChevronRight, Sparkles, Star, Zap, Shield, Truck, Gift, Heart, Plus, Minus, ShoppingCart, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { SettingsContext } from "../context/SettingsContext";
export default function Home() {
  const { settings } = useContext(SettingsContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [quantities, setQuantities] = useState({});
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [notificationProduct, setNotificationProduct] = useState(null);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const { wishlistItems, toggleWishlist, isInWishlist } = useWishlist();
  const { cartItems, addToCart } = useCart();
  const isDarkMode = settings?.darkMode || false;
  
  // Calculate initial time for the sale
  function calculateTimeLeft() {
    const now = new Date();
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    
    const difference = endOfDay - now;
    
    return {
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  }

  // Fetch products and categories (simulated API call)
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const dummyProducts = [
        { 
          id: 1, 
          title: 'Premium Flower Pot', 
          image: '/Products/sparklers.jpg', 
          price: 1250,
          originalPrice: 1500,
          rating: 4.8,
          discount: 17,
          inStock: true,
          description: 'Premium quality flower pot firework with spectacular effects',
          category: 'Flowerpots'
        },
        { 
          id: 2, 
          title: 'Deluxe Rocket Pack', 
          image: '/Products/100wala.jpg', 
          price: 2499,
          originalPrice: 2999,
          rating: 4.9,
          discount: 17,
          inStock: true,
          description: 'Pack of 12 high-flying rockets with colorful explosions',
          category: 'Rockets'
        },
        { 
          id: 3, 
          title: 'Golden Sparklers', 
          image: '/Products/flowerpots.jpg', 
          price: 899,
          originalPrice: 1099,
          rating: 4.7,
          discount: 18,
          inStock: true,
          description: 'Long-lasting golden sparklers for all celebrations',
          category: 'Sparklers'
        },
        { 
          id: 4, 
          title: 'Platinum Fountain', 
          image: '/Products/rockets.jpg', 
          price: 3499,
          originalPrice: 3999,
          rating: 4.9,
          discount: 13,
          inStock: false,
          description: 'Premium fountain firework with multi-color effects',
          category: 'Fountains'
        },
      ];

      const dummyCategories = [
        { id: 1, name: 'Flowerpots', image: '/Products/flowerpots.jpg', count: 24 },
        { id: 2, name: 'Sparklers', image: '/Products/sparklers.jpg', count: 18 },
        { id: 3, name: 'Rockets', image: '/Products/rockets.jpg', count: 15 },
        { id: 4, name: '100 Wala', image: '/Products/100wala.jpg', count: 12 },
        { id: 5, name: 'Ground Chakkar', image: '/Products/GroundChakkar.jpg', count: 8 },
        { id: 6, name: 'Special Editions', image: '/Products/special.jpg', count: 6 },
      ];

      setProducts(dummyProducts);
      setFilteredProducts(dummyProducts);
      setCategories(dummyCategories);
      
      const initialQuantities = {};
      dummyProducts.forEach(product => {
        initialQuantities[product.id] = 1;
      });
      setQuantities(initialQuantities);
      
      setIsLoading(false);
    };

    fetchData();
  }, []);

  // Filter products based on search query
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredProducts(products);
      setShowSearchResults(false);
    } else {
      const filtered = products.filter(product => 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
      setShowSearchResults(true);
    }
  }, [searchQuery, products]);

  // Initialize timer on client only
  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Detect screen size
  useEffect(() => {
    const checkIsMobile = () => setIsMobile(window.innerWidth < 768);
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  // Clear search
  const clearSearch = () => {
    setSearchQuery("");
    setShowSearchResults(false);
  };

  // Show cart notification
  const showNotification = (product) => {
    setNotificationProduct(product);
    setShowCartNotification(true);
    setTimeout(() => {
      setShowCartNotification(false);
    }, 3000);
  };

  // Add item to cart using CartContext
  const handleAddToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    addToCart(product, quantity);
    showNotification(product);
    setQuantities(prev => ({
      ...prev,
      [product.id]: 1
    }));
    console.log('🔴 MAIN PAGE: handleAddToCart called');
    console.log('🔴 Product:', product);
    console.log('🔴 Quantity:', quantity);
    console.log('🔴 addToCart function exists?', typeof addToCart);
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

  // Handle newsletter subscription
  const handleNewsletterSubscribe = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    if (email) {
      alert(`Thank you for subscribing with: ${email}`);
      e.target.reset();
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-gray-100'
    }`}>
      {/* Cart Notification */}
      {showCartNotification && (
        <div className={`fixed top-4 right-4 px-4 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2 animate-fade-in ${
          isDarkMode ? 'bg-green-600' : 'bg-green-500'
        } text-white`}>
          <ShoppingCart size={20} />
          <span>
            Added {quantities[notificationProduct?.id] || 1} x {notificationProduct?.title} to cart!
          </span>
        </div>
      )}
      
      {/* Main Content */}
      <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 pt-20 sm:pt-24">
        {/* Welcome & Quick Stats */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 sm:mb-8">
          <div>
            <h2 className={`text-xl sm:text-2xl font-light ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Welcome back, <span className={`font-semibold ${isDarkMode ? 'text-amber-400' : 'text-amber-700'}`}>Rajinikanth</span>
            </h2>
            <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Your exclusive offers await</p>
          </div>
          <div className="flex space-x-3 sm:space-x-4 mt-4 md:mt-0">
            <div className={`p-2 sm:p-3 rounded-lg shadow-xs border text-center min-w-[60px] sm:min-w-[80px] ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
              <p className={`text-lg sm:text-2xl font-bold ${isDarkMode ? 'text-amber-400' : 'text-amber-700'}`}>{cartItems.length}</p>
              <p className={`text-[10px] sm:text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Orders</p>
            </div>
            <div className={`p-2 sm:p-3 rounded-lg shadow-xs border text-center min-w-[60px] sm:min-w-[80px] ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
              <p className={`text-lg sm:text-2xl font-bold ${isDarkMode ? 'text-amber-400' : 'text-amber-700'}`}>{wishlistItems.length}</p>
              <p className={`text-[10px] sm:text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Wishlist</p>
            </div>
            <div className={`p-2 sm:p-3 rounded-lg shadow-xs border text-center min-w-[60px] sm:min-w-[80px] ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
              <p className={`text-lg sm:text-2xl font-bold ${isDarkMode ? 'text-amber-400' : 'text-amber-700'}`}>3</p>
              <p className={`text-[10px] sm:text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Coupons</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <form onSubmit={(e) => e.preventDefault()} className="relative">
            <label htmlFor="mainSearch" className="sr-only">Search products</label>
            <Search className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-amber-400' : 'text-amber-500'}`} />
            <input
              id="mainSearch"
              name="search"
              type="text"
              autoComplete="off"
              placeholder="Search premium fireworks, rockets, sparklers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-12 pr-12 py-4 rounded-xl border transition-colors shadow-sm focus:outline-none focus:ring-2 ${
                isDarkMode 
                  ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:ring-amber-500 focus:border-amber-500' 
                  : 'bg-white border-amber-200 focus:ring-amber-100 focus:border-amber-400'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-colors ${isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}
                aria-label="Clear search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </form>
          
          {/* Search Results Count */}
          {showSearchResults && (
            <div className={`mt-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Found {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''} for "{searchQuery}"
            </div>
          )}
        </div>

        {/* Search Results Section */}
        {showSearchResults && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                Search Results
                {searchQuery && <span className="text-amber-600 dark:text-amber-400">: {searchQuery}</span>}
              </h3>
              {filteredProducts.length > 0 && (
                <button
                  onClick={clearSearch}
                  className="text-sm text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                >
                  Clear Search
                </button>
              )}
            </div>
            
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {filteredProducts.map((product) => {
                  const inWishlist = isInWishlist(product.id);
                  
                  return (
                    <div key={product.id} className={`rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border relative group ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
                      <button
                        onClick={() => toggleWishlist(product)}
                        className={`absolute top-2 right-2 z-10 rounded-full p-1.5 shadow-md transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-red-900' : 'bg-white hover:bg-red-50'}`}
                        aria-label={inWishlist ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
                        type="button"
                      >
                        <Heart className={`w-4 h-4 ${inWishlist ? "fill-red-500 text-red-500" : "text-gray-400 hover:text-red-500"}`} />
                      </button>
                      
                      <Link href={`/products/${product.id}`}>
                        <div className="relative overflow-hidden cursor-pointer">
                          <img 
                            src={product.image} 
                            alt={product.title}
                            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
                            -{product.discount}%
                          </div>
                          {!product.inStock && (
                            <div className="absolute bottom-0 left-0 right-0 bg-gray-800/80 text-white text-xs py-1 text-center">
                              Out of Stock
                            </div>
                          )}
                        </div>
                      </Link>
                      
                      <div className="p-4">
                        <Link href={`/products/${product.id}`}>
                          <h4 className={`font-semibold text-sm mb-1 truncate cursor-pointer ${isDarkMode ? 'text-gray-200 hover:text-amber-400' : 'text-gray-800 hover:text-amber-700'}`}>
                            {product.title}
                          </h4>
                        </Link>
                        
                        <div className="flex items-center mb-2">
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                size={14} 
                                className={i < Math.floor(product.rating) ? "fill-amber-400" : ""} 
                              />
                            ))}
                          </div>
                          <span className={`text-xs ml-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{product.rating}</span>
                        </div>
                        
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <span className={`text-lg font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                              ₹{product.price.toLocaleString()}
                            </span>
                            <span className={`text-xs line-through ml-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                              ₹{product.originalPrice.toLocaleString()}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className={`flex items-center border rounded-lg overflow-hidden ${isDarkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                            <button 
                              onClick={() => decreaseQuantity(product.id)}
                              className={`px-2 py-1 transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
                              disabled={quantities[product.id] <= 1}
                              aria-label="Decrease quantity"
                              type="button"
                            >
                              <Minus size={14} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
                            </button>
                            <span className={`px-3 py-1 text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                              {quantities[product.id] || 1}
                            </span>
                            <button 
                              onClick={() => increaseQuantity(product.id)}
                              className={`px-2 py-1 transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
                              aria-label="Increase quantity"
                              type="button"
                            >
                              <Plus size={14} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => handleAddToCart(product)}
                            disabled={!product.inStock}
                            className={`flex items-center px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
                              product.inStock
                                ? 'bg-amber-500 hover:bg-amber-600 text-white'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-gray-600 dark:text-gray-400'
                            }`}
                            aria-label={`Add ${product.title} to cart`}
                            type="button"
                          >
                            <ShoppingCart size={16} className="mr-1" />
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={`rounded-xl p-8 text-center ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <Search className={`w-16 h-16 mx-auto mb-4 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`} />
                <h3 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>No products found</h3>
                <p className={`mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  We couldn't find any products matching "{searchQuery}"
                </p>
                <button
                  onClick={clearSearch}
                  className="bg-amber-500 text-white px-6 py-2 rounded-lg hover:bg-amber-600 transition-colors"
                  type="button"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        )}

        {/* Only show regular content when not searching */}
        {!showSearchResults && (
          <>
            {/* Premium Hero Banner */}
            <div className="mb-8 sm:mb-10 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl relative">
              <div className={`p-4 sm:p-6 md:p-8 text-white ${isDarkMode ? 'bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800' : 'bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900'}`}>
                <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0BveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iNCIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjEyIi8+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMjAiLz48L2c+PC9zdmc+')]}"></div>
                
                <div className="relative z-10 max-w-md">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-gradient-to-r from-amber-500 to-amber-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      PREMIUM
                    </span>
                    <span className="text-amber-200 text-sm">Exclusive Collection</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">Exclusive Premium Collection</h3>
                  <p className="text-amber-100 text-sm sm:text-base mb-3 sm:mb-6">Handcrafted fireworks for discerning enthusiasts</p>
                  <Link href="/collections">
                    <button className="bg-white text-amber-800 px-6 py-3 rounded-lg font-medium hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-md flex items-center gap-2" type="button">
                      Explore Collection
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                      </svg>
                    </button>
                  </Link>
                </div>
                
                <div className="absolute right-4 sm:right-8 bottom-4 sm:bottom-8">
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 sm:p-6 text-center border border-amber-300/30">
                    <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white">30%</div>
                    <div className="text-amber-200 font-semibold mt-1 text-sm">OFF</div>
                    <div className="text-amber-100 text-xs mt-2">Premium Members</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Categories */}
            <section className="mb-8 sm:mb-12">
              <div className="flex justify-between items-center mb-4 sm:mb-6">
                <h3 className={`text-lg sm:text-xl font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Premium Categories</h3>
                <Link href="/categories" className={`font-medium flex items-center group text-sm sm:text-base ${isDarkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-800'}`}>
                  View All <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
                {categories.map((cat) => (
                  <Link key={cat.id} href={`/categories/${cat.id}`}>
                    <div className={`rounded-lg sm:rounded-xl p-2 sm:p-3 md:p-4 shadow-xs border transition-all duration-300 group text-center cursor-pointer ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:border-amber-600 hover:shadow-md' : 'bg-white border-gray-100 hover:border-amber-200 hover:shadow-md'}`}>
                      <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 mx-auto mb-2 sm:mb-3">
                        <div className="absolute inset-0 rounded-lg sm:rounded-xl p-[1px] sm:p-[2px] bg-gradient-to-tr from-amber-400 to-amber-600 shadow-lg group-hover:shadow-amber-400/30 transition-shadow">
                          <div className={`w-full h-full rounded-lg sm:rounded-xl flex items-center justify-center overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                            <img
                              src={cat.image}
                              alt={cat.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                        </div>
                      </div>
                      <h4 className={`font-medium text-xs sm:text-sm mb-1 truncate ${isDarkMode ? 'text-gray-300 group-hover:text-amber-400' : 'text-gray-800 group-hover:text-amber-700'}`}>{cat.name}</h4>
                      <p className={`text-[10px] sm:text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>{cat.count} items</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Premium Sale Banner with Real-time Countdown */}
            <div className="mb-8 sm:mb-12 rounded-xl sm:rounded-2xl overflow-hidden">
              <div className={`p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl relative overflow-hidden ${isDarkMode ? 'bg-gradient-to-r from-gray-800 to-gray-900' : 'bg-gradient-to-r from-gray-900 to-gray-800'}`}>
                <div className="relative z-10">
                  <span className="inline-block px-2 py-1 sm:px-3 sm:py-1 bg-amber-500 text-white text-xs rounded-full font-medium mb-3 sm:mb-4">EXCLUSIVE</span>
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 text-white">The Grand Celebration Sale</h3>
                  <p className="text-gray-300 text-sm sm:text-base mb-4 sm:mb-6">Premium fireworks at unprecedented prices</p>
                  
                  {timeLeft ? (
                    <div className="flex items-center space-x-1 sm:space-x-2 mb-4 sm:mb-6">
                      {[
                        { value: timeLeft.hours.toString().padStart(2, '0'), label: "Hours" },
                        { value: timeLeft.minutes.toString().padStart(2, '0'), label: "Minutes" },
                        { value: timeLeft.seconds.toString().padStart(2, '0'), label: "Seconds" }
                      ].map((item, index) => (
                        <div key={index} className="flex flex-col items-center">
                          <div className="relative">
                            <div className="bg-gray-800 rounded sm:rounded-lg p-1 sm:p-2 text-center min-w-[40px] sm:min-w-[50px] relative overflow-hidden">
                              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-gray-700 opacity-70"></div>
                              <span className="text-sm sm:text-xl font-bold relative z-10 text-white">{item.value}</span>
                              <div className="absolute top-0 left-0 w-full h-1/2 bg-white/5 rounded-t"></div>
                            </div>
                          </div>
                          <p className="text-[8px] sm:text-xs text-gray-400 mt-1">{item.label}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center space-x-1 sm:space-x-2 mb-4 sm:mb-6">
                      {["Hours", "Minutes", "Seconds"].map((label, index) => (
                        <div key={index} className="flex flex-col items-center">
                          <div className="relative">
                            <div className="bg-gray-800 rounded sm:rounded-lg p-1 sm:p-2 text-center min-w-[40px] sm:min-w-[50px] relative overflow-hidden">
                              <span className="text-sm sm:text-xl font-bold relative z-10 text-white">--</span>
                            </div>
                          </div>
                          <p className="text-[8px] sm:text-xs text-gray-400 mt-1">{label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <Link href="/grandsale">
                    <button className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-medium transition-colors shadow-lg text-sm sm:text-base group relative overflow-hidden" type="button">
                      <span className="relative z-10">Shop Now - Up to 50% Off</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </button>
                  </Link>
                </div>
                <div className="absolute right-0 bottom-0 w-1/2 md:w-1/3">
                  <img src="/Bigsale.png" alt="Big Sale" className="w-full h-full object-contain opacity-90" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 70% to-transparent z-0"></div>
                
                <div className="absolute top-4 right-20 w-2 h-2 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
                <div className="absolute top-10 right-32 w-1 h-1 bg-yellow-300 rounded-full animate-ping opacity-60"></div>
                <div className="absolute bottom-8 right-40 w-1 h-1 bg-amber-400 rounded-full animate-ping opacity-70"></div>
              </div>
            </div>

            {/* Featured Products */}
            <section className="mb-8 sm:mb-12">
              <div className="flex justify-between items-center mb-4 sm:mb-6">
                <h3 className={`text-lg sm:text-xl font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Curated Collection</h3>
                <Link href="/products" className={`font-medium flex items-center group text-sm sm:text-base ${isDarkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-800'}`}>
                  View All <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {products.map((product) => {
                  const inWishlist = isInWishlist(product.id);
                  
                  return (
                    <div key={product.id} className={`rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border relative group ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
                      <button
                        onClick={() => toggleWishlist(product)}
                        className={`absolute top-2 right-2 z-10 rounded-full p-1.5 shadow-md transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-red-900' : 'bg-white hover:bg-red-50'}`}
                        aria-label={inWishlist ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
                        type="button"
                      >
                        <Heart className={`w-4 h-4 ${inWishlist ? "fill-red-500 text-red-500" : "text-gray-400 hover:text-red-500"}`} />
                      </button>
                      
                      <Link href={`/products/${product.id}`}>
                        <div className="relative overflow-hidden cursor-pointer">
                          <img 
                            src={product.image} 
                            alt={product.title}
                            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
                            -{product.discount}%
                          </div>
                          {!product.inStock && (
                            <div className="absolute bottom-0 left-0 right-0 bg-gray-800/80 text-white text-xs py-1 text-center">
                              Out of Stock
                            </div>
                          )}
                        </div>
                      </Link>
                      
                      <div className="p-4">
                        <Link href={`/products/${product.id}`}>
                          <h4 className={`font-semibold text-sm mb-1 truncate cursor-pointer ${isDarkMode ? 'text-gray-200 hover:text-amber-400' : 'text-gray-800 hover:text-amber-700'}`}>
                            {product.title}
                          </h4>
                        </Link>
                        
                        <div className="flex items-center mb-2">
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                size={14} 
                                className={i < Math.floor(product.rating) ? "fill-amber-400" : ""} 
                              />
                            ))}
                          </div>
                          <span className={`text-xs ml-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{product.rating}</span>
                        </div>
                        
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <span className={`text-lg font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                              ₹{product.price.toLocaleString()}
                            </span>
                            <span className={`text-xs line-through ml-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                              ₹{product.originalPrice.toLocaleString()}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className={`flex items-center border rounded-lg overflow-hidden ${isDarkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                            <button 
                              onClick={() => decreaseQuantity(product.id)}
                              className={`px-2 py-1 transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
                              disabled={quantities[product.id] <= 1}
                              aria-label="Decrease quantity"
                              type="button"
                            >
                              <Minus size={14} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
                            </button>
                            <span className={`px-3 py-1 text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                              {quantities[product.id] || 1}
                            </span>
                            <button 
                              onClick={() => increaseQuantity(product.id)}
                              className={`px-2 py-1 transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
                              aria-label="Increase quantity"
                              type="button"
                            >
                              <Plus size={14} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => handleAddToCart(product)}
                            disabled={!product.inStock}
                            className={`flex items-center px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
                              product.inStock
                                ? 'bg-amber-500 hover:bg-amber-600 text-white'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-gray-600 dark:text-gray-400'
                            }`}
                            aria-label={`Add ${product.title} to cart`}
                            type="button"
                          >
                            <ShoppingCart size={16} className="mr-1" />
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}
        
        {/* Premium Services - Only show when not searching */}
        {!showSearchResults && (
          <section className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 mb-8 sm:mb-12 ${isDarkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-amber-50 to-amber-100'}`}>
            <h3 className={`text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-center ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Why Choose LuxFireworks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  icon: <Sparkles className={`w-8 h-8 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />,
                  title: "Premium Quality",
                  description: "Handpicked, premium fireworks with guaranteed performance"
                },
                {
                  icon: <Shield className={`w-8 h-8 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />,
                  title: "Safe Delivery",
                  description: "Professional handling and discreet packaging for safety"
                },
                {
                  icon: <Gift className={`w-8 h-8 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />,
                  title: "Exclusive Offers",
                  description: "Special members-only deals and early access to new products"
                }
              ].map((service, index) => (
                <div key={index} className={`p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-xs text-center group hover:shadow-md transition-all duration-300 ${isDarkMode ? 'bg-gray-700' : 'bg-white'}`}>
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 transition-colors ${isDarkMode ? 'bg-gray-600 group-hover:bg-gray-500' : 'bg-amber-100 group-hover:bg-amber-200'}`}>
                    {service.icon}
                  </div>
                  <h4 className={`font-semibold text-sm sm:text-base mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{service.title}</h4>
                  <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{service.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Premium Footer */}
      <footer className="bg-gray-900 text-white py-8 sm:py-12">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <h4 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent mb-3 sm:mb-4">LuxFireworks</h4>
              <p className="text-gray-400 text-xs sm:text-sm">Premium fireworks for unforgettable celebrations. Excellence in every explosion.</p>
            </div>
            <div>
              <h5 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Shop</h5>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-400">
                {["All Products", "New Arrivals", "Best Sellers", "Special Offers"].map((item, index) => (
                  <li key={index}><Link href="#" className="hover:text-amber-400 transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Information</h5>
              <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-400">
                {["About Us", "Contact Us", "Privacy Policy", "Terms of Service"].map((item, index) => (
                  <li key={index}><Link href="#" className="hover:text-amber-400 transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Newsletter</h5>
              <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">Subscribe for exclusive offers and updates</p>
              <form onSubmit={handleNewsletterSubscribe} className="flex">
                <label htmlFor="newsletterEmail" className="sr-only">Email address</label>
                <input 
                  id="newsletterEmail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Your email" 
                  className="px-3 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-xs sm:text-sm w-full"
                  required
                />
                <button 
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-700 px-3 py-2 rounded-r-lg text-xs sm:text-sm transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-gray-500">
            <p>© 2023 LuxFireworks. All rights reserved. Premium fireworks experience.</p>
          </div>
        </div>
      </footer>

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