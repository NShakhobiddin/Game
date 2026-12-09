// Sayyoralar, Oy va Quyosh: sodda, yumaloq, bolalarbop uslubda.
const svg = (body, vb = '0 0 200 200') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${body}</svg>`;

/** Sharning asosiy shakli: rang, o'ng-pastdagi o'roqsimon soya va chap-yuqoridagi yorug'lik. */
function ball(id, base, shade, features = '', r = 78) {
  return `<defs><clipPath id="c-${id}"><circle cx="100" cy="100" r="${r}"/></clipPath>
<mask id="m-${id}"><rect width="200" height="200" fill="#fff"/><circle cx="${100 - r * 0.16}" cy="${100 - r * 0.16}" r="${r * 0.94}" fill="#000"/></mask></defs>
<circle cx="100" cy="100" r="${r}" fill="${base}"/>
<g clip-path="url(#c-${id})">${features}
<circle cx="100" cy="100" r="${r}" fill="${shade}" opacity=".38" mask="url(#m-${id})"/>
<ellipse cx="${100 - r * 0.36}" cy="${100 - r * 0.44}" rx="${r * 0.36}" ry="${r * 0.2}" fill="#fff" opacity=".22" transform="rotate(-35 ${100 - r * 0.36} ${100 - r * 0.44})"/></g>`;
}

/** Halqa: orqa yarmi shar ortida, old yarmi shar oldida chiziladi. */
function ringed(id, ballSvg, rx, ry, angle, color, light, width) {
  const half = (top) =>
    `<g transform="rotate(${angle} 100 100)"><g clip-path="url(#r-${id}-${top ? 't' : 'b'})">
<ellipse cx="100" cy="100" rx="${rx}" ry="${ry}" fill="none" stroke="${color}" stroke-width="${width}"/>
<ellipse cx="100" cy="100" rx="${rx - width * 0.1}" ry="${ry - width * 0.1}" fill="none" stroke="${light}" stroke-width="${width * 0.28}" opacity=".9"/></g></g>`;
  return `<defs><clipPath id="r-${id}-t"><rect x="-60" y="-60" width="320" height="160"/></clipPath><clipPath id="r-${id}-b"><rect x="-60" y="100" width="320" height="160"/></clipPath></defs>
${half(true)}${ballSvg}${half(false)}`;
}

const crater = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.18}" cy="${y - r * 0.18}" r="${r * 0.72}" fill="#000" opacity=".08"/>`;
const band = (y, h, c, o = 1) => `<rect x="10" y="${y}" width="180" height="${h}" rx="${h / 2}" fill="${c}" opacity="${o}"/>`;

