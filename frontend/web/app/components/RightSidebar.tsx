import React from 'react';
import { Check, X } from 'lucide-react';

export default function RightSidebar() {
  const activeFriends = [
    { name: 'Paige Turner', mutual: 1, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Paige' },
    { name: 'Bob Frapples', mutual: 5, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
    { name: 'Josephin Water', mutual: 2, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Josephin' },
    { name: 'Petey Cruiser', mutual: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Petey' },
    { name: 'Anna Sthesia', mutual: 12, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anna' },
  ];

  return (
    <aside className="w-[280px] h-[calc(100vh-4rem)] sticky top-16 hidden xl:block py-6 pr-4 overflow-y-auto">
      {/* Friend Requests */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 mb-6">
        <h3 className="text-gray-900 dark:text-white font-bold mb-4 flex justify-between items-center">
          Friend Requests
          <span className="text-sm font-normal text-blue-600 cursor-pointer">See All</span>
        </h3>
        
        <div className="flex items-center gap-3 mb-4">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Request" alt="Request" className="w-12 h-12 rounded-full bg-gray-100" />
          <div className="flex-1">
            <h4 className="font-semibold text-sm text-gray-900 dark:text-white">Alex Johnson</h4>
            <p className="text-xs text-gray-500">4 mutual friends</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-1">
            <Check className="w-4 h-4" /> Confirm
          </button>
          <button className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-1">
            <X className="w-4 h-4" /> Delete
          </button>
        </div>
      </div>

      {/* Active Friends */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4">
        <h3 className="text-gray-900 dark:text-white font-bold mb-4">Contacts</h3>
        <div className="space-y-4">
          {activeFriends.map((friend, idx) => (
            <div key={idx} className="flex items-center gap-3 cursor-pointer group rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 p-1 -ml-1 transition-colors">
              <div className="relative">
                <img src={friend.avatar} alt={friend.name} className="w-10 h-10 rounded-full bg-gray-100" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></div>
              </div>
              <div>
                <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-200 group-hover:text-blue-600 transition-colors">{friend.name}</h4>
                <p className="text-xs text-gray-500">{friend.mutual} mutual friends</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
