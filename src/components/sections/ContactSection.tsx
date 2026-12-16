import { ContentImage } from '@/components/ui/ContentImage'
import { SiteLink } from '@/components/ui/SiteLink'
import { getHomePage, getSiteSettings } from '@/lib/data'
import { cleanText } from '@/lib/data/text'

import { ContactForm } from './contact/ContactForm'

// Figma no los subraya: el subrayado aparece al pasar o enfocar.
const link =
  'underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-paper [overflow-wrap:anywhere]'

type ContactSectionProps = {
  /** `h1` cuando la sección es el título de la página (/contact). */
  heading?: 'h1' | 'h2'
}

export async function ContactSection({ heading: Heading = 'h2' }: ContactSectionProps) {
  const [{ contactImage }, { contactEmail, careersUrl }] = await Promise.all([
    getHomePage(),
    getSiteSettings(),
  ])

  return (
    <section id="contact" aria-labelledby="contact-heading" className="grid lg:grid-cols-2">
      <div className="@container overflow-hidden bg-rust text-paper">
        {/*
          A todo el ancho del panel y cortado por los bordes, como en Figma. Ajuste óptico de
          Ashcroft: Figma la dibuja 0.09em más abajo y 0.11em más a la izquierda que el navegador.
        */}
        <Heading
          id="contact-heading"
          className="relative top-[0.09em] -ml-[0.18em] pt-[0.17em] font-display text-contact-title font-light whitespace-nowrap uppercase"
        >
          Contact
        </Heading>

        <div className="pr-contact-right pb-contact-bottom pl-contact-left">
          <div className="mt-[3.125cqi] flex flex-col items-end gap-[max(0.5rem,1.56cqi)] text-right text-contact-info leading-[normal]">
            <p>
              For press enquiries:{' '}
              <a href={`mailto:${cleanText(contactEmail)}`} className={link}>
                {contactEmail}
              </a>
            </p>
            <p>
              For job opportunities visit our{' '}
              <SiteLink href={cleanText(careersUrl)} className={link}>
                careers page
              </SiteLink>
              .
            </p>
          </div>

          <div className="mt-[5.52cqi]">
            <ContactForm />
          </div>
        </div>
      </div>

      <div className="relative aspect-4/3 lg:aspect-auto">
        <ContentImage image={contactImage} fill sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
    </section>
  )
}
