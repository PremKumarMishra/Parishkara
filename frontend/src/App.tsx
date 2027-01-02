import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import './App.css'

type IconName = 'leaf' | 'arrow' | 'report' | 'spark' | 'building' | 'pin' | 'check' | 'shield' | 'mail' | 'lock' | 'user' | 'menu' | 'close'
type AuthMode = 'login' | 'register'
const currentYear = new Date().getFullYear()

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    leaf: <><path d="M20.8 3.2C12.5 2.5 5.2 5.1 4.1 11.4c-.7 4.3 2.1 7.2 5.8 6.8 6.4-.7 9.2-8.2 10.9-15Z" /><path d="M3 21c3.1-5.2 7.4-8.8 13.3-11.6" /></>,
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    report: <><path d="M7 3.8h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1Z" /><path d="M14 4v5h5M9 13h6M9 17h6" /></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z" /><path d="m19 14 .9 2.1L22 17l-2.1.8L19 20l-.8-2.2L16 17l2.2-.9L19 14Z" /></>,
    building: <><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5" /><path d="M9 9h.01M15 9h.01M9 12h.01M15 12h.01" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M5 21v-1a7 7 0 0 1 14 0v1" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand${light ? ' brand-light' : ''}`} href="#home" aria-label="Parishkara home">
      <span className="brand-mark"><Icon name="leaf" size={22} /></span>
      <span className="brand-name">parishkara<span className="brand-period">.</span><small>SMART CIVIC MANAGEMENT</small></span>
    </a>
  )
}

function Navbar({ authMode, onAuth }: { authMode: AuthMode; onAuth: (mode: AuthMode) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const updateActiveSection = () => {
      const about = document.getElementById('about')
      setActiveSection(about && about.getBoundingClientRect().top < window.innerHeight * 0.42 ? 'about' : 'home')
    }
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    updateActiveSection()
    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Brand />
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <div className={`nav-content${menuOpen ? ' nav-content-open' : ''}`}>
          <div className="nav-links">
            <a className={activeSection === 'home' ? 'nav-link nav-link-active' : 'nav-link'} href="#home" onClick={closeMenu}>Home</a>
            <a className={activeSection === 'about' ? 'nav-link nav-link-active' : 'nav-link'} href="#about" onClick={closeMenu}>About Us</a>
          </div>
          <div className="nav-actions">
            <button className={`nav-login${authMode === 'login' ? ' nav-auth-active' : ''}`} type="button" onClick={() => { onAuth('login'); closeMenu() }}>Login</button>
            <button className="button button-small" type="button" onClick={() => { onAuth('register'); closeMenu() }}>Sign In <Icon name="arrow" size={16} /></button>
          </div>
        </div>
      </nav>
    </header>
  )
}

function CityIllustration() {
  return (
    <div className="hero-art" aria-label="Illustration of a greener, cleaner city" role="img">
      <div className="art-sun" />
      <div className="art-label"><span className="status-dot" /> A clearer view of your city</div>
      <svg className="city-svg" viewBox="0 0 600 440" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M32 347c79-72 166-105 267-91 103 14 170-25 269-79v231H32v-61Z" fill="#E5F3E7" />
        <path d="M0 377c91-68 182-81 275-47 106 38 199 8 325-47v157H0V377Z" fill="#D1E9D6" />
        <path d="M101 248h79v128h-79z" fill="#D8E8D9" />
        <path d="M117 264h12v17h-12zm31 0h12v17h-12zm-31 32h12v17h-12zm31 0h12v17h-12zm-31 32h12v17h-12zm31 0h12v17h-12z" fill="#91B99A" />
        <path d="M190 196h94v180h-94z" fill="#F6F8F1" />
        <path d="M207 214h15v19h-15zm31 0h15v19h-15zm-31 34h15v19h-15zm31 0h15v19h-15zm-31 34h15v19h-15zm31 0h15v19h-15zm-31 34h15v19h-15zm31 0h15v19h-15z" fill="#82AD8A" />
        <path d="M289 226h104v150H289z" fill="#E6EFE5" />
        <path d="M305 243h17v19h-17zm32 0h17v19h-17zm32 0h17v19h-17zm-64 34h17v19h-17zm32 0h17v19h-17zm32 0h17v19h-17zm-64 34h17v19h-17zm32 0h17v19h-17zm32 0h17v19h-17z" fill="#99BE9D" />
        <path d="M403 192h88v184h-88z" fill="#D9E9DB" />
        <path d="M419 210h14v19h-14zm29 0h14v19h-14zm-29 34h14v19h-14zm29 0h14v19h-14zm-29 34h14v19h-14zm29 0h14v19h-14zm-29 34h14v19h-14zm29 0h14v19h-14z" fill="#80A989" />
        <path d="M63 370h453" stroke="#739C79" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 407h600" stroke="#B3D6B9" strokeWidth="2" />
        <path d="M60 371h28v21H60z" fill="#246B45" />
        <path d="M83 361h22v31H83z" fill="#347E53" />
        <path d="M69 351c0-14 10-24 20-24s20 10 20 24H69Z" fill="#74A87E" />
        <path d="M430 372h34v22h-34z" fill="#246B45" />
        <path d="M455 361h22v33h-22z" fill="#347E53" />
        <path d="M438 351c0-14 10-24 20-24s20 10 20 24h-40Z" fill="#74A87E" />
        <path d="M173 375c0-15 12-27 27-27s27 12 27 27v2h-54v-2Z" fill="#246B45" />
        <path d="M181 379h43v21h-43z" fill="#427F56" />
        <path d="M190 384h15v9h-15z" fill="#DFF0E2" />
        <path d="M206 384h12v9h-12z" fill="#DFF0E2" />
        <path d="M221 371h10v29h-10z" fill="#DFF0E2" />
        <path d="M231 375h18v25h-18z" fill="#2D7149" />
        <path d="M278 365c0-17 13-30 29-30s29 13 29 30" stroke="#64946D" strokeWidth="3" />
        <path d="M283 363c5-16 14-24 25-24s20 8 25 24" fill="#8BBA91" />
        <path d="M290 363c4-10 10-15 18-15s14 5 18 15" fill="#B6D7B8" />
        <path d="M288 363h39" stroke="#5C8C64" strokeWidth="2" />
        <path d="m360 172 10-17 10 17h-6v14h-8v-14h-6Z" fill="#77AB80" />
        <path d="m365 168 5-9 5 9" stroke="#E6F3E8" strokeWidth="1.5" />
        <path d="M527 299c0-13 10-23 23-23s23 10 23 23v76h-46v-76Z" fill="#8EB596" />
        <path d="M531 299c0-11 8-19 19-19s19 8 19 19" stroke="#6F9F78" strokeWidth="2" />
        <path d="M537 314h7m8 0h7m-22 14h7m8 0h7m-22 14h7m8 0h7" stroke="#E6F3E8" strokeWidth="2" strokeLinecap="round" />
        <path d="M502 357h44" stroke="#739C79" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className="art-note">
        <span className="art-note-icon"><Icon name="pin" size={17} /></span>
        <span><strong>City-wide perspective</strong><small>Better insight. Informed action.</small></span>
      </div>
      <div className="art-caption"><span className="caption-line" />CLEANER COMMUNITIES, TOGETHER</div>
    </div>
  )
}

function Hero({ onLogin }: { onLogin: () => void }) {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" />A smarter civic ecosystem</p>
        <h1>Building Cleaner Cities Through <span>Smarter Governance</span></h1>
        <p className="hero-description">Parishkara empowers city administration with intelligent waste monitoring, complaint verification, and AI-driven duplicate detection to create cleaner and healthier communities.</p>
        <div className="hero-actions">
          <a className="button" href="#overview">Explore Parishkara <Icon name="arrow" size={17} /></a>
          <button className="button button-outline" type="button" onClick={onLogin}><Icon name="shield" size={17} /> Administration login</button>
        </div>
        <div className="hero-trust"><span className="trust-icon"><Icon name="building" size={16} /></span><span>Designed for municipal teams and city administrators</span></div>
      </div>
      <CityIllustration />
    </section>
  )
}

const features = [
  { number: '01', icon: 'report' as const, title: 'Citizen reporting', description: 'Capture sanitation concerns with clear descriptions, location details, and supporting images.' },
  { number: '02', icon: 'spark' as const, title: 'AI-powered insights', description: 'Explore how machine learning can surface duplicate and related reports for review.' },
  { number: '03', icon: 'building' as const, title: 'Centralized administration', description: 'Give municipal teams a shared view to review, verify, prioritize, and monitor reported issues.' },
]

function Features() {
  return (
    <section className="section section-overview" id="overview">
      <div className="section-wrap">
        <div className="section-heading">
          <p className="eyebrow">One connected platform</p>
          <h2>A Smarter Approach to <span>Urban Cleanliness</span></h2>
          <p>Bringing community reports and administrative oversight together in one considered workflow.</p>
        </div>
        <div className="feature-grid reveal-on-scroll">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-card-top"><span className="feature-icon"><Icon name={feature.icon} size={22} /></span><span className="feature-number">{feature.number}</span></div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-rule" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const steps = [
  { number: '01', title: 'Issue reported', text: 'Citizens share a sanitation concern and its location.' },
  { number: '02', title: 'AI analysis', text: 'Reports can be assessed for text, image, and location similarities.' },
  { number: '03', title: 'Duplicate identification', text: 'Related reports are grouped or flagged for official verification.' },
  { number: '04', title: 'Administrative action', text: 'Municipal teams review the information and decide what to do next.' },
]

function HowItWorks() {
  return (
    <section className="section process-section" id="process">
      <div className="section-wrap">
        <div className="section-heading section-heading-left">
          <p className="eyebrow">From report to response</p>
          <h2>A clearer path from <span>concern to action.</span></h2>
          <p>A simple, transparent process designed to support thoughtful municipal review.</p>
        </div>
        <div className="process-grid reveal-on-scroll">
          {steps.map((step) => (
            <article className="process-step" key={step.number}>
              <div className="step-marker"><span>{step.number}</span><span className="step-connector" /></div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Intelligence() {
  const capabilities = [
    'Duplicate complaint identification',
    'Similarity analysis between reports',
    'Location-based issue grouping',
    'Intelligent complaint categorization',
    'Administrative decision support',
  ]

  return (
    <section className="intelligence-section">
      <div className="section-wrap intelligence-layout reveal-on-scroll">
        <div className="intelligence-copy">
          <p className="eyebrow">Thoughtful technology, human oversight</p>
          <h2>Intelligence Behind <span>Cleaner Cities</span></h2>
          <p>Parishkara is designed to explore how AI and machine learning can help teams make sense of incoming sanitation reports — while keeping verification and decisions with municipal officials.</p>
          <div className="capability-note"><Icon name="shield" size={19} /><span>Capabilities shown are platform objectives. Availability depends on future backend integration.</span></div>
        </div>
        <div className="capability-card">
          <div className="capability-card-head"><span className="capability-icon"><Icon name="spark" size={21} /></span><span>PLATFORM CAPABILITIES</span></div>
          <ul>{capabilities.map((item) => <li key={item}><span className="capability-check"><Icon name="check" size={14} /></span>{item}</li>)}</ul>
          <div className="capability-foot"><span className="status-dot" />Designed to assist, never replace, local expertise</div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-wrap about-layout reveal-on-scroll">
        <div className="about-heading">
          <p className="eyebrow">A civic initiative</p>
          <h2>About <span>Parishkara</span></h2>
          <span className="about-accent" />
        </div>
        <div className="about-content">
          <p className="about-description">Parishkara is a smart civic administration initiative focused on improving urban cleanliness through intelligent technology. By bringing complaint monitoring, AI-powered duplicate detection, and centralized administrative review together, Parishkara aims to help municipal authorities make informed decisions and respond more efficiently to sanitation challenges.</p>
          <div className="mission-card"><span className="mission-icon"><Icon name="leaf" size={21} /></span><div><span className="mission-label">OUR MISSION</span><p>To support transparent, efficient, and technology-driven urban sanitation management.</p></div></div>
        </div>
      </div>
    </section>
  )
}

function AuthSection({ mode, setMode }: { mode: AuthMode; setMode: (mode: AuthMode) => void }) {
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (mode === 'register') {
      const form = event.currentTarget
      const password = form.elements.namedItem('password') as HTMLInputElement | null
      const confirmation = form.elements.namedItem('confirm-password') as HTMLInputElement | null

      if (password?.value !== confirmation?.value) {
        setMessage('The passwords do not match. Please check both fields.')
        confirmation?.focus()
        return
      }
    }

    setMessage(mode === 'login'
      ? 'This is a frontend preview. Connect the authentication service to enable official access.'
      : 'The details look complete. Account registration will be available after backend integration.')
  }

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode)
    setMessage('')
  }

  return (
    <section className="auth-section" id="access">
      <div className="section-wrap auth-layout reveal-on-scroll">
        <div className="auth-intro">
          <p className="eyebrow">For municipal administration</p>
          <h2>A better way to support <span>cleaner communities.</span></h2>
          <p>Access is intended for authorized municipal teams. This interface is a visual prototype; account access and registration are not connected to a backend.</p>
          <div className="auth-assurance"><span><Icon name="shield" size={18} /></span><div><strong>Built with public trust in mind</strong><small>Authentication will require a secure service integration.</small></div></div>
        </div>
        <div className="auth-card">
          <div className="auth-card-head">
            <span className="auth-kicker">ADMINISTRATION PORTAL</span>
            <h3>{mode === 'login' ? 'Welcome back' : 'Request an account'}</h3>
            <p>{mode === 'login' ? 'Sign in to your municipal workspace.' : 'Share your official details to get started.'}</p>
          </div>
          <div className="auth-tabs" role="tablist" aria-label="Administration access">
            <button className={mode === 'login' ? 'auth-tab auth-tab-active' : 'auth-tab'} type="button" role="tab" aria-selected={mode === 'login'} onClick={() => switchMode('login')}>Login</button>
            <button className={mode === 'register' ? 'auth-tab auth-tab-active' : 'auth-tab'} type="button" role="tab" aria-selected={mode === 'register'} onClick={() => switchMode('register')}>Sign In</button>
          </div>
          <form className="auth-form" key={mode} onSubmit={handleSubmit}>
            {mode === 'register' && <div className="form-field"><label htmlFor="full-name">Full name</label><div className="input-wrap"><Icon name="user" size={17} /><input id="full-name" name="name" type="text" autoComplete="name" placeholder="Your full name" required /></div></div>}
            <div className="form-field"><label htmlFor="official-email">{mode === 'login' ? 'Official email or username' : 'Official email'}</label><div className="input-wrap"><Icon name="mail" size={17} /><input id="official-email" name="email" type={mode === 'login' ? 'text' : 'email'} autoComplete={mode === 'login' ? 'username' : 'email'} placeholder={mode === 'login' ? 'name@municipality.gov' : 'you@municipality.gov'} required /></div></div>
            {mode === 'register' && <>
              <div className="form-field"><label htmlFor="department">Department / municipal organization</label><div className="input-wrap"><Icon name="building" size={17} /><input id="department" name="department" type="text" autoComplete="organization" placeholder="Municipal organization" required /></div></div>
              <div className="form-field"><label htmlFor="designation">Designation</label><div className="input-wrap"><Icon name="user" size={17} /><input id="designation" name="designation" type="text" placeholder="Your official designation" required /></div></div>
            </>}
            <div className="form-field"><label htmlFor="password">Password</label><div className="input-wrap"><Icon name="lock" size={17} /><input id="password" name="password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder="Enter your password" required /></div></div>
            {mode === 'register' && <div className="form-field"><label htmlFor="confirm-password">Confirm password</label><div className="input-wrap"><Icon name="lock" size={17} /><input id="confirm-password" name="confirm-password" type="password" autoComplete="new-password" placeholder="Confirm your password" required /></div></div>}
            {mode === 'login' && <div className="form-options"><label className="remember-option"><input type="checkbox" name="remember" /> <span>Remember me</span></label><button type="button" className="text-button" onClick={() => setMessage('Password recovery is not available in this prototype.')}>Forgot password?</button></div>}
            <button className="button auth-submit" type="submit">{mode === 'login' ? 'Login to portal' : 'Submit registration'} <Icon name="arrow" size={17} /></button>
            <p className="auth-notice" role="status">Prototype only — no account information is sent or saved.</p>
            {message && <p className="form-message" role="status">{message}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer({ onAuth }: { onAuth: (mode: AuthMode) => void }) {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand"><Brand light /><p>Supporting cleaner cities through thoughtful civic technology and informed municipal action.</p></div>
        <div className="footer-links"><h3>Explore</h3><a href="#home">Home</a><a href="#overview">Platform overview</a><a href="#process">How it works</a><a href="#about">About us</a></div>
        <div className="footer-links"><h3>Administration</h3><a href="#access" onClick={() => onAuth('login')}>Official login</a><a href="#access" onClick={() => onAuth('register')}>Sign In</a><a href="mailto:info@parishkara.example">Contact: info@parishkara.example</a></div>
      </div>
      <div className="section-wrap footer-bottom"><span>© {currentYear} Parishkara. All rights reserved.</span><div><a href="#privacy">Privacy policy</a><a href="#terms">Terms &amp; conditions</a></div></div>
      <span className="sr-only" id="privacy">Privacy policy placeholder.</span>
      <span className="sr-only" id="terms">Terms and conditions placeholder.</span>
    </footer>
  )
}

function App() {
  const [authMode, setAuthMode] = useState<AuthMode>('login')

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal-on-scroll')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  function openAuth(mode: AuthMode) {
    setAuthMode(mode)
    document.getElementById('access')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      <Navbar authMode={authMode} onAuth={openAuth} />
      <main>
        <Hero onLogin={() => openAuth('login')} />
        <Features />
        <HowItWorks />
        <Intelligence />
        <About />
        <AuthSection mode={authMode} setMode={setAuthMode} />
      </main>
      <Footer onAuth={openAuth} />
    </>
  )
}

export default App
