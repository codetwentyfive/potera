import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { ArrowRightIcon } from './icons';

const HeroSection = () => {
  return (
    <section id="hero" className="bg-brand-tint">
      <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <div className="motion-safe:animate-fade-up">
          <p className="eyebrow">Reinigungsservice in {site.address.city} &amp; Umgebung</p>
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Über {site.yearsOfExperience} Jahre Erfahrung im Reinigungs&shy;service
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">
            Wir bieten professionelle Reinigungsdienste mit einem Fokus auf Qualität und
            Kundenzufriedenheit.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-primary">
              Jetzt buchen
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <Link href="/#services" className="btn btn-secondary">
              Dienstleistungen ansehen
            </Link>
          </div>
        </div>
        <div className="relative">
          {/* Offset block in brand blue behind the photo */}
          <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl bg-brand-sky sm:block" aria-hidden="true" />
          <Image
            src="/images/cleaning-team.jpg"
            alt="Zwei Reinigungskräfte putzen Fenster und Boden in einer hellen Wohnung"
            width={1152}
            height={928}
            priority
            sizes="(min-width: 1024px) 536px, 100vw"
            className="relative rounded-2xl shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
