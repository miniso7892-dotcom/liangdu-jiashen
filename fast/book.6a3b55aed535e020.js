/* 书封的开合，图题下的返回按钮，放映的片头与片尾。排在 skin.js 之后。书封的画面与文字在 index.html 的 #book 里（window.BOOK），这里只管动作。
   对外：MJ.book = { open(o), close(), drop(), on, still }。open({ film, view, from, keys }) 返回 Promise，地图露出时兑现；still 为真时地图被整个盖住，不必重画 */
(() => {
const STR = {
  zh: { back: '返回书封', cn: '中国战事　隆庆五年至康熙二十八年', world: '天下大事　一五七一至一六八九', end: '从俺答封贡到尼布楚定界，前后一百一十八年。', endw: '尼布楚订约那年，英格兰议会通过了《权利法案》。', about: '1584年与1644年，同是甲申。展开这幅1571至1722年的动态历史地图，近看明清易代时城池几度易手，远看美洲白银如何经马尼拉运抵福建。' },
  zt: { back: '返回書封', cn: '中國戰事　隆慶五年至康熙二十八年', world: '天下大事　一五七一至一六八九', end: '從俺答封貢到尼布楚定界，前後一百一十八年。', endw: '尼布楚訂約那年，英格蘭議會通過了《權利法案》。', about: '1584年與1644年，同是甲申。展開這幅1571至1722年的動態歷史地圖，近看明清易代時城池幾度易手，遠看美洲白銀如何經馬尼拉運抵福建。' },
  en: { back: 'Back to the Cover', cn: 'China at War · Longqing 5 to Kangxi 28', world: 'World Events · 1571–1722', end: 'From the Ming accord with Altan Khan to the Treaty of Nerchinsk, 118 years passed.', endw: 'The year the Treaty of Nerchinsk was signed, England’s Parliament passed the Bill of Rights.', about: '1584 and 1644 were both Jiashen years in the Chinese calendar. Explore an interactive historical atlas spanning 1571–1722, from cities changing hands during the Ming–Qing transition to the voyage of American silver through Manila to Fujian.' },
  ja: { back: '表紙に戻る', cn: '中国の戦い　隆慶五年から康熙二十八年まで', world: '世界の出来事　一五七一―一六八九', end: 'アルタン・ハンとの講和からネルチンスク条約まで、百十八年。', endw: 'ネルチンスク条約が結ばれた年、イングランド議会は権利章典を可決した。', about: '1584年も1644年も、干支は甲申。1571年から1722年までの動く歴史地図を開き、近くは明清交替のさなかに幾度も主を替えた諸城を、遠くはアメリカ大陸の銀がマニラを経て福建に至る航路をたどる。' },
  ko: { back: '표지로 돌아가기', cn: '중국의 전쟁　융경 5년부터 강희 28년까지', world: '세계의 주요 사건　1571–1722', end: '명과 알탄 칸의 화의에서 네르친스크 조약까지 118년이 흘렀다.', endw: '네르친스크 조약이 체결된 그해, 잉글랜드 의회는 권리장전을 통과시켰다.', about: '1584년과 1644년은 모두 갑신년이었다. 1571년부터 1722년까지의 역사를 담은 움직이는 지도에서 가까이로는 명청 교체기에 여러 차례 주인이 바뀐 성들을, 멀리로는 아메리카의 은이 마닐라를 거쳐 푸젠에 이른 뱃길을 살펴본다.' },
};
const $ = id => document.getElementById(id), M = window.MJ, B = window.BOOK, title = $('title'), root = document.documentElement; if (!M || !title || !B) return;
Object.assign(STR.zh,{cn:'中国史事　隆庆五年至康熙六十一年',world:'天下大事　一五七一至一七二二',end:'从俺答封贡到康熙帝去世，前后一百五十一年。',endw:'这一年，清朝康熙帝去世，波斯都城伊斯法罕陷落。'});
Object.assign(STR.zt,{cn:'中國史事　隆慶五年至康熙六十一年',world:'天下大事　一五七一至一七二二',end:'從俺答封貢到康熙帝去世，前後一百五十一年。',endw:'這一年，清朝康熙帝去世，波斯都城伊斯法罕陷落。'});
Object.assign(STR.en,{cn:'China, 1571–1722',world:'World Events, 1571–1722',end:'The Kangxi emperor died in 1722.',endw:'The Kangxi emperor died the same year Isfahan fell.'});
Object.assign(STR.ja,{cn:'中国史　隆慶五年から康熙六十一年まで',world:'世界の出来事　一五七一から一七二二',end:'康熙帝が崩御。',endw:'この年、康熙帝が崩御し、イスファハーンが陥落した。'});
Object.assign(STR.ko,{cn:'중국사 1571–1722',world:'세계의 주요 사건 1571–1722',end:'1722년 강희제가 세상을 떠났다.',endw:'강희제가 세상을 떠난 해에 이스파한이 함락되었다.'});
const word = () => STR[B.key] || STR.zh;

/* 两个相切的地球，是书封的缩影，用在返回按钮与片尾 */
const TWO = '<svg viewBox="0 0 50 26" aria-hidden="true">' + [13, 37].map(x => `<g fill="none" stroke="currentColor" transform="translate(${x} 13)"><circle r="11.3" pathLength="1"/><path pathLength="1" d="M0-11.3C-6.6-6-6.6 6 0 11.3M0-11.3C6.6-6 6.6 6 0 11.3M-11.3 0H11.3"/></g>`).join('') + '</svg>';
document.head.append(Object.assign(document.createElement('style'), { id: 'pj-css', textContent: `
#pj-back{position:absolute;top:calc(100% + 6px);right:-2px;width:48px;height:44px;display:grid;place-items:center;padding:0;pointer-events:auto;writing-mode:horizontal-tb;color:var(--gold);outline:0;-webkit-tap-highlight-color:transparent;text-shadow:none}
#pj-back.heng{right:auto;left:-6px;top:calc(100% + 2px)}
#pj-back svg{width:36px;height:19px;stroke-width:1.5;opacity:.78;filter:drop-shadow(0 0 2px #0a1120) drop-shadow(0 0 1px #0a1120);transition:opacity .18s}#pj-back path{stroke-width:1.1;stroke-opacity:.7}
#pj-back b{position:absolute;left:calc(100% + 4px);top:50%;transform:translateY(-50%);font:600 13.5px/1.5 var(--display);letter-spacing:.06em;white-space:nowrap;color:var(--ivory);text-shadow:0 0 6px #0a1120,0 0 2px #0a1120,0 0 1px #0a1120;opacity:0;transition:opacity .18s;pointer-events:none}
#pj-back:focus-visible{box-shadow:inset 0 0 0 2px var(--gold)}#pj-back:focus-visible :is(b,svg){opacity:1}@media (hover:hover){#pj-back:hover :is(b,svg){opacity:1}}
:is(body.show,body.cover,body.coda) #pj-back,#stage:has(#mapbox:not([hidden])) #pj-back{display:none}
@container (max-height:480px){#pj-back{display:none}}
#pj-two{width:min(15cqh,24cqw,130px);color:var(--gold)}#pj-two svg{display:block;width:100%;stroke-width:.7}#pj-two path{stroke-width:.45;stroke-opacity:.65}
@media (prefers-reduced-motion:no-preference){body.coda #pj-two :is(circle,path){stroke-dasharray:1;animation:pj-draw 1.6s 1.2s cubic-bezier(.4,0,.3,1) both}body.coda #pj-two path{animation-delay:1.9s}body.coda #coda p{animation:pj-sign .8s 3.1s both}}
@keyframes pj-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes pj-sign{from{opacity:0}}
` }));
const el = (t, id, h = '') => { const e = document.createElement(t); e.id = id; e.innerHTML = h; return e; };
const back = el('button', 'hou', '<b aria-hidden="true" style="font-weight:inherit"></b>'), name = back.querySelector('b'); back.type = 'button'; back.dataset.raw = ''; (document.querySelector('#menu .g') || title).append(back);
back.onclick = e => { if (M.showing || B.on) return; const o = { from: back, keys: !e.detail }; Promise.race([B.pics(), new Promise(r => setTimeout(r, 900))]).then(() => { if (!M.showing) open(o); }); }; // 带事件名打开的，书封的图可能还没取来，稍等一下
new ResizeObserver(() => back.classList.toggle('heng', !getComputedStyle(title).writingMode.startsWith('vertical'))).observe(title);
const coda = $('coda'); if (coda) coda.querySelector('p').before(el('div', 'pj-two', TWO));
const endings = coda ? [['.t-cn', 'end'], ['.t-w', 'endw']].map(([q, k]) => [coda.querySelector(q), k]).filter(v => v[0]) : []; endings.forEach(([n]) => { n.dataset.raw = ''; });

/* ---------- 书封 ---------- */
const book = B.el, cls = book.classList, calm = M.REDUCED, HOLD = 4600, OUT = 1260, PART = 680, BACK = 420; // 放映时停留多久；点按到退尽；点按到地图开演；返回时淡入（毫秒）
const q = s => book.querySelector(s), ball = q('.bk-l .bk-e'), leaves = [...book.querySelectorAll('.bk-lf')];
let film = false, leaving = false, want = !!B.want, was = !calm, from = null, held = [], timer = 0, opened = null, run = 0;
const later = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); }, clamp = v => Math.max(0, Math.min(1, v)), ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
const still = v => { held.forEach(n => { n.inert = false; }); held = v ? [...book.parentElement.children].filter(n => n !== book && !n.inert) : []; held.forEach(n => { n.inert = true; }); }; // 书封开着时，底下的按钮不接焦点
const clean = () => { cancelAnimationFrame(run); cls.remove('is-in', 'is-out', 'is-back', 'is-film', 'is-want'); for (const n of [book, ball, q('.bk-l')]) n.removeAttribute('style'); for (const n of leaves) n.removeAttribute('style'); };
// 回访可在书封重新搭配，普通开卷和已有分享链接照旧直接入图。
let chooseStyle53=false;
const style53=document.createElement('button');
style53.id='bk-style53';style53.type='button';style53.setAttribute('aria-haspopup','dialog');
style53.innerHTML='<svg width="22" height="20" viewBox="0 0 26 23" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="m2 6 11-5 11 5-11 5zM2 11l11 5 11-5M2 16l11 5 11-5"/><path fill="currentColor" opacity=".4" stroke="none" d="m3 6 10-4.5L23 6l-10 4.5z"/></svg><span></span>';
function showStyle53(){
 const label=({zh:'地图风格',zt:'地圖風格',ja:'地図の表示',ko:'지도 스타일',en:'Map style'})[B.key]||'地图风格';
 style53.hidden=!M.xuan||M.xuan.due();
 style53.querySelector('span').textContent=label;
 style53.title=style53.textContent;
 style53.setAttribute('aria-label',style53.textContent);
}
style53.addEventListener('click',ev=>{
 ev.stopPropagation();
 if(!B.on||!B.ready||leaving||film)return;
 chooseStyle53=true;close();
});
// 书封原有快捷键登记在窗口捕获阶段。这里只让新入口和公告按钮一样接收系统按键。
q('.bk-in').append(style53);
const skin53=document.createElement('style');
skin53.textContent='#book #bk-style53{display:inline-flex;align-items:center;gap:8px;position:absolute;z-index:5;right:max(env(safe-area-inset-right),2.65%);top:max(env(safe-area-inset-top),2%);color:var(--au);font:600 clamp(14px,1.03vw,19px)/1.35 var(--display);letter-spacing:.06em;min-height:42px;padding:3px 5px;pointer-events:auto;cursor:pointer;background:transparent;border:0}#book #bk-style53:hover,#book #bk-style53:focus-visible{color:var(--iv)}#book #bk-style53:focus-visible{outline:1px solid var(--au);outline-offset:2px}#book:not(.is-ready) #bk-style53,#book.is-film #bk-style53,#book.is-out #bk-style53,#book #bk-style53[hidden]{display:none}#book:has(#bk-style53:hover) .bk-go :is(svg,i){transform:none}#book.is-ready:has(#bk-style53:hover) .bk-go i{transform:scaleX(0)}@container(max-width:650px) or (max-height:560px){#book #bk-style53 span{display:none}#book #bk-style53{min-width:42px;justify-content:center;top:max(env(safe-area-inset-top),0px);right:max(env(safe-area-inset-right),4px)}}';
document.head.append(skin53);showStyle53();

