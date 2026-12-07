import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useCategories } from '@/hooks/useCategories'
import { Button } from '@/components/ui/Button'
import type { Category } from '@/lib/types'

export function AdminCategories() {
  const { categories, loading } = useCategories()
  const [newName, setNewName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [saving, setSaving] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)

  const refresh = () => window.location.reload()

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim()) return
    setSaving(true)
    setActionError(null)
    const { error } = await supabase
      .from('categories')
      .insert({ name: newName.trim(), display_order: categories.length })
    setSaving(false)
    if (error) { setActionError(error.message); return }
    setNewName('')
    refresh()
  }

  const handleEdit = async (cat: Category) => {
    if (!editName.trim()) return
    setSaving(true)
    setActionError(null)
    const { error } = await supabase.from('categories').update({ name: editName.trim() }).eq('id', cat.id)
    setSaving(false)
    if (error) { setActionError(error.message); return }
    setEditingId(null)
    refresh()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this category?')) return
    setActionError(null)
    const { error } = await supabase.from('categories').delete().eq('id', id)
    if (error) { setActionError(error.message); return }
    refresh()
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-espresso mb-8">Categories</h1>

      {actionError && <p className="text-xs text-red-500 mb-4">{actionError}</p>}

      <form onSubmit={handleAdd} className="flex gap-3 mb-8">
        <input
          value={newName}
          onChange={e => setNewName(e.target.value)}
          placeholder="New category name"
          className="flex-1 border border-espresso/20 px-4 py-2.5 text-espresso bg-white focus:outline-none focus:border-espresso"
        />
        <Button type="submit" disabled={saving || !newName.trim()}>
          Add
        </Button>
      </form>

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-14 bg-espresso/5 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {categories.map(cat => (
            <div
              key={cat.id}
              className="flex items-center justify-between gap-4 bg-white border border-espresso/10 px-5 py-3.5"
            >
              {editingId === cat.id ? (
                <input
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  className="flex-1 border border-espresso/20 px-3 py-1.5 text-espresso bg-white focus:outline-none"
                  autoFocus
                />
              ) : (
                <span className="font-medium text-espresso">{cat.name}</span>
              )}
              <div className="flex gap-2">
                {editingId === cat.id ? (
                  <>
                    <button
                      onClick={() => handleEdit(cat)}
                      disabled={saving}
                      className="text-sm text-terracotta hover:underline"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="text-sm text-espresso/40 hover:text-espresso"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => { setEditingId(cat.id); setEditName(cat.name) }}
                      className="text-sm text-espresso/50 hover:text-espresso"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="text-sm text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
          {categories.length === 0 && (
            <p className="text-espresso/40 py-8 text-center">No categories yet.</p>
          )}
        </div>
      )}
    </div>
  )
}
