-- Add Product Images for All Products
-- Migration: 003_add_product_images
-- Created: 2024

-- Using Unsplash placeholder images for demo
-- In production, replace with actual product images

DO $$
DECLARE
    product_record RECORD;
    img_url TEXT;
BEGIN
    -- Loop through all products
    FOR product_record IN SELECT id, slug, name FROM public.products WHERE is_active = true
    LOOP
        -- Get category-specific image URL
        SELECT INTO img_url CASE
            WHEN p.category_id IS NOT NULL THEN
                CASE 
                    WHEN c.slug = 't-shirts' THEN 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop'
                    WHEN c.slug = 'jeans' THEN 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop'
                    WHEN c.slug = 'dresses' THEN 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop'
                    WHEN c.slug = 'shoes' THEN 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=500&fit=crop'
                    WHEN c.slug = 'jackets' THEN 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop'
                    ELSE 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&h=500&fit=crop'
                END
            ELSE 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&h=500&fit=crop'
        END
        FROM public.products p
        LEFT JOIN public.categories c ON p.category_id = c.id
        WHERE p.id = product_record.id;

        -- Insert main product image
        INSERT INTO public.product_images (product_id, image_url, alt_text, display_order)
        VALUES (product_record.id, img_url, product_record.name || ' - Main Image', 1)
        ON CONFLICT DO NOTHING;

        -- Add 2-3 additional images for variety (optional)
        -- You can add more images by uncommenting below:
        
        -- INSERT INTO public.product_images (product_id, image_url, alt_text, display_order)
        -- VALUES (product_record.id, img_url, product_record.name || ' - View 2', 2)
        -- ON CONFLICT DO NOTHING;
        
    END LOOP;
END $$;
