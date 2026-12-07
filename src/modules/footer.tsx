import { cn } from 'cn';
import type { Item } from 'fumadocs-core/page-tree';
import { findNeighbour } from 'fumadocs-core/page-tree';

import { source } from '~/modules/source';

// Mirrors fumadocs-openapi's `MethodLabel`, which the package doesn't export.
const METHOD_COLORS: Record<string, string> = {
  DELETE: 'text-red-600 dark:text-red-400',
  GET: 'text-green-600 dark:text-green-400',
  PATCH: 'text-orange-600 dark:text-orange-400',
  POST: 'text-blue-600 dark:text-blue-400',
  PUT: 'text-yellow-600 dark:text-yellow-400',
};

/**
 * A reference page's own description is the operation's full Markdown, too long for a card: show
 * its method and path instead, with the summary below.
 */
function footerItem(item: Item | undefined): Item | undefined {
  if (!item) return undefined;

  const page = source.getPages().find(entry => entry.url === item.url);

  if (page?.type !== 'openapi') return item;

  const [operation] = page.data.getOpenAPIPageProps().operations ?? [];

  if (!operation) return item;

  const method = operation.method.toUpperCase();

  return {
    ...item,
    name: (
      <span className="inline-flex flex-wrap items-baseline gap-x-2">
        <span className={cn('font-mono font-medium', METHOD_COLORS[method])}>{method}</span>
        <code className="break-all">{operation.path}</code>
      </span>
    ),
    description: page.data.title,
  };
}

/** The previous and next cards under a page. */
export function footerItems(url: string) {
  const { next, previous } = findNeighbour(source.pageTree, url);

  return { next: footerItem(next), previous: footerItem(previous) };
}
