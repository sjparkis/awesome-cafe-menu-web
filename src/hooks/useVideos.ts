import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Video } from '@/lib/types'

export function extractYoutubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/
  )
  return match ? match[1] : null
}

export function useVideos() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  const refetch = () => {
    setLoading(true)
    supabase
      .from('videos')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (!error) setVideos(data ?? [])
        setLoading(false)
      })
  }

  useEffect(() => { refetch() }, [])

  const heroVideo = videos.find(v => v.is_hero) ?? null
  const gridVideos = videos.filter(v => !v.is_hero)

  return { videos, heroVideo, gridVideos, loading, refetch }
}

export function useAllVideos() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  const refetch = () => {
    setLoading(true)
    supabase
      .from('videos')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (!error) setVideos(data ?? [])
        setLoading(false)
      })
  }

  useEffect(() => { refetch() }, [])

  return { videos, loading, refetch }
}
