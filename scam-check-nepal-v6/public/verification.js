import { api, out, show, run, meter } from './auth.js';
const icon = { verified: '✔', unverified: '?', suspicious: '⚠', pending: '…', failed: '✖' };
document.querySelector('#verify').onsubmit = e => { e.preventDefault(); run(async () => {
  const d = await api('verify', { method: 'POST', body: new FormData(e.target) }); out.textContent = '';
  show(`${icon[d.status]} ${d.status.toUpperCase()}`, 'stamp ' + d.status);
  show(`Risk score ${d.risk}/100`); meter(d.risk); show(d.reasons.join(', ').replaceAll('_', ' '));
  show(`Reference: ${d.reference ?? 'not read'} | Amount: ${d.amountMinor == null ? 'not read' : 'NPR ' + d.amountMinor / 100}`);
}); };
