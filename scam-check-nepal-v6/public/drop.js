const input = document.querySelector('input[type=file]'), zone = document.querySelector('.drop'), img = document.querySelector('.preview');
document.querySelector(`nav a[href="${location.pathname.slice(1) || 'index.html'}"]`)?.setAttribute('aria-current', 'page');
function take(file) {
  if (!input || !file) return;
  const ok = input.accept === '.csv' ? /\.csv$/i.test(file.name) : input.accept.split(',').includes(file.type);
  if (!ok) return alert(input.accept === '.csv' ? 'Use a .csv file.' : 'Use a JPG, PNG or WebP image.');
  const list = new DataTransfer(); list.items.add(file); input.files = list.files; input.dispatchEvent(new Event('change'));
}
if (input) input.onchange = () => {
  const f = input.files[0]; if (!f) return;
  zone.classList.add('ready'); zone.firstChild.textContent = `Ready: ${f.name}`;
  if (img && f.type.startsWith('image/')) { img.src = URL.createObjectURL(f); img.hidden = false; }
};
addEventListener('dragover', e => { e.preventDefault(); zone?.classList.add('over'); });
addEventListener('dragleave', e => { if (!e.relatedTarget) zone?.classList.remove('over'); });
addEventListener('drop', e => { e.preventDefault(); zone?.classList.remove('over'); take(e.dataTransfer.files[0]); });
addEventListener('paste', e => take(e.clipboardData.files[0]));
