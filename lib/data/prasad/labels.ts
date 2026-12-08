// One clear, unique label for each regional version of a dish.
// Normally just the region ("Goa"). When two versions share a region, the label adds which one it is
// ("Goa · Godshe Fov", "Goa · Tikshe Fov"), so a dish never shows the same chip twice.
interface V { id: string; region: string; title: string }

// Short names for versions that share a region with another version of the same dish.
const SHORT: Record<string, string> = {
  'pana/odisha': 'Bela Pana',
  'pana/odisha-adhara-pana': 'Adhara Pana',
  'sev-ravo/parsi-sev': 'Sev',
  'sev-ravo/parsi-ravo': 'Ravo',
  'diwali-faral/goa-godshe-fov': 'Godshe Fov',
  'diwali-faral/goa-tikshe-fov': 'Tikshe Fov',
  'sunthavda/maharashtra': 'With ghee',
  'sunthavda/dry-powder-janmashtami': 'Dry powder',
  'dalma/odisha': 'Everyday Dalma',
  'dalma/odisha-habisa-kartika': 'Habisa Dalma',
}

export const regionOf = (v: { region: string }) => v.region.split(' (')[0].trim()

export function variantLabel(dishId: string, variants: V[], v: V): string {
  const region = regionOf(v)
  const shared = variants.filter(x => regionOf(x) === region).length > 1
  if (!shared) return region
  const short = SHORT[`${dishId}/${v.id}`] ?? v.title.split(' (')[0]
  return `${region} · ${short}`
}
