import { useState } from 'react'
import { useCafeInfo } from '@/hooks/useCafeInfo'
import { useCertifications } from '@/hooks/useCertifications'
import type { Certification } from '@/lib/types'

function CertificationCarousel({ items }: { items: Certification[] }) {
  const [idx, setIdx] = useState(0)
  const cert = items[idx]

  if (!cert) return null

  return (
    <div className="mt-20">
      <div className="flex items-center justify-between mb-8">
        <p className="text-xs font-semibold tracking-widest text-terracotta">CERTIFICATION</p>
        {items.length > 1 && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIdx(i => (i - 1 + items.length) % items.length)}
              className="w-8 h-8 flex items-center justify-center border border-espresso/20 text-espresso/50 hover:border-espresso hover:text-espresso transition-colors"
            >
              ‹
            </button>
            <span className="text-xs text-espresso/40 tracking-widest">
              {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              onClick={() => setIdx(i => (i + 1) % items.length)}
              className="w-8 h-8 flex items-center justify-center border border-espresso/20 text-espresso/50 hover:border-espresso hover:text-espresso transition-colors"
            >
              ›
            </button>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          {cert.image_url ? (
            <img
              src={cert.image_url}
              alt={cert.credential}
              className="w-full border border-espresso/10 shadow-sm"
            />
          ) : (
            <div className="w-full aspect-[4/3] bg-espresso/5 flex items-center justify-center">
              <span className="text-espresso/20 text-sm tracking-widest">NO IMAGE</span>
            </div>
          )}
        </div>
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-widest text-espresso/40 mb-2">ISSUING BODY</p>
            <p className="text-espresso font-medium">{cert.issuing_body}</p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest text-espresso/40 mb-2">CREDENTIAL</p>
            <p className="text-espresso font-medium">{cert.credential}</p>
          </div>
          {cert.holder && (
            <div>
              <p className="text-xs font-semibold tracking-widest text-espresso/40 mb-2">HOLDER</p>
              <p className="text-espresso font-medium">{cert.holder}</p>
            </div>
          )}
          {(cert.valid_from || cert.valid_to) && (
            <div>
              <p className="text-xs font-semibold tracking-widest text-espresso/40 mb-2">VALID</p>
              <p className="text-espresso font-medium">
                {[cert.valid_from, cert.valid_to].filter(Boolean).join(' — ')}
              </p>
            </div>
          )}
          {cert.description && (
            <p className="text-espresso/60 leading-relaxed text-sm pt-2">{cert.description}</p>
          )}
        </div>
      </div>

      {items.length > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                i === idx ? 'bg-espresso w-4' : 'bg-espresso/20'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function About() {
  const { info, loading } = useCafeInfo()
  const { certifications, loading: certLoading } = useCertifications()
  const showChristmas = info.christmas_enabled === 'true'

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
            <div className="aspect-square overflow-hidden flex items-center justify-center bg-espresso/5">
              {showChristmas ? (
                <img
                  src="/christmas-tree.gif"
                  alt="크리스마스 트리"
                  className="w-full h-full object-contain"
                />
              ) : (
                <img
                  src="/about-hero.avif"
                  alt="Awesome Roasters"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>

          {!certLoading && certifications.length > 0 && (
            <CertificationCarousel items={certifications} />
          )}
        </>
      )}
    </div>
  )
}
