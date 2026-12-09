// Tana oroli: "rentgen" uchun ikki qatlamli chizmalar — tashqi ko'rinish va ichki (suyaklar, a'zolar).
// Tasvirlar sxematik: faqat asosiy a'zolar va skelet.

const X = '#2D4F8A'; // rentgendagi tana soyasi
const BONE = '#F2F6FF';
const INK = '#2B2F3A';
const bone = (d, w = 6) => `<path d="${d}" stroke="${BONE}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const joints = (pts, r = 4.500) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${BONE}"/>`).join('');

/* ---------- Bola ---------- */
const childShape = (c) =>
  `<path d="M84 210 82 290M116 210 118 290" stroke="${c.skin}" stroke-width="22" stroke-linecap="round"/>` +
  `<ellipse cx="78" cy="300" rx="17" ry="10" fill="${c.shoe}"/><ellipse cx="122" cy="300" rx="17" ry="10" fill="${c.shoe}"/>` +
  `<path d="M62 110 40 186M138 110 160 186" stroke="${c.skin}" stroke-width="19" stroke-linecap="round"/>` +
  `<path d="M64 186h72l4 44h-34l-6-22-6 22H60z" fill="${c.shorts}"/>` +
  `<path d="M66 98q34 10 68 0l22 34-18 12-4-8v62H66v-62l-4 8-18-12z" fill="${c.shirt}"/>` +
  `<rect x="90" y="80" width="20" height="22" rx="8" fill="${c.neck}"/>` +
  `<circle cx="63" cy="56" r="8" fill="${c.skin}"/><circle cx="137" cy="56" r="8" fill="${c.skin}"/>` +
  `<circle cx="100" cy="52" r="37" fill="${c.skin}"/>` +
  `<path d="M63 52q-4-42 37-42t37 42q-10-24-37-24T63 52z" fill="${c.hair}"/>`;

const childOut =
  childShape({ skin: '#FFD0A6', neck: '#F2B588', hair: '#5A3A22', shirt: '#2FB5C6', shorts: '#3F5CB0', shoe: '#FF8A1F' }) +
  `<circle cx="87" cy="57" r="4.500" fill="${INK}"/><circle cx="113" cy="57" r="4.500" fill="${INK}"/>` +
  `<circle cx="77" cy="69" r="6" fill="#FF9D8A" opacity=".55"/><circle cx="123" cy="69" r="6" fill="#FF9D8A" opacity=".55"/>` +
  `<path d="M89 71q11 9 22 0" stroke="#B5533C" stroke-width="3" fill="none" stroke-linecap="round"/>` +
  `<path d="M90 140l7 7 13-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`;

