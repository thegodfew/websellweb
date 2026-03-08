"use client"

import { useState } from "react"
import { ProductCardNew } from "@/components/ui/product-card-new"
import { Button } from "@/components/ui/button"
import { ChevronRight, ChevronLeft } from "lucide-react"
import { ProductDetail } from "@/types/product"
import { useCart } from "@/lib/cart-context"
import { toast } from "sonner"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

interface ProductGridNewProps {
    items: ProductDetail[]
}

export function ProductGridNew({ items }: ProductGridNewProps) {
    const { addToCart, setGlobalLoading } = useCart()
    const [confirmProduct, setConfirmProduct] = useState<ProductDetail | null>(null)

    const handleAddToCart = (product: ProductDetail) => {
        setConfirmProduct(product)
    }

    const onConfirmPurchase = async () => {
        if (!confirmProduct) return

        setConfirmProduct(null)
        setGlobalLoading(true)

        // Simulate network delay for better UX
        await new Promise(resolve => setTimeout(resolve, 1500))

        addToCart({ ...confirmProduct })
        toast.success("Added to cart successfully!")
        setGlobalLoading(false)
    }

    return (
        <div className="flex flex-col gap-8 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.length === 0 ? (
                    <div className="col-span-full text-center py-20 text-muted-foreground">
                        ไม่พบสินค้า
                    </div>
                ) : (
                    items.map((product) => {
                        // Find cover image, or first image, or placeholder
                        const coverImage = product.media?.find(m => m.is_cover)?.url
                            || product.media?.[0]?.url
                            || "/placeholder.png";

                        // Determine tag from type
                        const tag = product.product_type === 'web' ? 'Website'
                            : product.product_type === 'mobile' ? 'Mobile App'
                                : 'Web & Mobile';

                        return (
                            <ProductCardNew
                                key={product.id}
                                title={product.name}
                                price={product.price}
                                rating={5.0} // Placeholder until Reviews implemented
                                reviews={product.view_count || 0} // Using view count as proxy or placeholder
                                image={coverImage}
                                tag={tag}
                                href={`/product/${product.slug}`}
                                onAddToCart={() => handleAddToCart(product)}
                            />
                        )
                    })
                )}
            </div>

            {/* Dialog for Confirmation */}
            <Dialog open={!!confirmProduct} onOpenChange={(open) => !open && setConfirmProduct(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Confirm Add to Cart</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to add <strong>{confirmProduct?.name}</strong> to your cart?
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-end gap-3 mt-4">
                        <Button variant="outline" onClick={() => setConfirmProduct(null)}>
                            Cancel
                        </Button>
                        <Button onClick={onConfirmPurchase}>
                            Confirm
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Pagination Placeholder - To be implemented with backend pagination */}
            {items.length > 9 && (
                <div className="flex items-center justify-between pt-8 border-t border-border/50">
                    <Button variant="ghost" className="text-muted-foreground gap-2" disabled>
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                    </Button>

                    <div className="flex items-center gap-2">
                        <Button variant="secondary" className="h-8 w-8 p-0 text-xs font-bold rounded-lg bg-black text-white hover:bg-black/90">
                            1
                        </Button>
                    </div>

                    <Button variant="ghost" className="text-muted-foreground gap-2" disabled>
                        Next
                    </Button>
                </div>
            )}
        </div>
    )
}
