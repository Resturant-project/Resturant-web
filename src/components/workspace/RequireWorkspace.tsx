import { Navigate, Outlet } from 'react-router-dom'
import { useWorkspace } from '../../context/WorkspaceContext'

export function RequireWorkspace() {
  const { session } = useWorkspace()
  if (!session) return <Navigate to="/login" replace />
  return <Outlet />
}

export function GuestOnly() {
  const { session } = useWorkspace()
  if (session) return <Navigate to="/workspace" replace />
  return <Outlet />
}
