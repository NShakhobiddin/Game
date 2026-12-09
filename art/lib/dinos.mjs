// Dinozavrlar oroli: 8 ta jonzotning tirik ko'rinishi va skelet bo'laklari.
// Har bir jonzot bitta "umurtqa chizig'i" (dum uchidan bo'yingacha) va oyoq nuqtalari bilan beriladi;
// shu ma'lumotdan ham tana, ham suyaklar chiziladi, shuning uchun ular doim ustma-ust tushadi.

const BONE = '#F7F0DA';
const BONE_D = '#D8CBA4';
const HOLE = '#8F7B52';
const INK = '#2B2F3A';
export const VB = [300, 200];
const r1 = (v) => Math.round(v * 10) / 10;

/** Catmull-Rom: nazorat nuqtalari [x, y, w] orasini silliq to'ldiradi */
function smooth(pts, per = 10) {
  const out = [];
  const at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < per; k++) {
      const t = k / per;
      const q = [0, 1, 2].map((d) => 0.5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t * t + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t * t * t));
      out.push(q);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

const normal = (S, i) => {
  const a = S[Math.max(0, i - 1)];
  const b = S[Math.min(S.length - 1, i + 1)];
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.hypot(dx, dy) || 1;
  return [-dy / l, dx / l];
};

/** Qalinligi o'zgaruvchan "quvur" (tana, bo'yin, dum) */
function tube(S, fill) {
  const L = [];
  const R = [];
  S.forEach((p, i) => {
    const [nx, ny] = normal(S, i);
    L.push(`${r1(p[0] + (nx * p[2]) / 2)} ${r1(p[1] + (ny * p[2]) / 2)}`);
    R.unshift(`${r1(p[0] - (nx * p[2]) / 2)} ${r1(p[1] - (ny * p[2]) / 2)}`);
  });
  const a = S[0];
  const b = S[S.length - 1];
  return `<path d="M${L.join('L')}L${R.join('L')}z" fill="${fill}"/><circle cx="${r1(a[0])}" cy="${r1(a[1])}" r="${r1(a[2] / 2)}" fill="${fill}"/><circle cx="${r1(b[0])}" cy="${r1(b[1])}" r="${r1(b[2] / 2)}" fill="${fill}"/>`;
}

const line = (pts) => 'M' + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join('L');
const stroke = (d, c, w, extra = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"${extra || ' stroke-linecap="round"'}/>`;
const box = (pts, pad = 6) => {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const x = Math.max(0, Math.min(...xs) - pad);
  const y = Math.max(0, Math.min(...ys) - pad);
  return [r1(x), r1(y), r1(Math.min(VB[0], Math.max(...xs) + pad) - x), r1(Math.min(VB[1], Math.max(...ys) + pad) - y)];
};

/** Oyoq: tirik ko'rinishi */
function legOut(pts, w0, w1, c) {
  const foot = pts[pts.length - 1];
  return stroke(line(pts.slice(0, 2)), c, w0) + stroke(line(pts.slice(1)), c, w1) + stroke(`M${foot[0]} ${foot[1] - 1}h${r1(w1 * 0.55)}`, c, r1(w1 * 0.8));
}
/** Oyoq: suyaklari */
function legBone(pts, c = BONE, w = 5) {
  const foot = pts[pts.length - 1];
  return stroke(line(pts), c, w) + pts.slice(0, -1).map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r1(w * 0.8)}" fill="${c}"/>`).join('') + stroke(`M${foot[0]} ${foot[1]}h9M${foot[0]} ${foot[1]}l8-4`, c, 3);
}
const shift = (pts, dx, dy = 0) => pts.map(([x, y], i) => [x + dx, i === pts.length - 1 ? y : y + dy]);

