import { Button } from "@/components/ui/button"
import { Search, Star, Archive, MoreVertical } from "lucide-react"

export default function AdminMessagesPage() {
    const messages = [
        { id: 1, sender: "John Doe", subject: "Question about license", preview: "Hi, I wanted to ask about the extended license...", time: "10:30 AM", unread: true },
        { id: 2, sender: "Support Team", subject: "System Update", preview: "We have updated our terms of service...", time: "Yesterday", unread: false },
        { id: 3, sender: "Alice Freeman", subject: "Refund Request", preview: "I would like to request a refund for order #123...", time: "2 days ago", unread: false },
    ]

    return (
        <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Messages</h1>
                    <p className="text-muted-foreground">Check your inbox.</p>
                </div>
            </div>

            <div className="flex-1 bg-white dark:bg-slate-800 rounded-xl border shadow-sm overflow-hidden flex">
                {/* Message List */}
                <div className="w-80 border-r flex flex-col">
                    <div className="p-4 border-b">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`p-4 border-b hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer transition-colors ${msg.unread ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`font-semibold text-sm ${msg.unread ? 'text-black dark:text-white' : 'text-muted-foreground'}`}>{msg.sender}</span>
                                    <span className="text-xs text-muted-foreground">{msg.time}</span>
                                </div>
                                <div className={`text-sm mb-1 ${msg.unread ? 'font-bold text-foreground' : 'text-foreground'}`}>{msg.subject}</div>
                                <div className="text-xs text-muted-foreground line-clamp-2">{msg.preview}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Message Detail (Placeholder) */}
                <div className="flex-1 flex flex-col">
                    <div className="p-6 border-b flex justify-between items-center bg-slate-50/30">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">JD</div>
                            <div>
                                <h3 className="font-bold">John Doe</h3>
                                <p className="text-xs text-muted-foreground">john@example.com</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="ghost" size="icon"><Star className="w-4 h-4" /></Button>
                            <Button variant="ghost" size="icon"><Archive className="w-4 h-4" /></Button>
                            <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
                        </div>
                    </div>
                    <div className="flex-1 p-8 overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4">Question about license</h2>
                        <div className="prose dark:prose-invert max-w-none text-sm">
                            <p>Hi,</p>
                            <p>I wanted to ask about the extended license features. Does it cover multiple domains?</p>
                            <p>Thanks,<br />John</p>
                        </div>
                    </div>
                    <div className="p-4 border-t bg-slate-50/30">
                        <div className="flex gap-4">
                            <input type="text" placeholder="Type your reply..." className="flex-1 bg-white dark:bg-slate-900 border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500" />
                            <Button>Send</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
