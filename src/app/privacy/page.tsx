"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function PrivacyPolicy() {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
          <p className="text-slate-500 mb-12">Last Updated: May 11, 2026</p>

          <div className="space-y-8 text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Introduction</h2>
              <p>
                At EximData, we respect your privacy and are committed to protecting it through our compliance 
                with this policy. This policy describes the types of information we may collect from you or 
                that you may provide when you visit our website and our practices for collecting, using, 
                maintaining, protecting, and disclosing that information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Information We Collect</h2>
              <p className="mb-4">We collect several types of information from and about users of our Website, including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Personal Information:</strong> Name, postal address, e-mail address, and telephone number.</li>
                <li><strong>Usage Data:</strong> Information about your internet connection, the equipment you use to access our Website, and usage details.</li>
                <li><strong>Billing Information:</strong> Credit card and payment processing details (handled by our secure third-party payment processors).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. How We Use Your Information</h2>
              <p className="mb-4">We use information that we collect about you or that you provide to us:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>To present our Website and its contents to you.</li>
                <li>To provide you with information, products, or services that you request from us.</li>
                <li>To fulfill any other purpose for which you provide it.</li>
                <li>To carry out our obligations and enforce our rights arising from any contracts entered into between you and us.</li>
              </ul>
            </section>

            <section className="p-8 bg-blue-50 rounded-3xl border border-blue-100">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">4. Data Security</h2>
              <p className="text-blue-800">
                We have implemented measures designed to secure your personal information from accidental loss 
                and from unauthorized access, use, alteration, and disclosure. All information you provide 
                to us is stored on our secure servers behind firewalls.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Contact Information</h2>
              <p>
                To ask questions or comment about this privacy policy and our privacy practices, contact us at: 
                <strong> contact@eximdata.invalid</strong>
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
