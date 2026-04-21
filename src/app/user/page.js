"use client";

import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Edit, LogOut, Heart, Package, MapPin, ChevronRight, Star, Search, Plus, ShoppingCart, Clock, CheckCircle, Truck, Calendar, Camera, X } from "lucide-react";
import { useState, useContext, useEffect } from "react";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import Link from "next/link";
import { orderHistory } from "./orders/data/orderHistory";
import { SettingsContext } from "../../context/SettingsContext";

export default function UserPage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const [mounted, setMounted] = useState(false); // ✅ Add mounted state
  const [activeTab, setActiveTab] = useState("orders");
  const { wishlistItems, toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [tempImage, setTempImage] = useState(null);
  
  // ✅ Set mounted to true after component mounts
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Load saved profile image from localStorage on mount
  useEffect(() => {
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);
  
  const addresses = [
    { type: "Home", address: "123, Main Street, Chennai, Tamil Nadu - 600001", default: true },
    { type: "Office", address: "456, Business Park, Whitefield, Bangalore - 560066", default: false }
  ];

  // Format currency to INR
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert("Please upload an image file");
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempImage(reader.result);
        setShowImageModal(true);
      };
      reader.readAsDataURL(file);
    }
  };
  
  // Save profile image
  const saveProfileImage = () => {
    setProfileImage(tempImage);
    localStorage.setItem("profileImage", tempImage);
    setShowImageModal(false);
    setTempImage(null);
  };
  
  // Remove profile image
  const removeProfileImage = () => {
    setProfileImage(null);
    localStorage.removeItem("profileImage");
    setShowImageModal(false);
    setTempImage(null);
  };

  // Filter orders based on search query
  const filteredOrders = orderHistory.filter(order => 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Format date for display - FIXED for hydration consistency
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'long' });
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
  };

  // Get status icon and color
  const getStatusInfo = (status) => {
    switch(status) {
      case "delivered":
        return { icon: CheckCircle, color: "text-green-600 dark:text-green-400", bgColor: "bg-green-100 dark:bg-green-900/30", label: "Delivered" };
      case "shipped":
        return { icon: Truck, color: "text-blue-600 dark:text-blue-400", bgColor: "bg-blue-100 dark:bg-blue-900/30", label: "Shipped" };
      case "processing":
        return { icon: Package, color: "text-amber-600 dark:text-amber-400", bgColor: "bg-amber-100 dark:bg-amber-900/30", label: "Processing" };
      default:
        return { icon: Clock, color: "text-gray-600 dark:text-gray-400", bgColor: "bg-gray-100 dark:bg-gray-700", label: "Pending" };
    }
  };

  // Add item to cart from wishlist
  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  // Remove from wishlist
  const handleRemoveFromWishlist = (product) => {
    toggleWishlist(product);
  };

  // ✅ Don't render until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className={`min-h-screen transition-colors duration-300 p-4 ${
        isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-orange-50 to-amber-100'
      }`}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 p-4 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-orange-50 to-amber-100'
    }`}>
      <div className="max-w-6xl mx-auto">
        {/* Header with website name */}
        <div className="mb-6 text-center">
          <Link href="/">
            <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-amber-400' : 'text-orange-800'}`}>
              LuxFireworks
            </h1>
          </Link>
        </div>
        
        {/* Profile Section */}
        <div className={`rounded-xl shadow-md p-6 mb-6 flex flex-col md:flex-row items-center gap-6 border ${
          isDarkMode 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-orange-200'
        }`}>
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center text-white text-2xl font-bold shadow-md overflow-hidden">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span>R</span>
              )}
            </div>
            <label className="absolute bottom-0 right-0 bg-orange-500 text-white p-2 rounded-full shadow-md hover:bg-orange-600 transition-colors cursor-pointer">
              <Camera className="w-4 h-4" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Rajinikanth</h1>
            <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>rajinikanth@luxfireworks.com</p>
            <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>+91 98765 43210</p>
          </div>
          <Link href="/user/edit">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white hidden md:flex">
              <Edit className="w-4 h-4 mr-2" /> Edit Profile
            </Button>
          </Link>
        </div>
        
        {/* Image Preview Modal */}
        {showImageModal && tempImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowImageModal(false)}></div>
            <div className={`relative w-full max-w-md rounded-xl shadow-xl p-6 ${
              isDarkMode ? 'bg-gray-800' : 'bg-white'
            }`}>
              <div className="flex justify-between items-center mb-4">
                <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  Preview Profile Picture
                </h2>
                <button onClick={() => setShowImageModal(false)} className="p-1">
                  <X className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                </button>
              </div>
              
              <div className="flex justify-center mb-6">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-r from-orange-400 to-red-500">
                  <img src={tempImage} alt="Preview" className="w-full h-full object-cover" />
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={saveProfileImage}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg transition-colors"
                >
                  Save
                </button>
                <button
                  onClick={removeProfileImage}
                  className="flex-1 border border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 py-2 rounded-lg transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Tab Navigation */}
        <div className={`flex overflow-x-auto mb-6 rounded-xl shadow-sm border ${
          isDarkMode 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-orange-200'
        }`}>
          <button 
            className={`flex items-center px-6 py-4 font-medium text-sm whitespace-nowrap transition-colors ${
              activeTab === "orders" 
                ? `border-b-2 ${isDarkMode ? 'text-amber-400 border-amber-400' : 'text-orange-600 border-orange-600'}`
                : isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab("orders")}
          >
            <Package className="w-5 h-5 mr-2" /> My Orders
          </button>
          <button 
            className={`flex items-center px-6 py-4 font-medium text-sm whitespace-nowrap transition-colors ${
              activeTab === "wishlist" 
                ? `border-b-2 ${isDarkMode ? 'text-amber-400 border-amber-400' : 'text-orange-600 border-orange-600'}`
                : isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab("wishlist")}
          >
            <Heart className="w-5 h-5 mr-2" /> Wishlist ({wishlistItems.length})
          </button>
          <button 
            className={`flex items-center px-6 py-4 font-medium text-sm whitespace-nowrap transition-colors ${
              activeTab === "address" 
                ? `border-b-2 ${isDarkMode ? 'text-amber-400 border-amber-400' : 'text-orange-600 border-orange-600'}`
                : isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab("address")}
          >
            <MapPin className="w-5 h-5 mr-2" /> Address Book
          </button>
        </div>
        
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
          <input
            type="text"
            placeholder={
              activeTab === "orders" ? "Search your orders..." :
              activeTab === "wishlist" ? "Search your wishlist items..." :
              "Search your addresses..."
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-colors ${
              isDarkMode 
                ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-amber-400 focus:ring-amber-900/50'
                : 'bg-white border-orange-200 focus:border-orange-400 focus:ring-orange-200'
            }`}
          />
        </div>
        
        {/* Content based on active tab - rest of your JSX remains the same */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            {/* ... your orders content ... */}
            {filteredOrders.map((order) => (
              <Card key={order.id} className={`overflow-hidden transition-shadow border ${
                isDarkMode ? 'bg-gray-800 border-gray-700 hover:shadow-gray-900' : 'bg-white border-orange-200 hover:shadow-md'
              }`}>
                <CardHeader className={`pb-3 ${isDarkMode ? 'bg-gray-800/50' : 'bg-gradient-to-r from-orange-50 to-amber-50'}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CardTitle className={`text-lg font-semibold ${isDarkMode ? 'text-amber-400' : 'text-orange-800'}`}>
                        {order.id}
                      </CardTitle>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusInfo(order.status).bgColor} ${getStatusInfo(order.status).color}`}>
                        {getStatusInfo(order.status).label}
                      </span>
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(order.date)}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  {/* ... rest of your order card content ... */}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        
        {/* Wishlist and Address tabs remain the same */}
        {/* ... rest of your component ... */}
        
      </div>
    </div>
  );
}