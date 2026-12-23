import { paletteAt } from '../lib/palette';
import { onFrame } from './on-frame';

const section = document.querySelector<HTMLElement>('#tod')!;
const find = <T extends Element = HTMLElement>(selector: string) => section.querySelector<T>(selector)!;

const side = find('.tod-side');
const view = find('.tod-win');
const year = find('.tod-year');
const ago = find('.tod-ago');
const label = find('.tod-role');
const progress = find('.tod-prog');
const sun = find<SVGElement>('.sun-g');
const moon = find<SVGElement>('.moon');
const narrow = matchMedia('(max-width: 760px)');

const now = new Date().getFullYear();
const roles = [...section.querySelectorAll<HTMLElement>('.role')].map((el) => ({
  el,
  from: Number(el.dataset.from),
  to: Number(el.dataset.to ?? now),
  short: el.dataset.short!,
}));
const firstYear = Math.min(...roles.map((role) => role.from));
let painted = -1;

/** The screen position treated as "being read". It slides down near the end of the page so the last role always completes. */
function readingLine() {
  const top = narrow.matches ? side.offsetHeight : 0;
  const line = top + (innerHeight - top) / 2;
  const left = document.documentElement.scrollHeight - innerHeight - scrollY;
  const listEndAtBottom = roles[roles.length - 1].el.getBoundingClientRect().bottom - left;
  const shift = Math.max(0, listEndAtBottom + 1 - line);
  return shift ? line + shift * Math.min(1, Math.max(0, 1 - left / (shift * 2))) : line;
}

function locate() {
  const line = readingLine();
  let current = 0;
  let at = now;
  roles.forEach((role, i) => {
    const { top, height } = role.el.getBoundingClientRect();
    if (line < top) return;
    current = i;
    at = role.to + (role.from - role.to) * Math.min(1, (line - top) / height);
  });
  return { current, at };
}

function paint(t: number) {
  if (Math.abs(t - painted) < 0.002) return;
  painted = t;
  for (const [key, value] of Object.entries(paletteAt(t))) view.style.setProperty(`--p-${key}`, value);
  const dusk = Math.min(1, t * 2);
  const night = Math.max(0, t * 2 - 1);
  sun.style.transform = `translateY(${dusk * 150 + night * 160}px)`;
  moon.style.transform = `translateY(${night * -300}px)`;
}

onFrame(() => {
  const { current, at } = locate();
  const shown = Math.max(firstYear, Math.min(now, Math.floor(at)));
  const t = Math.min(1, Math.max(0, (now - at) / (now - firstYear)));
  const yearsAgo = now - shown;

  roles.forEach((role, i) => role.el.classList.toggle('current', i === current));
  paint(t);
  year.textContent = String(shown);
  ago.textContent =
    yearsAgo === 0 ? 'now · midday' : yearsAgo === 1 ? '1 year ago' : `${yearsAgo} years ago`;
  label.textContent = roles[current].short;
  progress.style.transform = `scaleX(${t})`;
});
section.classList.add('live');
