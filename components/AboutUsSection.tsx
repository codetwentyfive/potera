import Image from 'next/image';
import Link from 'next/link';
import { CheckIcon } from './icons';

const promises = ['100% Zufriedenheit', 'Versichert und verlässlich', 'Qualitätsdienste'];

const AboutUsSection = () => {
  return (
    <section id="about" className="section">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <Image
          src="/images/about-us.jpg"
          alt="Drei Reinigungskräfte im Gespräch in einem Büroflur"
          width={1152}
          height={928}
          sizes="(min-width: 1024px) 536px, 100vw"
          className="rounded-2xl shadow-lg"
        />
        <div>
          <p className="eyebrow">Über uns</p>
          <h2 className="text-3xl sm:text-4xl">Wir sind anders in der Reinigungsbranche</h2>
          <p className="mt-6 text-lg leading-relaxed">
            Bei Potera glauben wir daran, erstklassige Reinigungsdienste mit einer persönlichen Note
            zu liefern. Unser Team ist bestrebt, Ihre Räume zum Strahlen zu bringen und gleichzeitig
            die Kundenzufriedenheit zu gewährleisten.
          </p>
          <ul className="mt-6 space-y-3">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-3 font-semibold text-brand-navy">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-tint text-brand-deep">
                  <CheckIcon className="h-4 w-4" />
                </span>
                {promise}
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn btn-secondary mt-8">
            Mehr erfahren
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
