import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import HeroSearchSection from "./components/HeroSearchSection";
import StatsSection from "./components/StatsSection";
import FiltersSection from "./components/FiltersSection";
import FeaturedJobs from "./components/FeaturedJobs";
import TuitionPosts from "./components/TuitionPosts";
import AllJobs from "./components/AllJobs";

export default function JobAndCareerPage() {
  return (
    <div className="min-h-screen bg-[#F5F3ED] text-gray-900 font-sans">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="pt-16 w-full flex px-0">
        <div className="shrink-0 bg-white border-r border-gray-200 hidden lg:block h-[calc(100vh-4rem)] sticky top-16">
          <Sidebar />
        </div>
        
        {/* Center Content Area */}
        <div className="flex-1 min-w-0 flex flex-col items-center overflow-y-auto h-[calc(100vh-4rem)] bg-[#F4F7F6]">
          <div className="w-full">
            <HeroSearchSection />
            <StatsSection />
            
            <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-8">
              <FiltersSection />
              <FeaturedJobs />
              <TuitionPosts />
              <AllJobs />
            </div>
            
            <div className="w-full max-w-[1200px] mx-auto px-8 pb-12 flex justify-center mt-8">
               <div className="flex items-center gap-2">
                 <button className="w-8 h-8 rounded bg-white border border-gray-300 text-gray-600 flex items-center justify-center font-medium shadow-sm">&lt;</button>
                 <button className="w-8 h-8 rounded bg-[#143B33] text-white flex items-center justify-center font-medium shadow-sm">১</button>
                 <button className="w-8 h-8 rounded bg-white border border-gray-300 text-gray-600 flex items-center justify-center font-medium shadow-sm hover:bg-gray-50">২</button>
                 <button className="w-8 h-8 rounded bg-white border border-gray-300 text-gray-600 flex items-center justify-center font-medium shadow-sm hover:bg-gray-50">&gt;</button>
               </div>
            </div>
            
            <footer className="text-center py-6 text-sm text-gray-500 border-t border-gray-200">
               © ২০২৪ কারিগরি - বাংলাদেশের সেরা চাকরি ও টিউশন, এক প্ল্যাটফর্মে!
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
