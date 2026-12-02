import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { CountUp, Item, Stagger, item } from './components/Anim'
import { StepHead } from './components/StepHead'
import { StepRail, STEPS } from './components/StepRail'
import { ThemeToggle } from './components/ThemeToggle'
import { education, experiences, interests, languages, profile, skills } from './data'

const codeLines: [string, string?][] = [
  ['const tojo = {'],
  ['  role: ', '"Développeur backend",'],
  ['  stack: ', '["Flask", "Symfony", "React"],'],
  ['  outils: ', '["Docker", "CI/CD"],'],
  ['  ville: ', '"Antananarivo",'],
  ['  disponible: ', 'true,'],
  ['};'],
]

const stats = [
  { n: experiences.length, label: 'expériences' },
  { n: 3, label: 'langages' },
  { n: education.length, label: 'diplômes' },
  { n: languages.length, label: 'langues' },
]

function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  return (
    <div className="timeline" ref={ref}>
      <span className="tl-track" />
      <motion.span className="tl-fill" style={{ scaleY }} />
      {experiences.map((e, i) => (
        <Stagger key={e.company} className="tl-item" gap={0.14}>
          <motion.span className="tl-dot" variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 300, damping: 18 } } }} />
          <Item className="card glass exp">
            <header>
              <div>
                <span className="exp-step">Étape {i + 1}</span>
                <h3>{e.role}</h3>
                <p className="company">
                  {e.company} <span>· {e.place}</span>
                </p>
              </div>
              <time>{e.period}</time>
            </header>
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
          </Item>
        </Stagger>
      ))}
    </div>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <>
      <div className="grid-bg" aria-hidden />
      <motion.div className="progress" style={{ scaleX: progress }} />
      <StepRail />

      <header className="nav">
        <a href="#hero" className="logo">
          <span className="logo-mark">T</span> Tojo
        </a>
        <nav>
          {STEPS.slice(1).map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </header>

      <main>
        {/* 01 — ACCUEIL */}
        <section id="hero" className="section hero">
          <Stagger className="hero-text" gap={0.14}>
            <Item>
              <span className="pill">
                <i className="dot" /> Disponible pour de nouvelles missions
              </span>
            </Item>
            <Item>
              <h1>
                Salut, moi c’est <span className="grad">Tojo</span>.<br />
                Je construis le <span className="grad">backend</span> qui fait tourner vos idées.
              </h1>
            </Item>
            <Item>
              <p className="lead">Développeur backend à Antananarivo : Flask, Symfony, API REST, Docker et CI/CD. Des solutions fiables, pensées pour les besoins réels des utilisateurs.</p>
            </Item>
            <Item className="cta">
              <a className="btn primary" href="#about">
                Commencer la visite
              </a>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </Item>
            <Item className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <strong>
                    <CountUp to={s.n} />
                  </strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </Item>
          </Stagger>

          <motion.div className="code glass" initial={{ opacity: 0, y: 40, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
            <div className="code-bar">
              <i /> <i /> <i /> <span>profil.ts</span>
            </div>
            <pre>
              {codeLines.map(([a, b], i) => (
                <motion.div key={i} className="code-line" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.22 }}>
                  <em>{i + 1}</em>
                  <span>
                    {a}
                    {b && <b>{b}</b>}
                  </span>
                </motion.div>
              ))}
              <motion.span className="caret" animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1 }} />
            </pre>
          </motion.div>

          <a href="#about" className="scroll-hint" aria-label="Descendre">
            <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
              ↓
            </motion.span>
          </a>
        </section>

        {/* 02 — À PROPOS */}
        <section id="about" className="section">
          <StepHead n="02" eyebrow="À propos" title="Un développeur qui écoute avant de coder." />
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
              <div className="chips">
                {interests.map((i) => (
                  <span key={i} className="chip">
                    {i}
                  </span>
                ))}
              </div>
            </Item>
          </Stagger>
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

        {/* 05 — CONTACT */}
        <section id="contact" className="section">
          <StepHead n="05" eyebrow="Contact" title="Parlons de votre projet." />
          <Stagger className="contact-wrap" gap={0.12}>
            <Item>
              <p className="lead">Une API à concevoir, un export à automatiser, une plateforme à déployer ? Écrivez-moi.</p>
            </Item>
            <div className="contact-list">
              {[
                { l: 'E-mail', v: profile.email, h: `mailto:${profile.email}` },
                { l: 'Téléphone', v: profile.phone, h: 'tel:+261346416566' },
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
            </div>
            <footer className="foot">© {new Date().getFullYear()} {profile.name}</footer>
          </Stagger>
        </section>
      </main>
    </>
  )
}
