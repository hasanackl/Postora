import { ROLE_PERMISSIONS } from '../constants/access'
import type { Permission } from '../types/permission'
import type { User } from '../types/user'

export function hasPermission(user: User | null, permission: Permission) {
  if (!user || !user.isActive) return false
  return ROLE_PERMISSIONS[user.role].includes(permission)
}
