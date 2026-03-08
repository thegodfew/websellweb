

import { HeroSection } from "@/components/sections/hero-section";
import { ShopLayout } from "@/components/sections/shop-layout";
import { CategorySidebar } from "@/components/sections/category-sidebar";
import { ProductGridNew } from "@/components/sections/product-grid-new";
import { ProductService, ProductFilter } from "@/services/product-service";
import { ProductDetail } from "@/types/product";

interface ProductPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ProductPage({ searchParams }: ProductPageProps) {
    const params = await searchParams
    const category = typeof params.category === 'string' ? params.category : undefined

    const filter: ProductFilter = {}

    if (category) {
        filter.category = category
    }

    const { data: products, error } = await ProductService.getProducts(filter)

    if (error) {
        console.error("Error fetching products:", error);
    }

    return (
        <div className="flex flex-col gap-8">
            <HeroSection />
            <ShopLayout
                sidebar={<CategorySidebar />}
            >
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col items-start gap-2 mb-4">
                        <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
                        <p className="text-muted-foreground">Premium ready-to-use projects for your business.</p>
                    </div>
                    <ProductGridNew items={(products as ProductDetail[]) || []} />
                </div>
            </ShopLayout>
        </div>
    );
}
