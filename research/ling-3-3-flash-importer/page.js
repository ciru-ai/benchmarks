// The states are the ones recorded in the test: when each program was killed, and after every restart we tried.
const NAME = { d: 'closed', r: 'running', w: 'waiting', s: 'stuck' }, MARK = { d: '✓', r: '…', w: '', s: '!' };
const sides = [...document.querySelectorAll('.jobs')], go = document.getElementById('go'), wait = ms => new Promise(r => setTimeout(r, ms));
function draw(el, states, say) {
  if (!el.children.length) el.append(...Array.from({ length: 12 }, () => document.createElement('i')));
  [...states].forEach((s, i) => { const e = el.children[i]; e.className = s; e.textContent = MARK[s]; });
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', Object.keys(NAME).map(k => [[...states].filter(s => s === k).length, NAME[k]]).filter(([n]) => n).map(([n, t]) => `${n} ${t}`).join(', '));
  el.parentElement.querySelector('.say').textContent = say;
}
const end = () => { draw(sides[0], sides[0].dataset.after, 'After the restart: none stuck'); draw(sides[1], sides[1].dataset.after, 'After the restart: 5 stuck'); };
end();
go.onclick = async () => {
  go.disabled = true;
  sides.forEach(s => draw(s, 'wwwwwwwwwwww', '12 jobs waiting')); await wait(1100);
  sides.forEach(s => draw(s, s.dataset.kill, 'Killed at this moment')); await wait(2600);
  end(); go.disabled = false;
};
