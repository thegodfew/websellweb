import { createClient } from "@/utils/supabase/server"
import { redirect } from "next/navigation"
import { AdminSidebar } from "@/components/admin/admin-sidebar"

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect("/auth/login?next=/admin")
    }

    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL

    if (user.email !== adminEmail) {
        redirect("/")
    }

    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
            <AdminSidebar />
            <main className="flex-1 overflow-y-auto">
                <div className="container mx-auto p-8">
                    {/* Top header for mobile could be added here if needed, keeping it clean for now */}
                    <header className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Dashboard</h1>
                            <p className="text-muted-foreground">Welcome back, Admin</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                {user.user_metadata.avatar_url && (
                                    <img src={user.user_metadata.avatar_url} alt="Admin" className="h-full w-full object-cover" />
                                )}
                            </div>
                        </div>
                    </header>
                    {children}
                </div>
            </main>
        </div>
    )
}
