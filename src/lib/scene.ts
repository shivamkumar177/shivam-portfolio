/** Draws the Pune panorama as SVG layers at build time. Colours come from the --p-* variables in palette.ts. */
const W = 1800;
const H = 1000;
/** Lowest y any crop of the scene shows, plus room for the brush filter. */
const VISIBLE_BOTTOM = 915;

type Wave = [base: number, amp1: number, freq1: number, phase1: number, amp2: number, freq2: number, phase2: number];

const n = (value: number, digits = 0) => String(+value.toFixed(digits));
const fill = (name: string) => `style="fill:var(--p-${name})"`;
const brush = (content: string) => `<g filter="url(#brush)">${content}</g>`;
const rect = (x: number, y: number, w: number, h: number, color: string, rx = 0) =>
  `<rect x="${n(x, 1)}" y="${n(y, 1)}" width="${n(w, 1)}" height="${n(h, 1)}"${rx ? ` rx="${rx}"` : ''} ${fill(color)}/>`;

const waveY = ([base, a1, f1, p1, a2, f2, p2]: Wave, x: number) =>
  base + a1 * Math.sin(x * f1 + p1) + a2 * Math.sin(x * f2 + p2);

function hillPath(wave: Wave) {
  let d = `M-20 ${H}L-20 ${wave[0]}`;
  for (let x = -20; x <= W + 20; x += 12) d += `L${x} ${n(waveY(wave, x), 1)}`;
  return `${d}L${W + 20} ${H}Z`;
}

function hill(wave: Wave, color: string, glowOffset?: number) {
  let out = `<path d="${hillPath(wave)}" ${fill(color)}/>`;
  if (glowOffset !== undefined) {
    const glow: Wave = [...wave];
    glow[0] += glowOffset;
    glow[3] -= 0.5;
    out += `<path d="${hillPath(glow)}" ${fill('glow')} opacity=".16"/>`;
  }
  return out;
}

function mesa(x: number, w: number, top: number, base: number, color: string) {
  const points = [
    [0, base], [0.12, top + 34], [0.2, top + 26], [0.24, top + 12], [0.3, top],
    [0.72, top + 2], [0.78, top + 14], [0.84, top + 22], [0.9, top + 40], [1, base],
  ];
  return `<path d="M${points.map(([k, y]) => `${n(x + w * k)} ${n(y)}`).join('L')}Z" ${fill(color)}/>`;
}

function tree(x: number, y: number, s: number, color: string) {
  const blob = (dx: number, dy: number, r: number) =>
    `<circle cx="${n(x + dx * s, 1)}" cy="${n(y - dy * s, 1)}" r="${n(r * s, 1)}"/>`;
  return `${rect(x - 1.6 * s, y - 22 * s, 3.2 * s, 24 * s, 'trunk')}<g ${fill(color)}>${blob(0, 30, 14)}${blob(-11, 22, 10)}${blob(11, 23, 10.5)}</g>`;
}

export function sun(x: number, y: number) {
  return (
    `<g class="sun-g"><circle cx="${x}" cy="${y}" r="104" ${fill('halo')} opacity=".55" filter="url(#soft)"/>` +
    `<circle cx="${x}" cy="${y}" r="42" style="fill:var(--p-sun);opacity:var(--p-sun-o)"/>` +
    `<path class="moon" d="M${x} ${y - 42}A42 42 0 1 0 ${x} ${y + 42}A22 42 0 1 1 ${x} ${y - 42}Z" style="fill:var(--p-sun);opacity:var(--p-moon-o)"/></g>`
  );
}

export const sceneDefs =
  '<filter id="brush" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="6"/></filter>' +
  '<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>';

