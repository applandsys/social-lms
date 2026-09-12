"use client";


import { API_URL } from '../../../lib/config';
import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { useSession } from '../../../lib/auth-client';
import Link from 'next/link';
import {
  Globe, Lock, Users, MoreHorizontal, Heart, MessageSquare, Share2,
  Send, Image as ImageIcon, Video, Smile, UserPlus, Clock, Check
} from 'lucide-react';
import { getImageUrl } from '../../../lib/utils';
import { FormattedText } from '../../components/FormattedText';
import CreatePostModal from '../../components/CreatePostModal';
import PostItem from '../../components/PostItem';

export default function GroupClient({ groupId }: { groupId: string }) {
  const { data: session } = useSession();
  const [groupData, setGroupData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Feed');
  const [isJoined, setIsJoined] = useState(false);
  const [isJoinLoading, setIsJoinLoading] = useState(false);

  useEffect(() => {
    fetchGroupData();
    if (session?.user) {
      checkMembership();
    }
  }, [groupId, session?.user]);

  const fetchGroupData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/groups/${groupId}`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setGroupData(data);
      }
    } catch (err) {
      console.error("Failed to fetch group:", err);
    } finally {
      setLoading(false);
    }
  };

  const checkMembership = async () => {
    try {
      const res = await fetch(`${API_URL}/groups/${groupId}/membership`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setIsJoined(data.isMember);
      }
    } catch (err) {
      console.error("Failed to check membership:", err);
    }
  };

  const handleJoin = async () => {
    try {
      setIsJoinLoading(true);
      const res = await fetch(`${API_URL}/groups/${groupId}/join`, {
        method: 'POST',
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setIsJoined(data.joined);
        setGroupData((prev: any) => ({
          ...prev,
          memberCount: data.joined ? (prev.memberCount || 0) + 1 : Math.max(0, (prev.memberCount || 0) - 1)
        }));
      }
    } catch (err) {
      console.error("Failed to join/leave group:", err);
    } finally {
      setIsJoinLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="pt-20 flex justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Loading group...</p>
          </div>
        </div>
      </>
    );
  }

  if (!groupData) {
    return (
      <>
        <Navbar />
        <div className="pt-20 flex justify-center">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 text-center">
            <Users className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Group not found</h2>
            <p className="text-gray-500 dark:text-gray-400">This group may have been deleted or doesn't exist.</p>
          </div>
        </div>
      </>
    );
  }

  const isCreator = session?.user?.id === groupData.creatorId;
  const canPost = isCreator || isJoined;

  const tabs = ['About', 'Feed', 'Members'];

  // Static suggested groups for the right sidebar
  const suggestedGroups = [
    { name: 'hasan', members: '1 members', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=hasan' },
    { name: 'shakibbd', members: '3 members', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=shakibbd' },
  ];

  return (
    <>
      <Navbar />

      <main className="pt-16 w-full flex gap-0">
        {/* Left Navigation Sidebar */}
        <div className="shrink-0">
          <Sidebar />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* Cover Photo & Group Header */}
          <div className="w-full bg-white dark:bg-gray-900 shadow-sm">
            <div className="max-w-[1100px] mx-auto">
              {/* Cover Banner */}
              <div className="w-full h-[280px] sm:h-[320px] relative bg-gradient-to-br from-blue-400 via-cyan-300 to-teal-200 dark:from-gray-800 dark:to-gray-900 overflow-hidden rounded-b-xl group">
                {groupData.banner ? (
                  <img
                    src={getImageUrl(groupData.banner)}
                    alt="Group Cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  /* Decorative illustration fallback */
                  <div className="w-full h-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-cyan-300 to-emerald-200 dark:from-blue-900 dark:via-cyan-900 dark:to-emerald-900"></div>
                    {/* Floating decorative circles */}
                    <div className="absolute top-8 left-[10%] w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm animate-pulse"></div>
                    <div className="absolute top-16 right-[15%] w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute bottom-12 left-[30%] w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                    <div className="absolute top-20 left-[50%] w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm"></div>
                    <div className="absolute bottom-20 right-[25%] w-16 h-16 rounded-full bg-white/15 backdrop-blur-sm animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                    {/* Subtle people silhouettes */}
                    <div className="absolute bottom-0 left-[15%] flex gap-3 items-end">
                      <div className="w-8 h-12 bg-white/20 rounded-t-full"></div>
                      <div className="w-8 h-16 bg-white/15 rounded-t-full"></div>
                      <div className="w-8 h-10 bg-white/20 rounded-t-full"></div>
                    </div>
                    <div className="absolute bottom-0 right-[20%] flex gap-3 items-end">
                      <div className="w-8 h-14 bg-white/15 rounded-t-full"></div>
                      <div className="w-8 h-10 bg-white/20 rounded-t-full"></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Group Info Bar */}
              <div className="px-4 sm:px-8 pt-14 pb-5 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-end gap-4">
                  {/* Group Avatar — overlaps the cover photo */}
                  <div className="w-[100px] h-[100px] rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 dark:from-blue-600 dark:to-cyan-500 flex items-center justify-center shadow-lg -mt-28 border-4 border-white dark:border-gray-900 overflow-hidden shrink-0">
                    {groupData.banner ? (
                      <img
                        src={getImageUrl(groupData.banner)}
                        alt={groupData.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-white text-3xl font-bold">
                        {groupData.name?.charAt(0)?.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="pb-1">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{groupData.name}</h1>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                      <Globe className="w-3.5 h-3.5" />
                      <span>Public Group</span>
                      <span>·</span>
                      <span>{groupData.memberCount || 0} {(groupData.memberCount || 0) === 1 ? 'member' : 'members'}</span>
                    </div>
                  </div>
                </div>

                {/* Manage + Join Group buttons row */}
                <div className="mt-4 flex items-center justify-between">
                  {/* Left: Manage Group (visible to creator) or empty spacer */}
                  <div>
                    {isCreator && (
                      <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 px-5 py-2.5 rounded-full font-semibold text-sm transition-colors">
                        <MoreHorizontal className="w-5 h-5" /> Manage Group
                      </button>
                    )}
                  </div>

                  {/* Right: Join Group button */}
                  {!isCreator && (
                    <button
                      onClick={handleJoin}
                      disabled={isJoinLoading}
                      className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ${
                        isJoined
                          ? 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200'
                          : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20'
                      }`}
                    >
                      {isJoined ? (
                        <><Check className="w-5 h-5" /> Joined</>
                      ) : (
                        <>
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                            <polyline points="10 17 15 12 10 7" />
                            <line x1="15" y1="12" x2="3" y2="12" />
                          </svg>
                          Join Group
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex px-4 sm:px-8 gap-1 items-center overflow-x-auto no-scrollbar">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-5 text-[15px] font-semibold whitespace-nowrap transition-colors relative ${
                      activeTab === tab
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-blue-600 dark:bg-blue-400 rounded-t-full"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-w-[1100px] mx-auto pt-5 px-4 pb-20 flex flex-col md:flex-row gap-5">

            {/* Left Column — Group Info */}
            <div className="w-full md:w-[320px] shrink-0 flex flex-col gap-4">
              {/* About Card */}
              <div className="bg-white dark:bg-gray-900 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">About</h2>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {groupData.shortDescription}
                </p>

                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-semibold">Public</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Anyone can see who's in the group and what they post.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <Users className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-semibold">{groupData.memberCount || 0} {(groupData.memberCount || 0) === 1 ? 'member' : 'members'}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-semibold">Created {new Date(groupData.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Members Card */}
              <div className="bg-white dark:bg-gray-900 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">Members</h2>
                  <span className="text-sm text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">See all</span>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer">
                  <img
                    src={groupData.creator?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${groupData.creator?.name}`}
                    alt={groupData.creator?.name}
                    className="w-10 h-10 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                  />
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white">{groupData.creator?.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Admin • Creator</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Column — Feed */}
            <div className="flex-1 min-w-0">
              {activeTab === 'Feed' && (
                <GroupFeed session={session} groupData={groupData} canPost={canPost} />
              )}
              {activeTab === 'About' && (
                <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">About this group</h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{groupData.shortDescription}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <Globe className="w-5 h-5 text-blue-500 mt-0.5" />
                      <div>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">Public</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Anyone can find this group.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <Users className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">Category</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 capitalize">{groupData.category}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-2">Created by</h3>
                    <div className="flex items-center gap-3">
                      <img
                        src={groupData.creator?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${groupData.creator?.name}`}
                        alt={groupData.creator?.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">{groupData.creator?.name}</p>
                        <p className="text-xs text-gray-500">on {new Date(groupData.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'Members' && (
                <GroupMembers groupId={groupData.id} memberCount={groupData.memberCount} creator={groupData.creator} />
              )}
            </div>

            {/* Right Column — Sponsored + Suggested Groups */}
            <div className="w-full md:w-[280px] shrink-0 hidden lg:flex flex-col gap-5">
              {/* Sponsored */}
              <div className="flex flex-col gap-3">
                <h3 className="font-semibold text-gray-500 dark:text-gray-400 text-sm px-1">Sponsored</h3>
                <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white dark:hover:bg-gray-900 transition cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop"
                    alt="Sponsor"
                    className="w-[90px] h-[90px] rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 line-clamp-2">shakil</h4>
                    <p className="text-xs text-gray-500 mt-0.5">sponsored.com</p>
                  </div>
                </div>
              </div>

              {/* Suggested Groups */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between px-1">
                  <h3 className="font-semibold text-gray-500 dark:text-gray-400 text-sm">Suggested Groups</h3>
                  <span className="text-xs text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">See all</span>
                </div>

                {suggestedGroups.map((sg, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white dark:hover:bg-gray-900 transition cursor-pointer">
                    <img
                      src={sg.avatar}
                      alt={sg.name}
                      className="w-10 h-10 rounded-lg object-cover border border-gray-200 dark:border-gray-700"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 truncate">{sg.name}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{sg.members}</p>
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shadow-sm">
                      Join
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 dark:border-gray-800 py-4 text-center text-xs text-gray-400 dark:text-gray-500">
            © 2026 BMUL. All rights reserved.
          </div>
        </div>
      </main>
    </>
  );
}

/* ----- Group Feed Sub-Component ----- */

function GroupFeed({ session, groupData, canPost }: { session: any; groupData: any; canPost: boolean }) {
  const [posts, setPosts] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchGroupPosts();
  }, [groupData.id]);

  const fetchGroupPosts = async () => {
    try {
      const res = await fetch(`${API_URL}/groups/${groupData.id}/posts`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (err) {
      console.error("Failed to fetch group posts:", err);
    }
  };

  return (
    <div className="space-y-4">
      {/* Create Post */}
      {canPost && (
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-4">
          <div className="flex gap-3 mb-3">
            <img
              src={session?.user?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${session?.user?.name || 'User'}`}
              alt="Profile"
              className="w-10 h-10 rounded-full bg-gray-100 object-cover"
            />
            <div 
              onClick={() => setIsModalOpen(true)}
              className="flex-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer rounded-full px-4 flex items-center text-gray-500 dark:text-gray-400 text-sm transition-colors"
            >
              Write something to this group...
            </div>
          </div>
          <div className="flex border-t border-gray-100 dark:border-gray-800 pt-2">
            <button onClick={() => setIsModalOpen(true)} className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 font-medium text-sm transition-colors">
              <ImageIcon className="w-5 h-5 text-green-500" /> Photo
            </button>
            <button onClick={() => setIsModalOpen(true)} className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 font-medium text-sm transition-colors">
              <Video className="w-5 h-5 text-red-500" /> Video
            </button>
            <button onClick={() => setIsModalOpen(true)} className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 font-medium text-sm transition-colors">
              <Smile className="w-5 h-5 text-yellow-500" /> Feeling
            </button>
          </div>
        </div>
      )}

      {/* Empty state */}
      {posts.length === 0 && (
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-8 text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">No posts yet</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Be the first to share something with this group!</p>
        </div>
      )}

      {/* Posts */}
      {posts.map((post: any) => (
        <PostItem key={post.id} post={post} session={session} />
      ))}
      
      <CreatePostModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        session={session}
        groupId={groupData.id}
        onPostCreated={(newPost) => setPosts([newPost, ...posts])}
      />
    </div>
  );
}

/* ----- Group Members Sub-Component ----- */

function GroupMembers({ groupId, memberCount, creator }: { groupId: string, memberCount: number, creator: any }) {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, [groupId]);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/groups/${groupId}/members`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setMembers(data);
      }
    } catch (err) {
      console.error("Failed to fetch group members:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Members • {memberCount || 0}</h2>
      
      {/* Creator first */}
      {creator && (
        <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer mb-2">
          <img
            src={creator.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${creator.name}`}
            alt={creator.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-blue-100 dark:border-blue-900"
          />
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 dark:text-white">{creator.name}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Admin • Creator</p>
          </div>
          <span className="text-xs bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full font-medium">Admin</span>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-4">
          <div className="w-6 h-6 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {members.filter(m => m.id !== creator?.id).map((member) => (
            <div key={member.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer">
              <img
                src={member.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`}
                alt={member.name}
                className="w-12 h-12 rounded-full object-cover border border-gray-200 dark:border-gray-700"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 dark:text-white">{member.name}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{member.role} • Joined {new Date(member.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</p>
              </div>
              {member.role === 'admin' && (
                <span className="text-xs bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full font-medium">Admin</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
