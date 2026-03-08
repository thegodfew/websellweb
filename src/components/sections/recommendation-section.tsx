"use client"

import { ProductCardNew } from "@/components/ui/product-card-new"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft } from "lucide-react"

const RECOMMENDED_PRODUCTS = [
    { id: 101, title: "TWS BuJug", price: 29.90, rating: 5.0, reviews: 1.2, image: "/placeholder.png", tag: "Other" },
    { id: 102, title: "Headsound Baptis", price: 12.00, rating: 5.0, reviews: 1.2, image: "/placeholder.png", tag: "Music" },
    { id: 103, title: "Adudu Cleaner", price: 29.90, rating: 4.4, reviews: 5.0, image: "/placeholder.png", tag: "Music" },
    // { id: 104, title: "Adudu Cleaner V2", price: 29.90, rating: 4.4, reviews: 5.0, image: "/placeholder.png", tag: "Music" },
]

export function RecommendationSection() {
    return (
        <section className="container px-4 md:px-6 py-12">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">Explore our recomendations</h2>
                <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowRight className="w-5 h-5" />
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {RECOMMENDED_PRODUCTS.map((product) => (
                    <ProductCardNew
                        key={product.id}
                        title={product.title}
                        price={product.price}
                        rating={product.rating}
                        reviews={product.reviews}
                        image={product.image}
                        tag={product.tag}
                    />
                ))}
            </div>
        </section>
    )
}
