import './styles.css';
import katex from 'katex';
import NOTES from './notes.js';
import { REFS } from './refs.js';
import modules from './slides/index.js';

const slides = [...document.querySelectorAll('.slide')];
const N = slides.length, MAIN = slides.filter(s => !s.classList.contains('backup')).length;
let cur = 0; const inited = new Set();

// KaTeX: <div class="eq" data-tex="...">  / <span data-itex="...">
document.querySelectorAll('[data-tex]').forEach(e => katex.render(e.dataset.tex, e, { displayMode: true, throwOnError: false }));
document.querySelectorAll('[data-itex]').forEach(e => katex.render(e.dataset.itex, e, { displayMode: false, throwOnError: false }));
// Citas: <span class="ref" data-r="3,4"></span>
document.querySelectorAll('.ref[data-r]').forEach(e => { const ids = e.dataset.r.split(','); e.textContent = '[' + ids.join('], [') + ']'; e.title = ids.map(i => `[${i}] ${(REFS[+i - 1] || {}).short || ''}`).join('\n'); });
// Lista de referencias
const rl = document.getElementById('reflist');
if (rl) rl.innerHTML = REFS.map((r, i) => `<p><b>[${i + 1}]</b> ${r.full}${r.url ? ` <a href="${r.url}" target="_blank" rel="noopener">${r.url}</a>` : ''}</p>`).join('');

// Chrome
const $ = id => document.getElementById(id);
const dots = $('dots');
slides.forEach((s, i) => { const d = document.createElement('i'); if (s.classList.contains('backup')) d.classList.add('bk'); d.title = (i + 1) + '. ' + (s.dataset.title || ''); d.onclick = () => go(i); dots.appendChild(d); });
const SPK = ['', 'Adriana', 'Michelle', 'Sara', 'Gabriela', 'Carlos'];

function go(i, push = true) {
  i = Math.max(0, Math.min(N - 1, i)); if (i === cur && inited.has(i)) return;
  const prev = cur; cur = i;
  slides.forEach((s, k) => { s.classList.toggle('active', k === i); s.classList.toggle('past', k < i); s.setAttribute('aria-hidden', k !== i); });
  const pm = prev >= 0 && modules[slides[prev].dataset.mod]; if (pm && prev !== i && inited.has(prev)) pm.forEach(m => m.leave && m.leave());
  const s = slides[i], mods = modules[s.dataset.mod];
  if (mods) { if (!inited.has(i)) { mods.forEach(m => { try { m.init(s); } catch (e) { console.error(e); } }); } mods.forEach(m => m.enter && m.enter()); }
  inited.add(i);
  [...dots.children].forEach((d, k) => { d.classList.toggle('on', k === i); d.classList.toggle('done', k < i && k < MAIN); });
  $('progress').style.width = ((i + 1) / N * 100) + '%';
  $('counter').textContent = s.classList.contains('backup') ? `Anexo ${i - MAIN + 1}` : `${i + 1} / ${MAIN}`;
  const sp = +s.dataset.speaker || 0; $('speaker').innerHTML = sp ? `<b>${SPK[sp]}</b> · ${s.dataset.title}` : (s.dataset.title || '');
  renderNotes(); if (push) history.replaceState(null, '', '#' + (i + 1));
  timer.onSlide(sp);
}
function renderNotes() {
  const s = slides[cur], n = NOTES[s.id] || {}; const el = $('notes');
  el.innerHTML = `<h4>Notas · ${s.dataset.title || ''}${n.t ? ' · ~' + n.t : ''}</h4>` + (n.say || []).map(p => `<p>${p}</p>`).join('') + (n.q ? `<div class="q"><b>Si preguntan:</b> ${n.q}</div>` : '');
}
const next = () => go(cur + 1), prev = () => go(cur - 1);
$('next').onclick = next; $('prev').onclick = prev;
$('fs').onclick = toggleFS; $('nb').onclick = () => $('notes').classList.toggle('show'); $('hb').onclick = () => $('help').classList.toggle('show');
$('help').onclick = () => $('help').classList.remove('show');
function toggleFS() { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }
addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,select')) return;
  const k = e.key;
  if (['ArrowRight', 'PageDown', ' '].includes(k)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'PageUp'].includes(k)) { e.preventDefault(); prev(); }
  else if (k === 'Home') go(0); else if (k === 'End') go(MAIN - 1);
  else if (k === 'f' || k === 'F') toggleFS();
  else if (k === 'n' || k === 'N') $('notes').classList.toggle('show');
  else if (k === 't' || k === 'T') timer.toggle();
  else if (k === 'r' || k === 'R') timer.reset();
  else if (k === '?' || k === 'h' || k === 'H') $('help').classList.toggle('show');
  else if (k === 'Escape') { $('help').classList.remove('show'); $('lightbox').classList.remove('show'); }
  else if (/^[1-9]$/.test(k) && e.altKey) go(+k - 1);
});
// Swipe (ignorado dentro de escenas interactivas)
let tx = null, ty = 0;
addEventListener('touchstart', e => { if (e.target.closest('.scene,.interactive,input,button')) { tx = null; return; } tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
addEventListener('touchend', e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) dx < 0 ? next() : prev(); tx = null; });
// Lightbox para fotos
document.querySelectorAll('.photos figure').forEach(f => f.onclick = () => { const lb = $('lightbox'); lb.innerHTML = `<div><img src="${f.querySelector('img').src}"><div>${f.querySelector('figcaption').textContent}</div></div>`; lb.classList.add('show'); });
$('lightbox').onclick = () => $('lightbox').classList.remove('show');

// Temporizador: total y por persona (objetivo 2:00 c/u, total 10:00)
const timer = (() => {
  const el = $('timer'); let on = false, t0 = 0, acc = 0, sp = 0, spStart = 0, per = {};
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const now = () => acc + (on ? (performance.now() - t0) / 1000 : 0);
  function draw() { const T = now(), ps = (per[sp] || 0) + T - spStart; el.textContent = (on ? '' : '⏸ ') + fmt(T) + (sp ? ` · ${SPK[sp]} ${fmt(ps)}` : '');
    el.classList.toggle('warn', ps > 105 && ps <= 125 || T > 540); el.classList.toggle('over', ps > 125 || T > 600); }
  setInterval(draw, 250); el.onclick = () => toggle();
  function toggle() { if (on) { acc = now(); on = false; } else { t0 = performance.now(); on = true; } draw(); }
  return { toggle, reset() { on = false; acc = 0; spStart = 0; per = {}; draw(); }, onSlide(s) { if (s && s !== sp) { const T = now(); if (sp) per[sp] = (per[sp] || 0) + T - spStart; sp = s; spStart = T; } draw(); } };
})();

const start = parseInt(location.hash.slice(1)) - 1;
cur = -1; go(isNaN(start) ? 0 : start, false);
window.__deck = { go, get cur() { return cur; }, N };
