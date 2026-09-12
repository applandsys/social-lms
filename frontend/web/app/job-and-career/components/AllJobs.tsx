import React from "react";
import { MapPin, Clock, Briefcase, Bookmark, CircleDollarSign, ExternalLink } from "lucide-react";

export default function AllJobs() {
  const jobs = [
    {
      type: "বেসরকারি",
      typeColor: "text-green-700 bg-green-50",
      company: "গ্লোবাল টেকনোলজিস",
      role: "সফটওয়্যার ইঞ্জিনিয়ার",
      location: "ঢাকা, বাংলাদেশ",
      salary: "৳৫০,০০০ - ৳৮০,০০০",
      experience: "২-৩ বছর",
      deadline: "আবেদনের শেষ তারিখ: ১২ জুন",
      companyInitials: "গ্লো",
      companyColor: "bg-[#143B33]"
    },
    {
      type: "সরকারি",
      typeColor: "text-blue-700 bg-blue-50",
      company: "বাংলাদেশ ব্যাংক",
      role: "অফিসার (ক্যাশ)",
      location: "ঢাকা, বাংলাদেশ",
      salary: "৳২২,০০০ - ৳৫৩,০৬০",
      experience: "প্রযোজ্য নয়",
      deadline: "আবেদনের শেষ তারিখ: ১৫ জুন",
      companyInitials: "বাং",
      companyColor: "bg-[#0A2463]"
    },
    {
      type: "পার্ট-টাইম",
      typeColor: "text-purple-700 bg-purple-50",
      company: "শিখো",
      role: "কন্টেন্ট রাইটার",
      location: "রিমোট",
      salary: "৳১৫,০০০ - ৳২০,০০০",
      experience: "১ বছর",
      deadline: "আবেদনের শেষ তারিখ: ২০ জুন",
      companyInitials: "শি",
      companyColor: "bg-[#6B4E71]"
    },
    {
      type: "ফ্রিল্যান্সিং",
      typeColor: "text-orange-700 bg-orange-50",
      company: "আপওয়ার্ক ক্লায়েন্ট",
      role: "ইউআই/ইউএক্স ডিজাইনার",
      location: "রিমোট",
      salary: "$২০ - $৩০/ঘণ্টা",
      experience: "৩+ বছর",
      deadline: "আবেদনের শেষ তারিখ: ১০ জুন",
      companyInitials: "আ",
      companyColor: "bg-[#D49339]"
    },
    // Adding more mock data to match the grid in the design
    {
      type: "বেসরকারি",
      typeColor: "text-green-700 bg-green-50",
      company: "ব্র্যাক ব্যাংক",
      role: "ম্যানেজমেন্ট ট্রেইনি",
      location: "ঢাকা",
      salary: "৳৬০,০০০",
      experience: "ফ্রেশার",
      deadline: "আবেদনের শেষ তারিখ: ২৫ জুন",
      companyInitials: "ব্র্যা",
      companyColor: "bg-[#8C6D35]"
    },
    {
      type: "কর্পোরেট",
      typeColor: "text-indigo-700 bg-indigo-50",
      company: "গ্রামীণফোন",
      role: "ডেটা এনালিস্ট",
      location: "বসুন্ধরা, ঢাকা",
      salary: "৳৭০,০০০ - ৳৯০,০০০",
      experience: "২-৪ বছর",
      deadline: "আবেদনের শেষ তারিখ: ৩০ জুন",
      companyInitials: "গ্রা",
      companyColor: "bg-[#143B33]"
    },
    {
      type: "বেসরকারি",
      typeColor: "text-green-700 bg-green-50",
      company: "প্রাণ-আরএফএল",
      role: "অ্যাসিস্ট্যান্ট ম্যানেজার",
      location: "নরসিংদী",
      salary: "৳৩৫,০০০ - ৳৪৫,০০০",
      experience: "৩ বছর",
      deadline: "আবেদনের শেষ তারিখ: ১৮ জুন",
      companyInitials: "প্রা",
      companyColor: "bg-[#D34A4A]"
    },
    {
      type: "সরকারি",
      typeColor: "text-blue-700 bg-blue-50",
      company: "পল্লী বিদ্যুৎ",
      role: "লাইনম্যান",
      location: "সারাদেশ",
      salary: "৳১৮,০০০ - ৳৩২,০০০",
      experience: "প্রযোজ্য নয়",
      deadline: "আবেদনের শেষ তারিখ: ২০ জুন",
      companyInitials: "প",
      companyColor: "bg-[#0A2463]"
    }
  ];

  return (
    <div className="w-full mt-10">
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xl font-bold text-[#143B33]">সকল জব</h2>
        <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">১৪০+</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {jobs.map((job, index) => (
          <div key={index} className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm flex flex-col hover:shadow-md transition-shadow relative">
            <div className="flex justify-between items-start mb-4">
              <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md ${job.typeColor}`}>
                <Briefcase className="w-3 h-3" /> {job.type}
              </div>
              <Bookmark className="w-4 h-4 text-gray-400 cursor-pointer hover:text-[#143B33]" />
            </div>

            <div className="flex items-start gap-3 mb-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 ${job.companyColor}`}>
                {job.companyInitials}
              </div>
              <div>
                <h3 className="font-bold text-[#143B33] text-[15px] leading-tight mb-1">{job.role}</h3>
                <p className="text-xs text-gray-500 line-clamp-1">{job.company}</p>
              </div>
            </div>
            
            <div className="space-y-2 mt-auto text-xs text-gray-600 mb-5">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" /> <span className="line-clamp-1">{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <CircleDollarSign className="w-3.5 h-3.5 text-gray-400 shrink-0" /> <span className="line-clamp-1">{job.salary}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5 text-gray-400 shrink-0" /> <span className="line-clamp-1">অভিজ্ঞতা: {job.experience}</span>
              </div>
              <div className="flex items-center gap-2 text-red-500 font-medium">
                <Clock className="w-3.5 h-3.5 text-red-400 shrink-0" /> <span className="line-clamp-1">{job.deadline}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 mt-auto flex items-center justify-between gap-2">
              <button className="text-xs font-semibold text-gray-500 hover:text-[#143B33] flex items-center gap-1 transition-colors">
                <ExternalLink className="w-3 h-3" /> মূল পোস্ট
              </button>
              <button className="bg-[#143B33] text-white text-xs font-semibold px-4 py-1.5 rounded-lg hover:bg-[#0f2e27] transition-colors">
                আবেদন করুন
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
