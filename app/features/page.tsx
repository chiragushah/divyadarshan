'use client'
import { useT } from '@/lib/i18n/client'
import { useTempleCount } from '@/lib/useTempleCount'
import LangToggle from '@/components/i18n/LangToggle'
import { SITE_STATS } from '@/lib/siteStats'
import { KARMA_ACTIONS, LEVELS, DAILY_CAP, type KarmaAction } from '@/lib/karma'
import { PERKS, MEMBERSHIP_PRICE_PAISE, MEMBERSHIP_MAX_POINTS_PCT as MAX_POINTS_PCT, MEMBERSHIP_MIN_POINTS as MIN_POINTS } from '@/lib/membership'

type F = { title: string; desc: string; href?: string; member?: boolean }
type Group = { id: string; title: string; lead: string; items: F[] }

const GROUPS: Group[] = [
  { id: 'temples', title: 'Find and know your temple', lead: '{n} temples across {s} states and union territories, each with a source-checked description.', items: [
    { title: 'Temple directory', desc: 'Search by name, or filter by state, city, deity and groups such as the Jyotirlingas, Char Dham and Shakti Peethas.', href: '/explore' },
    { title: 'Temples near you', desc: 'Share your location, choose a distance and see the temples around you with directions.', href: '/explore' },
    { title: 'Temple pages', desc: 'Photo, history, timings, how to reach (with the nearest airport), nearby places, festivals and a map.', href: '/explore' },
    { title: 'Best time to visit', desc: 'The quieter days and hours for each temple, and the festival days when crowds peak.' },
    { title: 'Know before you go', desc: 'What to offer, what to wear and the etiquette expected, by deity.' },
    { title: 'Pilgrimage circuits', desc: 'Twelve classic routes such as the Ashtavinayak and the 12 Jyotirlingas, or build your own from any city.', href: '/circuits' },
    { title: 'Reviews and corrections', desc: 'Read and write reviews, confirm a temple’s details after your visit, or tell us what is wrong.', href: '/yatra/reviews' },
  ] },
  { id: 'plan', title: 'Plan the yatra', lead: 'From the first idea to the packed bag.', items: [
    { title: 'Ask Yukt, your yatra helper', desc: 'After you sign in, tap the Ask Yukt button and ask about any temple, festival, today’s panchang, a recipe or your karma points, by typing or speaking, in English, Hindi, Gujarati or Marathi. She looks up DivyaDarshanam first, then the web, and can read her answers aloud.', href: '/yukt' },
    { title: 'AI yatra planner', desc: 'Give your starting city, destination, days and group, and get a day-by-day plan with stays, budget, season and dress code.', href: '/plan', member: true },
    { title: 'Download and share plans', desc: 'Save a plan as PDF or Word, send it on WhatsApp, or share it with another pilgrim’s account.', href: '/plan', member: true },
    { title: 'Book trains, buses, flights and hotels', desc: 'From any plan or temple page, open IRCTC, ixigo, redBus, MakeMyTrip, Booking.com and others, already pointed at your destination.', href: '/plan' },
    { title: 'Budget calculator', desc: 'Cost of travel, stay, food and offerings, and how many months of saving it takes.', href: '/plan/budget' },
    { title: 'Packing checklist', desc: 'A list made for your destination, season and who is travelling.', href: '/plan/checklist' },
    { title: 'Yatra packages', desc: 'Curated trips such as Char Dham, or describe the trip you want and our team will call you.', href: '/packages' },
  ] },
  { id: 'festivals', title: 'Festivals, panchang and prasad', lead: 'The sacred calendar, worked out for your city.', items: [
    { title: 'Today’s panchang', desc: 'Tithi, nakshatra, yoga, karana, Rahu kaal, choghadiya and an hour-by-hour guide, calculated for your city.', href: '/panchang' },
    { title: 'Personal panchang', desc: 'Enter your birth details once and see your Tarabalam and Chandrabalam every day.', href: '/panchang', member: true },
    { title: 'Festival guide', desc: '74 festivals with their meaning, stories, rituals step by step, regional customs, food and temples to visit.', href: '/festivals' },
    { title: 'Upcoming festivals and reminders', desc: 'A countdown to each festival, one tap to add it to your calendar, and an email before it arrives.', href: '/festivals/upcoming' },
    { title: 'Prasad recipe book', desc: '{r} prasad dishes in their regional versions, with Jain, vegan, fasting and no onion-garlic filters.', href: '/festivals/prasad' },
    { title: 'Order the ingredients', desc: 'Every recipe and puja shopping list links each item to Blinkit, BigBasket, Zepto, Instamart, Amazon and JioMart.', href: '/festivals/prasad' },
    { title: 'Cook mode and puja planner', desc: 'Scale a recipe for 1 to 1,000 people, cook step by step with timers, and turn several recipes into one shopping list.', href: '/festivals/prasad/plan' },
  ] },
  { id: 'sankalp', title: 'Sankalp and Kuldevi', lead: 'For the intention behind the journey, and the family deity at its root.', items: [
    { title: 'Write a sankalp', desc: 'Set an intention, choose a deity and temple, and vow a gratitude yatra when it is fulfilled.', href: '/manifest/write' },
    { title: 'Navagraha guide', desc: 'Verses and beej mantras for the nine planets, with the temple linked to each.', href: '/manifest' },
    { title: 'Sankalp wall', desc: 'Read the sankalpas others chose to share, and offer a prayer for them.', href: '/manifest/wall' },
    { title: 'Find your Kuldevi', desc: 'Search by community, gotra or surname. We say clearly when something is verified, and when we do not know.', href: '/kuldevi' },
  ] },
  { id: 'yatra', title: 'Your yatra, your family', lead: 'Keep the journey, and bring the family along.', items: [
    { title: 'Pilgrimage journal', desc: 'Log each visit with a photo, a note and how it felt, and see the temples, states and deities you have covered.', href: '/yatra/journal' },
    { title: 'Savings goals', desc: 'Set a target for a yatra and note what you put aside each month.', href: '/yatra/goals' },
    { title: 'Group yatras', desc: 'Organise a family or community trip, or join a seat on one, and split the expenses fairly.', href: '/yatra/group' },
    { title: 'Festival challenges', desc: 'Short goals around each festival, built on what you already do here. Finish one for bonus karma points.', href: '/challenges' },
    { title: 'Invite friends', desc: 'Share your link with family. You both get karma points when they join.', href: '/invite' },
  ] },
]

