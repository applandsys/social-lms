import React from "react";
import Link from "next/link";
import { Star, Flame, Clock } from "lucide-react";

interface Offer {
  id: string;
  countryCode: string;
  consultancy: string;
  discount: string | null;
  featured: boolean;
  title: string;
  description: string;
  audience: string;
  originalPrice: string | null;
  price: string;
  date: string;
  hotDeal: boolean;
}

export default async function RecentOffersSection() {
  const filters = [
    { label: "সকল", icon: null, active: true },
    { label: "ফিচার্ড", icon: <Star className="w-4 h-4 text-gray-500 fill-current" />, active: false },
    { label: "সর্বোচ্চ ছাড়", icon: <Flame className="w-4 h-4 text-orange-500 fill-current" />, active: false },
    { label: "শীঘ্রই শেষ হচ্ছে", icon: <Clock className="w-4 h-4 text-red-500" />, active: false },
  ];

  let offers: Offer[] = [];
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/study-abroad-offers`, {
      cache: 'no-store'
    });
    if (res.ok) {
      offers = await res.json();
    } else {
      console.error('Failed to fetch study abroad offers');
    }
  } catch (error) {
    console.error('Error fetching study abroad offers:', error);
  }

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#143B33] mb-3">সাম্প্রতিক অফার</h2>
          <p className="text-gray-600 text-sm">কার্ডে ক্লিক করে সম্পূর্ণ ফি বিবরণসহ বিস্তারিত দেখুন।</p>
        </div>
        <Link href="#" className="text-sm font-semibold text-gray-700 hover:text-[#143B33] underline underline-offset-4">
          সব অফার দেখুন →
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        {filters.map((filter, index) => (
          <button
            key={index}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              filter.active
                ? "bg-[#143B33] text-white"
                : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300 shadow-sm"
            }`}
          >
            {filter.icon}
            {filter.label}
          </button>
        ))}
      </div>

      {/* Grid for Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {offers.map((offer, index) => (
          <div key={offer.id || index} className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-col hover:shadow-md transition-shadow relative">
            {/* Top Badges */}
            <div className="flex justify-between items-start mb-6 absolute top-0 left-0 w-full">
              {offer.discount ? (
                <div className="bg-[#D34A4A] text-white text-[10px] font-bold px-2 py-1 rounded-br-lg rounded-tl-2xl">
                  {offer.discount}
                </div>
              ) : <div></div>}
              {offer.featured ? (
                <div className="bg-[#D49339] text-white text-[10px] font-bold px-2 py-1 flex items-center gap-1 rounded-bl-lg rounded-tr-2xl">
                  <Star className="w-3 h-3 fill-current" /> ফিচার্ড
                </div>
              ) : <div></div>}
            </div>

            {/* Country and Consultancy */}
            <div className="flex flex-col items-center mt-4 mb-4">
               <h3 className="text-3xl font-bold text-[#143B33]">{offer.countryCode}</h3>
               <span className="text-[10px] bg-gray-500 text-white px-2 py-0.5 rounded-full mt-1 whitespace-nowrap overflow-hidden text-ellipsis max-w-[90%]">
                 {offer.consultancy}
               </span>
            </div>

            {/* Details */}
            <div className="flex flex-col flex-1">
              <h4 className="font-bold text-[#143B33] text-sm mb-2 leading-tight">{offer.title}</h4>
              <p className="text-gray-500 text-xs mb-3 line-clamp-3 leading-relaxed">
                {offer.description}
              </p>
              
              <div className="mt-auto">
                {offer.hotDeal && (
                  <div className="mb-2">
                     <span className="inline-flex items-center gap-1 bg-orange-100 text-[#D49339] text-[10px] px-2 py-0.5 rounded-full font-semibold border border-orange-200">
                        <Flame className="w-3 h-3 fill-current" /> হট ডিল
                     </span>
                  </div>
                )}
                
                <p className="text-[#143B33] font-semibold text-xs mb-1">{offer.audience}</p>
                <div className="flex items-center gap-2 mb-4">
                  {offer.originalPrice && (
                    <span className="text-gray-400 text-xs line-through">{offer.originalPrice}</span>
                  )}
                  <span className="text-sm font-bold text-[#143B33]">{offer.price}</span>
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                   <span className="text-[10px] text-gray-500 font-medium">{offer.date}</span>
                   <Link href="#" className="text-[11px] font-bold text-[#143B33] flex items-center gap-1 hover:underline">
                      বিস্তারিত <span className="text-lg leading-none">→</span>
                   </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
