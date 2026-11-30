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
