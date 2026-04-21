'use client';
import { useState, useEffect, useContext } from "react";
import Link from "next/link";
import { 
  Search, 
  ShoppingCart, 
  User, 
  Sparkles, 
  Menu, 
  X, 
  Home, 
  CreditCard,
  Bell,
  LogOut,
  Info,
  Heart
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { SettingsContext } from "../../context/SettingsContext";

export default function Navbar() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  
  const { cartItems, getTotalItems } = useCart();
  const { wishlistItems } = useWishlist();
  
  // Fix hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);
  
  const [notificationCount, setNotificationCount] = useState(5);

  const notifications = [
    { id: 1, text: "Your order has been shipped", time: "2 min ago", read: false },
    { id: 2, text: "Flash sale starting in 1 hour", time: "45 min ago", read: true },
    { id: 3, text: "Special discount code: PREMIUM20", time: "1 hour ago", read: true },
  ];

  // Calculate total cart items using the helper function
  const totalCartItems = getTotalItems ? getTotalItems() : cartItems?.reduce((total, item) => total + (item.quantity || 1), 0) || 0;
  const totalWishlistItems = wishlistItems?.length || 0;

  // Debug logging
  useEffect(() => {
    if (mounted) {
      console.log('Navbar - Cart Items:', cartItems);
      console.log('Navbar - Total Cart Items:', totalCartItems);
      console.log('Navbar - Wishlist Items:', wishlistItems);
    }
  }, [cartItems, wishlistItems, totalCartItems, mounted]);

  // Handle search submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen && !event.target.closest('.mobile-menu')) {
        setMenuOpen(false);
      }
      if (searchOpen && !event.target.closest('.search-container')) {
        setSearchOpen(false);
      }
      if (notificationsOpen && !event.target.closest('.notifications-container')) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen, searchOpen, notificationsOpen]);

  // Don't render until mounted to avoid hydration issues
  if (!mounted) {
    return null;
  }

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? isDarkMode 
          ? 'bg-gray-900/95 backdrop-blur-md shadow-xl' 
          : 'bg-black/95 backdrop-blur-md shadow-xl'
        : isDarkMode
          ? 'bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800'
          : 'bg-gradient-to-r from-amber-900 via-amber-800 to-amber-700'
    }`}>

      {/* Top Navbar */}
      <nav className="px-4 sm:px-6 py-3">
        <div className="flex justify-between items-center max-w-7xl mx-auto">

          {/* Logo & Title */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group flex-shrink-0">
            <div className="relative">
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border-2 shadow-lg group-hover:scale-110 transition-transform duration-300 ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 border-amber-600' 
                  : 'bg-gradient-to-r from-amber-400 to-orange-500 border-amber-300'
              }`}>
                <Sparkles className={isDarkMode ? 'text-gray-900' : 'text-amber-900'} size={20} />
              </div>
              <div className={`absolute -inset-1 rounded-full blur-md opacity-30 group-hover:opacity-50 transition-opacity ${
                isDarkMode ? 'bg-amber-500' : 'bg-amber-400'
              }`}></div>
            </div>
            <div className="flex flex-col">
              <span className={`text-xl sm:text-2xl font-extrabold tracking-tight bg-clip-text text-transparent ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400' 
                  : 'bg-gradient-to-r from-amber-300 via-orange-300 to-amber-300'
              }`}>
                LUXFIRWORKS
              </span>
              <span className={`text-xs -mt-1 hidden sm:block ${isDarkMode ? 'text-gray-400' : 'text-amber-300/80'}`}>
                Premium Fireworks
              </span>
            </div>
          </Link>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-6 lg:mx-8 relative">
            <form onSubmit={handleSearch} className="relative w-full search-container">
              <label htmlFor="navbarSearch" className="sr-only">Search products</label>
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-amber-400' : 'text-amber-400'}`} />
              <input
                id="navbarSearch"
                name="search"
                type="text"
                autoComplete="off"
                placeholder="Search premium fireworks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-full border transition-all backdrop-blur-sm focus:outline-none focus:ring-2 ${
                  isDarkMode
                    ? 'bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:ring-amber-500 focus:border-amber-500'
                    : 'bg-amber-900/30 border-amber-500/50 text-white placeholder-amber-200/70 focus:ring-amber-400 focus:border-amber-400'
                }`}
              />
            </form>
          </div>

          {/* Desktop Menu & Icons - REORDERED */}
          <div className="hidden sm:flex items-center gap-1 lg:gap-2">
            
            {/* 1. Home Icon */}
            <Link
              href="/"
              className={`relative flex flex-col items-center justify-center transition-all duration-300 p-2 group ${
                isDarkMode ? 'text-gray-400 hover:text-amber-400' : 'text-amber-100 hover:text-amber-300'
              }`}
              title="Home"
            >
              <div className="relative flex items-center justify-center">
                <div className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                  isDarkMode 
                    ? 'bg-gray-800/50 group-hover:bg-gray-700/50' 
                    : 'bg-amber-900/30 group-hover:bg-amber-800/50'
                }`}>
                  <Home size={18} className="transition-transform group-hover:scale-110" />
                </div>
              </div>
              <span className="text-[10px] mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-center">
                Home
              </span>
              <div className={`absolute -bottom-1 left-1/4 w-0 h-0.5 transition-all duration-300 ${
                isDarkMode ? 'bg-amber-400 group-hover:w-1/2' : 'bg-amber-400 group-hover:w-1/2'
              }`}></div>
            </Link>
            
            {/* 2. Cart Icon */}
            <Link
              href="/cart"
              className={`relative flex flex-col items-center justify-center transition-all duration-300 p-2 group ${
                isDarkMode ? 'text-gray-400 hover:text-amber-400' : 'text-amber-100 hover:text-amber-300'
              }`}
              title="Shopping Cart"
              aria-label={`Cart with ${totalCartItems} items`}
            >
              <div className="relative flex items-center justify-center">
                <div className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                  isDarkMode 
                    ? 'bg-gray-800/50 group-hover:bg-gray-700/50' 
                    : 'bg-amber-900/30 group-hover:bg-amber-800/50'
                }`}>
                  <ShoppingCart size={18} className="transition-transform group-hover:scale-110" />
                </div>
                {totalCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 text-[10px] text-white rounded-full flex items-center justify-center animate-pulse border border-amber-200 px-1">
                    {totalCartItems > 99 ? '99+' : totalCartItems}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-center">
                Cart
              </span>
              <div className={`absolute -bottom-1 left-1/4 w-0 h-0.5 transition-all duration-300 ${
                isDarkMode ? 'bg-amber-400 group-hover:w-1/2' : 'bg-amber-400 group-hover:w-1/2'
              }`}></div>
            </Link>
            
            {/* 3. Wishlist Icon */}
            <Link
              href="/wishlist"
              className={`relative flex flex-col items-center justify-center transition-all duration-300 p-2 group ${
                isDarkMode ? 'text-gray-400 hover:text-amber-400' : 'text-amber-100 hover:text-amber-300'
              }`}
              title="Wishlist"
              aria-label={`Wishlist with ${totalWishlistItems} items`}
            >
              <div className="relative flex items-center justify-center">
                <div className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                  isDarkMode 
                    ? 'bg-gray-800/50 group-hover:bg-gray-700/50' 
                    : 'bg-amber-900/30 group-hover:bg-amber-800/50'
                }`}>
                  <Heart size={18} className="transition-transform group-hover:scale-110" />
                </div>
                {totalWishlistItems > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-pink-500 text-[10px] text-white rounded-full flex items-center justify-center animate-pulse border border-amber-200 px-1">
                    {totalWishlistItems > 99 ? '99+' : totalWishlistItems}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-center">
                Wishlist
              </span>
              <div className={`absolute -bottom-1 left-1/4 w-0 h-0.5 transition-all duration-300 ${
                isDarkMode ? 'bg-amber-400 group-hover:w-1/2' : 'bg-amber-400 group-hover:w-1/2'
              }`}></div>
            </Link>
            
            {/* 4. Checkout Icon */}
            <Link
              href="/checkout"
              className={`relative flex flex-col items-center justify-center transition-all duration-300 p-2 group ${
                isDarkMode ? 'text-gray-400 hover:text-amber-400' : 'text-amber-100 hover:text-amber-300'
              }`}
              title="Checkout"
            >
              <div className="relative flex items-center justify-center">
                <div className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                  isDarkMode 
                    ? 'bg-gray-800/50 group-hover:bg-gray-700/50' 
                    : 'bg-amber-900/30 group-hover:bg-amber-800/50'
                }`}>
                  <CreditCard size={18} className="transition-transform group-hover:scale-110" />
                </div>
              </div>
              <span className="text-[10px] mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-center">
                Checkout
              </span>
              <div className={`absolute -bottom-1 left-1/4 w-0 h-0.5 transition-all duration-300 ${
                isDarkMode ? 'bg-amber-400 group-hover:w-1/2' : 'bg-amber-400 group-hover:w-1/2'
              }`}></div>
            </Link>
            
            {/* 5. Notification Bell */}
            <div className="relative notifications-container">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className={`relative flex flex-col items-center justify-center transition-all duration-300 p-2 group ${
                  isDarkMode ? 'text-gray-400 hover:text-amber-400' : 'text-amber-100 hover:text-amber-300'
                }`}
                title="Notifications"
                aria-label={`Notifications, ${notificationCount} unread`}
              >
                <div className="relative flex items-center justify-center">
                  <div className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                    isDarkMode 
                      ? 'bg-gray-800/50 group-hover:bg-gray-700/50' 
                      : 'bg-amber-900/30 group-hover:bg-amber-800/50'
                  }`}>
                    <Bell size={18} className="transition-transform group-hover:scale-110" />
                  </div>
                  {notificationCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 text-[10px] text-white rounded-full flex items-center justify-center animate-pulse border border-amber-200 px-1">
                      {notificationCount > 99 ? '99+' : notificationCount}
                    </span>
                  )}
                </div>
                <span className="text-[10px] mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-center">
                  Notifications
                </span>
                <div className={`absolute -bottom-1 left-1/4 w-0 h-0.5 transition-all duration-300 ${
                  isDarkMode ? 'bg-amber-400 group-hover:w-1/2' : 'bg-amber-400 group-hover:w-1/2'
                }`}></div>
              </button>

              {/* Notifications Dropdown */}
              {notificationsOpen && (
                <div className={`absolute right-0 mt-2 w-80 rounded-lg shadow-2xl border z-50 ${
                  isDarkMode 
                    ? 'bg-gray-800/95 backdrop-blur-lg border-gray-700' 
                    : 'bg-amber-900/95 backdrop-blur-lg border-amber-500/30'
                }`}>
                  <div className={`p-3 border-b flex justify-between items-center ${
                    isDarkMode ? 'border-gray-700' : 'border-amber-500/30'
                  }`}>
                    <h3 className={`font-semibold text-sm ${isDarkMode ? 'text-gray-300' : 'text-amber-300'}`}>Notifications</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      isDarkMode 
                        ? 'bg-gray-700 text-gray-400' 
                        : 'bg-amber-800/50 text-amber-400'
                    }`}>{notificationCount} Unread</span>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map(notification => (
                      <div key={notification.id} className={`p-3 border-b transition-colors cursor-pointer ${
                        isDarkMode 
                          ? `border-gray-700 hover:bg-gray-700/30 ${!notification.read ? 'bg-gray-700/20' : ''}`
                          : `border-amber-500/20 hover:bg-amber-800/30 ${!notification.read ? 'bg-amber-800/20' : ''}`
                      }`}>
                        <div className="flex items-start gap-2">
                          <div className="mt-0.5">
                            <div className={`w-2 h-2 rounded-full ${!notification.read ? 'bg-amber-400' : 'bg-amber-600'}`}></div>
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-amber-100'}`}>{notification.text}</p>
                            <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-amber-400/70'}`}>{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className={`p-3 border-t text-center ${
                    isDarkMode ? 'border-gray-700' : 'border-amber-500/30'
                  }`}>
                    <button className={`text-sm font-medium ${
                      isDarkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-400 hover:text-amber-300'
                    }`}>
                      View All Notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 6. User Profile Menu */}
            <div className="relative group">
              <div className={`relative flex flex-col items-center justify-center transition-all duration-300 p-2 group ${
                isDarkMode ? 'text-gray-400 hover:text-amber-400' : 'text-amber-100 hover:text-amber-300'
              }`}>
                <div className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                  isDarkMode 
                    ? 'bg-gray-800/50 group-hover:bg-gray-700/50' 
                    : 'bg-amber-900/30 group-hover:bg-amber-800/50'
                }`}>
                  <User size={18} />
                </div>
                <span className="text-[10px] mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-center">
                  Account
                </span>
                <div className={`absolute -bottom-1 left-1/4 w-0 h-0.5 transition-all duration-300 ${
                  isDarkMode ? 'bg-amber-400 group-hover:w-1/2' : 'bg-amber-400 group-hover:w-1/2'
                }`}></div>
              </div>
              
              {/* User Dropdown Menu */}
              <div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-2xl border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 ${
                isDarkMode 
                  ? 'bg-gray-800/95 backdrop-blur-lg border-gray-700' 
                  : 'bg-amber-900/95 backdrop-blur-lg border-amber-500/30'
              }`}>
                <div className={`p-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-amber-500/30'}`}>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-amber-100'}`}>Welcome, User!</p>
                  <p className={`text-xs ${isDarkMode ? 'text-amber-400' : 'text-amber-400'}`}>Premium Member</p>
                </div>
                <div className="p-2">
                  <Link href="/user" className={`block px-3 py-2 text-sm rounded-md transition-colors ${
                    isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-amber-200 hover:bg-amber-800/50'
                  }`}>
                    Profile
                  </Link>
                  <Link href="/user/orders" className={`block px-3 py-2 text-sm rounded-md transition-colors ${
                    isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-amber-200 hover:bg-amber-800/50'
                  }`}>
                    Orders
                  </Link>
                  <Link href="/wishlist" className={`block px-3 py-2 text-sm rounded-md transition-colors ${
                    isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-amber-200 hover:bg-amber-800/50'
                  }`}>
                    Wishlist
                  </Link>
                  <Link href="/settings" className={`block px-3 py-2 text-sm rounded-md transition-colors ${
                    isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-amber-200 hover:bg-amber-800/50'
                  }`}>
                    Settings
                  </Link>
                </div>
                <div className={`p-2 border-t ${isDarkMode ? 'border-gray-700' : 'border-amber-500/30'}`}>
                  <Link href="/signout" className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors flex items-center gap-2 ${
                    isDarkMode ? 'text-gray-300 hover:bg-gray-700/50' : 'text-amber-200 hover:bg-amber-800/50'
                  }`}>
                    <LogOut size={14} />
                    Sign Out
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button - Rest remains the same */}
          <div className="sm:hidden flex items-center gap-2">
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                isDarkMode 
                  ? 'text-gray-400 bg-gray-800/50 hover:bg-gray-700/50' 
                  : 'text-amber-300 bg-amber-900/30 hover:bg-amber-800/50'
              }`}
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            <button 
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className={`p-2 rounded-full transition-colors flex items-center justify-center relative ${
                isDarkMode 
                  ? 'text-gray-400 bg-gray-800/50 hover:bg-gray-700/50' 
                  : 'text-amber-300 bg-amber-900/30 hover:bg-amber-800/50'
              }`}
              aria-label={`Notifications, ${notificationCount} unread`}
            >
              <Bell size={18} />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-[8px] text-white rounded-full flex items-center justify-center animate-pulse">
                  {notificationCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setMenuOpen(!menuOpen)} 
              className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                isDarkMode 
                  ? 'text-gray-400 bg-gray-800/50 hover:bg-gray-700/50' 
                  : 'text-amber-300 bg-amber-900/30 hover:bg-amber-800/50'
              }`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {searchOpen && (
          <div className="mt-3 md:hidden animate-fade-in search-container">
            <form onSubmit={handleSearch} className="relative">
              <label htmlFor="mobileSearch" className="sr-only">Search products</label>
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-amber-400' : 'text-amber-400'}`} />
              <input
                id="mobileSearch"
                name="search"
                type="text"
                autoComplete="off"
                placeholder="Search premium fireworks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-full border transition-all backdrop-blur-sm focus:outline-none focus:ring-2 text-sm ${
                  isDarkMode
                    ? 'bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:ring-amber-500'
                    : 'bg-amber-900/30 border-amber-500/50 text-white placeholder-amber-200/70 focus:ring-amber-400'
                }`}
              />
            </form>
          </div>
        )}
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className={`absolute left-0 right-0 top-full rounded-b-2xl shadow-2xl flex flex-col p-4 sm:hidden border-t mobile-menu ${
          isDarkMode 
            ? 'bg-gray-800/98 backdrop-blur-lg border-gray-700' 
            : 'bg-amber-900/98 backdrop-blur-lg border-amber-500/30'
        }`}>
          <div className={`flex items-center justify-between mb-4 p-2 rounded-lg ${
            isDarkMode ? 'bg-gray-700/30' : 'bg-amber-800/30'
          }`}>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                isDarkMode ? 'bg-amber-500' : 'bg-amber-400'
              }`}>
                <Sparkles size={16} className={isDarkMode ? 'text-gray-900' : 'text-amber-900'} />
              </div>
              <div>
                <p className={`font-semibold text-sm ${isDarkMode ? 'text-gray-200' : 'text-amber-200'}`}>Welcome User!</p>
                <p className={`text-xs ${isDarkMode ? 'text-amber-400' : 'text-amber-400'}`}>Premium Member</p>
              </div>
            </div>
          </div>
          
          <Link
            href="/"
            className={`flex items-center gap-3 w-full py-3 px-4 rounded-lg transition-all group ${
              isDarkMode ? 'text-gray-300 hover:bg-gray-700/30' : 'text-amber-100 hover:bg-amber-800/30'
            }`}
            onClick={() => setMenuOpen(false)}
          >
            <Home size={20} className="group-hover:scale-110 transition-transform" />
            <span className="flex-1 text-sm">Home</span>
          </Link>
          
          <Link
            href="/cart"
            className={`flex items-center gap-3 w-full py-3 px-4 rounded-lg transition-all group ${
              isDarkMode ? 'text-gray-300 hover:bg-gray-700/30' : 'text-amber-100 hover:bg-amber-800/30'
            }`}
            onClick={() => setMenuOpen(false)}
          >
            <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
            <span className="flex-1 text-sm">Cart</span>
            {totalCartItems > 0 && (
              <span className="bg-red-500 text-xs text-white rounded-full px-2 py-1 animate-pulse">
                {totalCartItems}
              </span>
            )}
          </Link>
          
          <Link
            href="/wishlist"
            className={`flex items-center gap-3 w-full py-3 px-4 rounded-lg transition-all group ${
              isDarkMode ? 'text-gray-300 hover:bg-gray-700/30' : 'text-amber-100 hover:bg-amber-800/30'
            }`}
            onClick={() => setMenuOpen(false)}
          >
            <Heart size={20} className="group-hover:scale-110 transition-transform" />
            <span className="flex-1 text-sm">Wishlist</span>
            {totalWishlistItems > 0 && (
              <span className="bg-pink-500 text-xs text-white rounded-full px-2 py-1 animate-pulse">
                {totalWishlistItems}
              </span>
            )}
          </Link>
          
          <Link
            href="/checkout"
            className={`flex items-center gap-3 w-full py-3 px-4 rounded-lg transition-all group ${
              isDarkMode ? 'text-gray-300 hover:bg-gray-700/30' : 'text-amber-100 hover:bg-amber-800/30'
            }`}
            onClick={() => setMenuOpen(false)}
          >
            <CreditCard size={20} className="group-hover:scale-110 transition-transform" />
            <span className="flex-1 text-sm">Checkout</span>
          </Link>
          
          <div className={`border-t my-2 ${isDarkMode ? 'border-gray-700' : 'border-amber-500/30'}`}></div>
          
          <Link href="/user" className={`flex items-center gap-3 w-full py-3 px-4 rounded-lg transition-all ${
            isDarkMode ? 'text-gray-300 hover:bg-gray-700/30' : 'text-amber-100 hover:bg-amber-800/30'
          }`} onClick={() => setMenuOpen(false)}>
            <User size={20} />
            <span className="text-sm">Profile</span>
          </Link>
          
          <Link href="/settings" className={`flex items-center gap-3 w-full py-3 px-4 rounded-lg transition-all ${
            isDarkMode ? 'text-gray-300 hover:bg-gray-700/30' : 'text-amber-100 hover:bg-amber-800/30'
          }`} onClick={() => setMenuOpen(false)}>
            <User size={20} />
            <span className="text-sm">Settings</span>
          </Link>
          
          <Link href="/about" className={`flex items-center gap-3 w-full py-3 px-4 rounded-lg transition-all ${
            isDarkMode ? 'text-gray-300 hover:bg-gray-700/30' : 'text-amber-100 hover:bg-amber-800/30'
          }`} onClick={() => setMenuOpen(false)}>
            <Info size={20} />
            <span className="text-sm">About</span>
          </Link>
          
          <button className={`flex items-center gap-3 w-full py-3 px-4 rounded-lg transition-all mt-2 ${
            isDarkMode ? 'text-red-400 hover:bg-red-400/10' : 'text-red-300 hover:bg-red-400/10'
          }`}>
            <LogOut size={20} />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      )}

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-50"></div>
      <div className="absolute top-2 left-1/4 w-1.5 h-1.5 bg-amber-400 rounded-full opacity-70">
        <div className="w-full h-full bg-amber-400 rounded-full animate-ping absolute"></div>
      </div>
      <div className="absolute top-3 right-1/3 w-1 h-1 bg-orange-400 rounded-full opacity-60 animate-pulse"></div>
      
      {/* Animated Sparkles */}
      <div className="absolute top-1/4 right-1/3 w-1 h-1 bg-yellow-300 rounded-full opacity-80 animate-ping"></div>
      <div className="absolute top-2/3 left-1/4 w-1 h-1 bg-amber-300 rounded-full opacity-70 animate-ping" style={{animationDelay: '0.5s'}}></div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </header>
  );
}