/** Bosh: tirik va suyak ko'rinishi bitta shakldan */
function headOut(h, c, dark) {
  let s = (h.back ? h.back(c, dark) : '') + `<path d="${h.low}" fill="${dark}"/><path d="${h.up}" fill="${c}"/>`;
  if (h.teeth) s += teeth(h.teeth, '#fff');
  s += (h.deco ? h.deco(c, dark) : '') + `<circle cx="${h.eye[0]}" cy="${h.eye[1]}" r="${h.eye[2]}" fill="#fff"/><circle cx="${h.eye[0] + 1}" cy="${h.eye[1]}" r="${r1(h.eye[2] * 0.55)}" fill="${INK}"/>`;
  if (h.nose) s += `<circle cx="${h.nose[0]}" cy="${h.nose[1]}" r="1.800" fill="${dark}"/>`;
  return s;
}
function headBone(h) {
  let s = (h.back ? h.back(BONE_D, BONE_D) : '') + `<path d="${h.low}" fill="${BONE_D}"/><path d="${h.up}" fill="${BONE}"/>`;
  if (h.teeth) s += teeth(h.teeth, BONE);
  s += (h.deco ? h.deco(BONE, BONE_D) : '') + `<circle cx="${h.eye[0]}" cy="${h.eye[1]}" r="${r1(h.eye[2] * 1.25)}" fill="${HOLE}"/>`;
  if (h.hole) s += `<ellipse cx="${h.hole[0]}" cy="${h.hole[1]}" rx="${h.hole[2]}" ry="${h.hole[3]}" fill="${HOLE}"/>`;
  if (h.nose) s += `<circle cx="${h.nose[0]}" cy="${h.nose[1]}" r="2.600" fill="${HOLE}"/>`;
  return s;
}
function teeth(t, c) {
  let s = '';
  for (let i = 0; i < t.n; i++) {
    const f = (i + 0.5) / t.n;
    const x = t.from[0] + (t.to[0] - t.from[0]) * f;
    const y = t.from[1] + (t.to[1] - t.from[1]) * f;
    s += `<path d="M${r1(x - t.w / 2)} ${r1(y)}l${t.w / 2} ${t.len}l${t.w / 2}-${t.len}z" fill="${c}"/>`;
  }
  return s;
}

/** Umumiy quruvchi */
function make(sp) {
  const S = smooth(sp.spine);
  const hi = sp.hip * 10;
  const si = sp.shoulder * 10;
  const { body, dark } = sp.color;
  const farH = shift(sp.hind, -13, -2);
  const farF = shift(sp.front, sp.arm ? -3 : -12, -2);
  const fw = sp.fw;
  const hw = sp.hw;

  let out = legOut(farH, hw[0], hw[1], dark) + legOut(farF, fw[0], fw[1], dark);
  out += tube(S, body);
  if (sp.belly) out += stroke(line(S.slice(hi - 4, si + 6).map((p, i) => { const [nx, ny] = normal(S, hi - 4 + i); return [p[0] + nx * p[2] * 0.33, p[1] + ny * p[2] * 0.33]; })), sp.belly, r1(S[hi][2] * 0.2), ' stroke-linecap="round" opacity=".5"');
  out += (sp.skin ? sp.skin(S, body, dark) : '') + legOut(sp.hind, hw[0], hw[1], body) + legOut(sp.front, fw[0], fw[1], body);
  out += headOut(sp.head, body, dark);

  // Suyak bo'laklari
  const neck = S.slice(hi);
  const tail = S.slice(0, hi + 1);
  let ribs = '';
  const ribPts = [];
  for (let i = hi + 3; i <= si + 2; i += 4) {
    const p = S[i];
    const [nx, ny] = normal(S, i);
    const L = p[2] * 0.4;
    ribs += `M${r1(p[0])} ${r1(p[1])}q${r1(nx * L * 0.5 - 5)} ${r1(ny * L * 0.5)} ${r1(nx * L - 1)} ${r1(ny * L)}`;
    ribPts.push([p[0] + nx * L, p[1] + ny * L]);
  }
  const extra = sp.bones ? sp.bones(S) : {};
  const parts = [
    { id: 'bosh', name: 'Bosh suyagi', svg: headBone(sp.head), box: sp.head.box },
    {
      id: 'tana',
      name: 'Umurtqa va qovurgʻalar',
      svg: (extra.tana?.svg ?? '') + stroke(ribs, BONE, 3.200) + stroke(line(neck), BONE, 6.500, ' stroke-dasharray="6 3" stroke-linecap="butt"'),
      box: box([...neck, ...ribPts, ...(extra.tana?.pts ?? [])], 7),
    },
    {
      id: 'dum',
      name: 'Dum suyaklari',
      svg: (extra.dum?.svg ?? '') + stroke(line(tail.slice(0, Math.ceil(tail.length / 2) + 1)), BONE, 3.600, ' stroke-dasharray="5 3" stroke-linecap="butt"') + stroke(line(tail.slice(Math.ceil(tail.length / 2))), BONE, 5.500, ' stroke-dasharray="6 3" stroke-linecap="butt"'),
      box: box([...tail, ...(extra.dum?.pts ?? [])], 6),
    },
    { id: 'orqa', name: 'Orqa oyoqlar', svg: legBone(farH, BONE_D) + legBone(sp.hind), box: box([...farH, ...sp.hind, [sp.hind.at(-1)[0] + 10, sp.hind.at(-1)[1]]], 6) },
    { id: 'old', name: sp.arm ? 'Qoʻl suyaklari' : 'Oldingi oyoqlar', svg: legBone(farF, BONE_D, sp.arm ? 3.500 : 5) + legBone(sp.front, BONE, sp.arm ? 3.500 : 5), box: box([...farF, ...sp.front, [sp.front.at(-1)[0] + 10, sp.front.at(-1)[1]]], 6) },
  ];
  return { out, parts };
}