let ribs = '';
for (let i = 0; i < 5; i++) {
  const y = 112 + i * 10;
  ribs += bone(`M100 ${y}q-28-2-30 14M100 ${y}q28-2 30 14`, 3.500);
}
const childIn =
  childShape({ skin: X, neck: X, hair: X, shirt: X, shorts: X, shoe: X }) +
  // skelet
  `<circle cx="100" cy="50" r="27" fill="${BONE}"/><path d="M85 70h30v9q-15 9-30 0z" fill="${BONE}"/>` +
  `<circle cx="89" cy="60" r="6" fill="${X}"/><circle cx="111" cy="60" r="6" fill="${X}"/><path d="M100 66l-3 6h6z" fill="${X}"/>` +
  `<path d="M90 78h20" stroke="${X}" stroke-width="1.500"/>` +
  `<path d="M100 84V198" stroke="${BONE}" stroke-width="7" stroke-dasharray="6 3"/>` +
  bone('M100 104 66 108M100 104 134 108', 4.500) +
  ribs +
  `<path d="M74 190q26 14 52 0l-7 20q-19 8-38 0z" fill="${BONE}"/><circle cx="90" cy="202" r="4" fill="${X}"/><circle cx="110" cy="202" r="4" fill="${X}"/>` +
  bone('M64 110 52 150 42 186M136 110 148 150 158 186') +
  joints([[64, 110], [52, 150], [42, 187], [136, 110], [148, 150], [158, 187]]) +
  bone('M86 212 83 250 82 290M114 212 117 250 118 290', 7) +
  joints([[86, 212], [83, 250], [114, 212], [117, 250]], 5.500) +
  bone('M82 294H70M118 294h12', 6) +
  // a'zolar
  `<path d="M77 38q0-18 23-18t23 18q0 14-23 14T77 38z" fill="#FF9DB8"/>` +
  `<path d="M100 21v30M86 30q7 6 0 13M114 30q-7 6 0 13M91 25q4 6 9 2M109 25q-4 6-9 2" stroke="#E76A90" stroke-width="2.500" fill="none" stroke-linecap="round"/>` +
  `<path d="M100 92v16l-9 7M100 108l9 7" stroke="#9FD0F0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M92 112q-21 4-23 42q13 8 23-2z" fill="#F7A6BE"/><path d="M108 112q21 4 23 42q-13 8-23-2z" fill="#F7A6BE"/>` +
  `<path d="M86 124q-6 8-8 20M114 124q6 8 8 20" stroke="#E57F9E" stroke-width="2.500" fill="none" stroke-linecap="round"/>` +
  `<path d="M104 130c-5-8-16-2-10 8l10 12 10-12c6-10-5-16-10-8z" fill="#E5484D"/>` +
  `<path d="M98 157q3-9 14-7q12 4 8 16q-6 10-18 6q-8-4-4-15z" fill="#FFB347"/>` +
  `<path d="M84 181h34q6 0 6 6t-6 6H88q-6 0-6 6t6 6h28" stroke="#E79A7B" stroke-width="7" fill="none" stroke-linecap="round"/>`;

/* ---------- Baliq (o'ngga qaragan) ---------- */
const fishShape = (c) =>
  `<path d="M60 100 16 58q12 42 0 84z" fill="${c.fin}"/>` +
  `<path d="M104 54q34-34 80-4z" fill="${c.fin}"/><path d="M128 148q8 26 36 16l-8-20z" fill="${c.fin}"/>` +
  `<ellipse cx="146" cy="100" rx="94" ry="54" fill="${c.body}"/>`;
let fishBones = '';
for (let x = 76; x <= 178; x += 13) {
  const h = 38 * Math.sin(((x - 50) / 150) * Math.PI) + 4;
  fishBones += `M${x} 100l-7-${h.toFixed(0)}M${x} 100l-7 ${h.toFixed(0)}`;
}
const fishOut =
  fishShape({ body: '#3BA4E8', fin: '#2B7FC2' }) +
  `<path d="M92 76q8 8 0 16M112 66q8 8 0 16M132 76q8 8 0 16M112 108q8 8 0 16M92 116q8 8 0 16M136 118q8 8 0 16" stroke="#2B7FC2" stroke-width="3" fill="none" stroke-linecap="round"/>` +
  `<path d="M182 62q-18 38 0 76" stroke="#2B7FC2" stroke-width="4" fill="none" stroke-linecap="round"/>` +
  `<path d="M156 104q-22 14-4 30q16-10 4-30z" fill="#2B7FC2"/>` +
  `<circle cx="204" cy="86" r="12" fill="#fff"/><circle cx="207" cy="86" r="6" fill="${INK}"/>` +
  `<path d="M226 112q8 2 12-4" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const fishIn =
  fishShape({ body: X, fin: X }) +
  bone(fishBones, 2.500) +
  bone('M188 100H56', 5) +
  bone('M56 100 22 68M56 100 20 100M56 100 22 132', 2.500) +
  `<path d="M186 74q36 2 50 26q-14 24-50 26z" fill="${BONE}"/><circle cx="208" cy="90" r="8" fill="${X}"/>` +
  `<path d="M180 80q-12 20 0 40M171 82q-11 18 0 36M162 85q-9 15 0 30" stroke="#FF6B6B" stroke-width="4.500" fill="none" stroke-linecap="round"/>`;

/* ---------- Qush (o'ngga qaragan) ---------- */
const birdShape = (c) =>
  `<path d="M76 120 20 96l12 28-14 24 60-8z" fill="${c.tail}"/>` +
  `<path d="M122 158v36M148 158v36" stroke="${c.leg}" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M122 194h-12M122 194h12M148 194h-12M148 194h12" stroke="${c.leg}" stroke-width="5" stroke-linecap="round"/>` +
  `<ellipse cx="134" cy="118" rx="66" ry="48" fill="${c.body}"/>` +
  `<circle cx="198" cy="70" r="31" fill="${c.body}"/>` +
  `<path d="M224 60l32 12-32 10z" fill="${c.beak}"/>`;
