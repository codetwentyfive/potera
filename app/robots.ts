import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
  sitemap: `${site.url}/sitemap.xml`,
});

export default robots;
