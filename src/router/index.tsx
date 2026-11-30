import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { Home } from '@/pages/Home'
import { Menu } from '@/pages/Menu'
import { About } from '@/pages/About'
import { Gallery } from '@/pages/Gallery'
import { Visit } from '@/pages/Visit'
import { AdminLogin } from '@/pages/admin/AdminLogin'
import { AdminDashboard } from '@/pages/admin/AdminDashboard'
import { AdminCategories } from '@/pages/admin/AdminCategories'
import { AdminMenu } from '@/pages/admin/AdminMenu'
import { AdminGallery } from '@/pages/admin/AdminGallery'
import { AdminSettings } from '@/pages/admin/AdminSettings'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'menu', element: <Menu /> },
      { path: 'about', element: <About /> },
      { path: 'gallery', element: <Gallery /> },
      { path: 'visit', element: <Visit /> },
    ],
  },
  { path: '/admin', element: <AdminLogin /> },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: 'dashboard', element: <AdminDashboard /> },
      { path: 'categories', element: <AdminCategories /> },
      { path: 'menu', element: <AdminMenu /> },
      { path: 'gallery', element: <AdminGallery /> },
      { path: 'settings', element: <AdminSettings /> },
    ],
  },
])
