# LEX TOWER

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/somanybaby/word-game-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/somanybaby/word-game-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Climb a ten-floor tower of letters. On every floor you get 7 letter tiles and 60 seconds: spell as many English words as you can from those tiles (each tile usable once per word), score word-length squared, chain combos for multipliers, hit the floor target to ascend, clear all 10 floors for your final rating.

A submission for the make.fun bounty "Build a Word Game People Want to Play".

## How to play

- Open `game/index.html` in a desktop browser (works fully offline).
- Click letter tiles or type on your keyboard to build a word, press Enter / SUBMIT to score it.
- Backspace removes the last letter; CLEAR empties the tray.
- Words must be in the built-in dictionary and use each tile at most once.
- Longer words score much more (length squared); consecutive valid words build a combo multiplier.
- Reach the floor target before the 60-second timer runs out to climb. Miss it and retry the floor.
- Clear floor 10 to see your total score, time, longest word and S/A/B/C rating.

## Tech

Static files only (`game/index.html` + `game/words.js`), no build step, no network. `main.ts` generates the dossier with the make.fun game vendor helper.
