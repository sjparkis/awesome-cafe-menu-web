import { Link } from 'react-router-dom'
import { useCategories } from '@/hooks/useCategories'
import { useAllMenuItems } from '@/hooks/useMenu'
import { useGallery } from '@/hooks/useGallery'

export function AdminDashboard() {
  const { categories } = useCategories()
  const { items } = useAllMenuItems()
  const { images } = useGallery()

  const stats = [
    { label: 'Categories', value: categories.length, to: '/admin/categories' },
    { label: 'Menu Items', value: items.length, to: '/admin/menu' },
    { label: 'Gallery Images', value: images.length, to: '/admin/gallery' },
    {
      label: 'Available Items',
      value: items.filter(i => i.is_available).length,
      to: '/admin/menu',
    },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-espresso mb-8">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map(({ label, value, to }) => (
          <Link
            key={label}
            to={to}
            className="bg-white border border-espresso/10 p-6 hover:border-espresso/30 transition-colors group"
          >
            <p className="text-3xl font-bold text-espresso group-hover:text-terracotta transition-colors">
              {value}
            </p>
            <p className="text-espresso/50 text-sm mt-1">{label}</p>
          </Link>
        ))}
      </div>
      <div>
        <h2 className="text-lg font-semibold text-espresso mb-4">Quick Actions</h2>
        <div className="flex gap-3">
          <Link
            to="/admin/menu"
            className="px-5 py-2.5 bg-espresso text-cream text-sm font-medium hover:bg-terracotta transition-colors"
          >
            Add Menu Item
          </Link>
          <Link
            to="/admin/gallery"
            className="px-5 py-2.5 border border-espresso text-espresso text-sm font-medium hover:bg-espresso hover:text-cream transition-colors"
          >
            Upload Photo
          </Link>
        </div>
      </div>
    </div>
  )
}
