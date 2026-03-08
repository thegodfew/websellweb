import { createClient } from "@/utils/supabase/server"
import { ProductDetail } from "@/types/product"

export type ProductFilter = {
    category?: string
    search?: string
    limit?: number
}

export type ServiceResult<T> = {
    data: T | null
    error: string | null
}

export class ProductService {
    static async getProducts(filter?: ProductFilter): Promise<ServiceResult<ProductDetail[]>> {
        const supabase = await createClient()
        let query = supabase
            .from('products')
            .select(`
                *,
                media:product_media(*)
            `)
            .eq('status', 'published')
            .order('created_at', { ascending: false })

        if (filter?.category) {
            // Check if it's a legacy track/type filter or a new category filter
            // Ideally we should move everything to 'category' column eventually
            if (['web', 'mobile', 'web_mobile'].includes(filter.category)) {
                query = query.eq('product_type', filter.category)
            } else {
                // Assume it's a new category
                query = query.eq('category', filter.category)
            }
        }

        if (filter?.limit) {
            query = query.limit(filter.limit)
        }

        const { data, error } = await query

        if (error) {
            console.error("ProductService.getProducts Error:", error)
            return { data: null, error: error.message }
        }

        return { data: data as ProductDetail[], error: null }
    }

    static async getProductBySlug(slug: string): Promise<ServiceResult<ProductDetail>> {
        const supabase = await createClient()
        const { data, error } = await supabase
            .from('products')
            .select(`
                *,
                media:product_media(*),
                features:product_features(*)
            `)
            .eq('slug', slug)
            .single()

        if (error) {
            console.error(`ProductService.getProductBySlug Error (${slug}):`, error)
            return { data: null, error: error.message }
        }

        // Sort media so cover is first (optional, but good practice if not done in DB query)
        if (data && data.media) {
            data.media.sort((a: any, b: any) => (b.is_cover ? 1 : 0) - (a.is_cover ? 1 : 0))
        }

        return { data: data as ProductDetail, error: null }
    }

    static async getProductById(id: string): Promise<ServiceResult<ProductDetail>> {
        const supabase = await createClient()
        const { data, error } = await supabase
            .from('products')
            .select(`*`)
            .eq('id', id)
            .single()

        if (error) {
            console.error(`ProductService.getProductById Error (${id}):`, error)
            return { data: null, error: error.message }
        }

        return { data: data as ProductDetail, error: null }
    }
}
