// routes/app/dashboard.tsx

import { createFileRoute, Navigate } from '@tanstack/react-router'

export const Route = createFileRoute('/app/_layout/dashboard')({
  component: Dashboard,
})

function Dashboard() {
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('token')
      : null

  if (!token) {
    return <Navigate to="/auth/login" />
  }

  return (
    <div>
      Dashboard Content
    </div>
  )
}