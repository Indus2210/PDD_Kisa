(function () {
'use strict';
const Q = window.QUESTIONS, TOPICS = window.TOPICS;
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plural = (n, a, b, c) => { const x = n % 100, y = n % 10; return n + ' ' + (x > 10 && x < 20 ? c : y === 1 ? a : y > 1 && y < 5 ? b : c); };
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- сохранение (только в этом браузере) ---------- */
const KEY = 'murpdd1';
const fresh = () => ({ name: '', ans: {}, err: {}, fav: {}, best: {}, run: 0, maxRun: 0, days: 0, last: '', fixed: 0, exams: 0, passed: 0, sess: {}, got: {}, ta: {}, tf: {}, epoch: 0, lr: 0, tn: 0 });
let st = fresh();
try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && typeof v === 'object') st = Object.assign(fresh(), v); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} touched(); };
const day = d => { d = d || new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return day(d); };
const streak = () => st.last === day() || st.last === yesterday() ? st.days : 0;

const known = () => Object.values(st.ans).filter(Boolean).length;
const seen = () => Object.keys(st.ans).length;
const ids = o => Object.keys(o).map(Number);
const ticketsDone = () => Object.keys(st.best).length;
const ticketCrowns = () => Object.values(st.best).filter(x => x === 20).length;

/* ---------- короны ---------- */
const ACH = [
  ['first', 'Первый шажок', 'Первый верный ответ', () => known(), 1],
  ['run5', 'Поймала волну', '5 верных подряд', () => st.maxRun, 5],
  ['run10', 'Не остановить', '10 верных подряд', () => st.maxRun, 10],
  ['run20', 'Целый билет подряд', '20 верных подряд', () => st.maxRun, 20],
  ['run50', 'Инспектор нервничает', '50 верных подряд', () => st.maxRun, 50],
  ['t1', 'Первый билет', 'Решить любой билет до конца', ticketsDone, 1],
  ['t10', 'Четверть пути', 'Решить 10 билетов', ticketsDone, 10],
  ['t40', 'Прошла все', 'Решить все 40 билетов', ticketsDone, 40],
  ['s100', 'Сотня', 'Ответить на 100 разных вопросов', seen, 100],
  ['s800', 'Вся база', 'Ответить на все 800 вопросов', seen, 800],
  ['fix10', 'Работа над ошибками', 'Исправить 10 ошибок', () => st.fixed, 10],
  ['ex1', 'Сдала!', 'Сдать пробный экзамен', () => st.passed, 1],
  ['ex5', 'Это не случайность', 'Сдать пробный экзамен 5 раз', () => st.passed, 5],
  ['d3', 'Три дня вместе', 'Заниматься 3 дня подряд', () => st.days, 3],
  ['d7', 'Неделя без прогулов', 'Заниматься 7 дней подряд', () => st.days, 7]
];
const LEVELS = [[0, 'Котёнок'], [5, 'Кошечка'], [15, 'Леди за рулём'], [30, 'Королева дорог'], [55, 'Императрица ГАИ']];
const crowns = () => Object.keys(st.got).length + ticketCrowns();
const level = () => { const c = crowns(); let i = 0; LEVELS.forEach((l, k) => { if (c >= l[0]) i = k; }); return i; };
function checkCrowns() { for (const [id, name, , f, n] of ACH) if (!st.got[id] && f() >= n) { st.got[id] = 1; toast('Новая корона, малышка: ' + name); } }
let tt; function toast(s) { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2800); }

function record(id, ok, doubtOnly) {
  st.ta[id] = st.lr = Date.now();
  if (doubtOnly) { st.err[id] = 1; save(); return; }
  st.ans[id] = ok ? 1 : 0;
  if (ok) { st.run++; st.maxRun = Math.max(st.maxRun, st.run); if (st.err[id]) { delete st.err[id]; st.fixed++; } }
  else { st.run = 0; st.err[id] = 1; }
  if (st.last !== day()) { st.days = st.last === yesterday() ? st.days + 1 : 1; st.last = day(); }
  checkCrowns(); save();
}

/* ---------- сессии ---------- */
const range = (a, n) => Array.from({ length: n }, (_, i) => a + i);
function make(key) {
  const [kind, arg] = key.split('/'); let list, title;
  if (kind === 't') { list = range((arg - 1) * 20, 20); title = 'Билет ' + arg; }
  if (kind === 'exam') { list = [0, 1, 2, 3].flatMap(b => range(Math.floor(Math.random() * 40) * 20 + b * 5, 5)); title = 'Экзамен'; }
  if (kind === 'train') { const un = shuffle(range(0, 800).filter(i => !(i in st.ans))); list = un.concat(shuffle(range(0, 800).filter(i => i in st.ans))).slice(0, 20); title = 'Тренировка'; }
  if (kind === 'marathon') { list = range(0, 800); title = 'Марафон'; }
  if (kind === 'errors') { list = shuffle(ids(st.err)); title = 'Мои ошибки'; }
  if (kind === 'fav') { list = ids(st.fav); title = 'Избранное'; }
  if (kind === 'topic') { list = range(0, 800).filter(i => Q[i].tp.includes(+arg)); title = TOPICS[arg]; }
  const s = { key, kind, title, list, a: {}, pos: 0, done: false, show: false, u: kind === 'exam' ? Date.now() : 0 };
  if (kind === 'exam') s.end = Date.now() + 20 * 60000;
  return s;
}
const valid = k => /^(exam|train|marathon|errors|fav)$/.test(k) || (/^t\/\d+$/.test(k) && +k.slice(2) >= 1 && +k.slice(2) <= 40) || (/^topic\/\d+$/.test(k) && +k.slice(6) < TOPICS.length);
let S = null, tab = 'k';
const PEEK = {};               // раскрытые разборы у верных ответов
const right = p => S.a[p] === Q[S.list[p]].c;
const countRight = () => S.list.filter((_, p) => right(p)).length;
const firstEmpty = () => S.list.findIndex((_, p) => !(p in S.a));

