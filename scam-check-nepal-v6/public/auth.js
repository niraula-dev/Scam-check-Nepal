const k = document.querySelector('#key'); k.value = sessionStorage.key_ || ''; k.oninput = () => sessionStorage.key_ = k.value;
export const out = document.querySelector('#out');
export async function api(path, opts = {}) {
  const res = await fetch('/api/' + path, { ...opts, headers: { ...opts.headers, 'x-staff-key': k.value } });
  const data = await res.json().catch(() => ({ message: 'The server did not answer properly.' }));
  if (!res.ok) throw new Error(data.message); return data;
}
export const show = (text, cls = '') => { const p = document.createElement('p'); p.textContent = text; p.className = 'row ' + cls; p.style.animationDelay = Math.min(out.children.length, 12) * 60 + 'ms'; out.append(p); };
export const post = body => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(body))) });
export async function run(fn) {
  out.textContent = ''; out.className = 'busy'; const buttons = document.querySelectorAll('button'); buttons.forEach(b => b.disabled = true);
  try { await fn(); } catch (e) { out.textContent = ''; show(e.message, 'failed'); }
  out.className = ''; buttons.forEach(b => b.disabled = false);
}
export const meter = n => { const m = document.createElement('div'), i = document.createElement('i'); m.className = 'meter'; i.style.width = n + '%'; m.append(i); out.append(m); };
