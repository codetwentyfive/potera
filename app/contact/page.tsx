import type { Metadata } from 'next';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from '@/components/icons';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Kontaktieren Sie Potera Reinigungsdienste in Kulmbach: per Kontaktformular, Telefon oder E-Mail.',
  alternates: { canonical: '/contact' },
};

const ContactPage = () => {
  return (
    <>
      <section className="bg-brand-tint">
        <div className="container-page py-14 sm:py-20">
          <p className="eyebrow">Kontakt</p>
          <h1 className="text-4xl leading-tight sm:text-5xl">Kontaktieren Sie uns</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">
            Haben Sie Fragen zu unserem Angebot? Wir sind gerne für Sie da. Füllen Sie einfach das
            Kontaktformular aus, und wir setzen uns zeitnah mit Ihnen in Verbindung. Natürlich
            können Sie uns auch telefonisch erreichen oder Sie besuchen uns direkt vor Ort – wir
            freuen uns auf Sie!
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-2xl sm:text-3xl">Schreiben Sie uns</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-8 lg:col-span-2">
            <Image
              src="/images/contact.jpg"
              alt="Reinigungswagen mit blauen Mikrofasertüchern in einem hellen Büroflur"
              width={1200}
              height={896}
              sizes="(min-width: 1024px) 420px, 100vw"
              className="rounded-2xl shadow-lg"
            />

            <div>
              <h2 className="text-xl">So erreichen Sie uns</h2>
              <ul className="mt-4 space-y-3">
                {site.phones.map((phone) => (
                  <li key={phone.href}>
                    <a href={phone.href} className="flex items-center gap-3 font-semibold text-brand-navy hover:text-brand-deep">
                      <PhoneIcon className="h-5 w-5 shrink-0 text-brand-deep" />
                      <span className="sr-only">{phone.label}: </span>
                      {phone.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 break-all font-semibold text-brand-navy hover:text-brand-deep"
                  >
                    <MailIcon className="h-5 w-5 shrink-0 text-brand-deep" />
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="flex items-center gap-3 text-xl">
                <ClockIcon className="h-5 w-5 text-brand-deep" />
                Bürozeiten
              </h2>
              <dl className="mt-4 space-y-2">
                {site.hours.map((entry) => (
                  <div key={entry.days} className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                    <dt>{entry.days}</dt>
                    <dd className="font-semibold text-brand-navy">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="flex items-center gap-3 text-xl">
                <MapPinIcon className="h-5 w-5 text-brand-deep" />
                Adresse
              </h2>
              <address className="mt-4 not-italic leading-relaxed">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}, Deutschland
              </address>
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-semibold text-brand-deep underline underline-offset-2 hover:text-brand-navy"
              >
                In Google Maps öffnen
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
