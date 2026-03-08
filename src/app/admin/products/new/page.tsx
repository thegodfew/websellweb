"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/utils/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Loader2, X, Plus } from "lucide-react"
import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { productFormSchema, ProductFormValues } from "./schema"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Switch } from "@/components/ui/switch"

export default function AddProductPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [imageFiles, setImageFiles] = useState<File[]>([])
    const [imagePreviews, setImagePreviews] = useState<string[]>([])
    const [systemFile, setSystemFile] = useState<File | null>(null)

    const form = useForm<ProductFormValues>({
        resolver: zodResolver(productFormSchema),
        defaultValues: {
            name: "",
            product_code: "",
            slug: "",
            price: 0,
            primary_track: "website",
            product_type: "web",
            download_method: "system",
            features: [""],
            short_description: "",
            full_description: "",
            google_drive_url: ""
        },
    })

    const { fields: featureFields, append: appendFeature, remove: removeFeature } = useFieldArray({
        control: form.control,
        name: "features" as any, // casting due to simple string array mapping
    })

    // Auto-generate slug from name
    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const name = e.target.value
        form.setValue("name", name)
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
        form.setValue("slug", slug)
    }

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files)
            setImageFiles(prev => [...prev, ...files])

            const newPreviews = files.map(file => URL.createObjectURL(file))
            setImagePreviews(prev => [...prev, ...newPreviews])
        }
    }

    const removeImage = (index: number) => {
        setImageFiles(prev => prev.filter((_, i) => i !== index))
        setImagePreviews(prev => prev.filter((_, i) => i !== index))
    }

    async function onSubmit(data: ProductFormValues) {
        setLoading(true)
        const supabase = createClient()

        try {
            // 1. Upload System File if exists
            let systemFileUrl = null
            if (['system', 'both'].includes(data.download_method) && systemFile) {
                const fileExt = systemFile.name.split('.').pop()
                const fileName = `files/${Date.now()}_${Math.random().toString(36).substr(2, 9)}.${fileExt}`
                const { error: uploadError } = await supabase.storage
                    .from('products') // Using 'products' bucket for now
                    .upload(fileName, systemFile)

                if (uploadError) throw new Error("Upload system file failed: " + uploadError.message)
                systemFileUrl = fileName // Store relative path for security logic later
            }

            // 2. Insert Product
            const { data: product, error: insertError } = await supabase
                .from('products')
                .insert({
                    name: data.name,
                    product_code: data.product_code,
                    slug: data.slug,
                    price: data.price,
                    primary_track: data.primary_track,
                    product_type: data.product_type,
                    download_method: data.download_method,
                    google_drive_url: data.google_drive_url || null,
                    system_file_url: systemFileUrl,
                    short_description: data.short_description,
                    full_description: data.full_description,
                    status: 'published' // Default to published for now
                })
                .select()
                .single()

            if (insertError) throw new Error("Create product failed: " + insertError.message)

            const productId = product.id

            // 3. Upload Images & Insert Media
            if (imageFiles.length > 0) {
                for (let i = 0; i < imageFiles.length; i++) {
                    const file = imageFiles[i]
                    const fileExt = file.name.split('.').pop()
                    const fileName = `images/${productId}/${Date.now()}_${i}.${fileExt}`

                    const { error: uploadImgError } = await supabase.storage
                        .from('products')
                        .upload(fileName, file)

                    if (!uploadImgError) {
                        const { data: { publicUrl } } = supabase.storage.from('products').getPublicUrl(fileName)

                        await supabase.from('product_media').insert({
                            product_id: productId,
                            media_type: 'image',
                            url: publicUrl,
                            is_cover: i === 0, // First image is cover
                            sort_order: i
                        })
                    }
                }
            }

            // 4. Insert Features
            const featuresToInsert = data.features
                .filter(f => f && f.trim().length > 0)
                .map((f, i) => ({
                    product_id: productId,
                    text: f,
                    sort_order: i,
                    is_highlight: i < 3 // Highlight first 3
                }))

            if (featuresToInsert.length > 0) {
                await supabase.from('product_features').insert(featuresToInsert)
            }

            router.push("/admin")
            router.refresh()

        } catch (error: any) {
            console.error(error)
            alert(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-4xl mx-auto pb-20">
            <Card>
                <CardHeader>
                    <CardTitle>Add New Product</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                            {/* Basic Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Product Name</FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    onChange={handleNameChange} // Override to sync slug
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="slug"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Slug (URL)</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="product_code"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Product Code (SKU)</FormLabel>
                                            <FormControl>
                                                <Input {...field} placeholder="e.g. PJ-WM-00X" />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="price"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Price (THB)</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    {...field}
                                                    onChange={e => field.onChange(e.target.valueAsNumber)}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* Categorization */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-muted/20 rounded-lg">
                                <FormField
                                    control={form.control}
                                    name="primary_track"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Primary Track</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select track" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="website">Website</SelectItem>
                                                    <SelectItem value="mobile">Mobile</SelectItem>
                                                    <SelectItem value="all">All (Both)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="product_type"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Product Type</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select type" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="web">Web Template</SelectItem>
                                                    <SelectItem value="mobile">Mobile App</SelectItem>
                                                    <SelectItem value="web_mobile">Web & Mobile</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* Descriptions */}
                            <FormField
                                control={form.control}
                                name="short_description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Short Description</FormLabel>
                                        <FormControl>
                                            <Textarea {...field} placeholder="Brief summary for card view..." />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="full_description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Full Description (HTML Supported)</FormLabel>
                                        <FormControl>
                                            <Textarea {...field} className="h-40 font-mono text-sm" placeholder="<p>Full details...</p>" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Images */}
                            <div className="space-y-4">
                                <Label>Product Images</Label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                    {imagePreviews.map((src, idx) => (
                                        <div key={idx} className="relative aspect-square border rounded-lg overflow-hidden group">
                                            <img src={src} className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(idx)}
                                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                            {idx === 0 && <span className="absolute bottom-0 w-full bg-black/60 text-white text-xs text-center py-1">Cover</span>}
                                        </div>
                                    ))}
                                    <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 aspect-square">
                                        <Plus className="w-8 h-8 text-muted-foreground" />
                                        <span className="text-xs text-muted-foreground mt-2">Add Image</span>
                                        <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageSelect} />
                                    </label>
                                </div>
                            </div>

                            {/* Features */}
                            <div className="space-y-4">
                                <Label>Features List</Label>
                                {featureFields.map((field, index) => (
                                    <div key={field.id} className="flex gap-2">
                                        <Input
                                            {...form.register(`features.${index}` as const)}
                                            placeholder="Feature highlight..."
                                        />
                                        <Button type="button" variant="ghost" size="icon" onClick={() => removeFeature(index)}>
                                            <X className="w-4 h-4" />
                                        </Button>
                                    </div>
                                ))}
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => appendFeature("")}
                                    className="gap-2"
                                >
                                    <Plus className="w-4 h-4" /> Add Feature
                                </Button>
                            </div>

                            {/* Download Settings */}
                            <div className="space-y-6 border rounded-lg p-6">
                                <h3 className="font-semibold">Download Settings</h3>

                                <FormField
                                    control={form.control}
                                    name="download_method"
                                    render={({ field }) => (
                                        <FormItem className="space-y-3">
                                            <FormLabel>Delivery Method</FormLabel>
                                            <FormControl>
                                                <RadioGroup
                                                    onValueChange={field.onChange}
                                                    defaultValue={field.value}
                                                    className="flex flex-col space-y-1"
                                                >
                                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                                        <FormControl>
                                                            <RadioGroupItem value="system" />
                                                        </FormControl>
                                                        <FormLabel className="font-normal">
                                                            Direct File Upload (System)
                                                        </FormLabel>
                                                    </FormItem>
                                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                                        <FormControl>
                                                            <RadioGroupItem value="google_drive" />
                                                        </FormControl>
                                                        <FormLabel className="font-normal">
                                                            Google Drive Link
                                                        </FormLabel>
                                                    </FormItem>
                                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                                        <FormControl>
                                                            <RadioGroupItem value="both" />
                                                        </FormControl>
                                                        <FormLabel className="font-normal">
                                                            Both
                                                        </FormLabel>
                                                    </FormItem>
                                                </RadioGroup>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                {['google_drive', 'both'].includes(form.watch('download_method')) && (
                                    <FormField
                                        control={form.control}
                                        name="google_drive_url"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Google Drive URL</FormLabel>
                                                <FormControl>
                                                    <Input {...field} placeholder="https://drive.google.com/..." />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                )}

                                {['system', 'both'].includes(form.watch('download_method')) && (
                                    <div className="space-y-2">
                                        <Label>Upload Source File (.zip, .rar)</Label>
                                        <Input
                                            type="file"
                                            onChange={(e) => setSystemFile(e.target.files?.[0] || null)}
                                        />
                                        <p className="text-xs text-muted-foreground">Max size 2GB (Supabase Limit)</p>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end gap-4 pt-10">
                                <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
                                <Button type="submit" disabled={loading} className="min-w-[150px]">
                                    {loading ? <Loader2 className="mr-2 w-4 h-4 animate-spin" /> : "Publish Product"}
                                </Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    )
}
