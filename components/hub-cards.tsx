import { Cards, Card } from 'fumadocs-ui/components/card';
import type { Item, Node } from 'fumadocs-core/page-tree';
import { source } from '@/lib/source';

/** Every page under `href`, in sidebar order. A section's own index page is not one of them. */
function pagesUnder(nodes: Node[], href: string, found: Item[] = []): Item[] {
  for (const node of nodes) {
    if (node.type === 'page' && node.url.startsWith(`${href}/`)) found.push(node);
    else if (node.type === 'folder') pagesUnder(node.children, href, found);
  }
  return found;
}

interface HubCardsProps {
  href: string;
}

/** One card per page in a section, in sidebar order, for section index pages. */
export function HubCards({ href }: HubCardsProps) {
  // Pages are matched by address, not by the folder's index page: a section whose
  // meta.json lists its pages explicitly has no index entry in the page tree.
  const items = pagesUnder(source.getPageTree().children, href);
  if (items.length === 0) return null;

  return (
    <Cards>
      {items.map((item) => (
        <Card
          key={item.url}
          href={item.url}
          title={item.name}
          description={item.description}
          icon={item.icon}
        />
      ))}
    </Cards>
  );
}
