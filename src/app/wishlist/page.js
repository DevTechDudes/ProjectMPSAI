// app/wishlist/page.js
'use client';
import { useContext } from "react";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import Link from "next/link";
import { ArrowLeft, Heart, ShoppingBag, Trash2, Star, Check } from "lucide-react";
import { useState } from "react";
import { SettingsContext } from "../../context/SettingsContext";

export default function WishlistPage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const { wishlistItems, toggleWishlist } = useWishlist();
  const { addToCart, cartItems } = useCart();
  const [recentlyAdded, setRecentlyAdded] = useState({});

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

  // Format currency to INR
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className={`min-h-screen transition-colors duration-300 pt-20 ${
        isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-gray-100'
      }`}>
        <div className="container mx-auto px-4 py-8">
          <div className={`max-w-md mx-auto text-center p-8 rounded-xl shadow-md ${
            isDarkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
              isDarkMode ? 'bg-red-900/30' : 'bg-red-100'
            }`}>
              <Heart className={`w-8 h-8 ${isDarkMode ? 'text-red-400' : 'text-red-500'}`} fill="currentColor" />
            </div>
            <h2 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
              Your wishlist is empty
            </h2>
            <p className={`mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Save your favorite fireworks here for later!
            </p>
            <Link 
              href="/" 
              className="inline-flex items-center bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-20 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-gray-100'
    }`}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className={`flex items-center ${
            isDarkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-800'
          }`}>
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Shop
          </Link>
          <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
            Your Wishlist
          </h1>
          <Link 
            href="/cart" 
            className={`flex items-center ${
              isDarkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-800'
            }`}
          >
            View Cart
            <ShoppingBag className="w-5 h-5 ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((item) => {
            const isInCart = isItemInCart(item.id);
            const wasRecentlyAdded = recentlyAdded[item.id];
            
            return (
              <div key={item.id} className={`rounded-xl shadow-md overflow-hidden group relative ${
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              }`}>
                <button
                  onClick={() => toggleWishlist(item)}
                  className={`absolute top-3 right-3 rounded-full p-2 shadow-md z-10 transition-colors ${
                    isDarkMode 
                      ? 'bg-gray-700 text-red-400 hover:bg-red-900/30' 
                      : 'bg-white text-red-500 hover:bg-red-50'
                  }`}
                  aria-label="Remove from wishlist"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
                    -{item.discount}%
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className={`font-semibold text-sm mb-2 truncate ${
                    isDarkMode ? 'text-gray-200' : 'text-gray-800'
                  }`}>
                    {item.title}
                  </h3>
                  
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
                    <span className={`text-xs ml-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {item.rating}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div>
                      <span className={`text-lg font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                        {formatCurrency(item.price)}
                      </span>
                      <span className={`text-xs line-through ml-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                        {formatCurrency(item.originalPrice)}
                      </span>
                    </div>
                    
                    <button 
                      onClick={() => handleAddToCart(item)}
                      disabled={isInCart || wasRecentlyAdded}
                      className={`p-2 rounded-full transition-colors ${
                        isInCart || wasRecentlyAdded
                          ? "bg-green-500 text-white cursor-default"
                          : `bg-amber-500 hover:bg-amber-600 text-white`
                      }`}
                      aria-label={isInCart ? "Item in cart" : "Add to cart"}
                    >
                      {isInCart || wasRecentlyAdded ? (
                        <Check size={16} />
                      ) : (
                        <ShoppingBag size={16} />
                      )}
                    </button>
                  </div>
                  
                  {/* Show added to cart confirmation */}
                  {wasRecentlyAdded && (
                    <div className="mt-2 text-xs text-green-600 dark:text-green-400 flex items-center justify-center gap-1">
                      <Check size={12} />
                      Added to cart!
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}