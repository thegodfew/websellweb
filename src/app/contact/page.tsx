"use client"

import { ContactSection } from "@/components/sections/contact-section"

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-[calc(100vh-140px)] justify-center py-12 md:py-24">
            <div className="flex-1 flex items-center">
                <ContactSection />
            </div>
        </div>
    )
}
