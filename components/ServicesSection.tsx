import { services } from '@/lib/site';

const ServicesSection = () => {
  return (
    <section id="services" className="section bg-slate-50">
      <div className="container-page">
        <p className="eyebrow">Leistungen</p>
        <h2 className="text-3xl sm:text-4xl">Unsere Dienstleistungen</h2>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow duration-200 hover:shadow-lg"
            >
              {/* The icon files are single-colour, so they are used as a mask and tinted here. */}
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-tint">
                <span
                  aria-hidden="true"
                  className="h-7 w-7 bg-brand-deep [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
                  style={{ maskImage: `url(${service.icon})`, WebkitMaskImage: `url(${service.icon})` }}
                />
              </span>
              <h3 className="mt-5 hyphens-auto text-xl">{service.title}</h3>
              <p className="mt-3 leading-relaxed">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServicesSection;
