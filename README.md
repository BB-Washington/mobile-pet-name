# Mobile Pet

Mobile Pet is an offline virtual pet web app focused on pet care, budgeting, shopping, and lightweight mini-games.

## How to run

### Guest mode (no server)

You can still open `public/index.html` directly in a browser to play offline using localStorage + copy/paste save codes. No account needed.

### With the Node.js server (cloud save)

Requires Node.js 20+.

1. Copy `.env.example` to `.env` and set `SESSION_SECRET`.
   - Generate one with: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
2. `npm install`
3. `npm run dev` (auto-restart) or `npm start`
4. Open http://localhost:3000

The server writes user accounts, saves, and sessions to a local JSON file at `./data/db.json`. No external database required.

### Deploying to Railway (via GitHub)

1. Push this folder to a GitHub repository.
2. In Railway, create a new project → **Deploy from GitHub repo** → pick your repo.
3. Click your service → **Settings** → **Volumes** → **+ New Volume**:
   - **Mount path**: `/data`
   - Accept default size.
4. Go to the **Variables** tab and add:
   - `SESSION_SECRET` — a long random string (48+ chars).
   - `NODE_ENV` — `production`
   - `DB_PATH` — `/data/db.json`
5. **Settings → Networking → Generate Domain** to get a public URL.
6. Subsequent pushes to the default branch redeploy automatically. The volume keeps `/data/db.json` and session files intact across deploys.

Notes:
- `NODE_ENV=production` enables secure cookies (required for HTTPS behind Railway).
- The volume is the only thing keeping your data between deploys — do not delete it.
- Saves are written last-write-wins; no multi-device merge.
- If you outgrow the JSON file (heavy concurrency, big data), the natural upgrade is to swap the `loadDb` / `updateDb` helpers in `db.js` for SQLite or Postgres.

### Gameplay

1. Enter a pet name, choose a pet type, set a starting budget, choose a difficulty, and pick an interface style.
2. Add more pets from the Home screen if you want one save file to manage multiple pets, then switch the active pet from the roster.
3. Use the Play Room for basic care, the Market Room for branded purchases, and the Work Room for the quiz shift or toy-toss mini-game.
4. Open Save Room to export a one-line save code or paste an archive of save codes back into the app.
5. Click **Sign in** in the header to create an account; your save will automatically sync to the cloud on every change.

## Features tied to the rubric

- Customization: users name the pet, choose a pet type, and set a starting budget.
- Multi-pet save system: one save can store several pets, and the user can switch the active pet from a roster.
- Pet care features: feed, play, rest, clean, health check, vet visit, a brand-based market, and multiple work mini-games for earning money.
- Difficulty system: a slider changes stat decay, care costs, and job rewards. Normal mode is tuned to be more forgiving.
- Theme system: users can switch between multiple UI styles and color palettes.
- Shopping system: users choose between budget, standard, and premium products with different prices and stat effects.
- Reactions based on care: mood, stage, emoji appearance, and badges change based on the user's actions.
- Cost of care: the app tracks food, health care, fun, and supplies as separate spending categories plus a running total.
- Clear instructions: the app includes a guide screen, a coach message, and screen-based navigation.
- Input validation: the app validates names, budget ranges, and imported save codes.
- Data and logic: the app uses objects, arrays, and modular functions for pet state, spending, badges, and history.
- Documentation: this file explains usage and project structure.

## Save system

The app works without a backend.

- Each export creates a single save code line beginning with `VPET1:`.
- Each save line stores the full pet roster, active pet selection, and current interface style.
- Users can keep many save lines in any text file or note.
- The Save Room accepts a pasted archive with one save line per row and translates those lines into readable save options.
- The browser also keeps a local autosave for convenience, but the copy-and-paste save archive is the main save method.

## Project files

- `public/index.html`: user interface and instructions
- `public/styles.css`: styling and responsive layout
- `public/script.js`: pet logic, market system, mini-game logic, validation, reporting, and save translation
- `public/api.js`: thin `fetch` wrapper (`window.CloudAPI`) for auth and cloud save
- `server.js`: Express app entry point
- `db.js`: tiny `loadDb` / `updateDb` helpers backed by a JSON file (`./data/db.json`)
- `routes/`: `auth.js` (register/login/logout/me) and `saves.js` (GET/PUT/DELETE)
- `middleware/`: `requireAuth.js` and `validateSave.js`
- `Procfile`, `.env.example`, `.gitignore`: deployment helpers

## Templates, libraries, and outside resources

- No external templates or third-party libraries were used.
- The project uses standard browser APIs only.
- Unicode emoji are used for the pet appearance states.

