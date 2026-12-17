"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaArrowRight, FaStar, FaChartLine, FaSearch, FaUsers, 
  FaGlobe, FaShieldAlt, FaBox, FaClipboardList, FaEye,
  FaTruck, FaBuilding, FaHandshake, FaDatabase
} from "react-icons/fa";
import React from "react";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";
const BG_WHITE = "#ffffff";
const BG_GRAY = "#f0f4f8";

// ============================================================================
// CENTRALIZED IMAGE ARRAY - All images from this single array
// ============================================================================
const imagesArray = {
  hero: "/5.png",
  buyerIntelligence: "/6.png",
  supplierIntelligence: "/7.png",
  productIntelligence: "/8.png",
  marketIntelligence: "/9.png",
  competitiveIntelligence: "/10.png",
  supplyChainIntelligence: "/11.png",
  countriesMap: "/features/countries-map.jpg",
};

// ============================================================================
// HERO SECTION
// ============================================================================
const heroData = {
  heading: "Global Trade Intelligence Tools",
  subheading: "Explore the Tools Powering Smarter Global Trade",
  description: "EximData offers 29+ specialized tools built around real trade workflows—used daily by importers, exporters, and sourcing teams. Whether you're finding buyers, managing suppliers, expanding into markets, or outmaneuvering competitors—there's a EximData tool built for it. Explore by category and role.",
  ctaText: "Start Exploring now",
  ctaLink: "/features/explore",
};

// ============================================================================
// INTELLIGENCE TOOLS DATA (Alternating image left/right)
// ============================================================================
const intelligenceTools = [
  {
    title: "Buyer Intelligence",
    role: "Buyer Intelligence for Exporters",
    description: "Exporters use Buyer Intelligence to discover and close high-fit global buyers. From shipment-backed discovery to direct decision-maker contact, EximData helps export sales teams qualify faster, prioritize better, and protect high-value relationships.",
    imageKey: "buyerIntelligence",
    imageOnRight: true,
    icon: FaUsers,
  },
  {
    title: "Supplier Intelligence",
    role: "Supplier Intelligence for Importers",
    description: "Importers use Supplier Intelligence to build a resilient, cost-effective supply network. EximData's tools let sourcing teams discover reliable suppliers, benchmark pricing, monitor supplier risks, and avoid overdependence on a single region or vendor.",
    imageKey: "supplierIntelligence",
    imageOnRight: false,
    icon: FaBuilding,
  },
  {
    title: "Product Intelligence",
    role: "Product Intelligence for Trade Teams",
    description: "Product and sourcing teams use this to identify high-margin SKUs and market-driven trends. Whether importing or exporting, EximData helps teams track what's rising, avoid saturation, and align product decisions with global shipment insights.",
    imageKey: "productIntelligence",
    imageOnRight: true,
    icon: FaBox,
  },
  {
    title: "Market Intelligence",
    role: "Market Intelligence for Growth Strategy",
    description: "Exporters and importers rely on market intelligence to choose the right countries and regions to grow. With tools for spotting growth zones, analyzing duties, monitoring instability, and optimizing entry timing—EximData brings clarity to expansion.",
    imageKey: "marketIntelligence",
    imageOnRight: false,
    icon: FaGlobe,
  },
  {
    title: "Competitive Intelligence",
    role: "Competitive Trade Intelligence for Everyone",
    description: "All trade roles use this to track and respond to competitor moves. From pricing battles to buyer targeting and supplier poaching—EximData's tools help you spot the shift, set your strategy, and stay ahead.",
    imageKey: "competitiveIntelligence",
    imageOnRight: true,
    icon: FaEye,
  },
  {
    title: "Supply Chain Intelligence",
    role: "Supply Chain Intelligence for Everyone",
    description: "Importers and exporters use Supply Chain Intelligence to streamline logistics, manage disruptions, and optimize sourcing performance. EximData's tools help you benchmark freight, detect risks across routes, and build flexible, resilient supply networks—backed by real-time shipment data and trend alerts.",
    imageKey: "supplyChainIntelligence",
    imageOnRight: false,
    icon: FaTruck,
  },
];

// ============================================================================
// COUNTRIES SECTION
// ============================================================================
const countriesData = {
  heading: "203 Countries Export Import Trade Data",
  description: "Search Export Import Data of 203 Countries in a single subscription, Discover Profitable Products, Buyers, Suppliers, Markets & Monitor Competitors",
  ctaText: "View all Countries",
  ctaLink: "/countries",
  imageKey: "countriesMap",
};

// ============================================================================
// TESTIMONIAL SECTION
// ============================================================================
const testimonialData = {
  quote: "Before EximData, we lacked visibility in the global trade market. Now, with their export-import intelligence, we've identified high-demand markets, optimized our supply chain, and outpaced competitors. Real-time alerts and advanced analytics give us a strategic edge.",
  author: "EximData helps us expand confidently, reduce risks, and make data-backed decisions that fuel our growth — it's become essential to our global trade strategy.",
};

// ============================================================================
// CUSTOMER REVIEWS
// ============================================================================
const reviewsData = [
  {
    quote: "Thanks to EximData, my profits have gone up by 40%. I now focus on importing products with high margins and high volumes. Best part is Reports just take 5 minutes every month to consume.",
    author: "Rashid",
    title: "Manager Procurement",
    rating: 5,
  },
  {
    quote: "Due to EximData reports, We were able to reduce our import duty by 30%. This had a huge direct impact on our profit margins.",
    author: "Ana Bush",
    title: "General Manager Supply Chain",
    rating: 5,
  },
  {
    quote: "EximData helped me discover a new product with 50% margin, huge volumes and 40% growth rate. I have a winner now and expanding rapidly.",
    author: "Johannes Ohl",
    title: "Head - Sales & Business Development",
    rating: 5,
  },
];

