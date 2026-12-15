import type { FormEvent, InputHTMLAttributes } from 'react'

type FloatingFieldProps = {
  name: string
  label: string
  error?: string
  multiline?: boolean
} & Pick<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'autoComplete' | 'inputMode' | 'required' | 'maxLength'
>

/*
 * --field-h: de la parte alta del label a la línea (1.42em en Figma), con un mínimo para que en
 * móvil quepan el label flotando y el texto escrito.
 */
const wrapper =
  'relative leading-[normal] text-contact-field [--field-h:max(1.42em,calc(var(--text-contact-label)*1.25+1.1em))]'

// El foco engrosa la línea con una sombra para no mover nada de sitio.
const control =
  'peer block w-full rounded-none border-b border-ember bg-transparent px-[0.25em] pt-[calc(var(--field-h)-1.2em-1px)] pb-[0.1em] leading-[1.1] text-paper focus:border-paper focus:shadow-[0_1px_0_var(--color-paper)] focus-visible:outline-hidden aria-invalid:border-paper autofill:shadow-[inset_0_0_0_100px_var(--color-rust)] autofill:[-webkit-text-fill-color:var(--color-paper)]'

/*
 * En reposo el label se ve grande; flota (se reduce desde su esquina) al enfocar o al haber
 * texto. tan(atan2()) convierte la relación entre los dos tamaños en un número para `scale`.
 */
const floating =
  'pointer-events-none absolute top-0 left-[0.25em] origin-top-left text-ember transition-transform duration-[250ms] [--label-scale:tan(atan2(var(--text-contact-label),var(--text-contact-field)))] peer-focus:scale-(--label-scale) peer-[:not(:placeholder-shown)]:scale-(--label-scale)'

/** Para navegadores sin `field-sizing: content`. */
function autoGrow({ currentTarget: area }: FormEvent<HTMLTextAreaElement>) {
  if (CSS.supports('field-sizing', 'content')) return
  area.style.height = 'auto'
  area.style.height = `${area.scrollHeight + area.offsetHeight - area.clientHeight}px`
}

export function FloatingField({ name, label, error, multiline, ...input }: FloatingFieldProps) {
  const id = `contact-${name}`
  const shared = {
    id,
    name,
    // El espacio permite saber con CSS si el campo está vacío.
    placeholder: ' ',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
  }

  return (
    <div>
      <div className={wrapper}>
        {multiline ? (
          <textarea
            {...shared}
            rows={1}
            required={input.required}
            maxLength={input.maxLength}
            onInput={autoGrow}
            className={`${control} field-sizing-content min-h-(--field-h) resize-none overflow-hidden`}
          />
        ) : (
          <input {...shared} {...input} className={`${control} h-(--field-h)`} />
        )}
        <label htmlFor={id} className={floating}>
          {label}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 px-[0.25em] text-contact-error text-paper">
          {error}
        </p>
      )}
    </div>
  )
}
