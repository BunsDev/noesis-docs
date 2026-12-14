'use client';

import { useMemo } from 'react';
import { usePathname } from 'fumadocs-core/framework';
import Link from 'fumadocs-core/link';
import { useFooterItems } from 'fumadocs-ui/utils/use-footer-items';
import type { ComponentProps } from 'react';
import type * as PageTree from 'fumadocs-core/page-tree';
import { Icon } from '@/components/icon';

type FooterItem = Pick<PageTree.Item, 'name' | 'description' | 'url'>;

interface Props extends ComponentProps<'nav'> {
  items?: { previous?: FooterItem; next?: FooterItem };
}

export function PageNavFooter({ items, className, ...rest }: Props) {
  const list = useFooterItems();
  const pathname = usePathname();

  const { previous, next } = useMemo(() => {
    if (items) return items;
    const idx = list.findIndex((item) => item.url === pathname);
    if (idx === -1) return { previous: undefined, next: undefined };
    return { previous: list[idx - 1], next: list[idx + 1] };
  }, [list, items, pathname]);

  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Page navigation"
      className={`noesis-page-nav not-prose ${className ?? ''}`}
      {...rest}
    >
      {previous ? (
        <Link href={previous.url} className="noesis-page-nav-link">
          <span className="noesis-page-nav-label">
            <Icon name="arrow-left-bold" size={11} />
            Previous
          </span>
          <span className="noesis-page-nav-title">{previous.name}</span>
        </Link>
      ) : (
        <span className="noesis-page-nav-spacer" />
      )}
      {next ? (
        <Link href={next.url} className="noesis-page-nav-link" data-direction="next">
          <span className="noesis-page-nav-label">
            Next
            <Icon name="arrow-right-bold" size={11} />
          </span>
          <span className="noesis-page-nav-title">{next.name}</span>
        </Link>
      ) : null}
    </nav>
  );
}
