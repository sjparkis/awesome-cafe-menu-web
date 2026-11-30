import { useCafeInfo } from '@/hooks/useCafeInfo'

export function Visit() {
  const { info, loading } = useCafeInfo()

  const hours = [
    { day: 'Monday – Friday', time: info.hours_weekday ?? '08:00 – 18:00' },
    { day: 'Saturday', time: info.hours_saturday ?? '09:00 – 17:00' },
    { day: 'Sunday', time: info.hours_sunday ?? 'Closed' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-16">
        <p className="text-xs font-semibold tracking-widest text-terracotta mb-2">FIND US</p>
        <h1 className="text-5xl font-bold text-espresso">Visit</h1>
      </div>

      {loading ? (
        <div className="h-64 bg-espresso/5 animate-pulse" />
      ) : (
        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-10">
            <div>
              <p className="text-xs font-semibold tracking-widest text-espresso/50 mb-3">ADDRESS</p>
              <p className="text-espresso text-lg">{info.address ?? '123 Coffee Street, Seoul'}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest text-espresso/50 mb-3">HOURS</p>
              <dl className="space-y-2">
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex justify-between gap-8">
                    <dt className="text-espresso/70">{day}</dt>
                    <dd className="text-espresso font-medium">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {info.phone && (
              <div>
                <p className="text-xs font-semibold tracking-widest text-espresso/50 mb-3">PHONE</p>
                <p className="text-espresso">{info.phone}</p>
              </div>
            )}
          </div>
          <div className="aspect-video md:aspect-auto bg-espresso/5 flex items-center justify-center min-h-64">
            {info.map_embed_url ? (
              <iframe
                src={info.map_embed_url}
                className="w-full h-full"
                allowFullScreen
                loading="lazy"
                title="Map"
              />
            ) : (
              <p className="text-espresso/30 text-sm">Map coming soon</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
