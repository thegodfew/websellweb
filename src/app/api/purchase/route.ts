import { NextResponse } from "next/server"
import { Product } from "@/types/product"
import { PurchaseService } from "@/services/purchase-service"

export async function POST(request: Request) {
    const json = await request.json()
    const { items, userId } = json as { items: Product[], userId: string }

    const result = await PurchaseService.processPurchase(userId, items)

    if (!result.success) {
        return NextResponse.json({ error: result.error }, { status: 500 }) // Or map specific status based on error
    }

    return NextResponse.json({ success: true })
}
