"use client";


import { API_URL } from '../../lib/config';
import React, { useState, useRef } from 'react';
import { Briefcase, MapPin, Heart, Link as LinkIcon, GraduationCap, Home as HomeIcon, Camera, Loader2 } from 'lucide-react';
import { useSession, authClient } from '../../lib/auth-client';
import { getImageUrl } from '../../lib/utils';
import EditProfileModal from './EditProfileModal';
import Link from 'next/link';

export default function InnerSidebar() {
  const { data: session } = useSession();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [stats, setStats] = useState({ postCount: 0, followersCount: 0, followingCount: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  // Use a null user during SSR to match the server's render state and prevent hydration errors
  const user = isMounted ? (session?.user as any) : null;

  React.useEffect(() => {
    if (user?.id) {
      fetch(`${API_URL}/users/${user.id}/stats`)
        .then(res => res.json())
        .then(data => {
          if (data.postCount !== undefined) {
            setStats({ postCount: data.postCount, followersCount: data.followersCount, followingCount: data.followingCount });
          }
        })
        .catch(err => console.error("Failed to fetch user stats:", err));
    }
  }, [user?.id]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch(`${API_URL}/upload/image`, {
        method: 'POST',
        body: formData,
        credentials: 'include'
      });

      if (res.ok) {
        const data = await res.json();
        await authClient.updateUser({ image: data.url });
        window.location.reload();
      } else {
        console.error("Failed to upload image");
      }
    } catch (error) {
      console.error("Error uploading image:", error);
    } finally {
      setIsUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <aside className="w-[260px] hidden xl:flex flex-col gap-4 py-6 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto scrollbar-hide">
      {/* Profile Snapshot Card */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="h-20 bg-gradient-to-r from-blue-400 to-blue-600"></div>
        <div className="px-4 pb-4 relative text-center">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageUpload} 
            />
            <div className="relative">
              <img 
                src={user?.image ? getImageUrl(user.image) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'Felix'}`} 
                alt="Profile" 
                className={`w-16 h-16 rounded-full bg-white border-4 border-white dark:border-gray-900 object-cover ${isUploadingImage ? 'opacity-50' : 'group-hover:opacity-80 transition-opacity'}`}
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-black/30">
                <Camera className="w-5 h-5 text-white" />
              </div>
              {isUploadingImage && (
                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/30">
                  <Loader2 className="w-5 h-5 text-white animate-spin" />
                </div>
              )}
            </div>
          </div>
          <div className="pt-10">
            {user ? (
              <Link href={`/profile/${user.id}`}>
                <h2 className="text-lg font-bold hover:underline cursor-pointer text-gray-900 dark:text-white">{user.name}</h2>
              </Link>
            ) : (
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Guest User</h2>
            )}
            <p className="text-xs text-gray-500 mb-4">
              {user?.nickname ? `@${user.nickname}` : (user?.email || 'Login to see profile')}
            </p>
            <div className="flex justify-between text-center px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="text-xs text-gray-500">Posts</p>
                <p className="font-bold">{stats.postCount}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Followers</p>
                <p className="font-bold">{stats.followersCount}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Following</p>
                <p className="font-bold">{stats.followingCount}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Intro / About Card */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-4">
        <h3 className="font-bold mb-4">Intro</h3>
        
        {user?.bio ? (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 text-center italic">
            "{user.bio}"
          </p>
        ) : (
          <p className="text-sm text-gray-400 dark:text-gray-500 mb-4 text-center">
            No bio added yet.
          </p>
        )}
        
        <hr className="border-gray-100 dark:border-gray-800 mb-4" />
        
        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400 mb-4">
          {user?.work && (
            <li className="flex items-center gap-3">
              <Briefcase className="w-4 h-4 text-gray-400" />
              <span>{user.work}</span>
            </li>
          )}
          {user?.education && (
            <li className="flex items-center gap-3">
              <GraduationCap className="w-4 h-4 text-gray-400" />
              <span>Studied at <strong>{user.education}</strong></span>
            </li>
          )}
          {user?.currentCity && (
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span>Lives in <strong>{user.currentCity}</strong></span>
            </li>
          )}
          {user?.hometown && (
            <li className="flex items-center gap-3">
              <HomeIcon className="w-4 h-4 text-gray-400" />
              <span>From <strong>{user.hometown}</strong></span>
            </li>
          )}
          {user?.relationshipStatus && (
            <li className="flex items-center gap-3">
              <Heart className="w-4 h-4 text-gray-400" />
              <span>{user.relationshipStatus}</span>
            </li>
          )}
          {user?.website && (
            <li className="flex items-center gap-3">
              <LinkIcon className="w-4 h-4 text-gray-400" />
              <a href={user.website.startsWith('http') ? user.website : `https://${user.website}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                {user.website.replace(/^https?:\/\//, '')}
              </a>
            </li>
          )}
        </ul>

        {user && (
          <button 
            onClick={() => setIsEditModalOpen(true)}
            className="w-full py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg font-semibold text-sm transition"
          >
            Edit Details
          </button>
        )}
      </div>

      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        user={user} 
      />
    </aside>
  );
}
