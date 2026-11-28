import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ToastContext } from './ToastContext'
import ToastContainer from '../components/common/ToastContainer'
import type { Toast, ToastType } from '../types/toast'

const TOAST_DURATION = 4000
const MAX_TOASTS = 3

type ToastProviderProps = {
  children: ReactNode
}

function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const nextIdRef = useRef(1)

  function dismiss(id: number) {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }

  function show(type: ToastType, messageKey: string) {
    const id = nextIdRef.current
    nextIdRef.current += 1

    setToasts((current) => [...current, { id, type, messageKey }].slice(-MAX_TOASTS))
    setTimeout(() => dismiss(id), TOAST_DURATION)
  }

  const value = {
    success: (messageKey: string) => show('success', messageKey),
    error: (messageKey: string) => show('error', messageKey),
    info: (messageKey: string) => show('info', messageKey),
  }

  return (
    <ToastContext value={value}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </ToastContext>
  )
}

export default ToastProvider