/* Pezzi pronti per i giochi disegnati su canvas (facoltativi). Va caricato dopo plugin.js.
     Base.avvia({ titolo, passo(dt), disegna(g), misura() })
     Base.w, Base.h, Base.alto   misure del campo (il lato corto è 600) e spazio occupato in alto
     Base.nota(freq, durata, attesa, tipo, volume)   Base.passi(fatti, totale)
     Base.fine(ancora)   Base.coriandoli()   Base.punto(evento)   Base.pilota
     Base.pulsante(nome, disegno, fai)   aggiunge un pulsante del gioco in alto a destra
   Titolo, nome, suoni e uscita sono nella barra del menu. */
window.Base = (() => {
  const css = document.createElement('style');
  css.textContent = `*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{height:100%}
body{color-scheme:light;margin:0;overflow:hidden;color:#22304a;font:700 18px/1.2 "Baloo 2","Arial Rounded MT Bold",system-ui,sans-serif;user-select:none;-webkit-user-select:none;overscroll-behavior:none}
[hidden]{display:none!important}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block}
header{position:fixed;inset:0 0 auto;z-index:3;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;padding:10px 12px;pointer-events:none}
#passi{display:flex;gap:4px;background:#0003;border-radius:20px;padding:6px 9px}#passi i{width:13px;height:13px;border-radius:50%;background:#fff6}#passi i.si{background:#ffd84d}#passi:empty{display:none}
#angolo{margin-left:auto;display:flex;gap:8px}header button{pointer-events:auto;width:52px;height:52px;border-radius:50%;background:#fff;color:#22304a;display:grid;place-items:center;box-shadow:0 4px 0 #0003}
button{font:inherit;border:0;padding:0;cursor:pointer;touch-action:manipulation}button:focus-visible{outline:5px solid #ffd84d;outline-offset:3px}button svg{width:58%}
#fine{position:fixed;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(56px + 3vh) 10px 5vh;pointer-events:none}
#fine p{margin:0;font-size:clamp(40px,9vw,84px);font-weight:800;line-height:1;color:#fff;text-shadow:0 5px 0 #22304a}#fine button{pointer-events:auto;width:140px;height:96px;border-radius:34px;background:#ff7a3d;color:#fff;box-shadow:0 8px 0 #b84a18;display:grid;place-items:center}
.co{position:fixed;top:-20px;width:14px;height:20px;border-radius:4px;z-index:4;pointer-events:none}
@media(max-width:560px){header button{width:46px;height:46px}#passi{padding:5px 7px;gap:3px}#passi i{width:10px;height:10px}}`;
  document.head.append(css);
  const icona = (d, f = 'none') => `<svg viewBox="0 0 24 24" fill="${f}" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = i => document.getElementById(i);
  let AC = null, muto = false, S = 1, cv, g, o;
  const B = {
    w: 0, h: 0, alto: 0, pilota: '', calmo, icona,
    nota(f, d = .18, a = 0, tipo = 'triangle', v = .16, verso = 0) {
      if (muto) return;
      try {
        AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
        const s = AC.currentTime + a, x = AC.createOscillator(), k = AC.createGain(); x.type = tipo; x.frequency.setValueAtTime(f, s); if (verso) x.frequency.exponentialRampToValueAtTime(verso, s + d);
        k.gain.setValueAtTime(.0001, s); k.gain.linearRampToValueAtTime(v, s + .012); k.gain.exponentialRampToValueAtTime(.0008, s + d); x.connect(k); k.connect(AC.destination); x.start(s); x.stop(s + d + .02);
      } catch (_) { }
    },
    fanfara() { [523, 659, 784, 659, 784, 1047, 1319].forEach((f, i) => B.nota(f, .3, i * .14)); },
    passi(n, tot) { $('passi').innerHTML = Array.from({ length: tot }, (_, i) => `<i${i < n ? ' class="si"' : ''}></i>`).join(''); },
    fine(ancora) { $('evviva').textContent = B.pilota ? `Evviva ${B.pilota}!` : 'Evviva!'; $('fine').hidden = false; $('ancora').onclick = () => { $('fine').hidden = true; $('ancora').blur(); ancora(); }; B.coriandoli(); },
    coriandoli() { if (!calmo) for (let i = 0; i < 46; i++) { const d = document.createElement('div'); d.className = 'co'; d.style.left = Math.random() * 100 + 'vw'; d.style.background = ['#ffd84d', '#ff7a3d', '#8fd3f4', '#ff8fb3', '#fff'][i % 5]; document.body.append(d); d.animate([{ transform: 'none' }, { transform: `translate(${Math.random() * 160 - 80}px,${innerHeight + 60}px) rotate(${Math.random() * 900}deg)` }], { duration: 1700 + Math.random() * 1500, delay: Math.random() * 500, easing: 'ease-in' }).onfinish = () => d.remove(); } },
    punto: e => [e.clientX * B.w / innerWidth, e.clientY * B.h / innerHeight],
    pulsante(nome, disegno, fai) { const b = document.createElement('button'); b.setAttribute('aria-label', nome); b.innerHTML = disegno; b.onclick = () => { fai(b); b.blur(); }; $('angolo').prepend(b); return b; },
    disegna() { g.setTransform(S, 0, 0, S, 0, 0); o.disegna(g); },
    avvia(opzioni) {
      o = opzioni; document.title = o.titolo; cv = document.createElement('canvas'); cv.setAttribute('aria-label', o.titolo); g = cv.getContext('2d'); B.canvas = cv;
      const t = document.createElement('template'); t.innerHTML = `<header><div id="passi"></div><div id="angolo"></div></header><div id="fine" hidden><p id="evviva"></p><button id="ancora" aria-label="Gioca ancora">${icona('<path d="M7 4l13 8-13 8z"/>', 'currentColor')}</button></div>`;
      document.body.append(cv, t.content);
      if (window.Shell) Shell.collega(d => { B.pilota = d.pilota; muto = d.muto; });
      const misura = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; S = Math.min(cv.width, cv.height) / 600; B.w = cv.width / S; B.h = cv.height / S; B.alto = document.querySelector('header').offsetHeight * B.h / innerHeight; if (o.misura) o.misura(); };
      addEventListener('resize', misura); new ResizeObserver(misura).observe(document.querySelector('header')); addEventListener('contextmenu', e => e.preventDefault()); misura();
      let prima = 0; const giro = n => { const dt = Math.min(.034, (n - prima) / 1000 || 0); prima = n; o.passo(dt); B.disegna(); requestAnimationFrame(giro); }; requestAnimationFrame(giro);
    },
    // disegno
    tondo(c, x, y, r, f) { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); },
    ovale(c, x, y, a, b, f, g = 0) { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, g, 0, 7); c.fill(); },
    forma(c, d, f) { c.fillStyle = f; c.fill(new Path2D(d)); },
    linea(c, d, f, w) { c.strokeStyle = f; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(d)); },
    mano(c, x, y) { c.save(); c.translate(x, y); c.rotate(-.25); for (const [p, f] of [[5, '#22304a'], [0, '#fff']]) { c.fillStyle = f; c.beginPath(); c.roundRect(-11 - p, -4 - p, 22 + p * 2, 66 + p * 2, 11 + p); c.roundRect(-14 - p, 34 - p, 62 + p * 2, 52 + p * 2, 20 + p); c.fill(); } c.restore(); },
  };
  return B;
})();