// ============================================================================
// CTA SECTION
// ============================================================================
const ctaData = {
  heading: "Use the Same Tools Trusted by Global Trade Leaders",
  description: "Explore EximData's platform by intelligence category, role, or business outcome. You'll find exactly what you need to close faster, grow smarter, and stay resilient.",
  buttons: [
    { text: "Explore All Tools", link: "/features/all", primary: true },
    { text: "See Tools for Exporters", link: "/features/exporters", primary: false },
    { text: "See Tools for Importers", link: "/features/importers", primary: false },
  ],
  demoText: "Book a Live Demo",
  demoLink: "/demo",
};

// ============================================================================
// ANIMATION COMPONENT
// ============================================================================
function FadeInUp({ children, delay = 0, className = "", style }: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  const controls = useAnimation();
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  
  React.useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);
  
  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className} style={style}>
      {children}
    </motion.div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      
      {/* ===== HERO SECTION ===== */}
      <section className="py-20 text-center" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{heroData.heading}</h1>
          <p className="text-xl font-semibold mb-4" style={{ color: ACCENT_COLOR }}>{heroData.subheading}</p>
          <p className="text-gray-600 max-w-3xl mx-auto mb-8">{heroData.description}</p>
          <Link href={heroData.ctaLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
            {heroData.ctaText} <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* ===== INTELLIGENCE TOOLS SECTIONS (Alternating) ===== */}
      {intelligenceTools.map((tool, index) => {
        const Icon = tool.icon;
        return (
          <FadeInUp key={index} className={`py-20 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
            <div className="container mx-auto px-6">
              <div className={`flex flex-col ${tool.imageOnRight ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: PRIMARY_COLOR + "15" }}>
                      <Icon size={24} style={{ color: PRIMARY_COLOR }} />
                    </div>
                    <span className="text-sm font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: ACCENT_COLOR + "20", color: ACCENT_COLOR }}>
                      {tool.role}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{tool.title}</h2>
                  <p className="text-gray-600 leading-relaxed">{tool.description}</p>
                </div>
                <div className="flex-1">
                  <img src={imagesArray[tool.imageKey as keyof typeof imagesArray]} alt={tool.title} className="rounded-xl shadow-lg w-full" />
                </div>
              </div>
            </div>
          </FadeInUp>
        );
      })}

      {/* ===== COUNTRIES SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{countriesData.heading}</h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">{countriesData.description}</p>
          <Link href={countriesData.ctaLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition hover:scale-105" style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}>
            {countriesData.ctaText} <FaArrowRight />
          </Link>
        </div>
      </FadeInUp>

      {/* ===== TESTIMONIAL SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex gap-1 justify-center mb-6">{[...Array(5)].map((_, i) => <FaStar key={i} className="text-yellow-400 text-2xl" />)}</div>
            <p className="text-xl italic text-gray-700 mb-6">"{testimonialData.quote}"</p>
            <p className="text-gray-600">{testimonialData.author}</p>
          </div>
        </div>
      </FadeInUp>

      {/* ===== CUSTOMER REVIEWS ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Honest Reviews from our Customers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {reviewsData.map((review, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-lg transition">
                <div className="flex gap-1 mb-4">{[...Array(5)].map((_, i) => <FaStar key={i} className="text-yellow-400" />)}</div>
                <p className="text-gray-600 italic mb-4">"{review.quote}"</p>
                <div><h4 className="font-bold text-gray-800">{review.author}</h4><p className="text-sm text-gray-500">{review.title}</p></div>
              </div>
            ))}
          </div>
        </div>
      </FadeInUp>

      {/* ===== CTA SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{ctaData.heading}</h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-8">{ctaData.description}</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {ctaData.buttons.map((btn, idx) => (
              <Link key={idx} href={btn.link} className={`px-6 py-2 rounded-lg font-semibold transition hover:scale-105 ${btn.primary ? "text-white" : "border-2 border-white text-white hover:bg-white hover:text-primary"}`} style={btn.primary ? { backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR } : {}}>
                {btn.text}
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <Link href={ctaData.demoLink} className="inline-flex items-center gap-2 text-white hover:underline">
              {ctaData.demoText} →
            </Link>
          </div>
        </div>
      </FadeInUp>

      {/* ===== CONTACT FORM SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8" style={{ backgroundColor: PRIMARY_COLOR }}>
                <h3 className="text-2xl font-bold text-white mb-4">Schedule A Demo</h3>
                <p className="text-gray-200 mb-6">Get a personalized walkthrough of EximData's powerful trade intelligence platform.</p>
                <div className="space-y-3 text-white">
                  <p><strong>Email:</strong> demo@volza.com</p>
                  <p><strong>Phone:</strong> 12345678</p>
                  <p><strong>WhatsApp:</strong> 12345678</p>
                </div>
              </div>
              <div className="p-8">
                <form className="space-y-4">
                  <input type="text" placeholder="Enter Name*" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                  <input type="tel" placeholder="Enter Mobile Number*" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                  <input type="email" placeholder="Enter Official Email Address*" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                  <input type="text" placeholder="Enter Company Name*" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                  <textarea rows={3} placeholder="Please describe your requirements*" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#1a5f7a]"></textarea>
                  <button type="submit" className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>Submit Now</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </FadeInUp>

    </div>
  );
}