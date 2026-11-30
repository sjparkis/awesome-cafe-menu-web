import { Link } from 'react-router-dom'
import { FlavorWheel } from '@/components/flavor/FlavorWheel'
import { useCafeInfo } from '@/hooks/useCafeInfo'

export function Home() {
  const { info } = useCafeInfo()

  return (
    <>
      <section className="relative min-h-screen flex items-center bg-espresso overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: 'url(https://ucshytocvdvcsxpijuns.supabase.co/storage/v1/object/public/menu-images/pexels-beyzaa-279977530-18617717.jpg)',
            filter: 'grayscale(100%) blur(2px)',
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <h1 className="text-[9vw] leading-[0.95] font-light text-cream tracking-widest">
            <span className="block">Awesome</span>
            <span className="block">Coffee</span>
          </h1>
          <p className="text-cream/70 text-xl mt-4 max-w-sm font-light">
            {info.tagline ?? 'Specialty coffee roasted with care.'}
          </p>
          <div className="flex gap-4 mt-10">
            <Link
              to="/menu"
              className="px-7 py-3 font-medium tracking-widest text-sm border border-cream text-cream hover:bg-cream hover:text-espresso transition-colors"
            >
              SEE THE MENU
            </Link>
            <Link
              to="/visit"
              className="px-7 py-3 font-medium tracking-widest text-sm text-cream/70 hover:text-cream transition-colors"
            >
              FIND US
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-semibold tracking-widest text-terracotta mb-4">OUR STORY</p>
            <h2 className="text-4xl font-bold text-espresso leading-tight mb-6">
              Coffee as it should be.
            </h2>
            <p className="text-espresso/70 leading-relaxed">
              {info.about ??
                'We believe great coffee starts with great relationships — with farmers, with the craft, and with you. Every cup tells a story.'}
            </p>
          </div>
          <div className="aspect-square bg-espresso/5 flex items-center justify-center">
            <span className="text-espresso/10 text-8xl font-bold">A</span>
          </div>
        </div>
      </section>

      <section className="py-24 bg-espresso/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold tracking-widest text-terracotta mb-4">
            FLAVOR WHEEL
          </p>
          <h2 className="text-4xl font-bold text-espresso mb-4">Explore the Flavors</h2>
          <p className="text-espresso/60 mb-12 max-w-md mx-auto">
            Hover over the wheel to discover tasting notes. Click a menu item to see its flavor
            profile highlighted.
          </p>
          <div className="flex justify-center">
            <FlavorWheel size={480} />
          </div>
        </div>
      </section>
    </>
  )
}
