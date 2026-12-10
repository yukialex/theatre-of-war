# Theatre of War 1942

A turn-based World War II grand strategy board game for the browser. It follows the Classic (2nd edition) rules: five powers, a six-step turn, infantry, armor, fighters, bombers, AA guns, battleships, carriers, transports and submarines, weapons development, strategic bombing and amphibious assaults. The map, set-up and pieces are this project's own designs.

The full board is being built; see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the plan and progress. The earlier prototype is in `public/poc/`.

## Develop

```bash
npm install
```

```bash
npm run dev
```

```bash
npm test
```

```bash
npm run map
```

```bash
npm run selfplay
```

```bash
npm run balance
```

`npm run map` rebuilds `src/data/map.json` from Natural Earth borders (via the `world-atlas` package). Territories, sea zones, canals and their owners are defined in `tools/build-map.mjs`; starting forces are in `src/engine/setup.ts`.

`npm run selfplay` plays computer-only games and prints each power's production round by round; `SEEDS=1,2,3 ROUNDS=20` choose the games and their length. `npm run balance` compares the starting armies and plays a batch of computer games (`GAMES=20 ROUNDS=12`), reporting wins, each power's production by round and when capitals fall.

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`, which tests, builds and publishes the site to GitHub Pages. In the repository settings, Pages must be set to deploy from GitHub Actions.
