(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const fx = $('#fx');

/* ====== MEMORIA LOCAL ====== */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} },
  del(k) { try { localStorage.removeItem(k); } catch (_) {} }
};

/* ====== MÚSICA DE FONDO ====== */
const bgm = $('#bgm');
let bgmPrimed = false;

// iOS solo deja sonar el audio si lo "despertó" un toque. Con el primer toque
// en la pantalla (por ejemplo al tocar el campo de la fecha) lo dejamos listo.
addEventListener('pointerdown', () => {
  if (bgmPrimed) return;
  bgmPrimed = true;
  bgm.muted = true;
  bgm.play().then(() => { bgm.pause(); bgm.currentTime = 0; bgm.muted = false; })
            .catch(() => { bgm.muted = false; });
}, { once: true });

let gain;
function playMusic() {
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = new AC();
  gain = ctx.createGain();
  gain.gain.value = 0;
  ctx.createMediaElementSource(bgm).connect(gain).connect(ctx.destination);
  ctx.resume();
  bgm.muted = false;
  bgm.play().catch(() => {});
  gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 3); // sube a 0.1 en 3 s
}

// Pausa si cambia de app y sigue al volver
let wasPlaying = [];
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    wasPlaying = [bgm, song, song3].filter(a => !a.paused);
    wasPlaying.forEach(a => a.pause());
  } else {
    wasPlaying.forEach(a => a.play().catch(() => {}));
    wasPlaying = [];
  }
});

/* ====== MÚSICA DEL LOVE WRAPPED ====== */
const song = $('#song');

const song3 = $('#song3');
song.volume = .1;    // 0 a 1 (funciona en computador y Android)
song3.volume = .1;

function enterWrapped() {
  bgm.pause();       // la música 1 no vuelve a sonar
  song3.pause();     // por si ella regresa al Wrapped desde la galería
}
function leaveWrapped() {
  song.pause(); song.currentTime = 0;
  song3.play().catch(() => {});   // al salir empieza la música 3
}
function toggleSong() {
  if (song.paused) song.play().catch(() => {});
  else song.pause();
}
function syncSongBtn() {
  document.querySelectorAll('.wrapped-play').forEach(b => {
    b.textContent = song.paused ? '▶ Escuchar nuestra canción' : '❚❚ Pausar nuestra canción';
  });
}
song.addEventListener('play', syncSongBtn);
song.addEventListener('pause', syncSongBtn);
song.addEventListener('ended', syncSongBtn);
$('#playlist').addEventListener('click', () => { bgm.pause(); song.pause(); song3.pause(); });


/* ====== TEXTOS (no modificar) ====== */

