// Temple fields shown to readers that get a Hindi version. Everything else (links, numbers, images) stays as stored.
export const TEMPLE_TEXT_FIELDS = ['name', 'city', 'state', 'deity', 'type', 'description', 'extended_description', 'best_time', 'dress_code',
  'festivals', 'timing', 'how_to_reach', 'facilities', 'nearby_places', 'poojas'] as const

/** Short fingerprint of a temple's English text, so a Hindi version is only used while the English it came from is unchanged. */
export function textHash(t: Record<string, any>): string {
  const s = JSON.stringify(TEMPLE_TEXT_FIELDS.filter(f => !['name', 'city', 'state', 'deity', 'type'].includes(f)).map(f => t[f] ?? ''))
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}
