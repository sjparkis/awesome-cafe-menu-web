import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAllNotices } from '@/hooks/useNotices'
import type { Notice } from '@/lib/types'

const CATEGORIES = ['일반', '이벤트', '운영']
const BANNER_COLORS = [
  { value: 'espresso', label: 'Espresso', cls: 'bg-espresso' },
  { value: 'terracotta', label: 'Terracotta', cls: 'bg-terracotta' },
  { value: 'cream', label: 'Cream', cls: 'bg-cream border border-espresso/20' },
]

type FormState = {
  title: string
  content: string
  category: string
  is_active: boolean
  is_pinned: boolean
  is_banner: boolean
  banner_color: string
  expires_at: string
}

const EMPTY_FORM: FormState = {
  title: '',
  content: '',
  category: '일반',
  is_active: false,
  is_pinned: false,
  is_banner: false,
  banner_color: 'espresso',
  expires_at: '',
}

const BANNER_PREVIEW: Record<string, { bg: string; text: string; badge: string }> = {
  espresso: { bg: 'bg-espresso', text: 'text-cream', badge: 'bg-terracotta text-white' },
  terracotta: { bg: 'bg-terracotta', text: 'text-white', badge: 'bg-white/25 text-white' },
  cream: { bg: 'bg-cream border border-espresso/10', text: 'text-espresso', badge: 'bg-espresso text-cream' },
}