function open(o = {}) {
  if (B.on) return Promise.resolve(); B.load(); clean(); film = !!o.film; from = o.keys ? o.from : null; was = !film && M.playing; M.play(false); B.on = true; leaving = want = false; chooseStyle53=false;showStyle53();still(!film); cls.toggle('is-film', film); book.hidden = false;
  if (film) { const l = (B.STR[B.key] || B.STR.zh).f; /* 片头与开幕同一写法：起讫年份的中国与世界 */ q('.bk-film').replaceChildren(...l.map(x => Object.assign(document.createElement('span'), { textContent: MJ.filmYears ? x.replace('1571', MJ.filmYears[0]).replace('1722', MJ.filmYears[1]) : x }))); cls.add('is-in'); later(close, HOLD); }
  else { cls.add('is-back'); later(() => cls.remove('is-back'), BACK); if (o.keys) q('.bk-go').focus({ preventScroll: true }); }
  return new Promise(r => { opened = r; });
}
/* 地图里的地球此刻在哪里、多大。镜头不在全球一图时取不到，地球朝当前所看的地方推近，随即隐去 */
const live = () => { try { const v = M.globe(); if (v.g < .999) return null; const c = M.proj(66, 30), [x, y] = M.S(M.cam.x, M.cam.y), a = Math.abs(M.cam.x - c[0]) * M.scale(), b = Math.abs(M.cam.y - c[1]) * M.scale(); return a + b > 60 ? null : { x, y, r: 1007.226 * M.scale() }; } catch (e) { return null; } };
/* 镜头所看的地方落在书封地球的哪一点（以球半径计，球心东经66、北纬30）。由镜头位置反查经纬度，先疏后密 */
const aim = () => { try { let b = [1e9, 66, 30]; const look = (l0, l1, p0, p1, d) => { for (let l = l0; l <= l1; l += d) for (let p = p0; p <= p1; p += d) { const c = M.proj(l, p), e = Math.hypot(c[0] - M.cam.x, c[1] - M.cam.y); if (e < b[0]) b = [e, l, p]; } }; look(-24, 156, -56, 80, 4); look(b[1] - 4, b[1] + 4, b[2] - 4, b[2] + 4, .5);
  const D = Math.PI / 180, l = (b[1] - 66) * D, p = b[2] * D, s = Math.sin(30 * D), c = Math.cos(30 * D); return s * Math.sin(p) + c * Math.cos(p) * Math.cos(l) > .15 ? [Math.cos(p) * Math.sin(l), s * Math.cos(p) * Math.cos(l) - c * Math.sin(p)] : [0, 0]; } catch (e) { return [0, 0]; } };
/* 退去。封面还合着就一边翻开一边推近，耗时一样。年份、镜头照旧；原来在播的接着播。借这一下点按放出配乐 */
function close() {
  if (!B.on || leaving) return; if (!B.ready) { want = true; cls.add('is-want'); return; } leaving = true; if (navigator.userActivation?.hasBeenActive !== false) M.unlock?.(); cls.remove('is-back', 'is-want');
  const go = () => { const w = was, on = opened; opened = null; const jie = () => { if (M.jie?.due() && !M.jie.skipped) M.jie.open(() => { if (w) M.play(true); on?.(); }); else { if (w) M.play(true); on?.(); } }; if (!film&&M.xuan&&(chooseStyle53||M.xuan.due())) M.xuan.open(jie); else jie(); chooseStyle53=false; }; if (calm) { cls.add('is-out'); go(); later(shut, 260); return; }
  for (const n of leaves) { const a = n.getAnimations()[0], k = a?.effect.getComputedTiming(); if (a && k.progress !== null && k.progress < 1 && cls.contains('is-in')) { const t = getComputedStyle(n).transform, r = n.matches('.a') ? -90 : 90; n.style.animation = 'none'; n.style.visibility = 'visible'; n.animate([{ transform: t === 'none' ? 'rotateY(0deg)' : t }, { transform: `rotateY(${r}deg)` }], { duration: 620, easing: 'cubic-bezier(.45,.05,.4,1)', fill: 'forwards' }); } else n.style.visibility = 'hidden'; }
  const inner = q('.bk-in'); cls.add('is-out'); for (const a of inner.getAnimations()) a.finish();
  const sb = book.getBoundingClientRect(), w = ball.offsetWidth, z = book.offsetWidth / sb.width || 1, bb = ball.getBoundingClientRect(), x0 = (bb.left + bb.width / 2 - sb.left) * z, y0 = (bb.top + bb.height / 2 - sb.top) * z; q('.bk-l').style.zIndex = 1; const page = q('.bk-l'); page.style.contain = 'none';
  const at = live() ? [0, 0] : aim(), near = 2.5; const t0 = performance.now(); let played = false; const step = now => {
    const t = now - t0, g = live(), k = ease(clamp((t - 40) / 860)), s = g ? 2 * g.r / w : near, x = g ? g.x : book.offsetWidth / 2 - at[0] * near * w / 2, y = g ? g.y : book.offsetHeight / 2 - at[1] * near * w / 2; // 地图的镜头若在动，逐帧跟着它
    ball.style.transform = `translate(${((x - x0) * k).toFixed(2)}px,${((y - y0) * k).toFixed(2)}px) scale(${Math.exp(Math.log(s) * k).toFixed(4)})`;
    if (!g) ball.style.opacity = (1 - clamp((t - 420) / 380)).toFixed(3); /* 近看某地时，一边推向那里一边隐去，再化入地图 */ book.style.opacity = (1 - (g ? clamp((t - 800) / 420) : clamp((t - 560) / 560))).toFixed(3); if (!played && t >= PART) { played = true; go(); }
    if (t < OUT) run = requestAnimationFrame(step); else shut(); }; run = requestAnimationFrame(step); later(() => { if (!played) { played = true; go(); } shut(); }, OUT + 900); // 页面不在前台时逐帧停住，这里兜底
}
function shut() { if (!B.on) return; clearTimeout(timer); B.on = leaving = false; book.hidden = true; leaves.forEach(n => n.getAnimations().forEach(a => a.cancel())); clean(); still(false); if (from) from.focus({ preventScroll: true }); from = null; }
const quit = () => { opened = null; shut(); }; // 中途退出放映，立即撤去
B.close = close; // 点按、按键、滚轮在 book_head.html 里接，都转到这里
B.pics = () => { B.load(); return Promise.all([...book.querySelectorAll('img')].map(n => n.decode().catch(() => {}))); };
/* 网址里带的不是事件名（旧链接、误带的锚点）：book_head.html 那时还没有事件表可查，在这里补出书封，同平常打开一样 */
if (!B.on && !window.HUI && !(() => { let h = location.hash.slice(1); if (/^hd=[a-z]/.test(h)) return true; /* hudong：分享的链接，直接到那一处 */ try { h = decodeURIComponent(h); } catch (e) { /* 照原样查 */ } return Object.hasOwn(M.idx, h) || M.world?.news?.some(n => n.t === h); })()) { M.play(false); B.on = true; B.load(); book.hidden = false; cls.add('is-in'); }
if (!B.on) { const go = () => (window.requestIdleCallback || setTimeout)(B.load); root.classList.contains('ready') ? setTimeout(go, 5000) : addEventListener(window.KAI ? 'mj-all' : 'load', () => setTimeout(go, 5000)); for (const n of ['pointerenter', 'focus']) back.addEventListener(n, B.load, { once: true }); }
if (B.on) still(true);
const set = () => { if (B.ready) return; B.ready = true; cls.add('is-ready'); B.say(); if (want) close(); };
if (root.classList.contains('ready')) set(); else new MutationObserver((l, o) => { if (root.classList.contains('ready')) { o.disconnect(); set(); } }).observe(root, { attributes: true, attributeFilter: ['class'] });
M.book = { open, close, drop: quit, get on() { return B.on; }, get still() { return B.on && !leaving; } };

/* ---------- 语言 ---------- */
const say = () => { const l = root.dataset.lang || 'zh', k = l === 'zh' && root.lang === 'zh-Hant' ? 'zt' : l; if (k !== B.key || document.title !== B.STR[B.key].full) B.set(l, k === 'zt'); showStyle53(); const s = word(); name.textContent = s.back; back.setAttribute('aria-label', s.back); for (const [n, w] of endings) n.textContent = s[w].replace(/・/g, '\u2060・\u2060'); /* 人名中点处不折行 */ document.querySelector('meta[name=description]')?.setAttribute('content', s.about); };
new MutationObserver(say).observe(root, { attributes: true, attributeFilter: ['data-lang', 'lang'] }); if (root.dataset.lang) say(); else { const s = word(); name.textContent = s.back; back.setAttribute('aria-label', s.back); }
})();


;

/* 《两度甲申》公告与更新。各栏从新到旧，调换或增减条目时不改界面。
   一组文字依次为简中、英语、日语、韩语，繁中随图转换。日期按北京时间。
   公告可设 until（含当天），不设则长期保留。更正后要再次提醒，可以改 id。 */
