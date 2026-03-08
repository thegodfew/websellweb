"use client"

import { Card } from "@/components/ui/card"
import { Check, Send } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function AboutPage() {
    const { t } = useLanguage()

    return (
        <div className="flex flex-col w-full">
            {/* Hero Section */}
            <section className="w-full py-12 md:py-24 lg:py-32 bg-background flex items-center">
                <div className="container px-4 md:px-6">
                    <div className="grid gap-12 lg:grid-cols-2 items-center">
                        <div className="flex flex-col justify-center space-y-4">

                            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-foreground whitespace-pre-line">
                                {t('aboutPageTitle')}
                            </h1>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl font-medium">
                                {t('aboutPageDesc')}
                            </p>
                            {/* Decorative Circle */}
                            <div className="hidden md:flex items-center justify-center w-24 h-24 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-700 relative animate-spin-slow">
                                <Send className="w-8 h-8 text-accent -rotate-45" />
                            </div>
                        </div>

                        {/* Hero Image Group */}
                        <div className="flex items-center justify-center">
                            <div className="relative w-full max-w-[500px] aspect-[4/3] bg-muted rounded-[2rem] overflow-hidden shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 hover:scale-105 transition-transform duration-700"></div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-muted-foreground font-bold text-2xl">
                                    {t('teamImage')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="w-full py-12 md:py-16 bg-muted/50">
                <div className="container px-4 md:px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        <div className="space-y-2">
                            <h3 className="text-4xl font-bold text-primary">150+</h3>
                            <p className="text-sm font-bold text-muted-foreground">{t('statProjects')}</p>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-4xl font-bold text-primary">100+</h3>
                            <p className="text-sm font-bold text-muted-foreground">{t('statMembers')}</p>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-4xl font-bold text-primary">200+</h3>
                            <p className="text-sm font-bold text-muted-foreground">{t('statReviews')}</p>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-4xl font-bold text-primary">30</h3>
                            <p className="text-sm font-bold text-muted-foreground">{t('statAwards')}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
                <div className="container px-4 md:px-6">
                    <div className="grid gap-12 lg:grid-cols-2 items-center">
                        {/* Image Grid */}
                        <div className="relative h-[400px] md:h-[500px] w-full">
                            <div className="absolute top-0 left-0 w-3/5 h-3/4 bg-muted rounded-3xl overflow-hidden shadow-lg z-10">
                                {/* Placeholder */}
                            </div>
                            <div className="absolute bottom-0 right-0 w-2/5 h-1/2 bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg z-20 border-4 border-background">
                                {/* Placeholder */}
                            </div>
                        </div>

                        <div className="flex flex-col space-y-4">
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-foreground">
                                {t('missionTitle')}
                            </h2>
                            <p className="text-muted-foreground md:text-lg font-medium">
                                {t('missionDesc')}
                            </p>
                            <ul className="space-y-4 mt-4">
                                {[
                                    t('mission1'),
                                    t('mission2'),
                                    t('mission3'),
                                    t('mission4')
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center space-x-3">
                                        <Check className="w-5 h-5 text-accent" />
                                        <span className="font-semibold text-foreground">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
