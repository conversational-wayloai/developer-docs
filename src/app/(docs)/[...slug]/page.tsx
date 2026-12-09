import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { appName } from '~/config/site';
import { footerItems } from '~/modules/footer';
import { getMDXComponents } from '~/modules/mdx';
import { source } from '~/modules/source';
import { imageUrl, markdownPath } from '~/modules/urls';

import { OpenAPIPage } from '~/components/ApiPage';

export async function generateMetadata({ params }: PageProps<'/[...slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage(slug);

  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    // A page's `openGraph` replaces the layout's whole object, not single fields.
    openGraph: {
      siteName: appName,
      type: 'article',
      images: imageUrl(page).url,
    },
    twitter: {
      images: imageUrl(page).url,
    },
  };
}

export async function generateStaticParams() {
  return source.generateParams();
}

export default async function Page({ params }: PageProps<'/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(slug);

  if (!page) notFound();

  const pageMarkdownUrl = markdownPath(page.url);
  const footer = { items: footerItems(page.url) };

  if (page.type === 'openapi') {
    return (
      <DocsPage footer={footer} full>
        <DocsTitle>{page.data.title}</DocsTitle>
        {/* No description: the operation renders it, Markdown included, as its first block. */}
        <div className="flex flex-row gap-2 items-center border-b pb-6">
          <MarkdownCopyButton markdownUrl={pageMarkdownUrl} />
          <ViewOptionsPopover markdownUrl={pageMarkdownUrl} />
        </div>
        <DocsBody>
          <OpenAPIPage {...page.data.getOpenAPIPageProps()} />
        </DocsBody>
      </DocsPage>
    );
  }

  const MDX = page.data.body;

  return (
    <DocsPage footer={footer} full={page.data.full} toc={page.data.toc}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex flex-row gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={pageMarkdownUrl} />
        <ViewOptionsPopover markdownUrl={pageMarkdownUrl} />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}
