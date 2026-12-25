const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], ART = '/relaybench/ling-3-3-flash/art/';
// Lettering, planets, suns and ships are the ones Relay Bench itself draws.
const LETTER = { R: 'M0 100V14Q0 0 14 0H46Q62 0 62 16V34Q62 52 46 52H22L62 100', E: 'M60 0H14Q0 0 0 14V86Q0 100 14 100H60M0 50H54', L: 'M0 0V86Q0 100 14 100H56', A: 'M0 100L28 8Q36 -6 44 8L72 100M16 66H56', Y: 'M0 0L34 52L68 0M34 52V100', B: 'M0 0H44Q60 0 60 15V32Q60 49 44 49H0M44 49Q64 49 64 66V84Q64 100 48 100H14Q0 100 0 86V0', N: 'M0 100V6L62 94V0', C: 'M62 0H16Q0 0 0 16V84Q0 100 16 100H62', H: 'M0 0V100M62 0V100M0 50H62' };
const WIDE = { R: 62, E: 60, L: 56, A: 72, Y: 68, B: 64, N: 62, C: 62, H: 62 };
function mark() {
  let x = 12; const d = [];
  for (const c of 'RELAY BENCH') { if (c === ' ') { x += 38; continue; } d.push([x, LETTER[c]]); x += WIDE[c] + (c === 'L' || c === 'A' ? 24 : 32); }
  const all = k => d.map(([x, p]) => `<path class="${k}" transform="translate(${x} 12)" d="${p}"/>`).join('');
  return `<svg class="mark" viewBox="0 0 ${x - 18} 124" role="img" aria-label="Relay Bench">${all('o')}${all('i')}</svg>`;
}
let uid = 0;
function planet(size, bad, label) {
  const id = 'd' + ++uid, [a, b] = bad ? ['#a3202c', '#37050d'] : ['#2a72d6', '#071d58'];
  return `<svg class="p${bad ? ' wrongring' : ''}" width="${size}" height="${size}" viewBox="0 0 100 100" ${label ? `role="img" aria-label="${label.say}"` : 'aria-hidden="true"'}><defs><radialGradient id="${id}" cx=".38" cy=".3" r=".85"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><circle class="halo" cx="50" cy="50" r="49"/><circle class="halo2" cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="33" fill="#03103a"/><circle class="ring" cx="50" cy="50" r="38" stroke-width="5"/><circle class="thin" cx="50" cy="50" r="31"/><circle cx="50" cy="50" r="27" fill="url(#${id})"/><image href="${ART}planet.png" x="23" y="23" width="54" height="54" style="mix-blend-mode:soft-light"/>${label ? `<text x="50" y="59">${label.n}</text>` : ''}</svg>`;
}
const sun = `<svg class="sun" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="s"><stop stop-color="#fff6cf"/><stop offset=".45" stop-color="#ffc94a"/><stop offset="1" stop-color="#e87410"/></radialGradient><radialGradient id="t"><stop offset=".3" stop-color="#ffad2b" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a00" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="url(#t)"/><image href="${ART}corona.png" width="100" height="100"/><circle cx="50" cy="50" r="21" fill="url(#s)"/><image href="${ART}planet.png" x="29" y="29" width="42" height="42" style="mix-blend-mode:soft-light" opacity=".8"/></svg>`;
const SHIP = 'M12 0L-4 -5L-1 0L-4 5ZM0 -8L-13 -12L-10 -8L-13 -4ZM0 8L-13 4L-10 8L-13 12Z';
const ship = `<svg viewBox="-14 -13 28 26" aria-hidden="true"><path d="${SHIP}"/></svg>`;

$('#mark').innerHTML = mark();
$('.sunhere').innerHTML = sun;
$$('.orb').forEach(o => { o.innerHTML = planet(+o.dataset.size); o.firstElementChild.classList.add('old'); });
$$('.race').forEach(r => {
  const d = r.dataset, lane = (k, name, n, min) => `<div class="lane ${k}"><span class="name">${name}</span><span class="fleet" aria-hidden="true">${ship.repeat(n)}</span><span class="stat"><span><b>${n}</b>${n > 1 ? 'tries' : 'try'}</span><span>${min} min of work</span></span></div>`;
  r.innerHTML = lane('ling', 'Ling 3.3 Flash', +d.n, d.lt) + lane('', 'GPT-5.5', +d.gpt, d.gt);
});
function sky() {
  const c = $('#sky'), k = devicePixelRatio, w = c.width = innerWidth * k, t = c.height = innerHeight * k, x = c.getContext('2d'); let s = 7;
  const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < innerWidth * innerHeight / 3600; i++) { const b = r(); x.fillStyle = `rgba(${b > .9 ? '150,215,255' : '205,225,255'},${.12 + r() * .5})`; x.beginPath(); x.arc(r() * w, r() * t, (b > .95 ? 1.5 : .4 + r() * .6) * k, 0, 7); x.fill(); }
}
sky(); addEventListener('resize', sky);
