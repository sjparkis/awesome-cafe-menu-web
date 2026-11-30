import { useCafeInfo } from '@/hooks/useCafeInfo'

export function About() {
  const { info, loading } = useCafeInfo()

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-16">
        <p className="text-xs font-semibold tracking-widest text-terracotta mb-2">OUR STORY</p>
        <h1 className="text-5xl font-bold text-espresso">About</h1>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-4 bg-espresso/10 animate-pulse rounded w-3/4" />
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="prose prose-lg max-w-none">
            <p className="text-espresso/80 leading-relaxed text-lg">
              {info.about ??
                'Awesome Cafe was born from a love of exceptional coffee. We source our beans from dedicated farmers around the world, roast them with precision, and serve them with passion.'}
            </p>
            {info.about_extended && (
              <p className="text-espresso/70 leading-relaxed mt-6">{info.about_extended}</p>
            )}
          </div>
          <div className="aspect-square bg-espresso/5 flex items-center justify-center">
            <span className="text-espresso/10 text-9xl font-bold tracking-tighter">A</span>
          </div>
        </div>
      )}
    </div>
  )
}
