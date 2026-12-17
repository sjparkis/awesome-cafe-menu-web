import { useEffect, useRef, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useCafeInfo } from '@/hooks/useCafeInfo'
import { Button } from '@/components/ui/Button'

const FIELDS = [
  { key: 'tagline', label: 'Tagline' },
  { key: 'about', label: 'About (Short)' },
  { key: 'about_extended', label: 'About (Extended)' },
  { key: 'address', label: 'Address' },
  { key: 'phone', label: 'Phone' },
  { key: 'hours_weekday', label: 'Hours (Mon–Fri)' },
  { key: 'hours_saturday', label: 'Hours (Saturday)' },
  { key: 'hours_sunday', label: 'Hours (Sunday)' },
  { key: 'map_embed_url', label: 'Google Maps Embed URL' },
]

const SCROLL_OPTIONS = [
  { value: 'vertical', label: 'Vertical — 위아래 스크롤 (기본)' },
  { value: 'horizontal', label: 'Horizontal — 좌우 슬라이드' },
]

const ANIM_OPTIONS = [
  { value: 'fade',             label: 'Fade' },
  { value: 'slide-horizontal', label: 'Slide Horizontal' },
  { value: 'slide-vertical',   label: 'Slide Vertical' },
  { value: 'mixed',            label: 'Mixed (랜덤)' },
]

const SLIDESHOW2_KEYS = [
  'slideshow2_text_transition',
  'slideshow2_bg_transition',
  'slideshow2_text_duration',
  'slideshow2_bg_duration',
]

