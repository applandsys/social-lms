"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CompactRightSidebar from "../components/CompactRightSidebar";
import { Plus, TrendingUp, TrendingDown, ArrowDownLeft, ShieldCheck, ExternalLink, Calendar, ChevronDown, X } from "lucide-react";
import { useSession } from "../../lib/auth-client";

export default function WalletPage() {
  const { data: session } = useSession();
  const points = (session?.user as any)?.points || 0;
  const taka = Math.floor(points / 10);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const amounts = [50, 100, 200, 500];

  return (
    <div className="min-h-screen bg-[#f0f2f5] dark:bg-[#18191a] text-gray-900 dark:text-gray-100 font-sans">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="pt-16 w-full flex justify-between gap-[20px] px-0">
        <div className="shrink-0">
          <Sidebar />
        </div>
        
        {/* Center Content Area */}
        <div className="flex-1 min-w-0 py-6 flex flex-col gap-[20px] px-4 md:px-0">
          {/* Wallet Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Wallet</h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your balance and view transaction history</p>
            </div>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors">
              <Plus className="w-5 h-5" />
              Add Money
            </button>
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
              
              <button 
                onClick={() => {
                  if (!selectedAmount) {
                    alert("Please select an amount first.");
                    return;
                  }
                  setIsPaymentModalOpen(true);
                }}
                className="w-full bg-[#b58b38] hover:bg-[#a37c2f] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors mb-4 text-sm md:text-base"
              >
                <Plus className="w-5 h-5" />
                মোবাইল ব্যাংকিং / কার্ড দিয়ে টাকা লোড করুন
              </button>
              
              <div className="flex flex-wrap gap-2">
                {amounts.map((amount) => (
                  <button 
                    key={amount} 
                    onClick={() => setSelectedAmount(amount)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${selectedAmount === amount ? 'bg-[#b58b38] text-white border-[#b58b38]' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'}`}
                  >
                    + ৳{amount}
                  </button>
                ))}
              </div>
            </div>

          </div>
          {/* Transaction History Section */}
          <div className="bg-white dark:bg-[#242526] rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 mt-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Transaction History</h2>
              <button className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-4 py-2 rounded-lg font-medium transition-colors text-sm">
                View All
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-4 mb-8 bg-gray-50 dark:bg-[#18191a] p-3 rounded-2xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center justify-between gap-3 bg-white dark:bg-[#242526] px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-40">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">All Types</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </div>
              <div className="flex items-center justify-between gap-3 bg-white dark:bg-[#242526] px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-40">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">All Actions</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </div>
              <div className="w-px h-8 bg-gray-300 dark:bg-gray-700 mx-2 hidden sm:block"></div>
              
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-between gap-3 bg-white dark:bg-[#242526] px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 cursor-text w-40">
                  <span className="text-sm font-medium text-gray-400">mm/dd/yyyy</span>
                  <Calendar className="w-4 h-4 text-gray-400" />
                </div>
                <span className="text-gray-500 text-sm font-medium">to</span>
                <div className="flex items-center justify-between gap-3 bg-white dark:bg-[#242526] px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 cursor-text w-40">
                  <span className="text-sm font-medium text-gray-400">mm/dd/yyyy</span>
                  <Calendar className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Transaction List */}
            <div className="space-y-4">
              {/* Mock Transaction Item */}
              <div className="flex items-center justify-between py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-2xl transition-colors cursor-pointer border-b border-gray-50 dark:border-gray-800/50 last:border-0 px-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
                    <ArrowDownLeft className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-base">Deposit</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Deposit via Paystack</p>
                  </div>
                </div>
                <div className="text-right">
                  <h3 className="font-bold text-green-600 dark:text-green-400 text-base">+TK10.00</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Aug 27, 2026 - 7:49 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Second new right column (Compact right sidebar) */}
        <div className="shrink-0 hidden xl:block">
          <CompactRightSidebar />
        </div>
      </main>

      {/* Payment Modal */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Payment Details</h2>
              <button onClick={() => setIsPaymentModalOpen(false)} className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount</label>
                <input type="text" value={`৳${selectedAmount}`} disabled className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-gray-400 font-semibold" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Payment Method</label>
                <select className="w-full px-4 py-2 bg-transparent border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-[#b58b38] outline-none">
                  <option value="" className="dark:bg-gray-900">Select a method</option>
                  <option value="bkash" className="dark:bg-gray-900">bKash</option>
                  <option value="nagad" className="dark:bg-gray-900">Nagad</option>
                  <option value="rocket" className="dark:bg-gray-900">Rocket</option>
                  <option value="card" className="dark:bg-gray-900">Credit/Debit Card</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Pay From (Account/Card Number)</label>
                <input type="text" placeholder="Enter account or card number" className="w-full px-4 py-2 bg-transparent border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-[#b58b38] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Transaction Id</label>
                <input type="text" placeholder="Enter transaction ID" className="w-full px-4 py-2 bg-transparent border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-[#b58b38] outline-none" />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 flex justify-end gap-3">
              <button onClick={() => setIsPaymentModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors">Cancel</button>
              <button className="px-6 py-2 text-sm font-medium text-white bg-[#b58b38] hover:bg-[#a37c2f] rounded-lg transition-colors shadow-md">Submit Payment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
