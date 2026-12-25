/* Маскот и иконки. Всё нарисовано кодом, чужих картинок нет. */
(function () {
  const INK = '#4a2136';
  /* Глаз стервочки: тяжёлое веко с тенями, стрелка наружу, реснички. dir: -1 левый, 1 правый; look: сдвиг зрачка */
  const eye = (x, dir, look, up) => `<g transform="translate(${x} 90) scale(${dir} 1)">
      <path d="M-14 3Q-9-11 5-10Q13-8 16-3Q11 11-1 11Q-11 10-14 3z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="${1 + look * dir}" cy="${up ? -2 : 1.5}" r="8" fill="#3f9c8c"/><circle cx="${1 + look * dir}" cy="${up ? -2 : 1.5}" r="4.4" fill="${INK}"/><circle cx="${3 + look * dir}" cy="${up ? -4 : -1.5}" r="2.2" fill="#fff"/>
      <path d="M-15 3Q-13-17 5-17Q17-15 22-10L16-2Q6-6-3-4Q-10-2-15 3z" fill="#ee86b2"/>
      <path d="M-15 3Q-9-4 0-4.5Q9-5 16-2L26-11M19-5l9-1M13-4l8-11" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const brow = (l, r) => `<path d="${l}${r}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  const wink = `<path d="M113 90q12 11 27 0M140 90l10-7M136 94l11 1" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/><path d="M114 82q12-9 26-1" fill="none" stroke="#ee86b2" stroke-width="6" stroke-linecap="round"/>`;
  const eyes = {
    happy: eye(71, -1, 0) + wink + brow('M50 69q12-10 29-3', 'M121 66q15-7 27 4'),
    open: eye(71, -1, 3) + eye(129, 1, 3) + brow('M51 71q13-7 29 0', 'M119 64q14-13 30-3'),
    think: eye(71, -1, 5, 1) + eye(129, 1, 5, 1) + brow('M51 67q13 0 28 7', 'M119 62q14-14 30-4')
  };
  /* Губки: пухлые, с блеском, ухмылка набок */
  const lips = t => `<g transform="translate(101 118) ${t}"><path d="M-17-1Q-8-10 0-5Q8-10 17-3Q11 11 0 11Q-11 10-17-1z" fill="#d6286f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-16-1Q-6 3 0 1Q7 3 16-3" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/><path d="M-5 6q5 2 9 0" stroke="#ffc2d8" stroke-width="2.8" stroke-linecap="round" fill="none"/></g>`;
  const mouth = { happy: lips('rotate(-8)'), open: lips('rotate(-5)'), think: lips('rotate(6) scale(.8 1)') };
  const head = m => `
    <path d="M36 26q-2-9 7-6l33 19h48l33-19q9-3 7 6l4 56q2 56-68 58q-70-2-68-58z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M47 35l19 12-18 13zM153 35l-19 12 18 13z" fill="#f9b4cb"/>
    <path d="M44 107l17-4M46 115l15-5M156 107l-17-4M154 115l-15-5" stroke="#f59abb" stroke-width="4" stroke-linecap="round"/>
    ${eyes[m]}
    <circle cx="126" cy="112" r="2.2" fill="${INK}"/>
    <path d="M95 101h12q2 1 0 3l-4 4q-2 2-4 0l-4-4q-2-2 0-3z" fill="#e0588d"/>
    ${mouth[m]}
    <path d="M70 44L66 22l17 11 17-18 17 18 17-11-4 22q-30-9-60 0z" fill="#ffd35c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="32" r="4.5" fill="#d93f7d"/><circle cx="82" cy="36" r="2.8" fill="#fff"/><circle cx="118" cy="36" r="2.8" fill="#fff"/>
    <g stroke="${INK}" stroke-width="2.5"><circle cx="33" cy="99" r="4" fill="#ffd35c"/><circle cx="167" cy="99" r="4" fill="#ffd35c"/></g><g fill="none" stroke="#e0a21e" stroke-width="4"><circle cx="32" cy="113" r="9"/><circle cx="168" cy="113" r="9"/></g>`;
  window.cat = (m = 'open') => `<svg class="cat" viewBox="20 8 160 140" aria-hidden="true">${head(m)}</svg>`;
  window.heroArt = () => `<svg class="heroart" viewBox="0 0 560 400" role="img" aria-label="Дерзкая белая кошечка в короне за рулём розового кабриолета">
    <circle cx="300" cy="190" r="168" fill="#fff"/>
    <path d="M0 352h560" stroke="#e9a9c0" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 376h60M150 376h60M270 376h60M390 376h60M500 376h40" stroke="#f3bfd1" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(66 60)"><path d="M0 190V44" stroke="${INK}" stroke-width="6" transform="translate(0 100)"/><rect x="-37" y="-1" width="74" height="74" rx="9" transform="rotate(45 0 36) translate(0 0)" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-25" y="11" width="50" height="50" rx="5" transform="rotate(45 0 36)" fill="#ffd35c"/><path d="M0 88v60" stroke="${INK}" stroke-width="6"/></g>
    <path d="M222 214q-14-66 18-74h92q34 8 26 74z" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <path d="M229 168q58 22 121 0" fill="none" stroke="#d6286f" stroke-width="11"/><path d="M289 200q-14-9-8-16q5-4 8 2q3-6 8-2q6 7-8 16z" fill="#ffd35c" stroke="${INK}" stroke-width="3"/>
    <g transform="translate(188 14)">${head('open')}</g>
    <path d="M382 212l-34-82" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M390 212l-36-84q24 6 58 84z" fill="#d8eef5" opacity=".75"/>
    <path d="M118 236q4-28 34-28h252q80 6 104 46q14 20 10 58q-2 14-16 14H112q-16 0-16-18q0-46 22-72z" fill="#f59abb" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M118 254h378" stroke="#fbc6d7" stroke-width="8" stroke-linecap="round"/>
    <path d="M236 212v106M372 212v106" stroke="${INK}" stroke-width="3" opacity=".45"/>
    <rect x="334" y="262" width="26" height="8" rx="4" fill="${INK}"/>
    <path d="M304 304q-28-18-15-32q9-8 15 4q6-12 15-4q13 14-15 32z" fill="#fff"/>
    <ellipse cx="492" cy="272" rx="13" ry="17" fill="#fff3c4" stroke="${INK}" stroke-width="4"/>
    <rect x="96" y="262" width="18" height="26" rx="6" fill="#d93f7d" stroke="${INK}" stroke-width="4"/>
    ${[176, 436].map(x => `<circle cx="${x}" cy="322" r="37" fill="${INK}"/><circle cx="${x}" cy="322" r="20" fill="#fff"/><path d="M${x} 332q-17-11-9-19q6-5 9 2q3-7 9-2q8 8-9 19z" fill="#ef6f9f"/>`).join('')}
    <path d="M372 210q8-34 28-36" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="358" cy="196" rx="19" ry="14" fill="#fff" stroke="${INK}" stroke-width="5"/><g fill="#d6286f" stroke="${INK}" stroke-width="2.5"><ellipse cx="374" cy="187" rx="8" ry="4" transform="rotate(-28 374 187)"/><ellipse cx="378" cy="196" rx="8" ry="4"/><ellipse cx="374" cy="205" rx="8" ry="4" transform="rotate(28 374 205)"/></g>
    <rect x="250" y="322" width="112" height="25" rx="5" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="306" y="340" text-anchor="middle" font-family="Unbounded,sans-serif" font-size="14" font-weight="600" fill="${INK}">СТЕРВА</text>
  </svg>`;
  const P = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    doc: '<path d="M6 3h8l4 4v14H6zM9 11h6M9 15h6"/>',
    crown: '<path d="M4 18h16M4 15L3 7l5 4 4-6 4 6 5-4-1 8z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20q1-6 8-6t8 6"/>',
    timer: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l3 2M9 3h6"/>',
    book: '<path d="M12 6q-4-3-9-2v14q5-1 9 2q4-3 9-2V4q-5-1-9 2zM12 6v14"/>',
    road: '<path d="M8 3L4 21M16 3l4 18M12 4v3M12 11v3M12 18v3"/>',
    oops: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',
    heart: '<path d="M12 20Q2 13 4 8q3-6 8-1q5-5 8 1q2 5-8 12z"/>',
    sign: '<path d="M12 3l10 17H2zM12 9v5M12 17v.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>',
    ok: '<path d="M5 13l4 4L19 7"/>', no: '<path d="M6 6l12 12M18 6L6 18"/>',
    fire: '<path d="M12 3q6 5 6 11a6 6 0 0 1-12 0q0-3 2-5q1 2 2 2q2-3 2-8z"/>'
  };
  window.ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
})();
