import { ProductDetailView } from "@/components/product/product-detail-view"
import { notFound } from "next/navigation"
import { ProductService } from "@/services/product-service"
import { ProductDetail } from "@/types/product"

interface PageProps {
    params: Promise<{
        slug: string
    }>
}

export default async function ProductDetailPage({ params }: PageProps) {
    const { slug } = await params

    // Fetch product data
    const { data: product, error } = await ProductService.getProductBySlug(slug)

    if (error || !product) {
        console.error("Error fetching product:", error)
        return notFound()
    }

    return <ProductDetailView product={product as ProductDetail} />
}
