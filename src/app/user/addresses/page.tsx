"use client";
import { useContext, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Plus, Home, Building, Trash2, Edit, CheckCircle } from "lucide-react";
import { SettingsContext } from "../../context/SettingsContext";

export default function AddressesPage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      name: "Home Address",
      address: "123 Fireworks Avenue, Celebration City, Tamil Nadu - 600001",
      phone: "+91 98765 43210",
      isDefault: true,
      icon: <Home className="w-5 h-5" />
    },
    {
      id: 2,
      type: "Work",
      name: "Office Address",
      address: "45 Business Park, Commercial Street, Chennai, Tamil Nadu - 600002",
      phone: "+91 91234 56789",
      isDefault: false,
      icon: <Building className="w-5 h-5" />
    }
  ]);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [formData, setFormData] = useState({
    type: "Home",
    name: "",
    address: "",
    phone: "",
    isDefault: false
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingAddress) {
      // Update existing address
      setAddresses(addresses.map(addr => 
        addr.id === editingAddress.id 
          ? { ...addr, ...formData, icon: formData.type === "Home" ? <Home className="w-5 h-5" /> : <Building className="w-5 h-5" /> }
          : addr
      ));
      setEditingAddress(null);
    } else {
      // Add new address
      const newAddress = {
        id: Date.now(),
        ...formData,
        icon: formData.type === "Home" ? <Home className="w-5 h-5" /> : <Building className="w-5 h-5" />,
        isDefault: formData.isDefault || false
      };
      setAddresses([...addresses, newAddress]);
    }
    
    // Reset form
    setFormData({ type: "Home", name: "", address: "", phone: "", isDefault: false });
    setShowAddForm(false);
  };

  const handleEdit = (address) => {
    setEditingAddress(address);
    setFormData({
      type: address.type,
      name: address.name,
      address: address.address,
      phone: address.phone,
      isDefault: address.isDefault
    });
    setShowAddForm(true);
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this address?")) {
      setAddresses(addresses.filter(addr => addr.id !== id));
    }
  };

  const setDefaultAddress = (id) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-20 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-gray-100'
    }`}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Link 
              href="/user" 
              className={`flex items-center transition-colors ${
                isDarkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-800'
              }`}
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Profile
            </Link>
            <h1 className={`text-2xl font-bold ml-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              My Addresses
            </h1>
          </div>
          
          <button
            onClick={() => {
              setEditingAddress(null);
              setFormData({ type: "Home", name: "", address: "", phone: "", isDefault: false });
              setShowAddForm(true);
            }}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add New Address
          </button>
        </div>

        {/* Address List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addresses.map((address) => (
            <div
              key={address.id}
              className={`rounded-xl shadow-md p-6 transition-all duration-300 ${
                address.isDefault 
                  ? `border-2 border-amber-500 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`
                  : isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    isDarkMode ? 'bg-gray-700 text-amber-400' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {address.icon}
                  </div>
                  <div>
                    <h3 className={`font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                      {address.name}
                    </h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      isDarkMode 
                        ? 'bg-gray-700 text-gray-300' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {address.type}
                    </span>
                  </div>
                </div>
                
                {address.isDefault && (
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    isDarkMode ? 'bg-amber-900/50 text-amber-400' : 'bg-amber-100 text-amber-700'
                  }`}>
                    Default
                  </span>
                )}
              </div>
              
              <div className="mb-4">
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {address.address}
                </p>
                <p className={`text-sm mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Phone: {address.phone}
                </p>
              </div>
              
              <div className="flex items-center gap-3 pt-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}">
                {!address.isDefault && (
                  <button
                    onClick={() => setDefaultAddress(address.id)}
                    className={`flex items-center gap-1 text-sm transition-colors ${
                      isDarkMode ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-700'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4" />
                    Set as Default
                  </button>
                )}
                
                <button
                  onClick={() => handleEdit(address)}
                  className={`flex items-center gap-1 text-sm transition-colors ${
                    isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                  }`}
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                
                <button
                  onClick={() => handleDelete(address.id)}
                  className={`flex items-center gap-1 text-sm transition-colors ${
                    isDarkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'
                  }`}
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {addresses.length === 0 && (
          <div className={`text-center py-12 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <MapPin className={`w-16 h-16 mx-auto mb-4 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`} />
            <h3 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
              No Addresses Yet
            </h3>
            <p className={`mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Add your first address for faster checkout
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Add New Address
            </button>
          </div>
        )}

        {/* Add/Edit Address Modal */}
        {showAddForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowAddForm(false)}></div>
            <div className={`relative w-full max-w-md rounded-xl shadow-xl p-6 ${
              isDarkMode ? 'bg-gray-800' : 'bg-white'
            }`}>
              <h2 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                {editingAddress ? 'Edit Address' : 'Add New Address'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Address Type
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    <option value="Home">Home</option>
                    <option value="Work">Work</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Address Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Home, Office, etc."
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300'
                    }`}
                  />
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Full Address
                  </label>
                  <textarea
                    name="address"
                    required
                    rows={3}
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Street address, city, state, pin code"
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300'
                    }`}
                  />
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Your phone number"
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300'
                    }`}
                  />
                </div>
                
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="isDefault"
                    name="isDefault"
                    checked={formData.isDefault}
                    onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                    className="w-4 h-4 text-amber-500 focus:ring-amber-500"
                  />
                  <label htmlFor="isDefault" className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Set as default address
                  </label>
                </div>
                
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg transition-colors"
                  >
                    {editingAddress ? 'Update Address' : 'Save Address'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingAddress(null);
                    }}
                    className={`flex-1 border rounded-lg py-2 transition-colors ${
                      isDarkMode 
                        ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}