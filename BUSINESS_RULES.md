# BUSINESS_RULES.md - BanglaStudent.com
## Core Features, Functional Requirements & Business Logic

This document outlines the complete architectural vision, feature specifications, and business rules for **BanglaStudent.com**—a comprehensive digital ecosystem designed for students, educators, professionals, and academic institutions.

---

## 1. User Access, Roles & Authentication

### 1.1 Guest Access (Browsing Without Login)
* **Unauthenticated Browsing:** Visitors can browse the homepage, news feed, pages, groups, courses, job boards, university directories, posts, and public profiles (where privacy settings permit).
* **Restricted Actions:** Actions requiring interaction (Like, Comment, Share, Follow, Friend Request, Message, Save Post, Create Post, Course Enroll, Marketplace Order, Group Join) mandate user registration and login.

### 1.2 Multi-Role System & Switching
* **Unified Account:** A single user account can adopt multiple roles (Student, Teacher, Guardian, Freelancer, Seller, Recruiter, Institution Admin) based on necessity.
* **Role Switching:** Users can seamlessly toggle between roles from a unified dashboard without creating separate accounts.

### 1.3 Backup & Security
* **Authentication:** OTP Login, Two-Factor Authentication (2FA).
* **Security Measures:** Automated Backup, Login History, Remote Device Management (Log out of specific devices), Trusted Devices registry, Spam Detection, Anti-Bot Protection, Data Encryption.
* **Account Recovery:** Multi-channel recovery via Backup Email, Mobile SMS, and Backup Codes.

---

## 2. Gamification, Reputation & Rewards

### 2.1 Reward Point System
* **Point Accumulation:** Points are deposited automatically for platform activities: Daily Login, Posting, Media Uploads, Liking/Commenting/Sharing, High-quality Comments, Group Participation, Quiz Completion, Course Completion, Referrals, Profile Completion, and Daily Streaks.
* **Dynamic Point Values:** Admin panel allows customized point allocations for specific actions.
* **Point Redemption:** Points can be utilized for:
    * Purchasing premium courses and downloading Study Materials/E-books.
    * Buying specific Marketplace items.
    * Post, Page, or Group Boosting / Sponsored Advertisements.
    * Partial or full payment of Premium Membership.
    * Unlocking specialized platform features.

### 2.2 Level, Badge & Achievement System
* **Tiered Levels:** Users progress through tiers based on activity and point balance (e.g., Beginner, Active Member, Contributor, Expert, Top Contributor, Ambassador).
* **Achievement Unlocks:** Badges and certificates for milestones (e.g., "1000 Point Club", "100 Posts", "500 Helpful Answers", "50 Successful Referrals").
* **Reputation Score:** A metric reflecting content quality, helpful answers, and positive engagement. Spamming or rule violations actively decrease the score.

### 2.3 Referral System
* **Mechanics:** Unique referral links yield Bonus Points for the referrer upon successful sign-ups. Meeting specific conversion thresholds unlocks additional rewards.

### 2.4 Daily Missions & Habit Trackers
* **Daily Challenges:** Extra rewards for completing daily tasks (e.g., reading 5 posts, 2 quality comments, 1 quiz).
* **Habit Tracker:** Users can track study hours, reading sessions, quizzes, and maintain streaks for bonus points.

---

## 3. Social & Community Engagement

### 3.1 News Feed & Timelines
* **Content Formats:** Supports Text, Image, Video, PDF, Polls, Links, and Documents.
* **Engagement Tools:** Like, Comment, Share, Save, Report, Hashtags, Mentions (`@username`).
* **Interest-Based Filtering:** The feed automatically adapts based on chosen categories (Education, Jobs, AI, Tech, etc.) and algorithmic learning.

### 3.2 Profiles & Digital Identity
* **Profile Components:** Photo, Cover, Bio, Education, Institution, Skills, Badges, Point Balance, Followers/Following, Activity History.
* **Digital Identity:** A unified public profile acting as a CV, Portfolio, and Achievement showcase. Connectable via QR Code.

### 3.3 Groups & Pages
* **Groups:** Public/Private communities with Admins/Moderators. Features include File Sharing, Polls, Events, Announcements.
* **Pages:** Branding hubs for teachers, institutions, or businesses, offering Follows, Reviews, Posts, and Promos.
* **Community Workspaces:** Dedicated collaborative spaces for projects, including Task Managers and Team Chat.

### 3.4 Messaging & Communication
* **Messenger Features:** 1-on-1 and Group Chat, Media sharing, Voice Messages, Emojis, Read Receipts.
* **Video/Voice Calls:** Built-in Voice Calling, Video Calling, and Screen Sharing natively supported.

---

## 4. Educational Ecosystem & LMS

### 4.1 Study Center & Digital Library
* **Resources:** Massive Digital Library with PDFs, Lecture Notes, Question Banks, Model Tests, Previous Questions, Magazines, Journals, and Audio Books.
* **Assignments & Exams:** Assignment submissions with teacher feedback, Online Quizzes (MCQ, Written, Timer, Negative Marking), Auto Results, and Ranking.
* **Live Classes:** Native Live Class integration or via Zoom/Google Meet.

