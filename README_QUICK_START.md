# Quick Start Guide

## ⚡ Fast Setup (5 minutes)

### Current Status

Your app is ready but needs database setup to work properly.

### What's Working

✅ Next.js app is set up  
✅ All components are created  
✅ All pages are implemented  
✅ Database schema is ready  
✅ Sample data SQL files are ready

### What's Missing

❌ Supabase database connection  
❌ Product data in database

## 🔧 Setup Steps

### Option 1: Interactive Setup (Recommended)

Run the setup script:

```bash
./SETUP_SUPABASE.sh
```

Or follow these manual steps:

### Option 2: Manual Setup

#### 1. Create Supabase Account

1. Go to https://supabase.com
2. Sign up (free account works fine)
3. Create a new project named "Shoca"

#### 2. Get Your Credentials

In Supabase Dashboard > Settings > API, copy:

- Project URL (e.g., `https://xxxxx.supabase.co`)
- anon/public key (starts with `eyJ...`)

#### 3. Create .env.local File

```bash
# Create the file
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=YOUR_PROJECT_URL_HERE
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY_HERE
NEXT_PUBLIC_BASE_URL=http://localhost:3000
EOF
```

Replace `YOUR_PROJECT_URL_HERE` and `YOUR_ANON_KEY_HERE` with actual values.

#### 4. Run Database Migrations

In Supabase Dashboard > SQL Editor:

**Migration 1:** Copy and run `supabase/migrations/001_initial_schema.sql`

- Creates all tables and relationships

**Migration 2:** Copy and run `supabase/migrations/002_sample_data.sql`

- Adds 6 categories and 20 products

**Migration 3:** Copy and run `supabase/migrations/003_add_product_images.sql`

- Adds product images

#### 5. Start the App

```bash
npm run dev
```

Open http://localhost:3000

## ✅ Verify Everything Works

1. **Homepage** - http://localhost:3000

   - Should show categories and products

2. **Category Page** - http://localhost:3000/categories

   - Should show all 6 categories

3. **Product Detail** - http://localhost:3000/products/classic-white-tee

   - Should show product images, price, and details

4. **Search** - http://localhost:3000/search?q=jeans
   - Should show search results

## 🐛 Troubleshooting

### "Product Not Found" Error

This means data is missing. Verify:

1. All 3 migrations ran successfully
2. Check Supabase Table Editor:
   - `categories` table has 6 rows
   - `products` table has 20 rows
   - `product_images` table has 20 rows

### "Cannot connect to database"

Check:

1. `.env.local` file exists and has correct values
2. Supabase project is active
3. Anon key is correct

### Images not loading

Check:

1. `next.config.ts` has Unsplash configured (already done)
2. `003_add_product_images.sql` migration ran
3. Browser DevTools Console for errors

## 📚 More Help

- Full installation guide: `INSTALLATION.md`
- Troubleshooting: `TROUBLESHOOTING.md`
- Database setup: `DATABASE_SETUP.md`

## 🎉 Next Steps

Once the app is working:

1. Customize product images
2. Add more products
3. Test all features
4. Deploy to Vercel
