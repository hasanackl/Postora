import { createContext } from 'react'
import type { RegisterInput, User } from '../types/user'

export type AuthContextValue = {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (input: RegisterInput) => Promise<boolean>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
