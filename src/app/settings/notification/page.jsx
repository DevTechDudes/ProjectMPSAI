"use client";
import { useContext, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Bell, Save, Mail, ShoppingBag, Tag, RefreshCw } from "lucide-react";
import { SettingsContext } from "../../../context/SettingsContext";

export default function NotificationsSettingsPage() {
  const { settings, setSettings, loadSettings } = useContext(SettingsContext);
  const [local, setLocal] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!settings) {
      loadSettings();
    } else {
      setLocal(structuredClone(settings));
    }
  }, [settings, loadSettings]);

  const updateSetting = (path, value) => {
    setLocal((prev) => {
      if (!prev) return prev;
      const updated = structuredClone(prev);
      const keys = path.split(".");
      let ref = updated;
      while (keys.length > 1) ref = ref[keys.shift()];
      ref[keys[0]] = value;
      return updated;
    });
  };

  const handleSave = () => {
    if (!local) return;
    setIsSaving(true);
    setTimeout(() => {
      setSettings(local);
      localStorage.setItem("userSettings", JSON.stringify(local));
      setIsSaving(false);
      alert("Notification settings saved successfully!");
    }, 800);
  };

  const handleReset = () => {
    if (confirm("Reset all notification settings to default?")) {
      const defaultNotifications = {
        email: true,
        promotional: false,
        orderUpdates: true,
        stockAlerts: true
      };
      updateSetting("notifications", defaultNotifications);
    }
  };

  if (!local || !settings) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pt-20 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Loading settings...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const notificationOptions = [
    {
      key: "email",
      icon: Mail,
      title: "Email Notifications",
      description: "Receive important account notifications via email",
      color: "blue"
    },
    {
      key: "orderUpdates",
      icon: ShoppingBag,
      title: "Order Updates",
      description: "Get notified about your order status, shipping, and delivery",
      color: "green"
    },
    {
      key: "promotional",
      icon: Tag,
      title: "Promotional Offers",
      description: "Receive exclusive offers, discounts, and special promotions",
      color: "purple"
    },
    {
      key: "stockAlerts",
      icon: RefreshCw,
      title: "Stock Alerts",
      description: "Get notified when products are back in stock",
      color: "orange"
    }
  ];

  const getColorClasses = (color) => {
    switch(color) {
      case "blue":
        return { bg: "bg-blue-100 dark:bg-blue-900/30", icon: "text-blue-600 dark:text-blue-400" };
      case "green":
        return { bg: "bg-green-100 dark:bg-green-900/30", icon: "text-green-600 dark:text-green-400" };
      case "purple":
        return { bg: "bg-purple-100 dark:bg-purple-900/30", icon: "text-purple-600 dark:text-purple-400" };
      case "orange":
        return { bg: "bg-orange-100 dark:bg-orange-900/30", icon: "text-orange-600 dark:text-orange-400" };
      default:
        return { bg: "bg-amber-100 dark:bg-amber-900/30", icon: "text-amber-600 dark:text-amber-400" };
    }
  };

  const enabledCount = Object.values(local.notifications).filter(v => v === true).length;
  const totalCount = Object.keys(local.notifications).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pt-20 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-center">
            <Link 
              href="/settings" 
              className="text-amber-600 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300 flex items-center"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Settings
            </Link>
            <h1 className="text-2xl font-bold text-gray-800 ml-4 dark:text-white">Notification Settings</h1>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Reset to Default
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-6 mb-8 text-white">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <Bell className="w-8 h-8 mb-2 opacity-80" />
              <h2 className="text-lg font-semibold">Notification Preferences</h2>
              <p className="text-amber-100 text-sm mt-1">
                Choose how you want to receive updates from LuxFireworks
              </p>
            </div>
            <div className="text-center bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <div className="text-2xl font-bold">{enabledCount}/{totalCount}</div>
              <div className="text-xs opacity-80">Notifications Enabled</div>
            </div>
          </div>
        </div>

        {/* Notification Options */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden dark:bg-gray-800">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Notification Channels</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Configure which notifications you want to receive
            </p>
          </div>
          
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {notificationOptions.map((option) => {
              const Icon = option.icon;
              const colors = getColorClasses(option.color);
              const isEnabled = local.notifications[option.key] || false;
              
              return (
                <div key={option.key} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${colors.bg}`}>
                        <Icon className={`w-5 h-5 ${colors.icon}`} />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800 dark:text-white">{option.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{option.description}</p>
                        
                        {/* Additional info for specific notification types */}
                        {option.key === "email" && (
                          <div className="mt-2 text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            <span>Sent to: rajinikanth@luxfireworks.com</span>
                          </div>
                        )}
                        
                        {option.key === "orderUpdates" && (
                          <div className="mt-2 text-xs text-green-600 dark:text-green-400">
                            Includes: Order confirmation, shipping updates, delivery status
                          </div>
                        )}
                        
                        {option.key === "promotional" && (
                          <div className="mt-2 text-xs text-purple-600 dark:text-purple-400">
                            Includes: Festive offers, flash sales, exclusive discounts
                          </div>
                        )}
                        
                        {option.key === "stockAlerts" && (
                          <div className="mt-2 text-xs text-orange-600 dark:text-orange-400">
                            Get notified when your favorite items are back in stock
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isEnabled}
                        onChange={(e) => updateSetting(`notifications.${option.key}`, e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500 dark:bg-gray-600 dark:peer-checked:bg-amber-500"></div>
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery Schedule */}
        <div className="bg-white rounded-xl shadow-md p-6 mt-6 dark:bg-gray-800">
          <h3 className="font-medium text-gray-800 mb-4 dark:text-white flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-500" />
            Notification Delivery
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 border border-gray-200 rounded-lg dark:border-gray-700">
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Best Time to Notify</div>
              <select className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <option>Anytime</option>
                <option>Morning (8 AM - 12 PM)</option>
                <option>Afternoon (12 PM - 5 PM)</option>
                <option>Evening (5 PM - 9 PM)</option>
              </select>
            </div>
            
            <div className="p-3 border border-gray-200 rounded-lg dark:border-gray-700">
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Notification Frequency</div>
              <select className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <option>Instant (as they happen)</option>
                <option>Daily Digest</option>
                <option>Weekly Digest</option>
              </select>
            </div>
          </div>
          
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
            Note: Order updates and important account notifications will always be sent instantly regardless of these preferences.
          </p>
        </div>

        {/* In-App Notification Preview */}
        <div className="mt-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3 dark:text-gray-300">Preview Example</h3>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 dark:bg-gray-800 dark:border-gray-700">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center dark:bg-amber-900/30">
                <Bell className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-gray-800 dark:text-white">Order Update</h4>
                  <span className="text-xs text-gray-400">Just now</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Your order #LUX-1234 has been shipped and is on its way!
                </p>
                <div className="mt-2 flex gap-2">
                  <button className="text-xs text-amber-600 hover:text-amber-700 dark:text-amber-400">
                    Track Order
                  </button>
                  <button className="text-xs text-gray-500 hover:text-gray-600 dark:text-gray-400">
                    Mark as Read
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}