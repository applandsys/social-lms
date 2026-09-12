"use client";

import React, { useState, useEffect } from 'react';
import { Search, Plus, SlidersHorizontal, Users, Share2, MoreHorizontal, Settings } from 'lucide-react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import CreateGroupModal from '../../components/CreateGroupModal';
import { API_URL } from '../../../lib/config';

export default function ManageGroupPage() {
  const [activeTab, setActiveTab] = useState('All Groups');
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const tabs = ['All Groups', 'My Groups', 'Joined Groups'];

  useEffect(() => {
    setLoading(true);
    let endpoint = '/groups/all';
    if (activeTab === 'My Groups') endpoint = '/groups/my-groups';
    if (activeTab === 'Joined Groups') endpoint = '/groups/joined-groups';
    
    fetch(`${API_URL}${endpoint}`, { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setGroups(data);
        }
      })
      .catch(err => console.error("Failed to fetch groups:", err))
      .finally(() => setLoading(false));
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#f0f2f5] dark:bg-[#18191a] text-gray-900 dark:text-gray-100 font-sans">
      <Navbar />
      
      <main className="pt-16 w-full flex justify-between gap-[20px] px-0">
        <div className="shrink-0">
          <Sidebar />
        </div>
        
        <div className="flex-1 min-w-0 py-6 pr-6">
          <div className="max-w-7xl mx-auto w-full">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manage Groups</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Discover, manage, and join groups that match your interests.</p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search groups..." 
                    className="pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-700 rounded-full text-sm outline-none transition-all w-full md:w-64"
                  />
                </div>
                <button 
                  onClick={() => setIsCreateGroupOpen(true)}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full font-medium transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Create Group</span>
                </button>
              </div>
            </div>

            {/* Tabs / Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab
                      ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
              <button className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 ml-auto">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            </div>

            {/* Groups Grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Your Groups</h2>
                <Link href="#" className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium">See all</Link>
              </div>
              
              {loading ? (
                <div className="flex justify-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : groups.length === 0 ? (
                <div className="text-center py-10 text-gray-500">
                  <p>You haven't created or joined any groups yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {groups.map((group) => (
                    <div key={group.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow group flex flex-col h-full">
                      {/* Image Container */}
                      <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-gray-700">
                        <img 
                          src={group.banner || `https://api.dicebear.com/7.x/initials/svg?seed=${group.name}`} 
                          alt={group.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded-lg text-center shadow-sm">
                          <div className="text-blue-600 dark:text-blue-400 font-bold text-xs uppercase">{group.category}</div>
                        </div>
                        
                        <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-sm">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Content Container */}
                      <div className="p-4 flex flex-col flex-1">
                        <Link href={`/group/${group.id}`}>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
                            {group.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">
                          {group.shortDescription}
                        </p>
                        
                        <div className="mt-auto space-y-2">
                          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 gap-2">
                            <Users className="w-4 h-4 shrink-0" />
                            <span>{group.memberCount || 0} {(group.memberCount || 0) === 1 ? 'member' : 'members'}</span>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                          <Link 
                            href={`/group/${group.id}`}
                            className="flex-1 text-center py-2 rounded-lg font-medium text-sm transition-colors mr-2 bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800/40"
                          >
                            Manage
                          </Link>
                          <button className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors">
                            <Settings className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <CreateGroupModal 
        isOpen={isCreateGroupOpen} 
        onClose={() => setIsCreateGroupOpen(false)} 
        onGroupCreated={(newGroup) => {
          setGroups([newGroup, ...groups]);
          setIsCreateGroupOpen(false);
        }}
      />
    </div>
  );
}
