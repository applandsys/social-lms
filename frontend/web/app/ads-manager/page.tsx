"use client";

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import SponsorBlock from '../components/SponsorBlock';
import { Plus, Tv, Layers, Eye, MousePointerClick, DollarSign } from 'lucide-react';
import Link from 'next/link';

export default function AdsManagerPage() {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Active', 'Paused', 'Completed', 'Draft'];

  const stats = [
    { label: 'TOTAL ADS', value: '0', subtext: '0 active', icon: Layers, iconColor: 'text-blue-500', bgColor: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'IMPRESSIONS', value: '0', icon: Eye, iconColor: 'text-green-500', bgColor: 'bg-green-50 dark:bg-green-900/20' },
    { label: 'CLICKS', value: '0', icon: MousePointerClick, iconColor: 'text-cyan-500', bgColor: 'bg-cyan-50 dark:bg-cyan-900/20' },
    { label: 'TOTAL SPENT', value: 'TK0.00', icon: DollarSign, iconColor: 'text-pink-500', bgColor: 'bg-pink-50 dark:bg-pink-900/20' },
  ];

  return (
    <div className="min-h-screen bg-[#f0f2f5] dark:bg-[#18191a] text-gray-900 dark:text-gray-100 font-sans flex flex-col">
      <Navbar />
      
      <main className="flex-1 w-full flex justify-between gap-[20px] px-0 mt-16 max-w-[1920px] mx-auto">
        <div className="shrink-0">
          <Sidebar />
        </div>
        
        <div className="flex-1 min-w-0 py-6 px-4 md:px-8">
          <div className="max-w-5xl w-full">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Ads Manager</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Create, manage, and track your advertising campaigns</p>
              </div>
              
              <Link href="/ads-manager/create" className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition-colors text-sm shrink-0">
                <Plus className="w-4 h-4" />
                <span>Create Ad</span>
              </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                        <stat.icon className={`w-4 h-4 ${stat.iconColor}`} />
                      </div>
                      <span className="text-xs font-bold text-gray-500 dark:text-gray-400 tracking-wider">{stat.label}</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                    {stat.subtext && (
                      <div className="text-xs text-gray-400 mt-1">{stat.subtext}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab
                      ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Empty State */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-12 flex flex-col items-center justify-center text-center shadow-sm">
              <div className="mb-4 text-gray-300 dark:text-gray-600">
                <Tv className="w-16 h-16" strokeWidth={1} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No ads yet</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 max-w-sm">
                Start your first campaign to reach more people.
              </p>
              <Link href="/ads-manager/create" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors text-sm">
                Create Your First Ad
              </Link>
            </div>
          </div>
        </div>

        <div className="shrink-0 hidden xl:block pr-4">
          <SponsorBlock />
        </div>
      </main>
    </div>
  );
}
