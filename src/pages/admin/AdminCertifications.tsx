import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAllCertifications } from '@/hooks/useCertifications'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { Button } from '@/components/ui/Button'
import type { Certification } from '@/lib/types'

const EMPTY_FORM = {
  issuing_body: '',
  credential: '',
  holder: '',
  valid_from: '',
  valid_to: '',
  description: '',
  image_url: '',
  sort_order: 0,
  is_active: true,
}

type FormState = typeof EMPTY_FORM

export function AdminCertifications() {
  const { certifications, loading, refetch } = useAllCertifications()
  const [editing, setEditing] = useState<Certification | 'new' | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const openNew = () => {
    setForm(EMPTY_FORM)
    setEditing('new')
  }

  const openEdit = (c: Certification) => {
    setForm({
      issuing_body: c.issuing_body,
      credential: c.credential,
      holder: c.holder ?? '',
      valid_from: c.valid_from ?? '',
      valid_to: c.valid_to ?? '',
      description: c.description ?? '',
      image_url: c.image_url ?? '',
      sort_order: c.sort_order,
      is_active: c.is_active,
    })
    setEditing(c)
  }

  const handleSave = async () => {
    setSaving(true)
    setSaveError(null)
    const payload = {
      issuing_body: form.issuing_body.trim(),
      credential: form.credential.trim(),
      holder: form.holder.trim() || null,
      valid_from: form.valid_from.trim() || null,
      valid_to: form.valid_to.trim() || null,
      description: form.description.trim() || null,
      image_url: form.image_url.trim() || null,
      sort_order: form.sort_order,
      is_active: form.is_active,
    }
    const { error } = editing === 'new'
      ? await supabase.from('certifications').insert(payload)
      : await supabase.from('certifications').update(payload).eq('id', (editing as Certification).id)
    setSaving(false)
    if (error) { setSaveError(error.message); return }
    setEditing(null)
    refetch()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('자격증을 삭제할까요?')) return
    const { error } = await supabase.from('certifications').delete().eq('id', id)
    if (!error) refetch()
  }

  const toggleActive = async (c: Certification) => {
    const { error } = await supabase.from('certifications').update({ is_active: !c.is_active }).eq('id', c.id)
    if (!error) refetch()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-espresso">Certifications</h1>
        <Button onClick={openNew}>+ 자격증 추가</Button>
      </div>

      {editing && (
        <div className="bg-white border border-espresso/10 p-6 mb-8 space-y-4">
          <h2 className="text-sm font-bold text-espresso/60 tracking-widest uppercase">
            {editing === 'new' ? '새 자격증 추가' : '자격증 편집'}
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">발급 기관 *</label>
              <input
                value={form.issuing_body}
                onChange={e => setForm(f => ({ ...f, issuing_body: e.target.value }))}
                placeholder="Coffee Quality Institute (CQI)"
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">자격증명 *</label>
              <input
                value={form.credential}
                onChange={e => setForm(f => ({ ...f, credential: e.target.value }))}
                placeholder="Q Processing Level 2 Robusta Professional"
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">취득자</label>
              <input
                value={form.holder}
                onChange={e => setForm(f => ({ ...f, holder: e.target.value }))}
                placeholder="Sarang Lee"
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">정렬 순서</label>
              <input
                type="number"
                value={form.sort_order}
                onChange={e => setForm(f => ({ ...f, sort_order: Number(e.target.value) }))}
                className="w-24 border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">유효 시작일</label>
              <input
                value={form.valid_from}
                onChange={e => setForm(f => ({ ...f, valid_from: e.target.value }))}
                placeholder="March 1, 2025"
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">유효 만료일</label>
              <input
                value={form.valid_to}
                onChange={e => setForm(f => ({ ...f, valid_to: e.target.value }))}
                placeholder="March 1, 2028"
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-espresso/60 mb-1.5">설명</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={4}
              className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-espresso/60 mb-2">자격증 이미지</label>
            <ImageUpload
              bucket="gallery"
              currentUrl={form.image_url || null}
              onUpload={url => setForm(f => ({ ...f, image_url: url }))}
            />
            <p className="text-xs text-espresso/40 mt-1">또는 직접 URL 입력</p>
            <input
              value={form.image_url}
              onChange={e => setForm(f => ({ ...f, image_url: e.target.value }))}
              placeholder="/certificate-cqi.jpg"
              className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm mt-2"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))}
              className="accent-terracotta"
            />
            <span className="text-sm text-espresso">활성화</span>
          </label>

          {saveError && (
            <p className="text-xs text-red-500">{saveError}</p>
          )}
          <div className="flex gap-3 pt-2">
            <Button onClick={handleSave} disabled={saving || !form.issuing_body.trim() || !form.credential.trim()}>
              {saving ? 'Saving...' : 'Save'}
            </Button>
            <button onClick={() => setEditing(null)} className="text-sm text-espresso/50 hover:text-espresso">
              취소
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-20 bg-espresso/5 animate-pulse" />
          ))}
        </div>
      ) : certifications.length === 0 ? (
        <p className="text-espresso/30 py-16 text-center text-sm">등록된 자격증이 없습니다.</p>
      ) : (
        <div className="space-y-2">
          {certifications.map(c => (
            <div key={c.id} className="flex items-center gap-4 bg-white border border-espresso/10 p-3">
              {c.image_url && (
                <img src={c.image_url} alt="" className="w-16 h-12 object-cover shrink-0 border border-espresso/10" />
              )}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium text-espresso truncate ${!c.is_active ? 'opacity-40' : ''}`}>
                  {c.credential}
                </p>
                <p className="text-xs text-espresso/40 mt-0.5">{c.issuing_body}{c.holder ? ` · ${c.holder}` : ''}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleActive(c)}
                  className={`text-xs px-2 py-1 border ${c.is_active ? 'border-espresso/30 text-espresso/60' : 'border-espresso/10 text-espresso/30'}`}
                >
                  {c.is_active ? 'ON' : 'OFF'}
                </button>
                <button
                  onClick={() => openEdit(c)}
                  className="text-xs px-3 py-1.5 border border-espresso/20 text-espresso hover:border-espresso transition-colors"
                >
                  편집
                </button>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="text-xs px-3 py-1.5 border border-red-200 text-red-400 hover:border-red-400 transition-colors"
                >
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
