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
