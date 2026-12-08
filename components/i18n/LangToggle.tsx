'use client'
import { useLang } from '@/lib/i18n/client'
import { LANG_COOKIE } from '@/lib/i18n'
import { SHOW_HINDI_TOGGLE } from '@/lib/featureFlags'

// हिंदी / EN switch. The choice is kept for a year in a cookie, and the page reloads in the new language.
export default function LangToggle({ dark }: { dark?: boolean }) {
  const lang = useLang()
  if (!SHOW_HINDI_TOGGLE && lang === 'en') return null
  const next = lang === 'hi' ? 'en' : 'hi'
  function go() {
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`
    try { localStorage.setItem(LANG_COOKIE, next) } catch {}
    window.location.reload()
  }
  return (
    <button onClick={go} lang={next} aria-label={next === 'hi' ? 'हिंदी में देखें' : 'View in English'}
      style={{ padding: '5px 12px', borderRadius: 100, fontSize: 13, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap',
        border: `1.5px solid ${dark ? 'rgba(255,255,255,.7)' : 'var(--crimson, #8B1A1A)'}`, background: 'transparent', color: dark ? 'white' : 'var(--crimson, #8B1A1A)' }}>
      {next === 'hi' ? 'हिंदी' : 'English'}
    </button>
  )
}
