(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const fx = $('#fx');

/* ====== TEXTOS (no modificar) ====== */
const CARDS = [
 { t: "Hay momentos en que me quedo pensando en ti de la nada, en tu voz, en tu risa, en cómo me miras. No sé explicarlo bien, solo sé que contigo todo tiene más sentido.", m: 'drift', e: ['☁️', '✨', '☁️'], n: 7 },
 { t: "A veces me descubro sonriendo solo y siempre es por ti. Sin querer te metiste dentro de mi cabeza y ya no sé cómo sacarte, ni quiero.", m: 'rise', e: ['💙', '🤍', '💕'], n: 9 },
 { t: "No me salen las palabras exactas para decirte lo que siento, pero si pudieras escuchar lo que tengo aquí dentro, entenderías todo.", m: 'twinkle', e: ['✨'], n: 4 },
 { t: "odio la distancia, pero aunque no estes en el despertar, se que te puedo encontrar en cada canción, en cada amanecer, en cada sueño", m: 'fall', e: ['💤', '🌙'], n: 7 },
 { t: "Me gustas en las buenas, pero también en las malas, en los silencios donde no hace falta decir nada y en los momentos en que me haces reír.", m: 'twinkle', e: ['⭐', '✨', '🌙'], n: 12 },
 { t: "Ojalá pudieras ver lo que veo yo cuando te miro. Algo en ti me tranquiliza y me desordena al mismo tiempo, no sé cómo explicarlo.", m: 'twinkle', e: ['✨', '💎', '🤍'], n: 9 },
 { t: "No sé en qué momento pasaste de ser alguien tan especial a ser lo primero en lo que pienso al despertar. Solo sé que me alegra que haya pasado.", m: 'drift', e: ['☁️', '☁️', '✨'], n: 6 },
 { t: "Hay canciones que ahora suenan diferente porque me recuerdan a ti. Ya no puedo escucharlas sin pensarte.", m: 'rise', e: ['🎵', '🎶', '✨'], n: 9 },
 { t: "Hay veces que te extraño tanto que tengo que cerrar los ojos para tenerte, no es suficiente. No quiero tener que soñarte, quiero verte, te necesito aquí, conmigo", m: 'drift', e: ['🫧', '🐚'], n: 5 },
 { t: "Dos meses pueden parecer poco, pero contigo cada día ha valido más que mucho tiempo con cualquier otra persona.", m: 'twinkle', e: ['⭐', '💙', '🎉', '✨'], n: 14 }
];
const INTER = {
 1: "Pero todavía hay algo más que quiero contarte...",
 3: "¿Sabes qué es lo que más me gusta de ti?",
 5: "Y si pudiera volver a vivir algunos momentos, volvería a elegirlos contigo.",
 7: "Espera, que todavía me quedan muchas cosas por decirte..."
};
const LETTER = [
 "Para mi Sarelly, mi hermosa, linda, preciosa, mi novia, mi polola, mi morenita, mi amor",
 "Hoy cumplimos 2 meses desde que empezamos esta pequeña aventura juntos, miamorr, y quería escribirte algo muy especial para celebrarlo.",
 "Me pongo a pensar en todo lo que hemos compartido en este tiempo y se me viene a la mente el día que fuimos a la playa, o cuando comimos con mi familia. Me hace tan feliz ver cómo mis papás te quieren muchísimo, la verdad es que te adoran y es imposible no hacerlo, porque eres una persona maravillosa e increíble.",
 "En estos sesenta días me he dado cuenta de lo increíble que es tenerte a mi lado. Disfruto cada momento contigo, cada risa y cada detalle. Quiero que sepas que yo te amo muchísimo más de lo que te imaginas, de verdad que sí, mi corazao de melon. Eres el amor de mi vida y me encanta todo de ti.",
 "Sé que el próximo mes no lo vamos a poder pasar juntos físicamente, y me da nostalgia pensar en eso, pero quiero que tengas clarísimo que, aunque estemos lejos por unos días, siempre te voy a llevar conmigo y te tendré en mi corazón, estés donde estés.",
 "Gracias por dejarme ser parte de tu vida y por regalarme tanta felicidad. Vamos por muchísimos meses más de amor, de momentos bonitos y de seguir construyendo esto juntos.",
 "Feliz segundo mes, mi polola hermosa. Te amo con todo mi ser.",
 "P.D.: Te dejo esta carta para que la leas cada vez que me extrañes el próximo mes y recuerdes lo mucho que te amo",
 "Con MUCHISISISISISISISISISIMO amor,",
 "Tu pololo y novio"
];
/* Descripciones opcionales de las fotos: CAPT = {1:'Nuestro día en la playa', 2:'...'} */
const CAPT = {1:'Viendo al amor de mi vida arreglandose para ir a trabajar',2:'Durmiendo juntoss',3:'Las primeras flores que te regalé',4:'La foto que mas me gusta',5:'Lo feliz que soy contigo no tiene limites',6:'Una de nuestras primeras fotos',7:'Comiendo sushi juntos',8:'Cuando haciamos videollamada',9:'Me hace muy feliz que me hace verte aún feliz',10:'Playita con el amor de mi vida'};

/* ====== EFECTOS ====== */
function burst(x, y, chars = ['💙', '✨', '🤍'], n = 14) {
  if (RM) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.className = 'p'; s.textContent = chars[i % chars.length];
    s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.fontSize = rnd(12, 24) + 'px';
    fx.appendChild(s);
    const a = rnd(0, 6.28), d = rnd(50, 150);
    s.animate([
      { transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d - 40}px)) scale(1.1) rotate(${rnd(-90, 90)}deg)`, opacity: 0 }
    ], { duration: rnd(900, 1600), easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => s.remove();
  }
}
let amb = null;
function stopAmb() { clearInterval(amb); }
function ambient(chars, ms = 1000) {
  stopAmb(); if (RM) return;
  amb = setInterval(() => {
    if (fx.children.length > 16) return;
    const s = document.createElement('span');
    s.className = 'amb'; s.textContent = chars[Math.random() * chars.length | 0];
    s.style.left = rnd(2, 96) + 'vw'; s.style.fontSize = rnd(14, 26) + 'px';
    fx.appendChild(s);
    s.animate([
      { transform: 'translateY(0) rotate(0)', opacity: 0 },
      { opacity: .8, offset: .15 },
      { transform: `translateY(-105vh) translateX(${rnd(-40, 40)}px) rotate(${rnd(-40, 40)}deg)`, opacity: 0 }
    ], { duration: rnd(7000, 12000), easing: 'linear' }).onfinish = () => s.remove();
  }, ms);
}
document.addEventListener('click', e => {
  if (e.target.closest('input,iframe,#lb,#music')) return;
  burst(e.clientX, e.clientY, ['✨', '💙'], 4);
});

/* ====== PANTALLAS ====== */
let cur = 'lock';
const hooks = {};
function go(id) {
  $('#' + cur).classList.remove('active');
  cur = id;
  const el = $('#' + id);
  el.classList.add('active'); el.scrollTop = 0;
  stopAmb();
  if (hooks[id]) hooks[id]();
}

/* ====== CANDADO ====== */
const pw = $('#pw'), msg = $('#lockmsg'), pad = $('#padlock');
const WRONG = ['Mmm, esa no es… inténtalo otra vez, amor 💙', 'Casi, casi… piensa en nosotros 🤍', 'Esa fecha no abre el candado, pero tú puedes 💫', 'Empieza por el día y luego el mes, mi amor 💕'];
pw.addEventListener('input', () => {
  const d = pw.value.replace(/\D/g, '').slice(0, 4);
  pw.value = d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d;
});
$('#lockform').addEventListener('submit', async e => {
  e.preventDefault();
  if (pad.classList.contains('open')) return;
  if (pw.value.replace(/\D/g, '') === '1610') {
    pw.blur(); pad.classList.add('open'); msg.textContent = 'Se abrió… 💙';
    const r = pad.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, ['💙', '✨', '🤍', '⭐'], 32);
    $('#lock').classList.add('unlocking');
    await sleep(1700);
    go('welcome');
  } else {
    msg.textContent = WRONG[Math.random() * WRONG.length | 0];
    pad.classList.remove('shake'); void pad.getBoundingClientRect(); pad.classList.add('shake');
  }
});
hooks.welcome = () => ambient(['💙', '✨', '☁️'], 1100);
$('#start').onclick = () => go('cards');

/* ====== CARTAS ====== */
const deck = $('#deck'), prev = $('#prev'), next = $('#next'), inter = $('#inter');
let idx = 0, busy = false;
const seen = new Set();

async function typeInto(el, text) {
  el.classList.add('typing');
  for (let j = 1; j <= text.length && el.isConnected; j++) { el.textContent = text.slice(0, j); await sleep(34); }
  el.textContent = text; el.classList.remove('typing');
}
function mk(i) {
  const c = CARDS[i], el = document.createElement('article');
  el.className = `card c${i + 1} closed`;
  el.innerHTML = '<div class="seal"><span>💌</span><small>Toca para abrir</small></div><p class="txt"></p>';
  const tx = el.querySelector('.txt');
  tx.setAttribute('aria-label', c.t);
  if (i === 2 && !RM) { el.insertAdjacentHTML('afterbegin', '<div class="env">✉️</div>'); } else tx.textContent = c.t;
  if (i === 2 && RM) el.insertAdjacentHTML('afterbegin', '<div class="env">✉️</div>');
  if (i === 5) el.insertAdjacentHTML('afterbegin', '<div class="shine"></div>');
  if (i === 6) el.insertAdjacentHTML('afterbegin', '<div class="sun"></div>');
  if (i === 8) el.insertAdjacentHTML('afterbegin', '<div class="wave"></div><div class="wave w2"></div>');
  for (let k = 0; k < c.n; k++) {
    const s = document.createElement('span');
    s.className = 'dc ' + c.m; s.textContent = c.e[k % c.e.length];
    s.style.left = rnd(3, 90) + '%';
    s.style.top = (c.m === 'rise' ? rnd(55, 90) : c.m === 'fall' ? 0 : rnd(4, 90)) + '%';
    s.style.fontSize = rnd(16, 30) + 'px';
    s.style.animationDelay = rnd(0, 5) + 's';
    s.style.setProperty('--dx', rnd(-18, 18) + 'px');
    el.appendChild(s);
  }
  if (i === 3) for (let k = 0; k < 5; k++) {
    const f = document.createElement('span');
    f.className = 'dc grow'; f.textContent = ['🌷', '🌸', '🌼'][k % 3];
    f.style.left = (8 + k * 19) + '%'; f.style.top = rnd(80, 88) + '%'; f.style.fontSize = rnd(28, 40) + 'px';
    f.style.animationDelay = (k * .3) + 's,' + (2.6 + k * .3) + 's';
    el.appendChild(f);
  }
  return el;
}
function setOpen(el, i, open) {
  el.classList.toggle('closed', !open);
  if (open && i === 2 && !RM && !el._typed) { el._typed = true; typeInto(el.querySelector('.txt'), CARDS[2].t); }
}
function hud() {
  $('#count').textContent = String(idx + 1).padStart(2, '0') + '/10';
  $('#bar').style.width = (idx + 1) * 10 + '%';
  prev.disabled = idx === 0;
  next.textContent = idx === CARDS.length - 1 ? 'Ver recuerdos ›' : 'Siguiente ›';
}
async function show(n, dir) {
  busy = true;
  const old = deck.querySelector('.card'), el = mk(n);
  deck.appendChild(el);
  if (old) {
    if (RM) old.remove();
    else old.animate([{ transform: 'none', opacity: 1, filter: 'blur(0)' }, { transform: `translateX(${-dir * 70}%) rotate(${-dir * 8}deg)`, opacity: 0, filter: 'blur(8px)' }], { duration: 450, easing: 'ease-in', fill: 'forwards' }).onfinish = () => old.remove();
  }
  if (!RM) el.animate([{ transform: `translateX(${dir * 60}%) rotate(${dir * 6}deg)`, opacity: 0, filter: 'blur(8px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
  idx = n; hud();
  await sleep(RM ? 0 : 520);
  busy = false;
  setTimeout(() => { if (el.isConnected && idx === n) setOpen(el, n, true); }, 250);
}
function interlude(text) {
  $('#intertxt').textContent = text;
  inter.classList.add('on');
  return new Promise(res => {
    const done = () => { clearTimeout(t); inter.removeEventListener('click', done); inter.classList.remove('on'); setTimeout(res, 600); };
    const t = setTimeout(done, 3200);
    inter.addEventListener('click', done);
  });
}
async function step(d) {
  if (busy) return;
  const n = idx + d;
  if (n < 0) return;
  if (d > 0 && INTER[idx] && !seen.has(idx) && n < CARDS.length) {
    busy = true; seen.add(idx); await interlude(INTER[idx]); busy = false;
  }
  if (n >= CARDS.length) { go('gallery'); return; }
  show(n, d);
}
hooks.cards = () => { if (!deck.querySelector('.card')) show(0, 1); };
prev.onclick = () => step(-1);
next.onclick = () => step(1);
document.addEventListener('keydown', e => {
  if (cur !== 'cards') return;
  if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
});
let sx = 0, dx = 0, drag = false, moved = false;
const topCard = () => deck.querySelector('.card:last-child');
function release() {
  const c = topCard();
  if (c) { c.style.transition = 'transform .3s'; c.style.transform = ''; }
}
deck.addEventListener('pointerdown', e => { sx = e.clientX; dx = 0; drag = true; moved = false; try { deck.setPointerCapture(e.pointerId); } catch (_) {} });
deck.addEventListener('pointermove', e => {
  if (!drag) return;
  dx = e.clientX - sx;
  if (Math.abs(dx) > 8) moved = true;
  const c = topCard();
  if (c && moved && !busy) { c.style.transition = 'none'; c.style.transform = `translateX(${dx}px) rotate(${dx / 25}deg)`; }
});
deck.addEventListener('pointerup', () => {
  if (!drag) return;
  drag = false; release();
  const c = topCard();
  if (moved && Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
  else if (!moved && c && !busy) setOpen(c, idx, c.classList.contains('closed'));
});
deck.addEventListener('pointercancel', () => { drag = false; release(); });

/* ====== GALERÍA ====== */
const ROT = [-4, 3, -2, 4, -3, 2, -5, 3, -1, 4];
let photos = [], built = false, lbi = 0;
async function buildGallery() {
  const res = await Promise.all(Array.from({ length: 10 }, (_, i) => new Promise(r => {
    const im = new Image(); im.onload = () => r(im.src); im.onerror = () => r(null); im.src = `assets/fotos/foto${i + 1}.jpg`;
  })));
  photos = res.map((src, i) => src && { src, n: i + 1, cap: CAPT[i + 1] || '' }).filter(Boolean);
  const box = $('#polas'); box.innerHTML = '';
  if (!photos.length) {
    $('#nophotos').hidden = false;
    for (let k = 0; k < 4; k++) box.insertAdjacentHTML('beforeend', `<figure class="pola" style="--r:${ROT[k]}deg;--i:${k};cursor:default"><div class="ph">💙</div><figcaption></figcaption></figure>`);
    return;
  }
  photos.forEach((p, k) => {
    const f = document.createElement('figure');
    f.className = 'pola'; f.style.setProperty('--r', ROT[k % 10] + 'deg'); f.style.setProperty('--i', k);
    const im = document.createElement('img'); im.src = p.src; im.alt = p.cap || `Recuerdo ${p.n}`; im.decoding = 'async';
    const cp = document.createElement('figcaption'); cp.textContent = p.cap;
    f.append(im, cp); f.onclick = () => openLB(k); box.appendChild(f);
  });
}
hooks.gallery = async () => { if (!built) { built = true; await buildGallery(); } ambient(['💙', '🤍'], 2200); };
$('#reread').onclick = () => go('cards');
$('#toletter').onclick = () => go('letter');
const lb = $('#lb');
function setLB(k) { lbi = (k + photos.length) % photos.length; const p = photos[lbi]; $('#lbimg').src = p.src; $('#lbimg').alt = p.cap || `Recuerdo ${p.n}`; $('#lbcap').textContent = p.cap; }
function openLB(k) { setLB(k); lb.hidden = false; }
$('#lbclose').onclick = () => { lb.hidden = true; };
$('#lbprev').onclick = () => setLB(lbi - 1);
$('#lbnext').onclick = () => setLB(lbi + 1);
lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'ArrowLeft') setLB(lbi - 1); else if (e.key === 'ArrowRight') setLB(lbi + 1); else if (e.key === 'Escape') lb.hidden = true;
});
let tx0 = 0;
lb.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx0; if (Math.abs(d) > 50) setLB(lbi + (d < 0 ? 1 : -1)); }, { passive: true });

/* ====== CARTA FINAL ====== */
let skip = false, wrote = false;
$('#skip').onclick = () => { skip = true; };
hooks.letter = async () => {
  ambient(['💙', '✨'], 2000);
  if (wrote) return; wrote = true;
  const paper = $('#paper'), scr = $('#letter');
  for (let k = 0; k < LETTER.length; k++) {
    const t = LETTER[k], p = document.createElement('p');
    p.className = k === 0 ? 'to' : k >= LETTER.length - 2 ? 'sign' : '';
    paper.appendChild(p);
    if (skip || RM) p.textContent = t;
    else {
      p.classList.add('typing');
      for (let j = 1; j <= t.length && !skip; j++) { p.textContent = t.slice(0, j); if (j % 3 === 0) scr.scrollTop = scr.scrollHeight; await sleep(26); }
      p.textContent = t; p.classList.remove('typing');
      if (!skip) await sleep(450);
    }
    scr.scrollTop = scr.scrollHeight;
  }
  $('#skip').hidden = true; $('#toask').hidden = false;
  scr.scrollTop = scr.scrollHeight;
};
$('#toask').onclick = () => go('ask');

/* ====== PREGUNTA Y FINAL ====== */
hooks.ask = () => ambient(['💙', '✨', '🤍'], 900);
$$('.yes').forEach(b => b.addEventListener('click', async () => {
  if (b.dataset.done) return;
  $$('.yes').forEach(x => { x.dataset.done = 1; });
  const r = b.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, ['💙', '✨', '🤍', '⭐', '💕'], 36);
  await sleep(700); burst(innerWidth / 2, innerHeight / 3, ['💙', '🎉', '✨'], 30);
  await sleep(1500);
  go('final');
}));
hooks.final = () => {
  const st = $('#stars');
  if (!st.children.length) for (let i = 0; i < 36; i++) {
    const s = document.createElement('span'); s.className = 'star'; s.textContent = i % 3 ? '✦' : '⭐';
    s.style.left = rnd(2, 96) + '%'; s.style.top = rnd(2, 96) + '%'; s.style.fontSize = rnd(8, 18) + 'px'; s.style.animationDelay = rnd(0, 3) + 's';
    st.appendChild(s);
  }
  ambient(['💙', '🤍', '✨', '🌸'], 700);
};

/* ====== MÚSICA ====== */
const fab = $('#fab'), panel = $('#music');
let loaded = false;
fab.onclick = () => {
  const open = panel.classList.toggle('on');
  fab.setAttribute('aria-expanded', open);
  if (open && !loaded) {
    loaded = true;
    const f = document.createElement('iframe');
    f.src = 'https://open.spotify.com/embed/playlist/0xQvAduhoblNNWsOF5S1D5?utm_source=generator';
    f.height = 152; f.title = 'Nuestra playlist de Spotify'; f.loading = 'lazy';
    f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    $('#embed').appendChild(f);
  }
};
})();
