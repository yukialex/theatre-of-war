// Placeholder until the board (step 7) lands: shows the rules engine is live and links to the prototype.
import { createGame } from './engine/setup';
import { POWER_NAME, TURN_ORDER } from './engine/rules';
import { MAP } from './engine/board';

const s = createGame();
const app = document.getElementById('app')!;
app.innerHTML = `
  <main style="font:16px/1.5 system-ui,sans-serif;max-width:640px;margin:48px auto;padding:0 16px">
    <h1>Theatre of War 1942</h1>
    <p>The full Classic-rules version is being built. The rules engine is ready:
      ${MAP.territories.length} land territories, ${MAP.zones.length} sea zones, ${s.units.length} starting units.</p>
    <ul>${TURN_ORDER.map(p => `<li>${POWER_NAME[p]}: ${s.ipc[p]} IPCs</li>`).join('')}</ul>
    <p><a href="poc/index.html">Play the prototype</a></p>
  </main>`;
