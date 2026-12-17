"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import {
  FaCheck, FaTimes, FaArrowRight, FaStar, FaQuestionCircle,
  FaChartLine, FaGlobe, FaSearch, FaUsers, FaHeadset,
  FaShieldAlt, FaDatabase, FaDownload, FaUserCheck, FaClock
} from "react-icons/fa";
import React from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";
const BG_WHITE = "#ffffff";
const BG_GRAY = "#f0f4f8";

// ============================================================================
// PRICING PLANS DATA
// ============================================================================
const pricingPlans = [
  {
    name: "New Free Trial",
    packageId: "none",
    price: "$0",
    period: "",
    description: "Ideal for businesses to discover how EximData can help them grow their business without any upfront investment.",
    features: {
      countries: "All Countries",
      dataFrom: "2014 Onward *",
      searches: "100",
      fullShipmentView: true,
      downloadCredits: "No",
      users: "10",
    },
    ctaText: "Try Now",
    ctaLink: "/signup",
    popular: false,
    highlight: false,
  },
  {
    name: "Startup",
    packageId: "basic",
    price: "$1,500",
    period: "/Annually",
    description: "For Start-ups looking for essential databases.",
    features: {
      countries: "Except Premium Countries",
      dataFrom: "2014 Onward *",
      searches: "6,000",
      fullShipmentView: true,
      downloadCredits: "3,60,000",
      users: "2",
    },
    ctaText: "Buy Now",
    ctaLink: "/checkout?plan=basic",
    popular: false,
    highlight: false,
  },
  {
    name: "SME",
    packageId: "standard",
    price: "$4,500",
    period: "/Annually",
    description: "Designed for SMEs looking to scale and stay competitive.",
    features: {
      countries: "All Countries",
      dataFrom: "2014 Onward *",
      searches: "Unlimited (Fair Use)",
      fullShipmentView: true,
      downloadCredits: "10,40,000",
      users: "10",
    },
    ctaText: "Buy Now",
    ctaLink: "/checkout?plan=standard",
    popular: true,
    highlight: true,
  },
  {
    name: "Corporate",
    packageId: "premium",
    price: "$9,600",
    period: "/Annually",
    description: "Designed for large teams seeking larger limits.",
    features: {
      countries: "All Countries",
      dataFrom: "2014 Onward *",
      searches: "Unlimited (Fair Use)",
      fullShipmentView: true,
      downloadCredits: "24,00,000",
      users: "15",
    },
    ctaText: "Buy Now",
    ctaLink: "/checkout?plan=premium",
    popular: false,
    highlight: false,
  },
];

// ============================================================================
// FEATURE COMPARISON TABLE DATA
// ============================================================================
const comparisonFeatures = [
  { name: "Data", icon: FaDatabase, free: "✓", startup: "✓", sme: "✓", corporate: "✓" },
  { name: "Search", icon: FaSearch, free: "✓", startup: "✓", sme: "✓", corporate: "✓" },
  { name: "Data Views & Downloads", icon: FaDownload, free: "✓", startup: "✓", sme: "✓", corporate: "✓" },
  { name: "Smart Dashboards", icon: FaChartLine, free: "✓", startup: "✓", sme: "✓", corporate: "✓" },
  { name: "No. of Users", free: "10", startup: "2", sme: "10", corporate: "15" },
  { name: "Users Rights Management", free: "✓", startup: "✓", sme: "✓", corporate: "✓" },
  { name: "Number of Workspaces", free: "25", startup: "75", sme: "300", corporate: "600" },
  { name: "Workspace Deletion", free: "10", startup: "20 Per Month", sme: "75 Per Month", corporate: "100 Per Month" },
  { name: "Workspace Management", free: "✓", startup: "✓", sme: "✓", corporate: "✓" },
  { name: "Workspace Shipment Limit", free: "3,00,000", startup: "3,00,000", sme: "5,00,000", corporate: "7,50,000" },
  { name: "24 x 7 Support", free: "Try Now", startup: "Buy Now", sme: "Buy Now", corporate: "Buy Now" },
];

// ============================================================================
// WHY EXIMDATA IS BEST DATA
// ============================================================================
const whyEximData = [
  {
    icon: FaGlobe,
    title: "World's Largest Export-Import Data Platform",
    description: "Expand your global reach with access to trade data from 203 Countries.",
  },
  {
    icon: FaSearch,
    title: "Global Opportunity Discovery",
    description: "EximData's Google Like Powerful search helps you unlock hundreds of untapped opportunities from over 3 billion shipment records globally.",
  },
  {
    icon: FaDatabase,
    title: "24% More Data",
    description: "Smart search with the auto-suggestions, spell correction, plurals & verbs.",
  },
  {
    icon: FaUsers,
    title: "Verified Decision Maker Contacts",
    description: "Get verified contacts for up to 70% companies to initiate a Personalized conversation Targeting the Right Decision Makers via Direct Dials, Email and LinkedIn.",
  },
  {
    icon: FaChartLine,
    title: "Data Ninja",
    description: "Empower your teams to Slice and dice, customize Downloading a working excel dashboard without any technical expertise.",
  },
  {
    icon: FaHeadset,
    title: "Fanatic 24/7 Support",
    description: "Get unmatched support via live chat, WhatsApp, Zoom, email, and more—whenever you need it.",
  },
];

