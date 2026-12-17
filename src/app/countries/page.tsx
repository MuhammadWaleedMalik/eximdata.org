"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaSearch, FaFilter, FaSort, FaStar, FaEye, FaDownload, 
  FaChevronDown, FaChevronUp, FaArrowRight, FaCheckCircle,
  FaGlobe, FaFileAlt, FaDatabase, FaCalendarAlt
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
// COUNTRIES TRADE DATA - Excel-like format
// ============================================================================
const countriesData = [
  { id: 1, name: "Afghanistan", type: "Export", coverage: "100%", dataFrom: "01-Sep-2024", dataUpdated: "31-Jan-2026", frequency: "Monthly", shipments: "145,140", rating: 4.9, plan: "Free" },
  { id: 2, name: "Afghanistan", type: "Import", coverage: "100%", dataFrom: "01-Sep-2024", dataUpdated: "27-Jan-2026", frequency: "Monthly", shipments: "49,677", rating: 4.9, plan: "Free" },
  { id: 3, name: "Angola", type: "Export", coverage: "100%", dataFrom: "01-Jan-2025", dataUpdated: "01-Apr-2026", frequency: "Monthly", shipments: "2,051", rating: 4.9, plan: "Free" },
  { id: 4, name: "Angola", type: "Import", coverage: "100%", dataFrom: "01-Jan-2025", dataUpdated: "01-Apr-2026", frequency: "Monthly", shipments: "363,051", rating: 4.9, plan: "Free" },
  { id: 5, name: "Armenia", type: "Export", coverage: "100%", dataFrom: "01-Jan-2025", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "141,814", rating: 4.9, plan: "Free" },
  { id: 6, name: "Armenia", type: "Import", coverage: "100%", dataFrom: "01-Jan-2025", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "2,438,791", rating: 4.9, plan: "Free" },
  { id: 7, name: "Bangladesh", type: "Export", coverage: "100%", dataFrom: "01-Oct-2019", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "14,967,119", rating: 4.9, plan: "Startup" },
  { id: 8, name: "Bangladesh", type: "Import", coverage: "100%", dataFrom: "01-Oct-2019", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "24,523,110", rating: 4.9, plan: "Startup" },
  { id: 9, name: "Bolivia", type: "Export", coverage: "100%", dataFrom: "01-Jan-2024", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "219,087", rating: 4.9, plan: "SME-Corporate" },
  { id: 10, name: "Bolivia", type: "Import", coverage: "100%", dataFrom: "01-Jan-2016", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "16,770,670", rating: 4.9, plan: "SME-Corporate" },
  { id: 11, name: "Botswana", type: "Export", coverage: "100%", dataFrom: "01-Jan-2021", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "823,629", rating: 4.9, plan: "Free" },
  { id: 12, name: "Botswana", type: "Import", coverage: "100%", dataFrom: "01-Jan-2021", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "8,762,769", rating: 4.9, plan: "Free" },
  { id: 13, name: "Brazil", type: "Export", coverage: "100%", dataFrom: "01-Apr-2021", dataUpdated: "30-Nov-2023", frequency: "Monthly", shipments: "2,398,503", rating: 4.9, plan: "SME-Corporate" },
  { id: 14, name: "Brazil", type: "Import", coverage: "100%", dataFrom: "01-Apr-2021", dataUpdated: "01-Nov-2025", frequency: "Monthly", shipments: "14,577,272", rating: 4.9, plan: "SME-Corporate" },
  { id: 15, name: "Burundi", type: "Export", coverage: "100%", dataFrom: "01-Feb-2023", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "94,483", rating: 4.9, plan: "Free" },
  { id: 16, name: "Burundi", type: "Import", coverage: "100%", dataFrom: "01-Jan-2023", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "1,202,809", rating: 4.9, plan: "Free" },
  { id: 17, name: "Cameroon", type: "Export", coverage: "100%", dataFrom: "03-Jan-2022", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "221,683", rating: 4.9, plan: "Free" },
  { id: 18, name: "Cameroon", type: "Import", coverage: "100%", dataFrom: "01-Jan-2021", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "2,521,852", rating: 4.9, plan: "Free" },
  { id: 19, name: "Colombia", type: "Export", coverage: "100%", dataFrom: "02-Jan-2015", dataUpdated: "28-Feb-2026", frequency: "Monthly", shipments: "13,024,581", rating: 4.9, plan: "SME-Corporate" },
  { id: 20, name: "Colombia", type: "Import", coverage: "100%", dataFrom: "01-Jan-2015", dataUpdated: "28-Feb-2026", frequency: "Monthly", shipments: "37,695,246", rating: 4.9, plan: "SME-Corporate" },
  { id: 21, name: "Ecuador", type: "Export", coverage: "100%", dataFrom: "01-Jan-2016", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "13,712,046", rating: 4.9, plan: "SME-Corporate" },
  { id: 22, name: "Ecuador", type: "Import", coverage: "100%", dataFrom: "01-Jan-2016", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "116,074,598", rating: 4.9, plan: "SME-Corporate" },
  { id: 23, name: "Ghana", type: "Export", coverage: "100%", dataFrom: "01-Jan-2022", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "581,957", rating: 4.9, plan: "Free" },
  { id: 24, name: "Ghana", type: "Import", coverage: "100%", dataFrom: "01-Jan-2021", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "12,185,234", rating: 4.9, plan: "Free" },
  { id: 25, name: "Indonesia", type: "Export", coverage: "100%", dataFrom: "01-Jan-2019", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "69,359,752", rating: 4.9, plan: "SME-Corporate" },
  { id: 26, name: "Indonesia", type: "Import", coverage: "100%", dataFrom: "01-Jan-2019", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "160,837,503", rating: 4.9, plan: "SME-Corporate" },
  { id: 27, name: "Kenya", type: "Export", coverage: "100%", dataFrom: "01-Jan-2025", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "2,001,027", rating: 4.9, plan: "Free" },
  { id: 28, name: "Kenya", type: "Import", coverage: "100%", dataFrom: "01-Jan-2018", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "11,512,326", rating: 4.9, plan: "Free" },
  { id: 29, name: "Malaysia", type: "Export", coverage: "100%", dataFrom: "01-Jan-2024", dataUpdated: "28-Feb-2026", frequency: "Monthly", shipments: "43,775,964", rating: 4.9, plan: "SME-Corporate" },
  { id: 30, name: "Malaysia", type: "Import", coverage: "100%", dataFrom: "01-Jan-2024", dataUpdated: "28-Feb-2026", frequency: "Monthly", shipments: "58,650,877", rating: 4.9, plan: "SME-Corporate" },
  { id: 31, name: "Mexico", type: "Export", coverage: "100%", dataFrom: "02-Jan-2016", dataUpdated: "28-Feb-2026", frequency: "Monthly", shipments: "143,497,831", rating: 4.9, plan: "SME-Corporate" },
  { id: 32, name: "Mexico", type: "Import", coverage: "100%", dataFrom: "01-Jan-2016", dataUpdated: "28-Feb-2026", frequency: "Monthly", shipments: "305,195,269", rating: 4.9, plan: "SME-Corporate" },
  { id: 33, name: "Pakistan", type: "Export", coverage: "100%", dataFrom: "01-Jan-2020", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "9,945,652", rating: 4.9, plan: "Free" },
  { id: 34, name: "Pakistan", type: "Import", coverage: "100%", dataFrom: "01-Jan-2020", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "18,860,955", rating: 4.9, plan: "Free" },
  { id: 35, name: "Philippines", type: "Export", coverage: "100%", dataFrom: "01-Jan-2020", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "13,280,782", rating: 4.9, plan: "Free" },
  { id: 36, name: "Philippines", type: "Import", coverage: "100%", dataFrom: "01-Jan-2020", dataUpdated: "30-Apr-2026", frequency: "Monthly", shipments: "48,162,578", rating: 4.9, plan: "Free" },
  { id: 37, name: "Turkey", type: "Export", coverage: "100%", dataFrom: "15-Oct-2016", dataUpdated: "23-Feb-2026", frequency: "Monthly", shipments: "89,918,615", rating: 4.9, plan: "SME-Corporate" },
  { id: 38, name: "Turkey", type: "Import", coverage: "100%", dataFrom: "01-Jan-2020", dataUpdated: "10-Mar-2026", frequency: "Monthly", shipments: "59,355,419", rating: 4.9, plan: "SME-Corporate" },
  { id: 39, name: "Uganda", type: "Export", coverage: "100%", dataFrom: "01-Jan-2018", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "1,838,473", rating: 4.9, plan: "Free" },
  { id: 40, name: "Uganda", type: "Import", coverage: "100%", dataFrom: "01-Jan-2018", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "13,248,152", rating: 4.9, plan: "Free" },
  { id: 41, name: "Ukraine", type: "Export", coverage: "100%", dataFrom: "01-Jan-2016", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "11,746,440", rating: 4.9, plan: "Free" },
  { id: 42, name: "Ukraine", type: "Import", coverage: "100%", dataFrom: "01-Jan-2016", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "49,907,442", rating: 4.9, plan: "Free" },
  { id: 43, name: "United States", type: "Import", coverage: "100%", dataFrom: "01-Jan-2011", dataUpdated: "05-May-2026", frequency: "Daily", shipments: "220,870,938", rating: 4.9, plan: "SME-Corporate" },
  { id: 44, name: "Vietnam", type: "Export", coverage: "100%", dataFrom: "01-Oct-2019", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "323,232,823", rating: 4.9, plan: "SME-Corporate" },
  { id: 45, name: "Vietnam", type: "Import", coverage: "100%", dataFrom: "11-Jan-2019", dataUpdated: "31-Mar-2026", frequency: "Monthly", shipments: "393,818,171", rating: 4.9, plan: "SME-Corporate" },
];

