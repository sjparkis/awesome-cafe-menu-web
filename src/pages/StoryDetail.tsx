import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { usePost } from '@/hooks/usePosts'

export function StoryDetail() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { post, loading } = usePost(slug ?? '')

  useEffect(() => {
    if (!loading && !post) {
      navigate('/story', { replace: true })
    }
  }, [loading, post, navigate])

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 space-y-4">
        <div className="h-4 w-24 bg-espresso/5 animate-pulse" />
        <div className="h-10 w-3/4 bg-espresso/5 animate-pulse" />
        <div className="h-64 bg-espresso/5 animate-pulse mt-8" />
      </div>
    )
  }

  if (!post) return null

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Helmet>
        <title>{post.title} — Awesome Roasters</title>
      </Helmet>

      <Link
        to="/story"
        className="inline-flex items-center gap-2 text-xs tracking-widest text-espresso/40 hover:text-espresso/70 transition-colors mb-10 uppercase"
      >
        ← 목록으로
      </Link>

      {post.cover_image_url && (
        <div className="aspect-[16/9] overflow-hidden mb-10">
          <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="flex items-center gap-3 mb-5">
        {post.category && (
          <>
            <span className="text-[10px] font-bold tracking-widest text-terracotta uppercase">
              {post.category}
            </span>
            <span className="text-espresso/20">|</span>
          </>
        )}
        {post.published_at && (
          <span className="text-xs text-espresso/35">
            {new Date(post.published_at).toLocaleDateString('ko-KR', {
              year: 'numeric', month: 'long', day: 'numeric',
            })}
          </span>
        )}
      </div>

      <h1 className="text-3xl font-bold text-espresso leading-snug mb-10">
        {post.title}
      </h1>

      <div className="border-t border-espresso/10 pt-10 prose-story">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {post.content ?? ''}
        </ReactMarkdown>
      </div>
    </div>
  )
}
