import { lazy, Suspense } from 'react'
import { Home } from './Home'
import { Menu } from './Menu'
import { About } from './About'
import { Gallery } from './Gallery'
import { Visit } from './Visit'
import { useCafeInfo } from '@/hooks/useCafeInfo'
import { FlavorWheel } from '@/components/flavor/FlavorWheel'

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

const SECTIONS = [
  { id: 'home', Component: Home },
  { id: 'menu', Component: Menu },
  { id: 'about', Component: About },
  { id: 'flavorwheel', Component: FlavorWheelSection },
  { id: 'gallery', Component: Gallery },
  { id: 'visit', Component: Visit },
  { id: 'experience', Component: () => <Suspense fallback={<div className="h-screen bg-espresso" />}><CausticsScene /></Suspense> },
]

export function MainPage() {
  const { info } = useCafeInfo()
  const isHorizontal = info.scroll_direction === 'horizontal'

  if (isHorizontal) {
    return (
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
    )
  }

  return (
    <>
      {SECTIONS.map(({ id, Component }) => (
        <div key={id} id={id} style={{ scrollMarginTop: '64px' }}>
          <Component />
        </div>
      ))}
    </>
  )
}
