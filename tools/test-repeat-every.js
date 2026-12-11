// 3561 · repeating packages every 1 / 2 / 3 / 4 weeks: the form's dates = the server's dates; weekly is unchanged
const { chromium } = require('playwright');
function server(date, days, count, every) {   // copy of coe-mgmt classAdd
  const dates = []; const d0 = Date.parse(date + "T12:00:00Z"); let f0 = d0; for (let j = 0; j < 7 && days.indexOf(new Date(f0).getUTCDay()) < 0; j++) f0 += 864e5;
  const w0 = f0; for (let k = 0; dates.length < count && k < 400 * every; k++) { const t = d0 + k * 864e5, x = new Date(t);
    if (days.indexOf(x.getUTCDay()) >= 0 && Math.floor(Math.round((t - w0) / 864e5) / 7) % every === 0) dates.push(x.toISOString().slice(0, 10)); }
  return dates; }
module.exports = async (file) => {
  const src = require('fs').readFileSync(require('path').resolve(__dirname, '../server/coe-mgmt-v43/index.ts'), 'utf8'), bad = [];
  if (!/Math\.floor\(Math\.round\(\(t - w0\) \/ 864e5\) \/ 7\) % every === 0/.test(src) || !/const w0 = f0;/.test(src)) bad.push('server date rule changed: update this test and the form together');
  const b = await chromium.launch(); const p = await b.newPage();
  await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  await p.goto('file://' + require('path').resolve(file), { waitUntil: 'load' }).catch(() => {});
  await p.waitForTimeout(600);
  const cases = [['2026-12-13', [0], 6, 1], ['2026-12-13', [0], 6, 2], ['2026-12-15', [2, 5], 8, 2], ['2026-12-12', [6, 0], 8, 2], ['2026-12-12', [6], 5, 3], ['2026-12-13', [0], 5, 4], ['2026-12-16', [0], 4, 2], ['2026-12-14', [1, 3, 5], 9, 1]];
  for (const [date, days, n, ev] of cases) {
    const got = await p.evaluate(([date, days, n, ev]) => {
      if (typeof classDates !== 'function' || typeof classEvN !== 'function') return { err: 'classDates / classEvN missing' };
      const h = document.createElement('div'); h.id = 'h3561';
      h.innerHTML = '<input type="checkbox" id="cR" checked><input id="cD" value="' + date + '"><input id="cN" value="' + n + '"><div id="cDays">' + [0,1,2,3,4,5,6].map(d => '<button data-d="' + d + '" class="' + (days.includes(d) ? 'on' : '') + '"></button>').join('') + '</div><div id="cEv">' + [1,2,3,4].map(k => '<button data-ev="' + k + '" class="' + (k === ev ? 'on' : '') + '"></button>').join('') + '</div>';
      document.querySelectorAll('#cR,#cD,#cN,#cDays,#cEv').forEach(e => e.remove()); document.body.appendChild(h);
      const r = classDates(); h.remove(); return { dates: r };
    }, [date, days, n, ev]);
    const want = server(date, days, n, ev);
    if (got.err) { bad.push(got.err); break; }
    if (JSON.stringify(got.dates) !== JSON.stringify(want)) bad.push(`${ev}-weekly from ${date} days ${days}: form ${got.dates.join(' ')} ≠ server ${want.join(' ')}`);
  }
  const m = await p.evaluate(async () => {
    for (let i = 0; i < 20 && !(window.coeRenew && coeRenew.__3561); i++) await new Promise(z => setTimeout(z, 250));
    if (!window.coeRenew || !coeRenew.__3561) return { err: 'coeRenew is not pace-aware (3561)' };
    window.PACE = { 'ST-2026-001': 2, 'ST-2026-002': 4, 'ST-2026-003': 3 };
    return { w15: coeRenew.months(15), w33: coeRenew.months(33), w68: coeRenew.months(68), b15: coeRenew.months(15, 'ST-2026-001'), b68: coeRenew.months(68, 'ST-2026-001'),
      m33: coeRenew.months(33, 'ST-2026-002'), t15: coeRenew.months(15, 'ST-2026-003'), none: coeRenew.months(15, 'ST-2026-999'), v: coeRenew.validFrom('2026-12-13', 15, 'ST-2026-001') };
  });
  const want = { w15: 4, w33: 8, w68: 12, b15: 8, b68: 24, m33: 24, t15: 12, none: 4, v: '2027-08-13' };
  if (m.err) bad.push(m.err); else for (const k in want) if (m[k] !== want[k]) bad.push('validity months ' + k + ': app ' + m[k] + ' ≠ database rule ' + want[k]);
  await b.close();
  bad.forEach(x => console.error('Repeat every N weeks: ' + x));
  if (!bad.length) console.log('Repeat every N weeks OK · the form and the server book the same dates (' + cases.length + ' cases, weekly unchanged)');
  return bad.length;
};
