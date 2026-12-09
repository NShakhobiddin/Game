/** Hudhud: ilovaning yo'lboshchi qahramoni. */
import type { ComponentChildren } from 'preact';

export type Mood = 'idle' | 'talk' | 'happy' | 'think' | 'sleep' | 'point';

const ANGLES = [-70, -42, -14, 14, 42];

export function Hudhud(p: { mood?: Mood; size?: string; class?: string; flip?: boolean }) {
  const mood = p.mood ?? 'idle';
  return (
    <svg
      class={`hh hh--${mood} ${p.class ?? ''}`}
      viewBox="0 0 250 290"
      width={p.size ?? '100%'}
      style={{ transform: p.flip ? 'scaleX(-1)' : undefined, height: 'auto' }}
      aria-hidden="true"
    >
      <defs>
        <clipPath id="hh-wing">
          <ellipse cx="70" cy="200" rx="33" ry="54" transform="rotate(-16 70 200)" />
        </clipPath>
        <clipPath id="hh-feather">
          <path d="M92 92 C77 72 77 42 92 20 C107 42 107 72 92 92 Z" />
        </clipPath>
      </defs>
      <g class="hh__body">
        <path d="M62 238 L22 284 L62 284 L92 250 Z" fill="#1B2440" />
        <path d="M47 255 L36 268 L76 268 L86 257 Z" fill="#fff" />
        <path d="M100 252V276M90 276H112M132 252V276M122 276H144" fill="none" stroke="#1B2440" stroke-width="7" stroke-linecap="round" />
        <ellipse cx="108" cy="194" rx="60" ry="66" fill="#F5821F" />
        <ellipse cx="126" cy="206" rx="36" ry="46" fill="#FFE2B8" />
        <g class="hh__wing">
          <g clip-path="url(#hh-wing)">
            <rect x="20" y="130" width="110" height="140" fill="#1B2440" />
            <g transform="rotate(-16 70 200)" fill="#fff">
              <rect x="20" y="170" width="110" height="11" />
              <rect x="20" y="195" width="110" height="11" />
              <rect x="20" y="220" width="110" height="11" />
            </g>
          </g>
        </g>
        <g class="hh__head">
          <g class="hh__crest">
            <g transform="translate(36 -14)">
              {ANGLES.map((a) => (
                <g transform={`rotate(${a} 92 118)`}>
                  <g clip-path="url(#hh-feather)">
                    <rect x="74" y="18" width="36" height="76" fill="#FFB25B" />
                    <rect x="74" y="43" width="36" height="7" fill="#fff" />
                    <rect x="74" y="18" width="36" height="26" fill="#1B2440" />
                  </g>
                </g>
              ))}
            </g>
          </g>
          <g transform="translate(36 -14)">
            <path d="M124 106 C150 106 177 119 193 141 C172 131 150 128 126 131 Z" fill="#1B2440" />
            <circle cx="92" cy="118" r="44" fill="#F5821F" />
          </g>
          {mood === 'sleep' ? (
            <path d="M132 96 q12 9 24 0" fill="none" stroke="#1B2440" stroke-width="5" stroke-linecap="round" />
          ) : mood === 'happy' ? (
            <path d="M132 98 q12 -13 24 0" fill="none" stroke="#1B2440" stroke-width="5.5" stroke-linecap="round" />
          ) : (
            <g class="hh__eye">
              <circle cx="144" cy="94" r="13.5" fill="#fff" />
              <circle cx="148" cy="95" r="7.5" fill="#1B2440" />
              <circle cx="151" cy="92" r="2.6" fill="#fff" />
            </g>
          )}
        </g>
      </g>
      {mood === 'sleep' && (
        <g fill="#0B6E7B" font-family="Baloo 2, sans-serif" font-weight="800">
          <text x="186" y="70" font-size="30" class="float">z</text>
          <text x="208" y="44" font-size="22" class="float" style={{ animationDelay: '.6s' }}>z</text>
        </g>
      )}
    </svg>
  );
}

/** Pastdagi gap pufagi: Hudhud va uning gapi. */
export function Bubble(p: { text: string; mood?: Mood; children?: ComponentChildren; id?: string }) {
  return (
    <div class="bubble">
      <div class="bubble__bird">
        <Hudhud mood={p.mood ?? 'talk'} />
      </div>
      <div class="bubble__box">
        <div class={`bubble__text ${p.text.length > 68 ? 'is-xlong' : p.text.length > 46 ? 'is-long' : ''}`} key={p.text} data-testid="say" data-line={p.id}>
          {p.text}
          {p.children}
        </div>
      </div>
    </div>
  );
}
