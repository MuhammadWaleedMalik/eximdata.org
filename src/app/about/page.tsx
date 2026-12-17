"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaArrowRight, FaCheck, FaStar, FaQuestionCircle, FaTrophy,
  FaChartLine, FaUsers, FaClock, FaImage, FaEnvelope, FaWhatsapp,
  FaLinkedin, FaInstagram, FaYoutube, FaTwitter, FaFacebook,
  FaShieldAlt, FaHeadset, FaBookOpen, FaEye, FaDollarSign , FaTimes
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
// HERO SECTION
// ============================================================================
const heroData = {
  heading: "Earn Upto 21% Referral Fee with EximData",
  subheading: "Help your network grow their business with the world's most trusted export-import data platform.",
  ctaText: "Start Earning Today",
  ctaLink: "/affiliate/join",
  secondaryText: "No Joining Fee. No Risk.",
  existingLink: "Already an Affiliate?",
  existingLinkText: "Access the Affiliate Portal",
};

// ============================================================================
// COMMISSION CARDS
// ============================================================================
const commissionCards = [
  { icon: FaDollarSign, title: "21% Commission", description: "Earn up to 21% commission on every verified sale." },
  { icon: FaChartLine, title: "$100 Discount", description: "Your referrals save $100 instantly — making it easier for you to close sales." },
  { icon: FaClock, title: "180 Days Tracking", description: "Get credit for sales up to 180 days after the first click." },
  { icon: FaImage, title: "Ready-to-Use Marketing Assets", description: "Start in minutes with banners, email templates, and share-ready links." },
];

// ============================================================================
// PROBLEM SECTION
// ============================================================================
const problemData = {
  heading: "Think It Won't Work? You're Not Alone.",
  description: "Most affiliate programs fail — no tools, no support, and no transparency. You've been let down before, so it's natural to hesitate. But that hesitation is costing you real income.",
  problems: [
    { title: "You're Promoting the Wrong Product", description: "Most affiliate programs hand you a hard-to-sell new product with no credibility. Long sales cycles, no trial, no refund — and no reason for buyers to act fast." },
    { title: "No Support, No Success", description: "You're left to figure it out alone — no training, no materials, no guidance. Worse, you pay to join and get nothing in return." },
    { title: "You're in the Dark", description: "No tracking. No updates. No clue what's working. When programs hide your performance data, you can't optimize — or trust them." },
  ],
  solution: "EximData changes the game with the right tools, real support, and full transparency — all built to help you win.",
};

// ============================================================================
// EARNING SECTION
// ============================================================================
const earningData = {
  heading: "Earn $1,000+/month by sharing EximData — the trusted export-import data platform",
  points: [
    { icon: FaCheck, text: "No joining fee", description: "Start earning immediately with zero costs" },
    { icon: FaChartLine, text: "up to 21% commission", description: "Earn more as you refer more customers" },
    { icon: FaDollarSign, text: "$100 off for your referrals", description: "Give your network an exclusive discount" },
  ],
  description: "EximData is built for affiliate success: real-time tracking, transparent payouts, and ready-to-use marketing tools let you start earning from day one. Whether you're a marketer, entrepreneur, or insider, EximData gives you everything you need to turn your network into income — minus the friction.",
};

// ============================================================================
// HOW IT WORKS STEPS
// ============================================================================
const stepsData = [
  {
    step: "Step 1",
    title: "Join For Free & Start Earning",
    description: "Sign up, verify your email, and unlock your dashboard in under 2 minutes. No joining fees, no delays.",
    subtext: "EximData offers two powerful ways to earn — pick the one that fits your style best.",
    badge: "Strategic Affiliate",
    badgeDesc: "Promote directly and earn more. Ideal for influencers, business professionals, or anyone with a large audience. Perfect for Email lists, webinars, YouTube, B2B networks",
    badgeFeature: "Earn Up to 21% commission on every direct sale • No tiers, no complexity — just big payouts",
    ctaText: "Join as a Strategic Affiliate",
    ctaLink: "/affiliate/join",
  },
  {
    step: "Step 2",
    title: "Share Your Link",
    description: "Get instant access to ready-made banners, links, and templates. Promote via WhatsApp, LinkedIn, Instagram, or anywhere you like — no content creation needed.",
    ctaText: "Get My Referral Link",
    ctaLink: "/affiliate/link",
    note: "Prefer your own content? Go for it — your link works anywhere.",
  },
  {
    step: "Step 3",
    title: "Transparent and Real-Time Tracking",
    description: "EximData offers each affiliate access to a dedicated Post Affiliate Pro portal, enabling them to track referrals, clicks, signups, pipeline status, and earning in a fully transparent and real-time manner.",
    ctaText: "Join Now — It's Free",
    ctaLink: "/affiliate/join",
    note: "No cost to start. Just sign up and start earning.",
  },
];

