import React from 'react';
import PageClient from './PageClient';

export default async function PageRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="min-h-screen bg-[#f0f2f5] dark:bg-[#18191a] text-gray-900 dark:text-gray-100 font-sans">
      <PageClient pageId={id} />
    </div>
  );
}