// Actions shown in the "how to earn" table. Store and redemption lines stay out while the store is closed.
const EARN: KarmaAction[] = ['panchang_daily', 'festival_read', 'recipe_cooked', 'journal_entry', 'whatsapp_join', 'temple_verify', 'temple_review', 'sankalp', 'temple_visit']
const BONUS: { action?: KarmaAction; pts: string; title: string; how: string }[] = [
  { action: 'streak_7', pts: '+25', title: '7-day panchang streak', how: 'Check the panchang 7 days in a row' },
  { action: 'streak_30', pts: '+100', title: '30-day panchang streak', how: 'Check the panchang 30 days in a row' },
  { action: 'referral_join', pts: '+100', title: 'A friend joins with your link', how: 'Up to 10 friends a month; your friend gets 50 points too' },
  { pts: '+75 to 200', title: 'Festival challenge', how: 'Finish a challenge; members get double' },
]
const WEEK: { label: string; pts: number }[] = [
  { label: 'Check the panchang every morning (7 × 5)', pts: 35 },
  { label: 'Keep the 7-day streak', pts: 25 },
  { label: 'Read two festival guides (2 × 3)', pts: 6 },
  { label: 'Make one prasad at home', pts: 10 },
  { label: 'Visit a temple and mark it', pts: 25 },
  { label: 'Write about it in your journal', pts: 10 },
]

