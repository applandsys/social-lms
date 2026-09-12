"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useSession } from "../../lib/auth-client";
import { Plus, Trophy, Flame, Shield, Search, Headphones, Watch, Speaker, Coffee, Gamepad, Camera, Smartphone, Briefcase, Tv, Award, Key, Tag, Book, ShoppingCart } from "lucide-react";

const CategoryPill = ({ label, active }: { label: string; active?: boolean }) => (
  <button className={`px-5 py-2 rounded-full font-medium text-sm transition-colors border ${
    active 
      ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900' 
      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50 dark:bg-[#242526] dark:text-gray-300 dark:border-gray-700'
  }`}>
    {label}
  </button>
);

const CompanyCard = ({ icon: Icon, title, subtitle, color }: any) => (
  <div className="flex items-center gap-3 bg-white dark:bg-[#242526] px-5 py-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm flex-1 min-w-[280px]">
    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color}`}>
      <Icon className="w-5 h-5 text-gray-800" />
    </div>
    <div>
      <h3 className="font-bold text-gray-900 dark:text-white text-sm">{title}</h3>
      <p className="text-gray-500 text-xs">{subtitle}</p>
    </div>
  </div>
);

const ProductCard = ({ title, icon: Icon, requiredTaka, isFree = false }: any) => {
  return (
    <div className="bg-white dark:bg-[#242526] rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col shadow-sm">
      {/* Image Area */}
      <div className="bg-gray-100 dark:bg-gray-800 h-40 flex items-center justify-center relative">
        <Icon className="w-16 h-16 text-gray-700 dark:text-gray-300" strokeWidth={1.5} />
        {isFree ? (
          <div className="absolute top-3 right-3 bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 border border-green-200">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> ফ্রি
          </div>
        ) : (
          <div className="absolute top-3 right-3 bg-red-50 text-red-600 text-xs font-bold px-3 py-1 rounded-full border border-red-100">
            আর মাত্র ৳{requiredTaka}
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-2">{title}</h3>
        {isFree ? (
          <p className="text-xs text-gray-500 mb-4 font-medium">২০০পয়েন্ট(৳২০) — ফ্রি</p>
        ) : (
          <p className="text-xs text-gray-500 mb-4 font-medium">২০০পয়েন্ট(৳২০) + ৳{requiredTaka} Total = ৳{20 + requiredTaka}</p>
        )}
        
        <label className="flex items-center gap-2 mb-4 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#b58b38] focus:ring-[#b58b38]" />
          <span className="text-xs text-gray-500">তুলনায় যোগ করুন</span>
        </label>
        
        <div className="mt-auto flex gap-2">
          <button className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 py-2.5 rounded-lg text-sm font-bold transition-colors">
            কার্টে যোগ
          </button>
          <button className="flex-1 bg-[#b58b38] hover:bg-[#a37c2f] text-white py-2.5 rounded-lg text-sm font-bold transition-colors">
            এখনি কিনুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default function MarketplacePage() {
  const { data: session } = useSession();
  const points = (session?.user as any)?.points || 0;
  const taka = Math.floor(points / 10);

  return (
    <div className="min-h-screen bg-[#f9fafb] dark:bg-[#18191a] text-gray-900 dark:text-gray-100 font-sans">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="pt-16 w-full flex justify-between gap-[20px] px-0">
        <div className="shrink-0">
          <Sidebar />
        </div>
        
        {/* Center Content Area */}
        <div className="flex-1 min-w-0 py-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-[30px]">
          
          {/* Top Search & Filter Bar */}
          <div className="flex flex-col gap-4">
            {/* Top Navbar inside Marketplace */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-[#242526] p-4 rounded-full border border-gray-100 dark:border-gray-800 shadow-sm mb-2">
              <div className="flex items-center gap-6 flex-1 min-w-[300px]">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white px-2 whitespace-nowrap">পয়েন্ট বাজার</h1>
                
                <div className="flex-1 max-w-md relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                  </div>
                  <input 
                    type="text" 
                    className="block w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-full leading-5 bg-gray-50 dark:bg-[#18191a] text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#b58b38] sm:text-sm transition-colors" 
                    placeholder="পণ্য খুঁজুন..." 
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-hide">
                <button className="bg-gray-50 hover:bg-gray-100 dark:bg-[#18191a] dark:hover:bg-gray-800 px-4 py-2 rounded-full text-sm font-medium border border-gray-100 dark:border-gray-800 flex items-center gap-2 text-gray-700 dark:text-gray-300 transition-colors whitespace-nowrap">
                  <ShoppingCart className="w-4 h-4 text-gray-600 dark:text-gray-400" /> কার্ট
                </button>
                <div className="bg-gray-50 dark:bg-[#18191a] px-4 py-2 rounded-full text-sm font-medium border border-gray-100 dark:border-gray-800 text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  মোট পণ্য — ১৭
                </div>
                <div className="bg-gray-50 dark:bg-[#18191a] px-4 py-2 rounded-full text-sm font-medium border border-gray-100 dark:border-gray-800 flex items-center gap-2 text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  <span className="text-[#b58b38]">💰</span> ব্যালেন্স — ৳ {taka}
                </div>
                <button className="bg-[#b58b38] hover:bg-[#a37c2f] text-white px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-colors whitespace-nowrap">
                  <Plus className="w-4 h-4" />
                  টাকা যোগ করুন
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
              <CategoryPill label="সব" active />
              <CategoryPill label="বেসিক" />
              <CategoryPill label="ইলেক্ট্রনিক্স" />
              <CategoryPill label="প্রিমিয়াম" />
              <CategoryPill label="ফ্রি" />
            </div>
            
            {/* Company Cards Row */}
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              <CompanyCard icon={Trophy} title="প্রিমিয়াম কোম্পানি" subtitle="একাধিক পণ্য অফার" color="bg-amber-100" />
              <CompanyCard icon={Flame} title="স্ট্যান্ডার্ড কোম্পানি" subtitle="লিমিটেড প্রোডাক্ট অফার" color="bg-orange-100" />
              <CompanyCard icon={Shield} title="ফ্রি কোম্পানি" subtitle="১০০% সুরক্ষিত পেমেন্ট" color="bg-red-100" />
            </div>
          </div>

          {/* Points & Wallet Banner */}
          <div className="bg-[#fdfbf7] dark:bg-[#242526] rounded-2xl border border-[#ece4d9] dark:border-gray-800 p-8 flex flex-col md:flex-row justify-between items-center md:items-start gap-8 shadow-sm">
            {/* Left Column: Points */}
            <div className="flex-1 w-full border-b md:border-b-0 md:border-r border-[#ece4d9] dark:border-gray-800 pb-8 md:pb-0 md:pr-8">
              <p className="text-gray-600 dark:text-gray-400 font-medium mb-4 text-sm md:text-base">বর্তমান পয়েন্ট ব্যালেন্স</p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl md:text-6xl font-bold text-[#b58b38] dark:text-[#d4af37]">{points}</span>
                <span className="text-gray-700 dark:text-gray-300 font-semibold text-lg md:text-xl">পয়েন্ট</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-semibold mb-4 text-base md:text-lg">এর মূল্যমান — ৳ {taka}</p>
              <p className="text-gray-500 dark:text-gray-500 text-xs md:text-sm leading-relaxed max-w-sm">
                রেট: ১০ পয়েন্ট = ১ টাকা। প্রতিটি পণ্যের সাথে কত টাকা যোগ করলে সেটি কেনা যাবে তা আলাদাভাবে দেখানো আছে।
              </p>
            </div>

            {/* Right Column: Wallet & Load Money */}
            <div className="flex-1 w-full bg-white dark:bg-[#18191a] rounded-xl border border-[#ece4d9] dark:border-gray-800 p-6 shadow-sm">
              <p className="text-gray-600 dark:text-gray-400 font-medium mb-4 text-sm md:text-base">আপনার যোগ করা টাকা</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl md:text-6xl font-bold text-gray-800 dark:text-gray-100">৳ ০</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-semibold mb-6 text-sm md:text-base">সর্বমোট কেনাকাটার ক্ষমতা — <span className="text-[#b58b38] dark:text-[#d4af37]">৳ {taka}</span></p>
              
              <button className="w-full bg-[#b58b38] hover:bg-[#a37c2f] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors mb-4 text-sm md:text-base">
                <Plus className="w-5 h-5" />
                মোবাইল ব্যাংকিং / কার্ড দিয়ে টাকা লোড করুন
              </button>
              
              <div className="flex flex-wrap gap-2">
                {['+ ৳৫০', '+ ৳১০০', '+ ৳২০০', '+ ৳৫০০'].map((amount, idx) => (
                  <button key={idx} className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-1.5 rounded-full text-sm font-medium transition-colors border border-gray-200 dark:border-gray-700">
                    {amount}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Free Products Banner */}
          <div className="bg-green-50 border border-green-200 rounded-xl px-5 py-4 shadow-sm">
            <h4 className="text-green-700 font-bold mb-3 flex items-center gap-2">
              <span className="bg-green-500 text-white w-4 h-4 flex items-center justify-center rounded text-xs font-bold px-3 py-2">!</span>
              ফ্রি পণ্যসমূহ – শুধু পয়েন্ট দিয়েই পাওয়া যাবে (অতিরিক্ত টাকা লাগবে না)
            </h4>
            <div className="flex gap-3">
              <div className="bg-white border border-green-100 px-4 py-1.5 rounded-full text-xs font-bold text-gray-700 shadow-sm flex items-center gap-2">
                <Key className="w-3 h-3 text-[#b58b38]" /> কী-চেইন
              </div>
              <div className="bg-white border border-green-100 px-4 py-1.5 rounded-full text-xs font-bold text-gray-700 shadow-sm flex items-center gap-2">
                <Tag className="w-3 h-3 text-[#b58b38]" /> স্টিকার প্যাক
              </div>
              <div className="bg-white border border-green-100 px-4 py-1.5 rounded-full text-xs font-bold text-gray-700 shadow-sm flex items-center gap-2">
                <Book className="w-3 h-3 text-[#b58b38]" /> নোটবুক
              </div>
            </div>
          </div>
          
          {/* All Products Header */}
          <div className="flex justify-between items-center mt-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">সব পণ্য</h2>
            <p className="text-sm text-gray-500">প্রোডাক্ট এর উপর "তুলনায় যোগ করুন" টিক দিয়ে একাধিক পণ্য পাশাপাশি তুলনা করুন</p>
          </div>
          
          {/* Categories & Grids */}
          
          {/* Basic Category */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-lg font-bold text-[#b58b38] whitespace-nowrap">বেসিক</h3>
              <div className="h-px bg-gray-200 dark:bg-gray-800 w-full"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <ProductCard title="ইয়ারফোন" icon={Headphones} requiredTaka={150} />
              <ProductCard title="স্মার্ট বোতল" icon={Briefcase} requiredTaka={100} />
              <ProductCard title="সানগ্লাস" icon={Gamepad} requiredTaka={120} />
              <ProductCard title="ব্যাকপ্যাক" icon={Briefcase} requiredTaka={250} />
              <ProductCard title="পাওয়ার ব্যাংক" icon={Smartphone} requiredTaka={300} />
              <ProductCard title="স্মার্ট ওয়াচ" icon={Watch} requiredTaka={400} />
            </div>
          </div>
          
          {/* Electronics Category */}
          <div className="mt-8">
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-lg font-bold text-[#b58b38] whitespace-nowrap">ইলেক্ট্রনিক্স</h3>
              <div className="h-px bg-gray-200 dark:bg-gray-800 w-full"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <ProductCard title="ব্লুটুথ স্পিকার" icon={Speaker} requiredTaka={250} />
              <ProductCard title="কফি মেকার" icon={Coffee} requiredTaka={400} />
              <ProductCard title="গেম প্যাড" icon={Gamepad} requiredTaka={350} />
              <ProductCard title="অ্যাকশন ক্যামেরা" icon={Camera} requiredTaka={500} />
            </div>
          </div>
          
          {/* Premium Category */}
          <div className="mt-8">
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-lg font-bold text-[#b58b38] whitespace-nowrap">প্রিমিয়াম</h3>
              <div className="h-px bg-gray-200 dark:bg-gray-800 w-full"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <ProductCard title="স্মার্টফোন কভার সেট" icon={Smartphone} requiredTaka={300} />
              <ProductCard title="ল্যাপটপ ব্যাগ" icon={Briefcase} requiredTaka={450} />
              <ProductCard title="মিনি প্রজেক্টর" icon={Tv} requiredTaka={800} />
              <ProductCard title="মিনি ড্রোন" icon={Trophy} requiredTaka={1200} />
            </div>
          </div>
          
          {/* Free Category */}
          <div className="mt-8 mb-16">
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-lg font-bold text-[#b58b38] whitespace-nowrap">ফ্রি</h3>
              <div className="h-px bg-gray-200 dark:bg-gray-800 w-full"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <ProductCard title="কী-চেইন" icon={Key} isFree={true} />
              <ProductCard title="স্টিকার প্যাক" icon={Tag} isFree={true} />
              <ProductCard title="নোটবুক" icon={Book} isFree={true} />
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
