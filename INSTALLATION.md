# Installation Guide

## Quick Start

### 1. Clone and Install Dependencies

```bash
# Clone repository
git clone <your-repo-url>
cd libary-bmad

# Install dependencies
npm install
```

### 2. Set Up Supabase

#### Create Supabase Project

1. Go to https://supabase.com
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - **Project Name:** Shoca
   - **Database Password:** (choose strong password)
   - **Region:** Choose closest region
5. Click "Create new project"

#### Get API Credentials

1. Go to **Settings > API**
2. Copy these values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

#### Create Environment File

Create `.env.local` in project root:

```bash
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY-HERE
NEXT_PUBLIC_BASE_URL=http://localhost:3000
EOF
```

Replace `YOUR-PROJECT-ID` and `YOUR-ANON-KEY-HERE` with actual values.

### 3. Run Database Migrations

#### In Supabase Dashboard:

1. Go to **SQL Editor** (left sidebar)
2. Click **"New Query"**
3. Copy and paste contents of `supabase/migrations/001_initial_schema.sql`
4. Click **"Run"** (or press Cmd+Enter)
5. Wait for success message

6. Click **"New Query"** again
7. Copy and paste contents of `supabase/migrations/002_sample_data.sql`
8. Click **"Run"**

9. Click **"New Query"** again
10. Copy and paste contents of `supabase/migrations/003_add_product_images.sql`
11. Click **"Run"**

#### Verify Data

Go to **Table Editor** in Supabase Dashboard:

- Check `categories` table: Should have 6 rows
- Check `products` table: Should have 20 rows
- Check `product_images` table: Should have 20 rows

### 4. Run the Application

```bash
# Start development server
npm run dev
```

Open browser to: http://localhost:3000

### 5. Test the Application

#### Homepage

- URL: http://localhost:3000
- Should show: Navigation, hero section, categories, featured products

#### Browse Categories

- URL: http://localhost:3000/categories
- Should show: Grid of 6 categories
- Click on "T-Shirts" to see products

#### Product Detail

- URL: http://localhost:3000/products/classic-white-tee
- Should show: Product images, details, price, add to cart

#### Search

- URL: http://localhost:3000/search?q=jeans
- Should show: Search results

#### Authentication

- Sign Up: http://localhost:3000/signup
- Login: http://localhost:3000/login
- Forgot Password: http://localhost:3000/forgot-password

## Troubleshooting

### Issue: "Cannot connect to database"

**Solution:**

1. Verify `.env.local` file exists
2. Check Supabase credentials are correct
3. Ensure Supabase project is active
4. Check internet connection

### Issue: "No products showing"

**Solution:**

1. Verify migrations ran successfully
2. Check `products` table has data
3. Ensure products have `is_active = true`
4. Check RLS policies in Supabase

### Issue: "Product images not loading"

**Solution:**

1. Verify `003_add_product_images.sql` migration ran
2. Check `product_images` table has data
3. Verify image URLs are accessible
4. Try refreshing page (Ctrl+Shift+R)

### Issue: Port already in use

**Solution:**

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

## Production Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Deploy

### Update Supabase Settings

In Supabase Dashboard:

1. Go to **Authentication > URL Configuration**
2. Add production URL to **Redirect URLs**
3. Update **Site URL** to production domain

## Next Steps

After installation:

1. Test all features
2. Add custom product images
3. Configure email templates in Supabase
4. Set up custom domain
5. Add analytics and monitoring

## Support

For issues or questions:

1. Check `TROUBLESHOOTING.md`
2. Check Supabase Dashboard for errors
3. Check browser console for client errors
4. Check terminal for server errors
