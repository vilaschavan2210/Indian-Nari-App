import { MetadataRoute } from 'next';
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/cart', '/api/', '/_next/'],
    },
    sitemap: 'https://indian-nari-app.vercel.app/sitemap.xml',
  };
}
