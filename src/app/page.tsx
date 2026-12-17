"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaSearch, FaGlobe, FaUserTie, FaMoneyBillWave, FaHeadset, 
  FaChevronLeft, FaChevronRight, FaArrowRight, FaCheckCircle,
  FaChartLine, FaFileAlt, FaUsers, FaStar, FaPlay, FaPause
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";
const BG_WHITE = "#ffffff";
const BG_DARK = "#1a1a2e";

// ============================================================================
// BACKGROUND VIDEO
// ============================================================================
const heroVideo = {
  videoUrl: "https://www.volza.com/img/home/homepagebackground.mp4",
  heading: "1 Million Users • 203 Countries",
  subheading: "Choose the Largest & Most Trusted Export-Import Trade Data Platform - No Risks, No Regrets.",
  description: "Backed by 30 Years of Experience, Global & Reliable Data, and 24/7 Fanatical Support.",
  placeholder: "Product/HSN Code",
  recentSearches: ["Get Free 7-Day Trial"],
};

// ============================================================================
// FEATURES DATA (4 cards)
// ============================================================================
const featuresData = [
  {
    icon: FaGlobe,
    title: "Largest coverage with exclusive access",
    description: "Access verified data from 203 countries-including many that others don't cover-giving you a truly global edge in discovering the right opportunities.",
  },
  {
    icon: FaUserTie,
    title: "Verified key decision makers",
    description: "Gain direct access to Phone, Email and LinkedIn of Key decision makers ensuring you reach the right people quickly.",
  },
  {
    icon: FaMoneyBillWave,
    title: "100% money-back guarantee",
    description: "We're fully committed to your satisfaction. If you're not completely happy, we'll refund your purchase—no questions asked.",
  },
  {
    icon: FaHeadset,
    title: "24/7 dedicated support",
    description: "Our expert support team is available around the clock to assist with any questions or concerns, ensuring seamless service at all times.",
  },
];

// ============================================================================
// TRUSTED PARTNERS MARQUEE
// ============================================================================
const partnersData = [
  "/1.png",
  "/1.png",
  "/1.png",
];

// ============================================================================
// STATS DATA
// ============================================================================
const statsData = [
  { value: "3.126 Billion", label: "Shipments" },
  { value: "18.57 Million", label: "Visitors" },
  { value: "6.72 Billion", label: "Searches" },
];

// ============================================================================
// CONTINENTS & COUNTRIES DATA
// ============================================================================
const countriesData = {
  Asia: [
    { name: "Afghanistan", importShipments: "49.7K", exportShipments: "145.1K", importUpdated: "27-Jan-2026", exportUpdated: "31-Jan-2026", coverage: "100%", flag: "https://flagcdn.com/w80/af.png" },
    { name: "Armenia", importShipments: "2.4M", exportShipments: "141.8K", importUpdated: "31-Mar-2026", exportUpdated: "31-Mar-2026", coverage: "100%", flag: "https://flagcdn.com/w80/am.png" },
    { name: "Bangladesh", importShipments: "24.5M", exportShipments: "15.0M", importUpdated: "30-Apr-2026", exportUpdated: "30-Apr-2026", coverage: "100%", flag: "https://flagcdn.com/w80/bd.png" },
    { name: "Bhutan", importShipments: "135.8K", exportShipments: "21.8K", importUpdated: "05-May-2026", exportUpdated: "05-May-2026", coverage: "40%", flag: "https://flagcdn.com/w80/bt.png" },
    { name: "Brunei", importShipments: "22.4K", exportShipments: "768.2K", importUpdated: "05-May-2026", exportUpdated: "05-May-2026", coverage: "40%", flag: "https://flagcdn.com/w80/bn.png" },
    { name: "Cambodia", importShipments: "5.5M", exportShipments: "4.5M", importUpdated: "05-May-2026", exportUpdated: "05-May-2026", coverage: "40%", flag: "https://flagcdn.com/w80/kh.png" },
  ],
  Africa: [],
  "Australia/Oceania": [],
  Europe: [],
  "North America": [],
  "South America": [],
};

const continents = ["Asia", "Africa", "Australia/Oceania", "Europe", "North America", "South America"];

// ============================================================================
// PROBLEM/SOLUTION DATA
// ============================================================================
const problemSolutionData = [
  {
    problem: "Problem 2: Overwhelming & disorganized information",
    whyOthersFail: "Clunky interfaces and poor analytics bury users in irrelevant or outdated shipment records. Hours are wasted sifting through data with no clear direction toward high-value insights.",
    solution: "Advanced search & filtering + ready-to-use dashboards",
    solutions: [
      "3+ Billion Records, Instantly Accessible: High-speed querying helps you pinpoint exactly what you need—fast.",
      "Pre-Built Dashboards: Tailored for export-import, so you can start analyzing immediately.",
    ],
  },
];

