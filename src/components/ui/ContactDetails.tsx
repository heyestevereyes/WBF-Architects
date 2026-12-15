import { cleanText } from '@/lib/data/text'
import type { SiteSettings } from '@/lib/data/types'

export function ContactDetails({ settings }: { settings: SiteSettings }) {
  const { address, contactEmail, phone, phoneLink, instagramUrl, linkedinUrl } = settings
  const social = [
    { platform: 'Instagram', url: instagramUrl },
    { platform: 'LinkedIn', url: linkedinUrl },
  ].filter((link) => link.url)

  return (
    <div className="space-y-4">
      <address className="not-italic">
        {address && <p className="whitespace-pre-line">{address}</p>}
        <p>
          <a
            href={`mailto:${cleanText(contactEmail)}`}
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            {contactEmail}
          </a>
        </p>
        {phone && (
          <p>
            <a
              href={`tel:${phoneHref(phone, phoneLink)}`}
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              {phone}
            </a>
          </p>
        )}
      </address>
      {social.length > 0 && (
        <ul className="flex flex-wrap gap-x-4">
          {social.map(({ platform, url }) => (
            <li key={platform}>
              <a
                href={cleanText(url!)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                {platform}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** El número "para el enlace" si existe; si no, el mostrado sin espacios. */
export function phoneHref(phone: string, phoneLink?: string) {
  return cleanText(phoneLink || phone).replace(/[^+\d]/g, '')
}
