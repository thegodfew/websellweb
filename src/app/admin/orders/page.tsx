import { Button } from "@/components/ui/button"
import { Search, Filter } from "lucide-react"

export default function AdminOrdersPage() {
    const orders = [
        { id: "ORD-001", customer: "Alice Freeman", date: "2024-06-20", total: "$120.00", status: "Completed" },
        { id: "ORD-002", customer: "Bob Smith", date: "2024-06-19", total: "$85.50", status: "Processing" },
        { id: "ORD-003", customer: "Charlie Brown", date: "2024-06-18", total: "$230.00", status: "Cancelled" },
        { id: "ORD-004", customer: "David Wilson", date: "2024-06-18", total: "$50.00", status: "Completed" },
        { id: "ORD-005", customer: "Eva Green", date: "2024-06-17", total: "$199.99", status: "Completed" },
    ]

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
                    <p className="text-muted-foreground">Manage and view recent orders.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" /> Filter
                    </Button>
                    <Button>Export</Button>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl border shadow-sm p-6">
                <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search orders..."
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 dark:bg-slate-900/50 text-muted-foreground font-medium border-b border-slate-100 dark:border-slate-700">
                            <tr>
                                <th className="px-4 py-3 font-medium rounded-tl-lg">Order ID</th>
                                <th className="px-4 py-3 font-medium">Customer</th>
                                <th className="px-4 py-3 font-medium">Date</th>
                                <th className="px-4 py-3 font-medium">Total</th>
                                <th className="px-4 py-3 font-medium rounded-tr-lg">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-4 py-3 font-medium">{order.id}</td>
                                    <td className="px-4 py-3">{order.customer}</td>
                                    <td className="px-4 py-3 text-muted-foreground">{order.date}</td>
                                    <td className="px-4 py-3 font-bold">{order.total}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${order.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                                order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-red-100 text-red-700'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex items-center justify-between mt-6 text-sm text-muted-foreground">
                    <div>Showing 5 of 128 orders</div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled>Previous</Button>
                        <Button variant="outline" size="sm">Next</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
