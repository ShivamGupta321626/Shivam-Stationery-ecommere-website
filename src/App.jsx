import React, { useState } from 'react';
// 🔗 Local config file se shop info connect:
import { shopInfo } from './config/shopinfo';

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = [
    "ALL",
    "SAFETY MATERIALS",
    "LONGBOOKS",
    "CLEANING MATERIALS",
    "PENS, MARKERS",
    "REGISTER"
  ];

  const sampleProducts = [
    { id: 1, name: "Classmate Premium A4 Longbook (200 Pages)", price: 65, mrp: 80 },
    { id: 2, name: "Doms Groove Graphite Pencils (Pack of 10)", price: 45, mrp: 60 },
    { id: 3, name: "Heavy Duty Rubber Safety Gloves (Yellow)", price: 149, mrp: 249 },
    { id: 4, name: "Hardbound Account Register No. 4 (300 Pages)", price: 190, mrp: 250 }
  ];

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased text-gray-900">
      
      {/* 📞 1. TOP CONTACT BAR */}
      <div className="bg-[#111] text-white text-xs py-2 px-4 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 font-bold">
            <span className="text-yellow-400">📞 Phone: <span className="text-white font-medium">{shopInfo?.phone}</span></span>
            <span className="text-gray-600 hidden sm:inline">|</span>
            <span className="text-yellow-400">✉️ Email: <span className="text-white font-medium">{shopInfo?.email}</span></span>
          </div>
          <div className="text-yellow-400 font-bold">🕒 Timing: <span className="text-white font-medium">{shopInfo?.timing}</span></div>
        </div>
      </div>

      {/* 🟦 2. MAIN HEADER */}
      <header className="bg-[#131921] text-white p-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📚</span>
            <div className="text-left">
              <h1 className="text-xl font-bold tracking-wider text-white m-0">SHIVAM <span className="text-yellow-400">STATIONERY</span></h1>
              <span className="text-xs text-gray-400 block font-semibold tracking-widest -mt-1">MART</span>
            </div>
          </div>

          <div className="flex items-center gap-2 border border-gray-700 p-2 rounded bg-[#1f2631] min-w-[130px]">
            <span className="text-xl text-yellow-400">📍</span>
            <div className="text-left text-xs leading-tight">
              <span className="text-gray-400 block">Deliver to</span>
              <strong className="text-white">India</strong>
            </div>
          </div>

          <div className="flex-grow max-w-2xl w-full flex items-center">
            <input type="text" className="w-full p-2.5 rounded-l text-black focus:outline-none border-2 border-transparent focus:border-yellow-500 text-sm" placeholder="Search Registers, Safety Materials, Pens..." />
            <button className="bg-[#febd69] text-gray-900 px-6 py-2.5 rounded-r font-bold hover:bg-[#f3a847] transition text-sm">🔍 Search</button>
          </div>

          <div className="relative flex items-center gap-2 p-2 rounded hover:bg-gray-800 cursor-pointer transition">
            <span className="text-3xl">🛒</span>
            <span className="absolute -top-1 -right-1 bg-yellow-500 text-gray-900 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>
            <span className="font-semibold text-sm hidden sm:inline">Basket</span>
          </div>
        </div>
      </header>

      {/* 🟩 3. NAVIGATION BAR */}
      <nav className="bg-[#232f3e] text-white py-2.5 px-4 shadow-inner overflow-x-auto whitespace-nowrap">
        <div className="max-w-7xl mx-auto flex items-center gap-6 text-xs font-bold tracking-wider uppercase">
          {categories.map((cat) => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`pb-1 border-b-2 font-bold transition-colors ${activeCategory === cat ? 'border-yellow-400 text-yellow-400' : 'border-transparent text-gray-200 hover:text-yellow-400'}`}
            >
              {cat === "ALL" && "☰ "} {cat}
            </button>
          ))}
        </div>
      </nav>

      {/* 🟧 4. MAIN BODY */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        
        {/* Banner Slider */}
        <div className="w-full h-44 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-lg shadow-sm border border-gray-300 flex items-center justify-between px-6 mb-8">
          <button className="text-3xl text-gray-500 font-bold">‹</button>
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-700 tracking-tight">&lt; IMAGES / ADD SECTIONS SLIDER &gt;</h2>
            <p className="text-xs uppercase tracking-widest text-gray-600 mt-1 font-semibold">Bulk Stationery & Safety Equipment Portal</p>
          </div>
          <button className="text-3xl text-gray-500 font-bold">›</button>
        </div>

        {/* 🟨 5. PRODUCTS GRID */}
        <div className="text-left">
          <h3 className="text-sm font-bold text-gray-800 uppercase tracking-widest border-b border-gray-300 pb-2 mb-6">⚡ Top Selling Items ({activeCategory})</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {sampleProducts.map((product) => (
              <div key={product.id} className="bg-white border border-gray-200 rounded p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                <div>
                  <div className="w-full h-40 bg-gray-50 rounded mb-3 flex items-center justify-center text-gray-400 text-xs font-mono border border-dashed border-gray-300">[ Image ]</div>
                  <h4 className="font-semibold text-gray-800 text-sm line-clamp-2">{product.name}</h4>
                  <p className="text-xs text-green-600 font-medium mt-1">Available</p>
                </div>
                <div className="mt-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-gray-900">₹{product.price}</span>
                    <span className="text-xs text-gray-400 line-through">M.R.P: ₹{product.mrp}</span>
                  </div>
                  <button onClick={() => setCartCount(c => c + 1)} className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-950 font-semibold py-2 rounded-full mt-3 text-xs shadow-sm transition">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* 🟦 6. FOOTER (Details abhi bhi yahin hain) */}
      <footer className="bg-[#1f2631] text-white text-xs py-10 mt-16 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div>
            <h5 className="font-bold text-yellow-400 mb-3 text-sm uppercase">Shivam Stationery Mart</h5>
            <p className="text-gray-300 leading-relaxed">Your wholesale partner for registers, notebooks, safety materials and store cleanings.</p>
          </div>
          <div>
            <h5 className="font-bold text-yellow-400 mb-3 text-sm uppercase">📍 Store Location</h5>
            <p className="text-white leading-relaxed font-medium bg-[#131921] p-3 rounded border border-gray-700">{shopInfo?.address}</p>
          </div>
          <div>
            <h5 className="font-bold text-yellow-400 mb-3 text-sm uppercase">📞 Contact Info</h5>
            <p className="mb-2 text-yellow-400 font-bold">Phone: <span className="text-white font-normal block mt-0.5">{shopInfo?.phone}</span></p>
            <p className="text-yellow-400 font-bold">Email: <span className="text-white font-normal block mt-0.5">{shopInfo?.email}</span></p>
          </div>
        </div>
        <p className="text-center text-gray-500 mt-10 pt-4 border-t border-gray-800">© 2026 Shivam Stationery Mart. All Rights Reserved.</p>
      </footer>

    </div>
  );
}