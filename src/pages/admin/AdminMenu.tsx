import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAllMenuItems } from '@/hooks/useMenu'
import { useCategories } from '@/hooks/useCategories'
import { Button } from '@/components/ui/Button'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { FlavorTagSelector } from '@/components/admin/FlavorTagSelector'
import { FlavorWheelSlice } from '@/components/flavor/FlavorWheelSlice'
import type { MenuItem } from '@/lib/types'

const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  category_id: '',
  image_url: '',
  is_available: true,
  flavor_tags: [] as string[],
}

export function AdminMenu() {
  const { items, loading, refetch } = useAllMenuItems()
  const { categories } = useCategories()
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const startEdit = (item: MenuItem) => {
    setSaveError(null)
    setForm({
      name: item.name,
      description: item.description ?? '',
      price: item.price?.toString() ?? '',
      category_id: item.category_id ?? '',
      image_url: item.image_url ?? '',
      is_available: item.is_available,
      flavor_tags: item.flavor_tags,
    })
    setEditingId(item.id)
    setShowForm(true)
  }

  const resetForm = () => {
    setForm(EMPTY_FORM)
    setEditingId(null)
    setShowForm(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setSaveError(null)
    const payload = {
      name: form.name.trim(),
      description: form.description.trim() || null,
      price: form.price ? parseInt(form.price) : null,
      category_id: form.category_id || null,
      image_url: form.image_url || null,
      is_available: form.is_available,
      flavor_tags: form.flavor_tags,
    }
    const { error } = editingId
      ? await supabase.from('menu_items').update(payload).eq('id', editingId)
      : await supabase.from('menu_items').insert(payload)
    setSaving(false)
    if (error) { setSaveError(error.message); return }
    resetForm()
    refetch()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this item?')) return
    const { error } = await supabase.from('menu_items').delete().eq('id', id)
    if (!error) refetch()
  }

  const handleToggle = async (item: MenuItem) => {
    const { error } = await supabase
      .from('menu_items')
      .update({ is_available: !item.is_available })
      .eq('id', item.id)
    if (!error) refetch()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-espresso">Menu Items</h1>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>Add Item</Button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-espresso/10 p-6 mb-8 space-y-5">
          <h2 className="font-semibold text-espresso">{editingId ? 'Edit Item' : 'New Item'}</h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">Name *</label>
              <input
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                required
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">Price (₩)</label>
              <input
                type="number"
                value={form.price}
                onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-espresso/60 mb-1.5">Category</label>
              <select
                value={form.category_id}
                onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))}
                className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso"
              >
                <option value="">None</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-3 pt-5">
              <input
                type="checkbox"
                id="is_available"
                checked={form.is_available}
                onChange={e => setForm(f => ({ ...f, is_available: e.target.checked }))}
                className="w-4 h-4"
              />
              <label htmlFor="is_available" className="text-sm text-espresso">Published</label>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-espresso/60 mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-espresso/60 mb-1.5">Image</label>
            <ImageUpload
              bucket="menu-images"
              currentUrl={form.image_url || null}
              onUpload={url => setForm(f => ({ ...f, image_url: url }))}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-espresso/60 mb-1.5">Flavor Tags</label>
            <div className="flex gap-6 items-start">
              <div className="flex-1">
                <FlavorTagSelector
                  selected={form.flavor_tags}
                  onChange={tags => setForm(f => ({ ...f, flavor_tags: tags }))}
                />
              </div>
              {form.flavor_tags.length > 0 && (
                <div className="shrink-0 flex flex-col items-center gap-1">
                  <p className="text-xs text-espresso/40 tracking-widest">WHEEL PREVIEW</p>
                  <FlavorWheelSlice highlightedIds={form.flavor_tags} size={180} />
                </div>
              )}
            </div>
          </div>
          {saveError && <p className="text-xs text-red-500">{saveError}</p>}
          <div className="flex gap-3">
            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</Button>
            <Button type="button" variant="ghost" onClick={resetForm}>Cancel</Button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 bg-espresso/5 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {items.map(item => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-white border border-espresso/10 px-5 py-3.5"
            >
              {item.image_url && (
                <img src={item.image_url} alt="" className="w-12 h-12 object-cover shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className={`font-medium truncate ${item.is_available ? 'text-espresso' : 'text-espresso/40'}`}>
                  {item.name}
                </p>
                {item.price !== null && (
                  <p className="text-espresso/50 text-sm">₩{item.price.toLocaleString()}</p>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => handleToggle(item)}
                  className={`text-xs px-2.5 py-1 rounded-full ${
                    item.is_available
                      ? 'bg-green-100 text-green-700'
                      : 'bg-espresso/10 text-espresso/50'
                  }`}
                >
                  {item.is_available ? 'On' : 'Off'}
                </button>
                <button
                  onClick={() => startEdit(item)}
                  className="text-sm text-espresso/50 hover:text-espresso"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <p className="text-espresso/40 py-8 text-center">No menu items yet.</p>
          )}
        </div>
      )}
    </div>
  )
}
