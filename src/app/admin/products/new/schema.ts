import { z } from 'zod'

export const productFormSchema = z.object({
    // Basic Info
    name: z.string().min(3, "Name must be at least 3 characters"),
    product_code: z.string().min(3, "Product Code required"),
    slug: z.string().min(3, "Slug required"),
    price: z.number().min(0, "Price must be >= 0"),

    // Categorization
    primary_track: z.enum(['website', 'mobile', 'all']),
    product_type: z.enum(['web', 'mobile', 'web_mobile']),

    // Content
    short_description: z.string().optional(),
    full_description: z.string().optional(),

    // Download Settings
    download_method: z.enum(['system', 'google_drive', 'both']),
    google_drive_url: z.string().url().optional().or(z.literal('')),
    system_file: z.any().optional(), // Will handle file validation manually or refine types

    // Features (Array of strings)
    features: z.array(z.string()),

    // Media
    // For file inputs, handling in React state usually easier than Zod direct
})

export type ProductFormValues = z.infer<typeof productFormSchema>
