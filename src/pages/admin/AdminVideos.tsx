import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAllVideos, extractYoutubeId } from '@/hooks/useVideos'
import type { Video } from '@/lib/types'
import { Button } from '@/components/ui/Button'

const EMPTY_FORM = {
  youtube_url: '',
  title: '',
  is_hero: false,
  is_active: true,
  sort_order: 0,
}

type FormState = typeof EMPTY_FORM

export function AdminVideos() {
  const { videos, loading, refetch } = useAllVideos()
  const [editing, setEditing] = useState<Video | 'new' | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const openNew = () => {
    setForm(EMPTY_FORM)
    setEditing('new')
  }

  const openEdit = (v: Video) => {
    setForm({
      youtube_url: v.youtube_url,
      title: v.title ?? '',
      is_hero: v.is_hero,
      is_active: v.is_active,
      sort_order: v.sort_order,
    })
    setEditing(v)
  }

  const handleSave = async () => {
    setSaving(true)
    setSaveError(null)
    const payload = {
      youtube_url: form.youtube_url.trim(),
      title: form.title.trim() || null,
      is_hero: form.is_hero,
      is_active: form.is_active,
      sort_order: form.sort_order,
    }
    const { error } = editing === 'new'
      ? await supabase.from('videos').insert(payload)
      : await supabase.from('videos').update(payload).eq('id', (editing as Video).id)
    setSaving(false)
    if (error) { setSaveError(error.message); return }
    setEditing(null)
    refetch()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('영상을 삭제할까요?')) return
    const { error } = await supabase.from('videos').delete().eq('id', id)
    if (!error) refetch()
  }

  const toggleField = async (v: Video, field: 'is_active' | 'is_hero') => {
    const { error } = await supabase.from('videos').update({ [field]: !v[field] }).eq('id', v.id)
    if (!error) refetch()
  }

  const previewId = extractYoutubeId(form.youtube_url)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-espresso">Videos</h1>
        <Button onClick={openNew}>+ 영상 추가</Button>
      </div>

      {editing && (
        <div className="bg-white border border-espresso/10 p-6 mb-8 space-y-4">
          <h2 className="text-sm font-bold text-espresso/60 tracking-widest uppercase">
            {editing === 'new' ? '새 영상 추가' : '영상 편집'}
          </h2>

          <div>
            <label className="block text-xs font-semibold text-espresso/60 mb-1.5">YouTube URL</label>
            <input
              value={form.youtube_url}
              onChange={e => setForm(f => ({ ...f, youtube_url: e.target.value }))}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
            />
          </div>

          {previewId && (
            <div className="aspect-video max-w-sm bg-espresso/5">
              <img
                src={`https://img.youtube.com/vi/${previewId}/hqdefault.jpg`}
                alt="preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-espresso/60 mb-1.5">제목 (선택)</label>
            <input
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="영상 제목"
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

          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_hero}
                onChange={e => setForm(f => ({ ...f, is_hero: e.target.checked }))}
                className="accent-terracotta"
              />
              <span className="text-sm text-espresso">대표 영상 (전체화면 배경)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))}
                className="accent-terracotta"
              />
              <span className="text-sm text-espresso">활성화</span>
            </label>
          </div>

          {saveError && (
            <p className="text-xs text-red-500">{saveError}</p>
          )}
          <div className="flex gap-3 pt-2">
            <Button onClick={handleSave} disabled={saving || !form.youtube_url.trim()}>
              {saving ? 'Saving...' : 'Save'}
            </Button>
            <button
              onClick={() => setEditing(null)}
              className="text-sm text-espresso/50 hover:text-espresso"
            >
              취소
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-16 bg-espresso/5 animate-pulse" />
          ))}
        </div>
      ) : videos.length === 0 ? (
        <p className="text-espresso/30 py-16 text-center text-sm">등록된 영상이 없습니다.</p>
      ) : (
        <div className="space-y-2">
          {videos.map(v => {
            const id = extractYoutubeId(v.youtube_url)
            return (
              <div
                key={v.id}
                className="flex items-center gap-4 bg-white border border-espresso/10 p-3"
              >
                {id && (
                  <img
                    src={`https://img.youtube.com/vi/${id}/default.jpg`}
                    alt=""
                    className="w-20 h-14 object-cover shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium text-espresso truncate ${!v.is_active ? 'opacity-40' : ''}`}>
                    {v.title ?? v.youtube_url}
                  </p>
                  <div className="flex gap-2 mt-1">
                    {v.is_hero && (
                      <span className="text-[10px] font-bold tracking-wide text-terracotta border border-terracotta px-1.5 py-0.5">
                        HERO
                      </span>
                    )}
                    <span className="text-xs text-espresso/40">순서 {v.sort_order}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => toggleField(v, 'is_active')}
                    className={`text-xs px-2 py-1 border ${v.is_active ? 'border-espresso/30 text-espresso/60' : 'border-espresso/10 text-espresso/30'}`}
                  >
                    {v.is_active ? 'ON' : 'OFF'}
                  </button>
                  <button
                    onClick={() => openEdit(v)}
                    className="text-xs px-3 py-1.5 border border-espresso/20 text-espresso hover:border-espresso transition-colors"
                  >
                    편집
                  </button>
                  <button
                    onClick={() => handleDelete(v.id)}
                    className="text-xs px-3 py-1.5 border border-red-200 text-red-400 hover:border-red-400 transition-colors"
                  >
                    삭제
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
