# Mobil Pet

Mobil Pet is an offline virtual pet web app focused on pet care, budgeting, shopping, and lightweight mini-games.

## How to run

1. Open `index.html` in any modern browser.
2. Enter a pet name, choose a pet type, set a starting budget, choose a difficulty, and pick an interface style.
3. Add more pets from the Home screen if you want one save file to manage multiple pets, then switch the active pet from the roster.
4. Use the Play Room for basic care, the Market Room for branded purchases, and the Work Room for the quiz shift or toy-toss mini-game.
5. Open Save Room to export a one-line save code or paste an archive of save codes back into the app.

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

- `index.html`: user interface and instructions
- `styles.css`: styling and responsive layout
- `script.js`: pet logic, market system, mini-game logic, validation, reporting, and save translation

## Templates, libraries, and outside resources

- No external templates or third-party libraries were used.
- The project uses standard browser APIs only.
- Unicode emoji are used for the pet appearance states.
