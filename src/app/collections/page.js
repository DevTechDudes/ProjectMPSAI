"use client";
import { useContext } from "react";
import { motion } from "framer-motion";
import { Sparkles, Star, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SettingsContext } from "../../context/SettingsContext";

// category + sub items
const categories = [
  {
    name: "Rockets",
    slug: "rockets",
    icon: <Sparkles className="w-6 h-6 text-amber-400" />,
    image: "/Products/Rockets.jpg",
    count: 12,
    items: ["Skyshot Rocket", "Thunder Rocket", "Whistling Rocket"],
  },
  {
    name: "Sky Crackers",
    slug: "sky-crackers",
    icon: <Zap className="w-6 h-6 text-amber-400" />,
    image: "/Products/skycrackers.jpg",
    count: 8,
    items: ["2\" Sky Shot", "Aerial Bomb", "Color Burst"],
  },
  {
    name: "100 Wala",
    slug: "100-wala",
    icon: <Star className="w-6 h-6 text-amber-400" />,
    image: "/Products/100wala.jpg",
    count: 6,
    items: ["100 Wala Classic", "100 Wala Deluxe"],
  },
  {
    name: "Big Crackers",
    slug: "big-crackers",
    icon: <Sparkles className="w-6 h-6 text-amber-400" />,
    image: "/Products/bigcrackers.jpg",
    count: 5,
    items: ["1000 Wala", "5000 Wala"],
  },
  {
    name: "Sparklers",
    slug: "sparklers",
    icon: <Zap className="w-6 h-6 text-amber-400" />,
    image: "/Products/sparklers.jpg",
    count: 10,
    items: ["Gold Sparkler", "Green Sparkler", "Magic Sparkler"],
  },
];

export default function CategoriesPage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-16 md:px-16 ${
      isDarkMode 
        ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-b from-amber-50 via-white to-amber-50'
    }`}>
      {/* Banner */}
      <section className={`relative py-16 px-6 md:px-16 rounded-b-3xl shadow-lg overflow-hidden mt-4 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-gray-800 to-gray-700' 
          : 'bg-gradient-to-r from-amber-900 to-amber-700'
      } text-white`}>
        <div className="relative z-10 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-amber-300" /> Premium Collections
          </h1>
          <p className={`text-lg md:text-xl ${isDarkMode ? 'text-gray-300' : 'text-amber-100'}`}>
            Explore our exclusive range of fireworks, handpicked for premium
            celebrations.
          </p>
        </div>
        {/* subtle hero art */}
        <Image
          src="/Products/sparklers.jpg"
          alt="Fireworks"
          width={800}
          height={300}
          className="absolute right-0 bottom-0 opacity-30"
        />
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto py-12 px-6 md:px-12">
        <h2 className={`text-3xl font-bold text-center mb-10 ${
          isDarkMode ? 'text-amber-400' : 'text-amber-900'
        }`}>
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <Link key={cat.name} href={`/categories/${cat.slug}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer ${
                  isDarkMode ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  width={400}
                  height={300}
                  className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 transition-all"></div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-2xl font-semibold flex items-center gap-2">
                    {cat.icon} {cat.name}
                  </h3>
                  {/* show items list on hover */}
                  <ul className="text-sm mt-2 space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-amber-300 rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Glowing Badge */}
                <span className="absolute top-4 right-4 bg-amber-500 text-white text-sm px-3 py-1 rounded-full shadow-md shadow-amber-200 animate-pulse">
                  {cat.count} items
                </span>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-4xl mx-auto py-16 px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`rounded-2xl shadow-lg p-10 ${
            isDarkMode 
              ? 'bg-gradient-to-r from-gray-800 to-gray-700' 
              : 'bg-gradient-to-r from-amber-600 to-amber-500'
          } text-white`}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Can’t decide? We’ve got you covered 🎉
          </h3>
          <p className={`mb-6 ${isDarkMode ? 'text-gray-300' : 'text-amber-100'}`}>
            Browse through our handpicked premium bundles crafted for
            unforgettable celebrations.
          </p>
          <Link
            href="/contact"
            className={`px-6 py-3 rounded-full font-semibold shadow-md hover:scale-105 active:scale-95 transition-all ${
              isDarkMode 
                ? 'bg-amber-500 text-white hover:bg-amber-600' 
                : 'bg-white text-amber-700 hover:bg-amber-50'
            }`}
          >
            Contact Our Experts
          </Link>
        </motion.div>
      </section>
    </div>
  );
}