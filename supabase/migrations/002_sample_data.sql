-- Sample Data for Shoca E-commerce Platform
-- Migration: 002_sample_data
-- Created: 2024

-- Insert Categories
INSERT INTO public.categories (name, slug, description) VALUES
('T-Shirts', 't-shirts', 'Comfortable cotton t-shirts for everyday wear'),
('Jeans', 'jeans', 'Classic denim jeans in various fits'),
('Dresses', 'dresses', 'Stylish dresses for casual and formal occasions'),
('Shoes', 'shoes', 'Comfortable and trendy footwear'),
('Accessories', 'accessories', 'Bags, hats, and other accessories'),
('Jackets', 'jackets', 'Cozy jackets and outerwear')
ON CONFLICT (slug) DO NOTHING;

-- Insert Sample Products

-- Get category IDs for reference
DO $$
DECLARE
    tshirts_id UUID;
    jeans_id UUID;
    dresses_id UUID;
    shoes_id UUID;
    jackets_id UUID;
BEGIN
    SELECT id INTO tshirts_id FROM public.categories WHERE slug = 't-shirts';
    SELECT id INTO jeans_id FROM public.categories WHERE slug = 'jeans';
    SELECT id INTO dresses_id FROM public.categories WHERE slug = 'dresses';
    SELECT id INTO shoes_id FROM public.categories WHERE slug = 'shoes';
    SELECT id INTO jackets_id FROM public.categories WHERE slug = 'jackets';

    -- Insert T-Shirts
    INSERT INTO public.products (name, slug, description, price, student_price, category_id, stock_quantity) VALUES
    ('Classic White Tee', 'classic-white-tee', 'Soft cotton t-shirt in classic white', 24.99, 19.99, tshirts_id, 50),
    ('Black Basic Tee', 'black-basic-tee', 'Essential black t-shirt for your wardrobe', 24.99, 19.99, tshirts_id, 50),
    ('Navy Blue Tee', 'navy-blue-tee', 'Comfortable navy blue cotton tee', 24.99, 19.99, tshirts_id, 50),
    ('Graphic Print Tee', 'graphic-print-tee', 'Trendy graphic print t-shirt', 29.99, 24.99, tshirts_id, 30);

    -- Insert Jeans
    INSERT INTO public.products (name, slug, description, price, student_price, category_id, stock_quantity) VALUES
    ('Slim Fit Jeans', 'slim-fit-jeans', 'Classic slim fit denim jeans', 49.99, 39.99, jeans_id, 40),
    ('Ripped Denim Jeans', 'ripped-denim-jeans', 'Trendy ripped knee jeans', 54.99, 44.99, jeans_id, 30),
    ('Straight Leg Jeans', 'straight-leg-jeans', 'Classic straight leg fit jeans', 49.99, 39.99, jeans_id, 40),
    ('High Waist Jeans', 'high-waist-jeans', 'Flattering high waist jeans', 52.99, 42.99, jeans_id, 35);

    -- Insert Dresses
    INSERT INTO public.products (name, slug, description, price, student_price, category_id, stock_quantity) VALUES
    ('Floral Summer Dress', 'floral-summer-dress', 'Beautiful floral print summer dress', 39.99, 32.99, dresses_id, 25),
    ('Little Black Dress', 'little-black-dress', 'Classic LBD perfect for any occasion', 44.99, 37.99, dresses_id, 25),
    ('Casual Midi Dress', 'casual-midi-dress', 'Comfortable everyday midi dress', 34.99, 29.99, dresses_id, 30),
    ('Party Sequin Dress', 'party-sequin-dress', 'Sparkly sequin dress for special events', 54.99, 44.99, dresses_id, 15);

    -- Insert Shoes
    INSERT INTO public.products (name, slug, description, price, student_price, category_id, stock_quantity) VALUES
    ('White Canvas Sneakers', 'white-canvas-sneakers', 'Classic white canvas sneakers', 49.99, 39.99, shoes_id, 60),
    ('Black Leather Boots', 'black-leather-boots', 'Stylish black leather ankle boots', 69.99, 57.99, shoes_id, 40),
    ('Comfortable Flats', 'comfortable-flats', 'Everyday comfortable ballet flats', 34.99, 29.99, shoes_id, 50),
    ('Athletic Running Shoes', 'athletic-running-shoes', 'High-performance running shoes', 79.99, 65.99, shoes_id, 40);

    -- Insert Jackets
    INSERT INTO public.products (name, slug, description, price, student_price, category_id, stock_quantity) VALUES
    ('Denim Jacket', 'denim-jacket', 'Classic blue denim jacket', 59.99, 49.99, jackets_id, 35),
    ('Hooded Sweatshirt', 'hooded-sweatshirt', 'Cozy hooded sweatshirt', 44.99, 37.99, jackets_id, 45),
    ('Leather Jacket', 'leather-jacket', 'Stylish black leather jacket', 89.99, 74.99, jackets_id, 20),
    ('Waterproof Windbreaker', 'waterproof-windbreaker', 'Lightweight waterproof jacket', 54.99, 44.99, jackets_id, 30);

    -- Note: Product images would need to be added separately
    -- You can add sample image URLs to product_images table after products are created
END $$;
