import { useState } from 'react'
import { supabase } from '@/lib/supabase'

interface ImageUploadProps {
  onUpload: (url: string) => void
  bucket: string
  currentUrl?: string | null
}

export function ImageUpload({ onUpload, bucket, currentUrl }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError(null)
    const ext = file.name.split('.').pop()?.toLowerCase() ?? 'bin'
    const path = `${Date.now()}.${ext}`
    const { data, error } = await supabase.storage.from(bucket).upload(path, file)
    if (error) {
      setError(error.message)
    } else {
      const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(data.path)
      onUpload(publicUrl)
    }
    setUploading(false)
  }

  return (
    <div className="space-y-3">
      {currentUrl && (
        <img src={currentUrl} alt="Current" className="w-32 h-32 object-cover border border-espresso/10" />
      )}
      <label className="inline-flex items-center gap-2 px-4 py-2 border border-espresso/30 text-espresso text-sm cursor-pointer hover:border-espresso transition-colors">
        <input
          type="file"
          accept="image/*"
          onChange={handleChange}
          disabled={uploading}
          className="sr-only"
        />
        {uploading ? 'Uploading...' : currentUrl ? 'Change Image' : 'Upload Image'}
      </label>
      {error && <p className="text-red-600 text-xs">{error}</p>}
    </div>
  )
}