function openQuiz(key) {
  S = st.sess[key];
  if (!S || (S.done && key !== 'exam' && key[0] !== 't') || ((key === 'errors' || key === 'fav') && !Object.keys(S.a).length)) { const was = S; S = st.sess[key] = make(key); if (was && was.u) S.u = Date.now(); }
  tab = 'k'; save(); quiz();
}
function restart() { for (const k in PEEK) delete PEEK[k]; S = st.sess[S.key] = make(S.key); S.u = Date.now(); save(); quiz(); scrollTo(0, 0); }

function choose(i) {
  const p = S.pos, id = S.list[p];
  if (S.done || i >= Q[id].a.length || (p in S.a)) return;
  S.a[p] = i; S.u = Date.now(); tab = 'k';
  if (S.kind === 'exam') { const n = nextEmpty(p); if (n < 0) finishExam(); else { S.pos = n; save(); quiz(); scrollTo(0, 0); } return; }
  record(id, right(p));
  if (firstEmpty() < 0) finish();
  save(); quiz();
  const e = $('.exp'); if (e && !right(p)) e.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
}
function nextEmpty(p) { const n = S.list.length; for (let k = 1; k <= n; k++) { const j = (p + k) % n; if (!(j in S.a)) return j; } return -1; }
function finish() {
  S.done = true;
  if (S.kind === 't') { const t = +S.key.slice(2); st.best[t] = Math.max(st.best[t] || 0, countRight()); }
  checkCrowns();
}
/* Правила ГАИ: 4 блока по 5. Две ошибки в одном блоке или три всего - не сдала.
   За ошибку +5 вопросов того же блока и +5 минут, в дополнительных ошибаться нельзя. */
function finishExam(timeout) {
  S.u = Date.now(); const bad = S.list.map((_, p) => p).filter(p => !right(p));
  let verdict, why = '';
  if (timeout) { verdict = false; why = 'Время вышло. На экзамене таймер не ждёт, но с каждым разом ты будешь быстрее, зайка.'; }
  else if (!S.base) {
    const per = [0, 0, 0, 0]; bad.forEach(p => per[Math.floor(p / 5)]++);
    if (!bad.length) verdict = true;
    else if (per.some(x => x > 1)) { verdict = false; why = 'Две ошибки в одном блоке из пяти вопросов - по правилам это сразу «не сдала». Не грусти, малышка, ещё потренируемся.'; }
    else if (bad.length > 2) { verdict = false; why = 'Три ошибки и больше - по правилам это «не сдала». Ничего, солнышко, в следующий раз получится.'; }
    else {
      const add = bad.flatMap(p => { const b = Math.floor(p / 5), own = Math.floor(S.list[p] / 20); let t; do t = Math.floor(Math.random() * 40); while (t === own); return range(t * 20 + b * 5, 5); });
      S.base = 20; S.list = S.list.concat(add); S.end += bad.length * 5 * 60000; S.pos = 20; S.extra = bad.length;
      save(); quiz(); scrollTo(0, 0); return;
    }
  } else { const e = bad.filter(p => p >= S.base).length; verdict = !e; if (e) why = 'В дополнительных вопросах ошибаться уже нельзя, ни разу. Ты была так близко, кисунь.'; }
  S.list.forEach((id, p) => { if (p in S.a) record(id, right(p)); });
  S.done = true; S.pass = verdict; S.why = why; S.show = true;
  st.exams++; if (verdict) st.passed++;
  checkCrowns(); save(); quiz(); scrollTo(0, 0);
}
setInterval(() => {
  if (!S || S.kind !== 'exam' || S.done || !document.body.classList.contains('playing')) return;
  const left = S.end - Date.now(); if (left <= 0) return finishExam(true);
  const c = $('.clock'); if (c) { c.textContent = clock(left); c.classList.toggle('hot', left < 120000); }
}, 500);
const clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

/* Картинки: обычные файлы img/ или, в версии для GitHub, пачки pics/<билет>.js */
const BLANK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='604' height='225'/%3E";
const loading = {};
function picSrc(q) {
  if (!window.PICS) return 'img/' + q.i;
  if (PICS[q.t]) return PICS[q.t][q.i];
  if (!loading[q.t]) {
    loading[q.t] = 1;
    const el = document.createElement('script'); el.src = 'pics/' + q.t + '.js';
    el.onload = () => { const now = S && Q[S.list[S.pos]], im = $('.pic img'); if (im && now && now.i && PICS[now.t]) im.src = PICS[now.t][now.i]; };
    el.onerror = () => { delete loading[q.t]; el.remove(); toast('Картинка не загрузилась, зайка, проверь интернет'); };
    document.head.append(el);
  }
  return BLANK;
}

/* ---------- вход по нику и общий прогресс ----------
   n/<ник> = true: ник занят. p/<ключ> = { d: прогресс строкой, t: время }, где ключ считается из ника и пароля.
   Правила базы не дают смотреть список ключей, поэтому без пароля прогресс не найти. Сам пароль не хранится и не отправляется.
   Всё, что пришло из базы, проходит через clean(). */
