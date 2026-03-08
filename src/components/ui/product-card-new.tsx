"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

import Link from "next/link"

interface ProductCardProps {
    title: string
    price: number
    rating: number
    reviews: number
    image: string
    tag?: string
    href?: string
    onAddToCart?: () => void
}

export function ProductCardNew({
    title,
    price,
    rating,
    reviews,
    image,
    tag,
    href,
    onAddToCart
}: ProductCardProps) {
    const ContentWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => {
        if (href) {
            return <Link href={href} className={className}>{children}</Link>
        }
        return <div className={className}>{children}</div>
    }

    return (
        <Card className="group relative border-none shadow-none bg-transparent space-y-4">
            {/* Image Container */}
            <ContentWrapper className="block cursor-pointer">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-secondary/50">
                    {tag && (
                        <span className="absolute top-3 right-3 z-10 rounded-full bg-white px-3 py-1 text-xs font-medium text-black shadow-sm">
                            {tag}
                        </span>
                    )}
                    <div className="h-full w-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                        {/* Placeholder for actual image if url fails or is empty, otherwise img */}
                        {/* Placeholder for actual image if url fails or is empty, otherwise img */}
                        <img
                            src={image || "https://placehold.co/800x600?text=No+Image"}
                            alt={title}
                            className="h-full w-full object-cover"
                            onError={(e) => {
                                e.currentTarget.src = "https://placehold.co/800x600?text=No+Image"
                            }}
                        />
                    </div>
                </div>
            </ContentWrapper>

            {/* Content */}
            <div className="space-y-3">
                <div className="space-y-1">
                    <ContentWrapper className="block cursor-pointer hover:underline underline-offset-4 decoration-primary">
                        <h3 className="font-bold text-lg leading-tight text-foreground">{title}</h3>
                    </ContentWrapper>
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                        <span className="text-sm text-muted-foreground font-medium">
                            {rating.toFixed(1)} <span className="text-muted-foreground/60">({reviews}k Reviews)</span>
                        </span>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                        <span className="text-xs text-muted-foreground font-medium">
                            {rating.toFixed(1)} <span className="text-muted-foreground/60">({reviews}k Reviews)</span>
                        </span>
                    </div>
                    <span className="font-bold text-lg">${price.toFixed(2)}</span>
                </div>

                <div className="pt-1">
                    <Button
                        variant="outline"
                        className="w-full rounded-full border-2 font-medium hover:bg-secondary bg-black text-white hover:text-black"
                        onClick={onAddToCart}
                    >
                        Add to Cart
                    </Button>
                </div>
            </div>
        </Card>
    )
}
