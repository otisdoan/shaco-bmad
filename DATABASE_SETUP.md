# Database Setup Guide

## Quick Start

### 1. Create Supabase Project

Visit [supabase.com](https://supabase.com) and create a new project named "Shoca".

### 2. Add Environment Variables

Create `.env.local` file in project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 3. Run Database Migration

1. Open Supabase Dashboard
2. Go to **SQL Editor**
3. Copy and paste contents of `supabase/migrations/001_initial_schema.sql`
4. Click **Run**

### 4. Configure Authentication

In Supabase Dashboard:

1. **Authentication > Settings**

   - Set Site URL: `http://localhost:3000`
   - Add Redirect URL: `http://localhost:3000/auth/callback`

2. **Authentication > Email Templates**
   - Customize email templates as needed

## Database Schema

See `supabase/migrations/001_initial_schema.sql` for complete schema.

### Key Tables:

- `profiles` - User profiles
- `products` - Product catalog
- `cart_items` - Shopping cart
- `orders` - Order history
- `reviews` - Product reviews
- `student_verifications` - Student verification records

## Next Steps

1. Add some test products via Supabase dashboard
2. Test user registration flow
3. Test student verification flow
4. Test shopping cart functionality

For detailed instructions, see `supabase/README.md`
