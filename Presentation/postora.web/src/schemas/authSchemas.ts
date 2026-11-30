import { z } from 'zod'

export const PHONE_PATTERN = /^05\d{9}$/

export const fullNameRule = z.string().trim().min(3, 'validation.fullName')

export const phoneRule = z
  .string()
  .refine((value) => PHONE_PATTERN.test(value.replace(/\s/g, '')), 'validation.phone')

export const passwordRule = z
  .string()
  .min(8, 'validation.password')
  .regex(/[A-Za-z]/, 'validation.password')
  .regex(/\d/, 'validation.password')

export const loginSchema = z.object({
  email: z.email('validation.email'),
  password: z.string().min(1, 'validation.required'),
})

export const registerSchema = z
  .object({
    fullName: fullNameRule,
    email: z.email('validation.email'),
    phone: phoneRule,
    cityId: z.string().min(1, 'validation.city'),
    password: passwordRule,
    passwordConfirm: z.string(),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    error: 'auth.passwordMismatch',
    path: ['passwordConfirm'],
  })

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.infer<typeof registerSchema>