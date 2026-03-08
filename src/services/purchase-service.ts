
import { createClient } from "@/utils/supabase/server"
import { Product } from "@/types/product"

export type PurchaseResult = {
    success: boolean
    error?: string
}

export class PurchaseService {
    static async processPurchase(userId: string, items: Product[]): Promise<PurchaseResult> {
        if (!items || items.length === 0 || !userId) {
            return { success: false, error: "Invalid data" }
        }

        const supabase = await createClient()

        try {
            // Prepare insertions for user_product_access
            const insertions = items.map(item => ({
                user_id: userId,
                product_id: item.id,
                status: 'active'
            }))

            const { error } = await supabase
                .from('user_product_access')
                .upsert(insertions, { onConflict: 'user_id,product_id', ignoreDuplicates: true })

            if (error) {
                console.error("Supabase purchase error:", error)
                return { success: false, error: error.message }
            }

            // Update buy counts
            for (const item of items) {
                const { error: rpcError } = await supabase.rpc('increment_buy_count', { row_id: item.id })

                if (rpcError) {
                    const { data: current } = await supabase.from('products').select('buy_count').eq('id', item.id).single()
                    if (current) {
                        await supabase.from('products').update({ buy_count: (current.buy_count || 0) + 1 }).eq('id', item.id)
                    }
                }
            }

            return { success: true }
        } catch (e) {
            console.error("Purchase Service Critical Error:", e)
            return { success: false, error: "Internal Server Error" }
        }
    }
}
