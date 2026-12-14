import { defineDocs, defineConfig } from 'fumadocs-mdx/config';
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
    rehypeCodeOptions: {
      themes: { light: 'github-light', dark: 'github-dark' },
      // `noe` is the Noesis language; everything else loads from Shiki on demand.
      langs: [noeGrammar as never],
      fallbackLanguage: 'text',
    },
  },
});
