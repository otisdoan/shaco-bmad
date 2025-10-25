# Supabase Setup Complete Guide

## Quick Setup Steps

### 1. Run Database Migrations

Go to Supabase Dashboard > SQL Editor and run these files in order:

1. **001_initial_schema.sql** - Creates all tables, RLS policies, and indexes
2. **002_sample_data.sql** - Inserts sample categories and products

### 2. Verify Data

After running migrations, verify your data in Supabase Dashboard:

**Tables to check:**

- `categories` - Should have 6 categories
- `products` - Should have 20 products
- `product_images` - May be empty (add images separately)

### 3. Add Images (Optional)

To display product images, add image URLs to `product_images` table:

```sql
-- Example: Add image for first product
INSERT INTO public.product_images (product_id, image_url, alt_text, display_order)
SELECT id, 'https://placehold.co/500', 'Product image', 1
FROM public.products
WHERE slug = 'classic-white-tee';
```

Or use real product images from your storage (Supabase Storage).

## Sample Data Summary

### Categories (6 total)

1. T-Shirts
2. Jeans
3. Dresses
4. Shoes
5. Accessories
6. Jackets

### Products (20 total)

- **T-Shirts (4)** - Priced at $24.99 (student: $19.99)
- **Jeans (4)** - Priced at $49.99-54.99 (student discount available)
- **Dresses (4)** - Priced at $34.99-54.99
- **Shoes (4)** - Priced at $34.99-79.99
- **Jackets (4)** - Priced at $44.99-89.99

All products have:

- Regular price
- Student price (15-20% off)
- Stock quantities (15-60 units)
- Active status

## Testing the Application

After setup:

1. Visit `http://localhost:3000` to see the homepage
2. Browse categories at `/categories`
3. Search products at `/search?q=jeans`
4. View category products at `/categories/t-shirts`
5. Test authentication flows:
   - Sign up at `/signup`
   - Login at `/login`
   - Reset password at `/forgot-password`

## Next Steps

1. Set up Supabase Storage for product images
2. Upload real product images
3. Configure email templates in Supabase Dashboard
4. Test student verification flow
5. Continue implementing remaining stories

## Troubleshooting

**No products showing on homepage?**

- Check if products are marked as `is_active = true`
- Verify database connection in `.env.local`

**Authentication not working?**

- Check Supabase Auth settings
- Verify redirect URLs are configured
- Ensure environment variables are set correctly