const FAQ = [
  { q: 'Is DivyaDarshanam free?', a: 'Yes. Creating an account is free, and the temple guide, festivals, panchang, prasad recipes, Sankalp, Kuldevi and karma points stay free. Membership adds extras for ₹{p} a year.' },
  { q: 'Can I turn karma points into money?', a: 'No. Points have no cash value and cannot be transferred. You can use them for up to {pct}% off a membership.' },
  { q: 'Can other people see my points?', a: 'No. Your points, journal and sankalpas are private to your account. There is no public leaderboard.' },
  { q: 'Why is there a daily limit?', a: 'Points are a gentle record of your own practice, not a race. Most actions count once a day or once per temple or festival, and you can earn up to {cap} points a day. Invite and challenge bonuses do not count towards the limit.' },
  { q: 'Do I lose my points when I use them?', a: 'Your level is based on everything you have earned, so using points for a membership lowers your balance but never your level.' },
]

const CSS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
.fp{--ink:#1A0A00;--maroon:#8B1A1A;--saffron:#C0570A;--gold:#F2C230;--muted:#6B5B4E;--line:#EFE6DA;--cream:#FDF8F1;background:#fff;color:var(--ink);font-family:'Inter',sans-serif;font-size:16px;line-height:1.6}
.fp a{color:inherit}
.fp :focus-visible{outline:3px solid var(--saffron);outline-offset:2px;border-radius:4px}
.serif{font-family:'Playfair Display',serif}
.nav{background:rgba(255,255,255,.96);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:50}
.nav-in{max-width:1160px;margin:0 auto;padding:0 20px;height:72px;display:flex;align-items:center;justify-content:space-between;gap:12px}
.nav-in img{height:52px;width:auto;display:block}
.nav-l{display:flex;align-items:center;gap:6px}
.nav-l a{padding:8px 14px;border-radius:8px;font-size:14px;font-weight:500;color:#555;text-decoration:none}
.nav-l a:hover{color:var(--maroon);background:#FFF5F5}
.nav-l .cta{background:var(--maroon);color:#fff;border-radius:100px;font-weight:700}
.nav-l .cta:hover{background:#6B1212;color:#fff}
@media(max-width:640px){.nav-l a:not(.cta){display:none}}
.wrap{max-width:1160px;margin:0 auto;padding:0 20px}
.hero{padding:64px 0 40px;border-bottom:1px solid var(--line);background:linear-gradient(180deg,#fff,var(--cream))}
.hero h1{font-size:clamp(2rem,4.6vw,3.4rem);line-height:1.1;max-width:20ch;font-weight:700}
.hero p{margin-top:16px;max-width:60ch;color:var(--muted);font-size:1.08rem}
.jump{display:flex;flex-wrap:wrap;gap:8px;margin-top:28px}
.jump a{text-decoration:none;font-size:14px;font-weight:600;padding:8px 16px;border-radius:100px;border:1.5px solid var(--line);background:#fff}
.jump a:hover{border-color:var(--saffron);color:var(--saffron)}
.jump a.k{border-color:var(--maroon);background:var(--maroon);color:#fff}
.grp{padding:56px 0;border-bottom:1px solid var(--line)}
.grp-h{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:32px}
@media(max-width:820px){.grp-h{grid-template-columns:1fr;gap:16px}}
.grp h2{font-size:clamp(1.6rem,2.8vw,2.1rem);line-height:1.2}
.grp .lead{color:var(--muted);margin-top:10px;max-width:34ch}
.items{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 32px}
@media(max-width:620px){.items{grid-template-columns:1fr}}
.it{padding:16px 0;border-top:1px solid var(--line)}
.it h3{font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.it p{font-size:14.5px;color:var(--muted);margin-top:4px}
.it a.open{display:inline-block;margin-top:6px;font-size:13.5px;font-weight:600;color:var(--maroon);text-decoration:none}
.it a.open:hover{text-decoration:underline}
.mtag{font-size:11.5px;font-weight:700;color:#8A5A00;background:#FFF1CC;border-radius:100px;padding:2px 9px}
.karma{background:#2A0B0B;color:#F7EDE2;padding:72px 0}
.karma h2{font-size:clamp(2rem,4vw,3rem);line-height:1.1;color:#fff}
.karma .intro{max-width:62ch;margin-top:14px;color:#E3CFC0;font-size:1.05rem}
.kgrid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:40px;margin-top:44px}
@media(max-width:900px){.kgrid{grid-template-columns:1fr}}
.karma h3{font-size:1.35rem;color:#fff;margin-bottom:14px}
.earn{width:100%;border-collapse:collapse;font-size:14.5px}
.earn td{padding:10px 0;border-top:1px solid rgba(255,255,255,.12);vertical-align:top}
.earn td.p{text-align:right;font-weight:700;color:var(--gold);white-space:nowrap;padding-left:16px;font-variant-numeric:tabular-nums}
.earn .how{display:block;color:#C9B1A0;font-size:13px;margin-top:2px}
.ladder{list-style:none}
.ladder li{display:grid;grid-template-columns:72px 1fr;gap:14px;align-items:center;padding:10px 0}
.ladder .bar{height:10px;border-radius:5px;background:var(--gold)}
.ladder .min{font-size:13px;color:#C9B1A0;text-align:right;font-variant-numeric:tabular-nums}
.ladder b{display:block;color:#fff;font-size:15px}
.ladder span.n{font-size:13px;color:#C9B1A0}
.week{margin-top:36px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:22px}
.week li{display:flex;justify-content:space-between;gap:16px;padding:6px 0;font-size:14.5px;list-style:none}
.week li span:last-child{font-weight:700;color:var(--gold);font-variant-numeric:tabular-nums}
.week .tot{border-top:1px solid rgba(255,255,255,.2);margin-top:6px;padding-top:10px;font-weight:700;color:#fff}
.uses{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:44px}
@media(max-width:820px){.uses{grid-template-columns:1fr}}
.use{border-top:2px solid var(--gold);padding-top:14px}
.use b{color:#fff;font-size:16px}
.use p{color:#E3CFC0;font-size:14.5px;margin-top:6px}
.use a{color:var(--gold);font-weight:600;font-size:14px;text-decoration:none;display:inline-block;margin-top:8px}
.rules{margin-top:36px;font-size:13.5px;color:#C9B1A0;max-width:80ch}
.mem{padding:64px 0;background:var(--cream);border-bottom:1px solid var(--line)}
.mem h2{font-size:clamp(1.6rem,2.8vw,2.1rem)}
.mem table{width:100%;border-collapse:collapse;margin-top:24px;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:14.5px}
.mem th,.mem td{text-align:left;padding:12px 16px;border-top:1px solid var(--line);vertical-align:top}
.mem th{background:#F7EFE4;border-top:none}
.mem td.m{font-weight:600}
.faq{padding:64px 0}
.faq h2{font-size:clamp(1.6rem,2.8vw,2.1rem);margin-bottom:16px}
.faq details{border-top:1px solid var(--line);padding:16px 0;max-width:760px}
.faq summary{cursor:pointer;font-weight:700;font-size:16px}
.faq details p{color:var(--muted);margin-top:8px}
.end{text-align:center;padding:64px 20px;background:linear-gradient(180deg,#fff,#FFF3EA)}
.end h2{font-size:clamp(1.6rem,3vw,2.3rem)}
.end p{color:var(--muted);margin:10px auto 24px;max-width:50ch}
.btn{display:inline-block;padding:13px 26px;border-radius:100px;font-weight:700;text-decoration:none;font-size:15px}
.btn.p{background:var(--maroon);color:#fff}.btn.p:hover{background:#6B1212}
.btn.s{border:2px solid var(--maroon);color:var(--maroon);margin-left:10px}
@media(max-width:480px){.btn.s{margin:10px 0 0}}
.foot{border-top:1px solid var(--line);padding:24px 20px;text-align:center;font-size:13px;color:var(--muted)}
.foot a{margin:0 8px;text-decoration:none}
`

export default function FeaturesPage() {
  const t = useT()
  const templeCount = useTempleCount()
  const price = Math.round(MEMBERSHIP_PRICE_PAISE / 100)
  const top = LEVELS[LEVELS.length - 1].min
  const weekTotal = WEEK.reduce((a, w) => a + w.pts, 0)
  const fill = (s: string) => t(s, { n: templeCount, s: SITE_STATS.states, r: SITE_STATS.prasadRecipes, p: price, pct: MAX_POINTS_PCT, cap: DAILY_CAP })
  return (
    <div className="fp">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <nav className="nav"><div className="nav-in">
        <a href="/"><img src="/dd-logo-clean.png" alt="DivyaDarshanam" /></a>
        <div className="nav-l">
          <a href="/explore">{t('Explore Temples')}</a>
          <a href="/plan">{t('Plan Yatra')}</a>
          <LangToggle />
          <a href="/auth/signin">{t('Sign In')}</a>
          <a href="/auth/signup" className="cta">{t('Start Free')}</a>
        </div>
      </div></nav>

      <header className="hero"><div className="wrap">
        <h1 className="serif">{t('Everything DivyaDarshanam does for your pilgrimage')}</h1>
        <p>{t('One place to find the temple, plan the yatra, follow the sacred calendar and keep the practice going at home. Here is every part of it, and how karma points reward the habits that matter.')}</p>
        <div className="jump">
          {GROUPS.map(g => <a key={g.id} href={'#' + g.id}>{t(g.title)}</a>)}
          <a href="#karma" className="k">{t('Karma points')}</a>
          <a href="#membership">{t('Membership')}</a>
        </div>
      </div></header>

      <main>
        {GROUPS.map(g => (
          <section key={g.id} id={g.id} className="grp"><div className="wrap grp-h">
            <div><h2 className="serif">{t(g.title)}</h2><p className="lead">{fill(g.lead)}</p></div>
            <div className="items">
              {g.items.map(f => (
                <div key={f.title} className="it">
                  <h3>{t(f.title)}{f.member && <span className="mtag">{t('Member benefit')}</span>}</h3>
                  <p>{fill(f.desc)}</p>
                  {f.href && <a className="open" href={f.href}>{t('Open')} →</a>}
                </div>
              ))}
            </div>
          </div></section>
        ))}

        <section id="karma" className="karma"><div className="wrap">
          <h2 className="serif">{t('Karma points')}</h2>
          <p className="intro">{t('A quiet record of your own practice: the mornings you checked the panchang, the prasad you made, the temples you visited. Points are private, never compared with anyone else’s, and grow into levels as the habit deepens.')}</p>
          <div className="kgrid">
            <div>
              <h3 className="serif">{t('How you earn them')}</h3>
              <table className="earn"><tbody>
                {EARN.map(a => (
                  <tr key={a}><td>{t(KARMA_ACTIONS[a].label)}<span className="how">{t(KARMA_ACTIONS[a].how)}</span></td><td className="p">+{KARMA_ACTIONS[a].points}</td></tr>
                ))}
                {BONUS.map(b => (
                  <tr key={b.title}><td>{t(b.title)}<span className="how">{t(b.how)}</span></td><td className="p">{t(b.pts)}</td></tr>
                ))}
              </tbody></table>
            </div>
            <div>
              <h3 className="serif">{t('Levels')}</h3>
              <ol className="ladder">
                {LEVELS.map(l => (
                  <li key={l.name}>
                    <span className="min">{l.min.toLocaleString('en-IN')}</span>
                    <div><div className="bar" style={{ width: `${Math.max(6, (l.min / top) * 100)}%`, opacity: 0.45 + 0.55 * (l.min / top) }} /><b style={{ marginTop: 6 }}>{t(l.name)}</b><span className="n">{t(l.note)}</span></div>
                  </li>
                ))}
              </ol>
              <div className="week">
                <h3 className="serif" style={{ fontSize: '1.1rem' }}>{t('An ordinary week adds up')}</h3>
                <ul>
                  {WEEK.map(w => <li key={w.label}><span>{t(w.label)}</span><span>+{w.pts}</span></li>)}
                  <li className="tot"><span>{t('In one week')}</span><span>{weekTotal}</span></li>
                </ul>
                <p style={{ fontSize: 13.5, color: '#C9B1A0', marginTop: 8 }}>{t('That is Shraddhalu in your first week, and Sadhak in about a month.')}</p>
              </div>
            </div>
          </div>
          <div className="uses">
            <div className="use"><b>{t('Use them for membership')}</b><p>{t('{n} points take ₹10 off, for up to {pct}% of the yearly price.', { n: 100, pct: MAX_POINTS_PCT })}</p><a href="/membership">{t('See membership')} →</a></div>
            <div className="use"><b>{t('Earn more in festival challenges')}</b><p>{t('Join a challenge before a festival; the bonus arrives on its own when you finish.')}</p><a href="/challenges">{t('See challenges')} →</a></div>
            <div className="use"><b>{t('Bring your family')}</b><p>{t('Every friend who joins with your link earns you both points, and a free month if they become a member.')}</p><a href="/invite">{t('Get your link')} →</a></div>
          </div>
          <p className="rules">{t('Most actions count once a day, or once per temple or festival. You can earn up to {cap} points a day; invite and challenge bonuses are extra. Points have no cash value, cannot be transferred, and need at least {min} to use.', { cap: DAILY_CAP, min: MIN_POINTS })}</p>
        </div></section>

        <section id="membership" className="mem"><div className="wrap">
          <h2 className="serif">{t('Free, or a member for ₹{p} a year', { p: price })}</h2>
          <p style={{ color: 'var(--muted)', marginTop: 8, maxWidth: '62ch' }}>{t('Signing up stays free. Members pay ₹499 a year for the extras below, and help keep the temple guide free for every pilgrim.')}</p>
          <table>
            <thead><tr><th>{t('Free account')}</th><th>{t('Member, ₹499 a year')}</th></tr></thead>
            <tbody>
              {PERKS.map(p => <tr key={p.key}><td>{p.free === '—' ? '—' : t(p.free)}</td><td className="m">{t(p.member)}</td></tr>)}
              <tr><td>{t('Temple guide, festivals, panchang, prasad recipes, Sankalp, Kuldevi and karma points')}</td><td className="m">{t('All of these too')}</td></tr>
            </tbody>
          </table>
          <p style={{ marginTop: 20 }}><a className="btn p" href="/membership">{t('See membership')}</a></p>
        </div></section>

        <section className="faq"><div className="wrap">
          <h2 className="serif">{t('Questions pilgrims ask')}</h2>
          {FAQ.map(f => <details key={f.q}><summary>{t(f.q)}</summary><p>{fill(f.a)}</p></details>)}
        </div></section>

        <section className="end">
          <h2 className="serif">{t('Begin your yatra')}</h2>
          <p>{t('Create a free account in a minute. Your first panchang check earns your first points.')}</p>
          <a className="btn p" href="/auth/signup">{t('Create Free Account')}</a>
          <a className="btn s" href="/explore">{t('Explore Temples')}</a>
        </section>
      </main>
      <footer className="foot">
        <a href="/">{t('Home')}</a><a href="/about">{t('About Us')}</a><a href="/contact">{t('Contact Us')}</a><a href="/privacy">{t('Privacy Policy')}</a><a href="/terms">{t('Terms of Use')}</a>
        <div style={{ marginTop: 8 }}>© 2026 DivyaDarshanam</div>
      </footer>
    </div>
  )
}
