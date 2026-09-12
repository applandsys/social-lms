"use client";


import { API_URL } from '../../lib/config';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Check } from 'lucide-react';
import { useSession } from '../../lib/auth-client';

export default function SponsorBlock({ hidePeopleYouMayKnow = false }: { hidePeopleYouMayKnow?: boolean } = {}) {
  const { data: session } = useSession();
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [requested, setRequested] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (session?.user?.id) {
      fetchSuggestions();
    }
  }, [session?.user?.id]);

  const fetchSuggestions = async () => {
    try {
      const res = await fetch(`${API_URL}/follow/suggestions/${session?.user?.id}`);
      if (res.ok) {
        const data = await res.json();
        setSuggestions(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleFollow = async (targetId: string) => {
    try {
      setRequested({ ...requested, [targetId]: true });
      await fetch(`${API_URL}/follow/follow`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ followerId: session?.user?.id, followingId: targetId })
      });
    } catch (err) {
      console.error(err);
      setRequested({ ...requested, [targetId]: false });
    }
  };

  return (
    <aside className="w-[260px] flex flex-col gap-6 py-6 sticky top-16 h-fit z-0">
      {/* People You May Know */}
      {!hidePeopleYouMayKnow && session?.user && suggestions.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-2 mb-2">
            <h3 className="font-semibold text-gray-500 dark:text-gray-400 text-base">Suggested to Follow</h3>
          </div>
          
          <div className="flex flex-col gap-2">
            {suggestions.map((user) => (
              <div key={user.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition group cursor-pointer">
                <Link href={`/profile/${user.id}`} className="flex items-center gap-3 flex-1 min-w-0">
                  <img 
                    src={user.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} 
                    alt="Avatar" 
                    className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 object-cover shrink-0" 
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white truncate hover:underline">{user.name}</h4>
                  </div>
                </Link>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleFollow(user.id); }}
                  disabled={requested[user.id]}
                  className={`p-1.5 rounded-full transition ${
                    requested[user.id] 
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-default'
                    : 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400'
                  }`}
                  title={requested[user.id] ? "Following" : "Follow"}
                >
                  {requested[user.id] ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
          <hr className="my-2 border-gray-200 dark:border-gray-800" />
        </div>
      )}

      {/* Sponsors */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between px-2 mb-2">
          <h3 className="font-semibold text-gray-500 dark:text-gray-400 text-base">Sponsored</h3>
        </div>
        
        {/* Sponsor 1 */}
        <div className="flex items-center gap-4 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer">
          <img 
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&h=150&fit=crop" 
            alt="Sponsor" 
            className="w-[110px] h-[110px] rounded-lg object-cover flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm line-clamp-2 text-gray-900 dark:text-gray-100">Nike Air Max Super Rep</h4>
            <p className="text-xs text-gray-500 mt-1">nike.com</p>
          </div>
        </div>

        {/* Sponsor 2 */}
        <div className="flex items-center gap-4 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer">
          <img 
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop" 
            alt="Sponsor" 
            className="w-[110px] h-[110px] rounded-lg object-cover flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm line-clamp-2 text-gray-900 dark:text-gray-100">Premium Smart Watch Series</h4>
            <p className="text-xs text-gray-500 mt-1">apple.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
