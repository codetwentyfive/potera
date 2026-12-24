import Link from 'next/link';

const NotFound = () => {
  return (
    <section className="section">
      <div className="container-page max-w-2xl text-center">
        <p className="eyebrow justify-center">Fehler 404</p>
        <h1 className="text-3xl sm:text-4xl">Diese Seite gibt es nicht</h1>
        <p className="mt-6 text-lg">
          Die Adresse ist möglicherweise veraltet oder falsch geschrieben.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-primary">
            Zur Startseite
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Kontakt aufnehmen
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
