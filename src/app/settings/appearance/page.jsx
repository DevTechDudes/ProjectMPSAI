"use client";
import { useContext, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Palette, Save, Sun, Moon, Monitor, Globe, Type, Eye, Layout, Sparkles } from "lucide-react";
import { SettingsContext } from "../../../context/SettingsContext";

export default function AppearanceSettingsPage() {
  const { settings, setSettings, loadSettings } = useContext(SettingsContext);
  const [local, setLocal] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [previewTheme, setPreviewTheme] = useState("light");

  useEffect(() => {
    if (!settings) {
      loadSettings();
    } else {
      setLocal(structuredClone(settings));
      setPreviewTheme(settings.darkMode ? "dark" : "light");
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
    
    // Update preview theme when dark mode changes
    if (path === "darkMode") {
      setPreviewTheme(value ? "dark" : "light");
    }
  };

  const handleSave = () => {
    if (!local) return;
    setIsSaving(true);
    setTimeout(() => {
      setSettings(local);
      localStorage.setItem("userSettings", JSON.stringify(local));
      setIsSaving(false);
      alert("Appearance settings saved successfully!");
    }, 800);
  };

  const handleReset = () => {
    if (confirm("Reset all appearance settings to default?")) {
      updateSetting("darkMode", false);
      updateSetting("language", "English");
      setPreviewTheme("light");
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

  const themes = [
    { id: "light", name: "Light Mode", icon: Sun, description: "Bright and clean interface", color: "bg-amber-50", textColor: "text-amber-800" },
    { id: "dark", name: "Dark Mode", icon: Moon, description: "Easy on the eyes in low light", color: "bg-gray-800", textColor: "text-white" },
    { id: "system", name: "System Default", icon: Monitor, description: "Follow your device settings", color: "bg-blue-50", textColor: "text-blue-800" }
  ];

  const languages = [
    { code: "en", name: "English", nativeName: "English", flag: "🇬🇧" },
    { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳" },
    { code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳" },
    { code: "te", name: "Telugu", nativeName: "తెలుగు", flag: "🇮🇳" },
    { code: "ml", name: "Malayalam", nativeName: "മലയാളം", flag: "🇮🇳" },
    { code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇮🇳" }
  ];

  const fontSizes = [
    { value: "small", name: "Small", size: "14px", preview: "Aa" },
    { value: "medium", name: "Medium", size: "16px", preview: "Aa" },
    { value: "large", name: "Large", size: "18px", preview: "Aa" },
    { value: "xlarge", name: "Extra Large", size: "20px", preview: "Aa" }
  ];

  const colorSchemes = [
    { id: "amber", name: "Amber", color: "bg-amber-500", ringColor: "ring-amber-500" },
    { id: "orange", name: "Orange", color: "bg-orange-500", ringColor: "ring-orange-500" },
    { id: "red", name: "Red", color: "bg-red-500", ringColor: "ring-red-500" },
    { id: "purple", name: "Purple", color: "bg-purple-500", ringColor: "ring-purple-500" },
    { id: "blue", name: "Blue", color: "bg-blue-500", ringColor: "ring-blue-500" },
    { id: "green", name: "Green", color: "bg-green-500", ringColor: "ring-green-500" }
  ];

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
            <h1 className="text-2xl font-bold text-gray-800 ml-4 dark:text-white">Appearance Settings</h1>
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

        {/* Theme Preview Card */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-6 mb-8 text-white">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <Palette className="w-8 h-8 mb-2 opacity-80" />
              <h2 className="text-lg font-semibold">Theme Preview</h2>
              <p className="text-amber-100 text-sm mt-1">
                See how your changes look in real-time
              </p>
            </div>
            <div className={`p-4 rounded-lg transition-all duration-300 ${
              previewTheme === "dark" ? "bg-gray-800 text-white" : "bg-white text-gray-800"
            } shadow-lg`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  previewTheme === "dark" ? "bg-amber-500" : "bg-amber-500"
                }`}>
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium">LuxFireworks</p>
                  <p className="text-xs opacity-75">Premium Fireworks</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Theme Selection */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6 dark:bg-gray-800">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg dark:bg-purple-900/30">
                <Layout className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Theme</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Choose your preferred visual theme
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {themes.map((theme) => {
                const Icon = theme.icon;
                const isSelected = (theme.id === "dark" && local.darkMode) || 
                                  (theme.id === "light" && !local.darkMode);
                
                return (
                  <button
                    key={theme.id}
                    onClick={() => updateSetting("darkMode", theme.id === "dark")}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      isSelected 
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20' 
                        : 'border-gray-200 hover:border-amber-300 dark:border-gray-700 dark:hover:border-amber-600'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-lg ${theme.color} flex items-center justify-center mb-3`}>
                      <Icon className={`w-6 h-6 ${theme.textColor}`} />
                    </div>
                    <h3 className="font-medium text-gray-800 dark:text-white">{theme.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{theme.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Color Scheme */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6 dark:bg-gray-800">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-pink-100 rounded-lg dark:bg-pink-900/30">
                <Eye className="w-5 h-5 text-pink-600 dark:text-pink-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Color Scheme</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Choose your accent color (Coming Soon)
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {colorSchemes.map((color) => (
                <button
                  key={color.id}
                  className={`w-full aspect-square rounded-lg ${color.color} ring-2 ring-offset-2 transition-all ${
                    color.id === "amber" ? 'ring-amber-500 ring-offset-2' : 'ring-transparent hover:ring-gray-300'
                  }`}
                  title={color.name}
                  disabled
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 text-center">
              More color options coming in future updates
            </p>
          </div>
        </div>

        {/* Language Preferences */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6 dark:bg-gray-800">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg dark:bg-green-900/30">
                <Globe className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Language</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Select your preferred language
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => updateSetting("language", lang.name)}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                    local.language === lang.name
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20'
                      : 'border-gray-200 hover:border-amber-300 dark:border-gray-700 dark:hover:border-amber-600'
                  }`}
                >
                  <span className="text-2xl">{lang.flag}</span>
                  <div className="text-left">
                    <p className={`font-medium ${
                      local.language === lang.name 
                        ? 'text-amber-700 dark:text-amber-400' 
                        : 'text-gray-700 dark:text-gray-300'
                    }`}>
                      {lang.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{lang.nativeName}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Font Size */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6 dark:bg-gray-800">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-lg dark:bg-indigo-900/30">
                <Type className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Font Size</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Adjust text size for better readability (Coming Soon)
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex items-center justify-between gap-4">
              {fontSizes.map((size) => (
                <button
                  key={size.value}
                  className={`flex-1 py-3 rounded-lg border transition-all ${
                    size.value === "medium"
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20'
                      : 'border-gray-200 dark:border-gray-700 opacity-50'
                  }`}
                  disabled
                >
                  <span className="text-gray-700 dark:text-gray-300" style={{ fontSize: size.size }}>
                    {size.preview}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{size.name}</p>
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 text-center">
              Font size customization coming in future updates
            </p>
          </div>
        </div>

        {/* Live Preview Section */}
        <div className="bg-white rounded-xl shadow-md p-6 dark:bg-gray-800">
          <h3 className="font-medium text-gray-800 mb-4 dark:text-white flex items-center gap-2">
            <Layout className="w-5 h-5 text-amber-500" />
            Live Preview
          </h3>
          
          <div className={`p-6 rounded-lg transition-all duration-300 ${
            local.darkMode ? 'bg-gray-800 text-white' : 'bg-amber-50 text-amber-900'
          }`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                local.darkMode ? 'bg-amber-500' : 'bg-amber-500'
              }`}>
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-lg">LuxFireworks</p>
                <p className="text-sm opacity-75">Premium Fireworks for Celebrations</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className={`h-2 w-full rounded-full ${local.darkMode ? 'bg-gray-700' : 'bg-amber-200'}`}></div>
              <div className={`h-2 w-3/4 rounded-full ${local.darkMode ? 'bg-gray-700' : 'bg-amber-200'}`}></div>
              <div className={`h-2 w-1/2 rounded-full ${local.darkMode ? 'bg-gray-700' : 'bg-amber-200'}`}></div>
            </div>
            
            <div className="mt-4 flex gap-2">
              <div className={`w-16 h-8 rounded-lg ${local.darkMode ? 'bg-gray-700' : 'bg-amber-200'}`}></div>
              <div className={`w-16 h-8 rounded-lg ${local.darkMode ? 'bg-gray-700' : 'bg-amber-200'}`}></div>
              <div className={`w-16 h-8 rounded-lg ${local.darkMode ? 'bg-gray-700' : 'bg-amber-200'}`}></div>
            </div>
          </div>
          
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 text-center">
            This is a preview of how your theme will look. Changes apply immediately after saving.
          </p>
        </div>
      </div>
    </div>
  );
}