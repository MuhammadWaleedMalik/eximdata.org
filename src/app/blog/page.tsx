"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendar, FaClock, FaArrowRight } from 'react-icons/fa';

const posts = [
  {
    title: "Global Supply Chain Trends to Watch in 2026",
    excerpt: "Discover the emerging trends that will shape international trade and logistics in the coming year.",
    date: "May 10, 2026",
    readTime: "5 min read",
    tag: "Trade Trends"
  },
  {
    title: "How to Find Reliable Suppliers in Southeast Asia",
    excerpt: "A comprehensive guide to using import data to verify and connect with top-tier suppliers.",
    date: "May 8, 2026",
    readTime: "8 min read",
    tag: "Sourcing"
  },
  {
    title: "Understanding HSN Codes: A Beginner's Guide",
    excerpt: "Everything you need to know about Harmonized System codes for smooth customs clearance.",
    date: "May 5, 2026",
    readTime: "6 min read",
    tag: "Customs"
  },
  {
    title: "The Impact of AI on Market Intelligence",
    excerpt: "How artificial intelligence is revolutionizing the way businesses analyze global trade data.",
    date: "May 1, 2026",
    readTime: "10 min read",
    tag: "Technology"
  },
  {
    title: "Top 5 Emerging Markets for Tech Exports",
    excerpt: "Identify the most promising regions for exporting consumer electronics and software services.",
    date: "April 28, 2026",
    readTime: "7 min read",
    tag: "Market Research"
  }
];

export default function Blog() {
  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Trade <span className="text-[#0066FF]">Insights</span> Blog</h1>
          <p className="text-lg text-slate-600">
            Stay updated with the latest news, guides, and analysis on global trade and market intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100 group"
            >
              <div className="h-48 bg-slate-200 relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-600/20"></div>
                 <div className="text-4xl opacity-30 group-hover:scale-125 transition-transform duration-500">📰</div>
                 <div className="absolute top-4 left-4">
                   <span className="bg-[#0066FF] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                     {post.tag}
                   </span>
                 </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                  <span className="flex items-center gap-1"><FaCalendar /> {post.date}</span>
                  <span className="flex items-center gap-1"><FaClock /> {post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                <button className="flex items-center gap-2 text-sm font-bold text-[#0066FF] group-hover:gap-4 transition-all">
                  Read More <FaArrowRight />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
