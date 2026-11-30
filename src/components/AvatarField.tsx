import { useRef, useState } from 'react'
import { Avatar, Button } from './ui/primitives'

export const AVATAR_MAX_BYTES = 5 * 1024 * 1024
const SIDE = 256

/** Why a picked file can't be a photo, or null when it can. */
export function avatarFileError(file: { type: string; size: number }): string | null {
  if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) return 'Choose a PNG, JPG, WebP or GIF image.'
  if (file.size > AVATAR_MAX_BYTES) return 'Choose an image under 5 MB.'
  return null
}

/** Centre-crops to a square and scales to 256px JPEG, so the stored data URL stays ~20 KB. */
async function toAvatarUrl(file: File): Promise<string> {
  const img = await createImageBitmap(file)
  const s = Math.min(img.width, img.height)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIDE
  canvas.getContext('2d')!.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, SIDE, SIDE)
  img.close()
  return canvas.toDataURL('image/jpeg', 0.85)
}

/** Photo picker for a person record: preview, Upload/Change, Remove. `photo` undefined means initials. */
export function AvatarField({ name, photo, onChange }: { name: string; photo?: string; onChange: (photo: string | undefined) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const pick = async (file: File | undefined) => {
    if (!file) return
    const bad = avatarFileError(file)
    setError(bad)
    if (bad) return
    setBusy(true)
    try {
      onChange(await toAvatarUrl(file))
    } catch {
      setError('This image could not be read. Try another file.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="flex items-center gap-3">
      <Avatar name={name.trim() || '?'} photo={photo} size="xl" />
      <div className="flex flex-col gap-1">
        <div className="flex gap-2">
          <Button size="sm" onClick={() => input.current?.click()} disabled={busy}>{busy ? 'Processing…' : photo ? 'Change photo' : 'Upload photo'}</Button>
          {photo && <Button size="sm" variant="ghost" onClick={() => { onChange(undefined); setError(null) }} disabled={busy}>Remove</Button>}
        </div>
        {error ? <span role="alert" className="text-sm text-danger-text">{error}</span> : <span className="text-sm text-muted">PNG, JPG, WebP or GIF, up to 5 MB. Cropped to a square.</span>}
      </div>
      <input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/gif" aria-label="Photo" className="hidden" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = '' }} />
    </div>
  )
}
