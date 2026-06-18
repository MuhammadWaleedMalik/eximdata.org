"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = {
    features: [
      { name: 'Market Intelligence', href: '/features' },
      { name: 'Competitor Tracking', href: '/features' },
      { name: 'Supplier Discovery', href: '/features' },
      { name: 'Customs Data API', href: '/api-docs' },
    ],
    more: [
      { name: 'About EximData', href: '/about' },
      { name: 'Trade Blog', href: '/blog' },
      { name: 'FAQs', href: '/faq' },
      { name: 'Contact Support', href: '/contact' },
    ]
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white py-4'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-10 h-10 flex items-center justify-center">
             <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 20L50 80L80 20" stroke="#1a5f7a" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M35 20L50 50L65 20" stroke="#003366" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
             </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-slate-800 leading-none">eximdata</span>
            <span className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">Grow Global</span>
          </div>
        </Link>

        {/* Right Side Desktop */}
        <div className="hidden lg:flex items-center gap-6">
          {/* Book Demo Button */}
          <Link href="/book-demo">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#e8a735] text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-lg shadow-orange-200"
            >
              Book A Live Demo
            </motion.button>
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center gap-6">
            <Link href="/countries" className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors">Countries</Link>
            
            {/* Features Dropdown */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setActiveDropdown('features')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div className="flex items-center gap-1 cursor-pointer group">
                <span className="text-sm font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">Features</span>
                <FaChevronDown className={`text-[10px] text-slate-400 transition-transform ${activeDropdown === 'features' ? 'rotate-180' : ''}`} />
              </div>
              <AnimatePresence>
                {activeDropdown === 'features' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 w-64 bg-white shadow-2xl rounded-2xl p-4 border border-slate-100"
                  >
                    {menuItems.features.map((item, i) => (
                      <Link key={i} href={item.href} className="block py-2.5 px-4 text-sm text-slate-600 hover:bg-blue-50 hover:text-[#0066FF] rounded-xl transition-colors">
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/pricing" className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors">Pricing</Link>
            
            {/* More Dropdown */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setActiveDropdown('more')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div className="flex items-center gap-1 cursor-pointer group">
                <span className="text-sm font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">More</span>
                <FaChevronDown className={`text-[10px] text-slate-400 transition-transform ${activeDropdown === 'more' ? 'rotate-180' : ''}`} />
              </div>
              <AnimatePresence>
                {activeDropdown === 'more' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 w-64 bg-white shadow-2xl rounded-2xl p-4 border border-slate-100"
                  >
                    {menuItems.more.map((item, i) => (
                      <Link key={i} href={item.href} className="block py-2.5 px-4 text-sm text-slate-600 hover:bg-blue-50 hover:text-[#0066FF] rounded-xl transition-colors">
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* User & Auth */}
          <div className="flex items-center gap-5 ml-2">
            <a href="https://wa.me/123456789" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp className="text-2xl text-[#25D366] hover:scale-110 transition-transform cursor-pointer" />
            </a>
            
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-slate-700">Hi, {user.name}</span>
                {user.role === 'admin' && (
                  <Link href="/dashboard" className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">Dashboard</Link>
                )}
                <button 
                  onClick={logout}
                  className="text-sm font-semibold text-red-600 hover:text-red-800 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link href="/login" className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors">Login</Link>
                <Link href="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#1a5f7a] text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-lg shadow-blue-200"
                  >
                    Sign Up For Free
                  </motion.button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button placeholder */}
        <div className="lg:hidden flex items-center gap-4">
          <FaWhatsapp className="text-2xl text-[#25D366]" />
          <button className="p-2">
            <div className="w-6 h-0.5 bg-slate-800 mb-1.5"></div>
            <div className="w-6 h-0.5 bg-slate-800 mb-1.5"></div>
            <div className="w-6 h-0.5 bg-slate-800"></div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
