-- 1. Ensure the column exists
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS category text;

-- 2. Insert Sample Data for EACH Category
-- Using ON CONFLICT DO NOTHING to avoid duplicates if run multiple times based on slug

INSERT INTO public.products (
    name, 
    slug, 
    short_description, 
    full_description, 
    price, 
    status, 
    product_type, 
    primary_track, 
    category, 
    product_code, 
    is_digital, 
    download_method, 
    currency,
    is_download_enabled,
    license_type,
    availability_type
) VALUES 
-- 1. E-Commerce
(
    'UltraShop E-commerce', 
    'ultrashop-ecommerce', 
    'Full featured e-commerce template with cart and checkout.', 
    'A complete solution for your online store.', 
    49.00, 
    'published', 
    'web', 
    'website', 
    'ecommerce', 
    'ECOMM-001', 
    true, 
    'system', 
    'USD',
    true,
    'personal',
    'unlimited'
),
-- 2. Admin Template
(
    'AdminPro Dashboard', 
    'adminpro-dashboard', 
    'Modern admin dashboard with charts and tables.', 
    'Clean and responsive admin template for your SaaS.', 
    39.00, 
    'published', 
    'web', 
    'website', 
    'dashboard', 
    'DASH-001', 
    true, 
    'system', 
    'USD',
    true,
    'personal',
    'unlimited'
),
-- 3. Business
(
    'CorpBiz Corporate', 
    'corpbiz-corporate', 
    'Professional corporate website for agencies.', 
    'Build trust with your clients using this professional theme.', 
    29.00, 
    'published', 
    'web', 
    'website', 
    'business', 
    'BIZ-001', 
    true, 
    'system', 
    'USD',
    true,
    'personal',
    'unlimited'
),
-- 4. Landing Page
(
    'LaunchPad Landing', 
    'launchpad-landing', 
    'High conversion landing page for apps.', 
    'Boost your conversion rates with this optimized landing page.', 
    19.00, 
    'published', 
    'web', 
    'website', 
    'landing', 
    'LAND-001', 
    true, 
    'system', 
    'USD',
    true,
    'personal',
    'unlimited'
),
-- 5. Portfolio
(
    'DevFolio Resume', 
    'devfolio-resume', 
    'Minimalist portfolio for developers.', 
    'Showcase your work and skills in style.', 
    15.00, 
    'published', 
    'web', 
    'website', 
    'portfolio', 
    'PORT-001', 
    true, 
    'system', 
    'USD',
    true,
    'personal',
    'unlimited'
),
-- 6. Blog
(
    'TechNews Blog', 
    'technews-blog', 
    'Modern magazine style blog template.', 
    'Perfect for tech news, lifestyle, or personal blogs.', 
    25.00, 
    'published', 
    'web', 
    'website', 
    'blog', 
    'BLOG-001', 
    true, 
    'system', 
    'USD',
    true,
    'personal',
    'unlimited'
),
-- 7. Education
(
    'EduLearn LMS', 
    'edulearn-lms', 
    'Learning Management System template.', 
    'Create your own online course platform.', 
    59.00, 
    'published', 
    'web', 
    'website', 
    'education', 
    'EDU-001', 
    true, 
    'system', 
    'USD',
    true,
    'personal',
    'unlimited'
),
-- 8. Booking
(
    'HotelBook System', 
    'hotelbook-system', 
    'Hotel and room booking system.', 
    'Manage reservations and rooms easily.', 
    45.00, 
    'published', 
    'web', 
    'website', 
    'booking', 
    'BOOK-001', 
    true, 
    'system', 
    'USD',
    true,
    'personal',
    'unlimited'
),
-- 9. Entertainment
(
    'GameZone Theme', 
    'gamezone-theme', 
    'Dark mode gaming community theme.', 
    'The best theme for gaming news and clans.', 
    30.00, 
    'published', 
    'web', 
    'website', 
    'entertainment', 
    'GAME-001', 
    true, 
    'system', 
    'USD',
    true,
    'personal',
    'unlimited'
),
-- 10. Tools
(
    'ImageConverter Tool', 
    'imageconverter-tool', 
    'Web-based image conversion tool.', 
    'Convert images between formats client-side.', 
    20.00, 
    'published', 
    'web', 
    'website', 
    'tools', 
    'TOOL-001', 
    true, 
    'system', 
    'USD',
    true,
    'personal',
    'unlimited'
)
ON CONFLICT (slug) DO UPDATE 
SET category = EXCLUDED.category;

-- 3. Insert Sample Media (Cover Images)
-- We need to look up IDs, but since we know slugs, we can use subqueries.
INSERT INTO public.product_media (product_id, media_type, url, is_cover, sort_order)
SELECT id, 'image', 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=800', true, 0 FROM public.products WHERE slug = 'ultrashop-ecommerce'
ON CONFLICT DO NOTHING;

INSERT INTO public.product_media (product_id, media_type, url, is_cover, sort_order)
SELECT id, 'image', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800', true, 0 FROM public.products WHERE slug = 'adminpro-dashboard'
ON CONFLICT DO NOTHING;

INSERT INTO public.product_media (product_id, media_type, url, is_cover, sort_order)
SELECT id, 'image', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800', true, 0 FROM public.products WHERE slug = 'corpbiz-corporate'
ON CONFLICT DO NOTHING;

INSERT INTO public.product_media (product_id, media_type, url, is_cover, sort_order)
SELECT id, 'image', 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=800', true, 0 FROM public.products WHERE slug = 'launchpad-landing'
ON CONFLICT DO NOTHING;

INSERT INTO public.product_media (product_id, media_type, url, is_cover, sort_order)
SELECT id, 'image', 'https://images.unsplash.com/photo-1507238691122-606abb90a00b?auto=format&fit=crop&q=80&w=800', true, 0 FROM public.products WHERE slug = 'devfolio-resume'
ON CONFLICT DO NOTHING;

INSERT INTO public.product_media (product_id, media_type, url, is_cover, sort_order)
SELECT id, 'image', 'https://images.unsplash.com/photo-1499750310159-52f0f837ce62?auto=format&fit=crop&q=80&w=800', true, 0 FROM public.products WHERE slug = 'technews-blog'
ON CONFLICT DO NOTHING;

INSERT INTO public.product_media (product_id, media_type, url, is_cover, sort_order)
SELECT id, 'image', 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800', true, 0 FROM public.products WHERE slug = 'edulearn-lms'
ON CONFLICT DO NOTHING;

INSERT INTO public.product_media (product_id, media_type, url, is_cover, sort_order)
SELECT id, 'image', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800', true, 0 FROM public.products WHERE slug = 'hotelbook-system'
ON CONFLICT DO NOTHING;

INSERT INTO public.product_media (product_id, media_type, url, is_cover, sort_order)
SELECT id, 'image', 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800', true, 0 FROM public.products WHERE slug = 'gamezone-theme'
ON CONFLICT DO NOTHING;

INSERT INTO public.product_media (product_id, media_type, url, is_cover, sort_order)
SELECT id, 'image', 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?auto=format&fit=crop&q=80&w=800', true, 0 FROM public.products WHERE slug = 'imageconverter-tool'
ON CONFLICT DO NOTHING;