const birdOut =
  birdShape({ body: '#FF7F50', tail: '#D95F33', leg: '#E09A00', beak: '#FFC02E' }) +
  `<path d="M92 104q46-24 90 8q-38 36-90-8z" fill="#D95F33"/>` +
  `<path d="M150 150q-14 12-34 6" stroke="#FFD0B8" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/>` +
  `<circle cx="206" cy="64" r="8" fill="#fff"/><circle cx="208" cy="64" r="4.500" fill="${INK}"/>`;
const hollow = (d) => bone(d, 8) + `<path d="${d}" stroke="${X}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const birdIn =
  birdShape({ body: X, tail: X, leg: X, beak: X }) +
  `<circle cx="198" cy="70" r="21" fill="${BONE}"/><circle cx="205" cy="65" r="6.500" fill="${X}"/>` +
  `<path d="M216 62l30 10-30 8z" fill="${BONE}"/>` +
  `<path d="M186 88q-10 10-22 14" stroke="${BONE}" stroke-width="6" stroke-dasharray="5 3" fill="none"/>` +
  `<path d="M164 102 82 124" stroke="${BONE}" stroke-width="6" stroke-dasharray="6 3"/>` +
  bone('M82 124 40 112M82 124 36 130', 2.500) +
  bone('M150 108q8 20-6 34M136 112q8 20-6 34M122 116q8 18-6 30', 3) +
  bone('M160 112q0 44-52 40', 5) +
  hollow('M154 104 118 94 94 112') +
  hollow('M94 112 70 106') +
  bone('M122 150l6 22-6 22M148 150l6 22-6 22', 4.500) +
  bone('M122 194h-12M122 194h12M148 194h-12M148 194h12', 3.500);

/* ---------- Toshbaqa (o'ngga qaragan) ---------- */
const turtleShape = (c) =>
  `<path d="M56 136 30 146l28 4z" fill="${c.skin}"/>` +
  `<path d="M92 140v26q0 10 10 10t10-10v-26zM194 140v26q0 10 10 10t10-10v-26z" fill="${c.skin}"/>` +
  `<path d="M226 126q10-28 34-26q20 2 20 18t-22 18h-32z" fill="${c.skin}"/>` +
  `<path d="M56 132q0-84 96-84t96 84z" fill="${c.shell}"/>` +
  `<path d="M52 130h200q0 16-16 16H68q-16 0-16-16z" fill="${c.belly}"/>`;
const turtleOut =
  turtleShape({ skin: '#8BCB6B', shell: '#3F9E4D', belly: '#E8D48A' }) +
  `<path d="M100 62l-12 30 16 34M152 50v34l-24 44M152 84l26 44M204 62l12 30-14 34M88 92h36l28-8 28 8h36" stroke="#2C7A39" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>` +
  `<circle cx="262" cy="112" r="4.500" fill="${INK}"/><path d="M268 126q6 0 8-4" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`;
let plates = '';
for (let i = 0; i < 7; i++) {
  const t = (i + 0.5) / 7;
  const x = 70 + t * 164;
  const y = 128 - Math.sin(t * Math.PI) * 66;
  plates += `M${x.toFixed(0)} ${(y + 4).toFixed(0)}V126`;
}
const turtleIn =
  turtleShape({ skin: X, shell: X, belly: X }) +
  bone(plates, 9) +
  `<path d="M66 124q4-66 86-66t86 66" stroke="${BONE}" stroke-width="7" stroke-dasharray="7 3" fill="none"/>` +
  bone('M62 140h180', 5) +
  `<path d="M238 122q8-4 14-4" stroke="${BONE}" stroke-width="5" stroke-dasharray="4 2.500" fill="none"/>` +
  `<ellipse cx="264" cy="116" rx="14" ry="11" fill="${BONE}"/><circle cx="266" cy="112" r="4" fill="${X}"/>` +
  bone('M102 142v28M204 142v28', 5) +
  bone('M56 138 36 146', 3);

/* ---------- Mushuk (o'ngga qaragan) ---------- */
const catShape = (c) =>
  `<path d="M74 114q-38-6-32-60" stroke="${c.body}" stroke-width="15" fill="none" stroke-linecap="round"/>` +
  `<path d="M92 140v50M116 140v50M172 140v50M196 140v50" stroke="${c.body}" stroke-width="17" stroke-linecap="round"/>` +
  `<rect x="66" y="86" width="150" height="70" rx="34" fill="${c.body}"/>` +
  `<path d="M196 62 202 28 224 52zM230 50 250 28 252 64z" fill="${c.body}"/>` +
  `<circle cx="224" cy="82" r="33" fill="${c.body}"/>`;
const catOut =
  catShape({ body: '#F5A04A' }) +
  `<path d="M104 88v18M126 87v20M148 88v18M46 76l12 4M43 94l13-2" stroke="#D97F2A" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M202 36l4 14 10-4zM246 36l-10 10 12 6z" fill="#FFC9D6"/>` +
  `<circle cx="214" cy="78" r="5" fill="${INK}"/><circle cx="238" cy="78" r="5" fill="${INK}"/>` +
  `<path d="M223 90h7l-3.500 4z" fill="#FF8FA8"/><path d="M220 97q6 5 6.500 0q.500 5 6.500 0" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/>` +
  `<path d="M246 88l14-3M246 93l14 2M206 88l-14-3M206 93l-14 2" stroke="${INK}" stroke-width="1.800" stroke-linecap="round"/>` +
  `<path d="M92 190h10M116 190h10M172 190h10M196 190h10" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`;
