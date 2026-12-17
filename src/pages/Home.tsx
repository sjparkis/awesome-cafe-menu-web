import { useCafeInfo } from '@/hooks/useCafeInfo'

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function Home() {
  const { info } = useCafeInfo()
  const showChristmas = info.christmas_enabled === 'true'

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
        {showChristmas && (
          <img
            src="/christmas-character.gif"
            alt="크리스마스 캐릭터"
            className="absolute top-28 h-28 md:h-36 w-auto object-contain z-20"
            style={{ animation: 'march 18s linear infinite' }}
          />
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <h1 className="font-light text-cream tracking-widest">
            <span className="block text-[9vw] leading-none">Awesome</span>
            <span className="block text-[9vw] leading-none mt-4 ml-[8vw]">Roasters</span>
          </h1>
          <p className="text-cream/70 text-xl mt-4 max-w-sm font-light">
            {info.tagline ?? 'Specialty coffee roasted with care.'}
          </p>
          <div className="flex gap-4 mt-10">
            <button
              onClick={() => scrollTo('menu')}
              className="px-7 py-3 font-medium tracking-widest text-sm border border-cream text-cream hover:bg-cream hover:text-espresso transition-colors"
            >
              SEE THE MENU
            </button>
            <button
              onClick={() => scrollTo('visit')}
              className="px-7 py-3 font-medium tracking-widest text-sm text-cream/70 hover:text-cream transition-colors"
            >
              FIND US
            </button>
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
          <div className="aspect-square overflow-hidden">
            <img
              src="/our-story.jpg"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

    </>
  )
}