const CARDS = [
  {
    t: "Me encanta que aparezcas en mis pensamientos. Estoy haciendo cualquier cosa y de repénte recuerdo tus cara, tu voz o esa manera tan tuya de mirarme, me tienes sonriendo como tontito enamorado.",
    m: 'drift',
    e: ['💙', '💘', '🌹'],
    n: 7
  },
  {
    t: "Me gustas muchísimo, Sarelly. Me gusta tu carita, tu forma de hablar, tus gestos, tus mañas y hasta esas cositas pequeñas que quizás tú ni notas. No cambiaría lo que eres por nada.",
    m: 'rise',
    e: ['❤️', '💕', '✨'],
    n: 9
  },
  {
    t: "Hay algo que me pasa cuando te tengo cerquita, quiero abrazarte un ratito más, llenarte la carita de besos y quedarme contigo para siempre, no quiero estar en ningún otro lugar. Contigo me siento como un niño feliz.",
    m: 'twinkle',
    e: [ '💞', '🫂','😘'],
    n: 9
  },
  {
    t: "Y sí, odio cuando toca despedirnos. Siempre me quedo con ganas de otro abrazo, otro beso y cinco minutitos más contigo. Si por mí fuera, alargaría cada momento a tu lado.",
    m: 'fall',
    e: ['🩵', '💧','💙'],
    n: 7
  },
  {
    t: "No quiero solamente tus días bonitos. También quiero acompañarte cuando estés cansada, escucharte cuando algo te preocupe y hacerte reír cuando el día no salga como esperabas. Quiero estar para ti de verdad, para toda la vida.",
    m: 'twinkle',
    e: ['⭐', '❤️', '✨'],
    n: 12
  },
  {
    t: "Ojalá pudieras verte con mis ojos aunque fuera por un segundo. Entenderías por qué me encantas tanto, por qué me quedo mirándote y por qué a veces no me salen las palabras cuando estás frente a mí.",
    m: 'twinkle',
    e: ['✨', '🙈', '🤍'],
    n: 12
  },
  {
    t: "Me encanta recordar nuestro días, en tus ensayos, en el parque, en la playa, cuando compartimos con mi familia y con tu familia y todas esas pequeñas aventuras que ya son parte de nosotros. No son solamente recuerdos, son momentos que quiero guardar para siempre.",
    m: 'drift',
    e: ['💙', '❤️‍🔥', '💞'],
    n: 12
  },
  {
    t: "Ahora hay canciones que tienen tu nombre aunque no lo digan. Suenan y pienso en ti, en nosotros, en tus abrazos y en lo bonito que sería tenerte al lado para escucharlas juntitos.",
    m: 'rise',
    e: ['🎵', '🎶', '❤️'],
    n: 12
  },
  {
    t: "Sé que a veces la distancia se va a meter en medio y que voy a extrañarte muchísimo. Pero ni un kilómetro cambia lo que siento. Voy a seguir eligiéndote incluso en los días en que lo único que quiera sea abrazarte.",
    m: 'drift',
    e: ['💝', '🤍', '🩵'],
    n: 12
  },
  {
    t: "Estos dos meses son apenas el comienzo. Quiero más citas, más fotos, más viajes, más besos inesperados, más noches hablando y más momentos en los que nos miremos y sepamos lo felices que somos juntos.",
    m: 'twinkle',
    e: ['⭐', '❤️', '🎉', '✨'],
    n: 18
  }
];


const INTER = {
  1: "Y eso que todavía no te he contado cuánto me encanta tenerte entre mis brazos…",
  3: "Si estuvieras aquí, ahora mismo te daría un beso larguito. Así, sin más.",
  5: "No quiero que seas solamente parte de mis recuerdos. Quiero que seas parte de todos mis planes.",
  7: "Aunque a veces no encuentre las palabras, nunca dudes de todo lo que te amo."
};


const LETTER = [
  "Para mi Sarelly, mi hermosa, linda, preciosa, mi novia, mi polola, mi morenita, mi amor:",
  "Hoy cumplimos dos meses, miamorr. Y aunque quizás para otras personas sea poquito tiempo, para mí han sido dos meses llenitos de momentos que quiero guardar conmigo por muchísimo tiempo. No quería dejar pasar este día sin recordarte lo importante que eres para mí.",
  "Me pongo a pensar en todo lo que hemos vivido y se me vienen tantos recuerdos, nuestras salidas, las comidas juntos y hasta esos ratitos simples en los que no hacemos nada extraordinario, pero estoy contigo y eso ya hace que el día sea especial. Me hace demasiado feliz ver cómo mis papás te quieren, te has ganado un espacio muy bonito en mi familia y, sobre todo, en mi corazón",
  "Me encantas, Sarelly. Me encanta tu sonrisa, tu mirada, tu voz, tu forma de ser y esa manera que tienes de hacer que te extrañe incluso poquito después de despedirnos. Me encanta tenerte cerca, abrazarte, besarte y sentirte conmigo. A veces quisiera detener el tiempo cuando estamos juntitos, quedarme un poquito más en tus brazos y darte todos los besitos que me guardé mientras no estabas. No sé si te lo digo lo suficiente, pero me vuelves loco de amor",
  "Quiero que sepas que no estoy aquí solamente para los momentos fáciles. Quiero acompañarte, cuidarte, escucharte, celebrar tus logros y abrazarte fuerte cuando algo no salga bien. Quiero conocer cada versión de ti y seguir enamorándome de todas ellas. No espero que seamos perfectos, quiero que sigamos eligiéndonos, hablándonos con cariño y construyendo algo bonito entre los dos",
  "Sé que el próximo mes no vamos a poder estar juntitos físicamente como nos gustaría, y no te voy a mentir, me da mucha nostalgia pensarlo. Voy a extrañar tus besos, tus abrazos y esas pequeñas cosas que solamente pasan cuando estamos juntos. Pero quiero que tengas clarísimo algo, la distancia no va a hacer que te quiera menos. Voy a seguir pensando en ti, guardándote canciones, contándote mis días y esperando con unas ganas enormes el momento de volver a verte",
  "Gracias por dejarme entrar en tu vida, por quererme, por hacerme reír y por regalarme estos dos meses tan nuestros. Todavía nos quedan muchísimas cosas por vivir, más salidas, más fotitos, más citas, más aventuras, más besos y muchísimos recuerdos que todavía ni imaginamos. Yo quiero vivirlos contigo, mi amor, quiero que sepas que voy a seguir eligiéndote todos los días, incluso en los momentos difíciles. Te amo con todo mi corazón.",
  "Feliz segundo mes, mi polola hermosa. Te amo con todo mi ser, mi corazao de melón. Y si pudiera volver al 19 de julio, te volvería a encontrar, porque entre tantas personas, te volveria a elegir a ti, una y mil veces.",
  "Con MUCHISISISISISISISISISIMO amor,",
  "Tu sopaipilla, que está loquito por ti."
];

