"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    ShoppingCart,
    Users,
    Package,
    Settings,
    LogOut,
    MessageSquare,
    HelpCircle
} from "lucide-react"

const sidebarItems = [
    {
        title: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
    },
    {
        title: "Orders",
        href: "/admin/orders",
        icon: ShoppingCart,
    },
    {
        title: "Users",
        href: "/admin/users",
        icon: Users,
    },
    {
        title: "Products",
        href: "/admin/products", // This route likely needs to be created or mapped to existing product list
        icon: Package,
    },
    {
        title: "Messages",
        href: "/admin/messages",
        icon: MessageSquare,
        badge: 2,
    },
    {
        title: "Settings",
        href: "/admin/settings",
        icon: Settings,
    },
    {
        title: "Help",
        href: "/admin/help",
        icon: HelpCircle,
    },
]

export function AdminSidebar() {
    const pathname = usePathname()

    return (
        <nav className="relative hidden h-screen border-r pt-16 md:block w-72 bg-white dark:bg-slate-950">
            <div className="space-y-4 py-4">
                <div className="px-3 py-2">
                    <div className="space-y-1">
                        <h2 className="mb-6 px-4 text-xl font-bold tracking-tight text-primary">
                            WebSellWeb Admin
                        </h2>
                        <div className="space-y-1">
                            {sidebarItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "group flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary",
                                        pathname === item.href || (item.href !== "/admin" && pathname?.startsWith(item.href))
                                            ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground shadow-md shadow-blue-500/20"
                                            : "text-muted-foreground",
                                    )}
                                >
                                    <item.icon className={cn("mr-3 h-5 w-5",
                                        pathname === item.href ? "text-white" : "text-muted-foreground group-hover:text-primary"
                                    )} />
                                    <span>{item.title}</span>
                                    {item.badge && (
                                        <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
                                            {item.badge}
                                        </span>
                                    )}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-4 left-0 w-full px-4">
                <Link
                    href="/"
                    className="group flex items-center rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-600"
                >
                    <LogOut className="mr-3 h-5 w-5 group-hover:text-red-600" />
                    <span>Back to Shop</span>
                </Link>
            </div>
        </nav>
    )
}
