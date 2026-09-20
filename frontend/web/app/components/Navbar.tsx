"use client";


import { API_URL } from '../../lib/config';
import React, { useState } from 'react';
import { Search, Home, Users, MessageCircle, Bell, Menu, X, Loader2, Settings, HelpCircle, AlertCircle, Moon, LogOut, ChevronRight, Hand, Pin } from 'lucide-react';
import { ThemeSwitcher } from './ThemeSwitcher';
import { signIn, signUp, signOut, useSession } from '../../lib/auth-client';
import { getImageUrl } from '../../lib/utils';
import EditProfileModal from './EditProfileModal';
import Link from 'next/link';

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showUpdateProfileModal, setShowUpdateProfileModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeProfileTab, setActiveProfileTab] = useState('Intro');
  const [isLoginMode, setIsLoginMode] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Notifications State
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loadingNotifications, setLoadingNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  React.useEffect(() => {
    if (session?.user?.id) {
      fetchNotifications();
    }
  }, [session?.user?.id]);

  const fetchNotifications = async () => {
    if (!session?.user?.id) return;
    try {
      setLoadingNotifications(true);
      const res = await fetch(`${API_URL}/notifications/${session.user.id}`);
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingNotifications(false);
    }
  };

  const toggleNotifications = () => {
    setShowNotificationsDropdown(!showNotificationsDropdown);
    setShowDropdown(false);
    if (!showNotificationsDropdown && session?.user?.id) {
      fetchNotifications();
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await fetch(`${API_URL}/notifications/mark-read`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notificationId: id })
      });
      setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch (err) {
      console.error(err);
    }
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isLoginMode) {
        const { error } = await signIn.email({ email, password });
        if (error) throw new Error(error.message || 'Login failed');
      } else {
        const { error } = await signUp.email({ email, password, name });
        if (error) throw new Error(error.message || 'Sign up failed');
      }
      setShowLoginModal(false);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 z-50 h-16">
      <div className="max-w-[1600px] mx-auto px-4 h-full flex items-center justify-between">
        <div className="flex items-center gap-3 w-auto lg:w-1/4">
          <Menu 
            className="w-6 h-6 text-gray-500 lg:hidden cursor-pointer shrink-0" 
            onClick={() => window.dispatchEvent(new CustomEvent('toggleSidebar'))}
          />
          <Link href='/'>
            <h1 className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400 cursor-pointer">BanglaStudent</h1>
          </Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-xl mx-4">
          <div className="relative w-full">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search Friends, Pages or Groups..."
              className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 sm:gap-6 w-1/4">
          <div className="hidden sm:flex items-center gap-6">
            <Home className="w-6 h-6 text-blue-600 cursor-pointer" />
            <Users className="w-6 h-6 text-gray-500 hover:text-blue-600 transition-colors cursor-pointer" />
            <MessageCircle className="w-6 h-6 text-gray-500 hover:text-blue-600 transition-colors cursor-pointer" />

            <div className="relative">
              <div className="cursor-pointer" onClick={toggleNotifications}>
                <Bell className="w-6 h-6 text-gray-500 hover:text-blue-600 transition-colors" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </div>

              {showNotificationsDropdown && (
                <div className="absolute right-[-10px] sm:right-[-60px] mt-2 w-80 sm:w-96 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 py-2 z-50 max-h-[80vh] overflow-y-auto">
                  <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">Notifications</h3>
                  </div>

                  {loadingNotifications ? (
                    <div className="p-4 text-center text-gray-500 dark:text-gray-400">Loading...</div>
                  ) : notifications.length === 0 ? (
                    <div className="p-4 text-center text-gray-500 dark:text-gray-400">No notifications</div>
                  ) : (
                    <div className="flex flex-col">
                      {notifications.map((notif: any) => (
                        <div
                          key={notif.id}
                          className={`p-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer flex gap-3 ${!notif.isRead ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
                          onClick={() => {
                            if (!notif.isRead) markAsRead(notif.id);
                          }}
                        >
                          <img
                            src={notif.sourceUser?.image ? getImageUrl(notif.sourceUser.image) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${notif.sourceUser?.name || 'Guest'}`}
                            alt="User"
                            className="w-12 h-12 rounded-full object-cover shrink-0"
                          />
                          <div className="flex-1">
                            <p className="text-sm text-gray-900 dark:text-gray-100">
                              <span className="font-semibold">{notif.sourceUser?.name || 'Someone'}</span>
                              {notif.type === 'new_follower' && ' started following you.'}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="relative cursor-pointer flex items-center">
              <ThemeSwitcher />
            </div>
          </div>
          {isPending ? (
            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
          ) : session ? (
            <div className="relative">
              <div className="cursor-pointer" onClick={() => { setShowDropdown(!showDropdown); setShowNotificationsDropdown(false); }}>
                <img
                  src={session.user.image ? getImageUrl(session.user.image) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${session.user.name}`}
                  alt="Profile"
                  className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 hover:ring-2 hover:ring-blue-500 transition-all object-cover"
                  title={session.user.name}
                />
              </div>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 py-3 z-50">
                  <div className="px-4 pb-3 border-b border-gray-200 dark:border-gray-800">
                    <Link href={`/profile/${session.user.id}`} onClick={() => setShowDropdown(false)}>
                      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                        <img
                          src={session.user.image ? getImageUrl(session.user.image) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${session.user.name}`}
                          alt="Profile"
                          className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 object-cover"
                        />
                        <span className="font-semibold text-gray-900 dark:text-white">{session.user.name}</span>
                      </div>
                    </Link>
                    <div className="mt-2">
                      <button
                        onClick={() => {
                          setShowUpdateProfileModal(true);
                          setShowDropdown(false);
                        }}
                        className="w-full text-blue-600 dark:text-blue-400 font-semibold text-sm py-1.5 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                      >
                        Update Profile
                      </button>
                      <Link 
                        href="/profile/teacher/update"
                        onClick={() => setShowDropdown(false)}
                        className="block text-center w-full mt-1 text-purple-600 dark:text-purple-400 font-semibold text-sm py-1.5 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition-colors"
                      >
                        {(session.user as any).role === 'teacher' || (session.user as any).role === 'student and teacher' ? 'Teacher Profile' : 'Become a Teacher'}
                      </Link>
                    </div>
                  </div>

                  <div className="px-2 pt-2">
                    <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full">
                          <Settings className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                        </div>
                        <span className="text-gray-900 dark:text-white font-medium">Settings & privacy</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300" />
                    </div>

                    <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full">
                          <HelpCircle className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                        </div>
                        <span className="text-gray-900 dark:text-white font-medium">Help & support</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300" />
                    </div>

                    <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full">
                          <AlertCircle className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-gray-900 dark:text-white font-medium">Report a problem</span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">CTRL B</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full">
                          <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                        </div>
                        <span className="text-gray-900 dark:text-white font-medium">Display & accessibility</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300" />
                    </div>

                    <div
                      className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors group"
                      onClick={() => {
                        setShowDropdown(false);
                        signOut();
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full">
                          <LogOut className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                        </div>
                        <span className="text-gray-900 dark:text-white font-medium">Log out</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setShowLoginModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold transition-colors shadow-sm"
            >
              Login
            </button>
          )}
        </div>
      </div>

      {/* Simple Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100]">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 max-w-md w-full shadow-2xl relative border border-gray-200 dark:border-gray-800 mx-4">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {isLoginMode ? 'Welcome Back' : 'Create an Account'}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {isLoginMode ? 'Please enter your details to sign in.' : 'Fill in the details to get started.'}
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded bg-red-100 border border-red-400 text-red-700 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {!isLoginMode && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 dark:text-white"
                    placeholder="Enter your full name"
                  />
                </div>
              )}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 dark:text-white"
                  placeholder="Enter your email"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 dark:text-white"
                  placeholder="Enter your password"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md hover:shadow-lg active:scale-[0.98]"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLoginMode ? 'Log In' : 'Sign Up')}
              </button>

              <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                {isLoginMode ? "Don't have an account? " : "Already have an account? "}
                <button
                  type="button"
                  onClick={() => setIsLoginMode(!isLoginMode)}
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold"
                >
                  {isLoginMode ? 'Sign Up' : 'Log In'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Update Profile Modal */}
      {showUpdateProfileModal && session?.user && (
        <EditProfileModal
          isOpen={showUpdateProfileModal}
          onClose={() => setShowUpdateProfileModal(false)}
          user={session.user}
        />
      )}
    </nav>
  );
}
