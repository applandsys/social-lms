import React from "react";
import { MapPin, Clock, BookOpen, CircleDollarSign } from "lucide-react";

export default function TuitionPosts() {
  const posts = [
    {
      initial: "র",
      color: "bg-[#143B33]",
      name: "রহিম হাসান",
      university: "ঢাকা বিশ্ববিদ্যালয়, ফিজিক্স বিভাগ",
      tags: ["গণিত ও পদার্থবিজ্ঞান", "অফলাইন/অনলাইন"],
      location: "ধানমন্ডি, ঢাকা",
      time: "বিকাল ৩টা - রাত ৮টা",
      classLevel: "নবম - দশম",
      price: "৳৫,০০০ - ৳৮,০০০/মাস (আলোচনা সাপেক্ষে)"
    },
    {
      initial: "সু",
      color: "bg-[#8C6D35]",
      name: "সুমাইয়া জান্নাত",
      university: "জগন্নাথ বিশ্ববিদ্যালয়, বাংলা বিভাগ",
      tags: ["বাংলা", "৬ষ্ঠ-অষ্টম শ্রেণি"],
      location: "মিরপুর, ঢাকা",
      time: "বিকাল ৪টা - সন্ধ্যা ৬টা",
      classLevel: "৬ষ্ঠ - ৮ম",
      price: "৳৩,০০০/মাস"
    },
    {
      initial: "আ",
      color: "bg-[#D49339]",
      name: "আহমেদ ফয়সাল",
      university: "বুয়েট, সিএসই বিভাগ",
      tags: ["উচ্চতর গণিত ও পদার্থ", "অনলাইন"],
      location: "অনলাইন",
      time: "রাত ৮টা - ১০টা",
      classLevel: "একাদশ - দ্বাদশ",
      price: "৳১০,০০০/মাস (প্যাকেজ)"
    },
    {
      initial: "স",
      color: "bg-[#6B4E71]",
      name: "সাদিয়া ইসলাম",
      university: "ইডেন কলেজ, ইংরেজি বিভাগ",
      tags: ["ইংরেজি (স্পোকেন)", "অফলাইন"],
      location: "উত্তরা, ঢাকা",
      time: "সকাল ১০টা - দুপুর ১২টা",
      classLevel: "যেকোনো",
      price: "৳৪,০০০/মাস"
    },
    {
      initial: "ফ",
      color: "bg-[#3A4D45]",
      name: "ফয়সাল রহমান",
      university: "রাজশাহী বিশ্ববিদ্যালয়, আইবিএ",
      tags: ["অ্যাকাউন্টিং", "অফলাইন/অনলাইন"],
      location: "মতিঝিল, ঢাকা",
      time: "সন্ধ্যা ৬টা - রাত ৮টা",
      classLevel: "একাদশ - দ্বাদশ",
      price: "৳৬,০০০/মাস"
    },
    {
      initial: "তা",
      color: "bg-[#D34A4A]",
      name: "তানভীর আহমেদ",
      university: "চট্টগ্রাম বিশ্ববিদ্যালয়, অর্থনীতি",
      tags: ["অর্থনীতি", "অফলাইন"],
      location: "চকবাজার, চট্টগ্রাম",
      time: "বিকাল ৫টা - সন্ধ্যা ৭টা",
      classLevel: "একাদশ - দ্বাদশ",
      price: "৳৫,০০০/মাস"
    },
    {
      initial: "রি",
      color: "bg-[#8C6D35]",
      name: "রিয়াদ হোসাইন",
      university: "খুলনা বিশ্ববিদ্যালয়",
      tags: ["জীববিজ্ঞান", "অনলাইন"],
      location: "অনলাইন",
      time: "রাত ৯টা - ১০টা",
      classLevel: "নবম - দশম",
      price: "৳৩,৫০০/মাস"
    },
    {
      initial: "কা",
      color: "bg-[#143B33]",
      name: "কাজী রাকিব",
      university: "ব্র্যাক বিশ্ববিদ্যালয়, সিএসই",
      tags: ["প্রোগ্রামিং (C/C++)", "অনলাইন"],
      location: "অনলাইন",
      time: "রাত ৮টা - ১১টা",
      classLevel: "বিশ্ববিদ্যালয় ১ম বর্ষ",
      price: "৳৮,০০০/কোর্স"
    }
  ];

  return (
    <div className="w-full mt-10">
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xl font-bold text-[#143B33]">টিউশন পোস্ট</h2>
        <span className="text-xs text-gray-400">ছাত্র-ছাত্রী কিংবা অভিভাবকের টিউশন পোস্ট</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {posts.map((post, index) => (
          <div key={index} className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm flex flex-col hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0 ${post.color}`}>
                {post.initial}
              </div>
              <div>
                <h3 className="font-bold text-[#143B33] text-sm leading-tight">{post.name}</h3>
                <p className="text-xs text-gray-500 line-clamp-1">{post.university}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {post.tags.map((tag, i) => (
                <span key={i} className="bg-green-50 text-green-700 border border-green-200 text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap">
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="space-y-2 mt-auto text-xs text-gray-600 mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" /> <span className="line-clamp-1">{post.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" /> <span className="line-clamp-1">{post.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-gray-400 shrink-0" /> <span className="line-clamp-1">{post.classLevel}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 mt-auto flex items-start gap-1.5">
              <CircleDollarSign className="w-4 h-4 text-[#D49339] shrink-0 mt-0.5" />
              <span className="text-xs font-semibold text-[#143B33] leading-tight">{post.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
