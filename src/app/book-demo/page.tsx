"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaCheckCircle, FaUsers } from 'react-icons/fa';

export default function BookDemo() {
  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                See EximData in <span className="text-[#0066FF]">Action</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Schedule a 15-minute personalized demo with our trade experts. Discover how to identify 
                top importers/exporters and analyze market trends in real-time.
              </p>

              <div className="space-y-6">
                {[
                  { icon: <FaCalendarAlt />, title: "Flexible Scheduling", desc: "Choose a time that works best for you." },
                  { icon: <FaCheckCircle />, title: "Personalized Insights", desc: "Demo tailored to your specific industry." },
                  { icon: <FaUsers />, title: "Invite Your Team", desc: "Bring your colleagues to the session." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-[#0066FF] shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{item.title}</h3>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-slate-100"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Schedule Your Demo</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name*" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                <input type="text" placeholder="Last Name*" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
              </div>
              <input type="email" placeholder="Work Email*" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
              <input type="text" placeholder="Company Name*" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
              <select className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-500">
                <option>Country*</option>
                <option>United States</option>
                <option>India</option>
                <option>China</option>
                <option>United Kingdom</option>
              </select>
              <textarea placeholder="How can we help you?*" rows={4} className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"></textarea>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#FF7A00] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-[#e66e00] transition-colors mt-4"
              >
                Book Demo Now
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
