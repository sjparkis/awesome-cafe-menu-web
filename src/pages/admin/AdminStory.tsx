import { useState } from 'react'
import MDEditor from '@uiw/react-md-editor'
import '@uiw/react-md-editor/markdown-editor.css'
import { supabase } from '@/lib/supabase'
import { useAllPosts } from '@/hooks/usePosts'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { Button } from '@/components/ui/Button'
import type { Post } from '@/lib/types'

const CATEGORIES = ['원두 이야기', '로스팅 노트']

const EMPTY_FORM = {
  title: '',
  slug: '',
  content: '',
  cover_image_url: '',
  category: '',
  is_published: false,
  published_at: '',
}

type FormState = typeof EMPTY_FORM

function generateSlug() {
  return `post-${Date.now()}`
}

export function AdminStory() {
  const { posts, loading, refetch } = useAllPosts()
  const [editing, setEditing] = useState<Post | 'new' | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const openNew = () => {
    setForm({ ...EMPTY_FORM, slug: generateSlug() })
    setSaveError(null)
    setEditing('new')
  }

  const openEdit = (p: Post) => {
    setSaveError(null)
    setForm({
      title: p.title,
      slug: p.slug,
      content: p.content ?? '',
      cover_image_url: p.cover_image_url ?? '',
      category: p.category ?? '',
      is_published: p.is_published,
      published_at: p.published_at ? p.published_at.slice(0, 16) : '',
    })
    setEditing(p)
  }

  const handleSave = async () => {
    setSaving(true)
    setSaveError(null)
    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim(),
      content: form.content || null,
      cover_image_url: form.cover_image_url.trim() || null,
      category: form.category.trim() || null,
      is_published: form.is_published,
      published_at: form.is_published
        ? (form.published_at || new Date().toISOString())
        : null,
    }
    const { error } = editing === 'new'
      ? await supabase.from('posts').insert(payload)
      : await supabase.from('posts').update(payload).eq('id', (editing as Post).id)
    setSaving(false)
    if (error) { setSaveError(error.message); return }
    setEditing(null)
    refetch()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('글을 삭제할까요?')) return
    setActionError(null)
    const { error } = await supabase.from('posts').delete().eq('id', id)
    if (error) setActionError(error.message)
    else refetch()
  }

  const togglePublished = async (p: Post) => {
    setActionError(null)
    const { error } = await supabase.from('posts').update({
      is_published: !p.is_published,
      published_at: !p.is_published ? new Date().toISOString() : p.published_at,
    }).eq('id', p.id)
    if (error) setActionError(error.message)
    else refetch()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-espresso">Story</h1>
        <Button onClick={openNew}>+ 글 작성</Button>
      </div>

      {editing && (
        <div className="bg-white border border-espresso/10 p-6 mb-8 space-y-5">
          <h2 className="text-sm font-bold text-espresso/60 tracking-widest uppercase">
            {editing === 'new' ? '새 글 작성' : '글 편집'}
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">제목 *</label>
              <input
                value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                placeholder="글 제목"
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">슬러그 (URL)</label>
              <input
                value={form.slug}
                onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                placeholder="url-friendly-slug"
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">카테고리</label>
              <select
                value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
              >
                <option value="">카테고리 없음</option>
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-espresso/60 mb-2">커버 이미지</label>
            <ImageUpload
              bucket="gallery"
              currentUrl={form.cover_image_url || null}
              onUpload={url => setForm(f => ({ ...f, cover_image_url: url }))}
            />
            <input
              value={form.cover_image_url}
              onChange={e => setForm(f => ({ ...f, cover_image_url: e.target.value }))}
              placeholder="또는 이미지 URL 직접 입력"
              className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso text-sm mt-2"
            />
          </div>

          <div data-color-mode="light">
            <label className="block text-xs font-semibold text-espresso/60 mb-2">본문 (Markdown)</label>
            <MDEditor
              value={form.content}
              onChange={v => setForm(f => ({ ...f, content: v ?? '' }))}
              height={400}
              preview="live"
            />
          </div>

          <div className="flex items-center gap-6 flex-wrap">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={e => setForm(f => ({ ...f, is_published: e.target.checked }))}
                className="accent-terracotta"
              />
              <span className="text-sm text-espresso">발행</span>
            </label>
            {form.is_published && (
              <div>
                <label className="block text-xs font-semibold text-espresso/60 mb-1">발행일시</label>
                <input
                  type="datetime-local"
                  value={form.published_at}
                  onChange={e => setForm(f => ({ ...f, published_at: e.target.value }))}
                  className="border border-espresso/20 px-3 py-2 text-espresso bg-white focus:outline-none focus:border-espresso text-sm"
                />
              </div>
            )}
          </div>

          {saveError && (
            <p className="text-xs text-red-500">{saveError}</p>
          )}
          <div className="flex gap-3 pt-2">
            <Button onClick={handleSave} disabled={saving || !form.title.trim() || !form.slug.trim()}>
              {saving ? 'Saving...' : 'Save'}
            </Button>
            <button onClick={() => setEditing(null)} className="text-sm text-espresso/50 hover:text-espresso">
              취소
            </button>
          </div>
        </div>
      )}

      {actionError && (
        <p className="text-xs text-red-500 mb-4">{actionError}</p>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-16 bg-espresso/5 animate-pulse" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <p className="text-espresso/30 py-16 text-center text-sm">등록된 글이 없습니다.</p>
      ) : (
        <div className="space-y-2">
          {posts.map(p => (
            <div key={p.id} className="flex items-center gap-4 bg-white border border-espresso/10 p-3">
              {p.cover_image_url && (
                <img src={p.cover_image_url} alt="" className="w-16 h-12 object-cover shrink-0 border border-espresso/10" />
              )}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium text-espresso truncate ${!p.is_published ? 'opacity-40' : ''}`}>
                  {p.title}
                </p>
                <p className="text-xs text-espresso/40 mt-0.5">
                  {p.category && `${p.category} · `}
                  {p.published_at
                    ? new Date(p.published_at).toLocaleDateString('ko-KR')
                    : '미발행'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => togglePublished(p)}
                  className={`text-xs px-2 py-1 border ${p.is_published ? 'border-espresso/30 text-espresso/60' : 'border-espresso/10 text-espresso/30'}`}
                >
                  {p.is_published ? '발행' : '미발행'}
                </button>
                <button
                  onClick={() => openEdit(p)}
                  className="text-xs px-3 py-1.5 border border-espresso/20 text-espresso hover:border-espresso transition-colors"
                >
                  편집
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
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