// ============================================================================
// CUSTOMER REVIEWS DATA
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
// FAQ DATA
// ============================================================================
const faqData = [
  { question: "What is EximData ?", answer: "EximData is a global trade data platform that provides access to import-export shipment records from over 200 countries, helping businesses find buyers, suppliers, and market opportunities." },
  { question: "How is it different from other Market Intelligence Tools available in the market?", answer: "EximData offers the largest coverage of countries (203+), most extensive historical data (since 2014), verified decision-maker contacts, and fanatical 24/7 support at competitive prices." },
  { question: "How can EximData help my business?", answer: "EximData helps you discover new markets, find verified buyers and suppliers, track competitors, reduce costs, and make data-driven trade decisions." },
  { question: "How many countries are covered in your database?", answer: "We cover 203+ countries with comprehensive import-export data, including many that other platforms don't offer." },
];

// ============================================================================
// FADE IN ANIMATION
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
export default function Pricing() {
  const [activeTab, setActiveTab] = useState("yearly");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  const handlePackageSelect = (ctaLink: string) => {
    if (user?.role === 'admin') {
      alert("Admin cannot purchase packages");
      return;
    }
    if (!user) {
      router.push('/login');
    } else {
      router.push(ctaLink);
    }
  };

  return (
    <div className="min-h-screen">

      {/* ===== HERO SECTION ===== */}
      <section className="py-20 text-center" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
            EximData Delivers Over 100X Returns on Your Investment!
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A single opportunity can yield 50X returns, and with EximData, you can discover hundreds every single month.
          </p>
          <div className="inline-flex bg-white rounded-lg shadow-md p-1">
            <button onClick={() => setActiveTab("yearly")} className={`px-6 py-2 rounded-lg font-semibold transition ${activeTab === "yearly" ? "text-white" : "text-gray-600"}`} style={activeTab === "yearly" ? { backgroundColor: PRIMARY_COLOR } : {}}>
              Annually
            </button>
            <button onClick={() => setActiveTab("2year")} className={`px-6 py-2 rounded-lg font-semibold transition ${activeTab === "2year" ? "text-white" : "text-gray-600"}`} style={activeTab === "2year" ? { backgroundColor: PRIMARY_COLOR } : {}}>
              2-Year Value Plan
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4">Try 7-Day Free Trial • No credit card needed</p>
        </div>
      </section>

      {/* ===== PRICING CARDS ===== */}
      <FadeInUp className="py-16" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingPlans.map((plan, index) => (
              <motion.div key={index} whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className={`rounded-xl overflow-hidden shadow-lg ${plan.highlight ? "ring-2" : ""}`} style={plan.highlight ? { boxShadow: "0 0 0 2px " + ACCENT_COLOR } : {}}>
                {plan.popular && <div className="text-center text-white text-sm font-semibold py-1" style={{ backgroundColor: ACCENT_COLOR }}>MOST POPULAR</div>}
                <div className="p-6" style={{ backgroundColor: BG_WHITE }}>
                  <h3 className="text-2xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                  <div className="space-y-3 mb-8">
                    <div className="flex justify-between"><span className="text-gray-500">Countries</span><span className="font-semibold text-sm">{plan.features.countries}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Data From</span><span className="font-semibold">{plan.features.dataFrom}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Searches</span><span className="font-semibold text-sm">{plan.features.searches}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Full Shipment</span>{plan.features.fullShipmentView ? <FaCheck className="text-green-500" /> : <FaTimes className="text-red-500" />}</div>
                    <div className="flex justify-between"><span className="text-gray-500">Credits</span><span className="font-semibold">{plan.features.downloadCredits}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Users</span><span className="font-semibold">{plan.features.users}</span></div>
                  </div>
                  <button onClick={() => handlePackageSelect(plan.ctaLink)} className={`w-full block text-center py-3 rounded-lg font-semibold transition hover:opacity-90 ${plan.highlight ? "text-white" : "border-2"}`} style={plan.highlight ? { backgroundColor: PRIMARY_COLOR, color: "white" } : { borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}>
                    {plan.ctaText}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-8">Try 7-Day Free Trial</p>
        </div>
      </FadeInUp>

      {/* ===== FEATURE COMPARISON TABLE ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Detailed Feature Comparison</h2>
          <p className="text-center text-gray-600 mb-12">Compare all features across our pricing plans</p>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <thead>
                <tr style={{ backgroundColor: PRIMARY_COLOR }}>
                  <th className="p-4 text-left text-white">Feature</th>
                  <th className="p-4 text-center text-white">New Free Trial</th>
                  <th className="p-4 text-center text-white">Startup</th>
                  <th className="p-4 text-center text-white">SME</th>
                  <th className="p-4 text-center text-white">Corporate</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <tr key={idx} className={`${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} border-b`}>
                      <td className="p-4 font-semibold flex items-center gap-2">{Icon && <Icon style={{ color: PRIMARY_COLOR }} />}{feature.name}</td>
                      <td className="p-4 text-center">{feature.free}</td>
                      <td className="p-4 text-center">{feature.startup}</td>
                      <td className="p-4 text-center">{feature.sme}</td>
                      <td className="p-4 text-center">{feature.corporate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </FadeInUp>

      {/* ===== GUARANTEE SECTION ===== */}
      <FadeInUp className="py-20 text-center" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Not Sure About EximData's ROI?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">We guarantee you'll find at least one profitable opportunity. If you don't, we'll help you find one—or give you a 100% refund.</p>
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <div className="flex items-center gap-2 text-white"><FaCheck /><span>No Questions Asked</span></div>
            <div className="flex items-center gap-2 text-white"><FaCheck /><span>7 Day Free Trial</span></div>
            <div className="flex items-center gap-2 text-white"><FaCheck /><span>Dedicated Support</span></div>
          </div>
          <Link href="/signup" className="inline-block px-8 py-3 rounded-lg font-semibold transition hover:scale-105" style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}>Try EximData Risk-Free - Profit or Your Money Back!</Link>
        </div>
      </FadeInUp>

      {/* ===== WHY EXIMDATA IS BEST SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Why EximData is the best?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {whyEximData.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div key={index} whileHover={{ y: -5 }} className="text-center p-6 bg-gray-50 rounded-xl shadow-md">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: PRIMARY_COLOR + "15" }}>
                    <Icon size={32} style={{ color: PRIMARY_COLOR }} />
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: PRIMARY_COLOR }}>{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== CUSTOMER REVIEWS ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Honest Reviews from our Customers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {reviewsData.map((review, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex gap-1 mb-4">{[...Array(5)].map((_, i) => <FaStar key={i} className="text-yellow-400" />)}</div>
                <p className="text-gray-600 italic mb-6">"{review.quote}"</p>
                <div><h4 className="font-bold text-gray-800">{review.author}</h4><p className="text-sm text-gray-500">{review.title}</p></div>
              </div>
            ))}
          </div>
        </div>
      </FadeInUp>

      {/* ===== FAQ SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Frequently Asked Questions (FAQ)</h2>
          <p className="text-center text-gray-600 mb-12">Get to Know EximData Better</p>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqData.map((faq, index) => (
              <div key={index} className="border rounded-lg overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full text-left p-5 font-semibold flex justify-between items-center hover:bg-gray-50 transition" style={{ color: PRIMARY_COLOR }}>
                  {faq.question}<FaQuestionCircle className={openFaq === index ? "transform rotate-180" : ""} />
                </button>
                {openFaq === index && <div className="p-5 pt-0 text-gray-600">{faq.answer}</div>}
              </div>
            ))}
          </div>
          <div className="text-center mt-8"><Link href="/faq" className="font-semibold hover:underline" style={{ color: PRIMARY_COLOR }}>View all FAQ →</Link></div>
        </div>
      </FadeInUp>

      {/* ===== CONTACT FORM SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="text-white">
              <h2 className="text-3xl font-bold mb-4">Schedule A Demo</h2>
              <p className="mb-6">Get a personalized walkthrough of EximData's powerful trade intelligence platform.</p>
              <div className="space-y-3"><p><strong>Email:</strong> demo@eximdata.com</p><p><strong>Phone:</strong> 12345678</p><p><strong>WhatsApp:</strong> 12345678</p></div>
            </div>
            <div className="bg-white rounded-xl shadow-xl p-8">
              <form className="space-y-4">
                <input type="text" placeholder="Enter Name*" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                <input type="tel" placeholder="Enter Mobile Number*" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                <input type="email" placeholder="Enter Official Email Address*" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                <input type="text" placeholder="Enter Company Name*" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                <textarea rows={4} placeholder="Please describe your requirements*" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#1a5f7a]"></textarea>
                <button type="submit" className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>Submit Now</button>
              </form>
            </div>
          </div>
        </div>
      </FadeInUp>

    </div>
  );
}