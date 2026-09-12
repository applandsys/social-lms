"use client";

import React, { useState } from 'react';
import { 
  Users, MessageCircle, MoreHorizontal, Check, Briefcase, GraduationCap, MapPin, 
  BookOpen, Star, Trophy, FileText, Image as ImageIcon, PlayCircle, BarChart3,
  Award, Play, Users2, Shield, Heart
} from 'lucide-react';
import Link from 'next/link';
import { getImageUrl } from '../../../lib/utils';
import { FormattedText } from '../../components/FormattedText';

interface TeacherProfileViewProps {
  profile: any;
  stats: any;
  posts: any[];
  isOwnProfile: boolean;
  isFollowing: boolean;
  onFollow: () => void;
}

export default function TeacherProfileView({ 
  profile, stats, posts, isOwnProfile, isFollowing, onFollow 
}: TeacherProfileViewProps) {
  
  const [activeFilter, setActiveFilter] = useState('All');
  
  return (
    <div className="max-w-[1200px] mx-auto pb-20">
      
      {/* Header Section */}
      <div className="bg-[#f2f7ec] dark:bg-[#1a2318] rounded-3xl p-6 sm:p-10 mb-6 relative overflow-hidden flex flex-col md:flex-row items-center md:items-end justify-between min-h-[220px]">
        {/* Background art */}
        <div className="absolute right-0 top-0 w-64 h-full opacity-20 pointer-events-none">
          <div className="absolute right-10 top-10 w-24 h-24 rounded-full bg-green-500/30 blur-2xl"></div>
          <div className="absolute right-4 bottom-0 flex gap-2 items-end">
            <div className="w-6 h-20 bg-gray-400 rounded-t-lg"></div>
            <div className="w-6 h-32 bg-gray-400 rounded-t-lg"></div>
            <div className="w-6 h-12 bg-gray-400 rounded-t-lg"></div>
          </div>
          <div className="absolute right-20 top-4 w-12 h-12 bg-green-200 rounded-full"></div>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 z-10 w-full">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white dark:border-gray-800 bg-blue-500 flex items-center justify-center text-white text-4xl font-bold overflow-hidden shadow-lg shrink-0">
            {profile.image ? (
              <img src={getImageUrl(profile.image)} alt={profile.name} className="w-full h-full object-cover" />
            ) : (
              profile.name.substring(0, 2).toUpperCase()
            )}
          </div>
          
          <div className="flex-1 text-center md:text-left mb-2">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{profile.name}</h1>
              {profile.isVerifiedTeacher && (
                <div className="bg-blue-600 text-white rounded-full p-0.5">
                  <Check className="w-4 h-4" />
                </div>
              )}
            </div>
            
            {profile.isVerifiedTeacher && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-medium text-blue-600 dark:text-blue-400 mb-3 shadow-sm">
                <Check className="w-4 h-4" />
                Verified Teacher
              </div>
            )}
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-gray-600 dark:text-gray-400 font-medium">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-gray-400" />
                {profile.teacherSubjects || 'বিজ্ঞান, জীববিজ্ঞান'}
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-gray-400" />
                {profile.teacherClasses || 'Class 7-9'}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-red-500" />
                {profile.work || 'Greenland High School, Khulna'}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-red-500" />
                {profile.currentCity || 'Khulna, Bangladesh'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 z-10 w-full md:w-auto justify-center md:justify-end mt-4 md:mt-0">
            {!isOwnProfile ? (
              <>
                <button 
                  onClick={onFollow}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-2.5 rounded-xl font-semibold transition-colors shadow-sm"
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
                <button className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-6 py-2.5 rounded-xl font-semibold transition-colors shadow-sm">
                  Message
                </button>
              </>
            ) : (
              <Link href="/profile/teacher/update" className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-6 py-2.5 rounded-xl font-semibold transition-colors shadow-sm">
                Edit Teacher Profile
              </Link>
            )}
            <button className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 p-2.5 rounded-xl transition-colors shadow-sm flex items-center justify-center">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 mb-6 flex flex-wrap divide-x divide-gray-100 dark:divide-gray-800">
        <div className="flex-1 min-w-[120px] flex items-center justify-center gap-4 text-center px-4">
          <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-full text-gray-600 dark:text-gray-300">
            <Users className="w-6 h-6" />
          </div>
          <div className="text-left">
            <div className="text-xl font-bold text-gray-900 dark:text-white">12,500</div>
            <div className="text-xs text-gray-500">Followers</div>
          </div>
        </div>
        <div className="flex-1 min-w-[120px] flex items-center justify-center gap-4 text-center px-4">
          <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-full text-gray-600 dark:text-gray-300">
            <FileText className="w-6 h-6" />
          </div>
          <div className="text-left">
            <div className="text-xl font-bold text-gray-900 dark:text-white">348</div>
            <div className="text-xs text-gray-500">Posts</div>
          </div>
        </div>
        <div className="flex-1 min-w-[120px] flex items-center justify-center gap-4 text-center px-4 border-l border-gray-100 dark:border-gray-800">
          <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-full text-orange-600 dark:text-orange-400">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="text-left">
            <div className="text-xl font-bold text-gray-900 dark:text-white">5</div>
            <div className="text-xs text-gray-500">Courses</div>
          </div>
        </div>
        <div className="flex-1 min-w-[120px] flex items-center justify-center gap-4 text-center px-4 border-l border-gray-100 dark:border-gray-800">
          <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-full text-gray-600 dark:text-gray-300">
            <MessageCircle className="w-6 h-6" />
          </div>
          <div className="text-left">
            <div className="text-xl font-bold text-gray-900 dark:text-white">7</div>
            <div className="text-xs text-gray-500">Reviews</div>
          </div>
        </div>
        <div className="flex-1 min-w-[120px] flex items-center justify-center gap-4 text-center px-4 border-l border-gray-100 dark:border-gray-800">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-full text-yellow-600 dark:text-yellow-400">
            <Trophy className="w-6 h-6" />
          </div>
          <div className="text-left">
            <div className="text-xl font-bold text-gray-900 dark:text-white">#{profile.teacherRank || 12}</div>
            <div className="text-xs text-gray-500">Teacher Rank</div>
          </div>
        </div>
      </div>

      {/* Main Content Grid: 3 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          {/* Intro */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">পরিচিতি</h2>
            <div className="flex flex-col gap-4 text-[14px]">
              <div className="flex items-start gap-3">
                <Briefcase className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-500 text-xs">প্রতিষ্ঠান</div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">{profile.work || 'Greenland High School, Khulna'}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-500 text-xs">শিক্ষকতার অভিজ্ঞতা</div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">{profile.teacherExperience || '৮ বছর'}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-500 text-xs">শিক্ষাগত যোগ্যতা</div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">{profile.education || 'M.Sc in Botany, DU'}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-500 text-xs">অবস্থান</div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">{profile.currentCity || 'Khulna, Bangladesh'}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-500 text-xs">পড়ানোর বিষয়</div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">{profile.teacherSubjects || 'বিজ্ঞান, জীববিজ্ঞান'}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-500 text-xs">পড়ানোর শ্রেণি</div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">{profile.teacherClasses || 'Class 7, 9'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Subjects I Teach */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">আমি যে বিষয়গুলো পড়াই</h2>
            
            <div className="mb-4">
              <h3 className="text-[15px] font-semibold text-gray-800 dark:text-gray-200 mb-2">নবম শ্রেণি</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-semibold">সাধারণ বিজ্ঞান</span>
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-semibold">জীববিজ্ঞান</span>
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-semibold">পরিবেশ অধ্যয়ন</span>
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-semibold">কৃষি ও প্রকৃতি</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-[15px] font-semibold text-gray-800 dark:text-gray-200 mb-2">সপ্তম শ্রেণি</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-semibold">সাধারণ বিজ্ঞান</span>
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-semibold">জীববিজ্ঞান</span>
              </div>
            </div>
          </div>

          {/* Teacher Rank */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 text-center">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2 text-left">Teacher Rank</h2>
            
            <div className="py-4">
              <div className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 mb-1">#{profile.teacherRank || 12}</div>
              <div className="text-sm text-gray-500 font-medium">জাতীয়ভাবে বিজ্ঞান বিষয়ে</div>
            </div>
            
            <div className="text-sm flex flex-col gap-3 text-left mt-2 border-t border-gray-100 dark:border-gray-800 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">শিক্ষার্থীর Feedback</span>
                <span className="font-bold text-gray-900 dark:text-white">4.8/5</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Course Completion Rate</span>
                <span className="font-bold text-gray-900 dark:text-white">91%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Student Engagement</span>
                <span className="font-bold text-gray-900 dark:text-white">High</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Content Rating</span>
                <span className="font-bold text-gray-900 dark:text-white">4.7/5</span>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">অর্জন</h2>
            <div className="flex gap-3 items-center">
              <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center shrink-0">
                <Trophy className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-bold text-[14px] text-gray-900 dark:text-white">শ্রেষ্ঠ শিক্ষক</h4>
                <p className="text-[12px] text-gray-500">Khulna District, 2023</p>
              </div>
            </div>
          </div>

        </div>

        {/* Center Column (Feed & Videos) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 mb-2">
            <p className="text-gray-600 dark:text-gray-400 text-[15px] italic mb-4">
              "গত ৮ বছর ধরে মাধ্যমিক পর্যায়ের শিক্ষার্থীদের বিজ্ঞান ও জীববিজ্ঞান পড়াচ্ছি। সহজ ভাষায় বিজ্ঞান শেখানোই আমার মূল লক্ষ্য।"
            </p>
            
            <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
              {['All', 'বিজ্ঞান', 'জীববিজ্ঞান', 'গণিত', 'ইংরেজি', 'ICT'].map(filter => (
                <button 
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-[14px] font-semibold transition-colors ${
                    activeFilter === filter 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Posts Feed (Dummy items mixed with real posts if available) */}
          <div className="space-y-4">
            
            {/* Dummy Post 1 - Quiz */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                  <div className="p-1.5 bg-blue-50 rounded-lg"><FileText className="w-4 h-4 text-blue-500" /></div> Quiz
                </div>
                <div className="text-xs text-gray-400">২ ঘণ্টা আগে</div>
              </div>
              <h3 className="text-[16px] font-bold text-gray-900 dark:text-white mb-2 leading-snug">সালোকসংশ্লেষণ নিয়ে ১০টি প্রশ্নের একটি নতুন Quiz দিলাম। কে কত পাও দেখো।</h3>
              <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mb-2">জীববিজ্ঞান</div>
            </div>

            {/* Dummy Post 2 - Article */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                  <div className="p-1.5 bg-green-50 rounded-lg"><FileText className="w-4 h-4 text-green-500" /></div> Article
                </div>
                <div className="text-xs text-gray-400">গতকাল</div>
              </div>
              <h3 className="text-[16px] font-bold text-gray-900 dark:text-white mb-2 leading-snug">নবম শ্রেণির শিক্ষার্থীদের জন্য কোষ বিভাজনের সহজ নোট শেয়ার করলাম — পরীক্ষার আগে অবশ্যই পড়ে নিও।</h3>
              <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mb-2">সাধারণ বিজ্ঞান</div>
            </div>

            {/* Dummy Post 3 - Announcement */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                  <div className="p-1.5 bg-orange-50 rounded-lg"><MessageCircle className="w-4 h-4 text-orange-500" /></div> Announcement
                </div>
                <div className="text-xs text-gray-400">৩ দিন আগে</div>
              </div>
              <h3 className="text-[16px] font-bold text-gray-900 dark:text-white mb-2 leading-snug">আগামী শনিবার বিকেল ৫টায় Live Class হবে — টপিক: বংশগতি ও DNA। সবাই যুক্ত হয়ো।</h3>
              <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mb-2">জীববিজ্ঞান</div>
            </div>

          </div>

          {/* Videos Section */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 mt-2">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">ভিডিও</h2>
              <button className="text-sm text-blue-600 font-semibold hover:underline">See More Videos</button>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {[
                { title: 'কোষ বিভাজন — পর্ব ১', views: '3.2k', bg: 'bg-indigo-600' },
                { title: 'সালোকসংশ্লেষণ ব্যাখ্যা', views: '5.1k', bg: 'bg-green-600' },
                { title: 'DNA গঠন সহজে বোঝা', views: '2.4k', bg: 'bg-orange-500' }
              ].map((vid, i) => (
                <div key={i} className="cursor-pointer group">
                  <div className={`w-full aspect-video ${vid.bg} rounded-lg mb-2 relative flex items-center justify-center overflow-hidden`}>
                    <Play className="w-8 h-8 text-white opacity-80 group-hover:scale-110 transition-transform" />
                  </div>
                  <h4 className="text-[12px] font-semibold text-gray-900 dark:text-white leading-tight mb-1 group-hover:underline line-clamp-2">{vid.title}</h4>
                  <p className="text-[11px] text-gray-500">{vid.views} views</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (Courses, Groups, Pages) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Ongoing Courses */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">চলমান কোর্স</h2>
              <button className="text-sm text-blue-600 font-semibold hover:underline">See All</button>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="flex gap-3 group cursor-pointer border-b border-gray-50 pb-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                  <div className="text-red-500 text-xl font-bold">🧬</div>
                </div>
                <div>
                  <h4 className="font-bold text-[14px] text-gray-900 dark:text-white group-hover:underline">জীববিজ্ঞান — নবম শ্রেণি</h4>
                  <div className="flex items-center gap-2 text-[12px] mt-1 mb-1.5">
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded font-semibold text-[10px]">চলমান</span>
                    <span className="text-gray-500">👨‍🎓 ৪৮২ জন শিক্ষার্থী</span>
                  </div>
                  <div className="text-[12px] text-blue-600 font-semibold group-hover:underline">View Course →</div>
                </div>
              </div>
              
              <div className="flex gap-3 group cursor-pointer border-b border-gray-50 pb-4">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                  <div className="text-green-500 text-xl font-bold">🔬</div>
                </div>
                <div>
                  <h4 className="font-bold text-[14px] text-gray-900 dark:text-white group-hover:underline">সাধারণ বিজ্ঞান — সপ্তম শ্রেণি</h4>
                  <div className="flex items-center gap-2 text-[12px] mt-1 mb-1.5">
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded font-semibold text-[10px]">চলমান</span>
                    <span className="text-gray-500">👨‍🎓 ৩১০ জন শিক্ষার্থী</span>
                  </div>
                  <div className="text-[12px] text-blue-600 font-semibold group-hover:underline">View Course →</div>
                </div>
              </div>
              
              <div className="flex gap-3 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center shrink-0">
                  <div className="text-yellow-500 text-xl font-bold">🌱</div>
                </div>
                <div>
                  <h4 className="font-bold text-[14px] text-gray-900 dark:text-white group-hover:underline">পরিবেশ অধ্যয়ন</h4>
                  <div className="flex items-center gap-2 text-[12px] mt-1 mb-1.5">
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded font-semibold text-[10px]">সম্পন্ন</span>
                    <span className="text-gray-500">👨‍🎓 ৯৯৮ জন শিক্ষার্থী</span>
                  </div>
                  <div className="text-[12px] text-blue-600 font-semibold group-hover:underline">View Course →</div>
                </div>
              </div>
            </div>
          </div>

          {/* Group Management */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">গ্রুপ পরিচালনা</h2>
              <button className="text-sm text-blue-600 font-semibold hover:underline">See All</button>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="flex gap-3 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                  <div className="text-blue-500 text-xl font-bold">🧪</div>
                </div>
                <div>
                  <h4 className="font-bold text-[14px] text-gray-900 dark:text-white group-hover:underline">SSC Science Students 2027</h4>
                  <div className="text-[12px] text-gray-500 mt-0.5 mb-1 flex items-center gap-1">
                    <Users2 className="w-3 h-3" /> ২,৪৮০ সদস্য • Public Group
                  </div>
                  <div className="text-[12px] text-blue-600 font-semibold group-hover:underline">View Group →</div>
                </div>
              </div>
              
              <div className="flex gap-3 group cursor-pointer mt-2">
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center shrink-0">
                  <div className="text-purple-500 text-xl font-bold">🧬</div>
                </div>
                <div>
                  <h4 className="font-bold text-[14px] text-gray-900 dark:text-white group-hover:underline">Class 9 Biology Community</h4>
                  <div className="text-[12px] text-gray-500 mt-0.5 mb-1 flex items-center gap-1">
                    <Users2 className="w-3 h-3" /> ১,২৫০ সদস্য • Public Group
                  </div>
                  <div className="text-[12px] text-blue-600 font-semibold group-hover:underline">View Group →</div>
                </div>
              </div>
            </div>
          </div>

          {/* Page Management */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">পেজ পরিচালনা</h2>
              <button className="text-sm text-blue-600 font-semibold hover:underline">See All</button>
            </div>
            
            <div className="flex gap-3 group cursor-pointer border p-3 rounded-xl border-gray-100 hover:bg-gray-50">
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h4 className="font-bold text-[14px] text-gray-900 dark:text-white group-hover:underline">Science With Rafiqul</h4>
                <div className="text-[12px] text-gray-500 mt-0.5 mb-1">
                  ৩,২০০ Followers • Education Page
                </div>
                <div className="text-[12px] text-blue-600 font-semibold group-hover:underline">View Page →</div>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Reviews</h2>
              <button className="text-sm text-blue-600 font-semibold hover:underline">See All</button>
            </div>
            
            <div className="flex items-center gap-4 border p-4 rounded-xl border-gray-100 bg-orange-50/50">
              <div className="text-4xl font-extrabold text-orange-500">4.8</div>
              <div>
                <div className="flex text-orange-400 mb-1">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current text-orange-200" />
                </div>
                <div className="text-xs text-gray-500">৭টি রিভিউ থেকে</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
