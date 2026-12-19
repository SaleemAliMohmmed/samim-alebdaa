(() => {
  'use strict';
  const WA = '966505997064';

  /* ---------- gallery filters ---------- */
  const chips = [...document.querySelectorAll('.chip')];
  const items = [...document.querySelectorAll('#gallery .g')];
  chips.forEach(chip => chip.addEventListener('click', () => {
    const f = chip.dataset.f;
    chips.forEach(c => { const on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-selected', on); });
    items.forEach(it => it.classList.toggle('is-hidden', f !== 'all' && it.dataset.cat !== f));
  }));

  /* ---------- lightbox ---------- */
  const lb = document.getElementById('lb');
  const img = document.getElementById('lbimg');
  const cap = document.getElementById('lbcap');
  const count = document.getElementById('lbcount');
  let list = [], idx = 0;

  const show = i => {
    idx = (i + list.length) % list.length;
    const el = list[idx], src = el.querySelector('img');
    img.src = src.src; img.alt = src.alt;
    cap.textContent = el.querySelector('figcaption').textContent;
    count.textContent = `${idx + 1} / ${list.length}`;
  };
  items.forEach(it => {
    it.tabIndex = 0;
    const open = () => {
      list = items.filter(x => !x.classList.contains('is-hidden'));
      show(list.indexOf(it));
      lb.showModal();
    };
    it.addEventListener('click', open);
    it.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  document.getElementById('lbx').addEventListener('click', () => lb.close());
  document.getElementById('lbp').addEventListener('click', () => show(idx - 1));
  document.getElementById('lbn').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(idx - 1);
    if (e.key === 'ArrowLeft') show(idx + 1);
  });
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(idx + (dx > 0 ? 1 : -1));
    x0 = null;
  });

  /* ---------- WhatsApp quote builder ---------- */
  const form = document.getElementById('qf');
  const prev = document.getElementById('qprev');
  const build = () => {
    const d = Object.fromEntries(new FormData(form));
    const lines = ['السلام عليكم، مؤسسة صميم الإبداع للديكور الداخلي 👋'];
    lines.push(`أرغب في: ${d.type}`);
    if (d.name.trim()) lines.push(`الاسم: ${d.name.trim()}`);
    if (d.area.trim()) lines.push(`الحي: ${d.area.trim()}`);
    if (d.msg.trim()) lines.push(`التفاصيل: ${d.msg.trim()}`);
    return lines.join('\n');
  };
  const refresh = () => { prev.textContent = build(); };
  form.addEventListener('input', refresh);
  form.addEventListener('change', refresh);
  refresh();
  form.addEventListener('submit', e => {
    e.preventDefault();
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(build())}`, '_blank', 'noopener');
  });
  const copyBtn = document.getElementById('qcopy');
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(build()); copyBtn.lastChild.textContent = 'تم النسخ ✓'; }
    catch { copyBtn.lastChild.textContent = 'تعذّر النسخ'; }
    setTimeout(() => { copyBtn.lastChild.textContent = 'نسخ النص'; }, 1800);
  });
})();
