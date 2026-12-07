import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { GalleryImage } from '@/lib/types'

export function useGallery() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)

  const refetch = () => {
    setLoading(true)
    supabase
      .from('gallery_images')
      .select('*')
      .order('display_order')
      .then(({ data, error }) => {
        if (!error) setImages(data ?? [])
        setLoading(false)
      })
  }

  useEffect(() => {
    refetch()
  }, [])

  return { images, loading, refetch }
}
