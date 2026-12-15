'use server'

import { type ContactErrors, HONEYPOT_FIELD, validateContact } from './schema'

export type ContactResult = { ok: true } | { ok: false; errors: ContactErrors }

export async function sendContactMessage(form: FormData): Promise<ContactResult> {
  // A un bot se le responde como si todo hubiera ido bien, para no darle pistas.
  if (form.get(HONEYPOT_FIELD)) return { ok: true }

  const result = validateContact(form)
  if (!result.success) return { ok: false, errors: result.errors }

  // TODO: enviar el mensaje por email (p. ej. con Resend) antes de publicar el sitio. Claves en
  // variables de entorno, ver .env.example: RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.
  // Al conectarlo, quitar este log: guarda datos personales en los registros del servidor.
  console.log('[contact] new enquiry', result.data)

  return { ok: true }
}
