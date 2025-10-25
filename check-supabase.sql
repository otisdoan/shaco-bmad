-- Check if data exists
SELECT 'Products count:' as info, COUNT(*) as count FROM products
UNION ALL
SELECT 'Categories count:', COUNT(*) FROM categories
UNION ALL
SELECT 'Product images count:', COUNT(*) FROM product_images;

-- Check one product
SELECT id, name, slug, is_active FROM products LIMIT 5;
