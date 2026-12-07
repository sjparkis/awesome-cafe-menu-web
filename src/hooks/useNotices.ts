import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Notice } from '@/lib/types'

export function useNotices() {
  const [notices, setNotices] = useState<Notice[]>([])
  const [loading, setLoading] = useState(true)

  const refetch = () => {
    setLoading(true)
    supabase
      .from('notices')
      .select('*')
      .eq('is_active', true)
      .or('expires_at.is.null,expires_at.gt.' + new Date().toISOString())
      .order('is_pinned', { ascending: false })
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error) setNotices(data ?? [])
        setLoading(false)
      })
  }

  useEffect(() => { refetch() }, [])

  return { notices, loading, refetch }
}

export function useAllNotices() {
  const [notices, setNotices] = useState<Notice[]>([])
  const [loading, setLoading] = useState(true)

  const refetch = () => {
    setLoading(true)
    supabase
      .from('notices')
      .select('*')
      .order('is_pinned', { ascending: false })
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error) setNotices(data ?? [])
        setLoading(false)
      })
  }

  useEffect(() => { refetch() }, [])

  return { notices, loading, refetch }
}

export function useActiveBanner() {
  const [banner, setBanner] = useState<Notice | null>(null)

  useEffect(() => {
    supabase
      .from('notices')
      .select('*')
      .eq('is_active', true)
      .eq('is_banner', true)
      .or('expires_at.is.null,expires_at.gt.' + new Date().toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!error) setBanner(data ?? null)
      })
  }, [])

  return { banner }
}
