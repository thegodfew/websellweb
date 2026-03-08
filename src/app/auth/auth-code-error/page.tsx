"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AlertCircle } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function ErrorContent() {
    const searchParams = useSearchParams()
    const error = searchParams.get("error")

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-full mb-6">
                <AlertCircle className="w-12 h-12 text-red-500" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Authentication Error</h1>
            <p className="text-muted-foreground mb-4 max-w-md">
                เกิดข้อผิดพลาดในการเข้าสู่ระบบ
            </p>
            {error && (
                <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-md text-sm text-red-500 font-mono mb-8 max-w-lg break-all">
                    Error Detail: {error}
                </div>
            )}
            <div className="flex gap-4">
                <Link href="/auth/login">
                    <Button>ลองใหม่อีกครั้ง (Try Again)</Button>
                </Link>
                <Link href="/">
                    <Button variant="outline">กลับหน้าหลัก (Go Home)</Button>
                </Link>
            </div>
        </div>
    )
}

export default function AuthErrorPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ErrorContent />
        </Suspense>
    )
}
