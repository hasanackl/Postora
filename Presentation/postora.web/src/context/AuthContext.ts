import { createContext } from 'react'
import type { RegisterInput, User, ProfileInput } from '../types/user'
import type { LoginResult } from '../types/loginResult'
import type { Permission } from '../types/permission'

export type AuthContextValue = {
  user: User | null
  login: (email: string, password: string, requiredPermission?: Permission) => Promise<LoginResult>
  register: (input: RegisterInput) => Promise<boolean>
  updateProfile: (input: ProfileInput) => Promise<boolean>
  changePassword: (currentPassword: string, newPassword: string) => Promise<boolean>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