const planets = {
  merkuriy: svg(
    ball('me', '#B9B4AC', '#6E6A64', [crater(70, 80, 15, '#9E9990'), crater(118, 62, 9, '#9E9990'), crater(124, 118, 19, '#A39E95'), crater(78, 132, 10, '#9E9990'), crater(98, 98, 6, '#A8A39A')].join('')),
  ),
  venera: svg(
    ball('ve', '#F1C778', '#B67A2B', [band(52, 16, '#F8DFA6', 0.9), band(84, 12, '#E7A953', 0.8), band(108, 18, '#F8DFA6', 0.85), band(140, 12, '#E7A953', 0.7)].join('')),
  ),
  yer: svg(
    ball(
      'ye',
      '#3D9BE9',
      '#1B4F8F',
      `<path d="M44 70c10-16 30-22 44-14 8 5 4 14-4 18-10 5-8 14 2 18 12 5 10 20-4 26-16 6-34-4-40-20-3-10-2-20 2-28z" fill="#5CC46B"/>
<path d="M120 52c14-4 30 6 36 20 4 10-4 14-12 10-10-5-18 2-14 12 3 9-6 14-14 8-12-10-12-42 4-50z" fill="#5CC46B"/>
<path d="M112 132c12-6 30-2 34 10 3 10-10 20-24 20-12 0-20-22-10-30z" fill="#5CC46B"/>
<ellipse cx="74" cy="46" rx="24" ry="7" fill="#fff" opacity=".85"/><ellipse cx="136" cy="108" rx="22" ry="6" fill="#fff" opacity=".8"/><ellipse cx="86" cy="150" rx="20" ry="6" fill="#fff" opacity=".8"/>`,
    ),
  ),
  mars: svg(
    ball(
      'ma',
      '#E2673B',
      '#8E2F14',
      `<path d="M50 84c12-12 32-10 40 0 6 8-2 18-14 18-14 0-32-8-26-18z" fill="#C24E28"/><path d="M106 118c14-8 36-4 40 8 3 10-12 18-26 16-12-2-24-18-14-24z" fill="#C24E28"/>
${crater(128, 76, 9, '#CF5A30')}${crater(84, 136, 7, '#CF5A30')}<ellipse cx="100" cy="26" rx="34" ry="10" fill="#fff" opacity=".9"/>`,
    ),
  ),
  yupiter: svg(
    ball(
      'yu',
      '#E8C39A',
      '#8A5A30',
      [band(36, 14, '#C98F5E'), band(60, 10, '#F4DFC4'), band(78, 18, '#B9773F'), band(104, 10, '#F4DFC4'), band(122, 16, '#C98F5E'), band(148, 12, '#B9773F')].join('') +
        `<ellipse cx="128" cy="112" rx="17" ry="11" fill="#D9532F"/><ellipse cx="128" cy="112" rx="9" ry="5" fill="#EE8A60"/>`,
    ),
  ),
  saturn: svg(
    ringed('sa', ball('sa', '#EBCF8E', '#9A7430', [band(60, 12, '#D9B467'), band(84, 10, '#F6E6BC'), band(106, 14, '#D9B467'), band(132, 10, '#C79F52')].join(''), 58), 90, 22, -16, '#D2AE6A', '#F6E6BC', 12),
  ),
  uran: svg(
    ringed('ur', ball('ur', '#7FDDE0', '#2A8F9A', band(70, 16, '#A9ECEC', 0.6) + band(112, 14, '#5FC9D0', 0.6), 62), 88, 16, -72, '#A6E9EA', '#E3FAFA', 6),
  ),
  neptun: svg(
    ball('ne', '#3E63E0', '#1B2A8A', band(64, 10, '#6F8DF2', 0.7) + band(128, 8, '#6F8DF2', 0.6) + `<ellipse cx="80" cy="100" rx="18" ry="11" fill="#27409F"/><ellipse cx="124" cy="78" rx="16" ry="4" fill="#fff" opacity=".7"/>`),
  ),
  oy: svg(
    ball('oy', '#E6E3DA', '#8C8A84', [crater(64, 72, 17, '#CFCCC2'), crater(122, 64, 11, '#CFCCC2'), crater(118, 124, 21, '#D4D1C7'), crater(70, 134, 9, '#CFCCC2'), crater(96, 102, 7, '#D4D1C7')].join('')),
  ),
  quyosh: svg(
    `<g fill="#FFC844">${Array.from({ length: 12 }, (_, i) => `<path d="M100 4l11 26h-22z" transform="rotate(${i * 30} 100 100)"/>`).join('')}</g>
<circle cx="100" cy="100" r="66" fill="#FF9E2C"/><circle cx="100" cy="100" r="56" fill="#FFC53D"/>
<ellipse cx="78" cy="74" rx="24" ry="14" fill="#fff" opacity=".35" transform="rotate(-35 78 74)"/>
<circle cx="80" cy="100" r="6" fill="#B4560A"/><circle cx="120" cy="100" r="6" fill="#B4560A"/><path d="M84 118q16 14 32 0" fill="none" stroke="#B4560A" stroke-width="5" stroke-linecap="round"/>`,
  ),
};

export default Object.fromEntries(Object.entries(planets).map(([k, v]) => [`planets/${k}`, v.replace(/\n/g, '')]));
