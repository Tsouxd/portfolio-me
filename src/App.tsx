import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { Item, Stagger, item } from './components/Anim'
import { StepHead } from './components/StepHead'
import { StepRail, STEPS } from './components/StepRail'
import { ThemeToggle } from './components/ThemeToggle'
import { education, experiences, interests, languages, profile, repos, skills } from './data'

const codeLines: [string, string?][] = [
  ['const tojo = {'],
  ['  role: ', '"Développeur backend",'],
  ['  stack: ', '["Flask", "Symfony", "React"],'],
  ['  outils: ', '["Docker", "CI/CD"],'],
  ['  ville: ', '"Antananarivo",'],
  ['  diplôme: ', '"Master en informatique",'],
  ['};'],
]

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
              <span className="pill">Antananarivo, Madagascar</span>
            </Item>
            <Item>
              <h1>
                Je suis <em>Tojo</em>. Je m’occupe de ce qu’on ne voit pas dans une application web : les données, les API, le déploiement.
              </h1>
            </Item>
            <Item>
              <p className="lead">
                Développeur backend, diplômé d’un Master en informatique. Je travaille surtout avec Flask et Symfony, et je suis le plus content quand un outil fait enfin à ma place le travail que l’on faisait à la main.
              </p>
            </Item>
            <Item className="cta">
              <a className="btn primary" href="#experience">
                Voir mon parcours
              </a>
              <a className="btn ghost" href="#contact">
                Me contacter
              </a>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </Item>
          </Stagger>

          <div className="hero-side">
            <motion.div className="code glass" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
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

            <motion.div className="now card glass" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.4 }}>
              <span className="tag">En ce moment · depuis nov. 2025</span>
              <h3>{experiences[0].company}</h3>
              <p>Une application Flask + React qui envoie automatiquement les données de LearnyBox vers Google Sheets, onglet par onglet, à la place de la saisie manuelle.</p>
            </motion.div>
          </div>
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
                  <a className="link" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </li>
              </ul>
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

        {/* 05 — GITHUB */}
        <section id="github" className="section">
          <StepHead n="05" eyebrow="GitHub" title="Quelques dépôts publics" />
          <Stagger className="repo-grid" gap={0.08}>
            {repos.map((r) => (
              <Item key={r.name}>
                <a className="card glass repo" href={`${profile.github}/${r.name}`} target="_blank" rel="noreferrer">
                  <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden>
                    <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.5 2.5 0 0 1 2 11.5zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.5 2.5 0 0 1 4.5 9h8z" />
                  </svg>
                  <strong>{r.name}</strong>
                  {r.desc && <p>{r.desc}</p>}
                  <span className="go">Voir sur GitHub ↗</span>
                </a>
              </Item>
            ))}
          </Stagger>
          <p className="more">
            Le reste (projets clients, outils internes) est en privé. <a className="link" href={profile.github} target="_blank" rel="noreferrer">Tout mon profil ↗</a>
          </p>
        </section>

        {/* 06 — CONTACT */}
        <section id="contact" className="section">
          <StepHead n="06" eyebrow="Contact" title="Parlons de votre projet." />
          <div className="contact-wrap">
            <Stagger className="contact-intro" gap={0.12}>
              <Item>
                <p className="lead">Une API à concevoir, un export à automatiser, une plateforme à déployer ? Écrivez-moi.</p>
              </Item>
              <Item>
                <a className="btn primary" href={`mailto:${profile.email}`}>
                  Envoyer un e-mail
                </a>
              </Item>
            </Stagger>
            <Stagger className="contact-list" gap={0.1}>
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
            </Stagger>
          </div>
          <footer className="foot">© {new Date().getFullYear()} {profile.name}</footer>
        </section>
      </main>
    </>
  )
}