// ============================================================================
// BENEFITS SECTION
// ============================================================================
const benefitsData = [
  { icon: FaShieldAlt, title: "Trusted Brand", description: "EximData is the industry's most trusted name in export-import data — with 25,000+ clients worldwide." },
  { icon: FaChartLine, title: "Proven & helpful Product", description: "Help businesses discover new markets, connect with buyers, and source reliable suppliers — all through verified trade data." },
  { icon: FaUsers, title: "Real Growth Potential", description: "Your consistent efforts earn consistent rewards — with performance-based tiers that scale your income as you grow." },
  { icon: FaEye, title: "Advanced Tracking", description: "Track every click, lead, and sale in real time with our third-party dashboard (Partnerstack)." },
  { icon: FaHeadset, title: "Dedicated Support", description: "Get one-on-one guidance from your affiliate manager to grow faster and earn more." },
  { icon: FaBookOpen, title: "Product Training", description: "Access in-depth product training to promote confidently and answer every question your audience may have." },
];

// ============================================================================
// TESTIMONIALS
// ============================================================================
const testimonialsData = [
  {
    quote: "EximData delivers real value — and real commissions. As an affiliate, I look for products that convert well and help my audience. EximData does both. Since promoting it, my earnings have grown steadily and my audience keeps coming back.",
    author: "Rajeev Saini",
    title: "YouTuber & Business Trainer",
    rating: 5,
  },
  {
    quote: "A must-have for anyone in export-import. EximData solves a real problem — access to reliable trade data. It's easy to promote, drives high conversions, and the feedback from my audience has been nothing but positive.",
    author: "Kathryn Read",
    title: "Export Sales & Marketing Consultant",
    rating: 5,
  },
  {
    quote: "Reliable data, awesome commissions — win-win. EximData is a no-brainer for anyone in the trade business. It's trusted, converts well, and brings serious long-term value. My commissions have been consistent since day one.",
    author: "Pravin Lath",
    title: "Trade & Sourcing Coach",
    rating: 5,
  },
];

// ============================================================================
// WHY SIGN UP
// ============================================================================
const whySignUpData = [
  { icon: FaChartLine, title: "Steady Earnings", description: "Build a reliable stream of extra income with every successful referral." },
  { icon: FaTrophy, title: "Recognition & Appreciation", description: "Empower businesses to grow — and get rewarded for making a difference." },
  { icon: FaUsers, title: "Real Impact", description: "Feel the pride of helping others access global trade insights and expand their reach." },
];

