"use client";


import { API_URL } from '../../lib/config';
import React, { useState, useEffect } from 'react';
import { Sun } from 'lucide-react';
import { getImageUrl } from '../../lib/utils';

export default function StoryCarousel() {
  const [stories, setStories] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${API_URL}/posts`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          // Get up to 10 random posts
          const shuffled = [...data].sort(() => 0.5 - Math.random());
          setStories(shuffled.slice(0, 10));
        }
      })
      .catch(err => console.error("Failed to fetch stories:", err));
  }, []);

  const getBg = (bg: string | undefined | null) => {
    if (!bg) return 'bg-gradient-to-b from-gray-700 to-gray-900';
    let newBg = bg.replace('to-br', 'to-b').replace('to-r', 'to-b');
    if (newBg === 'bg-gray-900') newBg = 'bg-gradient-to-b from-gray-700 to-gray-900';
    if (newBg === 'bg-gray-800') newBg = 'bg-gradient-to-b from-gray-600 to-gray-800';
    // If it's just a solid color like bg-red-500, we add a gradient effect over it later, or try to parse it.
    // For now, replacing to-br with to-b handles most of the predefined options.
    return newBg;
  };

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-4 pt-6 px-4 snap-x custom-scrollbar">
        {/* Follower Stories */}
        {stories.map(story => (
          <div key={story.id} className={`relative min-w-[180px] h-[250px] rounded-[24px] overflow-hidden shadow-md cursor-pointer group flex-shrink-0 snap-start ${!story.image ? getBg(story.backgroundColor) : ''}`}>
            {story.image && (
              <img src={getImageUrl(story.image)} alt={story.author?.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            )}
            
            {/* Gradient Overlay for text readability (only necessary if there's an image, but safe to keep) */}
            {story.image && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            )}
            
            {/* Additional overlay for solid colors to force a gradient effect */}
            {!story.image && !getBg(story.backgroundColor).includes('bg-gradient') && (
               <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-black/30 mix-blend-overlay pointer-events-none"></div>
            )}
            
            {/* Sun/Brightness Icon */}
            <div className="absolute top-4 right-4">
              <Sun className="w-4 h-4 text-white/80" />
            </div>
            
            {/* User Info */}
            <div className={`absolute bottom-4 left-4 right-4 flex flex-col ${!story.image ? 'top-4 justify-center items-center text-center' : ''}`}>
              <span className={`font-semibold text-white drop-shadow-md ${!story.image ? 'text-base md:text-lg flex-1 flex items-center' : 'text-xs'}`}>
                {story.content?.length > 50 ? story.content.substring(0, 50) + '...' : story.content}
              </span>
              <span className={`text-[10px] text-white/80 drop-shadow-md mt-1 ${!story.image ? 'absolute bottom-0' : ''}`}>
                {story.author?.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
