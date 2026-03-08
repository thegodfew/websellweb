-- Update products to have sample URLs so UI can display them correctly
-- In a real app, these would be set during Product Creation in Admin Panel

-- 1. Updates products with 'system' download method
UPDATE public.products
SET system_file_url = 'product-files/demo-project.zip'
WHERE download_method = 'system' AND system_file_url IS NULL;

-- 2. Update products with 'google_drive' or 'both' method (if any exist in current seed, though seed mostly uses system)
-- Let's change some products to 'google_drive' for testing variety
UPDATE public.products
SET 
    download_method = 'google_drive',
    google_drive_url = 'https://drive.google.com/drive/folders/123456789-Sample-Drive-Link'
WHERE slug IN ('devfolio-resume', 'technews-blog');

-- 3. Changing 'launchpad-landing' to 'both' for testing
UPDATE public.products
SET 
    download_method = 'both',
    system_file_url = 'product-files/launchpad.zip',
    google_drive_url = 'https://drive.google.com/drive/folders/launchpad-drive-link'
WHERE slug = 'launchpad-landing';
