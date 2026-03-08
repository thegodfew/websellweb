import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function SearchPage() {
    return (
        <div className="container py-10 max-w-4xl">
            <div className="flex flex-col gap-8">
                <div className="flex flex-col items-center text-center gap-4">
                    <h1 className="text-3xl font-bold">Search</h1>
                    <div className="w-full max-w-lg relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search for products..." className="pl-10 h-10 w-full" />
                    </div>
                </div>

                <div className="text-center py-20 text-muted-foreground">
                    <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>Enter a keyword to start searching.</p>
                </div>
            </div>
        </div>
    )
}
