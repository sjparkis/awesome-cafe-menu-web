import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export function useCafeInfo() {
  const [info, setInfo] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)

  const refetch = () => {
    setLoading(true)
    supabase
      .from('cafe_info')
      .select('*')
      .then(({ data, error }) => {
        if (!error && data) {
          setInfo(Object.fromEntries(data.map(({ key, value }: { key: string; value: string }) => [key, value])))
        }
        setLoading(false)
      })
  }

  useEffect(() => {
    refetch()
  }, [])

  return { info, loading, refetch }
}
