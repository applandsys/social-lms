"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '../../../components/Navbar';
import { useSession } from '../../../../lib/auth-client';
import { API_URL } from '../../../../lib/config';
import { useRouter } from 'next/navigation';
import { Loader2, BookOpen, MapPin, Briefcase, Award } from 'lucide-react';

export default function TeacherUpdatePage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    teacherSubjects: '',
    teacherClasses: '',
    teacherExperience: '',
    teacherRank: '',
    work: '',
    currentCity: ''
  });

  useEffect(() => {
    if (session?.user) {
      const u = session.user as any;
      setFormData({
        teacherSubjects: u.teacherSubjects || '',
        teacherClasses: u.teacherClasses || '',
        teacherExperience: u.teacherExperience || '',
        teacherRank: u.teacherRank?.toString() || '',
        work: u.work || '',
        currentCity: u.currentCity || ''
      });
    }
  }, [session]);

  if (isPending) {
    return (
      <div className="min-h-screen bg-[#f0f2f5] dark:bg-gray-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="min-h-screen bg-[#f0f2f5] dark:bg-gray-900 pt-20 text-center">
        Please log in to view this page.
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_URL}/users/${session.user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          role: 'student and teacher',
          teacherRank: parseInt(formData.teacherRank) || null,
          isVerifiedTeacher: true // Set to true by default for this flow as requested
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      setSuccess('Profile updated successfully! Redirecting...');
      setTimeout(() => {
        // Need to force refresh session in better-auth to see changes, but for now redirecting
        router.push(`/profile/${session.user.id}`);
      }, 1500);

    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#f0f2f5] dark:bg-gray-900 pt-24 pb-12 px-4">
        <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Teacher Profile Setup</h1>
              <p className="text-gray-500 dark:text-gray-400">
                Fill in your details to become a recognized teacher on the platform.
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">
                {error}
              </div>
            )}
            
            {success && (
              <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-500" /> Subjects Taught
                  </label>
                  <input
                    type="text"
                    name="teacherSubjects"
                    value={formData.teacherSubjects}
                    onChange={handleChange}
                    placeholder="e.g. Science, Biology"
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-purple-500" /> Classes
                  </label>
                  <input
                    type="text"
                    name="teacherClasses"
                    value={formData.teacherClasses}
                    onChange={handleChange}
                    placeholder="e.g. Class 7-9"
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-green-500" /> Current School/Institution
                </label>
                <input
                  type="text"
                  name="work"
                  value={formData.work}
                  onChange={handleChange}
                  placeholder="e.g. Greenland High School"
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-red-500" /> Location
                  </label>
                  <input
                    type="text"
                    name="currentCity"
                    value={formData.currentCity}
                    onChange={handleChange}
                    placeholder="e.g. Khulna, Bangladesh"
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <Award className="w-4 h-4 text-yellow-500" /> Teacher Rank (Number)
                  </label>
                  <input
                    type="number"
                    name="teacherRank"
                    value={formData.teacherRank}
                    onChange={handleChange}
                    placeholder="e.g. 12"
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-orange-500" /> Teaching Experience (Bio/Intro)
                </label>
                <textarea
                  name="teacherExperience"
                  value={formData.teacherExperience}
                  onChange={handleChange}
                  rows={4}
                  placeholder="e.g. 8 years of teaching experience..."
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none dark:text-white"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-3.5 px-4 rounded-xl transition-colors shadow-md flex items-center justify-center"
                >
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save & Become Teacher'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
