import { z } from 'zod'

export const listingSchema = z.object({
  title: z.string().trim().min(5, 'validation.listingTitle').max(80, 'validation.listingTitle'),
  categoryId: z.string().min(1, 'validation.category'),
  description: z.string().trim().min(20, 'validation.description'),
  price: z.string().refine((value) => Number(value) > 0, 'validation.price'),
  cityId: z.string().min(1, 'validation.city'),
  subcategoryId: z.string().min(1, 'validation.subcategory'),
  districtId: z.string().min(1, 'validation.district'),
  photos: z.array(
    z.object({
      url: z.url('validation.photoUrl'),
    }),
  ),
})

export type ListingFormValues = z.infer<typeof listingSchema>
