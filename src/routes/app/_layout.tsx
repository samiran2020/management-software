// routes/app/_layout.tsx

import { Outlet, createFileRoute } from '@tanstack/react-router'
import { Header } from '#/components/Header'
import { Footer } from '#/components/Footer'

export const Route = createFileRoute('/app/_layout')({
  component: Layout,
})

function Layout() {
  return (
    <>
      <Header />

      <main className=" mx-auto w-full max-w-container px-4 md:px-6 lg:px-8">
        <div className="main-background">
          <Outlet />
        </div>
      </main>

      <Footer />
    </>
  )
}