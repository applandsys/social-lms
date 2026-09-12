import React from "react";
import { MapPin, Clock, CircleDollarSign, Flame } from "lucide-react";

export default function FeaturedJobs() {
  const jobs = [
    {
      company: "গ্রামীণফোন",
      title: "অ্যাসিস্ট্যান্ট ম্যানেজার (মার্কেটিং)",
      location: "ঢাকা",
      salary: "৳৫০,০০০ - ৳৮০,০০০",
      deadline: "৫ দিন বাকি",
      hotDeal: true
    },
    {
      company: "বিকাশ লিমিটেড",
      title: "সফটওয়্যার ইঞ্জিনিয়ার",
      location: "ঢাকা",
      salary: "৳৮০,০০০ - ৳১,২০,০০০",
      deadline: "২ দিন বাকি",
      hotDeal: true
    },
    {
      company: "ব্র্যাক",
      title: "উপজেলা কোঅর্ডিনেটর",
      location: "রাজশাহী",
      salary: "৳৩৫,০০০ - ৳৪২,০০০",
      deadline: "৩ দিন বাকি",
      hotDeal: true
    },
    {
      company: "প্রাতিষ্ঠানিক",
      title: "গ্রাফিক্স ডিজাইনার",
      location: "চট্টগ্রাম",
      salary: "৳২০,০০০+",
      deadline: "৯ দিন বাকি",
      hotDeal: true
    }
  ];

  return (
    <div className="w-full mt-8">
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xl font-bold text-[#143B33]">ফিচার্ড জব</h2>
        <span className="text-xs text-gray-400">বিজ্ঞাপনের মেয়াদ ৭ দিন থাকায় দ্রুত...</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {jobs.map((job, index) => (
          <div key={index} className="bg-[#FFFDF7] rounded-xl p-4 border border-[#F3EAD3] shadow-sm flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#F3EAD3] text-[#D49339] text-[10px] font-bold px-2 py-1 rounded-bl-lg flex items-center gap-1">
              <Flame className="w-3 h-3 fill-current" /> ফিচার্ড
            </div>
            
            <span className="text-xs text-gray-500 font-medium mb-1 mt-2">{job.company}</span>
            <h3 className="font-bold text-[#143B33] text-[15px] mb-3 leading-tight">{job.title}</h3>
            
            <div className="space-y-1.5 mt-auto">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <MapPin className="w-3.5 h-3.5 text-gray-400" /> {job.location}
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <CircleDollarSign className="w-3.5 h-3.5 text-gray-400" /> {job.salary}
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Clock className="w-3.5 h-3.5 text-gray-400" /> {job.deadline}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
