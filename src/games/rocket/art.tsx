/** Raketa chizmasi: har bir qism alohida, bitta koordinatalar tizimida (200 × 340). */
import type { JSX } from 'preact';

export type PartId = 'kabina' | 'bak' | 'dvigatel' | 'qanot' | 'oyna';

export interface Part {
  id: PartId;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Qatlam tartibi */
  z: number;
  /** Kontur (bo'sh joy shakli) */
  outline: string;
}

const C = {
  body: '#F4F6FB', bodyShade: '#D3D9E8', nose: '#F5821F', noseShade: '#D2670E', fin: '#EF5B45', finShade: '#BE3A27',
  eng: '#5B6688', engShade: '#3D4767', ring: '#19A7B8', ringShade: '#0B6E7B', glass: '#BDEBF2',
};

export const PARTS: Record<PartId, Part> = {
  qanot: { id: 'qanot', x: 22, y: 160, w: 156, h: 106, z: 1, outline: 'M60 164 C40 188 26 224 24 264 L60 238Z M140 164 C160 188 174 224 176 264 L140 238Z' },
  bak: { id: 'bak', x: 60, y: 110, w: 80, h: 120, z: 2, outline: 'M60 110H140V230H60Z' },
  kabina: { id: 'kabina', x: 60, y: 8, w: 80, h: 102, z: 3, outline: 'M100 8C128 36 140 72 140 110H60C60 72 72 36 100 8Z' },
  dvigatel: { id: 'dvigatel', x: 62, y: 230, w: 76, h: 50, z: 3, outline: 'M74 230H126L138 280H62Z' },
  oyna: { id: 'oyna', x: 76, y: 128, w: 48, h: 48, z: 4, outline: 'M100 130a22 22 0 1 0 0.01 0Z' },
};

/** Har bir bosqichda yig'iladigan qismlar */
export const PART_SETS: PartId[][] = [
  ['kabina', 'bak', 'dvigatel'],
  ['kabina', 'bak', 'dvigatel', 'qanot'],
  ['kabina', 'bak', 'dvigatel', 'qanot', 'oyna'],
];

const WINDOW = (
  <g>
    <circle cx="100" cy="152" r="22" fill={C.ring} />
    <path d="M100 130a22 22 0 0 1 0 44z" fill={C.ringShade} opacity=".45" />
    <circle cx="100" cy="152" r="14.500" fill={C.glass} />
    <path d="M91 146a10 10 0 0 1 10-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" />
  </g>
);

function draw(id: PartId, withWindow: boolean): JSX.Element {
  switch (id) {
    case 'kabina':
      return (
        <g>
          <path d="M100 8C128 36 140 72 140 110H60C60 72 72 36 100 8Z" fill={C.nose} />
          <path d="M100 8C128 36 140 72 140 110H114C114 70 110 36 100 8Z" fill={C.noseShade} />
          <path d="M84 44C78 58 74 74 72 92" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35" />
        </g>
      );
    case 'bak':
      return (
        <g>
          <rect x="60" y="110" width="80" height="120" fill={C.body} />
          <rect x="114" y="110" width="26" height="120" fill={C.bodyShade} />
          <rect x="60" y="196" width="80" height="14" fill={C.ring} />
          <rect x="114" y="196" width="26" height="14" fill={C.ringShade} opacity=".6" />
          <rect x="60" y="110" width="80" height="7" fill="#1B2440" opacity=".1" />
          {withWindow && WINDOW}
        </g>
      );
    case 'dvigatel':
      return (
        <g>
          <path d="M74 230H126L138 280H62Z" fill={C.eng} />
          <path d="M110 230H126L138 280H116Z" fill={C.engShade} />
          <path d="M72 240H128" stroke="#fff" stroke-width="5" opacity=".2" />
          <path d="M66 266H134" stroke="#1B2440" stroke-width="6" opacity=".25" />
        </g>
      );
    case 'qanot':
      return (
        <g>
          <path d="M60 164C40 188 26 224 24 264L60 238Z" fill={C.fin} />
          <path d="M140 164C160 188 174 224 176 264L140 238Z" fill={C.finShade} />
          <path d="M54 186C44 202 36 222 32 244" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".3" />
        </g>
      );
    case 'oyna':
      return WINDOW;
  }
}

/** Bitta qism: o'z chegarasidagi alohida rasm. */
export function PartArt(p: { id: PartId; withWindow?: boolean; pad?: number }) {
  const q = PARTS[p.id];
  const pad = p.pad ?? 0;
  return (
    <svg viewBox={`${q.x - pad} ${q.y - pad} ${q.w + pad * 2} ${q.h + pad * 2}`} width="100%" height="100%" style={{ display: 'block', overflow: 'visible' }} aria-hidden="true">
      {draw(p.id, !!p.withWindow)}
    </svg>
  );
}

/** Yig'ilgan raketa. `parts` berilmasa, hamma qismlari bilan chiziladi. */
export function RocketArt(p: { parts?: PartId[]; flame?: boolean; class?: string }) {
  const parts = p.parts ?? PART_SETS[2]!;
  const order = [...parts].sort((a, b) => PARTS[a].z - PARTS[b].z);
  const separateWindow = parts.includes('oyna');
  return (
    <svg class={`rk-art ${p.class ?? ''}`} viewBox="0 0 200 360" width="100%" height="100%" style={{ display: 'block', overflow: 'visible' }} aria-hidden="true">
      <g class={`rk-flame ${p.flame ? 'is-on' : ''}`}>
        <path d="M74 278C70 316 100 356 100 356C100 356 130 316 126 278Z" fill="#FFC844" />
        <path d="M86 278C84 300 100 326 100 326C100 326 116 300 114 278Z" fill="#F5821F" />
      </g>
      {order.map((id) => (
        <g key={id}>{draw(id, id === 'bak' && !separateWindow)}</g>
      ))}
    </svg>
  );
}

/** Bo'sh konturlar: qismlar qayerga qo'yilishini ko'rsatadi. */
export function Outline(p: { parts: PartId[]; placed: string[] }) {
  return (
    <svg viewBox="0 0 200 340" width="100%" height="100%" style={{ display: 'block', overflow: 'visible' }} aria-hidden="true">
      {[...p.parts]
        .sort((a, b) => PARTS[a].z - PARTS[b].z)
        .map((id) => (
          <path
            key={id}
            d={PARTS[id].outline}
            fill={p.placed.includes(id) ? 'none' : 'rgba(91,108,240,.10)'}
            stroke={p.placed.includes(id) ? 'none' : '#5B6CF0'}
            stroke-width="3.5"
            stroke-dasharray="9 7"
            stroke-linejoin="round"
          />
        ))}
    </svg>
  );
}
