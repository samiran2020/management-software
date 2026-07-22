// routes/index.tsx

import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  useEffect(() => {
    const token = localStorage.getItem('token')

    if (token) {
      window.location.href = '/app/dashboard'
    } else {
      window.location.href = '/auth/login'
    }
  }, [])

  return null
}