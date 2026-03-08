-- RLS FIX: Grant public read access to products and related public data

-- 1. Products: Allow everyone to see published products
DROP POLICY IF EXISTS "Public products are viewable by everyone" ON products;
CREATE POLICY "Public products are viewable by everyone" 
ON products FOR SELECT 
USING (status = 'published');

-- 2. Product Media: Allow everyone to view media
DROP POLICY IF EXISTS "Public view media" ON product_media;
CREATE POLICY "Public view media" ON product_media FOR SELECT USING (true);

-- 3. Product Features: Allow everyone to view features
DROP POLICY IF EXISTS "Public view features" ON product_features;
CREATE POLICY "Public view features" ON product_features FOR SELECT USING (true);

-- 4. Product Technologies: Allow public view
DROP POLICY IF EXISTS "Public view technologies" ON technologies;
CREATE POLICY "Public view technologies" ON technologies FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public view product_technologies" ON product_technologies;
CREATE POLICY "Public view product_technologies" ON product_technologies FOR SELECT USING (true);

-- 5. Reviews: Allow public to view approved reviews
DROP POLICY IF EXISTS "Public view reviews" ON reviews;
CREATE POLICY "Public view reviews" ON reviews FOR SELECT USING (is_approved = true);

-- Optionally allow all read for dev purposes (Comment out in strict prod)
-- CREATE POLICY "Enable read access for all users" ON products FOR SELECT USING (true);
