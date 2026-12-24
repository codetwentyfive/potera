const steps = [
  {
    title: 'Buchen',
    description: 'Wählen Sie das Datum und die Uhrzeit, zu der Ihr Profi erscheinen soll.',
    icon: '/icons/book-online.svg',
  },
  {
    title: 'Wir reinigen',
    description: 'Ein zertifizierter Reiniger kommt vorbei und reinigt Ihr Zuhause.',
    icon: '/icons/we-clean.svg',
  },
  {
    title: 'Sie entspannen',
    description:
      'Lehnen Sie sich zurück und entspannen Sie sich. Genießen Sie Ihr strahlendes Zuhause!',
    icon: '/icons/you-relax.svg',
  },
];

const HowItWorksSection = () => {
  return (
    <section id="ablauf" className="section">
      <div className="container-page">
        <p className="eyebrow">Ablauf</p>
        <h2 className="text-3xl sm:text-4xl">So funktioniert es</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl bg-brand-tint p-8">
              <span className="absolute -top-5 left-8 flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy font-display font-bold text-white">
                {index + 1}
              </span>
              {/* Single-colour icon file used as a mask so it takes the brand colour. */}
              <span
                aria-hidden="true"
                className="block h-16 w-16 bg-brand-navy [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
                style={{ maskImage: `url(${step.icon})`, WebkitMaskImage: `url(${step.icon})` }}
              />
              <h3 className="mt-5 text-xl">{step.title}</h3>
              <p className="mt-3 leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorksSection;
