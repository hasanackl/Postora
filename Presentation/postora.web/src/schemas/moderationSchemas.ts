import { z } from 'zod'

export const reasonSchema = z.object({
  reason: z.string().trim().min(5, 'validation.rejectReason').max(300, 'validation.rejectReasonMax'),
})

export type ReasonFormValues = z.infer<typeof reasonSchema>