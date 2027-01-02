# Flip 7 Scorekeeper

**[Open the scorekeeper](https://caylum-hudson.github.io/flip7-scorekeeper/)**

A mobile scorekeeper for the physical Flip 7 card game. Each player is a coloured lane, and the right edge of the screen is 200 points.

<p>
  <img src="screenshots/start.png" width="240" alt="Start screen with three coloured player rows">
  <img src="screenshots/game.png" width="240" alt="Round 4, five players as coloured lanes filling towards 200">
  <img src="screenshots/score.png" width="240" alt="Scoring a hand: 12, 9 and 3 with times two and plus four makes 52">
</p>

## What it does

- Tap the cards you finished the round with. It applies ×2 first, then the bonuses, then 15 for a Flip 7.
- Or type a score in, or mark a bust.
- 2 to 20 players. Add, remove or rename people between rounds.
- Fix any old score from History, or undo the last round.
- A chart and stats for every player at the end.

Scores are saved in your browser, so they stay on that phone and don't sync anywhere.

## Install it as an app

Open the site and tap **Install app** on the start screen.

- **Chrome, Edge, Samsung Internet:** you get the browser's own install prompt.
- **iPhone and iPad:** Share, then Add to Home Screen.
- **Safari on a Mac:** File, then Add to Dock (macOS Sonoma or newer).
- **Firefox on Android:** the browser menu, then Install or Add to Home screen.

After the first visit it opens without a connection, and it updates itself when you're online.

## Run it locally

There's nothing to install or build. Open `dist/index.html`, or serve the folder:

```sh
python3 -m http.server 8000 --directory dist
```

Then go to http://localhost:8000. The winner sound and offline mode only work when it's served.

`.openai/hosting.json` is the config for the original ChatGPT Sites version.

## Licence

MIT. The fonts, Bagel Fat One and Gabarito, are under the SIL Open Font License, included in `dist/fonts`.

The winner sound is [Jingle_Achievement_00](https://freesound.org/people/LittleRobotSoundFactory/sounds/270404/) by LittleRobotSoundFactory, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

This is an unofficial fan project and isn't connected to the makers of Flip 7.
