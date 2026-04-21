"use client";

import { useState, useContext } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Clock, CheckCircle, Truck, Calendar, ChevronRight, Search, Package } from "lucide-react";
import Link from "next/link";
import { orderHistory } from "../orders/data/orderHistory";
import { SettingsContext } from "../../../context/SettingsContext";

export default function OrdersPage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const [activeTab, setActiveTab] = useState("current");
  const [searchQuery, setSearchQuery] = useState("");

  // Use the imported order history data
  const orders = orderHistory;

  // Filter orders based on active tab and search query
  const filteredOrders = orders.filter(order => {
    const matchesTab = activeTab === "current" 
      ? order.status !== "delivered" && order.status !== "cancelled"
      : order.status === "delivered" || order.status === "cancelled";
    
    const matchesSearch = 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesTab && matchesSearch;
  });

  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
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
      case "pending":
        return { icon: Clock, color: "text-yellow-600 dark:text-yellow-400", bgColor: "bg-yellow-100 dark:bg-yellow-900/30", label: "Pending" };
      case "cancelled":
        return { icon: Clock, color: "text-red-600 dark:text-red-400", bgColor: "bg-red-100 dark:bg-red-900/30", label: "Cancelled" };
      default:
        return { icon: Clock, color: "text-gray-600 dark:text-gray-400", bgColor: "bg-gray-100 dark:bg-gray-800", label: "Pending" };
    }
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

  return (
    <div className={`min-h-screen transition-colors duration-300 p-4 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-orange-50 to-amber-100'
    }`}>
      <div className="max-w-6xl mx-auto">
        {/* Header with website name and navigation */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Link href="/">
            <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-amber-400' : 'text-orange-800'}`}>
              LuxFireworks
            </h1>
          </Link>
          <div className="flex gap-2">
            <Link href="/categories">
              <Button variant="outline" className={`${
                isDarkMode 
                  ? 'border-gray-600 text-amber-400 hover:bg-gray-800' 
                  : 'border-orange-300 text-orange-700 hover:bg-orange-50'
              }`}>
                Continue Shopping
              </Button>
            </Link>
            <Link href="/user">
              <Button variant="outline" className={`${
                isDarkMode 
                  ? 'border-gray-600 text-amber-400 hover:bg-gray-800' 
                  : 'border-orange-300 text-orange-700 hover:bg-orange-50'
              }`}>
                My Account
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Page Title */}
        <div className={`rounded-xl shadow-md p-6 mb-6 border ${
          isDarkMode 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-orange-200'
        }`}>
          <h1 className={`text-2xl font-bold flex items-center gap-2 ${
            isDarkMode ? 'text-amber-400' : 'text-orange-800'
          }`}>
            <Package className="w-6 h-6" /> My Orders
          </h1>
          <p className={`mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            View and manage your orders
          </p>
        </div>
        
        {/* Tab Navigation */}
        <div className={`flex overflow-x-auto mb-6 rounded-xl shadow-sm border ${
          isDarkMode 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-orange-200'
        }`}>
          <button 
            className={`flex items-center px-6 py-4 font-medium text-sm whitespace-nowrap transition-colors ${
              activeTab === "current" 
                ? `border-b-2 ${isDarkMode ? 'text-amber-400 border-amber-400' : 'text-orange-600 border-orange-600'}`
                : isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab("current")}
          >
            <Clock className="w-5 h-5 mr-2" /> Current Orders
          </button>
          <button 
            className={`flex items-center px-6 py-4 font-medium text-sm whitespace-nowrap transition-colors ${
              activeTab === "history" 
                ? `border-b-2 ${isDarkMode ? 'text-amber-400 border-amber-400' : 'text-orange-600 border-orange-600'}`
                : isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab("history")}
          >
            <CheckCircle className="w-5 h-5 mr-2" /> Order History
          </button>
        </div>
        
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
          <input
            type="text"
            placeholder={`Search your ${activeTab === "current" ? "current orders" : "order history"}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-colors ${
              isDarkMode 
                ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-amber-400 focus:ring-amber-900/50'
                : 'bg-white border-orange-200 focus:border-orange-400 focus:ring-orange-200'
            }`}
          />
        </div>
        
        {/* Orders Content */}
        {filteredOrders.length === 0 ? (
          <div className={`text-center py-12 rounded-xl border ${
            isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-orange-200'
          }`}>
            <Package className={`w-16 h-16 mx-auto mb-4 ${isDarkMode ? 'text-gray-600' : 'text-orange-300'}`} />
            <h3 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              {searchQuery 
                ? "No orders found" 
                : activeTab === "current" 
                  ? "No current orders" 
                  : "No order history"
              }
            </h3>
            <p className={`mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {searchQuery 
                ? "Try a different search term" 
                : activeTab === "current" 
                  ? "You don't have any active orders" 
                  : "You haven't placed any orders yet"
              }
            </p>
            <Link href="/categories">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                Browse Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => {
              const StatusIcon = getStatusInfo(order.status).icon;
              const statusColor = getStatusInfo(order.status).color;
              const statusBgColor = getStatusInfo(order.status).bgColor;
              const statusLabel = getStatusInfo(order.status).label;
              
              // Calculate shipping and tax if not present in order data
              const shipping = order.shipping !== undefined ? order.shipping : (order.total > 5000 ? 0 : 99);
              const tax = order.tax !== undefined ? order.tax : Math.round(order.total * 0.18);
              const grandTotal = order.grandTotal || (order.total + shipping + tax);
              
              return (
                <Card key={order.id} className={`overflow-hidden transition-shadow border ${
                  isDarkMode ? 'bg-gray-800 border-gray-700 hover:shadow-gray-900' : 'bg-white border-orange-200 hover:shadow-md'
                }`}>
                  <CardHeader className={`pb-3 ${isDarkMode ? 'bg-gray-800/50' : 'bg-gradient-to-r from-orange-50 to-amber-50'}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CardTitle className={`text-lg font-semibold ${isDarkMode ? 'text-amber-400' : 'text-orange-800'}`}>
                          {order.id}
                        </CardTitle>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusBgColor} ${statusColor}`}>
                          {statusLabel}
                        </span>
                      </div>
                      <div className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(order.date)}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    {/* Order Progress Bar (only for current orders) */}
                    {activeTab === "current" && order.status !== "cancelled" && order.progress && (
                      <div className="mb-4">
                        <div className={`flex justify-between text-sm mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          <span>Order Progress</span>
                          <span>{order.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                          <div 
                            className="bg-orange-500 h-2.5 rounded-full transition-all duration-500" 
                            style={{ width: `${order.progress}%` }}
                          ></div>
                        </div>
                        <div className={`flex justify-between mt-1 text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          <span>Order Placed</span>
                          <span>Processing</span>
                          <span>Shipped</span>
                          <span>Delivered</span>
                        </div>
                      </div>
                    )}
                    
                    {/* Cancelled Order Message */}
                    {order.status === "cancelled" && order.cancellationReason && (
                      <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                        <p className="text-sm text-red-600 dark:text-red-400">
                          <strong>Cancelled:</strong> {order.cancellationReason}
                        </p>
                      </div>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Order Items */}
                      <div>
                        <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Items</h4>
                        <ul className="space-y-1">
                          {order.items.map((item, index) => (
                            <li key={index} className={`flex justify-between text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              <span>{item.quantity} x {item.name}</span>
                              <span>{formatCurrency(item.quantity * item.price)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Order Summary */}
                      <div>
                        <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Order Summary</h4>
                        <div className={`space-y-1 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>{formatCurrency(order.total)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Tax (18%)</span>
                            <span>{formatCurrency(tax)}</span>
                          </div>
                          <hr className={`my-2 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`} />
                          <div className="flex justify-between font-semibold">
                            <span>Total</span>
                            <span className="text-amber-600 dark:text-amber-400">
                              {formatCurrency(grandTotal)}
                            </span>
                          </div>
                        </div>
                        
                        {order.trackingNumber && (
                          <div className="mt-4">
                            <h4 className={`font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Tracking Number</h4>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{order.trackingNumber}</p>
                            <Button variant="outline" size="sm" className={`mt-2 ${
                              isDarkMode 
                                ? 'border-gray-600 text-amber-400 hover:bg-gray-700' 
                                : 'text-orange-600 border-orange-300 hover:bg-orange-50'
                            }`}>
                              Track Package
                            </Button>
                          </div>
                        )}
                        
                        {order.deliveryDate && (
                          <div className="mt-4">
                            <h4 className={`font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Delivery Date</h4>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              {formatDate(order.deliveryDate)}
                            </p>
                          </div>
                        )}
                        
                        {order.estimatedDelivery && (
                          <div className="mt-4">
                            <h4 className={`font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Estimated Delivery</h4>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              {formatDate(order.estimatedDelivery)}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-4 flex justify-end gap-2">
                      <Button variant="outline" size="sm" className={`${
                        isDarkMode 
                          ? 'border-gray-600 text-amber-400 hover:bg-gray-700' 
                          : 'text-orange-600 border-orange-300 hover:bg-orange-50'
                      }`}>
                        Order Details <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                      {order.status === "delivered" && (
                        <Button variant="outline" size="sm" className={`${
                          isDarkMode 
                            ? 'border-gray-600 text-green-400 hover:bg-gray-700' 
                            : 'text-green-600 border-green-300 hover:bg-green-50'
                        }`}>
                          Buy Again
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}