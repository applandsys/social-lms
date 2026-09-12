import React from "react";
import { Search } from "lucide-react";

export default function HeroSearchSection() {
  return (
    <div className="w-full text-center py-12 px-4 flex flex-col items-center">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#143B33] mb-4 leading-tight">
        যেখানেই থাকুন, আপনার এলাকার কাজ ও টিউশন<br/>এখানেই
      </h1>
      <p className="text-gray-600 mb-8 max-w-2xl text-sm md:text-base leading-relaxed">
        সরকারি, বেসরকারি, ফুল-টাইম, পার্ট-টাইম, ফ্রিল্যান্সিং, টিউশন ও কর্পোরেট কাজের সব ধরনের চাকরি এক জায়গাতেই।
      </p>
      
      <div className="flex flex-col sm:flex-row w-full max-w-4xl bg-transparent sm:bg-white sm:rounded-full sm:shadow-sm sm:border sm:border-gray-200 overflow-hidden h-auto sm:h-14 gap-2 sm:gap-0">
        <div className="flex-1 flex items-center px-4 gap-2 bg-white rounded-full sm:rounded-none sm:bg-transparent border border-gray-200 sm:border-none h-14 sm:h-auto">
          <Search className="w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="কাজ, স্কিল বা কোম্পানির নাম লিখুন..." 
            className="w-full h-full outline-none text-gray-700 bg-transparent text-sm md:text-base"
          />
        </div>
        <button className="bg-[#143B33] text-white px-8 h-14 sm:h-full font-medium flex items-center justify-center gap-2 hover:bg-[#0f2e27] transition-colors rounded-full sm:rounded-none">
          <Search className="w-4 h-4" /> খুঁজুন
        </button>
        <button className="bg-[#F8E5C4] text-[#8C6D35] px-6 h-14 sm:h-full font-medium flex items-center justify-center gap-2 hover:bg-[#ebd2a8] transition-colors whitespace-nowrap rounded-full sm:rounded-none">
          <span className="text-xl leading-none">↗</span> আমার আশেপাশের কাজ খুঁজুন
        </button>
      </div>
    </div>
  );
}
