# LEX TOWER — Neon Ascent

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/somanybaby/word-game-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/somanybaby/word-game-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word-climbing arcade game. Ten floors, seven letter tiles and sixty seconds per floor — spell dictionary words, chain combos, and ride the FEVER to the top of the tower.

New in the Neon Ascent edition:

- ⭐ **WILD tile** — an eighth tile that can be any letter, once per floor. It resolves to the letter you aimed at, so it lands the 7-letter jackpot you were actually spelling.
- 🟡 **GOLD tile** — one tile per floor is golden; any word built with it pays **double**.
- 🔥 **FEVER** — chain 8 valid words in a row to ignite ten seconds where **everything pays double**, with the screen burning orange to match.
- 💡 **Hints & a coach** — two hints per floor pulse the tiles of a hidden word; floor 1 opens with a coach tip so the first word lands in seconds.
- ✨ **Juice everywhere** — particle bursts, floating score popups, a tower rail that lights up as you climb, per-floor intro cards, and a results screen with your biggest words.

A submission for the make.fun bounty "Build a Word Game People Want to Play".

## How to play

- Open `game/index.html` in a desktop browser (works fully offline, no network).
- Click letter tiles or type to build a word in the tray; press Enter / SUBMIT to score it. Click a tray tile or press Backspace to remove a letter.
- Words score **length²** (a 7-letter word is 49 before bonuses). Consecutive valid words raise the combo multiplier up to ×3; a miss or a repeat breaks the chain.
- Each tile can be used once per word; the WILD tile counts as any single letter, once per floor.
- Reach the floor target within 60 seconds to ascend and bank a time bonus (remaining seconds ×2) — or keep spelling past the target for more points first. Miss the target and the floor resets, but your banked score is safe.
- Clear floor 10 for your total score, word count, best word, best chain and an S / A / B / C rating.

## Tech

Static files only (`game/index.html` + `game/words.js` with a 2,579-word built-in dictionary), no build step, no network, WebAudio-synthesised sound effects. `main.ts` generates the dossier with the make.fun game vendor helper. The game ships with a built-in self test: open `game/index.html?selftest=1` and it plays itself through all ten floors and reports a verdict.
