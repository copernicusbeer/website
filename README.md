# Copernicus Beer

Copernicus Beer is a shared beer brand with 24 owners. This site shows the beers, venues and owner pages behind the printed QR codes. Visitors can request a pickup or send a message.

The website uses Next.js App Router, React, TypeScript, next-intl, Tailwind CSS and Three.js.
The Dutch site starts at `/nl/`. The English site starts at `/en/`.
For paths without a language, the proxy checks the language cookie and then the browser language. It defaults to Dutch.

## Local development

Use the Node version from `.node-version`. Corepack selects the pnpm version from `package.json`.
No environment file or service key is necessary.

```sh
nvm install
nvm use
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Run the commands from the repository root. If you use another Node manager, select the version in `.node-version` and skip the nvm commands.
Open the URL that Next.js prints, usually [localhost:3000](http://localhost:3000). Check `/nl/`, `/en/` and `/qr01/`. The QR link should redirect to the localized owner page.
To use port 3002, run `pnpm --filter web dev --port 3002` instead of `pnpm dev`.
Run `pnpm check` before you push. GitHub Actions runs the same checks.

| Command       | Result                                                               |
| ------------- | -------------------------------------------------------------------- |
| `pnpm format` | Format files with Oxfmt.                                             |
| `pnpm check`  | Check formatting, types, lint rules, tests and the production build. |
| `pnpm build`  | Prerender the pages and build both form APIs.                        |
| `pnpm start`  | Start the production Next.js server.                                 |

## Order and contact email

On Vercel, the build uses `VERCEL_PROJECT_PRODUCTION_URL` for canonical links, social cards and the sitemap. It falls back to `VERCEL_URL` and then `http://localhost:3000`. Set `SITE_URL` to a full origin such as `https://www.example.org` to override this choice. Rebuild after a domain change. The build generates `/robots.txt`, `/sitemap.xml`, `/llms.txt` and a preview for each language and page, for example `/previews/en/home.png`.

Deploy the app with a Next.js server. The pages stay static. The routes `POST /api/order/` and `POST /api/contact/` need a server.
Vercel BotID protects both routes. `src/instrumentation-client.ts` lists the protected paths. `submitMail` rejects a bot with status 403. BotID works only on Vercel and needs no environment variable. In local development, `checkBotId()` always reports a human.
Set `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` and `SMTP_FROM` in the server environment.
Use an approved sender address for `SMTP_FROM`. Set `SMTP_PORT` to 465 for implicit TLS (the default) or 587 for STARTTLS.
Without SMTP credentials, the development server validates both forms and shows a preview of the confirmation. It does not send email. Production returns an error if credentials are missing.
To test delivery, copy [the example](apps/web/.env.example) with `cp -n apps/web/.env.example apps/web/.env.local`. Set the values in the local file and restart the server. Use an SMTP capture service for tests. The recipient stays the same when you change the sender. Keep the local file out of Git.
The server sends requests to the contact address in `_content/data/siteLinks.ts`.
Reply to the message to contact the customer. The site takes no payment.
Keep prices and deposits in euro cents in `_order/data/packs.ts`.

## Where to make changes

- Edit the two message files in `apps/web/messages` together. The server renders translated copy and metadata into HTML at build time.
- Keep locale settings in `apps/web/src/i18n`. Add localized pages below `apps/web/src/app/[locale]`.
- Put landing components in `apps/web/src/app/_landing/components`. Keep shared QR data and links in `apps/web/src/app/_content/data`. Keep shared design tokens in `apps/web/src/app/globals.css`.
- Group files by feature. Use `components` for views, `hooks` for React hooks, `data` for shared values, `utils` for calculations and `server` for request handling. Keep tests next to the files they cover.
- Use `_mail/hooks/useSubmission.ts` for form mutations. Keep email delivery on the server.
- Reuse the controls in `_ui/components`. The select, checkbox, radio buttons and quantity fields use Base UI. Keep page text and labels in the translation files.
- Select a fluid text size from `text-caption`, `text-story`, `text-copy`, `text-lead`, `text-subhead`, `text-heading` and `text-page`. Use `px-gutter` for page edges and `py-section` or `py-editorial` for section spacing. Register new theme names in `_ui/utils/twMerge.ts`.
- Use Tailwind utilities for layout. Keep the orbit, shadows and scroll effects in the landing styles and animation modules.
- Edit the bottle, can, printed label and foam in `_product/graphics`. The client loads the renderer separately. Browsers without WebGL use the stills in `apps/web/public/images`.
- Keep the printed QR paths and historical URLs in `_pages/data/paths.ts`. All beer, order and venue pages must work without the previous site.

See [AGENTS.md](AGENTS.md) for shared Codex and Claude guidance.
