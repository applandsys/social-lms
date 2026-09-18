import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  Package, 
  Clock, 
  CreditCard, 
  Gift, 
  Eye, 
  Heart, 
  TrendingDown, 
  PlusSquare, 
  MessageSquare, 
  Star, 
  Users, 
  ShieldAlert, 
  UserCircle 
} from 'lucide-react';
import { useSession } from '../../lib/auth-client';
import { getImageUrl } from '../../lib/utils';

interface DashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DashboardModal({ isOpen, onClose }: DashboardModalProps) {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState('ordered_products');

  if (!isOpen) return null;

  const user = session?.user;

  const sidebarSections = [
    {
      title: 'কেনাকাটা',
      items: [
        { id: 'ordered_products', label: 'অর্ডার করা পণ্য', icon: <Package className="w-4 h-4 text-orange-600" /> },
        { id: 'bought_today', label: 'আজ কেনা পণ্য', icon: <Clock className="w-4 h-4 text-gray-600" /> },
        { id: 'payment_summary', label: 'পেমেন্ট / COD সামারি', icon: <CreditCard className="w-4 h-4 text-yellow-600" /> },
        { id: 'upay_sent', label: 'উপায় পাঠানো', icon: <Gift className="w-4 h-4 text-orange-500" /> },
      ]
    },
    {
      title: 'পছন্দ ও তালিকা',
      items: [
        { id: 'viewed_products', label: 'দেখা পণ্য', icon: <Eye className="w-4 h-4 text-gray-600" /> },
        { id: 'saved_products', label: 'সেভ করা পণ্য', icon: <Heart className="w-4 h-4 text-gray-600" /> },
        { id: 'price_dropped', label: 'দাম কমেছে', icon: <TrendingDown className="w-4 h-4 text-red-600" /> },
        { id: 'new_posts', label: 'নতুন পোস্ট', icon: <PlusSquare className="w-4 h-4 text-blue-600" /> },
      ]
    },
    {
      title: 'বিক্রেতা সম্পর্ক',
      items: [
        { id: 'seller_message', label: 'সেলার মেসেজ', icon: <MessageSquare className="w-4 h-4 text-gray-600" /> },
        { id: 'order_review', label: 'অর্ডার দেওয়া রিভিউ', icon: <Star className="w-4 h-4 text-yellow-500" /> },
        { id: 'followed_seller', label: 'ফলো করা সেলার', icon: <Users className="w-4 h-4 text-blue-500" /> },
        { id: 'blocked_page', label: 'ব্লক করা পেজ', icon: <ShieldAlert className="w-4 h-4 text-orange-500" /> },
      ]
    },
    {
      title: 'অ্যাকাউন্ট',
      items: [
        { id: 'address_profile', label: 'ঠিকানা ও প্রোফাইল', icon: <UserCircle className="w-4 h-4 text-teal-600" /> },
      ]
    }
  ];

  const modalContent = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/50 overflow-hidden">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[900px] max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-yellow-100 flex items-center justify-center border border-yellow-300 shadow-sm">
              {user?.image ? (
                <img src={getImageUrl(user.image)} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-xl">🧑</span>
              )}
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 leading-none mb-1">
                {user?.name || 'ব্যবহারকারী'}
              </h2>
              <p className="text-xs text-gray-500">
                আপনার সব কেনাকাটা, বার্তা ও পছন্দ — এক জায়গায়
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors border border-gray-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-[260px] overflow-y-auto border-r border-gray-200 bg-white py-4 px-3 hide-scrollbar flex-shrink-0">
            {sidebarSections.map((section, idx) => (
              <div key={idx} className="mb-6 last:mb-0">
                <h3 className="text-[11px] font-bold text-gray-400 mb-2 px-3 uppercase tracking-wider">{section.title}</h3>
                <div className="space-y-0.5">
                  {section.items.map(item => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        activeTab === item.id 
                          ? 'bg-yellow-50 text-yellow-800' 
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span className="shrink-0">{item.icon}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Main Content Area */}
          <div className="flex-1 bg-white overflow-y-auto p-6 flex flex-col">
            {activeTab === 'ordered_products' ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-gray-400" />
                  <span className="text-[15px]">এখনো কোনো চলমান অর্ডার নেই।</span>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                <p>এই পেজটির কাজ চলছে...</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
