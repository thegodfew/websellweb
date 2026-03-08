"use client"

import { CheckCircle2, Zap, Layout, ShieldCheck, FileCode, Sliders } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function LandingFeatures() {
    const { t } = useLanguage()

    return (
        <section className="py-24 bg-black text-white">
            <div className="container px-4 md:px-6">
                {/* About the Platform */}
                <div className="flex flex-col md:flex-row gap-16 items-center mb-32">
                    <div className="flex-1 space-y-6">
                        <span className="text-sm font-bold tracking-widest text-orange-500 uppercase">{t('aboutPlatform')}</span>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                            {t('aboutHeading')}
                        </h2>
                        <p className="text-xl text-gray-400 leading-relaxed">
                            {t('aboutDesc1')}
                        </p>
                        <p className="text-lg text-gray-400">
                            {t('aboutDesc2')}
                        </p>
                    </div>
                </div>

                {/* Why Choose Us */}
                <div className="space-y-16">
                    <div className="text-center space-y-4 max-w-3xl mx-auto">
                        <span className="text-sm font-bold tracking-widest text-blue-500 uppercase">{t('whyChooseUs')}</span>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{t('whyTrustUs')}</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Zap className="w-10 h-10 text-yellow-400" />}
                            title={t('featProduction')}
                            description={t('featProductionDesc')}
                        />
                        <FeatureCard
                            icon={<Layout className="w-10 h-10 text-cyan-400" />}
                            title={t('featStack')}
                            description={t('featStackDesc')}
                        />
                        <FeatureCard
                            icon={<FileCode className="w-10 h-10 text-green-400" />}
                            title={t('featDocs')}
                            description={t('featDocsDesc')}
                        />
                        <FeatureCard
                            icon={<CheckCircle2 className="w-10 h-10 text-purple-400" />}
                            title={t('featLicense')}
                            description={t('featLicenseDesc')}
                        />
                        <FeatureCard
                            icon={<ShieldCheck className="w-10 h-10 text-red-400" />}
                            title={t('featSecure')}
                            description={t('featSecureDesc')}
                        />
                        <FeatureCard
                            icon={<Sliders className="w-10 h-10 text-pink-400" />}
                            title={t('featCustom')}
                            description={t('featCustomDesc')}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 group">
            <div className="mb-6 p-4 rounded-xl bg-black/50 w-fit group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="text-gray-400 leading-relaxed">{description}</p>
        </div>
    )
}
