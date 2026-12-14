import { source } from '@/lib/source';
import { BASE_URL, renderPageMarkdown } from '@/lib/llms';

export const revalidate = false;
export const dynamic = 'force-static';

export async function GET(): Promise<Response> {
  const chunks: string[] = [
    '# Noesis — Full Documentation',
    '',
    'A local language and workbench for bounded decisions.',
    '',
    `Source: ${BASE_URL}`,
    `Index: ${BASE_URL}/llms.txt`,
    '',
    '---',
    '',
  ];

  for (const page of source.getPages()) {
    chunks.push(await renderPageMarkdown(page), '', '---', '');
  }

  return new Response(chunks.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
