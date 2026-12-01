import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { MainPage } from '@/pages/MainPage'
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
      { index: true, element: <MainPage /> },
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
