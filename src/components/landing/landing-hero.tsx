"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, PlayCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function LandingHero() {
    const { t } = useLanguage()

    return (
        <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-black text-white">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat"
            />
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

            <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <div className="space-y-4 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-400 whitespace-pre-line">
                        {t('landingHeroTitle')}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed whitespace-pre-line">
                        {t('landingHeroDesc')}
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-8">
                    <Button asChild size="lg" className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-gray-200 font-bold transition-all hover:scale-105">
                        <Link href="/product">
                            {t('browseProjects')}
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white font-medium transition-all hover:scale-105">
                        <Link href="/demo">
                            <PlayCircle className="mr-2 w-5 h-5" />
                            {t('viewDemo')}
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
