# Copernicus Beer

This workspace builds the Dutch and English site with Next.js, React and TypeScript.
Codex reads this file. Claude Code reads it through the link at `CLAUDE.md`.
Edit shared skills in `.agents/skills/`. The link at `.claude/skills` exposes the same files.

## First checkout

Read [the setup guide](README.md). Run `corepack enable` and `pnpm install --frozen-lockfile` from the root with the Node version in `.node-version`. Run `pnpm dev` and open `/nl/` and `/en/` on the printed URL.
Leave SMTP unset for local testing. The forms then validate requests and show a preview in development.
Use `pnpm check` to run the same checks as CI.

## Start a task

Read the skills for your task before editing.

- [House style](.agents/skills/house-style/SKILL.md) covers TypeScript, React and tests.
- [Code organization](.agents/skills/code-organization/SKILL.md) covers placement, new flows and refactors.
- [Accessibility](.agents/skills/a11y/SKILL.md) covers UI, motion and keyboard controls.
- [Technical English](.agents/skills/asd-ste100/SKILL.md) covers documentation, comments and Git messages.
- [Code review](.agents/skills/code-review/SKILL.md) covers reviews.
- [Commit](.agents/skills/commit/SKILL.md) covers commits.

## Site boundaries

Use the shared components in `_ui/components` and Base UI for interactive form controls. Use the Tailwind theme in `globals.css` for type and spacing. Combine conditional classes with `_ui/utils/twMerge.ts`.
Use `Typography` for shared text styles. Use default exports except where Next.js requires named exports.
Use one translator per component. If a component uses several namespaces, use the full keys with one translator.
Run `pnpm format` to sort Tailwind classes in JSX, `tv` and `twMerge`. Run `pnpm lint` to check utility names against the site theme.
Keep routes in `apps/web/src/app`. Keep the landing feature in `_landing`.
The site must build static pages without credentials.
Keep the page text available before WebGL starts.
Use approved facts for beer, ownership, venues and availability.
Update both languages when a fact changes.
Keep the QR destinations compatible with printed labels.
Preserve the red cap, cream background and split Huzzah finale during technical changes.

## Commands

Use the Node version in `.node-version`. Run commands at the workspace root.
Corepack reads the pnpm version from `package.json`.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev
corepack pnpm format
corepack pnpm format:check
corepack pnpm typecheck
corepack pnpm lint
corepack pnpm test
corepack pnpm build
```

## Verification

Run the formatter before the final checks. Run the format check, type check, lint and tests.
Build after changes to routes, assets, dependencies or rendering.
Check affected pages in a browser. Report missing checks and failures.
Inspect the diff for debug code, unrelated changes and private data.
Keep secrets, personal settings and build output out of Git.
Get approval before production deployment.

## Translations

Use next-intl for site text and metadata. Keep the keys in apps/web/messages/nl.json and en.json in sync.
Keep locale routing and request configuration in apps/web/src/i18n.
