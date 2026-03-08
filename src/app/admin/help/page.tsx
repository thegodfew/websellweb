import { Button } from "@/components/ui/button"
import { Search, Book, MessageCircle, FileText } from "lucide-react"

export default function AdminHelpPage() {
    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="text-center space-y-4 py-8">
                <h1 className="text-3xl font-bold tracking-tight">How can we help you?</h1>
                <div className="relative max-w-lg mx-auto">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search for answers..."
                        className="w-full bg-white dark:bg-slate-800 border shadow-sm rounded-xl pl-10 pr-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {[
                    { icon: Book, title: "Documentation", desc: "Detailed guides on how to use WebSellWeb." },
                    { icon: FileText, title: "API Reference", desc: "Technical documentation for developers." },
                    { icon: MessageCircle, title: "Support", desc: "Contact our support team for help." },
                ].map((item, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-xl border hover:shadow-md transition-shadow cursor-pointer text-center space-y-4">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                            <item.icon className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                ))}
            </div>

            <div className="bg-blue-600 rounded-2xl p-8 text-white text-center space-y-4">
                <h2 className="text-2xl font-bold">Still need help?</h2>
                <p className="text-blue-100">Our support team is available 24/7 to assist you.</p>
                <Button variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50">Contact Support</Button>
            </div>
        </div>
    )
}
