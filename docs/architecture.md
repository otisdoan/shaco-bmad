# Shoca Fullstack Architecture Document

**Project:** Shoca E-commerce Platform  
**Version:** 1.0  
**Date:** 2024  
**Status:** Draft  
**Author:** Architect (Winston)

---

## Introduction

This document outlines the complete fullstack architecture for Shoca, including backend systems, frontend implementation, and their integration. It serves as the single source of truth for AI-driven development, ensuring consistency across the entire technology stack.

---

## High Level Architecture

### Technical Summary

Shoca is architected as a modern fullstack web application leveraging Next.js 14 with App Router for both frontend presentation and backend API logic, deployed as serverless functions on Vercel. The application uses Supabase as its backend-as-a-service (BaaS) platform, providing PostgreSQL database, authentication, real-time subscriptions, and storage capabilities through a single unified API.

### Platform and Infrastructure

- **Hosting:** Vercel (serverless Next.js deployment)
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage
- **Payments:** Stripe
- **Email:** Resend

---

## Database Schema

### Users Table

- id (UUID, primary key)
- email (string, unique)
- password_hash (string)
- student_verified (boolean)
- created_at (timestamp)

### Products Table

- id (UUID, primary key)
- name (string)
- description (text)
- price (decimal)
- student_price (decimal)
- category (string)
- created_at (timestamp)

### Orders Table

- id (UUID, primary key)
- user_id (UUID, foreign key to users)
- total (decimal)
- status (string)
- created_at (timestamp)

---

## API Design

### REST Endpoints

- GET /api/products - List products
- POST /api/orders - Create order
- GET /api/orders/:id - Get order details

---

## Security

- HTTPS enforcement
- Password hashing with bcrypt
- JWT authentication
- Rate limiting on API routes

---

## Development Guidelines

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Jest for testing

---

_Document created using the BMAD-METHOD™ Architecture framework_
