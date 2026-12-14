import { defineDocs, defineConfig } from 'fumadocs-mdx/config';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins';
import { noeGrammar } from './lib/noe-grammar.mjs';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    postprocess: {
      extractLinkReferences: true,
      includeProcessedMarkdown: true,
    },
  },
});

export default defineConfig({
  mdxOptions: {
    // ```mermaid blocks become <Mermaid chart="…" />, drawn by components/mermaid.tsx.
    remarkPlugins: [remarkMdxMermaid],
    rehypeCodeOptions: {
      themes: { light: 'github-light', dark: 'github-dark' },
      // `noe` is the Noesis language; everything else loads from Shiki on demand.
      langs: [noeGrammar as never],
      fallbackLanguage: 'text',
    },
  },
});
