'use client'
import Link from 'next/link'
import LiveToday from '@/components/home/LiveToday'
import { LIVE_DARSHAN } from '@/lib/featureFlags'
import { SITE_STATS } from '@/lib/siteStats'
import { useT } from '@/lib/i18n/client'
import { useTempleCount } from '@/lib/useTempleCount'
import LangToggle from '@/components/i18n/LangToggle'

const TEMPLE_CARDS = [
  { img: 'https://krsnbtjnctdzjg0j.public.blob.vercel-storage.com/temples/kedarnath-temple.jpg', title: 'Kedarnath Temple', desc: 'One of the holiest Shiva shrines. Plan your trek with AI-guided itineraries.', link: '/temple/kedarnath-temple' },
  { img: 'https://krsnbtjnctdzjg0j.public.blob.vercel-storage.com/temples/tirumala-venkateswara-temple.jpg', title: 'Tirumala Tirupati', desc: 'Most visited temple on Earth. Plan your visit with timings and best season.', link: '/temple/tirumala-venkateswara-temple' },
  { img: 'https://krsnbtjnctdzjg0j.public.blob.vercel-storage.com/temples/kashi-vishwanath-temple.jpg', title: 'Kashi Vishwanath', desc: 'The eternal city of Lord Shiva. Explore the Jyotirlinga, its history and aarti timings.', link: '/temple/kashi-vishwanath-temple' },
  { img: 'https://krsnbtjnctdzjg0j.public.blob.vercel-storage.com/temples/vaishno-devi-shrine.jpg', title: 'Vaishno Devi', desc: 'Plan your trek to Maa Vaishno Devi with route guides.', link: '/temple/vaishno-devi-shrine' },
  { img: 'https://krsnbtjnctdzjg0j.public.blob.vercel-storage.com/temples/shirdi-sai-baba-samadhi.jpg', title: 'Shirdi Sai Baba', desc: 'Timings, aarti schedule and travel guide for Shirdi.', link: '/temple/shirdi-sai-baba-samadhi' },
  { img: 'https://krsnbtjnctdzjg0j.public.blob.vercel-storage.com/temples/somnath-temple.jpg', title: 'Somnath Temple', desc: 'First Jyotirlinga of Lord Shiva. Know the aarti timings and the best time to visit.', link: '/temple/somnath-temple' },
]

const FEATURES = [
  { n: '01', title: 'Daily Panchang & Muhurat', desc: 'Tithi, nakshatra, Rahu Kaal, Abhijit Muhurat and Choghadiya for any date and city, with an hour-by-hour guide of what to do when.' },
  { n: '02', title: 'Muhurat on WhatsApp', desc: 'Get a morning summary and optional alerts when an important muhurat begins. Share any day with family in one tap.' },
  { n: '03', title: 'Festivals & Prasad Recipes', desc: 'Dates, rituals and stories for the festival calendar, with regional prasad recipes you can scale to your gathering.' },
  { n: '04', title: 'AI Yatra Planner', desc: 'Tell our AI your destination, days and budget. Get a complete day-by-day pilgrimage itinerary.' },
  { n: '05', title: 'Sankalp & Navagraha Guide', desc: 'Write your Sankalp, and follow Sanskrit shlokas and beej mantras for all 9 planets with pronunciation links.' },
  { n: '06', title: 'Pilgrimage Journal', desc: 'Log every temple you visit. Build a lifetime pilgrimage passport of your sacred journey.' },
  { n: '07', title: 'Group Yatra & Savings', desc: 'Organise family pilgrimages with seat tracking, shared expenses and a monthly savings goal.' },
]

// Facts we can stand behind, in place of testimonials until we have real, consented ones.
const TRUST = [
  { t: 'Panchang worked out, not copied', d: 'Tithi, nakshatra, sunrise and every muhurat are calculated for your city from the positions of the Sun and Moon, and checked against published panchangs to within about a minute.' },
  { t: 'Recipes checked region by region', d: 'Every prasad recipe is vegetarian, with no egg. Each regional version carries its local name, and the recipes are reviewed before they are published.' },
  { t: 'No ads, and your data stays yours', d: 'There is no advertising on DivyaDarshanam. Your sankalp, journal and karma points are private to your account.' },
]

