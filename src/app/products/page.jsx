// app/products/page.jsx
'use client';
import { useState, useEffect, useContext } from "react";
import Link from "next/link";
import { ChevronRight, Star, ShoppingCart, Heart, Minus, Plus, Search, Filter, X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { SettingsContext } from "../../context/SettingsContext";

export default function ProductsPage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [quantities, setQuantities] = useState({});
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [notificationProduct, setNotificationProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
  
  const { cartItems, addToCart } = useCart();
  const { wishlistItems, toggleWishlist, isInWishlist } = useWishlist();

  // Fetch all products
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const allProducts = [
        { 
          id: "1", 
          title: 'Flower Pot', 
          image: '/Products/flowerpots.jpg', 
          price: 50,
          originalPrice: 65,
          rating: 4.5,
          discount: 23,
          inStock: true,
          category: 'Home & Garden',
          description: 'Beautiful ceramic flower pot with drainage hole.'
        },
        { 
          id: "2", 
          title: 'Rocket Crackers', 
          image: '/Products/rockets.jpg', 
          price: 120,
          originalPrice: 150,
          rating: 4.2,
          discount: 20,
          inStock: true,
          category: 'Fireworks',
          description: 'Powerful and colorful rockets for sky-high celebrations.'
        },
        { 
          id: "3", 
          title: 'Premium Flower Pot', 
          image: '/Products/sparklers.jpg', 
          price: 1250,
          originalPrice: 1500,
          rating: 4.8,
          discount: 17,
          inStock: true,
          category: 'Flowerpots',
          description: 'Premium quality flower pot firework'
        },
        { 
          id: "4", 
          title: 'Deluxe Rocket Pack', 
          image: '/Products/100wala.jpg', 
          price: 2499,
          originalPrice: 2999,
          rating: 4.9,
          discount: 17,
          inStock: true,
          category: 'Rockets',
          description: 'Pack of 12 high-flying rockets'
        },
        { 
          id: "5", 
          title: 'Golden Sparklers', 
          image: '/Products/flowerpots.jpg', 
          price: 899,
          originalPrice: 1099,
          rating: 4.7,
          discount: 18,
          inStock: true,
          category: 'Sparklers',
          description: 'Long-lasting golden sparklers'
        },
        { 
          id: "6", 
          title: 'Platinum Fountain', 
          image: '/Products/rockets.jpg', 
          price: 3499,
          originalPrice: 3999,
          rating: 4.9,
          discount: 13,
          inStock: false,
          category: 'Fountains',
          description: 'Premium fountain firework'
        }
      ];

      const uniqueCategories = [...new Set(allProducts.map(p => p.category))];
      const categoryList = uniqueCategories.map((cat, index) => ({
        id: index + 1,
        name: cat,
        slug: cat.toLowerCase().replace(/\s+/g, '-'),
        count: allProducts.filter(p => p.category === cat).length
      }));

      setProducts(allProducts);
      setFilteredProducts(allProducts);
      setCategories([{ id: 0, name: 'All Products', slug: 'all', count: allProducts.length }, ...categoryList]);
      
      const initialQuantities = {};
      allProducts.forEach(product => {
        initialQuantities[product.id] = 1;
      });
      setQuantities(initialQuantities);
      
      setIsLoading(false);
    };

    fetchProducts();
  }, []);

  // Filter and sort products
  useEffect(() => {
    let result = [...products];
    
    if (searchQuery) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (selectedCategory !== "all") {
      result = result.filter(p => p.category.toLowerCase().replace(/\s+/g, '-') === selectedCategory);
    }
    
    result = result.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);
    
    switch(sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        result.sort((a, b) => b.discount - a.discount);
        break;
      default:
        result.sort((a, b) => a.id - b.id);
    }
    
    setFilteredProducts(result);
  }, [searchQuery, selectedCategory, sortBy, products, priceRange]);

  const showNotification = (product) => {
    setNotificationProduct(product);
    setShowCartNotification(true);
    setTimeout(() => {
      setShowCartNotification(false);
    }, 3000);
  };

  const handleAddToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    addToCart(product, quantity);
    showNotification(product);
    setQuantities(prev => ({
      ...prev,
      [product.id]: 1
    }));
  };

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

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSortBy("default");
    setPriceRange({ min: 0, max: 5000 });
  };

  if (isLoading) {
    return (
      <div className={`min-h-screen pt-20 flex items-center justify-center ${
        isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-gray-100'
      }`}>
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
          <p className={`mt-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-gray-100'
    }`}>
      {showCartNotification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2 animate-fade-in">
          <ShoppingCart size={20} />
          <span>Added {quantities[notificationProduct?.id] || 1} x {notificationProduct?.title} to cart!</span>
        </div>
      )}
      
      <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 pt-20 sm:pt-24">
        {/* Page Header */}
        <div className="mb-6">
          <div className={`flex items-center text-sm mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <Link href="/" className={`hover:text-amber-600 ${isDarkMode ? 'hover:text-amber-400' : ''}`}>Home</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-amber-600 font-semibold">All Products</span>
          </div>
          <h1 className={`text-2xl sm:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>All Products</h1>
          <p className={`mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Discover our complete collection of premium fireworks</p>
        </div>

        {/* Search and Filter Bar */}
        <div className={`rounded-xl shadow-sm p-4 mb-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:border-amber-400 focus:ring-2 focus:ring-amber-100 focus:outline-none ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300'
                }`}
              />
            </div>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-4 py-2 border rounded-lg focus:border-amber-400 focus:outline-none ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300'
              }`}
            >
              <option value="default">Sort by: Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
            
            <button
              onClick={() => setShowFilters(true)}
              className={`md:hidden flex items-center justify-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
                isDarkMode 
                  ? 'border-gray-600 text-gray-300 hover:bg-gray-800' 
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Filter className="w-5 h-5" />
              Filters
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden md:block w-64 flex-shrink-0">
            <div className={`rounded-xl shadow-sm p-4 sticky top-24 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className={`font-semibold mb-4 flex items-center justify-between ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                <span>Filters</span>
                <button onClick={clearFilters} className="text-xs text-amber-600 hover:text-amber-700">
                  Clear All
                </button>
              </h3>
              
              <div className="mb-6">
                <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Categories</h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                        selectedCategory === cat.slug
                          ? "bg-amber-500 text-white"
                          : isDarkMode 
                            ? "hover:bg-gray-700 text-gray-300" 
                            : "hover:bg-gray-100 text-gray-700"
                      }`}
                    >
                      {cat.name}
                      <span className="float-right text-xs opacity-75">({cat.count})</span>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Price Range (₹)</h4>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                      className={`w-full px-3 py-1 border rounded-lg text-sm ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300'
                      }`}
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                      className={`w-full px-3 py-1 border rounded-lg text-sm ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300'
                      }`}
                    />
                  </div>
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
                
                <div className="mb-6">
                  <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Categories</h4>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.slug);
                          setShowFilters(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg ${
                          selectedCategory === cat.slug 
                            ? "bg-amber-500 text-white" 
                            : isDarkMode 
                              ? "bg-gray-700 text-gray-300" 
                              : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={() => {
                    clearFilters();
                    setShowFilters(false);
                  }}
                  className="w-full bg-amber-500 text-white py-2 rounded-lg font-medium"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <div className={`rounded-lg shadow-sm p-3 mb-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Showing <span className="font-semibold">{filteredProducts.length}</span> of {products.length} products
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {filteredProducts.map((product) => {
                const inWishlist = isInWishlist(product.id);
                const isInCart = cartItems.some(item => item.id === product.id);
                
                return (
                  <div key={product.id} className={`rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border relative group ${
                    isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                  }`}>
                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`absolute top-2 right-2 z-10 rounded-full p-1.5 shadow-md transition-colors ${
                        isDarkMode ? 'bg-gray-700 hover:bg-red-900' : 'bg-white hover:bg-red-50'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${inWishlist ? "fill-red-500 text-red-500" : "text-gray-400 hover:text-red-500"}`} />
                    </button>
                    
                    <Link href={`/products/${product.id}`}>
                      <div className="relative overflow-hidden cursor-pointer">
                        <img 
                          src={product.image} 
                          alt={product.title}
                          className="w-full h-36 sm:h-48 object-cover transition-transform duration-500 group-hover:scale-110"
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
                    
                    <div className="p-3 sm:p-4">
                      <div className={`text-xs mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{product.category}</div>
                      
                      <Link href={`/products/${product.id}`}>
                        <h4 className={`font-semibold text-sm mb-1 truncate cursor-pointer ${
                          isDarkMode ? 'text-gray-200 hover:text-amber-400' : 'text-gray-800 hover:text-amber-700'
                        }`}>
                          {product.title}
                        </h4>
                      </Link>
                      
                      <div className="flex items-center mb-2">
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} className={i < Math.floor(product.rating) ? "fill-amber-400" : ""} />
                          ))}
                        </div>
                        <span className={`text-xs ml-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{product.rating}</span>
                      </div>
                      
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className={`text-base sm:text-lg font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                            ₹{product.price.toLocaleString()}
                          </span>
                          <span className={`text-xs line-through ml-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                            ₹{product.originalPrice.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className={`flex items-center border rounded-lg overflow-hidden ${
                          isDarkMode ? 'border-gray-600' : 'border-gray-300'
                        }`}>
                          <button 
                            onClick={() => decreaseQuantity(product.id)}
                            className={`px-2 py-1 transition-colors ${
                              isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                            }`}
                            disabled={quantities[product.id] <= 1}
                          >
                            <Minus size={12} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
                          </button>
                          <span className={`px-2 py-1 text-xs font-medium min-w-[32px] text-center ${
                            isDarkMode ? 'text-gray-200' : 'text-gray-700'
                          }`}>
                            {quantities[product.id] || 1}
                          </span>
                          <button 
                            onClick={() => increaseQuantity(product.id)}
                            className={`px-2 py-1 transition-colors ${
                              isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                            }`}
                          >
                            <Plus size={12} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => handleAddToCart(product)}
                          disabled={!product.inStock || isInCart}
                          className={`flex items-center px-3 py-1.5 rounded-lg transition-colors text-xs font-medium ${
                            !product.inStock
                              ? 'bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-gray-600 dark:text-gray-400'
                              : isInCart
                                ? 'bg-green-500 text-white cursor-default'
                                : 'bg-amber-500 hover:bg-amber-600 text-white'
                          }`}
                        >
                          <ShoppingCart size={14} className="mr-1" />
                          {isInCart ? 'Added' : 'Add'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className={`text-center py-12 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>No products found matching your criteria.</p>
                <button onClick={clearFilters} className="mt-4 text-amber-600 hover:text-amber-700 font-medium">
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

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