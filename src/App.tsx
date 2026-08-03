import { useState, useEffect, useRef, createContext, useContext } from 'react'

/* ── Theme context ───────────────────────────────────────────── */
type Theme = 'light' | 'dark'
const ThemeCtx = createContext<Theme>('light')
const useTheme = () => useContext(ThemeCtx)

/* Light and dark token maps */
const T = {
  light: {
    pageBg:      '#ffffff',
    heroBg:      'linear-gradient(160deg, #f8f8ff 0%, #eff0ff 40%, #f5f3ff 100%)',
    altBg:       '#fafbff',
    sectionBg2:  'linear-gradient(160deg, #f8f8ff 0%, #eff0ff 100%)',
    cardBg:      '#ffffff',
    cardBorder:  '#f1f5f9',
    cardBorderHov: 'rgba(99,102,241,0.25)',
    text:        '#0f172a',
    textSub:     '#64748b',
    textMuted:   '#94a3b8',
    navBg:       'rgba(255,255,255,0.97)',
    navBorder:   'rgba(99,102,241,0.08)',
    navShadow:   '0 1px 24px rgba(99,102,241,0.1)',
    footerBg:    '#0f172a',
    footerText:  '#64748b',
    footerMuted: '#334155',
    chipBg:      '#eff0ff',
    chipColor:   '#6366f1',
    chipBorder:  '#c7d2fe',
    filterActive:'linear-gradient(135deg,#6366f1,#a855f7)',
    filterBg:    '#f1f5f9',
    filterColor: '#64748b',
    featureBg:   '#fafbff',
    featureBorder:'#f1f5f9',
    marqueeText: '#cbd5e1',
    marqueeBg:   '#ffffff',
    marqueeBorder:'#f1f5f9',
    inputBg:     'rgba(255,255,255,0.15)',
    inputBorder: 'rgba(255,255,255,0.3)',
    statsSection:'linear-gradient(135deg, #6366f1 0%, #7c3aed 50%, #a855f7 100%)',
    testimonialBg:'#ffffff',
    testimonialBorder:'#e0e7ff',
    signinBorder:'#c7d2fe',
    signinColor: '#6366f1',
    signinBg:    'transparent',
    blob1: 'rgba(199,210,254,0.45)',
    blob2: 'rgba(221,214,254,0.3)',
    toggleBg:    '#eff0ff',
    toggleBorder:'#c7d2fe',
    toggleColor: '#6366f1',
    oldPrice:    '#cbd5e1',
    reviewColor: '#94a3b8',
    quoteStyle:  '#475569',
    progressTrack:'#eff0ff',
    heroCardBg:  '#ffffff',
    heroCardBorder:'#f1f5f9',
    socialBg:    'rgba(255,255,255,0.07)',
    socialColor: '#94a3b8',
    socialBorder:'rgba(255,255,255,0.08)',
  },
  dark: {
    pageBg:      '#0d0d1a',
    heroBg:      'linear-gradient(160deg, #0d0d1a 0%, #12122e 40%, #0f0f28 100%)',
    altBg:       '#11112a',
    sectionBg2:  'linear-gradient(160deg, #0d0d1a 0%, #12122e 100%)',
    cardBg:      '#141430',
    cardBorder:  'rgba(99,102,241,0.15)',
    cardBorderHov: 'rgba(99,102,241,0.45)',
    text:        '#f0f0ff',
    textSub:     '#9090c0',
    textMuted:   '#6060a0',
    navBg:       'rgba(13,13,26,0.95)',
    navBorder:   'rgba(99,102,241,0.15)',
    navShadow:   '0 1px 24px rgba(0,0,0,0.4)',
    footerBg:    '#08081a',
    footerText:  '#4a4a80',
    footerMuted: '#2a2a50',
    chipBg:      'rgba(99,102,241,0.15)',
    chipColor:   '#a5b4fc',
    chipBorder:  'rgba(99,102,241,0.3)',
    filterActive:'linear-gradient(135deg,#6366f1,#a855f7)',
    filterBg:    'rgba(99,102,241,0.12)',
    filterColor: '#a5b4fc',
    featureBg:   '#12122a',
    featureBorder:'rgba(99,102,241,0.15)',
    marqueeText: '#3a3a6a',
    marqueeBg:   '#0d0d1a',
    marqueeBorder:'rgba(99,102,241,0.12)',
    inputBg:     'rgba(255,255,255,0.07)',
    inputBorder: 'rgba(255,255,255,0.15)',
    statsSection:'linear-gradient(135deg, #3730a3 0%, #5b21b6 50%, #6d28d9 100%)',
    testimonialBg:'#141430',
    testimonialBorder:'rgba(99,102,241,0.2)',
    signinBorder:'rgba(99,102,241,0.3)',
    signinColor: '#a5b4fc',
    signinBg:    'rgba(99,102,241,0.08)',
    blob1: 'rgba(99,102,241,0.12)',
    blob2: 'rgba(109,40,217,0.1)',
    toggleBg:    'rgba(99,102,241,0.15)',
    toggleBorder:'rgba(99,102,241,0.35)',
    toggleColor: '#a5b4fc',
    oldPrice:    '#3a3a6a',
    reviewColor: '#4a4a80',
    quoteStyle:  '#9090c0',
    progressTrack:'rgba(99,102,241,0.15)',
    heroCardBg:  'rgba(20,20,48,0.9)',
    heroCardBorder:'rgba(99,102,241,0.2)',
    socialBg:    'rgba(255,255,255,0.05)',
    socialColor: '#5a5a90',
    socialBorder:'rgba(255,255,255,0.06)',
  },
}

