import React from "react";
import Link from "next/link";
import { Eye } from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="w-full border-t border-[#e5e0d3] pt-16 pb-8 mt-12 bg-transparent">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="text-[#143B33]">
              <Eye className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-[#143B33] font-serif">শিক্ষাসেতু</span>
          </Link>
          <p className="text-gray-500 text-xs leading-relaxed max-w-[200px]">
            শিক্ষার্থী আর শিক্ষা কনসালটেন্সির মাঝে একটি নির্ভরযোগ্য সেতুবন্ধন
          </p>
        </div>

        <div>
          <h4 className="font-bold text-[#143B33] mb-4 text-sm">প্লাটফর্ম</h4>
          <ul className="space-y-3">
            <li><Link href="/" className="text-gray-500 hover:text-[#143B33] text-xs">হোম</Link></li>
            <li><Link href="#" className="text-gray-500 hover:text-[#143B33] text-xs">সব অফার</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-[#143B33] mb-4 text-sm">কনসালটেন্সির জন্য</h4>
          <ul className="space-y-3">
            <li><Link href="#" className="text-gray-500 hover:text-[#143B33] text-xs">অফার পোস্ট করুন</Link></li>
            <li><Link href="#" className="text-gray-500 hover:text-[#143B33] text-xs">প্রোফাইল র‍্যাংকিং সহায়তা</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-[#143B33] mb-4 text-sm">যোগাযোগ</h4>
          <ul className="space-y-3">
            <li className="text-gray-500 text-xs">[email protected]</li>
            <li className="text-gray-500 text-xs">ঢাকা, বাংলাদেশ</li>
          </ul>
        </div>
      </div>

      <div className="text-xs text-gray-400">
        © ২০২৪ শিক্ষাসেতু। সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}
