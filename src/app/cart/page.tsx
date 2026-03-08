"use client"

import { Button } from "@/components/ui/button"
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { useCart } from "@/lib/cart-context"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { createClient } from "@/utils/supabase/client"
import { PaymentModal } from "@/components/payment-modal"
import { useState } from "react"

export default function CartPage() {
    const { items, removeFromCart, subtotal, clearCart, setGlobalLoading } = useCart()
    const router = useRouter()

    // Derived values
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)

    // Derived values
    const tax = subtotal * 0.07 // 7% tax example
    const total = subtotal + tax

    const handleCheckoutClick = () => {
        if (!items.length) return
        setIsPaymentModalOpen(true)
    }

    const handlePaymentConfirm = async (method: 'qr' | 'credit') => {
        setGlobalLoading(true)
        const supabase = createClient()

        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            setGlobalLoading(false)
            toast.error("Please login to checkout")
            router.push("/auth/login?next=/cart")
            return
        }

        try {
            const response = await fetch('/api/purchase', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    items: items,
                    userId: user.id,
                    paymentMethod: method // Sending method to API (optional for now)
                })
            })

            if (!response.ok) {
                throw new Error('Purchase failed')
            }

            toast.success("Purchase successful!")
            clearCart()
            router.push("/purchase-history")
        } catch (error) {
            console.error(error)
            toast.error("Something went wrong during checkout. Please try again.")
        } finally {
            setGlobalLoading(false)
        }
    }

    if (items.length === 0) {
        return (
            <div className="container py-20 max-w-6xl text-center min-h-[60vh] flex flex-col items-center justify-center">
                <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-6" />
                <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
                <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
                <Button asChild>
                    <Link href="/product">Browse Products</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="container py-10 max-w-6xl">
            <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <ShoppingBag className="w-8 h-8" />
                Shopping Cart
                <span className="text-lg font-normal text-muted-foreground ml-2">({items.length} items)</span>
            </h1>

            <div className="grid lg:grid-cols-3 gap-10">
                {/* Cart Items List */}
                <div className="lg:col-span-2 space-y-6">
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-4 p-4 border rounded-2xl bg-card hover:shadow-md transition-shadow">
                            <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-muted shrink-0">
                                <Image
                                    src={item.media?.find(m => m.is_cover)?.url || item.media?.[0]?.url || "/placeholder.png"}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex flex-col flex-1 justify-between">
                                <div>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm text-muted-foreground mb-1 capitalize">{item.product_type}</p>
                                            <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                                        </div>
                                        <p className="font-bold text-lg">${item.price.toFixed(2)}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        Quantity: {item.quantity}
                                    </div>
                                    <Button
                                        variant="ghost"
                                        className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-2 h-8 px-2"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        <span className="hidden sm:inline">Remove</span>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="space-y-6">
                    <div className="p-6 border rounded-2xl bg-card/50 space-y-6 sticky top-24">
                        <h2 className="font-bold text-xl">Order Summary</h2>

                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-medium">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Tax (7%)</span>
                                <span className="font-medium">${tax.toFixed(2)}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Promo Code</p>
                            <div className="flex gap-2">
                                <Input placeholder="Enter code" className="bg-background" />
                                <Button variant="secondary">Apply</Button>
                            </div>
                        </div>

                        <Button
                            className="w-full text-base font-bold h-12 gap-2 shadow-lg hover:shadow-xl transition-all"
                            size="lg"
                            onClick={handleCheckoutClick}
                        >
                            Checkout
                            <ArrowRight className="w-5 h-5" />
                        </Button>

                        <p className="text-xs text-center text-muted-foreground">
                            Secure checkout powered by Stripe
                        </p>
                    </div>
                </div>
            </div>

            <PaymentModal
                open={isPaymentModalOpen}
                onOpenChange={setIsPaymentModalOpen}
                totalAmount={total}
                onConfirm={handlePaymentConfirm}
            />
        </div>
    )
}
