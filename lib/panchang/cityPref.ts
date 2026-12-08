import { cookies } from 'next/headers'

export const CITY_COOKIE = 'dd_city'

/** The city to show: the one in the address, else the reader's last choice, else the default. Server only. */
export function preferredCity(fromQuery?: string | null): string | undefined {
  if (fromQuery) return fromQuery
  try { return cookies().get(CITY_COOKIE)?.value || undefined } catch { return undefined }
}
