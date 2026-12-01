import { useState } from 'react'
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

export function AdminSettings() {
  const { info, loading, refetch } = useCafeInfo()
  const [draft, setDraft] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const getValue = (key: string) => draft[key] ?? info[key] ?? ''

  const handleSave = async () => {
    setSaving(true)
    const upserts = [...FIELDS, { key: 'scroll_direction' }].map(({ key }) => ({
      key,
      value: getValue(key),
    }))
    await supabase.from('cafe_info').upsert(upserts)
    setSaving(false)
    setSaved(true)
    setDraft({})
    refetch()
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-espresso mb-8">Settings</h1>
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
          <div className="flex items-center gap-3 pt-2">
            <Button onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
            {saved && <span className="text-green-600 text-sm">Saved!</span>}
          </div>
        </div>
      )}
    </div>
  )
}
