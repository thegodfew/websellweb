"use client"

import React, { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

export function HeroCarousel() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4000 })])
    const [selectedIndex, setSelectedIndex] = useState(0)
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([])
    const { t } = useLanguage()

    const onInit = useCallback((emblaApi: any) => {
        setScrollSnaps(emblaApi.scrollSnapList())
    }, [])

    const onSelect = useCallback((emblaApi: any) => {
        setSelectedIndex(emblaApi.selectedScrollSnap())
    }, [])

    useEffect(() => {
        if (!emblaApi) return

        onInit(emblaApi)
        onSelect(emblaApi)
        emblaApi.on('reInit', onInit)
        emblaApi.on('reInit', onSelect)
        emblaApi.on('select', onSelect)
    }, [emblaApi, onInit, onSelect])

    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-950">
            <div className="container px-4 md:px-6">
                <div className="mx-auto max-w-5xl relative">
                    {/* Carousel Viewport */}
                    <div className="overflow-hidden rounded-xl bg-background shadow-xl" ref={emblaRef}>
                        <div className="flex touch-pan-y">
                            {[
                                "from-blue-500/20 to-indigo-500/20",
                                "from-emerald-500/20 to-teal-500/20",
                                "from-orange-500/20 to-red-500/20",
                                "from-purple-500/20 to-pink-500/20",
                                "from-cyan-500/20 to-blue-500/20"
                            ].map((gradient, index) => (
                                <div className="flex-[0_0_100%] min-w-0" key={index}>
                                    <div className="p-1">
                                        <Card className="border-0 shadow-none">
                                            <CardContent className={cn("flex aspect-video items-center justify-center p-6 rounded-lg bg-gradient-to-br", gradient)}>
                                                <div className="text-center space-y-2">
                                                    <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent drop-shadow-sm">
                                                        Project Showcase {index + 1}
                                                    </span>
                                                    <p className="text-text-muted font-medium">Premium Template</p>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-6">
                        {scrollSnaps.map((_, index) => (
                            <button
                                key={index}
                                className={cn(
                                    "h-2.5 w-2.5 rounded-full transition-all duration-300 bg-slate-200 dark:bg-slate-800",
                                    index === selectedIndex ? "bg-primary w-8 md:w-12 h-2.5" : "hover:bg-slate-300 dark:hover:bg-slate-700"
                                )}
                                onClick={() => emblaApi?.scrollTo(index)}
                            />
                        ))}
                    </div>

                </div>
            </div>
        </section>
    )
}
