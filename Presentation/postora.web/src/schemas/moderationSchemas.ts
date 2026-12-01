import { z } from 'zod'

export const rejectSchema = z.object({
  reason: z.string().trim().min(5, 'validation.rejectReason').max(300, 'validation.rejectReasonMax'),
})

export type RejectFormValues = z.infer<typeof rejectSchema>
