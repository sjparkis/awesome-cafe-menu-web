import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { usePosts } from '@/hooks/usePosts'

const CATEGORIES = ['전체', '원두 이야기', '로스팅 노트']

function excerpt(content: string | null, len = 120) {
  if (!content) return ''
  const plain = content.replace(/[#*>`\-|_\[\]()]/g, '').replace(/\n+/g, ' ').trim()
  return plain.length > len ? plain.slice(0, len) + '…' : plain
}

export function Story() {
  const { posts, loading } = usePosts()
  const [activeCategory, setActiveCategory] = useState('전체')

  const filtered = activeCategory === '전체'
    ? posts
    : posts.filter(p => p.category === activeCategory)

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <Helmet>
        <title>Story — Awesome Roasters</title>
      </Helmet>

      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-terracotta mb-2">STORY</p>
        <h1 className="text-5xl font-bold text-espresso">Stories</h1>
      </div>

      <div className="flex gap-2 mb-10 flex-wrap">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 text-xs font-semibold tracking-widest border transition-colors ${
              activeCategory === cat
                ? 'bg-espresso text-cream border-espresso'
                : 'border-espresso/20 text-espresso/50 hover:border-espresso hover:text-espresso'
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[16/9] bg-espresso/5 animate-pulse" />
              <div className="h-4 w-2/3 bg-espresso/5 animate-pulse" />
              <div className="h-3 w-full bg-espresso/5 animate-pulse" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-espresso/30 py-24 text-center text-sm">등록된 글이 없습니다.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(post => (
            <Link
              key={post.id}
              to={`/story/${post.slug}`}
              className="group block"
            >
              <div className="aspect-[16/9] overflow-hidden mb-4 bg-espresso/5">
                {post.cover_image_url ? (
                  <img
                    src={post.cover_image_url}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-end justify-start p-5"
                    style={{ background: 'linear-gradient(135deg, #2C1A0E 0%, #4a2e1a 50%, #C4612A 100%)' }}
                  >
                    <span className="text-cream/30 text-xs font-bold tracking-[0.3em]">AWESOME</span>
                  </div>
                )}
              </div>
              {post.category && (
                <p className="text-[10px] font-bold tracking-widest text-terracotta mb-2">
                  {post.category.toUpperCase()}
                </p>
              )}
              <h2 className="text-lg font-bold text-espresso leading-snug mb-2 group-hover:text-terracotta transition-colors">
                {post.title}
              </h2>
              <p className="text-xs text-espresso/50 leading-relaxed line-clamp-2">
                {excerpt(post.content)}
              </p>
              <p className="text-xs text-espresso/30 mt-3">
                {post.published_at
                  ? new Date(post.published_at).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })
                  : ''}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
