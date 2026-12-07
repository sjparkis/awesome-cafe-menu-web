import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useGallery } from '@/hooks/useGallery'
import { ImageUpload } from '@/components/admin/ImageUpload'

export function AdminGallery() {
  const { images, loading, refetch } = useGallery()
  const [actionError, setActionError] = useState<string | null>(null)

  const handleUpload = async (url: string) => {
    setActionError(null)
    const { error } = await supabase
      .from('gallery_images')
      .insert({ image_url: url, display_order: images.length })
    if (error) setActionError(error.message)
    else refetch()
  }

  const handleDelete = async (id: string, imageUrl: string) => {
    if (!confirm('Delete this image?')) return
    setActionError(null)
    const afterPublic = imageUrl.split('/public/')[1]
    if (afterPublic) {
      const [bucket, ...rest] = afterPublic.split('/')
      await supabase.storage.from(bucket).remove([rest.join('/')])
    }
    const { error } = await supabase.from('gallery_images').delete().eq('id', id)
    if (error) setActionError(error.message)
    else refetch()
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-espresso mb-8">Gallery</h1>
      <div className="mb-8">
        <ImageUpload bucket="gallery" onUpload={handleUpload} />
        {actionError && <p className="text-xs text-red-500 mt-2">{actionError}</p>}
      </div>
      {loading ? (
        <div className="grid grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-square bg-espresso/5 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {images.map(img => (
            <div key={img.id} className="relative group aspect-square">
              <img src={img.image_url} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => handleDelete(img.id, img.image_url)}
                className="absolute inset-0 bg-espresso/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-cream text-sm font-medium"
              >
                Delete
              </button>
            </div>
          ))}
          {images.length === 0 && (
            <p className="text-espresso/40 py-8 col-span-3 text-center">No images yet.</p>
          )}
        </div>
      )}
    </div>
  )
}
