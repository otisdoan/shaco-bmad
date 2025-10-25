# Supabase Database Setup

This directory contains database migrations for the Shoca e-commerce platform.

## Setup Instructions

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in project details:
   - **Project Name:** Shoca
   - **Database Password:** (choose a strong password)
   - **Region:** Choose closest to your users
5. Click "Create new project"

### 2. Get Project Credentials

After project creation, go to **Settings > API** and copy:

- Project URL
- `anon/public` key

Add these to your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run Database Migration

**Option A: Using Supabase Dashboard**

1. Go to **SQL Editor** in Supabase dashboard
2. Click "New Query"
3. Copy contents of `supabase/migrations/001_initial_schema.sql`
4. Paste into SQL Editor
5. Click "Run"

**Option B: Using Supabase CLI** (if installed)

```bash
supabase db push
```

### 4. Seed Initial Data (Optional)

You may want to add some initial categories and products for testing.

### 5. Configure Authentication

In Supabase Dashboard:

1. Go to **Authentication > Settings**
2. Enable **Email** provider
3. Set **Site URL** to your development URL (e.g., `http://localhost:3000`)
4. Add **Redirect URLs**:
   - `http://localhost:3000/auth/callback`
   - `http://localhost:3000/api/auth/verify-student/confirm`

### 6. Configure Email Templates

1. Go to **Authentication > Email Templates**
2. Customize email templates for:
   - Confirm signup
   - Change email address
   - Reset password

## Database Schema Overview

### Core Tables

- **profiles** - User profile information
- **student_verifications** - Student verification records
- **categories** - Product categories
- **products** - Product information
- **product_images** - Product images
- **product_variants** - Size/color variants
- **cart_items** - Shopping cart
- **addresses** - User shipping addresses
- **orders** - Order records
- **order_items** - Order line items
- **reviews** - Product reviews

### Security

- Row Level Security (RLS) enabled on all tables
- Policies enforce user-specific data access
- Public read access for products and categories
- User-specific write access for orders, cart, addresses

## Next Steps

After database setup:

1. Test authentication flow
2. Add sample products via Supabase dashboard or API
3. Test student verification flow
4. Test shopping cart functionality

## Troubleshooting

### Migration Errors

If you get errors during migration:

1. Check if tables already exist
2. Drop existing tables if needed (careful in production!)
3. Re-run migration

### RLS Policy Issues

If you get permission errors:

1. Check RLS policies in Supabase dashboard
2. Verify user is authenticated
3. Check policy conditions match your use case
