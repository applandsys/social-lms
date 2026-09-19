"use client";


import { API_URL } from '../../lib/config';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home, Compass, Users, Calendar, Settings, Store, BookOpen, Bot, Briefcase, Globe, ChevronDown, ChevronUp, Flag, Plus, Wallet, Megaphone, Bookmark } from 'lucide-react';
import CreateGroupModal from './CreateGroupModal';
import CreatePageModal from './CreatePageModal';

export default function Sidebar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [myGroups, setMyGroups] = useState<any[]>([]);
  const [isCreatePageOpen, setIsCreatePageOpen] = useState(false);
  const [myPages, setMyPages] = useState<any[]>([]);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const handleToggle = () => setIsMobileSidebarOpen(prev => !prev);
    window.addEventListener('toggleSidebar', handleToggle);
    return () => window.removeEventListener('toggleSidebar', handleToggle);
  }, []);

  useEffect(() => {
    fetch(`${API_URL}/groups/my-groups`, { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setMyGroups(data);
        }
      })
      .catch(err => console.error("Failed to fetch groups:", err));

    fetch(`${API_URL}/pages/my-pages`, { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setMyPages(data);
        }
      })
      .catch(err => console.error("Failed to fetch pages:", err));
  }, []);

  const menuItems = [
    { icon: Home, label: 'Newsfeed', active: true, href: '/' },
    { icon: Bookmark, label: 'Saved Content', href: '/saved' },
    { icon: Compass, label: 'Favourites' },
    { 
      icon: Users, 
      label: 'Groups',
      subItems: [
        { label: 'Create Group' },
        { label: 'Biggan Kotha' }
      ]
    },
    { 
      icon: Flag, 
      label: 'Pages',
      subItems: [
        { label: 'Create Page' },
        { label: 'My Created Page' }
      ]
    },
    { icon: Wallet, label: 'My Wallet', href: '/wallet' },
    { icon: Store, label: 'Marketplace', href: '/marketplace' },
    { icon: Megaphone, label: 'Ads Manager', href: '/ads-manager' },
    { icon: BookOpen, label: 'Study Center' },
    { icon: Calendar, label: 'Events', href: '/events' },
    { icon: Bot, label: 'AI Assistant' },
    { icon: Briefcase, label: 'Job and Career', href: '/job-and-career' },
    { icon: Globe, label: 'Study Abroad', href: '/study-abroad' },
  ];

  const toggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed top-16 left-0 right-0 bottom-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}
      
      <aside className={`
        w-64 h-[calc(100vh-4rem)] flex-col py-6 overflow-y-auto
        fixed lg:sticky top-16 left-0 z-50 bg-white dark:bg-gray-900 lg:bg-transparent
        transition-transform duration-300 ease-in-out
        ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex lg:flex border-r lg:border-none border-gray-200 dark:border-gray-800
      `}>
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item, index) => (
          <div key={index}>
            {item.href ? (
              <Link
                href={item.href}
                className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 ${
                  item.active
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-semibold'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600'
                }`}
              >
                <div className="flex items-center gap-4">
                  <item.icon className={`w-5 h-5 ${item.active ? 'text-blue-600' : ''}`} />
                  <span className="text-sm">{item.label}</span>
                </div>
              </Link>
            ) : (
              <div
                onClick={() => item.subItems ? toggleDropdown(item.label) : null}
                className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 ${
                  item.active
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-semibold'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600'
                }`}
              >
                <div className="flex items-center gap-4">
                  <item.icon className={`w-5 h-5 ${item.active ? 'text-blue-600' : ''}`} />
                  <span className="text-sm">{item.label}</span>
                </div>
                {item.subItems && (
                  openDropdown === item.label ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                )}
              </div>
            )}
            
            {/* Submenu Dropdown */}
            {item.subItems && openDropdown === item.label && (
              <div className="ml-10 mt-1 flex flex-col gap-1 border-l-2 border-gray-100 dark:border-gray-800 pl-3 py-1">
                {item.label === 'Groups' ? (
                  <>
                    <Link 
                      href="/group/manage"
                      className="px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors block mb-1"
                    >
                      Explore Group
                    </Link>
                    <div 
                      onClick={() => setIsCreateGroupOpen(true)}
                      className="px-3 py-2 text-sm flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg cursor-pointer transition-colors font-medium mb-1 border border-gray-200 dark:border-gray-700"
                    >
                      <Plus className="w-4 h-4" />
                      Create Group
                    </div>
                    {myGroups.map((group) => (
                      <Link 
                        key={group.id}
                        href={`/group/${group.id}`}
                        className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg cursor-pointer transition-colors flex items-center gap-3"
                      >
                        <img 
                          src={group.banner || `https://api.dicebear.com/7.x/initials/svg?seed=${group.name}`} 
                          alt={group.name} 
                          className="w-6 h-6 rounded-md object-cover bg-gray-200 dark:bg-gray-700"
                        />
                        <span className="truncate">{group.name}</span>
                      </Link>
                    ))}
                    {myGroups.length === 0 && (
                      <div className="px-3 py-2 text-xs text-gray-400 dark:text-gray-500 italic">
                        No groups created yet.
                      </div>
                    )}
                  </>
                ) : item.label === 'Pages' ? (
                  <>
                    <Link 
                      href="/page/manage"
                      className="px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors block mb-1"
                    >
                      Explore Page
                    </Link>
                    <div 
                      onClick={() => setIsCreatePageOpen(true)}
                      className="px-3 py-2 text-sm flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg cursor-pointer transition-colors font-medium mb-1 border border-gray-200 dark:border-gray-700"
                    >
                      <Plus className="w-4 h-4" />
                      Create Page
                    </div>
                    {myPages.map((page) => (
                      <Link 
                        key={page.id}
                        href={`/page/${page.id}`}
                        className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg cursor-pointer transition-colors flex items-center gap-3"
                      >
                        <img 
                          src={page.banner || `https://api.dicebear.com/7.x/initials/svg?seed=${page.name}`} 
                          alt={page.name} 
                          className="w-6 h-6 rounded-md object-cover bg-gray-200 dark:bg-gray-700"
                        />
                        <span className="truncate">{page.name}</span>
                      </Link>
                    ))}
                    {myPages.length === 0 && (
                      <div className="px-3 py-2 text-xs text-gray-400 dark:text-gray-500 italic">
                        No pages created yet.
                      </div>
                    )}
                  </>
                ) : (
                  item.subItems.map((subItem, subIdx) => (
                    <div 
                      key={subIdx}
                      className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg cursor-pointer transition-colors"
                    >
                      {subItem.label}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        ))}
      </nav>
      <div className="px-8 mt-auto pt-4 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-4 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors">
          <Settings className="w-5 h-5" />
          <span className="text-sm">Settings</span>
        </div>
      </div>

      <CreateGroupModal 
        isOpen={isCreateGroupOpen} 
        onClose={() => setIsCreateGroupOpen(false)}
        onGroupCreated={(newGroup) => setMyGroups([newGroup, ...myGroups])}
      />
      <CreatePageModal 
        isOpen={isCreatePageOpen} 
        onClose={() => setIsCreatePageOpen(false)}
        onPageCreated={(newPage) => setMyPages([newPage, ...myPages])}
      />
    </aside>
    </>
  );
}
