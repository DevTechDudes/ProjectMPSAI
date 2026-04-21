'use client';
import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, Sparkles, MessageCircle, User, AlertCircle } from "lucide-react";
import { SettingsContext } from "../../context/SettingsContext";

export default function ContactPage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-20 ${
      isDarkMode ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-b from-amber-50 via-white to-amber-50'
    }`}>
      {/* Header Section */}
      <section className={`relative py-16 px-6 md:px-16 rounded-b-3xl shadow-lg overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-gray-800 to-gray-700' 
          : 'bg-gradient-to-r from-amber-900 to-amber-700'
      } text-white`}>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-3"
          >
            <MessageCircle className="w-10 h-10 text-amber-300" />
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`text-lg md:text-xl max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-amber-100'}`}
          >
            Have questions about our premium fireworks? Our experts are here to help you create unforgettable celebrations.
          </motion.p>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-4 right-10 w-4 h-4 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
        <div className="absolute bottom-8 left-12 w-3 h-3 bg-amber-300 rounded-full animate-pulse"></div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${
                isDarkMode ? 'text-amber-400' : 'text-amber-900'
              }`}>
                <Sparkles className="w-6 h-6 text-amber-500" />
                Contact Information
              </h2>
              <p className={`mb-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Reach out to our firework experts for personalized recommendations, bulk orders, or any questions about our premium products.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full flex-shrink-0 ${
                  isDarkMode ? 'bg-gray-700' : 'bg-amber-100'
                }`}>
                  <Phone className={`w-6 h-6 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />
                </div>
                <div>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Phone Number</h3>
                  <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>+91 98765 43210</p>
                  <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>+91 91234 56789</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full flex-shrink-0 ${
                  isDarkMode ? 'bg-gray-700' : 'bg-amber-100'
                }`}>
                  <Mail className={`w-6 h-6 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />
                </div>
                <div>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Email Address</h3>
                  <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>info@luxfireworks.com</p>
                  <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>support@luxfireworks.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full flex-shrink-0 ${
                  isDarkMode ? 'bg-gray-700' : 'bg-amber-100'
                }`}>
                  <MapPin className={`w-6 h-6 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />
                </div>
                <div>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Store Address</h3>
                  <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                    123 Fireworks Avenue<br />
                    Celebration City, Tamil Nadu<br />
                    India - 600001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full flex-shrink-0 ${
                  isDarkMode ? 'bg-gray-700' : 'bg-amber-100'
                }`}>
                  <Clock className={`w-6 h-6 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />
                </div>
                <div>
                  <h3 className={`font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Business Hours</h3>
                  <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Monday - Saturday: 9:00 AM - 9:00 PM</p>
                  <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Sunday: 10:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className={`border rounded-xl p-6 mt-8 ${
              isDarkMode 
                ? 'bg-gray-800 border-gray-700' 
                : 'bg-amber-50 border-amber-200'
            }`}>
              <h3 className={`font-bold mb-2 flex items-center gap-2 ${
                isDarkMode ? 'text-amber-400' : 'text-amber-800'
              }`}>
                <AlertCircle className="w-5 h-5" />
                Emergency Contact
              </h3>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-amber-700'}`}>
                For urgent bulk orders or festival season inquiries, contact our manager directly at <strong className={isDarkMode ? 'text-amber-400' : ''}>+91 90000 00000</strong>
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className={`rounded-2xl shadow-lg p-8 border ${
              isDarkMode 
                ? 'bg-gray-800 border-gray-700' 
                : 'bg-white border-amber-100'
            }`}
          >
            <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-amber-400' : 'text-amber-900'}`}>
              Send us a Message
            </h2>
            
            {submitStatus === "success" && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
                Thank you for your message! We&apos;ll get back to you within 24 hours.
              </div>
            )}
            
            {submitStatus === "error" && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                Something went wrong. Please try again or contact us directly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Full Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900'
                      }`}
                      placeholder="Your full name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Phone Number *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900'
                      }`}
                      placeholder="Your phone number"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="email" className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Email Address *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={`pl-10 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                    placeholder="Your email address"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                >
                  <option value="">Select a subject</option>
                  <option value="product-inquiry">Product Inquiry</option>
                  <option value="bulk-order">Bulk Order</option>
                  <option value="custom-package">Custom Package</option>
                  <option value="delivery">Delivery Question</option>
                  <option value="safety">Safety Information</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className={`text-3xl font-bold text-center mb-12 ${isDarkMode ? 'text-amber-400' : 'text-amber-900'}`}>
          Frequently Asked Questions
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              question: "Do you offer bulk discounts?",
              answer: "Yes, we offer special pricing for bulk orders and wedding/event packages. Contact us for a custom quote."
            },
            {
              question: "What are your delivery options?",
              answer: "We offer safe and discreet delivery across India. Delivery times vary based on location and order size."
            },
            {
              question: "Are your products safe to use?",
              answer: "All our products meet safety standards and come with usage instructions. We prioritize customer safety."
            },
            {
              question: "Can I customize a fireworks package?",
              answer: "Absolutely! We specialize in creating custom packages for weddings, festivals, and special events."
            }
          ].map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className={`p-6 rounded-xl shadow-md border ${
                isDarkMode 
                  ? 'bg-gray-800 border-gray-700' 
                  : 'bg-white border-amber-100'
              }`}
            >
              <h3 className={`font-semibold mb-2 ${isDarkMode ? 'text-amber-400' : 'text-amber-800'}`}>{faq.question}</h3>
              <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}