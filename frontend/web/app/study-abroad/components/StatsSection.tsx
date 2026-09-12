import React from "react";

export default function StatsSection() {
  const stats = [
    { value: "১২০+", label: "নিবন্ধিত কনসালটেন্সি" },
    { value: "৮৬০+", label: "সক্রিয় অফার" },
    { value: "১৫টি", label: "গন্তব্য দেশ" },
    { value: "৪২,০০০+", label: "উপকৃত শিক্ষার্থী" },
  ];

  return (
    <div className="w-full max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#e5e0d3]">
      {stats.map((stat, index) => (
        <div key={index} className="flex flex-col items-center justify-center py-8 text-center px-4">
          <h2 className="text-3xl font-bold text-[#143B33] mb-2">{stat.value}</h2>
          <p className="text-gray-500 text-sm">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