const CLOUD = String(window.SYNC_URL || '').trim().replace(/\/+$/, '');
const NKEY = KEY + '-nick';
let nick = ''; try { nick = CLOUD && localStorage.getItem(NKEY) || ''; } catch (e) {}
const PKEY = KEY + '-key';
let pkey = '', oldNick = '';
try { pkey = nick && localStorage.getItem(PKEY) || ''; } catch (e) {}
if (!/^[0-9a-f]{64}$/.test(pkey)) { oldNick = nick; nick = pkey = ''; }   // ник из версии без пароля: попросим пароль
async function derive(n, pw) {
  const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(pw.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e.encode('murpdd:' + n), iterations: 600000 }, k, 256);
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
let dirty = !!nick, busy = null, syncT, syncAt = 0, syncBad = false;
const normNick = s => s.trim().toLowerCase().replace(/\s+/g, '_');
const okNick = s => /^[a-zа-яё0-9_-]{3,24}$/.test(s);
const num = (x, max = 9e15) => { x = Math.floor(Number(x)); return x > 0 ? Math.min(x, max) : 0; };
function clean(v) {
  const o = fresh(); if (!v || typeof v !== 'object') return o;
  const map = (src, dst, hi, val, lo = 0) => { if (src && typeof src === 'object') for (const k of Object.keys(src)) if (/^\d+$/.test(k) && +k >= lo && +k <= hi) dst[k] = val(src[k]); };
  map(v.ans, o.ans, 799, x => x ? 1 : 0); map(v.err, o.err, 799, () => 1); map(v.fav, o.fav, 799, () => 1);
  map(v.ta, o.ta, 799, x => num(x)); map(v.tf, o.tf, 799, x => num(x)); map(v.best, o.best, 40, x => num(x, 20), 1);
  for (const k of ['run', 'maxRun', 'days', 'fixed', 'exams', 'passed']) o[k] = num(v[k], 1e6);
  for (const k of ['epoch', 'lr', 'tn']) o[k] = num(v[k]);
  if (typeof v.name === 'string') o.name = v.name.slice(0, 24);
  if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(v.last)) o.last = v.last;
  for (const [id] of ACH) if (v.got && v.got[id]) o.got[id] = 1;
  if (v.sess && typeof v.sess === 'object') for (const key of Object.keys(v.sess)) {
    const x = v.sess[key]; if (!valid(key) || !x || !Array.isArray(x.list) || x.list.length > 800 || !x.list.every(i => Number.isInteger(i) && i >= 0 && i < 800)) continue;
    const s = { key, kind: key.split('/')[0], title: String(x.title || '').slice(0, 120), list: x.list, a: {}, pos: num(x.pos, Math.max(0, x.list.length - 1)), done: !!x.done, show: !!x.show, u: num(x.u) };
    map(x.a, s.a, x.list.length - 1, i => num(i, 9));
    if (s.kind === 'exam') { s.end = num(x.end); s.pass = !!x.pass; s.why = String(x.why || '').slice(0, 300); if (x.base) { s.base = 20; s.extra = num(x.extra, 2); } }
    o.sess[key] = s;
  }
  return o;
}
const dayNo = s => { const p = s.split('-'); return s ? Date.UTC(p[0], p[1] - 1, p[2]) / 864e5 : 0; };
/* Слияние двух копий: по каждому вопросу побеждает более свежий ответ, рекорды берутся лучшие */
function merge(a, b) {
  if (a.epoch !== b.epoch) return a.epoch > b.epoch ? a : b;   // на одном из устройств прогресс стёрли
  const o = fresh(), max = (k) => Math.max(a[k] || 0, b[k] || 0); o.epoch = a.epoch;
  for (const id of new Set([...Object.keys(a.ans), ...Object.keys(b.ans), ...Object.keys(a.err), ...Object.keys(b.err)])) {
    const ta = a.ta[id] || 0, tb = b.ta[id] || 0, w = ta !== tb ? (ta > tb ? a : b) : (id in a.ans) ? a : b;
    if (id in w.ans) o.ans[id] = w.ans[id]; if (w.err[id]) o.err[id] = 1; if (ta || tb) o.ta[id] = Math.max(ta, tb);
  }
  for (const id of new Set([...Object.keys(a.fav), ...Object.keys(b.fav), ...Object.keys(a.tf), ...Object.keys(b.tf)])) {
    const ta = a.tf[id] || 0, tb = b.tf[id] || 0;
    if (ta === tb ? a.fav[id] || b.fav[id] : (ta > tb ? a : b).fav[id]) o.fav[id] = 1; if (ta || tb) o.tf[id] = Math.max(ta, tb);
  }
  for (const t of new Set([...Object.keys(a.best), ...Object.keys(b.best)])) o.best[t] = Math.max(a.best[t] || 0, b.best[t] || 0);
  for (const k of ['maxRun', 'fixed', 'exams', 'passed', 'lr', 'tn']) o[k] = max(k);
  o.run = ((a.lr || 0) >= (b.lr || 0) ? a : b).run;
  o.name = (a.tn || 0) === (b.tn || 0) ? a.name || b.name : ((a.tn || 0) > (b.tn || 0) ? a : b).name;
  const [x, y] = dayNo(a.last) >= dayNo(b.last) ? [a, b] : [b, a], gap = dayNo(x.last) - dayNo(y.last);
  o.last = x.last; o.days = gap === 0 ? max('days') : gap === 1 ? Math.max(x.days, y.days + 1) : x.days;
  Object.assign(o.got, a.got, b.got);
  for (const k of new Set([...Object.keys(a.sess), ...Object.keys(b.sess)])) { const p = a.sess[k], q = b.sess[k]; o.sess[k] = !q || (p && (p.u || 0) >= (q.u || 0)) ? p : q; }
  return o;
}
async function api(path, body, last) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
  try {
    const r = await fetch(CLOUD + '/' + path + '.json', body ? { method: 'PUT', body, signal: c.signal, keepalive: !!last && body.length < 30000 } : { signal: c.signal, cache: 'no-store' });
    if (!r.ok) throw Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}
