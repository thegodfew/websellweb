"use client"

import { useLanguage } from "@/lib/language-context"

export function AboutSection() {
    const { t } = useLanguage()

    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-start gap-4 mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                        {t('aboutTitle')}
                    </h2>
                    <div className="space-y-4 text-text-muted md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-justify">
                        <p>
                            We are a platform providing ready-to-use projects designed to help individuals and businesses save time,
                            reduce development costs, and launch their ideas faster. Our projects are carefully designed and
                            developed with a strong focus on usability, scalability, and clean code structure, making them easy to
                            understand, customize, and extend.
                        </p>
                        <p>
                            Our collection covers a wide range of solutions, including web applications, backend systems, mobile
                            applications, and academic projects. Every project is built with practical use in mind and follows modern
                            development standards to ensure reliability and performance.
                        </p>
                        <p>
                            Our mission is to empower developers, students, and business owners by offering high-quality solutions
                            that can be used immediately or adapted to meet specific requirements. We believe that effective
                            technology should be accessible, reliable, and capable of accelerating growth and innovation.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
