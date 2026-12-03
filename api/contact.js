import nodemailer from 'nodemailer'

const { EMAIL_USER, EMAIL_PASS } = process.env
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Anti-spam « best effort » (la vraie protection = règle Rate Limit du Firewall Vercel)
const hits = new Map()
const WINDOW_MS = 15 * 60 * 1000
const LIMIT = 5

function tooMany(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= LIMIT) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 1000) hits.clear()
  return false
}

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: { user: EMAIL_USER, pass: EMAIL_PASS },
})

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ success: false, error: 'Méthode non autorisée.' })
  }
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error('EMAIL_USER et EMAIL_PASS doivent être définis dans Vercel.')
    return res.status(500).json({ success: false, error: "Échec de l'envoi." })
  }

  const ip = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() || 'inconnue'
  if (tooMany(ip)) {
    return res.status(429).json({ success: false, error: 'Trop de messages, réessayez plus tard.' })
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {}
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
    return res.json({ success: true })
  } catch (err) {
    console.error('Erreur envoi e-mail :', err)
    return res.status(500).json({ success: false, error: "Échec de l'envoi." })
  }
}
