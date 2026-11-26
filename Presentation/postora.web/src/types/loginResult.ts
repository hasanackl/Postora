import type { User } from './user'

export type LoginFailReason = 'invalidCredentials' | 'inactive' | 'forbidden'

export type LoginResult =
  | { ok: true; user: User }
  | { ok: false; reason: LoginFailReason }
