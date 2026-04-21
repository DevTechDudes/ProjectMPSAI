"use client";

import { useContext } from "react";
import { useCart } from "../../context/CartContext";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { SettingsContext } from "../../context/SettingsContext";

export default function CartPage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    cartTotal,
    clearCart,
    getTotalItems,
    getSubtotal,
    getTotalSavings
  } = useCart();

  // Safe check for cartItems
  if (!cartItems || cartItems.length === 0) {
    return (
      <div className={`min-h-screen transition-colors duration-300 pt-20 ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-gray-100'}`}>
        <div className="container mx-auto px-4 py-8">
          <div className={`max-w-md mx-auto text-center p-8 rounded-xl shadow-md ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isDarkMode ? 'bg-gray-700' : 'bg-amber-100'}`}>
              <ShoppingBag className={`w-8 h-8 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />
            </div>
            <h2 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Your cart is empty</h2>
            <p className={`mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Looks like you haven't added any fireworks to your cart yet.</p>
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

  // Safe total with fallback
  const safeTotal = cartTotal || 0;

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-20 ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-gray-100'}`}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-6">
          <Link href="/" className={`flex items-center ${isDarkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-800'}`}>
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Shop
          </Link>
          <h1 className={`text-2xl font-bold ml-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Your Cart</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className={`rounded-xl shadow-md overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className={`p-6 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  Cart Items ({getTotalItems()})
                </h2>
              </div>
              
              <div className={`divide-y ${isDarkMode ? 'divide-gray-700' : 'divide-gray-100'}`}>
                {cartItems.map((item) => {
                  const itemId = item?.id;
                  const itemTitle = item?.title || 'Product';
                  const itemImage = item?.image || '/placeholder.jpg';
                  const itemPrice = item?.price || 0;
                  const itemQuantity = item?.quantity || 1;
                  const itemTotal = itemPrice * itemQuantity;
                  
                  return (
                    <div key={itemId} className="p-6">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-shrink-0">
                          <img
                            src={itemImage}
                            alt={itemTitle}
                            className="w-20 h-20 object-cover rounded-lg"
                            onError={(e) => {
                              e.target.src = '/placeholder.jpg';
                            }}
                          />
                        </div>
                        
                        <div className="flex-grow">
                          <h3 className={`font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{itemTitle}</h3>
                          <p className="text-amber-600 font-medium mt-1">
                            ₹{itemPrice.toLocaleString()}
                          </p>
                          
                          {item.originalPrice && item.originalPrice > itemPrice && (
                            <p className={`text-xs line-through ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                              ₹{item.originalPrice.toLocaleString()}
                            </p>
                          )}
                          
                          <div className="flex items-center mt-4">
                            <div className={`flex items-center border rounded-lg overflow-hidden ${isDarkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                              <button
                                onClick={() => updateQuantity(itemId, itemQuantity - 1)}
                                className={`px-3 py-1 transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
                                disabled={itemQuantity <= 1}
                              >
                                <Minus size={16} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
                              </button>
                              <span className={`px-3 py-1 text-sm font-medium min-w-[2rem] text-center ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                {itemQuantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(itemId, itemQuantity + 1)}
                                className={`px-3 py-1 transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
                              >
                                <Plus size={16} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'} />
                              </button>
                            </div>
                            
                            <button
                              onClick={() => removeFromCart(itemId)}
                              className="ml-4 text-red-500 hover:text-red-700 transition-colors flex items-center"
                            >
                              <Trash2 size={18} className="mr-1" />
                              Remove
                            </button>
                          </div>
                        </div>
                        
                        <div className="flex-shrink-0 text-right">
                          <p className={`text-lg font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                            ₹{itemTotal.toLocaleString()}
                          </p>
                          {item.originalPrice && item.originalPrice > itemPrice && (
                            <p className="text-xs text-green-600">
                              Save ₹{((item.originalPrice - itemPrice) * itemQuantity).toLocaleString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <button
              onClick={clearCart}
              className="mt-4 text-red-500 hover:text-red-700 transition-colors flex items-center"
            >
              <Trash2 size={18} className="mr-2" />
              Clear Entire Cart
            </button>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className={`rounded-xl shadow-md p-6 sticky top-24 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h2 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Order Summary</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Subtotal</span>
                  <span className={isDarkMode ? 'text-gray-200' : 'text-gray-800'}>₹{safeTotal.toLocaleString()}</span>
                </div>
                
                {getTotalSavings() > 0 && (
                  <div className="flex justify-between">
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>You Save</span>
                    <span className="text-green-600">-₹{getTotalSavings().toLocaleString()}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Shipping</span>
                  <span className={isDarkMode ? 'text-gray-200' : 'text-gray-800'}>₹99</span>
                </div>
                
                <div className="flex justify-between">
                  <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Tax (18%)</span>
                  <span className={isDarkMode ? 'text-gray-200' : 'text-gray-800'}>₹{(safeTotal * 0.18).toLocaleString()}</span>
                </div>
                
                <div className={`border-t pt-3 mt-3 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className="flex justify-between font-semibold text-lg">
                    <span className={isDarkMode ? 'text-gray-200' : 'text-gray-800'}>Total</span>
                    <span className="text-amber-600">
                      ₹{(safeTotal + 99 + safeTotal * 0.18).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
              
              <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-medium mt-6 transition-colors">
                Proceed to Checkout
              </button>
              
              <div className={`mt-6 p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-amber-50'}`}>
                <div className="flex items-start">
                  <div className={`p-2 rounded-full mr-3 ${isDarkMode ? 'bg-gray-600' : 'bg-amber-100'}`}>
                    <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-amber-800'}`}>
                    Order now and get it delivered before the festival season!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}