/* Descripciones opcionales de las fotos: CAPT = {1:'Nuestro día en la playa', 2:'...'} */
const CAPT = {1:'Viendo al amor de mi vida arreglandose para ir a trabajar',2:'Durmiendo juntoss',3:'Las primeras flores que te regalé',4:'La foto que mas me gusta',5:'Lo feliz que soy contigo no tiene limites',6:'Una de nuestras primeras fotos',7:'Comiendo sushi juntos',8:'Cuando haciamos videollamada',9:'Me hace muy feliz verte feliz y siendo tu misma',10:'Playita con el amor de mi vida'};

/* ====== EFECTOS ====== */
function burst(x, y, chars = ['💙', '❤️‍🔥', '💞'], n = 14) {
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
  if (e.target.closest('input,iframe,#lb,#music,#secretHeart')) return;
  burst(e.clientX, e.clientY, ['✨', '💙', '❤️‍🔥'], 4);
});

/* ====== PANTALLAS ====== */
let cur = 'lock';
const hooks = {};
function go(id) {
  if (cur === 'wrapped' && id !== 'wrapped') leaveWrapped();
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
  const fecha = pw.value.replace(/\D/g, '');
  if (fecha === '1907' || fecha === '1610') {
    pw.blur(); pad.classList.add('open'); playMusic(); store.set('sm_unlocked', '1'); msg.textContent = 'Se abrió… 💙';
    const r = pad.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, ['💙', '❤️‍🔥', '💞', '⭐'], 32);
    $('#lock').classList.add('unlocking');
    await sleep(1700);
    go('welcome');
  } else {
    msg.textContent = WRONG[Math.random() * WRONG.length | 0];
    pad.classList.remove('shake'); void pad.getBoundingClientRect(); pad.classList.add('shake');
  }
});
hooks.welcome = () => ambient(['💙', '✨', '☁️'], 1100);
if (location.search.includes('reset')) store.del('sm_unlocked');
if (store.get('sm_unlocked') === '1') go('welcome');
$('#start').onclick = () => { if (bgm.paused) playMusic(); go('cards'); };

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
  el.innerHTML = '<div class="seal"><span>💌</span></div><p class="txt"></p>';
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
hooks.gallery = async () => { if (!built) { built = true; await buildGallery(); } ambient(['💙', '❤️', '🌹', '✨'], 2200); };
$('#reread').onclick = () => go('cards');
$('#toletter').onclick = () => go('wrapped');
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


/* ==========================================
   OUR LOVE WRAPPED ❤️
========================================== */

const wrappedStage = $('#wrappedStage');
const wrappedProgress = $('#wrappedProgress');
const wrappedPrev = $('#wrappedPrev');
const wrappedNext = $('#wrappedNext');

let wrappedBuilt = false;
let wrappedIndex = 0;
let wrappedSlides = [];

