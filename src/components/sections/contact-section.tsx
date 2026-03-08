"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mail, User, MessageSquare, Send } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function ContactSection() {
    const { t } = useLanguage()

    return (
        <section className="w-full py-16 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Illustration Side */}
                    <div className="flex justify-center items-center relative min-h-[300px] lg:min-h-[500px]">
                        {/* Decorative Elements */}
                        <div className="absolute w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
                        <div className="relative z-10 p-8">
                            <div className="w-48 h-48 md:w-64 md:h-64 bg-white dark:bg-slate-800 rounded-3xl shadow-2xl flex items-center justify-center transform -rotate-12 transition-transform hover:rotate-0 duration-500">
                                <Mail className="w-24 h-24 md:w-32 md:h-32 text-primary drop-shadow-lg" />
                            </div>
                            {/* Floating shapes */}
                            <div className="absolute top-0 right-0 p-3 bg-accent/20 rounded-full animate-bounce delay-100">
                                <div className="w-4 h-4 bg-accent rounded-full" />
                            </div>
                            <div className="absolute bottom-10 left-10 p-2 bg-primary/20 rounded-lg animate-bounce delay-700">
                                <div className="w-6 h-6 border-2 border-primary rotate-45" />
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="flex flex-col space-y-8">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-slate-900 dark:text-white">{t('contactTitle')}</h2>
                            <p className="text-slate-600 dark:text-slate-400">
                                {t('contactDesc')}
                            </p>
                        </div>

                        <Card className="p-8 shadow-lg border-0 bg-white dark:bg-slate-800 rounded-2xl">
                            <form className="space-y-6">
                                <div className="space-y-2">
                                    <div className="relative">
                                        <span className="absolute left-3 top-3 text-slate-400">
                                            <User className="w-5 h-5" />
                                        </span>
                                        <input
                                            type="text"
                                            placeholder={t('contactNamePlaceholder')}
                                            className="w-full pl-10 h-12 rounded-xl bg-slate-100 dark:bg-slate-700/50 border-transparent focus:border-primary focus:bg-white dark:focus:bg-slate-700 ring-offset-background ease-in-out duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="relative">
                                        <span className="absolute left-3 top-3 text-slate-400">
                                            <Mail className="w-5 h-5" />
                                        </span>
                                        <input
                                            type="email"
                                            placeholder={t('contactEmailPlaceholder')}
                                            className="w-full pl-10 h-12 rounded-xl bg-slate-100 dark:bg-slate-700/50 border-transparent focus:border-primary focus:bg-white dark:focus:bg-slate-700 ring-offset-background ease-in-out duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="relative">
                                        <textarea
                                            placeholder={t('contactMessagePlaceholder')}
                                            rows={4}
                                            className="w-full p-4 rounded-xl bg-slate-100 dark:bg-slate-700/50 border-transparent focus:border-primary focus:bg-white dark:focus:bg-slate-700 ring-offset-background ease-in-out duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 resize-none"
                                        />
                                    </div>
                                </div>
                                <Button className="w-full h-12 text-lg rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5">
                                    {t('contactSend')} <Send className="ml-2 w-4 h-4" />
                                </Button>
                            </form>
                        </Card>

                    </div>
                </div>
            </div>
        </section>
    )
}
