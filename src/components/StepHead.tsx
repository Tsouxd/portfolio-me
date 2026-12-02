import { motion } from 'framer-motion'

/** En-tête d'étape : grand numéro, titre, trait qui se dessine. */
export function StepHead({ n, eyebrow, title }: { n: string; eyebrow: string; title: string }) {
  return (
    <motion.header
      className="step-head"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
    >
      <motion.span className="step-num" variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}>
        {n}
      </motion.span>
      <div>
        <motion.span className="eyebrow" variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
          {eyebrow}
        </motion.span>
        <motion.h2 variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>{title}</motion.h2>
        <motion.i className="step-line" variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, delay: 0.2 } } }} />
      </div>
    </motion.header>
  )
}
