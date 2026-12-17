/* França Ar Condicionado — interações do site (sem bibliotecas) */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* trava a rolagem do fundo (no iPhone, overflow:hidden no body não basta) */
  let lockY = 0, locks = 0;
  const lockScroll = on => {
    const b = document.body;
    if (on) {
      if (locks++) return;
      lockY = scrollY;
      Object.assign(b.style, { position: 'fixed', top: `-${lockY}px`, left: '0', right: '0', width: '100%' });
    } else {
      if (!locks || --locks) return;
      Object.assign(b.style, { position: '', top: '', left: '', right: '', width: '' });
      const html = document.documentElement, sb = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto'; scrollTo(0, lockY); html.style.scrollBehavior = sb;
    }
  };
  let menuLocked = false;
  const menuLock = on => {
    if (on && !menuLocked && matchMedia('(max-width: 1080px)').matches) { menuLocked = true; lockScroll(true); }
    else if (!on && menuLocked) { menuLocked = false; lockScroll(false); }
  };
  const WA = 'https://wa.me/5575983479771?text=';
  const ic = (body) => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

  /* ---------- Serviços: cada ícone tem uma peça que se mexe ---------- */
  const servicos = [
    { t: 'Troca de compressor', d: 'Barulho no compressor ou ar que não gela? A troca devolve a força do sistema.', top: true, m: 'Rotação',
      i: ic('<circle cx="32" cy="32" r="27"/><g class="mv-spin mv-spin--fast"><circle cx="32" cy="32" r="15"/><path d="M32 17v30M17 32h30M21.4 21.4l21.2 21.2M42.6 21.4L21.4 42.6"/></g><circle cx="32" cy="32" r="4.5" fill="currentColor"/>') },
    { t: 'Higienização', d: 'Remove a sujeira acumulada no sistema e o cheiro ruim que fica na cabine.', top: true, m: 'Limpeza',
      i: ic('<path d="M18 27h18l3 31H15z"/><path d="M22 27v-9h12l7 5h6"/><path d="M24 40h8"/><circle class="mv-drop" cx="52" cy="30" r="2.6" fill="currentColor" stroke="none"/><circle class="mv-drop" cx="57" cy="36" r="2.6" fill="currentColor" stroke="none"/><circle class="mv-drop" cx="50" cy="40" r="2.6" fill="currentColor" stroke="none"/>') },
    { t: 'Troca de conjunto', d: 'Substituição completa do conjunto do ar-condicionado do caminhão.', top: true, m: 'Conjunto',
      i: ic('<rect x="5" y="14" width="54" height="36" rx="3"/><g class="mv-spin"><circle cx="22" cy="32" r="11"/><path d="M22 21v22M11 32h22"/></g><path d="M40 24h13M40 32h13M40 40h13"/>') },
    { t: 'Instalação', d: 'Ar-condicionado instalado no seu caminhão por equipe especializada.', m: 'Montagem',
      i: ic('<g class="mv-turn"><path d="M41 7a13 13 0 0 0-12 17.5L9 44.5l10 10 20-20A13 13 0 0 0 56 22.5l-8 8-9-2-2-9 8-8z"/></g>') },
    { t: 'Manutenção preventiva', d: 'Revisão do sistema antes que o ar falhe no meio da viagem.', m: 'Pressão',
      i: ic('<path d="M8 46a24 24 0 1 1 48 0"/><path d="M14 30l4 2M32 16v5M50 30l-4 2"/><g class="mv-swing"><path d="M32 46V24"/></g><circle cx="32" cy="46" r="4.5" fill="currentColor"/>') },
    { t: 'Conserto', d: 'Diagnóstico e reparo quando o ar para de gelar, vaza ou desliga sozinho.', m: 'Ajuste',
      i: ic('<g class="mv-turn"><path d="M32 9l20 11.5v23L32 55 12 43.5v-23z"/><circle cx="32" cy="32" r="8.5"/></g>') },
    { t: 'Carga de gás', d: 'Recarga do gás refrigerante para o ar voltar a gelar como deve.', m: 'Carga',
      i: ic('<rect x="12" y="24" width="24" height="34" rx="7"/><path d="M19 24v-7h10v7M36 34h6V22"/><circle cx="46" cy="16" r="11"/><g class="mv-swing"><path d="M46 16V8"/></g>') },
    { t: 'Instalação de ar elétrico', d: 'Ar-condicionado elétrico instalado na cabine do caminhão.', m: 'Energia',
      i: ic('<path class="mv-flash" d="M34 5L13 36h15l-4 23 22-33H31z"/><path class="mv-air" d="M48 18h12M50 30h10M48 42h12"/>') }
  ];
  const cards = $('#cards');
  cards.innerHTML = servicos.map(s => `
    <article class="part reveal${s.top ? ' part--top' : ''}">
      ${s.top ? '<span class="tape">Mais pedido</span>' : ''}
      <div class="part__ico">${s.i}</div>
      <h3>${s.t}</h3>
      <p>${s.d}</p>
      <div class="part__meter" aria-hidden="true">${s.m}<i></i></div>
    </article>`).join('');

  /* ---------- Diferenciais: luzes do painel ---------- */
  const difs = [
    { t: 'Experiência', d: 'O técnico e sócio trabalha com ar-condicionado de caminhão há mais de 10 anos.', c: '#6fa0ff',
      i: '<path d="M41 7a13 13 0 0 0-12 17.5L9 44.5l10 10 20-20A13 13 0 0 0 56 22.5l-8 8-9-2-2-9 8-8z"/>' },
    { t: 'Preço justo', d: 'Orçamento claro pelo WhatsApp, para você saber o que vai ser feito.', c: '#4fd18b',
      i: '<path d="M8 30L30 8h24v24L32 54z"/><circle cx="44" cy="18" r="4"/>' },
    { t: 'Peças de qualidade', d: 'Peças de boa procedência, para o conserto durar e o ar continuar gelando.', c: '#f2b134',
      i: '<circle cx="32" cy="32" r="9"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.6 5.6M44.8 44.8l5.6 5.6M13.6 50.4l5.6-5.6M44.8 19.2l5.6-5.6"/>' },
    { t: 'Equipe especializada', d: 'Profissionais que entendem de ar de caminhão cuidando do seu.', c: '#6fa0ff',
      i: '<circle cx="24" cy="20" r="8"/><path d="M8 52c0-10 7-16 16-16s16 6 16 16"/><circle cx="44" cy="22" r="6"/><path d="M42 36c9 0 14 6 14 14"/>' },
    { t: 'Atendimento', d: 'Conversa direta, sem enrolação, do primeiro contato à entrega.', c: '#4fd18b',
      i: '<path d="M8 12h48v30H28L16 54V42H8z"/><path d="M18 24h28M18 32h18"/>' }
  ];
  const lights = $('#lights');
  lights.innerHTML = difs.map(x => `
    <li class="light" style="--c:${x.c}">
      <span class="light__lamp" aria-hidden="true">${ic(x.i)}</span>
      <h3>${x.t}</h3>
      <p>${x.d}</p>
    </li>`).join('');
  // "checagem de painel": as luzes acendem uma a uma quando a seção aparece
  new IntersectionObserver((es, o) => es.forEach(en => {
    if (!en.isIntersecting) return;
    $$('.light', lights).forEach((l, i) => setTimeout(() => l.classList.add('lit'), reduce ? 0 : 180 * i));
    o.disconnect();
  }), { threshold: .35 }).observe(lights);

  /* ---------- Galeria (fotos reais da França) com visualizador ---------- */
  const fotos = [
    { s: 'fachada-2', c: 'Fachada da França Ar Condicionado', k: 'g-big' },
    { s: 'oficina', c: 'Caminhões em atendimento na oficina', k: 'g-tall' },
    { s: 'mural', c: 'Mural “Ame a vida”, de @RafaMarques.art', k: 'g-tall' },
    { s: 'fachada-3', c: 'Fachada e área coberta' },
    { s: 'fachada-1', c: 'Área de atendimento coberta' },
    { s: 'fachada-4', c: 'Fachada ao lado do mural' },
    { s: 'fachada-5', c: 'Entrada para clientes' }
  ];
  const gal = $('#gal');
  gal.innerHTML = fotos.map((f, i) => `<button type="button" class="reveal ${f.k || ''}" data-i="${i}" data-cap="${f.c}" aria-label="Ampliar foto: ${f.c}"><img src="assets/img/foto-${f.s}-p.webp" alt="${f.c}" loading="lazy" decoding="async" width="600" height="800"></button>`).join('');
  const lb = $('#lb'), lbImg = $('#lbImg'), lbFig = $('#lbFig');
  let li = 0, lastFocus = null, sx = null, moved = false;
  const lbShow = i => {
    li = (i + fotos.length) % fotos.length;
    lbFig.classList.remove('zoom');
    lbImg.src = `assets/img/foto-${fotos[li].s}.webp`; lbImg.alt = fotos[li].c;
    $('#lbCap').textContent = fotos[li].c;
    $('#lbCount').textContent = `${li + 1} / ${fotos.length}`;
  };
  const lbOpen = i => {
    lastFocus = document.activeElement; lbShow(i);
    lb.hidden = false; requestAnimationFrame(() => lb.classList.add('show'));
    lockScroll(true); $('#lbClose').focus({ preventScroll: true });
  };
  const lbClose = () => {
    lb.classList.remove('show'); lockScroll(false);
    setTimeout(() => { lb.hidden = true; }, reduce ? 0 : 250);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  gal.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) lbOpen(+b.dataset.i); });
  $('#lbClose').addEventListener('click', lbClose);
  $('#lbPrev').addEventListener('click', () => lbShow(li - 1));
  $('#lbNext').addEventListener('click', () => lbShow(li + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowRight') lbShow(li + 1);
    if (e.key === 'ArrowLeft') lbShow(li - 1);
    if (e.key === 'Tab') {
      const f = $$('button', lb); const a = f.indexOf(document.activeElement);
      e.preventDefault(); f[(a + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  const setOrigin = e => {
    const r = lbImg.getBoundingClientRect();
    lbImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  };
  lbImg.addEventListener('click', e => { if (moved) return; setOrigin(e); lbFig.classList.toggle('zoom'); });
  lbImg.addEventListener('pointermove', e => { if (lbFig.classList.contains('zoom')) setOrigin(e); });
  lbFig.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; });
  lbFig.addEventListener('pointerup', e => {
    if (sx === null || lbFig.classList.contains('zoom')) { sx = null; return; }
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) { moved = true; lbShow(li + (dx < 0 ? 1 : -1)); setTimeout(() => { moved = false; }, 50); }
  });

  /* ---------- Painel do topo: velocímetro, A/C e velocidade da estrada ---------- */
  const ticks = $('#ticks');
  let tk = '';
  for (let v = 0; v <= 120; v += 10) {
    const a = (150 + v * 2) * Math.PI / 180, big = v % 20 === 0;
    const r1 = big ? 62 : 67, r2 = 74;
    tk += `<line x1="${100 + Math.cos(a) * r1}" y1="${100 + Math.sin(a) * r1}" x2="${100 + Math.cos(a) * r2}" y2="${100 + Math.sin(a) * r2}" stroke="${v >= 90 ? '#D62828' : '#aab2bd'}" stroke-width="${big ? 3 : 1.5}"/>`;
    if (big) tk += `<text x="${100 + Math.cos(a) * 50}" y="${104 + Math.sin(a) * 50}" text-anchor="middle" class="gauge__t">${v}</text>`;
  }
  ticks.innerHTML = tk;
  const needle = $('#needle'), hero = $('#inicio');
  const drive = window.francaDrive || (window.francaDrive = { kmh: 80, ac: false });
  const setSpeed = v => needle.style.setProperty('--deg', `${-120 + Math.max(0, Math.min(120, v)) * 2}deg`);
  setSpeed(reduce ? 80 : 0);
  const acBtn = $('#acBtn');
  acBtn.addEventListener('click', () => {
    const on = acBtn.getAttribute('aria-pressed') !== 'true';
    acBtn.setAttribute('aria-pressed', on);
    drive.ac = on;
    acBtn.setAttribute('aria-label', on ? 'Desligar o ar-condicionado' : 'Ligar o ar-condicionado');
  });
  // o ponteiro só roda com o topo na tela e a aba aberta (poupa bateria no celular)
  let heroOn = true, spRun = false;
  const spStart = () => { if (!reduce && !spRun && heroOn && !document.hidden) { spRun = true; lastT = performance.now(); lastY = scrollY; requestAnimationFrame(tickSpeed); } };
  new IntersectionObserver(([en]) => { heroOn = en.isIntersecting; spStart(); }).observe(hero);
  document.addEventListener('visibilitychange', spStart);
  // rolar a página acelera o caminhão; parado, ele segue a uns 80 km/h
  let speed = 0, lastY = scrollY, lastT = performance.now();
  const tickSpeed = t => {
    const dt = Math.max(16, t - lastT), dy = Math.abs(scrollY - lastY);
    lastT = t; lastY = scrollY;
    const target = 80 + Math.min(38, (dy / dt) * 22) + Math.sin(t / 900) * 2;
    speed += (target - speed) * 0.08;
    drive.kmh = speed;
    setSpeed(speed);
    if (heroOn && !document.hidden) requestAnimationFrame(tickSpeed); else spRun = false;
  };
  spStart();

  /* ---------- Formulário de orçamento → WhatsApp ---------- */
  const qServ = $('#qServ');
  qServ.innerHTML = ['Ainda não sei; quero um diagnóstico', ...servicos.map(s => s.t)].map(t => `<option>${t}</option>`).join('');
  const form = $('#quote'), send = $('#qSend');
  const buildMsg = () => {
    const v = id => $(id).value.trim();
    const uniEl = $('input[name="unidade"]:checked', form), uni = uniEl ? uniEl.value : '';
    const lines = ['Olá! Vim pelo site e quero um orçamento.'];
    if (v('#qNome')) lines.push(`Nome: ${v('#qNome')}`);
    if (v('#qCam')) lines.push(`Caminhão: ${v('#qCam')}`);
    lines.push(`Serviço: ${qServ.value}`);
    if (uni) lines.push(`Unidade: ${uni}`);
    if (v('#qMsg')) lines.push(`O que o ar está fazendo: ${v('#qMsg')}`);
    send.href = WA + encodeURIComponent(lines.join('\n'));
  };
  form.addEventListener('input', buildMsg);
  form.addEventListener('change', buildMsg);
  form.addEventListener('submit', e => { e.preventDefault(); buildMsg(); send.click(); });
  buildMsg();

  /* ---------- Toque: os cards de serviço animam ao aparecer ---------- */
  if (matchMedia('(hover: none), (pointer: coarse)').matches && !reduce) {
    const liveObs = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle('live', en.isIntersecting)), { threshold: .6 });
    $$('.part').forEach(p => liveObs.observe(p));
  }

  /* ---------- Entrada ao rolar ---------- */
  const revealObs = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const sib = el.parentElement ? $$(':scope > .reveal', el.parentElement).indexOf(el) : 0;
    el.style.transitionDelay = `${Math.min(Math.max(sib, 0), 6) * 80}ms`;
    el.classList.add('in');
    revealObs.unobserve(el);
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  const reveals = $$('.reveal');
  reveals.forEach(el => reduce ? el.classList.add('in') : revealObs.observe(el));
  // Safari no iPhone às vezes não avisa o observador na rolagem rápida: revela o que já entrou ou passou da tela
  const sweep = () => reveals.forEach(el => { if (!el.classList.contains('in') && el.getBoundingClientRect().top < innerHeight * .95) el.classList.add('in'); });
  let swk = false;
  const onSw = () => { if (swk) return; swk = true; requestAnimationFrame(() => { sweep(); swk = false; }); };
  addEventListener('scroll', onSw, { passive: true });
  addEventListener('touchmove', onSw, { passive: true });
  addEventListener('load', sweep);
  const iv = setInterval(() => { sweep(); if (reveals.every(el => el.classList.contains('in'))) clearInterval(iv); }, 700);

  /* ---------- Contadores do painel ---------- */
  const countObs = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count;
    countObs.unobserve(el);
    if (reduce) return;
    const t0 = performance.now();
    const step = t => {
      const k = Math.min(1, (t - t0) / 1300);
      el.textContent = '+' + Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => countObs.observe(el));

  /* ---------- Menu, link ativo e progresso ---------- */
  const top = $('#topo'), burger = $('.top__burger'), menu = $('#menu');
  const closeMenu = () => { burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menu'); menu.classList.remove('open'); menuLock(false); };
  // fecha o menu se a tela crescer (girar o tablet, redimensionar a janela)
  matchMedia('(min-width: 1081px)').addEventListener ? matchMedia('(min-width: 1081px)').addEventListener('change', e => { if (e.matches) closeMenu(); }) : matchMedia('(min-width: 1081px)').addListener(e => { if (e.matches) closeMenu(); });
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    if (!open) return closeMenu();
    burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Fechar menu'); menu.classList.add('open');
    menuLock(true);
  });
  $$('a', menu).forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); burger.focus(); } });
  const links = $$('a[href^="#"]', menu);
  const secObs = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const s = $(a.getAttribute('href')); if (s) secObs.observe(s); });

  const fleet = $('.fleet'), fleetBg = $('.fleet__bg'), trip = $('#trip');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh;
    top.style.setProperty('--prog', max > 0 ? (y / max).toFixed(4) : 0);
    if (trip) {
      const tb = trip.getBoundingClientRect();
      trip.style.setProperty('--tp', Math.max(0, Math.min(1, (vh * .85 - tb.top) / (tb.height + vh * .3))).toFixed(3));
    }
    if (!reduce && fleet) {
      const b = fleet.getBoundingClientRect();
      if (b.bottom > 0 && b.top < vh) {
        const lim = b.height * .1;
        fleetBg.style.setProperty('--fy', `${Math.max(-lim, Math.min(lim, (b.top + b.height / 2 - vh / 2) * -.15))}px`);
      }
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  $('#ano').textContent = new Date().getFullYear();
}
