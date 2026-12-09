import type { MetadataRoute } from 'next';

import { allowIndexing, documentationUrl } from '~/modules/urls';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing('robots.txt')) return { rules: { userAgent: '*', disallow: '/' } };

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${documentationUrl('robots.txt')}/sitemap.xml`,
  };
}
