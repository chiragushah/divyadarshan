// Duplicate temple entries found in the 1 Dec 2026 audit: removed slug -> the entry that is kept.
// The removed entries stay in the database untouched; they are simply left out of every read,
// and their old links redirect to the kept temple. Delete a line here to bring an entry back.
export const TEMPLE_MERGES: Record<string, string> = {
  'subrahmanya-temple-subramanya-karnataka': 'kukke-subramanya-temple',
  'girijatmaj-ashtavinayak': 'lenyadri-ashtavinayak',
  'sravanabelagola-gomateshwara': 'shravanabelagola-bahubali-temple',
  'nanjundeshwara-temple': 'nanjangud-srikanteshwara',
  'gurudwara-sachkhand-sri-hazur-sahib': 'takht-sri-hazur-sahib-nanded',
  'shatrunjaya-jain-tirth-palitana': 'palitana-temples',
  'vani-saptashringi-cable-car-temple': 'saptashringi-temple',
  'mysore-palace-temple-chamundeshwari': 'chamundeshwari-temple',
  'vighneshwar-ozar-temple': 'vigneshwar-ozar-ashtavinayak', // 8 Dec 2026: same Ashtavinayak shrine, was placed in Nashik
}
export const REMOVED_TEMPLE_SLUGS = Object.keys(TEMPLE_MERGES)
