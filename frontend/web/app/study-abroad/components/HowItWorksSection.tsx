import React from "react";

export default function HowItWorksSection() {
  const studentSteps = [
    "দেশ, খরচ বা সুবিধা অনুযায়ী অফার ব্রাউজ করুন",
    "ফি, কিস্তি ও শেষ তারিখ মিলিয়ে তুলনা করুন",
    "অফারে ক্লিক করে সম্পূর্ণ বিস্তারিত দেখুন"
  ];

  const consultancySteps = [
    "প্রতিষ্ঠানের প্রোফাইল তৈরি করুন",
    "ফি বিবরণসহ নতুন অফার প্রকাশ করুন",
    "আগ্রহী শিক্ষার্থীদের কাছে সরাসরি পৌঁছান"
  ];

  return (
    <div className="w-full">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-[#143B33] mb-3">কীভাবে কাজ করে</h2>
        <p className="text-gray-600">শিক্ষার্থী আর কনসালটেন্সি — দুই পক্ষের জন্যই প্রক্রিয়াটি সহজ রাখা হয়েছে।</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-[#143B33] mb-6">শিক্ষার্থীদের জন্য</h3>
          <ul className="space-y-6">
            {studentSteps.map((step, index) => (
              <li key={index} className="flex items-start gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-[#E8F1EF] text-[#143B33] flex items-center justify-center font-semibold text-sm">
                  {/* use bengali numerals if possible, but 1,2,3 is fine. Let's use bengali */}
                  {['১', '২', '৩'][index]}
                </span>
                <span className="text-gray-700 pt-1 leading-tight">{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-[#143B33] mb-6">কনসালটেন্সি ফার্মের জন্য</h3>
          <ul className="space-y-6">
            {consultancySteps.map((step, index) => (
              <li key={index} className="flex items-start gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-[#FAEDDA] text-[#D49339] flex items-center justify-center font-semibold text-sm">
                  {['১', '২', '৩'][index]}
                </span>
                <span className="text-gray-700 pt-1 leading-tight">{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
