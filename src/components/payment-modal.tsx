"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CreditCard, QrCode, Wallet, Loader2 } from "lucide-react"

interface PaymentModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    totalAmount: number
    onConfirm: (method: 'qr' | 'credit') => Promise<void>
}

export function PaymentModal({ open, onOpenChange, totalAmount, onConfirm }: PaymentModalProps) {
    const [loading, setLoading] = useState(false)
    const [method, setMethod] = useState<'qr' | 'credit'>('qr')

    const handlePayment = async () => {
        setLoading(true)
        try {
            // Simulate processing time
            await new Promise(resolve => setTimeout(resolve, 1500))
            await onConfirm(method)
            onOpenChange(false)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-xl">Choose Payment Method</DialogTitle>
                </DialogHeader>

                <Tabs defaultValue="qr" className="w-full" onValueChange={(v) => setMethod(v as any)}>
                    <TabsList className="grid w-full grid-cols-2 mb-4">
                        <TabsTrigger value="qr" className="gap-2">
                            <QrCode className="w-4 h-4" /> QR Code
                        </TabsTrigger>
                        <TabsTrigger value="credit" className="gap-2">
                            <CreditCard className="w-4 h-4" /> Credit Card
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="qr" className="space-y-4 py-2">
                        <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg bg-muted/20">
                            {/* Real PromptPay QR Code (Valid for Thai Banking Apps) */}
                            <div className="w-48 h-48 bg-white p-2 rounded-lg shadow-sm">
                                <img
                                    // Using promptpay.io for demo (Format: /id/amount)
                                    // Replace '0812345678' with real Merchant PromptPay ID (Phone or TaxID)
                                    src={`https://promptpay.io/0812345678/${totalAmount.toFixed(2)}`}
                                    alt="PromptPay QR"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <p className="mt-4 text-sm font-medium text-center">Scan to pay THB {totalAmount.toFixed(2)}</p>
                            <p className="text-xs text-muted-foreground">Merchant: 081-234-5678 (Demo)</p>
                        </div>
                    </TabsContent>

                    <TabsContent value="credit" className="space-y-4 py-2">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Card Number</Label>
                                <div className="relative">
                                    <Input placeholder="0000 0000 0000 0000" />
                                    <CreditCard className="absolute right-3 top-2.5 w-4 h-4 text-muted-foreground" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Expiry Date</Label>
                                    <Input placeholder="MM/YY" />
                                </div>
                                <div className="space-y-2">
                                    <Label>CVC</Label>
                                    <Input placeholder="123" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Cardholder Name</Label>
                                <Input placeholder="John Doe" />
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>

                <div className="flex flex-col gap-3 mt-4">
                    <Button
                        size="lg"
                        className="w-full text-base font-semibold"
                        onClick={handlePayment}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...
                            </>
                        ) : (
                            <>
                                Pay THB {totalAmount.toFixed(2)}
                            </>
                        )}
                    </Button>
                    <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
                        <Wallet className="w-3 h-3" />
                        Secure Encrypted Payment
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    )
}
