#  Deployment Guide

Version: 1.0.0

Status: ACTIVE

This document defines the official deployment architecture.

Every AI assistant and developer MUST follow this deployment guide.

---

# Deployment Philosophy

Deployment must be:

- Simple
- Reliable
- Repeatable
- Secure
- Scalable
- Automated

No manual production changes.

Everything must be version controlled.

---

# Production Infrastructure

Hosting

-  VPS

Deployment

- Coolify

Version Control

- GitHub

Containerization

- Docker

Reverse Proxy

- Nginx

CDN

- Cloudflare

Storage

- Cloudflare R2

---

# Domain Structure

## Main Website

https://banglastudent.com

Purpose

- Landing Page
- Marketing
- Download App
- Documentation
- Blog

---

## Backend API

https://api.banglastudent.com

Purpose

- Express.js Backend
- REST API
- Authentication
- Business Logic

---



# Server Architecture

 VPS

↓

Docker

↓

Coolify

↓

Express.js Backend

↓

PostgreSQL

↓

Redis

↓

ClickHouse

↓

BullMQ

↓

FFmpeg

---

# Docker Policy

Every service must run in Docker.

Examples

Backend

Database

Redis

ClickHouse

FFmpeg Workers

Media Server

Never install production software directly on the host OS.

---

# Environment Variables

Use

.env

Never commit:

Passwords

API Keys

JWT Secrets

Database Passwords

Service Tokens

Always use environment variables.

---

# GitHub Workflow

main

↓

Production

develop

↓

Development

feature/*

↓

Feature Development

hotfix/*

↓

Emergency Fixes

release/*

↓

Production Release

---

# GitHub Actions

Every push should automatically:

Install dependencies

↓

Run TypeScript check

↓

Run ESLint

↓

Run tests

↓

Build project

↓

Build Docker image

↓

Deploy to Coolify

If any step fails

Deployment MUST stop.

---

# Coolify Rules

Coolify is the official deployment platform.

Use:

Docker Compose

Environment Variables

Automatic GitHub Deployment

Health Checks

Never deploy manually unless required.

---

# Nginx

Responsibilities

HTTPS

Reverse Proxy

Compression

Caching Headers

Security Headers

Rate Limiting

Never expose internal ports publicly.

---

# Cloudflare

Use for:

DNS

CDN

Caching

DDoS Protection

SSL

WAF

Always enable HTTPS.

---

# Cloudflare R2

Store

Videos

Images

Thumbnails

Avatars

Creator Assets

Do not store media files on the VPS.

---

# PostgreSQL

Private Docker Network

No Public Access

Daily Backup

Health Monitoring

---

# Redis

Private Docker Network

Persistence Enabled

Health Monitoring

---

# ClickHouse

Private Docker Network

Used only for analytics.

---

# BullMQ

Used for

Video Processing

Notifications

AI Jobs

Background Tasks

---

# FFmpeg Workers

Responsibilities

Video Compression

Thumbnail Generation

Resolution Conversion

Preview Generation

---

# Self-Hosted Media Server

Own Infrastructure

No third-party live service

Supports

WebRTC

Socket.IO Signaling

Audio Rooms

Video Calls

Group Calls

PK Battles

---

# Monitoring

Monitor

CPU

Memory

Disk

Database

Redis

ClickHouse

Docker Containers

Media Server

Queue Workers

API Response Time

---

# Logging

Log

API Requests

Authentication

Payments

Errors

Background Jobs

Never log

Passwords

JWT

Payment Tokens

---

# Backup Strategy

PostgreSQL

Daily

Redis

Daily

ClickHouse

Weekly

Cloudflare R2

Versioning Enabled

Configuration Files

GitHub Repository

---

# Disaster Recovery

Restore

Database

Redis

ClickHouse

Docker

Environment Variables

Media Server

within defined recovery procedures.

---

# Security

HTTPS Only

JWT Validation

Rate Limiting

Firewall

Fail2Ban

Cloudflare WAF

Environment Variables

Regular Security Updates

---

# Deployment Checklist

Before Production

All tests pass

↓

Documentation updated

↓

Database migration verified

↓

Docker build successful

↓

Environment variables verified

↓

Coolify deployment successful

↓

Health checks pass

↓

Production release approved

---

# AI Rules

AI assistants MUST

Generate Docker-ready code.

Generate Coolify-compatible deployment.

Never change deployment architecture.

Never introduce Kubernetes.

Never replace Docker.

Never replace Coolify.

Never expose databases publicly.

---

# Final Rule

This deployment architecture is permanently locked.

Only the project owner may approve deployment changes.

© MomentFlix

All Rights Reserved.
