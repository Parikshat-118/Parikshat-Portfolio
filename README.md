# Lunar folio

A space-themed portfolio built with Next.js and React. It includes an animated Milky Way intro, a searchable project directory, research publications, a downloadable resume, and a contact form.

## Run locally

Use Node.js 20.9 or newer and npm. Open the repository folder in VS Code and run these commands in its terminal.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If that port is busy, use the local URL printed in the terminal.

## Optional settings

Copy `.env.example` to `.env.local` to configure these integrations. The site starts without API credentials.

| Variable | Purpose |
| --- | --- |
| `GITHUB_TOKEN` | Authenticates GitHub requests for the public activity counts. |
| `XAI_API_KEY` | Enables Grok responses in the Orbit guide. |
| `XAI_MODEL` | Selects the Grok model. The example uses `grok-4.7`. |

The homepage fetches current LeetCode and GitHub counts through `/api/activity`. It labels the last verified values when a provider is unavailable. The contact form submits through Formspree.

## Project layout

| Path | Contents |
| --- | --- |
| `app/` | Pages and site styles |
| `components/` | Navigation, project cards, animated intro, and contact form |
| `data/` | Project directory, research details, and resume content |
| `public/` | Images, fonts, and the downloadable resume |
| `pages/api/` | API routes for local development |
| `server/` | Activity fetching, Orbit responses, and the production Worker |

## Production build

```sh
npm run build
```

The build exports the pages to `out/` and packages the site and its API routes into `dist/server/index.js` for Worker hosting.

Image credits are available in the site's footer.