// ============================================================================
// STEPS DATA
// ============================================================================
const stepsData = [
  {
    step: "Step 1",
    title: "Search",
    description: "Search for tailored trade opportunities in a vast global database to pinpoint the right products, suppliers, and buyers, then discover trends by leveraging detailed data patterns, market movements, and emerging insights empowering faster, well-informed decisions.",
    imageKey: "step1",
    imageOnRight: true,
  },
  {
    step: "Step 2",
    title: "Compare and Analyze",
    description: "Evaluate the data to identify the best opportunities and make informed choices by evaluating potential opportunities with ease by comparing relevant metrics, allowing you to zero in on the most profitable options and make confident, data-driven decisions.",
    imageKey: "step2",
    imageOnRight: false,
  },
  {
    step: "Step 3",
    title: "Shortlist",
    description: "Select the most promising products, companies, or markets to streamline your efforts for maximum impact, then connect with verified decision-makers using up-to-date contacts—securing deals faster and turning opportunities into real results.",
    imageKey: "step3",
    imageOnRight: true,
  },
];

// ============================================================================
// BLOG DATA
// ============================================================================
const blogData = [
  {
    title: "Finding Profitable Export Markets: A Practical Guide to HS Code Trade Data",
    readTime: "7 min",
    description: "Most exporters make the same costly mistake when they enter international markets. They choose countries based on assumptions, competitor activity, or wherever it seems obvious. The end result? Wasted resources, lost opportunities, and months of effort with little return.",
    author: "EximData Success Team",
    date: "06 Mar 2026",
    imageKey: "blog1",
  },
  {
    title: "Eco-Friendly Imports and Exports: How Data Drives Sustainable Trade Trends",
    readTime: "3 min",
    description: "Sustainability in Global Trade: Making Sure Eco-Friendly Goods Move Right In a time when climate woes and harming nature are big worries, making global trade green has gone from a cool idea to a must.",
    author: "EximData Success Team",
    date: "12 Jun 2025",
    imageKey: "blog2",
  },
  {
    title: "Accelerating Trade Decisions: AI-Powered Insights for Import-Export Professionals in 2025",
    readTime: "4 min",
    description: "In the fast world of world trade, being able to look at data well and quickly can make the difference between grabbing new chances or falling behind others.",
    author: "EximData Success Team",
    date: "11 Jun 2025",
    imageKey: "blog3",
  },
  {
    title: "Digital Trade Insights: How EximData Is Rendering Manual Search Obsolete",
    readTime: "3 min",
    description: "The Rise of Digital Trade Tools: Why Old Ways of Finding Buyers is Old News In the fast-moving world of global trade, digital tech has brought new times for exporters.",
    author: "EximData Success Team",
    date: "10 Jun 2025",
    imageKey: "blog4",
  },
  {
    title: "EximData's Comprehensive Guide to Export Compliance in the US and UAE for 2025",
    readTime: "3 min",
    description: "Exporting to the USA or UAE? Compliance Rules You Mustn't Skip in 2025: A Guide by Country for New Compliance",
    author: "EximData Success Team",
    date: "09 Jun 2025",
    imageKey: "blog5",
  },
  {
    title: "Harnessing Opportunities: India's Major Imports and Market Trends in 2025",
    readTime: "3 min",
    description: "Top 10 Most Imported Items in India for 2025 – Tips for Sellers By 2025, India is a key player in the world trade game.",
    author: "EximData Success Team",
    date: "05 Jun 2025",
    imageKey: "blog6",
  },
];

// ============================================================================
// CTA BUTTONS DATA
// ============================================================================
const ctaData = [
  { text: "Book a Free Demo", link: "/demo", primary: true },
  { text: "Signup For Free", link: "/register", primary: false },
  { text: "Customer Reviews", link: "/reviews", primary: false },
  { text: "View Plans and Pricing", link: "/pricing", primary: false },
];

// ============================================================================
// ANIMATION COMPONENTS
// ============================================================================
function FadeInUp({ children, delay = 0, className = "", style }: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  
  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);
  
  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className} style={style}>
      {children}
    </motion.div>
  );
}