export function AdminNotice() {
  const { notices, loading, refetch } = useAllNotices()
  const [editing, setEditing] = useState<Notice | null | 'new'>(null)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const openNew = () => {
    setSaveError(null)
    setForm(EMPTY_FORM)
    setEditing('new')
  }

  const openEdit = (notice: Notice) => {
    setSaveError(null)
    setForm({
      title: notice.title,
      content: notice.content,
      category: notice.category,
      is_active: notice.is_active,
      is_pinned: notice.is_pinned,
      is_banner: notice.is_banner,
      banner_color: notice.banner_color,
      expires_at: notice.expires_at ? notice.expires_at.substring(0, 10) : '',
    })
    setEditing(notice)
  }

  const closeEdit = () => setEditing(null)

  const handleSave = async () => {
    if (!form.title.trim() || !form.content.trim()) return
    setSaving(true)

    const payload = {
      title: form.title.trim(),
      content: form.content.trim(),
      category: form.category,
      is_active: form.is_active,
      is_pinned: form.is_pinned,
      is_banner: form.is_banner,
      banner_color: form.banner_color,
      expires_at: form.expires_at ? new Date(form.expires_at).toISOString() : null,
    }

    const { error } = editing === 'new'
      ? await supabase.from('notices').insert(payload)
      : await supabase.from('notices').update(payload).eq('id', (editing as Notice).id)

    setSaving(false)
    if (error) { setSaveError(error.message); return }
    closeEdit()
    refetch()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('공지사항을 삭제할까요?')) return
    setActionError(null)
    const { error } = await supabase.from('notices').delete().eq('id', id)
    if (error) setActionError(error.message)
    else refetch()
  }

  const toggleField = async (notice: Notice, field: 'is_active' | 'is_pinned' | 'is_banner') => {
    const { error } = await supabase.from('notices').update({ [field]: !notice[field] }).eq('id', notice.id)
    if (!error) refetch()
  }

  const preview = BANNER_PREVIEW[form.banner_color] ?? BANNER_PREVIEW.espresso

  if (editing !== null) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={closeEdit}
            className="text-xs tracking-widest text-espresso/40 hover:text-espresso transition-colors uppercase"
          >
            ← 목록으로
          </button>
          <h1 className="text-2xl font-bold text-espresso">
            {editing === 'new' ? '새 공지 작성' : '공지 편집'}
          </h1>
        </div>

        <div className="max-w-2xl space-y-5">
          <div>
            <label className="block text-xs font-semibold tracking-widest text-espresso/40 uppercase mb-1.5">제목</label>
            <input
              type="text"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              className="w-full border border-espresso/15 px-3 py-2.5 text-sm text-espresso bg-white focus:outline-none focus:border-terracotta"
              placeholder="공지 제목을 입력하세요"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold tracking-widest text-espresso/40 uppercase mb-1.5">카테고리</label>
              <select
                value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                className="w-full border border-espresso/15 px-3 py-2.5 text-sm text-espresso bg-white focus:outline-none focus:border-terracotta"
              >
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold tracking-widest text-espresso/40 uppercase mb-1.5">만료일 (선택)</label>
              <input
                type="date"
                value={form.expires_at}
                onChange={e => setForm(f => ({ ...f, expires_at: e.target.value }))}
                className="w-full border border-espresso/15 px-3 py-2.5 text-sm text-espresso bg-white focus:outline-none focus:border-terracotta"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold tracking-widest text-espresso/40 uppercase mb-1.5">본문</label>
            <textarea
              value={form.content}
              onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
              rows={8}
              className="w-full border border-espresso/15 px-3 py-2.5 text-sm text-espresso bg-white focus:outline-none focus:border-terracotta resize-y"
              placeholder="공지 내용을 입력하세요"
            />
          </div>

          <div className="border border-espresso/10 divide-y divide-espresso/10">
            {(
              [
                { key: 'is_active', label: '게시 활성화', desc: '비활성화 시 임시저장으로 처리' },
                { key: 'is_pinned', label: '상단 고정', desc: '공지 목록 최상단에 고정' },
                { key: 'is_banner', label: '배너 노출', desc: '메인 페이지 최상단 띠 배너로 표시' },
              ] as { key: keyof FormState; label: string; desc: string }[]
            ).map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-espresso">{label}</p>
                  <p className="text-xs text-espresso/40">{desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setForm(f => ({ ...f, [key]: !f[key] }))}
                  className={`w-10 h-5 rounded-full relative transition-colors ${
                    form[key] ? 'bg-terracotta' : 'bg-espresso/15'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                      form[key] ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          {form.is_banner && (
            <div className="border border-espresso/10 p-4">
              <p className="text-xs font-semibold tracking-widest text-espresso/40 uppercase mb-3">배너 색상</p>
              <div className="flex gap-3 mb-4">
                {BANNER_COLORS.map(({ value, label, cls }) => (
                  <button
                    key={value}
                    onClick={() => setForm(f => ({ ...f, banner_color: value }))}
                    title={label}
                    className={`w-7 h-7 rounded-full ${cls} transition-all ${
                      form.banner_color === value ? 'ring-2 ring-offset-2 ring-espresso' : ''
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs font-semibold tracking-widest text-espresso/40 uppercase mb-2">미리보기</p>
              <div className={`${preview.bg} ${preview.text} px-4 py-2.5 flex items-center justify-between text-xs tracking-wide`}>
                <div className="flex items-center gap-3">
                  <span className={`${preview.badge} px-2 py-0.5 text-[10px] font-bold tracking-widest`}>
                    {form.category}
                  </span>
                  <span>{form.title || '공지 제목'}</span>
                </div>
                <span className="opacity-40">✕</span>
              </div>
            </div>
          )}

          {saveError && <p className="text-xs text-red-500 mt-2">{saveError}</p>}
          <div className="flex gap-3 justify-end pt-2">
            <button
              onClick={closeEdit}
              className="px-5 py-2 text-xs font-medium tracking-wide border border-espresso/20 text-espresso hover:border-espresso transition-colors"
            >
              취소
            </button>
            <button
              onClick={handleSave}
              disabled={saving || !form.title.trim() || !form.content.trim()}
              className="px-5 py-2 text-xs font-medium tracking-wide bg-espresso text-cream hover:bg-espresso/80 transition-colors disabled:opacity-40"
            >
              {saving ? '저장 중...' : '저장'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-espresso">공지사항 관리</h1>
        <button
          onClick={openNew}
          className="px-4 py-2 text-xs font-medium tracking-wide bg-espresso text-cream hover:bg-espresso/80 transition-colors"
        >
          + 새 공지 작성
        </button>
      </div>

      {actionError && <p className="text-xs text-red-500 mb-4">{actionError}</p>}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-14 bg-espresso/5 animate-pulse" />
          ))}
        </div>
      ) : notices.length === 0 ? (
        <p className="text-espresso/30 py-16 text-center text-sm">공지사항이 없습니다.</p>
      ) : (
        <div className="border border-espresso/10 divide-y divide-espresso/7">
          <div className="grid grid-cols-[1fr_80px_60px_60px_90px_100px] gap-4 px-4 py-2.5 text-[10px] font-semibold tracking-widest text-espresso/35 uppercase">
            <span>제목</span>
            <span>카테고리</span>
            <span>게시</span>
            <span>배너</span>
            <span>만료일</span>
            <span />
          </div>
          {notices.map(notice => (
            <div
              key={notice.id}
              className="grid grid-cols-[1fr_80px_60px_60px_90px_100px] gap-4 px-4 py-3 items-center hover:bg-espresso/[0.02] transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                {notice.is_pinned && (
                  <span className="text-[9px] font-bold text-terracotta border border-terracotta px-1 shrink-0">고정</span>
                )}
                <span className={`text-sm font-medium text-espresso truncate ${!notice.is_active ? 'opacity-40' : ''}`}>
                  {notice.title}
                </span>
              </div>
              <span className="text-xs text-espresso/50">{notice.category}</span>
              <Toggle value={notice.is_active} onChange={() => toggleField(notice, 'is_active')} />
              <Toggle value={notice.is_banner} onChange={() => toggleField(notice, 'is_banner')} />
              <span className="text-xs text-espresso/35">
                {notice.expires_at
                  ? new Date(notice.expires_at).toLocaleDateString('ko-KR', { month: '2-digit', day: '2-digit' })
                  : '—'}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => openEdit(notice)}
                  className="px-2.5 py-1 text-xs border border-espresso/20 hover:border-espresso transition-colors"
                >
                  편집
                </button>
                <button
                  onClick={() => handleDelete(notice.id)}
                  className="px-2.5 py-1 text-xs border border-red-200 text-red-500 hover:border-red-400 transition-colors"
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

function Toggle({ value, onChange }: { value: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`w-9 h-5 rounded-full relative transition-colors ${value ? 'bg-terracotta' : 'bg-espresso/15'}`}
    >
      <span
        className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
          value ? 'translate-x-4' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}
