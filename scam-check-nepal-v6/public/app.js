import { api, out, show, run, post } from './auth.js';
const on = (id, ev, fn) => { const el = document.querySelector(id); if (el) el[ev] = e => { e.preventDefault(); run(() => fn(e)); }; };
const done = d => { out.textContent = d.message; };
on('#statement', 'onsubmit', async e => done(await api('statement', { method: 'POST', body: new FormData(e.target) })));
on('#report', 'onsubmit', async e => done(await api('reports', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) })));
on('#load', 'onclick', async () => {
  const reports = !!document.querySelector('#report'), rows = await api(reports ? 'reports' : 'history');
  out.textContent = ''; if (!rows.length) show('Nothing here yet.');
  const stats = document.querySelector('#stats');
  if (stats) stats.replaceChildren(...['verified', 'unverified', 'suspicious', 'pending', 'failed'].map(s => { const d = document.createElement('div'); d.className = 'stat ' + s; d.textContent = `${rows.filter(r => r.status === s).length} ${s}`; return d; }));
  for (const r of rows) show(reports ? `${r.subject}: ${r.note}` : `#${r.id} ${r.status.toUpperCase()} | ${r.reference ?? 'no reference'} | risk ${r.risk}`, r.status);
});
on('#qr', 'onsubmit', async e => { const d = await api('qr', { method: 'POST', body: new FormData(e.target) }); out.textContent = ''; show(d.level === 'suspicious' ? '⚠ SUSPICIOUS' : '… CHECK BEFORE YOU PAY', 'stamp ' + d.level); d.notes.forEach(n => show(n)); show(`Contains: ${d.content}`); });
