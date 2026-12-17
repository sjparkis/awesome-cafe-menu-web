import { lazy, Suspense, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Home } from './Home'
import { Menu } from './Menu'
import { About } from './About'
import { Gallery } from './Gallery'
import { Visit } from './Visit'
import { useCafeInfo } from '@/hooks/useCafeInfo'
import { FlavorWheel } from '@/components/flavor/FlavorWheel'
import { useNotices } from '@/hooks/useNotices'
import { VideoSection } from '@/components/video/VideoSection'
import { usePosts } from '@/hooks/usePosts'

const CausticsScene = lazy(() =>
  import('@/components/caustics/CausticsScene').then(m => ({ default: m.CausticsScene }))
)

function FlavorWheelSection() {
  return (
    <section className="py-24 bg-espresso/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold tracking-widest text-terracotta mb-4">FLAVOR WHEEL</p>
        <h2 className="text-4xl font-bold text-espresso mb-4">Explore the Flavors</h2>
        <p className="text-espresso/60 mb-12 max-w-md mx-auto">
          Hover over the wheel to discover tasting notes. Click a menu item to see its flavor
          profile highlighted.
        </p>
        <div className="flex justify-center">
          <FlavorWheel size={640} />
        </div>
      </div>
    </section>
  )
}

function StorySection() {
  const { posts, loading } = usePosts(3)

  if (!loading && posts.length === 0) return null

  return (
    <section className="py-24 bg-espresso/[0.03]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold tracking-widest text-terracotta mb-2">STORY</p>
            <h2 className="text-4xl font-bold text-espresso">Stories</h2>
          </div>
          <Link
            to="/story"
            className="text-xs tracking-widest text-espresso/40 hover:text-espresso transition-colors uppercase border-b border-espresso/20 pb-0.5"
          >
            모두 보기 →
          </Link>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <div className="aspect-[16/9] bg-espresso/5 animate-pulse" />
                <div className="h-4 w-2/3 bg-espresso/5 animate-pulse" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {posts.map(post => (
              <Link key={post.id} to={`/story/${post.slug}`} className="group block">
                <div className="aspect-[16/9] overflow-hidden mb-4 bg-espresso/5">
                  {post.cover_image_url ? (
                    <img
                      src={post.cover_image_url}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-end justify-start p-4"
                      style={{ background: 'linear-gradient(135deg, #2C1A0E 0%, #4a2e1a 50%, #C4612A 100%)' }}
                    >
                      <span className="text-cream/30 text-xs font-bold tracking-[0.3em]">AWESOME</span>
                    </div>
                  )}
                </div>
                {post.category && (
                  <p className="text-[10px] font-bold tracking-widest text-terracotta mb-1.5">
                    {post.category.toUpperCase()}
                  </p>
                )}
                <h3 className="text-base font-bold text-espresso leading-snug group-hover:text-terracotta transition-colors">
                  {post.title}
                </h3>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function NoticeSection() {
  const { notices, loading } = useNotices()
  const { info } = useCafeInfo()
  const showChristmas = info.christmas_enabled === 'true'

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold tracking-widest text-terracotta mb-2">NOTICES</p>
            <h2 className="text-4xl font-bold text-espresso">Updates</h2>
          </div>
          {showChristmas && (
            <img
              src="/christmas-coffee.gif"
              alt="크리스마스 캐릭터"
              className="h-36 md:h-44 w-auto object-contain"
            />
          )}
        </div>
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-12 bg-espresso/5 animate-pulse" />
            ))}
          </div>
        ) : notices.length === 0 ? (
          <p className="text-espresso/30 py-12 text-center text-sm">등록된 공지사항이 없습니다.</p>
        ) : (
          <ul className="border-t border-espresso/15">
            {notices.map(notice => (
              <li key={notice.id}>
                <Link
                  to={`/notice/${notice.id}`}
                  className="flex items-center gap-3 py-4 border-b border-espresso/7 hover:bg-espresso/[0.02] transition-colors px-1"
                >
                  {notice.is_pinned && (
                    <span className="text-[10px] font-bold tracking-wide text-terracotta border border-terracotta px-1.5 py-0.5 shrink-0">
                      고정
                    </span>
                  )}
                  <span className={`flex-1 text-sm font-medium text-espresso ${notice.is_pinned ? '' : 'pl-[42px]'}`}>
                    {notice.title}
                  </span>
                  <span className="text-xs text-espresso/35 shrink-0">
                    {new Date(notice.created_at).toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' })}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

const SECTIONS = [
  { id: 'home', Component: Home },
  { id: 'menu', Component: Menu },
  { id: 'about', Component: About },
  { id: 'flavorwheel', Component: FlavorWheelSection },
  { id: 'gallery', Component: Gallery },
  { id: 'video', Component: VideoSection },
  { id: 'story', Component: StorySection },
  { id: 'visit', Component: Visit },
  { id: 'notice', Component: NoticeSection },
  { id: 'experience', Component: () => <Suspense fallback={<div className="h-screen bg-espresso" />}><CausticsScene /></Suspense> },
]

export function MainPage() {
  const { info } = useCafeInfo()
  const isHorizontal = info.scroll_direction === 'horizontal'

  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return
    const id = hash.slice(1)
    const attempt = (tries: number) => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      } else if (tries > 0) {
        setTimeout(() => attempt(tries - 1), 150)
      }
    }
    setTimeout(() => attempt(5), 100)
  }, [])

  const helmet = (
    <Helmet>
      <title>Awesome Roasters — CQI Q그레이더 · SCA AST의 스페셜티 커피 로스터리</title>
    </Helmet>
  )

  if (isHorizontal) {
    return (
      <>
        {helmet}
        <div
          id="scroll-root"
          className="flex overflow-x-auto"
          style={{
            scrollSnapType: 'x mandatory',
            scrollBehavior: 'smooth',
            height: 'calc(100vh - 64px)',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {SECTIONS.map(({ id, Component }) => (
            <div
              key={id}
              id={id}
              style={{
                minWidth: '100vw',
                height: '100%',
                scrollSnapAlign: 'start',
                overflowY: 'auto',
              }}
            >
              <Component />
            </div>
          ))}
        </div>
      </>
    )
  }

  return (
    <>
      {helmet}
      {SECTIONS.map(({ id, Component }) => (
        <div key={id} id={id} style={{ scrollMarginTop: '64px' }}>
          <Component />
        </div>
      ))}
    </>
  )
}
