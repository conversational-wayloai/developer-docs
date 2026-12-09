import { notFound } from 'next/navigation';

import { shareImage } from '~/modules/brand';
import { source } from '~/modules/source';
import { imageUrl } from '~/modules/urls';

export const revalidate = false;

export function generateStaticParams() {
  return source.getPages().map(page => ({
    slug: imageUrl(page).segments,
  }));
}

export async function GET(_request: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1));

  if (!page) notFound();

  return shareImage({ title: page.data.title, description: page.data.description });
}
