import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckIcon } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Über uns',
  description:
    'Potera ist Ihr zuverlässiger Partner für professionelle Reinigungsdienstleistungen für Unternehmen und Privathaushalte in Kulmbach und Umgebung.',
  alternates: { canonical: '/about' },
};

const values = ['Zuverlässig', 'Professionell', 'Qualität', 'Erfahren'];

const experiences = [
  { company: 'Edeka', description: 'Langjährige Erfahrung in der Einzelhandelsreinigung' },
  { company: 'Karstadt', description: 'Spezialisiert auf Kaufhausreinigung' },
  { company: 'Kaufland', description: 'Professionelle Supermarktreinigung' },
  { company: 'Aldi', description: 'Experten für Filialreinigung' },
];

const promises = [
  {
    title: 'Erprobte und professionelle Reinigung',
    text: 'Wir garantieren Ihnen eine erstklassige Reinigungserfahrung. Unser Team besteht aus erfahrenen und professionellen Reinigungsexperten, die sich bemühen, Ihre Räume sauber und hygienisch zu halten.',
  },
  {
    title: 'Qualitätsgarantie',
    text: 'Wir sind stolz auf unsere Arbeit und garantieren Ihnen eine Reinigung von höchster Qualität. Wenn Sie nicht zufrieden sind, arbeiten wir mit Ihnen zusammen, um sicherzustellen, dass Ihre Anforderungen erfüllt werden.',
  },
  {
    title: 'Verbindliche Dienstleistungen',
    text: 'Wir bieten Ihnen verbindliche und zuverlässige Dienstleistungen an. Unser Team ist immer pünktlich und bereit, Ihre Reinigungsbedürfnisse zu erfüllen.',
  },
];

const AboutPage = () => {
  return (
    <>
      <section className="bg-brand-tint">
        <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Über uns</p>
            <h1 className="text-4xl leading-tight sm:text-5xl">Ihr Partner für saubere Räume</h1>
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              <p>
                Potera ist Ihr zuverlässiger Partner für professionelle Reinigungsdienstleistungen.
                Seit unserer Gründung haben wir uns darauf spezialisiert, hochwertige
                Reinigungslösungen für Unternehmen und Privathaushalte anzubieten.
              </p>
              <p>
                Unser engagiertes Team besteht aus erfahrenen Fachkräften, die mit modernsten
                Techniken und umweltfreundlichen Reinigungsmitteln arbeiten. Wir legen großen Wert
                auf Qualität, Zuverlässigkeit und Kundenzufriedenheit.
              </p>
              <p>
                Mit Potera entscheiden Sie sich für einen Partner, der Ihre individuellen
                Bedürfnisse versteht und maßgeschneiderte Lösungen anbietet. Lassen Sie uns
                gemeinsam für eine saubere und gesunde Umgebung sorgen.
              </p>
            </div>
            <ul className="mt-8 flex flex-wrap gap-3">
              {values.map((value) => (
                <li
                  key={value}
                  className="rounded-full bg-white px-4 py-2 font-display text-sm font-semibold text-brand-navy shadow-sm"
                >
                  {value}
                </li>
              ))}
            </ul>
          </div>
          <Image
            src="/images/about-us.jpg"
            alt="Drei Reinigungskräfte im Gespräch in einem Büroflur"
            width={1152}
            height={928}
            priority
            sizes="(min-width: 1024px) 536px, 100vw"
            className="rounded-2xl shadow-xl"
          />
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <p className="eyebrow">Referenzen</p>
          <h2 className="text-3xl sm:text-4xl">Unsere Erfahrungen</h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.map((experience) => (
              <li key={experience.company} className="border-l-4 border-brand-sky pl-5">
                <h3 className="text-xl">{experience.company}</h3>
                <p className="mt-2 leading-relaxed">{experience.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page">
          <p className="eyebrow">Versprechen</p>
          <h2 className="text-3xl sm:text-4xl">Unser Versprechen</h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {promises.map((promise) => (
              <li key={promise.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-tint text-brand-deep">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl">{promise.title}</h3>
                <p className="mt-3 leading-relaxed">{promise.text}</p>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-primary mt-12">
            Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
