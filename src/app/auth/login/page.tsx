"use client"

import { Button } from "@/components/ui/button"
import { createClient } from "@/utils/supabase/client"
import { Loader2 } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { useState, Suspense } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function LoginContent() {
    const [loading, setLoading] = useState(false)
    const searchParams = useSearchParams()
    const next = searchParams.get("next") || "/"

    const handleLogin = async () => {
        setLoading(true)
        const supabase = createClient()
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/auth/callback?next=${next}`,
            },
        })
    }

    return (
        <Card className="w-full max-w-md mx-auto mt-20">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl">เข้าสู่ระบบ Admin Console</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-4">
                    <p className="text-center text-muted-foreground mb-4">
                        คุณต้องเข้าสู่ระบบเพื่อเข้าถึงหน้านี้
                    </p>
                    <Button
                        onClick={handleLogin}
                        disabled={loading}
                        className="w-full py-6 text-lg"
                    >
                        {loading ? (
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        ) : (
                            <svg className="mr-2 h-5 w-5" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                                <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 97.4 156.6 156.6 156.6 124 135.5 124-184.2V216h132.3v45.8z"></path>
                            </svg>
                        )}
                        เข้าสู่ระบบด้วย Google
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
            <LoginContent />
        </Suspense>
    )
}
