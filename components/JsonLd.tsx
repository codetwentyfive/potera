import { services, site } from '@/lib/site';

// Only facts that are shown on the site itself belong in here.
const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${site.url}/#business`,
  name: site.name,
  url: site.url,
  image: `${site.url}/images/og-image.jpg`,
  logo: `${site.url}/images/logo.svg`,
  email: site.email,
  telephone: site.phones.map((phone) => phone.href.replace('tel:', '')),
  description: `Professionelle Reinigungsdienstleistungen in ${site.address.city} und Umgebung.`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: site.address.latitude,
    longitude: site.address.longitude,
  },
  areaServed: site.serviceAreas.map((name) => ({ '@type': 'City', name })),
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '08:00',
      closes: '15:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Friday',
      opens: '08:00',
      closes: '13:30',
    },
  ],
  makesOffer: services.map((service) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: service.title, description: service.description },
  })),
};

const JsonLd = () => (
  <script
    type="application/ld+json"
    // "<" is escaped so the JSON can never close the script element.
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
  />
);

export default JsonLd;
