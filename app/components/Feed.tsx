"use client";

import React, { useState, useEffect } from 'react';
import { useSession } from '../../lib/auth-client';
import { Image as ImageIcon, Video, Smile, MoreHorizontal, Heart, MessageSquare, Share2 } from 'lucide-react';

export default function Feed() {
  const { data: session } = useSession();
  const [posts, setPosts] = useState<any[]>([]);
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_PATH}/api/posts`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setPosts(data);
        }
      })
      .catch(err => console.error("Failed to fetch posts:", err));
  }, []);

  const handlePost = async () => {
    if (!content.trim() || !session) return;
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_PATH}/api/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ content })
      });
      if (res.ok) {
        const newPost = await res.json();
        setPosts([newPost, ...posts]);
        setContent('');
      } else {
        console.error("Failed to create post");
      }
    } catch (error) {
      console.error("Error creating post:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Create Post */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 mb-6">
        <div className="flex gap-3 mb-4">
          <img src={session?.user?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${session?.user?.name || 'Felix'}`} alt="Profile" className="w-10 h-10 rounded-full bg-gray-100 object-cover" />
          <input 
            type="text" 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handlePost(); }}
            placeholder={`What's on your mind, ${session?.user?.name || 'Felix'}?`} 
            className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-full px-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
          />
        </div>
        <div className="flex justify-between items-center pt-3 border-t border-gray-100 dark:border-gray-800">
          <div className="flex gap-1 sm:gap-4">
            <button className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-red-50 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors text-sm font-medium">
              <Video className="w-5 h-5 text-red-500" /> <span className="hidden sm:inline">Live Video</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-green-50 text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors text-sm font-medium">
              <ImageIcon className="w-5 h-5 text-green-500" /> <span className="hidden sm:inline">Photo/Video</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-yellow-50 text-gray-600 dark:text-gray-400 hover:text-yellow-500 transition-colors text-sm font-medium">
              <Smile className="w-5 h-5 text-yellow-500" /> <span className="hidden sm:inline">Feeling/Activity</span>
            </button>
          </div>
          <button 
            onClick={handlePost} 
            disabled={isLoading || !content.trim() || !session}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
          >
            {isLoading ? 'Posting...' : 'Post'}
          </button>
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-6">
        {posts.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-8">No posts yet. Be the first to post!</div>
        ) : (
          posts.map(post => (
          <div key={post.id} className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="p-4 flex justify-between items-start">
              <div className="flex gap-3">
                <img src={post.author?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author?.name}`} alt={post.author?.name} className="w-10 h-10 rounded-full bg-gray-100 object-cover" />
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm cursor-pointer hover:underline">{post.author?.name}</h4>
                  <p className="text-xs text-gray-500">
                    {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            
            <p className="px-4 pb-3 text-sm text-gray-800 dark:text-gray-200">{post.content}</p>
            
            {post.image && (
              <img src={post.image} alt="Post content" className="w-full h-auto object-cover max-h-96" />
            )}
            
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800 flex justify-between text-xs text-gray-500">
              <span>{post.likes} Likes</span>
              <div className="flex gap-3">
                <span>{post.comments} Comments</span>
                <span>{post.shares} Shares</span>
              </div>
            </div>
            
            <div className="px-4 py-2 flex justify-between">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium text-sm">
                <Heart className="w-5 h-5" /> Like
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium text-sm">
                <MessageSquare className="w-5 h-5" /> Comment
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium text-sm">
                <Share2 className="w-5 h-5" /> Share
              </button>
            </div>
          </div>
        ))
        )}
      </div>
    </div>
  );
}
