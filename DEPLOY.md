# Deploying to cPanel (Application Manager)

The site is a SvelteKit app built with `@sveltejs/adapter-node`. cPanel's
**Application Manager** (Phusion Passenger) runs it by starting `app.js`, which
loads the built server in `build/`.

## Requirements (ask the host)

- **Node.js 22.17 or newer** (required by SvelteKit 3).
- Application Manager must be able to deploy on the domain visitors actually use.
  Currently `outing.union.rpi.edu` is redirected to `outing.org` by the Union
  proxy, and `outing.org` is only an alias on the cPanel account, so this needs
  IT to fix first.
- Uploads: the proxy (nginx) and Apache must allow request bodies at least as
  large as `BODY_SIZE_LIMIT` below, or large image/PDF uploads will fail.

## Folder layout on the server

```
/home/outing/
├── outingclub/            <- the app (Application Path). Safe to replace on redeploy.
│   ├── app.js
│   ├── build/
│   ├── package.json
│   └── patches/
├── outingclub-data/       <- persistent data. NEVER overwrite on redeploy.
│   ├── local.db
│   └── uploads/
│       ├── image/  images/  bgs/  pdfs/  goofyImages/
└── public_html/           <- the old PHP site (leave alone until switching over)
```

Keep both folders **outside** `public_html`.

## First deploy

1. **Update the database schema locally** (it must match the code):
   ```sh
   bun run db:push
   ```
2. **Build locally** (shared hosting often runs out of memory building):
   ```sh
   bun install
   bun run build
   ```
3. **Upload** to `/home/outing/outingclub/` (zip them, upload with File Manager, extract):
   - `app.js`
   - `build/` (whole folder)
   - `package.json`
   - `patches/`
4. **Upload data** to `/home/outing/outingclub-data/` (first deploy only!):
   - `local.db`
   - the `uploads/` folder
5. **Application Manager → Register Application**
   - Application Name: `outingclub`
   - Deployment Domain: the site's domain
   - Base Application URL: `/` (or a test path like `/new` while testing; see note below)
   - Application Path: `outingclub`
   - Deployment Environment: Production
   - Environment Variables:

     | Name                 | Value                                                      |
     | -------------------- | ---------------------------------------------------------- |
     | `ORIGIN`             | `https://outing.org` (the exact URL visitors use)          |
     | `BETTER_AUTH_SECRET` | a new random string, e.g. output of `openssl rand -hex 32` |
     | `DATABASE_URL`       | `file:/home/outing/outingclub-data/local.db`               |
     | `UPLOAD_DIR`         | `/home/outing/outingclub-data/uploads`                     |
     | `BODY_SIZE_LIMIT`    | `25M` (max upload size; default is only 512K)              |
     | `GOOGLE_API_KEY`     | API key for the Cairn archive (see below)                  |
     | `CAIRN_FOLDER_ID`    | ID of the Cairn Google Drive folder (see below)            |

6. Click **Ensure Dependencies** (runs `npm install` for production packages).
7. **Restart** the app and visit the site.

If the old PHP site's `public_html/.htaccess` rewrites the app's URL, add an
exclusion near the top, like the existing `nodetest` one:
`RewriteRule ^new(/.*)?$ - [L]`

> **Base URL note:** the app assumes it lives at `/`. Running it under a
> sub-path like `/new` would need SvelteKit's `paths.base` set and is only
> suitable for a quick smoke test.

## Redeploying

1. `bun run db:push` locally if the schema changed, **and apply the same change to
   the server's database** (download `outingclub-data/local.db`, run
   `DATABASE_URL=file:./downloaded.db bun run db:push`, upload it back while the
   app is stopped). Do not overwrite the server DB with your local one, or you'll
   lose real sign-ups and users.
2. `bun run build`
3. Replace `build/` (and `package.json`/`patches/` if dependencies changed) in
   `/home/outing/outingclub/`. Never touch `outingclub-data/`.
4. If dependencies changed: **Ensure Dependencies**.
5. **Restart** in Application Manager.

## Running the production build locally

```sh
bun run build
ORIGIN=http://localhost:3000 BETTER_AUTH_SECRET=dev-secret-at-least-32-characters \
DATABASE_URL=file:local.db BODY_SIZE_LIMIT=25M node app.js
```

## Uploaded files

Files managed by `/manage/files` live in `UPLOAD_DIR` (default `./uploads`), not
`static/`. Anything in `static/` is frozen into the build at build time, so
uploads there would never show up in production. `src/lib/server/uploads.ts`
serves `/image/`, `/images/`, `/bgs/`, `/pdfs/` and `/goofyImages/` from
`UPLOAD_DIR` at runtime. Back up `outingclub-data/` regularly.

## The Cairn archive (Google Drive)

`/cairn` lists every issue in a public Google Drive folder and shows them with
Google's built-in viewer. New files dropped into the folder appear on the site
within about 5 minutes, with no upload or redeploy needed.

### One-time setup

1. **Use a club-owned Google account** (not a personal one) so the archive
   survives officers graduating.
2. **Create the folder** (e.g. `The Cairn`) and upload the issues. Subfolders
   (e.g. by decade) are fine, up to 3 levels deep.
3. **Share it:** Share → General access → _Anyone with the link_ → _Viewer_.
4. **Copy the folder ID** from its URL:
   `https://drive.google.com/drive/folders/<THIS PART>` → `CAIRN_FOLDER_ID`.
5. **Create an API key** (same club Google account):
   1. Go to <https://console.cloud.google.com/>, create a project (e.g. `outing-club-site`).
   2. _APIs & Services → Library_ → enable **Google Drive API**.
   3. _APIs & Services → Credentials → Create credentials → API key_.
   4. Edit the key: under _API restrictions_, choose _Restrict key_ → **Google Drive API** only.
   5. Put it in `GOOGLE_API_KEY`. No billing account is needed for this.
6. Add both variables in Application Manager (and in your local `.env`), then restart.

### Naming files

Name each issue `YEAR_MONTH`, e.g. `1975_03.pdf` → "March 1975". Extras after
the date are shown as a note:

| Filename            | Shown as                   |
| ------------------- | -------------------------- |
| `1946_11.pdf`       | November 1946              |
| `1969_11_faded.pdf` | November 1969 (Faded scan) |
| `2020_05 1.pdf`     | May 2020 (Part 1)          |
| `1950.pdf`          | 1950                       |

The page address is the filename without `.pdf` (`/cairn/1946_11`), and old
links like `/cairn/1946_11.pdf` still work. Google Docs/Sheets in the folder
are ignored. Use PDFs.

Note: because the folder is link-shared, the files are public to anyone who has
the folder link or an issue's Drive link.
