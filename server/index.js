import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import rateLimit from 'express-rate-limit'

const { EMAIL_USER, EMAIL_PASS, ALLOWED_ORIGIN, PORT = 3001 } = process.env

if (!EMAIL_USER || !EMAIL_PASS) {
  console.error('EMAIL_USER et EMAIL_PASS doivent être définis dans le fichier .env')
  process.exit(1)
}

// Origines autorisées (séparées par des virgules dans .env)
const allowedOrigins = (ALLOWED_ORIGIN ?? '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

const app = express()
app.set('trust proxy', 1) // nécessaire derrière Render, Railway, etc.
app.use(cors({ origin: allowedOrigins.length ? allowedOrigins : false, methods: ['POST'] }))
app.use(express.json({ limit: '10kb' }))

// Anti-spam : 5 messages maximum par IP toutes les 15 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Trop de messages, réessayez plus tard.' },
})

// SMTP Gmail (mot de passe d'application obligatoire)
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: { user: EMAIL_USER, pass: EMAIL_PASS },
})

transporter
  .verify()
  .then(() => console.log('Connexion SMTP Gmail OK'))
  .catch((err) => console.error('Connexion SMTP impossible :', err.message))

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

app.get('/', (_req, res) => res.send('Serveur de contact en ligne'))

app.post('/api/contact', limiter, async (req, res) => {
  const body = req.body ?? {}
  const name = String(body.name ?? '').replace(/[\r\n]+/g, ' ').trim()
  const email = String(body.email ?? '').trim()
  const message = String(body.message ?? '').trim()

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Tous les champs sont requis.' })
  }
  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return res.status(400).json({ success: false, error: 'Contenu trop long.' })
  }
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Adresse e-mail invalide.' })
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio" <${EMAIL_USER}>`,
      to: EMAIL_USER,
      replyTo: `"${name}" <${email}>`,
      subject: `Portfolio — nouveau message de ${name}`,
      text: `Nom : ${name}\nE-mail : ${email}\n\n${message}`,
    })
    res.json({ success: true })
  } catch (err) {
    console.error('Erreur envoi e-mail :', err)
    res.status(500).json({ success: false, error: "Échec de l'envoi." })
  }
})

app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`))