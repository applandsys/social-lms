import React from "react";

export default function CallToActionSection() {
  return (
    <div className="w-full">
      <div className="bg-[#1C3B34] rounded-2xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-white">
          <h2 className="text-3xl font-bold mb-4">আপনার কনসালটেন্সির অফার তুলে ধরুন</h2>
          <p className="text-gray-300 text-sm">
            নতুন ব্যাচ, স্কলারশিপ কিংবা সীমিত সময়ের ছাড় — শিক্ষার্থীদের কাছে সরাসরি পৌঁছে দিন।
          </p>
        </div>
        <div className="shrink-0">
          <button className="px-8 py-3 bg-[#D49339] hover:bg-[#c08431] text-[#2d1b09] font-bold rounded-full transition-colors whitespace-nowrap">
            অফার পোস্ট করুন
          </button>
        </div>
      </div>
    </div>
  );
}
