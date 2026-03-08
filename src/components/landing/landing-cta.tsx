"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function LandingCTA() {
    const { t } = useLanguage()

    return (
        <section className="bg-black text-white pb-24">
            <div className="container px-4 md:px-6">

                {/* Quality & CTA Box */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 to-black border border-white/10 p-12 md:p-24 text-center space-y-8">
                    {/* Abstract decorative elements */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

                    <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                        <span className="text-sm font-bold tracking-widest text-purple-400 uppercase">{t('qualityTitle')}</span>
                        <h2 className="text-3xl md:text-5xl font-bold">{t('qualityHeading')}</h2>
                        <p className="text-xl text-gray-400">
                            {t('qualityDesc')}
                        </p>

                        <div className="pt-8 space-y-8">
                            <h3 className="text-2xl font-bold text-white">{t('startBuilding')}</h3>
                            <p className="text-gray-400">{t('browseCollection')}</p>

                            <Button asChild size="lg" className="h-14 px-10 text-lg rounded-full bg-white text-black hover:bg-gray-200 font-bold transition-transform hover:scale-105">
                                <Link href="/product">
                                    {t('exploreProjects')}
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Footer Trust Message */}
                <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-t border-white/10 pt-16">
                    <div className="space-y-2">
                        <h4 className="text-lg font-bold text-white">{t('trustReliable')}</h4>
                    </div>
                    <div className="space-y-2 border-x border-white/10 md:border-x">
                        <h4 className="text-lg font-bold text-white">{t('trustRealUse')}</h4>
                    </div>
                    <div className="space-y-2">
                        <h4 className="text-lg font-bold text-white">{t('trustScale')}</h4>
                    </div>
                </div>

            </div>
        </section>
    )
}