/* ---------- Turlar ---------- */

const spots = (S, from, to, step, c, r = 3) => {
  let s = '';
  for (let i = from; i <= to; i += step) {
    const [nx, ny] = normal(S, i);
    s += `<circle cx="${r1(S[i][0] - nx * S[i][2] * 0.26)}" cy="${r1(S[i][1] - ny * S[i][2] * 0.26)}" r="${r}" fill="${c}"/>`;
  }
  return s;
};
const stripes = (S, from, to, step, c) => {
  let d = '';
  for (let i = from; i <= to; i += step) {
    const [nx, ny] = normal(S, i);
    const p = S[i];
    d += `M${r1(p[0] - nx * p[2] * 0.48)} ${r1(p[1] - ny * p[2] * 0.48)}l${r1(nx * p[2] * 0.34)} ${r1(ny * p[2] * 0.34)}`;
  }
  return stroke(d, c, 4);
};

const trex = make({
  color: { body: '#6DAE3F', dark: '#4C8A28' },
  belly: '#D9EDB0',
  spine: [[8, 92, 4], [50, 98, 12], [95, 104, 30], [135, 106, 52], [178, 100, 46], [208, 84, 32], [226, 70, 26]],
  hip: 3,
  shoulder: 4,
  hind: [[136, 122], [158, 150], [138, 168], [156, 184]],
  hw: [24, 13],
  front: [[190, 114], [200, 128], [210, 124]],
  fw: [7, 6],
  arm: true,
  skin: (S, c, d) => stripes(S, 8, 44, 5, d),
  head: {
    up: 'M214 62q0-24 28-27l32-1q16 2 18 16v9q-1 6-9 6l-40 3-16 6z',
    low: 'M222 70l46-2q6 8-2 14l-30 6q-14 2-16-12z',
    eye: [249, 47, 4.500],
    nose: [286, 43],
    hole: [232, 54, 6, 4.500],
    teeth: { from: [240, 68], to: [290, 65], n: 7, w: 6, len: 7 },
    box: [208, 30, 90, 64],
  },
});

const timur = make({
  color: { body: '#E0A04A', dark: '#B5722A' },
  belly: '#F8E3B8',
  spine: [[10, 96, 3], [56, 100, 8], [104, 104, 20], [140, 104, 36], [178, 98, 32], [206, 82, 22], [224, 68, 18]],
  hip: 3,
  shoulder: 4,
  hind: [[140, 116], [160, 146], [140, 166], [158, 184]],
  hw: [17, 10],
  front: [[186, 108], [198, 124], [212, 122]],
  fw: [6.500, 5.500],
  arm: true,
  skin: (S, c, d) => {
    // bo'yin va belidagi mayin "yol"
    let s = '';
    for (let i = 22; i <= 58; i += 3) {
      const [nx, ny] = normal(S, i);
      const p = S[i];
      const x = p[0] - (nx * p[2]) / 2;
      const y = p[1] - (ny * p[2]) / 2;
      s += `<path d="M${r1(x - 3)} ${r1(y + 1)}l${r1(-nx * 9 - 3)} ${r1(-ny * 9)}l6 ${r1(8)}z" fill="${d}"/>`;
    }
    return s + stripes(S, 6, 28, 5, d);
  },
  head: {
    up: 'M214 60q0-18 22-20l36 2q12 2 14 12v6q-1 5-8 5l-38 2-14 4z',
    low: 'M222 66l44-1q4 6-2 10l-28 5q-12 1-14-9z',
    eye: [244, 50, 4],
    nose: [280, 47],
    hole: [231, 56, 5, 3.500],
    teeth: { from: [240, 65], to: [282, 63], n: 7, w: 5, len: 5.500 },
    box: [208, 34, 84, 52],
  },
});

