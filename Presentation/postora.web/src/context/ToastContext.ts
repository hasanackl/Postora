import { createContext } from 'react'

export type ToastContextValue = {
  success: (messageKey: string) => void
  error: (messageKey: string) => void
  info: (messageKey: string) => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)