const atlasVersion='v'+document.querySelector('meta[name="application-version"]').content;
window.JIASHEN_BULLETIN = {
  notices: [
    {
      id: 'period-531', date: '2026-12-30',
      title: ["从1571年到1722年","From 1571 to 1722","1571年から1722年まで","1571년부터 1722년까지"],
      paragraphs: [["《两度甲申》现已增补1690年至1722年的史事与疆域变迁。开卷后，可沿时间轴连续查阅1571年至1722年的地图。","The atlas now includes events and territorial changes from 1690 to 1722. Open the map to explore one continuous timeline from 1571 to 1722.","1690年から1722年までの出来事と領域の変遷を追加しました。地図を開くと、1571年から1722年までを一つの年表でたどれます。","1690년부터 1722년까지의 사건과 영토 변화를 추가했습니다. 지도를 열면 1571년부터 1722년까지를 하나의 연표에서 살펴볼 수 있습니다."],["如需单独观看新增年代，请在“放映”中选择“1690—1722”。","To view just the new period, choose “1690—1722” in the presentation settings.","追加した期間だけを再生する場合は、上映設定で「1690—1722」を選択してください。","추가된 기간만 보려면 상영 설정에서 ‘1690—1722’를 선택하세요."],["后续将继续核订各地地名与疆界，增补战役演示与实景，并计划增设地图对照功能。","Further work will cover place names and borders, additional battle reconstructions and street-level scenes, and a planned map comparison feature.","今後も地名・境界の考証を進め、戦いの再現や実景を追加します。地図を並べて比較する機能も予定しています。","앞으로도 지명과 경계를 검토하고 전투 재현과 실경을 추가할 예정입니다. 지도를 나란히 비교하는 기능도 준비하고 있습니다."]]
    },
    {
      id: 'errata-1229', date: '2026-12-29',
      title: ["史实勘误与问题反馈","Corrections and feedback","史実の訂正と不具合のご報告","역사적 오류 정정 및 문제 신고"],
      action: 'feedback',
      paragraphs: [
        ["如发现地名、疆界或史事有误，或在使用中遇到问题，请通过站内“意见反馈”提交，也可在《两度甲申》B 站视频评论区留言。","Please report inaccuracies in place names, boundaries or events, as well as technical issues, via Feedback or in the comments on the atlas videos on Bilibili.","地名・境界・史実の誤りや操作上の不具合は、サイト内の「ご意見・ご報告」または Bilibili の『両度甲申』動画のコメント欄でお知らせください。","지명이나 경계, 역사적 사건의 오류 또는 이용 중 발생한 문제는 사이트의 ‘의견 보내기’나 빌리빌리의 《两度甲申》 동영상 댓글로 알려 주시기 바랍니다."],
        ["史实勘误请注明年份、地点及建议更正的内容。如有相关史料，请一并注明出处。","For historical corrections, please specify the year, location and proposed correction. Cite a source if available.","史実の訂正については、年代、場所、訂正内容を明記し、参考となる史料があれば出典もお添えください。","역사적 오류는 연도와 장소, 정정할 내용을 명시하고 관련 사료가 있으면 출처도 함께 밝혀 주시기 바랍니다."],
        ["如遇画面异常或操作故障，请简述操作过程。可使用“截取地图”标注相关位置并附图提交。","For display or interaction issues, describe the steps that led to the problem. Use “Capture map” to mark the affected area and attach the image.","表示や操作の不具合については、発生時の手順をお知らせください。「地図を撮影」で該当箇所を示した画像を添付できます。","화면 표시나 조작에 문제가 발생한 경우 당시의 조작 순서를 적어 주시기 바랍니다. ‘지도 캡처’로 해당 위치를 표시하여 첨부할 수 있습니다."]
      ]
    }
  ],
  changes: [
    {
      id:'release-v53_10',date:'2026-12-31',version:atlasVersion,
      title:["辨诸邦，随船远行","States and ships","諸邦と船旅","여러 영방과 항해"],
      text:["放大神圣罗马帝国，可辨各邦领地与飞地。共主与藩属领地随年份变色。马达加斯加增补了港湾与聚落。远行时可拉近船队，点船查看名册。看图猜史增添了疆域排序。","Zoom in to trace the states and enclaves of the Holy Roman Empire. Colours reflect changes in personal unions and dependencies. Explore Madagascar’s harbours and settlements, inspect individual ships on voyages and put historical borders in order in the map quiz.","神聖ローマ帝国の諸邦と飛び地を見分けやすくしました。同君連合や従属関係に応じて領地の色が変わります。マダガスカルの港と集落を追加しました。船団を拡大して船を選ぶと名簿が開きます。地図クイズでは領域を年代順に並べられます。","신성 로마 제국의 영방과 월경지를 구별하기 쉬워졌습니다. 동군연합과 종속 관계의 변동에 따라 영지의 색이 달라집니다. 마다가스카르의 항구와 취락을 추가했습니다. 항해 중에는 선단을 확대해 배별 명부를 볼 수 있습니다. 지도 퀴즈에 영토를 시대순으로 정렬하는 문제가 추가되었습니다."]
    },{
      id:'release-v53_9_3',date:'2026-12-31',version:'v53.9.3',
      title:["城标的双层金边","Double gold outlines","町の二重の縁取り","도시 표식의 두 겹 금테"],
      text:["点选城镇后，城标外侧会浮现两道细金边，随地图缩放调整间距。城镇与卡片之间的引线已移除。","Selected towns show two fine gold outlines that adjust with zoom. Town cards no longer draw a line to the map.","町を選ぶと、記号の外側に金色の細い縁が二重に現れます。縮尺に応じて線の間隔が変わります。町とカードを結ぶ線を取り除きました。","도시를 선택하면 표식 둘레에 가느다란 금테가 두 겹으로 나타납니다. 지도 배율에 따라 간격이 달라집니다. 도시와 카드를 잇는 선은 없앴습니다."]
    },
    {
      id:'release-v53_9_2',date:'2026-12-31',version:'v53.9.2',
      title:["城标与卡片","Town markers","町の目印","도시 표식"],
      text:["点选城镇，原来的城标会变成金色。放大后，城楼边缘会亮起。","Select a town to highlight its symbol in gold. Zoom in to see a gold edge on the building.","町を選ぶと、地図上の記号が金色になります。拡大すると建物の縁が明るくなります。","도시를 선택하면 기존 표식이 금색으로 바뀝니다. 확대하면 건물 가장자리가 밝아집니다."]
    },
    {
      id:'release-v53_9_1',date:'2026-12-31',version:'v53.9.1',
      title:["地图上的时令与标记","Dates and map markers","地図の年代と目印","지도 속 시기와 표식"],
      text:["点选城镇，细金线和小菱形指向城标。拖动年表，战役、史事、风物、街景和远行的标记随年代出现或隐去。同一座城在不同时期有不同的风物。其他年代的内容仍可从目录查阅。","A fine gold line and a small diamond point to the selected town. Battles, events, local scenes, street views and journeys now appear on the map in their own periods. The catalogue still covers all dates.","町を選ぶと、細い金線と小さな菱形がその位置を示します。戦い、出来事、風物、街並み、旅の目印は、年表の年代に合わせて現れたり消えたりします。ほかの年代の項目は目録から引き続き閲覧できます。","도시를 선택하면 가느다란 금빛 선과 작은 마름모가 위치를 가리킵니다. 전투, 사건, 풍물, 거리 풍경과 여정의 표식은 해당 시기에만 나타납니다. 다른 시기의 내용도 목록에서 찾아볼 수 있습니다."]
    },
    {
      id:'release-v53_9',date:'2026-12-31',version:'v53.9',
      title:["卫拉特与西非","The Oirats and West Africa","オイラトと西アフリカ","오이라트와 서아프리카"],
      text:["放大地图，可看卫拉特各部的牧地和西非各国。文化图上分列希腊、阿尔巴尼亚、罗马尼亚和琉球等地。点选城镇或周围的土地，可以读到当地的介绍。外交图分列土默特与察哈尔的往来，战争图按年份显示参战各方。东北一带的选曲和卡片的定位也作了调整。","Zoom in for Oirat pastures and West African kingdoms. The culture map distinguishes Greek, Albanian, Romanian and Ryukyuan regions, among others. Select a town or the surrounding land for details. Diplomacy distinguishes the Tümed and Chahar. The war map tracks changes of side. Music recommendations in the northeast and card markers have also been updated.","地図を拡大すると、オイラト各部の牧地や西アフリカの諸国が見られます。文化図ではギリシャ、アルバニア、ルーマニア、琉球などを分けました。町や周辺の土地を選ぶと解説が開きます。外交図ではトゥメトとチャハルを分け、戦争図には各時期の陣営を反映しました。東北地方の選曲とカードの位置表示も調整しました。","지도를 확대하면 오이라트 각 부족의 목초지와 서아프리카의 여러 나라가 보입니다. 문화 지도에서 그리스, 알바니아, 루마니아, 류큐 등을 구분했습니다. 도시나 주변 지역을 선택하면 설명이 열립니다. 외교 지도는 투메드와 차하르를 구분하며 전쟁 지도는 시기별 참전 세력을 반영합니다. 동북 지역의 선곡과 카드 위치 표시도 조정했습니다."]
    },
    {
      id:'release-v53_8',date:'2026-12-31',version:'v53.8',
      title:["山脉与海岸","Mountains and coastlines","山並みと海岸線","산맥과 해안선"],
      text:["依照各地的地势，重新安排山峰的高低和疏密。山间留出河谷，沿海和湖畔的山脚也收在岸内。","Peaks now vary in height and spacing with the local terrain. Valleys open between ridges, and foothills stay clear of coastlines and lakeshores.","地形に合わせて山の高さや間隔を調整しました。山並みの間には谷を残し、山裾が海岸線や湖岸を越えないようにしました。","지형에 따라 봉우리의 높이와 간격을 조정했습니다. 능선 사이에는 골짜기를 남기고 산자락이 해안선이나 호숫가를 넘지 않도록 했습니다."]
    },
    {
      id:'release-v53_7_2',date:'2026-12-31',version:'v53.7.2',
      title:["卡片随屏幕转向调整位置","Cards adapt to screen rotation","画面の回転に合わせたカードの配置","화면 회전에 맞춘 카드 배치"],
      text:["转动平板或缩窄窗口时，已打开的卡片会重新定位，正文保留展开状态。","Open cards stay within view when you rotate a tablet or narrow the window. Expanded text stays open.","タブレットを回転したりウィンドウを狭めたりしても、開いたカードは画面内に収まり、展開した本文はそのまま読めます。","태블릿을 회전하거나 창 너비를 줄이면 열린 카드가 화면 안으로 이동합니다. 펼친 본문은 그대로 유지됩니다."]
    },
    {
      id:'release-v53_7_1',date:'2026-12-31',version:'v53.7.1',
      title:["东天山分界与各地沿革","The eastern Tian Shan and regional histories","天山東部の境界と各地の沿革","톈산 동부의 경계와 각지의 연혁"],
      text:["调整奇台南山、哈密东北一带的山形与分界，区分山北牧地和山南绿洲。订正叶尔羌、哈密、吐鲁番的沿革，修订亚马孙、新比斯开等地的简介。精简图上地名下的附注，调整手机与电脑上的字距和避让。","The eastern Tian Shan now more clearly separates the northern pastures from the southern oases near Qitai and Hami. Revised histories include Yarkand, Hami, Turpan, Amazonia and Nueva Vizcaya. Shorter map captions now fit more neatly around nearby places on desktop and mobile.","奇台の南とハミの北東で山並みと境界を調整し、北麓の牧地と南麓のオアシスを区別しました。ヤルカンド、ハミ、トルファンの沿革を訂正し、アマゾンやヌエバ・ビスカヤなどの解説を改めました。地名の注記を簡潔にし、パソコンとスマートフォンでの配置を調整しました。","치타이 남쪽과 하미 북동쪽의 산세와 경계를 다듬어 북쪽 목초지와 남쪽 오아시스를 구분했습니다. 야르칸드, 하미, 투르판의 연혁을 바로잡고 아마존과 누에바비스카야 등의 설명을 다듬었습니다. 지도 주석을 간결하게 다듬고 모바일과 PC 화면에 맞춰 배치를 조정했습니다."]
    },
    {
      id:'release-v53_7',date:'2026-12-31',version:'v53.7',
      title:["疆域分色与地方归属", "Territory colours and local rule", "領域の配色と地方の帰属", "영역 색상과 지역별 소속"],
      text:["同一政权的直辖地改用统一底色。放大地图可查看分治地区和属地的图例，轻点地块可查当时的隶属关系与占领情况。本次还修订了嘉定、顺城、河仙和蒙费拉托等地的标注与沿革。", "Directly administered areas now share one colour. Zoom in to see local jurisdictions in the legend. Tap a region to check its affiliation and any military occupation at that date. Revised labels and timelines include Gia Định, Thuận Thành, Hà Tiên and Montferrat.", "直轄地の色を統一しました。拡大すると地方別の凡例が現れ、地図をタップすると当時の帰属や占領の状況を確認できます。嘉定、順城、河仙、モンフェッラートなどの地名と変遷も見直しました。", "직할지의 색을 통일했습니다. 지도를 확대하면 지역별 범례가 표시되며, 지역을 누르면 당시의 소속과 점령 상황을 볼 수 있습니다. 자딘, 투언타인, 하띠엔, 몬페라토 등의 지명과 변천도 수정했습니다."]
    },
    {
      id:'release-v53_6',date:'2026-12-30',version:'v53.6',
      title:["看图猜史", "Map Quiz", "地図クイズ", "지도 퀴즈"],
      text:["从底栏的沙漏进入「看图猜史」。辨认小国、藩国和地方轮廓，或对照同一国家历年的疆域，判断年代。保留每日猜年份，新增单人练习、同题挑战与双人联机对战。", "Open Map Quiz from the hourglass. Identify small states, domains and regions by their outlines, or date the borders of a single country. Play the daily year quiz, practise solo, share the same questions or play a live match with a friend.", "砂時計から「地図クイズ」を開きます。小国や藩、地域の輪郭を見分けたり、一つの国の領域から年代を当てたりできます。毎日の年当てに加え、一人での練習、同じ問題への挑戦、二人でのオンライン対戦が楽しめます。", "모래시계에서 지도 퀴즈를 여세요. 작은 나라와 번, 지역의 윤곽을 알아맞히거나 한 나라의 영토를 보고 시대를 맞혀 보세요. 오늘의 연도 퀴즈에 혼자 연습하기, 같은 문제에 도전하기, 두 사람이 실시간으로 대결하기를 더했습니다."]
    },
    {
      id:'release-v53_5',date:'2026-12-30',version:'v53.5',
      title:["三语地图与甲申北京","Three Languages and the Battle of Beijing","三言語の地図と甲申の北京","세 언어 지도와 갑신년 북경 전투"],
      text:["英、日、韩三版增补城市导读、人物行迹、战事和出处说明。甲申北京沿用原有兵力与画质，减少城墙和小地图的重复绘制。东北各部依年代分色，乌第河与分水岭之间的待议地保留底图，疆域图标沿用金边。","City introductions, biographies, battle accounts and source notes are now available in English, Japanese and Korean. The Battle of Beijing reuses wall and minimap artwork at full detail. Colors in the northeast change over time. The unsettled area between the Uda and the watershed retains the base map. The territory icon keeps its gold outline.","英語・日本語・韓国語で都市の概要、人物の足跡、戦いの経過、出典解説を追加しました。北京の戦いでは兵数や細部を保ち、城壁と小地図の再描画を減らしました。東北の諸部は年代別に色分けし、ウダ川と分水嶺の間の未確定地には地形を残しました。領域のアイコンは金縁で統一しました。","영어·일본어·한국어판에 도시 소개, 인물의 행적, 전투 경과와 출처 설명을 추가했습니다. 북경 전투는 병력과 세부 묘사를 유지하면서 성벽과 작은 지도를 다시 그리는 횟수를 줄였습니다. 동북 지역의 각 부족은 시대에 따라 색을 달리하고 우다강과 분수령 사이의 미확정 지역에는 바탕 지도를 남겼습니다. 영역 아이콘의 테두리는 금색으로 통일했습니다."]
    },
    {
      id:'release-v53_4_1',date:'2026-12-30',version:'v53.4.1',
      title:["海上远行","Ocean voyages","海の旅","바닷길"],
      text:["海路起点按启程时的船型，分别画朱帆和白帆。航海大事用罗盘，地球仪留在“远行”入口。","Red and white sails mark the two ship types used at departure. A compass marks maritime events. The globe opens Voyages.","海路の出発地には、出帆時の船に合わせて朱帆か白帆を描きました。航海の出来事は羅針盤で示し、地球儀から旅の一覧を開けます。","출항할 때의 배에 따라 출발지에 붉은 돛이나 흰 돛을 표시했습니다. 항해에 관한 사건은 나침반으로 표시하며, 지구본을 누르면 여정 목록이 열립니다."]
    },
    {
      id:'release-v53_4',date:'2026-12-30',version:'v53.4',
      title:["古勒山到波尔塔瓦","From Gure Mountain to Poltava","グレ山からポルタヴァまで","구러산에서 폴타바까지"],
      text:["新增四十位人物、十四场战役。沿山道看古勒山伏兵，到料罗湾看火船迫近荷舰，也可随拉奇特登舟，回到布拉马普特拉河上的决战。另为二十场旧战役重绘山势、岸线与聚落。","Forty new lives and fourteen battles, from the ambush at Gure to the fireships of Liaoluo and Lachit’s river battle on the Brahmaputra. Terrain, shores and settlements have been redrawn in twenty earlier battles.","人物四十人と戦い十四件を追加。グレ山の伏兵、料羅湾の火船、ブラマプトラ川の水戦をたどれます。既存の二十戦も山並み、岸辺、集落を描き直しました。","인물 40명과 전투 14건을 추가했습니다. 구러산의 매복과 랴오뤄만의 화선, 브라마푸트라강의 수전을 따라갑니다. 기존 전투 20건도 산세와 물가, 마을을 다시 그렸습니다."]
    },
    {
      id:'release-v53_3_5',date:'2026-12-30',version:'v53.3.5',
      title:["世界各地的城镇归属","Towns and their rulers","各地の都市の所属","세계 도시의 소속"],
      text:["城卡分列政权、地区和临时占领方。行省和海外辖区保留原名，属国、各藩和共戴一君的王国可分别查看。修正了部分城市误跳到别处的链接。","Town cards now distinguish political authority, region and temporary occupation. Provinces and overseas territories keep their names. Tributary states, domains and kingdoms sharing a monarch remain distinct. Several incorrect links have been fixed.","都市の所属、地域、一時的な占領勢力を分けて示します。州や海外領の名称を残し、朝貢国、諸藩、同じ君主を戴く王国を区別しました。リンク先の誤りも修正しました。","도시 정보에 통치 세력, 지역, 일시적인 점령 세력을 구분해 표시합니다. 지방과 해외 영토의 명칭을 유지하고 조공국, 각 번, 군주를 공유한 왕국들을 구별했습니다. 일부 잘못된 링크도 수정했습니다."]
    },
    {
      id:'release-v53_3_4',date:'2026-12-30',version:'v53.3.4',
      title:["边疆地名与地区栏","Frontier names and region labels","辺境の地名と地域欄","변경 지명과 지역 표시"],
      text:["城卡将地区与归属分列。补入英、日、韩文的边疆地名和沿革。","Town cards show the region separately from political control. More frontier names and local histories are available in English, Japanese and Korean.","町の情報で地域と所属を分け、辺境の地名や沿革に英語、日本語、韓国語の訳を追加しました。","도시 정보에서 지역과 소속을 구분하고 변경 지명과 연혁에 영어, 일본어, 한국어 번역을 추가했습니다."]
    },
    {
      id:'release-v53_3_3',date:'2026-12-30',version:'v53.3.3',
      title:["俄国与西伯利亚","Russia and Siberia","ロシアとシベリア","러시아와 시베리아"],
      text:["俄方控制的城镇统一显示归属俄国，西伯利亚另列为相关地区。点开尼布楚、雅克萨等城，仍可按年查看驻军和易手经过。","Towns under Russian control now list Russia as their political affiliation. Siberia has a separate regional link. The town histories retain changes of garrison and control.","ロシアの支配下にあった町の所属をロシアに統一し、シベリアは関連地域として別に示しました。ネルチンスクやアルバジンの駐屯と支配の変遷は各町の沿革で確認できます。","러시아가 지배하던 도시의 소속은 러시아로 통일하고 시베리아는 관련 지역으로 구분했습니다. 네르친스크와 알바진의 주둔군과 지배권 변화는 각 도시의 연혁에서 확인할 수 있습니다."]
    },
    {
      id:'release-v53_3_2',date:'2026-12-30',version:'v53.3.2',
      title:["边疆与山川","Frontiers and terrain","辺境と山河","변경과 산천"],
      text:["恢复原有的疆界画法。两方相接处勾线，边远地区保留山川与地名。校订河西、漠南和东北的若干地名与年代。","The original border style returns. Lines separate adjoining territories, with terrain and local names visible beyond them. Several names and dates in Hexi, southern Mongolia and the northeast have been revised.","従来の境界線を復元しました。勢力が接するところに線を引き、その外側には地形と地名を残しました。河西、漠南、東北の一部の地名と年代を修正しました。","기존의 경계선 표현을 복원했습니다. 두 세력이 맞닿는 곳에는 선을 긋고 그 바깥에는 지형과 지명을 남겼습니다. 하서와 막남, 동북 지역의 일부 지명과 연대를 바로잡았습니다."]
    },
    {
      id:'release-v53_3_1',date:'2026-12-30',version:'v53.3.1',
      title:["战场细绘与地图图标","Battlefield details and map symbols","戦場の描写と地図記号","전장과 지도 기호"],
      text:["新近增补的二十场战役依各地风物细绘城楼、村舍、山势和河道。地图与图例统一称“吴周”。南明各部以金边牙旗标示，点选军旗可查阅本部资料。远行增补内陆探险与出使图标，海路起点的地球仪也已重绘。","Twenty battle maps have more detailed buildings, terrain and waterways. Wu Zhou now has a consistent map label and legend entry. Select a pennant for army details. New symbols distinguish land expeditions, envoys and seagoing voyages.","新たに加えた20の戦場で建物や地形、川の描写を細かくしました。地図と凡例で呉周の表記を統一しました。南明諸軍の軍旗を選ぶと詳細を確認できます。内陸探検、使節、航海の図記号も描き分けました。","새로 추가한 전투 20곳의 건물과 지형, 물길을 다듬었습니다. 지도와 범례의 표기를 오주로 통일했습니다. 남명 군기를 누르면 부대 정보를 볼 수 있습니다. 내륙 탐험과 사절단, 항해를 서로 다른 기호로 표시했습니다."]
    },
    {
      id:'release-v53_3',date:'2026-12-30',version:'v53.3',
      title:["南明诸军与边疆设色","Southern Ming armies and frontier washes","南明諸軍と辺境の彩色","남명 제군과 변경 채색"],
      text:["南明各部沿用明朝朱色，放大后可辨朝廷行在与各部驻地。夔东诸军、明郑分别标示。修订三藩、安南和英伦三岛的图名与图例，订正桑海、达荷美两处误名。增补1643至1644年俄人抵达贝加尔湖、侵入精奇里江和沿黑龙江东下的行程。水墨图中相邻色块自然过渡，东北诸部、吕宋北部及打箭炉一带重新设色。","Added three journeys to Lake Baikal and the Amur basin in 1643–44. The Southern Ming court and its armies have distinct labels. The Kuidong forces and the Zheng regime are shown separately. Revised labels in China, Vietnam and the British Isles, corrected Songhai and Dahomey, and refined ink washes in northeast Asia, Dajianlu and northern Luzon.","1643～44年のバイカル湖、ゼヤ川、アムール川へのロシア隊の進路を追加。南明の行在所と諸軍、夔東諸軍と鄭氏をそれぞれ区別。三藩、ベトナム、ブリテン諸島の表記を見直し、ソンガイとダホメの誤記を訂正。水墨の境目、東北地方と打箭炉、ルソン北部の彩色を調整しました。","1643~44년 러시아인의 바이칼호와 제야강, 아무르강 진출 경로를 추가했습니다. 남명 조정과 각 군의 주둔지, 기동 제군과 정씨 세력을 구분했습니다. 삼번과 베트남, 브리튼 제도의 명칭을 다듬고 송가이와 다호메이의 오류를 바로잡았습니다. 수묵 경계와 동북 지역, 타전로, 루손 북부의 채색을 손질했습니다."]
    },
    {
      id:'release-v53_2',date:'2026-12-30',version:'v53.2',
      title:["清代边疆与地图题名校订","Qing frontiers and map titles","清代の辺境と地図題名の改訂","청대 변경과 지도 표제 교정"],
      text:["校订外兴安岭、漠北和阿拉善一带的疆界，补绘唐努乌梁海。调整黑龙江流域、库页岛、青藏地区和台湾的设色，补充归附、编旗、贡貂与驻军等说明。雅克萨的驻军随年代标注，澳门葡人居留区采用葡萄牙图色。中国地区图名自1664年秋起由《大明混一图》改为《皇舆全览图》。","Revised the northern frontier, including the Stanovoy Range, Khalkha and Alashan, and added Tannu Uriankhai. Updated shading in the Amur basin, Sakhalin, Qinghai, Tibet and Taiwan. Regional entries explain local allegiances, banners, sable tribute and garrisons. Zoom in on Albazin to follow changes in its garrison. The Portuguese settlement in Macao uses Portugal’s map color. The title of the China map changes in autumn 1664.","外興安嶺、外モンゴル、アラシャンの境界を見直し、タンヌ・ウリャンハイを追加しました。黒竜江流域、樺太、青海、チベット、台湾の配色を調整し、帰順、旗の編成、毛皮の貢納、駐屯に関する説明を補いました。ヤクサの守備の変遷を示し、マカオのポルトガル人居留地はポルトガルと同じ色にしました。中国の地図の題名は1664年秋に『大明混一図』から『皇輿全覧図』に切り替わります。","외흥안령과 막북, 아라산 일대의 경계를 수정하고 탄누 우량하이를 추가했습니다. 흑룡강 유역과 사할린, 칭하이, 티베트, 타이완의 색을 조정하고 귀부, 기의 편성, 담비 가죽 공납과 주둔군에 관한 설명을 보완했습니다. 지도를 확대하면 알바진 주둔군의 변화를 확인할 수 있습니다. 마카오의 포르투갈인 거류지에는 포르투갈과 같은 색을 사용했습니다. 1664년 가을에 중국 지도 표제가 바뀝니다."]
    },
    {
      id:'release-v53_1',date:'2026-12-30',version:'v53.1',
      title:["开卷后可连续浏览全部年份","A single timeline","年表を一本化","연표 통합"],
      text:["开卷后即可浏览1571年至1722年的全部内容。此前分享的地图和放映链接继续有效。","Open the atlas to explore 1571–1722 on one timeline. Existing map and presentation links still work.","地図を開くと1571年から1722年までを続けて閲覧できます。共有済みの地図と上映のリンクも引き続き使えます。","지도를 열면 1571년부터 1722년까지 연속으로 볼 수 있습니다. 이전에 공유한 지도와 상영 링크도 그대로 사용할 수 있습니다."]
    },
    {
      id:'release-v53_0_1',date:'2026-12-30',version:'v53.0.1',
      title:["东北地区图色调整","Northeastern map colors","東北地方の配色","동북 지역의 지도 색상"],
      text:["恢复东北地区原有的分区设色和边界线。","The original colors and outlines in the northeast have been restored.","東北地方の配色と境界線を従来の表示に戻しました。","동북 지역의 색상과 경계선을 기존 표시로 복원했습니다."]
    },
    {
      id:'release-v53_0',date:'2026-12-30',version:'v53.0',
      title:["新增1690至1722年史事与地图","Events and maps through 1722","1690年から1722年までの史事と地図","1690년부터 1722년까지의 사건과 지도"],
      text:["新增248件史事、19位人物和4段远行，可分段观看昭莫多、布伦海姆两场战役。校订直隶、辽东等地的辖界与题名。漠南、漠北各部名称随缩放显示。","Added 248 events, 19 people, four voyages and two battle reconstructions, Jao Modo and Blenheim. Boundaries and labels in Zhili and Liaodong have been revised. Mongolian tribal names now adjust to the map scale.","史事248件、人物19人、旅程4件と、ジョーン・モド、ブレンハイムの両戦の再現を追加しました。直隷・遼東などの境界や地名を訂正しました。モンゴル諸部の名称が縮尺に応じて切り替わるよう調整しました。","사건 248건, 인물 19명, 여정 4건과 준모드 전투 및 블렌하임 전투 재현을 추가했습니다. 직례와 요동 등의 경계와 지명을 바로잡았습니다. 축척에 따라 몽골 각 부족 이름이 표시되도록 조정했습니다."]
    },
    {
      id:'release-v52_4_1',date:'2026-12-30',version:'v52.4.1',
      title:['手机实景、人物足迹与战场名牌','Mobile scenes, biographies and battle labels','スマートフォンの実景、人物の足跡と戦場の表示','모바일 실경, 인물 행적과 전투 이름표'],
      text:['修复部分手机上实景天空发黑、画面缺失的问题，调整湖心亭、苏州和万岁山的竖屏取景。查看人物足迹时，图例不再挡住下方按钮。战场上的长名牌会避开屏幕边缘，旗徽图片也恢复了按需加载。横屏时，战役进度条上的英文和韩文不再重叠。','Fixed missing textures and black skies on mobile. Adjusted portrait views at West Lake, Suzhou and Wansui Hill. The legend now clears the biography controls, long battle labels stay within the screen, and flags load in smaller groups. English and Korean battle titles no longer overlap in landscape mode.','スマートフォンの実景で空が黒くなったり、絵の一部が欠けたりする不具合を修正し、湖心亭、蘇州、万歳山の縦画面の構図を調整しました。人物の足跡を開くと凡例がボタンを隠さなくなり、戦場の長い名札も画面内に収まります。旗章は必要な分だけ読み込みます。横画面で英語や韓国語の戦闘場面の名前が重なる問題も修正しました。','일부 휴대폰에서 하늘이 검게 보이거나 실경 일부가 잘리던 문제를 수정하고 호심정, 쑤저우, 만세산의 세로 화면 구도를 조정했습니다. 인물 행적을 볼 때 범례가 버튼을 가리지 않으며, 전투 이름표는 화면 안에 배치됩니다. 깃발과 문장은 필요한 묶음만 불러옵니다. 가로 화면에서 전투 진행 표시줄의 영어와 한국어 제목이 겹치지 않도록 수정했습니다.']
    },
    {
      id:'release-v52_3-1',date:'2026-12-30',version:'v52.3',
      title:["十八场战役与五十二位人物","Eighteen battles and 52 biographies","十八の戦いと五十二人の伝記","전투 18건과 인물 52명"],
      text:["新增浑河、澳门、巨鹿、江阴等地的十八场战役，共一百零八段演示。人物名录增录五十二人，附生平、足迹与史料出处。","Eighteen new battles, including the Hun River, Macau, Julu and Jiangyin, span 108 scenes. The directory adds 52 biographies with routes and sources.","渾河、マカオ、巨鹿、江陰など、十八の戦いを全百八場面で再現しました。人物名鑑には五十二人を加え、生涯、足跡、出典を収録しました。","혼하, 마카오, 거록, 강음 등 18개 전투를 총 108개 장면으로 재현했습니다. 인물 명록에 52명의 생애와 행적, 사료 출처를 추가했습니다."]
    },
    {
      id:'release-v52_3-2',date:'2026-12-30',version:'v52.3',
      title:["清初分省与疆界校订","Provincial divisions and boundary revisions","清初の分省と境界の修正","청 초기의 분성과 경계 수정"],
      text:["清初江南、湖广、陕西的分辖与更名随年份显示。放大地图，点选省名可查辖地及出处。另修正部分省界断线、越过水面及黄河干流线宽突变的问题。","Follow changes in the administration and names of Jiangnan, Huguang and Shaanxi in the early Qing. Zoom in and select a Chinese province label for details and sources. Gaps and misplaced lines across water have been corrected, along with an abrupt change in the width of the Yellow River.","清初の江南・湖広・陝西の管轄や名称の変遷を年代に沿って示します。中国語表示では、地図を拡大して省名を選ぶと管轄と出典を確認できます。省境の途切れや水面を横切る線、黄河の線幅も修正しました。","청 초기 강남·호광·섬서의 관할 구역과 명칭 변화를 연도별로 표시합니다. 중국어 화면에서 지도를 확대해 성 이름을 누르면 관할 지역과 출처를 볼 수 있습니다. 성 경계가 끊기거나 수면을 가로지르는 곳과 황하의 선 굵기도 바로잡았습니다."]
    },
    {
      id:'release-v52_3-3',date:'2026-12-30',version:'v52.3',
      title:["苏州、山海关与鹿特丹实景扩展","Expanded scenes in Suzhou, Shanhai Pass and Rotterdam","蘇州・山海関・ロッテルダムの実景を拡張","쑤저우·산하이관·로테르담 실경 확장"],
      text:["苏州、山海关、鹿特丹三处实景各增至八个游览点。沿途增设茶棚、校场和鱼市，调整人物动作、船只停泊与环境音效。","Suzhou, Shanhai Pass and Rotterdam now have eight stops each. Visit a tea stall, a drill ground and a fish market, with revised movement, moorings and ambient sounds.","蘇州・山海関・ロッテルダムの見学地点を各八か所に増やしました。茶店、練兵場、魚市場が加わり、人の動き、船の係留、環境音を調整しました。","쑤저우, 산하이관, 로테르담의 관람 지점을 각각 여덟 곳으로 늘렸습니다. 찻집, 연병장, 어시장을 추가하고 인물 동작과 배의 정박, 환경음을 다듬었습니다."]
    },
    {
      id:'release-v52_3-4',date:'2026-12-30',version:'v52.3',
      title:["远行选线与手机播放","Voyage selection and mobile playback","航路の選択とモバイル再生","항로 선택과 모바일 재생"],
      text:["同一港口的航程合并显示，点选标记即可按出发年份选择航程。优化手机端的时间轴拖动和连续播放，原有画质设置不变。","Voyages from the same port share a marker. Select it to choose a departure by year. Timeline scrubbing and playback on mobile have been optimized without changing quality settings.","同じ港からの航路を一つの印にまとめ、出発年ごとに選べるようにしました。画質設定を維持したまま、スマートフォンでの年代移動と連続再生を改善しました。","같은 항구에서 출발하는 항해를 하나의 표식으로 묶어 출발 연도별로 선택할 수 있도록 했습니다. 화질 설정은 유지하면서 모바일 시간대 이동과 연속 재생을 개선했습니다."]
    },
    {
      id:'release-v52_3',date:'2026-12-30',version:'v52.3',
      title:["战场上的行军与登船","Marching and boarding in battle","戦場での行軍と乗船","전장에서의 행군과 승선"],
      text:["修正战役演示中人马重叠、船只相撞及城门开合与行军不同步等问题。接应船只分泊岸边，待人员登船后离岸。海战炮火随参战船只移动。","Troops now make room for one another at bridges, gates and in formation. Boats use separate berths and wait for soldiers to board. Naval gunfire comes from the ships in action.","橋や城門を通るときや陣を組むときに、兵馬が互いに道を譲るようになりました。舟は別々に接岸し、兵が乗ってから岸を離れます。海戦では砲火が実際の艦から上がります。","다리와 성문을 지나거나 대열을 정비할 때 병사와 말이 서로 길을 비켜 줍니다. 배는 각기 다른 곳에 접안해 병사들이 탄 뒤 출발합니다. 해전에서는 참전한 함선에서 포격이 시작됩니다."]
    },
    {
      id:'release-v52_2',date:'2026-12-30',version:'v52.2',
      title:["永历朝廷与各地战事","The Yongli court and regional campaigns","永暦政権と各地の戦い","영력 조정과 각지의 전투"],
      text:["新增四十件史事，分两段放映。先看南昌、大同等地的举兵和清军南下，再从安龙行在看到交水之战和孙可望东走。","Two screenings cover 40 events. Follow the uprisings in Nanchang and Datong and the Qing advance, then trace the Yongli court from Anlong to the battle of Jiaoshui and Sun Kewang’s flight east.","新たな40件の出来事を二部に分けて上映します。南昌と大同の挙兵や清軍の南下に続き、安竜の行在から交水の戦いと孫可望の東走までをたどります。","새로 추가한 사건 40건을 두 편으로 나누었습니다. 남창과 대동의 봉기, 청군의 남하를 살펴본 뒤 안룡 행재소에서 교수 전투와 손가망의 동쪽 도주까지 따라갑니다."]
    },
    {
      id:'release-v52_2-1',date:'2026-12-30',version:'v52.2',
      title:["宁夏、平壤两场战役与六位人物","Ningxia, Pyongyang and six new biographies","寧夏・平壌の戦いと六人の足跡","영하와 평양 전투, 여섯 인물의 발자취"],
      text:["宁夏之役和平壤之战各有六段演示。点开李如松的足迹，可以从宁夏一路看到平壤和碧蹄馆。人物名录还加入了邢玠、休静、惟政、小西行长和加藤清正。","Each battle has six scenes. Follow Li Rusong from Ningxia to Pyongyang and Byeokjegwan. The directory now includes Xing Jie, Hyujeong, Yujeong, Konishi Yukinaga and Katō Kiyomasa.","寧夏と平壌の戦いを各六場面で紹介します。李如松の足跡は寧夏から平壌、碧蹄館へと続きます。邢玠、休静、惟政、小西行長、加藤清正も加わりました。","영하와 평양 전투를 각 여섯 장면으로 구성했습니다. 이여송의 발자취를 따라 영하에서 평양과 벽제관까지 이동할 수 있습니다. 형개, 휴정, 유정, 고니시 유키나가, 가토 기요마사도 추가했습니다."]
    },
    {
      id:'release-v52_2-2',date:'2026-12-30',version:'v52.2',
      title:["城镇沿革与远行图标","Town histories and journey markers","都市の沿革と旅の印","도시의 역사와 여행 표시"],
      text:["为柳州、慕尼黑等地补写中文概况，移动年代尺，仍可看各个时期的史事。海路用斜轴地球仪标出，陆路用行人标出。","Chinese descriptions now give more context for places such as Liuzhou and Munich. Move the timeline for period details. A tilted globe marks sea journeys and a traveller marks land routes.","柳州やミュンヘンなどの中国語の概説を補いました。年表を動かすと各時代の出来事を読めます。海路は地球儀、陸路は旅人で示します。","유주와 뮌헨 등 여러 도시의 중국어 소개를 보완했습니다. 연표를 옮기면 시대별 사건을 볼 수 있습니다. 바닷길은 지구본, 육로는 여행자로 표시합니다."]
    },
    {
      id:'release-v52_2-3',date:'2026-12-30',version:'v52.2',
      title:["手机浏览更流畅","Smoother mobile browsing","スマートフォンの動作を改善","모바일 지도 성능 개선"],
      text:["拖动和缩放时，少绘制屏幕外的线条，减少地名和年代尺的重复计算。默认仍用原画，自动调节画质需在地图设置中开启。","Panning and zooming skip more off-screen lines and repeated label and timeline calculations. Original quality remains the default. Automatic adjustment is optional in map settings.","画面外の線の描画や地名と年表の重複計算を減らしました。初期設定は原画のままです。自動画質調整は地図設定で有効にできます。","화면 밖의 선과 지명, 연표의 중복 계산을 줄였습니다. 기본 화질은 원본이며 자동 화질 조절은 지도 설정에서 켤 수 있습니다."]
    },
    {
      id:'release-v52_2-4',date:'2026-12-30',version:'v52.2',
      title:["人物卡与意见反馈","Person cards and feedback","人物カードとフィードバック","인물 카드와 의견 보내기"],
      text:["点开人物后，头像和卡片会跟着地点移动。反馈框可以拖到一旁。在窄屏上查阅史料，返回后可以接着读原来的卡片。修正了部分浏览器把楷体误换成宋体的问题。","Portraits and cards follow their location. Drag the feedback window aside. On narrow screens, close the sources to continue reading where you left off. A font check no longer switches Chinese text from Kai to Song by mistake.","肖像とカードは地図上の地点に合わせて移動します。フィードバック画面はドラッグできます。狭い画面では出典を閉じると元のカードに戻ります。一部のブラウザで楷書が明朝体に切り替わる不具合も修正しました。","초상화와 카드가 지도상의 지점을 따라 이동합니다. 의견 창을 옮길 수 있고 좁은 화면에서 출처를 닫으면 원래 카드로 돌아옵니다. 일부 브라우저에서 해서체가 송체로 바뀌던 문제를 고쳤습니다."]
    },
    {
      id:'release-v52_2-5',date:'2026-12-30',version:'v52.2',
      title:["小屏上的搜索、分享与放映","Search, sharing and playback on small screens","小画面での検索・共有・上映","작은 화면에서 검색, 공유, 상영"],
      text:["在小屏上输入关键词，搜索结果会自动展开。年表、远行和选曲的分类可以左右翻页。放大界面时，分享和放映窗口会随可用空间调整。","Typing expands search results on small screens. Use the arrows to browse categories in the timeline, journeys and music. Sharing and playback controls fit the available space.","小画面では入力すると検索結果が広がります。年表・遠行・選曲の分類は矢印で移動できます。共有と上映の画面は空きスペースに合わせて調整されます。","작은 화면에서 입력하면 검색 결과가 펼쳐집니다. 연표와 여행, 선곡의 분류는 화살표로 넘길 수 있습니다. 공유와 상영 창은 남은 공간에 맞춰 조절됩니다."]
    },
    {
      id:'release-v52_1',date:'2026-12-30',version:'v52.1',
      title:["南明诸廷与三藩之乱","Southern Ming courts and the Revolt of the Three Feudatories","南明の諸政権と三藩の乱","남명의 여러 조정과 삼번의 난"],
      text:["把年代尺移到 1646 年末，可看广州的绍武朝廷和肇庆的永历朝廷并立。三藩之乱中，吴三桂、耿精忠、尚之信等各部以不同颜色标出。1678 年吴三桂在衡州称帝，国号周，图上题作“大周”。","At the end of 1646, the Shaowu court in Guangzhou and the Yongli court in Zhaoqing appear together. During the revolt, distinct colors identify the forces of Wu Sangui, Geng Jingzhong and Shang Zhixin. The map shows Great Zhou after Wu proclaims the Zhou dynasty in 1678.","1646年末の広州の紹武朝廷と肇慶の永暦朝廷を同時に表示します。三藩の乱では呉三桂・耿精忠・尚之信らの勢力を色分けし、1678年の呉三桂の即位後は周を「大周」と表記します。","1646년 말 광저우의 소무 조정과 자오칭의 영력 조정이 함께 표시됩니다. 삼번의 난에서는 오삼계, 경정충, 상지신 등의 세력을 색으로 구분하고 1678년 오삼계가 황제에 오른 뒤에는 주를 ‘대주’로 표시합니다."]
    },
    {
      id:'release-v52_1-1',date:'2026-12-30',version:'v52.1',
      title:["土尔扈特西迁、三十年战争与东南亚港口","The Torghut migration, the Thirty Years’ War and Southeast Asian ports","トルグートの西遷、三十年戦争と東南アジアの港","토르구트의 서진과 삼십 년 전쟁, 동남아시아 항구"],
      text:["沿年代尺看土尔扈特各部先后向西迁徙。放大布拉格，可分辨三十年战争末期驻守两岸的军队。东南亚的望加锡港和南面的松巴奥普也分别标出了归属变化。","Follow the Torghut migration in stages. Zoom in to see who held each bank of the river in Prague during the Thirty Years’ War, or compare Makassar with Somba Opu to the south.","年代を動かすとトルグート諸部の西遷をたどれます。三十年戦争中のプラハの両岸や、マカッサル港と南のソンバ・オプを別々に表示します。","연도별로 토르구트의 서진 과정을 살펴보세요. 지도를 확대하면 삼십 년 전쟁 당시 프라하 양안의 주둔군과 마카사르 항구 남쪽의 솜바오푸를 구분할 수 있습니다."]
    },
    {
      id:'release-v52_1-2',date:'2026-12-30',version:'v52.1',
      title:["浮窗为年代尺和工具栏留出空间","Map panels leave the timeline visible","地図のパネルが年代尺に重ならなくなりました","지도 패널이 연표를 가리지 않습니다"],
      text:["放大页面或转动手机时，公告、分享、反馈等窗口会随可用空间调整大小。内容较长时，可以在窗口内滚动，底部的年代尺和工具栏仍可操作。","News, sharing and feedback panels adjust when you zoom the page or rotate your device. Scroll inside a panel while the timeline and toolbar stay available.","ページの拡大や画面の回転に合わせて、お知らせ、共有、フィードバックなどのパネルの大きさが変わります。長い文章はパネル内でスクロールでき、年代尺とツールバーも操作できます。","화면 확대나 기기 회전에 따라 공지, 공유, 의견 창의 크기가 바뀝니다. 창 안에서 스크롤하면서도 연표와 도구 모음을 사용할 수 있습니다."]
    },
    {
      id:'release-v52_0',date:'2026-12-30',version:'v52.0',
      title:['意见反馈可以直接提交','Send feedback to the author','作者へ直接フィードバック','작성자에게 직접 의견 보내기'],
      text:['在“更多”里点“意见反馈”，写下问题，附上截图或标注，点“提交反馈”。看到回执编号就表示已送达。实景中按 F2 或点“反馈”，还能附上当前视角。过去只存在本机的记录，点开后可以逐条补交。','Use More → Feedback to send a note and annotated images. A receipt confirms delivery. In a walk, press F2 or choose Report to include the viewpoint. You can submit earlier local notes individually.','「その他」から画像付きのご意見を直接送れます。受付番号が出れば送信完了です。実景では F2 か「報告」で視点を添えられます。過去の端末記録も一件ずつ送れます。','더보기에서 의견과 표시한 사진을 보내세요. 접수 번호가 표시되면 전송이 완료됩니다. 실경에서 F2 또는 의견을 누르면 현재 시점을 첨부합니다. 이전 기기 기록도 개별 전송할 수 있습니다.']
    },
    {
      id:'frontiers-v52',date:'2026-12-30',version:'v52.0',
      title:['天山南北、蒙古与东北的疆域沿革','Revised frontiers in Inner Asia and the northeast','天山、モンゴル、東北の境界を修訂','톈산 일대와 몽골, 동북 지역의 경계 보완'],
      text:['拖动年代尺，可看叶尔羌、归化城和雅克萨等地的归属变化。山间与草原上的色界表示大致范围。欧洲和加勒比海也补入了一些城镇与岛堡，点开地名可读沿革。','Move through the years to follow Yarkand, Guihua and Albazin. Boundaries in the mountains and steppe are approximate. The map also adds towns and island forts in Europe and the Caribbean.','年代を動かすとヤルカンド、帰化城、アルバジンの変遷をたどれます。山地や草原の境界は概略です。ヨーロッパとカリブ海にも都市や島の要塞を加えました。','연도를 바꾸며 야르칸드, 귀화성, 알바진의 변화를 살펴보세요. 산지와 초원의 경계는 대략적인 범위입니다. 유럽과 카리브해 지역에도 도시와 섬 요새를 추가했습니다.']
    },
    {
      id:'release-v51_1',date:'2026-12-30',version:'v51.1',
      title:['新添三处实景与全图搜索','Three new walks and atlas search','三つの実景と全図検索','새 실경 세 곳과 지도 검색'],
      text:['苏州、山海关和鹿特丹可以走进去了。点放大镜可查地点、人物和史事。手机上拖动窗口上沿，能让地图多露出一些。实景仍在测试。点“反馈”或按 F2，便能截下眼前的画面，圈出问题并保存到本机。中文默认使用楷体。画质可在“地图设置”中调整，自动调节默认关闭。','Walk in Suzhou, Shanhai Pass and Rotterdam. Search for places, people or events. Drag a panel by its top edge to see more of the map. Walks are in beta. Use Report or F2 to capture and mark a view. Feedback stays in your browser. The default Chinese typeface is now Kai. Map settings now include quality controls. Automatic adjustment is off by default.','蘇州、山海関、ロッテルダムを歩けるようになりました。虫眼鏡で地名や人物を検索できます。スマートフォンではパネルの高さを変更できます。実景はベータ版です。「報告」か F2 で画面を撮影し、印を付けて端末に保存できます。中国語の初期書体は楷書です。地図設定で画質を選べます。自動調整は初期状態ではオフです。','쑤저우, 산하이관, 로테르담을 걸어 보세요. 장소와 인물, 사건을 검색할 수 있습니다. 창 위쪽을 끌어 높이를 바꾸고 실경은 베타 버전입니다. 의견 버튼이나 F2로 화면을 캡처해 표시하고 기기에 저장하세요. 중국어 기본 글꼴은 해서체입니다. 지도 설정에서 화질을 선택하세요. 자동 조절은 기본적으로 꺼져 있습니다.']
    },
    {
      id:'borders-50', date:'2026-12-29',
      title:['疆域的三种画法','Three ways to draw borders','領域の三つの描き方','영역을 그리는 세 가지 방식'],
      text:['初次开卷时可选一种画法，之后可在“地图设置”中更换。','Choose a style on first opening the atlas or change it later in Map settings.', '初めて開くときに選べます。後から地図設定でも変更できます。','처음 지도를 열 때 고르고 나중에 지도 설정에서 바꿀 수 있습니다.'],
      figure:'borders'
    },
    {
      id:'walk-43', date:'2026-12-29',
      title:['八处实景与手机浏览','Eight scenes and a faster map','八つの実景とスマートフォン版','현장 장면 여덟 곳과 모바일 지도'],
      text:['八处实景都改了人物的动作。在电脑上，移动鼠标可以转头，按 W、A、S、D 键可以走动。手机上开图更快，拖动地图和播放时也更流畅。','Movement has been revised in all eight scenes. On a computer, look around with the mouse and walk with W, A, S and D. The map opens faster on phones, with smoother panning and playback.', '八つの実景で人物の動きを直しました。パソコンではマウスで見回し、W、A、S、D キーで歩けます。スマートフォンでは起動が速くなり、移動や再生も滑らかになりました。','여덟 곳에서 인물의 움직임을 다듬었습니다. 컴퓨터에서는 마우스로 둘러보고 W, A, S, D 키로 걸을 수 있습니다. 휴대전화에서는 지도가 더 빨리 열리고 이동과 재생도 부드러워졌습니다.'],
      figure:'scenes'
    },
    {
      id:'share-39', date:'2026-12-28',
      title:['分享此刻、猜年份与自定义地图','Sharing, Year Quiz and Custom Map','共有、年当てクイズと地図作り','지도 공유, 연도 맞히기와 지도 만들기'],
      text:['用“分享此刻”保存图片或复制链接，别人打开就能看到你选的那一年、那一地。也可以看疆域猜年份，或在“自定义地图”中标出地点、画出路线。','Save an image or copy a link with Share View. The link opens at the same place and year. Try guessing a year from the borders, or draw a map of your own.', '「今の表示を共有」から画像を保存したり、同じ年と場所を開くリンクをコピーしたりできます。国境を手がかりに年を当てるクイズや、自分で地図を作る機能も加わりました。','‘현재 지도 공유’로 이미지를 저장하거나 같은 연도와 장소를 여는 링크를 복사할 수 있습니다. 국경을 보고 연도를 맞히거나 직접 지도를 그릴 수도 있습니다.'],
      figure:'map'
    }
  ]
};

