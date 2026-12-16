'use client'

import { type FormEvent, useEffect, useRef, useState, useTransition } from 'react'

import { SiteLink } from '@/components/ui/SiteLink'
import { sendContactMessage } from '@/lib/contact/actions'
import {
  type ContactErrors,
  type ContactField,
  contactFields,
  HONEYPOT_FIELD,
  validateContact,
} from '@/lib/contact/schema'

import { FloatingField } from './FloatingField'

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<'idle' | 'sent' | 'failed'>('idle')
  const [pending, startTransition] = useTransition()
  const successRef = useRef<HTMLParagraphElement>(null)

  // El formulario desaparece al enviar: el foco pasa al mensaje para no perderse.
  useEffect(() => {
    if (status === 'sent') successRef.current?.focus({ preventScroll: true })
  }, [status])

  function showErrors(form: HTMLFormElement, next: ContactErrors) {
    setErrors(next)
    const first = contactFields.find((field) => next[field])
    if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus()
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const result = validateContact(data)
    if (!result.success) return showErrors(form, result.errors)

    setErrors({})
    setStatus('idle')
    startTransition(async () => {
      try {
        const response = await sendContactMessage(data)
        if (response.ok) setStatus('sent')
        else showErrors(form, response.errors)
      } catch {
        setStatus('failed')
      }
    })
  }

  // Tras un intento fallido, cada error se va en cuanto el campo queda bien.
  function handleChange(event: FormEvent<HTMLFormElement>) {
    const field = (event.target as HTMLInputElement).name as ContactField
    if (!errors[field]) return
    const result = validateContact(new FormData(event.currentTarget))
    setErrors({ ...errors, [field]: result.success ? undefined : result.errors[field] })
  }

  return (
    // Formulario y mensaje comparten celda: al enviar, el panel no cambia de alto.
    <div className="grid">
      {/* method="post": si se envía antes de cargar el JS, los datos no acaban en la URL. */}
      <form
        method="post"
        noValidate
        onSubmit={handleSubmit}
        onChange={handleChange}
        className={`[grid-area:1/1] ${status === 'sent' ? 'invisible' : ''}`}
      >
        <p className="text-contact-info leading-[normal]">Get in touch with us to:</p>

        <div className="mt-[3.54cqi] flex flex-col gap-[max(0.75rem,2.5cqi)]">
          <FloatingField
            name="name"
            label="Full Name"
            autoComplete="name"
            maxLength={100}
            required
            error={errors.name}
          />
          <FloatingField
            name="phone"
            label="Phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            error={errors.phone}
          />
          <FloatingField
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            error={errors.email}
          />
          <FloatingField
            name="message"
            label="Message"
            maxLength={5000}
            multiline
            required
            error={errors.message}
          />
        </div>

        <div aria-hidden className="absolute -left-[9999px]">
          <label>
            Leave this field empty
            <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="mt-[4.17cqi] flex items-center justify-between gap-4 pl-[1.04cqi] text-contact-consent font-medium @max-sm:flex-col @max-sm:items-stretch">
          <div>
            <label className="flex min-h-11 cursor-pointer items-center gap-2">
              <span className="relative grid shrink-0 place-items-center">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                  className="peer size-[clamp(1.25rem,2.6cqi,1.5625rem)] cursor-pointer appearance-none rounded-md bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
                />
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="pointer-events-none absolute size-4/5 text-pine opacity-0 peer-checked:opacity-100"
                >
                  <path
                    d="M3 8.5l3.2 3.2L13 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>
                I agree with WB&amp;F {/* En otra pestaña para no perder lo escrito. */}
                <SiteLink
                  href="/privacy"
                  target="_blank"
                  className="underline underline-offset-2 focus-visible:outline-paper"
                >
                  privacy policy
                </SiteLink>
              </span>
            </label>
            {errors.consent && (
              <p id="contact-consent-error" className="text-contact-error font-normal">
                {errors.consent}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={pending}
            className="min-h-11 min-w-[22.4cqi] shrink-0 cursor-pointer bg-pine p-[0.42em] text-contact-button leading-[normal] text-butter transition-colors duration-[250ms] hover:bg-[color-mix(in_srgb,var(--color-pine),white_8%)] focus-visible:outline-butter disabled:cursor-wait disabled:opacity-70"
          >
            {pending ? 'Sending...' : 'Send'}
          </button>
        </div>

        <p role="alert" className="text-contact-error">
          {status === 'failed' && 'Something went wrong. Please try again.'}
        </p>
      </form>

      <p
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="self-start text-contact-field leading-tight [grid-area:1/1] focus-visible:outline-paper"
      >
        {status === 'sent' && 'Thank you. We’ll be in touch shortly.'}
      </p>
    </div>
  )
}
