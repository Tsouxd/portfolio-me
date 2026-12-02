import { useMemo, useState, type FormEvent } from 'react'
import { profile } from '../data'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  // Texte repris à la fois par WhatsApp et par le mailto de secours
  const intro = name.trim() ? `Bonjour Tojo, je suis ${name.trim()}.` : 'Bonjour Tojo,'
  const text = message.trim() ? `${intro}\n\n${message.trim()}` : intro

  const waHref = useMemo(() => `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`, [text])
  const mailHref = useMemo(
    () => `mailto:${profile.email}?subject=${encodeURIComponent('Contact depuis le portfolio')}&body=${encodeURIComponent(email.trim() ? `${text}\n\nMon e-mail : ${email.trim()}` : text)}`,
    [text, email],
  )

async function onSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault()
  const form = e.currentTarget
  // Champ piège anti-spam : un humain ne le remplit jamais
  if ((form.elements.namedItem('_honey') as HTMLInputElement | null)?.value) {
    setStatus('sent')
    return
  }
  setStatus('sending')
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL ?? ''}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      }),
    })
    const data: { success?: boolean } = await res.json().catch(() => ({}))
    if (res.ok && data.success === true) {
      setStatus('sent')
      setName('')
      setEmail('')
      setMessage('')
    } else {
      setStatus('error')
    }
  } catch {
    setStatus('error')
  }
}

  return (
    <form className="contact-form card glass" onSubmit={onSubmit}>
      <div className="field-row">
        <label className="field">
          <span>Nom</span>
          <input type="text" name="name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder='Votre nom' />
        </label>
        <label className="field">
          <span>E-mail</span>
          <input type="email" name="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Votre email' />
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={5} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder='Votre message'/>
      </label>
      <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden />

      <div className="form-actions">
        <button type="submit" className="btn primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Envoi…' : 'Envoyer le message'}
        </button>
        <a className="btn wa" href={waHref} target="_blank" rel="noreferrer">
          Écrire sur WhatsApp
        </a>
      </div>

      <p className={`form-status ${status}`} role="status" aria-live="polite">
        {status === 'sent' && 'Merci, votre message est bien parti. Je vous réponds au plus vite.'}
        {status === 'error' && (
          <>
            L’envoi a échoué. Réessayez, ou écrivez-moi directement par{' '}
            <a className="link" href={mailHref}>
              e-mail
            </a>{' '}
            ou sur{' '}
            <a className="link" href={waHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            .
          </>
        )}
      </p>
    </form>
  )
}