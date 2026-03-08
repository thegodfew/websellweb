-- Enable RLS
ALTER TABLE user_product_access ENABLE ROW LEVEL SECURITY;

-- 1. Drop existing policies to prevent "already exists" errors
DROP POLICY IF EXISTS "Users can view own product access" ON user_product_access;
DROP POLICY IF EXISTS "Users can insert own product access" ON user_product_access;

-- 2. Allow users to view their own access
CREATE POLICY "Users can view own product access"
ON user_product_access
FOR SELECT
USING (auth.uid() = user_id);

-- 3. Allow users to insert their own access (for purchase flow)
CREATE POLICY "Users can insert own product access"
ON user_product_access
FOR INSERT
WITH CHECK (auth.uid() = user_id);
