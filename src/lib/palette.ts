/** Scene colours. DAY and NIGHT are the light and dark themes; the Experience sky blends DAY, DAWN and NIGHT. */
export type Palette = Record<string, string>;

const DAY: Palette = {
  sky1: '#9fc3dd',
  sky2: '#f1e7d6',
  sun: '#fbe2ae',
  halo: '#fff3d9',
  cloud: '#fbf7f0',
  'star-o': '0',
  'sun-o': '1',
  'moon-o': '0',
  city2: '#cdd5dc',
  city: '#a7b5c3',
  win: '#f3cf86',
  'win-o': '0',
  h1: '#aebb92',
  stone: '#cdb99c',
  stone2: '#b9a283',
  train1: '#b5533c',
  train2: '#efe3cc',
  twin: '#8aa0b5',
  h2: '#8fa671',
  trunk: '#6e5a45',
  leaf: '#6f8f55',
  jac: '#a891c8',
  gul: '#e28a52',
  h3: '#b9b672',
  h3b: '#9f9b55',
  ridge1: '#a9b7c4',
  ridge2: '#93a58e',
  fortfar: '#8d9cab',
  fort: '#d2b48a',
  fortd: '#b8966b',
  door: '#7a4b2e',
  path: '#dcc79c',
  glow: '#fff4d6',
  grass1: '#7d9a52',
  grass2: '#9db061',
  f1: '#e46a4f',
  f2: '#f2c14e',
  f3: '#fffaf0',
  banana: '#5f8247',
};

const DAWN: Palette = {
  sky1: '#6f7fa8',
  sky2: '#f3b384',
  sun: '#ffbd73',
  halo: '#ffd39e',
  cloud: '#f2c6b4',
  'star-o': '.15',
  'sun-o': '1',
  'moon-o': '0',
  city2: '#a49aa8',
  city: '#7f7b93',
  win: '#f3cf86',
  'win-o': '.45',
  h1: '#7f8a6c',
  stone: '#a98f78',
  stone2: '#8f7764',
  train1: '#9c4634',
  train2: '#e3cdb2',
  twin: '#f1c77a',
  h2: '#6b7d57',
  trunk: '#4e4034',
  leaf: '#566f45',
  jac: '#8a74a8',
  gul: '#cf7445',
  h3: '#8f8c5a',
  h3b: '#7a7546',
  ridge1: '#8a86a3',
  ridge2: '#6f7c70',
  fortfar: '#6e6b88',
  fort: '#b6906c',
  fortd: '#9a7656',
  door: '#5a3622',
  path: '#c2a882',
  glow: '#ffd7b0',
  grass1: '#5f7745',
  grass2: '#77894f',
  f1: '#d45f47',
  f2: '#e3ae4a',
  f3: '#f6e9dc',
  banana: '#4b6739',
};

const NIGHT: Palette = {
  sky1: '#0f1626',
  sky2: '#2a3146',
  sun: '#ebe5d3',
  halo: '#3d465c',
  cloud: '#394258',
  'star-o': '1',
  'sun-o': '0',
  'moon-o': '1',
  city2: '#2a3243',
  city: '#1f2735',
  win: '#f1c77a',
  'win-o': '.9',
  h1: '#27342d',
  stone: '#4b4438',
  stone2: '#3d372d',
  train1: '#8f3e2e',
  train2: '#cbbfa6',
  twin: '#f1c77a',
  h2: '#223127',
  trunk: '#2b241d',
  leaf: '#2e4532',
  jac: '#5b4e7a',
  gul: '#8a4e33',
  h3: '#2b3425',
  h3b: '#232b1d',
  ridge1: '#26303f',
  ridge2: '#24302a',
  fortfar: '#1d2532',
  fort: '#4a4033',
  fortd: '#3b3229',
  door: '#241a14',
  path: '#3d372a',
  glow: '#5a6780',
  grass1: '#3c5133',
  grass2: '#4a5e3a',
  f1: '#a8553f',
  f2: '#b8954a',
  f3: '#c9c6bd',
  banana: '#2a3d26',
};

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function mix(a: Palette, b: Palette, t: number): Palette {
  const blend = (x: number, y: number) => x + (y - x) * t;
  return Object.fromEntries(
    Object.keys(a).map((key) => {
      if (!a[key].startsWith('#')) return [key, blend(+a[key], +b[key]).toFixed(3)];
      const to = channels(b[key]);
      return [key, `rgb(${channels(a[key]).map((c, i) => Math.round(blend(c, to[i])))})`];
    }),
  );
}

/** 0 is midday, 0.5 is sunset, 1 is night. */
export const paletteAt = (t: number) =>
  t < 0.5 ? mix(DAY, DAWN, t * 2) : mix(DAWN, NIGHT, t * 2 - 1);

const declarations = (palette: Palette) =>
  Object.entries(palette)
    .map(([key, value]) => `--p-${key}:${value}`)
    .join(';');

export const paletteCss = `:root,.tod-win{${declarations(DAY)}}:root[data-theme=dark]{${declarations(NIGHT)}}`;
