import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import type { Notice } from '@/lib/types'

export function NoticeDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [notice, setNotice] = useState<Notice | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    supabase
      .from('notices')
      .select('*')
      .eq('id', id)
      .eq('is_active', true)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error || !data) navigate('/#notice', { replace: true })
        else setNotice(data)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="space-y-4">
          <div className="h-6 w-32 bg-espresso/5 animate-pulse" />
          <div className="h-10 w-2/3 bg-espresso/5 animate-pulse" />
          <div className="h-40 bg-espresso/5 animate-pulse mt-8" />
        </div>
      </div>
    )
  }

  if (!notice) return null

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Helmet>
        <title>{notice.title} — Awesome Roasters</title>
      </Helmet>
      <Link
        to="/#notice"
        className="inline-flex items-center gap-2 text-xs tracking-widest text-espresso/40 hover:text-espresso/70 transition-colors mb-10 uppercase"
      >
        ← 목록으로
      </Link>

      <div className="flex items-center gap-3 mb-5">
        <span className="text-[10px] font-bold tracking-widest text-terracotta uppercase">
          {notice.category}
        </span>
        <span className="text-espresso/20">|</span>
        <span className="text-xs text-espresso/35">
          {new Date(notice.created_at).toLocaleDateString('ko-KR', {
            year: 'numeric', month: 'long', day: 'numeric',
          })}
        </span>
      </div>

      <h1 className="text-3xl font-bold text-espresso leading-snug mb-8">
        {notice.title}
      </h1>

      <div className="border-t border-espresso/10 pt-8">
        <p className="text-sm leading-[1.95] text-espresso/70 whitespace-pre-line">
          {notice.content}
        </p>
      </div>
    </div>
  )
}
