import { useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, token } = useSelector((s) => s.auth)
  const location = useLocation()
  const isAuthed = Boolean(token)
  const isAllowed = isAuthed && (!adminOnly || user?.isAdmin)
  if (!isAllowed) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return children
}


