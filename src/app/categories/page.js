"use client";
import { useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import { categories } from "../../lib/data/categories";
import { SettingsContext } from "../../context/SettingsContext";

export default function CategoriesPage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-20 p-8 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-gray-50 to-gray-100'
    }`}>
      <h1 className={`text-4xl font-bold text-center mb-10 ${
        isDarkMode ? 'text-white' : 'text-gray-800'
      }`}>
        Explore Our Categories
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/categories/${cat.id}`}
            className={`group block rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border ${
              isDarkMode 
                ? 'bg-gray-800 border-gray-700 hover:border-amber-600' 
                : 'bg-white border-gray-200 hover:border-amber-300'
            }`}
          >
            <div className="relative w-full h-48">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 text-center">
              <h2 className={`text-xl font-semibold ${
                isDarkMode ? 'text-gray-200' : 'text-gray-800'
              }`}>
                {cat.name}
              </h2>
              <p className={`text-sm ${
                isDarkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {cat.subItems?.length || 0} items
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}