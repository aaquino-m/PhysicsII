// Visuales ligeros: barras animadas, Sankey, resonancia, panel de mediciones
export function bars() {
  return {
    init() { }, enter(slide) { },
    _anim(slide) { slide.querySelectorAll('.fill').forEach(f => { f.style.width = '0'; requestAnimationFrame(() => requestAnimationFrame(() => f.style.width = f.dataset.w + '%')); }); }
  };
}
export function animBars() { let s; return { init(sl) { s = sl; }, enter() { s.querySelectorAll('.fill').forEach(f => { f.style.transition = 'none'; f.style.width = '0'; void f.offsetWidth; f.style.transition = ''; requestAnimationFrame(() => f.style.width = f.dataset.w + '%'); }); } }; }
// Sankey de energía: 85.71 MW térmicos → 30 MW eléctricos + 55.71 MW rechazados
export function sankey() {
  return {
    init(slide) {
      const s = slide.querySelector('svg.sankey'); if (!s) return; const W = 520, Hs = 220, k = 1.9; const qin = 85.71, pe = 30, qr = 55.71;
      const hin = qin * k, he = pe * k, hr = qr * k, y0 = 20;
      s.innerHTML = `<defs><linearGradient id="gin" x1="0" x2="1"><stop offset="0" stop-color="#f53b3a"/><stop offset="1" stop-color="#f29a45"/></linearGradient></defs>
      <rect x="10" y="${y0}" width="120" height="${hin}" fill="url(#gin)" rx="4"/>
      <path d="M130 ${y0} C 260 ${y0}, 260 ${y0 - 6}, 390 ${y0 - 6} L390 ${y0 - 6 + he} C 260 ${y0 - 6 + he}, 260 ${y0 + he}, 130 ${y0 + he}Z" fill="#f5c542" opacity=".85"/>
      <path d="M130 ${y0 + he} C 260 ${y0 + he}, 260 ${y0 + he + 18}, 390 ${y0 + he + 18} L390 ${y0 + he + 18 + hr} C 260 ${y0 + he + 18 + hr}, 260 ${y0 + hin}, 130 ${y0 + hin}Z" fill="#3eb8ed" opacity=".7"/>
      <text x="70" y="${y0 + hin / 2 - 6}" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">Calor del reactor</text><text x="70" y="${y0 + hin / 2 + 14}" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">85.71 MW</text>
      <text x="398" y="${y0 - 6 + he / 2}" fill="#f5c542" font-size="15" font-weight="800">30 MW eléctricos</text><text x="398" y="${y0 - 6 + he / 2 + 18}" fill="#9aa3b5" font-size="12">η = 35 %</text>
      <text x="398" y="${y0 + he + 18 + hr / 2}" fill="#3eb8ed" font-size="15" font-weight="800">55.71 MW</text><text x="398" y="${y0 + he + 18 + hr / 2 + 18}" fill="#9aa3b5" font-size="12">calor al condensador</text>`;
      s.setAttribute('viewBox', `0 0 ${W} ${Hs}`);
    }
  };
}
// Resonancia de un oscilador amortiguado (1 GDL): r = f/fn, ζ = 5 %
export function resonance() {
  let cv, ctx, raf, on = false, fg = 2.0, fn = 2.0, t = 0, last = 0; const z = 0.05;
  const amp = r => 1 / Math.sqrt((1 - r * r) ** 2 + (2 * z * r) ** 2);
  function draw(ts) { if (!on) return; raf = requestAnimationFrame(draw); const dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts; t += dt;
    const w = cv.width, h = cv.height, r = fg / fn, A = amp(r); ctx.clearRect(0, 0, w, h);
    // curva de amplificación
    const gx = 20, gy = 18, gw = w * 0.5 - 30, gh = h - 50; ctx.strokeStyle = '#2a2f3c'; ctx.strokeRect(gx, gy, gw, gh);
    ctx.beginPath(); for (let i = 0; i <= 200; i++) { const rr = i / 200 * 3, a = Math.min(11, amp(rr)); const x = gx + rr / 3 * gw, y = gy + gh - a / 11 * gh; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = '#7a84ff'; ctx.lineWidth = 2; ctx.stroke();
    const mx = gx + Math.min(3, r) / 3 * gw, my = gy + gh - Math.min(11, A) / 11 * gh; ctx.fillStyle = A > 3 ? '#f53b3a' : '#35c89a'; ctx.beginPath(); ctx.arc(mx, my, 6, 0, 7); ctx.fill();
    ctx.fillStyle = '#9aa3b5'; ctx.font = '12px Inter Variable'; ctx.fillText('f / fₙ', gx + gw - 34, gy + gh + 16); ctx.fillText('0', gx, gy + gh + 16); ctx.fillText('1', gx + gw / 3 - 3, gy + gh + 16); ctx.fillText('amplificación', gx + 6, gy + 14);
    // edificio oscilando
    const bx = w * 0.75, base = h - 26, gnd = Math.sin(2 * Math.PI * fg * t) * 6, top = gnd + Math.sin(2 * Math.PI * fg * t - Math.atan2(2 * z * r, 1 - r * r)) * Math.min(60, 6 * A);
    ctx.fillStyle = '#3a2a1c'; ctx.fillRect(bx - 110 + gnd, base, 220, 10);
    ctx.strokeStyle = '#cfd3dd'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(bx - 40 + gnd, base); ctx.quadraticCurveTo(bx - 40 + (gnd + top) / 2, base - 90, bx - 40 + top, base - 170); ctx.moveTo(bx + 40 + gnd, base); ctx.quadraticCurveTo(bx + 40 + (gnd + top) / 2, base - 90, bx + 40 + top, base - 170); ctx.stroke();
    ctx.fillStyle = A > 3 ? '#f53b3a' : '#7a84ff'; ctx.fillRect(bx - 55 + top, base - 185, 110, 22);
    const o = cv.closest('.slide'); o.querySelector('.res-r').textContent = r.toFixed(2); o.querySelector('.res-a').textContent = A.toFixed(1) + '×'; }
  return {
    init(slide) { cv = slide.querySelector('canvas.res'); const fit = () => { cv.width = cv.clientWidth * 1; cv.height = cv.clientHeight * 1; }; new ResizeObserver(fit).observe(cv); fit(); ctx = cv.getContext('2d');
      const a = slide.querySelector('input[data-a=fg]'), b = slide.querySelector('input[data-a=fn]'); const upd = () => { fg = a.value / 10; fn = b.value / 10; slide.querySelector('.res-fg').textContent = fg.toFixed(1) + ' Hz'; slide.querySelector('.res-fn').textContent = fn.toFixed(1) + ' Hz'; }; a.oninput = b.oninput = upd; upd(); },
    enter() { on = true; last = performance.now(); raf = requestAnimationFrame(draw); }, leave() { on = false; cancelAnimationFrame(raf); }
  };
}
// Panel de mediciones del prototipo: nada se rellena por defecto
export function measure() {
  const KEY = 'tesla-mediciones-v1';
  return {
    init(slide) {
      const ins = [...slide.querySelectorAll('input.meas')]; const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
      ins.forEach(i => { if (saved[i.name] != null) i.value = saved[i.name]; i.oninput = calc; });
      const pts = saved.__pts || [];
      slide.querySelector('[data-a=addpt]').onclick = () => { const v = Object.fromEntries(ins.map(i => [i.name, parseFloat(i.value)])); if (isFinite(v.rpm) && isFinite(v.v)) { pts.push([v.rpm, v.v]); save(); plot(); } };
      slide.querySelector('[data-a=clear]').onclick = () => { if (!confirm('¿Borrar todas las mediciones guardadas en este equipo?')) return; ins.forEach(i => i.value = ''); pts.length = 0; save(); calc(); plot(); };
      function save() { const o = Object.fromEntries(ins.map(i => [i.name, i.value])); o.__pts = pts; localStorage.setItem(KEY, JSON.stringify(o)); }
      function out(sel, val, unit, dig = 2) { const e = slide.querySelector(sel); if (val == null || !isFinite(val)) { e.innerHTML = '<span class="tag pend">pendiente</span>'; } else e.textContent = val.toFixed(dig) + ' ' + unit; }
      function calc() { save(); const g = n => { const x = parseFloat(slide.querySelector(`[name=${n}]`).value); return isFinite(x) ? x : null; };
        const rpm = g('rpm'), tau = g('tau'), v = g('v'), i = g('i'); const w = rpm != null ? 2 * Math.PI * rpm / 60 : null; const pm = w != null && tau != null ? tau * w : null; const pe = v != null && i != null ? v * i : null;
        out('.o-w', w, 'rad/s'); out('.o-pm', pm, 'W', 3); out('.o-pe', pe, 'W', 3); out('.o-eta', pm && pe != null ? pe / pm * 100 : null, '%', 1);
        const ok = slide.querySelector('.o-1v'); ok.innerHTML = v == null ? '<span class="tag pend">sin medición</span>' : v >= 1 ? '<span class="tag conf">≥ 1 V: cumple</span>' : '<span class="tag sup">&lt; 1 V: explicar causa</span>'; }
      function plot() { const s = slide.querySelector('svg.vrpm'); const W = 360, H = 190; let h = `<rect x="40" y="10" width="${W - 50}" height="${H - 40}" fill="none" stroke="#2a2f3c"/><text x="${W / 2}" y="${H - 6}" fill="#9aa3b5" font-size="11" text-anchor="middle">RPM</text><text x="12" y="${H / 2 - 10}" fill="#9aa3b5" font-size="11" transform="rotate(-90 12 ${H / 2 - 10})" text-anchor="middle">V</text>`;
        if (!pts.length) h += `<text x="${W / 2 + 15}" y="${H / 2}" fill="#f53b3a" font-size="13" text-anchor="middle" font-weight="600">Datos pendientes de medición</text>`;
        else { const mx = Math.max(...pts.map(p => p[0])) * 1.1 || 1, my = Math.max(...pts.map(p => p[1])) * 1.15 || 1; pts.forEach(([x, y]) => h += `<circle cx="${40 + x / mx * (W - 50)}" cy="${10 + (H - 40) - y / my * (H - 40)}" r="5" fill="#f5c542"/>`); h += `<text x="44" y="24" fill="#9aa3b5" font-size="10">máx ${my.toFixed(2)} V · ${mx.toFixed(0)} RPM</text>`; }
        s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = h; }
      calc(); plot();
    }
  };
}