const catIn =
  catShape({ body: X }) +
  `<circle cx="224" cy="82" r="23" fill="${BONE}"/><path d="M212 100h24v6q-12 7-24 0z" fill="${BONE}"/>` +
  `<circle cx="215" cy="80" r="6" fill="${X}"/><circle cx="235" cy="80" r="6" fill="${X}"/><path d="M225 90l-3 5h6z" fill="${X}"/>` +
  bone('M202 60 206 38M246 60 246 40', 3) +
  `<path d="M206 100q-8 8-18 8H80" stroke="${BONE}" stroke-width="7" stroke-dasharray="6 3" fill="none"/>` +
  `<path d="M76 110q-34-8-32-54" stroke="${BONE}" stroke-width="4.500" stroke-dasharray="5 3" fill="none"/>` +
  bone('M180 112q6 20-8 34M166 112q6 20-8 34M152 112q6 20-8 32M138 112q6 18-8 30', 3) +
  `<path d="M82 106q14-4 22 8l-10 14q-12-2-14-12z" fill="${BONE}"/>` +
  bone('M186 114l8 34-2 42M176 116l-2 32 0 42', 5) +
  bone('M94 124l14 26-14 18 2 22M88 126l10 26-8 16 4 22', 5) +
  joints([[194, 148], [174, 148], [108, 150], [98, 152]], 4);

