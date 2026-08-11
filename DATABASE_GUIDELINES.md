#  Database Guidelines

Version: 1.0.0

Status: ACTIVE

This document defines the official database standards.

Every AI assistant and developer MUST follow these rules.

---

# Database Philosophy

The database must be:

- Production Ready
- Highly Scalable
- Secure
- Normalized
- Fast
- Easy to Maintain

Never design a database only for MVP.

Always design for millions of users.

---

# Official Database Stack

Primary Database

PostgreSQL

ORM

Drizzle ORM

Cache

Redis

Analytics

ClickHouse

Queue

BullMQ

Never replace these technologies.

---

# Naming Convention

Tables

Plural

Examples

users

videos

episodes

wallets

transactions

campaigns

messages

followers

Never use singular table names.

---

Columns

snake_case

Examples

created_at

updated_at

user_id

episode_id

coin_balance

---

Primary Key

Always

id

UUID

---

Foreign Keys

Always

table_id

Examples

user_id

video_id

campaign_id

wallet_id

---

Timestamp Columns

Every table MUST contain

created_at

updated_at

Soft delete tables also include

deleted_at

---

Required Tables

Authentication

users

sessions

accounts

verification_tokens

---

Wallet

wallets

transactions

coin_packs

coin_purchases

episode_unlocks

rewarded_ads

tips

gifts

diamonds

---

Payments

subscriptions

payment_transactions

google_play_receipts

webhook_logs

---

Social

followers

friend_requests

stories

story_views

posts

post_likes

post_comments

hashtags

mentions

notifications

---

Messaging

conversations

conversation_members

messages

message_reactions

message_reads

---

Live Platform

live_rooms

live_participants

live_gifts

live_sessions

pk_battles

audio_rooms

room_members

---

Advertising

advertisers

campaigns

ad_groups

ads

ad_events

campaign_reports

billing

---

AI

recommendations

ai_events

ai_models

ai_logs

moderation_logs

subtitle_jobs

translation_jobs

---

Administration

admin_users

roles

permissions

audit_logs

system_logs

reports

---

Indexes

Always create indexes for

email

username

phone

created_at

updated_at

status

user_id

video_id

campaign_id

conversation_id

Never forget indexes.

---

Unique Constraints

Apply to

email

username

phone

campaign_slug

series_slug

video_slug

---

Relationships

Always use foreign keys.

Never store duplicate data.

Normalize where appropriate.

---

Transactions

Must be used for

Wallet

Payments

Coin purchases

Revenue

Withdrawals

Subscriptions

Gift transfers

Never perform financial operations without transactions.

---

Drizzle ORM Rules

Always use

schema.ts

relations.ts

Never write schema inside controllers.

Use

Repository Pattern

Database Layer

Service Layer

---

Migration Rules

Every schema change

↓

New migration

↓

Review

↓

Deploy

Never modify old migrations.

---

Query Rules

Prefer

Drizzle Query Builder

Avoid raw SQL.

Raw SQL only when performance requires it.

---

Pagination

Never return unlimited rows.

Always paginate.

Default

20

Maximum

100

---

Caching

Use Redis for

Sessions

OTP

Trending videos

Popular creators

Recommendations

Coin packs

Subscription plans

Never cache sensitive data.

---

Analytics

Use ClickHouse for

Views

Watch time

Ad analytics

Revenue analytics

Creator analytics

Never overload PostgreSQL with analytics.

---

Soft Delete

Use

deleted_at

Never permanently delete business-critical data.

---

File References

Store ONLY metadata.

Example

video_url

thumbnail_url

storage_key

Actual files stay in Cloudflare R2.

---

Security

Never store

Passwords in plain text

OTP

Access tokens

Payment secrets

Hash passwords.

Encrypt sensitive information.

---

Performance

Always

Use indexes

Optimize joins

Avoid N+1 queries

Use pagination

Cache expensive queries

Monitor slow queries

---

Backups

Daily PostgreSQL backups

Redis snapshots

ClickHouse backups

Weekly backup verification

---

Documentation

Every new table requires

Purpose

Columns

Relationships

Indexes

Migration

Documentation

---

AI Rules

AI assistants MUST

Follow these standards.

Never redesign schema.

Never rename tables.

Never change relationships.

Never replace Drizzle ORM.

Never generate inconsistent naming.

---

Future Expansion

Design database to support

100M Users

1B Videos

10M Live Sessions

Millions of concurrent users

without redesigning schema.

---

Final Rule

This document defines the official database architecture.

If generated code conflicts with this document,

THIS DOCUMENT WINS.

© MomentFlix

All Rights Reserved.
