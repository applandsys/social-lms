import React from 'react';
import { Home, Compass, Users, Calendar, Settings, Store, BookOpen, Bot, Briefcase, Globe } from 'lucide-react';

export default function Sidebar() {
  const menuItems = [
    { icon: Home, label: 'Newsfeed', active: true },
    { icon: Compass, label: 'Favourites' },
    { icon: Users, label: 'Groups' },
    { icon: Store, label: 'Marketplace' },
    { icon: BookOpen, label: 'Study Center' },
    { icon: Calendar, label: 'Events' },
    { icon: Bot, label: 'AI Assistant' },
    { icon: Briefcase, label: 'Job and Career' },
    { icon: Globe, label: 'Study Abroad' },
  ];

  return (
    <aside className="w-64 h-[calc(100vh-4rem)] sticky top-16 hidden lg:flex flex-col py-6 overflow-y-auto">
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 ${
              item.active
                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-semibold'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600'
            }`}
          >
            <item.icon className={`w-5 h-5 ${item.active ? 'text-blue-600' : ''}`} />
            <span className="text-sm">{item.label}</span>
          </div>
        ))}
      </nav>
      <div className="px-8 mt-auto pt-4 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-4 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors">
          <Settings className="w-5 h-5" />
          <span className="text-sm">Settings</span>
        </div>
      </div>
    </aside>
  );
}
