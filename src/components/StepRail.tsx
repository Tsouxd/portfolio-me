import { useActiveSection } from '../hooks'

export const STEPS = [
  { id: 'hero', label: 'Accueil' },
  { id: 'about', label: 'À propos' },
  { id: 'experience', label: 'Parcours' },
  { id: 'skills', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'contact', label: 'Contact' },
] as const

const ids = STEPS.map((s) => s.id)

/** Rail vertical fixe : indique l'étape en cours et permet d'y sauter. */
export function StepRail() {
  const active = useActiveSection(ids)
  const idx = ids.indexOf(active as (typeof ids)[number])
  return (
    <aside className="rail" aria-label="Étapes">
      <span className="rail-fill" style={{ height: `calc((100% - 28px) * ${idx / (ids.length - 1)})` }} />
      {STEPS.map((s, i) => (
        <a key={s.id} href={`#${s.id}`} className={`rail-dot${i <= idx ? ' done' : ''}${s.id === active ? ' on' : ''}`} aria-label={s.label}>
          <b>{String(i + 1).padStart(2, '0')}</b>
          <span>{s.label}</span>
        </a>
      ))}
    </aside>
  )
}