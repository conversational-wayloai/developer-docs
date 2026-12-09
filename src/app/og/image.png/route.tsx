import { description } from '~/config/site';
import { shareImage } from '~/modules/brand';

export const revalidate = false;

// A route with a `.png` path, not `opengraph-image.tsx`: that convention exports an
// extensionless file, which the S3 sync uploads without an image content type.
export function GET() {
  return shareImage({ title: 'Developer documentation', description });
}
