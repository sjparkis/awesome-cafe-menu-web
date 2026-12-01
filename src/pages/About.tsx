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
        <>
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="prose prose-lg max-w-none space-y-6">
              <p className="text-espresso/80 leading-relaxed text-lg">
                {info.about ??
                  'Awesome Roasters was born from a quiet obsession with exceptional coffee. We seek out dedicated farmers across origins, roast every bean with patient precision, and pour each cup with genuine care — because great coffee deserves nothing less than the whole of your attention.'}
              </p>
              {info.about_extended && (
                <p className="text-espresso/70 leading-relaxed">{info.about_extended}</p>
              )}
              <blockquote className="border-l-2 border-terracotta pl-5 mt-8">
                <p className="text-espresso/60 italic leading-relaxed text-base">
                  "For I have known them all already, known them all —<br />
                  Have known the evenings, mornings, afternoons,<br />
                  I have measured out my life with coffee spoons."
                </p>
                <cite className="text-xs font-semibold tracking-widest text-espresso/40 not-italic mt-3 block">
                  — T.S. ELIOT, THE LOVE SONG OF J. ALFRED PRUFROCK
                </cite>
              </blockquote>
            </div>
            <div className="aspect-square overflow-hidden">
              <img
                src="/about-hero.avif"
                alt="Awesome Roasters"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mt-20">
            <p className="text-xs font-semibold tracking-widest text-terracotta mb-8">CERTIFICATION</p>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="/certificate-cqi.jpg"
                  alt="CQI Q Processing Level 2 Robusta Professional — Sarang Lee"
                  className="w-full border border-espresso/10 shadow-sm"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-espresso/40 mb-2">ISSUING BODY</p>
                  <p className="text-espresso font-medium">Coffee Quality Institute (CQI)</p>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-widest text-espresso/40 mb-2">CREDENTIAL</p>
                  <p className="text-espresso font-medium">Q Processing Level 2 Robusta Professional</p>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-widest text-espresso/40 mb-2">HOLDER</p>
                  <p className="text-espresso font-medium">Sarang Lee</p>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-widest text-espresso/40 mb-2">VALID</p>
                  <p className="text-espresso font-medium">March 1, 2025 — March 1, 2028</p>
                </div>
                <p className="text-espresso/60 leading-relaxed text-sm pt-2">
                  The CQI Q Processing certification recognizes advanced expertise in Robusta coffee processing — from cherry selection and fermentation to drying and milling. Awarded after rigorous examination at the Filipino Coffee Institute under instructor Johan Kwe, this credential reflects our commitment to quality at every stage of the coffee journey.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
