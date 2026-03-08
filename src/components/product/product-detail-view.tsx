"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    Facebook,
    Twitter,
    Instagram,
    Minus,
    Plus,
    Star,
    Heart
} from "lucide-react"
import Image from "next/image"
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

interface ProductDetailViewProps {
    product: ProductDetail
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
    const [selectedImage, setSelectedImage] = useState<string | null>(
        product.media?.find(m => m.is_cover)?.url || product.media?.[0]?.url || "https://placehold.co/800x600?text=No+Image"
    )
    const [quantity, setQuantity] = useState(1)

    // Prepare gallery images
    const galleryImages = product.media?.map(m => m.url) || []
    if (galleryImages.length === 0) galleryImages.push("https://placehold.co/800x600?text=No+Image")

    const { addToCart, setGlobalLoading } = useCart()
    const [isConfirmOpen, setIsConfirmOpen] = useState(false)

    const handleBuyClick = () => {
        console.log("Add to cart clicked!");
        setIsConfirmOpen(true)
        console.log("Setting isConfirmOpen to true");
    }

    const onConfirmPurchase = async () => {
        setIsConfirmOpen(false)
        setGlobalLoading(true)

        // Simulate network delay for better UX (as requested "prevent clicking other things")
        await new Promise(resolve => setTimeout(resolve, 1500))

        addToCart({ ...product })
        toast.success("Added to cart successfully!")
        setGlobalLoading(false)
    }

    return (
        <div className="min-h-screen bg-background py-12">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Left Column: Image Gallery */}
                    <div className="lg:col-span-7 flex flex-col-reverse lg:flex-row gap-4">
                        {/* Thumbnails */}
                        {galleryImages.length > 1 && (
                            <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible">
                                {galleryImages.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(img)}
                                        className={`relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === img ? "border-black dark:border-white" : "border-transparent opacity-70 hover:opacity-100"
                                            }`}
                                    >
                                        <Image
                                            src={img}
                                            alt={`View ${idx + 1}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Main Image */}
                        <div className="flex-1 relative aspect-[4/3] bg-secondary/20 rounded-2xl overflow-hidden">
                            {selectedImage ? (
                                <Image
                                    src={selectedImage}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    onError={() => setSelectedImage("https://placehold.co/800x600?text=No+Image")}
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground">
                                    No Image
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Product Info */}
                    <div className="lg:col-span-5 space-y-8">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                                {product.product_type === 'web' ? 'Website Template' : product.product_type === 'mobile' ? 'Mobile App' : 'Web & Mobile'}
                            </p>
                            <h1 className="text-3xl md:text-4xl font-light text-foreground mb-4">
                                {product.name}
                            </h1>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center text-orange-400">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star key={star} className="w-4 h-4 fill-current" />
                                    ))}
                                </div>
                                <span className="text-sm text-muted-foreground">{product.view_count} views</span>
                            </div>
                        </div>

                        <div className="text-3xl font-bold">
                            {product.price > 0 ? `฿${product.price.toLocaleString()}` : "Free"}
                        </div>

                        <div className="prose dark:prose-invert max-w-none text-muted-foreground">
                            <p>{product.short_description}</p>
                        </div>

                        <Separator />

                        <div className="space-y-6">

                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Availability: <span className="text-green-600 font-medium">{product.availability_type === 'limited' ? `${product.stock_remaining} left` : 'Unlimited'}</span></span>
                                <span className="text-muted-foreground">Code: <span className="text-foreground font-medium">{product.product_code}</span></span>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                {/* Quantity */}
                                <div className="flex items-center border rounded-md w-fit">
                                    <button
                                        className="h-10 w-10 flex items-center justify-center hover:bg-secondary/50 transition-colors"
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <div className="h-10 w-12 flex items-center justify-center border-x font-medium">
                                        {quantity}
                                    </div>
                                    <button
                                        className="h-10 w-10 flex items-center justify-center hover:bg-secondary/50 transition-colors"
                                        onClick={() => setQuantity(quantity + 1)}
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>

                                <Button
                                    onClick={handleBuyClick}
                                    className="flex-1 h-10 bg-slate-900 text-white hover:bg-slate-800 rounded-md font-medium uppercase tracking-wide"
                                >
                                    Add to Cart
                                </Button>
                                <Button size="icon" variant="outline" className="h-10 w-10">
                                    <Heart className="w-4 h-4" />
                                </Button>
                            </div>

                            <div className="flex items-center gap-4 pt-4">
                                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Share on:</span>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                        <Facebook className="w-4 h-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                        <Twitter className="w-4 h-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                        <Instagram className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Tabs */}
                <div className="mt-20">
                    <Tabs defaultValue="description" className="w-full">
                        <TabsList className="bg-transparent border-b w-full justify-start h-auto p-0 rounded-none gap-8">
                            <TabsTrigger
                                value="description"
                                className="bg-transparent border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:shadow-none rounded-none px-0 py-4 font-normal text-lg data-[state=active]:font-medium text-muted-foreground data-[state=active]:text-foreground"
                            >
                                Details
                            </TabsTrigger>
                            <TabsTrigger
                                value="features"
                                className="bg-transparent border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:shadow-none rounded-none px-0 py-4 font-normal text-lg data-[state=active]:font-medium text-muted-foreground data-[state=active]:text-foreground"
                            >
                                Features
                            </TabsTrigger>
                        </TabsList>
                        <TabsContent value="description" className="pt-8">
                            <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: product.full_description || "" }} />
                        </TabsContent>
                        <TabsContent value="features" className="pt-8">
                            <div className="grid md:grid-cols-2 gap-4">
                                {product.features?.map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-3 p-4 border rounded-lg">
                                        <div className="w-2 h-2 rounded-full bg-green-500" />
                                        <span>{feature.text}</span>
                                    </div>
                                ))}
                                {(!product.features || product.features.length === 0) && (
                                    <div className="text-muted-foreground">No specific features listed.</div>
                                )}
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>

            <Dialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Confirm Add to Cart</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to add <strong>{product.name}</strong> to your cart?
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-end gap-3 mt-4">
                        <Button variant="outline" onClick={() => setIsConfirmOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={onConfirmPurchase}>
                            Confirm
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
