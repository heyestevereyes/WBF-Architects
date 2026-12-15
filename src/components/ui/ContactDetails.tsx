import { cleanText } from '@/lib/data/text'
import type { SiteSettings } from '@/lib/data/types'

export function ContactDetails({ settings }: { settings: SiteSettings }) {
  const { address, contactEmail, phone, socialLinks = [] } = settings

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
              href={`tel:${cleanText(phone).replace(/[^+\d]/g, '')}`}
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              {phone}
            </a>
          </p>
        )}
      </address>
      {socialLinks.length > 0 && (
        <ul className="flex flex-wrap gap-x-4">
          {socialLinks.map(({ platform, url }) => (
            <li key={url}>
              <a
                href={cleanText(url)}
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
