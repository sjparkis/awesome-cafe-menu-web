import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { NoticeBanner } from './NoticeBanner'
import { Snowfall } from './Snowfall'
import { useCafeInfo } from '@/hooks/useCafeInfo'

export function Layout() {
  const { info } = useCafeInfo()

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {info.snow_enabled === 'true' && <Snowfall />}
      <NoticeBanner />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
