import React from 'react';
import ProfileClient from './ProfileClient';

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="min-h-screen bg-[#f0f2f5] dark:bg-[#18191a] text-gray-900 dark:text-gray-100 font-sans">
      <ProfileClient userId={id} />
    </div>
  );
}
