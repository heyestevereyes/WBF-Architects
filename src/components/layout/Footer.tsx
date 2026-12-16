import Image from 'next/image'

import stone from '@/assets/footer-stone.jpg'
import texture from '@/assets/footer-texture.jpg'
import { phoneHref } from '@/components/ui/ContactDetails'
import { SiteLink } from '@/components/ui/SiteLink'
import { cleanText } from '@/lib/data/text'
import type { NavLink, SiteSettings } from '@/lib/data/types'
import { siteConfig } from '@/lib/site'

/*
 * Enlaces del pie: el subrayado aparece al pasar o enfocar. Por debajo de xl, 44px de alto.
 */
const link =
  'inline-flex items-center underline decoration-transparent underline-offset-[0.2em] transition-[text-decoration-color] duration-[250ms] hover:decoration-current focus-visible:decoration-current focus-visible:outline-ink max-xl:min-h-11'

// Los iconos de Figma miden 30.3px y 24px con texto de 24px: van en em para escalar con él.
const social =
  'inline-flex items-center gap-[0.33em] leading-[2.085] underline decoration-transparent underline-offset-[0.2em] transition-[text-decoration-color] duration-[250ms] hover:decoration-current focus-visible:decoration-current focus-visible:outline-ink max-xl:min-h-11'

// El `xl:mr-[0.33em]` de la lista de redes es la holgura que Figma deja a la derecha de ese grupo.

/** Capa de color de Figma (#FFF7E2 al 15 %): también la lleva el recorte del monograma. */
const tint = 'absolute inset-0 bg-cream/15'

export function Footer({
  settings,
  navigation,
}: {
  settings: SiteSettings
  navigation: NavLink[]
}) {
  const { contactEmail, phone, phoneLink, address, instagramUrl, linkedinUrl } = settings
  const networks = [
    { name: 'Instagram', url: instagramUrl, icon: '/icons/instagram.svg', size: '1.264em' },
    { name: 'LinkedIn', url: linkedinUrl, icon: '/icons/linkedin.svg', size: '1em' },
  ].filter((network) => network.url)

  return (
    <footer className="relative isolate flex flex-col text-footer text-ink xl:aspect-[1920/686] xl:min-h-[26.25rem]">
      {/*
        Fondo decorativo. Desde xl, la imagen completa (el monograma queda libre en el centro). Por
        debajo, solo una franja izquierda sin monograma: con la imagen entera y `cover`, el
        monograma se colaría en el fondo a partir de ~800px y se vería duplicado.
      */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={texture}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-left xl:hidden"
        />
        <Image
          src={stone}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="hidden object-cover object-center xl:block"
        />
        <div className={tint} />
      </div>

      <div className="grid flex-1 grid-cols-1 items-center gap-y-footer-gap pt-footer-top pr-footer-right pb-footer-bottom pl-footer-x [grid-template-areas:'nav'_'social'_'mono'_'contact'_'copy'_'priv'] md:grid-cols-[1fr_auto] md:[grid-template-areas:'nav_social'_'mono_mono'_'contact_contact'_'copy_priv'] xl:grid-rows-[auto_1fr_auto] xl:gap-y-0 xl:[grid-template-areas:'nav_social'_'contact_.'_'copy_priv']">
        <nav aria-label="Footer" className="[grid-area:nav]">
          <ul className="flex flex-wrap gap-x-[0.83em]">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <SiteLink href={href} className={link}>
                  {label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>

        {networks.length > 0 && (
          <ul className="flex flex-wrap gap-x-[2.17em] [grid-area:social] md:justify-self-end xl:mr-[0.33em]">
            {networks.map(({ name, url, icon, size }) => (
              <li key={name}>
                <a
                  href={cleanText(url!)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={social}
                >
                  <Image
                    src={icon}
                    alt=""
                    width={30}
                    height={30}
                    unoptimized
                    style={{ width: size, height: size }}
                  />
                  {name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Recorte cuadrado con el monograma; los bordes se funden con la textura del fondo. */}
        <div
          aria-hidden
          className="relative aspect-square w-[min(100%,30rem)] justify-self-center [mask-image:radial-gradient(closest-side,#000_85%,transparent)] [grid-area:mono] xl:hidden"
        >
          <Image
            src={stone}
            alt=""
            fill
            sizes="(min-width: 480px) 1170px, 245vw"
            placeholder="blur"
            className="object-cover object-center"
          />
          <div className={tint} />
        </div>

        <address className="flex flex-col gap-[0.83em] not-italic [grid-area:contact] max-xl:gap-0 xl:self-end">
          <a href={`mailto:${cleanText(contactEmail)}`} className={`${link} self-start`}>
            {contactEmail}
          </a>
          {phone && (
            <a href={`tel:${phoneHref(phone, phoneLink)}`} className={`${link} self-start`}>
              {phone}
            </a>
          )}
          {address && <p className="whitespace-pre-line max-xl:py-2.5">{address}</p>}
        </address>

        <p className="text-footer-small font-medium [grid-area:copy] xl:mt-footer-copy xl:self-end">
          © {new Date().getFullYear()} {siteConfig.legalName}
        </p>

        <SiteLink
          href="/privacy"
          className="inline-flex items-center justify-self-start text-footer-small font-medium underline decoration-from-font transition-opacity duration-[250ms] [grid-area:priv] [text-underline-position:from-font] hover:opacity-70 focus-visible:outline-ink max-xl:min-h-11 md:justify-self-end xl:self-end"
        >
          Privacy Policy
        </SiteLink>
      </div>
    </footer>
  )
}
