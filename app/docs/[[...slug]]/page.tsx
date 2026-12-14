import type { Metadata } from 'next';
import {
  DocsPage,
  DocsBody,
  DocsTitle,
  DocsDescription,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import { REPO_URL } from '@/app/layout.config';
import { Icon } from '@/components/icon';
import { source } from '@/lib/source';
import { getMDXComponents } from '@/components/mdx-components';
import { PageNavFooter } from '@/components/page-nav-footer';
import { DocsStatus } from '@/components/docs-status';

type PageRef = { url: string; path: string; data: { title: string } };

function buildIssueUrl(page: PageRef) {
  const title = `Docs: ${page.data.title}`;
  const body = [
    `**Page:** ${page.data.title} (\`${page.url}\`)`,
    `**Source:** \`content/docs/${page.path}\``,
    '',
    '### What is the issue?',
    '<!-- Describe the problem, typo, or improvement you noticed. -->',
    '',
    '### Suggested fix (optional)',
    '<!-- If you have a fix in mind, share it here. -->',
  ].join('\n');
  const params = new URLSearchParams({ title, body, labels: 'docs' });
  return `${REPO_URL}/issues/new?${params.toString()}`;
}

async function readPageSource(path: string): Promise<string | null> {
  try {
    return await readFile(join(process.cwd(), 'content', 'docs', path), 'utf-8');
  } catch {
    return null;
  }
}

function getReadingTimeMinutes(content: string | null): number | null {
  if (!content) return null;
  const text = content
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/[#*`_>\-[\](){}!|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = text ? text.split(' ').filter(Boolean).length : 0;
  if (words === 0) return null;
  return Math.max(1, Math.round(words / 220));
}

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const isPortal = page.slugs.length === 0;
  const readingMinutes = getReadingTimeMinutes(await readPageSource(page.path));

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      // Pages without headings drop the TOC column and take its width.
      tableOfContent={{ style: 'clerk', enabled: !page.data.full && page.data.toc.length > 0 }}
      breadcrumb={{ enabled: !isPortal, includePage: true, includeRoot: true }}
      slots={{ footer: PageNavFooter }}
    >
      {/* The docs root renders its own hero (DocsPortal). */}
      {!isPortal && (
        <header className="noesis-docs-page-header">
          <div className="noesis-docs-page-meta not-prose">
            <DocsStatus sectionSlug={page.slugs[0]} />
            <div className="noesis-docs-page-toolbar">
              <a
                href={buildIssueUrl(page)}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Report an issue with this page on GitHub"
                className={`${buttonVariants({ color: 'secondary', size: 'sm' })} gap-1.5`}
              >
                <Icon name="bug-duotone" size={14} />
                Report issue
              </a>
              <ViewOptionsPopover markdownUrl={`${page.url}.md`} />
            </div>
          </div>
          <DocsTitle>{page.data.title}</DocsTitle>
          <DocsDescription>{page.data.description}</DocsDescription>
          <div className="noesis-docs-seal-rule not-prose">
            <span className="noesis-docs-seal" aria-hidden="true" />
            <span className="noesis-docs-seal-line" aria-hidden="true" />
            {readingMinutes !== null && (
              <p className="noesis-docs-reading-time">{readingMinutes} min read</p>
            )}
          </div>
        </header>
      )}
      <DocsBody>
        <MDX components={getMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      type: 'article',
      title: page.data.title,
      description: page.data.description,
      siteName: 'Noesis Docs',
    },
  };
}
