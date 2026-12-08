// Birth places for the personal panchang. The city sets the local clock (time zone, daylight saving, and
// India's war-time clock of 1942–45); the Moon's star and sign at a given moment are the same everywhere.
// Countries with several time zones list them, each named by its main cities.

export type Zone = { tz: string; label: string }
export type Country = { name: string; zones: Zone[] }

export const BIRTH_COUNTRIES: Country[] = [
  { name: 'India', zones: [{ tz: 'Asia/Kolkata', label: 'India' }] },
  { name: 'Nepal', zones: [{ tz: 'Asia/Kathmandu', label: 'Nepal' }] },
  { name: 'Sri Lanka', zones: [{ tz: 'Asia/Colombo', label: 'Sri Lanka' }] },
  { name: 'Bangladesh', zones: [{ tz: 'Asia/Dhaka', label: 'Bangladesh' }] },
  { name: 'Pakistan', zones: [{ tz: 'Asia/Karachi', label: 'Pakistan' }] },
  { name: 'Bhutan', zones: [{ tz: 'Asia/Thimphu', label: 'Bhutan' }] },
  { name: 'United Arab Emirates', zones: [{ tz: 'Asia/Dubai', label: 'UAE' }] },
  { name: 'Oman', zones: [{ tz: 'Asia/Muscat', label: 'Oman' }] },
  { name: 'Saudi Arabia', zones: [{ tz: 'Asia/Riyadh', label: 'Saudi Arabia' }] },
  { name: 'Qatar', zones: [{ tz: 'Asia/Qatar', label: 'Qatar' }] },
  { name: 'Kuwait', zones: [{ tz: 'Asia/Kuwait', label: 'Kuwait' }] },
  { name: 'Bahrain', zones: [{ tz: 'Asia/Bahrain', label: 'Bahrain' }] },
  { name: 'Singapore', zones: [{ tz: 'Asia/Singapore', label: 'Singapore' }] },
  { name: 'Malaysia', zones: [{ tz: 'Asia/Kuala_Lumpur', label: 'Malaysia' }] },
  { name: 'Thailand', zones: [{ tz: 'Asia/Bangkok', label: 'Thailand' }] },
  { name: 'Indonesia', zones: [{ tz: 'Asia/Jakarta', label: 'Western: Jakarta, Sumatra' }, { tz: 'Asia/Makassar', label: 'Central: Bali, Sulawesi' }, { tz: 'Asia/Jayapura', label: 'Eastern: Papua' }] },
  { name: 'Hong Kong', zones: [{ tz: 'Asia/Hong_Kong', label: 'Hong Kong' }] },
  { name: 'Japan', zones: [{ tz: 'Asia/Tokyo', label: 'Japan' }] },
  { name: 'Mauritius', zones: [{ tz: 'Indian/Mauritius', label: 'Mauritius' }] },
  { name: 'Fiji', zones: [{ tz: 'Pacific/Fiji', label: 'Fiji' }] },
  { name: 'South Africa', zones: [{ tz: 'Africa/Johannesburg', label: 'South Africa' }] },
  { name: 'Kenya', zones: [{ tz: 'Africa/Nairobi', label: 'Kenya' }] },
  { name: 'Tanzania', zones: [{ tz: 'Africa/Dar_es_Salaam', label: 'Tanzania' }] },
  { name: 'Uganda', zones: [{ tz: 'Africa/Kampala', label: 'Uganda' }] },
  { name: 'Nigeria', zones: [{ tz: 'Africa/Lagos', label: 'Nigeria' }] },
  { name: 'United Kingdom', zones: [{ tz: 'Europe/London', label: 'United Kingdom' }] },
  { name: 'Ireland', zones: [{ tz: 'Europe/Dublin', label: 'Ireland' }] },
  { name: 'Germany', zones: [{ tz: 'Europe/Berlin', label: 'Germany' }] },
  { name: 'France', zones: [{ tz: 'Europe/Paris', label: 'France' }] },
  { name: 'Netherlands', zones: [{ tz: 'Europe/Amsterdam', label: 'Netherlands' }] },
  { name: 'Belgium', zones: [{ tz: 'Europe/Brussels', label: 'Belgium' }] },
  { name: 'Switzerland', zones: [{ tz: 'Europe/Zurich', label: 'Switzerland' }] },
  { name: 'Italy', zones: [{ tz: 'Europe/Rome', label: 'Italy' }] },
  { name: 'Spain', zones: [{ tz: 'Europe/Madrid', label: 'Spain (mainland)' }] },
  { name: 'Sweden', zones: [{ tz: 'Europe/Stockholm', label: 'Sweden' }] },
  { name: 'United States', zones: [
    { tz: 'America/New_York', label: 'Eastern: New York, New Jersey, Atlanta, Florida' },
    { tz: 'America/Chicago', label: 'Central: Chicago, Texas (Dallas, Houston)' },
    { tz: 'America/Denver', label: 'Mountain: Denver, Utah' },
    { tz: 'America/Phoenix', label: 'Arizona (no daylight saving)' },
    { tz: 'America/Los_Angeles', label: 'Pacific: California, Seattle' },
    { tz: 'America/Anchorage', label: 'Alaska' },
    { tz: 'Pacific/Honolulu', label: 'Hawaii' },
  ] },
  { name: 'Canada', zones: [
    { tz: 'America/Toronto', label: 'Eastern: Toronto, Ottawa, Montreal' },
    { tz: 'America/Winnipeg', label: 'Central: Winnipeg' },
    { tz: 'America/Regina', label: 'Saskatchewan' },
    { tz: 'America/Edmonton', label: 'Mountain: Calgary, Edmonton' },
    { tz: 'America/Vancouver', label: 'Pacific: Vancouver' },
    { tz: 'America/Halifax', label: 'Atlantic: Halifax' },
  ] },
  { name: 'Trinidad and Tobago', zones: [{ tz: 'America/Port_of_Spain', label: 'Trinidad and Tobago' }] },
  { name: 'Guyana', zones: [{ tz: 'America/Guyana', label: 'Guyana' }] },
  { name: 'Suriname', zones: [{ tz: 'America/Paramaribo', label: 'Suriname' }] },
  { name: 'Australia', zones: [
    { tz: 'Australia/Sydney', label: 'Sydney, Canberra (NSW, ACT)' },
    { tz: 'Australia/Melbourne', label: 'Melbourne (Victoria)' },
    { tz: 'Australia/Brisbane', label: 'Brisbane (Queensland)' },
    { tz: 'Australia/Adelaide', label: 'Adelaide (South Australia)' },
    { tz: 'Australia/Darwin', label: 'Darwin (Northern Territory)' },
    { tz: 'Australia/Perth', label: 'Perth (Western Australia)' },
    { tz: 'Australia/Hobart', label: 'Hobart (Tasmania)' },
  ] },
  { name: 'New Zealand', zones: [{ tz: 'Pacific/Auckland', label: 'New Zealand' }] },
]

/** Minutes ahead of UTC in `tz` at the given local wall-clock date and time (daylight saving and history included). */
export function offsetAt(tz: string, date: string, time: string): number | null {
  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date), tm = /^(\d{1,2}):(\d{2})$/.exec(time)
  if (!dm || !tm) return null
  const wall = Date.UTC(+dm[1], +dm[2] - 1, +dm[3], +tm[1], +tm[2])
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
  const offAt = (utc: number) => {
    const p = Object.fromEntries(fmt.formatToParts(new Date(utc)).map(x => [x.type, x.value]))
    return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute) - utc) / 60000
  }
  let off = offAt(wall)
  off = offAt(wall - off * 60000)          // second pass settles days when the clocks change
  return Math.round(off)
}

export const fmtOffset = (min: number) => `UTC${min < 0 ? '−' : '+'}${Math.floor(Math.abs(min) / 60)}:${String(Math.abs(min) % 60).padStart(2, '0')}`
