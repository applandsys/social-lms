import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import InnerSidebar from "./components/InnerSidebar";
import SponsorBlock from "./components/SponsorBlock";
import CompactRightSidebar from "./components/CompactRightSidebar";
import Feed from "./components/Feed";
import StoryCarousel from "./components/StoryCarousel";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f0f2f5] dark:bg-[#18191a] text-gray-900 dark:text-gray-100 font-sans">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="pt-16 w-full flex justify-between gap-[20px] px-0">
        <div className="shrink-0">
          <Sidebar />
        </div>
        
        {/* Center Content Area */}
        <div className="flex-1 min-w-0 py-6 flex flex-col gap-[20px]">
          {/* Stories row spans the entire center width */}
          <StoryCarousel />
          
          {/* Below stories, we have the profile/intro sidebar and the main feed */}
          <div className="flex gap-[20px] w-full items-start justify-center">
            <div className="shrink-0 hidden md:block">
              <InnerSidebar />
            </div>
            
            <div className="flex-1 max-w-[600px] min-w-0">
              <Feed />
            </div>

            {/* Sponsor block */}
            <div className="shrink-0 hidden lg:block">
              <SponsorBlock />
            </div>
          </div>
        </div>
        
        {/* Second new right column (Compact right sidebar) */}
        <div className="shrink-0 hidden xl:block">
          <CompactRightSidebar />
        </div>
      </main>
    </div>
  );
}
