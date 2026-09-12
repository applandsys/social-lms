"use client";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { authClient } from '../../lib/auth-client';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
}

const TABS = [
  'Intro',
  'Personal details',
  'Work',
  'Education',
  'Hobbies',
  'Interests',
  'Travel',
  'Links',
  'Contact info',
  'Names'
] as const;

type TabType = typeof TABS[number];

export default function EditProfileModal({ isOpen, onClose, user }: EditProfileModalProps) {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('Intro');
  
  useEffect(() => {
    setMounted(true);
  }, []);

  // Local state for each field
  const [formData, setFormData] = useState({
    bio: user?.bio || '',
    work: user?.work || '',
    education: user?.education || '',
    currentCity: user?.currentCity || '',
    hometown: user?.hometown || '',
    relationshipStatus: user?.relationshipStatus || '',
    website: user?.website || '',
    hobbies: user?.hobbies || '',
    interests: user?.interests || '',
    travel: user?.travel || '',
    phone: user?.phone || '',
    gender: user?.gender || '',
    birthday: user?.birthday || '',
    nickname: user?.nickname || ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !mounted) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveTab = async () => {
    setIsSubmitting(true);
    try {
      // We send the whole formData object, so any changes are saved.
      // Even though we save per tab, the state holds the latest for all.
      await authClient.updateUser(formData as any);
      // Optional: show a success toast here instead of reloading
      window.location.reload(); 
    } catch (error) {
      console.error("Failed to update profile", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Intro':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe who you are"
              />
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleSaveTab}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Saving...' : 'Save Intro'}
              </button>
            </div>
          </div>
        );
      case 'Personal details':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Gender</label>
              <textarea
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Birthday</label>
              <textarea
                name="birthday"
                value={formData.birthday}
                onChange={handleChange}
                rows={2}
                placeholder="e.g. 1990-01-01"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Current City</label>
              <textarea
                name="currentCity"
                value={formData.currentCity}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Hometown</label>
              <textarea
                name="hometown"
                value={formData.hometown}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Relationship Status</label>
              <select
                name="relationshipStatus"
                value={formData.relationshipStatus}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select status...</option>
                <option value="Single">Single</option>
                <option value="In a relationship">In a relationship</option>
                <option value="Engaged">Engaged</option>
                <option value="Married">Married</option>
                <option value="It's complicated">It's complicated</option>
              </select>
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleSaveTab}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Saving...' : 'Save Personal Details'}
              </button>
            </div>
          </div>
        );
      case 'Work':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Work Experience</label>
              <textarea
                name="work"
                value={formData.work}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Where have you worked?"
              />
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleSaveTab}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Saving...' : 'Save Work'}
              </button>
            </div>
          </div>
        );
      case 'Education':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Education</label>
              <textarea
                name="education"
                value={formData.education}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Where did you study?"
              />
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleSaveTab}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Saving...' : 'Save Education'}
              </button>
            </div>
          </div>
        );
      case 'Hobbies':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Hobbies</label>
              <textarea
                name="hobbies"
                value={formData.hobbies}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="What are your hobbies?"
              />
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleSaveTab}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Saving...' : 'Save Hobbies'}
              </button>
            </div>
          </div>
        );
      case 'Interests':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Interests</label>
              <textarea
                name="interests"
                value={formData.interests}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="What are you interested in?"
              />
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleSaveTab}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Saving...' : 'Save Interests'}
              </button>
            </div>
          </div>
        );
      case 'Travel':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Travel</label>
              <textarea
                name="travel"
                value={formData.travel}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Where have you traveled?"
              />
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleSaveTab}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Saving...' : 'Save Travel'}
              </button>
            </div>
          </div>
        );
      case 'Links':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Website Links</label>
              <textarea
                name="website"
                value={formData.website}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://example.com"
              />
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleSaveTab}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Saving...' : 'Save Links'}
              </button>
            </div>
          </div>
        );
      case 'Contact info':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Contact Information</label>
              <textarea
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Phone, email, etc."
              />
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleSaveTab}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Saving...' : 'Save Contact Info'}
              </button>
            </div>
          </div>
        );
      case 'Names':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Other Names / Nicknames</label>
              <textarea
                name="nickname"
                value={formData.nickname}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nicknames or alternate names"
              />
            </div>
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleSaveTab}
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Saving...' : 'Save Names'}
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800 flex-shrink-0">
          <h2 className="text-xl font-bold">About</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>
        
        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar */}
          <div className="w-64 border-r border-gray-200 dark:border-gray-800 overflow-y-auto p-2">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium text-sm transition-colors ${
                  activeTab === tab
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          {/* Right Content Area */}
          <div className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-[#18191a]">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
