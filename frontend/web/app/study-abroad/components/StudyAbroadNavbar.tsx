import React from "react";
import Link from "next/link";
import { Eye } from "lucide-react"; // Using Eye as a placeholder for the logo icon

export default function StudyAbroadNavbar() {
  return (
    <nav className="w-full h-16 border-b border-[#e5e0d3] flex items-center justify-center bg-transparent">
      <div className="w-full max-w-[1200px] mx-auto px-8 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="text-[#143B33]">
            <Eye className="w-6 h-6" /> 
          </div>
          <span className="text-xl font-bold text-[#143B33] font-serif">শিক্ষাসেতু</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-[#143B33] border-b-2 border-transparent hover:border-[#143B33] pb-1 transition-all">
            হোম
          </Link>
          <Link href="#" className="text-sm font-medium text-gray-700 hover:text-[#143B33] border-b-2 border-transparent hover:border-[#143B33] pb-1 transition-all">
            সব অফার
          </Link>
          <Link 
            href="#" 
            className="px-5 py-2 text-sm font-medium bg-[#D49339] hover:bg-[#c08431] text-[#2d1b09] rounded-full transition-colors"
          >
            অফার পোস্ট করুন
          </Link>
        </div>
      </div>
    </nav>
  );
}
