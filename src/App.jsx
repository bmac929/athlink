import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Landing from './pages/Landing'
import AthleteDashboard from './pages/AthleteDashboard'
import AlumniDashboard from './pages/AlumniDashboard'
import PartnerDashboard from './pages/PartnerDashboard'

function ProtectedRoute({ children, requiredRole }) {
  const { role } = useAuth()
  if (!role) return <Navigate to="/" replace />
  if (requiredRole && role !== requiredRole) return <Navigate to={`/${role}`} replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        path="/athlete/*"
        element={
          <ProtectedRoute requiredRole="athlete">
            <AthleteDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/alumni/*"
        element={
          <ProtectedRoute requiredRole="alumni">
            <AlumniDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/partner/*"
        element={
          <ProtectedRoute requiredRole="partner">
            <PartnerDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
