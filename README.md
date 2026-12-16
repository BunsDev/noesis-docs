# Noesis Docs

The manual for [Noesis](https://github.com/BunsDev/noesis) 0.4.0: the typed language, the native CLI, analysis and projects, the local workbench, the desktop editor, the runtime and ledger, the Node SDK, and the loopback API.

The layout and visual design follow [OpenCoven/coven-docs](https://github.com/OpenCoven/coven-docs): the same Next.js and Fumadocs stack, type system, page header, sidebar, and portal structure, with Noesis content and marks.

## Run it

Requires Node 22.6 or later, pnpm 10, and [Gitleaks 8.30.1](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1) on your `PATH` for commits (`brew install gitleaks` on macOS).

```sh
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The landing page is `/`, the manual starts at `/docs`.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Development server with live reload |
| `pnpm check` | Content contract check, then TypeScript |
| `pnpm build` | `pnpm check`, then a production build |
| `pnpm start` | Serve the production build |
| `pnpm icons` | Regenerate `components/icon-data.ts` from the Phosphor icon set |
| `pnpm secrets:check` | Scan the Git index for secrets and private files |
| `pnpm test:hooks` | Exercise the pre-commit hook in disposable repositories |
| `pnpm hooks:install` | Enable the pre-commit hook in this clone |

The site builds and renders with no network: fonts are bundled under `app/fonts`, icons are inlined, and search is built in.

## Layout

| Path | Holds |
| --- | --- |
| `content/docs/<section>/` | MDX pages and a `meta.json` that fixes the sidebar order |
| `docs/site-manifest.json` | Sections, stability labels, and the source path each section is written from |
| `app/` | Routes, the landing page, global styles, and bundled fonts |
| `components/` | Portal, hub cards, status header, sidebar rails, icons, diagrams |
| `public/editor/`, `public/projects/` | Screenshots of the desktop editor and the Projects view, generated in the Noesis repository |
| `lib/noe-grammar.mjs` | Syntax highlighting for `noe` code fences |
| `scripts/check-content.mjs` | The content contract check |
| `scripts/check-secrets.mjs`, `.githooks/` | The pre-commit secret check |

## Writing pages

- Frontmatter needs a `title` and a one-sentence `description`. The layout renders the title, so a page never starts with an H1.
- Add a new page to its section's `meta.json`, or the check fails.
- Use absolute links (`/docs/cli/run`). The check resolves every internal link and heading fragment.
- Fence Noesis programs as `noe`. Runnable shell examples use `target/release/noesis`, because the binary is not on `PATH`.
- A section index page renders `<HubCards href="/docs/<section>" />` to list its pages.
- Draw a diagram with a `mermaid` code fence. `components/mermaid.tsx` renders it in the browser in the site's light or dark colours. Keep diagrams top-down (`flowchart TB`) so they stay readable in the page column.
- Screenshots live under `public/<section>/` and are referenced with an absolute path (`/editor/window.png`).
- Write against the 0.4.0 source. Where a README and the source disagree, the source wins, and the page says what was actually observed.

## Secret checks

Every commit is checked before it is created. `pnpm install` points this clone's `core.hooksPath` at `.githooks`, and the pre-commit hook runs `scripts/check-secrets.mjs`. Each clone needs that setup once. Confirm it with `git config --get core.hooksPath`, which should print `.githooks`.

The check inspects the complete staged snapshot, not the working tree:

- **Private paths are rejected by name:** environment files, `.vercel` and `.noesis` directories, `.netrc`, private keys and certificates, and SQLite databases, even after a forced add.
- **Content is scanned with Gitleaks:** its default rules, plus one rule that blocks a registry credential written into `.npmrc`. Inline allow comments and local ignore files are not honored.
- **Output is redacted:** a finding prints the path, line and rule, never the matching value.
- **It fails closed:** a missing scanner, an unreadable index or a scanner error stops the commit.

If hooks were already configured, they are preserved and `pnpm hooks:install` reports the conflict. Chain the check from your own pre-commit hook:

```sh
.githooks/pre-commit || exit 1
```

CI runs the same index scan, a scan of the full history, and the hook tests on every pull request and on `main`, because a local hook can be skipped.

The single exception in `.gitleaks.toml` is the request key shown on the records page: a SHA-256 digest of the shipped example, limited to that rule, path and exact value. Never add a real credential to an allowlist. Pattern matching cannot find every secret, and the check does not read commit messages or untracked files, so review a change before pushing it.

If a commit is blocked, unstage the file with `git restore --staged -- PATH` or replace the value with synthetic data, stage the fix, and run `pnpm secrets:check`. If a real credential was ever pushed, revoke it at its issuer first. Removing the latest copy leaves earlier commits intact.

## Machine-readable output

- `/llms.txt` is an index of every page.
- `/llms-full.txt` is the whole manual as one text file.
- Append `.md` to any docs URL for that page as Markdown.

Set `NEXT_PUBLIC_BASE_URL` to the deployed origin so these files carry absolute links. It defaults to `http://localhost:3000`.

## Fonts

Inter, EB Garamond, and JetBrains Mono are bundled under the SIL Open Font License. See `app/fonts/README.md`.