const CSS = "@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,700&family=Inter:wght@300;400;500;600;700&display=swap'); *{box-sizing:border-box;margin:0;padding:0} html,body{background:#fff;color:#1A0A00;font-family:'Inter',sans-serif} .nav{background:rgba(255,255,255,0.95);backdrop-filter:blur(12px);border-bottom:1px solid #F0EDE8;position:sticky;top:0;z-index:100;box-shadow:0 1px 16px rgba(0,0,0,0.06)} .nav-inner{max-width:1200px;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between;height:80px} .nav-logo img{height:60px;width:auto;object-fit:contain;display:block} .nav-links{display:flex;align-items:center;gap:4px} .nav-links a{padding:8px 16px;border-radius:8px;font-size:14px;font-weight:500;color:#555;text-decoration:none;transition:all .15s} .nav-links a:hover{color:#8B1A1A;background:#FFF5F5} .nav-cta{background:#8B1A1A!important;color:#fff!important;border-radius:100px!important;padding:9px 22px!important;font-weight:700!important} @media(max-width:640px){.nav-links a:not(.nav-cta){display:none}.nav-logo img{height:50px}} .hero{width:100%;line-height:0} .hero img{width:100%;height:auto;display:block;max-height:95vh;object-fit:cover;object-position:center top} .cta-strip{background:#fff;border-bottom:1px solid #F0EDE8;padding:32px 24px;text-align:center} @keyframes blink{0%,100%{opacity:1}50%{opacity:.3}} .live-badge{display:inline-flex;align-items:center;gap:8px;background:#FFF5F0;border:1.5px solid #FFD4B8;border-radius:100px;padding:7px 18px;font-size:12px;font-weight:700;color:#C0570A;letter-spacing:.08em;text-transform:uppercase;margin-bottom:20px} .ldot{width:8px;height:8px;border-radius:50%;background:#22c55e;animation:blink 2s ease infinite;display:inline-block;flex-shrink:0} .ctas{display:flex;gap:12px;justify-content:center;flex-wrap:wrap} .cta-main{background:#8B1A1A;color:#fff;padding:14px 28px;border-radius:100px;font-size:15px;font-weight:700;text-decoration:none;transition:all .2s} .cta-main:hover{background:#6B1212;transform:translateY(-2px)} .cta-sec{padding:14px 24px;border-radius:100px;font-size:15px;font-weight:600;text-decoration:none;border:2px solid #8B1A1A;color:#8B1A1A;transition:all .2s} .cta-gold{padding:14px 24px;border-radius:100px;font-size:15px;font-weight:700;text-decoration:none;border:2px solid #C0570A;color:#C0570A;transition:all .2s} .stats{background:#8B1A1A} .stats-inner{max-width:900px;margin:0 auto;padding:32px 24px;display:grid;grid-template-columns:repeat(4,1fr);text-align:center} .stat-n{font-family:'Playfair Display',serif;font-size:2.4rem;font-weight:700;color:#FFD700} .stat-l{font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-top:4px} @media(max-width:480px){.stats-inner{grid-template-columns:repeat(2,1fr);gap:20px}} .section-label{font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#C0570A;margin-bottom:12px} .section-title{font-family:'Playfair Display',serif;font-size:clamp(1.8rem,3vw,2.8rem);font-weight:700;color:#1A0A00;margin-bottom:14px;line-height:1.2} .temples{max-width:1200px;margin:0 auto;padding:64px 24px} .temple-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px} @media(max-width:900px){.temple-grid{grid-template-columns:repeat(2,1fr)}} @media(max-width:560px){.temple-grid{grid-template-columns:1fr}} .temple-card{border-radius:16px;overflow:hidden;border:1.5px solid #F0EDE8;transition:all .2s;text-decoration:none;display:block;background:#fff} .temple-card:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,0.1)} .temple-img{height:200px;background-size:cover;background-position:center;position:relative} .temple-img-overlay{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.55) 0%,transparent 60%)} .temple-card-body{padding:16px} .temple-card-title{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:700;color:#1A0A00;margin-bottom:6px} .temple-card-desc{font-size:13px;line-height:1.6;color:#6B5B4E} .temple-card-link{display:inline-flex;align-items:center;gap:4px;margin-top:10px;font-size:12px;font-weight:700;color:#8B1A1A} .sankalp{background:linear-gradient(135deg,#1A0A00,#3D0808,#5C1A00);padding:72px 24px;text-align:center;position:relative;overflow:hidden} .sankalp-inner{position:relative;z-index:2;max-width:700px;margin:0 auto} .sankalp h2{font-family:'Playfair Display',serif;font-size:clamp(1.8rem,3.5vw,3rem);color:#FFD700;margin-bottom:12px;line-height:1.2} .sankalp p{font-size:1.05rem;color:rgba(255,255,255,0.8);line-height:1.8;margin-bottom:32px} .sankalp-cta{display:inline-flex;align-items:center;gap:8px;background:#FFD700;color:#1A0A00;padding:16px 36px;border-radius:100px;font-size:16px;font-weight:800;text-decoration:none} .features-strip{background:#FDFAF6;padding:64px 24px} .feat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:40px;max-width:1200px;margin-left:auto;margin-right:auto} @media(max-width:1000px){.feat-grid{grid-template-columns:repeat(2,1fr)}} @media(max-width:768px){.feat-grid{grid-template-columns:1fr 1fr}} @media(max-width:480px){.feat-grid{grid-template-columns:1fr}} .feat-card{background:#fff;border:1.5px solid #F0EDE8;border-radius:16px;padding:28px;transition:all .2s} .feat-card:hover{border-color:rgba(192,87,10,0.2);transform:translateY(-2px)} .feat-num{font-family:'Playfair Display',serif;font-size:2rem;font-weight:700;color:#F0EDE8;margin-bottom:8px} .feat-title{font-family:'Playfair Display',serif;font-size:1.05rem;font-weight:700;color:#1A0A00;margin-bottom:8px} .feat-desc{font-size:13px;line-height:1.75;color:#6B5B4E} .testi{background:#fff;border-top:1px solid #F0EDE8;padding:72px 24px} .t-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:48px;max-width:1060px;margin-left:auto;margin-right:auto;text-align:left} @media(max-width:768px){.t-grid{grid-template-columns:1fr}} .t-card{background:#fff;border:1.5px solid #F0EDE8;border-radius:16px;padding:28px} .t-stars{color:#FFD700;font-size:13px;margin-bottom:12px;letter-spacing:2px} .t-quote{font-size:14px;line-height:1.8;color:#3D2B1F;margin-bottom:18px;font-style:italic} .t-avatar{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#8B1A1A,#C0570A);display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:16px;margin-right:12px;flex-shrink:0} .t-name{font-size:13px;font-weight:700;color:#8B1A1A} .t-loc{font-size:11px;color:#A89B8C;margin-top:2px} .footer{background:#fff;border-top:2px solid #C0570A;padding:48px 24px 32px;text-align:center} .footer p{font-size:13px;line-height:1.8;color:#6B5B4E} .footer-links{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:20px 0} .footer-links a{padding:8px 18px;border-radius:100px;border:1.5px solid #C0570A;color:#8B1A1A;text-decoration:none;font-size:13px;font-weight:600;transition:all .15s} .footer-links a:hover{background:#C0570A;color:white} .footer-nav a{color:#A89B8C;text-decoration:none;margin:0 10px;font-size:13px} .footer-hr{border:none;border-top:1px solid #F0EDE8;margin:24px 0}"

