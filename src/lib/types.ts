export interface Category {
  id: string
  name: string
  display_order: number
  created_at: string
}

export interface MenuItem {
  id: string
  category_id: string | null
  name: string
  description: string | null
  price: number | null
  image_url: string | null
  is_available: boolean
  flavor_tags: string[]
  created_at: string
  updated_at: string
}

export interface GalleryImage {
  id: string
  image_url: string
  display_order: number
  created_at: string
}

export interface CafeInfo {
  key: string
  value: string
}

export interface Certification {
  id: string
  issuing_body: string
  credential: string
  holder: string | null
  valid_from: string | null
  valid_to: string | null
  description: string | null
  image_url: string | null
  sort_order: number
  is_active: boolean
  created_at: string
}

export interface Video {
  id: string
  youtube_url: string
  title: string | null
  is_hero: boolean
  is_active: boolean
  sort_order: number
  created_at: string
}

export interface Post {
  id: string
  title: string
  slug: string
  content: string | null
  cover_image_url: string | null
  category: string | null
  is_published: boolean
  published_at: string | null
  sort_order: number
  created_at: string
  updated_at: string
}

export interface Notice {
  id: string
  title: string
  content: string
  category: string
  is_active: boolean
  is_pinned: boolean
  is_banner: boolean
  banner_color: string
  expires_at: string | null
  created_at: string
  updated_at: string
}
