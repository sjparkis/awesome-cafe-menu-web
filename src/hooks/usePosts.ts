import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Post } from '@/lib/types'

export function usePosts(limit?: number) {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  const refetch = () => {
    setLoading(true)
    let query = supabase
      .from('posts')
      .select('*')
      .eq('is_published', true)
      .order('published_at', { ascending: false })
    if (limit) query = query.limit(limit)
    query.then(({ data, error }) => {
      if (!error) setPosts(data ?? [])
      setLoading(false)
    })
  }

  useEffect(() => { refetch() }, [])
  return { posts, loading, refetch }
}

export function useAllPosts() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  const refetch = () => {
    setLoading(true)
    supabase
      .from('posts')
      .select('*')
      .order('published_at', { ascending: false })
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error) setPosts(data ?? [])
        setLoading(false)
      })
  }

  useEffect(() => { refetch() }, [])
  return { posts, loading, refetch }
}

export function usePost(slug: string) {
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) { setLoading(false); return }
    supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!error) setPost(data ?? null)
        setLoading(false)
      })
  }, [slug])

  return { post, loading }
}
