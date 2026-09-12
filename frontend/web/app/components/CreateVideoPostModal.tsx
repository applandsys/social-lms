import { API_URL } from '../../lib/config';
import React, { useState, useRef } from 'react';
import { X, User, Video } from 'lucide-react';
import { getImageUrl } from '../../lib/utils';

interface CreateVideoPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: any;
  onPostCreated: (post: any) => void;
}

export default function CreateVideoPostModal({ isOpen, onClose, session, onPostCreated }: CreateVideoPostModalProps) {
  const [content, setContent] = useState('');
  const [youtubeLink, setYoutubeLink] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handlePost = async () => {
    if ((!content.trim() && !youtubeLink.trim()) || !session) return;
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ content, youtubeLink })
      });
      
      if (res.ok) {
        const newPost = await res.json();
        onPostCreated(newPost);
        setContent('');
        setYoutubeLink('');
        onClose();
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
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/50 dark:bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-gray-900 w-full max-w-[500px] rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="relative flex items-center justify-center p-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Create Video Post</h2>
          <button 
            onClick={onClose}
            className="absolute right-4 p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto max-h-[60vh] scrollbar-hide">
          {/* User Info */}
          <div className="flex items-center gap-3 mb-4">
            <img 
              src={session?.user?.image ? getImageUrl(session.user.image) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${session?.user?.name || 'Felix'}`} 
              alt="Profile" 
              className="w-10 h-10 rounded-full bg-gray-100 object-cover" 
            />
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                {session?.user?.name || 'User'}
              </h3>
              <div className="flex gap-2 mt-1">
                <span className="flex items-center gap-1 px-2 py-0.5 bg-gray-200 dark:bg-gray-800 rounded-md text-[11px] font-semibold text-gray-700 dark:text-gray-300">
                  <User className="w-3 h-3" /> Followers
                </span>
              </div>
            </div>
          </div>

          {/* Text Area */}
          <div className="w-full min-h-[100px] rounded-lg transition-all">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={`Say something about this video, ${session?.user?.name?.split(' ')[0] || 'User'}?`}
              className="w-full outline-none resize-none bg-transparent text-lg placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white min-h-[100px]"
            />
          </div>

          {/* YouTube Link Input */}
          <div className="mt-4 mb-2 flex items-center bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-2">
            <Video className="w-6 h-6 text-red-500 mx-2" />
            <input 
              type="text" 
              placeholder="Paste YouTube video link here..." 
              value={youtubeLink}
              onChange={(e) => setYoutubeLink(e.target.value)}
              className="flex-1 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-500 text-sm"
            />
          </div>

        </div>

        {/* Add to your post */}
        <div className="p-4">
          <button 
            onClick={handlePost} 
            disabled={isLoading || (!content.trim() && !youtubeLink.trim()) || !session}
            className="w-full mt-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-200 dark:disabled:bg-gray-800 disabled:text-gray-400 text-white py-2 rounded-lg font-semibold transition-colors"
          >
            {isLoading ? 'Posting...' : 'Post Video'}
          </button>
        </div>
      </div>
    </div>
  );
}