/* ── Scroll-reveal hook ──────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target as HTMLElement
          const delay = el.dataset.delay ? parseFloat(el.dataset.delay) * 1000 : 0
          setTimeout(() => el.classList.add('visible'), delay)
        }
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale')
      .forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

/* ── Animated counter ─────────────────────────────────────────── */
function Counter({ end, suffix = '', duration = 1800 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)
  useEffect(() => {
    started.current = false
    setCount(0)
  }, [end])
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const t0 = performance.now()
        const step = (now: number) => {
          const p = Math.min((now - t0) / duration, 1)
          setCount(Math.floor((1 - Math.pow(1 - p, 3)) * end))
          if (p < 1) requestAnimationFrame(step)
          else setCount(end)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end, duration])
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

/* ── Theme Toggle Button ─────────────────────────────────────── */
function ThemeToggle({ theme, toggle }: { theme: Theme; toggle: () => void }) {
  const tk = T[theme]
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative flex items-center transition-all duration-300"
      style={{
        width: 56, height: 30, borderRadius: 999,
        background: theme === 'dark'
          ? 'linear-gradient(135deg,#6366f1,#a855f7)'
          : '#e2e8f0',
        border: `1.5px solid ${tk.chipBorder}`,
        cursor: 'pointer',
        boxShadow: theme === 'dark' ? '0 0 16px rgba(99,102,241,0.4)' : 'none',
      }}>
      {/* Track icons */}
      <span className="absolute left-2 text-xs" style={{ opacity: theme === 'light' ? 0 : 1, transition: 'opacity 0.3s' }}>🌙</span>
      <span className="absolute right-2 text-xs" style={{ opacity: theme === 'light' ? 1 : 0, transition: 'opacity 0.3s' }}>☀️</span>
      {/* Thumb */}
      <div className="absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          left: theme === 'dark' ? 'calc(100% - 26px)' : '2px',
          background: '#ffffff',
          boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
        }} />
    </button>
  )
}

