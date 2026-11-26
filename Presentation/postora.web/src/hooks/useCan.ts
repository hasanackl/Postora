import { useAuth } from './useAuth'
import { hasPermission } from '../utils/access'
import type { Permission } from '../types/permission'

export function useCan() {
  const { user } = useAuth()

  return function can(permission: Permission) {
    return hasPermission(user, permission)
  }
}
