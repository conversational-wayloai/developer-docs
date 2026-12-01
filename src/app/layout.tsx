import './globals.css';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { appName, description } from '~/config/site';
import { documentationUrl } from '~/modules/urls';

import Providers from './providers';

export const metadata: Metadata = {
  title: { default: appName, template: `%s · ${appName}` },
  description,
  icons: { icon: '/brand/favicon.png' },
  metadataBase: new URL(documentationUrl('metadataBase')),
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
