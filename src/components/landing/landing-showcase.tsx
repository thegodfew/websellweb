"use client"

import { ArrowRight, Layers, Smartphone, Globe, ShoppingCart, LayoutDashboard } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function LandingShowcase() {
    const { t } = useLanguage()

    return (
        <section className="bg-zinc-950 text-white py-24">
            <div className="container px-4 md:px-6 space-y-32">

                {/* Section: Key Benefits & Use Cases split */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Key Benefits */}
                    <div className="space-y-8">
                        <div>
                            <span className="text-sm font-bold tracking-widest text-emerald-500 uppercase">{t('keyBenefits')}</span>
                            <h2 className="text-3xl md:text-4xl font-bold mt-2">{t('whatYouGet')}</h2>
                        </div>
                        <ul className="space-y-6">
                            <BenefitItem text={t('ben1')} />
                            <BenefitItem text={t('ben2')} />
                            <BenefitItem text={t('ben3')} />
                            <BenefitItem text={t('ben4')} />
                            <BenefitItem text={t('ben5')} />
                            <li className="pt-4 text-xl font-medium text-emerald-400">
                                {t('benTagline')}
                            </li>
                        </ul>
                    </div>

                    {/* Use Cases */}
                    <div className="space-y-8">
                        <div>
                            <span className="text-sm font-bold tracking-widest text-indigo-500 uppercase">{t('useCases')}</span>
                            <h2 className="text-3xl md:text-4xl font-bold mt-2">{t('perfectFor')}</h2>
                        </div>
                        <div className="grid gap-4">
                            <UseCaseCard title={t('ucStartup')} desc={t('ucStartupDesc')} />
                            <UseCaseCard title={t('ucDev')} desc={t('ucDevDesc')} />
                            <UseCaseCard title={t('ucAgency')} desc={t('ucAgencyDesc')} />
                            <UseCaseCard title={t('ucBiz')} desc={t('ucBizDesc')} />
                            <UseCaseCard title={t('ucFreelance')} desc={t('ucFreelanceDesc')} />
                        </div>
                        <p className="text-lg text-indigo-300 font-medium">
                            {t('ucTagline')}
                        </p>
                    </div>
                </div>

                {/* Project Types */}
                <div className="space-y-12 text-center">
                    <div className="space-y-4">
                        <span className="text-sm font-bold tracking-widest text-pink-500 uppercase">{t('projectTypes')}</span>
                        <h2 className="text-3xl md:text-5xl font-bold">{t('whatWeOffer')}</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
                        <ProjectTypeCol icon={<Globe />} label={t('ptCorporate')} />
                        <ProjectTypeCol icon={<ShoppingCart />} label={t('ptEcommerce')} />
                        <ProjectTypeCol icon={<Layers />} label={t('ptLanding')} />
                        <ProjectTypeCol icon={<LayoutDashboard />} label={t('ptAdmin')} />
                        <ProjectTypeCol icon={<Smartphone />} label={t('ptMobile')} />
                    </div>

                    <div className="pt-8">
                        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                            {t('ptDesc')}
                        </p>
                        <Button asChild size="lg" className="rounded-full px-8 h-12 text-lg">
                            <Link href="/product">{t('exploreProjects')} <ArrowRight className="ml-2 w-4 h-4" /></Link>
                        </Button>
                    </div>
                </div>

            </div>
        </section>
    )
}

function BenefitItem({ text }: { text: string }) {
    return (
        <li className="flex items-center gap-3 text-lg text-gray-300">
            <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
            {text}
        </li>
    )
}

function UseCaseCard({ title, desc }: { title: string, desc: string }) {
    return (
        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
            <span className="font-bold text-white">{title}</span>
            <span className="text-gray-400 text-sm">{desc}</span>
        </div>
    )
}

function ProjectTypeCol({ icon, label }: { icon: React.ReactNode, label: string }) {
    return (
        <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-pink-500/50 hover:bg-zinc-800 transition-all duration-300 group cursor-default">
            <div className="p-4 rounded-full bg-zinc-950 group-hover:scale-110 transition-transform group-hover:text-pink-400">
                {icon}
            </div>
            <span className="font-medium text-gray-300 group-hover:text-white">{label}</span>
        </div>
    )
}
