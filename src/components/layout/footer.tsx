"use client"

import Link from "next/link"
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
    const { t } = useLanguage()

    return (
        <footer className="w-full py-12 bg-background border-t border-border/50">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* About Column */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-lg">{t('about')}</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/blog" className="hover:text-foreground">{t('blog')}</Link></li>
                            <li><Link href="/team" className="hover:text-foreground">{t('team')}</Link></li>
                            <li><Link href="/contact" className="hover:text-foreground">{t('contact')}</Link></li>
                        </ul>
                    </div>

                    {/* Support Column */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-lg">{t('support')}</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/contact" className="hover:text-foreground">{t('contact')}</Link></li>
                            <li><Link href="/shipping" className="hover:text-foreground">{t('shipping')}</Link></li>
                            <li><Link href="/return" className="hover:text-foreground">{t('return')}</Link></li>
                            <li><Link href="/faq" className="hover:text-foreground">{t('faq')}</Link></li>
                        </ul>
                    </div>

                    {/* Spacer Column */}
                    <div className="hidden md:block" />

                    {/* Social Media Column */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-wider">{t('socialMedia')}</h3>
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="bg-black text-white hover:bg-black/80 rounded-full h-8 w-8">
                                <span className="font-bold text-xs">X</span>
                            </Button>
                            <Button variant="ghost" size="icon" className="bg-black text-white hover:bg-black/80 rounded-full h-8 w-8">
                                <Facebook className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="bg-black text-white hover:bg-black/80 rounded-full h-8 w-8">
                                <Linkedin className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="bg-black text-white hover:bg-black/80 rounded-full h-8 w-8">
                                <Instagram className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
                    <p>{t('copyright')}</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="/terms" className="hover:text-foreground">{t('terms')}</Link>
                        <Link href="/privacy" className="hover:text-foreground">{t('privacy')}</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
