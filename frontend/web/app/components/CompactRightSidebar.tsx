"use client";

import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { API_URL } from '../../lib/config';
import { getImageUrl } from '../../lib/utils';
import { useSession } from '../../lib/auth-client';
import Link from 'next/link';

export default function CompactRightSidebar() {
  const [users, setUsers] = useState<any[]>([]);
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user?.id) {
      fetch(`${API_URL}/follow/followers/${session.user.id}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setUsers(data.slice(0, 10));
          }
        })
        .catch(err => console.error("Failed to fetch users for sidebar:", err));
    }
  }, [session?.user?.id]);

  return (
    <aside className="w-[80px] h-[calc(100vh-4rem)] sticky top-16 hidden xl:flex flex-col items-center py-6 border-l border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
      {/* Search Button */}
      <button className="w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center transition-colors mb-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <Search className="w-5 h-5 text-gray-500 dark:text-gray-400" />
      </button>

      {/* Avatars */}
      <div className="flex flex-col gap-4">
        {users.map((u) => (
          <Link href={`/profile/${u.id}`} key={u.id} className="relative cursor-pointer hover:scale-105 transition-transform" title={u.name}>
            {u.image ? (
              <img src={getImageUrl(u.image)} alt={u.name} className="w-12 h-12 rounded-full bg-gray-100 shadow-sm border-2 border-white dark:border-gray-800 object-cover" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 flex items-center justify-center font-bold text-lg shadow-sm border-2 border-white dark:border-gray-800">
                {u.name?.charAt(0)?.toUpperCase()}
              </div>
            )}
            {u.postCount !== undefined && (
              <div className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white dark:border-gray-900 shadow-sm z-10">
                {u.postCount > 99 ? '99+' : u.postCount}
              </div>
            )}
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full z-10"></div>
          </Link>
        ))}
      </div>
    </aside>
  );
}
