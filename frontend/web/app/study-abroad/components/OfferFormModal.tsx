"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

interface OfferFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function OfferFormModal({ isOpen, onClose, onSuccess }: OfferFormModalProps) {
  const [formData, setFormData] = useState({
    countryCode: "",
    consultancy: "",
    title: "",
    description: "",
    audience: "",
    price: "",
    date: "",
    discount: "",
    originalPrice: "",
    featured: false,
    hotDeal: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    if (type === "checkbox") {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/study-abroad-offers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to post offer");
      }

      setFormData({
        countryCode: "", consultancy: "", title: "", description: "", audience: "",
        price: "", date: "", discount: "", originalPrice: "", featured: false, hotDeal: false
      });
      if (onSuccess) onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col relative my-8">
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-[#143B33]">নতুন অফার পোস্ট করুন</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</div>}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">কান্ট্রি কোড (Country Code) *</label>
              <input required name="countryCode" value={formData.countryCode} onChange={handleChange} placeholder="e.g. GB, AU, CA" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#143B33] focus:border-transparent outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">কনসালটেন্সি (Consultancy) *</label>
              <input required name="consultancy" value={formData.consultancy} onChange={handleChange} placeholder="Consultancy Name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#143B33] focus:border-transparent outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">অফারের শিরোনাম (Title) *</label>
            <input required name="title" value={formData.title} onChange={handleChange} placeholder="e.g. যুক্তরাজ্য স্টাডি ভিসা প্যাকেজ" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#143B33] focus:border-transparent outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">বিবরণ (Description) *</label>
            <textarea required name="description" value={formData.description} onChange={handleChange} rows={3} placeholder="Offer Details..." className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#143B33] focus:border-transparent outline-none resize-none" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">কাদের জন্য (Audience) *</label>
              <input required name="audience" value={formData.audience} onChange={handleChange} placeholder="e.g. ব্যাচেলর/মাস্টার্স ভর্তি শিক্ষার্থী" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#143B33] focus:border-transparent outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">তারিখ/সময়সীমা (Date/Deadline) *</label>
              <input required name="date" value={formData.date} onChange={handleChange} placeholder="e.g. ৩০ সেপ্টেম্বর ২০২৪" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#143B33] focus:border-transparent outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">আসল মূল্য (Original Price)</label>
              <input name="originalPrice" value={formData.originalPrice} onChange={handleChange} placeholder="e.g. ৳ ৩৮,০০০" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#143B33] focus:border-transparent outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">বর্তমান মূল্য (Price) *</label>
              <input required name="price" value={formData.price} onChange={handleChange} placeholder="e.g. ৳ ৩২,২০০" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#143B33] focus:border-transparent outline-none" />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ছাড় (Discount)</label>
              <input name="discount" value={formData.discount} onChange={handleChange} placeholder="e.g. ১৫% ছাড়" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#143B33] focus:border-transparent outline-none" />
            </div>
          </div>

          <div className="flex gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} className="w-5 h-5 text-[#143B33] border-gray-300 rounded focus:ring-[#143B33]" />
              <span className="text-sm font-medium text-gray-700">ফিচার্ড (Featured)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="hotDeal" checked={formData.hotDeal} onChange={handleChange} className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500" />
              <span className="text-sm font-medium text-gray-700">হট ডিল (Hot Deal)</span>
            </label>
          </div>

          <div className="pt-6 flex justify-end gap-3 sticky bottom-0 bg-white border-t border-gray-100 py-4 mt-6 -mx-6 px-6">
            <button type="button" onClick={onClose} className="px-6 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-50 transition-colors">
              বাতিল করুন
            </button>
            <button type="submit" disabled={loading} className="px-8 py-2.5 bg-[#143B33] text-white font-semibold rounded-full hover:bg-[#0f2e27] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
              {loading ? "পোস্ট হচ্ছে..." : "অফার পোস্ট করুন"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