const velo = make({
  color: { body: '#C97B3D', dark: '#8E4F1F' },
  belly: '#F3D9B5',
  spine: [[10, 88, 3], [60, 96, 6], [112, 104, 16], [146, 106, 30], [180, 98, 26], [204, 78, 16], [220, 62, 13]],
  hip: 3,
  shoulder: 4,
  hind: [[148, 118], [168, 148], [148, 166], [164, 184]],
  hw: [14, 8],
  front: [[186, 106], [200, 122], [216, 116]],
  fw: [6, 5],
  arm: true,
  skin: (S, c, d) =>
    // dum uchidagi va qo'ldagi patlar
    `<path d="M10 88 0 70l16 10zM10 88-2 92l14 4zM22 90 10 72l20 12z" fill="${d}"/>` +
    `<path d="M188 110l-10 26 12-10-2 18 12-14 2 14 8-22z" fill="${d}"/>` +
    `<path d="M164 184q6-12 0-16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    spots(S, 14, 36, 6, d, 2.500),
  head: {
    up: 'M211 58q0-15 17-16l38 6q8 2 8 8v3q0 4-6 4h-38l-10 4z',
    low: 'M219 63l40 2q2 5-3 7l-26 2q-10 0-11-6z',
    eye: [234, 51, 3.600],
    nose: [268, 53],
    hole: [224, 57, 4, 3],
    teeth: { from: [232, 63], to: [270, 63], n: 7, w: 4.500, len: 4.500 },
    back: (c, d) => `<path d="M214 50l-12-12 16 4-6-14 14 12z" fill="${d}"/>`,
    box: [198, 24, 82, 54],
  },
});

const tric = make({
  color: { body: '#E3A64E', dark: '#B67A2B' },
  belly: '#F8E6BE',
  spine: [[10, 122, 4], [50, 118, 14], [96, 106, 42], [142, 100, 60], [190, 106, 54], [216, 112, 40]],
  hip: 2,
  shoulder: 4,
  hind: [[104, 128], [96, 156], [104, 184]],
  hw: [26, 21],
  front: [[192, 132], [196, 160], [192, 184]],
  fw: [22, 19],
  skin: (S, c, d) => spots(S, 14, 38, 6, d, 3.500),
  head: {
    back: (c, d) => `<path d="M206 112q-22-52 20-62q26-4 34 24z" fill="${d}"/><path d="M211 104q-14-38 16-45q18-2 24 16z" fill="${c}" opacity=".55"/><path d="M240 80l22-44-2 46z" fill="${d === BONE_D ? BONE_D : '#E9E2CF'}" opacity=".8"/>`,
    up: 'M214 96q8-24 36-18l30 16q12 8 8 18l-8 2-52 8q-18-2-14-26z',
    low: 'M232 118l48-6 6-2q4 8-2 12-22 8-50 2z',
    eye: [250, 96, 4],
    nose: [282, 104],
    hole: [224, 76, 7, 9],
    deco: (c, d) => `<path d="M248 84l26-44-4 48z" fill="${c === BONE ? BONE : '#F3EEDD'}"/><path d="M276 94l8-20 5 22z" fill="${c === BONE ? BONE : '#F3EEDD'}"/><path d="M288 112q8 4 2 14l-8-4z" fill="${d}"/>`,
    box: [198, 32, 98, 98],
  },
});

const plateShape = (x, y, nx, ny, s) => {
  const tx = -ny;
  const ty = nx;
  const P = (a, b) => `${r1(x + tx * a - nx * b)} ${r1(y + ty * a - ny * b)}`;
  return `M${P(-s * 0.5, -2)}L${P(-s * 0.36, s * 0.9)}L${P(0, s * 1.5)}L${P(s * 0.36, s * 0.9)}L${P(s * 0.5, -2)}z`;
};
const stegPlates = (S) => {
  const sizes = [5, 8, 12, 16, 20, 20, 16, 12, 8, 6];
  let d = '';
  const pts = [];
  sizes.forEach((s, k) => {
    const i = 12 + k * 4;
    const [nx, ny] = normal(S, i);
    const p = S[i];
    const x = p[0] - (nx * p[2]) / 2;
    const y = p[1] - (ny * p[2]) / 2;
    d += plateShape(x, y, nx, ny, s);
    pts.push([x - nx * s * 1.5, y - ny * s * 1.5]);
  });
  return { d, pts };
};
const steg = make({
  color: { body: '#7DB66B', dark: '#4F8A45' },
  belly: '#DDF0C4',
  spine: [[8, 112, 3], [46, 110, 10], [92, 94, 40], [140, 80, 62], [186, 98, 46], [222, 128, 22], [250, 146, 14]],
  hip: 2,
  shoulder: 4,
  hind: [[112, 112], [104, 152], [112, 184]],
  hw: [27, 20],
  front: [[190, 124], [194, 158], [190, 184]],
  fw: [19, 15],
  skin: (S, c, d) => `<path d="${stegPlates(S).d}" fill="#F28C38"/><path d="M10 112 0 92l14 14zM18 112l-6-22 12 18z" fill="#F3EEDD"/>` + spots(S, 22, 44, 6, d, 3),
  bones: (S) => {
    const pl = stegPlates(S);
    return {
      tana: { svg: `<path d="${pl.d}" fill="${BONE_D}"/>`, pts: pl.pts.slice(3) },
      dum: { svg: `<path d="M10 112 0 92l14 14zM18 112l-6-22 12 18z" fill="${BONE}"/>`, pts: [[0, 90], ...pl.pts.slice(0, 3)] },
    };
  },
  head: {
    up: 'M242 140q6-10 20-8l20 8q6 4 4 10l-4 3-30 3q-12-4-10-16z',
    low: 'M250 152l32-2q2 6-4 8l-20 2q-8-2-8-8z',
    eye: [262, 142, 3],
    nose: [282, 146],
    box: [236, 126, 56, 40],
  },
});

const brach = make({
  color: { body: '#5FA4C9', dark: '#3A7BA1' },
  belly: '#CFE8F2',
  spine: [[6, 152, 3], [40, 142, 8], [84, 122, 28], [130, 110, 50], [172, 102, 48], [206, 72, 27], [232, 38, 18], [246, 18, 14]],
  hip: 3,
  shoulder: 4,
  hind: [[126, 128], [122, 158], [126, 184]],
  hw: [24, 19],
  front: [[178, 122], [182, 156], [178, 184]],
  fw: [21, 17],
  skin: (S, c, d) => spots(S, 18, 62, 5, d, 3.200),
  head: {
    up: 'M238 20q-2-16 14-15q8-4 12 4l16 7q6 4 2 9l-4 2-28 2q-10 0-12-9z',
    low: 'M248 26l30-1q2 5-4 7l-18 2q-8-2-8-8z',
    eye: [257, 14, 3],
    nose: [276, 18],
    box: [232, 0, 56, 40],
  },
});

const scutes = (S, c) => {
  let s = '';
  for (let i = 12; i <= 46; i += 3) {
    const [nx, ny] = normal(S, i);
    const p = S[i];
    const x = p[0] - (nx * p[2]) / 2;
    const y = p[1] - (ny * p[2]) / 2;
    s += `<path d="M${r1(x - 5)} ${r1(y + 2)}l5-10 5 10z" fill="${c}"/>`;
    if (i % 2 === 0) s += `<ellipse cx="${r1(p[0] - nx * p[2] * 0.2)}" cy="${r1(p[1] - ny * p[2] * 0.2)}" rx="5" ry="3.500" fill="${c}"/>`;
  }
  return s;
};
const anky = make({
  color: { body: '#B0946A', dark: '#7A6340' },
  belly: '#E9DDC3',
  spine: [[28, 128, 8], [62, 126, 13], [102, 118, 36], [150, 112, 56], [198, 118, 48], [228, 130, 28]],
  hip: 2,
  shoulder: 4,
  hind: [[110, 136], [106, 162], [110, 184]],
  hw: [23, 19],
  front: [[198, 140], [200, 164], [198, 184]],
  fw: [21, 18],
  skin: (S, c, d) => `<ellipse cx="20" cy="128" rx="17" ry="12" fill="${d}"/>` + scutes(S, d),
  bones: (S) => ({
    tana: { svg: scutes(S, BONE_D), pts: [[150, 76]] },
    dum: { svg: `<ellipse cx="20" cy="128" rx="17" ry="12" fill="${BONE}"/><ellipse cx="16" cy="126" rx="6" ry="4" fill="${BONE_D}"/>`, pts: [[2, 114], [2, 142]] },
  }),
  head: {
    back: (c, d) => `<path d="M228 120l-8-16 16 10zM240 114l-2-16 12 14z" fill="${d}"/>`,
    up: 'M224 122q8-12 26-8l22 8q10 6 6 16l-6 4-36 4q-14-4-12-24z',
    low: 'M236 144l38-4q2 6-4 9l-24 2q-10-1-10-7z',
    eye: [250, 126, 3.200],
    nose: [274, 132],
    box: [214, 94, 72, 64],
  },
});

/* ---------- Pteranodon (alohida chizilgan) ---------- */
const ptera = (() => {
  const body = '#D8694A';
  const dark = '#A8482E';
  const wing = '#F0B08A';
  const nearW = [[146, 112], [102, 72], [62, 50], [8, 38]];
  const farW = [[160, 110], [200, 72], [238, 52], [292, 46]];
  const legs = [[140, 132], [122, 150], [108, 170]];
  const legs2 = [[150, 134], [136, 154], [124, 174]];
  const neck = [[162, 108], [176, 96], [192, 86]];
  const head = {
    back: (c, d) => `<path d="M186 90 158 44l36 30z" fill="${d}"/>`,
    up: 'M184 84q4-12 16-10l64 36q-40 0-72-8-10-4-8-18z',
    low: 'M196 100l64 10q-34 8-58 0z',
    eye: [200, 84, 3.200],
    box: [152, 38, 118, 84],
  };
  const out =
    `<path d="M160 110 200 72 238 52 292 46 214 100 168 132z" fill="${dark}"/>` +
    stroke(line(legs2), dark, 6) +
    `<path d="M146 112 102 72 62 50 8 38 70 92 132 136z" fill="${wing}"/>` +
    stroke(line(nearW), body, 7) +
    `<ellipse cx="152" cy="120" rx="22" ry="15" fill="${body}" transform="rotate(-20 152 120)"/>` +
    stroke(line(neck), body, 11) +
    stroke(line(legs), body, 6) +
    stroke('M108 170l-10 2M108 170l-6 8', body, 3.500) +
    headOut(head, body, dark);
  const ribs = 'M146 112q-8 8-4 18M154 110q-8 8-4 20M162 108q-6 8-2 18';
  const wingBone = (pts, c) => stroke(line(pts), c, 4.500) + pts.slice(0, 3).map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.600" fill="${c}"/>`).join('') + stroke(`M${pts[2][0]} ${pts[2][1]}l${pts[2][0] < 150 ? -8 : 8} 10M${pts[2][0]} ${pts[2][1]}l${pts[2][0] < 150 ? -2 : 2} 12`, c, 2.500);
  const parts = [
    { id: 'bosh', name: 'Bosh suyagi', svg: headBone(head), box: head.box },
    { id: 'tana', name: 'Umurtqa va qovurgʻalar', svg: stroke(ribs, BONE, 3) + stroke(line([[134, 128], [148, 116], ...neck]), BONE, 6, ' stroke-dasharray="5 3" stroke-linecap="butt"'), box: box([[134, 128], [142, 132], [160, 128], ...neck], 7) },
    { id: 'qanot1', name: 'Qanot suyaklari', svg: wingBone(nearW, BONE), box: box([...nearW, [54, 62]], 6) },
    { id: 'qanot2', name: 'Qanot suyaklari', svg: wingBone(farW, BONE), box: box([...farW, [246, 64]], 6) },
    { id: 'orqa', name: 'Oyoq suyaklari', svg: legBone(legs2, BONE_D, 3.500) + legBone(legs, BONE, 3.500), box: box([...legs, ...legs2, [118, 178]], 7) },
  ];
  return { out, parts };
})();

export const DINOS = { trex, tric, steg, brach, timur, velo, anky, ptera };
export const DINO_IDS = Object.keys(DINOS);
const svg = (inner, vb = `0 0 ${VB[0]} ${VB[1]}`) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${inner}</svg>`;
export const dinoSvg = (id) => svg(DINOS[id].out);
export const boneSvg = (id) => svg(`<rect width="300" height="200" rx="20" fill="#C9A66B"/>` + DINOS[id].parts.map((p) => p.svg).join(''));
