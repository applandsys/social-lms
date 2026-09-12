"use client";

import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { API_URL } from '../../lib/config';
import { getImageUrl } from '../../lib/utils';
import { useSession } from '../../lib/auth-client';
import Link from 'next/link';

export default function RightSidebar() {
  const [activeFollows, setActiveFollows] = useState<any[]>([]);
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user?.id) {
      fetch(`${API_URL}/follow/followers/${session.user.id}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setActiveFollows(data.slice(0, 10));
          }
        })
        .catch(err => console.error("Failed to fetch users for sidebar:", err));
    }
  }, [session?.user?.id]);

  return (
    <aside className="w-[280px] h-[calc(100vh-4rem)] sticky top-16 hidden xl:block py-6 pr-4 overflow-y-auto custom-scrollbar">
      {/* Active Follows */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4">
        <h3 className="text-gray-900 dark:text-white font-bold mb-4">Contacts</h3>
        <div className="space-y-4">
          {activeFollows.map((user) => (
            <Link href={`/profile/${user.id}`} key={user.id} className="flex items-center gap-3 cursor-pointer group rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 p-1 -ml-1 transition-colors block">
              <div className="relative">
                {user.image ? (
                  <img src={getImageUrl(user.image)} alt={user.name} className="w-10 h-10 rounded-full bg-gray-100 object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 flex items-center justify-center font-bold text-sm">
                    {user.name?.charAt(0)?.toUpperCase()}
                  </div>
                )}
                {user.postCount !== undefined && (
                  <div className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white dark:border-gray-900 shadow-sm z-10">
                    {user.postCount > 99 ? '99+' : user.postCount}
                  </div>
                )}
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full z-10"></div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-200 group-hover:text-blue-600 transition-colors truncate">{user.name}</h4>
                <p className="text-xs text-gray-500 truncate">Active now</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
