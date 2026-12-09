import type { MetadataRoute } from 'next';

import { source } from '~/modules/source';
import { documentationUrl } from '~/modules/urls';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = documentationUrl('sitemap.xml');

  return source.getPages().map(page => ({ url: `${origin}${page.url}` }));
}
