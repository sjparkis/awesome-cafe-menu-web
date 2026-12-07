import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { MainPage } from '@/pages/MainPage'
import { Slideshow } from '@/pages/Slideshow'
import { NoticeDetail } from '@/pages/NoticeDetail'
import { AdminLogin } from '@/pages/admin/AdminLogin'
import { AdminDashboard } from '@/pages/admin/AdminDashboard'
import { AdminCategories } from '@/pages/admin/AdminCategories'
import { AdminMenu } from '@/pages/admin/AdminMenu'
import { AdminGallery } from '@/pages/admin/AdminGallery'
import { AdminSettings } from '@/pages/admin/AdminSettings'
import { AdminNotice } from '@/pages/admin/AdminNotice'
import { AdminVideos } from '@/pages/admin/AdminVideos'
import { AdminCertifications } from '@/pages/admin/AdminCertifications'
import { AdminStory } from '@/pages/admin/AdminStory'
import { Story } from '@/pages/Story'
import { StoryDetail } from '@/pages/StoryDetail'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <MainPage /> },
      { path: 'notice/:id', element: <NoticeDetail /> },
      { path: 'story', element: <Story /> },
      { path: 'story/:slug', element: <StoryDetail /> },
    ],
  },
  { path: '/slideshow', element: <Slideshow /> },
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
      { path: 'notice', element: <AdminNotice /> },
      { path: 'videos', element: <AdminVideos /> },
      { path: 'certifications', element: <AdminCertifications /> },
      { path: 'story', element: <AdminStory /> },
      { path: 'settings', element: <AdminSettings /> },
    ],
  },
])
