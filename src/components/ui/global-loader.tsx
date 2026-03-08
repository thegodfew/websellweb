"use client"

import { useCart } from "@/lib/cart-context";
import { Loader2 } from "lucide-react";

export function GlobalLoader() {
    const { isLoading } = useCart();

    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-[9999] bg-background/80 backdrop-blur-sm flex items-center justify-center supports-[backdrop-filter]:bg-background/60">
            <div className="flex flex-col items-center gap-4 p-6 bg-card rounded-xl shadow-lg border animate-in fade-in zoom-in duration-300">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="text-lg font-medium text-foreground animate-pulse">Processing...</p>
            </div>
        </div>
    )
}
