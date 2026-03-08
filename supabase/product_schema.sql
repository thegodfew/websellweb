-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -----------------------------------------------------------------------------
-- 0. CLEANUP (CAUTION: THIS DELETES EXISTING DATA IN THESE TABLES)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS download_logs CASCADE;
DROP TABLE IF EXISTS user_product_access CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS product_versions CASCADE;
DROP TABLE IF EXISTS product_technologies CASCADE;
DROP TABLE IF EXISTS product_features CASCADE;
DROP TABLE IF EXISTS product_media CASCADE;
DROP TABLE IF EXISTS promo_codes CASCADE;
DROP TABLE IF EXISTS product_discounts CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS technologies CASCADE;
DROP TABLE IF EXISTS system_download_settings CASCADE;

-- Drop Types if they exist to facilitate updates (Optional, but safe for dev)
DROP TYPE IF EXISTS product_status CASCADE;
DROP TYPE IF EXISTS track_enum CASCADE;
DROP TYPE IF EXISTS product_type_enum CASCADE;
DROP TYPE IF EXISTS discount_type CASCADE;
DROP TYPE IF EXISTS stock_status CASCADE;
DROP TYPE IF EXISTS media_type CASCADE;
DROP TYPE IF EXISTS license_type CASCADE;
DROP TYPE IF EXISTS download_method_enum CASCADE;
DROP TYPE IF EXISTS access_status_enum CASCADE;


-- -----------------------------------------------------------------------------
-- 1. Enums & Types
-- -----------------------------------------------------------------------------

-- Core Product Enums
CREATE TYPE product_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE track_enum AS ENUM ('website', 'mobile', 'all');
CREATE TYPE product_type_enum AS ENUM ('web', 'mobile', 'web_mobile');
CREATE TYPE discount_type AS ENUM ('percent', 'fixed');
CREATE TYPE stock_status AS ENUM ('unlimited', 'limited');
CREATE TYPE media_type AS ENUM ('image', 'video');
CREATE TYPE license_type AS ENUM ('personal', 'commercial');

-- Download Specific Enums
CREATE TYPE download_method_enum AS ENUM ('google_drive', 'system', 'both');
CREATE TYPE access_status_enum AS ENUM ('active', 'revoked', 'expired');

-- -----------------------------------------------------------------------------
-- 2. Tables
-- -----------------------------------------------------------------------------

-- 6. Technology Stack (Master List)
CREATE TABLE IF NOT EXISTS technologies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT, -- e.g., 'Frontend', 'Backend', 'Database'
  logo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 1. Products (Core Table)
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_code TEXT UNIQUE NOT NULL, -- e.g. PJ-W-001
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  status product_status DEFAULT 'draft',
  
  -- Category & Track
  primary_track track_enum NOT NULL DEFAULT 'all',
  product_type product_type_enum NOT NULL DEFAULT 'web',
  
  -- Pricing
  price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  currency TEXT DEFAULT 'THB',
  
  -- Stock & Availability
  is_digital BOOLEAN DEFAULT TRUE,
  availability_type stock_status DEFAULT 'unlimited',
  stock_limit INTEGER, -- If limited, what is the total limit
  stock_remaining INTEGER, -- If limited, how many left
  
  -- Download Configuration (NEW)
  download_method download_method_enum DEFAULT 'system',
  google_drive_url TEXT,
  system_file_url TEXT, -- Path in Supabase Storage or external secure link
  is_download_enabled BOOLEAN DEFAULT TRUE,
  max_downloads_per_user INTEGER, -- NULL = Unlimited
  
  -- Description
  short_description TEXT,
  full_description TEXT, -- Rich text supported
  
  -- SEO & Visibility
  meta_title TEXT,
  meta_description TEXT,
  keywords TEXT[],
  is_featured BOOLEAN DEFAULT FALSE,
  
  -- Tracking & Analytics
  view_count INTEGER DEFAULT 0,
  buy_count INTEGER DEFAULT 0,
  download_count INTEGER DEFAULT 0,
  
  -- License & Security
  license_type license_type DEFAULT 'personal',
  usage_limitations TEXT,
  requires_ip_check BOOLEAN DEFAULT FALSE,

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Pricing & Promotions (Product Specific)
CREATE TABLE IF NOT EXISTS product_discounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  discount_type discount_type NOT NULL,
  discount_value NUMERIC(10, 2) NOT NULL,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Pricing & Promotions (Global Codes)
