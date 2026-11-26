import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { hasPermission } from '../../utils/access'
import type { Permission } from '../../types/permission'

type PermissionRouteProps = {
  permission: Permission
  loginPath?: string
}

function PermissionRoute({ permission, loginPath = '/login' }: PermissionRouteProps) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to={loginPath} replace state={{ from: location.pathname + location.search }} />
  }

  if (!hasPermission(user, permission)) {
    return <Navigate to="/unauthorized" replace />
  }

  return <Outlet />
}

export default PermissionRoute
