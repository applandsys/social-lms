#  System Architecture

Version: 1.0.0

Status: Locked

This document defines the official architecture of the CakeDigit platform.

All AI coding assistants, developers, and contributors must follow this architecture.

The architecture cannot be modified without approval from the project owner.

---

# 🎯 Architecture Principles

CakeDigit is designed as an AI-powered entertainment ecosystem.

Core Principles:

- Monolithic Backend
- Modular Design
- API First
- Mobile First
- Cloud Native
- AI Ready
- Creator First
- Enterprise Scale

---

# 🌍 High-Level Architecture

```text
                         Internet
                              │
                 Cloudflare CDN + DNS
                              │
        ┌─────────────────────────────────┐
        │                                 │
 BanglaStudent.com                    cdn.BanglaStudent.com
 Marketing Website                 Cloudflare R2 CDN
        │
        │
────────▼──────────────────────────────────────────────────────────────

                     VPS

                Docker + Coolify

───────────────────────────────────────────────────────────────────────

        api.banglaStudent.com
        Express.js Backend

───────────────────────────────────────────────────────────────────────

Modules

Guest

Authentication

Users

Comments

Likes

Follow

Chat

Wallet

Points

Subscription

Creator

Advertisement

Analytics

Notifications

Admin

Search

Settings

───────────────────────────────────────────────────────────────────────

Database Layer

PostgreSQL

↓

Drizzle ORM

↓

Redis

↓

ClickHouse

───────────────────────────────────────────────────────────────────────

Storage

Cloudflare R2

───────────────────────────────────────────────────────────────────────

Media Processing

FFmpeg

BullMQ

Redis Queue

───────────────────────────────────────────────────────────────────────

Realtime

Socket.IO

↓

WebRTC Signaling

↓

Self Hosted Media Server

(media.momentflix.com)

```

---

# 🌐 Domain Architecture

## Main Website

```
banglastudent.com
```

Purpose

- Landing Page
- SEO
- Download App
- Pricing
- Documentation
- Blog

---

## REST API

```
api.banglastudent.com
```

Purpose

- Express.js Backend
- Authentication
- Business Logic
- REST API

# 🔐 Authentication

Better Auth

Supports

- Email
- Google
- Facebook
- OTP

JWT

Refresh Tokens

RBAC

---

# 💰 Payments

Android

Google Play Billing ONLY

Website

- Cards
- bKash
- Nagad

Withdraw

Bank Transfer ONLY

---

# 📢 Advertising

Meta Style Dashboard

↓

Campaign

↓

AI Ads Engine

↓

Target Audience

↓

Analytics

---

# 🤖 Artificial Intelligence

Modules

- Recommendation Engine
- AI Creator Assistant
- AI Subtitle
- AI Translation
- AI Ads Optimization
- AI Moderation

---

# 🚀 Deployment

GitHub

↓

GitHub Actions

↓

Docker Build

↓

Coolify

↓

OVH VPS

↓

Production

---

# 📈 Scalability

Target

- 10M+ Users
- 100K Concurrent Users

Architecture

- Redis Cache
- ClickHouse Analytics
- Cloudflare CDN
- Modular Backend

---

# 🔒 Security

- JWT
- Better Auth
- HTTPS
- Input Validation
- Rate Limiting
- Secure Cookies
- Environment Variables
- Payment Verification

---

# 📜 Architecture Policy

This architecture is LOCKED.

AI assistants are NOT allowed to:

- Replace frameworks
- Replace databases
- Replace storage
- Replace deployment
- Convert to microservices
- Introduce GraphQL

without approval from the project owner.

All future code generation must strictly follow this architecture.

© CakeDigit
