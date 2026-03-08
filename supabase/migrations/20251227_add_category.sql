-- Add category column to products table
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS category text; 

-- Optional: Update existing records to have a default category based on product_type or just leave null
-- Example: Set all existing valid products to 'other' or a specific category if known
-- UPDATE public.products SET category = 'other' WHERE category IS NULL;

-- Enable the new column in any RLS policies if necessary (usually select * covers it, but insert/update policies might need check)
