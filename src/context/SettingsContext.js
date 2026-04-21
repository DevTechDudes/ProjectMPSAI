"use client";
import React, { createContext, useState, useCallback, useEffect } from "react";

export const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(null);

  const loadSettings = useCallback(async () => {
    const data = {
      darkMode: false,
      language: "English",
      notifications: {
        email: true,
        promotional: false,
        orderUpdates: true,
        stockAlerts: true,
      },
      profile: {
        name: "Premium Member",
        email: "premium@luxfireworks.com",
        phone: "+91 98765 43210",
        address: "123 Firework Lane, Celebration City",
      },
      security: {
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
        twoFactor: false,
      },
    };

    setSettings(data);
  }, []);

  // ✅ Apply dark mode globally when settings change
  useEffect(() => {
    if (!settings) return;
    if (settings.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [settings?.darkMode]);

  return (
    <SettingsContext.Provider value={{ settings, setSettings, loadSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};
