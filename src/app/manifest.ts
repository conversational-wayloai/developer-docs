import type { MetadataRoute } from 'next';

import { appName, description } from '~/config/site';
import { brandColors } from '~/modules/brand';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: appName,
    short_name: 'Waylo Docs',
    description,
    start_url: '/get-started',
    display: 'browser',
    theme_color: brandColors.ink,
    background_color: brandColors.ink,
    icons: [
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
