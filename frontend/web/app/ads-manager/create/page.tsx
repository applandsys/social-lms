"use client";

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import SponsorBlock from '../../components/SponsorBlock';
import { ArrowLeft, FileText, Image as ImageIcon, Sliders, Video, Globe, UploadCloud, MapPin, Users, Tag, CalendarIcon, Search, Info } from 'lucide-react';
import Link from 'next/link';

export default function CreateAdPage() {
  const [adTitle, setAdTitle] = useState('');
  const [adDesc, setAdDesc] = useState('');
  const [adType, setAdType] = useState('promote_post');

  const adTypes = [
    { id: 'promote_post', icon: FileText, title: 'Promote Post', desc: 'Boost post (Max 280 chars)' },
    { id: 'single_image', icon: ImageIcon, title: 'Single Image', desc: '1200x628 px or 1080x1080 px' },
    { id: 'image_slider', icon: Sliders, title: 'Image Slider', desc: '1080x1080 px • 2-5 images' },
    { id: 'video_ad', icon: Video, title: 'Video Ad', desc: '1080x1920 px • Up to 60s' },
    { id: 'website_banner', icon: Globe, title: 'Website Banner', desc: '1200x628 px • Banner + URL' },
  ];

  const communityGroups = [
    'hhhd', 'hasan', 'يا حغفازي انا عليك ندي', 'dfhdftfd', 'steers', '5345345', 'sdfasdf', 'asdfss', 'asdfasd', 'asdfasd', 'etewrt', 'testttttt', 'Graphics Design', 'Opfolio'
  ];
  
  const interests = ['Technology', 'Fashion', 'Food', 'Travel', 'Sports', 'Entertainment', 'Health', 'Business', 'Education', 'Gaming'];

  return (
    <div className="min-h-screen bg-[#f0f2f5] dark:bg-[#18191a] text-gray-900 dark:text-gray-100 font-sans flex flex-col">
      <Navbar />
      
      <main className="flex-1 w-full flex justify-between gap-[20px] px-0 mt-16 max-w-[1920px] mx-auto">
        <div className="shrink-0">
          <Sidebar />
        </div>
        
        <div className="flex-1 min-w-0 py-6 px-4 md:px-8">
          <div className="max-w-5xl w-full mx-auto">
            {/* Header Section */}
            <div className="flex items-center gap-4 mb-8">
              <Link href="/ads-manager" className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-sm shrink-0">
                <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create Ad Campaign</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Choose your ad type, set budget, target audience, and launch your campaign</p>
              </div>
            </div>

            {/* Forms Container */}
            <div className="flex flex-col lg:flex-row gap-6">
              
              {/* Left Column */}
              <div className="flex-1 flex flex-col gap-6 min-w-0">
                {/* Basic Info */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
                    <FileText className="w-5 h-5 text-blue-500" />
                    Basic Info
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Campaign Title <span className="text-red-500">*</span></label>
                        <span className="text-xs text-gray-500">{adTitle.length} / 100</span>
                      </div>
                      <input 
                        type="text" 
                        placeholder="e.g. Summer Sale Promotion"
                        maxLength={100}
                        value={adTitle}
                        onChange={(e) => setAdTitle(e.target.value)}
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Promote Text / Description</label>
                        <span className="text-xs text-gray-500">{adDesc.length} / 280 chars max</span>
                      </div>
                      <textarea 
                        placeholder="Brief promote text for your campaign (Max 280 characters)"
                        maxLength={280}
                        value={adDesc}
                        onChange={(e) => setAdDesc(e.target.value)}
                        rows={4}
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 resize-none"
                      ></textarea>
                      <p className="text-xs text-gray-500 mt-1">Maximum text allowed: 280 characters.</p>
                    </div>
                  </div>
                </div>

                {/* Ad Type & Specifications */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
                    <Sliders className="w-5 h-5 text-blue-500" />
                    Ad Type & Specifications
                  </h2>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {adTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setAdType(type.id)}
                        className={`flex flex-col items-center justify-center text-center p-4 rounded-xl border-2 transition-all ${
                          adType === type.id 
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                            : 'border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
                        }`}
                      >
                        <type.icon className={`w-6 h-6 mb-2 ${adType === type.id ? 'text-blue-500' : 'text-blue-500'}`} />
                        <span className="font-semibold text-sm mb-1">{type.title}</span>
                        <span className="text-[10px] text-gray-500">{type.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Upload Ad Image(s) */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
                    <UploadCloud className="w-5 h-5 text-blue-500" />
                    Upload Ad Image(s)
                  </h2>
                  
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 mb-4 border border-blue-100 dark:border-blue-900/50">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                      <div className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">
                        <span className="font-bold">Recommended Image Dimensions:</span><br/>
                        • Single Image Ad: <span className="font-semibold">1200 x 628 px</span> (16:9 Landscape) or <span className="font-semibold">1080 x 1080 px</span> (1:1 Square). Max 20MB.<br/>
                        • Slider Carousel: <span className="font-semibold">1080 x 1080 px</span> per image (1:1 Square) • 2 to 5 images.
                      </div>
                    </div>
                  </div>

                  <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-8 bg-gray-50 dark:bg-gray-900/50 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-3">
                      <ImageIcon className="w-6 h-6 text-gray-400" />
                    </div>
                    <span className="font-medium text-gray-900 dark:text-white text-sm mb-1">Click or drag images here</span>
                    <span className="text-xs text-gray-500">JPG, PNG, GIF, WebP • Max 20MB per image</span>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:w-[400px] flex flex-col gap-6 shrink-0">
                {/* Budget & Schedule Calculator */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
                    <span className="text-green-500 font-bold">$</span>
                    Budget & Schedule Calculator
                  </h2>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">Start Date</label>
                      <input type="date" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-600 outline-none" defaultValue="2026-09-01" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">End Date (optional)</label>
                      <input type="date" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-600 outline-none" />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">Daily Budget <span className="text-red-500">*</span></label>
                    <div className="flex">
                      <div className="bg-gray-100 dark:bg-gray-800 px-3 py-2 border border-r-0 border-gray-200 dark:border-gray-700 rounded-l-lg text-sm text-gray-500 font-medium">TK</div>
                      <input type="number" defaultValue="5.00" className="flex-1 px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-r-lg text-sm outline-none" />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">Total Budget <span className="text-red-500">*</span></label>
                    <div className="flex">
                      <div className="bg-gray-100 dark:bg-gray-800 px-3 py-2 border border-r-0 border-gray-200 dark:border-gray-700 rounded-l-lg text-sm text-gray-500 font-medium">TK</div>
                      <input type="number" defaultValue="5.00" className="flex-1 px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-r-lg text-sm outline-none" />
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1">Auto-computed from Daily Budget × Duration, or custom total.</p>
                  </div>

                  {/* Calculator Summary */}
                  <div className="border border-blue-200 dark:border-blue-900/50 rounded-xl overflow-hidden mb-4">
                    <div className="bg-blue-50/50 dark:bg-blue-900/10 p-4 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Calculated Duration:</span>
                        <span className="font-semibold">1 Day</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Daily Budget Rate:</span>
                        <span className="font-semibold">TK5.00 / day</span>
                      </div>
                      <div className="pt-2 mt-2 border-t border-blue-100 dark:border-blue-900/30 flex justify-between items-center">
                        <span className="text-blue-600 dark:text-blue-400 font-bold text-sm">Total Campaign Spend:</span>
                        <span className="text-blue-600 dark:text-blue-400 font-bold text-lg">TK5.00</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Cost per view:</span>
                      <span className="font-semibold">TK0.01</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Cost per click:</span>
                      <span className="font-semibold">TK0.05</span>
                    </div>
                    <div className="flex justify-between pt-2 mt-2 border-t border-gray-100 dark:border-gray-700">
                      <span className="text-gray-500">Wallet balance:</span>
                      <span className="font-bold text-green-500">TK10.00</span>
                    </div>
                  </div>
                </div>

                {/* User-Friendly Audience Targeting */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
                    <Users className="w-5 h-5 text-red-500" />
                    User-Friendly Audience Targeting
                  </h2>
                  
                  <div className="space-y-5">
                    {/* Location */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-semibold flex items-center gap-1.5 text-gray-700 dark:text-gray-300">
                          <MapPin className="w-3.5 h-3.5 text-red-500" />
                          Target Country / Location
                        </label>
                        <span className="text-[10px] font-bold text-gray-900 dark:text-white">Worldwide</span>
                      </div>
                      <div className="relative mb-2">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Search country name..." className="w-full pl-9 pr-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full text-sm outline-none" />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-[10px] font-semibold">Worldwide (All)</span>
                      </div>
                    </div>

                    {/* Community Groups */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-semibold flex items-center gap-1.5 text-gray-700 dark:text-gray-300">
                          <Users className="w-3.5 h-3.5 text-blue-500" />
                          Target Community Group
                        </label>
                        <span className="text-[10px] font-bold text-gray-900 dark:text-white">All Groups</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {communityGroups.map((group, i) => (
                          <span key={i} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50 rounded-full text-[10px] font-medium flex items-center gap-1.5">
                            <span className="w-3 h-3 bg-blue-200 dark:bg-blue-800 rounded-full flex items-center justify-center">
                              <Users className="w-2 h-2 text-blue-600 dark:text-blue-400" />
                            </span>
                            {group}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tags */}
                    <div>
                      <label className="text-xs font-semibold flex items-center gap-1.5 text-gray-700 dark:text-gray-300 mb-2">
                        <Tag className="w-3.5 h-3.5 text-orange-500" />
                        Target Tags & Keywords
                      </label>
                      <input type="text" placeholder="Type tag & press Enter or comma" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none mb-1" />
                      <p className="text-[10px] text-gray-500">Type keywords like <span className="text-pink-500">#fashion, #tech, #deals</span> and press Enter.</p>
                    </div>

                    {/* Gender */}
                    <div>
                      <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Gender</label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500" /> Male
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500" /> Female
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500" /> Other
                        </label>
                      </div>
                    </div>

                    {/* Interests */}
                    <div>
                      <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Interests</label>
                      <div className="grid grid-cols-2 gap-2">
                        {interests.map(interest => (
                          <label key={interest} className="flex items-center gap-2 text-sm text-gray-600">
                            <input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300" /> {interest}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Age Range */}
                    <div>
                      <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Age Range</label>
                      <div className="flex items-center gap-3">
                        <input type="number" placeholder="Min" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none" />
                        <span className="text-sm text-gray-500">to</span>
                        <input type="number" placeholder="Max" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none" />
                      </div>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 mb-8 lg:mb-0">
                  <Sliders className="w-5 h-5" />
                  Launch Campaign
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0 hidden xl:block pr-4">
          <SponsorBlock hidePeopleYouMayKnow={true} />
        </div>
      </main>
    </div>
  );
}