// ============================================================================
// FILTER OPTIONS
// ============================================================================
const filterOptions = {
  plans: ["All", "Free", "Startup", "SME-Corporate"],
  dataTypes: ["All", "Detailed", "One Side", "Detailed Mirror"],
  continents: ["All", "Africa", "Asia", "Europe", "North America", "South America", "Australia/Oceania"],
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
export default function Countries() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("All");
  const [selectedDataType, setSelectedDataType] = useState("All");
  const [selectedContinent, setSelectedContinent] = useState("All");
  const [sortField, setSortField] = useState<string>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const filteredCountries = countriesData.filter(country => {
    if (selectedPlan !== "All" && country.plan !== selectedPlan) return false;
    if (searchTerm && !country.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const sortedCountries = [...filteredCountries].sort((a, b) => {
    let aVal = a[sortField as keyof typeof a];
    let bVal = b[sortField as keyof typeof b];
    if (sortField === "shipments") {
      aVal = parseInt(a.shipments.replace(/,/g, ""));
      bVal = parseInt(b.shipments.replace(/,/g, ""));
    }
    if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
    if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedCountries.length / itemsPerPage);
  const paginatedCountries = sortedCountries.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(prev => prev === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return <FaChevronDown className="text-gray-400 text-xs" />;
    return sortDirection === "asc" ? <FaChevronUp className="text-primary" /> : <FaChevronDown className="text-primary" />;
  };

  return (
    <div className="min-h-screen">
      
      {/* ===== HERO SECTION ===== */}
      <section className="py-12" style={{ backgroundColor: BG_LIGHT }}>
        <div className="container mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>Global Export Import Trade Data of 203 Countries</h1>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>📅 10-May-2026</span>
            <span>🏠 Home &gt; Global Trade Data</span>
          </div>
        </div>
      </section>

      {/* ===== SEARCH BAR ===== */}
      <section className="py-6" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex gap-2">
              <input type="text" placeholder="Product/HSN Code" className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:border-primary" />
              <input type="text" placeholder="Company" className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:border-primary" />
              <button className="px-6 py-3 rounded-lg font-semibold text-white" style={{ backgroundColor: PRIMARY_COLOR }}><FaSearch className="inline mr-2" /> Search</button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-4">
            <button className="text-sm text-primary hover:underline">Upload Status</button>
            <button className="text-sm text-primary hover:underline">View By Alphabetical Order</button>
            <button className="text-sm text-primary hover:underline">Exclusive Datacrown</button>
          </div>
        </div>
      </section>

      {/* ===== FILTERS SECTION ===== */}
      <section className="py-6" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-6">
            <div><h3 className="font-bold mb-2">Plan</h3><div className="space-y-1">{filterOptions.plans.map(plan => <label key={plan} className="flex items-center gap-2 text-sm"><input type="radio" name="plan" checked={selectedPlan === plan} onChange={() => setSelectedPlan(plan)} /> {plan}</label>)}</div></div>
            <div><h3 className="font-bold mb-2">Data Type</h3><div className="space-y-1">{filterOptions.dataTypes.map(type => <label key={type} className="flex items-center gap-2 text-sm"><input type="radio" name="dataType" checked={selectedDataType === type} onChange={() => setSelectedDataType(type)} /> {type}</label>)}</div></div>
            <div><h3 className="font-bold mb-2">Continents</h3><div className="space-y-1">{filterOptions.continents.map(continent => <label key={continent} className="flex items-center gap-2 text-sm"><input type="radio" name="continent" checked={selectedContinent === continent} onChange={() => setSelectedContinent(continent)} /> {continent}</label>)}</div></div>
          </div>
        </div>
      </section>

      {/* ===== EXCEL-LIKE TABLE ===== */}
      <FadeInUp className="py-8" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="p-3 text-left cursor-pointer" onClick={() => handleSort("name")}>Countries <SortIcon field="name" /></th>
                  <th className="p-3 text-left cursor-pointer" onClick={() => handleSort("type")}>Type <SortIcon field="type" /></th>
                  <th className="p-3 text-left cursor-pointer" onClick={() => handleSort("coverage")}>Coverage <SortIcon field="coverage" /></th>
                  <th className="p-3 text-left cursor-pointer" onClick={() => handleSort("dataFrom")}>Data From <SortIcon field="dataFrom" /></th>
                  <th className="p-3 text-left cursor-pointer" onClick={() => handleSort("dataUpdated")}>Data Updated <SortIcon field="dataUpdated" /></th>
                  <th className="p-3 text-left cursor-pointer" onClick={() => handleSort("frequency")}>Update Frequency <SortIcon field="frequency" /></th>
                  <th className="p-3 text-left cursor-pointer" onClick={() => handleSort("shipments")}>Shipment Count <SortIcon field="shipments" /></th>
                  <th className="p-3 text-left">Data Fields</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedCountries.map((country, idx) => (
                  <tr key={country.id} className={`${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} border-b hover:bg-gray-100 transition`}>
                    <td className="p-3 font-medium">{country.name}</td>
                    <td className="p-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${country.type === "Export" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>{country.type}</span></td>
                    <td className="p-3">{country.coverage}</td>
                    <td className="p-3">{country.dataFrom}</td>
                    <td className="p-3">{country.dataUpdated}</td>
                    <td className="p-3">{country.frequency}</td>
                    <td className="p-3">{country.shipments}</td>
                    <td className="p-3"><button className="text-primary text-sm hover:underline">View {country.type === "Export" ? "Bill of Lading" : "Bill of Lading"} - Sample</button></td>
                    <td className="p-3"><button className="px-3 py-1 bg-primary text-white rounded text-sm hover:opacity-90">Get Free Trial</button></td>
                  </tr>
                ))}
              </tbody>
             </table>
          </div>
          
          {/* Pagination */}
          <div className="flex justify-between items-center mt-6">
            <div className="text-sm text-gray-500">Showing {((currentPage-1)*itemsPerPage)+1} to {Math.min(currentPage*itemsPerPage, sortedCountries.length)} of {sortedCountries.length} entries</div>
            <div className="flex gap-2">
              <button onClick={() => setCurrentPage(prev => Math.max(1, prev-1))} disabled={currentPage === 1} className="px-3 py-1 border rounded disabled:opacity-50">Previous</button>
              <span className="px-3 py-1 bg-primary text-white rounded">{currentPage}</span>
              <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev+1))} disabled={currentPage === totalPages} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== EximData EXTENSIVE DATA SECTION ===== */}
      <FadeInUp className="py-12" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow"><h3 className="font-bold">New Free Trial</h3><p>Detailed: 54 | One Side: 9 | Detailed Mirror: 145</p></div>
            <div className="bg-white p-4 rounded-lg shadow"><h3 className="font-bold">Startup</h3><p>Detailed: 54 | One Side: 9 | Detailed Mirror: 145</p></div>
            <div className="bg-white p-4 rounded-lg shadow"><h3 className="font-bold">SME</h3><p>Detailed: 54 | One Side: 9 | Detailed Mirror: 145</p></div>
            <div className="bg-white p-4 rounded-lg shadow"><h3 className="font-bold">Corporate</h3><p>Detailed: 54 | One Side: 9 | Detailed Mirror: 145</p></div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== GROW YOUR BUSINESS SECTION ===== */}
      <FadeInUp className="py-16" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Grow your Export Import business</h2>
          <p className="mb-6">Specific features designed to grow your import export business.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-6 py-2 bg-white text-primary rounded-lg font-semibold">Get Free 7-Day Trial</button>
            <button className="px-6 py-2 border-2 border-white rounded-lg font-semibold hover:bg-white hover:text-primary transition">Consult an Expert</button>
          </div>
        </div>
      </FadeInUp>

      {/* ===== HOW EximData CAN HELP SECTION ===== */}
      <FadeInUp className="py-16" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-center">
            <div className="p-4"><div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-2">👥</div><p className="font-semibold">Buyer</p><p className="text-xs text-gray-500">Requires Paid Subscription</p></div>
            <div className="p-4"><div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-2">🏭</div><p className="font-semibold">Supplier</p><p className="text-xs text-gray-500">Requires Paid Subscription</p></div>
            <div className="p-4"><div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-2">📦</div><p className="font-semibold">Product</p><p className="text-xs text-gray-500">Requires Paid Subscription</p></div>
            <div className="p-4"><div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-2">🌍</div><p className="font-semibold">Market</p><p className="text-xs text-gray-500">Requires Paid Subscription</p></div>
            <div className="p-4"><div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-2">📊</div><p className="font-semibold">Competition</p><p className="text-xs text-gray-500">Requires Paid Subscription</p></div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== REVIEWS SECTION ===== */}
      <FadeInUp className="py-16" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Honest Reviews from our Customers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="bg-white p-6 rounded-xl shadow"><div className="flex gap-1 mb-3">{[...Array(5)].map((_,i) => <FaStar key={i} className="text-yellow-400"/>)}</div><p className="italic text-gray-600">"Thanks to EximData, my profits have gone up by 40%..."</p><h4 className="font-bold mt-3">Rashid</h4><p className="text-sm text-gray-500">Manager Procurement</p></div>
            <div className="bg-white p-6 rounded-xl shadow"><div className="flex gap-1 mb-3">{[...Array(5)].map((_,i) => <FaStar key={i} className="text-yellow-400"/>)}</div><p className="italic text-gray-600">"Due to EximData reports, we reduced import duty by 30%..."</p><h4 className="font-bold mt-3">Ana Bush</h4><p className="text-sm text-gray-500">General Manager Supply Chain</p></div>
            <div className="bg-white p-6 rounded-xl shadow"><div className="flex gap-1 mb-3">{[...Array(5)].map((_,i) => <FaStar key={i} className="text-yellow-400"/>)}</div><p className="italic text-gray-600">"EximData helped me discover a new product with 50% margin..."</p><h4 className="font-bold mt-3">Johannes Ohl</h4><p className="text-sm text-gray-500">Head - Sales & Business Development</p></div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== PRICING SECTION ===== */}
      <FadeInUp className="py-16" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Explore our exciting pricing</h2>
          <p className="text-center text-gray-600 mb-8">EximData's Solution gives you 100x return in Six Months!</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="border rounded-xl p-6 text-center"><h3 className="text-xl font-bold">New Free Trial</h3><p className="text-3xl font-bold text-primary mb-2">$0</p><button className="w-full py-2 bg-primary text-white rounded-lg">Sign Up</button></div>
            <div className="border rounded-xl p-6 text-center relative"><div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-xs px-2 py-0.5 rounded-full">Bestseller</div><h3 className="text-xl font-bold">Startup</h3><p className="text-3xl font-bold text-primary mb-2">$1,500<small className="text-sm">/Annually</small></p><button className="w-full py-2 bg-primary text-white rounded-lg">Sign Up</button></div>
            <div className="border rounded-xl p-6 text-center"><h3 className="text-xl font-bold">SME</h3><p className="text-3xl font-bold text-primary mb-2">$4,500<small className="text-sm">/Annually</small></p><button className="w-full py-2 bg-primary text-white rounded-lg">Sign Up</button></div>
            <div className="border rounded-xl p-6 text-center"><h3 className="text-xl font-bold">Corporate</h3><p className="text-3xl font-bold text-primary mb-2">$9,600<small className="text-sm">/Annually</small></p><button className="w-full py-2 bg-primary text-white rounded-lg">Sign Up</button></div>
          </div>
        </div>
      </FadeInUp>

    </div>
  );
}