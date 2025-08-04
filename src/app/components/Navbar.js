'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Home, User, ShoppingCart, CreditCard, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50">
      {/* Top Navbar */}
      <nav className="bg-gradient-to-r from-black via-red-900 to-yellow-700 text-white px-4 sm:px-6 py-4 sm:py-6 shadow-lg">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Logo"
              width={60}
              height={60}
              className="rounded-full border-2 border-yellow-400 shadow-md"
            />
            <span className="text-lg sm:text-2xl font-extrabold tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-orange-500 to-red-500 animate-pulse">
              MPSAI FireCracker
            </span>
          </div>

          {/* Mobile Menu Button */}
          <div className="sm:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              <Menu size={28} className="text-yellow-400" />
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden sm:flex items-center gap-8 text-white">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex flex-col items-center hover:text-yellow-400 transition duration-300 group"
                title={item.label}
              >
                <item.icon size={24} />
                <span className="text-xs mt-1 opacity-0 group-hover:opacity-100 transition-all">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute left-0 right-0 mt-1 mx-4 bg-black/90 rounded-lg shadow-xl flex flex-col items-start p-4 sm:hidden backdrop-blur-sm border border-yellow-500">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-2 w-full text-white hover:text-yellow-400 py-2 px-2 rounded-md transition"
              onClick={() => setMenuOpen(false)}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

const navItems = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'User', href: '/admin', icon: User },
  { label: 'Cart', href: '/cart', icon: ShoppingCart },
  { label: 'Checkout', href: '/checkout', icon: CreditCard },
];
