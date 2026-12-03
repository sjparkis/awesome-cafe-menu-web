import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { NoticeBanner } from './NoticeBanner'

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <NoticeBanner />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
