import { motion, useScroll, useSpring } from 'framer-motion'
import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Item, Stagger, item } from './components/Anim'
import tojoPhoto from './assets/tojo.webp'
import { ContactForm } from './components/ContactForm'
import { Reveal } from './components/Reveal'
import { StepHead } from './components/StepHead'
import { StepRail, STEPS } from './components/StepRail'
import { ThemeToggle } from './components/ThemeToggle'
import { ProjectCard } from './components/ProjectCard'
import { education, experiences, interests, languages, profile, projects, skills } from './data'

// Three.js est lourd : la scène 3D est chargée à part pour ne pas retarder le texte du hero.
const RobotScene = lazy(() => import('./components/RobotScene').then((m) => ({ default: m.RobotScene })))

// Lien qui ouvre directement Gmail (dans le navigateur) au lieu du logiciel de messagerie par défaut
const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent('Contact depuis le portfolio')}`

function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  return (
    <div className="timeline" ref={ref}>
      <span className="tl-track" />
      <motion.span className="tl-fill" style={{ scaleY }} />
      {experiences.map((e) => (
        <Stagger key={e.company} className="tl-item" gap={0.14}>
          <motion.span className="tl-dot" variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 300, damping: 18 } } }} />
          <Item className="card glass exp">
            <div className="exp-meta">
              <time>{e.period}</time>
              <h3>{e.company}</h3>
              <p className="company">{e.role}</p>
              <p className="place">{e.place}</p>
            </div>
            <div className="exp-body">
              <Stagger className="exp-points" gap={0.16} delay={0.2}>
                {e.points.map((p) => (
                  <motion.p key={p} variants={item}>
                    {p}
                  </motion.p>
                ))}
              </Stagger>
              <Stagger className="chips" gap={0.05} delay={0.5}>
                {e.tags.map((t) => (
                  <motion.span key={t} className="chip" variants={{ hidden: { opacity: 0, scale: 0.7 }, show: { opacity: 1, scale: 1 } }}>
                    {t}
                  </motion.span>
                ))}
              </Stagger>
            </div>
          </Item>
        </Stagger>
      ))}
    </div>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const [menuOpen, setMenuOpen] = useState(false)

  // Ferme le menu avec la touche Échap
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <div className="grid-bg" aria-hidden />
      <motion.div className="progress" style={{ scaleX: progress }} />
      <StepRail />

      <header className="nav">
        <a href="#hero" className="logo" aria-label="Tojo Manantsoa — accueil" onClick={() => setMenuOpen(false)}>
          <svg className="logo-mark" viewBox="0 0 32 24" width="30" height="22" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M9 5 2.5 12 9 19" stroke="var(--slate)" />
            <path d="M23 5l6.5 7L23 19" stroke="var(--green)" />
            <path d="M18 4 14 20" stroke="var(--accent)" />
          </svg>
          <span className="logo-name">Tojo Manantsoa</span>
        </a>
        <nav id="menu" className={menuOpen ? 'open' : ''} aria-label="Navigation principale">
          {STEPS.slice(1).map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setMenuOpen(false)}>
              {s.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="nav-github" href={profile.cv} download="CV-Tojo-Rakotoson.pdf" aria-label="Télécharger mon CV">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <path d="M7 10l5 5 5-5" />
              <path d="M12 15V3" />
            </svg>
            <span>CV</span>
          </a>
          <a className="nav-github" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            <span>GitHub</span>
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="menu"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d={menuOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </header>

      <main>
        {/* 01 — ACCUEIL */}
        <section id="hero" className="section hero">
          <Stagger className="hero-text" gap={0.14}>
            <Item>
              <div className="step-head hero-step">
                <span className="step-num">01</span>
                <div>
                  <span className="eyebrow">Accueil</span>
                  <p className="hero-title">Bienvenue sur mon portfolio.</p>
                  <span className="step-line" />
                </div>
              </div>
            </Item>
            <Item>
              <span className="pill">Antananarivo, Madagascar</span>
            </Item>
            <Item>
              <h1>
                Je suis <em>Tojo</em>. Je construis des applications web, de la base de données à l’interface, jusqu’au déploiement.
              </h1>
            </Item>
            <Item>
              <p className="lead">
                Développeur backend, diplômé d'un Master en informatique. Je travaille surtout avec Flask et Symfony, et je réalise aussi les interfaces avec Vue.js et React. Mon plaisir : voir un outil faire à ma place le travail que l'on faisait à la main.
              </p>
            </Item>
            <Item className="cta">
              <a className="btn primary" href="#experience">
                Voir mon parcours
              </a>
              <a className="btn ghost" href={profile.cv} download="CV-Tojo-Rakotoson.pdf">
                Télécharger mon CV ↓
              </a>
              <a className="btn ghost" href="#contact">
                Me contacter
              </a>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </Item>
            <Item className="now card glass">
              <span className="tag">En ce moment · depuis nov. 2025</span>
              <h3>{experiences[0].company}</h3>
              <p>Une application Flask + React qui envoie automatiquement les données de LearnyBox vers Google Sheets, onglet par onglet, à la place de la saisie manuelle.</p>
            </Item>
          </Stagger>

          <div className="hero-side">
            <Suspense fallback={<div className="robot" aria-hidden />}>
              <RobotScene />
            </Suspense>
          </div>
        </section>

        {/* 02 — À PROPOS */}
        <section id="about" className="section">
          <StepHead n="02" eyebrow="À propos" title="Un développeur qui écoute avant de coder." />
          <div className="about-layout">
            <Reveal className="portrait glass">
              <img src={tojoPhoto} alt="Portrait de Tojo Manantsoa" width={720} height={Math.round(720 * 884 / 864)} loading="lazy" decoding="async" />
            </Reveal>
            <Stagger className="about-grid" gap={0.15}>
              <Item className="card glass about-main">
                <span className="tag">Profil</span>
                <p>{profile.summary}</p>
              </Item>
              <Item className="card glass">
                <span className="tag">Formation</span>
                <ul className="plain">
                  {education.map((e) => (
                    <li key={e.title}>
                      <strong>{e.title}</strong>
                      <span>
                        {e.school} · {e.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </Item>
              <Item className="card glass">
                <span className="tag">Langues</span>
                <ul className="plain">
                  {languages.map((l) => (
                    <li key={l.name}>
                      <strong>{l.name}</strong>
                      <span>{l.level}</span>
                    </li>
                  ))}
                </ul>
              </Item>
              <Item className="card glass">
                <span className="tag">Centres d’intérêt</span>
                <div className="chips nomt">
                  {interests.map((i) => (
                    <span key={i} className="chip">
                      {i}
                    </span>
                  ))}
                </div>
              </Item>
              <Item className="card glass">
                <span className="tag">Où me trouver</span>
                <ul className="plain">
                  <li>
                    <strong>{profile.city}</strong>
                    <span>Madagascar</span>
                  </li>
                  <li>
                    <a className="link" href={gmailHref} target="_blank" rel="noreferrer">
                      {profile.email}
                    </a>
                  </li>
                </ul>
              </Item>
            </Stagger>
          </div>
        </section>

        {/* 03 — PARCOURS */}
        <section id="experience" className="section">
          <StepHead n="03" eyebrow="Parcours" title="Expériences professionnelles" />
          <Timeline />
        </section>

        {/* 04 — COMPÉTENCES */}
        <section id="skills" className="section">
          <StepHead n="04" eyebrow="Compétences" title="Ma boîte à outils" />
          <Stagger className="skills-grid" gap={0.18}>
            {skills.map((g, i) => (
              <Item key={g.group} className="card glass skill">
                <div className="skill-top" style={{ ['--c' as string]: g.color }}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <h3>{g.group}</h3>
                </div>
                <Stagger className="chips" gap={0.07} delay={0.25}>
                  {g.items.map((s) => (
                    <motion.span
                      key={s}
                      className="chip colored"
                      style={{ ['--c' as string]: g.color }}
                      variants={{ hidden: { opacity: 0, scale: 0.6, y: 10 }, show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 320, damping: 16 } } }}
                      whileHover={{ y: -3 }}
                    >
                      {s}
                    </motion.span>
                  ))}
                </Stagger>
              </Item>
            ))}
          </Stagger>
        </section>

        {/* 05 — PROJETS */}
        <section id="projects" className="section">
          <StepHead n="05" eyebrow="Projets" title="Ce que j’ai construit" />
          <Stagger className="projects-list" gap={0.12}>
            {projects.map((p) => (
              <Item key={p.name}>
                <ProjectCard project={p} />
              </Item>
            ))}
          </Stagger>
          <p className="more">
            Le reste (projets clients, outils internes) est en privé. <a className="link" href={profile.github} target="_blank" rel="noreferrer">Mes dépôts publics sur GitHub ↗</a>
          </p>
        </section>

        {/* 06 — CONTACT */}
        <section id="contact" className="section">
          <StepHead n="06" eyebrow="Contact" title="Parlons de votre projet." />
          <div className="contact-wrap">
            <Reveal>
              <p className="lead">Une API à concevoir, un export à automatiser, une plateforme à déployer ? Écrivez-moi.</p>
            </Reveal>
            <Stagger className="contact-options" gap={0.12}>
              <Item className="contact-option contact-wa">
                <span className="tag">Option 1 · Par WhatsApp</span>
                <div className="card glass wa-card">
                  <p>Pour une question rapide, discutons directement.</p>
                  <a className="btn wa wa-direct" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5Z" />
                    </svg>
                    Discuter sur WhatsApp
                  </a>
                </div>
              </Item>
              <Item className="contact-option contact-mail">
                <span className="tag">Option 2 · Par e-mail</span>
                <ContactForm />
              </Item>
              <Stagger className="contact-list" gap={0.1}>
                {[
                  { l: 'E-mail', v: profile.email, h: gmailHref },
                  { l: 'WhatsApp', v: profile.phone, h: `https://wa.me/${profile.whatsapp}` },
                  { l: 'GitHub', v: 'github.com/Tsouxd', h: profile.github },
                  { l: 'Localisation', v: profile.city },
                ].map((c) => (
                  <Item key={c.l}>
                    {c.h ? (
                      <a className="card glass contact" href={c.h} target={c.h.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                        <span>{c.l}</span>
                        <strong>{c.v}</strong>
                      </a>
                    ) : (
                      <div className="card glass contact">
                        <span>{c.l}</span>
                        <strong>{c.v}</strong>
                      </div>
                    )}
                  </Item>
                ))}
              </Stagger>
            </Stagger>
          </div>
          <footer className="foot">© {new Date().getFullYear()} {profile.name}</footer>
        </section>
      </main>
    </>
  )
}