### 4.2 Mentorship & Tutoring
* **Mentor System:** Experienced professionals can register as Mentors. Users can book appointments, view office hours, and receive digital recommendation letters.
* **Verified Experts:** Dedicated panel of verified experts whose answers are marked as "Verified Answer".

### 4.3 AI Study Assistant
* **Capabilities:** Answers questions, assists with Essay Writing, Grammar Correction, Programming Help, Translation, CV building, Interview Prep.
* **AI Personalization:** Auto-generates quizzes/flashcards from PDFs/Videos, recommends study groups, provides homework feedback, and summarizes long texts.

---

## 5. Career & Professional Development

### 5.1 Job & Internship Portal
* **Features:** Job Circulars, Internship matching, Career Guidelines, Skill Development paths.
* **Tracking:** Job Application Tracker (status, interview dates) and Bookmarked Careers.
* **Recruiter Dashboard:** Companies can post jobs, search the Talent Pool, manage interviews, and maintain an Employer Branding Page.

### 5.2 Study Abroad & Scholarships
* **Resources:** Scholarship info, University Info, Admission Guides, Visa Info.
* **Tools:** Scholarship Eligibility Checker, Tracker (deadlines, stages), and a Global University Comparison tool.

### 5.3 Resumes, Portfolios & Interviews
* **CV/Portfolio Builder:** One-click Portfolio generation from profile data. Option to link custom domains.
* **AI Enhancements:** AI Resume Review, Auto Cover-Letter Generator, AI Mock Interviews with performance reports.

---

## 6. Commerce & Marketplace

### 6.1 General & Digital Marketplace
* **Categories:** Books, Stationery, Digital Products (E-books, Templates, Source Code, Design Files), Courses, Education Services.
* **Transactions:** Direct Purchase, Auctions (with live countdowns), Make Offer options.
* **Seller Dashboard:** Order management, Product listings, Sales and Earnings tracking.

### 6.2 Advertising & Monetization
* **Ad Placements:** Post Boost, Page Boost, Banner Ads, Sponsored Posts. Payable via Cash or Reward Points.
* **Creator Monetization:** Content creators can earn via Ad Revenue, Course Sales, Subscriptions, Affiliates, or Donations.

### 6.3 Financial Wallet
* **Digital Wallet:** Separated storage for Reward Points, Bonus Points, and Cash Balance. Tracks all payments, refunds, and point usage.

---

## 7. Institutional Ecosystem (B2B / B2B2C)

### 7.1 Multi-Campus & Institutional Portals
* **Organization Dashboard:** Dedicated portals for Schools, Colleges, Universities, and Coaching Centers.
* **Administration Tools:** Admission Portals (Forms, Merit Lists), Hostel Management, Transport Management (Bus routes, tracking), Parent Notifications, and Digital Notice Boards.

### 7.2 Alumni & Networking
* **Alumni Hub:** Separate network for current/former students. Supports Alumni Job Referrals and Alumni Donation Systems for scholarships.
* **Campus Event Hub:** Aggregated view of university events, seminars, and virtual booths.

---

## 8. Smart Tech & AI Automations

### 8.1 Content Creation & Moderation
* **AI Generators:** Post Titles, Image Captions, FAQs, Document/PDF Summaries.
* **AI Moderation:** Auto-detects toxic/abusive comments, duplicate content, and inappropriate images. Sends flags for Admin Review.

### 8.2 System Analytics & Intelligence
* **Admin Analytics:** Tracks Active Users, Revenue, Demographics, Ad Performance.
* **AI Business Intelligence:** Analyzes user behavior to forecast trends, demands, and provide business recommendations.

### 8.3 Development & Integration (API)
* **Future-Ready Architecture:** Microservice/API-ready design to allow seamless integration of Mobile Apps, ERP, LMS, Payment Gateways, and Government Services.
* **Developer Tools:** Public API Access Keys, Webhook Systems, Sandbox Testing Environments, Error Monitoring, Zero Downtime Deployments.

---

## 9. User Experience (UI/UX) & Customization
* **Visual Modes:** Light/Dark Mode, Theme Settings (Colors, Layouts).
* **Accessibility:** Screen Reader support, High Contrast modes, Adjustable Font Sizes, and "Emergency Learning Mode" for low-bandwidth scenarios.
* **Smart Dashboards:** Personalized UI based on activity, notifications, and goals.
* **Focus Mode:** Hides ads and non-essential UI to provide a distraction-free reading/study environment.

## 10. Follower section
* **At the right side need to show the follower

## 11. Create Post Feature
* **When User can create Post from the Related Page suppose Group , Ecommerce 


---
**Document Status:** Finalized Blueprint
**Target Architecture:** Super-Platform / Ecosystem Model