// ============================================================================
// FAQ DATA
// ============================================================================
const faqData = [
  { question: "How does EximData's affiliate program work?", answer: "You sign up for free, get your unique referral link, share it with your network, and earn up to 21% commission on every verified sale made through your link." },
  { question: "Is it free to join the program?", answer: "Yes, absolutely free. There are no joining fees or hidden costs." },
  { question: "What kind of promotions are allowed?", answer: "You can promote through social media, email, webinars, YouTube, blogs, and any other legitimate marketing channels." },
  { question: "Are there any restrictions or prohibited promotions?", answer: "Spam, paid ads using EximData brand keywords, and misleading claims are prohibited." },
  { question: "When and how will I get paid?", answer: "Payouts are processed monthly via PayPal, bank transfer, or other available methods once you reach the minimum threshold." },
];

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
export default function About() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      
      {/* ===== HERO SECTION ===== */}
      <section className="py-20 text-center" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{heroData.heading}</h1>
          <p className="text-xl text-gray-600 mb-6 max-w-2xl mx-auto">{heroData.subheading}</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href={heroData.ctaLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
              {heroData.ctaText} <FaArrowRight />
            </Link>
          </div>
          <p className="text-sm text-gray-500 mt-4">{heroData.secondaryText}</p>
          <p className="text-sm mt-6"><Link href="/affiliate/portal" className="hover:underline" style={{ color: PRIMARY_COLOR }}>{heroData.existingLink} {heroData.existingLinkText}</Link></p>
        </div>
      </section>

      {/* ===== COMMISSION CARDS ===== */}
      <FadeInUp className="py-16" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commissionCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div key={index} whileHover={{ y: -5 }} className="text-center p-6 bg-gray-50 rounded-xl shadow-md">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: PRIMARY_COLOR + "15" }}>
                    <Icon size={32} style={{ color: PRIMARY_COLOR }} />
                  </div>
                  <h3 className="font-bold text-xl mb-2" style={{ color: PRIMARY_COLOR }}>{card.title}</h3>
                  <p className="text-gray-600 text-sm">{card.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== RATINGS SECTION ===== */}
      <FadeInUp className="py-12 text-center" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-1">{[...Array(5)].map((_, i) => <FaStar key={i} className="text-yellow-400 text-2xl" />)}</div>
            <p className="text-gray-600">Rated By 26,907+ satisfied customers, <Link href="/reviews" className="hover:underline" style={{ color: PRIMARY_COLOR }}>click here to read customer reviews</Link></p>
            <p className="text-2xl font-bold mt-2" style={{ color: PRIMARY_COLOR }}>Trusted by 1000's of Companies</p>
          </div>
        </div>
      </FadeInUp>

      {/* ===== PROBLEM SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>{problemData.heading}</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">{problemData.description}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {problemData.problems.map((problem, index) => (
              <div key={index} className="bg-red-50 rounded-xl p-6 border-l-4" style={{ borderLeftColor: "#dc3545" }}>
                <h3 className="font-bold text-lg mb-3 text-red-700">{problem.title}</h3>
                <p className="text-gray-600">{problem.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center p-8 bg-green-50 rounded-xl">
            <p className="text-lg font-semibold text-green-700">{problemData.solution}</p>
          </div>
        </div>
      </FadeInUp>

      {/* ===== EARNING SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">{earningData.heading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {earningData.points.map((point, index) => {
              const Icon = point.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center bg-white/20"><Icon size={32} /></div>
                  <h3 className="font-bold text-xl mb-2">{point.text}</h3>
                  <p className="text-gray-200">{point.description}</p>
                </div>
              );
            })}
          </div>
          <p className="text-center text-gray-200 max-w-3xl mx-auto">{earningData.description}</p>
        </div>
      </FadeInUp>

      {/* ===== HOW IT WORKS STEPS ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: PRIMARY_COLOR }}>How It Works</h2>
          <div className="space-y-16">
            {stepsData.map((step, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}>
                <div className="flex-1">
                  <div className="inline-block px-4 py-1 rounded-full text-white text-sm mb-4" style={{ backgroundColor: ACCENT_COLOR }}>{step.step}</div>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{step.title}</h3>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  {step.subtext && <p className="text-gray-500 italic mb-4">{step.subtext}</p>}
                  {step.badge && (
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <p className="font-semibold mb-2">{step.badge}</p>
                      <p className="text-gray-600 text-sm mb-2">{step.badgeDesc}</p>
                      <p className="text-sm font-medium text-green-600">{step.badgeFeature}</p>
                    </div>
                  )}
                  <Link href={step.ctaLink} className="inline-flex items-center gap-2 px-6 py-2 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                    {step.ctaText} <FaArrowRight />
                  </Link>
                  {step.note && <p className="text-sm text-gray-500 mt-2">{step.note}</p>}
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="w-64 h-64 bg-gray-200 rounded-2xl flex items-center justify-center">
                    <span className="text-gray-400 text-6xl font-bold">{step.step.split(" ")[1]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeInUp>

      {/* ===== BENEFITS SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>What's In It for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {benefitsData.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
                  <div className="w-12 h-12 mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: PRIMARY_COLOR + "15" }}><Icon size={24} style={{ color: PRIMARY_COLOR }} /></div>
                  <h3 className="font-bold text-lg mb-2" style={{ color: PRIMARY_COLOR }}>{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== TESTIMONIALS ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>What our Affiliates Are Saying</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {testimonialsData.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 shadow-md">
                <div className="flex gap-1 mb-4">{[...Array(5)].map((_, i) => <FaStar key={i} className="text-yellow-400" />)}</div>
                <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
                <div><h4 className="font-bold text-gray-800">{testimonial.author}</h4><p className="text-sm text-gray-500">{testimonial.title}</p></div>
              </div>
            ))}
          </div>
        </div>
      </FadeInUp>

      {/* ===== WHY SIGN UP ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Why Sign Up?</h2>
          <p className="text-center text-gray-200 max-w-2xl mx-auto mb-12">Discover a program that pays you to help others succeed. Whether you're looking for extra income, recognition, or the satisfaction of making an impact — EximData delivers all three.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whySignUpData.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center bg-white/20"><Icon size={40} /></div>
                  <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-200">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== EximData ADVANTAGE ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>The EximData Advantage</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">Over 700+ affiliates have helped more than 6,000+ businesses grow using EximData's data — without cold outreach, heavy selling, or complex tools.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="p-4"><FaDollarSign className="mx-auto text-3xl mb-2" style={{ color: ACCENT_COLOR }} /><p className="font-semibold">Start Earning $1,000+/month</p></div>
            <div className="p-4"><FaTimes className="mx-auto text-3xl mb-2" style={{ color: ACCENT_COLOR }} /><p className="font-semibold">No more wasting time on low-paying programs</p></div>
            <div className="p-4"><FaClock className="mx-auto text-3xl mb-2" style={{ color: ACCENT_COLOR }} /><p className="font-semibold">Get started in minutes, not weeks</p></div>
          </div>
          <Link href="/affiliate/join" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
            Join EximData Now — It's Free <FaArrowRight />
          </Link>
        </div>
      </FadeInUp>

      {/* ===== FAQ SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Frequently Asked Questions</h2>
          <p className="text-center text-gray-600 mb-12">Get to Know EximData Better</p>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqData.map((faq, index) => (
              <div key={index} className="border rounded-lg overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full text-left p-5 font-semibold flex justify-between items-center hover:bg-gray-50 transition" style={{ color: PRIMARY_COLOR }}>
                  {faq.question} <FaQuestionCircle className={openFaq === index ? "transform rotate-180" : ""} />
                </button>
                {openFaq === index && <div className="p-5 pt-0 text-gray-600">{faq.answer}</div>}
              </div>
            ))}
          </div>
          <div className="text-center mt-8"><Link href="/faq" className="font-semibold hover:underline" style={{ color: PRIMARY_COLOR }}>View All FAQs →</Link></div>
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
                  <p><strong>Email:</strong> contact@eximdata.invalid</p>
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