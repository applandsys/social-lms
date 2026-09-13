"use client";


import { API_URL } from '../../../lib/config';
import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { useSession } from '../../../lib/auth-client';
import Link from 'next/link';
import { UserPlus, MessageCircle, MoreHorizontal, Check, Briefcase, GraduationCap, MapPin, Heart, Clock, Share2, Camera, Plus, Edit2, Shield, Settings, SlidersHorizontal, Image as ImageIcon, Video, Smile } from 'lucide-react';
import { getImageUrl, getYoutubeEmbedUrl } from '../../../lib/utils';
import CreatePostModal from '../../components/CreatePostModal';
import CreateVideoPostModal from '../../components/CreateVideoPostModal';
import { FormattedText } from '../../components/FormattedText';
import TeacherProfileView from './TeacherProfileView';

export default function ProfileClient({ userId }: { userId: string }) {

  const { data: session } = useSession();
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState({ postCount: 0, followersCount: 0, followingCount: 0 });
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    fetchProfileData();
  }, [userId]);

  const fetchProfileData = async () => {
    try {
      setLoading(true);

      const profileRes = await fetch(`${API_URL}/users/${userId}`);
      if (profileRes.ok) {
        const data = await profileRes.json();
        setProfile(data);
      }

      const postsRes = await fetch(`${API_URL}/users/${userId}/posts`);
      if (postsRes.ok) {
        const data = await postsRes.json();
        setPosts(data);
      }

      const statsRes = await fetch(`${API_URL}/users/${userId}/stats`);
      if (statsRes.ok) {
        const data = await statsRes.json();
        setStats({
          postCount: data.postCount || 0,
          followersCount: data.followersCount || 0,
          followingCount: data.followingCount || 0,
        });
      }

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!session?.user?.id) return;
    try {
      if (isFollowing) {
        await fetch(`${API_URL}/follow/unfollow`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ followerId: session.user.id, followingId: userId })
        });
        setIsFollowing(false);
      } else {
        await fetch(`${API_URL}/follow/follow`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ followerId: session.user.id, followingId: userId })
        });
        setIsFollowing(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="pt-20 flex justify-center text-gray-500">Loading Profile...</div>
      </>
    );
  }

  if (!profile) {
    return (
      <>
        <Navbar />
        <div className="pt-20 flex justify-center text-red-500">Profile not found</div>
      </>
    );
  }

  const isOwnProfile = session?.user?.id === userId;

  if (profile.role === 'teacher' || profile.role === 'student and teacher') {
    return (
      <>
        <Navbar />
        <div className="pt-20 px-4 min-h-screen bg-[#f0f2f5] dark:bg-[#18191a]">
          <TeacherProfileView
            profile={profile}
            stats={stats}
            posts={posts}
            isOwnProfile={isOwnProfile}
            isFollowing={isFollowing}
            onFollow={handleFollow}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="w-full bg-white dark:bg-gray-900 shadow-sm">
        <div className="max-w-[1000px] mx-auto relative">
          {/* Cover Photo */}
          <div className="w-full h-[350px] sm:h-[400px] rounded-b-xl relative bg-gradient-to-br from-blue-100 to-purple-200 dark:from-gray-800 dark:to-gray-900 overflow-hidden shadow-inner group">
            {/* Real implementation would load a cover photo here */}
            <img src="https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 dark:opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-700" alt="Cover" />
            {isOwnProfile && (
              <button className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-lg text-[15px] font-semibold shadow hover:bg-gray-100 transition-colors">
                <Camera className="w-5 h-5" />
                Edit Cover Photo
              </button>
            )}
          </div>

          {/* Profile Details Header */}
          <div className="px-4 sm:px-8 relative pb-6 border-b border-gray-200 dark:border-gray-800">
            <div className="flex flex-col md:flex-row gap-6 items-center md:items-end justify-between -mt-16 md:-mt-20 relative z-10">
              <div className="flex flex-col md:flex-row items-center md:items-end gap-6 text-center md:text-left">
                {/* Avatar */}
                <div className="w-44 h-44 rounded-full border-4 border-white dark:border-gray-900 bg-white relative shrink-0 shadow-lg group">
                  <img
                    src={profile.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.name}`}
                    alt={profile.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                  {isOwnProfile && (
                    <button className="absolute bottom-3 right-3 p-2 bg-gray-100 rounded-full hover:bg-gray-200 border-2 border-white dark:border-gray-900 transition-colors shadow">
                      <Camera className="w-5 h-5 text-gray-800" />
                    </button>
                  )}
                </div>

                {/* Name & Bio */}
                <div className="pb-4">
                  <h1 className="text-[32px] font-bold text-gray-900 dark:text-white flex items-center gap-2 justify-center md:justify-start">
                    {profile.name}
                    <div className="bg-blue-500 text-white p-1 rounded-full"><Check className="w-3 h-3 stroke-[4px]" /></div>
                  </h1>
                  <p className="text-[15px] text-gray-500 dark:text-gray-400 font-medium hover:underline cursor-pointer mt-1">{stats.followersCount} followers • {stats.followingCount} following</p>
                  {profile.nickname && (
                    <p className="text-[15px] text-gray-500 mt-1">({profile.nickname})</p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pb-5 w-full md:w-auto justify-center md:justify-end">
                {isOwnProfile ? (
                  <>
                    <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold text-[15px] transition-colors shadow-sm">
                      <Plus className="w-5 h-5" /> Add to story
                    </button>
                    <button className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white px-4 py-2 rounded-lg font-semibold text-[15px] transition-colors shadow-sm">
                      <Edit2 className="w-4 h-4" /> Edit profile
                    </button>
                    <button className="flex items-center justify-center px-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-lg transition-colors shadow-sm">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleFollow}
                      className={`flex items-center justify-center flex-1 md:flex-none gap-2 px-5 py-2 rounded-lg font-semibold transition-colors shadow-sm text-[15px] ${isFollowing
                          ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                    >
                      {isFollowing ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      {isFollowing ? 'Following' : 'Follow'}
                    </button>
                    <button className="flex items-center justify-center flex-1 md:flex-none gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white px-5 py-2 rounded-lg font-semibold transition-colors shadow-sm text-[15px]">
                      <MessageCircle className="w-5 h-5 fill-current" />
                      Message
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex px-4 sm:px-8 gap-2 py-1 items-center overflow-x-auto no-scrollbar">
            <button className="text-blue-600 dark:text-blue-400 font-bold border-b-[3px] border-blue-600 py-4 px-4 text-[15px] whitespace-nowrap">Posts</button>
            <button className="text-gray-600 dark:text-gray-400 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg py-2 px-4 text-[15px] whitespace-nowrap transition-colors">About</button>
            <button className="text-gray-600 dark:text-gray-400 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg py-2 px-4 text-[15px] whitespace-nowrap transition-colors">Followers <span className="ml-1 text-gray-500 font-normal">{stats.followersCount}</span></button>
            <button className="text-gray-600 dark:text-gray-400 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg py-2 px-4 text-[15px] whitespace-nowrap transition-colors">Photos</button>
            <button className="text-gray-600 dark:text-gray-400 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg py-2 px-4 text-[15px] flex items-center gap-1 transition-colors">More <MoreHorizontal className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1000px] mx-auto pt-4 px-4 pb-20 flex flex-col md:flex-row gap-4">

        {/* Left Column */}
        <div className="w-full md:w-[400px] shrink-0 flex flex-col gap-4">

          {/* Locked profile alert */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-full">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-[15px] text-gray-900 dark:text-white">You've locked your profile</h3>
                <a href="#" className="text-sm text-blue-600 hover:underline">Learn more</a>
              </div>
            </div>
          </div>

          {/* Personal Details */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-[20px] font-bold text-gray-900 dark:text-white">Intro</h2>
            </div>

            <div className="flex flex-col gap-4 text-[15px] text-gray-900 dark:text-gray-100">
              {profile.bio && <p className="text-center pb-4 border-b border-gray-100 dark:border-gray-800">{profile.bio}</p>}

              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-gray-400" />
                <span>Works at <span className="font-semibold cursor-pointer hover:underline">Friendbook</span></span>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-gray-400" />
                <span>Studied at <span className="font-semibold cursor-pointer hover:underline">University</span></span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <span>Lives in <span className="font-semibold cursor-pointer hover:underline">New York</span></span>
              </div>
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-gray-400" />
                <span>Single</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <span>Joined {new Date(profile.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            {isOwnProfile && (
              <button className="w-full mt-5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-semibold py-2 rounded-lg transition-colors">
                Edit details
              </button>
            )}
          </div>

          {/* Photos Box */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[20px] font-bold text-gray-900 dark:text-white hover:underline cursor-pointer">Photos</h2>
              <a href="#" className="text-[15px] text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800 px-3 py-1.5 rounded-lg transition-colors">See all photos</a>
            </div>
            <div className="grid grid-cols-3 gap-1 rounded-lg overflow-hidden">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <img key={i} src={`https://images.unsplash.com/photo-${1500000000000 + i}?w=200&h=200&fit=crop`} alt="Photo" className="w-full aspect-square object-cover cursor-pointer hover:brightness-90 transition-all" />
              ))}
            </div>
          </div>

          {/* Followers */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-[20px] font-bold text-gray-900 dark:text-white hover:underline cursor-pointer">Followers</h2>
                <p className="text-[15px] text-gray-500 mt-0.5">{stats.followersCount} followers</p>
              </div>
              <a href="#" className="text-[15px] text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800 px-3 py-1.5 rounded-lg transition-colors">See all followers</a>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { name: 'Ava Smith', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
                { name: 'Paunghaw', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop' },
                { name: 'Foysal Hossain', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
                { name: 'Md Junaid', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop' },
                { name: 'Imtiaz Nihal', avatar: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=100&h=100&fit=crop' },
                { name: 'Shagor C.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
              ].map((f, i) => (
                <div key={i} className="cursor-pointer group">
                  <img src={f.avatar} alt="Follower" className="w-full aspect-square object-cover rounded-xl border border-gray-100 dark:border-gray-800 group-hover:brightness-95 transition-all mb-1" />
                  <p className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 truncate group-hover:underline">{f.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Feed) */}
        <div className="flex-1 min-w-0">

          {/* Create Post Input */}
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 mb-4">
            <div className="flex gap-2 mb-3">
              <img src={session?.user?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${session?.user?.name || 'Felix'}`} alt="Profile" className="w-10 h-10 rounded-full bg-gray-100 object-cover" />
              <div
                onClick={() => setIsModalOpen(true)}
                className="flex-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer rounded-full px-4 flex items-center text-gray-500 dark:text-gray-400 text-[15px] transition-colors"
              >
                What's on your mind?
              </div>
            </div>
            <div className="flex border-t border-gray-100 dark:border-gray-800 pt-2">
              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="flex-1 flex justify-center items-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 text-[15px] font-semibold transition-colors"
              >
                <Video className="w-6 h-6 text-red-500" /> Live video
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex-1 flex justify-center items-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 text-[15px] font-semibold transition-colors"
              >
                <ImageIcon className="w-6 h-6 text-green-500" /> Photo/video
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex-1 flex justify-center items-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 text-[15px] font-semibold transition-colors hidden sm:flex"
              >
                <Smile className="w-6 h-6 text-blue-500" /> Life update
              </button>
            </div>
          </div>

          <CreatePostModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            session={session}
            onPostCreated={(newPost) => setPosts([newPost, ...posts])}
          />

          <CreateVideoPostModal
            isOpen={isVideoModalOpen}
            onClose={() => setIsVideoModalOpen(false)}
            session={session}
            onPostCreated={(newPost) => setPosts([newPost, ...posts])}
          />

          {/* Posts Filter Header */}
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 mb-4 overflow-hidden">
            <div className="flex justify-between items-center p-4">
              <h2 className="text-[20px] font-bold text-gray-900 dark:text-white">Posts</h2>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg font-semibold text-[15px] transition-colors">
                  <SlidersHorizontal className="w-4 h-4" /> Filters
                </button>
                <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-lg font-semibold text-[15px] transition-colors">
                  <Settings className="w-4 h-4" /> Manage posts
                </button>
              </div>
            </div>

            <div className="flex border-t border-gray-100 dark:border-gray-800 px-4 pt-1">
              <button className="flex-1 text-blue-600 font-bold text-[15px] py-3 border-b-[3px] border-blue-600 rounded-sm flex items-center justify-center gap-2"><div className="w-5 h-5 border-2 border-current rounded-sm"></div> List view</button>
              <button className="flex-1 text-gray-500 font-semibold text-[15px] py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center justify-center gap-2"><div className="w-5 h-5 grid grid-cols-2 gap-[2px]"><div className="bg-current rounded-[2px]"></div><div className="bg-current rounded-[2px]"></div><div className="bg-current rounded-[2px]"></div><div className="bg-current rounded-[2px]"></div></div> Grid view</button>
            </div>
          </div>

          {/* Posts List */}
          <div className="space-y-4">
            {posts.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-400 py-8 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
                No posts to show
              </div>
            ) : (
              posts.map(post => (
                <div key={post.id} className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <Link href={`/profile/${post.author.id}`}>
                          <img src={post.author.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author.name}`} alt="Author" className="w-10 h-10 rounded-full object-cover cursor-pointer hover:opacity-90" />
                        </Link>
                        <div>
                          <Link href={`/profile/${post.author.id}`}>
                            <h4 className="font-semibold text-gray-900 dark:text-white text-[15px] hover:underline cursor-pointer">
                              {post.author.name}
                            </h4>
                          </Link>
                          <div className="flex items-center text-[13px] text-gray-500 hover:underline cursor-pointer">
                            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                            <span className="mx-1">•</span>
                            <span>🌎</span>
                          </div>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-500 transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>

                    {post.backgroundColor && !post.image ? (
                      <div className={`${post.backgroundColor} p-8 min-h-[300px] flex items-center justify-center mb-3`}>
                        <p className="text-2xl font-bold text-white text-center whitespace-pre-wrap"><FormattedText text={post.content} /></p>
                      </div>
                    ) : (
                      <p className="text-gray-900 dark:text-gray-100 mb-3 whitespace-pre-wrap text-[15px]"><FormattedText text={post.content} /></p>
                    )}
                  </div>

                  {post.image && (
                    <div className="w-full bg-gray-100 dark:bg-gray-800">
                      <img src={getImageUrl(post.image)} alt="Post attachment" className="w-full max-h-[500px] object-cover" />
                    </div>
                  )}

                  {post.youtubeLink && getYoutubeEmbedUrl(post.youtubeLink) && (
                    <div className="w-full aspect-video">
                      <iframe 
                        src={getYoutubeEmbedUrl(post.youtubeLink)!} 
                        title="YouTube video player" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                        className="w-full h-full border-0"
                      ></iframe>
                    </div>
                  )}

                  <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex justify-between text-gray-500 text-[13px] mb-2 pb-2 border-b border-gray-100 dark:border-gray-800">
                      <span className="flex items-center gap-1 cursor-pointer hover:underline">
                        <div className="bg-blue-600 rounded-full p-1"><Heart className="w-3 h-3 text-white fill-white" /></div>
                        {post.likes}
                      </span>
                      <div className="flex gap-3">
                        <span className="cursor-pointer hover:underline">{post.comments} comments</span>
                        <span className="cursor-pointer hover:underline">{post.shares} shares</span>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 font-semibold text-[15px] transition-colors">
                        <Heart className="w-5 h-5" /> Like
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 font-semibold text-[15px] transition-colors">
                        <MessageCircle className="w-5 h-5" /> Comment
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 font-semibold text-[15px] transition-colors">
                        <Share2 className="w-5 h-5" /> Share
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </>
  );
}
