export type UserRole = 'user' | 'admin'

export type User = {
  id: number
  fullName: string
  email: string
  phone: string
  cityId: number
  role: UserRole
  isActive: boolean
  createdDate: string
}

export type StoredUser = User & {
  password: string
}

export type RegisterInput = {
  fullName: string
  email: string
  phone: string
  cityId: number
  password: string
}

export type ProfileInput = {
  fullName: string
  email: string
  phone: string
  cityId: number
}

export type UserRoleFilter = UserRole | 'all'
export type UserStatusFilter = 'active' | 'inactive' | 'all'

export type UserFilters = {
  query: string
  role: UserRoleFilter
  status: UserStatusFilter
}

export type AdminUserView = User & {
  cityName: string
  listingCount: number
}
