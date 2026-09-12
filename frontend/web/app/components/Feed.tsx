"use client";


import { API_URL } from '../../lib/config';
import React, { useState, useEffect, useRef } from 'react';
import { useSession } from '../../lib/auth-client';
import Link from 'next/link';
import { Image as ImageIcon, Video, Smile, MoreHorizontal, Heart, MessageSquare, Share2, X, Send } from 'lucide-react';
import { getImageUrl, getYoutubeEmbedUrl } from '../../lib/utils';
import CreatePostModal from './CreatePostModal';
import CreateVideoPostModal from './CreateVideoPostModal';
import PostItem from './PostItem';



export default function Feed() {
  const { data: session } = useSession();
  const [posts, setPosts] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const user = isMounted ? (session?.user as any) : null;

  useEffect(() => {
    fetch(`${API_URL}/posts`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setPosts(data);
        }
      })
      .catch(err => console.error("Failed to fetch posts:", err));
  }, []);

  useEffect(() => {
    const handlePostCreated = (e: any) => {
      setPosts(prevPosts => [e.detail, ...prevPosts]);
    };
    window.addEventListener('postCreated', handlePostCreated);
    return () => window.removeEventListener('postCreated', handlePostCreated);
  }, []);

  return (
    <div className="w-full">
      {/* Create Post */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 mb-6">
        <div className="flex gap-3 mb-4">
          <img src={user?.image ? getImageUrl(user.image) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'Felix'}`} alt="Profile" className="w-10 h-10 rounded-full bg-gray-100 object-cover" />
          <div 
            onClick={() => setIsModalOpen(true)}
            className="flex-1 flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-4 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-all text-sm text-gray-500 dark:text-gray-400"
          >
            What's on your mind, {user?.name?.split(' ')[0] || 'User'}?
          </div>
        </div>

        <div className="flex justify-between items-center pt-3 border-t border-gray-100 dark:border-gray-800">
          <button 
            onClick={() => setIsVideoModalOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 transition-colors font-medium text-sm"
          >
            <Video className="w-5 h-5 text-red-500" /> Live Video
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 transition-colors font-medium text-sm"
          >
            <ImageIcon className="w-5 h-5 text-green-500" /> Photo/Video
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 transition-colors font-medium text-sm hidden sm:flex"
          >
            <Smile className="w-5 h-5 text-yellow-500" /> Feeling/Activity
          </button>
        </div>
      </div>

      {(isModalOpen || isVideoModalOpen) && (
        <>
          {isModalOpen && (
            <CreatePostModal 
              isOpen={isModalOpen} 
              onClose={() => setIsModalOpen(false)} 
              session={session} 
              onPostCreated={(newPost) => setPosts([newPost, ...posts])} 
            />
          )}
          {isVideoModalOpen && (
            <CreateVideoPostModal 
              isOpen={isVideoModalOpen} 
              onClose={() => setIsVideoModalOpen(false)} 
              session={session} 
              onPostCreated={(newPost) => setPosts([newPost, ...posts])} 
            />
          )}
        </>
      )}

      {/* Posts */}
      <div className="space-y-6">
        {posts.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-8">No posts yet. Be the first to post!</div>
        ) : (
          posts.map(post => (
            <PostItem key={post.id} post={post} session={session} />
          ))
        )}
      </div>
    </div>
  );
}
