import { useCafeInfo } from '@/hooks/useCafeInfo'

export function Visit() {
  const { info, loading } = useCafeInfo()

  const hours = [
    { day: 'Monday – Friday', time: info.hours_weekday ?? '8:00 AM – 9:00 PM' },
    { day: 'Saturday – Sunday', time: info.hours_saturday ?? '10:00 AM – 9:00 PM' },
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
              <p className="text-espresso text-lg">{info.address ?? '140-1 Cheolsan 2-dong, Gwangmyeong, Gyeonggi-do'}</p>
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
            <div>
              <p className="text-xs font-semibold tracking-widest text-espresso/50 mb-3">PHONE</p>
              <p className="text-espresso">{info.phone ?? '02-2688-5599'}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest text-espresso/50 mb-3">INSTAGRAM</p>
              <a
                href="https://www.instagram.com/awesome__coffee/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-espresso hover:text-terracotta transition-colors"
              >
                @awesome__coffee
              </a>
            </div>
          </div>
          <div className="aspect-video md:aspect-auto min-h-64">
            <iframe
              src={info.map_embed_url ?? "https://www.google.com/maps/embed?pb=!1m5!3m3!1m2!1s0x357b62005c3222b5%3A0x510a278d322f9037!2sAwesome%20Coffee%20Roasters!5e0!3m2!1sko!2skr!4v1796095501565!5m2!1sko!2skr"}
              className="w-full h-full min-h-64"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Awesome Coffee Roasters 지도"
            />
          </div>
        </div>
      )}
    </div>
  )
}
