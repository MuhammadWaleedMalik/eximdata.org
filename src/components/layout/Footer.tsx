"use client";

import React from 'react';
import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaInstagram, FaChevronUp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  const footerLinks = [
    {
      title: "About US",
      links: [
        { name: "About EximData", href: "/about" },
        { name: "Vision & Mission", href: "/about" },
        { name: "Blog", href: "/blog" },
        { name: "Case Studies", href: "/blog" },
        { name: "Customer Review", href: "/about" },
        { name: "Career", href: "/about" },
        { name: "Contact Us", href: "/contact" }
      ]
    },
    {
      title: "Product",
      links: [
        { name: "Features", href: "/features" },
        { name: "Countries Covered", href: "/countries" },
        { name: "Pricing", href: "/pricing" },
        { name: "API", href: "/api-docs" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Tickets", href: "/contact" },
        { name: "Knowledgebase", href: "/faq" },
        { name: "FAQ", href: "/faq" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" }
      ]
    },
    {
      title: "Important Links",
      links: [
        { name: "Search", href: "/search" },
        { name: "Browse Products", href: "/search" },
        { name: "HSN Codes", href: "/hsn-codes" },
        { name: "Global Ports", href: "/search" },
        { name: "Global Companies", href: "/search" }
      ]
    }
  ];

  return (
    <footer className="bg-[#003366] text-white pt-16 pb-8 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-900/20 skew-x-12 transform translate-x-20 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Links Sections - Grid within a Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerLinks.map((section, idx) => (
              <div key={idx}>
                <h3 className="text-lg font-bold mb-6 border-b border-blue-400/30 pb-2 inline-block">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <Link href={link.href} className="text-blue-100 hover:text-white hover:translate-x-1 transition-all inline-block text-sm">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Schedule A Demo Form */}
          <div className="lg:col-span-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 text-slate-800 shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-[#003366] mb-6 text-center">Schedule A Demo</h3>
              <form className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Enter Name*" 
                  className="w-full bg-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <select className="bg-slate-100 border-none rounded-xl px-4 py-3 text-sm text-slate-500 focus:ring-2 focus:ring-blue-500 outline-none">
                    <option>Select Country</option>
                  </select>
                  <input 
                    type="text" 
                    placeholder="Enter Mobile Number*" 
                    className="bg-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <input 
                  type="email" 
                  placeholder="Enter Official Email Address*" 
                  className="w-full bg-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
                
                <input 
                  type="text" 
                  placeholder="Enter Company Name*" 
                  className="w-full bg-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <textarea 
                  placeholder="Please describe your requirements*" 
                  rows={3}
                  className="w-full bg-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                ></textarea>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#1a5f7a] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-[#154a61] transition-colors mt-2"
                >
                  Submit Now
                </motion.button>
              </form>
            </motion.div>

            {/* Social Links & Floating Button */}
            <div className="mt-8 flex items-center justify-between">
               <div className="flex gap-4">
                  {[FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaInstagram].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 rounded-full bg-blue-800/50 flex items-center justify-center hover:bg-blue-600 transition-colors">
                      <Icon className="text-lg" />
                    </a>
                  ))}
               </div>
               <button 
                onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
                className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-400 transition-colors"
               >
                 <FaChevronUp />
               </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-blue-400/20 text-center text-sm text-blue-200">
          <p>© {new Date().getFullYear()} EximData. All rights reserved. GROW GLOBAL.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
