import { useState } from 'react'
import type { ReactNode } from 'react'
import { AuthContext } from './AuthContext'
import type { RegisterInput, StoredUser, User, ProfileInput } from '../types/user'
import type { LoginResult } from '../types/loginResult'
import type { Permission } from '../types/permission'
import { normalizeEmail, normalizePhone } from '../utils/normalize'
import { hasPermission } from '../utils/access'
import { readStorage, writeStorage, removeStorage } from '../lib/storage'
import { STORAGE_KEYS } from '../constants/storageKeys'
import { useAppData } from '../hooks/useAppData'
import { toPublicUser } from '../store/selectors'
import { nextId } from '../utils/nextId'

type AuthProviderProps = {
  children: ReactNode
}

function AuthProvider({ children }: AuthProviderProps) {
  const { data, dispatch } = useAppData()
  const [sessionUser, setSessionUser] = useState<User | null>(() =>
    readStorage<User | null>(STORAGE_KEYS.user, null),
  )

  const storedUser = sessionUser ? data.users.find((item) => item.id === sessionUser.id) : undefined
  const user = storedUser && storedUser.isActive ? toPublicUser(storedUser) : null

  function saveSession(newUser: User) {
    setSessionUser(newUser)
    writeStorage(STORAGE_KEYS.user, newUser)
  }

  async function login(email: string, password: string, requiredPermission?: Permission): Promise<LoginResult> {
    const normalizedEmail = normalizeEmail(email)
    const found = data.users.find(
      (item) => normalizeEmail(item.email) === normalizedEmail && item.password === password,
    )

    if (!found) {
      return { ok: false, reason: 'invalidCredentials' }
    }

    if (!found.isActive) {
      return { ok: false, reason: 'inactive' }
    }

    if (requiredPermission && !hasPermission(found, requiredPermission)) {
      return { ok: false, reason: 'forbidden' }
    }

    const publicUser = toPublicUser(found)
    saveSession(publicUser)
    return { ok: true, user: publicUser }
  }

  async function register(input: RegisterInput) {
    const email = normalizeEmail(input.email)
    const exists = data.users.some((item) => normalizeEmail(item.email) === email)

    if (exists) {
      return false
    }

    const newUser: StoredUser = {
      id: nextId(data.users),
      fullName: input.fullName.trim(),
      email,
      phone: normalizePhone(input.phone),
      cityId: input.cityId,
      role: 'user',
      isActive: true,
      createdDate: new Date().toISOString(),
      password: input.password,
    }

    dispatch({ type: 'user/registered', user: newUser })
    saveSession(toPublicUser(newUser))
    return true
  }

  async function updateProfile(input: ProfileInput) {
    if (!storedUser) return false

    const email = normalizeEmail(input.email)
    const emailTaken = data.users.some(
      (item) => item.id !== storedUser.id && normalizeEmail(item.email) === email,
    )

    if (emailTaken) {
      return false
    }

    dispatch({
      type: 'user/profileUpdated',
      userId: storedUser.id,
      changes: {
        fullName: input.fullName.trim(),
        email,
        phone: normalizePhone(input.phone),
        cityId: input.cityId,
      },
    })
    return true
  }

  async function changePassword(currentPassword: string, newPassword: string) {
    if (!storedUser || storedUser.password !== currentPassword) {
      return false
    }

    dispatch({ type: 'user/passwordChanged', userId: storedUser.id, password: newPassword })
    return true
  }

  function logout() {
    setSessionUser(null)
    removeStorage(STORAGE_KEYS.user)
  }

  return (
    <AuthContext value={{ user, login, register, updateProfile, changePassword, logout }}>
      {children}
    </AuthContext>
  )
}



export default AuthProvider
