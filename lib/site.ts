// Single source of truth for company facts used across pages, metadata and structured data.
export const site = {
  name: 'Potera Reinigungsdienste',
  shortName: 'Potera',
  url: 'https://www.poterareinigung.de',
  yearsOfExperience: 25,
  email: 'kontakt@poterareinigung.de',
  phones: [
    { label: 'Mobil', display: '+49 176 3274 7881', href: 'tel:+4917632747881' },
    { label: 'Festnetz', display: '+49 9221 39 50562', href: 'tel:+4992213950562' },
  ],
  address: {
    street: 'Blumenstraße 5',
    postalCode: '95326',
    city: 'Kulmbach',
    region: 'Bayern',
    country: 'DE',
    latitude: 50.102,
    longitude: 11.4478,
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Blumenstra%C3%9Fe+5%2C+95326+Kulmbach',
  },
  hours: [
    { days: 'Montag – Donnerstag', time: '8:00 – 15:30 Uhr' },
    { days: 'Freitag', time: '8:00 – 13:30 Uhr' },
    { days: 'Samstag – Sonntag', time: 'Geschlossen' },
  ],
  serviceAreas: ['Kulmbach', 'Bayreuth', 'Neuenmarkt', 'Burgkunstadt', 'Lichtenfels', 'Kronach'],
} as const;

export const navItems = [
  { label: 'Startseite', href: '/' },
  { label: 'Über uns', href: '/about' },
  { label: 'Dienstleistungen', href: '/#services' },
  { label: 'Kontakt', href: '/contact' },
] as const;

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    title: 'Unterhaltsreinigung',
    description:
      'Sauberkeit und Zuverlässigkeit. Unser Unterhaltsservice sorgt für glänzende Ergebnisse, Tag für Tag!',
    icon: '/icons/maintenance-cleaning.svg',
  },
  {
    title: 'Büroreinigung',
    description:
      'Erhalten Sie eine saubere und produktive Arbeitsumgebung mit unserer Büroreinigung.',
    icon: '/icons/office-cleaning.svg',
  },
  {
    title: 'Fassadenreinigung',
    description:
      'Reinigen und pflegen Sie die Außenflächen Ihres Gebäudes für einen erstklassigen Eindruck.',
    icon: '/icons/facade-cleaning.svg',
  },
  {
    title: 'Grundreinigung',
    description: 'Wir bieten bequeme Grundreinigungsservices, um Ihnen Zeit zu sparen.',
    icon: '/icons/cleaning-icon.svg',
  },
];
