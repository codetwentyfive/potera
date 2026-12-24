import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Datenschutzrichtlinie',
  description: 'Datenschutzrichtlinie von Potera Reinigungsdienste.',
  alternates: { canonical: '/privacy' },
};

const PrivacyPage = () => {
  return (
    <section className="section">
      <div className="container-page prose-legal max-w-3xl">
        <p className="eyebrow">Rechtliches</p>
        <h1 className="text-4xl leading-tight sm:text-5xl">Datenschutzrichtlinie</h1>
        <p>
        Willkommen bei Potera Reinigungsdienste. Ihre Privatsphäre ist uns wichtig.
        In dieser Datenschutzrichtlinie erklären wir, wie wir Ihre personenbezogenen Daten sammeln, verwenden und schützen.
        </p>
        <h2>1. Datenerfassung</h2>
        <p>
        Wir sammeln Informationen, die Sie uns direkt zur Verfügung stellen, sowie Daten, die automatisch durch Ihre Nutzung unserer Dienste gesammelt werden.
        </p>
        <h2>2. Datenverwendung</h2>
        <p>
        Die gesammelten Daten werden verwendet, um unsere Dienstleistungen bereitzustellen, zu verbessern und anzupassen sowie um mit Ihnen zu kommunizieren.
        </p>
        <h2>3. Datensicherheit</h2>
        <p>
        Wir setzen angemessene Sicherheitsmaßnahmen ein, um Ihre Daten vor unbefugtem Zugriff, Änderung oder Verlust zu schützen.
        </p>
        <h2>4. Datenweitergabe</h2>
        <p>
        Ihre Daten werden nicht an Dritte weitergegeben, es sei denn, es ist gesetzlich vorgeschrieben oder zur Erbringung unserer Dienstleistungen erforderlich.
        </p>
        <h2>5. Ihre Rechte</h2>
        <p>
        Sie haben das Recht, Zugriff auf Ihre personenbezogenen Daten zu verlangen, diese zu korrigieren oder ihre Löschung zu beantragen. Bitte kontaktieren Sie uns, wenn Sie von diesen Rechten Gebrauch machen möchten.
        </p>
        <h2>6. Änderungen der Datenschutzrichtlinie</h2>
        <p>
        Wir behalten uns das Recht vor, diese Datenschutzrichtlinie bei Bedarf zu aktualisieren. Änderungen werden auf dieser Seite veröffentlicht.
        </p>
        <h2>Kontakt</h2>
        <p>
        Wenn Sie Fragen zu dieser Datenschutzrichtlinie haben, kontaktieren Sie uns bitte unter{' '}
        <a href="mailto:kontakt@poterareinigung.de">
        kontakt@poterareinigung.de
        </a>.
        </p>
      </div>
    </section>
  );
};

export default PrivacyPage;
