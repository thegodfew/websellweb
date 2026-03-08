"use client"

import { Button } from "@/components/ui/button"
import { UserCircle, Shield, CreditCard, Bell, Save } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { useEffect, useState } from "react"
import { createClient } from "@/utils/supabase/client"
import { User } from "@supabase/supabase-js"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        const fetchUser = async () => {
            const supabase = createClient()
            const { data: { user }, error } = await supabase.auth.getUser()

            if (error || !user) {
                router.push("/auth/login")
                return
            }

            setUser(user)
            setLoading(false)
        }

        fetchUser()
    }, [router])

    if (loading) {
        return <div className="container py-20 text-center">Loading profile...</div>
    }

    if (!user) return null

    const fullName = user.user_metadata?.full_name || "User"
    const [firstName, ...lastNameParts] = fullName.split(' ')
    const lastName = lastNameParts.join(' ')

    return (
        <div className="container py-10 max-w-5xl">
            <div className="flex items-center gap-6 mb-10">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                    {/* Avatar / Initials */}
                    {user.user_metadata?.avatar_url ? (
                        <img src={user.user_metadata.avatar_url} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                    ) : (
                        <span className="text-3xl font-bold text-white">{fullName.charAt(0).toUpperCase()}</span>
                    )}
                </div>
                <div>
                    <h1 className="text-3xl font-bold">{fullName}</h1>
                    <p className="text-muted-foreground">{user.email}</p>
                    <div className="flex gap-2 mt-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Active User
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                            Member since {new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </span>
                    </div>
                </div>
            </div>

            <Tabs defaultValue="profile" className="space-y-8">
                <TabsList className="bg-muted/50 p-1 h-12 w-full sm:w-auto inline-flex">
                    <TabsTrigger value="profile" className="gap-2 h-10 px-6 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                        <UserCircle className="w-4 h-4" />
                        Profile Settings
                    </TabsTrigger>
                    <TabsTrigger value="security" className="gap-2 h-10 px-6 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                        <Shield className="w-4 h-4" />
                        Security
                    </TabsTrigger>
                    <TabsTrigger value="billing" className="gap-2 h-10 px-6 data-[state=active]:bg-background data-[state=active]:shadow-sm">
                        <CreditCard className="w-4 h-4" />
                        Billing
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-6 animate-in fade-in-50 duration-300">
                    <div className="border rounded-2xl p-6 md:p-8 space-y-8 bg-card/50">
                        <div>
                            <h2 className="text-xl font-bold mb-1">Personal Information</h2>
                            <p className="text-sm text-muted-foreground">Update your personal details here.</p>
                        </div>
                        <Separator />
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>First Name</Label>
                                <Input defaultValue={firstName} disabled />
                            </div>
                            <div className="space-y-2">
                                <Label>Last Name</Label>
                                <Input defaultValue={lastName} disabled />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>Bio</Label>
                                <Textarea placeholder="Tell us about yourself..." className="min-h-[100px]" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>Website</Label>
                                <Input placeholder="https://example.com" />
                            </div>
                        </div>
                        <div className="flex justify-end gap-4">
                            <Button variant="outline">Cancel</Button>
                            <Button className="gap-2">
                                <Save className="w-4 h-4" />
                                Save Changes
                            </Button>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="security" className="space-y-6">
                    <div className="border rounded-2xl p-6 md:p-8 space-y-8 bg-card/50">
                        <div>
                            <h2 className="text-xl font-bold mb-1">Password & Security</h2>
                            <p className="text-sm text-muted-foreground">Manage your password and security settings.</p>
                        </div>
                        <Separator />
                        <div className="space-y-4 max-w-md">
                            <div className="space-y-2">
                                <Label>Current Password</Label>
                                <Input type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label>New Password</Label>
                                <Input type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label>Confirm New Password</Label>
                                <Input type="password" />
                            </div>
                        </div>
                        <div className="flex justify-end pt-4">
                            <Button className="gap-2">
                                <Save className="w-4 h-4" />
                                Update Password
                            </Button>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="billing" className="space-y-6">
                    <div className="border rounded-2xl p-12 text-center bg-card/50">
                        <CreditCard className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                        <h3 className="text-lg font-bold mb-2">No Payment Methods</h3>
                        <p className="text-muted-foreground mb-6">You haven't saved any payment methods yet.</p>
                        <Button variant="outline">Add Payment Method</Button>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