CREATE TABLE IF NOT EXISTS promo_codes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  discount_type discount_type NOT NULL,
  discount_value NUMERIC(10, 2) NOT NULL,
  max_uses INTEGER,
  current_uses INTEGER DEFAULT 0,
  expiry_date TIMESTAMPTZ,
  conditions JSONB, 
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Product Media
CREATE TABLE IF NOT EXISTS product_media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  media_type media_type NOT NULL DEFAULT 'image',
  url TEXT NOT NULL,
  is_cover BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Product Details / Features
CREATE TABLE IF NOT EXISTS product_features (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  icon TEXT, 
  is_highlight BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Product Technologies (Junction Table)
CREATE TABLE IF NOT EXISTS product_technologies (
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  technology_id UUID REFERENCES technologies(id) ON DELETE CASCADE,
  PRIMARY KEY (product_id, technology_id)
);

-- 9. Versions & Updates
CREATE TABLE IF NOT EXISTS product_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  version_number TEXT NOT NULL,
  changelog TEXT,
  file_url TEXT, 
  release_date TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Reviews & Ratings
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID NOT NULL, 
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  is_approved BOOLEAN DEFAULT FALSE, 
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- NEW: 13. User Product Access (The heart of download permissions)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS user_product_access (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL, -- Link to auth.users
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    access_granted_at TIMESTAMPTZ DEFAULT NOW(),
    status access_status_enum DEFAULT 'active',
    order_id UUID, -- Optional: link to an orders table if exists
    download_count_current INTEGER DEFAULT 0,
    UNIQUE(user_id, product_id) -- A user should have one main access record per product usually
);

-- -----------------------------------------------------------------------------
-- NEW: 14. Download Logs (Audit trail)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS download_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    download_method download_method_enum NOT NULL,
    ip_address TEXT,
    user_agent TEXT,
    downloaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- NEW: 15. System Download Settings (Global Config)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS system_download_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    link_expiry_minutes INTEGER DEFAULT 10,
    daily_download_limit_per_user INTEGER DEFAULT 50,
    ip_check_enabled BOOLEAN DEFAULT FALSE,
    prevent_redistribution_mode BOOLEAN DEFAULT TRUE,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 3. Indexes (Performance)
-- -----------------------------------------------------------------------------
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_products_track ON products(primary_track);
CREATE INDEX idx_product_media_product_id ON product_media(product_id);
CREATE INDEX idx_reviews_product_id ON reviews(product_id);
CREATE INDEX idx_user_access_user_product ON user_product_access(user_id, product_id);
CREATE INDEX idx_download_logs_product ON download_logs(product_id);

-- -----------------------------------------------------------------------------
-- 4. RLS Policies
-- -----------------------------------------------------------------------------
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_discounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE promo_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_product_access ENABLE ROW LEVEL SECURITY;
ALTER TABLE download_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_download_settings ENABLE ROW LEVEL SECURITY;

-- ... (Include previous policies)

-- New Policies for Downloads
-- Access: Users can see their own access
CREATE POLICY "Users can view own access" ON user_product_access 
FOR SELECT USING (auth.uid() = user_id);

-- Logs: Users can view their own logs (Optional, maybe admin only?)
CREATE POLICY "Users view own logs" ON download_logs
FOR SELECT USING (auth.uid() = user_id);

-- Settings: Public read (or Authenticated read)
CREATE POLICY "Read settings" ON system_download_settings FOR SELECT USING (true);