function wrappedText(parent, tag, className, value) {
  const el = document.createElement(tag);

  if (className) el.className = className;

  el.textContent = value;
  parent.appendChild(el);

  return el;
}

function makeWrappedSlide(data) {
  const slide = document.createElement('article');

  slide.className = 'wrapped-slide';
  slide.style.setProperty('--wrap-bg', data.bg);

  const inner = document.createElement('div');
  inner.className = 'wrapped-content';

  slide.appendChild(inner);

  wrappedText(inner, 'p', 'wrapped-kicker', data.kicker);
  wrappedText(inner, 'h2', 'wrapped-title', data.title);

  if (data.subtitle) {
    wrappedText(inner, 'p', 'wrapped-subtitle', data.subtitle);
  }

  if (data.copy) {
    wrappedText(inner, 'p', 'wrapped-copy', data.copy);
  }

  if (data.stat) {
    wrappedText(inner, 'p', 'wrapped-stat' + (data.small ? ' small' : ''), data.stat);
  }

  if (data.note) {
    wrappedText(inner, 'p', 'wrapped-note', data.note);
  }

  if (data.audio) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'wrapped-play';
    b.textContent = '▶ Escuchar nuestra canción';
    b.addEventListener('click', toggleSong);
    inner.appendChild(b);
  }

  if (data.photos && data.photos.length) {
    const grid = document.createElement('div');
    grid.className = 'wrapped-photo-grid';

    data.photos.forEach(photo => {
      const figure = document.createElement('figure');
      figure.className = 'wrapped-photo';

      const img = document.createElement('img');

      img.src = photo.src;
      img.alt = photo.cap || `Recuerdo ${photo.n}`;
      img.loading = 'lazy';
      img.decoding = 'async';

      const caption = document.createElement('figcaption');

      caption.textContent = photo.cap || `Nuestro recuerdo ${photo.n}`;

      figure.append(img, caption);
      grid.appendChild(figure);
    });

    inner.appendChild(grid);
  }

  return slide;
}

