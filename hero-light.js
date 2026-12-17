/* Luz no topo: faróis, sol estourando no céu e poeira no ar, sobre a foto real.
   O canvas fica do mesmo tamanho da foto e acompanha o object-fit: cover. */
(() => {
  const cv = document.getElementById('heroLight');
  const img = document.querySelector('.plx__photo img');
  if (!cv || !img) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = cv.getContext('2d');
  // pontos na foto (0–1), medidos no arquivo original 3000×2000
  const LIGHTS = [
    { u: 0.220, v: 0.781, r: 1.0 }, { u: 0.446, v: 0.777, r: 1.0 },   // faróis
    { u: 0.233, v: 0.827, r: 0.55 }, { u: 0.437, v: 0.822, r: 0.55 }   // milha
  ];
  let W = 0, H = 0, dpr = 1, map = null, motes = [], on = true, running = false, t0 = performance.now();
  const coarse = matchMedia('(pointer: coarse)').matches;
  const lowEnd = (navigator.deviceMemory && navigator.deviceMemory < 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);

  const fit = () => {
    const r = cv.getBoundingClientRect();
    // celular: resolução menor no canvas (o efeito é suave, não precisa de 3x)
    dpr = Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    updateMap();
    motes = Array.from({ length: Math.round(Math.min(lowEnd ? 18 : 45, W / 30)) }, () => mote(true));
  };
  // a foto faz um zoom lento ao abrir: recalcula a posição dos faróis a cada quadro
  const updateMap = () => {
    const r = cv.getBoundingClientRect();
    const nw = img.naturalWidth || 3000, nh = img.naturalHeight || 2000;
    const ir = img.getBoundingClientRect();
    const s = Math.max(ir.width / nw, ir.height / nh);
    const [px, py] = getComputedStyle(img).objectPosition.split(' ').map(p => parseFloat(p) / 100);
    const dw = nw * s, dh = nh * s;
    const ox = ir.left - r.left + (ir.width - dw) * px, oy = ir.top - r.top + (ir.height - dh) * py;
    // a versão de celular é um recorte (x 0–2100, y 300–2000 do original)
    const m = /-m\.webp/.test(img.currentSrc);
    map = m ? (u, v) => [ox + (u * 3000 / 2100) * dw, oy + ((v * 2000 - 300) / 1700) * dh, dw * 3000 / 2100]
            : (u, v) => [ox + u * dw, oy + v * dh, dw];
  };
  const mote = (any) => ({
    x: Math.random() * W, y: any ? Math.random() * H : H + 10,
    r: 0.6 + Math.random() * 1.8, vy: -(0.08 + Math.random() * 0.25), vx: -0.15 + Math.random() * 0.3,
    a: 0.15 + Math.random() * 0.45, p: Math.random() * 6.28
  });

  const glow = (x, y, rad, col, a) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.25, `rgba(${col},${a * 0.35})`); g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  };

  const draw = (now) => {
    const t = (now - t0) / 1000;
    updateMap(); ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'screen';

    // sol fora do quadro, no alto à direita: brilho, raio horizontal e fantasmas de lente
    const sx = W * 0.97, sy = H * 0.02, br = 0.85 + Math.sin(t * 0.6) * 0.08;
    glow(sx, sy, Math.max(W, H) * 0.7, '255,214,150', 0.42 * br);
    glow(sx, sy, Math.max(W, H) * 0.18, '255,246,228', 0.95 * br);
    const st = ctx.createLinearGradient(0, sy, W, sy);
    st.addColorStop(0, 'rgba(160,200,255,0)'); st.addColorStop(0.75, 'rgba(190,220,255,.18)'); st.addColorStop(1, 'rgba(255,240,210,.5)');
    ctx.fillStyle = st; ctx.fillRect(0, sy - 2, W, 4);
    const cx = W * 0.42, cy = H * 0.55;   // eixo do reflexo da lente
    [[0.35, 26, '255,200,140', 0.10], [0.62, 14, '150,200,255', 0.12], [0.9, 48, '200,170,255', 0.06], [1.25, 90, '255,210,150', 0.05]].forEach(([k, rr, c, a]) => {
      glow(sx + (cx - sx) * k * 2, sy + (cy - sy) * k * 2, rr * (W / 1440), c, a * br);
    });

    // faróis acesos, com leve respiração e raio horizontal
    if (map) LIGHTS.forEach((L, i) => {
      const [x, y, dw] = map(L.u, L.v), f = 0.92 + Math.sin(t * 2.2 + i) * 0.05;
      const k = dw / 3000;
      glow(x, y, 150 * k * L.r, '245,250,255', 1.0 * f);
      glow(x, y, 60 * k * L.r, '255,255,255', 0.9 * f);
      glow(x, y, 600 * k * L.r, '205,225,255', 0.18 * f);
      const sg = ctx.createLinearGradient(x - 700 * k, y, x + 700 * k, y);
      sg.addColorStop(0, 'rgba(200,225,255,0)'); sg.addColorStop(0.5, `rgba(235,244,255,${0.22 * L.r * f})`); sg.addColorStop(1, 'rgba(200,225,255,0)');
      ctx.fillStyle = sg; ctx.fillRect(x - 700 * k, y - 1, 1400 * k, 2);
    });

    // poeira contra a luz
    motes.forEach((m, i) => {
      m.x += m.vx + Math.sin(t * 0.7 + m.p) * 0.12; m.y += m.vy;
      if (m.y < -10 || m.x < -10 || m.x > W + 10) motes[i] = mote(false);
      const lit = Math.max(0, 1 - Math.hypot(m.x - sx, m.y - sy) / (Math.max(W, H) * 0.8)) ** 2;
      ctx.fillStyle = `rgba(255,236,200,${m.a * lit})`;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 6.283); ctx.fill();
    });
    ctx.globalCompositeOperation = 'source-over';
    if (on && !reduce && !document.hidden) requestAnimationFrame(draw); else running = false;
  };
  const go = () => { if (!running && on && !document.hidden) { running = true; requestAnimationFrame(draw); } };

  const start = () => { fit(); if (reduce) draw(performance.now()); else go(); };
  if (img.complete) start(); else img.addEventListener('load', start, { once: true });
  // redimensionar/girar a tela: recalcula uma vez quando parar de mexer
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { fit(); if (reduce) draw(performance.now()); }, 120); });
  document.addEventListener('visibilitychange', () => { if (!reduce) go(); });
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (!reduce) go(); })
    .observe(document.getElementById('inicio'));
})();