const svg = (inner, vb) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb[0]} ${vb[1]}">${inner}</svg>`;

/** Rentgen sub'yektlari. `hits` — bosiladigan hududlar [cx, cy, rx, ry], `tag` — yorliq joyi. */
export const SUBJECTS = {
  bola: {
    vb: [200, 320],
    lens: 42,
    out: childOut,
    in: childIn,
    parts: [
      { id: 'yurak', name: 'Yurak', hits: [[104, 138, 11, 11]], tag: [104, 138] },
      { id: 'oshqozon', name: 'Oshqozon', hits: [[108, 162, 14, 11]], tag: [108, 162] },
      { id: 'ichak', name: 'Ichaklar', hits: [[102, 193, 24, 14]], tag: [102, 193] },
      { id: 'opka', name: 'Oʻpka', hits: [[80, 134, 12, 22], [120, 134, 12, 22]], tag: [80, 132] },
      { id: 'miya', name: 'Miya', hits: [[100, 36, 26, 17]], tag: [100, 36] },
      { id: 'skelet', name: 'Suyaklar', hits: [[84, 254, 13, 42], [116, 254, 13, 42], [48, 152, 13, 40], [152, 152, 13, 40]], tag: [84, 254] },
    ],
  },
  baliq: {
    vb: [260, 200],
    lens: 46,
    out: fishOut,
    in: fishIn,
    parts: [
      { id: 'jabra', name: 'Jabra', hits: [[172, 100, 16, 24]], tag: [172, 100] },
      { id: 'umurtqa', name: 'Umurtqa', hits: [[112, 100, 44, 12]], tag: [112, 100] },
    ],
  },
  qush: {
    vb: [270, 210],
    lens: 46,
    out: birdOut,
    in: birdIn,
    parts: [
      { id: 'qanot', name: 'Qanot suyagi', hits: [[118, 103, 32, 14]], tag: [118, 102] },
      { id: 'bosh', name: 'Bosh suyagi', hits: [[198, 70, 22, 20]], tag: [198, 70] },
    ],
  },
  toshbaqa: {
    vb: [300, 200],
    lens: 48,
    out: turtleOut,
    in: turtleIn,
    parts: [
      { id: 'kosa', name: 'Kosa va umurtqa', hits: [[152, 84, 70, 30]], tag: [152, 72] },
      { id: 'bosh', name: 'Bosh suyagi', hits: [[264, 116, 16, 14]], tag: [264, 116] },
    ],
  },
  mushuk: {
    vb: [280, 210],
    lens: 46,
    out: catOut,
    in: catIn,
    parts: [
      { id: 'umurtqa', name: 'Umurtqa', hits: [[134, 108, 54, 11]], tag: [134, 108] },
      { id: 'dum', name: 'Dum suyaklari', hits: [[48, 82, 14, 30]], tag: [46, 82] },
    ],
  },
};
export const SUBJECT_IDS = Object.keys(SUBJECTS);
export const XRAY_BG = '#14264A';
export const outSvg = (id) => svg(SUBJECTS[id].out, SUBJECTS[id].vb);
export const inSvg = (id) => svg(`<rect width="100%" height="100%" rx="24" fill="${XRAY_BG}"/>` + SUBJECTS[id].in, SUBJECTS[id].vb);

/** Alohida a'zo rasmlari (stikerlar uchun) */
export const ORGANS = {
  oshqozon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="88 140 40 40"><path d="M108 143v9M100 171q-5 1-7 6" stroke="#F29A2E" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M98 157q3-9 14-7q12 4 8 16q-6 10-18 6q-8-4-4-15z" fill="#FFB347"/></svg>`,
  ichak: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="72 171 60 44"><path d="M84 181h34q6 0 6 6t-6 6H88q-6 0-6 6t6 6h28" stroke="#E79A7B" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`,
};
