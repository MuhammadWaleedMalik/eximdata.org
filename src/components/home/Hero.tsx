"use client";

import React, { useState } from 'react';
import { FaSearch, FaArrowRight, FaShip, FaGlobeAmericas, FaChartLine } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Hero = () => {
  const [searchType, setSearchType] = useState('Import');

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-32 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white -z-10"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-100/30 rounded-l-[100px] transform translate-x-1/4 -z-10"></div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight"
          >
            Empowering Your <span className="text-[#0066FF]">Global Trade</span> Journey
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto"
          >
            Access real-time import-export data from 80+ countries. Identify new buyers, suppliers, and market opportunities with ease.
          </motion.p>

          {/* Search Box */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-2 rounded-2xl shadow-2xl border border-blue-100 max-w-3xl mx-auto"
          >
            <div className="flex flex-col md:flex-row gap-2">
              <div className="flex bg-slate-100 rounded-xl p-1 shrink-0">
                {['Import', 'Export'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSearchType(type)}
                    className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
                      searchType === type 
                        ? 'bg-white text-[#0066FF] shadow-sm' 
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <div className="flex-grow flex items-center px-4">
                <FaSearch className="text-slate-400 mr-3" />
                <input 
                  type="text" 
                  placeholder="Search Product, HSN Code, Importer or Exporter Name..." 
                  className="w-full py-3 bg-transparent border-none outline-none text-slate-800 placeholder:text-slate-400"
                />
              </div>
              <button className="bg-[#0066FF] text-white px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                Search <FaArrowRight className="text-sm" />
              </button>
            </div>
          </motion.div>
          
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2"><FaShip className="text-blue-500" /> 2.1 Billion+ Records</span>
            <span className="flex items-center gap-2"><FaGlobeAmericas className="text-blue-500" /> 80+ Countries</span>
            <span className="flex items-center gap-2"><FaChartLine className="text-blue-500" /> Real-time Updates</span>
          </div>
        </div>

        {/* Stats / Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {[
            {
              title: "Market Analysis",
              desc: "Deep dive into market trends and competitor moves with interactive dashboards.",
              icon: "📊",
              color: "bg-blue-50"
            },
            {
              title: "Verified Partners",
              desc: "Connect with authentic global buyers and suppliers verified through customs data.",
              icon: "🤝",
              color: "bg-orange-50"
            },
            {
              title: "Logistics Insights",
              desc: "Optimize your supply chain with port-to-port shipment tracking and data.",
              icon: "🚢",
              color: "bg-emerald-50"
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className={`${item.color} p-8 rounded-3xl border border-white/50 shadow-sm`}
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
