import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Bell, Lock, User, Globe } from "lucide-react"

export default function AdminSettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">Manage your account and system preferences.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-3 space-y-1">
                    {['General', 'Account', 'Notifications', 'Display', 'Security'].map((tab, i) => (
                        <button key={tab} className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${i === 0 ? 'bg-slate-100 dark:bg-slate-800 text-foreground' : 'text-muted-foreground hover:bg-slate-50 dark:hover:bg-slate-900'}`}>
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="md:col-span-9 space-y-8">
                    {/* General Section Mock */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl border p-6 space-y-6">
                        <div>
                            <h3 className="text-lg font-medium">Store Information</h3>
                            <p className="text-sm text-muted-foreground">Manage your store details visible to customers.</p>
                        </div>
                        <Separator />
                        <div className="space-y-4">
                            <div className="grid gap-2">
                                <label className="text-sm font-medium">Store Name</label>
                                <input type="text" defaultValue="WebSellWeb" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                            </div>
                            <div className="grid gap-2">
                                <label className="text-sm font-medium">Support Email</label>
                                <input type="email" defaultValue="support@websellweb.com" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <Button>Save Changes</Button>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-800 rounded-xl border p-6 space-y-6">
                        <div>
                            <h3 className="text-lg font-medium">Preferences</h3>
                            <p className="text-sm text-muted-foreground">Customize your admin experience.</p>
                        </div>
                        <Separator />
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Bell className="w-5 h-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm font-medium">Email Notifications</p>
                                        <p className="text-xs text-muted-foreground">Receive daily summaries.</p>
                                    </div>
                                </div>
                                <input type="checkbox" className="toggle" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Globe className="w-5 h-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm font-medium">Language</p>
                                        <p className="text-xs text-muted-foreground">Select your admin panel language.</p>
                                    </div>
                                </div>
                                <select className="h-9 rounded-md border bg-background text-sm">
                                    <option>English</option>
                                    <option>Thai</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
