import { Button } from "@/components/ui/button"
import { Bell, Lock, Globe, Moon } from "lucide-react"

export default function SettingsPage() {
    return (
        <div className="container py-10 max-w-2xl">
            <h1 className="text-3xl font-bold mb-8">Settings</h1>

            <div className="space-y-6">
                <div className="space-y-4">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <Globe className="w-5 h-5" />
                        General
                    </h2>
                    <div className="p-4 border rounded-xl flex items-center justify-between">
                        <div>
                            <p className="font-medium">Language</p>
                            <p className="text-sm text-muted-foreground">Select your preferred language</p>
                        </div>
                        <Button variant="outline" size="sm">English</Button>
                    </div>
                    <div className="p-4 border rounded-xl flex items-center justify-between">
                        <div>
                            <p className="font-medium">Theme</p>
                            <p className="text-sm text-muted-foreground">Toggle dark/light mode</p>
                        </div>
                        <Button variant="outline" size="sm">System</Button>
                    </div>
                </div>

                <div className="space-y-4">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <Lock className="w-5 h-5" />
                        Security
                    </h2>
                    <div className="p-4 border rounded-xl flex items-center justify-between">
                        <div>
                            <p className="font-medium">Password</p>
                            <p className="text-sm text-muted-foreground">Change your password</p>
                        </div>
                        <Button variant="outline" size="sm">Change</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