export default function HomePage() {
  const t = useT()
  const templeCount = useTempleCount()
  return (
    <>
      <style dangerouslySetInnerHTML={{__html: CSS}} />

      <nav className="nav">
        <div className="nav-inner">
          <a href="/" className="nav-logo"><img src="/dd-logo-clean.png" alt="DivyaDarshanam" /></a>
          <div className="nav-links">
            <a href="/explore">{t('Explore Temples')}</a>
            <a href="/plan">{t('Plan Yatra')}</a>
            <a href="/features">{t('Features')}</a>
            <LangToggle />
            <a href="/auth/signin">{t('Sign In')}</a>
            <a href="/auth/signup" className="nav-cta">{t('Start Free')} &rarr;</a>
          </div>
        </div>
      </nav>

      <div className="hero">
        <img src="/hero-banner.png" alt={t('DivyaDarshanam - Your Journey from Darkness to Divine Light')} />
      </div>

      <div className="cta-strip">
        <div className="live-badge"><span className="ldot" /> {t("Today's Panchang, Festivals & Prasad Recipes")}</div>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(1.4rem,3vw,2rem)',fontWeight:700,color:'#1A0A00',marginBottom:8}}>{t('Begin Your Sacred Journey Today')}</h2>
        <p style={{fontSize:'1rem',color:'#6B5B4E',marginBottom:24,maxWidth:540,margin:'0 auto 24px'}}>{t("Plan your pilgrimage with AI, check today's muhurat, write your Sankalp — all free, forever.")}</p>
        <div className="ctas">
          <a href="/auth/signup" className="cta-main">{t('Begin Your Yatra — Free')} &rarr;</a>
          <a href="/manifest" className="cta-gold">&#x1F64F; {t('Write Your Sankalp')}</a>
          <a href="/panchang" className="cta-sec">{t("Today's Panchang")}</a>
        </div>
      </div>

      <div className="stats">
        <div className="stats-inner">
          {[{n:String(templeCount),l:'Sacred Temples'},{n:String(SITE_STATS.prasadRecipes),l:'Prasad Recipes'},{n:String(SITE_STATS.states),l:'States & UTs'},{n:'\u20B90',l:'Free Forever'}].map(s => (
            <div key={s.l}><div className="stat-n">{s.n}</div><div className="stat-l">{t(s.l)}</div></div>
          ))}
        </div>
      </div>

      <section style={{padding:'56px 24px 8px',textAlign:'center',background:'linear-gradient(180deg,#fff,#FFF9F2)'}}>
        <div className="section-label">{t('Today in the Sacred Calendar')}</div>
        <h2 className="section-title">{t('What does today favour?')}</h2>
        <p style={{fontSize:'1rem',color:'#6B5B4E',maxWidth:560,margin:'0 auto 28px'}}>{t('Live tithi, nakshatra and muhurat, calculated for your city, with a guide for every hour of the day.')}</p>
        <LiveToday variant="home" />
        <div className="ctas" style={{marginTop:24}}>
          <a href="/panchang" className="cta-main">{t("Open Today's Panchang")} &rarr;</a>
          <a href="/panchang/calendar" className="cta-sec">{t('Panchang Calendar')}</a>
          <a href="/festivals/upcoming" className="cta-gold">{t('Upcoming Festivals')}</a>
        </div>
      </section>

      <div style={{textAlign:'center',padding:'64px 24px 0'}}>
        <div className="section-label">{t('Explore Sacred India')}</div>
        <h2 className="section-title">{t('Pilgrimage Destinations')}</h2>
        <p style={{fontSize:'1rem',color:'#6B5B4E',maxWidth:500,margin:'0 auto'}}>{t("From the Himalayas to Kanyakumari — discover India's most sacred temples")}</p>
      </div>
      <div className="temples">
        <div className="temple-grid">
          {TEMPLE_CARDS.map(f => (
            <a key={f.title} href={f.link} className="temple-card">
              <div className="temple-img" style={{backgroundImage:'url('+f.img+')'}}>
                <div className="temple-img-overlay" />
              </div>
              <div className="temple-card-body">
                <div className="temple-card-title">{t(f.title)}</div>
                <p className="temple-card-desc">{t(f.desc)}</p>
                <div className="temple-card-link">{t('Explore')} &rarr;</div>
              </div>
            </a>
          ))}
        </div>
        <div style={{textAlign:'center',marginTop:40}}>
          <a href="/explore" style={{display:'inline-flex',alignItems:'center',gap:8,padding:'12px 32px',borderRadius:100,border:'2px solid #8B1A1A',color:'#8B1A1A',textDecoration:'none',fontWeight:700,fontSize:15}}>{t('View All {n} Temples', { n: templeCount })} &rarr;</a>
        </div>
      </div>

      <div style={{width:'100%',position:'relative',lineHeight:0}}>
        <img src="/sankalp-banner.png" alt={t('I Chose My Sankalp, I Manifested My Destiny')} style={{width:'100%',height:'auto',display:'block'}} />
        <div style={{position:'absolute',bottom:24,left:'50%',transform:'translateX(-50%)',zIndex:2}}>
          <a href="/manifest" style={{display:'inline-flex',alignItems:'center',gap:8,background:'#8B1A1A',color:'white',padding:'14px 32px',borderRadius:100,fontSize:15,fontWeight:800,textDecoration:'none',boxShadow:'0 4px 20px rgba(139,26,26,0.4)',whiteSpace:'nowrap'}}>
            &#x1F64F; {t('Write Your Sankalp Now')} &rarr;
          </a>
        </div>
      </div>

      <div className="features-strip">
        <div style={{textAlign:'center',marginBottom:8,maxWidth:1100,margin:'0 auto 8px'}}>
          <div className="section-label">{t('Everything You Need')}</div>
          <h2 className="section-title">{t('Built for Pilgrims, Not Tourists')}</h2>
        </div>
        <div className="feat-grid">
          {FEATURES.map(f => (
            <div key={f.n} className="feat-card">
              <div className="feat-num">{f.n}</div>
              <div className="feat-title">{t(f.title)}</div>
              <p className="feat-desc">{t(f.desc)}</p>
            </div>
          ))}
        </div>
        <div style={{textAlign:'center',marginTop:36}}>
          <a href="/features" className="cta-main">{t('See every feature and how karma points work')} &rarr;</a>
        </div>
      </div>

      <div className="karma-home" style={{background:'#2A0B0B',color:'#F7EDE2',padding:'64px 24px'}}>
        <div style={{maxWidth:1060,margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:32,alignItems:'center'}}>
          <div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(1.8rem,3vw,2.6rem)',color:'#fff',lineHeight:1.15}}>{t('Karma points for the habits that matter')}</h2>
            <p style={{marginTop:12,color:'#E3CFC0',lineHeight:1.7}}>{t('Check the panchang, make prasad at home, visit a temple, write your sankalp. Each one adds to a private record of your practice that grows from Yatri to Seva Ratna.')}</p>
            <a href="/features#karma" style={{display:'inline-block',marginTop:20,color:'#F2C230',fontWeight:700,textDecoration:'none'}}>{t('How karma points work')} &rarr;</a>
          </div>
          <ul style={{listStyle:'none',fontSize:15}}>
            {[['Checked today’s panchang','+5'],['Made a prasad recipe','+10'],['Marked a temple visit','+25'],['7-day panchang streak','+25'],['A friend joined with your invite','+100']].map(([l,p]) => (
              <li key={l} style={{display:'flex',justifyContent:'space-between',gap:16,padding:'10px 0',borderTop:'1px solid rgba(255,255,255,.14)'}}><span>{t(l)}</span><b style={{color:'#F2C230'}}>{p}</b></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="testi">
        <div style={{textAlign:'center'}}>
          <div className="section-label">{t('Why You Can Rely On It')}</div>
          <h2 className="section-title">{t('Built With Care, Checked By People')}</h2>
        </div>
        <div className="t-grid">
          {TRUST.map(x => (
            <div key={x.t} className="t-card">
              <div className="t-name" style={{fontSize:16,fontFamily:"'Playfair Display',serif",marginBottom:10}}>{t(x.t)}</div>
              <p className="t-quote" style={{fontStyle:'normal',marginBottom:0}}>{t(x.d)}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{textAlign:'center',padding:'80px 24px',background:'linear-gradient(180deg,#fff 0%,#FFF5F0 100%)'}}>
        <div className="section-label">{t('Free For Every Pilgrim')}</div>
        <h2 className="section-title">{t('Begin Your Sacred Journey Today')}</h2>
        <p style={{fontSize:'1rem',color:'#6B5B4E',marginBottom:32,maxWidth:480,margin:'0 auto 32px'}}>{t('Free forever. No credit card. No ads. Write your Sankalp, plan your yatra.')}</p>
        <div className="ctas">
          <a href="/auth/signup" className="cta-main">{t('Create Free Account')} &rarr;</a>
          <a href="/explore" className="cta-sec">{t('Explore Temples')}</a>
        </div>
      </div>

      <footer className="footer">
        <img src="/dd-logo-clean.png" alt="DivyaDarshanam" style={{height:56,width:'auto',margin:'0 auto 12px',display:'block'}} />
        <p style={{fontWeight:700,color:'#8B1A1A',fontSize:16,marginBottom:4}}>DivyaDarshanam</p>
        <p>&copy; 2026 DivyaDarshanam &middot; {t('Built with 🙏 for pilgrims across India')}</p>
        <div className="footer-links">
          <a href="/features">{t('All Features')}</a>
          <a href="/about">{t('About Us')}</a>
          <a href="/team">{t('Our Team')}</a>
          <a href="/stories">{t('Pilgrim Stories')}</a>
          <a href="/contact">{t('Contact Us')}</a>
          <a href="/volunteer">{t('Be a Volunteer')}</a>
        </div>
        <hr className="footer-hr" />
        <p style={{fontSize:12,marginBottom:10,letterSpacing:'.06em',textTransform:'uppercase',fontWeight:600,color:'#A89B8C'}}>{t('Conceptualized & Developed by')}</p>
        <a href="https://dynaimers.com" target="_blank" rel="noopener noreferrer" style={{display:'inline-block',marginBottom:16}}>
          <img src="/dynaimers-logo.jpg" alt="Dynaimers Consulting" style={{height:32,width:'auto',display:'block'}} />
        </a>
        <div className="footer-nav">
          <a href="/explore">{t('Explore')}</a>
          <a href="/manifest">{t('Manifest')}</a>
          <a href="/plan">{t('Plan Yatra')}</a>
          <a href="/auth/signin">{t('Sign In')}</a>
        </div>
      </footer>
    </>
  )
}
