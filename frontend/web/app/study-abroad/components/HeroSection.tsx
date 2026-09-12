"use client";

import React, { useState } from "react";
import { GraduationCap, Building2, User } from "lucide-react";
import OfferFormModal from "./OfferFormModal";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  const handleSuccess = () => {
    router.refresh();
  };
  return (
    <div className="w-full max-w-[1200px] mx-auto px-8 py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
      {/* Left side text content */}
      <div className="w-full lg:w-1/2 space-y-6">
        <h1 className="text-5xl font-bold text-[#143B33] leading-tight font-serif tracking-tight">
          দেশের সেরা<br />কনসালটেন্সিগুলোর অফার,<br />এক জায়গায়
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed max-w-md">
          বিদেশে পড়াশোনা, স্কলারশিপ কিংবা ভিসা প্রসেসিং — কোন কনসালটেন্সি কী অফার দিচ্ছে, কার জন্য, কত খরচে, তা এখন খুঁজে বের করা এক মিনিটের ব্যাপার।
        </p>
        <div className="flex items-center gap-4 pt-4">
          <button className="px-6 py-3 bg-[#D49339] hover:bg-[#c08431] text-[#2d1b09] font-semibold rounded-full transition-colors">
            সব অফার দেখুন
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-3 bg-transparent border border-[#3A4D45] text-[#143B33] font-semibold rounded-full hover:bg-[#143B33]/5 transition-colors"
          >
            আপনার অফার পোস্ট করুন
          </button>
        </div>
      </div>

      {/* Right side illustration */}
      <div className="w-full lg:w-1/2 relative h-[300px] flex items-center justify-center">
        {/* Dotted path */}
        <div className="absolute top-1/2 left-[15%] right-[15%] h-0 border-t-2 border-dashed border-[#d1cdbd] -translate-y-[40px] -z-10 rotate-[-15deg]"></div>
        
        {/* Nodes */}
        <div className="flex justify-between w-full h-full items-center relative">
          
          {/* Node 1: Student */}
          <div className="flex flex-col items-center gap-4 mt-[100px] absolute left-[5%]">
            <div className="w-20 h-20 bg-[#D7E3E0] border-2 border-black rounded-full flex items-center justify-center relative shadow-sm">
              <span className="text-3xl">🧑‍🎓</span>
            </div>
            <span className="text-gray-600 font-medium">শিক্ষার্থী</span>
          </div>

          {/* Node 2: Consultancy */}
          <div className="flex flex-col items-center gap-4 absolute left-[45%] top-[20%]">
            <div className="w-24 h-24 bg-[#143B33] border-2 border-white ring-2 ring-transparent rounded-full flex items-center justify-center shadow-lg">
              <Building2 className="w-10 h-10 text-[#71C5E8]" />
            </div>
            <span className="text-gray-600 font-medium">কনসালটেন্সি</span>
          </div>

          {/* Node 3: Destination */}
          <div className="flex flex-col items-center gap-4 absolute right-[10%] top-[0%]">
            <div className="w-20 h-20 bg-[#E6D4BA] border-2 border-[#D49339] rounded-full flex items-center justify-center shadow-sm">
              <GraduationCap className="w-10 h-10 text-[#3A4D45]" />
            </div>
            <span className="text-gray-600 font-medium">স্বপ্নের ঠিকানা</span>
          </div>

        </div>
      </div>

      <OfferFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={handleSuccess} 
      />
    </div>
  );
}
