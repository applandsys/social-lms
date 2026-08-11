# 🛠️ Official Technology Stack

Version: 1.0.0

Status: LOCKED

This document defines the official technology stack.

Every AI coding assistant, developer, and contributor MUST follow this technology stack.

Changing any technology requires explicit approval from the project owner.

---

# 🎯 Technology Philosophy

MomentFlix is designed to be:

- Enterprise Ready
- Production Ready
- AI Friendly
- Highly Scalable
- Maintainable
- Modular
- Cloud Native

Every technology listed here has been selected intentionally.

AI assistants MUST NOT replace technologies with alternatives.

---

# 📱 Mobile Application

Framework

- React Native (Expo)

Language

- TypeScript

Styling

- NativeWind

Navigation

- Expo Router

State Management

- Zustand

Server State

- TanStack Query

Forms

- React Hook Form

Validation

- Zod

Animations

- React Native Reanimated

Lists

- FlashList

Video

- react-native-video

Realtime

- Socket.IO Client

Push Notifications

- Firebase Cloud Messaging (FCM)

Advertising

- Google AdMob

Payments

- Google Play Billing

---

# 🌐 Web Applications

Framework

- Next.js 16

Architecture

- App Router

Language

- TypeScript

Styling

- Tailwind CSS 4

Authentication

- Better Auth

UI Components

- shadcn/ui

Analytics UI

- Tremor

Icons

- Lucide React

Animations

- Framer Motion

Forms

- React Hook Form

Validation

- Zod

Server State

- TanStack Query

URL State

- Nuqs

Charts

- Tremor

---

# ⚙️ Backend

Framework

- Express.js

Language

- TypeScript

Architecture

- Modular Monolith

API

- REST API

Realtime

- Socket.IO

Authentication

- Better Auth

Queue

- BullMQ

Validation

- Zod

Logging

- Pino

Documentation

- OpenAPI / Swagger

---

# 🗄 Database

Primary Database

- PostgreSQL

ORM

- Drizzle ORM

Caching

- Redis

Analytics

- ClickHouse

Database Migrations

- Drizzle Kit

---

# 🎥 Media Processing

Video Processing

- FFmpeg

Images

- Sharp

Queue

- BullMQ

Temporary Storage

- Local Worker Storage

---

# ☁️ Storage

Cloud Storage

- Cloudflare R2

Media Delivery

- Cloudflare CDN

DO NOT USE

- Cloudflare Stream
- AWS S3
- Firebase Storage

without approval.

---

# 📞 Live Audio & Video

Architecture

- Self Hosted

Media Protocol

- WebRTC

Signaling

- Socket.IO

Media Server

- Self Hosted

Hosting

- OVH VPS

NO third-party live streaming providers.

---

# 🔐 Authentication

Library

- Better Auth

Supported Login

- Email
- Google
- Facebook
- OTP

Session

- Better Auth Sessions

Authorization

- RBAC

---

# 💰 Payments

Android

Google Play Billing ONLY

Supports

- Coin Purchase
- VIP Membership
- Subscription
- Verification Subscription

DO NOT integrate third-party payment gateways inside the Android application.

Website

- Stripe
- PayPal
- Card
- bKash
- Nagad

Withdraw

Bank Transfer ONLY

---

# 📢 Advertising

Advertising Network

- Google AdMob

Internal Platform

- MomentFlix AI Ads

Advertiser Dashboard

- Meta Ads Style

---

# 🤖 Artificial Intelligence

Development Platform

- AntiGravity AI

Preferred Models

- Gemini
- Claude
- GPT

Code Generation

- AntiGravity AI ONLY

Never use standalone AI tools for production code generation unless approved.

---

# 🚀 DevOps

Version Control

- GitHub

CI/CD

- GitHub Actions

Containers

- Docker

Deployment

- Coolify

Hosting

- OVH VPS

Reverse Proxy

- Nginx

Environment

- Docker Compose

---

# 🌍 Domains

momentflix.com

Marketing Website

api.momentflix.com

REST API

studio.momentflix.com

Creator Studio

ads.momentflix.com

Advertiser Dashboard

admin.momentflix.com

Admin Dashboard

cdn.momentflix.com

Cloudflare R2 CDN

media.momentflix.com

Self-hosted WebRTC Media Server

---

# 📦 Repository

Repository

momentflix

Branch Strategy

main

develop

feature/*

release/*

hotfix/*

---

# 📋 Coding Standards

Use

- ESLint
- Prettier
- Husky

Type Safety

Strict TypeScript

Never use "any" unless justified.

---

# 🔒 Locked Technologies

The following technologies are LOCKED.

Backend

- Express.js

Language

- TypeScript

Database

- PostgreSQL

ORM

- Drizzle ORM

Storage

- Cloudflare R2

Deployment

- Docker

- Coolify

Hosting

- OVH VPS

Authentication

- Better Auth

Realtime

- Socket.IO

Payments

- Google Play Billing (Android)

Advertising

- Google AdMob

Mobile

- React Native

Frontend

- Next.js 16

Styling

- Tailwind CSS 4

AI Platform

- AntiGravity AI

These technologies MUST NOT be replaced without written approval from the project owner.

---

# 📜 Final Rule

AI assistants MUST NOT:

- Replace technologies
- Replace frameworks
- Replace libraries
- Replace deployment methods

They may only suggest improvements.

The project owner makes all final technology decisions.

© MomentFlix
All Rights Reserved.
