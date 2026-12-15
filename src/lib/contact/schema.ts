/** Validación del formulario de contacto: la comparten el navegador y el Server Action. */
import * as z from 'zod/mini'

/** Campo trampa: las personas no lo ven; si llega relleno, es un bot. */
export const HONEYPOT_FIELD = 'extra_info'

const text = (max: number, ...checks: z.core.$ZodCheck<string>[]) =>
  z.string().check(z.trim(), ...checks, z.maxLength(max, `Please use ${max} characters or fewer.`))

const required = (message: string) => z.minLength(1, { error: message, abort: true })

const schema = z.object({
  name: text(100, required('Please enter your full name.')),
  phone: text(30),
  email: text(
    254,
    required('Please enter your email address.'),
    z.email('Please enter a valid email address.'),
  ),
  message: text(5000, required('Please write a message.')),
  consent: z.literal(true, 'Please accept the privacy policy to continue.'),
})

export type ContactMessage = z.infer<typeof schema>
export type ContactField = keyof ContactMessage
export type ContactErrors = Partial<Record<ContactField, string>>

/** En el orden del formulario: el foco va al primero con error. */
export const contactFields: ContactField[] = ['name', 'phone', 'email', 'message', 'consent']

export function validateContact(
  form: FormData,
): { success: true; data: ContactMessage } | { success: false; errors: ContactErrors } {
  const value = (field: ContactField) => String(form.get(field) ?? '')
  const result = schema.safeParse({
    name: value('name'),
    phone: value('phone'),
    email: value('email'),
    message: value('message'),
    consent: form.get('consent') === 'on',
  })
  if (result.success) return { success: true, data: result.data }

  const errors: ContactErrors = {}
  for (const issue of result.error.issues) errors[issue.path[0] as ContactField] ??= issue.message
  return { success: false, errors }
}
