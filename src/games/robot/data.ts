/** Kodlash oroli: 24 ta daraja, buyruqlarni bajarish va yechim topish. */

export type Dir = 'U' | 'D' | 'L' | 'R';
export interface Cmd {
  dir: Dir;
  /** Necha marta takrorlanadi (1–3) */
  times: number;
}

export interface Level {
  size: number;
  start: [number, number];
  home: [number, number];
  walls: string[];
  stars: string[];
  /** Buyruqlar soni chegarasi */
  max: number;
  /** Takrorlash (×2, ×3) tugmalari bormi */
  repeat: boolean;
}

/** R – robot, H – uy, # – to'siq, * – yulduz */
function parse(rows: string[], max: number, repeat = false): Level {
  const lv: Level = { size: rows.length, start: [0, 0], home: [0, 0], walls: [], stars: [], max, repeat };
  rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === 'R') lv.start = [x, y];
      else if (ch === 'H') lv.home = [x, y];
      else if (ch === '#') lv.walls.push(`${x},${y}`);
      else if (ch === '*') lv.stars.push(`${x},${y}`);
    }),
  );
  return lv;
}

/** Oson: 4×4 maydon, 3 tagacha buyruq. */
const EASY: Level[] = [
  parse(['....', 'R.H.', '....', '....'], 3),
  parse(['....', '....', 'R..H', '....'], 3),
  parse(['.R..', '....', '....', '.H..'], 3),
  parse(['....', '.R..', '..H.', '....'], 3),
  parse(['H...', '....', '.R..', '....'], 3),
  parse(['....', '.R#.', '..H.', '....'], 3),
  parse(['..H.', '.#..', '.R..', '....'], 3),
  parse(['....', 'H...', '.#R.', '....'], 3),
];

/** O'rta: 5×5 maydon, 6 tagacha buyruq, to'siqlar va yulduzlar. */
const MEDIUM: Level[] = [
  parse(['.....', 'R.*.H', '.....', '.....', '.....'], 6),
  parse(['R....', '.....', '*....', '.....', 'H....'], 6),
  parse(['R.*..', '.....', '..H..', '.....', '.....'], 6),
  parse(['.....', '.R#..', '..#H.', '.*...', '.....'], 6),
  parse(['.....', '.H#..', '...*.', '....R', '.....'], 6),
  parse(['.....', '.....', 'R*#H.', '.....', '.....'], 6),
  parse(['..H..', '.*#..', '.....', '.*.R.', '.....'], 6),
  parse(['.....', '..#..', 'R#.*H', '.....', '.....'], 6),
];

/** Qiyin: 5×5 yoki 6×6 maydon, takrorlash va buyruqlar soniga qattiq chegara. */
const HARD: Level[] = [
  parse(['R....', '.....', '.....', 'H....', '.....'], 1, true),
  parse(['.....', '.....', 'R...H', '.....', '.....'], 2, true),
  parse(['R..*.', '.....', '.....', '...H.', '.....'], 2, true),
  parse(['.....', '.H...', '.#...', '.#.*.', '.R...'], 3, true),
  parse(['R.....', '......', '......', '.....*', '......', '.....H'], 4, true),
  parse(['......', '.####.', '.R..#.', '....#H', '......', '......'], 4, true),
  parse(['*....H', '......', '......', 'R.....', '......', '......'], 3, true),
  parse(['......', '.*##..', '..#H..', '..#...', 'R.....', '......'], 5, true),
];

export const LEVELS: Level[][] = [EASY, MEDIUM, HARD];

const STEP: Record<Dir, [number, number]> = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };
export const DIRS: Dir[] = ['L', 'U', 'D', 'R'];

export type Outcome = 'win' | 'bump' | 'edge' | 'short' | 'nostar';

export interface Trace {
  /** Robot bosib o'tgan kataklar (boshlang'ich katakdan keyin) */
  path: { x: number; y: number; cmd: number; star?: string }[];
  outcome: Outcome;
  /** Xato qilgan buyruq raqami (bump va edge uchun) */
  bad?: number;
}

/** Dasturni bajaradi. Robot barcha yulduzlar bilan uyga kirsa, o'sha zahoti to'xtaydi. */
export function simulate(lv: Level, prog: Cmd[]): Trace {
  let [x, y] = lv.start;
  const left = new Set(lv.stars);
  const path: Trace['path'] = [];
  for (let c = 0; c < prog.length; c++) {
    const [dx, dy] = STEP[prog[c]!.dir];
    for (let k = 0; k < prog[c]!.times; k++) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= lv.size || ny >= lv.size) return { path, outcome: 'edge', bad: c };
      if (lv.walls.includes(`${nx},${ny}`)) return { path, outcome: 'bump', bad: c };
      x = nx;
      y = ny;
      const key = `${x},${y}`;
      const star = left.delete(key) ? key : undefined;
      path.push({ x, y, cmd: c, star });
      if (x === lv.home[0] && y === lv.home[1] && left.size === 0) return { path, outcome: 'win' };
    }
  }
  if (x === lv.home[0] && y === lv.home[1]) return { path, outcome: 'nostar' };
  return { path, outcome: left.size && path.length ? 'short' : 'short' };
}

/** Eng qisqa dasturni topadi (kenglik bo'yicha qidiruv). Yechim bo'lmasa null. */
export function solve(lv: Level, allowRepeat = lv.repeat, limit = 12): Cmd[] | null {
  const starIdx = new Map(lv.stars.map((s, i) => [s, i]));
  const all = (1 << lv.stars.length) - 1;
  const key = (x: number, y: number, m: number): string => `${x},${y},${m}`;
  const seen = new Set<string>([key(lv.start[0], lv.start[1], 0)]);
  let layer: { x: number; y: number; m: number; prog: Cmd[] }[] = [{ x: lv.start[0], y: lv.start[1], m: 0, prog: [] }];
  for (let depth = 0; depth < limit && layer.length; depth++) {
    const next: typeof layer = [];
    for (const st of layer) {
      for (const dir of DIRS) {
        const [dx, dy] = STEP[dir];
        let { x, y, m } = st;
        for (let t = 1; t <= (allowRepeat ? 3 : 1); t++) {
          x += dx;
          y += dy;
          if (x < 0 || y < 0 || x >= lv.size || y >= lv.size || lv.walls.includes(`${x},${y}`)) break;
          const si = starIdx.get(`${x},${y}`);
          if (si !== undefined) m |= 1 << si;
          const prog = [...st.prog, { dir, times: t }];
          if (x === lv.home[0] && y === lv.home[1] && m === all) return prog;
          const k = key(x, y, m);
          if (!seen.has(k)) {
            seen.add(k);
            next.push({ x, y, m, prog });
          }
        }
      }
    }
    layer = next;
  }
  return null;
}
