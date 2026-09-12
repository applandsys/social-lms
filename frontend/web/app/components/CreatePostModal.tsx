import { API_URL } from '../../lib/config';
import React, { useState, useRef } from 'react';
import { Image as ImageIcon, Video, Smile, MapPin, MoreHorizontal, X, User } from 'lucide-react';
import { getImageUrl } from '../../lib/utils';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: any;
  onPostCreated: (post: any) => void;
  groupId?: string;
  pageId?: string;
  pageData?: any;
}

export default function CreatePostModal({ isOpen, onClose, session, onPostCreated, groupId, pageId, pageData }: CreatePostModalProps) {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [backgroundColor, setBackgroundColor] = useState<string | null>(null);
  
  const backgroundOptions = [
    '', // No background
    'bg-gradient-to-b from-fuchsia-500 to-pink-500',
    'bg-gradient-to-b from-red-500 to-red-600',
    'bg-gray-900',
    'bg-gradient-to-b from-rose-400 to-red-500',
    'bg-gradient-to-b from-purple-500 to-indigo-500',
    'bg-gradient-to-b from-yellow-400 to-orange-500',
    'bg-gradient-to-b from-slate-700 to-slate-900'
  ];

  if (!isOpen) return null;

  const handlePost = async () => {
    if ((!content.trim() && selectedFiles.length === 0) || !session) return;
    setIsLoading(true);
    try {
      const uploadedImageUrls: string[] = [];
      
      if (selectedFiles.length > 0) {
        const uploadPromises = selectedFiles.map(async (file) => {
          const formData = new FormData();
          formData.append("file", file);
          
          const uploadRes = await fetch(`${API_URL}/upload/image`, {
            method: 'POST',
            credentials: 'include',
            body: formData
          });
          
          if (!uploadRes.ok) throw new Error("Failed to upload image");
          
          const { url } = await uploadRes.json();
          return url;
        });
        
        const results = await Promise.all(uploadPromises);
        uploadedImageUrls.push(...results);
      }

      const res = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ 
          content, 
          image: uploadedImageUrls.length > 0 ? uploadedImageUrls[0] : null,
          images: uploadedImageUrls.length > 0 ? uploadedImageUrls : null, 
          backgroundColor, 
          groupId, 
          pageId 
        })
      });
      
      if (res.ok) {
        const newPost = await res.json();
        onPostCreated(newPost);
        setContent('');
        setSelectedFiles([]);
        setBackgroundColor(null);
        previewUrls.forEach(url => URL.revokeObjectURL(url));
        setPreviewUrls([]);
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
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Create post</h2>
          <button 
            onClick={onClose}
            className="absolute right-4 p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto max-h-[60vh] scrollbar-hide">
          {/* User / Page Info */}
          <div className="flex items-center gap-3 mb-4">
            <img 
              src={pageData && pageData.banner ? getImageUrl(pageData.banner) : (session?.user?.image ? getImageUrl(session.user.image) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${session?.user?.name || 'Felix'}`)} 
              alt="Profile" 
              className="w-10 h-10 rounded-full bg-gray-100 object-cover" 
            />
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                {pageData ? pageData.name : (session?.user?.name || 'User')}
              </h3>
              <div className="flex gap-2 mt-1">
                <span className="flex items-center gap-1 px-2 py-0.5 bg-gray-200 dark:bg-gray-800 rounded-md text-[11px] font-semibold text-gray-700 dark:text-gray-300">
                  <User className="w-3 h-3" /> Followers
                </span>
              </div>
            </div>
          </div>

          {/* Text Area */}
          <div className={`w-full min-h-[120px] rounded-lg transition-all ${backgroundColor && previewUrls.length === 0 ? backgroundColor + ' flex items-center justify-center p-6 min-h-[250px]' : ''}`}>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={`What's on your mind, ${pageData ? pageData.name : (session?.user?.name?.split(' ')[0] || 'User')}?`}
              className={`w-full outline-none resize-none bg-transparent ${backgroundColor && previewUrls.length === 0 ? 'text-white text-3xl font-bold text-center placeholder-white/80' : 'text-lg lg:text-2xl placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white min-h-[120px]'}`}
            />
          </div>

          {/* Color Selection */}
          {previewUrls.length === 0 && (
            <div className="flex items-center gap-2 mt-4 px-2">
              <div className="p-1 border border-gray-300 dark:border-gray-600 rounded cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                 <span className="text-xl font-bold px-1 select-none text-gray-500">Aa</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-1">
                {backgroundOptions.map((bg, index) => (
                  <button
                    key={index}
                    onClick={() => setBackgroundColor(bg === '' ? null : bg)}
                    className={`w-8 h-8 rounded-lg shrink-0 border-2 transition-all ${bg === '' ? 'bg-gray-200 dark:bg-gray-700' : bg} ${backgroundColor === (bg === '' ? null : bg) ? 'border-blue-500 scale-110' : 'border-transparent hover:scale-105'}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Image Preview */}
          {previewUrls.length > 0 && (
            <div className="relative mt-2 border border-gray-200 dark:border-gray-700 rounded-lg p-2 flex gap-2 overflow-x-auto scrollbar-hide">
              {previewUrls.map((url, idx) => (
                <div key={idx} className="relative shrink-0 w-32 h-32">
                  <button 
                    onClick={() => {
                      const newFiles = [...selectedFiles];
                      newFiles.splice(idx, 1);
                      setSelectedFiles(newFiles);
                      
                      const newUrls = [...previewUrls];
                      URL.revokeObjectURL(newUrls[idx]);
                      newUrls.splice(idx, 1);
                      setPreviewUrls(newUrls);
                    }}
                    className="absolute top-1 right-1 p-1 bg-white shadow-md text-gray-800 rounded-full hover:bg-gray-100 transition-colors z-10"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  <img src={url} alt={`Preview ${idx}`} className="w-full h-full rounded-lg object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add to your post */}
        <div className="p-4">
          <div className="flex items-center justify-between border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-3 shadow-sm">
            <span className="font-semibold text-sm text-gray-900 dark:text-gray-100">Add to your post</span>
            <div className="flex items-center gap-2">
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  if (files.length > 0) {
                    setSelectedFiles(prev => [...prev, ...files]);
                    const urls = files.map(file => URL.createObjectURL(file));
                    setPreviewUrls(prev => [...prev, ...urls]);
                    setBackgroundColor(null);
                  }
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }} 
              />
              <button onClick={() => fileInputRef.current?.click()} className="text-green-500 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-full transition">
                <ImageIcon className="w-6 h-6" />
              </button>
              <button className="text-blue-500 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-full transition">
                <User className="w-6 h-6" />
              </button>
              <button className="text-yellow-500 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-full transition">
                <Smile className="w-6 h-6" />
              </button>
              <button className="text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-full transition">
                <MapPin className="w-6 h-6" />
              </button>
              <button className="text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-full transition">
                <MoreHorizontal className="w-6 h-6" />
              </button>
            </div>
          </div>

          <button 
            onClick={handlePost} 
            disabled={isLoading || (!content.trim() && selectedFiles.length === 0) || !session}
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 dark:disabled:bg-gray-800 disabled:text-gray-400 text-white py-2 rounded-lg font-semibold transition-colors"
          >
            {isLoading ? 'Posting...' : 'Post'}
          </button>
        </div>
      </div>
    </div>
  );
}
