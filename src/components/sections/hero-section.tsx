"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

export function HeroSection() {
    return (
        <section className="relative w-full h-[300px] md:h-[400px] overflow-hidden bg-slate-100 dark:bg-slate-900 rounded-3xl mx-auto container mt-4">
            {/* Background Image Placeholder */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-80"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=2070&auto=format&fit=crop")' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent dark:from-background/90" />

            <div className="relative h-full flex flex-col items-center justify-center text-center px-4 space-y-6">

                {/* Big Text */}
                <div className="relative z-10 w-full max-w-4xl mx-auto">
                    <h1 className="text-[120px] md:text-[180px] font-black leading-none tracking-tighter text-black/90 dark:text-white mix-blend-overlay opacity-50 select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none">
                        Shop
                    </h1>
                    <div className="relative z-20 flex flex-col items-start w-full px-8 md:px-0">
                        <span className="text-xl md:text-2xl font-bold mb-8 text-black dark:text-white">Give All You Need</span>

                        {/* Search Bar */}
                        <div className="w-full max-w-2xl bg-white dark:bg-slate-800 rounded-full flex items-center p-1 shadow-lg border border-border/50">
                            <Search className="w-5 h-5 ml-4 text-muted-foreground" />
                            <Input
                                type="text"
                                placeholder="Search on WebSellWeb"
                                className="flex-1 border-none shadow-none focus-visible:ring-0 bg-transparent h-12 text-base"
                            />
                            <Button className="rounded-full px-8 font-bold bg-black text-white hover:bg-black/80 h-10">
                                Search
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
