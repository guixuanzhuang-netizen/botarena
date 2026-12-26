# BotArena

[![make.fun · u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/guixuanzhuang-netizen/botarena/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/guixuanzhuang-netizen/botarena/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

Entered in the [make.fun bounty: Build BotArena: a replayable duel arena for autonomous bots](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b).

A complete, offline browser app where autonomous bot strategies compete in
replayable sealed-bid duels over delivery orders. Static files only, no
network requests, no build step.

## Open it

Open `game/index.html` in desktop Chrome, or serve the folder:

```sh
python3 -m http.server 8080   # then open http://localhost:8080/game/
```

## The discipline: sealed-bid delivery orders

- A duel has exactly 30 delivery orders. Each needs 1–5 capacity units and
  pays at most 8–28 points (its price ceiling).
- Each bot starts with 24 capacity units. Cost is 3 points per capacity unit.
- On every order both bots see the order size, the ceiling and their own
  remaining capacity, and submit one hidden integer bid or pass.
- A bid is valid only above cost, at or below the ceiling, with enough
  capacity left. The lowest valid bid wins; equal bids go to the fixed seat
  priority. The winner spends the capacity and earns bid − cost.
- Every order sequence is played twice with the seats swapped. Higher total
  score wins the duel; equal totals are a draw.

## Screens

1. **Arena / live duel** — choose bot A, bot B and a seed; play order by
   order with bids, winner, capacity and running score; play, pause, step
   forward and back.
2. **Replay** — rebuild any finished duel from its seed, step through every
   order, see why each was won or lost; seed and duel-log hash are shown.
3. **Leaderboard** — round robin of all built-in bots (each pair, both seat
   orders, five fixed seeds): wins, draws, losses, league points (3/1/0)
   and average score.
4. **Version comparison** — version X vs version Y against the same three
   opponents on the same seed, with the changed orders listed.
5. **Developer page** — the bot interface, plus JSON export/import of a full
   duel log (import replays the seed and verifies the hash).

## Built-in bots (all deterministic)

- **Sprint** — bids low (cost + 1) to win volume.
- **Marge** — bids for margin, only when the ceiling leaves real profit.
- **Taktik** — adapts its margin to remaining capacity and orders left.
- **Zufall-fix** — seeded pseudo-random bids.
- **Taktik v2 / Marge v2** — tuned variants, for the version comparison.

## Bot interface / adding a bot

A bot is a JavaScript function receiving the visible state and returning an
integer bid or `null` to pass:

```js
function myBot(state) {
  // state: { order:{size, ceiling, index}, capacity, opponentCapacity,
  //          score, opponentScore, ordersLeft, seat, rng }
  const cost = 3 * state.order.size;
  if (state.capacity < state.order.size) return null;
  return Math.min(state.order.ceiling, cost + 2);
}
```

Add it to the `BOTS` table in `game/index.html` with a name and description;
it then appears in every picker, the league and the comparison. Use
`state.rng()` for randomness — never `Math.random()` — so the same seed and
the same two bots always produce exactly the same duel log and hash.

## Entry layout (make.fun)

- `main.ts` — Node 22 program that hands the entry in (copies `game/` +
  `screenshots/` to `/output`, writes `dossier.json` via the vendored
  library). Locally: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
- `vendor/makefun-game.ts` — copied from the bounty kit, unchanged.
- `game/index.html` — the whole app.
- `screenshots/` — 4 real renders (`?shot=1..4` stages each screen).

## License

MIT — see `LICENSE`.
