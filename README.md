# Flip 7 Scorekeeper

Mobile-first scorekeeper for the physical Flip 7 card game. This is a backup of the complete source of the live version 4 (December 28, 2026 NZDT).

## Run locally

No dependencies or build step are required. Open `dist/index.html` in a web browser, or serve the `dist/` directory with any static web server:

```sh
python3 -m http.server 8000 --directory dist
```

Then open http://localhost:8000. The application includes score entry, editable rosters, progress bars, points sorting, game history, end-game charts and stats, and victory confetti and synthesized sound effects. Game state is stored locally in the browser.

`.openai/hosting.json` preserves the original ChatGPT Sites deployment configuration. This repository is a source backup, not a change to the live site.
