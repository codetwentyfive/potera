import Image from 'next/image';
import Link from 'next/link';
import { navItems, site } from '@/lib/site';
import { MailIcon, MapPinIcon, PhoneIcon } from './icons';

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-slate-300">
      {/* Call to action */}
      <div className="bg-brand-tint text-slate-700">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl">Lassen Sie Ihre Flächen reinigen.</h2>
            <p className="mt-2 text-lg">Es ist einfach und erschwinglich.</p>
          </div>
          <Link href="/contact" className="btn btn-primary shrink-0">
            Angebot einholen
          </Link>
        </div>
      </div>

      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            {/* The logo's navy outline and lettering need a light tile on the navy footer. */}
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
              <Image src="/images/logo.svg" alt="" width={56} height={56} className="h-full w-full" />
            </span>
            <span className="font-display text-lg font-bold text-white">{site.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Professionelle Reinigung in {site.address.city} und Umgebung.
          </p>
        </div>

        <div>
          <h3 className="text-base text-white">Kontakt</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {site.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className="flex items-center gap-3 hover:text-white">
                  <PhoneIcon className="h-4 w-4 shrink-0 text-brand-sky" />
                  <span className="sr-only">{phone.label}: </span>
                  {phone.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white">
                <MailIcon className="h-4 w-4 shrink-0 text-brand-sky" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white"
              >
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-sky" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.city}
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-base text-white">Bürozeiten</h3>
          <dl className="mt-4 space-y-3 text-sm">
            {site.hours.map((entry) => (
              <div key={entry.days}>
                <dt className="text-white">{entry.days}</dt>
                <dd>{entry.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <nav aria-label="Fußzeile">
          <h3 className="text-base text-white">Seiten</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="hover:text-white">
                Datenschutzrichtlinie
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Nutzungsbedingungen
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col justify-between gap-2 py-5 text-xs sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name}
          </p>
          <p>
            Website by{' '}
            <a
              href="https://www.chingis.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              Chingis Zwecker E.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
