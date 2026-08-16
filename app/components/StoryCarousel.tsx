import React from 'react';
import { Plus } from 'lucide-react';

export default function StoryCarousel() {
  const stories = [
    { id: 1, user: 'Paige Turner', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=300', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Paige' },
    { id: 2, user: 'Bob Frapples', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=300', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
    { id: 3, user: 'Josephin', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200&h=300', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Josephin' },
    { id: 4, user: 'Petey Cruiser', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=300', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Petey' },
  ];

  return (
    <div className="flex gap-3 overflow-x-auto pb-4 pt-6 px-4 scrollbar-hide snap-x">
      {/* Create Story */}
      <div className="relative min-w-[120px] h-[200px] rounded-2xl bg-white dark:bg-gray-900 overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 cursor-pointer group flex-shrink-0 snap-start">
        <div className="h-[140px] w-full overflow-hidden">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Your Profile" className="w-full h-full object-cover bg-blue-50 group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="absolute top-[120px] left-1/2 transform -translate-x-1/2 bg-blue-600 p-1.5 rounded-full border-4 border-white dark:border-gray-900 z-10 group-hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5 text-white" />
        </div>
        <div className="h-[60px] flex items-end justify-center pb-3">
          <span className="text-xs font-semibold text-gray-800 dark:text-white">Create Story</span>
        </div>
      </div>

      {/* Friends Stories */}
      {stories.map(story => (
        <div key={story.id} className="relative min-w-[120px] h-[200px] rounded-2xl overflow-hidden shadow-sm cursor-pointer group flex-shrink-0 snap-start">
          <img src={story.image} alt={story.user} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          
          <div className="absolute top-3 left-3 p-0.5 bg-blue-600 rounded-full">
            <img src={story.avatar} alt={story.user} className="w-8 h-8 rounded-full border-2 border-transparent bg-white" />
          </div>
          
          <div className="absolute bottom-3 left-3 right-3">
            <span className="text-xs font-semibold text-white drop-shadow-md">{story.user}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
