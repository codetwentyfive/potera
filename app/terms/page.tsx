import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nutzungsbedingungen',
  description: 'Nutzungsbedingungen von Potera Reinigungsdienste.',
  alternates: { canonical: '/terms' },
};

const TermsPage = () => {
  return (
    <section className="section">
      <div className="container-page prose-legal max-w-3xl">
        <p className="eyebrow">Rechtliches</p>
        <h1 className="text-4xl leading-tight sm:text-5xl">Nutzungsbedingungen</h1>
        <p>
        Durch die Nutzung unserer Dienstleistungen stimmen Sie den folgenden Bedingungen zu:
        </p>
        <h2>1. Leistungsbeschreibung</h2>
        <p>
        Potera Reinigungsdienste bietet professionelle Reinigungsdienstleistungen für Ihr Zuhause und Ihr Unternehmen.
        </p>
        <h2>2. Vertragsabschluss</h2>
        <p>
        Ein Vertrag kommt zustande, sobald Sie ein Angebot annehmen und wir die Dienstleistung erbringen.
        </p>
        <h2>3. Preise und Zahlung</h2>
        <p>
        Die Preise für unsere Dienstleistungen sind in der jeweiligen Angebotsunterlage angegeben. Zahlungen sind innerhalb von 14 Tagen nach Rechnungsstellung fällig.
        </p>
        <h2>4. Haftung</h2>
        <p>
        Potera Reinigungsdienste haftet nur für Schäden, die durch vorsätzliches oder grob fahrlässiges Verhalten verursacht wurden.
        </p>
        <h2>5. Vertragsdauer und Kündigung</h2>
        <p>
        Verträge werden auf unbestimmte Zeit geschlossen und können von beiden Seiten mit einer Frist von 30 Tagen gekündigt werden.
        </p>
        <h2>6. Änderungen der Nutzungsbedingungen</h2>
        <p>
        Wir behalten uns das Recht vor, diese Nutzungsbedingungen jederzeit zu ändern. Änderungen werden auf dieser Seite veröffentlicht.
        </p>
        <h2>Kontakt</h2>
        <p>
        Bei Fragen zu diesen Nutzungsbedingungen kontaktieren Sie uns bitte unter{' '}
        <a href="mailto:kontakt@poterareinigung.de">
        kontakt@poterareinigung.de
        </a>.
        </p>
      </div>
    </section>
  );
};

export default TermsPage;