/* ── Data ─────────────────────────────────────────────────────── */
const courses = [
  { id:1, badge:'Bestseller', badgeBg:'#ff6b35', category:'Development', title:'Complete React & Next.js Developer Bootcamp', instructor:'James Wilson', avatar:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&auto=format', rating:4.9, reviews:'12.4k', students:'38,200', hours:'52', level:'Beginner', price:89, oldPrice:199, image:'https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?w=560&h=320&fit=crop&auto=format', accent:'#6366f1' },
  { id:2, badge:'Hot & New', badgeBg:'#f59e0b', category:'AI & Data', title:'Machine Learning A–Z: AI, Python & R in Practice', instructor:'Dr. Priya Nair', avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&auto=format', rating:4.8, reviews:'9.8k', students:'29,500', hours:'44', level:'Intermediate', price:94, oldPrice:219, image:'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=560&h=320&fit=crop&auto=format', accent:'#10b981' },
  { id:3, badge:'Top Rated', badgeBg:'#8b5cf6', category:'Design', title:'UI/UX Design Masterclass: Figma to Prototype', instructor:'Sofia Chen', avatar:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&auto=format', rating:4.9, reviews:'8.1k', students:'24,700', hours:'36', level:'All Levels', price:74, oldPrice:179, image:'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=560&h=320&fit=crop&auto=format', accent:'#f59e0b' },
  { id:4, badge:'New', badgeBg:'#06b6d4', category:'Business', title:'Digital Marketing Complete Course 2026', instructor:'Marcus Lee', avatar:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&auto=format', rating:4.7, reviews:'6.2k', students:'19,300', hours:'28', level:'Beginner', price:64, oldPrice:149, image:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=560&h=320&fit=crop&auto=format', accent:'#06b6d4' },
]

const testimonials = [
  { name:'Aisha Patel', role:'Frontend Engineer @ Vercel', avatar:'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=64&h=64&fit=crop&auto=format', quote:"Edufy's React bootcamp completely transformed my career. I went from a marketing job to a $110k engineering role in 9 months. The projects were indistinguishable from real work.", stars:5, course:'React & Next.js Bootcamp' },
  { name:'Carlos Mendoza', role:'ML Engineer @ Meta', avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&auto=format', quote:"The ML course is genuinely the best online resource I've found. The instructors update content monthly and the community is incredibly active. Worth every penny.", stars:5, course:'Machine Learning A–Z' },
  { name:'Yuki Tanaka', role:'Product Designer @ Figma', avatar:'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=64&h=64&fit=crop&auto=format', quote:"I landed my dream job at Figma after completing the UI/UX masterclass. The certificate carried weight in interviews — three different hiring managers mentioned it.", stars:5, course:'UI/UX Design Masterclass' },
]

const features = [
  { icon:'🎥', title:'HD Video Lessons', body:'Crystal-clear 1080p lectures with closed captions in 12 languages.', color:'#6366f1' },
  { icon:'💻', title:'Live Coding IDE', body:'Write and run code directly in your browser — zero setup required.', color:'#10b981' },
  { icon:'🏅', title:'Verified Certificates', body:'Employer-recognized credentials you can share on LinkedIn instantly.', color:'#f59e0b' },
  { icon:'🤝', title:'Mentor Support', body:'Get answers from industry professionals within 24 hours, guaranteed.', color:'#ef4444' },
  { icon:'📱', title:'Learn Anywhere', body:'Full iOS & Android apps with offline download for commutes.', color:'#8b5cf6' },
  { icon:'♾️', title:'Lifetime Access', body:'Pay once, own forever — including all future course updates.', color:'#06b6d4' },
]

const categories = [
  { label:'Development', icon:'⚡', count:148, color:'#6366f1', bg_light:'#eff0ff', bg_dark:'rgba(99,102,241,0.12)' },
  { label:'Design', icon:'🎨', count:94, color:'#f59e0b', bg_light:'#fffbeb', bg_dark:'rgba(245,158,11,0.1)' },
  { label:'AI & Data', icon:'🤖', count:67, color:'#10b981', bg_light:'#ecfdf5', bg_dark:'rgba(16,185,129,0.1)' },
  { label:'Business', icon:'📈', count:112, color:'#ef4444', bg_light:'#fef2f2', bg_dark:'rgba(239,68,68,0.1)' },
  { label:'Marketing', icon:'📣', count:58, color:'#8b5cf6', bg_light:'#f5f3ff', bg_dark:'rgba(139,92,246,0.1)' },
  { label:'Photography', icon:'📸', count:41, color:'#06b6d4', bg_light:'#ecfeff', bg_dark:'rgba(6,182,212,0.1)' },
]

const brands = ['Google','Microsoft','Amazon','Stripe','Airbnb','Netflix','Spotify','Figma','Notion','Adobe']

/* ── App ─────────────────────────────────────────────────────── */
export default function App() {
  const [theme, setTheme] = useState<Theme>('light')
  const tk = T[theme]
  useReveal()
  const [activeCat, setActiveCat] = useState('All')
  const [navScrolled, setNavScrolled] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  useEffect(() => {
    const fn = () => setNavScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  /* Re-run scroll reveal when theme changes */
  useEffect(() => {
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale')
      .forEach(el => el.classList.remove('visible'))
    setTimeout(() => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement
            const delay = el.dataset.delay ? parseFloat(el.dataset.delay) * 1000 : 0
            setTimeout(() => el.classList.add('visible'), delay)
            obs.unobserve(el)
          }
        })
      }, { threshold: 0.08 })
      document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale')
        .forEach(el => obs.observe(el))
    }, 50)
  }, [theme])

  const stars = (n: number) => '★'.repeat(n)

  return (
    <ThemeCtx.Provider value={theme}>
      <div style={{ background: tk.pageBg, color: tk.text, transition: 'background 0.4s, color 0.3s', overflowX: 'hidden' }}>

        {/* ── NAV ──────────────────────────────────────────── */}
        <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
          style={{
            background: navScrolled ? tk.navBg : 'transparent',
            backdropFilter: navScrolled ? 'blur(14px)' : 'none',
            boxShadow: navScrolled ? tk.navShadow : 'none',
            borderBottom: navScrolled ? `1px solid ${tk.navBorder}` : 'none',
          }}>
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-white text-base"
                style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>E</div>
              <span className="font-black text-xl tracking-tight font-display" style={{ color: tk.text }}>
                Edu<span style={{ color: '#6366f1' }}>fy</span>
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-7">
              {['Explore','My Learning','Community','Blog','Pricing'].map(item => (
                <a key={item} href="#" className="text-sm font-medium transition-colors duration-200"
                  style={{ color: tk.textSub }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#6366f1')}
                  onMouseLeave={e => (e.currentTarget.style.color = tk.textSub)}>
                  {item}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle theme={theme} toggle={() => setTheme(t => t === 'light' ? 'dark' : 'light')} />
              <button className="hidden sm:block text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-200"
                style={{ color: tk.signinColor, border: `1.5px solid ${tk.signinBorder}`, background: tk.signinBg }}
                onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = tk.chipBg}
                onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = tk.signinBg}>
                Sign In
              </button>
              <button className="text-sm font-bold px-5 py-2.5 rounded-xl text-white transition-all duration-300"
                style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)', boxShadow: '0 4px 14px rgba(99,102,241,0.35)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 22px rgba(99,102,241,0.5)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = ''; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 14px rgba(99,102,241,0.35)' }}>
                Start Free
              </button>
            </div>
          </div>
        </nav>

        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="relative pt-28 pb-10 px-6 overflow-hidden" style={{ background: tk.heroBg }}>
          <div className="absolute top-0 right-0 w-[560px] h-[560px] rounded-full pointer-events-none"
            style={{ background: `radial-gradient(circle, ${tk.blob1} 0%, transparent 70%)`, transform: 'translate(30%,-30%)', opacity: 0.6 }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{ background: `radial-gradient(circle, ${tk.blob2} 0%, transparent 70%)`, transform: 'translate(-30%,30%)', opacity: 0.6 }} />

          {/* Floating shapes */}
          <div className="absolute top-32 left-[8%] w-12 h-12 rounded-2xl animate-float opacity-60"
            style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)', animationDelay:'0s', boxShadow:'0 8px 24px rgba(99,102,241,0.35)' }} />
          <div className="absolute top-48 right-[10%] w-8 h-8 rounded-full animate-float opacity-50"
            style={{ background:'#fbbf24', animationDelay:'1.2s', boxShadow:'0 4px 16px rgba(251,191,36,0.4)' }} />
          <div className="absolute bottom-20 left-[14%] w-6 h-6 rounded-xl animate-float opacity-60"
            style={{ background:'#10b981', animationDelay:'0.6s' }} />
          <div className="absolute bottom-32 right-[8%] w-10 h-10 rounded-2xl animate-float-slow opacity-40"
            style={{ background:'#ef4444', animationDelay:'2s' }} />

          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                  style={{ background: tk.chipBg, color: tk.chipColor, border: `1.5px solid ${tk.chipBorder}` }}>
                  <span className="animate-wave inline-block">👋</span>
                  &nbsp;Over 2.4 Million Students Learning Now
                </div>

                <h1 className="animate-fade-up delay-100 font-display font-black mb-6 leading-tight"
                  style={{ fontSize:'clamp(2.6rem,5.5vw,4.2rem)', letterSpacing:'-0.03em', color: tk.text }}>
                  Unlock Your
                  <span className="relative inline-block mx-3">
                    <span style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                      Potential
                    </span>
                    <svg className="absolute -bottom-1 left-0 w-full" height="8" viewBox="0 0 200 8">
                      <path d="M0 6 Q50 1 100 5 Q150 9 200 4" stroke="#6366f1" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5"/>
                    </svg>
                  </span>
                  <br />With Expert Courses
                </h1>

                <p className="animate-fade-up delay-200 text-lg mb-8 leading-relaxed" style={{ color: tk.textSub }}>
                  Master in-demand skills with 500+ project-based courses taught by industry professionals. Get certified and land the career you deserve.
                </p>

                <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-4 mb-10">
                  <button className="font-display font-bold px-8 py-4 rounded-2xl text-white text-base transition-all duration-300"
                    style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)', boxShadow:'0 8px 28px rgba(99,102,241,0.38)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform='translateY(-2px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow='0 14px 36px rgba(99,102,241,0.5)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform=''; (e.currentTarget as HTMLButtonElement).style.boxShadow='0 8px 28px rgba(99,102,241,0.38)' }}>
                    Explore Courses →
                  </button>
                  <button className="flex items-center gap-3 font-display font-semibold px-6 py-4 rounded-2xl text-base transition-all duration-200"
                    style={{ background: tk.cardBg, color: tk.text, boxShadow:'0 2px 16px rgba(0,0,0,0.08)', border:`1.5px solid ${tk.cardBorder}` }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor='#c7d2fe'; (e.currentTarget as HTMLButtonElement).style.boxShadow='0 4px 20px rgba(99,102,241,0.18)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor=tk.cardBorder; (e.currentTarget as HTMLButtonElement).style.boxShadow='0 2px 16px rgba(0,0,0,0.08)' }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center animate-pulse-ring"
                      style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)' }}>
                      <span className="text-white text-sm ml-0.5">▶</span>
                    </div>
                    Watch Preview
                  </button>
                </div>

                <div className="animate-fade-up delay-400 flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {['photo-1507003211169-0a1dd7228f2d','photo-1531746020798-e6953c6e8e04','photo-1472099645785-5658abf4ff4e','photo-1438761681033-6461ffad8d80'].map((id,i) => (
                      <img key={i} src={`https://images.unsplash.com/${id}?w=40&h=40&fit=crop&auto=format`}
                        alt="student" className="w-10 h-10 rounded-full object-cover"
                        style={{ border: `2px solid ${tk.pageBg}` }} />
                    ))}
                  </div>
                  <div>
                    <div className="font-bold text-sm" style={{ color: tk.text }}>2.4M+ Happy Students</div>
                    <div className="text-xs flex items-center gap-1" style={{ color:'#f59e0b' }}>
                      ★★★★★ <span style={{ color: tk.textMuted, marginLeft:4 }}>4.9 / 5.0</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hero visual */}
              <div className="relative animate-fade-in delay-300 hidden lg:block" style={{ minHeight:500 }}>
                <div className="rounded-3xl overflow-hidden animate-tilt"
                  style={{ boxShadow:`0 32px 80px rgba(99,102,241,${theme==='dark'?'0.25':'0.18'})`, border:`1px solid ${tk.cardBorder}` }}>
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&h=480&fit=crop&auto=format"
                    alt="Students learning" className="w-full object-cover" style={{ height:380, filter: theme==='dark' ? 'brightness(0.75)' : 'none' }} />
                  <div className="absolute inset-0 rounded-3xl" style={{ background:`linear-gradient(160deg, transparent 60%, rgba(99,102,241,${theme==='dark'?'0.2':'0.1'}))` }} />
                </div>

                <div className="absolute -left-10 top-16 px-5 py-4 rounded-2xl animate-float"
                  style={{ background: tk.heroCardBg, backdropFilter:'blur(12px)', boxShadow:'0 16px 48px rgba(0,0,0,0.14)', border:`1px solid ${tk.heroCardBorder}`, minWidth:210, animationDelay:'0.4s' }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: tk.textSub }}>Your Daily Goal</div>
                  <div className="font-bold text-sm mb-3" style={{ color: tk.text }}>Web Dev Fundamentals</div>
                  <div className="w-full h-2 rounded-full mb-1" style={{ background: tk.progressTrack }}>
                    <div className="h-full rounded-full" style={{ width:'72%', background:'linear-gradient(90deg,#6366f1,#a855f7)' }} />
                  </div>
                  <div className="text-xs" style={{ color:'#6366f1' }}>72% Complete · 3 lessons left</div>
                </div>

                <div className="absolute -right-6 bottom-20 px-5 py-4 rounded-2xl animate-float"
                  style={{ background: tk.heroCardBg, backdropFilter:'blur(12px)', boxShadow:'0 16px 48px rgba(0,0,0,0.14)', border:`1px solid ${tk.heroCardBorder}`, animationDelay:'1.8s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: theme==='dark' ? 'rgba(245,158,11,0.15)' : '#fffbeb' }}>🏆</div>
                    <div>
                      <div className="font-bold text-sm" style={{ color: tk.text }}>Certificate Earned!</div>
                      <div className="text-xs" style={{ color: tk.textSub }}>Python for Data Science</div>
                    </div>
                  </div>
                </div>

                <div className="absolute right-4 top-8 px-4 py-3 rounded-2xl animate-float"
                  style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)', boxShadow:'0 12px 32px rgba(99,102,241,0.45)', animationDelay:'1s' }}>
                  <div className="text-xs text-indigo-200 mb-1">Enrolling right now</div>
                  <div className="font-black text-white text-lg">+247 <span className="font-medium text-sm text-indigo-200">today</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── BRANDS MARQUEE ───────────────────────────────── */}
        <section className="py-10 overflow-hidden transition-colors duration-300"
          style={{ background: tk.marqueeBg, borderTop:`1px solid ${tk.marqueeBorder}`, borderBottom:`1px solid ${tk.marqueeBorder}` }}>
          <p className="text-center text-xs uppercase font-semibold tracking-widest mb-6" style={{ color: tk.textMuted }}>
            Trusted by professionals from
          </p>
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap" style={{ gap:'4rem' }}>
              {[...brands,...brands].map((b,i) => (
                <span key={i} className="font-black uppercase tracking-wider flex-shrink-0 text-base"
                  style={{ color: tk.marqueeText }}>
                  {b}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── CATEGORIES ───────────────────────────────────── */}
        <section className="py-20 px-6 transition-colors duration-300" style={{ background: tk.altBg }}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <p className="reveal text-xs uppercase font-semibold tracking-widest mb-3" style={{ color:'#6366f1' }}>Browse Topics</p>
              <h2 className="reveal delay-100 font-display font-black text-4xl md:text-5xl" style={{ letterSpacing:'-0.02em', color: tk.text }}>
                Find Your Passion
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((cat, i) => (
                <button key={cat.label}
                  className="reveal reveal-scale shine-card p-5 rounded-2xl text-center transition-all duration-300"
                  data-delay={i * 0.07}
                  style={{ background: theme==='dark' ? cat.bg_dark : cat.bg_light, border:`1.5px solid ${cat.color}20` }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform='translateY(-6px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow=`0 16px 40px ${cat.color}25`; (e.currentTarget as HTMLButtonElement).style.borderColor=`${cat.color}60` }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform=''; (e.currentTarget as HTMLButtonElement).style.boxShadow=''; (e.currentTarget as HTMLButtonElement).style.borderColor=`${cat.color}20` }}>
                  <div className="text-3xl mb-3">{cat.icon}</div>
                  <div className="font-display font-bold text-sm mb-1" style={{ color: tk.text }}>{cat.label}</div>
                  <div className="text-xs" style={{ color: cat.color }}>{cat.count} courses</div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── COURSES ──────────────────────────────────────── */}
        <section className="py-20 px-6 transition-colors duration-300" style={{ background: tk.pageBg }}>
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="reveal text-xs uppercase font-semibold tracking-widest mb-3" style={{ color:'#6366f1' }}>Top Picks</p>
                <h2 className="reveal delay-100 font-display font-black text-4xl md:text-5xl" style={{ letterSpacing:'-0.02em', color: tk.text }}>
                  Featured Courses
                </h2>
              </div>
              <div className="reveal flex gap-2 flex-wrap">
                {['All','Development','Design','AI & Data','Business'].map(c => (
                  <button key={c} onClick={() => setActiveCat(c)}
                    className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
                    style={activeCat===c
                      ? { background:'linear-gradient(135deg,#6366f1,#a855f7)', color:'#fff', boxShadow:'0 4px 12px rgba(99,102,241,0.35)' }
                      : { background: tk.filterBg, color: tk.filterColor }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {courses.map((course, i) => (
                <div key={course.id}
                  className="reveal shine-card rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
                  data-delay={i * 0.1}
                  style={{ background: tk.cardBg, border:`1.5px solid ${tk.cardBorder}`, boxShadow:`0 2px 12px rgba(0,0,0,${theme==='dark'?'0.2':'0.06'})` }}
                  onMouseEnter={e => { setHoveredCard(course.id); (e.currentTarget as HTMLDivElement).style.transform='translateY(-8px)'; (e.currentTarget as HTMLDivElement).style.boxShadow=`0 24px 60px rgba(0,0,0,${theme==='dark'?'0.4':'0.12'})`; (e.currentTarget as HTMLDivElement).style.borderColor=`${course.accent}50` }}
                  onMouseLeave={e => { setHoveredCard(null); (e.currentTarget as HTMLDivElement).style.transform=''; (e.currentTarget as HTMLDivElement).style.boxShadow=`0 2px 12px rgba(0,0,0,${theme==='dark'?'0.2':'0.06'})`; (e.currentTarget as HTMLDivElement).style.borderColor=tk.cardBorder }}>
                  <div className="relative overflow-hidden" style={{ height:185 }}>
                    <img src={course.image} alt={course.title}
                      className="w-full h-full object-cover transition-transform duration-500"
                      style={{ transform: hoveredCard===course.id ? 'scale(1.07)' : 'scale(1)', filter: theme==='dark' ? 'brightness(0.8)' : 'none' }} />
                    <div className="absolute inset-0" style={{ background:'linear-gradient(to top, rgba(15,23,42,0.5) 0%, transparent 60%)' }} />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white"
                      style={{ background: course.badgeBg }}>{course.badge}</span>
                    <span className="absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-medium"
                      style={{ background:'rgba(255,255,255,0.9)', color:'#374151' }}>{course.level}</span>
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: course.accent }}>{course.category}</div>
                    <h3 className="font-display font-bold text-sm leading-snug mb-3" style={{ color: tk.text }}>{course.title}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <img src={course.avatar} alt={course.instructor} className="w-6 h-6 rounded-full object-cover" />
                      <span className="text-xs" style={{ color: tk.textSub }}>{course.instructor}</span>
                    </div>
                    <div className="flex items-center gap-1 mb-1">
                      <span className="font-bold text-sm" style={{ color:'#f59e0b' }}>{course.rating}</span>
                      <span className="text-xs" style={{ color:'#fbbf24' }}>★★★★★</span>
                      <span className="text-xs ml-1" style={{ color: tk.reviewColor }}>({course.reviews})</span>
                    </div>
                    <div className="flex items-center gap-3 mb-4 text-xs" style={{ color: tk.textMuted }}>
                      <span>⏱ {course.hours}h</span>
                      <span>👥 {course.students}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-black text-xl" style={{ color: tk.text }}>${course.price}</span>
                        <span className="text-sm line-through ml-2" style={{ color: tk.oldPrice }}>${course.oldPrice}</span>
                      </div>
                      <button className="text-sm font-bold px-4 py-2 rounded-xl text-white transition-all duration-200"
                        style={{ background:`linear-gradient(135deg,${course.accent},${course.accent}cc)`, boxShadow:`0 4px 12px ${course.accent}40` }}
                        onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.boxShadow=`0 8px 20px ${course.accent}55`}
                        onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.boxShadow=`0 4px 12px ${course.accent}40`}>
                        Enroll
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button className="reveal font-display font-semibold px-8 py-4 rounded-2xl text-base transition-all duration-200"
                style={{ border:`1.5px solid ${tk.chipBorder}`, color: tk.chipColor, background: tk.chipBg }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background='#6366f1'; (e.currentTarget as HTMLButtonElement).style.color='#fff'; (e.currentTarget as HTMLButtonElement).style.borderColor='#6366f1' }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background=tk.chipBg; (e.currentTarget as HTMLButtonElement).style.color=tk.chipColor; (e.currentTarget as HTMLButtonElement).style.borderColor=tk.chipBorder }}>
                View All 500+ Courses →
              </button>
            </div>
          </div>
        </section>

        {/* ── STATS ────────────────────────────────────────── */}
        <section className="py-20 px-6" style={{ background: tk.statsSection }}>
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { end:2400000, suffix:'+', label:'Students Enrolled', icon:'🎓' },
                { end:500, suffix:'+', label:'Expert Courses', icon:'📚' },
                { end:98, suffix:'%', label:'Satisfaction Rate', icon:'⭐' },
                { end:120, suffix:'+', label:'Countries', icon:'🌍' },
              ].map((s,i) => (
                <div key={s.label} className="reveal text-center" data-delay={i*0.1}>
                  <div className="text-4xl mb-3">{s.icon}</div>
                  <div className="font-display font-black text-4xl md:text-5xl text-white mb-1" style={{ letterSpacing:'-0.03em' }}>
                    <Counter end={s.end} suffix={s.suffix} />
                  </div>
                  <div className="text-sm text-indigo-200 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURES ─────────────────────────────────────── */}
        <section className="py-20 px-6 transition-colors duration-300" style={{ background: tk.pageBg }}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <p className="reveal text-xs uppercase font-semibold tracking-widest mb-3" style={{ color:'#6366f1' }}>Why Edufy</p>
              <h2 className="reveal delay-100 font-display font-black text-4xl md:text-5xl" style={{ letterSpacing:'-0.02em', color: tk.text }}>
                Everything You Need<br />
                <span style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                  to Succeed
                </span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f,i) => (
                <div key={f.title}
                  className="reveal p-7 rounded-2xl transition-all duration-300 group"
                  data-delay={i*0.08}
                  style={{ background: tk.featureBg, border:`1.5px solid ${tk.featureBorder}` }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor=`${f.color}40`; (e.currentTarget as HTMLDivElement).style.background=tk.cardBg; (e.currentTarget as HTMLDivElement).style.boxShadow=`0 16px 48px ${f.color}15`; (e.currentTarget as HTMLDivElement).style.transform='translateY(-4px)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor=tk.featureBorder; (e.currentTarget as HTMLDivElement).style.background=tk.featureBg; (e.currentTarget as HTMLDivElement).style.boxShadow=''; (e.currentTarget as HTMLDivElement).style.transform='' }}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{ background:`${f.color}${theme==='dark'?'22':'15'}` }}>
                    {f.icon}
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2" style={{ color: tk.text }}>{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: tk.textSub }}>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────── */}
        <section className="py-20 px-6 transition-colors duration-300" style={{ background: tk.sectionBg2 }}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <p className="reveal text-xs uppercase font-semibold tracking-widest mb-3" style={{ color:'#6366f1' }}>Student Stories</p>
              <h2 className="reveal delay-100 font-display font-black text-4xl md:text-5xl" style={{ letterSpacing:'-0.02em', color: tk.text }}>
                Real Results, Real People
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t,i) => (
                <div key={t.name}
                  className="reveal p-8 rounded-3xl transition-all duration-300"
                  data-delay={i*0.12}
                  style={{ background: tk.testimonialBg, border:`1.5px solid ${tk.testimonialBorder}`, boxShadow:`0 4px 24px rgba(99,102,241,${theme==='dark'?'0.12':'0.07'})` }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform='translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow=`0 20px 60px rgba(99,102,241,${theme==='dark'?'0.2':'0.14'})` }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform=''; (e.currentTarget as HTMLDivElement).style.boxShadow=`0 4px 24px rgba(99,102,241,${theme==='dark'?'0.12':'0.07'})` }}>
                  <div className="flex gap-1 mb-4 text-lg" style={{ color:'#fbbf24' }}>{stars(t.stars)}</div>
                  <p className="text-sm leading-relaxed mb-6 italic" style={{ color: tk.quoteStyle }}>"{t.quote}"</p>
                  <div className="flex items-center gap-3 mb-3">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover"
                      style={{ border:`2px solid ${tk.chipBorder}` }} />
                    <div>
                      <div className="font-bold text-sm" style={{ color: tk.text }}>{t.name}</div>
                      <div className="text-xs" style={{ color: tk.textMuted }}>{t.role}</div>
                    </div>
                  </div>
                  <div className="text-xs px-3 py-1 rounded-full inline-block font-medium"
                    style={{ background: tk.chipBg, color: tk.chipColor }}>
                    {t.course}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────────────────── */}
        <section className="py-20 px-6 transition-colors duration-300" style={{ background: tk.pageBg }}>
          <div className="max-w-4xl mx-auto reveal-scale">
            <div className="relative rounded-3xl p-14 text-center overflow-hidden"
              style={{ background:'linear-gradient(135deg,#6366f1 0%,#7c3aed 50%,#a855f7 100%)', boxShadow:'0 32px 80px rgba(99,102,241,0.35)' }}>
              <div className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none opacity-20"
                style={{ background:'radial-gradient(circle, #fff 0%, transparent 70%)', transform:'translate(30%,-30%)' }} />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full pointer-events-none opacity-15"
                style={{ background:'radial-gradient(circle, #c7d2fe 0%, transparent 70%)', transform:'translate(-30%,30%)' }} />
              <div className="relative z-10">
                <div className="text-5xl mb-5 animate-wave inline-block">🚀</div>
                <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4" style={{ letterSpacing:'-0.03em' }}>
                  Start Learning Today
                </h2>
                <p className="text-lg text-indigo-100 mb-10 max-w-xl mx-auto">
                  Join 2.4 million students. First 7 days completely free — no credit card needed.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                  <input type="email" placeholder="Your email address"
                    className="flex-1 px-5 py-4 rounded-2xl text-sm outline-none text-white placeholder-indigo-300"
                    style={{ background: tk.inputBg, border:`1.5px solid ${tk.inputBorder}` }} />
                  <button className="font-display font-bold px-7 py-4 rounded-2xl text-base transition-all duration-200 whitespace-nowrap"
                    style={{ background:'#fff', color:'#6366f1', boxShadow:'0 4px 16px rgba(0,0,0,0.15)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform='translateY(-2px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow='0 8px 24px rgba(0,0,0,0.2)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform=''; (e.currentTarget as HTMLButtonElement).style.boxShadow='0 4px 16px rgba(0,0,0,0.15)' }}>
                    Get Started Free →
                  </button>
                </div>
                <p className="text-xs text-indigo-200 mt-4">✓ Free for 7 days &nbsp; ✓ Cancel anytime &nbsp; ✓ Instant access</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER ───────────────────────────────────────── */}
        <footer className="py-14 px-6 transition-colors duration-300" style={{ background: tk.footerBg }}>
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-5 gap-10 mb-12">
              <div className="md:col-span-2">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-white"
                    style={{ background:'linear-gradient(135deg,#6366f1,#a855f7)' }}>E</div>
                  <span className="font-display font-black text-xl text-white">Edu<span style={{ color:'#a78bfa' }}>fy</span></span>
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: tk.footerText }}>
                  The most loved platform for learning tech, design, and business skills. Built for the next generation of creators.
                </p>
                <div className="flex gap-3">
                  {['𝕏','in','f','▶'].map(icon => (
                    <button key={icon} className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-200"
                      style={{ background: tk.socialBg, color: tk.socialColor, border:`1px solid ${tk.socialBorder}` }}
                      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background='rgba(99,102,241,0.25)'; (e.currentTarget as HTMLButtonElement).style.color='#a78bfa' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background=tk.socialBg; (e.currentTarget as HTMLButtonElement).style.color=tk.socialColor }}>
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
              {[
                { heading:'Platform', items:['Browse Courses','Learning Paths','Certifications','Live Events'] },
                { heading:'Company', items:['About Us','Careers','Press','Blog'] },
                { heading:'Support', items:['Help Center','Contact','Privacy','Terms'] },
              ].map(col => (
                <div key={col.heading}>
                  <div className="font-bold text-sm mb-4 text-white">{col.heading}</div>
                  {col.items.map(item => (
                    <a key={item} href="#" className="block text-sm mb-3 transition-colors duration-200"
                      style={{ color: tk.footerText }}
                      onMouseEnter={e => (e.currentTarget.style.color='#a78bfa')}
                      onMouseLeave={e => (e.currentTarget.style.color=tk.footerText)}>
                      {item}
                    </a>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8"
              style={{ borderTop:`1px solid ${tk.footerMuted}30` }}>
              <p className="text-sm" style={{ color: tk.footerMuted }}>© 2026 Edufy Inc. All rights reserved.</p>
              <p className="text-sm" style={{ color: tk.footerMuted }}>Made with ❤️ for curious minds everywhere</p>
            </div>
          </div>
        </footer>

      </div>
    </ThemeCtx.Provider>
  )
}
