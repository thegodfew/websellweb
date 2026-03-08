import { Button } from "@/components/ui/button"
import { createClient } from "@/utils/supabase/server"
import { Plus } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default async function AdminDashboard() {
    const supabase = await createClient()
    // Fetching some real data to show we can, mainly products count for now
    const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true })

    // Mock Data for Dashboard
    const stats = [
        { label: "Total Revenue", value: "$216k", change: "+341%", trend: "up" },
        { label: "Orders", value: "2,221", change: "+121%", trend: "up" },
        { label: "Users", value: "1,423", change: "+91%", trend: "up" },
        { label: "Loyalty", value: "78%", change: "-1%", trend: "down" },
    ]

    const recentOrders = [
        { id: "ORD-4491", date: "3 Jul, 2024", user: "Daniel Padilla", amount: "$2,450", status: "Paid" },
        { id: "ORD-9911", date: "21 May, 2024", user: "Christina Jacobs", amount: "$14,810", status: "Overdue" },
        { id: "ORD-2319", date: "14 Apr, 2024", user: "Elizabeth Bailey", amount: "$450", status: "Paid" },
    ]

    return (
        <div className="space-y-8">
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                            <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-orange-500' : i === 1 ? 'bg-green-500' : i === 2 ? 'bg-blue-500' : 'bg-red-500'}`} />
                        </div>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                {stat.change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Revenue Chart (Mock) */}
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold">Monthly Revenue</h3>
                            <div className="text-3xl font-bold mt-2">$15,000</div>
                        </div>
                        <div className="bg-slate-900 text-white text-xs px-3 py-1 rounded-full">
                            Last 6 Months
                        </div>
                    </div>

                    {/* Mock Bar Chart */}
                    <div className="h-64 flex items-end justify-between gap-4 px-4">
                        {['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map((month, i) => {
                            const heights = [40, 30, 20, 80, 45, 55, 40, 50, 55] // Percentage heights
                            const isCurrent = month === 'Jun'
                            return (
                                <div key={month} className="flex flex-col items-center gap-2 flex-1 group cursor-pointer">
                                    {isCurrent && (
                                        <div className="mb-2 bg-slate-900 text-white text-xs py-1 px-2 rounded -translate-y-2 opacity-100 transition-all">
                                            $15k
                                        </div>
                                    )}
                                    <div
                                        className={`w-full max-w-[40px] rounded-xl transition-all duration-500 group-hover:opacity-80 ${isCurrent ? 'bg-blue-600 shadow-lg shadow-blue-500/30' : 'bg-slate-100 dark:bg-slate-700'}`}
                                        style={{ height: `${heights[i]}%` }}
                                    />
                                    <span className="text-xs text-muted-foreground font-medium">{month}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Promo / Action Card */}
                <div className="bg-blue-600 p-8 rounded-3xl shadow-xl shadow-blue-600/20 text-white flex flex-col justify-between relative overflow-hidden">
                    <div className="z-10 relative">
                        <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block">NEW</span>
                        <h3 className="text-2xl font-bold mb-4">Manage products easily</h3>
                        <p className="text-blue-100 mb-8 max-w-[80%]">Add, edit and manage your digital products properly.</p>
                        <Link href="/admin/products/new">
                            <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 font-bold rounded-xl h-12">
                                Add Product
                            </Button>
                        </Link>
                    </div>
                    {/* Decorative Circle */}
                    <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-500 rounded-full opacity-50 blur-3xl" />
                </div>
            </div>

            {/* Recent Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Activities (Mock) */}
                <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
                    <h3 className="text-lg font-bold mb-6">Activities</h3>
                    <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:h-full before:w-[2px] before:bg-slate-100 dark:before:bg-slate-700">
                        <div className="relative pl-12">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center border-4 border-white dark:border-slate-800 z-10">
                                <div className="w-3 h-3 bg-green-500 rounded-full" />
                            </div>
                            <p className="text-sm"><span className="font-bold">New Order</span> from Francisco Gibbs</p>
                            <span className="text-xs text-muted-foreground">Just Now</span>
                        </div>
                        <div className="relative pl-12">
                            <div className="absolute left-0 top-1 w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center border-4 border-white dark:border-slate-800 z-10">
                                <div className="w-3 h-3 bg-orange-500 rounded-full" />
                            </div>
                            <p className="text-sm"><span className="font-bold">Order Reminder</span> sent to Chester Corp</p>
                            <span className="text-xs text-muted-foreground">Friday, 12:26 PM</span>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
                    <h3 className="text-lg font-bold mb-6">Recent Orders</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-muted-foreground font-medium border-b border-slate-100 dark:border-slate-700">
                                <tr>
                                    <th className="pb-4 pl-2 font-medium">No</th>
                                    <th className="pb-4 font-medium">Client</th>
                                    <th className="pb-4 font-medium">Amount</th>
                                    <th className="pb-4 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                {recentOrders.map((order) => (
                                    <tr key={order.id} className="group">
                                        <td className="py-4 pl-2 font-medium">{order.id}</td>
                                        <td className="py-4">{order.user}</td>
                                        <td className="py-4 font-bold">{order.amount}</td>
                                        <td className="py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${order.status === 'Paid' ? 'bg-green-100 text-green-700' :
                                                    order.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-slate-100'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
