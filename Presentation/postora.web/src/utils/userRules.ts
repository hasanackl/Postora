import type { User, UserRole, UserStatusFilter } from '../types/user'

const USER_ROLES: UserRole[] = ['user', 'admin']
const USER_STATUS_FILTERS: UserStatusFilter[] = ['active', 'inactive']

export function isUserRole(value: string | null): value is UserRole {
  return USER_ROLES.some((role) => role === value)
}

export function isUserStatusFilter(value: string | null): value is UserStatusFilter {
  return USER_STATUS_FILTERS.some((status) => status === value)
}

export function canChangeUserStatus(user: User) {
  return user.role === 'user'
}