export function AdminSettings() {
  const { info, loading, refetch } = useCafeInfo()
  const [draft, setDraft] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => { if (savedTimerRef.current) clearTimeout(savedTimerRef.current) }
  }, [])

  const getValue = (key: string) => draft[key] ?? info[key] ?? ''

  const handleSave = async () => {
    setSaving(true)
    const upserts = [...FIELDS, { key: 'scroll_direction' }, { key: 'christmas_enabled' }, { key: 'snow_enabled' }, ...SLIDESHOW2_KEYS.map(key => ({ key }))].map(({ key }) => ({
      key,
      value: getValue(key),
    }))
    const { error } = await supabase.from('cafe_info').upsert(upserts)
    setSaving(false)
    if (error) { setSaveError(error.message); return }
    setSaveError(null)
    setSaved(true)
    setDraft({})
    refetch()
    savedTimerRef.current = setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <div className="sticky top-0 z-10 bg-cream -mx-4 md:-mx-8 px-4 md:px-8 py-4 mb-6 flex items-center justify-between border-b border-espresso/10">
        <h1 className="text-2xl font-bold text-espresso">Settings</h1>
        <div className="flex items-center gap-3">
          {saveError && <p className="text-xs text-red-500">{saveError}</p>}
          {saved && <span className="text-green-600 text-sm">Saved!</span>}
          <Button onClick={handleSave} disabled={saving || loading}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 bg-espresso/5 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-espresso/10 p-6 space-y-5">
          {/* 스크롤 방향 */}
          <div>
            <label className="block text-xs font-semibold text-espresso/60 mb-3">Page Scroll Direction</label>
            <div className="flex flex-col gap-2">
              {SCROLL_OPTIONS.map(({ value, label }) => (
                <label key={value} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="scroll_direction"
                    value={value}
                    checked={(getValue('scroll_direction') || 'vertical') === value}
                    onChange={() => setDraft(d => ({ ...d, scroll_direction: value }))}
                    className="accent-terracotta"
                  />
                  <span className="text-sm text-espresso">{label}</span>
                </label>
              ))}
            </div>
          </div>
          <hr className="border-espresso/10" />

          {/* Slideshow2 애니메이션 설정 */}
          <div>
            <p className="text-xs font-semibold text-espresso/60 mb-4">Slideshow2 Animation</p>
            <div className="space-y-5">
              {/* 텍스트 전환 */}
              <div>
                <label className="block text-xs font-semibold text-espresso/50 mb-2">텍스트 전환 효과</label>
                <div className="grid grid-cols-2 gap-2">
                  {ANIM_OPTIONS.map(({ value, label }) => (
                    <label key={value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="slideshow2_text_transition"
                        value={value}
                        checked={(getValue('slideshow2_text_transition') || 'fade') === value}
                        onChange={() => setDraft(d => ({ ...d, slideshow2_text_transition: value }))}
                        className="accent-terracotta"
                      />
                      <span className="text-sm text-espresso">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 배경 전환 */}
              <div>
                <label className="block text-xs font-semibold text-espresso/50 mb-2">배경 전환 효과</label>
                <div className="grid grid-cols-2 gap-2">
                  {ANIM_OPTIONS.map(({ value, label }) => (
                    <label key={value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="slideshow2_bg_transition"
                        value={value}
                        checked={(getValue('slideshow2_bg_transition') || 'fade') === value}
                        onChange={() => setDraft(d => ({ ...d, slideshow2_bg_transition: value }))}
                        className="accent-terracotta"
                      />
                      <span className="text-sm text-espresso">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 텍스트 전환 속도 */}
              <div>
                <label className="block text-xs font-semibold text-espresso/50 mb-2">
                  텍스트 전환 속도 — <span className="text-terracotta font-bold">{getValue('slideshow2_text_duration') || '800'}ms</span>
                </label>
                <input
                  type="range"
                  min={100}
                  max={2000}
                  step={50}
                  value={getValue('slideshow2_text_duration') || '800'}
                  onChange={e => setDraft(d => ({ ...d, slideshow2_text_duration: e.target.value }))}
                  className="w-full accent-terracotta"
                />
                <div className="flex justify-between text-xs text-espresso/30 mt-1">
                  <span>100ms</span>
                  <span>2000ms</span>
                </div>
              </div>

              {/* 배경 전환 속도 */}
              <div>
                <label className="block text-xs font-semibold text-espresso/50 mb-2">
                  배경 전환 속도 — <span className="text-terracotta font-bold">{getValue('slideshow2_bg_duration') || '1200'}ms</span>
                </label>
                <input
                  type="range"
                  min={100}
                  max={2000}
                  step={50}
                  value={getValue('slideshow2_bg_duration') || '1200'}
                  onChange={e => setDraft(d => ({ ...d, slideshow2_bg_duration: e.target.value }))}
                  className="w-full accent-terracotta"
                />
                <div className="flex justify-between text-xs text-espresso/30 mt-1">
                  <span>100ms</span>
                  <span>2000ms</span>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-espresso/10" />

          {/* 크리스마스 시즌 */}
          <div>
            <p className="text-xs font-semibold text-espresso/60 mb-4">Christmas Season</p>
            <div className="space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-espresso">산타 캐릭터 GIF 표시</span>
                <div
                  onClick={() => setDraft(d => ({ ...d, christmas_enabled: getValue('christmas_enabled') === 'true' ? 'false' : 'true' }))}
                  className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${getValue('christmas_enabled') === 'true' ? 'bg-terracotta' : 'bg-espresso/20'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${getValue('christmas_enabled') === 'true' ? 'translate-x-5' : ''}`} />
                </div>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-espresso">눈 내리는 효과</span>
                <div
                  onClick={() => setDraft(d => ({ ...d, snow_enabled: getValue('snow_enabled') === 'true' ? 'false' : 'true' }))}
                  className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${getValue('snow_enabled') === 'true' ? 'bg-terracotta' : 'bg-espresso/20'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${getValue('snow_enabled') === 'true' ? 'translate-x-5' : ''}`} />
                </div>
              </label>
            </div>
          </div>
          <hr className="border-espresso/10" />

          {FIELDS.map(({ key, label }) => (
            <div key={key}>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">{label}</label>
              {key.startsWith('about') || key === 'map_embed_url' ? (
                <textarea
                  value={getValue(key)}
                  onChange={e => setDraft(d => ({ ...d, [key]: e.target.value }))}
                  rows={key === 'map_embed_url' ? 2 : 4}
                  className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso"
                />
              ) : (
                <input
                  value={getValue(key)}
                  onChange={e => setDraft(d => ({ ...d, [key]: e.target.value }))}
                  className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