function drawScene() {
  let seed = 11;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  let stars = '';
  for (let i = 0; i < 120; i++) {
    stars += `<circle cx="${n(random() * W)}" cy="${n(230 + random() * 270)}" r="${n(0.6 + random() * 1.2, 2)}" opacity="${n(0.35 + random() * 0.6, 2)}"/>`;
  }

  const puffs = [[0, 0, 46, 18], [-34, 8, 30, 13], [36, 6, 34, 15], [10, -14, 28, 16], [-6, 12, 52, 11]];
  const clouds = brush(
    [[300, 300, 1], [820, 268, 0.75], [1280, 300, 0.9], [1620, 278, 0.7], [1010, 352, 0.6], [120, 350, 0.6]]
      .map(([x, y, s]) =>
        `<g ${fill('cloud')} opacity=".92">${puffs
          .map(([dx, dy, rx, ry]) => `<ellipse cx="${n(x + dx * s, 1)}" cy="${n(y + dy * s, 1)}" rx="${n(rx * s, 1)}" ry="${n(ry * s, 1)}"/>`)
          .join('')}</g>`,
      )
      .join(''),
  );

  const fort = { x: 890, w: 380, y: 378 };
  const wallLeft = fort.x + fort.w * 0.3;
  const wallRight = fort.x + fort.w * 0.72;
  let hills = [[-60, 300, 430], [200, 260, 450], [420, 280, 428], [650, 280, 446], [1230, 260, 440], [1450, 300, 426], [1700, 220, 446], [fort.x, fort.w, fort.y]]
    .map(([x, w, top]) => mesa(x, w, top, 540, 'ridge1'))
    .join('');
  hills += rect(wallLeft, fort.y - 11, wallRight - wallLeft, 12, 'fortfar');
  for (let x = wallLeft; x < wallRight - 3; x += 8) hills += rect(x, fort.y - 15, 4, 5, 'fortfar');
  for (const x of [wallLeft + 6, wallLeft + (wallRight - wallLeft) * 0.55, wallRight - 6]) {
    hills += rect(x - 7, fort.y - 21, 14, 22, 'fortfar', 5);
  }
  hills += [[-30, 260, 470], [200, 270, 480], [440, 250, 464], [660, 280, 476], [920, 240, 470], [1140, 260, 480], [1380, 270, 466], [1620, 240, 474]]
    .map(([x, w, top]) => mesa(x, w, top, 640, 'ridge2'))
    .join('');
  hills += rect(-20, 560, W + 40, 90, 'ridge2');

  const deck = 548;
  let viaduct = rect(-20, deck, W + 40, 8, 'stone');
  for (let x = -20; x < W + 20; x += 56) {
    viaduct += `<path d="M${x} ${deck + 8}H${x + 56}V${deck + 30}A23 23 0 0 0 ${x + 10} ${deck + 30}V${deck + 70}H${x}Z" ${fill('stone2')}/>`;
  }

  let train = rect(0, deck - 18, 40, 18, 'train1', 5) + rect(27, deck - 14, 8, 5, 'twin', 1.5);
  for (let car = 0; car < 4; car++) {
    const x = 44 + car * 47;
    train += rect(x, deck - 17, 44, 17, 'train2', 3) + rect(x, deck - 5, 44, 3, 'train1');
    for (let k = 0; k < 4; k++) train += rect(x + 4 + k * 10, deck - 13, 6, 5, 'twin', 1);
  }

  let city = '';
  let windows = '';
  for (let x = -10; x < W; ) {
    const w = 22 + random() * 30;
    const h = random() < 0.18 ? 52 + random() * 28 : 20 + random() * 28;
    const top = 640 - h;
    city += rect(x, top, w, h + 60, random() < 0.5 ? 'city' : 'city2', 1.5);
    for (let wy = top + 7; wy < 630; wy += 10) {
      for (let wx = x + 4; wx < x + w - 5; wx += 7) {
        if (random() < 0.4) windows += `<rect x="${n(wx)}" y="${n(wy)}" width="3" height="4"/>`;
      }
    }
    if (random() < 0.55) city += tree(x + w + 3, 652, 0.55 + random() * 0.25, random() < 0.6 ? 'leaf' : 'gul');
    x += w + 6 + random() * 10;
  }

  const gate = 720;
  const [left, right, top, bottom] = [gate - 175, gate + 175, 640, 740];
  const battlement = (x: number, y: number, w: number, h: number, color: string) =>
    `<path d="M${x} ${y}Q${x + w / 2} ${y - h} ${x + w} ${y}Z" ${fill(color)}/>`;
  let wada = rect(left, top, right - left, bottom - top, 'fort');
  for (let x = left; x < right; x += 12) wada += battlement(x, top, 12, 12, 'fort');
  for (const x of [left, gate - 95, gate + 95, right]) {
    wada += rect(x - 17, top - 14, 34, bottom - top + 14, 'fortd', 10);
    for (let q = x - 15; q < x + 15; q += 10) wada += battlement(q, top - 14, 10, 10, 'fortd');
  }
  wada += rect(gate - 44, top - 46, 88, bottom - top + 46, 'fort') + rect(gate - 50, top - 54, 100, 10, 'fortd');
  for (let x = gate - 44; x < gate + 44; x += 14) {
    wada += `<path d="M${x + 3} ${top - 30}V${top - 38}Q${x + 7} ${top - 44} ${x + 11} ${top - 38}V${top - 30}Z" ${fill('door')} opacity=".75"/>`;
  }
  wada += `<path d="M${gate - 20} ${bottom}V${top + 24}Q${gate} ${top - 8} ${gate + 20} ${top + 24}V${bottom}Z" ${fill('door')}/>`;
  wada += `<path d="M${gate} ${top + 8}V${bottom}" style="stroke:var(--p-fortd)" stroke-width="2"/>`;
  wada += `<g style="fill:var(--p-win);opacity:var(--p-win-o)"><circle cx="${gate - 30}" cy="${top + 20}" r="2.6"/><circle cx="${gate + 30}" cy="${top + 20}" r="2.6"/></g>`;

  const grove: Wave = [742, 10, 0.01, 1.2, 5, 0.03, 0.4];
  const treeColors = ['leaf', 'gul', 'leaf', 'jac', 'leaf', 'gul'];
  let trees = hill(grove, 'h2', 6);
  for (let i = 0, x = 10; x < W; i++) {
    trees += tree(x, waveY(grove, x) + 26 + random() * 10, 0.9 + random() * 0.6, treeColors[i % treeColors.length]);
    x += 45 + random() * 55;
  }

  let fields = hill([815, 14, 0.007, 4.1, 5, 0.022, 2.5], 'h3', 4);
  for (let i = 0; i < 6; i++) {
    const y = 838 + i * 26;
    fields += `<path d="M-20 ${y}Q${W / 2} ${y - 20 + i * 3} ${W + 20} ${y + 6}" style="stroke:var(--p-h3b);fill:none" stroke-width="${n(3 + i * 0.6, 1)}"/>`;
  }
  fields += `<path transform="translate(${gate - 300})" d="M215 1010C250 955 330 925 322 885C316 856 350 836 368 822C376 826 378 830 374 836C362 854 352 868 362 890C376 930 340 965 372 1010Z" ${fill('path')}/>`;

  let foreground = `<path d="M-10 1000C30 905 110 840 210 805C160 870 100 935 70 1000Z" ${fill('banana')}/>`;
  foreground += `<path transform="translate(${W - 600})" d="M610 1000C580 915 520 860 430 828C470 890 520 945 540 1000Z" ${fill('banana')}/>`;
  for (let i = 0; i < 360; i++) {
    const x = random() * W;
    const h = 50 + random() * 100;
    const bend = (random() - 0.5) * 40;
    const width = 1.6 + random() * 1.8;
    if (H - h > VISIBLE_BOTTOM) continue;
    foreground += `<path d="M${n(x)} 1004Q${n(x + bend * 0.4)} ${n(H - h / 2)} ${n(x + bend)} ${n(H - h)}" style="stroke:var(--p-grass${(i % 2) + 1});fill:none" stroke-width="${n(width, 1)}" stroke-linecap="round"/>`;
  }
  for (let i = 0; i < 60; i++) {
    const x = random() * W;
    const y = 890 + random() * 95;
    const r = 3 + random() * 4;
    if (y - r <= VISIBLE_BOTTOM) foreground += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r, 1)}" ${fill(`f${(i % 3) + 1}`)}/>`;
  }

  return {
    stars: `<g fill="#fff" style="opacity:var(--p-star-o)">${stars}</g>`,
    clouds,
    hills: brush(hills) + brush(viaduct),
    train,
    land:
      brush(hill([602, 5, 0.012, 0.6, 3, 0.04, 1.2], 'h1', 4)) +
      brush(city) +
      `<g style="fill:var(--p-win);opacity:var(--p-win-o)">${windows}</g>` +
      brush(wada) + brush(trees) + brush(fields) + brush(foreground),
  };
}

export const layers = drawScene();