const unpack = r => { if (!r || typeof r.d !== 'string') return null; try { return clean(JSON.parse(r.d)); } catch (e) { return null; } };
const pack = () => JSON.stringify({ d: JSON.stringify(st), t: Date.now() });
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
function adopt(next) {            // подставить объединённый прогресс, не сбивая открытый билет
  const old = S; st = next; store();
  if (!old) return;
  const now = st.sess[old.key];
  if (!now) { S = null; location.hash = '#/'; return; }
  S = now; if (now !== old && document.body.classList.contains('playing')) quiz();
}
/* Скачать, объединить, отправить. true = всё сохранено */
function sync(last) {
  if (!CLOUD || !nick) return Promise.resolve(false);
  if (busy) return busy;
  const who = nick; clearTimeout(syncT); syncT = 0;
  busy = (async () => {
    try {
      const raw = await api('p/' + pkey), far = unpack(raw);
      if (who !== nick) return false;
      dirty = false;
      if (far) { const before = JSON.stringify(st); const m = merge(st, far); if (JSON.stringify(m) !== before) adopt(m); }
      if (!raw || raw.d !== JSON.stringify(st)) await api('p/' + pkey, pack(), last);
      syncBad = false; syncAt = Date.now(); return true;
    } catch (e) { dirty = true; syncBad = true; return false; }
    finally { busy = null; if (dirty && !syncT) later(syncBad ? 30000 : 3000); syncLabel(); }
  })();
  return busy;
}
function later(ms) { if (!CLOUD || !nick) return; clearTimeout(syncT); syncT = setTimeout(() => { syncT = 0; sync(); }, ms); }
const touched = () => { if (nick) { dirty = true; later(syncBad ? 15000 : 3000); } };
const syncText = () => syncBad ? 'Нет связи с базой, зайка. Прогресс пока на этом устройстве, отправлю позже.' : syncAt ? 'Сохранено в ' + new Date(syncAt).toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' }) : 'Сохраняю…';
function syncLabel() { const e = $('#syncs'); if (e) e.textContent = syncText(); }
document.addEventListener('visibilitychange', () => { if (!nick) return; if (document.hidden) { if (dirty) sync(true); } else sync().then(ok => { if (ok && !S) route(true); }); });
addEventListener('online', () => sync());

