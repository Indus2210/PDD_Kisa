/* Маскот и иконки. Всё нарисовано кодом, чужих картинок нет. */
(function () {
  const INK = '#33182a', FUR = '#b78c9f', SHADE = '#9a6d84', SKIN = '#ffd3dc', ROSE = '#d6286f', GOLD = '#ffc83d';
  /* Глаз сфинкса: прищур, тяжёлое веко, длинная стрелка. dir: -1 левый, 1 правый; look: сдвиг зрачка */
  const eye = (x, dir, look, up) => `<g transform="translate(${x} 89) scale(${dir * .88} .88)">
      <path d="M-20 9Q-10-21 8-21Q24-19 26-9z" fill="${SHADE}"/>
      <path d="M-19 9Q-6-6 21-8Q19 10 3 14Q-10 15-19 9z" fill="${GOLD}"/>
      <ellipse cx="${2 + look * dir}" cy="${up ? 3 : 4}" rx="5" ry="${up ? 7 : 8.5}" fill="${INK}"/><circle cx="${4 + look * dir}" cy="1.5" r="2" fill="#fff"/>
      <path d="M-19 9Q-10 15 3 14Q17 11 22-5" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-23 12Q-9-9 19-12Q28-15 36-28Q34-9 22-3Q-3-2-23 12z" fill="${INK}"/>
      <path d="M20-3q8 0 12-4" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/></g>`;
  const wink = `<g transform="translate(129 89) scale(.88)"><path d="M-19 3Q-8-16 8-16Q22-14 24-3Q2 12-19 3z" fill="${SHADE}"/><path d="M-20 2Q0 15 19 1Q29-5 35-18Q35 2 21 8Q0 18-20 2z" fill="${INK}"/><path d="M8 11l3 7M16 9l6 6" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/></g>`;
  const line = (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w || 3.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const eyes = {
    happy: eye(71, -1, 0) + wink + line('M50 62q12-6 26 2M126 60q14-9 27 0'),
    open: eye(71, -1, 4) + eye(129, 1, 4) + line('M50 64q13-5 27 4M122 60q14-11 30-3'),
    think: eye(71, -1, 2, 1) + eye(129, 1, 5, 1) + line('M50 62q14 0 28 8M121 57q15-12 31-3')
  };
  const fang = '<path d="M117 124l4 8 4-10z" fill="#fff" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  const mouth = {
    happy: fang + line('M100 113v5Q90 129 74 120q-5-3-6-8M100 118Q113 131 131 118q6-4 6-11'),
    open: fang + line('M100 113v5Q91 127 78 121M100 118Q113 130 130 118q6-4 6-11'),
    think: line('M100 113v6M82 125Q100 114 120 122q6 2 11-3')
  };
  const HEAD = 'M27 8Q54 18 75 46Q100 38 125 46Q146 18 173 8Q180 46 163 76Q171 94 158 110Q146 122 128 134Q115 149 100 149Q85 149 72 134Q54 122 42 110Q29 94 37 76Q20 46 27 8z';
  const head = m => `
    <path d="${HEAD}" fill="${FUR}"/>
    <path d="M100 96Q74 98 54 119L72 134Q85 149 100 149Q115 149 128 134L146 119Q126 98 100 96z" fill="${SKIN}"/>
    <path d="M36 21Q55 32 66 51Q53 58 46 71Q31 46 36 21zM164 21Q145 32 134 51Q147 58 154 71Q169 46 164 21z" fill="#f59abb"/>
    <path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    ${line('M86 53q14-5 28 0M90 61q10-3 20 0M94 69q6-2 12 0', 2.4)}
    ${eyes[m]}
    <path d="M90 102q10-4 20 0q1 3-3 6l-5 5q-2 2-4 0l-5-5q-4-3-3-6z" fill="#e8649a" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    ${mouth[m]}
    <circle cx="140" cy="121" r="2.1" fill="${INK}"/>
    <circle cx="172" cy="52" r="7" fill="none" stroke="#e0a21e" stroke-width="3.6"/>`;
  const heart = (x, y) => `<path transform="translate(${x} ${y})" d="M0 9q-14-9-8-16q5-4 8 2q3-6 8-2q6 7-8 16z" fill="${GOLD}" stroke="${INK}" stroke-width="2.6"/>`;
  const neck = `<path d="M76 134v38h48v-38z" fill="${FUR}"/><path d="M88 140v32h24v-32z" fill="${SKIN}"/><path d="M76 136v36M124 136v36" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M74 158q26 9 52 0" fill="none" stroke="${INK}" stroke-width="14"/><path d="M75 158q25 9 50 0" fill="none" stroke="${ROSE}" stroke-width="9"/>`;
  window.cat = (m = 'open') => `<svg class="cat" viewBox="15 2 170 172" aria-hidden="true">${neck}${head(m)}${heart(100, 165)}</svg>`;
  window.heroArt = () => `<svg class="heroart" viewBox="0 0 560 400" role="img" aria-label="Хитрая кошечка-сфинкс со стрелками за рулём розового кабриолета">
    <circle cx="300" cy="190" r="168" fill="#fff"/>
    <path d="M0 352h560" stroke="#e9a9c0" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 376h60M150 376h60M270 376h60M390 376h60M500 376h40" stroke="#f3bfd1" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(66 60)"><path d="M0 190V44" stroke="${INK}" stroke-width="6" transform="translate(0 100)"/><rect x="-37" y="-1" width="74" height="74" rx="9" transform="rotate(45 0 36) translate(0 0)" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-25" y="11" width="50" height="50" rx="5" transform="rotate(45 0 36)" fill="#ffd35c"/><path d="M0 88v60" stroke="${INK}" stroke-width="6"/></g>
    <path d="M264 146v26q-34 4-38 42h124q-2-38-38-42v-26z" fill="${FUR}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M274 150v24q-10 10-8 38h44q2-28-8-38v-24z" fill="${SKIN}"/>
    <path d="M262 174q26 9 52 0" fill="none" stroke="${INK}" stroke-width="14"/><path d="M263 174q25 9 50 0" fill="none" stroke="${ROSE}" stroke-width="9"/>${heart(288, 182)}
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
    <path d="M338 208q-4-14 12-16" fill="none" stroke="${INK}" stroke-width="5"/><ellipse cx="358" cy="196" rx="19" ry="14" fill="${FUR}" stroke="${INK}" stroke-width="5"/><g fill="#d6286f" stroke="${INK}" stroke-width="2.5"><ellipse cx="374" cy="187" rx="8" ry="4" transform="rotate(-28 374 187)"/><ellipse cx="378" cy="196" rx="8" ry="4"/><ellipse cx="374" cy="205" rx="8" ry="4" transform="rotate(28 374 205)"/></g>
    <rect x="250" y="322" width="112" height="25" rx="5" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="306" y="340" text-anchor="middle" font-family="Unbounded,sans-serif" font-size="14" font-weight="600" fill="${INK}">КИСУНЯ</text>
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
