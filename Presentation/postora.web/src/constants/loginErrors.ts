import type { LoginFailReason } from '../types/loginResult'

export const LOGIN_ERROR_KEYS: Record<LoginFailReason, string> = {
  invalidCredentials: 'auth.loginError',
  inactive: 'auth.inactiveAccount',
  forbidden: 'auth.notAdmin',
}
