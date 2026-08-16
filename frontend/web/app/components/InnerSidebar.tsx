"use client";

import React from 'react';
import { Briefcase, MapPin, Heart, Link as LinkIcon } from 'lucide-react';
import { useSession } from '../../lib/auth-client';

export default function InnerSidebar() {
  const { data: session } = useSession();

  return (
    <aside className="w-[260px] hidden xl:flex flex-col gap-4 py-6 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto scrollbar-hide">
      {/* Profile Snapshot Card */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="h-20 bg-gradient-to-r from-blue-400 to-blue-600"></div>
        <div className="px-4 pb-4 relative text-center">
          <img 
            src={session?.user?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${session?.user?.name || 'Felix'}`} 
            alt="Profile" 
            className="w-16 h-16 rounded-full bg-white border-4 border-white dark:border-gray-900 absolute -top-8 left-1/2 -translate-x-1/2 object-cover"
          />
          <div className="pt-10">
            <h2 className="text-lg font-bold">{session?.user?.name || 'Guest User'}</h2>
            <p className="text-xs text-gray-500 mb-4">
              {(session?.user as any)?.nickname ? `@${(session?.user as any).nickname}` : (session?.user?.email || 'Login to see profile')}
            </p>
            <div className="flex justify-between text-center px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="text-xs text-gray-500">Posts</p>
                <p className="font-bold">326</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Friends</p>
                <p className="font-bold">2.4k</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Intro / About Card */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-4">
        <h3 className="font-bold mb-4">Intro</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 text-center">
          "UI/UX Designer who loves creating beautiful, functional web experiences."
        </p>
        <hr className="border-gray-100 dark:border-gray-800 mb-4" />
        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
          <li className="flex items-center gap-3">
            <Briefcase className="w-4 h-4 text-gray-400" />
            <span>Works at <strong>Pixelstrap</strong></span>
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span>Lives in <strong>New York, NY</strong></span>
          </li>
          <li className="flex items-center gap-3">
            <Heart className="w-4 h-4 text-gray-400" />
            <span>Single</span>
          </li>
          <li className="flex items-center gap-3">
            <LinkIcon className="w-4 h-4 text-gray-400" />
            <a href="#" className="text-blue-600 hover:underline">pixelstrap.com</a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
