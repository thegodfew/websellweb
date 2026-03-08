"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronRight, Home, Layout, Smartphone, Globe, Layers, Search, Star, Tag, ShoppingBag, LayoutDashboard, Briefcase, Monitor, User, FileText, GraduationCap, Calendar, Gamepad, Wrench } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useLanguage } from "@/lib/language-context"

export function CategorySidebar() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const { t } = useLanguage() // Get t function
    const currentCategory = searchParams.get("category") || "all"

    const categories = [
        { id: "all", label: t('allProducts'), icon: Layers, value: null },
        { id: "ecommerce", label: t('cat_ecommerce'), icon: ShoppingBag, value: "ecommerce" },
        { id: "dashboard", label: t('cat_dashboard'), icon: LayoutDashboard, value: "dashboard" },
        { id: "business", label: t('cat_business'), icon: Briefcase, value: "business" },
        { id: "landing", label: t('cat_landing'), icon: Monitor, value: "landing" },
        { id: "portfolio", label: t('cat_portfolio'), icon: User, value: "portfolio" },
        { id: "blog", label: t('cat_blog'), icon: FileText, value: "blog" },
        { id: "education", label: t('cat_education'), icon: GraduationCap, value: "education" },
        { id: "booking", label: t('cat_booking'), icon: Calendar, value: "booking" },
        { id: "entertainment", label: t('cat_entertainment'), icon: Gamepad, value: "entertainment" },
        { id: "tools", label: t('cat_tools'), icon: Wrench, value: "tools" },
    ]

    const handleCategoryClick = (value: string | null) => {
        if (value) {
            router.push(`/product?category=${value}`)
        } else {
            router.push(`/product`)
        }
    }

    return (
        <aside className="w-full md:w-64 space-y-8">
            {/* Category Section */}
            <div className="space-y-4">
                <h2 className="text-lg font-bold">{t('categories')}</h2>
                <div className="space-y-1">
                    {/* Tree View style for categories */}
                    <div className="space-y-2">
                        {categories.map((cat) => {
                            const isActive = (cat.value === null && !searchParams.get("category")) ||
                                (cat.value === searchParams.get("category"))

                            return (
                                <Button
                                    key={cat.id}
                                    variant="ghost"
                                    className={cn(
                                        "w-full justify-start gap-4 font-medium rounded-xl transition-all h-12 px-4",
                                        isActive
                                            ? "bg-secondary text-foreground font-bold shadow-sm"
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                    onClick={() => handleCategoryClick(cat.value)}
                                >
                                    <div className={cn(
                                        "w-8 h-8 rounded-lg flex items-center justify-center transition-colors shadow-sm border",
                                        isActive ? "bg-background text-primary border-transparent" : "bg-white text-muted-foreground border-border/40"
                                    )}>
                                        <cat.icon className="w-4 h-4" />
                                    </div>
                                    <span className="text-base">{cat.label}</span>
                                </Button>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Filters (Visual only for now as requested specific categories focus) */}
            <div className="space-y-4 pt-4 border-t border-dashed">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider px-2">{t('filters')}</h3>
                <div className="space-y-1">
                    <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground h-9 px-2" onClick={() => router.push('/product?filter=new_arrival')}>
                        <Search className="w-4 h-4" />
                        {t('newArrival')}
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground h-9 px-2" onClick={() => router.push('/product?filter=best_seller')}>
                        <Star className="w-4 h-4" />
                        {t('bestSeller')}
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-3 font-medium text-muted-foreground hover:text-foreground" onClick={() => router.push('/product?filter=discount')}>
                        <Tag className="w-4 h-4" />
                        {t('onDiscount')}
                    </Button>
                </div>
            </div>
        </aside>
    )
}
