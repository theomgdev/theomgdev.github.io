/* One recurrent core, running live. No hidden layers: N neurons, one sparse
   weight matrix, tanh + a step-wise RMS norm, and a Hebbian trace on every
   edge that strengthens whatever fires together. The cursor is the input. */
(() => {
  'use strict';
  const doc = document.documentElement;
  doc.classList.remove('no-js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header, nav, reveal ---------- */
  // the header sits on the print, then turns to paper once the print has scrolled past
  const top = document.querySelector('.top'), hero = document.querySelector('.hero');
  const onScroll = () => { if (!top) return; top.style.setProperty('--sy', scrollY + 'px'); const past = !hero || scrollY > hero.offsetHeight - top.offsetHeight - 8; top.classList.toggle('solid', past); top.classList.toggle('over', !past && scrollY > 24); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const secs = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const nio = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => nio.observe(s));

  const split = document.querySelector('.sk-split input');
  if (split) {
    const update = () => {
      const frame = split.parentElement;
      const pixels = split.valueAsNumber * frame.clientWidth / 100;
      frame.style.setProperty('--sunlit', split.value + '%');
      frame.style.setProperty('--morning', (pixels - 81) / 18);
      frame.style.setProperty('--evening', (frame.clientWidth - pixels - 81) / 18);
    };
    addEventListener('resize', update);
    split.addEventListener('input', update);
    update();
  }

  /* ---------- the core ---------- */
  const cv = document.getElementById('core');
  if (!cv) return;
  const ctx = cv.getContext('2d');   // transparent: the print's paper texture is CSS underneath
  const panel = cv.hasAttribute('data-panel');   // framed copy on project pages: no text to keep clear
  const tickEl = document.getElementById('tick');
  const N = 56, K = 5, LONG = 2;
  let W = 0, H = 0, dpr = 1, wide = true, shade = null;
  const px = new Float32Array(N), py = new Float32Array(N);   // positions, 0..1
  const ax = new Float32Array(N), ay = new Float32Array(N);   // anchors
  const h = new Float32Array(N), hp = new Float32Array(N), s = new Float32Array(N), b = new Float32Array(N), inp = new Float32Array(N);
  let edges = [];   // {i, j, w, tr}
  const TRACE = 180, traceIdx = [3, 11, 19, 27, 35, 43];
  const trace = traceIdx.map(() => new Float32Array(TRACE));
  let tpos = 0, step = 0;
  const pulses = [];

  // seeded PRNG so every visitor meets the same network
  let seed = 0x0dd55e7;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  function build() {
    // lay neurons out with a bias to the right/top so the text stays readable
    for (let i = 0; i < N; i++) {
      let x, y, tries = 0;
      do { x = .04 + rnd() * .92; y = .06 + rnd() * (panel ? .6 : .82); tries++; }
      while (tries < 40 && ((!panel && rnd() > .25 && (wide ? x < .45 && y > .48 : y > .38)) || near(x, y, i)));
      ax[i] = px[i] = x; ay[i] = py[i] = y;
      b[i] = gauss() * .05; h[i] = gauss() * .3;
    }
    edges = [];
    const seen = new Set();
    for (let i = 0; i < N; i++) {
      const d = [];
      for (let j = 0; j < N; j++) if (j !== i) d.push([(ax[i] - ax[j]) ** 2 + (ay[i] - ay[j]) ** 2, j]);
      d.sort((a, c) => a[0] - c[0]);
      const pick = d.slice(0, K).map((x) => x[1]);
      for (let l = 0; l < LONG; l++) pick.push(d[K + Math.floor(rnd() * (N - K - 1))][1]);
      pick.forEach((j, n) => { const key = i * N + j; if (seen.has(key)) return; seen.add(key); edges.push({ i, j, w: gauss() * .62, tr: 0, f: n < K ? 1 : .4 }); });
    }
  }
  function near(x, y, n) { for (let k = 0; k < n; k++) if ((ax[k] - x) ** 2 + (ay[k] - y) ** 2 < .0042) return true; return false; }

  // pointer -> input
  const ptr = { x: -1, y: -1, on: false, t: 0 };
  cv.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); ptr.x = (e.clientX - r.left) / r.width; ptr.y = (e.clientY - r.top) / r.height; ptr.on = true; ptr.t = performance.now(); }, { passive: true });
  cv.addEventListener('pointerleave', () => { ptr.on = false; });

  function think() {
    // input: the cursor, or a slow ghost when nobody is touching it
    let gx, gy, amp;
    const idle = !ptr.on || performance.now() - ptr.t > 2500;
    if (idle) { const t = step * .006; gx = .62 + .28 * Math.sin(t * 1.3); gy = .42 + .3 * Math.sin(t * 2.1 + 1); amp = .9 + .7 * Math.sin(step * .07); }
    else { gx = ptr.x; gy = ptr.y; amp = 2.2; }
    for (let i = 0; i < N; i++) { const d = Math.hypot((px[i] - gx) * (W / H), py[i] - gy); inp[i] = d < .16 ? amp * (1 - d / .16) : 0; }

    // s = W h + b + x   (Hebbian trace folded into the effective weight)
    s.set(b);
    for (const e of edges) s[e.i] += (e.w + e.tr) * h[e.j];
    let ss = 0;
    for (let i = 0; i < N; i++) { hp[i] = h[i]; const v = Math.tanh(s[i] + inp[i]); s[i] = v; ss += v * v; }
    // StepNorm: keep the state's RMS steady so chaos neither dies nor saturates
    const g = .62 / Math.sqrt(ss / N + 1e-6);
    for (let i = 0; i < N; i++) h[i] = .62 * h[i] + .38 * Math.max(-1, Math.min(1, s[i] * g));
    // Hebbian: fire together, wire together, forget slowly
    for (const e of edges) { e.tr = e.tr * .985 + .012 * h[e.i] * h[e.j]; if (e.tr > .9) e.tr = .9; else if (e.tr < -.9) e.tr = -.9; }
    // signals: strong active edges emit a pulse
    if (pulses.length < 90) for (let k = 0; k < 3; k++) { const e = edges[(rnd() * edges.length) | 0]; const a = Math.abs((e.w + e.tr) * h[e.j]); if (a > .32) pulses.push({ e, p: 0, v: .03 + rnd() * .04, neg: (e.w + e.tr) * h[e.j] < 0 }); }
    for (let k = 0; k < traceIdx.length; k++) trace[k][tpos] = h[traceIdx[k]];
    tpos = (tpos + 1) % TRACE; step++;
    if (tickEl && step % 3 === 0) tickEl.textContent = String(step).padStart(6, '0');
  }

  // sprite for glow
  const glow = document.createElement('canvas'); glow.width = glow.height = 64;
  { const g = glow.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(250,252,248,.85)'); r.addColorStop(.25, 'rgba(214,230,248,.3)'); r.addColorStop(1, 'rgba(214,230,248,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }

  function resize() {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; wide = W > 900;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (panel) { shade = null; return; }
    shade = wide ? ctx.createLinearGradient(0, 0, W * .62, 0) : ctx.createLinearGradient(0, H * .2, 0, H);
    shade.addColorStop(0, wide ? 'rgba(13,42,78,.8)' : 'rgba(13,42,78,.1)');
    shade.addColorStop(wide ? .55 : .3, wide ? 'rgba(13,42,78,.5)' : 'rgba(13,42,78,.72)');
    shade.addColorStop(1, wide ? 'rgba(13,42,78,0)' : 'rgba(13,42,78,.88)');
    cvTop = r.top + scrollY; topH = top ? top.offsetHeight : 0;
    photogram();
  }

  // A cyanotype photogram: whatever lies on the paper stays unexposed. Here the words
  // lie on the print, so the network develops around them and never runs through a line of text.
  const mask = document.createElement('canvas'), mctx = mask.getContext('2d');
  let cvTop = 0, topH = 0;
  function photogram() {
    if (!hero) return;
    mask.width = cv.width; mask.height = cv.height;
    const cr = cv.getBoundingClientRect(), rs = [];
    const lines = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); for (const q of rg.getClientRects()) rs.push(q); };
    hero.querySelectorAll('.eyebrow,.lead,.lead2,.cap').forEach(lines);
    hero.querySelectorAll('h1 .ln').forEach((ln) => { const a = ln.getBoundingClientRect(), b = (ln.firstElementChild || ln).getBoundingClientRect(); rs.push({ left: b.left, right: b.right, top: a.top + a.height * .08, bottom: a.bottom - a.height * .12 }); });
    hero.querySelectorAll('.ctas a').forEach((a) => rs.push(a.getBoundingClientRect()));
    const off = 20000, pad = 7;
    mctx.setTransform(1, 0, 0, 1, 0, 0); mctx.clearRect(0, 0, mask.width, mask.height);
    mctx.fillStyle = mctx.shadowColor = '#000'; mctx.shadowBlur = 18 * dpr; mctx.shadowOffsetX = off * dpr;
    mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const q of rs) { if (q.right - q.left < 2) continue; mctx.fillRect(q.left - cr.left - pad - off, q.top - cr.top - pad, q.right - q.left + pad * 2, q.bottom - q.top + pad * 2); }
  }
  function unexpose() {
    ctx.save(); ctx.globalCompositeOperation = 'destination-out';
    if (mask.width) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .93; ctx.drawImage(mask, 0, 0); ctx.globalAlpha = 1; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    // the masthead lies on the print too: keep the network out from under it
    const yb = topH + scrollY - cvTop;
    if (yb > 0) { const g = ctx.createLinearGradient(0, yb - 10, 0, yb + 60); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, yb - 10); ctx.fillStyle = g; ctx.fillRect(0, yb - 10, W, 70); }
    ctx.restore();
  }

  function draw(alpha) {
    ctx.clearRect(0, 0, W, H);
    // gentle drift so the field breathes
    const t = step * .01;
    for (let i = 0; i < N; i++) { px[i] = ax[i] + Math.sin(t + i * 1.7) * .006; py[i] = ay[i] + Math.cos(t * .8 + i) * .008; }
    const X = (i) => px[i] * W, Y = (i) => py[i] * H;
    // edges
    ctx.lineWidth = 1;
    for (const e of edges) {
      const hi = hp[e.i] + (h[e.i] - hp[e.i]) * alpha, hj = hp[e.j] + (h[e.j] - hp[e.j]) * alpha;
      const w = e.w + e.tr, a = e.f * Math.min(.55, .04 + Math.abs(w * hi * hj) * 1.4 + Math.abs(e.tr) * .25);
      ctx.strokeStyle = w * hj < 0 ? `rgba(150,190,236,${a})` : `rgba(242,244,240,${a * .9})`;
      ctx.beginPath(); ctx.moveTo(X(e.j), Y(e.j)); ctx.lineTo(X(e.i), Y(e.i)); ctx.stroke();
    }
    // pulses travelling along edges
    for (let k = pulses.length - 1; k >= 0; k--) {
      const q = pulses[k]; q.p += q.v; if (q.p >= 1) { pulses.splice(k, 1); continue; }
      const x = X(q.e.j) + (X(q.e.i) - X(q.e.j)) * q.p, y = Y(q.e.j) + (Y(q.e.i) - Y(q.e.j)) * q.p;
      ctx.fillStyle = q.neg ? 'rgba(170,204,242,.95)' : 'rgba(250,252,248,.95)';
      ctx.fillRect(x - 1, y - 1, 2, 2);
    }
    // neurons
    for (let i = 0; i < N; i++) {
      const v = hp[i] + (h[i] - hp[i]) * alpha, m = Math.abs(v), x = X(i), y = Y(i);
      if (inp[i] > .1 || m > .85) { const r = 10 + m * 22 + inp[i] * 6; ctx.globalAlpha = Math.min(1, .25 + inp[i] * .4); ctx.drawImage(glow, x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; }
      ctx.fillStyle = v < 0 ? `rgba(160,198,240,${.45 + m * .55})` : `rgba(244,246,242,${.45 + m * .55})`;
      ctx.beginPath(); ctx.arc(x, y, 1.6 + m * 3.4, 0, 6.2832); ctx.fill();
    }
    if (!panel) unexpose();
    // keep the words readable: the field fades under the text column
    if (shade) { ctx.fillStyle = shade; ctx.fillRect(0, 0, W, H); }
    // h(t): a few neurons over time. The depth lives here.
    if (wide || panel) {
      const bw = panel ? W - 48 : Math.min(380, W * .3), bx = panel ? 24 : W - bw - 40, bh = panel ? 56 : 70, by = panel ? H - bh / 2 - 26 : H * .16;
      ctx.fillStyle = 'rgba(10,34,64,.72)'; ctx.fillRect(bx, by - bh / 2 - 8, bw, bh + 16);
      ctx.strokeStyle = 'rgba(238,240,236,.22)'; ctx.strokeRect(bx, by - bh / 2 - 8, bw, bh + 16);
      ctx.font = '11px "JetBrains Mono", monospace'; ctx.fillStyle = 'rgba(238,240,236,.6)'; ctx.fillText('h(t)', bx, by - bh / 2 - 16);
      for (let k = 0; k < trace.length; k++) {
        ctx.strokeStyle = k === 0 ? 'rgba(250,252,248,.95)' : `rgba(160,198,240,${.2 + k * .05})`;
        ctx.beginPath();
        let m = 0, sd = 0; if (panel) { for (let n = 0; n < TRACE; n++) m += trace[k][n]; m /= TRACE; for (let n = 0; n < TRACE; n++) sd += (trace[k][n] - m) ** 2; sd = Math.sqrt(sd / TRACE) * 3 + .05; }
        for (let n = 0; n < TRACE; n++) { let v = trace[k][(tpos + n) % TRACE]; if (panel) v = Math.max(-1, Math.min(1, (v - m) / sd)); const x = bx + n / (TRACE - 1) * bw, y = by - v * bh / 2; n ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
    }
  }

  resize(); build();
  for (let k = 0; k < 160; k++) think();   // let it settle before anyone looks
  addEventListener('resize', () => { resize(); if (reduce) draw(1); }, { passive: true });
  if (document.fonts) document.fonts.ready.then(() => { resize(); if (reduce) draw(1); });

  if (reduce) { draw(1); return; }
  let visible = true, last = performance.now(), acc = 0, raf = 0;
  const STEP_MS = 1000 / 28;
  function loop(now) {
    raf = 0; if (!visible || document.hidden) return;
    acc += Math.min(200, now - last); last = now;
    while (acc >= STEP_MS) { think(); acc -= STEP_MS; }
    draw(acc / STEP_MS);
    raf = requestAnimationFrame(loop);
  }
  const start = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; start(); }).observe(cv);
  document.addEventListener('visibilitychange', start);
  start();
})();
