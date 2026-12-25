/* Маскот и иконки. Всё нарисовано кодом, чужих картинок нет. */
(function () {
  const INK = '#4a2136';
  const eyes = {
    happy: `<path d="M62 92q9-11 18 0M120 92q9-11 18 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
    open: `<ellipse cx="71" cy="91" rx="9" ry="11" fill="${INK}"/><ellipse cx="129" cy="91" rx="9" ry="11" fill="${INK}"/><circle cx="74" cy="87" r="3.4" fill="#fff"/><circle cx="132" cy="87" r="3.4" fill="#fff"/><path d="M61 82l-8-5M139 82l8-5M63 78l-6-7M137 78l6-7" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`,
    think: `<ellipse cx="73" cy="91" rx="9" ry="10" fill="${INK}"/><ellipse cx="131" cy="91" rx="9" ry="10" fill="${INK}"/><circle cx="77" cy="86" r="3.4" fill="#fff"/><circle cx="135" cy="86" r="3.4" fill="#fff"/><path d="M59 73q11-7 22-1M119 66q12-5 22 4" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`
  };
  const mouth = {
    happy: `<path d="M86 113q7 9 14 0q7 9 14 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
    open: `<path d="M86 112q7 8 14 0q7 8 14 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
    think: `<path d="M91 116q9-5 18 1" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`
  };
  const head = m => `
    <path d="M36 26q-2-9 7-6l33 19h48l33-19q9-3 7 6l4 56q2 56-68 58q-70-2-68-58z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M47 35l19 12-18 13zM153 35l-19 12 18 13z" fill="#f9b4cb"/>
    <ellipse cx="54" cy="108" rx="11" ry="7" fill="#fbc6d7"/><ellipse cx="146" cy="108" rx="11" ry="7" fill="#fbc6d7"/>
    ${eyes[m]}
    <path d="M93 102h14q2 1 0 3l-5 5q-2 2-4 0l-5-5q-2-2 0-3z" fill="#e0588d"/>
    ${mouth[m]}
    <g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M136 36q-24-22-25-4q0 16 25 8zM140 36q24-22 25-4q0 16-25 8z" fill="#ef6f9f"/><circle cx="138" cy="37" r="7" fill="#d93f7d"/></g>`;
  window.cat = (m = 'open') => `<svg class="cat" viewBox="22 8 156 140" aria-hidden="true">${head(m)}</svg>`;
  window.heroArt = () => `<svg class="heroart" viewBox="0 0 560 400" role="img" aria-label="Белая кошечка с бантом за рулём розового кабриолета">
    <circle cx="300" cy="190" r="168" fill="#fff"/>
    <path d="M0 352h560" stroke="#e9a9c0" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 376h60M150 376h60M270 376h60M390 376h60M500 376h40" stroke="#f3bfd1" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(66 60)"><path d="M0 190V44" stroke="${INK}" stroke-width="6" transform="translate(0 100)"/><rect x="-37" y="-1" width="74" height="74" rx="9" transform="rotate(45 0 36) translate(0 0)" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-25" y="11" width="50" height="50" rx="5" transform="rotate(45 0 36)" fill="#ffd35c"/><path d="M0 88v60" stroke="${INK}" stroke-width="6"/></g>
    <path d="M222 214q-14-66 18-74h92q34 8 26 74z" fill="#fff" stroke="${INK}" stroke-width="5"/>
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
    <ellipse cx="358" cy="196" rx="19" ry="14" fill="#fff" stroke="${INK}" stroke-width="5"/>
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
