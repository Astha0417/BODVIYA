/* My Health dashboard */
(function (BV) {
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });
const { fill } = BV;

/* ---------- my health: numbers entered by the user ---------- */
const METRICS = { steps: ['👟 Steps', ''], cal: ['🔥 Calories', ' kcal'], water: ['💧 Water', ' L'], sleep: ['🌙 Sleep', ' h'] };
const readH = () => { try { return JSON.parse(localStorage.getItem('bv2_h')) || {}; } catch { return {}; } };
const dayKey = back => { const d = new Date(); d.setDate(d.getDate() - back); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
let metric = 'steps';
function health() {
  const data = readH();
  let name = '';
  try { name = user?.email?.split('@')[0] || ''; } catch { }
  $('hName').textContent = name ? `Hello, ${name}!` : 'Hello!'; $('hInit').textContent = (name[0] || 'B').toUpperCase();
  $('hCards').replaceChildren(...Object.entries(METRICS).map(([k, [label, unit]]) => {
    const now = data[dayKey(0)]?.[k], before = data[dayKey(1)]?.[k], b = el('button', 'stat' + (k === metric ? ' on' : ''), label);
    b.type = 'button';
    b.append(el('b', '', now == null ? '—' : now.toLocaleString('en-IN') + unit));
    b.append(el('small', '', now == null ? 'Tap to add' : before ? `${now >= before ? '↑' : '↓'} ${Math.abs(Math.round((now - before) / before * 100))}% vs yesterday` : 'Today'));
    b.onclick = () => { metric = k; health(); $('hForm').hidden = false; $('hLabel').textContent = `Aaj: ${label}${unit}`; $('hInput').value = now ?? ''; $('hInput').focus(); };
    return b;
  }));
  const days = [6, 5, 4, 3, 2, 1, 0], vals = days.map(i => data[dayKey(i)]?.[metric] ?? null), max = Math.max(1, ...vals.map(v => v || 0));
  const X = i => 40 + i * 90, Y = v => 150 - v / max * 125;
  let svg = '<svg viewBox="0 0 600 180" role="img" aria-label="Last 7 days">';
  [0, .5, 1].forEach(f => svg += `<line x1="30" x2="590" y1="${Y(max * f)}" y2="${Y(max * f)}" stroke="#87aedc33"/><text x="0" y="${Y(max * f) + 4}" fill="#8b9bb4" font-size="10">${Math.round(max * f * 10) / 10}</text>`);
  const line = vals.map((v, i) => v == null ? null : `${X(i)},${Y(v)}`).filter(Boolean);
  if (line.length > 1) svg += `<polyline points="${line.join(' ')}" fill="none" stroke="#53dcff" stroke-width="3"/>`;
  vals.forEach((v, i) => {
    const d = new Date(); d.setDate(d.getDate() - days[i]);
    if (v != null) svg += `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="#8ff0ff"/>`;
    svg += `<text x="${X(i)}" y="174" fill="#8b9bb4" font-size="12" text-anchor="middle">${d.toLocaleDateString('en-IN', { weekday: 'short' })}</text>`;
  });
  $('hChart').innerHTML = svg + '</svg>';
  $('hTitle').textContent = `${METRICS[metric][0]} · last 7 days`;
  let mins = 0;
  try { mins = Math.round(sessions().filter(s => s.d > Date.now() - 7 * 864e5).reduce((n, s) => n + s.s, 0) / 60); } catch { }
  $('hPraise').textContent = mins ? "You're doing great!" : 'Start your streak';
  $('hSub').textContent = mins ? `${mins} active minutes this week` : 'Timer se pehli activity save karo';
}
$('hForm').onsubmit = e => {
  e.preventDefault();
  const data = readH(); (data[dayKey(0)] ||= {})[metric] = +$('hInput').value;
  try { localStorage.setItem('bv2_h', JSON.stringify(data)); } catch { }
  $('hForm').hidden = true; health();
};

Object.assign(BV, { METRICS, readH, dayKey, metric, health });
})(window.BV = window.BV || {});
