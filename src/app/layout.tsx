import './globals.css';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { appName, description } from '~/config/site';
import { allowIndexing, documentationUrl } from '~/modules/urls';

import Providers from './providers';

const siteImage = '/og/image.png';

export const metadata: Metadata = {
  title: { default: appName, template: `%s · ${appName}` },
  description,
  metadataBase: new URL(documentationUrl('metadataBase')),
  openGraph: { siteName: appName, type: 'website', images: siteImage },
  twitter: { card: 'summary_large_image', images: siteImage },
  ...(allowIndexing('robots metadata') ? {} : { robots: { index: false, follow: false } }),
};

const inter = Inter({
  subsets: ['latin'],
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html className={inter.className} lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
