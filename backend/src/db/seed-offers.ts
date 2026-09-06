import { db } from './index';
import { studyAbroadOffer } from './schema';
import { faker } from '@faker-js/faker';

async function main() {
  console.log('Generating study abroad offers...');
  
  // Clear existing offers
  await db.delete(studyAbroadOffer);

  const offersToInsert = [
    {
      id: faker.string.uuid(),
      countryCode: "GB",
      consultancy: "ড্রীম ভিসা কনসালটেন্সি",
      discount: "১৫% ছাড়",
      featured: true,
      title: "যুক্তরাজ্য স্টাডি ভিসা প্যাকেজ",
      description: "স্নাতক ও স্নাতকোত্তর ভর্তি থেকে শুরু করে ভিসা প্রসেসিং সহ যাবতীয় সহায়তা।",
      audience: "ব্যাচেলর/মাস্টার্স ভর্তি শিক্ষার্থী • যুক্তরাজ্য",
      originalPrice: "৳ ৩৮,০০০",
      price: "৳ ৩২,২০০",
      date: "৩০ সেপ্টেম্বর ২০২৪",
      hotDeal: false,
    },
    {
      id: faker.string.uuid(),
      countryCode: "AU",
      consultancy: "ব্রিজ এডুকেশন",
      discount: null,
      featured: true,
      title: "অস্ট্রেলিয়া স্কলারশিপ গাইডেন্স",
      description: "শীর্ষ বিশ্ববিদ্যালয়গুলোতে আংশিক স্কলারশিপ প্রাপ্তির সুবর্ণ সুযোগ।",
      audience: "HSC/A Level শিক্ষার্থী • অস্ট্রেলিয়া",
      originalPrice: null,
      price: "৳ ৩৫,৫০০",
      date: "১৫ অক্টোবর ২০২৪",
      hotDeal: false,
    },
    {
      id: faker.string.uuid(),
      countryCode: "CA",
      consultancy: "গ্লোবাল কনসালটেন্টস",
      discount: "১০% ছাড়",
      featured: false,
      title: "কানাডা স্টাডি পারমিট প্রসেসিং",
      description: "সহজ শর্তে ও দ্রুততম সময়ে কানাডার স্টাডি পারমিট আবেদন প্রসেসিং।",
      audience: "ডিপ্লোমা/স্নাতক শিক্ষার্থী • কানাডা",
      originalPrice: "৳ ৫০,০০০",
      price: "৳ ৪৫,০০০",
      date: "৫ নভেম্বর ২০২৪",
      hotDeal: true,
    },
    {
      id: faker.string.uuid(),
      countryCode: "DE",
      consultancy: "ইউরোপাথ",
      discount: null,
      featured: false,
      title: "জার্মানি ফ্রি-টিউশন ভর্তি সহায়তা",
      description: "পাবলিক বিশ্ববিদ্যালয়গুলোতে বিনামূল্যে উচ্চশিক্ষার সম্পূর্ণ গাইডলাইন।",
      audience: "ইঞ্জিনিয়ারিং শিক্ষার্থী • জার্মানি",
      originalPrice: null,
      price: "৳ ২৮,০০০",
      date: "২০ সেপ্টেম্বর ২০২৪",
      hotDeal: false,
    },
    {
      id: faker.string.uuid(),
      countryCode: "KR",
      consultancy: "সিউল ড্রিম",
      discount: "২৫% ছাড়",
      featured: true,
      title: "দক্ষিণ কোরিয়া ভাষা কোর্স + ভর্তি",
      description: "কোরিয়ান ভাষা কোর্স এবং সরাসরি বিশ্ববিদ্যালয়ে ভর্তির সুযোগ।",
      audience: "HSC পাসকৃত শিক্ষার্থী • দক্ষিণ কোরিয়া",
      originalPrice: "৳ ৩২,০০০",
      price: "৳ ২৪,০০০",
      date: "১০ ডিসেম্বর ২০২৪",
      hotDeal: true,
    }
  ];
  await db.insert(studyAbroadOffer).values(offersToInsert);
  console.log(`Inserted ${offersToInsert.length} study abroad offers.`);
  process.exit(0);
}

main().catch((err) => {
  console.error('Error seeding database:', err);
  process.exit(1);
});
