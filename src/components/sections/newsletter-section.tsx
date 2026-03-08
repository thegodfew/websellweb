"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"

export function NewsletterSection() {
    return (
        <section className="container px-4 md:px-6 py-12">
            <div className="bg-[#1E1E1E] text-white rounded-[2rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                <div className="space-y-4 max-w-lg z-10">
                    <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                        Ready to Get <br />
                        Our New Stuff?
                    </h2>
                    <div className="relative max-w-md w-full">
                        <Input
                            type="email"
                            placeholder="Your Email"
                            className="bg-white text-black h-12 rounded-full pl-6 pr-14 border-none focus-visible:ring-0 placeholder:text-muted-foreground"
                        />
                        <Button
                            className="absolute right-1 top-1 h-10 w-10 rounded-full bg-black text-white p-0 hover:bg-black/80 flex items-center justify-center"
                        >
                            <Send className="w-4 h-4" />
                        </Button>
                    </div>
                </div>

                <div className="text-right text-gray-400 text-sm max-w-xs z-10 hidden md:block">
                    <p className="font-bold text-white mb-2">WebSellWeb for Developers</p>
                    <p>Empowering developers with premium source codes, scripts, and digital assets to launch projects faster.</p>
                </div>
            </div>
        </section>
    )
}
