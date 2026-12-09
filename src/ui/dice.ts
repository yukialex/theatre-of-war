import type { DiceRoll } from '../engine/types';

// pip positions in a 3x3 grid (1..9, row by row)
const PIPS: Record<number, number[]> = { 1: [5], 2: [3, 7], 3: [3, 5, 7], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
const FACE_TURN: Record<number, string> = { 1: '', 2: 'rotateY(-90deg)', 3: 'rotateX(-90deg)', 4: 'rotateX(90deg)', 5: 'rotateY(90deg)', 6: 'rotateY(180deg)' };

function face(n: number): string {
  let s = '';
  for (let k = 1; k <= 9; k++) s += PIPS[n].includes(k) ? `<i style="grid-area:${Math.ceil(k / 3)} / ${((k - 1) % 3) + 1}"></i>` : '';
  return `<div class="f f${n}">${s}</div>`;
}
const CUBE = [1, 2, 3, 4, 5, 6].map(face).join('');

/** a 3D die showing `value`; it tumbles in when `animate` is set */
export function dieHtml(value: number, opts: { hit?: boolean; side?: 'att' | 'def'; need?: number; animate?: boolean; delay?: number } = {}): string {
  const cls = ['die', opts.side ?? 'att', opts.hit ? 'hit' : '', opts.animate ? 'roll' : ''].join(' ');
  const delay = opts.animate ? `animation-delay:${opts.delay ?? 0}ms;` : '';
  const need = opts.need ? `<span class="need">≤${opts.need}</span>` : '';
  return `<div class="${cls}" style="transform:${FACE_TURN[value] || 'none'};${delay}" title="Rolled ${value}${opts.need ? `, needed ${opts.need} or less` : ''}">${CUBE}${need}</div>`;
}

export function rollHtml(r: DiceRoll, animate: boolean): string {
  const hits = r.dice.filter(d => d.hit).length;
  const scoring = r.label.startsWith('Bombing') || r.label === 'Weapons development' || r.label === 'Rocket';
  const summary = r.label === 'Weapons development' ? `${hits} six${hits === 1 ? '' : 'es'}`
    : r.label.startsWith('Bombing') ? `total ${r.dice.reduce((a, d) => a + d.value, 0)}` : `${hits} hit${hits === 1 ? '' : 's'}`;
  return `<div><div class="lab">${r.label}: ${summary}</div><div class="dice">${r.dice.map((d, i) =>
    dieHtml(d.value, { hit: d.hit && !scoring, side: r.who === 'attacker' ? 'att' : 'def', need: scoring ? undefined : d.need, animate, delay: i * 60 })).join('')}</div></div>`;
}
