# Troubleshooting Guide

## Product Detail Page Not Working

### Common Issues:

#### 1. No Data in Database

**Symptom:** Blank page or "Product Not Found"

**Solution:**

1. Go to Supabase Dashboard
2. Run migrations in SQL Editor:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_sample_data.sql`
3. Verify data exists in `products` table

#### 2. Missing Environment Variables

**Symptom:** Error connecting to database

**Check:** Create `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

#### 3. RLS Policies Blocking Access

**Symptom:** Empty results even with data

**Solution:**

- Check RLS policies in Supabase
- Ensure policies allow public read access to products

#### 4. Wrong URL

**Symptom:** 404 error

**Check:**

- Product slug matches database
- URL format: `/products/classic-white-tee` (not `/product/classic-white-tee`)

#### 5. Check Console Logs

**Debug Steps:**

1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for failed requests
4. Check terminal output for server errors

### Test Data URLs

After running migrations, test these URLs:

- `/products/classic-white-tee`
- `/products/black-basic-tee`
- `/products/slim-fit-jeans`
- `/products/floral-summer-dress`
- `/products/white-canvas-sneakers`

### Quick Fixes

1. **Restart dev server:**

   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

2. **Clear Next.js cache:**

   ```bash
   rm -rf .next
   npm run dev
   ```

3. **Check database connection:**
   - Verify Supabase project is active
   - Check API keys in Supabase Dashboard
   - Test connection in Supabase Dashboard

### Still Not Working?

1. Check browser console for errors
2. Check terminal for server errors
3. Verify migrations ran successfully
4. Check RLS policies in Supabase
5. Verify product slugs in database match URLs
