"use client";

import React, { useState, useEffect } from "react";
import '../marketplace/marketplace.css';
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CompactRightSidebar from "../components/CompactRightSidebar";
import { Plus, TrendingUp, TrendingDown, ArrowDownLeft, ShieldCheck, ExternalLink, Calendar, ChevronDown, X, Loader2 } from "lucide-react";
import { useSession } from "../../lib/auth-client";

export default function WalletPage() {
  const { data: session } = useSession();
  const points = (session?.user as any)?.points || 0;
  const taka = Math.floor(points / 10);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const amounts = [50, 100, 200, 500];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const status = urlParams.get('status');
      if (status === 'success') {
        alert('Payment successful!');
      } else if (status === 'failed') {
        alert('Payment failed or was cancelled.');
      }
    }
  }, []);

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
          <div className="wallet" style={{ marginTop: 0 }}>
            <div className="wallet-card">
              <div className="wallet-label">🪙 বর্তমান পয়েন্ট ব্যালেন্স</div>
              <div className="points-row">
                <div className="points-num">{points}</div>
                <div className="points-unit">পয়েন্ট</div>
              </div>
              <div className="equals">
                💵 এর মূল্যমান — <b>৳ {taka}</b>
              </div>
              <div className="rate-note">
                ℹ রেট: ১০ পয়েন্ট = ১ টাকা। প্রতিটি পণ্যের সাথে কত টাকা যোগ করলে সেটি কেনা যাবে তা আলাদাভাবে দেখানো আছে।
              </div>
            </div>
            <div className="topup-box">
              <label>💳 আপনার যোগ করা টাকা</label>
              <div className="added-amount">৳ ০</div>
              
              <div className="total-cap-card">
                <div className="total-cap-icon">🛍️</div>
                <div className="total-cap-info">
                  <div className="total-cap-text">পয়েন্ট থেকে আপনার একাউন্টে আছে <b className="total-cap-value">৳ {taka}</b>। আরও টাকা যোগ করুন।</div>
                </div>
              </div>

              <button 
                className="add-money-main-btn" 
                onClick={async () => {
                  if (!selectedAmount) {
                    alert("Please select an amount first.");
                    return;
                  }
                  
                  try {
                    setLoading(true);
                    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/bkash/create-payment`, {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ amount: selectedAmount }),
                    });
                    
                    const data = await res.json();
                    
                    if (res.ok && data.bkashURL) {
                      window.location.href = data.bkashURL;
                    } else {
                      alert(data.error || "Failed to initiate payment");
                      setLoading(false);
                    }
                  } catch (err) {
                    console.error(err);
                    alert("An error occurred");
                    setLoading(false);
                  }
                }}
                disabled={loading}
                style={{ opacity: loading ? 0.7 : 1 }}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin inline-block mr-2" /> : <span className="em">➕</span>}
                {loading ? " Processing..." : " মোবাইল ব্যাংকিং / কার্ড দিয়ে টাকা লোড করুন"}
              </button>

              <div className="quick-add">
                {amounts.map((amount) => (
                  <button 
                    key={amount} 
                    onClick={() => setSelectedAmount(amount)}
                    className={selectedAmount === amount ? "bg-[#FCD43F] text-[#242424] border-[#FCD43F]" : ""}
                    style={selectedAmount === amount ? { backgroundColor: 'var(--gold-bg)', borderColor: 'var(--gold-soft)', color: 'var(--gold)' } : {}}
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
    </div>
  );
}
