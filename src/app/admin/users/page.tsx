import { Button } from "@/components/ui/button"
import { Search, Mail, Phone, MoreHorizontal } from "lucide-react"

export default function AdminUsersPage() {
    const users = [
        { id: 1, name: "Alice Freeman", email: "alice@example.com", role: "Customer", status: "Active" },
        { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Admin", status: "Active" },
        { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "Customer", status: "Inactive" },
        { id: 4, name: "David Wilson", email: "david@example.com", role: "Customer", status: "Active" },
    ]

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Users</h1>
                    <p className="text-muted-foreground">Manage system users and customers.</p>
                </div>
                <Button>Add User</Button>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl border shadow-sm p-6">
                <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search users..."
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="grid gap-4">
                    {users.map((user) => (
                        <div key={user.id} className="flex items-center justify-between p-4 rounded-lg border bg-slate-50/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-700 dark:text-blue-300 font-bold">
                                    {user.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900 dark:text-white">{user.name}</h4>
                                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                        <span className="flex items-center"><Mail className="w-3 h-3 mr-1" /> {user.email}</span>
                                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                        <span>{user.role}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`text-xs px-2 py-1 rounded-full font-bold ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'
                                    }`}>
                                    {user.status}
                                </span>
                                <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
