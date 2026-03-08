export type ProductStatus = 'draft' | 'published' | 'archived';
export type TrackEnum = 'website' | 'mobile' | 'all';
export type ProductTypeEnum = 'web' | 'mobile' | 'web_mobile';
export type ProductCategory =
    | 'ecommerce'
    | 'dashboard'
    | 'business'
    | 'landing'
    | 'portfolio'
    | 'blog'
    | 'education'
    | 'booking'
    | 'entertainment'
    | 'tools'
    | 'other';

export type DiscountType = 'percent' | 'fixed';
export type StockStatus = 'unlimited' | 'limited';
export type MediaType = 'image' | 'video';
export type LicenseType = 'personal' | 'commercial';
export type DownloadMethod = 'google_drive' | 'system' | 'both';
export type AccessStatus = 'active' | 'revoked' | 'expired';

export interface Product {
    id: string; // UUID
    product_code: string;
    name: string;
    slug: string;
    status: ProductStatus;
    primary_track: TrackEnum;
    product_type: ProductTypeEnum;
    category: ProductCategory | null; // Added new field
    price: number;
    currency: string;
    is_digital: boolean;
    availability_type: StockStatus;
    stock_limit: number | null;
    stock_remaining: number | null;

    // Download Configuration
    download_method: DownloadMethod;
    google_drive_url: string | null;
    system_file_url: string | null;
    is_download_enabled: boolean;
    max_downloads_per_user: number | null;

    short_description: string | null;
    full_description: string | null;
    view_count: number;
    buy_count: number;
    download_count: number;
    meta_title: string | null;
    meta_description: string | null;
    keywords: string[] | null;
    is_featured: boolean;
    license_type: LicenseType;
    usage_limitations: string | null;
    requires_ip_check: boolean;
    created_at: string;
    updated_at: string;
}

export interface UserProductAccess {
    id: string;
    user_id: string;
    product_id: string;
    access_granted_at: string;
    status: AccessStatus;
    order_id: string | null;
    download_count_current: number;
}

export interface DownloadLog {
    id: string;
    user_id: string;
    product_id: string;
    download_method: DownloadMethod;
    ip_address: string | null;
    user_agent: string | null;
    downloaded_at: string;
}

export interface SystemDownloadSettings {
    id: string;
    link_expiry_minutes: number;
    daily_download_limit_per_user: number;
    ip_check_enabled: boolean;
    prevent_redistribution_mode: boolean;
    updated_at: string;
}

export interface ProductDiscount {
    id: string;
    product_id: string;
    discount_type: DiscountType;
    discount_value: number;
    start_date: string | null;
    end_date: string | null;
    is_active: boolean;
    created_at: string;
}

export interface PromoCode {
    id: string;
    code: string;
    discount_type: DiscountType;
    discount_value: number;
    max_uses: number | null;
    current_uses: number;
    expiry_date: string | null;
    conditions: Record<string, any> | null;
    is_active: boolean;
    created_at: string;
}

export interface ProductMedia {
    id: string;
    product_id: string;
    media_type: MediaType;
    url: string;
    is_cover: boolean;
    sort_order: number;
    created_at: string;
}

export interface ProductFeature {
    id: string;
    product_id: string;
    text: string;
    icon: string | null;
    is_highlight: boolean;
    sort_order: number;
    created_at: string;
}

export interface Technology {
    id: string;
    name: string;
    category: string | null;
    logo_url: string | null;
    created_at: string;
}

export interface ProductVersion {
    id: string;
    product_id: string;
    version_number: string;
    changelog: string | null;
    file_url: string | null;
    release_date: string | null;
    created_at: string;
}

export interface Review {
    id: string;
    product_id: string;
    user_id: string;
    rating: number;
    comment: string | null;
    is_approved: boolean;
    created_at: string;
    updated_at: string;
}

export interface ProductDetail extends Product {
    media?: ProductMedia[];
    features?: ProductFeature[];
    discounts?: ProductDiscount[];
    technologies?: Technology[];
    versions?: ProductVersion[];
    reviews?: Review[];
}
