"use client";


import { API_URL } from '../../../lib/config';
import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { useSession } from '../../../lib/auth-client';
import Link from 'next/link';
import {
  Globe, Users, MoreHorizontal, Heart, MessageSquare, Share2,
  ImageIcon, Video, Smile, Clock, Check, ThumbsUp
} from 'lucide-react';
import { getImageUrl } from '../../../lib/utils';
import { FormattedText } from '../../components/FormattedText';
import CreatePostModal from '../../components/CreatePostModal';
import PostItem from '../../components/PostItem';

export default function PageClient({ pageId }: { pageId: string }) {
  const { data: session } = useSession();
  const [pageData, setPageData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Home');
  const [posts, setPosts] = useState<any[]>([]);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  useEffect(() => {
    fetchPageData();
  }, [pageId]);

  const fetchPageData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/pages/${pageId}`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setPageData(data);
        setIsLiked(data.isLiked || false);
        setLikesCount(data.likesCount || 0);
      }
    } catch (err) {
      console.error("Failed to fetch page:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLikeToggle = async () => {
    try {
      const res = await fetch(`${API_URL}/pages/${pageId}/like`, {
        method: 'POST',
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setIsLiked(data.liked);
        setLikesCount(prev => data.liked ? prev + 1 : Math.max(0, prev - 1));
      }
    } catch (err) {
      console.error("Failed to toggle like:", err);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="pt-20 flex justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Loading page...</p>
          </div>
        </div>
      </>
    );
  }

  if (!pageData) {
    return (
      <>
        <Navbar />
        <div className="pt-20 flex justify-center">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 text-center">
            <Globe className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Page not found</h2>
            <p className="text-gray-500 dark:text-gray-400">This page may have been deleted or doesn't exist.</p>
          </div>
        </div>
      </>
    );
  }

  const isCreator = session?.user?.id === pageData.creatorId;

  const tabs = ['Home', 'About', 'Photos', 'Videos'];

  // Static suggested pages for the right sidebar
  const suggestedPages = [
    { name: 'Tech Insights', likes: '1.2K likes', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Tech' },
    { name: 'Daily News', likes: '500 likes', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=News' },
  ];

  return (
    <>
      <Navbar />

      <main className="pt-16 w-full flex gap-0">
        {/* Left Navigation Sidebar */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* Cover Photo & Page Header */}
          <div className="w-full bg-white dark:bg-gray-900 shadow-sm">
            <div className="max-w-[1100px] mx-auto">
              {/* Cover Banner */}
              <div className="w-full h-[280px] sm:h-[320px] relative bg-gradient-to-br from-purple-400 via-pink-300 to-orange-200 dark:from-purple-900 dark:via-pink-900 dark:to-orange-900 overflow-hidden rounded-b-xl group">
                {pageData.banner ? (
                  <img
                    src={getImageUrl(pageData.banner)}
                    alt="Page Cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  /* Decorative illustration fallback */
                  <div className="w-full h-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-300 to-orange-200 dark:from-purple-900 dark:via-pink-900 dark:to-orange-900"></div>
                    <div className="absolute top-8 left-[10%] w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm animate-pulse"></div>
                    <div className="absolute top-16 right-[15%] w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute bottom-12 left-[30%] w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  </div>
                )}
              </div>

              {/* Page Info Bar */}
              <div className="px-4 sm:px-8 pt-14 pb-5 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-end gap-4">
                  {/* Page Avatar — overlaps the cover photo */}
                  <div className="w-[100px] h-[100px] rounded-2xl bg-gradient-to-br from-purple-500 to-pink-400 dark:from-purple-600 dark:to-pink-500 flex items-center justify-center shadow-lg -mt-28 border-4 border-white dark:border-gray-900 overflow-hidden shrink-0">
                    {pageData.banner ? (
                      <img
                        src={getImageUrl(pageData.banner)}
                        alt={pageData.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-white text-3xl font-bold">
                        {pageData.name?.charAt(0)?.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="pb-1">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{pageData.name}</h1>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                      <span className="capitalize">{pageData.category}</span>
                      <span>·</span>
                      <span>{likesCount} {likesCount === 1 ? 'like' : 'likes'}</span>
                      <span>·</span>
                      <span>1 follower</span>
                    </div>
                  </div>
                </div>

                {/* Manage + Like Page buttons row */}
                <div className="mt-4 flex items-center justify-between">
                  {/* Left: Manage Page (visible to creator) or empty spacer */}
                  <div>
                    {isCreator && (
                      <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 px-5 py-2.5 rounded-full font-semibold text-sm transition-colors">
                        <MoreHorizontal className="w-5 h-5" /> Manage Page
                      </button>
                    )}
                  </div>

                  {/* Right: Like Page button */}
                  <button
                    onClick={handleLikeToggle}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ${
                      isLiked
                        ? 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20'
                    }`}
                  >
                    {isLiked ? (
                      <><Check className="w-5 h-5" /> Liked</>
                    ) : (
                      <><ThumbsUp className="w-5 h-5" /> Like</>
                    )}
                  </button>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex px-4 sm:px-8 gap-1 items-center overflow-x-auto no-scrollbar">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-5 text-[15px] font-semibold whitespace-nowrap transition-colors relative ${
                      activeTab === tab
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-blue-600 dark:bg-blue-400 rounded-t-full"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-w-[1100px] mx-auto pt-5 px-4 pb-20 flex flex-col md:flex-row gap-5">

            {/* Left Column — Page Info */}
            <div className="w-full md:w-[320px] shrink-0 flex flex-col gap-4">
              {/* About Card */}
              <div className="bg-white dark:bg-gray-900 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">About</h2>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {pageData.shortDescription}
                </p>

                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-semibold capitalize">{pageData.category}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <ThumbsUp className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-semibold">{likesCount} {likesCount === 1 ? 'person likes' : 'people like'} this</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-semibold">Created {new Date(pageData.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Column — Feed */}
            <div className="flex-1 min-w-0">
              {activeTab === 'Home' && (
                <PageFeed session={session} pageData={pageData} isCreator={isCreator} />
              )}
              {activeTab === 'About' && (
                <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">About</h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{pageData.shortDescription}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <Globe className="w-5 h-5 text-blue-500 mt-0.5" />
                      <div>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">Category</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 capitalize">{pageData.category}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column — Sponsored + Suggested Pages */}
            <div className="w-full md:w-[280px] shrink-0 hidden lg:flex flex-col gap-5">
              {/* Sponsored */}
              <div className="flex flex-col gap-3">
                <h3 className="font-semibold text-gray-500 dark:text-gray-400 text-sm px-1">Sponsored</h3>
                <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white dark:hover:bg-gray-900 transition cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop"
                    alt="Sponsor"
                    className="w-[90px] h-[90px] rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 line-clamp-2">Brand Product</h4>
                    <p className="text-xs text-gray-500 mt-0.5">sponsored.com</p>
                  </div>
                </div>
              </div>

              {/* Suggested Pages */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between px-1">
                  <h3 className="font-semibold text-gray-500 dark:text-gray-400 text-sm">Suggested Pages</h3>
                  <span className="text-xs text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">See all</span>
                </div>

                {suggestedPages.map((sp, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white dark:hover:bg-gray-900 transition cursor-pointer">
                    <img
                      src={sp.avatar}
                      alt={sp.name}
                      className="w-10 h-10 rounded-lg object-cover border border-gray-200 dark:border-gray-700"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 truncate">{sp.name}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{sp.likes}</p>
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shadow-sm">
                      Like
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 dark:border-gray-800 py-4 text-center text-xs text-gray-400 dark:text-gray-500">
            © 2026 BMUL. All rights reserved.
          </div>
        </div>
      </main>
    </>
  );
}

/* ----- Page Feed Sub-Component ----- */

function PageFeed({ session, pageData, isCreator }: { session: any; pageData: any; isCreator: boolean }) {
  const [posts, setPosts] = useState<any[]>([]);
  const [isCreatePostModalOpen, setIsCreatePostModalOpen] = useState(false);

  useEffect(() => {
    fetchPagePosts();
  }, [pageData.id]);

  const fetchPagePosts = async () => {
    try {
      const res = await fetch(`${API_URL}/pages/${pageData.id}/posts`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (error) {
      console.error("Failed to fetch page posts:", error);
    }
  };

  const handlePostCreated = (newPost: any) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="space-y-4">
      {/* Create Post - Only show to page creator/admin */}
      {isCreator && (
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-4">
          <div className="flex gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center border border-gray-200 dark:border-gray-700 overflow-hidden">
              {pageData.banner ? (
                <img src={getImageUrl(pageData.banner)} alt={pageData.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-white text-lg font-bold">{pageData.name?.charAt(0)?.toUpperCase()}</span>
              )}
            </div>
            <div 
              onClick={() => setIsCreatePostModalOpen(true)}
              className="flex-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer rounded-full px-4 flex items-center text-gray-500 dark:text-gray-400 text-sm transition-colors"
            >
              What's on your mind? Create a post as {pageData.name}
            </div>
          </div>
          <div className="flex border-t border-gray-100 dark:border-gray-800 pt-2">
            <button 
              onClick={() => setIsCreatePostModalOpen(true)}
              className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 font-medium text-sm transition-colors"
            >
              <ImageIcon className="w-5 h-5 text-green-500" /> Photo
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 font-medium text-sm transition-colors">
              <Video className="w-5 h-5 text-red-500" /> Video
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 font-medium text-sm transition-colors">
              <Smile className="w-5 h-5 text-yellow-500" /> Feeling
            </button>
          </div>
        </div>
      )}
      
      <CreatePostModal
        isOpen={isCreatePostModalOpen}
        onClose={() => setIsCreatePostModalOpen(false)}
        session={session}
        onPostCreated={handlePostCreated}
        pageId={pageData.id}
        pageData={pageData}
      />

      {/* Empty state */}
      {posts.length === 0 && (
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-8 text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">No posts yet</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">When this page posts updates, they'll appear here.</p>
        </div>
      )}

      {/* Posts */}
      {posts.map((post: any) => (
        <PostItem key={post.id} post={post} session={session} />
      ))}
    </div>
  );
}
