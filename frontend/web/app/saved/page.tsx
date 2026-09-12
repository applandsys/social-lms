"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import InnerSidebar from '../components/InnerSidebar';
import SponsorBlock from '../components/SponsorBlock';
import CompactRightSidebar from '../components/CompactRightSidebar';
import PostItem from '../components/PostItem';
import { useSession } from '../../lib/auth-client';
import { API_URL } from '../../lib/config';
import { Bookmark } from 'lucide-react';

export default function SavedPage() {
  const { data: session } = useSession();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSavedPosts();
  }, []);

  const fetchSavedPosts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/posts/saved`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (error) {
      console.error("Failed to fetch saved posts:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] dark:bg-[#18191a] text-gray-900 dark:text-gray-100 font-sans">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="pt-16 w-full flex justify-between gap-[20px] px-0">
        <div className="shrink-0">
          <Sidebar />
        </div>
        
        {/* Center Content Area */}
        <div className="flex-1 min-w-0 py-6 flex flex-col gap-[20px]">
          {/* Below stories, we have the profile/intro sidebar and the main feed */}
          <div className="flex gap-[20px] w-full items-start justify-center">
            <div className="shrink-0 hidden md:block">
              <InnerSidebar />
            </div>
            
            <div className="flex-1 max-w-[600px] min-w-0">
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center">
                    <Bookmark className="w-6 h-6 text-blue-600 dark:text-blue-400 fill-current" />
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Saved Content</h1>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm ml-15">
                  Only you can see what you've saved.
                </p>
              </div>

              <div className="space-y-6">
                {loading ? (
                  <div className="flex justify-center py-8">
                    <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                  </div>
                ) : posts.length === 0 ? (
                  <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-12 text-center">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Bookmark className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-lg">No saved posts</h3>
                    <p className="text-gray-500 dark:text-gray-400">Posts you save will appear here.</p>
                  </div>
                ) : (
                  posts.map(post => (
                    <PostItem key={post.id} post={post} session={session} />
                  ))
                )}
              </div>
            </div>

            {/* Sponsor block */}
            <div className="shrink-0 hidden lg:block">
              <SponsorBlock />
            </div>
          </div>
        </div>
        
        {/* Second new right column (Compact right sidebar) */}
        <div className="shrink-0 hidden xl:block">
          <CompactRightSidebar />
        </div>
      </main>
    </div>
  );
}
