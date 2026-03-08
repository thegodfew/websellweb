"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, LogOut, User, ChevronDown, UserCircle, Settings, ShoppingBag } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/lib/language-context"
import { createClient } from "@/utils/supabase/client"
import { useEffect, useState } from "react"
import { User as SupabaseUser } from "@supabase/supabase-js"
import { cn } from "@/lib/utils"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { useCart } from "@/lib/cart-context"

export function Navbar() {
    const { t } = useLanguage()
    const { cartCount } = useCart()
    const [user, setUser] = useState<SupabaseUser | null>(null)
    const supabase = createClient()
    const pathname = usePathname()

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        checkUser()

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null)
        })

        return () => subscription.unsubscribe()
    }, [])

    const handleLogin = async () => {
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${location.origin}/auth/callback`,
            },
        })
    }

    const handleLogout = async () => {
        await supabase.auth.signOut()
        setUser(null)
    }

    return (
        <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/50">
            <div className="container flex h-20 items-center justify-between px-4 md:px-6">

                {/* Logo & Main Nav */}
                <div className="flex items-center gap-12">
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="text-xl font-bold text-foreground flex items-center gap-2">
                            <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg" /> {/* WebSellWeb Logo Style */}
                            <span>WebSellWeb</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                        <Link
                            href="/"
                            className={cn("transition-colors hover:text-foreground", pathname === "/" && "text-foreground font-bold")}
                        >
                            {t('home')}
                        </Link>
                        <Link
                            href="/product"
                            className={cn("transition-colors hover:text-foreground", pathname?.startsWith("/product") && "text-foreground font-bold")}
                        >
                            {t('product')}
                        </Link>
                        <Link
                            href="/about"
                            className={cn("transition-colors hover:text-foreground", pathname === "/about" && "text-foreground font-bold")}
                        >
                            {t('about')}
                        </Link>
                        <Link
                            href="/contact"
                            className={cn("transition-colors hover:text-foreground", pathname === "/contact" && "text-foreground font-bold")}
                        >
                            {t('contact')}
                        </Link>
                    </nav>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" asChild>
                        <Link href="/search">
                            <div className="w-5 h-5 rounded-full border-2 border-current opacity-70" /> {/* Search Icon Placeholder */}
                            <span className="sr-only">Search</span>
                        </Link>
                    </Button>

                    <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground" asChild>
                        <Link href="/cart">
                            <ShoppingBag className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white animate-in zoom-in">
                                    {cartCount}
                                </span>
                            )}
                            <span className="sr-only">Cart</span>
                        </Link>
                    </Button>

                    {/* Hidden on Mobile - Language/Theme for now, or put in menu */}
                    <div className="hidden md:flex items-center gap-1">
                        <ModeToggle />
                        <LanguageToggle />
                    </div>

                    <div className="ml-2">
                        {user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 overflow-hidden border border-border">
                                        {user.user_metadata.avatar_url ? (
                                            <img
                                                src={user.user_metadata.avatar_url}
                                                alt="User"
                                                className="w-full h-full object-cover"
                                                referrerPolicy="no-referrer"
                                            />
                                        ) : (
                                            <User className="w-5 h-5" />
                                        )}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56" align="end" forceMount>
                                    <DropdownMenuLabel className="font-normal">
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium leading-none">{user.user_metadata.full_name}</p>
                                            <p className="text-xs leading-none text-muted-foreground">
                                                {user.email}
                                            </p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="cursor-pointer" asChild>
                                        <Link href="/profile" className="flex items-center w-full">
                                            <UserCircle className="mr-2 h-4 w-4" />
                                            <span>{t('profile') || 'Profile'}</span>
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="cursor-pointer" asChild>
                                        <Link href="/purchase-history" className="flex items-center w-full">
                                            <ShoppingBag className="mr-2 h-4 w-4" />
                                            <span>Purchase History</span>
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="cursor-pointer" asChild>
                                        <Link href="/settings" className="flex items-center w-full">
                                            <Settings className="mr-2 h-4 w-4" />
                                            <span>Settings</span>
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="text-red-500 cursor-pointer focus:text-red-500" onClick={handleLogout}>
                                        <LogOut className="mr-2 h-4 w-4" />
                                        <span>Log out</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Button
                                variant="default"
                                size="sm"
                                onClick={handleLogin}
                                className="rounded-full px-6"
                            >
                                {t('login')}
                            </Button>
                        )}
                    </div>
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle menu</span>
                    </Button>
                </div>
            </div>
        </header>
    )
}
