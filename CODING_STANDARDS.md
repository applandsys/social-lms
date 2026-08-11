#  Coding Standards

Version: 1.0.0

Status: ACTIVE

This document defines the official coding standards for the MomentFlix project.

Every AI coding assistant, developer, and contributor MUST follow these standards.

These rules apply to:

- Express.js Backend
- Next.js Applications
- React Native Applications
- Shared Packages

---

# 🎯 Coding Philosophy

All code must be:

- Production Ready
- Readable
- Reusable
- Maintainable
- Testable
- Modular
- Scalable
- Secure

Never write code only to "make it work."

Always build for long-term maintenance.

---

# General Rules

Always use:

- TypeScript
- Strict typing
- Small reusable functions
- Meaningful variable names
- Meaningful file names

Never use:

- any (unless absolutely required)
- var
- console.log in production
- duplicated code

---

# Naming Convention

Variables

camelCase

Example

userProfile

videoTitle

coinBalance

---

Functions

camelCase

Example

createUser()

uploadVideo()

calculateRevenue()

---

Classes

PascalCase

Example

UserService

WalletController

AdsEngine

---

Interfaces

Prefix with I

Example

IUser

IVideo

IWallet

---

Types

PascalCase

Example

UserResponse

WalletBalance

VideoUpload

---

Enums

PascalCase

Example

UserRole

PaymentStatus

CampaignStatus

---

Files

Use kebab-case

Examples

user-service.ts

wallet-controller.ts

video-upload.ts

---

Folders

Use lowercase

Examples

auth

wallet

videos

ads

analytics

---

# Folder Rules

Every module should follow this structure:

module/

controller/

service/

repository/

validator/

routes/

types/

utils/

constants/

index.ts

Do not mix responsibilities.

---

# API Rules

REST API only.

Every endpoint must:

Validate request

Validate response

Return consistent JSON

Handle errors

Never expose internal errors.

---

Standard Success Response

{
  "success": true,
  "message": "Operation successful",
  "data": {}
}

---

Standard Error Response

{
  "success": false,
  "message": "Something went wrong",
  "errors": []
}

---

# Validation

Always use:

Zod

Never trust client input.

Validate:

Body

Query

Params

Headers

---

# Error Handling

Always create custom errors.

Examples

ValidationError

AuthenticationError

NotFoundError

PaymentError

UploadError

Never throw raw Error.

---

# Logging

Backend

Use Pino.

Log:

Errors

Warnings

API Requests

Payments

Authentication

Never log:

Passwords

Tokens

OTP Codes

Sensitive data

---

# Authentication

Use Better Auth.

Always verify:

Authentication

Authorization

Permissions

Never trust client roles.

---

# Database

Use Drizzle ORM only.

Never write raw SQL unless necessary.

Always:

Use migrations

Use indexes

Use transactions

Optimize queries

---

# Transactions

Use database transactions for:

Payments

Wallet

Revenue

Withdrawals

Coin purchases

Subscriptions

---

# Caching

Use Redis for:

Sessions

OTP

Rate Limits

Frequently accessed data

Cache invalidation is mandatory.

---

# Performance

Always:

Use pagination

Lazy loading

Database indexes

Redis cache

Compression

Avoid N+1 queries.

---

# File Upload

Validate:

Type

Size

Extension

Scan metadata

Reject invalid files.

---

# Security

Always:

Sanitize input

Escape output

Use HTTPS

Validate JWT

Rate limit APIs

Protect against:

SQL Injection

XSS

CSRF

Brute Force

---

# React Component

Components should be:

Reusable

Small

Single Responsibility

Never place business logic inside UI components.

Use hooks.

---

# Next.js

Prefer:

Server Components

Server Actions

Use Client Components only when necessary.

---

# State Management

Client State

Zustand

Server State

TanStack Query

Do not mix responsibilities.

---

# Styling

Use:

Tailwind CSS

NativeWind

shadcn/ui

Never use inline styles unless required.

---

# Git Commit Format

Use Conventional Commits.

Examples

feat:

fix:

docs:

refactor:

test:

perf:

style:

build:

ci:

chore:

Examples

feat(wallet): add withdrawal request API

fix(auth): resolve Google login issue

docs(api): update wallet endpoints

---

# Pull Request Rules

Every PR must:

Compile

Pass TypeScript

Pass ESLint

Update documentation if required

Have a clear description

---

# Testing

Every important module must include:

Unit Tests

Integration Tests

API Tests

Never merge untested core modules.

---

# Documentation

Whenever a new feature is added:

Update:

CHANGELOG.md

API_GUIDELINES.md (if APIs changed)

DATABASE_GUIDELINES.md (if schema changed)

ROADMAP.md (if phase completed)

---

# AI Coding Rules

AI assistants must:

Follow PROJECT_CONSTITUTION.md

Follow ARCHITECTURE.md

Follow TECH_STACK.md

Follow AI_RULES.md

Never rewrite existing modules unless requested.

---

# Final Rule

Readable code is more important than clever code.

Consistency is more important than personal preference.

Long-term maintainability always wins.

© CakeDigit
All Rights Reserved.
