"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Calendar, ArrowRight, Download, Box, ExternalLink, Loader2, GitBranch, Cloud, Eye, EyeOff, Copy, Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/utils/supabase/client"
import { Product } from "@/types/product"
import { toast } from "sonner"
import Link from "next/link"

interface PurchasedItem extends Product {
    access_granted_at: string
}

export default function PurchaseHistoryPage() {
    const [loading, setLoading] = useState(true)
    const [purchases, setPurchases] = useState<PurchasedItem[]>([])

    useEffect(() => {
        fetchPurchases()
    }, [])

    const fetchPurchases = async () => {
        try {
            const supabase = createClient()
            const { data: { user } } = await supabase.auth.getUser()

            if (!user) return

            // Join user_product_access with products
            const { data, error } = await supabase
                .from('user_product_access')
                .select(`
                    *,
                    product:products (*)
                `)
                .eq('user_id', user.id)
                .order('access_granted_at', { ascending: false })

            if (error) throw error

            // Flatten structure
            const formatted = data.map((item: any) => ({
                ...item.product,
                access_granted_at: item.access_granted_at
            }))

            setPurchases(formatted)
        } catch (error) {
            console.error(error)
            toast.error("Failed to load purchase history")
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="container py-20 flex justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
        )
    }

    if (purchases.length === 0) {
        return (
            <div className="container py-20 max-w-5xl text-center min-h-[50vh] flex flex-col items-center justify-center">
                <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-6" />
                <h1 className="text-2xl font-bold mb-2">No purchases yet</h1>
                <p className="text-muted-foreground mb-8">Items you buy will appear here.</p>
                <Button asChild>
                    <Link href="/product">Browse Products</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="container py-10 max-w-5xl">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Purchase History</h1>
                    <p className="text-muted-foreground mt-1">View and manage your past orders.</p>
                </div>
                <Button variant="outline" className="gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Contact Support
                </Button>
            </div>

            <div className="space-y-6">
                {purchases.map((item) => (
                    <div key={item.id} className="border rounded-2xl overflow-hidden bg-card hover:shadow-md transition-shadow">
                        <div className="p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                                    {item.product_type === 'mobile' ? (
                                        <Box className="w-8 h-8 opacity-50" />
                                    ) : (
                                        <Box className="w-8 h-8 opacity-50" />
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{item.name}</h3>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                        <Calendar className="w-3 h-3" />
                                        {new Date(item.access_granted_at).toLocaleDateString()}
                                        <span className="mx-1">•</span>
                                        <Badge variant="secondary" className="text-xs font-normal">
                                            {item.product_type}
                                        </Badge>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3 w-full sm:w-auto min-w-[300px]">
                                {/* URL Display Section */}
                                {['google_drive', 'both'].includes(item.download_method) && (
                                    <UrlReveal
                                        label="Linkgoogledrive"
                                        url={item.google_drive_url || ''}
                                        icon={<Cloud className="w-4 h-4" />}
                                    />
                                )}

                                {['system', 'both'].includes(item.download_method) && (
                                    <UrlReveal
                                        label="Git"
                                        // Use real URL if available
                                        url={item.system_file_url?.startsWith('http')
                                            ? item.system_file_url
                                            : item.system_file_url
                                                ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/products/${item.system_file_url}`
                                                : ''
                                        }
                                        icon={<GitBranch className="w-4 h-4" />}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function UrlReveal({ label, url, icon }: { label: string, url: string, icon: React.ReactNode }) {
    const [isVisible, setIsVisible] = useState(false)
    const [copied, setCopied] = useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(url)
        setCopied(true)
        toast.success("Copied to clipboard")
        setTimeout(() => setCopied(false), 2000)
    }

    if (!url) return null

    return (
        <div className="flex items-center gap-2 text-sm border rounded-md p-2 bg-muted/50">
            <div className="text-muted-foreground flex items-center gap-2 min-w-[80px]">
                {icon}
                <span className="font-semibold text-foreground/80">{label}</span>:
            </div>

            <div className="flex-1 font-mono bg-background px-2 py-1 rounded border overflow-hidden text-ellipsis whitespace-nowrap h-8 flex items-center">
                {isVisible ? url : '•'.repeat(24)}
            </div>

            <div className="flex items-center gap-1">
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setIsVisible(!isVisible)}
                    title={isVisible ? "Hide" : "Show"}
                >
                    {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={handleCopy}
                    title="Copy"
                >
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
            </div>
        </div>
    )
}
