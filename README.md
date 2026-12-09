# Theatre of War 1942

An original turn-based World War II grand strategy game that runs in the browser. Five powers (Soviet Union, Germany, Britain, Japan, United States) fight over 82 territories on a real world map.

## Play

The game is a static page: `index.html` plus `map.json`. Serve the folder with any static web server, for example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly from disk will not work, because the page fetches `map.json`.

- Each power can be played by a person (hot-seat on one device) or by the computer.
- Turn phases: buy units, move and attack, resolve battles, place new units at a factory, collect production.
- Units: infantry, tank, fighter, bomber, transport. Land units cross dotted sea lanes only on transports (2 per transport).
- The Allies win by capturing Germany and Japan. The Axis win by holding two of Moscow, Britain and Eastern USA.
- Hatched land is neutral and cannot be entered.
- The game saves automatically in the browser's local storage.

## Map data

`map.json` is generated from [Natural Earth](https://www.naturalearthdata.com/) country borders (via the `world-atlas` package). Territory definitions, owners, production values and starting units live in `tools/build-map.js`. To rebuild:

```bash
cd tools && npm install && npm run build
```
