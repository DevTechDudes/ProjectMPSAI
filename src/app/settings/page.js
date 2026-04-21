"use client";
import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, User, Bell, Shield, Palette, Save, LogOut,
  Eye, EyeOff
} from "lucide-react";
import { SettingsContext } from "../../context/SettingsContext";

export default function SettingsPage() {
  const { settings, setSettings, loadSettings } = useContext(SettingsContext);

  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [local, setLocal] = useState(null);

  // Load settings globally
  useEffect(() => {
    if (!settings) {
      loadSettings();
    } else {
      setLocal(structuredClone(settings));
    }
  }, [settings, loadSettings]);

  // Apply theme immediately when local.darkMode changes
  useEffect(() => {
    if (local) {
      if (local.darkMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, [local?.darkMode]);

  // Restore saved theme when component unmounts (in case user doesn't save)
  useEffect(() => {
    return () => {
      if (settings) {
        if (settings.darkMode) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
    };
  }, [settings]);

  // Update nested setting helper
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
      alert("Settings saved successfully!");
    }, 800);
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      alert("Logged out successfully!");
    }
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  // Check if settings or local is null before rendering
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pt-20 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Link href="/" className="text-amber-600 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300 flex items-center">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-2xl font-bold text-gray-800 ml-4 dark:text-white">Settings</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          {/* <Link href="/user">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group dark:bg-gray-800">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-200 transition-colors dark:bg-amber-900/50 dark:group-hover:bg-amber-900">
                <User className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 dark:text-white">Profile</h3>
              <p className="text-gray-500 text-sm dark:text-gray-400">Manage your personal information, view your profile, and update your details.</p>
              <div className="mt-4 text-amber-600 dark:text-amber-400 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Go to Profile <span className="text-lg">→</span>
              </div>
            </div>
          </Link> */}

          {/* Notifications Card */}
          <Link href="/settings/notification">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group dark:bg-gray-800">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-200 transition-colors dark:bg-amber-900/50 dark:group-hover:bg-amber-900">
                <Bell className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 dark:text-white">Notifications</h3>
              <p className="text-gray-500 text-sm dark:text-gray-400">Choose which notifications you want to receive and how you receive them.</p>
              <div className="mt-4 text-amber-600 dark:text-amber-400 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Configure Notifications <span className="text-lg">→</span>
              </div>
            </div>
          </Link>

          {/* Security Card */}
          <Link href="/settings/security">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group dark:bg-gray-800">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-200 transition-colors dark:bg-amber-900/50 dark:group-hover:bg-amber-900">
                <Shield className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 dark:text-white">Security</h3>
              <p className="text-gray-500 text-sm dark:text-gray-400">Update your password, enable two-factor authentication, and manage security.</p>
              <div className="mt-4 text-amber-600 dark:text-amber-400 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Manage Security <span className="text-lg">→</span>
              </div>
            </div>
          </Link>

          {/* Appearance Card */}
          <Link href="/settings/appearance">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group dark:bg-gray-800">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-200 transition-colors dark:bg-amber-900/50 dark:group-hover:bg-amber-900">
                <Palette className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 dark:text-white">Appearance</h3>
              <p className="text-gray-500 text-sm dark:text-gray-400">Customize your theme, choose light or dark mode, and select your language.</p>
              <div className="mt-4 text-amber-600 dark:text-amber-400 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Customize Appearance <span className="text-lg">→</span>
              </div>
            </div>
          </Link>

          {/* Logout Card */}
          <button
            onClick={handleLogout}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300 text-left group dark:bg-gray-800"
          >
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-200 transition-colors dark:bg-red-900/50 dark:group-hover:bg-red-900">
              <LogOut className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 dark:text-white">Logout</h3>
            <p className="text-gray-500 text-sm dark:text-gray-400">Sign out of your account securely.</p>
            <div className="mt-4 text-red-600 dark:text-red-400 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
              Sign Out <span className="text-lg">→</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}