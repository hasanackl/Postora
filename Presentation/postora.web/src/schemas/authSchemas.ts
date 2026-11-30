import { z } from 'zod'

export const PHONE_PATTERN = /^05\d{9}$/

export const loginSchema = z.object({
  email: z.email('validation.email'),
  password: z.string().min(1, 'validation.required'),
})

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(3, 'validation.fullName'),
    email: z.email('validation.email'),
    phone: z
      .string()
      .refine((value) => PHONE_PATTERN.test(value.replace(/\s/g, '')), 'validation.phone'),
    cityId: z.string().min(1, 'validation.city'),
    password: z
      .string()
      .min(8, 'validation.password')
      .regex(/[A-Za-z]/, 'validation.password')
      .regex(/\d/, 'validation.password'),
    passwordConfirm: z.string(),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    error: 'auth.passwordMismatch',
    path: ['passwordConfirm'],
  })

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.infer<typeof registerSchema>