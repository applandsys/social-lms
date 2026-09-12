"use client";

import React, { useState } from 'react';
import { Calendar, MapPin, Users, Plus, ChevronRight, Search, SlidersHorizontal, Share2, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

// Dummy data for events
const eventsData = [
  {
    id: 1,
    title: 'Global Tech Summit 2026',
    date: 'SAT, OCT 24 AT 10:00 AM',
    location: 'Dhaka International Convention Center',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    attendees: 1240,
    category: 'Technology',
    isInterested: true,
  },
  {
    id: 2,
    title: 'Music Festival: Summer Vibes',
    date: 'FRI, NOV 15 AT 4:00 PM',
    location: 'Open Air Arena, Sylhet',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    attendees: 5320,
    category: 'Music',
    isInterested: false,
  },
  {
    id: 3,
    title: 'Art & Design Exhibition',
    date: 'SUN, SEP 12 AT 11:00 AM',
    location: 'National Art Gallery',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    attendees: 850,
    category: 'Art',
    isInterested: false,
  },
  {
    id: 4,
    title: 'Startup Pitch Night',
    date: 'WED, SEP 28 AT 6:30 PM',
    location: 'Tech Hub, Gulshan',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    attendees: 320,
    category: 'Business',
    isInterested: true,
  },
  {
    id: 5,
    title: 'Food Lovers Carnival',
    date: 'SAT, DEC 05 AT 12:00 PM',
    location: 'City Square Park',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    attendees: 2100,
    category: 'Food',
    isInterested: false,
  },
  {
    id: 6,
    title: 'Yoga Retreat & Wellness',
    date: 'SUN, OCT 10 AT 7:00 AM',
    location: 'Green Valley Resort',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    attendees: 150,
    category: 'Health',
    isInterested: false,
  },
  {
    id: 7,
    title: 'AI in Education Conference',
    date: 'THU, NOV 02 AT 9:00 AM',
    location: 'Virtual Event',
    image: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    attendees: 4500,
    category: 'Education',
    isInterested: true,
  },
  {
    id: 8,
    title: 'Photography Walk: Old City',
    date: 'SAT, SEP 18 AT 3:00 PM',
    location: 'Heritage District',
    image: 'https://images.unsplash.com/photo-1516315720917-231fd9caeeea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    attendees: 85,
    category: 'Photography',
    isInterested: false,
  }
];

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState('Top for you');
  const tabs = ['Top for you', 'Local', 'This week', 'Online', 'Following'];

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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Events</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Discover and join events happening around you.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search events..." 
              className="pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-700 rounded-full text-sm outline-none transition-all w-full md:w-64"
            />
          </div>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full font-medium transition-colors">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Create Event</span>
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

      {/* Events Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Upcoming Events</h2>
          <Link href="#" className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium">See all</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {eventsData.map((event) => (
            <div key={event.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow group flex flex-col h-full">
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded-lg text-center shadow-sm">
                  <div className="text-red-500 font-bold text-xs uppercase">{event.date.split(',')[1].trim().split(' ')[0]}</div>
                  <div className="text-gray-900 dark:text-white font-bold text-lg leading-none">{event.date.split(',')[1].trim().split(' ')[1]}</div>
                </div>
                
                <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-sm">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Content Container */}
              <div className="p-4 flex flex-col flex-1">
                <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1">
                  {event.date}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {event.title}
                </h3>
                
                <div className="mt-auto space-y-2">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 gap-2">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span className="truncate">{event.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 gap-2">
                    <Users className="w-4 h-4 shrink-0" />
                    <span>{event.attendees.toLocaleString()} attendees</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                  <button className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors mr-2 ${
                    event.isInterested 
                      ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
                  }`}>
                    {event.isInterested ? 'Interested' : 'Interested'}
                  </button>
                  <button className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
          </div>
        </div>
      </main>
    </div>
  );
}