function buildWrapped() {

  if (wrappedBuilt) return;

  const data = [

    {
      kicker: 'NUESTRO 2026 LOVE WRAPPED',
      title: 'SARELLY + ABRAHAM',
      subtitle: 'Una historia, dos personas y muchísimo amor.',
      copy: 'Desliza y vuelve a vivir cómo empezó todo. ❤',
      bg: 'linear-gradient(145deg,#ef4387,#7d286b 58%,#29214f)'
    },

    {
      kicker: 'TRACK 01 · EL COMIENZO',
      title: 'Todo comenzó el primer día que nos vimos en persona.',
      subtitle: '19 DE JULIO DE 2026',
      copy: 'Nos conocimos en persona, hablamos de tus cosas, de las mias, después fuimos a comer pizza al parque ecuador. Tú la compraste, seguimos conversando, obviamente yo todo nervioso, yo no sabía que estaba viviendo el mejor día de mi vida...',
      note: 'Y desde ese día, mi historia favorita empezó a ser la nuestra.',
      bg: 'linear-gradient(145deg,#292052,#51418b 58%,#e34d91)'
    },

    {
      kicker: 'TRACK 02 · EL DÍA QUE CAMBIÓ TODO',
      title: '16 de octubre de 2026',
      subtitle: 'De desconocidos a mi persona favorita.',
      copy: 'El día en que te pregunté si querías estar conmigo oficialmente. Desde entonces tengo una razón más para sonreír y alguien a quien seguir eligiendo.',
      stat: 'TÚ + YO = NOSOTROS × TODA LA VIDA',
      bg: 'linear-gradient(145deg,#f6a13c,#ec5d66 55%,#9e315f)'
    },

    {
      kicker: 'TRACK 03 · NUESTROS NÚMEROS',
      title: 'Pequeños números, sentimientos gigantes.',
      stat: '2 MESES\n150 DÍAS\n3600 HORAS\n216000 MINUTOS\n12960000 SEGUNDOS',
      small: true,
      subtitle: 'De pololeo oficial y contando...',
      copy: 'Desde aquel primer encuentro hasta hoy 16 de noviembre, cada salida, beso y abrazo se convirtió en parte de nuestra historia.',
      note: 'No necesito estadísticas para saber que eres mi persona favorita.',
      bg: 'linear-gradient(145deg,#147e9d,#28558e 55%,#28204d)'
    },

    {
      kicker: 'TRACK 04 · NUESTRA PERSONALIDAD',
      title: 'Nuestro género más escuchado:',
      stat: 'ROMANCE + ABRAZOS',
      subtitle: 'Con una pizca de risas y muchas ganas de vernos.',
      copy: 'Artistas principales: tú y yo. \nActividad favorita: salir juntitos. \nRécord imbatible: querer cinco minutitos más antes de despedirnos.',
      note: 'Compatibilidad para seguir eligiéndonos: 100%.',
      bg: 'linear-gradient(145deg,#8f285e,#d64d82 55%,#f39a76)'
    },

    {
      kicker: 'TRACK 05 · NUESTRA CANCIÓN',
      title: 'Virgen',
      subtitle: 'adolecents orquestra',
      stat: '“Te amaré y cuidaré y te protegeré. Y es que hasta mi vida te doy”',
      copy: 'Hay canciones que uno guarda por lo que le hacen sentir. Esta me recuerda a ti',
      note: 'Nuestra banda sonora apenas está comenzando. 🎶',
      audio: true,
      bg: 'linear-gradient(145deg,#243f72,#385da0 55%,#8b3c78)'
    }

  ];

  // Usamos las mismas fotos que ya utiliza tu galería.
  // No duplicamos imágenes ni cambiamos sus rutas.

  for (let i = 0; i < photos.length; i += 2) {

    const pair = photos.slice(i, i + 2);

    data.push({

      kicker: `TRACK ${String(data.length + 1).padStart(2, '0')} · RECUERDOS FAVORITOS`,

      title: i === 0
        ? 'Momentos que quiero guardar para siempre.'
        : 'Y todavía nos quedan muchísimos más.',

      subtitle: 'Un pedacito de nuestra historia.',

      photos: pair,

      bg: [
        'linear-gradient(145deg,#e94d83,#8b3b78 60%,#30234f)',
        'linear-gradient(145deg,#e9a13d,#d94e75 58%,#79345f)',
        'linear-gradient(145deg,#1a829b,#315a91 58%,#31214f)',
        'linear-gradient(145deg,#8b3268,#d65a86 58%,#36204f)',
        'linear-gradient(145deg,#385a91,#9b477b 58%,#ed8b83)'
      ][Math.floor(i / 2) % 5]

    });
  }

  data.push({

    kicker: 'NUESTRO LOVE WRAPPED · RESULTADO FINAL',

    title: 'Mi mejor descubrimiento de 2026 fuiste tú.',

    subtitle: 'SARELLY ♡ EL AMOR DE MI VIDA',

    copy: 'Si pudiera volver al 19 de julio, volvería a encontrarte. Volvería a compartir esa pizza, esa conversación y ese primer día contigo.',

    stat: 'TE VOLVERÍA A ELEGIR. HOY Y SIEMPRE.',

    note: 'Y esto recién comienza, mi amor. Gracias por estos dos meses tan bonitos.',

    bg: 'linear-gradient(145deg,#ef4c83,#9b326e 52%,#28204e)'

  });

  wrappedSlides = data.map(makeWrappedSlide);

  wrappedStage.replaceChildren(...wrappedSlides);

  wrappedBuilt = true;
}

function showWrappedSlide(index) {

  wrappedIndex = Math.max(
    0,
    Math.min(index, wrappedSlides.length - 1)
  );

  wrappedSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === wrappedIndex);
  });

  wrappedProgress.replaceChildren();

  wrappedSlides.forEach((slide, i) => {

    const segment = document.createElement('span');

    segment.className =
      'wrapped-progress-segment' +
      (i < wrappedIndex
        ? ' done'
        : i === wrappedIndex
          ? ' current'
          : '');

    wrappedProgress.appendChild(segment);

  });

  wrappedPrev.disabled = wrappedIndex === 0;

  wrappedNext.textContent =
    wrappedIndex === wrappedSlides.length - 1
      ? 'Continuar ❤️'
      : 'Siguiente ›';
}

