# Portmanteau Pantry — Cook Up New Words

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/r2184713087/word-game-portmanteau-pantry/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/r2184713087/word-game-portmanteau-pantry/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for the make.fun bounty
[https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
($100, 10 places paid; entries close 2026-12-06 20:00 UTC / 2026-12-07 04:00 CST).

## The game

A **portmanteau** is a word blended from two others — *brunch* from
*breakfast + lunch*, *smog* from *smoke + fog*. In **Portmanteau Pantry**
you are the cook: each round serves up a clue and two (sometimes three)
ingredient words, and you type the blended word they cook into.

## Rules

- **90 seconds** on the clock, 10 dishes per game, drawn at random from a
  pantry of 46 real portmanteaus (brunch, glamping, hangry, turducken …).
- **Controls:** type your answer and press Enter or **Serve!**. **Hint**
  reveals the next letter (−2 points). **Skip** moves to the next dish but
  breaks your streak.
- **Scoring:** 10 points per correct blend; a streak of 3+ in a row pays 15
  per dish. The first letter of every answer is given away.
- The end screen shows your score, dishes served, best streak and serve rate;
  **Cook again** shuffles a fresh menu.

## The wordplay at its heart

Every answer is a genuine blend, not a compound: the fun is spotting how the
two ingredients overlap and fuse (*motel* = *motor* + *hotel*,
*chillax* = *chill* + *relax*). The clue gives the meaning, the ingredients
give the raw material, and the first letter plus the letter slots give just
enough scaffolding that a good guess feels earned, not lucky.

## How to play

Open `game/index.html` in any browser — it is a single self-contained
file, no network, no setup, no dependencies — or run `node serve.ts` and
visit http://localhost:8080. The same rules and controls are on the game's
start screen, so the screenshots carry them to the judge.

## Layout

- `game/index.html` — the whole game (static, offline).
- `screenshots/` — three frames of real play (title, mid-game, final
  score), staged deterministically by the game's `?shot=` scenes;
  `shots.json` at the root lists them.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` using
  `vendor/makefun-game.ts` (the kit's library, unchanged).

## License

MIT — see `LICENSE`.
