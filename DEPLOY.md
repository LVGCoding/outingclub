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
3. **Get the app files into `/home/outing/outingclub/`.** Use "Automatic
   deploys" below (recommended). To do it by hand instead, upload `app.js`,
   `build/` and `patches/`, plus a copy of `package.json` **with the
   `"type": "module"` line removed**, and create `build/package.json` containing
   `{ "type": "module" }`. Passenger loads `app.js` with `require()`, which fails
   if `app.js` is an ES module.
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

     | Name                    | Value                                                      |
     | ----------------------- | ---------------------------------------------------------- |
     | `ORIGIN`                | `https://outing.org` (the exact URL visitors use)          |
     | `BETTER_AUTH_SECRET`    | a new random string, e.g. output of `openssl rand -hex 32` |
     | `DATABASE_URL`          | `file:/home/outing/outingclub-data/local.db`               |
     | `UPLOAD_DIR`            | `/home/outing/outingclub-data/uploads`                     |
     | `BODY_SIZE_LIMIT`       | `25M` (max upload size; default is only 512K)              |
     | `GOOGLE_API_KEY`        | API key for the Cairn archive (see below)                  |
     | `DRIVE_FILES_FOLDER_ID` | ID of the site files Google Drive folder (see below)       |
     | `CAIRN_FOLDER_ID`       | ID of the Cairn Google Drive folder (see below)            |

6. Click **Ensure Dependencies** (runs `npm install` for production packages).
7. **Restart** the app and visit the site.

If the old PHP site's `public_html/.htaccess` rewrites the app's URL, add an
exclusion near the top, like the existing `nodetest` one:
`RewriteRule ^new(/.*)?$ - [L]`

> **Base URL note:** the app assumes it lives at `/`. Running it under a
> sub-path like `/new` would need SvelteKit's `paths.base` set and is only
> suitable for a quick smoke test.

## Automatic deploys (git push)

Pushing to `main` on GitHub runs `.github/workflows/deploy.yml`, which builds the
site and commits only the built files (`app.js`, `build/`, `package.json`,
`patches/`, `deploy/`, `.cpanel.yml`) to a separate **`deploy`** branch. cPanel
checks out that branch and runs `.cpanel.yml`, which runs `deploy/cpanel-deploy.sh` to:

- copy the build into `~/outingclub/` (the Application Manager folder)
- run `npm install` only when `package.json` changed
- restart the app (`tmp/restart.txt`)
- log everything to `~/outingclub-deploy.log` (open it in File Manager)

It never touches `~/outingclub-data/`.

### One-time setup

1. **Push this repo to GitHub** (including `.github/`, `.cpanel.yml`, `deploy/`).
   Check the **Actions** tab: the first "Build and deploy" run creates the
   `deploy` branch.
2. **cPanel → Git Version Control → Manage** the repository:
   - **Repository Path** must be its own folder, e.g. `/home/outing/repositories/outingclub`,
     **not** `/home/outing/outingclub` (that's the app folder the deploy copies into).
     If you used the app folder, delete and re-create the repository entry in Git
     Version Control (this doesn't delete files) at a new path.
   - **Checked-Out Branch:** `deploy`
3. **Pull or Deploy tab → Update from Remote**, then **Deploy HEAD Commit**.
   Open `~/outingclub-deploy.log` to check it worked. It also lists the Node.js
   versions installed on the server.
4. Register the app in Application Manager (see "First deploy" above, step 5)
   if you haven't yet, pointing at `outingclub`.

After that, each push to `main` needs only two clicks in cPanel:
**Update from Remote** → **Deploy HEAD Commit**.

### Optional: fully automatic (no clicks)

If your account has **cPanel → Security → Manage API Tokens**:

1. Create a token (e.g. `github-deploy`).
2. In GitHub → repo **Settings → Secrets and variables → Actions**:
   - Secret `CPANEL_TOKEN`: the token
   - Variable `CPANEL_HOST`: `cpanel.union.rpi.edu`
   - Variable `CPANEL_USER`: `outing`
   - Variable `CPANEL_REPO_PATH`: the Repository Path from step 2

The workflow then tells cPanel to pull and deploy after every push. If the
"Tell cPanel" step fails (e.g. the university blocks GitHub from reaching
cPanel), deploys still work with the two clicks above.

### Database schema changes are NOT automatic

If you change `src/lib/server/db/schema.ts`, update the server's database by
hand **before** pushing: download `outingclub-data/local.db`, run
`DATABASE_URL=file:./downloaded.db bun run db:push`, and upload it back while the
app is stopped. Never overwrite the server DB with your local one, or you'll lose
real sign-ups and users.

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

## Site files in Google Drive

Images, backgrounds, PDFs and goofy images can live in a Google Drive folder
instead of being uploaded to the server. This avoids cPanel's storage limit and the
proxy's 1 MB upload limit. Drive files and uploaded files are used side by side:
both appear in **Manage Files**, in the page editor's **Browse** pickers, in the
random backgrounds and in goofy mode.

### Setup

1. In the **club Google account**, create a folder (e.g. `Outing Club Website`)
   with these subfolders (names are case-insensitive):

   | Subfolder     | Used for                | Also accepted        |
   | ------------- | ----------------------- | -------------------- |
   | `Images`      | Images on pages         | `Photos`, `Pictures` |
   | `Backgrounds` | Random page backgrounds | `bgs`                |
   | `PDFs`        | PDF cards               | `Documents`          |
   | `Goofy`       | Goofy mode pictures     | `Goofy Images`       |

   Folders inside those (e.g. `Images/Trips 2025/`) are included too. Files
   anywhere else in the folder are ignored.

2. Share the top folder: _Anyone with the link_ → _Viewer_. Everything in it is
   public, so don't keep private files there.
3. Set `DRIVE_FILES_FOLDER_ID` to the folder's ID (from its URL) in Application
   Manager and your local `.env`. It uses the same `GOOGLE_API_KEY` as the Cairn.
4. Restart the app.

New files show up on the site within about 5 minutes. To rename, replace or delete
a Drive file, do it in Drive (Manage Files has an **Edit in Drive** link).

### How it works

Drive files are served by the site at `/drive/<file id>/<file name>`: the server
streams them from the Drive API (files are never stored on cPanel) and lets
browsers cache them. Only files inside the folder above can be served. If you
rename or move a file to another subfolder in Drive, links keep working because
they use the file's ID; deleting it in Drive removes it from the site.

Upload reasonably sized photos (a couple of MB at most): Drive files are sent to
visitors at their original size.
