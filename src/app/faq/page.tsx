"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus, FaSearch } from 'react-icons/fa';

const faqs = [
  {
    category: "General",
    questions: [
      { q: "What is EximData?", a: "EximData is a global trade intelligence platform that provides searchable import and export data from over 80 countries. We help businesses find new trading partners and analyze market trends." },
      { q: "How often is the data updated?", a: "Our databases are updated daily with fresh customs records from official sources to ensure you have the most current information." },
      { q: "Can I try EximData for free?", a: "Yes, we offer a free trial that allows you to perform basic searches and see the quality of our data before committing to a plan." }
    ]
  },
  {
    category: "Subscription & Billing",
    questions: [
      { q: "What payment methods do you accept?", a: "We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and wire transfers for annual enterprise plans." },
      { q: "Can I cancel my subscription anytime?", a: "Absolutely. You can cancel your monthly subscription at any time through your account settings without any cancellation fees." },
      { q: "Do you offer discounts for annual billing?", a: "Yes, we offer a 20% discount if you choose to pay annually instead of monthly." }
    ]
  },
  {
    category: "Data & Privacy",
    questions: [
      { q: "Where do you get your data?", a: "We source our data from official customs departments, port authorities, and government agencies globally. All data is processed to ensure 100% authenticity." },
      { q: "Is my search history private?", a: "Yes, your search history and account activity are strictly confidential and are never shared with third parties." }
    ]
  }
];

const AccordionItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-[#0066FF]' : 'text-slate-800 group-hover:text-blue-600'}`}>
          {question}
        </span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
          {isOpen ? <FaMinus className="text-xs" /> : <FaPlus className="text-xs" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pt-4 text-slate-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQ() {
  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-slate-600">
            Find answers to common questions about our platform, data, and services.
          </p>
        </div>

        {/* Search FAQ */}
        <div className="max-w-xl mx-auto mb-16">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search for answers..." 
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {faqs.map((category, idx) => (
            <div key={idx}>
              <h2 className="text-xl font-black uppercase tracking-widest text-slate-400 mb-6">{category.category}</h2>
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                {category.questions.map((item, qIdx) => (
                  <AccordionItem key={qIdx} question={item.q} answer={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
