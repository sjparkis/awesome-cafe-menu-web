import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Certification } from '@/lib/types'

export function useCertifications() {
  const [certifications, setCertifications] = useState<Certification[]>([])
  const [loading, setLoading] = useState(true)

  const refetch = () => {
    setLoading(true)
    supabase
      .from('certifications')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (!error) setCertifications(data ?? [])
        setLoading(false)
      })
  }

  useEffect(() => { refetch() }, [])
  return { certifications, loading, refetch }
}

export function useAllCertifications() {
  const [certifications, setCertifications] = useState<Certification[]>([])
  const [loading, setLoading] = useState(true)

  const refetch = () => {
    setLoading(true)
    supabase
      .from('certifications')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (!error) setCertifications(data ?? [])
        setLoading(false)
      })
  }

  useEffect(() => { refetch() }, [])
  return { certifications, loading, refetch }
}