const failText = e => e && /HTTP 40[13]/.test(e.message) ? 'База не пускает, зайка. Похоже, в ней ещё не обновили правила.' : 'Не получилось связаться с базой, зайка. Попробуй ещё разок.';
const nickPath = n => 'n/' + encodeURIComponent(n);
function welcome(msg, val) {
  document.body.classList.remove('playing');
  page(`<div class="quiz"><form class="card res" id="lg">${cat('open')}<h1>Привет, кисунь!</h1><p>${oldNick ? 'Теперь профиль под паролем. Придумай его, малышка, и твой прогресс с этого устройства сохранится.' : seen() ? 'Теперь заниматься можно только со своим профилем. Введи ник и пароль или придумай новые, и прогресс с этого устройства сохранится.' : 'Введи ник и пароль, и прогресс будет с тобой на любом устройстве. Если ты здесь впервые, просто придумай их.'}</p>
    <div class="login"><label for="lgi">Ник</label><input id="lgi" maxlength="24" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="kisunya_27" value="${esc(val || oldNick)}">
    <label for="lgp">Пароль</label><input id="lgp" type="password" maxlength="100" autocomplete="current-password" placeholder="От 8 символов"><button class="btn">Войти</button></div>
    <p id="lgm" class="small" role="status">${esc(msg || '')}</p></form></div>`, 'Вход');
  $('#lg').onsubmit = async e => {
    e.preventDefault(); const n = normNick($('#lgi').value), pw = $('#lgp').value, b = $('#lg .btn'), form = $('#lg'), say = t => { const m = $('#lgm'); if (m) m.textContent = t; };
    if (!okNick(n)) return say('Ник: от 3 до 24 букв и цифр, ещё можно - и _');
    if (pw.length < 8) return say('Пароль нужен от 8 символов, малышка');
    b.disabled = true; say('Проверяю, секундочку…');
    let key, taken, raw;
    try { key = await derive(n, pw); [taken, raw] = await Promise.all([api(nickPath(n)), api('p/' + key)]); } catch (err) { b.disabled = false; return say(failText(err)); }
    if ($('#lg') !== form) return;
    if (raw) return enter(n, key, unpack(raw));
    if (taken) { b.disabled = false; $('#lgp').value = ''; $('#lgp').focus(); return say('Такой ник уже есть, но пароль не подошёл, зайка. Проверь пароль или придумай другой ник.'); }
    signup(n, pw, key);
  };
}
function signup(n, pw, key) {
  page(`<div class="quiz"><form class="card res" id="su">${cat('happy')}<h1>Новый профиль</h1><p>Ника <b>${esc(n)}</b> ещё нет, создаём? Повтори пароль, кисунь, чтобы не было опечатки.</p>
    <div class="login"><input type="text" autocomplete="username" value="${esc(n)}" hidden><label for="sup">Пароль ещё раз</label><input id="sup" type="password" maxlength="100" autocomplete="new-password"><button class="btn">Создать профиль</button></div>
    <p id="sum" class="small" role="status"></p><p class="muted small">Запиши пароль, малышка: восстановить его не получится. И не бери тот, что стоит у тебя на почте или в банке.</p>
    <button type="button" class="link" id="suback">Назад</button></form></div>`, 'Новый профиль');
  $('#suback').onclick = () => welcome('', n);
  $('#su').onsubmit = async e => {
    e.preventDefault(); const say = t => { const m = $('#sum'); if (m) m.textContent = t; }, b = $('#su .btn'), form = $('#su');
    if ($('#sup').value !== pw) return say('Пароли не совпали, зайка. Попробуй ещё раз.');
    b.disabled = true; say('Создаю…');
    try { await api('p/' + key, pack()); await api(nickPath(n), 'true'); }   // сначала прогресс, потом занимаем ник
    catch (err) { b.disabled = false; return say(failText(err)); }
    if ($('#su') === form) enter(n, key, null);
  };
}
function enter(n, key, far) {
  if (far) { st.epoch = far.epoch; st = merge(st, far); }
  nick = n; pkey = key; oldNick = ''; try { localStorage.setItem(NKEY, n); localStorage.setItem(PKEY, key); } catch (e) {} S = null; store(); syncAt = 0; dirty = true; sync();
  toast(far ? 'С возвращением, ' + n : 'Запомнила тебя, ' + n);
  if (/^#?\/?$/.test(location.hash)) route(); else location.hash = '#/';
}
async function leave() {
  await busy; if (!await sync()) return toast('Нет связи, зайка. Выйди позже, а то прогресс потеряется');
  nick = pkey = ''; clearTimeout(syncT); syncT = 0; dirty = false; st = fresh(); S = null; store(); try { localStorage.removeItem(NKEY); localStorage.removeItem(PKEY); } catch (e) {} location.hash = '#/'; route();
}

/* ---------- экран вопроса ---------- */
const OOPS = ['Ой, не туда, кисунь. Сейчас разберёмся', 'Почти, малышка! Давай покажу', 'Ничего страшного, зайка, смотри', 'На этом многие спотыкаются, солнышко', 'Мимо, котик, но сейчас всё поймёшь', 'Не расстраивайся, лапочка, объясню', 'Чуть-чуть не угадала, сладкая'];
const YAY = ['Умничка, кисунь, верно!', 'Да, малышка! Так и есть', 'В точку, зайка', 'Верно, солнышко, так держать', 'Красотка, правильно', 'Горжусь тобой, котик', 'Всё верно, лапочка'];
const backTo = () => S.kind === 'topic' ? '#/topics' : S.kind === 'exam' ? '#/' : '#/practice';

function quiz() {
  document.body.classList.add('playing');
  if (!S.list.length) {
    page(`<div class="quiz"><div class="card res">${cat('happy')}<h1>${S.kind === 'fav' ? 'Пока пусто, зайка' : 'Ошибок нет, умничка!'}</h1><p>${S.kind === 'fav' ? 'Нажми сердечко у вопроса, малышка, и он появится здесь.' : 'Когда ошибёшься, кисунь, вопрос сам прилетит сюда, чтобы его можно было перерешать.'}</p><a class="btn" href="#/practice">К билетам</a></div></div>`, S.title); return;
  }
  if (S.show) return result();
  const p = S.pos, id = S.list[p], q = Q[id], n = S.list.length, exam = S.kind === 'exam' && !S.done;
  const mine = S.a[p], shown = !exam && (p in S.a || S.done), good = mine === q.c;
  const cls = j => { if (exam) return j in S.a ? 'set' : ''; return j in S.a ? right(j) ? 'ok' : 'no' : ''; };
  const answers = q.a.map((t, i) => {
    const c = shown ? i === q.c ? 'ok' : i === mine ? 'no' : '' : i === mine ? 'set' : '';
    const word = shown && c ? `<span hidden>${c === 'ok' ? 'Верный ответ: ' : 'Твой ответ: '}</span>` : '';
    return `<button type="button" class="a ${c}" data-a="${i}" ${shown || p in S.a ? 'disabled' : ''}><i>${c === 'ok' ? ico('ok') : c === 'no' ? ico('no') : i + 1}</i>${word}<span>${esc(t)}</span></button>`;
  }).join('');
  let exp = '';
  if (shown && good && !PEEK[id]) exp = `<section class="card exp good"><header>${cat('happy')}<div><h3>${YAY[id % YAY.length]}</h3><div class="row"><button type="button" class="link" data-do="peek">Почему так?</button>${st.err[id] ? '<span class="muted small" style="align-self:center">Вернёмся к нему в ошибках, зайка</span>' : '<button type="button" class="link" data-do="doubt">Я угадала</button>'}</div></div></header></section>`;
  else if (shown) exp = `<section class="card exp ${good ? 'good' : ''}"><header>${cat(good ? 'happy' : 'think')}<div><h3>${good ? YAY[id % YAY.length] : mine === undefined ? 'Ты не успела ответить, малышка' : OOPS[id % OOPS.length]}</h3>${good ? '' : `<p class="muted small">${st.err[id] ? 'Вопрос ждёт тебя в «Моих ошибках», кисунь' : 'Эту ошибку ты уже исправила, умничка'}</p>`}</div></header>
    <div class="seg"><button type="button" data-tab="k" aria-pressed="${tab === 'k'}">Для кисуни</button><button type="button" data-tab="r" aria-pressed="${tab === 'r'}">По ПДД</button></div>
    <p class="body">${esc(tab === 'k' ? q.k : q.r)}</p>${tab === 'k' ? `<p class="hook"><b>Запоминалка для малышки</b>${esc(q.m)}</p>` : ''}</section>`;
  const allDone = S.done || firstEmpty() < 0, last = p === n - 1;
  const nav = exam ? `<button type="button" class="btn lite" data-do="skip">Пропустить пока</button>`
    : allDone && last ? `<button type="button" class="btn" data-do="result">Итоги</button>`
    : `<button type="button" class="btn ${shown ? '' : 'lite'}" data-do="next">${shown ? 'Дальше' : 'Пропустить'}${ico('next')}</button>`;
  page(`<div class="quiz">
    <div class="qtop"><a class="round" href="${backTo()}" aria-label="Выйти">${ico('back')}</a><h1>${esc(S.title)} · ${p + 1} из ${n}</h1>
      ${exam ? `<span class="clock" role="timer">${clock(S.end - Date.now())}</span>` : `<button type="button" class="round ${st.fav[id] ? 'on' : ''}" data-do="fav" aria-pressed="${!!st.fav[id]}" aria-label="Сохранить вопрос">${ico('heart')}</button>`}</div>
    ${n <= 130 ? `<div class="nums">${S.list.map((_, j) => `<button type="button" class="${cls(j)}" data-go="${j}" ${j === p ? 'aria-current="true"' : ''} aria-label="Вопрос ${j + 1}">${j + 1}</button>`).join('')}</div>` : `<div class="bar"><i style="width:${Object.keys(S.a).length / n * 100}%"></i></div>`}
    ${exam && S.extra ? `<p class="note">${S.extra === 1 ? 'Одна ошибка была' : 'Две ошибки были'}, поэтому вот ${S.extra * 5} дополнительных вопросов. Здесь уже без промахов. Дыши, зайка, ты справишься.</p>` : ''}
    ${S.done && S.kind === 't' ? `<p class="note">Билет решён: ${countRight()} из 20. <button type="button" class="link" data-do="again">Решить заново</button></p>` : ''}
    ${q.i ? `<button type="button" class="pic" data-do="zoom" aria-label="Увеличить картинку"><img src="${picSrc(q)}" width="604" height="225" alt="Дорожная ситуация к вопросу"></button>` : ''}
    <div class="card q"><p>Билет ${q.t} · вопрос ${q.n}</p><h2>${esc(q.q)}</h2></div>
    <div class="ans">${answers}</div><div aria-live="polite">${exp}</div>
    <div class="qnav"><button type="button" class="round" data-do="prev" aria-label="Предыдущий вопрос" ${p ? '' : 'disabled'}>${ico('back')}</button>${nav}</div></div>`, S.title);
  const cur = $('.nums [aria-current]'); if (cur) { const b = cur.parentNode; b.scrollLeft = cur.offsetLeft - b.offsetLeft - b.clientWidth / 2 + 20; }
}
function result() {
  const r = countRight(), n = S.list.length, bad = n - r, ex = S.kind === 'exam', ok = ex ? S.pass : bad === 0;
  const h = ex ? (S.pass ? 'Сдала, умничка!' : 'Пока не сдала, зайка') : ok ? 'Без единой ошибки, кисунь!' : r / n >= .8 ? 'Очень хорошо, малышка' : 'Начало положено, котик';
  const tx = ex ? (S.pass ? 'В ГАИ с таким результатом тебе бы сказали «поздравляем». Повтори ещё пару раз, солнышко, чтобы наверняка.' : esc(S.why)) : ok ? 'Ни одного промаха, красотка. Можно сфоткать и отправить всем, кто сомневался.' : 'Ошибки - это просто список того, что осталось понять. Разбери их сейчас, лапочка, пока свежо.';
  const t = S.kind === 't' && +S.key.slice(2);
  page(`<div class="quiz"><div class="card res">${cat(ok ? 'happy' : 'think')}<h1>${h}</h1><strong>${r}/${n}</strong><p>${tx}</p><div class="row">
    ${bad ? '<button type="button" class="btn" data-do="review">Разобрать ошибки</button>' : ''}
    ${t && t < 40 ? `<a class="btn ${bad ? 'lite' : ''}" href="#/t/${t + 1}">Билет ${t + 1}</a>` : ''}
    <button type="button" class="btn lite" data-do="again">Ещё раз</button><a class="btn lite" href="${backTo()}">Выйти</a></div></div></div>`, S.title);
}

app.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.a !== undefined) return choose(+d.a);
  if (d.go !== undefined) { S.pos = +d.go; tab = 'k'; save(); quiz(); return; }
  if (d.tab) { tab = d.tab; quiz(); return; }
  if (d.filter) { filter = d.filter; practice(); return; }
  act(d.do, b);
});
function act(x) {
  const id = S && S.list[S.pos];
  if (x === 'next') { S.pos = S.done ? Math.min(S.pos + 1, S.list.length - 1) : S.pos + 1 < S.list.length ? S.pos + 1 : Math.max(firstEmpty(), 0); go(); }
  if (x === 'prev' && S.pos) { S.pos--; go(); }
  if (x === 'skip') { const n = nextEmpty(S.pos); if (n >= 0) S.pos = n; go(); }
  if (x === 'result') { S.show = true; go(); }
  if (x === 'review') { S.show = false; S.pos = Math.max(0, S.list.findIndex((_, p) => !right(p))); go(); }
  if (x === 'again') restart();
  if (x === 'peek') { PEEK[id] = 1; quiz(); }
  if (x === 'doubt') { record(id, true, true); quiz(); toast('Добавила в ошибки, повторим, зайка'); }
  if (x === 'fav') { st.tf[id] = Date.now(); if (st.fav[id]) delete st.fav[id]; else { st.fav[id] = 1; toast('Сохранила, кисунь'); } save(); quiz(); }
  if (x === 'zoom') { const z = $('#zoom'); z.querySelector('img').src = $('.pic img').src; z.showModal(); }
  if (x === 'reset' && confirm('Малышка, точно стереть весь прогресс, короны и ошибки? Вернуть их не получится.')) { st = fresh(); st.epoch = Date.now(); S = null; save(); route(); }
  if (x === 'logout') leave();
  if (x === 'syncnow') { $('#syncs').textContent = 'Сохраняю…'; sync(); }
}
function go() { tab = 'k'; save(); quiz(); scrollTo(0, 0); }
$('#zoom').addEventListener('click', () => $('#zoom').close());
document.addEventListener('keydown', e => {
  if (!S || !document.body.classList.contains('playing') || $('#zoom').open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^[1-9]$/.test(e.key) && !S.show && S.list.length) choose(+e.key - 1);
  else if (e.key === 'ArrowLeft') { const b = $('[data-do=prev]'); if (b && !b.disabled) b.click(); }
  else if (e.key === 'ArrowRight' || (e.key === 'Enter' && document.activeElement.closest('button,a') === null)) { const b = $('.qnav .btn'); if (b) b.click(); }
});