function Marquee({ children }: { children: React.ReactNode }) {
  const marqueeRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;
    let scrollAmount = 0;
    const scrollWidth = marquee.scrollWidth / 2;
    const animate = () => {
      scrollAmount += 0.5;
      if (scrollAmount >= scrollWidth) scrollAmount = 0;
      if (marquee) marquee.scrollLeft = scrollAmount;
      requestAnimationFrame(animate);
    };
    const animation = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animation);
  }, []);
  
  return (
    <div ref={marqueeRef} className="overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
      <div className="flex gap-8 w-max items-center">
        {children}
        {children}
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HomePage() {
  const [selectedContinent, setSelectedContinent] = useState("Asia");
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const blogScrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const scrollBlog = (direction: "left" | "right") => {
    if (blogScrollRef.current) {
      const scrollAmount = 350;
      blogScrollRef.current.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  const checkBlogScroll = () => {
    if (blogScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = blogScrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    const container = blogScrollRef.current;
    if (container) {
      container.addEventListener("scroll", checkBlogScroll);
      checkBlogScroll();
      return () => container.removeEventListener("scroll", checkBlogScroll);
    }
  }, []);

  const selectedCountries = countriesData[selectedContinent as keyof typeof countriesData] || [];

  return (
    <div className="min-h-screen">
      
      {/* ===== PAGE 1: HERO WITH BACKGROUND VIDEO ===== */}
      <section className="relative h-screen z-10 min-h-[700px] flex items-center overflow-hidden">
        <video ref={videoRef} autoPlay loop muted playsInline className="absolute top-0 left-0 w-full h-full object-cover z-0" style={{ filter: "brightness(0.7)" }}>
          <source src={heroVideo.videoUrl} type="video/mp4" />
        </video>
        
        <div className="absolute top-4 right-4 z-20">
          <button onClick={toggleVideo} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 transition">
            {isVideoPlaying ? <FaPause className="text-white" /> : <FaPlay className="text-white ml-0.5" />}
          </button>
        </div>
        
        <div className="relative z-10 container mx-auto px-6 text-white">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{heroVideo.heading}</h1>
            <p className="text-xl md:text-2xl mb-4 font-semibold">{heroVideo.subheading}</p>
            <p className="text-lg mb-8 text-gray-200">{heroVideo.description}</p>
            
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex bg-white rounded-lg overflow-hidden">
                <input type="text" placeholder={heroVideo.placeholder} className="flex-1 px-4 py-3 text-gray-800 outline-none" />
                <button className="px-6 py-3 text-white font-semibold" style={{ backgroundColor: PRIMARY_COLOR }}><FaSearch className="inline mr-2" /> Search</button>
              </div>
            </div>
            <div className="mt-4 text-sm text-gray-300">Recent Searches: <span className="text-[#e8a735]">{heroVideo.recentSearches[0]}</span></div>
          </div>
        </div>
      </section>

      {/* ===== PAGE 2: FEATURES (4 cards in one row) ===== */}
      
        <div className="container mx-auto    px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuresData.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div key={index} whileHover={{ y: -8 }} className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: PRIMARY_COLOR + "15" }}>
                    <Icon size={32} style={{ color: PRIMARY_COLOR }} />
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: PRIMARY_COLOR }}>{feature.title}</h3>
                  <p className="text-gray-600 text-xl leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      
      
      {/* ===== PAGE 3: TRUSTED PARTNERS MARQUEE ===== */}
      <FadeInUp className="py-12" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-8" style={{ color: PRIMARY_COLOR }}>Trusted by Industry Leaders</h2>
          <Marquee>
            {partnersData.map((partner, idx) => (
              <img key={idx} src={partner} alt={`Partner ${idx + 1}`} className="h-24 w-auto grayscale hover:grayscale-0 transition" />
            ))}
          </Marquee>
        </div>
      </FadeInUp>

      {/* ===== PAGE 4: STATS SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-black bg-white rounded-2xl ">
            {statsData.map((stat, index) => (
              <motion.div key={index} whileHover={{ scale: 1.05 }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }}>
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 5: CONTINENTS & COUNTRIES COVERAGE ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: PRIMARY_COLOR }}>Global Trade Data Coverage</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold mb-4 pb-2 border-b" style={{ color: PRIMARY_COLOR, borderColor: PRIMARY_COLOR }}>Browse by Continent</h3>
                <div className="space-y-2">
                  {continents.map((continent) => (
                    <button key={continent} onClick={() => setSelectedContinent(continent)} className={`w-full text-left px-4 py-3 rounded-lg transition-all ${selectedContinent === continent ? "text-white font-semibold" : "hover:bg-gray-50"}`} style={selectedContinent === continent ? { backgroundColor: PRIMARY_COLOR } : {}}>
                      {continent}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{selectedContinent} Trade Data</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                  {selectedCountries.map((country, idx) => (
                    <div key={idx} className="border rounded-lg p-3 hover:shadow-md transition">
                      <div className="flex items-center gap-3 mb-2">
                        <img src={country.flag} alt={country.name} className="w-8 h-6 rounded object-cover" />
                        <h4 className="font-bold text-gray-800">{country.name}</h4>
                        <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700">{country.coverage}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div><span className="text-gray-500">Import:</span> <span className="font-semibold">{country.importShipments}</span><br /><span className="text-gray-400">Updated: {country.importUpdated}</span></div>
                        <div><span className="text-gray-500">Export:</span> <span className="font-semibold">{country.exportShipments}</span><br /><span className="text-gray-400">Updated: {country.exportUpdated}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 6: PROBLEM & SOLUTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{problemSolutionData[0].problem}</h3>
              <p className="text-gray-600 mb-4">{problemSolutionData[0].whyOthersFail}</p>
              <h4 className="text-xl font-bold mb-3" style={{ color: ACCENT_COLOR }}>{problemSolutionData[0].solution}</h4>
              <ul className="space-y-2">
                {problemSolutionData[0].solutions.map((sol, idx) => (
                  <li key={idx} className="flex items-start gap-2"><FaCheckCircle className="mt-1 text-green-500 flex-shrink-0" /><span className="text-gray-600">{sol}</span></li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <FaChartLine size={40} style={{ color: PRIMARY_COLOR }} />
                <h3 className="text-xl font-bold" style={{ color: PRIMARY_COLOR }}>EximData's Solution</h3>
              </div>
              <img src="https://placehold.co/500x300/1a5f7a/white?text=Solution+Dashboard" alt="Solution Dashboard" className="rounded-lg w-full" />
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 7: CLICKABLE IMAGE TO SIGNUP ===== */}
      <div className="w-full cursor-pointer hover:opacity-95 transition">
        <img src="/2.png" alt="Start Free Trial" className="w-full h-auto" />
      </div>

      {/* ===== PAGE 8: STEPS SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>How to grow your Export Import business by 30% in less than 90 days</h2>
          <p className="text-center text-gray-500 mb-12">by spending 45 minutes a week.</p>
          
          <div className="space-y-16">
            {stepsData.map((step, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.2 }} viewport={{ once: true }} className={`flex flex-col ${step.imageOnRight ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}>
                <div className="flex-1">
                  <div className="inline-block px-4 py-1 rounded-full text-white text-sm mb-4" style={{ backgroundColor: ACCENT_COLOR }}>{step.step}</div>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
                <div className="flex-1">
                  <img src={`https://www.volza.com/img/home/step-search.webp`} alt={step.title} className="rounded-xl shadow-lg w-full" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 9: IMAGE BANNER 1 ===== */}
      <div className="w-full cursor-pointer hover:opacity-95 transition">
        <img src="/3.png" alt="Why Choose EximData" className="w-full h-auto" />
      </div>

      {/* ===== PAGE 10: IMAGE BANNER 2 ===== */}
      <div className="w-full cursor-pointer hover:opacity-95 transition">
        <img src="/4.png" alt="Global Trade Intelligence" className="w-full h-auto" />
      </div>

      {/* ===== PAGE 11: BLOG SECTION (Horizontal Scroll) ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Latest Insights</h2>
          <p className="text-center text-gray-500 mb-12">Expert articles on global trade, data analytics, and market trends</p>
          
          <div className="relative">
            {showLeftArrow && (<button onClick={() => scrollBlog("left")} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition"><FaChevronLeft size={20} /></button>)}
            <div ref={blogScrollRef} className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {blogData.map((blog, idx) => (
                <div key={idx} className="flex-shrink-0 w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all">
                  <div className="h-40 bg-gray-300"><img src={`https://placehold.co/400x200/ccc/666?text=Blog`} alt={blog.title} className="w-full h-full object-cover" /></div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2"><span className="text-xs text-gray-500">{blog.readTime} read</span><span className="text-xs text-[#e8a735]">{blog.date}</span></div>
                    <h3 className="font-bold text-lg mb-2 line-clamp-2">{blog.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-3">{blog.description}</p>
                    <div className="flex justify-between items-center"><span className="text-xs text-gray-400">{blog.author}</span><button className="text-sm font-semibold" style={{ color: PRIMARY_COLOR }}>Read More →</button></div>
                  </div>
                </div>
              ))}
            </div>
            {showRightArrow && (<button onClick={() => scrollBlog("right")} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition"><FaChevronRight size={20} /></button>)}
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 12: CTA SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6 text-center text-black">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Ready to grow your business globally?</h2>
          <p className="text-xl mb-8">Explore the world's most powerful trade intelligence platform today.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {ctaData.map((cta, idx) => (
              <Link key={idx} href={cta.link} className={`px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105 ${cta.primary ? "text-[#1a5f7a] bg-[#35b1e3]" : "border-2 border-[#35b1e3] text-[#35b1e3] hover:bg-white hover:text-[#1a5f7a]"}`}>
                {cta.text}
              </Link>
            ))}
          </div>
        </div>
      </FadeInUp>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}