import { z } from 'zod'

export const reviewSchema = z.object({
  rating: z.enum(['1', '2', '3', '4', '5'], { error: 'validation.rating' }),
  text: z.string().trim().max(300, 'validation.reviewText'),
})

export type ReviewFormValues = z.infer<typeof reviewSchema>
