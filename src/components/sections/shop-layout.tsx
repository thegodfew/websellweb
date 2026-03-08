"use client"

interface ShopLayoutProps {
    sidebar: React.ReactNode
    children: React.ReactNode
}

export function ShopLayout({ sidebar, children }: ShopLayoutProps) {
    return (
        <div className="container px-4 md:px-6 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {sidebar}
                <div className="flex-1">
                    {children}
                </div>
            </div>
        </div>
    )
}
