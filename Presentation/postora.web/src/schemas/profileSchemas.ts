import { z } from 'zod'
import { fullNameRule, passwordRule, phoneRule } from './authSchemas'

export const profileSchema = z.object({
  fullName: fullNameRule,
  email: z.email('validation.email'),
  phone: phoneRule,
  cityId: z.string().min(1, 'validation.city'),
})

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'validation.required'),
    newPassword: passwordRule,
    newPasswordConfirm: z.string(),
  })
  .refine((data) => data.newPassword === data.newPasswordConfirm, {
    error: 'auth.passwordMismatch',
    path: ['newPasswordConfirm'],
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    error: 'validation.samePassword',
    path: ['newPassword'],
  })

export type ProfileFormValues = z.infer<typeof profileSchema>
export type PasswordFormValues = z.infer<typeof passwordSchema>