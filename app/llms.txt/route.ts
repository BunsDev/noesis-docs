import { source } from '@/lib/source';
import { llms } from 'fumadocs-core/source/llms';
import { BASE_URL } from '@/lib/llms';

export const revalidate = false;
export const dynamic = 'force-static';

export async function GET(): Promise<Response> {
  const index = await llms(source).index();

  const header = [
    '# Noesis',
    '',
    'A local language and workbench for bounded decisions.',
    '',
    `> Full docs with page content: ${BASE_URL}/llms-full.txt`,
    `> Append .md to any docs URL for clean Markdown, e.g. ${BASE_URL}/docs/guide/getting-started.md`,
    '',
  ].join('\n');

  return new Response(header + index, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
