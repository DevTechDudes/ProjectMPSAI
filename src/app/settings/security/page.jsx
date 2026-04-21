"use client";
import { useContext, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Shield, Save, Eye, EyeOff, Lock, Smartphone, AlertTriangle, CheckCircle, Clock, Fingerprint } from "lucide-react";
import { SettingsContext } from "../../../context/SettingsContext";

export default function SecuritySettingsPage() {
  const { settings, setSettings, loadSettings } = useContext(SettingsContext);
  const [local, setLocal] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordMatch, setPasswordMatch] = useState(true);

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
    
    // Validate passwords match if both are entered
    if (local.security.newPassword && local.security.confirmPassword) {
      if (local.security.newPassword !== local.security.confirmPassword) {
        setPasswordMatch(false);
        alert("New passwords do not match!");
        return;
      }
    }
    
    setIsSaving(true);
    setTimeout(() => {
      setSettings(local);
      localStorage.setItem("userSettings", JSON.stringify(local));
      setIsSaving(false);
      alert("Security settings saved successfully!");
    }, 800);
  };

  const handleReset = () => {
    if (confirm("Reset all security settings to default?")) {
      const defaultSecurity = {
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
        twoFactor: false
      };
      updateSetting("security", defaultSecurity);
      setPasswordMatch(true);
    }
  };

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    setPasswordStrength(strength);
  };

  const handleNewPasswordChange = (value) => {
    updateSetting("security.newPassword", value);
    checkPasswordStrength(value);
    if (local?.security.confirmPassword) {
      setPasswordMatch(value === local.security.confirmPassword);
    }
  };

  const handleConfirmPasswordChange = (value) => {
    updateSetting("security.confirmPassword", value);
    setPasswordMatch(value === local.security.newPassword);
  };

  const getStrengthText = () => {
    switch(passwordStrength) {
      case 0: return { text: "Very Weak", color: "text-red-500" };
      case 1: return { text: "Weak", color: "text-orange-500" };
      case 2: return { text: "Medium", color: "text-yellow-500" };
      case 3: return { text: "Strong", color: "text-green-500" };
      case 4: return { text: "Very Strong", color: "text-green-600" };
      default: return { text: "No Password", color: "text-gray-500" };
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

  const strengthInfo = getStrengthText();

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
            <h1 className="text-2xl font-bold text-gray-800 ml-4 dark:text-white">Security Settings</h1>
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

        {/* Security Score Card */}
        <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-6 mb-8 text-white">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <Shield className="w-8 h-8 mb-2 opacity-80" />
              <h2 className="text-lg font-semibold">Security Score</h2>
              <p className="text-green-100 text-sm mt-1">
                Your account security status
              </p>
            </div>
            <div className="text-center bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-3xl font-bold">
                {local.security.twoFactor ? "85" : "65"}%
              </div>
              <div className="text-xs opacity-80">Security Level</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="bg-white rounded-full h-2 transition-all duration-500"
                style={{ width: `${local.security.twoFactor ? 85 : 65}%` }}
              ></div>
            </div>
            <p className="text-xs text-green-100 mt-2">
              {local.security.twoFactor 
                ? "Great! Your account has strong security measures in place." 
                : "Enable 2FA to increase your security score to 85%"}
            </p>
          </div>
        </div>

        {/* Change Password Section */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6 dark:bg-gray-800">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg dark:bg-amber-900/30">
                <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Change Password</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Update your password to keep your account secure
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={local.security.currentPassword || ""}
                  onChange={(e) => updateSetting("security.currentPassword", e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 pr-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="Enter your current password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={local.security.newPassword || ""}
                  onChange={(e) => handleNewPasswordChange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 pr-10 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showNewPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              {local.security.newPassword && (
                <div className="mt-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          passwordStrength >= 3 ? 'bg-green-500' : 
                          passwordStrength >= 2 ? 'bg-yellow-500' : 
                          passwordStrength >= 1 ? 'bg-orange-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${(passwordStrength / 4) * 100}%` }}
                      ></div>
                    </div>
                    <span className={`text-xs font-medium ${strengthInfo.color}`}>
                      {strengthInfo.text}
                    </span>
                  </div>
                  <ul className="text-xs text-gray-500 mt-2 space-y-1 dark:text-gray-400">
                    <li className={local.security.newPassword.length >= 8 ? "text-green-600" : ""}>
                      • At least 8 characters
                    </li>
                    <li className={/[a-z]/.test(local.security.newPassword) && /[A-Z]/.test(local.security.newPassword) ? "text-green-600" : ""}>
                      • Uppercase and lowercase letters
                    </li>
                    <li className={/[0-9]/.test(local.security.newPassword) ? "text-green-600" : ""}>
                      • At least one number
                    </li>
                    <li className={/[^a-zA-Z0-9]/.test(local.security.newPassword) ? "text-green-600" : ""}>
                      • At least one special character
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={local.security.confirmPassword || ""}
                  onChange={(e) => handleConfirmPasswordChange(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 pr-10 dark:bg-gray-700 dark:text-white ${
                    !passwordMatch && local.security.confirmPassword 
                      ? 'border-red-500' 
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="Confirm new password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              {!passwordMatch && local.security.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">Passwords do not match!</p>
              )}
              {passwordMatch && local.security.confirmPassword && local.security.newPassword && (
                <p className="text-green-600 text-xs mt-1 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Passwords match!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Two-Factor Authentication Section */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6 dark:bg-gray-800">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg dark:bg-blue-900/30">
                <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Two-Factor Authentication</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Add an extra layer of security to your account
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg dark:bg-gray-700/50">
              <div>
                <h3 className="font-medium text-gray-800 dark:text-white">Enable 2FA</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Protect your account with an additional verification step
                </p>
                {local.security.twoFactor && (
                  <div className="mt-2 flex items-center gap-1 text-green-600 dark:text-green-400 text-xs">
                    <CheckCircle className="w-3 h-3" />
                    <span>Two-factor authentication is enabled</span>
                  </div>
                )}
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={local.security.twoFactor || false}
                  onChange={(e) => updateSetting("security.twoFactor", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500 dark:bg-gray-600 dark:peer-checked:bg-amber-500"></div>
              </label>
            </div>

            {local.security.twoFactor && (
              <div className="mt-4 p-4 border border-blue-200 rounded-lg bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800">
                <div className="flex items-start gap-3">
                  <Fingerprint className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-800 dark:text-blue-300">2FA Setup Complete</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
                      Your account is protected with two-factor authentication. 
                      You'll be asked for a verification code when logging in from new devices.
                    </p>
                    <button className="mt-3 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium">
                      Configure 2FA Settings →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Session Management */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden dark:bg-gray-800">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg dark:bg-purple-900/30">
                <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Active Sessions</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Manage devices where you're logged in
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center dark:bg-green-900/30">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 dark:text-white">Chrome on Windows</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Current session • Last active: Now</p>
                  </div>
                </div>
                <span className="text-xs text-green-600 dark:text-green-400">Active</span>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center dark:bg-gray-700">
                    <Smartphone className="w-4 h-4 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 dark:text-white">Safari on iPhone</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Last active: 2 days ago</p>
                  </div>
                </div>
                <button className="text-red-500 hover:text-red-600 text-sm">Remove</button>
              </div>
            </div>
            
            <button className="mt-4 text-sm text-amber-600 hover:text-amber-700 dark:text-amber-400 font-medium">
              Log out of all other devices
            </button>
          </div>
        </div>

        {/* Recent Security Activity */}
        <div className="mt-6 bg-white rounded-xl shadow-md p-6 dark:bg-gray-800">
          <h3 className="font-medium text-gray-800 mb-4 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Recent Security Activity
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="text-gray-700 dark:text-gray-300">Login from new device</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Chrome on Windows - Today, 10:30 AM</p>
              </div>
              <span className="text-green-600 dark:text-green-400 text-xs">Successful</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="text-gray-700 dark:text-gray-300">Password changed</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Last week, 3:15 PM</p>
              </div>
              <span className="text-green-600 dark:text-green-400 text-xs">Successful</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="text-gray-700 dark:text-gray-300">Failed login attempt</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">2 weeks ago, 8:45 PM</p>
              </div>
              <span className="text-red-600 dark:text-red-400 text-xs">Failed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}