/* 《两度甲申》公告与更新。读 mjsh 的字体、语言与画法，不写入地图设置。 */
function setupJiashenBulletin() {
'use strict';
const M = window.MJ, B = window.BOOK, data = window.JIASHEN_BULLETIN;
if (!M || !B || !data) return;
const $ = s => document.querySelector(s);
const root = document.documentElement, small = matchMedia('(max-width: 799px)');
const words = {
  entry: ['公告与更新','News & updates','お知らせと更新','공지와 업데이트'],
  short: ['公告','News','お知らせ','공지'],
  notice: ['公告','Announcements','お知らせ','공지'],
  feedback: ['意见反馈','Feedback','ご意見・ご報告','의견 보내기'],
  changes: ['更新日志','Updates','更新履歴','업데이트 내역'],
  fresh: ['有新内容','New','未読あり','새 소식'],
  close: ['关闭','Close','閉じる','닫기'],
  previous: ['上一则公告','Previous announcement','前のお知らせ','이전 공지'],
  next: ['下一则公告','Next announcement','次のお知らせ','다음 공지'],
  none: ['暂无公告','No announcements','お知らせはありません','현재 공지가 없습니다'],
  empty: ['暂无更新','No updates yet','更新履歴はありません','아직 업데이트가 없습니다'],
  borders: ['疆域画法预览','Territory style preview','領域の描き方の見本','영역 표시 미리 보기'],
  scenes: ['实景选览','Scenes','実景を見る','장면 둘러보기'],
  map: ['中欧诸国','Central Europe','中欧の諸国','중부 유럽'],
  qinhuai: ['秦淮灯船','Qinhuai River','秦淮の灯船','친화이강'],
  amsterdam: ['阿姆斯特丹','Amsterdam','アムステルダム','암스테르담'],
  nagasaki: ['长崎','Nagasaki','長崎','나가사키']
};
const lang = () => M.lang() || 'zh';
const tr = a => {
  const l = lang(), values = typeof a === 'string' ? words[a] || [a] : a;
  const s = values[['zh','en','ja','ko'].indexOf(l)] || values[0];
  if(l !== 'zh') return s;
  const converted = M.han(s);
  return root.lang === 'zh-Hant' ? converted.replaceAll('羁縻','羈縻').replaceAll('更新日志','更新日誌')
    .replaceAll('洒金','灑金') : converted;
};
const dateText = iso => new Intl.DateTimeFormat(lang() === 'zh' ? 'zh-CN' : lang(),
  {year:'numeric', month:lang() === 'en' ? 'short' : 'long', day:'numeric',timeZone:'UTC'}).format(new Date(iso+'T00:00:00Z'));
const el = (tag, cls = '', text) => {
  const n = document.createElement(tag); if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};
const btn = (cls, label, fn) => {
  const b = el('button', cls, label); b.type = 'button'; b.addEventListener('click',fn); return b;
};
const time = iso => { const n = el('time','',dateText(iso)); n.dateTime=iso; return n; };
const mark = () => {
  const s = document.createElementNS('http://www.w3.org/2000/svg','svg');
  s.setAttribute('viewBox','0 0 16 16'); s.setAttribute('aria-hidden','true');
  s.innerHTML='<path d="M3 5.5 8 10.5 13 5.5"/>'; return s;
};
const bookBtn=btn('', '', () => open(bookBtn)), menuBtn=btn('hou','', () => open(menuBtn));
bookBtn.id='jt-book'; menuBtn.id='jt-menu'; menuBtn.style.order='8';
for (const b of [bookBtn,menuBtn]) {
  b.dataset.raw=''; b.setAttribute('aria-haspopup','dialog'); b.setAttribute('aria-controls','jt');
}
$('#menu .g')?.append(menuBtn);
// 署名随语言重新排版，保留原署名与链接的点击行为。
const attach = () => {
  const line = $('#book .bk-zuo');
  if (line && !line.contains(bookBtn)) line.insertBefore(bookBtn,line.querySelector('a'));
};
attach();
const line=$('#book .bk-zuo');
if(line) new MutationObserver(attach).observe(line,{childList:true});
const dlg = el('dialog'); dlg.id='jt'; dlg.dataset.raw=''; document.body.append(dlg);
const phoneBar=el('header','jt-mobile'), tabs=el('div','jt-tabs'), spread=el('div','jt-spread');
tabs.setAttribute('role','tablist');
const close = () => { if (dlg.open) dlg.close(); };
const x1 = btn('jt-close','',close), x2 = btn('jt-close','',close);
const left = el('section','jt-left'), right=el('section','jt-right');
const lhead=el('header'), rhead=el('header'), lh=el('h2'), rh=el('h2');
const body=el('div','jt-body'), paper=el('article','jt-letter'), art=el('div','jt-world'), sphere=el('img');
sphere.alt=''; sphere.decoding='async'; art.append(sphere);
const logs=el('div','jt-logs'), pager=el('div','jt-pager'), count=el('span');
const sections = [left,right], names = ['notice','changes'];
const tabBtns = names.map((k,i) => {
  const b=btn('','',()=>select(i)); b.setAttribute('role','tab'); b.id='jt-tab-'+i;
  sections[i].id='jt-page-'+i; b.setAttribute('aria-controls',sections[i].id);
  tabs.append(b); return b;
});
function turn(k){
  pick = (pick + k + notices.length) % notices.length;
  notice(); body.scrollTop = 0;
}
const prev=btn('jt-prev','',()=>turn(-1)), next=btn('jt-next','',()=>turn(1));
prev.append(mark()); next.append(mark()); pager.append(prev,count,next);
lhead.append(lh,pager); rhead.append(rh,x1);
left.append(lhead,body); right.append(rhead,logs);
body.append(paper,art); body.tabIndex=0; logs.tabIndex=0;
phoneBar.append(tabs,x2); spread.append(left,right); dlg.append(phoneBar,spread);
paper.setAttribute('aria-live','polite'); paper.setAttribute('aria-atomic','true');
const KEY='mjsh-bulletin-seen-1';
let notices=[], changes=[], pick=0, tab=0, expanded='', seen={}, origin, resume=false;
try { const v=JSON.parse(localStorage.getItem(KEY)); if (v && typeof v==='object') seen=v; } catch {}
function list(){
  const activeDay = new Date(Date.now()+8*3600000).toISOString().slice(0,10);
  const filter = items => items.filter(n => n.date <= activeDay && (!n.until || activeDay <= n.until))
    .sort((a,b) => b.date.localeCompare(a.date));
  notices=filter(data.notices); changes=filter(data.changes);
}
const latest = i => (i ? changes : notices)[0]?.id || '';
const fresh = i => !!latest(i) && seen[i] !== latest(i);
function flag(){
  const on = fresh(0) || fresh(1);
  for(const b of [bookBtn,menuBtn,...tabBtns]) {
    const i=tabBtns.indexOf(b), has=i<0 ? on : fresh(i);
    b.classList.toggle('jt-new',has);
    b.setAttribute('aria-label',tr(i<0?'entry':names[i])+(b===bookBtn?' '+atlasVersion:'')+(has?'　'+tr('fresh'):''));
  }
  $('#more')?.classList.toggle('jt-new',on);
}
function read(){
  if (!dlg.open) return;
  for(let i=0;i<2;i++) if(!small.matches || tab===i) seen[i]=latest(i);
  try { localStorage.setItem(KEY,JSON.stringify(seen)); } catch {}
  flag();
}
function select(i){
  tab=i;
  if (small.matches) { if(pager.parentNode!==body) body.prepend(pager); }
  else if (pager.parentNode!==lhead) lhead.append(pager);
  sections.forEach((n,j)=>{
    n.hidden=small.matches && i!==j;
    if(small.matches){ n.setAttribute('role','tabpanel'); n.setAttribute('aria-labelledby',tabBtns[j].id); }
    else { n.removeAttribute('role'); n.setAttribute('aria-labelledby',j?'jt-rh':'jt-lh'); }
    tabBtns[j].setAttribute('aria-selected',i===j); tabBtns[j].tabIndex=i===j?0:-1;
  });
  read();
}
function notice(){
  const item=notices[pick]; pager.hidden=notices.length<2;
  if(!item){paper.replaceChildren(el('h3','',tr('none')));return;}
  count.textContent=(pick+1)+' / '+notices.length;
  const lines=item.paragraphs.map(p=>{
    const text=tr(p), word=tr('feedback'), i=text.indexOf(word);
    if(item.action!=='feedback'||i<0||!M.fankui?.fromBulletin) return el('p','',text);
    const line=el('p'), action=btn('jt-feedback',word,()=>M.fankui.fromBulletin(tr(item.title)));
    action.setAttribute('aria-haspopup','dialog'); action.setAttribute('aria-controls','fk');
    line.append(text.slice(0,i),action,text.slice(i+word.length));
    return line;
  });
  paper.replaceChildren(time(item.date),el('h3','',tr(item.title)),...lines);
}
function illustration(kind) {
  const fig=el('figure','jt-figure'), frame=el('div','jt-frame');
  const border=kind==='borders', xuan=window.XUAN?.[lang()] || {};
  let options=[];
  if(border) {
    options=['jin','mo','xian'].map(k=>[k,'art/xuan_'+k+'.webp',tr([xuan[k] || k]),tr([xuan[k+'_d'] || ''])]);
  } else if(kind==='scenes'){
    if(window.INLINE) return null;
    options=['qinhuai','amsterdam','nagasaki'].map(k=>[k,'shi/'+k+'.webp',tr(k)]);
  } else if(kind==='map'){
    options=[['map','art/jie_layers_'+lang()+'.webp',tr('map')]];
  } else return null;
  fig.append(frame); frame.dataset.kind=kind;
  const cap=el('figcaption'), controls=el('div','jt-choices'), desc=el('span','jt-desc');
  desc.setAttribute('aria-live','polite');
  if(options.length>1) {
    controls.setAttribute('role','group'); controls.setAttribute('aria-label',tr(kind));
    cap.append(controls); if(border) cap.append(desc); fig.append(cap);
  }
  let ticket=0;
  const choose = i => {
    const [key,url,label,note]=options[i], token=++ticket;
    const im=el('img'); im.alt=label; im.decoding='async'; im.draggable=false;
    im.onload=()=>{
      if(token!==ticket) return;
      const old=frame.firstElementChild;
      frame.append(im); frame.hidden=false;
      if(old && !M.REDUCED && im.animate) {
        const swipe=im.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],
          {duration:280,easing:'cubic-bezier(.2,.7,.2,1)'});
        swipe.onfinish=()=>old.remove();
      } else old?.remove();
    };
    im.onerror=()=>{ if(token===ticket){ frame.replaceChildren(); frame.hidden=true; } };
    im.src=url;
    [...controls.children].forEach((b,j)=>b.setAttribute('aria-pressed', i===j));
    desc.textContent=note||''; fig.dataset.choice=key;
  };
  if(options.length>1) options.forEach((v,i)=>{
    const b=btn('',v[2],()=>{ if(v[0]!==fig.dataset.choice)choose(i); });
    b.addEventListener('keydown',e=>{
      const delta={ArrowRight:1,ArrowLeft:-1}[e.key]; if(!delta)return;
      const to=(i+delta+options.length)%options.length; e.preventDefault(); controls.children[to].focus(); choose(to);
    });
    controls.append(b);
  });
  choose(0);
  return fig;
}
function log(){
  logs.replaceChildren();
  for(const [i,c] of changes.entries()){
    const row=el('article','jt-record'), h=el('h3'), info=el('div','jt-detail');
    const b=btn('jt-summary','',()=>expand(c.id===expanded?'':c.id, true));
    if(c.version&&i&&changes[i-1].version===c.version&&changes[i-1].date===c.date)row.classList.add('jt-same');
    else if(c.version)row.classList.add('jt-release');
    const stamp=time(c.date); if(c.version)stamp.append(el('small','jt-ver',c.version)); b.append(stamp,el('span','',tr(c.title)), mark());
    info.id='jt-change-'+i; b.setAttribute('aria-controls',info.id); h.append(b); row.append(h,info); logs.append(row);
  }
  if(!changes.length) logs.append(el('p','jt-empty',tr('empty')));
  expand(expanded,false);
}
function expand(id, scroll){
  expanded=id;
  let target;
  changes.forEach((c,i)=>{
    const row=logs.children[i], b=row.querySelector('button'), info=b.parentNode.nextElementSibling, on=id===c.id;
    row.classList.toggle('jt-current',on); b.setAttribute('aria-expanded',on); info.hidden=!on;
    if(!on) {info.replaceChildren();return;}
    target=row;
    const f=illustration(c.figure);
    info.replaceChildren(...(f?[f]:[]),el('p','',tr(c.text)));
    if(c.id==='release-v52_2' || c.id==='release-v52_2-1'){
      const links=el('nav','jt-watch'), main=c.id==='release-v52_2';
      const items=main ? [
       [['放映反清浪潮','Play the uprisings','反清の動きを上映','반청 봉기 상영'],'?yongli=1#hd=v&d=1648.1353&p=*115.87~28.68~3.4'],
       [['放映南明内争','Play Southern Ming rivalries','南明の内紛を上映','남명 내분 상영'],'?yongli=2#hd=v&d=1652.205&p=*105.44~25.11~3.4']
      ] : [
       [['宁夏之役','Ningxia','寧夏の戦い','영하 전투'],'./#hd=v&d=1592.35&p=*106.27~38.47~5&b=ningxia&n=0'],
       [['平壤之战','Pyongyang','平壌の戦い','평양 전투'],'./#hd=v&d=1593.102&p=*125.75~39.03~5&b=pyongyang&n=0']
      ];
      for(const [label,href]of items) {
        const a=el('a','',tr(label));a.href=href;a.target='_blank';a.rel='noopener';links.append(a);
      }
      info.append(links);
    }
  });
  if(scroll && target){
    const offset=target.getBoundingClientRect().top-logs.getBoundingClientRect().top+logs.scrollTop;
    logs.scrollTop=Math.max(0,offset-8);
  }
}
function wordsNow(){
  attach();
  const label=tr('entry');
  bookBtn.replaceChildren(el('b','',label),el('b','jt-short',tr('short')),el('small','jt-ver',atlasVersion));
  menuBtn.textContent=label; dlg.setAttribute('aria-label',label);
  lh.id='jt-lh';rh.id='jt-rh'; lh.textContent=tabBtns[0].textContent=tr('notice'); rh.textContent=tabBtns[1].textContent=tr('changes');
  prev.setAttribute('aria-label',tr('previous')); next.setAttribute('aria-label',tr('next'));
  x1.textContent=x2.textContent=tr('close');
  if(dlg.open){notice();log();}
  flag();
}
function open(from=bookBtn,id) {
  if(dlg.open || M.showing || M.jie?.on || $('#book.is-out') || $('dialog:modal')) return;
  list(); origin=from; resume=!B.on && !!M.playing;
  if(resume) M.play(false);
  pick=Math.max(0,notices.findIndex(n=>n.id===id)); expanded=latest(1);
  if(!sphere.getAttribute('src')){
    B.load();
    const source=$('#book .bk-r img.new');
    if(source?.src) sphere.src=source.src; else art.hidden=true;
  }
  notice(); log(); select(notices.length && (id || fresh(0) || !fresh(1)) ? 0 : 1);
  dlg.showModal(); body.scrollTop=logs.scrollTop=0; focusTop(); read();
}
function focusTop(){(small.matches ? tabBtns[tab] : x1).focus({preventScroll:true});}
sphere.onerror=()=>{art.hidden=true;};
dlg.addEventListener('close',()=>{
  if(resume && !B.on && !M.showing && !$('dialog:modal')) M.play(true);
  resume=false;
  (origin===menuBtn && $('#menu')?.hidden ? $('#more') : origin)?.focus({preventScroll:true});
});
dlg.addEventListener('click',e=>{
  e.stopPropagation();
  if(e.target===dlg) {const r=dlg.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) close();}
});
dlg.addEventListener('keydown',e=>{
  e.stopPropagation();
  const i=tabBtns.indexOf(e.target);
  if(i>=0 && ['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){
    e.preventDefault(); select(e.key==='Home'?0:e.key==='End'?1:1-i); tabBtns[tab].focus();
  }
});
bookBtn.addEventListener('click',e=>e.stopPropagation());
small.addEventListener('change',()=>{select(tab);if(dlg.open)focusTop();});
new MutationObserver(wordsNow).observe(root,{attributes:true,attributeFilter:['lang','data-lang']});
window.addEventListener('pageshow',()=>{if(!dlg.open){list();flag();}});
list(); wordsNow();
M.bulletin={open:id=>open(B.on?bookBtn:menuBtn,id), close, get on(){return dlg.open;}};
}
if (window.KAI?.all) setupJiashenBulletin();
else window.addEventListener('mj-all', setupJiashenBulletin, {once:true});


