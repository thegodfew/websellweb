-- -----------------------------------------------------------------------------
-- SEED DATA FOR TESTING
-- -----------------------------------------------------------------------------

-- Clear existing data (Optional, safe for seed file)
TRUNCATE products CASCADE;

-- -----------------------------------------------------------------------------
-- 1. Product: "E-Commerce Super Suite" (Web & Mobile)
-- -----------------------------------------------------------------------------
INSERT INTO products (
    id, product_code, name, slug, status, 
    primary_track, product_type, price, 
    short_description, full_description,
    download_method, google_drive_url, system_file_url,
    is_featured, view_count, buy_count
) VALUES (
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'PJ-WM-001', 'E-Commerce Super Suite', 'ecommerce-super-suite', 'published',
    'all', 'web_mobile', 5900.00,
    'ระบบร้านค้าออนไลน์ครบวงจร รองรับทั้งเว็บไซต์และแอปพลิเคชันมือถือ พร้อมระบบจัดการหลังบ้าน',
    '<h1>E-Commerce Super Suite</h1><p>โซลูชันอีคอมเมิร์ซที่สมบูรณ์แบบที่สุด มาพร้อมกับ:</p><ul><li>Web Storefront (Next.js)</li><li>Mobile App (Flutter)</li><li>Admin Dashboard</li></ul>',
    'both', 'https://drive.google.com/drive/folders/example-link-1', 'secure/products/ecommerce-suite.zip',
    TRUE, 1500, 45
);

-- Media
INSERT INTO product_media (product_id, media_type, url, is_cover, sort_order) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'image', 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=800', TRUE, 0),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'image', 'https://images.unsplash.com/photo-1556742102-fab37cb697bc?auto=format&fit=crop&q=80&w=800', FALSE, 1);

-- Features
INSERT INTO product_features (product_id, text, is_highlight, sort_order) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'รองรับ Next.js 14 และ Flutter 3.0', TRUE, 0),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'ระบบตะกร้าสินค้าและชำระเงินสมบูรณ์แบบ', TRUE, 1),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'เชื่อมต่อ Supabase Database', FALSE, 2);


-- -----------------------------------------------------------------------------
-- 2. Product: "Modern Admin Dashboard" (Web Only)
-- -----------------------------------------------------------------------------
INSERT INTO products (
    id, product_code, name, slug, status, 
    primary_track, product_type, price, 
    short_description, full_description,
    download_method, system_file_url,
    is_featured, view_count, buy_count
) VALUES (
    'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380b22', 'PJ-W-002', 'Modern Admin Dashboard', 'modern-admin-dashboard', 'published',
    'website', 'web', 1290.00,
    'เทมเพลตหลังบ้านดีไซน์สวย ทันสมัย ใช้งานง่าย สร้างด้วย React และ Tailwind CSS',
    '<p>จัดการข้อมูลได้ง่ายขึ้นด้วย <strong>Modern Admin Dashboard</strong> รูปแบบ Dark Mode พร้อมใช้ Components มากกว่า 50 แบบ</p>',
    'system', 'secure/products/admin-dashboard.zip',
    FALSE, 850, 20
);

-- Media
INSERT INTO product_media (product_id, media_type, url, is_cover, sort_order) VALUES
('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380b22', 'image', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800', TRUE, 0);

-- Features
INSERT INTO product_features (product_id, text, is_highlight, sort_order) VALUES
('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380b22', 'Responsive Design 100%', TRUE, 0),
('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380b22', 'Dark / Light Mode Support', TRUE, 1);


-- -----------------------------------------------------------------------------
-- 3. Product: "Fitness Tracker Pro" (Mobile Only)
-- -----------------------------------------------------------------------------
INSERT INTO products (
    id, product_code, name, slug, status, 
    primary_track, product_type, price, 
    short_description, full_description,
    download_method, google_drive_url,
    is_featured, view_count, buy_count
) VALUES (
    'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c33', 'PJ-M-003', 'Fitness Tracker Pro', 'fitness-tracker-pro', 'published',
    'mobile', 'mobile', 2500.00,
    'Source code แอปพลิเคชันออกกำลังกาย นับก้าว และคำนวณแคลอรี่ เขียนด้วย Swift และ Kotlin',
    '<p>เริ่มต้นสร้างแอปสุขภาพของคุณได้ทันที รองรับการเชื่อมต่อกับ HealthKit และ Google Fit</p>',
    'google_drive', 'https://drive.google.com/drive/folders/example-link-fitness',
    TRUE, 2100, 68
);

-- Media
INSERT INTO product_media (product_id, media_type, url, is_cover, sort_order) VALUES
('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c33', 'image', 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=800', TRUE, 0);

-- Features
INSERT INTO product_features (product_id, text, is_highlight, sort_order) VALUES
('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c33', 'Native Performance', TRUE, 0),
('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c33', 'HealthKit Integration', TRUE, 1),
('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c33', 'Offline Mode', FALSE, 2);
