import type { Permission } from '../types/permission'
import type { UserRole } from '../types/user'

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  user: ['userPanel:access', 'listing:create', 'favorite:manage', 'order:create'],
  admin: ['adminPanel:access', 'listing:moderate', 'user:manage', 'order:manage', 'report:view', 'settings:manage'],
}

export const ROLE_HOME_PATH: Record<UserRole, string> = {
  user: '/dashboard',
  admin: '/admin',
}

export const ROLE_LABEL_KEYS: Record<UserRole, string> = {
  user: 'sidebar.roleUser',
  admin: 'sidebar.roleAdmin',
}
