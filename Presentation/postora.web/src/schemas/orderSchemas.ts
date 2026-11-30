import { z } from 'zod'
import { PHONE_PATTERN } from './authSchemas'

export const orderSchema = z
  .object({
    method: z.enum(['shipping', 'pickup']),
    fullName: z.string().trim().min(3, 'validation.fullName'),
    phone: z
      .string()
      .refine((value) => PHONE_PATTERN.test(value.replace(/\s/g, '')), 'validation.phone'),
    cityId: z.string(),
    districtId: z.string(),
    address: z.string().trim(),
    note: z.string().trim().max(200, 'validation.note'),
  })
  .superRefine((values, ctx) => {
    if (values.method !== 'shipping') return

    if (!values.cityId) {
      ctx.addIssue({ code: 'custom', message: 'validation.city', path: ['cityId'] })
    }
    if (!values.districtId) {
      ctx.addIssue({ code: 'custom', message: 'validation.district', path: ['districtId'] })
    }
    if (values.address.length < 10) {
      ctx.addIssue({ code: 'custom', message: 'validation.address', path: ['address'] })
    }
  })

export type OrderFormValues = z.infer<typeof orderSchema>