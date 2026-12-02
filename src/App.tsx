import { lazy, Suspense } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Reveal } from './components/Reveal'
import { ThemeToggle } from './components/ThemeToggle'
import { education, experiences, interests, languages, profile, skills } from './data'

const Scene = lazy(() => import('./three/Scene'))

const nav = [
  ['about', 'À propos'],
  ['experience', 'Parcours'],
  ['skills', 'Compétences'],
  ['contact', 'Contact'],
]

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <>
      <div className="orbs" aria-hidden>
        <span className="orb o1" />
        <span className="orb o2" />
        <span className="orb o3" />
      </div>
      <motion.div className="progress" style={{ scaleX: progress }} />

      <Suspense fallback={null}>
        <Scene />
      </Suspense>

      <header className="nav">
        <a href="#hero" className="logo">
          <span className="logo-mark">T</span> Tojo
        </a>
        <nav>
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </header>

      <main>
        {/* HERO */}
        <section id="hero" className="section side-left hero">
          <div className="content">
            <motion.span className="pill" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <i className="dot" /> Disponible pour de nouvelles missions
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }}>
              Salut, moi c’est <span className="grad">{profile.short}</span>.
              <br />
              Je construis le <span className="grad">backend</span> qui fait tourner vos idées.
            </motion.h1>
            <motion.p className="lead" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8 }}>
              Développeur backend à Antananarivo : Flask, Symfony, API REST, Docker et CI/CD. Des solutions fiables, pensées pour les besoins réels des utilisateurs.
            </motion.p>
            <motion.div className="cta" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
              <a className="btn primary" href="#experience">
                Voir mon parcours
              </a>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </motion.div>
          </div>
        </section>

        {/* À PROPOS */}
        <section id="about" className="section side-right">
          <div className="content">
            <Reveal>
              <span className="eyebrow">À propos</span>
              <h2>Un développeur qui écoute avant de coder.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card glass">
                <p>{profile.summary}</p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="grid-2">
                <div className="card glass">
                  <h3>Formation</h3>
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
                </div>
                <div className="card glass">
                  <h3>Langues</h3>
                  <ul className="plain">
                    {languages.map((l) => (
                      <li key={l.name}>
                        <strong>{l.name}</strong>
                        <span>{l.level}</span>
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt">Centres d’intérêt</h3>
                  <div className="chips">
                    {interests.map((i) => (
                      <span key={i} className="chip">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EXPÉRIENCES */}
        <section id="experience" className="section side-left">
          <div className="content">
            <Reveal>
              <span className="eyebrow">Parcours</span>
              <h2>Expériences professionnelles</h2>
            </Reveal>
            <div className="timeline">
              {experiences.map((e, i) => (
                <Reveal key={e.company} delay={i * 0.05}>
                  <article className="card glass exp">
                    <header>
                      <div>
                        <h3>{e.role}</h3>
                        <p className="company">
                          {e.company} <span>· {e.place}</span>
                        </p>
                      </div>
                      <time>{e.period}</time>
                    </header>
                    <ul>
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <div className="chips">
                      {e.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* COMPÉTENCES */}
        <section id="skills" className="section side-right">
          <div className="content">
            <Reveal>
              <span className="eyebrow">Compétences</span>
              <h2>Ma boîte à outils</h2>
            </Reveal>
            <div className="grid-2">
              {skills.map((g, i) => (
                <Reveal key={g.group} delay={i * 0.08}>
                  <div className="card glass skill" style={{ ['--c' as string]: g.color }}>
                    <h3>{g.group}</h3>
                    <div className="chips">
                      {g.items.map((s) => (
                        <motion.span key={s} className="chip colored" whileHover={{ y: -4, scale: 1.06 }}>
                          {s}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section side-left">
          <div className="content">
            <Reveal>
              <span className="eyebrow">Contact</span>
              <h2>Parlons de votre projet.</h2>
              <p className="lead">Une API à concevoir, un export à automatiser, une plateforme à déployer ? Écrivez-moi.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="contact-list">
                <a className="card glass contact" href={`mailto:${profile.email}`}>
                  <span>E-mail</span>
                  <strong>{profile.email}</strong>
                </a>
                <a className="card glass contact" href="tel:+261346416566">
                  <span>Téléphone</span>
                  <strong>{profile.phone}</strong>
                </a>
                <a className="card glass contact" href={profile.github} target="_blank" rel="noreferrer">
                  <span>GitHub</span>
                  <strong>github.com/Tsouxd</strong>
                </a>
                <div className="card glass contact">
                  <span>Localisation</span>
                  <strong>{profile.city}</strong>
                </div>
              </div>
            </Reveal>
            <footer className="foot">© {new Date().getFullYear()} {profile.name}</footer>
          </div>
        </section>
      </main>
    </>
  )
}
