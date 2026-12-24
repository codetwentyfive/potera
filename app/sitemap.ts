import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// Only routes that exist. Add new pages here when they are built.
const routes = [
  { path: '', priority: 1 },
  { path: '/about', priority: 0.8 },
  { path: '/contact', priority: 0.8 },
  { path: '/privacy', priority: 0.3 },
  { path: '/terms', priority: 0.3 },
];

const sitemap = (): MetadataRoute.Sitemap =>
  routes.map((route) => ({
    url: `${site.url}${route.path}`,
    changeFrequency: 'monthly',
    priority: route.priority,
  }));

export default sitemap;
