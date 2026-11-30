import { useState } from 'react'
import { useGallery } from '@/hooks/useGallery'
import { Modal } from '@/components/ui/Modal'

export function Gallery() {
  const { images, loading } = useGallery()
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null)

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-terracotta mb-2">GALLERY</p>
        <h1 className="text-5xl font-bold text-espresso">Gallery</h1>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="aspect-square bg-espresso/10 animate-pulse" />
          ))}
        </div>
      ) : images.length === 0 ? (
        <p className="text-espresso/40 py-16 text-center">No images yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map(img => (
            <button
              key={img.id}
              onClick={() => setLightboxUrl(img.image_url)}
              className="aspect-square overflow-hidden group"
            >
              <img
                src={img.image_url}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      )}

      <Modal isOpen={lightboxUrl !== null} onClose={() => setLightboxUrl(null)}>
        {lightboxUrl && (
          <div className="relative">
            <button
              onClick={() => setLightboxUrl(null)}
              className="absolute top-3 right-3 z-10 bg-espresso/60 text-cream w-8 h-8 flex items-center justify-center hover:bg-espresso transition-colors"
              aria-label="닫기"
            >
              ×
            </button>
            <img src={lightboxUrl} alt="" className="w-full max-h-[80vh] object-contain" />
          </div>
        )}
      </Modal>
    </div>
  )
}
