import React from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

export default function FiltersSection() {
  const categories = [
    { label: "সকল কাজ", active: true },
    { label: "সরকারি", active: false },
    { label: "প্রাইভেট", active: false },
    { label: "পার্ট-টাইম", active: false },
    { label: "ফ্রিল্যান্সিং", active: false },
    { label: "টিউশন", active: false },
    { label: "কর্পোরেট", active: false },
  ];

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-3">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              category.active
                ? "bg-[#E6F3E6] text-[#143B33] border border-[#143B33]/20"
                : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300 shadow-sm"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Dropdown Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-2">
        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 bg-[#143B33] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0f2e27] transition-colors">
            <SlidersHorizontal className="w-4 h-4" /> ফিল্টার
          </button>
          
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 cursor-pointer shadow-sm">
            <span className="text-sm text-gray-700">স্থান</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
          
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 cursor-pointer shadow-sm">
            <span className="text-sm text-gray-700">কাজের ধরন</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
          
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 cursor-pointer shadow-sm">
            <span className="text-sm text-gray-700">বেতন স্কেল</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
          
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 cursor-pointer shadow-sm">
            <span className="text-sm text-gray-700">অভিজ্ঞতা</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          সর্বশেষ পোস্ট করা <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