/* ---------- страницы ---------- */
let filter = 'all';
function page(html, title) { app.innerHTML = html.replace(/ - /g, '\u00a0– '); document.title = (title ? title + ' - ' : '') + 'Мур·ПДД'; }
const item = (href, icon, t, sub, end) => `<a href="${href}"><span class="chip">${ico(icon)}</span><span class="tx"><b>${t}</b><span>${sub}</span></span>${end ? `<span class="pill">${end}</span>` : ''}${ico('next')}</a>`;
const nextTicket = () => { for (let t = 1; t <= 40; t++) if (!st.best[t]) return t; return 0; };
const started = t => { const s = st.sess['t/' + t]; return s && !s.done ? Object.keys(s.a).length : 0; };
const ring = p => `<div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#ffe1ea" stroke-width="11"/><circle cx="50" cy="50" r="42" fill="none" stroke="#c4256b" stroke-width="11" stroke-linecap="round" pathLength="100" stroke-dasharray="${p} 100" ${p ? '' : 'opacity="0"'}/></svg><b>${p}%</b></div>`;
const errN = () => Object.keys(st.err).length;

function home() {
  const t = nextTicket(), pc = Math.floor(known() / 8), k = t && started(t);
  page(`<div class="stack"><section class="hero"><div><h1>${st.name || nick ? esc(st.name || nick) + ', поехали, кисунь?' : 'ПДД простыми словами для кисунь'}</h1><p>Решай настоящие билеты, малышка. Ошиблась - не страшно, зайка, объясню так, как объяснила бы подружка.</p>
    <a class="btn" href="${t ? '#/t/' + t : '#/exam'}">${t ? (k ? 'Продолжить билет ' : 'Решать билет ') + t : 'Пробный экзамен'}</a></div>${heroArt()}</section>
    <div class="duo"><section class="card ready">${ring(pc)}<div><h2>Готовность к экзамену</h2><p class="muted" style="margin-top:8px">${known() ? `Знаешь ${plural(known(), 'вопрос', 'вопроса', 'вопросов')} из 800, решено билетов: ${ticketsDone()} из 40` : 'Реши первый билет, солнышко, и колечко начнёт заполняться'}</p></div></section>
    <section class="card list">${item('#/errors', 'oops', 'Мои ошибки', errN() ? 'Перерешай, зайка, и они исчезнут' : 'Пока чисто, умничка', errN() || '')}${item('#/exam', 'timer', 'Экзамен как в ГАИ', '20 вопросов, 20 минут, без подсказок')}</section></div>
    <section class="card list">${item('#/practice', 'doc', 'Все билеты', '40 билетов по 20 вопросов')}${item('#/topics', 'sign', 'По темам', 'Знаки, перекрёстки, разметка и остальное')}${item('#/train', 'book', 'Тренировка', '20 случайных вопросов с разбором')}${item('#/marathon', 'road', 'Марафон', 'Все 800 подряд, можно выйти и вернуться')}</section></div>`);
}
function practice() {
  const fav = Object.keys(st.fav).length; let body;
  if (filter === 'all') { const nt = nextTicket(); body = `<div class="legend"><span><i style="background:var(--rose)"></i>без ошибок</span><span><i style="background:var(--blush)"></i>решён</span><span><i style="background:var(--butter)"></i>сейчас</span><span><i style="background:#fff"></i>впереди</span></div>
    <div class="plates">${range(1, 40).map(t => { const b = st.best[t], s = started(t); return `<a class="plate ${b === 20 ? 'done' : b !== undefined ? 'part' : s || t === nt ? 'go' : ''}" href="#/t/${t}" aria-label="Билет ${t}"><b>${String(t).padStart(2, '0')}</b><span>билет<em>${b !== undefined ? b + '/20' : s ? s + '/20' : 'ПДД'}</em></span></a>`; }).join('')}</div>`; }
  else { const list = ids(filter === 'err' ? st.err : st.fav), url = filter === 'err' ? '#/errors' : '#/fav';
    body = list.length ? `<a class="btn" href="${url}" style="justify-self:start">${filter === 'err' ? 'Перерешать' : 'Решать'} ${plural(list.length, 'вопрос', 'вопроса', 'вопросов')}</a><section class="card list">${list.map(i => `<div class="it"><span class="tx"><b>${esc(Q[i].q)}</b><span>Билет ${Q[i].t} · вопрос ${Q[i].n}</span></span></div>`).join('')}</section>`
      : `<div class="card res">${cat('happy')}<h2>${filter === 'err' ? 'Ошибок нет, умничка' : 'Пока пусто, зайка'}</h2><p class="muted">${filter === 'err' ? 'Каждый неверный ответ попадёт сюда на повтор, малышка.' : 'Жми сердечко, кисунь, у вопроса, к которому хочешь вернуться.'}</p></div>`; }
  const seg = (k, t, n) => `<button type="button" data-filter="${k}" aria-pressed="${filter === k}">${t} ${n}</button>`;
  page(`<div class="stack"><h1>Практика</h1><section class="card list">${item('#/exam', 'timer', 'Экзамен как в ГАИ', '20 вопросов, 20 минут')}${item('#/train', 'book', 'Тренировка', '20 случайных вопросов с разбором')}${item('#/marathon', 'road', 'Марафон', 'Все 800 вопросов', st.sess.marathon ? Object.keys(st.sess.marathon.a).length + ' / 800' : '')}${item('#/topics', 'sign', 'Темы ПДД', TOPICS.length + ' разделов')}</section>
    <div class="seg">${seg('all', 'Билеты', 40)}${seg('err', 'Ошибки', errN())}${seg('fav', 'Избранное', fav)}</div>${body}</div>`, 'Билеты');
}
function topics() {
  page(`<div class="stack"><h1>Темы ПДД</h1><section class="card list">${TOPICS.map((t, k) => { const l = range(0, 800).filter(i => Q[i].tp.includes(k)), ok = l.filter(i => st.ans[i]).length; return `<a href="#/topic/${k}"><span class="tx"><b>${esc(t)}</b><span class="bar" style="display:block;margin-top:9px"><i style="width:${ok / l.length * 100}%"></i></span></span><span class="pill">${ok} / ${l.length}</span>${ico('next')}</a>`; }).join('')}</section></div>`, 'Темы');
}
function crownsPage() {
  const c = crowns(), l = level(), nx = LEVELS[l + 1];
  page(`<div class="stack"><h1>Мои короны</h1><section class="crowntop">${cat('happy')}<div><h2>${LEVELS[l][1]}</h2><p>${plural(c, 'корона', 'короны', 'корон')} из 55</p><div class="bar" style="background:#fff"><i style="width:${nx ? (c - LEVELS[l][0]) / (nx[0] - LEVELS[l][0]) * 100 : 100}%"></i></div><p class="small">${nx ? `До уровня «${nx[1]}» осталось: ${nx[0] - c}` : 'Выше некуда, красотка, это вершина'}</p></div></section>
    <section class="card list">${ACH.map(([id, n, d, f, m]) => `<div class="it ${st.got[id] ? '' : 'off'}"><span class="chip">${ico('crown')}</span><span class="tx"><b>${n}</b><span>${d}</span></span>${st.got[id] ? '<span class="pill ok">Получена</span>' : `<span class="pill">${Math.min(f(), m)} / ${m}</span>`}</div>`).join('')}</section>
    <section class="card stack"><div><h2>Короны за билеты</h2><p class="muted">Реши билет без ошибок, кисунь, и корона твоя</p></div><div class="tcr">${range(1, 40).map(t => `<a class="${st.best[t] === 20 ? 'on' : ''}" href="#/t/${t}" aria-label="Билет ${t}">${ico('crown')}${t}</a>`).join('')}</div></section></div>`, 'Короны');
}
function profile() {
  page(`<div class="stack"><h1>${st.name || nick ? esc(st.name || nick) : 'Профиль'}</h1><section class="card stats"><div><b>${ticketsDone()}/40</b><span>билетов</span></div><div><b>${known()}/800</b><span>вопросов знаешь</span></div><div><b>${crowns()}</b><span>корон</span></div><div><b>${streak()}</b><span>дней подряд</span></div></section>
    ${nick ? `<section class="card"><b>Твой ник: ${esc(nick)}</b><p class="muted small" id="syncs">${syncText()}</p><p class="muted small">Введи этот ник и пароль на другом устройстве, и прогресс появится там.</p><div class="row"><button type="button" class="link" data-do="syncnow">Сохранить сейчас</button><button type="button" class="link" data-do="logout">Выйти</button></div></section>` : ''}
    <form class="card" id="nm"><label for="nmi"><b>Как тебя называть, солнышко?</b></label><div class="field"><input id="nmi" maxlength="24" autocomplete="given-name" value="${esc(st.name)}" placeholder="Кисуня"><button class="btn">Сохранить</button></div></form>
    <section class="card list">${item('#/crowns', 'crown', 'Мои короны', LEVELS[level()][1])}${item('#/errors', 'oops', 'Мои ошибки', 'Исправлено: ' + st.fixed, errN() || '')}${item('#/exam', 'timer', 'Пробные экзамены', `Сдано ${st.passed} из ${st.exams}`)}</section>
    <section class="card"><p class="muted small">${nick ? 'Если стереть прогресс, малышка, он пропадёт на всех устройствах с этим ником.' : 'Малышка, прогресс хранится только в этом браузере. На другом телефоне или после очистки истории его не будет.'}</p><button type="button" class="link" data-do="reset">Стереть прогресс</button></section></div>`, 'Профиль');
  $('#nm').onsubmit = e => { e.preventDefault(); st.name = $('#nmi').value.trim(); st.tn = Date.now(); save(); profile(); toast('Запомнила, зайка'); };
}
const NAV = [['', 'home', 'Главная'], ['practice', 'doc', 'Билеты'], ['crowns', 'crown', 'Короны'], ['profile', 'user', 'Профиль']];
function chrome(r) {
  const a = NAV.map(([h, i, t]) => `<a href="#/${h}" ${h === r || (h === 'practice' && r === 'topics') ? 'aria-current="page"' : ''}>${ico(i)}<span>${t}</span></a>`).join('');
  $('#tabs').innerHTML = a;
  $('#top').innerHTML = `<a class="logo" href="#/">${cat('open')}Мур·ПДД</a><nav aria-label="Главное меню">${a.replace(/<svg.*?<\/svg>/g, '')}</nav>${streak() ? `<span class="streak">${ico('fire')}${plural(streak(), 'день', 'дня', 'дней')}</span>` : ''}`;
}
$('#foot').innerHTML = 'Неофициальный тренажёр. Вопросы: экзаменационные билеты ГАИ для категорий A, B, M (редакция базы: сентябрь 2026). Объяснения написаны простым языком и не заменяют текст ПДД.';
function route(quiet) {
  const r = location.hash.replace(/^#\/?/, '');
  document.body.classList.remove('playing'); if ($('#zoom').open) $('#zoom').close();
  chrome(r);
  document.body.classList.toggle('locked', !!CLOUD && !nick);
  if (CLOUD && !nick) { S = null; return welcome(); }   // без входа доступен только экран входа
  if (valid(r)) openQuiz(r);
  else { S = null; ({ practice, topics, crowns: crownsPage, profile }[r] || home)(); }
  if (quiet !== true) scrollTo(0, 0);
}
addEventListener('hashchange', () => { route(); app.focus({ preventScroll: true }); });
if (!Q || !Q.length) app.innerHTML = '<p class="boot">Не загрузились билеты. Проверь, что рядом лежит файл data/questions.js</p>'; else { route(); if (nick) sync().then(ok => { if (ok && !S) route(true); }); }
})();
