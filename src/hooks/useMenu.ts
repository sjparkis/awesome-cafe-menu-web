import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { MenuItem } from '@/lib/types'

export function useMenu(categoryId?: string | null) {
  const [items, setItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    let query = supabase
      .from('menu_items')
      .select('*')
      .eq('is_available', true)
      .order('created_at')

    if (categoryId) {
      query = query.eq('category_id', categoryId)
    }

    query.then(({ data, error }) => {
      if (error) setError(error.message)
      else setItems(data ?? [])
      setLoading(false)
    })
  }, [categoryId])

  return { items, loading, error }
}

export function useAllMenuItems() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refetch = () => {
    setLoading(true)
    supabase
      .from('menu_items')
      .select('*')
      .order('created_at')
      .then(({ data, error }) => {
        if (error) setError(error.message)
        else setItems(data ?? [])
        setLoading(false)
      })
  }

  useEffect(() => {
    refetch()
  }, [])

  return { items, loading, error, refetch }
}
