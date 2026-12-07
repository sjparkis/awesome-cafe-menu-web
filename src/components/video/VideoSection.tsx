import { useState } from 'react'
import { useVideos, extractYoutubeId } from '@/hooks/useVideos'
import type { Video } from '@/lib/types'

function HeroVideo({ video }: { video: Video }) {
  const id = extractYoutubeId(video.youtube_url)
  if (!id) return null

  return (
    <div className="relative w-full overflow-hidden bg-espresso" style={{ height: '100vh' }}>
      <div
        className="absolute inset-0"
        style={{ pointerEvents: 'none' }}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&modestbranding=1&showinfo=0`}
          allow="autoplay; encrypted-media"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '177.78vh',
            height: '100vh',
            minWidth: '100%',
            minHeight: '56.25vw',
            border: 'none',
          }}
        />
      </div>
      <div className="absolute inset-0 bg-black/40" />
      {video.title && (
        <div className="absolute bottom-10 left-10 right-10 z-10">
          <p className="text-white/50 text-xs tracking-[0.3em] uppercase mb-2">FEATURED</p>
          <h3 className="text-white text-3xl font-light">{video.title}</h3>
        </div>
      )}
    </div>
  )
}

function VideoThumb({ video, onClick }: { video: Video; onClick: () => void }) {
  const id = extractYoutubeId(video.youtube_url)
  if (!id) return null

  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden bg-espresso/10 aspect-video w-full text-left"
    >
      <img
        src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
        alt={video.title ?? ''}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
          <span className="text-white text-xl ml-1">▶</span>
        </div>
      </div>
      {video.title && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
          <p className="text-white text-sm font-medium truncate">{video.title}</p>
        </div>
      )}
    </button>
  )
}

function VideoModal({ video, onClose }: { video: Video; onClose: () => void }) {
  const id = extractYoutubeId(video.youtube_url)
  if (!id) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-6 right-6 text-white/70 hover:text-white text-sm tracking-widest"
        onClick={onClose}
      >
        CLOSE ✕
      </button>
      <div
        className="w-full max-w-5xl"
        style={{ aspectRatio: '16/9' }}
        onClick={e => e.stopPropagation()}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
          style={{ width: '100%', height: '100%', border: 'none' }}
        />
      </div>
    </div>
  )
}

export function VideoSection() {
  const { heroVideo, gridVideos, loading } = useVideos()
  const [activeVideo, setActiveVideo] = useState<Video | null>(null)

  if (loading) return null
  if (!heroVideo && gridVideos.length === 0) return null

  return (
    <>
      {heroVideo && <HeroVideo video={heroVideo} />}

      {gridVideos.length > 0 && (
        <section className="py-24 bg-espresso">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-xs font-semibold tracking-widest text-terracotta mb-2">OUR VIDEOS</p>
            <h2 className="text-4xl font-bold text-cream mb-12">Watch & Explore</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {gridVideos.map(v => (
                <VideoThumb key={v.id} video={v} onClick={() => setActiveVideo(v)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {activeVideo && (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </>
  )
}
