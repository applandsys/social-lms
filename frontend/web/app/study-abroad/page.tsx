import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import HeroSection from "./components/HeroSection";
import StatsSection from "./components/StatsSection";
import HowItWorksSection from "./components/HowItWorksSection";
import RecentOffersSection from "./components/RecentOffersSection";
import CallToActionSection from "./components/CallToActionSection";
import FooterSection from "./components/FooterSection";

export default function StudyAbroadPage() {
  return (
    <div className="min-h-screen bg-[#F5F3ED] text-gray-900 font-sans">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="pt-16 w-full flex px-0">
        <div className="shrink-0 bg-white border-r border-gray-200 hidden lg:block h-[calc(100vh-4rem)] sticky top-16">
          <Sidebar />
        </div>
        
        {/* Center Content Area */}
        <div className="flex-1 min-w-0 flex flex-col items-center overflow-y-auto h-[calc(100vh-4rem)]">
          <div className="w-full">
            <HeroSection />
            
            <div className="border-t border-b border-[#e5e0d3] bg-transparent">
              <StatsSection />
            </div>
            
            <div className="w-full max-w-[1200px] mx-auto px-8 py-16 space-y-20">
              <HowItWorksSection />
              <RecentOffersSection />
              <CallToActionSection />
            </div>
            
            <div className="w-full max-w-[1200px] mx-auto px-8 pb-8">
              <FooterSection />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