hooks.wrapped = async () => {
  enterWrapped();
  if (!built) {
    built = true;
    await buildGallery();
  }

  buildWrapped();
  showWrappedSlide(0);

  ambient(['💗', '✨', '❤️', '💙'], 1300);

};

wrappedPrev.onclick = () => {
  showWrappedSlide(wrappedIndex - 1);
};

wrappedNext.onclick = () => {

  if (wrappedIndex < wrappedSlides.length - 1) {
    showWrappedSlide(wrappedIndex + 1);
  } else {
    go('ask');
  }

};

$('#wrappedClose').onclick = () => go('gallery');

// Navegación con gestos en celulares.

let wrappedTouchStart = 0;

wrappedStage.addEventListener('touchstart', e => {

  wrappedTouchStart = e.changedTouches[0].clientX;

}, { passive: true });

wrappedStage.addEventListener('touchend', e => {

  const delta =
    e.changedTouches[0].clientX - wrappedTouchStart;

  if (Math.abs(delta) > 55) {
    showWrappedSlide(
      wrappedIndex + (delta < 0 ? 1 : -1)
    );
  }

}, { passive: true });

// Navegación con teclado.

document.addEventListener('keydown', e => {

  if (cur !== 'wrapped') return;

  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {

    if (wrappedIndex < wrappedSlides.length - 1) {
      showWrappedSlide(wrappedIndex + 1);
    } else {
      go('ask');
    }

  }

  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    showWrappedSlide(wrappedIndex - 1);
  }

});



/* ====== CARTA FINAL ====== */
let skip = false, wrote = false;
$('#skip').onclick = () => { skip = true; };
hooks.letter = async () => {
  ambient(['💙', '❤️', '🌹', '✨'], 2000);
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
  $('#skip').hidden = true;
  $('#playlist').hidden = false;
  scr.scrollTop = scr.scrollHeight;
};


/* ====== PREGUNTA Y FINAL ====== */
hooks.ask = () => ambient(['💙', '❤️', '🌹', '✨'], 900);
$$('.yes').forEach(b => b.addEventListener('click', async () => {
  if (b.dataset.done) return;
  $$('.yes').forEach(x => { x.dataset.done = 1; });
  const r = b.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, ['💙', '✨', '❤️', '⭐', '💕'], 36);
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
  ambient(['💙', '❤️', '🌹', '✨'], 700);
};

/* ====== EASTER EGG: CORAZÓN SECRETO ====== */

const secretHeart = $('#secretHeart');
const secretHint = $('#secretHint');

let heartClicks = 0;
let secretUnlocked = false;

const heartMessages = [
  'Ese corazoncito parece esconder algo, mi amor... ❤️',
  'Mmm... creo que todavía no has descubierto mi secreto. 💌',
  'No te rindas, mi Sarelly. Hay algo esperándote. 🥺',
  'Una última cosita, mi vida... ❤️‍🔥'
];

secretHeart.addEventListener('click', async () => {
  if (secretUnlocked) return;

  heartClicks++;

  // Animación al tocar el corazón
  secretHeart.classList.remove('heart-tap');
  void secretHeart.offsetWidth;
  secretHeart.classList.add('heart-tap');
  
  setTimeout(() => {
  secretHeart.classList.remove('heart-tap');
}, 520);

  const r = secretHeart.getBoundingClientRect();

  // Partículas alrededor del corazón
  burst(
    r.left + r.width / 2,
    r.top + r.height / 2,
    ['❤️', '💗', '💋', '✨', '💞'],
    18
  );

  // Pistas progresivas
  if (heartClicks < 5) {
    secretHint.textContent = heartMessages[heartClicks - 1];
    return;
  }

  // Quinto clic: desbloquear la carta
  secretUnlocked = true;

  secretHint.textContent = 'Encontraste mi pequeño secreto, mi amor... ❤️';

  burst(
    innerWidth / 2,
    innerHeight / 2,
    ['❤️', '💗', '🌹', '💋', '✨', '💞'],
    45
  );

  await sleep(1000);

  go('letter');
});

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
