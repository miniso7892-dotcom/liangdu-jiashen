/* 全站共用的图标与地图上的船、马、行人。
   ICON：按钮用的图标，泥金勾线、矿物色平涂，图样在 icons.js；MJ.icon(按钮, 名) 把图标加在文字前面，此后别处照旧用 textContent 改文字，图标不受影响。
   TOK：航程所用的船、马、行人，底图在 _制作/绘画原件/航程图标/，由 _制作/备航程图标.py 抠成 art/tokens.webp。帆布用本色，船属哪一国看桅顶的旗；没有船桅的，衣衫淡淡染上该国的颜色。 */
(() => {
'use strict';
const M = window.MJ, $ = id => document.getElementById(id);
const S = window.ICONSET, L = S; // 图样在 icons.js；小样 24 格，大样 48 格（放到 28 像素以上时用）
const svg = (n, c = 'ic', big = 0) => { const q = S[n], l = big && q.l; return `<svg class="${c}${l ? ' big' : ''}" viewBox="0 0 ${l ? '48 48' : '24 24'}" aria-hidden="true">${l || q.s}</svg>`; };
/* 播放、前后两件：实心的三角与竖条，边略收腰。页面里原有的几组一并换成同一套 */
const SOLID = Object.fromEntries(Object.entries({ prev: 'play_prev', next: 'play_next', a: 'play_a', b: 'play_b' }).map(([k, n]) => [k, svg(n, 'pk ' + k)]));
for (const b of document.querySelectorAll(':is(#keys,#b-keys,#s-keys,#vw-keys,#g-keys) button')) { const k = b.id.replace(/^.*-/, ''); b.innerHTML = k === 'play' ? SOLID.a + SOLID.b : SOLID[k]; }
/* 图标由 marks.js 现画成小图，一枚要十几毫秒。书封盖着时先留好空位，脚本齐了再趁空闲一枚一枚补上，看得见的在先；没有书封时照旧当场画 */
const todo = [], blank = (n, c, big) => { const q = S[n], d = window.KAI && !KAI.all && window.BOOK?.on && q && Object.getOwnPropertyDescriptor(q, big && 'l' in q ? 'l' : 's'); return d?.get ? `<svg class="${c}${big && 'l' in q ? ' big' : ''}" viewBox="0 0 ${big && 'l' in q ? '48 48' : '24 24'}" aria-hidden="true" data-kong="${n}"></svg>` : ''; };
const paint = e => { const n = e.dataset.kong; if (!n) return; e.removeAttribute('data-kong'); e.innerHTML = e.classList.contains('big') ? S[n].l : S[n].s; };
const put = (b, n, big) => { const h = blank(n, 'ic', big); if (h) todo.push(b); return h || svg(n, 'ic', big); };
addEventListener('mj-all', () => { const idle = window.requestIdleCallback || (f => setTimeout(() => f({ timeRemaining: () => 8 }), 30)), root = document.documentElement; let rank = false; const step = d => { if (!rank) { rank = true; todo.sort((a, b) => !!b.offsetParent - !!a.offsetParent); } do { const e = todo.shift()?.querySelector('svg[data-kong]'); if (e) paint(e); } while (todo.length && d.timeRemaining() > 6); if (todo.length) idle(step, { timeout: 120 }); }; const go = () => root.classList.contains('ready') ? idle(step, { timeout: 120 }) : setTimeout(go, 60); if (todo.length) go(); });
/* 文字搬进 span，别处读写 textContent 时只动这一段 */
function icon(b, n, big) {
  if (!b || !L[n]) return b; if (b.tx) { b.querySelector('svg').outerHTML = put(b, n, big); return b; } const s = document.createElement('span'); s.className = 'tx'; s.append(...b.childNodes); b.innerHTML = put(b, n, big); b.append(s); b.classList.add('icb'); b.tx = s;
  Object.defineProperty(b, 'textContent', { configurable: true, get: () => s.textContent, set: v => { s.textContent = v; b.pick?.(v); } }); return b;
}
for (const [id, n] of Object.entries({ mapbtn: 'map', seabtn: 'sea', open: 'chron', warbtn: 'swords', topicbtn: 'people', showbtn: 'show' })) icon(document.getElementById(id), n);
for (const [id, n] of Object.entries({ textbtn: 'text', songbtn: 'songs', music: 'music', follow: 'follow', speed: 'pace', srcbtn: 'src', refollow: 'follow', enter: 'eye', watch: 'swords', 'b-plan': 'plan', 'b-field': 'swords', 'b-auto': 'follow', 'b-pace': 'pace', 'b-in': 'eye', 'b-src': 'src', 'b-song': 'songs', 'v-war': 'swords', 'v-in': 'eye', 'v-src': 'src', 'v-go': 'x_place', 's-src': 'src', 's-song': 'songs', 's-snd': 'music', 's-bare': 'bare', 'vw-auto': 'feet', 'vw-src': 'src', 'vw-snd': 'music', 's-in': 'eye', 'vw-bare': 'bare', 'vw-out': 'back', 'b-close': 'back', 's-close': 'back', 's-more': 'x_city', 'n-src': 'src' })) icon(document.getElementById(id), n);
/* 题头与小卡的类别用大样；几处面板由后面的脚本建成，等页面齐了再加 */
const heads = q => { for (const [s, n] of Object.entries(q)) document.querySelectorAll(s).forEach(b => icon(b, n, 1)); };
heads({ '#c-type': 'x_city', '#n-kind': 'x_nation', '#v-g': 'x_event', '#ch': 'chron', '#wh': 'swords', '#sh': 'show', '#xh': 'text', '#src-h': 'src', '#g-h': 'songs', '#topic header>span': 'people' });
/* 小卡的类别随内容换：国家、人物、宗教、文化各一枚；大事与能观战的分开；专题图上的说明用该专题的图标 */
$('n-kind').pick = v => icon($('n-kind'), { 人物: 'people', 宗教: 'm_faith', 文化: 'm_culture' }[v] || 'x_nation', 1);
$('v-g').pick = () => queueMicrotask(() => icon($('v-g'), $('v-war').hidden ? 'x_event' : 'x_field', 1));
addEventListener(window.KAI ? 'mj-all' : 'DOMContentLoaded', () => { heads({ '#mapbox h2': 'map', '#mcard header>span': 'x_event' }); const b = $('mcard'), k = b?.querySelector('header>span'); if (k) k.pick = () => queueMicrotask(() => { const m = document.querySelector('#mapbox [data-m][aria-pressed=true]')?.dataset.m; icon(k, b.querySelector('footer .main') ? 'x_field' : b.querySelector('.foes') ? 'swords' : m && m !== 'map' ? 'm_' + m : 'x_event', 1); }); });

/* ---------- 船、马、行人 ---------- */
const TOK = {"walk":[0,0,109,200],"horse":[113,0,203,200],"peng":[320,0,240,109],"west":[564,0,240,189],"junk":[0,204,240,189],"camel":[244,204,212,200],"horseW":[460,204,206,200],"walkW":[670,204,104,200],"fluyt":[0,408,240,192],"koch":[244,408,240,183],"canoe":[488,408,240,126]};
/* 画在图上的高度、脚底或吃水线所在（占全高的比例） */
const SIZE = { walk: [42, .98], walkW: [40, .98], horse: [39, .985], horseW: [39, .985], camel: [41, .985], peng: [23, .90], canoe: [26, .80], koch: [38, .93], west: [42, .95], fluyt: [42, .95], junk: [42, .95] };
const MAST = { west: .458, fluyt: .417, junk: .558, koch: .504 }; /* 主桅在全宽的几成处，旗挂在桅顶 */
let im = null; const made = new Map(), wait = [], flags = new Map();
/* 旗：真有图样的用图样，没有的用一面素色长旗。风从船后来，旗往船头飘 */
function bunting(f) { if (!f?.src) return null; let i = flags.get(f.src); if (!i) { flags.set(f.src, i = new Image()); i.onload = () => { i.ok = true; M.dirty?.(); }; M.flag(i, f.src); } return i.ok ? i : null; }
function hoist(Y, f, x, y, s, t = 0) { // (x, y) 为桅顶，s 为旗高
  const i = bunting(f), long = !f.src, w = s * (long ? 2.3 : Math.min(1.6, Math.max(1.15, i ? i.width / i.height : 1.5))), h = long ? s * .72 : s, n = 10, wv = u => Math.sin(u * 5.2 - t * 5) * s * .11 * u, top = y - s * 1.02; Y.save(); Y.lineCap = Y.lineJoin = 'round';
  Y.beginPath(); Y.moveTo(x, y + 1); Y.lineTo(x, top - s * .10); Y.strokeStyle = 'rgba(8,14,27,.9)'; Y.lineWidth = s * .24; Y.stroke(); Y.strokeStyle = '#c9a56a'; Y.lineWidth = s * .10; Y.stroke();
  const edge = () => { Y.beginPath(); for (let k = 0; k <= n; k++) Y.lineTo(x + w * k / n, top + wv(k / n) + (long ? h * .32 * k / n : 0)); for (let k = n; k >= 0; k--) Y.lineTo(x + w * k / n, top + h + wv(k / n) - (long ? h * .32 * k / n : 0)); Y.closePath(); }; edge(); Y.strokeStyle = 'rgba(8,14,27,.9)'; Y.lineWidth = s * .20; Y.stroke();
  if (i) { for (let k = 0; k < n; k++) Y.drawImage(i, i.width * k / n, 0, i.width / n, i.height, x + w * k / n, top + wv((k + .5) / n), w / n + .35, h); } else { edge(); Y.fillStyle = `rgb(${f.c || [200, 190, 160]})`; Y.fill(); } Y.restore();
}
/* 旗图载入后再画 */
const flagReady = (f, go) => { if (!f?.src || bunting(f)) return go(); flags.get(f.src).addEventListener('load', go, { once: true }); };
function load() { if (im) return; im = new Image(); im.onload = () => { im.ok = true; wait.splice(0).forEach(f => f()); M.dirty?.(); }; im.src = M.asset('art/tokens.webp'); }
/* 一枚：白处按颜色染，外描一圈深线，免得在淡色地面上看不清 */
function token(n, c) {
  const key = n + c + M.DPR; let m = made.get(key); if (m) return m; if (!TOK[n]) return null; load(); if (!im.ok) return null;
  const [sx, sy, sw, sh] = TOK[n], [H, foot] = SIZE[n], k = Math.min(sh, H * 1.25 * Math.max(2, M.DPR * 1.5)) / sh, w = Math.round(sw * k), h = Math.round(sh * k), p = Math.ceil(h * .05), t = document.createElement('canvas'); t.width = w; t.height = h; const g = t.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
  if (!(n in MAST)) { const d = g.getImageData(0, 0, w, h), a = d.data, kf = .34, f = c.map(v => (v * kf + 250 * (1 - kf)) / 238); for (let i = 0; i < a.length; i += 4) { if (a[i + 3] < 8) continue; const hi = Math.max(a[i], a[i + 1], a[i + 2]), lo = Math.min(a[i], a[i + 1], a[i + 2]), u = Math.min(1, Math.max(0, (.36 - (hi - lo) / (hi || 1)) / .16)) * Math.min(1, Math.max(0, (hi - 120) / 80)); if (u > 0) for (let j = 0; j < 3; j++) a[i + j] = a[i + j] * (1 - u + u * f[j]); } g.putImageData(d, 0, 0); }
  m = document.createElement('canvas'); m.width = w + p * 2; m.height = h + p * 2; const q = m.getContext('2d'); for (let i = 0; i < 12; i++) q.drawImage(t, p + Math.cos(i * Math.PI / 6) * p * .62, p + Math.sin(i * Math.PI / 6) * p * .62); q.globalCompositeOperation = 'source-in'; q.fillStyle = 'rgba(8,14,27,.88)'; q.fillRect(0, 0, m.width, m.height); q.globalCompositeOperation = 'source-over'; q.drawImage(t, p, p);
  if (n in MAST) m.mast = (p + w * MAST[n]) / m.width - .5;
  Object.assign(m, { h: H * m.height / h, w: H * m.width / h, foot: (p + h * foot) / m.height, wet: !/walk|horse|camel/.test(n) }); made.set(key, m); return m;
}
/* 以脚底或吃水处为准画到 (x, y)；水上的在船脚添两道浪 */
function stamp(Y, m, x, y, dir, k, t = 0, seed = 0, flag = null) {
  const w = m.w * k, h = m.h * k, sea = m.wet, by = sea ? Math.sin(t * 1.5 + seed * 7) * .8 : -Math.abs(Math.sin(t * 5)) * 1.1; Y.save(); Y.translate(x, y + by); if (sea) Y.rotate(Math.sin(t * 1.1 + seed) * .035); else Y.rotate(Math.sin(t * 5) * .018); Y.scale(dir, 1); Y.drawImage(m, -w / 2, -h * m.foot, w, h); if (flag && m.mast !== undefined) hoist(Y, flag, m.mast * w, -h * m.foot + h * .045, h * .185, t); Y.restore();
  if (!sea) return; Y.save(); Y.lineCap = 'round'; for (const [dy, a, s] of [[0, .85, .5], [3.2 * k, .45, .36]]) { Y.beginPath(); for (let i = 0; i <= 14; i++) { const u = i / 14 * 2 - 1, X = x + u * w * s - dir * dy * .8, V = y + dy + Math.sin(i * 1.35 + t * 2.4 * dir) * .95 * k; i ? Y.lineTo(X, V) : Y.moveTo(X, V); } Y.strokeStyle = `rgba(214,226,232,${a})`; Y.lineWidth = 1.15 * k; Y.stroke(); } Y.restore();
}
/* 静态的一枚，连旗画好，用在目录和进度条上 */
function dressed(m, flag) { if (!flag || m.mast === undefined || flag.src && !bunting(flag)) return m; const c = document.createElement('canvas'), up = Math.round(m.height * .19), sx = m.width / m.w; c.width = m.width; c.height = m.height + up; const g = c.getContext('2d'); g.drawImage(m, 0, up); hoist(g, flag, (m.mast + .5) * m.width, up + m.height * .045, m.height * .185, .4); return Object.assign(c, { w: m.w, h: c.height / sx, wet: 1 }); }
/* 停留处的编号：一枚素圆。正到的一处金底，走过的象牙白底，没到的只留空圈 */
function badge(Y, x, y, R, n, cur, past) {
  const { INK } = M; Y.save(); Y.translate(x, y); Y.beginPath(); Y.arc(0, 0, R + 1.4, 0, 7); Y.fillStyle = INK(.8); Y.fill(); Y.beginPath(); Y.arc(0, 0, R, 0, 7); Y.fillStyle = cur ? '#e2c482' : past ? '#e9e2d0' : 'rgba(13,21,39,.94)'; Y.fill(); if (!cur && !past) { Y.lineWidth = 1; Y.strokeStyle = 'rgba(247,239,220,.7)'; Y.stroke(); }
  Y.font = `700 ${(R * 1.2).toFixed(1)}px ${getComputedStyle(document.body).getPropertyValue('--display') || 'serif'}`; Y.textAlign = 'center'; Y.textBaseline = 'alphabetic'; Y.fillStyle = cur || past ? '#121c32' : '#f7efdc'; Y.fillText(n, 0, R * .43); Y.restore();
}
Object.assign(M, { icon, badge, ICONS: L, svgOf: (n, big = n === 'sea') => S[n] ? svg(n, 'ic', big) : SOLID[n], playKey: () => SOLID.a + SOLID.b, token, stamp, dressed, flagReady, tokenReady: f => { load(); im.ok ? f() : wait.push(f); } });
document.head.append(Object.assign(document.createElement('style'), { textContent: `
/* 图标：线色 --il，底色 --ig；.ic-paper 里改作羊皮纸上的深褐线。r 朱砂 b 石青 g 石绿 y 赭石 w 象牙白，大写为背光一侧。平时略收颜色，指到、选中转亮，不可用转灰 */
svg.ic,svg.pk{--il:#cdb584;--ig:#0d1628;flex:none;color:var(--il);fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;overflow:visible}svg.ic{width:calc(22px*var(--u,1));height:calc(22px*var(--u,1));filter:saturate(.8) brightness(.95);transition:filter .18s,opacity .18s,color .18s}svg.ic.big{width:calc(34px*var(--u,1));height:calc(34px*var(--u,1));stroke-width:1.6;filter:none}
${[['f', 'currentColor'], ['d', 'var(--ig)'], ['k0', 'var(--ig)'], ['r', '#a8432f'], ['R', '#7d2f22'], ['b', '#3f6f99'], ['B', '#2b4e72'], ['g', '#4f8a72'], ['G', '#356554'], ['y', '#b98d4c'], ['Y', '#8f6836'], ['w', '#efe5cf'], ['W', '#cdbb94']].map(([c, v]) => `:is(svg.ic,svg.pk) .${c}{fill:${v}}`).join('')}:is(svg.ic,svg.pk) .n{stroke:none}svg.ic .k{stroke:var(--ig)}svg.ic .h{fill:var(--ig);stroke:var(--ig)}svg.ic .i{stroke:#efe5cf}svg.ic .r0{stroke:#a8432f}svg.ic .t{stroke-width:.8}svg.big .t{stroke-width:.95}
:is(button,a):hover>svg.ic{--il:#f3dfae;filter:brightness(1.12)}:is([aria-pressed=true],[aria-current],.on)>svg.ic{--il:#eccf90;filter:none}:disabled>svg.ic{filter:grayscale(1);opacity:.4}
.ic-paper svg.ic{--il:#5a4020;--ig:#eadcb9}.ic-paper svg.ic .w.n{stroke:currentColor;stroke-width:.6}.ic-paper :is(button,a):hover>svg.ic{--il:#3a2710}.ic-paper :is([aria-pressed=true],[aria-current],.on)>svg.ic{--il:#4a3216}
svg.pk{color:inherit;fill:currentColor!important;stroke:none;width:calc(24px*var(--u,1))!important;height:calc(24px*var(--u,1))!important}:is(#play,#b-play,#vy-play,#g-play)>svg.pk{width:calc(28px*var(--u,1))!important;height:calc(28px*var(--u,1))!important}
.icb{display:inline-flex;align-items:center;justify-content:center;gap:calc(8px*var(--u,1))}.icb .tx{min-width:0;line-height:1.36;margin:-.18em 0}:is(h2,h3,header>span).icb{justify-content:flex-start;gap:calc(12px*var(--u,1))}
#opts>div{display:flex}#leaf #watch::before{display:none}
#stage #voybox>header>svg.ic{display:block;margin:0 calc(-12px*var(--u,1)) 0 0}html:not(.hz) #mapbox .seg:has(>.icb){display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(100px*var(--u,1)),1fr));gap:0 calc(16px*var(--u,1))!important;justify-items:start}#legend .sym b{width:34px!important;height:34px!important;margin:-5px 0 -5px -6px!important}#stage #vy-dl>*{align-self:start}#stage #vy-dl dt>svg.ic{display:block}
/* 西文、韩文的去处较长，右边开着面板时只留文字，免得碰到图题；战场右上的工具底下压暗一些，图标落在屋舍上也看得清 */
:root.hz #stage:has(:is(#voybox,#topic,#mapbox,#who,#event,#city,#nation,#mcard):not([hidden])) #nav .main .ic{display:none}@container (min-width:760px) and (max-width:1400px){:root.hz #stage:has(:is(#voybox,#topic,#mapbox,#who,#event,#city,#nation,#mcard):not([hidden])) #nav .main{gap:10px!important}:root.hz #stage:has(:is(#voybox,#topic,#mapbox,#who,#event,#city,#nation,#mcard):not([hidden])) #nav .main button{padding:0 3px!important}:root.hz #stage #title h1{font-size:calc(26px*var(--u,1))}}/* 手机上一行放四个去处，间距收紧；字长的语言与正文下面的几项只留文字 */
@container (max-width:759px){#nav .main .icb{padding:0;gap:4px}:root.hz #nav .main .ic,#aside>button:not(#watch)>.ic,:is(#s-opts,#s-src) .ic,:root.hz #vy-opts .ic,#topic header:has(#p-back:not([hidden])) .ic{display:none}}
/* 手机横拿：开着面板时四个入口只留图标，图题让开；正文下面的几项只留文字，好排成一行 */
@container (min-width:760px) and (max-height:480px){#stage:has(:is(#voybox,#topic,#mapbox,#who,#event,#city,#nation,#mcard):not([hidden])) #nav .main{gap:4px!important}#stage:has(:is(#voybox,#topic,#mapbox,#who,#event,#city,#nation,#mcard):not([hidden])) #nav .main button{width:40px;padding:0!important}:root #stage:has(:is(#voybox,#topic,#mapbox,#who,#event,#city,#nation,#mcard):not([hidden])) #nav .main .ic{display:block}#stage:has(:is(#voybox,#topic,#mapbox,#who,#event,#city,#nation,#mcard):not([hidden])) #nav .main .tx{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#stage:has(:is(#voybox,#topic,#mapbox,#who,#event,#city,#nation,#mcard):not([hidden])) #title{visibility:hidden}#aside>button:not(#watch)>.ic{display:none}#aside{gap:0 16px}}
@container (min-width:760px){#b-tools::before{content:"";position:absolute;z-index:-1;inset:calc(-32px*var(--u,1)) calc(-32px*var(--u,1)) calc(-20px*var(--u,1)) calc(-140px*var(--u,1));pointer-events:none;background:linear-gradient(to left,rgba(9,15,29,.8) 82%,transparent);mask-image:linear-gradient(#000 60%,transparent)}#b-title{z-index:2}#b-title::before{content:"";position:absolute;z-index:-1;inset:calc(-32px*var(--u,1)) calc(-56px*var(--u,1)) calc(-64px*var(--u,1)) calc(-32px*var(--u,1));pointer-events:none;background:linear-gradient(to right,rgba(9,15,29,.8) 58%,transparent);mask-image:linear-gradient(#000 76%,transparent)}:root.hz #b-title::before{bottom:calc(-28px*var(--u,1))}}
` }));
})();

