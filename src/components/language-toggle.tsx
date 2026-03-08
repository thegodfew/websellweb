"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function LanguageToggle() {
    const { language, setLanguage } = useLanguage()

    return (
        <Button
            variant="ghost"
            size="sm"
            className="w-12 font-bold"
            onClick={() => setLanguage(language === "en" ? "th" : "en")}
        >
            {language.toUpperCase()}
        </Button>
    )
}
