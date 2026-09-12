import React from "react";

export default function StatsSection() {
  const stats = [
    { value: "১২,৪৬৮", label: "কাজের সংখ্যা", color: "text-[#143B33]" },
    { value: "২,১০৬", label: "কোম্পানি ও স্টার্টআপ", color: "text-[#143B33]" },
    { value: "৩,২০০+", label: "শিক্ষক/ট্রেইনার", color: "text-[#143B33]" },
    { value: "৬৪", label: "গন্তব্য দেশ", color: "text-[#143B33]" },
  ];

  return (
    <div className="w-full bg-white border-y border-gray-200 py-6">
      <div className="max-w-4xl mx-auto flex justify-between items-center px-4 divide-x divide-gray-200">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
            <span className="text-gray-500 text-sm mt-1">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
