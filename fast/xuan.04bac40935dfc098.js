/* 专题页：右侧展开，地图随所读的一节移动并跳到那一年 */
(() => {
const M = window.MJ, $ = M.$, box = $('topic'), body = $('p-body'), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, btn = (t, f, c) => { const b = el('button', c, t); b.type = 'button'; b.onclick = f; return b; };
const span = y => `${Math.floor(y[0])}至${Math.floor(y[1])}年`, pic = (s, cap, c) => { const f = el('figure', c), i = el('img'); i.alt = ''; i.loading = 'lazy'; i.src = M.asset('sages/' + s); f.append(i); if (cap) f.append(el('figcaption', '', cap)); return f; };
let stops = [], on = -1, lock = 0;
/* 镜头：面板占去一侧，落点挪到余下的画面正中 */
const go = (at, d) => { if (at) M.goto(at[0], at[1], at[2], d, ...(M.people ? M.people.side(box) : [])); };
const books = (l, h, deed) => { const s = el('section', 'bk'); s.append(el('h4', '', h)); const o = el('ol'); l.forEach(r => { const [y, t, own, x] = deed ? [r[0], r[1], '', r[2]] : r; const li = el('li'), n = el('span', 'y', Math.floor(y) + '年'), p = el('p'); p.append(el('strong', '', deed ? t : '《' + t + '》')); if (own) { const e = el('em', '', own); e.dataset.raw = ''; p.append(e); } if (x) p.append(el('span', '', x)); li.append(n, p); o.append(li); }); s.append(o); return s; };
const say = (t, from) => { const q = el('blockquote'); q.append(el('p', '', t), el('cite', '', from)); return q; };
const srcs = (t, l) => { const f = el('footer'); if (l?.length) f.append(M.icon(btn('史料出处', () => M.srcList(t, l)), 'src')); return f; };
/* 归在哪一地区，看他是哪里人，地区与年表相同；多数可由活动之地推出，客居异地的另列 */
const FROM = {}; for (const [k, l] of [['cn', '朱舜水 隐元 沈福宗'], ['jp', '支仓常长'], ['ne', '约翰三世·索别斯基 卜弥格 叶尔马克'], ['af', '恩津加 法西利达斯 穆莱·伊斯梅尔'], ['eu', '利玛窦 汤若望 南怀仁 范礼安 罗历山 三浦按针 科恩 塔斯曼 哈得孙 尚普兰 维埃拉 埃德蒙·哈雷']]) l.split(' ').forEach(n => { FROM[n] = k; });
const land = (n, q) => FROM[n] || window.zoneOf(...q.at);
const KINDS = [['si', '思想'], ['ke', '科学'], ['wen', '文学'], ['yi', '美术和音乐'], ['zheng', '政治与军事'], ['hai', '航海与交流'], ['jiao', '宗教']]; let kind = 'si';
let nearPeople=false, peopleTop=0;function crowd(but,main=false) { // 同时代的人物：按类切换，每类按地区分，依生年排
  const s = el('section', 'crowd'), tabs = el('div', 'kinds'), list = el('div'), all = Object.entries(SAGES).sort((a, b) => a[1].y[0] - b[1].y[0]), g = q => q.g || 'si'; if (but) kind = g(SAGES[but]);
  const pick=btn('',()=>{nearPeople=!nearPeople;body.scrollTop=0;fill()});
  pick.className='ux-near';pick.dataset.raw='';
  const empty=el('p','ux-empty');empty.dataset.raw='';
  if(main)s.append(pick);
  const fill = () => {
    const near=main&&nearPeople,year=Math.floor(M.nowDate());
    const here=M.people.all.filter(p=>{
       const v=M.people.where(p,M.nowDate());
       return v && M.ux.inView(v);
    });
    const names=new Set(here.map(p=>p.n));
    pick.textContent=M.ux.t(year+' 年图中人物','In view, '+year,year+'年の地図内',year+'년 지도 속 인물')+'　'+names.size;
    pick.setAttribute('aria-pressed',near);
    pick.title=M.ux.t('按当年行迹筛选，按类别可返回名录','Filter by location this year. Pick a category to return.','この年の足跡で絞り込み','해당 연도의 행적으로 필터링');
    list.replaceChildren();
    if(near&&!names.size){
      empty.textContent=M.ux.t('这一带当年没有人物记录。点上方筛选可返回名录。','No records here this year. Tap again for all people.','該当する人物はいません。再度押して一覧に戻ります。','해당 인물이 없습니다. 다시 눌러 목록을 보세요.');
      list.append(empty);
    }
    [...tabs.children].forEach(b => b.setAttribute('aria-pressed', !near && b.dataset.k === kind)); const born = z => all.find(q => g(q[1]) === kind && land(...q) === z)?.[1].y[0] ?? 9e3, Z = [...window.ZONES].sort((a, b) => M.eye === 'all' ? born(a[0]) - born(b[0]) : (b[0] === M.eye) - (a[0] === M.eye)); /* 眼前所看的地区排在最前；看全球时，按各地最早一位的生年排 */ for (const [z, h] of Z) { const l = all.filter(q => (near?names.has(q[0]):g(q[1])===kind)&&land(...q)===z); if (!l.length) continue; list.append(el('h4', '', h)); const d = el('div', 'faces'); l.forEach(([n, q]) => { const b = btn('', () => M.ka ? M.ka.toPerson(n) : sage(n)); if (n === but) b.setAttribute('aria-current', 'true'); if (q.img) { const i = el('img'); i.alt = ''; i.loading = 'lazy'; i.src = M.asset('sages/' + q.img); b.append(i); } else b.append(M.people?.glyph('i', n) || el('i', '', n[0])); b.append(el('strong', '', n), el('span', '', (q.yShort || `${Math.floor(q.y[0])}—${Math.floor(q.y[1])}`))); d.append(b); }); list.append(d); } };
  for (const [k, t] of KINDS) { if (!all.some(q => g(q[1]) === k)) continue; const b = btn(t, () => { if(main)nearPeople=false;kind = k; fill(); }); b.dataset.k = k; b.style.setProperty('--hue', `rgb(${M.people?.HUE[k] || ''})`); tabs.append(M.icon ? M.icon(b, 'k_' + k) : b); } if (tabs.children.length > 1) s.append(tabs); s.append(list); fill(); return s;
}
function show(nodes, list) { box.classList.remove('list'); body.replaceChildren(...nodes.filter(Boolean)); body.scrollTop = 0; stops = list; on = -1; if (box.hidden) { M.closeAll(); box.hidden = false; } $('p-back').hidden = false; lock = 0; follow(); body.focus({ preventScroll: true }); }
function topic(id) {
  const t = TOPICS[id]; if (!t) return; const top = el('div', 'top'), a = el('div'); a.append(el('h3', '', t.t), (o => { o.dataset.raw = ''; return o; })(el('p', 'own', t.own)), el('p', 'yr', span(t.y)), el('p', 'sub', t.sub)); top.append(pic(t.img, t.cap), a);
  const S = t.parts.map(q => { const s = el('section', 'part'); s.append(el('p', 'g', q.g + '　' + q.p), el('h4', '', q.h)); if (q.img) s.append(pic(q.img, q.cap)); q.x.split('\n').forEach(x => s.append(el('p', 'x', x))); return s; });
  show([top, ...S, t.say?.length ? (s => { s.append(el('h4', '', '本人语录'), ...t.say.map(q => say(...q))); return s; })(el('section', 'words')) : null, books(t.works, '著作'), srcs(t.t, t.s), el('h3', 'mid', '同时代的人'), crowd()], t.parts.map((q, i) => ({ e: S[i], at: q.at, d: q.d })));
}
function sage(n) {
  const q = SAGES[n]; if (!q) return; const top = el('div', 'top'), a = el('div'); a.append(el('h3', '', n), (o => { o.dataset.raw = ''; return o; })(el('p', 'own', q.own && q.own !== n ? q.own : '')), el('p', 'yr', (q.yFull || span(q.y))), el('p', 'sub', q.kind + '　' + q.p)); if (q.img) top.append(pic(q.img, q.pic && `${q.pic.k}　${q.pic.b}`)); top.append(a);
  const s = el('section', 'part'); q.x.split('\n').forEach(x => s.append(el('p', 'x', x))); if (q.pic?.more) s.append(pic(...q.pic.more, 'more')); const way = M.people?.all.find(p => p.n === n), legs = way && way.s.length > 2 ? (o => { o.append(el('h4', '', '足迹'), M.people.list(way, i => { close(); M.people.select(n); M.people.jump(i); })); return o; })(el('section', 'bk')) : null; M.people?.select(n, { quiet: 1, keep: 1 }); show([top, s, legs, q.say ? say(...q.say) : null, q.works?.length ? books(q.works, q.g === 'yi' ? '艺术作品' : '著作') : null, q.deeds?.length ? books(q.deeds, '生平大事', 1) : null, srcs(n, q.s), el('h3', 'mid', '同时代的人'), crowd(n)], [{ e: top, at: q.at, d: q.d }]);
}
function follow() { // 读到哪一节，镜头就去哪里
  if (box.hidden || !stops.length) return; const line = body.getBoundingClientRect().top + body.clientHeight * .42; let i = 0; stops.forEach((q, k) => { if (q.e.getBoundingClientRect().top < line) i = k; }); if (i === on) return; on = i; stops.forEach((q, k) => q.e.classList.toggle('on', k === i && stops.length > 1)); go(stops[i].at, stops[i].d);
}
let wait = 0; body.addEventListener('scroll', () => { clearTimeout(wait); wait = setTimeout(follow, 160); });
function home() { M.closeAll(); M.people?.drop(); const l = Object.entries(TOPICS).map(([id, t]) => { const b = btn('', () => topic(id), 'lead'); b.append(pic(t.img)); const a = el('div'); a.append(el('strong', '', t.t), el('span', '', span(t.y)), el('span', '', t.sub)); b.append(a); return b; }); body.replaceChildren(...l, el('h3', 'mid', '同时代的人'), crowd(null,true)); const y=peopleTop;
 requestAnimationFrame(()=>{if(!box.hidden&&$('p-back').hidden)body.scrollTop=y;}); stops = []; box.hidden = false; $('p-back').hidden = true; body.focus({ preventScroll: true }); }
const close = () => { box.hidden = true; stops = []; }; body.addEventListener('scroll',()=>{if(!box.hidden&&$('p-back').hidden)peopleTop=body.scrollTop;},{passive:true});
 $('p-close').onclick = close; $('p-back').onclick = home; $('topicbtn').onclick = () => box.hidden ? home() : close();
box.addEventListener('keydown', e => e.stopPropagation());
/* 面板开着时，焦点无论在哪里，按 Esc 都关上 */
addEventListener('keydown', e => { if (e.key !== 'Escape' || !box.offsetWidth || M.story?.on || document.querySelector('dialog:modal')) return; close(); e.stopImmediatePropagation(); e.preventDefault(); }, true);
/* 城邑卡片上的入口：在此居住、著述过的人 */
const of = name => [...Object.entries(TOPICS).filter(([, t]) => t.parts.some(q => q.p === name)).map(([id, t]) => [t.t, () => topic(id)]), ...Object.entries(SAGES).filter(([, q]) => q.p === name).map(([n]) => [n, () => M.ka ? M.ka.toPerson(n) : sage(n)])];
M.topics = { topic, sage, home, close, of, get open() { return !box.hidden; } };
})();

;
/* 人物上图：每人依行迹（lives*.js）出现在当年所在的地方，换地方时沿路移过去。
   平日只显近两年有事的几位，打开人物一册时显出更多；点小像，画出一生所到之处，右侧列行迹，可以走一遍。 */
(() => {
'use strict';
const M = window.MJ, A = M.mode, $ = M.$, { clamp, ss, mix, INK } = M, { el, btn, year } = A, F = window.FACES, LIVES = window.LIVES || {};
const HUE = { zheng: [201, 82, 64], si: [110, 158, 190], ke: [98, 168, 142], wen: [226, 190, 120], yi: [188, 140, 192], hai: [126, 190, 206], jiao: [222, 210, 180] };
const LEFT = new Set(('万历帝 崇祯帝 努尔哈赤 康熙帝 郑成功 李自成 徐光启 利玛窦 织田信长 丰臣秀吉 德川家康 德川家光 李舜臣 松尾芭蕉 伊丽莎白一世 腓力二世 亨利四世 伽利略 黎塞留 古斯塔夫二世 克伦威尔 路易十四 威廉三世 伊凡四世 赫梅利尼茨基 克里斯蒂娜 阿列克谢 '
  + '阿拔斯一世 穆拉德四世 科普鲁律·穆罕默德 萨巴泰·泽维 阿克巴 贾汉吉尔 沙贾汗 奥朗则布 希瓦吉 纳黎萱 苏丹阿贡 那莱 科恩 恩津加 法西利达斯 穆莱·伊斯梅尔 胡安娜·伊内斯修女 尚普兰 维埃拉 叶尔马克').split(' ')); // 同时有事的人多时先显这些，各地区都有
/* 每人的底子：行迹、像、类别 */
const ALL = Object.entries({ ...Object.fromEntries(Object.entries(window.TOPICS || {}).map(([id, t]) => [t.t, { ...t, get sub() { return t.sub; }, get works() { return t.works; }, topic: id, g: 'si', kind: t.kind || '思想家', at: t.parts[0].at, p: t.parts[0].p }])), ...SAGES }).map(([n, q]) => {
  const s = (LIVES[n] || [[q.y[0], q.at[0], q.at[1], q.p, ''], [q.y[1], q.at[0], q.at[1], q.p, '']]).map(v => ({ y: v[0], lo: v[1], la: v[2], p: v[3], x: v[4] || '' })); for (let i = 1; i < s.length; i++) s[i].lo += 360 * Math.round((s[i - 1].lo - s[i].lo) / 360);
  const legs = s.map((b, i) => { if (!i) return null; const a = s[i - 1], k = Math.cos((a.la + b.la) / 2 * Math.PI / 180), L = Math.hypot((b.lo - a.lo) * k, b.la - a.la); if (L < .05) return null; const up = L > 1 ? Math.min(L * .13, 7) * (i % 2 ? 1 : -1) : 0, nx = -(b.la - a.la) / L * up, ny = (b.lo - a.lo) * k / L * up, m = Math.max(6, Math.min(40, Math.round(L))), pts = []; for (let j = 0; j <= m; j++) { const t = j / m, h = 4 * t * (1 - t); pts.push([mix(a.lo, b.lo, t) + nx * h, clamp(mix(a.la, b.la, t) + ny * h, -80, 84)]); } return { pts, L, T: Math.min((b.y - a.y) * .55, .22 + L / 55) }; });
  // 足迹只取远行内已有的弯折和日期。人物册的编号仍只计停靠点。
  if(q.sailPath){
    const route=window.VOYAGES.find(v=>v.id===q.sailPath).path;
    for(let i=1;i<s.length;i++){
      const a=s[i-1],b=s[i],line=route.filter(r=>a.y<=r[2] && r[2]<=b.y);
      if(!legs[i] || line.length<2)continue;
      const pts=line.map(([x,y])=>[x+360*Math.round((a.lo-x)/360),y]);
      const times=line.map(r=>r[2]);
      legs[i]={pts,times,T:b.y-a.y,L:legs[i].L};
    }
  }

  // 弯折仅用于画线。行迹册仍只列有典据的停靠地点。
  if(q.img?.startsWith('round3_')){
    const bends={
      ruy:{3:[[1.5,51.52],[1.64,51],[.1,50.45],[-5,49.6],[-7.1,48.3],[-10.5,44],[-10.6,39],[-9.5,36.3],[-6,35.94],[-4,36.06],[1,37.5],[9,37.8],[12,36.6],[15.39,36.42]]},
      john2:{1:[[4.05,51.91],[2.3,51.38],[.55,50.46],[-6,49.35],[-10.8,42],[-17,29],[-25,14],[-30,1],[-34.4,-7]],2:[[-34.69,-9.6],[-36.1,-11.6],[-38.37,-13.31]],3:[[-38.37,-13.31],[-36.1,-11.6],[-34.69,-9.6]],4:[[-34.5,-6.9],[-32,4],[-36,24],[-31,37],[-12,47],[-6,49.35],[.55,50.46],[2.3,51.38],[4.05,51.91]]},
      elis2:{1:[[-1.35,50.9],[-2.4,50.13],[-6.8,49.52],[-23,48],[-44,43],[-57,41.5],[-67,42.2],[-70.4,42.6]]},
      peter:{1:[[-66,13.5],[-62.63,16.3]],2:[[-64,22],[-71,33],[-73.85,40.4]],3:[[-73.8,40.5],[-73.95,39.3],[-74.87,38.73],[-75.28,39.16]],4:[[-75.28,39.16],[-74.87,38.73],[-73.95,39.3],[-73.8,40.5]]},
      guz:{2:[[-79.55,-8.5],[-81.88,-4.6],[-82.2,1],[-81.44,6.1],[-79.43,7.08]],3:[[-79.64,9.53],[-78.3,10.24],[-76,10.85]],4:[[-78,16],[-82.4,20.5],[-85.4,21.62],[-85.1,22.37],[-83.47,23.29]],5:[[-80.85,23.35],[-79.9,25.82],[-78.7,29.65],[-61,36.4],[-39,38.56],[-27,39.89],[-11,38.57]]}
    }[q.img.slice(7,-5)];
    for(const k of Object.keys(bends||{})){
      const a=s[k-1],b=s[k], line=[[a.lo,a.la],...bends[k],[b.lo,b.la]],v=[];
      // 岬角前后用短弧相接，按弧长取点，免得拐弯时忽快忽慢。
      const mid=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
      const dist=(a,b)=>Math.hypot((a[0]-b[0])*Math.cos((a[1]+b[1])*Math.PI/360),a[1]-b[1]);
      const arc=[line[0]],d=[0],push=p=>{d.push(d.at(-1)+dist(arc.at(-1),p));arc.push(p)};
      for(let j=1;j+1<line.length;j++){
        const p=line[j],q=line[j-1],r=line[j+1],l=dist(p,q),m=dist(p,r);
        const f=Math.min(.85,.34*l,.34*m),x=mid(p,q,f/l),y=mid(p,r,f/m);
        for(let w=0;w<=8;w++)push(mid(mid(x,p,w/8),mid(p,y,w/8),w/8));
      }
      push(line.at(-1));
      const L=d.at(-1),n=Math.ceil(L/.115);
      for(let h=0,j=1;h<n;h++){
        const z=h*L/n;while(j<arc.length-1 && d[j]<z)j++;
        v.push(mid(arc[j-1],arc[j],(z-d[j-1])/(d[j]-d[j-1])));
      }
      v.push([b.lo,b.la]);legs[k].pts=v;legs[k].L=L;
    }
  }

  // 弯折仅用于画线。行迹册仍只列有典据的停靠地点。
  if(q.img?.startsWith('round4_')){
    const bends={
      zhang:{3:[[122.3,30.27],[122.47,30.79],[122.23,31.15],[121.86,31.42],[121.17,31.78],[120.3,31.96],[119.76,32.27],[119.42,32.24],[119.05,32.2],[118.73,32.11],[118.61,31.81],[118.44,31.53]]},
      duo:{4:[[119.42,32.14],[119.09,32.24],[118.76,32.13]]},
      kos:{1:[[100.57,13],[101,9],[104.7,3],[104,1.12],[103.4,1.18],[102,2.02],[99,4.8],[95,6],[82,3.8],[66,-12],[52,-25],[35,-34],[19,-36.2],[11,-35],[-4,-22],[-18,5],[-21,32],[-12,44],[-6,48]],2:[[-4.72,48.27],[-5.04,48.4],[-4.6,49],[-2.25,49.95],[-1.83,49.71],[.1,49.49],[1.2,49.38]],3:[[1.18,49.42],[.2,49.45],[-1.83,49.71],[-2.25,49.95],[-4.64,49],[-5.04,48.4],[-4.72,48.27]]},
 fre:{1:[[1,49.44],[.01,49.49],[-2,49.87],[-6,49],[-30,49],[-52,52.3],[-56.4,51.3],[-59,50],[-64,49.6],[-66,49],[-69.7,47.87]],2:[[-72.5,46.35],[-73.5,45.5],[-74.6,45],[-75.5,44.7]],3:[[-75.5,44.7],[-74.6,45],[-73.5,45.5],[-72.5,46.35]]},
 cal:{1:[[.01,49.49],[-2,49.87],[-6,49],[-39,48],[-52,52.3],[-56.4,51.3],[-59,50],[-64,49.6],[-66,49],[-69.7,47.87],[-71.21,46.81]],2:[[-76.49,44.2],[-79.06,43.24],[-79.15,42.81],[-82.89,41.85],[-83.07,42.38],[-82.48,43.04],[-82.9,45.4],[-84.6,45.82],[-86.28,45.28],[-87.62,41.9],[-89.4,41.3],[-90.43,39.38],[-90.2,38.6],[-89.16,37],[-90.08,35.1],[-91.1,33],[-91.5,31.3],[-91.16,30.4],[-90,29.95]],3:[[-90,29.95],[-91.16,30.4],[-91.5,31.3],[-91.1,33],[-90.08,35.1],[-89.16,37],[-90.2,38.6],[-90.43,39.38],[-87.6,41.9],[-84.6,45.82],[-82.9,45.4],[-83.07,42.38],[-82.89,41.85],[-79.15,42.81],[-79.06,43.24],[-76.49,44.2],[-73.5,45.5],[-71.2,46.81],[-64,49.6],[-59,50],[-56.4,51.3],[-52,52.3],[-26,47],[-4,46]],4:[[-8,45],[-21,30],[-45,19],[-62,16],[-72.3,18.5],[-75.1,19.7],[-84,21],[-86,22.3],[-89,26.7],[-94,27.5]]},
 jin:{1:[[1.3,49.3],[-3,46],[-6,42]],2:[[-17,27],[-18,10],[-7,-8],[17,-36],[26,-36],[45,-29],[74.12,15.4],[76,7],[81,5.2],[95,5.8],[103,1.2],[104.6,1.15],[107,6],[112,12],[114,19]],3:[[113.3,23.18],[113.63,24.83],[114.94,25.87],[115.91,28.69],[116.42,29.74],[118.46,31.36]],5:[[114,19],[112,12],[107,6],[104.6,1.15],[103,1.2],[95,5.8],[81,5.2],[76,7],[74.12,15.4],[66,19],[57,24],[56.4,26.66],[48,30.3],[44.4,33.3],[36.6,36.2],[31.3,30],[30,31.8],[23,34.8],[15.5,37],[15.5,38.24],[12.3,41.7]],7:[[8,48],[2,47],[-4,41]],9:[[113.39,23.1],[114.64,25.2],[115.48,27.3],[116.5,28.91],[118.82,29.2]]},
 scho:{2:[[3,52.6],[1.5,51.2],[-1.6,50],[-7,49],[-16,33],[-24,17],[-30,-5],[-40,-23],[-51,-34],[-65.8,-47.74],[-66,-52],[-65.1,-54.85],[-66,-55.8]],3:[[-68,-56.35],[-75,-55],[-79,-34],[-89,-29],[-118,-20]],4:[[-146,-14.7],[-148,-14.9],[-166,-16]],5:[[-178.2,-14.3],[-185,-12],[-193,-6],[-207,-2],[-218,-1.5],[-224,-.16],[-229,.44],[-231.6,.3]],6:[[126.8,-1],[124.3,-1.6],[120.15,-6.7],[116,-6.7],[110,-5.3],[107,-5.75]],7:[[106.3,-5.81],[105.8,-5.84],[104,-7.6],[90,-13],[70,-20],[56,-27],[35,-34],[22,-36],[15,-35],[1,-22],[-17,-6],[-26,19],[-16,42],[-7,49],[-4,49.9],[1.6,51]],10:[[106,-5.8],[105.8,-5.84],[104,-7.6],[90,-13],[70,-20],[51,-16]]}
    }[q.img.slice(7,-5)];
    if(q.img==="round4_jin.webp"){bends[4]=bends[3].slice().reverse();bends[8]=bends[2].slice()}
    if(q.img==="round4_scho.webp")bends[8]=bends[7].slice().reverse()
    if(q.img==="round4_kos.webp"){bends[2]=[[-2.1,48.12],[.4,48.1]];bends[3]=bends[2].slice().reverse();bends[4]=bends[1].slice().reverse()}
    for(const k of Object.keys(bends||{})){
      if(!legs[k])continue;
      const a=s[k-1],b=s[k], dest=b.lo,line=[[a.lo,a.la],...bends[k].map(([x,y])=>[x+360*Math.round((a.lo-x)/360),y]),[dest,b.la]],v=[];
      // 岬角前后用短弧相接，按弧长取点，免得拐弯时忽快忽慢。
      const mid=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
      const dist=(a,b)=>Math.hypot((a[0]-b[0])*Math.cos((a[1]+b[1])*Math.PI/360),a[1]-b[1]);
      const arc=[line[0]],d=[0],push=p=>{d.push(d.at(-1)+dist(arc.at(-1),p));arc.push(p)};
      for(let j=1;j+1<line.length;j++){
        const p=line[j],q=line[j-1],r=line[j+1],l=dist(p,q),m=dist(p,r);
        if(l<.0001||m<.0001)continue;
        const f=Math.min(.85,.34*l,.34*m),x=mid(p,q,f/l),y=mid(p,r,f/m);
        for(let w=0;w<=8;w++)push(mid(mid(x,p,w/8),mid(p,y,w/8),w/8));
      }
      push(line.at(-1));
      const L=d.at(-1),n=Math.ceil(L/.115);
      for(let h=0,j=1;h<n;h++){
        const z=h*L/n;while(j<arc.length-1 && d[j]<z)j++;
        v.push(mid(arc[j-1],arc[j],(z-d[j-1])/(d[j]-d[j-1])));
      }
      v.push([dest,b.la]);legs[k].pts=v;legs[k].L=L;
    }
  }

  return { n, q, s, legs, g: q.g || 'si', face: F && q.img ? F.at[q.img.replace('.webp', '')] : undefined, al: 0, end: Math.max(q.y[1], s[s.length - 1].y), born: s[0].y, spot: -1 };
}), BY = new Map(ALL.map(p => [p.n, p]));
/* 某年所在：[经度, 纬度, 第几处, 在路上的程度] */
function where(p, d) { const s = p.s; if (d < p.born || d > p.end + (p.n==='李定国'?0:p.q.head22 ? .001 : .5)) return null; let i = 0; while (i < s.length - 1 && s[i + 1].y <= d) i++; const g = p.legs[i + 1]; if (g && g.times && d >= g.times[0]){
          const j=g.times.findIndex(v=>v>d);
          if(j>0){const u=(d-g.times[j-1])/(g.times[j]-g.times[j-1]),a=g.pts[j-1],b=g.pts[j];
            return [mix(a[0],b[0],u),mix(a[1],b[1],u),i,(j-1+u)/(g.pts.length-1)];}
        } if (g && d > s[i + 1].y - g.T) { const t = ss(0, 1, (d - s[i + 1].y + g.T) / g.T), u = t * (g.pts.length - 1), k = Math.min(g.pts.length - 2, Math.floor(u)), a = g.pts[k], b = g.pts[k + 1]; return [mix(a[0], b[0], u - k), mix(a[1], b[1], u - k), i, t]; } return [s[i].lo, s[i].la, i, 0]; }

/* ---------- 小像 ---------- */
/* 没有画像时写的字：英文取各词首字母，别的文字取译名开头的字 */
const initial = (n, k = 1) => M.lang() === 'en' ? M.tr(n).replace(/[^A-Za-z ]/g, '').split(' ').map(v => v[0]).join('').slice(0, 2) : [...M.tr(n)].filter(v => v !== '·').slice(0, k).join(''), glyph = (t, n) => { const e = el(t, '', initial(n)); if (M.lang() !== 'zh') e.dataset.raw = ''; return e; }; // 已是译文，不再交给译文函数
const head22pics=new Map();

const RIM = '#dccba0'; let im = null, extraFaces = null, secondFaces = null, thirdFaces = null, fourthFaces = null; const coins = new Map();
function coin(p, R) { // 圆框画像；没有画像的是一枚素圆，里面写姓
  const key = p.n + R + M.DPR + M.lang() + M.font(10), o = coins.get(key); if (o) return o; if(p.face!==undefined && !im && window.BOOK?.on&&!BOOK.el.classList.contains('is-out'))return null;
 const newer=p.q.head22;
 if(newer){
   if(!head22pics.has(p.n)){const a=new Image();head22pics.set(p.n,a);a.onload=()=>M.dirty();a.src=M.asset('sages/'+p.q.img)}
   const a=head22pics.get(p.n);if(!a.complete||!a.naturalWidth)return null;
 }
 const fourth=p.face>=F.fourth,third=p.face>=F.third&&!fourth,second=p.face>=F.second&&!third&&!fourth,wanli=p.face>=F.wanli&&!second&&!third&&!fourth;
 if(fourth&&!fourthFaces){fourthFaces=new Image();fourthFaces.onload=()=>{fourthFaces.ok=1;M.dirty()};fourthFaces.src=M.asset('art/round4-faces.webp');}
 if(fourth&&!fourthFaces.ok)return null;
 if(third&&!thirdFaces){thirdFaces=new Image();thirdFaces.onload=()=>{thirdFaces.ok=1;M.dirty()};thirdFaces.src=M.asset('art/round3-faces.webp');}
 if(third&&!thirdFaces.ok)return null;
 if(second&&!secondFaces){secondFaces=new Image();secondFaces.onload=()=>{secondFaces.ok=1;M.dirty()};secondFaces.src=M.asset('art/round2-faces.webp');}
 if(second&&!secondFaces.ok)return null;
 if(wanli && !extraFaces){extraFaces=new Image();extraFaces.onload=()=>{extraFaces.ok=1;M.dirty()};extraFaces.src=M.asset('art/wanli-faces.webp');}
 if(wanli && !extraFaces.ok)return null;
 if (p.face !== undefined && !newer && !wanli && !second && !third && !fourth && !im) { im = new Image(); im.onload = () => { im.ok = 1; M.dirty(); }; im.src = M.asset('art/faces.webp'); } if (p.face !== undefined && !newer && !wanli && !second && !third && !fourth && !im.ok) return null;
  const z = Math.max(2, M.DPR), S = (R + 4) * 2, c = el('canvas'); c.width = c.height = Math.ceil(S * z); const g = c.getContext('2d'); g.scale(z, z); g.translate(S / 2, S / 2);
  g.beginPath(); g.arc(0, 0, R + 1.6, 0, 7); g.fillStyle = INK(.85); g.fill(); g.save(); g.beginPath(); g.arc(0, 0, R, 0, 7); g.clip(); if (p.face !== undefined) { g.imageSmoothingQuality = 'high'; g.filter = 'saturate(.82) sepia(.12)'; if(newer){
   const a=head22pics.get(p.n),[cx,cy,r]=newer,w=a.naturalWidth,h=a.naturalHeight,s=Math.max(w/200,h/230);
   const z=Math.min(r*s,w/2,h/2),ix=clamp(w/2+(cx-100)*s-z,0,w-2*z),iy=clamp(h/2+(cy-115)*s-z,0,h-2*z);
   g.drawImage(a,ix,iy,z*2,z*2,-R,-R,2*R,2*R);
 }else g.drawImage(fourth ? fourthFaces : third ? thirdFaces : second ? secondFaces : wanli ? extraFaces : im, p.face % F.cols * F.cell, fourth ? Math.floor((p.face-F.fourth)/F.cols)*F.cell : third ? Math.floor((p.face-F.third)/F.cols)*F.cell : second ? Math.floor((p.face-F.second)/F.cols)*F.cell : wanli ? 0 : Math.floor(p.face / F.cols) * F.cell, F.cell, F.cell, -R, -R, R * 2, R * 2); g.filter = 'none'; } else { g.fillStyle = '#16233d'; g.fillRect(-R, -R, R * 2, R * 2); const t = initial(p.n); g.fillStyle = '#f7efdc'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = M.font(R * (t.length > 1 ? .8 : 1.05) * (/^500/.test(M.font(10, 700)) ? 1.13 : 1), 700); g.fillText(t, 0, R * .06); }
  g.restore(); M.mark.frame(g, R);
  Object.assign(c, { S }); coins.set(key, c); if (coins.size > 500) coins.delete(coins.keys().next().value); return c;
}

/* ---------- 图上 ---------- */
let on = (() => { try { return localStorage.getItem('mjsh-people') !== '0'; } catch { return true; } })(), stored = k => { try { return new Set(JSON.parse(localStorage.getItem(k) || '[]')); } catch { return new Set(); } }, off = stored('mjsh-people-off'), solo = stored('mjsh-people-solo'), sel = null, run = null, ld = 0, seen = 0, clock = 0, hot = null;
/* 图上显不显人物：总开关、按类、按人三层。off 里存类别代号与人名；solo 是总开关或该类关着时单独点名要显的人 */
const open = p => solo.has(p.n) || on && !off.has(p.g) && !off.has(p.n), keep = () => { try { localStorage.setItem('mjsh-people', on ? '1' : '0'); localStorage.setItem('mjsh-people-off', JSON.stringify([...off])); localStorage.setItem('mjsh-people-solo', JSON.stringify([...solo])); } catch { /* 不记 */ } marks(); M.dirty(); };
const book = () => !$('topic').hidden, live = () => sel && (run || Math.abs(M.nowDate() - seen) < .004) ? ld : M.nowDate();
/* 近两年有事者在前；已经显出来的略加分，免得忽隐忽现 */
const weight = (p, d, w) => { const s = p.s[w[2]], a = d - s.y, b = p.s[w[2] + 1], next = b ? b.y - d : 9; return (w[3] > 0 ? 3 : 0) + (a < 1.6 ? 3 - a : a < 4 ? .6 : 0) + (next < .5 ? 1 : 0) + (LEFT.has(p.n) ? 1.6 : 0) + (p.face !== undefined ? .5 : 0) + (p.al > .1 ? 1.4 : 0) + (M.said(p.n) ? 4 : 0) + (M.ka?.who === p.n ? 40 : 0) + (s.x ? 0 : -1.5); };
const TRY = [19, 32, 50].flatMap(d => [[0, -1], [-.72, -.72], [.72, -.72], [0, 1], [-1, 0], [-.72, .72], [.72, .72], [1, 0]].map(([u, v]) => [u, v, d])); // [方向, 离小像边缘多远]
const upper = (p, y) => p.c[1] < y - 6; // 小像在所在之处的上方：姓名写在像的上边，尖角从像下出来，不穿姓名
/* 人物卡打开期间，保留小像相对地点的偏移。卡片、连线都使用同一个锚点。
   不把卡片本身当作这枚小像的障碍，也不用渐隐透明度决定锚点。 */
function cardPortrait(p, xy, reserve = false) {
  const o = M.ka?.cur;
  if (!o || o.at?.who !== p.n || sel || !open(p) || !xy || !A.plain || A.voyage || A.sea || M.hd?.off.people) return null;
  const R = M.VW < 760 ? 16 : 17.2 * M.big();
  if (!o.faceOffset) {
    if (!reserve && !(p.al > .05 || p.go)) return null;
    const dx = p.pc?.[0] - p.xy?.[0], dy = p.pc?.[1] - p.xy?.[1];
    const len = Math.hypot(dx, dy);
    const up = xy[1] > 2 * R + 43;
    o.faceOffset = p.al > .05 && len >= R + 3 && len < R + 69 ?
      [dx, dy] : [0, (up ? -1 : 1) * (R + 19)];
  }
  const [dx, dy] = o.faceOffset;
  return [xy[0] + dx, xy[1] + dy];
}
function portraitBounds(p, c, R) {
  const hw = Math.max(R + 3, M.sprite(p.n, 11.5 * M.big(), 800, '#fbf1d8', 1).lw / 2 - 2);
  return [c[0] - hw, c[1] - R - (c[1] < p.xy[1] - 6 ? 5 + 13 * M.big() : 3), hw * 2, R * 2 + 8 + 13 * M.big()];
}
function crowd(Y, d, boxes, dt) {
  const reserved53 = M.hd?.still || M.showing || M.film?.on || document.body.classList.contains('bare') ? 0 : Math.max(M.dock?.band?.()||0, M.ban.Z.G+M.ban.Z.R+2), stop53 = M.VH-Math.max(4,reserved53);
  const ep53=M.ka?.on && /^(?:e|now):/.test(M.ka.cur?.key||'') ? M.ka.p : null;
  const busy53=(b)=>ep53 && b[0]<ep53[0]+30 && b[0]+b[2]>ep53[0]-30 && b[1]<ep53[1]+30 && b[1]+b[3]>ep53[1]-30;
  const wide = book() || sel, broad = M.broad(), R = M.VW < 760 ? 16 : 17.2 * M.big(), cap = M.showing && !M.film?.man || !on && !solo.size ? 0 : sel ? 6 : book() ? (M.VW < 760 ? 12 : 34) : A.plain ? (M.VW < 760 ? 1 : broad ? 2 : 4) : 0, l = []; let by = 0; /* 所讲之事近旁至多两位 */
  const lead = new Set(M.leads?.() || []); // 图上已有他的行军旗签，不再重画人物标记
  for (const p of ALL) { p.go = false; if (lead.has(p.n) || p === sel || !cap && p.al <= 0 || !open(p)) continue; const w = d < (p.q.head22 ? Math.max(1690,p.born,p.n==='七世达赖喇嘛'?1716.6:p.n==='仓央嘉措'?1697.7:p.q.y[0]+15) : p.born + 15) ? null : where(p, d); if (!w || A.veil(w[0], w[1])) { p.al = 0; continue; } const [x, y, z] = A.S(w[0], w[1]); if (z < .25 || x < 8 || y < 8 || x > M.VW - 8 || y > M.VH - 8) { p.al = 0; continue; } p.w = w; p.xy = [x, y]; const k = weight(p, d, w); if (wide || k > 2 || solo.has(p.n)) l.push([k, p]); }
  l.sort((a, b) => b[0] - a[0]); let n = 0; const put = [], words = l.length && cap ? (M.named?.() || []).flatMap(h => (h.lay || []).flatMap(([T, x, y]) => T.lines.flatMap(q => q.a.map(([, dx]) => [x + dx - T.f / 2, y + q.y - T.f / 2, T.f, T.f])))) : []; // words：图上国名逐字所占的方框
  /* 指针沿途是否压着别的字；落点自己的城标不算 */
  const over = (c, x, y) => { const L = Math.hypot(x - c[0], y - c[1]), a = (R + 3) / L, b = 1 - 9 / L; for (let i = 0; i <= 5; i++) { const t = mix(a, b, i / 5), u = [mix(c[0], x, t) - 1.5, mix(c[1], y, t) - 1.5, 3, 3]; if (b > a && [boxes, words].some(q => q.some(o => A.hitB([o], u) && !A.hitB([o], [x - 1, y - 1, 2, 2])))) return true; } return false; };
  /* 逐个挑分数最高的；同一地区已经显了几位，其余的依次减分，免得都挤在一处 */ const many = {}; for (const q of l) q.z = window.zoneOf(((q[1].w[0] + 180) % 360 + 360) % 360 - 180, q[1].w[1]); const best = () => { let k = 0, v = -1e9; l.forEach((q, i) => { const s = q[0] - (many[q.z] || 0) * 1.3; if (s > v) { v = s; k = i; } }); return l.splice(k, 1)[0]; };
  while (l.length && n < cap) { const { 1: p, z: zn } = best(), [x, y] = p.xy, near = !wide && M.nearCore(x, y); if (!(p.w[3] > 0) && !M.world.cityAt(x, y, 10) || p.lift > clock - 1) { M.world.lift(p.w[0], p.w[1]); p.lift = clock; } 
    if (M.ka?.who === p.n) {
      const c = cardPortrait(p, p.xy, true);
      if (c) {
        p.c = c; p.pc = [...c]; p.thin = false; p.go = true;
        boxes.push(portraitBounds(p,c,R)); put.push(p);
        n++; if (near) by++; many[zn] = (many[zn] || 0) + 1;
        continue;
      }
    }
    
if (near && by >= 2) { p.spot = -1; continue; } const hw = Math.max(R + 3, M.sprite(p.n, 11.5 * M.big(), 800, '#fbf1d8', 1).lw / 2 - 2), order = p.spot >= 0 ? [p.spot, ...TRY.keys()] : [...TRY.keys()]; for (const strict of M.said(p.n) ? [1, 0] : [1]) { if (p.go) break; for (const i of order) { // 先找小像与指针都不压字的位置，没有再退一步，指针改成细线
      const [u, v, d] = TRY[i]; if (d > 40 && !M.said(p.n) && !(ep53 && Math.hypot(x-ep53[0],y-ep53[1])<52)) continue; /* 最远一圈只给正讲到的人 */ const c = [x + u * (R + d), y + v * (R + d)], b = [c[0] - hw, c[1] - R - (v < 0 ? 5 + 13 * M.big() : 3), hw * 2, R * 2 + 8 + 13 * M.big()]; if (b[0] < 4 || b[1] < 4 || b[0] + b[2] > M.VW - 4 || b[1] + b[3] > stop53 || busy53(b) || A.hitB(boxes, [b[0] - 4, b[1] - 3, b[2] + 8, b[3] + 6]) || A.hitB(words, b) || strict && over(c, x, y)) continue; p.thin = !strict; p.spot = i; p.go = true; p.c = c; boxes.push(b); put.push(p); n++; if (near) by++; many[zn] = (many[zn] || 0) + 1; break; } } if (!p.go) p.spot = -1; }
  for (const p of ALL) p.al = clamp(p.al + (p.go ? dt * 3 : -dt * 4), 0, 1);
  for (const p of put) face(Y, p, R, p.al * (sel ? .72 : 1), d, boxes);
}
const smooth = (p, c) => { const o = p.pc; if (!o || Math.hypot(o[0] - c[0], o[1] - c[1]) > 90 || p.al < .05) return p.pc = [...c]; M.gently(o, c[0], c[1], M.REDUCED ? 1 : M.ease(.22), 1); return o; };
function face(Y, p, R, al, d, boxes) {
  const m = coin(p, R); if (!m || al <= 0) return; const [x, y] = p.xy, [cx, cy] = smooth(p, p.c), h = hot === p ? 1.12 : 1, a = Math.atan2(y - cy, x - cx), e = R * h - .5, L = Math.hypot(x - cx, y - cy), up = upper(p, y), at = M.world.cityAt(x, y, 14), tip = at ? M.mark.ext(at) + 1 : 6; Y.save(); Y.globalAlpha = al; Y.anc?.(x, y); p.go2 = M.busy ? [cx, cy] : null;
  if (!at) for (const [c, r] of [[INK(.85), 3.6], ['#e2c482', 2.2]]) { Y.beginPath(); Y.arc(x, y, r, 0, 7); Y.fillStyle = c; Y.fill(); }
  if (L > e + tip + 3) { const w = 4 / R; Y.beginPath(); Y.moveTo(cx + Math.cos(a - w) * e, cy + Math.sin(a - w) * e); Y.lineTo(x - Math.cos(a) * tip, y - Math.sin(a) * tip); Y.lineTo(cx + Math.cos(a + w) * e, cy + Math.sin(a + w) * e); Y.closePath(); Y.lineJoin = 'round'; Y.strokeStyle = INK(.8); Y.lineWidth = 2.4; Y.stroke(); Y.fillStyle = RIM; Y.fill(); } // 尖角停在城标或小点的外缘
  const S = m.S * h; Y.drawImage(m, cx - S / 2, cy - S / 2, S, S); const s = p.s[p.w[2]], fresh = s.x && d - s.y < .9 && !(p.w[3] > 0) && p === null; const t = M.sprite(p.n, 11.5 * M.big(), 600, '#f7efdc', 1); Y.drawImage(t, M.snap(cx - t.lw / 2), M.snap(up ? cy - R - t.lh + 2 : cy + R - 1), t.lw, t.lh); Y.anc?.(); Y.restore();
  if (fresh) { Y.save(); Y.globalAlpha = al * (1 - ss(.7, .9, d - s.y)); A.label(Y, boxes, s.x, cx, cy + R + 18 * M.big(), 11 * M.big(), 600, '#f0d592', [[0, 0], [0, 12]]); Y.restore(); }
  const b = [cx - R - 3, cy - R - (up ? 18 : 3), R * 2 + 6, R * 2 + 21], c = at ? M.world.boxOf(at) : [x - 5, y - 5, 10, 10], u = Math.min(b[0], c[0]), v = Math.min(b[1], c[1]); A.spots().push([...b, (a, b) => M.ka && !M.showing ? M.ka.person(p.n, a, b) : select(p.n), s.x ? `${s.p}　${s.x}` : s.p, [u, v, Math.max(b[0] + b[2], c[0] + c[2]) - u, Math.max(b[1] + b[3], c[1] + c[3]) - v]]);
}
let spot = []; /* 选定的人此时占去的地方 */ const BIG = () => M.VW < 760 ? [21, 56] : [27, 74]; // 选定的人：小像的半径、离落点的高度；手机上略小
/* 一生行迹：走过的实线，将走的细点，各处编号 */
function road(Y, p, d, boxes) {
  const w = where(p, clamp(d, p.born, p.end)), col = HUE[p.g].map(v => Math.round(mix(v, 255, .3))), at = (pts, f) => { Y.beginPath(); let u = null; pts.forEach(v => { const q = A.S(v[0], v[1]); if (q[0] < -9000 || q[2] < .06) { u = null; return; } u && Math.abs(u[0] - q[0]) < M.VW * .7 ? Y.lineTo(q[0], q[1]) : Y.moveTo(q[0], q[1]); u = q; }); Y.stroke(); };
  Y.save(); Y.lineCap = Y.lineJoin = 'round'; p.legs.forEach((g, i) => { if (!g) return; const done = i <= w[2], cur = i === w[2] + 1 && w[3] > 0, n = Math.ceil(w[3] * (g.pts.length - 1)); if (done || cur) { const q = done ? g.pts : [...g.pts.slice(0, n), [w[0], w[1]]]; Y.setLineDash([]); Y.strokeStyle = INK(.75); Y.lineWidth = 4.6; at(q); Y.strokeStyle = `rgb(${col})`; Y.lineWidth = 2.3; at(q); Y.strokeStyle = 'rgba(255,250,232,.6)'; Y.lineWidth = .7; at(q); } if (!done) { Y.setLineDash([]); Y.strokeStyle = INK(.34); Y.lineWidth = 5; at(g.pts); Y.setLineDash([.1, 7]); Y.strokeStyle = INK(.9); Y.lineWidth = 5; at(g.pts); Y.strokeStyle = '#fbe6b4'; Y.lineWidth = 2.9; at(g.pts); } }); Y.restore();
  const R0 = 8.5, had = []; for (let i = p.s.length - 1; i >= 0; i--) { const s = p.s[i], [x, y0, z] = A.S(s.lo, s.la), at = M.world.cityAt(x, y0, 12), y = y0 - (at ? M.mark.ext(at) + R0 + 1 : 17), cur = i === w[2]; if (z < .2 || cur || had.some(q => Math.hypot(q[0] - x, q[1] - y) < 18)) continue; if (Math.hypot(A.S(w[0], w[1])[0] - x, A.S(w[0], w[1])[1] - y0) < 30) continue; had.push([x, y]); M.badge(Y, x, y, R0, i + 1, false, i < w[2]); boxes.push([x - R0, y - R0, R0 * 2, R0 * 2 + 8]); A.spots().push([x - 12, y - 12, 24, 26, () => jump(i), `${year(s.y)}年　${s.p}`]); if (!at && !A.hitB(boxes, [x - 24, y0 + 4, 48, 14])) A.label(Y, boxes, s.p, x, y0 + 12, 12 * M.big(), 800, '#fbf1d8', [[0, 0]]); }
  const [x, y] = A.S(w[0], w[1]); p.w = w; p.xy = [x, y]; const [R1, up] = BIG(); p.c = [x, y - up]; if (x > -9000) { const t = M.REDUCED ? .3 : clock * .55 % 1; Y.beginPath(); Y.arc(x, y, 4 + t * 20, 0, 7); Y.strokeStyle = `rgba(255,226,160,${.8 * (1 - t) ** 2})`; Y.lineWidth = 1.4; Y.stroke(); }
}
A.extra.push({
  under(Y, d, boxes) { // 选定的人先占下小像、姓名与指针的地方，大事题目、国名都让开
    for (const p of ALL) if (p.al > 0 && p.xy && p.xy[0] > 0 && !M.world.cityAt(p.xy[0], p.xy[1], 14)) boxes.push([p.xy[0] - 5, p.xy[1] - 5, 10, 10]); // 近旁没有城的人物落在一枚小点上，城名让开这一点
    spot = []; 
    if (!sel && M.ka?.who) {
      const p = BY.get(M.ka.who);
      if (p?.xy && p.w && p.go && p.xy[0] > 0) {
        const c = cardPortrait(p, p.xy);
        if (c) boxes.push(...spot = [portraitBounds(p,c,M.VW < 760 ? 16 : 17.2 * M.big())]);
      }
    }
    
if (!sel || A.voyage || A.sea) return; const w = where(sel, clamp(live(), sel.born, sel.end)), [x, y] = A.S(w[0], w[1]), [R1, up] = BIG(), hw = Math.max(R1 + 5, M.sprite(sel.n, 11.5 * M.big(), 800, '#fbf1d8', 1).lw / 2); if (x > -9000) boxes.push(...spot = [[x - hw, y - up - R1 - 22, hw * 2, R1 * 2 + 25], [x - 8, y - up + R1 + 3, 16, up - R1 - 8]]);
  },
  over(Y, d, boxes) { const dt = Math.min(.05, clock - (this.c ?? clock)); this.c = clock; if (A.voyage || A.sea) return; const u = sel ? live() : d; this.dt = dt; if (sel) road(Y, sel, u, boxes); },
  late(Y, d, boxes) { if (A.voyage || A.sea || M.hd?.off.people /* hudong：暂时收掉人物 */) return; const u = sel ? live() : d; crowd(Y, u, boxes, this.dt || .016); if (sel && sel.xy[0] > -9000) { sel.al = 1; face(Y, sel, BIG()[0], 1, u, boxes); } },
  tick(dt) { clock += dt; step(dt * (M.film?.rate ?? 1)); { const no = !A.plain && !sel && !book(); if (barBtn.disabled !== no) barBtn.disabled = no; } /* 平日人物只画在政区图上，换了别的主题，底栏这一枚置灰 */ if (sel || ALL.some(p => p.al > 0 && (p.al < 1 || p.w?.[3] > 0))) M.dirty(); if (sel && (M.showing && !M.film?.man || A.voyage || A.sea || document.body.dataset.mode && document.body.dataset.mode !== 'map')) drop(); },
});

/* ---------- 右侧行迹 ---------- */
const box = el('section'); box.id = 'who'; box.hidden = true; box.setAttribute('aria-label', '足迹'); $('stage').append(box); let rows = [], sameEl = null, sameKey = '', goBtn = null, meBtn = null;
const list = (p, f) => { const o = el('ol', 'way'); p.s.forEach((s, i) => { const li = el('li'), b = btn('', () => f(i)); b.append(el('i', '', String(i + 1)), el('span', 'y', year(s.y) + '年'), el('strong', '', s.p), el('span', 'x', s.x)); li.append(b); o.append(li); }); return o; };
function build(p) {
  const h = el('header'), f = el('div', 'pic'), a = el('div', 'hd'); if (p.q.img && p.face !== undefined) { const i = el('img'); i.alt = ''; i.src = M.asset('sages/' + p.q.img); f.append(i); } else f.append(glyph('b', p.n)); const col = `rgb(${HUE[p.g]})`; box.style.setProperty('--hue', col);
  const x = btn('关闭', drop, 'shut'); a.append(el('h3', '', p.n), el('p', 'yr', (p.q.yFull || `${Math.floor(p.q.y[0])}至${Math.floor(p.q.y[1])}年`)), el('p', 'kd', p.q.kind || '')); h.append(f, a, x); const ol = list(p, jump); rows = [...ol.children]; sameEl = el('p', 'same'); sameKey = '';
  const ft = el('footer'); goBtn = M.icon(btn('回放足迹', () => run ? halt() : walk()), 'route'); ft.append(goBtn, M.icon(btn('生平', () => { const n = p.n; M.topics[p.q.topic ? 'topic' : 'sage'](p.q.topic || n); }), 'people')); const trips = (window.VOYAGES || []).filter(v => (v.who || '').includes(p.n)); for (const v of trips) ft.append(M.icon(btn(trips.length > 1 ? `远行　${Math.floor(v.d[0])}年` : '远行', () => { drop(); M.voyage.enter(v.id); }), 'sea')); /* 不止一程的，各列一枚，以年份分别 */ meBtn = M.icon(btn('显示此人', () => { if (open(p)) { solo.delete(p.n); if (open(p)) off.add(p.n); } else { off.delete(p.n); if (!open(p)) solo.add(p.n); } keep(); }), 'onmap'); ft.append(meBtn); marks(); box.replaceChildren(h, ol, sameEl, ft);
}
/* 此时同在一城的人 */
function same(d) { const w = sel.w; if (!w || w[3] > 0) { if (sameKey) { sameKey = ''; sameEl.replaceChildren(); } return; } const l = ALL.filter(p => { if (p === sel) return false; const v = where(p, d); return v && !(v[3] > 0) && Math.hypot((v[0] - w[0]) * Math.cos(w[1] * Math.PI / 180), v[1] - w[1]) < .35; }).slice(0, 6), k = sel.s[w[2]].p + l.map(p => p.n).join(); if (k === sameKey) return; sameKey = k; sameEl.replaceChildren(...(l.length ? [el('span', '', `也在${sel.s[w[2]].p}的人`), ...l.map(p => btn(p.n, () => select(p.n)))] : [])); }
let shown = -1; function paint() { if (!sel) return; const d = live(), w = where(sel, clamp(d, sel.born, sel.end)); if (w[2] !== shown) { shown = w[2]; rows.forEach((r, i) => { r.classList.toggle('on', i <= shown); r.classList.toggle('now', i === shown); }); const r = rows[shown], o = r?.parentNode; if (o) o.scrollTo({ top: r.offsetTop - o.clientHeight * .4, behavior: 'smooth' }); } same(d); if (goBtn) goBtn.textContent = run ? '停止回放' : '回放足迹'; }

/* ---------- 选定、跳转、走一遍 ---------- */
const at0 = d => clamp(d, M.EV[0].d + .01, M.EV[M.N - 1].d - .01), /* 面板占去一边，余下的一块画面 [左, 上, 右, 下]；落点取它的正中略偏下，给小像留出地方 */
  room = (e = book() || !M.ka ? book() ? $('topic') : box : null) => { const r = M.free(e ? e.getBoundingClientRect() : {}); if (!r[0] && r[2] === M.VW) r[1] = Math.max(0, ...['title', 'textbtn', 'tune'].map($).filter(i => getComputedStyle(i).visibility !== 'hidden').map(i => i.getBoundingClientRect().bottom - M.SY)); return r; }, mid = ([l, t, r, b]) => [(l + r) / 2, (t + b) / 2 + clamp((b - t) / 2 - 24, 0, 45)],
  side = e => { const [x, y] = mid(room(e)); return [M.ox - x, M.oy - y]; };
/* was：看人物以前正跟随的一件。看人物会把年月移到此人在世之时，此后年月没有再动过的，恢复跟随时回到这一件；取过一次就作废 */
let was = null; const back = () => { const w = was; was = null; return w && Math.abs(M.nowDate() - w.d) < .012 ? w.key : ''; };
function hold(d) { ld = d; M.seek(M.pAt(at0(d))); seen = M.nowDate(); if (was) was.d = seen; }
const UNIT = 14.45; /* 一度合多少个底图单位 */
function fit(p, a = 0, b = p.s.length - 1) { const l = p.s.slice(a, b + 1), xs = l.reduce((o, s) => { let v = s.lo; const u = o.at(-1); if (u !== undefined) while (Math.abs(v - u) > 180) v += v < u ? 360 : -360; o.push(v); return o; }, []), ys = l.map(s => s.la), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), m = M.VW < 760, q = room(), w = q[2] - q[0] - (m ? 60 : 128), h = Math.max((q[3] - q[1]) * .62, q[3] - q[1] - 130), u = M.scale() / M.cam.z * UNIT, z = clamp(Math.min(w / u / Math.max(3, x1 - x0), h / u / 1.2 / Math.max(2.4, y1 - y0)), M.VW < 760 ? .3 : .34, 4.2); if (!a && x1 - x0 > 85) { const w = where(p, clamp(live(), p.born, p.end)); const z = m ? .5 : .62, y = mid(q)[1], up = Math.asin(clamp(Math.min(y - q[1] - BIG()[0] - BIG()[1] - 11, q[3] - y - 16) / (1007 * M.scale() / M.cam.z * z), 0, 1)) * 180 / Math.PI; return [w[0], w[1] - Math.sign(w[1]) * Math.min(Math.abs(w[1]) * .3, up), z]; } /* 绕了大半个地球的，先看他此刻所在的一面；镜头略偏向赤道，以小像不出画面为限 */ return [((x0 + x1) / 2 + 540) % 360 - 180, (y0 + y1) / 2, z]; }
const look = v => { M.goto(v[0], v[1], v[2], 0, ...side()); };
function select(n, o = {}) {
  const p = BY.get(n); if (!p) return; halt(); if (A.voyage) M.voyage.leave(); const d = M.nowDate(); sel = p; p.al = 1; p.pc = null; shown = -1; build(p); if (!o.quiet) { M.hideIntro(); $('topic').hidden = true; $('mcard') && ($('mcard').hidden = true); $('city').hidden = $('tip').hidden = true; } M.play(false); if (M.follow) was = M.marked() ? { key: M.marked(), d } : null; M.setFollow(false); sync();
  if (!o.keep) { hold(d >= p.born && d <= p.end ? d : clamp(p.s.find(s => s.y >= 1571.3)?.y ?? p.end, p.born, p.end)); look(fit(p)); } paint(); M.dirty();
}
function sync() { const v = !!sel && !book(); box.hidden = !v; document.body.classList.toggle('who', v); $('stage').style.setProperty('--bar', $('bar').offsetHeight + 'px'); } // 手机上收起图例后底栏变矮，随即量过，镜头才对得准
/* 换了文字，框里的字重写一遍 */
new MutationObserver(() => { if (sel) { build(sel); shown = -1; paint(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
new MutationObserver(sync).observe($('topic'), { attributes: true, attributeFilter: ['hidden'] });
function drop() { halt(); if (sel) { sel = null; sync(); M.dirty(); } }
function jump(i) { halt(); const s = sel.s[i]; hold(s.y); look([s.lo, s.la, Math.max(1.6, fit(sel)[2])]); paint(); M.dirty(); }
function halt() { if (run) { run = null; paint(); } }
/* 每处停一会儿，路上依远近走一两秒；地图的年份跟着这个人的年岁走 */
function walk() { M.play(false); run = { i: 0, t: 0, m: 'stay' }; hold(sel.q.sailPath ? sel.s[0].y : sel.s[0].y + .01); look([sel.s[0].lo, sel.s[0].la, Math.max(1.5, fit(sel)[2])]); paint(); }
function step(dt) {
  if (!sel) return; if (!run) { if (Math.abs(M.nowDate() - seen) > .004) { ld = seen = M.nowDate(); } paint(); return; } const s = sel.s, i = run.i, g = sel.legs[i + 1], stay = 2.4 + (s[i].x.length || 0) * .06; run.t += dt;
  if (run.m === 'stay') { const last = i === s.length - 1, y1 = last ? s[i].y : s[i + 1].y - (g ? g.T : 0); hold(sel.q.sailPath || (/^round[34]_/.test(sel.q.img) && y1-s[i].y<.01) ? s[i].y : mix(s[i].y + .005, Math.max(s[i].y + .005, y1 - .002), ss(.45, 1, run.t / stay))); if (run.t > stay) { if (last) { const p = sel; halt(); look(fit(p)); return; } run.t = 0; if (g) { run.m = 'go'; look(fit(sel, i, i + 1)); } else run.i++; } }
  else { const T = clamp(1.2 + g.L / 40, 1.3, 3.6); hold(s[i + 1].y - g.T * (1 - run.t / T) * .999); if (run.t > T) { run = { i: i + 1, t: 0, m: 'stay' }; hold(sel.q.sailPath || /^round[34]_/.test(sel.q.img) ? s[i + 1].y : s[i + 1].y + .005); const q = s[i + 1]; look([q.lo, q.la, Math.max(1.5, fit(sel)[2])]); } } paint();
}
/* 开关放在人物一册的题头 */
const sw = () => { on = !on; solo.clear(); keep(); }, bookBtn = M.icon(btn('显示人物', sw), 'onmap'), barBtn = M.icon(btn('显示人物', sw), 'onmap'), seg = el('div', 'seg kinds'), KIND = [['si', '思想'], ['ke', '科学'], ['wen', '文学'], ['yi', '美术和音乐'], ['zheng', '政治与军事'], ['hai', '航海与交流'], ['jiao', '宗教']];
bookBtn.id = 'p-map'; $('topic').querySelector('header').insertBefore(bookBtn, $('p-back')); barBtn.id = 'whobtn'; $('follow').after(barBtn);
/* “地图”面板里按类挑选 */
{ const all = btn('全部', () => { on = !(on && !KIND.some(q => off.has(q[0]))); off.clear(); solo.clear(); keep(); }); all.dataset.g = ''; seg.append(all, ...KIND.map(([k, t]) => { const b = btn(t, () => { if (!on) { on = true; KIND.forEach(q => off.add(q[0])); off.delete(k); } else off.has(k) ? off.delete(k) : off.add(k); for (const n of solo) if (BY.get(n)?.g === k) solo.delete(n); if (KIND.every(q => off.has(q[0]))) { on = false; off.clear(); } keep(); }); b.dataset.g = k; b.style.setProperty('--hue', `rgb(${HUE[k]})`); return M.icon(b, 'k_' + k); })); const h = el('h3', '', '人物类别'), bx = $('mapbox'); bx.insertBefore(h, bx.children[3]); bx.insertBefore(seg, bx.children[4]); }
function marks() { for (const b of [bookBtn, barBtn]) b.setAttribute('aria-pressed', on); for (const b of seg.children) b.setAttribute('aria-pressed', on && (b.dataset.g ? !off.has(b.dataset.g) : !KIND.some(q => off.has(q[0])))); if (sel && meBtn) meBtn.setAttribute('aria-pressed', open(sel)); }
marks();
addEventListener('keydown', e => { if (e.key !== 'Escape' || box.hidden || document.querySelector('dialog:modal')) return; drop(); e.stopImmediatePropagation(); e.preventDefault(); }, true);
const c0 = M.closeAll; M.closeAll = () => { c0(); halt(); };
M.people = { cardPortrait, select, drop, back, walk, jump, list, side, glyph, get sel() { return sel && sel.n; }, get run() { return !!run; }, /* 走完一生要几秒，供放映算片长 */ time: p => p.s.reduce((a, s, i) => a + 2.4 + (s.x.length || 0) * .06 + (p.legs[i] ? clamp(1.2 + p.legs[i].L / 40, 1.3, 3.6) : 0), 0), get spot() { return spot; }, get all() { return ALL; }, where, HUE };
document.head.append(Object.assign(document.createElement('style'), { textContent: `
#who{position:absolute;right:26px;top:26px;width:330px;max-height:calc(100cqh - var(--bar,166px) - 28px);display:flex;flex-direction:column;background:rgba(13,21,39,.94);border:3px solid var(--gold);outline:1px solid var(--rule);outline-offset:-8px;padding:14px 8px 10px;z-index:4}#who[hidden]{display:none}body.who :is(#leaf,#aside){visibility:hidden}
#who header{display:flex;gap:14px;padding:4px 12px 12px;position:relative}#who .pic{flex:none;width:84px;height:104px;border:1px solid var(--gold);padding:2px;background:#0e1830;display:grid;place-items:center}#who .pic img{display:block;width:100%;height:100%;min-height:0;object-fit:cover;object-position:50% 18%}#who .pic b{font:900 40px/1 var(--display);color:var(--ivory);background:none;width:100%;height:100%;display:grid;place-items:center}#who .hd{min-width:0;align-self:end}#who h3{font:900 24px/1.3 var(--display);letter-spacing:.05em;padding-right:34px;text-wrap:balance}#who .yr{font-size:13.5px;color:var(--gold);line-height:1.6}#who .kd{font-size:13.5px;line-height:1.5;color:#e9e2d0;border-left:3px solid var(--hue);padding-left:8px;margin-top:3px}#who .shut{position:absolute;right:10px;top:2px;font-size:12.5px;line-height:1;padding:7px 9px;border:1px solid var(--rule)}
#opts #whobtn:disabled{cursor:default;background:none!important}#opts #whobtn:disabled :is(.ic,.tx){opacity:.3}
.way{list-style:none;margin:0;padding:0}#who .way{overflow:auto;padding:2px 12px;border-top:1px solid var(--rule);position:relative;min-height:90px;overscroll-behavior:contain}.way li{position:relative}.way li+li::before{content:"";position:absolute;left:10px;top:-9px;height:20px;width:1px;background:var(--rule)}.way button{display:grid;grid-template-columns:22px 58px 1fr;gap:0 8px;width:100%;text-align:left;padding:8px 0;align-items:baseline;position:relative}.way i{font:700 10.5px/19px var(--display);width:21px;height:21px;border-radius:50%;border:1px solid rgba(226,196,130,.7);text-align:center;color:var(--gold);background:#111a30;position:relative;z-index:1}.way .y{font-size:13px;color:var(--gold);font-variant-numeric:tabular-nums}.way strong{font-size:15.5px;line-height:1.4}.way .x{grid-column:3;font-size:13.5px;line-height:1.5;color:#e9e2d0}.way .on i{background:var(--gold);color:#121c32}.way .now i{background:#a33a2c;border-color:#ffe9bd;color:#fff4d8}.way .now strong{color:#ffe3a0}#who .way .now button{background:linear-gradient(to right,rgba(226,196,130,.16),transparent)}.way button:hover strong{color:var(--gold)}
#who .same{padding:8px 12px 0;font-size:13px;line-height:1.7;color:var(--gold);border-top:1px solid var(--rule)}#who .same:empty{display:none}#who .same button{color:var(--ivory);margin-left:10px;border-bottom:1px solid var(--rule)}#who footer{display:flex;flex-wrap:wrap;gap:8px;padding:10px 12px 6px}#who footer button{padding:9px 12px;font-size:13.5px;line-height:1;border:1px solid var(--rule)}#who footer button:hover,#who .shut:hover{background:rgba(226,196,130,.14)}#who footer button:first-child{border-color:var(--gold);color:#fff3d4}#who footer .ic{color:var(--gold)}
#who footer [aria-pressed]:not([aria-pressed=true]){opacity:.6}#mapbox .kinds button[data-g=""]::before,.kinds button:has(svg)::before{display:none!important}.kinds button:not([aria-pressed=true])>svg{opacity:.55}body:not([data-mode=map]) :is(#topic,#who){display:none}#p-map{margin-left:auto;border:1px solid var(--rule)}#p-map+#p-back{margin-left:0!important}#p-map~#p-close{margin-left:0!important}#p-map:not([aria-pressed=true]){opacity:.6}.kinds button{display:inline-flex;align-items:center;gap:7px}.kinds button::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--hue,#888)}#p-body .way{margin-top:6px}
@container (max-width:759px){#who{left:12px;right:12px;top:auto;bottom:calc(var(--bar,232px) + 4px);width:auto;max-height:42cqh;padding:10px 6px 6px}#who .pic{width:56px;height:70px}#who h3{font-size:20px}#who .way button{padding:5px 0}}
/* 手机竖拿、横拿：按钮排成一行，图标在上、字在下；行程表让出高度，框里的东西不掉到框外 */
@container (max-width:759px) or (max-height:480px){#who{overflow:hidden}#who .pic{overflow:hidden}#who .pic b{font-size:28px}#who .way{min-height:0}#who footer{flex-wrap:nowrap;gap:6px;padding:8px 8px 4px}#who footer button{flex:1 1 0;min-width:0;flex-direction:column;gap:5px;padding:6px 3px;font-size:11.5px;line-height:1.2;text-align:center}#who footer .tx{text-wrap:balance}}
/* 手机上看足迹时收起图例与书题，让出一截地图 */
body.sj.who #stage #who {bottom:calc(var(--timeline-h, calc(var(--G) + var(--R) + 4px)) + 2px)!important}
body.sj.who #stage #modebar { visibility:hidden!important; pointer-events:none!important }
body.sj.who #stage #modebar * { pointer-events:none!important }
@container (max-width:759px){body.who #legend{height:0;overflow:hidden;margin-bottom:-6px}}
@container (max-width:759px) or (max-height:480px){body.who #title{visibility:hidden}}@container (max-width:759px) and (min-height:481px) and (max-height:700px){body.who :is(#textbtn,#tune){visibility:hidden}} /* 矮的手机上右上角的按钮也让开，小像才露得全 */
/* 横拿：题头压成两行，框高量到底栏上沿；不足 760 宽时靠右半边 */
@container (max-height:480px){#who{left:auto;right:26px;top:8px;bottom:auto;max-height:calc(100cqh - var(--bar,128px) - 4px);padding:4px 2px 2px}#who header{gap:10px;padding:2px 10px 7px}#who .pic{width:44px;height:52px}#who .hd{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 10px;align-self:center}#who h3{flex:1 0 100%;font-size:19px}#who .kd{margin:0}#who .way button{padding:4px 0}#who .same{padding-top:4px;white-space:nowrap;overflow-x:auto;flex:none;mask-image:linear-gradient(to left,transparent,#000 22px)}#who .same::-webkit-scrollbar{display:none}:root[data-lang=en] #who .pic b{font-size:17px}#who footer{padding-top:5px}#who footer button{gap:3px;padding:4px 3px;font-size:11px}}
@container (max-width:759px) and (max-height:480px){#who{right:14px;width:52cqw}#who .same{display:none}}
` }));
})();

;
/* 战役介绍：图上交剑记号，点开看卡片，只作介绍、不作演示。
   id；n 名称；d 公历小数年；at 经纬度；a、b 两方 [势力代号, 军名, 主将]；w 得胜一方，未分胜负为空；x 介绍；s 出处 {b 书名, u 网址, q 引文, n 说明}。译文在 _制作/译文/战役补/h.json */
window.FIGHTS = [
  { id: 'wanggao1574', n: '王杲寨之战', d: 1574.853, at: [124.46, 41.86], a: ['M', '明军', '李成梁'], b: ['Q', '建州军', '王杲'], w: 'a',
    x: '王杲率部众大举犯边，李成梁分兵扼守要害，四面合击。王杲退据本寨，沟深垒坚。明军用火器攻破数道木栅，又乘大风纵火，前后斩首一千一百余级，王杲负伤逃走。',
    s: [{ b: '《明史》卷二百三十八《李成梁传》', u: 'https://zh.wikisource.org/wiki/明史/卷238', q: '會大風起，縱火焚之，先後斬馘千一百餘級，毀其營壘而還', n: '攻寨的经过和斩首数目。事在万历二年十月。' }] },
  { id: 'xianshan1592', n: '闲山岛海战', d: 1592.619, at: [128.48, 34.78], a: ['KR', '朝鲜水军', '李舜臣'], b: ['JP', '日本水军', '胁坂安治'], w: 'a',
    x: '日本船队驶入见乃梁，港内狭浅，不便交战。李舜臣命诸船佯退，诱日船出至闲山岛外海，随即回船迎战，大炮齐发，击毁日船数十艘，胁坂安治率余船退走。',
    s: [{ b: '《朝鲜宣祖修正实录》二十五年七月', u: 'https://zh.wikisource.org/wiki/朝鮮王朝實錄/宣祖修正實錄/二十五年', q: '至閑山島前洋，還軍促戰', n: '诱敌出港、回船合战的经过。同条记毁敌船七十余艘，各书数目不一。' },
      { b: '中文维基百科“闲山岛海战”条', u: 'https://zh.wikipedia.org/wiki/闲山岛海战', n: '交战日期和日本主将。' }] },
  { id: 'jinzhou1593', n: '晋州城之战', d: 1593.568, at: [128.08, 35.19], a: ['KR', '朝鲜军', '金千镒'], b: ['JP', '日军', '加藤清正'], w: 'b',
    x: '加藤清正等率大军来攻晋州，城中守军不过数千人。金千镒、崔庆会、黄进固守九日，昼夜大小百余战。大雨冲塌东门城墙，日军拥入，金千镒投江而死，城中军民死者数万。',
    s: [{ b: '《朝鲜宣祖修正实录》二十六年六月', u: 'https://zh.wikisource.org/wiki/朝鮮王朝實錄/宣祖修正實錄/二十六年', q: '被圍九日，晝夜大小百餘戰', n: '守城日数、守将姓名和城墙因雨崩塌的经过。城破在六月二十九日。' }] },
  { id: 'gule1593', n: '古勒山之战', d: 1593.771, at: [124.42, 41.89], a: ['Q', '建州军', '努尔哈赤'], b: ['HX', '九部联军', '布寨、纳林布禄'], w: 'a',
    x: '叶赫贝勒布寨、纳林布禄纠合九部三万兵马来攻建州，努尔哈赤迎战于古勒山，命额亦都率百人挑战。布寨策马直冲，坐骑撞树翻倒，当场被斩，九部联军溃散，乌拉布占泰被擒。',
    s: [{ b: '《清史稿》卷一《太祖本纪》', u: 'https://zh.wikisource.org/wiki/清史稿/卷1', q: '葉赫貝勒布齋策馬拒戰，馬觸木而踣，我兵吳談斬之', n: '布寨之死。同段记九部之兵三万，布占泰被擒。' },
      { b: '中文维基百科“古勒山之战”条', u: 'https://zh.wikipedia.org/wiki/古勒山之戰', n: '古勒山在今新宾上夹河古楼村西北。' }] },
  { id: 'nanyuan1597', n: '南原之战', d: 1597.736, at: [127.38, 35.41], a: ['M', '明军与朝鲜军', '杨元、李福男'], b: ['JP', '日军', '宇喜多秀家'], w: 'b',
    x: '日军再度北犯，进围南原，杨元率明军三千与李福男等部朝鲜兵合守。日军乘夜攻入城中，杨元仅领数人突围，李福男等战死。驻守全州的明军闻讯亦弃城而去。',
    s: [{ b: '《明史》卷三百二十《朝鲜传》', u: 'https://zh.wikisource.org/wiki/明史/卷320', q: '八月，清正圍南原，乘夜猝攻，守將楊元遁', n: '城破的月份和杨元出逃。同传又记全州守将弃城。' },
      { b: '《朝鲜宣祖修正实录》三十年', u: 'https://zh.wikisource.org/wiki/朝鮮王朝實錄/宣祖修正實錄/三十年', q: '元與麾下數人潰圍而走', n: '杨元所部三千人，李福男等战死。' }] },
  { id: 'jishan1597', n: '稷山之战', d: 1597.793, at: [127.12, 36.93], a: ['M', '明军', '解生'], b: ['JP', '日军', '黑田长政'], w: 'a',
    x: '日军逼近汉城，杨镐命解生、牛伯英、杨登山、颇贵率精骑南下，设伏于稷山素沙坪。日军列阵未定，伏兵纵马冲击，摆赛又率两千骑驰至，合力追杀，日军败退，死伤甚众。',
    s: [{ b: '《朝鲜宣祖修正实录》三十年', u: 'https://zh.wikisource.org/wiki/朝鮮王朝實錄/宣祖修正實錄/三十年', q: '乘賊未及成列，縱突騎擊之', n: '素沙坪设伏的经过，明军诸将和援兵人数。' },
      { b: '中文维基百科“稷山之战”条', u: 'https://zh.wikipedia.org/wiki/稷山之戰', n: '交战日期和日军主将。' }] },
  { id: 'mingliang1597', n: '鸣梁海战', d: 1597.818, at: [126.31, 34.57], a: ['KR', '朝鲜水军', '李舜臣'], b: ['JP', '日本水军', '藤堂高虎、来岛通总'], w: 'a',
    x: '李舜臣复任水军统制，麾下仅余战船十二艘。日船二百余艘驶抵珍岛，李舜臣泊船于鸣梁海峡，待潮水转为顺流，发炮轰击。来岛通总战死，日船败走，朝鲜水军复振。',
    s: [{ b: '《朝鲜宣祖修正实录》三十年', u: 'https://zh.wikisource.org/wiki/朝鮮王朝實錄/宣祖修正實錄/三十年', q: '以十二船，載大砲，乘潮至順流攻之', n: '朝鲜战船数和乘潮攻击的办法。同条记日船二百余艘。' },
      { b: '中文维基百科“鸣梁海战”条', u: 'https://zh.wikipedia.org/wiki/鳴梁海戰', n: '交战日期和日军诸将。' }] },
  { id: 'weishan1598', n: '蔚山之战', d: 1598.103, at: [129.34, 35.55], a: ['M', '明军与朝鲜军', '杨镐、麻贵'], b: ['JP', '日军', '加藤清正'], w: 'b',
    x: '杨镐、麻贵率明军进攻蔚山，李如梅设伏诱敌，斩首四百余级。日军退守岛山，加藤清正闭门不出。石城坚固，明军仰攻，死伤甚众。围至第十日，日本援军驰至，明军溃退。',
    s: [{ b: '《明史》卷二百三十八《麻贵传》', u: 'https://zh.wikisource.org/wiki/明史/卷238', q: '明年正月二日，行長來援，九將兵俱潰', n: '明军溃退的日期。围城始于上年十二月。' },
      { b: '《明史》卷三百二十《朝鲜传》', u: 'https://zh.wikisource.org/wiki/明史/卷320', q: '島山視蔚山高，石城堅甚，我師仰攻多損傷', n: '岛山城的形势和明军的伤亡。' }] },
  { id: 'kaiyuan1619', n: '开原之战', d: 1619.566, at: [124.04, 42.54], a: ['M', '明军', '马林'], b: ['Q', '后金军', '努尔哈赤'], w: 'b',
    x: '努尔哈赤率军攻开原。马林列阵城外，城上守军无多。后金军一面架云梯攻城，一面遣精骑击破东门外明军，随溃兵夺门而入，马林与副将于化龙等皆战死。',
    s: [{ b: '《明史》卷二百十一《马林传》', u: 'https://zh.wikisource.org/wiki/明史/卷211', q: '軍士爭門入，遂乘勢奪門', n: '城外布阵、城门失守的经过。事在六月，距萨尔浒之战三个月。' },
      { b: '《清史稿》卷一《太祖本纪》', u: 'https://zh.wikisource.org/wiki/清史稿/卷1', q: '上率兵攻開原，克之', n: '努尔哈赤亲自领兵，时在天命四年六月。' }] },
  { id: 'tieling1619', n: '铁岭之战', d: 1619.673, at: [123.84, 42.29], a: ['M', '明军与喀尔喀军', '介赛'], b: ['Q', '后金军', '努尔哈赤'], w: 'b',
    x: '后金军攻下开原后一个多月，再克铁岭。当晚喀尔喀蒙古兵来援叶赫，与后金军交战败北，被追至辽河边，贝勒介赛被擒。辽东北面两座重镇相继失守。',
    s: [{ b: '《清史稿》卷一《太祖本纪》', u: 'https://zh.wikisource.org/wiki/清史稿/卷1', q: '上攻鐵嶺，克之。是夕，蒙古喀爾喀部來援葉赫，敗之，追至遼河，擒其貝勒介賽', n: '铁岭失守和当晚的战事，时在天命四年七月。' }] },
  { id: 'hunhe1621', n: '浑河之战', d: 1621.338, at: [123.42, 41.73], a: ['M', '明军', '陈策、童仲揆'], b: ['Q', '后金军', '努尔哈赤'], w: 'b',
    x: '沈阳失守，明朝援军驰抵浑河。周敦吉、秦邦屏领石砫兵等渡河，扎营桥北，陈策、童仲揆率浙兵三千守桥南。桥北营寨先破，浙兵以火器杀伤甚众，及火药用尽，全军覆没。',
    s: [{ b: '《明史》卷二百七十一《童仲揆传》', u: 'https://zh.wikisource.org/wiki/明史/卷271', q: '營中用火器，多殺傷。火藥盡，短兵接，遂大潰', n: '桥南浙兵的战况。两营分扎桥北、桥南也据此传。' },
      { b: '《清史稿》卷一《太祖本纪》', u: 'https://zh.wikisource.org/wiki/清史稿/卷1', q: '復敗其援軍總兵陳策等於渾河', n: '后金方面的记载，时在天命六年三月。' }] },
  { id: 'shaling1622', n: '沙岭之战', d: 1622.168, at: [122.15, 41.3], a: ['M', '明军', '罗一贯、刘渠'], b: ['Q', '后金军', '努尔哈赤'], w: 'b',
    x: '后金军渡辽河围西平堡，罗一贯率三千人死守，火药、箭石用尽后自刎。刘渠、祁秉忠等率军赴援，在平阳桥遇敌，孙得功先逃，全军大溃，刘渠、祁秉忠死于沙岭一带。',
    s: [{ b: '《明史》卷二百五十九《熊廷弼传》', u: 'https://zh.wikisource.org/wiki/明史/卷259', q: '鎮武、閭陽兵遂大潰，渠、秉忠戰沒沙嶺，大壽走覺華島', n: '援军溃败和两将阵亡。同传记平阳桥遇敌在正月二十二日。' },
      { b: '《明史》卷二百七十一《罗一贯传》', u: 'https://zh.wikisource.org/wiki/明史/卷271', q: '一貫憑城固拒，用炮擊傷者無算', n: '西平堡的守御。守军三千人也据此传。' }] },
  { id: 'juehua1626', n: '觉华岛之战', d: 1626.144, at: [120.81, 40.5], a: ['M', '明军', '金冠'], b: ['Q', '后金军', '武讷格'], w: 'b',
    x: '努尔哈赤攻宁远不下，命武讷格率蒙古兵攻觉华岛。岛上储有关外明军粮草与船只，参将金冠等战死，岛上军民死者数万，船两千余艘及粮草尽遭焚毁，后金军随即北归。',
    s: [{ b: '《明史》卷二百五十九《袁崇焕传》', u: 'https://zh.wikisource.org/wiki/明史/卷259', q: '分兵數萬略覺華島，殺參將金冠等及軍民數萬', n: '岛上的死伤。' },
      { b: '《清史稿》卷一《太祖本纪》', u: 'https://zh.wikisource.org/wiki/清史稿/卷1', q: '遣武訥格將蒙古兵攻覺華島，奪舟二千，盡焚其軍儲', n: '后金领兵的人和烧毁的船只、粮草。' }] },
  { id: 'anzhou1627', n: '安州之战', d: 1627.182, at: [125.66, 39.62], a: ['KR', '朝鲜军', '南以兴、金浚'], b: ['Q', '后金军', '阿敏'], w: 'b',
    x: '皇太极命阿敏率军征朝鲜，攻克义州，南下围安州。守将南以兴、金浚拒守，城破后与诸将聚于中营，引火药自焚。后金军进抵平壤，朝鲜国王奔江华岛，两国随后议和立盟。',
    s: [{ b: '《朝鲜仁祖实录》五年正月', u: 'https://zh.wikisource.org/wiki/朝鮮王朝實錄/仁祖實錄/五年', q: '南以興率若干諸將，會于中營，以火藥自焚死云', n: '安州失守，南以兴等自焚。' },
      { b: '《清史稿》卷二《太宗本纪一》', u: 'https://zh.wikisource.org/wiki/清史稿/卷2', q: '又克安州，進至平壤城，渡大同江', n: '后金军的进兵路线。' }] },
  { id: 'ningjin1627', n: '宁锦之战', d: 1627.522, at: [121.13, 41.1], a: ['M', '明军', '赵率教、满桂'], b: ['Q', '后金军', '皇太极'], w: 'a',
    x: '皇太极率军合围锦州，赵率教等闭城固守。后金军分兵攻宁远，满桂、尤世禄、祖大寿出城迎战，士卒死伤甚多，满桂身中数箭。锦州被围二十四日，两城都未攻下，皇太极撤兵。',
    s: [{ b: '《明史》卷二百七十一《赵率教传》', u: 'https://zh.wikisource.org/wiki/明史/卷271', q: '相持二十四日，圍始解', n: '锦州守城的日数和守将。' },
      { b: '《明史》卷二百五十九《袁崇焕传》', u: 'https://zh.wikisource.org/wiki/明史/卷259', q: '五月十一日大清兵直抵錦州，四面合圍', n: '围锦州的日期。同传记宁远城外之战。' }] },
  { id: 'yongning1629', n: '五峰山之战', d: 1629.755, at: [105.5, 28.05], a: ['M', '明军', '朱燮元、侯良柱'], b: ['R', '永宁水西军', '奢崇明、安邦彦'], w: 'a',
    x: '安邦彦、奢崇明聚兵十余万来犯，朱燮元命许成名诱敌入永宁，另遣三路兵马直捣水西。侯良柱、刘可训在五峰山、桃红坝大破来敌，追至红土川，奢崇明、安邦彦都被杀。',
    s: [{ b: '《明史》卷二百四十九《朱燮元传》', u: 'https://zh.wikisource.org/wiki/明史/卷249', q: '又追敗之紅土川，邦彥、崇明皆授首，時二年八月十有七日也', n: '奢崇明、安邦彦败死的地点和日期。兵力与各路布置也据此传。' }] },
  { id: 'luanzhou1630', n: '滦州之战', d: 1630.473, at: [118.7, 39.74], a: ['M', '明军', '孙承宗、祖大寿'], b: ['Q', '后金军', '阿敏'], w: 'a',
    x: '后金军占据滦州、迁安、永平、遵化四城。五月初十日，祖大寿、张春等部先抵滦州城下，马世龙等继至，发炮攻城，两日而克。阿敏屠永平，弃城出关，四城尽复。',
    s: [{ b: '《明史》卷二百五十《孙承宗传》', u: 'https://zh.wikisource.org/wiki/明史/卷250', q: '十六日，諸將謝尚政等亦入遵化。四城俱復', n: '四城收复的次序和日期。' },
      { b: '《清史稿》卷二《太宗本纪一》', u: 'https://zh.wikisource.org/wiki/清史稿/卷2', q: '壬辰，阿敏、碩託等棄永平四城歸', n: '后金弃城。同段记明军用炮攻滦州，阿敏屠城。' }] },
  { id: 'dalinghe1631', n: '大凌河之战', d: 1631.807, at: [121.36, 41.18], a: ['M', '明军', '祖大寿'], b: ['Q', '后金军', '皇太极'], w: 'b',
    x: '明军方筑成大凌河城，皇太极即率军合围。张春、吴襄等率四万马步兵来援，大败于长山，张春被俘。城中粮尽，人相食，祖大寿出降，何可纲拒降被杀，城垣亦遭拆毁。',
    s: [{ b: '《清史稿》卷二《太宗本纪一》', u: 'https://zh.wikisource.org/wiki/清史稿/卷2', q: '以馬步兵四萬來援，壁小凌河', n: '明朝援军的兵力和主将。同段记生擒张春，何可纲不从。' },
      { b: '《明史》卷二百五十《孙承宗传》', u: 'https://zh.wikisource.org/wiki/明史/卷250', q: '至十月，城中糧盡援絕，守將祖大壽力屈出降，城復被毀', n: '粮尽出降的月份。' }] },
  { id: 'lvshun1633', n: '旅顺之战', d: 1633.61, at: [121.25, 38.81], a: ['M', '明军', '黄龙'], b: ['Q', '后金军', '岳托、德格类'], w: 'b',
    x: '孔有德、耿仲明归附后金，随岳托、德格类来攻旅顺。黄龙率军守城，屡战不利，火药、箭石俱尽，自知不免，自刎而死，部将李惟鸾、项祚临等一并战死，旅顺失守。',
    s: [{ b: '《明史》卷二百七十一《黄龙传》', u: 'https://zh.wikisource.org/wiki/明史/卷271', q: '龍數戰皆敗，火藥矢石俱盡', n: '旅顺守城的经过，黄龙自刎，诸将同死。' },
      { b: '《清史稿》卷二《太宗本纪一》', u: 'https://zh.wikisource.org/wiki/清史稿/卷2', q: '甲辰，貝勒岳託等奏克旅順口', n: '后金领兵的人，时在天聪七年七月。' }] },
  { id: 'liaoluo1633', n: '料罗湾海战', d: 1633.807, at: [118.45, 24.38], a: ['M', '明军', '邹维琏、郑芝龙'], b: ['H', '荷兰军', '普特曼斯'], w: 'a',
    x: '荷兰船队夏间袭入厦门，大肆焚掠，又与海盗刘香合兵。福建巡抚邹维琏调集水师，以郑芝龙为前锋，于金门料罗湾纵火船冲击，焚毁、俘获荷兰船数艘，普特曼斯退回大员。',
    s: [{ b: '中文维基百科“崇祯明荷海战”条', u: 'https://zh.wikipedia.org/wiki/崇祯明荷海战', n: '日期、地点、两方主将和火船攻击。双方所报的损失不一。' },
      { b: '《明史》卷二百三十五《邹维琏传》', u: 'https://zh.wikisource.org/wiki/明史/卷235', q: '紅夷乘間襲陷廈門城，大掠', n: '荷兰人袭厦门和邹维琏调兵抵御。' }] },
  { id: 'chexiang1634', n: '车厢峡之围', d: 1634.519, at: [109.1, 32.55], a: ['M', '明军', '陈奇瑜'], b: ['R', '民变军', '李自成、张献忠'], w: 'b',
    x: '李自成、张献忠等误入兴安车厢峡，四面山势陡峭，出口被扼，又逢连日大雨，粮草断绝，遂贿赂陈奇瑜左右诈降。三万六千余人获遣出峡，随即杀安抚官再起。',
    s: [{ b: '《明史》卷二百六十《陈奇瑜传》', u: 'https://zh.wikisource.org/wiki/明史/卷260', q: '峽四山巉立，中亙四十里，易入難出', n: '车厢峡的地形。同传记遣归三万六千余人，出栈道后复叛。' },
      { b: '《明史》卷三百九《李自成传》', u: 'https://zh.wikisource.org/wiki/明史/卷309', q: '會大雨兩月，馬乏芻多死，弓矢皆脫', n: '被困时的情形和诈降。' }] },
  { id: 'chuzhou1636', n: '滁州之战', d: 1636.122, at: [118.36, 32.31], a: ['M', '明军', '卢象升'], b: ['R', '民变军', '高迎祥'], w: 'a',
    x: '高迎祥等部攻滁州，卢象升率祖宽、罗岱来援，大战于城东五里桥，斩义军头领摇天动，诸营溃散。明军追击五十里，自朱龙桥至关山，尸填沟壑，滁州解围。',
    s: [{ b: '《明史》卷二百六十一《卢象升传》', u: 'https://zh.wikisource.org/wiki/明史/卷261', q: '大戰城東五里橋，斬賊首搖天動，奪其駿馬。賊連營俱潰，逐北五十里', n: '滁州解围的经过。' },
      { b: '《明史》卷二十三《庄烈帝本纪一》', u: 'https://zh.wikisource.org/wiki/明史/卷23', q: '總理侍郎盧象昇、祖寬援滁，大敗賊於朱龍橋', n: '时在崇祯九年正月。' }] },
  { id: 'heishui1636', n: '黑水峪之战', d: 1636.635, at: [108.2, 34.05], a: ['M', '明军', '孙传庭'], b: ['R', '民变军', '高迎祥'], w: 'a',
    x: '孙传庭出任陕西巡抚，亲率兵马赴盩厔黑水峪截击高迎祥。高迎祥兵败被擒，部将黄龙、刘哲一并被俘，押赴北京处死。余部共推李自成为闯王，继续转战于陕西、四川一带。',
    s: [{ b: '《明史》卷二百六十二《孙传庭传》', u: 'https://zh.wikisource.org/wiki/明史/卷262', q: '親擊迎祥於盩厔之黑水峪，擒之', n: '擒高迎祥的地点和经过。' },
      { b: '《明史》卷二十三《庄烈帝本纪一》', u: 'https://zh.wikisource.org/wiki/明史/卷23', q: '巡撫陝西都御史孫傳庭擊擒賊首高迎祥於盩厔，送京師伏誅', n: '时在崇祯九年七月。' }] },
  { id: 'shuangling1637', n: '双岭之战', d: 1637.075, at: [127.28, 37.38], a: ['KR', '朝鲜军', '许完、闵栐'], b: ['Q', '清军', ''], w: 'b',
    x: '清军围困南汉山城，朝鲜各道兵马来援。庆尚左兵使许完、右兵使闵栐率军进抵双岭，清军来攻，许完部未及交战即溃，闵栐力战良久，两人皆战死，南汉山城仍在围中。',
    s: [{ b: '《朝鲜仁祖实录》十五年正月', u: 'https://zh.wikisource.org/wiki/朝鮮王朝實錄/仁祖實錄/十五年', q: '慶尙左兵使許完，領兵到雙嶺，未及交鋒，軍敗而死', n: '许完、闵栐两军败没。' }] },
  { id: 'jianghua1637', n: '江华岛之战', d: 1637.127, at: [126.52, 37.73], a: ['KR', '朝鲜军', '张绅、金庆征'], b: ['Q', '清军', '多尔衮'], w: 'b',
    x: '朝鲜王室与大臣家眷避入江华岛。多尔衮以车运载小船，率军进驻甲串津，乘虚渡海，张绅、金庆征望风而逃。城破后王室家眷被俘，金尚容引火药自焚，数日后国王出降。',
    s: [{ b: '《朝鲜仁祖实录》十五年正月', u: 'https://zh.wikisource.org/wiki/朝鮮王朝實錄/仁祖實錄/十五年', q: '賊乘虛急渡，紳、晋昕、慶徵、敏求，皆望風而走', n: '清军渡海，守将逃走。时在正月二十二日。' },
      { b: '《清史稿》卷三《太宗本纪二》', u: 'https://zh.wikisource.org/wiki/清史稿/卷3', q: '壬戌，多爾袞軍入江華島，得倧妻子，護至軍前', n: '清朝方面的记载。' }] },
  { id: 'pidao1637', n: '皮岛之战', d: 1637.344, at: [124.7, 39.6], a: ['M', '明军', '沈世魁、金日观'], b: ['Q', '清军', '阿济格'], w: 'b',
    x: '朝鲜降清后，阿济格率军水陆夹攻皮岛。登莱总兵陈洪范奉命来援，避往石城岛。沈世魁战败，金日观同楚继功等坚守七昼夜，力竭阵亡，岛城随即陷落，沈世魁也被杀。',
    s: [{ b: '《明史》卷二百七十一《金日观传》', u: 'https://zh.wikisource.org/wiki/明史/卷271', q: '日觀偕諸將楚繼功等相持七晝夜，力不支，陣歿，島城隨破', n: '守岛的经过和日数。' },
      { b: '《清史稿》卷三《太宗本纪二》', u: 'https://zh.wikisource.org/wiki/清史稿/卷3', q: '辛巳，阿濟格師克皮島，斬明總兵沈世魁、金日觀', n: '清军主将，时在崇德二年四月。' }] },
  { id: 'jiazhuang1639', n: '贾庄之战', d: 1639.04, at: [115.08, 37.15], a: ['M', '明军', '卢象升'], b: ['Q', '清军', ''], w: 'b',
    x: '清军深入畿南，卢象升仅余五千疲兵，行至巨鹿贾庄，被清军数万骑围困三层。自辰时战至未时，炮弹、箭矢俱尽，卢象升身中四箭三刀而死。高起潜驻兵五十里外，终不来救。',
    s: [{ b: '《明史》卷二百六十一《卢象升传》', u: 'https://zh.wikisource.org/wiki/明史/卷261', q: '手擊殺數十人，身中四矢三刃，遂仆', n: '贾庄之战的经过，时在崇祯十一年十二月十二日。' }] },
  { id: 'luohou1639', n: '罗㺄山之战', d: 1639.629, at: [110.45, 32], a: ['M', '明军', '左良玉、罗岱'], b: ['R', '民变军', '张献忠'], w: 'b',
    x: '张献忠在谷城再度起兵，退入房县西山。左良玉、罗岱奉命追击，进至罗㺄山，军中乏粮。罗岱中伏被擒，左良玉大败，士卒战死一万人，军符印信尽失，熊文灿因此被逮治罪。',
    s: [{ b: '《明史》卷二百七十三《左良玉传》', u: 'https://zh.wikisource.org/wiki/明史/卷273', q: '軍符印信盡失，棄軍資千萬餘，士卒死者萬人', n: '明军的损失。时在崇祯十二年七月，山名各卷写法不同。' }] },
  { id: 'manao1640', n: '玛瑙山之战', d: 1640.239, at: [108.15, 31.98], a: ['M', '明军', '左良玉、贺人龙'], b: ['R', '民变军', '张献忠'], w: 'a',
    x: '张献忠退入川陕交界山中，占据玛瑙山顶，擂鼓呐喊。左良玉与贺人龙、李国奇夹攻登山，斩首三千六百余级，杀曹威等头领十六人，坠谷而死者不计其数，张献忠败走。',
    s: [{ b: '《明史》卷二百五十二《杨嗣昌传》', u: 'https://zh.wikisource.org/wiki/明史/卷252', q: '夾擊獻忠於瑪瑙山，大破之，斬馘三千六百二十', n: '日期和斩首数目，时在崇祯十三年二月七日。' },
      { b: '《明史》卷二百七十三《左良玉传》', u: 'https://zh.wikisource.org/wiki/明史/卷273', q: '良玉始抵山下，賊已踞山顛，乘高鼓噪', n: '两军的位置，头领十六人被杀。' }] },
  { id: 'xiangcheng1642', n: '襄城之战', d: 1642.207, at: [113.5, 33.85], a: ['M', '明军', '汪乔年'], b: ['R', '民变军', '李自成'], w: 'b',
    x: '李自成在郾城围攻左良玉，汪乔年率一万精骑出潼关，进驻襄城，欲引开围兵。李自成移师来攻，贺人龙等三将先遁，左良玉亦未赴援。城破后汪乔年巷战被俘，不屈而死。',
    s: [{ b: '《明史》卷二百六十二《汪乔年传》', u: 'https://zh.wikisource.org/wiki/明史/卷262', q: '十七日，城陷，巷戰，殺三賊，自剄不殊，為賊所執，大罵', n: '城陷的日期和汪乔年之死，时在崇祯十五年二月。' }] },
  { id: 'zhuxian1642', n: '朱仙镇之战', d: 1642.568, at: [114.27, 34.6], a: ['M', '明军', '左良玉'], b: ['R', '民变军', '李自成'], w: 'b',
    x: '李自成围开封，左良玉、虎大威、杨德政等会师朱仙镇。左良玉见敌军势盛，乘夜拔营先走，各军见状纷纷溃散。李自成预先在退路开掘深沟，明军大败，委弃骡马一万匹。',
    s: [{ b: '《明史》卷二百七十三《左良玉传》', u: 'https://zh.wikisource.org/wiki/明史/卷273', q: '良玉見賊勢盛，一夕拔營遁，眾軍望見皆潰', n: '溃败的经过和退路上的深沟。' },
      { b: '《明史》卷二十四《庄烈帝本纪二》', u: 'https://zh.wikisource.org/wiki/明史/卷24', q: '己巳，左良玉、虎大威、楊德政、方國安四鎮兵潰於朱仙鎮', n: '日期据此定在崇祯十五年七月初一。左良玉本传系于四月。' }] },
  { id: 'shiyuan1642', n: '柿园之役', d: 1642.875, at: [113.3, 34.05], a: ['M', '明军', '孙传庭'], b: ['R', '民变军', '李自成'], w: 'b',
    x: '孙传庭率军出关，在郏县设三道伏兵，斩首千余级。明军追至冢头，争抢敌军遗弃的衣甲，遭敌回军反击，各部溃散。时值大雨，粮草不继，士卒采青柿充饥，孙传庭退回关中。',
    s: [{ b: '《明史》卷二百六十二《孙传庭传》', u: 'https://zh.wikisource.org/wiki/明史/卷262', q: '賊棄甲仗軍資於道，秦兵趨利', n: '先胜后败的经过和柿园之役的得名。' },
      { b: '《明史》卷二十四《庄烈帝本纪二》', u: 'https://zh.wikisource.org/wiki/明史/卷24', q: '冬十月辛酉，孫傳庭敗績於郟縣，走入關', n: '日期在崇祯十五年。' }] },
  { id: 'ningwu1644', n: '宁武关之战', d: 1644.264, at: [112.3, 39], a: ['M', '明军', '周遇吉'], b: ['S', '大顺军', '李自成'], w: 'b',
    x: '周遇吉自代州退守宁武关，以大炮四面轰击，又设伏诱敌入城，放下闸门，毙敌数千人。火药将尽，关城失陷，周遇吉巷战被俘，不屈而死。夫人刘氏率妇女登屋射箭，遭火焚死。',
    s: [{ b: '《明史》卷二百六十八《周遇吉传》', u: 'https://zh.wikisource.org/wiki/明史/卷268', q: '於是設伏城內，出弱卒誘賊入城，亟下閘殺數千人', n: '守关的经过，周遇吉夫妇之死。' },
      { b: '《明史》卷二十四《庄烈帝本纪二》', u: 'https://zh.wikisource.org/wiki/明史/卷24', q: '李自成陷寧武，周遇吉力戰死之', n: '日期据此定在崇祯十七年二月末。各书所记不一。' }] },
  { id: 'qingdu1644', n: '庆都之战', d: 1644.447, at: [115.15, 38.71], a: ['S', '大顺军', '李自成'], b: ['Q', '清军', '阿济格、吴三桂'], w: 'b',
    x: '李自成撤出北京西走，阿济格、吴三桂等率军追击。两军在庆都、定州一带交战，大顺军战败，谷可成被斩，左光先伤足。谭泰、准塔又追至真定，再获一捷，李自成退入山西。',
    s: [{ b: '《清史稿》卷四《世祖本纪一》', u: 'https://zh.wikisource.org/wiki/清史稿/卷4', q: '阿濟格等追擊李自成於慶都，敗之', n: '清军追击的日期和将领，时在顺治元年五月初八日。' },
      { b: '《明史》卷三百九《李自成传》', u: 'https://zh.wikisource.org/wiki/明史/卷309', q: '斬谷可成，左光先傷足，賊負而逃', n: '定州之战大顺军的损失。' }] },
  { id: 'tongguan1645', n: '潼关之战', d: 1645.097, at: [110.25, 34.55], a: ['S', '大顺军', '李自成'], b: ['Q', '清军', '多铎'], w: 'b',
    x: '多铎率军抵潼关，大顺军倚山列阵，图赖等先破其前阵。李自成亲率马步兵迎战，连战不利，退回西安。守军掘壕几重固守，及清军大队合围，守将马世尧献关出降，后被处死。',
    s: [{ b: '《清史稿》卷四《世祖本纪一》', u: 'https://zh.wikisource.org/wiki/清史稿/卷4', q: '自成親率馬步兵迎戰，又數敗之，賊眾奔潰', n: '潼关之战的经过，时在顺治二年正月。同段记马世尧降后被斩。' }] },
  { id: 'jiading1645', n: '嘉定之战', d: 1645.645, at: [121.25, 31.38], a: ['M', '嘉定义军', '侯峒曾、黄淳耀'], b: ['Q', '清军', '李成栋'], w: 'b',
    x: '剃发令下，嘉定百姓推侯峒曾、黄淳耀守城，李成栋发炮轰击。七月初四日五更大雨，守军已在城头露立三昼夜，清军攻破东关。侯峒曾被杀，黄淳耀自缢，清军下令屠城。',
    s: [{ b: '《嘉定屠城纪略》', u: 'https://zh.wikisource.org/wiki/嘉定屠城紀略', q: '初四日五更，大雨。守城百姓露立三晝夜', n: '破城的日期和守城人的情形。侯峒曾、黄淳耀之死也据此书。' }] },
  { id: 'ganzhou1646', n: '赣州之战', d: 1646.859, at: [114.93, 25.85], a: ['M', '明军', '杨廷麟、万元吉'], b: ['Q', '清军', ''], w: 'b',
    x: '四月清军进围赣州，杨廷麟、万元吉守城半年。八月明军水师在江上遭截击，八十艘大船被焚，援军溃散。十月初四日清军登城，杨廷麟督战，力不能支，与万元吉先后投水而死。',
    s: [{ b: '《明史》卷二百七十八《杨廷麟传》', u: 'https://zh.wikisource.org/wiki/明史/卷278', q: '十月四日，大兵登城。廷麟督戰，久之，力不支，走西城，投水死', n: '城破的日期和杨廷麟之死。围城和水师战船被焚也据本卷。' },
      { b: '《清史稿》卷四《世祖本纪一》', u: 'https://zh.wikisource.org/wiki/清史稿/卷4', q: '金聲桓遣將克贛州，獲故明閣部楊廷麟殺之', n: '清军由金声桓派出。清朝方面记杨廷麟被俘后遇害。' }] },
  { id: 'zhoushan1651', n: '舟山之战', d: 1651.788, at: [122.1, 30.02], a: ['M', '明军', '张肯堂、阮进'], b: ['Q', '清军', '陈锦、金砺'], w: 'b',
    x: '陈锦、金砺等分路进攻舟山，张名振奉鲁王出海牵制吴淞，留张肯堂率兵六千守城。阮进在海口迎战，兵败身死。刘世勋等背城力战，九月初二日城陷，张肯堂等都殉难。',
    s: [{ b: '《小腆纪年》卷十七', u: 'https://zh.wikisource.org/wiki/小腆紀年/卷17', q: '大學士張肯堂以兵六千守舟山', n: '守城的兵力，海口之战和城陷的日期。' },
      { b: '《清史稿》卷五《世祖本纪二》', u: 'https://zh.wikisource.org/wiki/清史稿/卷5', q: '陳錦、金礪克舟山，故明魯王遁走', n: '清军的主将，时在顺治八年九月。' }] },
  { id: 'jiangdong1652', n: '江东桥之战', d: 1652.302, at: [117.78, 24.56], a: ['M', '郑军', '郑成功'], b: ['Q', '清军', '陈锦'], w: 'a',
    x: '郑成功得海澄后进攻漳州一带，清总督陈锦率马步兵来援，扎营牛蹄山。三月十三日，陈锦亲率所部冲击郑军，大败，弃营而走，退守泉州。郑成功随即攻取长泰，进围漳州。',
    s: [{ b: '《海上见闻录》卷一', u: 'https://zh.wikisource.org/wiki/海上見聞錄/卷1', q: '陳錦安營於牛蹄山，相去五里。十三日，親來衝營', n: '两军扎营的地点和交战日期。同段记陈锦弃营而走。' },
      { b: '《小腆纪年》卷十八', u: 'https://zh.wikisource.org/wiki/小腆紀年/卷18', q: '我兵退守泉州，成功遂取長泰，進攻漳州', n: '战后双方的去向。' }] },
  { id: 'guilin1652', n: '桂林之战', d: 1652.6, at: [110.29, 25.27], a: ['M', '明军', '李定国'], b: ['Q', '清军', '孔有德'], w: 'a',
    x: '李定国率军攻入广西，在严关与清军交战，先斩退回的驭象人，各军奋勇向前，战象冲入敌阵，清军大败。孔有德退守桂林，城破后纵火自焚，家口一百二十人遇害。',
    s: [{ b: '《小腆纪年》卷十八', u: 'https://zh.wikisource.org/wiki/小腆紀年/卷18', q: '諸軍奋勇前進，象亦突陣', n: '严关之战和孔有德自焚的经过。' },
      { b: '《清史稿》卷五《世祖本纪二》', u: 'https://zh.wikisource.org/wiki/清史稿/卷5', q: '桂林，定南王孔有德死之', n: '时在顺治九年七月。清朝方面把这支军队记在孙可望名下。' }] },
  { id: 'baoning1652', n: '保宁之战', d: 1652.876, at: [105.97, 31.58], a: ['M', '明军', '刘文秀'], b: ['Q', '清军', '吴三桂、李国翰'], w: 'b',
    x: '刘文秀率军入川，围吴三桂、李国翰于保宁。王复臣劝其勿围城，以免兵力分散，刘文秀不听。吴三桂出精骑冲击一营，明军惊溃，又为江水所阻，王复臣自刎，刘文秀撤围。',
    s: [{ b: '《小腆纪年》卷十八', u: 'https://zh.wikisource.org/wiki/小腆紀年/卷18', q: '毋圍城，圍則師分而弱', n: '王复臣的劝阻和明军溃败的经过。' },
      { b: '《清史稿》卷五《世祖本纪二》', u: 'https://zh.wikisource.org/wiki/清史稿/卷5', q: '孫可望寇保寧，吳三桂、李國翰大敗之', n: '清军主将，时在顺治九年十月。刘文秀当时是孙可望所派。' }] },
  { id: 'haicheng1653', n: '海澄之战', d: 1653.418, at: [117.82, 24.41], a: ['M', '郑军', '郑成功'], b: ['Q', '清军', '金砺'], w: 'a',
    x: '金砺率步骑数万攻海澄，发炮数百门昼夜轰击，木栅崩坏。郑成功命王秀奇、郝文兴守镇远寨，又在壕边埋设火药。初六日夜清军渡河攀栅，地炮齐发，死伤极多，金砺连夜退走。',
    s: [{ b: '《海上见闻录》卷一', u: 'https://zh.wikisource.org/wiki/海上見聞錄/卷1', q: '遂暗發地炮，煙焰蔽天', n: '五月初四日至初六日攻守的经过，清军兵力和炮数也据此书。' }] },
  { id: 'xinhui1655', n: '新会之战', d: 1655.062, at: [113.03, 22.5], a: ['M', '明军', '李定国'], b: ['Q', '清军', '尚可喜、朱玛喇'], w: 'b',
    x: '李定国率万余人攻入广东，进围新会。尚可喜、耿继茂领兵来援，清廷又遣朱玛喇率军南下。尚可喜据山顶扎营，于江口设伏，与朱玛喇合兵，在珊洲击败李定国，新会解围。',
    s: [{ b: '《清史稿》卷二百三十四《尚可喜传》', u: 'https://zh.wikisource.org/wiki/清史稿/卷234', q: '定國走，新會圍解', n: '李定国的兵力和新会解围。' },
      { b: '《清史稿》卷五《世祖本纪二》', u: 'https://zh.wikisource.org/wiki/清史稿/卷5', q: '敗李定國於新會，定國遁走', n: '时在顺治十一年十二月。' }] },
  { id: 'jiaoshui1657', n: '交水之战', d: 1657.815, at: [103.83, 25.6], a: ['X', '孙可望军', '孙可望'], b: ['M', '明军', '李定国、刘文秀'], w: 'b',
    x: '孙可望率十四万人入滇，在交水扎三十六营，李定国、刘文秀兵仅数千人。九月十九日交战，孙可望部将马维兴开阵放白文选冲入，两人合兵绕出阵后，孙军溃散，孙可望出走降清。',
    s: [{ b: '《小腆纪年》卷十九', u: 'https://zh.wikisource.org/wiki/小腆紀年/卷19', q: '維興開陣迎之入，合兵繞出可望陣後', n: '交水之战的经过，双方兵力和营数。' }] },
  { id: 'xiamen1660', n: '厦门海战', d: 1660.46, at: [118.03, 24.41], a: ['M', '郑军', '郑成功'], b: ['Q', '清军', '达素、李率泰'], w: 'a',
    x: '达素、李率泰率清军分路渡海攻厦门，郑军陈尧策等的船只先被焚毁。近午南风大起，海潮上涨，黄廷、周全斌等奋力反击，清军在海上、岸边皆大败，达素率残兵退回福州。',
    s: [{ b: '《海上见闻录》卷二', u: 'https://zh.wikisource.org/wiki/海上見聞錄/卷2', q: '南風大發，海潮漸漲', n: '海战的经过和风向，时在永历十四年五月初十日。达素退走也据此书。' },
      { b: '《小腆纪年》卷二十', u: 'https://zh.wikisource.org/wiki/小腆紀年/卷20', q: '王師死者千六百人', n: '清军的伤亡。' }] },
  { id: 'pingliang1676', n: '平凉之战', d: 1676.49, at: [106.68, 35.57], a: ['Q', '清军', '图海'], b: ['W', '王辅臣军', '王辅臣'], w: 'a',
    x: '王辅臣据守平凉，城北虎山墩高数十仞，置精兵把守，以护粮道。图海令各军轮番仰攻，自巳时战至午时，夺下山墩，架大炮轰城。城中人心惶恐，王辅臣接受招抚，陕甘随之平定。',
    s: [{ b: '《清史稿》卷二百五十一《图海传》', u: 'https://zh.wikisource.org/wiki/清史稿/卷251', q: '自巳至午，戰益力，遂奪而據之，發大砲攻城，城人洶懼', n: '夺取虎山墩的经过，时在康熙十五年五月。' },
      { b: '《清史稿》卷六《圣祖本纪一》', u: 'https://zh.wikisource.org/wiki/清史稿/卷6', q: '五月……己亥，撫遠大將軍圖海敗王輔臣於平涼', n: '交战日期。王辅臣六月初一日投降。' }] },
  { id: 'daxitan1676', n: '大溪滩之战', d: 1676.725, at: [118.68, 28.8], a: ['Q', '清军', '杰书、赖塔'], b: ['W', '耿精忠军', '马九玉'], w: 'a',
    x: '耿精忠部将马九玉退据九龙山，分兵一万守大溪滩，以护粮道。杰书命赖塔进兵，赖塔当夜涉水渡河，直捣其大营，马九玉仅率三十骑遁走。清军乘胜攻破仙霞关，进入福建。',
    s: [{ b: '《清史稿》卷二百五十四《赉塔传》', u: 'https://zh.wikisource.org/wiki/清史稿/卷254', q: '傑書令賚塔攻之，即夕遣兵涉河，直搗九玉營，破之', n: '夜袭的经过，马九玉的兵力和退路。此传系于康熙十四年。' },
      { b: '《清史稿》卷四百七十四《耿精忠传》', u: 'https://zh.wikisource.org/wiki/清史稿/卷474', q: '戰於大溪灘，九玉敗走，克江山', n: '年月取此说，在康熙十五年八月，与本纪相合。' }] },
  { id: 'yongxing1678', n: '永兴之战', d: 1678.64, at: [113.11, 26.13], a: ['W', '吴军', '马宝、胡国柱'], b: ['Q', '清军', '硕岱'], w: '',
    x: '吴三桂派马宝、胡国柱攻永兴，清将宜理布、哈克三出战阵亡，硕岱率兵入城固守。吴军连攻二十余日不克。八月吴三桂病死，马宝、胡国柱闻讯，焚毁营垒，撤回衡州。',
    s: [{ b: '《清史稿》卷二百五十四《穆占传》', u: 'https://zh.wikisource.org/wiki/清史稿/卷254', q: '六月，宜理布、哈克三戰死。碩岱入城守', n: '守城的经过。攻城二十余日也据此传，时在康熙十七年。' },
      { b: '《清史稿》卷四百七十四《吴三桂传》', u: 'https://zh.wikisource.org/wiki/清史稿/卷474', q: '聞喪，自焚其壘，引軍還衡州', n: '吴军撤围的原因。' }] }
];

;
/* 战役点开看介绍：战场印、交剑记号、战事的名称和行军的旗签，点开都是一张卡片，写双方、经过，附一幅小战图；有演示的可以直接观战。
   fights.js 里另有一批只作介绍、不作演示的战役。 */
(() => {
'use strict';
const M = window.MJ, A = M.mode, W = M.world, $ = M.$, { clamp, ss, INK } = M, { el, btn } = A, FIGHTS = window.FIGHTS || [];
const NAME = { M: '明军', Q: '清军', S: '大顺军', H: '荷兰军' }, FCOL = { R: [150, 92, 62], W: [140, 104, 168] };
const hex = c => c && (Array.isArray(c) ? c : [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))); const colOf = k => FCOL[k] || (M.RGB[k] ? M.RGB[k] : W.powCol(k));
/* 一场战役的两方：军名、颜色、主将 */
function sidesOf(b) { const m = new Map(), of = f => b.sides?.[f]?.of || f; for (const u of Object.values(b.units)) { const k = of(u.f), s = b.sides?.[k], o = m.get(k) || m.set(k, { n: s?.n || (k === 'Q' && /后金/.test(b.sum) ? '后金军' : NAME[k] || k), c: hex(s?.c) || M.RGB[k] || W.powCol(k), l: [] }).get(k); if (u.n) o.l.push([u.commander ? Infinity : u.m || 0, u.n]); } return [...m.values()].map(s => ({ ...s, l: s.l.sort((a, b) => b[0] - a[0]).flatMap(v => v[1].split('　')).filter((v, i, a) => a.indexOf(v) === i && !/军$|伏$|号$|火船|加莱赛|伏兵|守军|大营|船队|[左右中前后][翼路营]/.test(v)).slice(0, 4) })); }
const foes = l => { const d = el('div', 'foes two'); l.forEach(s => { const p = el('p'), a = el('span'), i = el('i'); i.style.background = `rgb(${s.c})`; a.append(i, el('strong', '', s.n)); p.append(a); if (s.l.length) p.append(el('span', 'who', s.l.join('、'))); d.append(p); }); return d; };
/* 小战图：与主图同一套画法。磁青地、泥金岸线与山形，两方所据之处平涂成色块，上面是城寨与各部起初的位置 */
const LAND = { winter: '#34445c', autumn: '#333b4b', german: '#384238', wien: '#36433f', downs: '#2e443f', polder: '#2b3e47' };
function plan(b) {
  const w = 340, h = 176, z = Math.max(2, M.DPR), c = el('canvas', 'plan'), g = c.getContext('2d'); c.width = w * z; c.height = h * z; const k = Math.max(w / 160, h / 100) * .98, X = x => w / 2 + (x - 80) * k, V = y => h / 2 + (y - 50) * k, line = (p, close) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(X(q[0]), V(q[1])) : g.moveTo(X(q[0]), V(q[1]))); if (close) g.closePath(); }, pen = (col, lw) => { g.strokeStyle = col; g.lineWidth = lw; g.stroke(); };
  const round = p => { const q = p.map(v => [X(v[0]), V(v[1])]), n = q.length; g.beginPath(); g.moveTo((q[n - 1][0] + q[0][0]) / 2, (q[n - 1][1] + q[0][1]) / 2); q.forEach((v, i) => { const e = q[(i + 1) % n]; g.quadraticCurveTo(v[0], v[1], (v[0] + e[0]) / 2, (v[1] + e[1]) / 2); }); g.closePath(); }; let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const S = sidesOf(b), of = f => b.sides?.[f]?.of || f, ks = [...new Set(Object.values(b.units).map(u => of(u.f)))], col = u => S[ks.indexOf(of(u.f))].c, land = LAND[b.look] || '#25364c', SEA = b.ice ? '#22324b' : '#0d1628', U = Object.values(b.units).filter(u => !u.hide && u.p);
  const zone = ship => { const v = el('canvas'), g = v.getContext('2d'), pen = (c, l) => { g.strokeStyle = c; g.lineWidth = l; g.stroke(); }; v.width = c.width; v.height = c.height; g.scale(z, z); g.lineJoin = 'round'; for (const f of ks) { const L = U.filter(u => of(u.f) === f && !u.ship === !ship).map(u => { const r = (9 + Math.sqrt(u.m || 1000) / 19) * k * (u.ship ? .72 : 1), s = u.p[0] + u.p[1], p = []; for (let i = 0; i < 40; i++) { const a = i / 20 * Math.PI, e = r * (1 + .07 * Math.sin(a * 3 + s) + .05 * Math.sin(a * 5 + s * 2)); p.push([X(u.p[0]) + Math.cos(a) * e, V(u.p[1]) + Math.sin(a) * e * .84]); } return p; }), all = () => { g.beginPath(); for (const p of L) { p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); } }; if (!L.length) continue; all(); pen('rgba(9,15,29,.8)', 5); pen('rgb(240,222,184)', 2.6); g.fillStyle = `rgb(${S[ks.indexOf(f)].c.map((v, i) => v * .66 + [9, 13, 20][i] | 0)})`; g.fill(); } return () => g_(v); }, g_ = v => g.drawImage(v, 0, 0, w, h); /* 陆上、水上两方的地界，各画一张再贴上 */
  /* 一座山：泥金勾脊，数笔皴线，与主图的山相同 */
  const hill = (x, y, s) => { const a = s * (.85 + rnd() * .4), t = s * (1.1 + rnd() * .5), o = (rnd() - .5) * .5, sil = u => t * Math.pow(u < o ? (u + 1) / (o + 1) : (1 - u) / (1 - o), 1.18); g.beginPath(); for (let i = 0; i <= 16; i++) { const u = i / 8 - 1; g.lineTo(x + u * a, y - sil(u)); } g.fillStyle = 'rgba(13,22,40,.34)'; g.fill(); pen('rgba(9,15,29,.55)', 1.9); pen('rgba(226,196,130,.88)', .8); g.beginPath(); for (let i = 0; i < 4; i++) { const u = o + .04 + i * .2; if (u > .8) break; const d = sil(u) * .92, l = d * (i ? .45 : .7); g.moveTo(x + u * a, y - d); g.lineTo(x + (u + (i ? .12 : -.08)) * a, y - d + l); } pen('rgba(226,196,130,.5)', .55); };
  g.scale(z, z); g.fillStyle = land; g.fillRect(0, 0, w, h); g.lineCap = g.lineJoin = 'round'; try {
    const seas = b.sea?.length ? Array.isArray(b.sea[0][0]) ? b.sea : [b.sea] : [], isles = (b.isles || []).map(p => p.p || p).filter(q => Array.isArray(q[0])), onLand = zone(0), afloat = zone(1); onLand();
    for (const p of seas) { round(p); g.fillStyle = SEA; g.fill(); g.save(); g.clip(); if (!b.ice) for (const [r, a] of [[13, .12], [9, .18], [5, .26]]) { round(p); pen(`rgba(226,196,130,${a})`, r * 2 + .7); round(p); pen(SEA, r * 2 - .7); } else for (let i = 0; i < 70; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 3; j++) g.lineTo(x += 4 + rnd() * 9, y += (rnd() - .5) * 7); pen('rgba(247,239,220,.3)', .6); } /* 冰面：几道细裂纹 */ g.globalAlpha = .72; afloat(); g.globalAlpha = 1; g.restore(); round(p); pen('rgba(9,15,29,.7)', 2.6); pen('rgba(226,196,130,.95)', 1); } for (const q of isles) { round(q); g.fillStyle = land; g.fill(); g.save(); g.clip(); onLand(); g.restore(); round(q); pen('rgba(9,15,29,.7)', 2.6); pen('rgba(226,196,130,.95)', 1); }
    for (const r of b.rivers || []) { const lw = Math.max(1.8, r.w * k * .8); line(r.p); pen('rgba(226,196,130,.8)', lw + 1.4); pen('#111d35', lw); pen('rgba(92,118,166,.45)', .6); } for (const r of b.roads || []) { line(r.p || r); g.setLineDash([2, 3]); pen('rgba(247,239,220,.4)', .8); g.setLineDash([]); }
    const H = []; for (const q of b.hills || []) { const p = q[0]; if (!Array.isArray(p?.[0]) || q[3]?.soft) continue; for (let i = 0; i < p.length; i++) { const a = p[i], e = p[i + 1] || a, n = i + 1 < p.length ? Math.max(1, Math.round(Math.hypot(e[0] - a[0], e[1] - a[1]) * k / 11)) : 1; for (let j = 0; j < n; j++) H.push([X(a[0] + (e[0] - a[0]) * j / n) + (rnd() - .5) * 7, V(a[1] + (e[1] - a[1]) * j / n) + (rnd() - .5) * 8, 8 * Math.min(1.35, q[2] || 1)]); } } H.sort((a, e) => a[1] - e[1]).forEach(q => hill(...q));
    for (const q of b.walls || []) { const p = q.p || q; if (!Array.isArray(p[0])) continue; line(p); pen('#090f1d', 4); pen('#f3e6c4', 1.8); }
    for (const [n, x, y, t] of b.towns || []) { if (t === 'n') continue; const a = X(x), d = V(y); g.fillStyle = '#090f1d'; g.fillRect(a - 4.6, d - 4.6, 9.2, 9.2); g.strokeStyle = '#f7efdc'; g.lineWidth = 1.2; g.strokeRect(a - 3.2, d - 3.2, 6.4, 6.4); g.fillStyle = '#f7efdc'; g.fillRect(a - 1.3, d - 1.3, 2.6, 2.6); }
  } catch { /* 个别场次地形写法特殊，只画军队 */ }
  for (const u of U) { const x = X(u.p[0]), y = V(u.p[1]), r = clamp(2.4 + Math.sqrt((u.m || 1000) / 1000) * .7, 3, 7.5); if (x < 3 || y < 3 || x > w - 3 || y > h - 3) continue; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = `rgb(${col(u)})`; pen('#090f1d', 2.6); g.fill(); pen('#fbf1d6', 1); }
  return c;
}
const paras = t => (t || '').split('\n').filter(Boolean).map(v => el('p', '', v)), SR = k => window.SRC?.[k], srcBtn = (t, s) => s?.length && M.icon(btn('史料出处', () => M.srcList(t, s)), 'src');
const show = (k, t, body, foot, x, y) => { M.play(false); A.card(k, t, body, foot, x, y); };
/* 按战役 id、海外大事、本国大事、fights.js 四种来路出卡片 */
function battle(id, x, y) {
  const b = M.battle.list.find(q => q.id === id); if (!b) return; if (M.VW < 760) M.people?.drop(); const e = M.EV.find(q => q.id === id), n = W.news.find(q => q.b === id), go = M.icon(btn('战役演示', () => { A.close(); M.battle.open(id); }, 'main'), 'swords'), s = SR('b:' + id);
  show(b.ad && b.ad !== b.date ? b.ad + '　' + b.date : b.date, b.name, [plan(b), foes(sidesOf(b)), ...paras(b.sum), ...paras((e?.x || n?.x) === b.sum ? null : (e?.x || n?.x))], [go, srcBtn(b.name, s)], x, y);
}
function news(q, x, y) { if (q.b && M.battle.list.some(b => b.id === q.b)) return battle(q.b, x, y); const vs = (q.vs || '').split('；').filter(Boolean), cs = [...new Set((q.a || []).map(a => a[0]))], s = SR('w:' + q.t); show(`${q.g}　${q.r || ''}`, q.t, [vs.length ? foes(vs.map((n, i) => ({ n, c: cs[i] ? colOf(cs[i]) : [150, 150, 150], l: [] }))) : null, ...paras(q.x)], [srcBtn(q.t, s)], x, y); }
function home(e, x, y) { if (M.battle.list.some(b => b.id === e.id)) return battle(e.id, x, y); { const s = SR('e:' + e.id); show(`${e.g}　${W.china[M.idx[e.id]].r}`, e.k, paras(e.x), [srcBtn(e.k, s)], x, y); }; }
const deed = (q, x, y) => q.c ? home(M.EV[q.i], x, y) : news(q, x, y);
function fight(q, x, y) { const win = q.w === 'a' ? 0 : q.w === 'b' ? 1 : -1; show(`${Math.floor(q.d)}年${Math.floor((q.d % 1) * 12 + 1.001)}月`, q.n, [foes([q.a, q.b].map((v, i) => ({ n: v[1], c: colOf(v[0]), l: v[2] ? [v[2]] : [], win: i === win }))), ...paras(q.x)], [srcBtn(q.n, q.s)], x, y); if(M.ka?.cur)M.ka.cur.timeKeys=['f:'+q.id]; }

/* ---------- 图上的记号 ---------- */
FIGHTS.forEach(q => { [q.wx, q.wy] = M.proj(...q.at); }); const spot = (x, y, r, f, t) => A.spots().push([x - r, y - r, r * 2, r * 2, f, t]);
A.extra.push({
  under(Y, d) { // 记号先画，压在城名之下
    this.l = []; if (A.voyage || A.sea || M.people?.sel || M.showing) return; const war = A.id === 'war'; if (!A.plain && !war) return; const c0 = M.coreW();
    for (const q of FIGHTS) { const age = d - q.d; if (!M.period.has('f:'+q.id,d) || A.veil(...q.at)) continue; const [x, y, z] = M.S(q.wx, q.wy); if (z < .2 || x < 10 || y < 10 || x > M.VW - 10 || y > M.VH - 150) continue; /* 整球入画不标，所讲之事近旁只标它自己 */ if (!war && (M.broad() || M.nearCore(x, y) && !(c0 && Math.hypot(c0[0] * 5 - q.wx, c0[1] * 5 - q.wy) * M.scale() < 14))) continue; const al = .78+.22*ss(0,.03,age); Y.save(); Y.globalAlpha = al; if (age < .5) { const t = age * 6 % 1; Y.beginPath(); Y.arc(x, y, 6 + t * 16, 0, 7); Y.strokeStyle = `rgba(255,206,130,${.8 * (1 - t)})`; Y.lineWidth = 1.4; Y.stroke(); } Y.restore(); this.l.push([q, x, y, age, al]); }
  },
  late(Y, d, boxes) {
    if (A.voyage || A.sea || M.showing) return; for (const [q, x0, y0, age, al] of this.l || []) { M.mark.put({ key: 'f:' + q.id, id: M.mark.kind(q), x: x0, y: y0, w0: [q.wx, q.wy], s: 23, pale: 1, cls: 'war', al, w: q.d, tip: q.n, g: Math.floor(q.d) + '年', fn: (a, b) => fight(q, a, b), after: age < 2.2 || M.cam.z > 1.7 ? (Y, x, y, boxes) => { Y.save(); Y.globalAlpha = al; const b = A.label(Y, boxes, q.n, x, y, 12 * M.big(), 600, '#ffdf9e', [[1.25, 0], [-1.25, 0], [0, 18], [0, -18]]); Y.restore(); if (b) A.spots().push([...b, (a, c) => fight(q, a, c), q.n]); } : null }); } this.l = [];
    const c = A.plain && M.leaf?.(); if (c && M.period.event(c,d) && (c.war || c.b || c.st)) { const [x, y, z] = M.S(...M.proj(...c.at)), w = M.textW(c.t, 20, 900) / 2 + 6; if (z > .2) A.spots().push([x - w, y - 42, w * 2, 52, (a, b) => deed(c, a, b), c.t]); }
  },
});
/* 行军旗签：属本国大事的出本国卡片，属海外的出海外卡片 */
const tag = (s, x, y) => { const n = M.now(), w = n.w; w && (w.st || []).includes(s) || s.far ? w && news(w, x, y) : home(n.ev, x, y); };
{ const o = M.battle.open; M.battle.open = (...v) => { A.close(); return o(...v); }; }
/* 可观战之处的图样由 app.js 按陆战、海战、围城从 marks.js 取来，放在 --m、--mh 里 */
M.war = { deed, battle, news, fight, tag, plan }; document.head.append(Object.assign(document.createElement('style'), { textContent: `
#stage:has(#dy:hover) #tip{background:rgba(13,21,39,.72);color:#f7efdc;font-size:12.5px;font-weight:500;line-height:1.55;padding:6px 10px;white-space:normal;width:max-content;max-width:280px;text-wrap:balance;text-align:center}
.mark.war,.mark.war.cur{width:calc(var(--s,28)*1px + 8px);height:calc(var(--s,28)*1px + 8px);border:0;outline:0;box-shadow:none;opacity:1;background:var(--m) center/100% 100% no-repeat;transition:filter .18s}.mark.war:hover{background:var(--mh) center/100% 100% no-repeat}.mark.war::after{content:'';position:absolute;inset:-4px}.mark.war:focus-visible{outline:2px solid #ffe3a0;outline-offset:2px}
#legend .sym b{width:28px;height:28px;margin:-3px 0;box-shadow:none;background:center/contain no-repeat}
#mcard .plan{display:block;box-sizing:border-box;width:100%;height:auto;margin-top:10px}#mcard .foes.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:0 14px}#mcard .foes.two p{display:block;border-bottom:0;padding:7px 0 5px}#mcard .foes.two strong{font-size:15.5px}#mcard .foes .who{display:block;font-size:13.5px;line-height:1.55;color:#e9e2d0}#mcard footer{position:sticky;bottom:-12px;z-index:2;display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0;padding:10px 0 2px;background:var(--ink)}#mcard footer button{margin:0}
@container (max-height:799px){#mcard .plan{width:auto;height:132px;margin-inline:auto}}` }));
})();

;
/* 音效：战场按镜头所见分层混合（厮杀、马蹄、溃退、炮车、火、水、风、旗、鼓），炮、铳、爆炸、城墙崩塌、金铁相击等随画面里发生的那一刻响起，
   远近和左右依画面位置定；第一视角里按人面朝的方向定。单发声在 audio/sfx，由 _制作 里的 换实录音效.py、合成音效.py 生成；循环声用 audio/amb。 */
(() => {
'use strict';
const M = window.MJ, { clamp, ss, mix } = M, R = Math.random, buf = {}, loops = new Map(); let ac = null, out = null, vol = 1, live = 0, war = false, pace = 1; vol = M.songs.volume() / .75; /* 上次调过的音量，一开始就照着来 */ /* pace 为战场放映的快慢 */
const KIND = { cannon: ['cannon1', 'cannon2', 'cannon3', 'cannon4', 'cannon5'], far: ['far1', 'far2', 'far3', 'far4'], musket: ['musket1', 'musket2', 'musket3', 'musket4'], volley: ['volley1', 'volley2', 'volley3'], boom: ['boom'], clang: ['clang1', 'clang3', 'clang4', 'clang5', 'clang6'], splash: ['splash1', 'splash2'], pile: ['pile1', 'pile2', 'pile3'], dig: ['dig1', 'dig2', 'dig3'], lash: ['lash1', 'lash2'], raise: ['raise1', 'raise2'], canvas: ['canvas1', 'canvas2'], palfall: ['palfall1', 'palfall2'], breach: ['breach'], charge: ['charge'], thud: ['thud1', 'thud2'], arrows: ['arrows'], ram: ['ram1', 'ram2', 'ram3'], horn: ['horn'], conch: ['conch'], neigh: ['neigh1', 'neigh2'], gong: ['gong'], roll: ['roll'], stone: ['stone1', 'stone2', 'stone3'], snow: ['snow1', 'snow2', 'snow3', 'snow4'], wood: ['wood1', 'wood2'], pole: ['pole1', 'pole2', 'pole3'], pour: ['pour'], cup: ['cup'] };
const GAIN = { cannon: .37, far: .36, musket: .15, volley: .34, boom: .44, breach: .9, charge: .72, pile: .38, dig: .28, lash: .36, raise: .46, canvas: .32, palfall: .62, clang: .15, splash: .26, thud: .17, arrows: .34, ram: .42, horn: .26, conch: .26, gong: .22, roll: .34, stone: .20, snow: .40, wood: .2, pole: .42, pour: .34, cup: .22, neigh: .20 }, GAP = { cannon: .11, far: .16, musket: .05, volley: .35, clang: .06, arrows: 1.15, ram: .3, splash: .12, thud: .14, neigh: 2.5, pile: .2, dig: .34, lash: .8, raise: 2.2, canvas: .5, palfall: .4 }, MINOR = new Set(['thud', 'clang', 'neigh', 'musket', 'arrows', 'splash', 'pile', 'dig', 'lash', 'canvas']), last = {};
/* 从声音开头到最要紧的一下相隔的秒数：柱子落坑、绑木相碰、横木落地、城墙塌下、马队撞阵。battle.js 据此提前触发 */
const LEAD = { raise: 1.77, lash: .47, palfall: .45, breach: .65, charge: 8.75 }, SITE = new Set(['pile', 'dig', 'lash', 'raise', 'canvas']);
function boot() { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; c.attack.value = .004; c.release.value = .28; out = ac.createGain(); out.gain.value = vol; const a = ac.createGain(), k = ac.createDynamicsCompressor(), z = ac.createGain(); a.gain.value = .6; z.gain.value = .8; k.threshold.value = -6; k.knee.value = 0; k.ratio.value = 20; k.attack.value = .001; k.release.value = .12; out.connect(c).connect(a).connect(k).connect(z).connect(ac.destination); /* 先压平，再限住峰值，炮密时不破 */ } if (ac.state === 'suspended' && !document.hidden) ac.resume().catch(() => {}); return ac; }
const path = n => n === 'drums' || !AMB.has(n) ? `audio/sfx/${n}.ogg` : `audio/amb/${n}.ogg`, AMB = new Set(['battle', 'horse', 'fire', 'ship', 'row', 'storm', 'insects', 'walla', 'market', 'gull', 'rain', 'bell', 'night', 'muyu', 'village']);
const get = n => buf[n] ||= (async () => { try { return await boot().decodeAudioData(await (M.blob ? await M.blob(path(n)) : await fetch(M.asset(path(n)))).arrayBuffer()); } catch (e) { return null; } })(), has = {}; const want = n => { get(n).then(b => { has[n] = b; }); };
/* 一声：v 音量，pan 左右，hi 高频上限（越远越闷），wait 稍后再响（光先到、声后到） */
function one(kind, { v = 1, pan = 0, hi = 20000, wait = 0, rate = 1, free = false, cut = 0, at = 0 } = {}) {
  if (!M.sounding() || document.hidden || v < .012 || live > (MINOR.has(kind) && !free ? 15 : 24)) return; /* 同时响的太多时，先舍零碎的 */ boot(); const now = ac.currentTime; if (!free && now - (last[kind] ?? -9) < (GAP[kind] || 0) * (MINOR.has(kind) ? Math.max(1, pace) : 1)) return; last[kind] = now; const l = KIND[kind] || [kind], n = l[R() * l.length | 0], b = has[n]; if (!b) { want(n); return; }
  if (at > b.duration - .1) return; const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(), p = ac.createStereoPanner(); s.buffer = b; s.playbackRate.value = rate * (LEAD[kind] ? 1 : .94 + R() * .12); f.type = 'lowpass'; f.frequency.value = clamp(hi, 200, 20000); { const e = v * (GAIN[kind] ?? .5) * (.88 + R() * .24); if (at > .05) { g.gain.setValueAtTime(0, now + wait); g.gain.linearRampToValueAtTime(e, now + wait + Math.min(.5, at)); } else g.gain.value = e; } p.pan.value = clamp(pan, -.95, .95); s.connect(f).connect(g).connect(p).connect(hits ||= bus()); if (cut) g.gain.setTargetAtTime(0, now + wait + cut, .16); s.start(now + wait, Math.min(at, b.duration - .05)); if (cut) s.stop(now + wait + cut + 1); live++; s.onended = () => { live--; };
}
let hits = null; const bus = () => { const g = ac.createGain(); g.connect(out); return g; };
/* 跳段、退出、暂停时把余音收住：k 为渐弱的快慢 */
const hush = (k = .09) => { if (!hits) return; const g = hits; hits = null; g.gain.setTargetAtTime(0, ac.currentTime, k); setTimeout(() => g.disconnect(), 2500); };
/* 炮火的热度：炮响、爆炸、城塌时升，约一秒多退去。配乐据此略略让开（见 app.js） */
let heat = 0, heatAt = 0; const heatNow = () => heat * Math.exp((heatAt - performance.now()) / 1240), warm = v => { heat = heatNow() + v; heatAt = performance.now(); };
/* 个别场次里某一段某几类声音的倍数：战役: [[段（自 0 起，-1 为全场）, 起, 止（段内比例）, { 类: 倍数 }]]。clash 为厮杀三声，hit 为骑兵相接的兵刃与马嘶 */
const TUNE = {
  yunnan: [[-1, 0, 1, { boom: .8 }]], baishan: [[3, 0, 1, { cannon: .85 }]], taiwan: [[4, 0, 1, { boom: .8, breach: .8 }]], yakesa: [[2, 0, .2, { cannon: .7 }]], luliang: [[5, 0, 1, { fire: .6 }]], rocroi: [[1, 0, 1, { cannon: .8 }], [5, 0, 1, { cannon: .8 }]],
  ningyuan: [[2, 0, 1, { cannon: .85 }], [3, 0, 1, { cannon: .85 }], [4, 0, 1, { gallop: 1.3, clash: 1.4, hit: 1.4 }]],
  nagashino: [[5, .45, .85, { volley: 1.26 }], [6, .62, .9, { clash: 1.4, hit: 1.4 }]],
  breitenfeld: [[1, 0, 1, { cannon: .8 }], [5, .08, .22, { volley: 1.4 }], [5, .1, .66, { gallop: 1.7, clash: 1.7, hit: 1.7 }]],
  vienna: [[-1, 0, 1, { boom: .8 }], [1, 0, 1, { cannon: .8 }], [5, 0, 1, { gallop: 1.5, cannon: .7 }]]
};
/* 正文写着连日下雨的几段，静处垫一点雨声 */
const RAIN = { yangzhou: { 0: .11, 1: .08 }, bozhou: { 3: .10 } };
let scene = ['', 0, 0], calm = 1; const tune = k => { let v = calm; for (const [i, a, e, m] of TUNE[scene[0]] || []) if ((i < 0 || i === scene[1]) && scene[2] >= a && scene[2] <= e && m[k]) v *= m[k]; return v; };
const famOf = (b, U) => { const v = b.sides && (b.sides[U.f] || b.sides[U.sd]); return v ? v.fam || (/明|清|土司|播州|藤牌|朝鲜/.test(v.n) ? 'cn' : 'eu') : U.f === 'H' ? 'eu' : 'cn'; }, DRUM = { cn: 'drums', jp: 'drumjp', eu: 'drumeu', ot: 'drumot' }; /* 战鼓随进攻的一方而异 */
/* 循环声：每次给出目标音量，自行渐变；归零一会儿即停 */
function loop(n, v, pan = 0) {
  let q = loops.get(n); if (!q) { if (v < .004) return; q = { v: 0, idle: 0 }; loops.set(n, q); get(n).then(b => { if (!b || loops.get(n) !== q) return; q.s = ac.createBufferSource(); q.g = ac.createGain(); q.p = ac.createStereoPanner(); q.s.buffer = b; q.s.loop = true; q.g.gain.value = 0; q.s.connect(q.g).connect(q.p).connect(out); q.s.start(0, n.startsWith('drum') ? 0 : R() * b.duration); if (q.v) q.g.gain.setTargetAtTime(q.v, ac.currentTime, .6); }); }
  if (Math.abs(v - q.v) > .004 || !v && q.v) { const was = q.v; q.v = v; q.g?.gain.setTargetAtTime(v, ac.currentTime, v > .02 && !(v < was && MELEE.has(n)) ? .45 : MELEE.has(n) ? .9 : .7); } q.p?.pan.setTargetAtTime(clamp(pan, -.8, .8), ac.currentTime, .5); if (v < .004) { if (++q.idle > 30) { try { q.s?.stop(); } catch { /* 已停 */ } loops.delete(n); } } else q.idle = 0;
}
const AIR = new Set(['storm', 'ship', 'shore', 'insects', 'hush', 'rain', 'flags']), MELEE = new Set(['fray', 'roar', 'sword']), quiet = () => { for (const n of loops.keys()) loop(n, 0); };

/* ---------- 战场 ---------- */
const near = z => ss(1.05, 3.3, z), ROW = new Set(['gal', 'galn', 'galiot', 'lgss', 'panok', 'turtle', 'atake', 'seki', 'pat', 'sampan', 'raft']), COLD = new Set(['ningyuan', 'baishan', 'lutzen', 'pingrang', 'luliang']); let fled = 0, bankAt = -9e9, wetness = 0; let sig = '', nextClang = 0, nextShot = 0, volleyAt = -9e9, vt = {}, tp = 0, rp = 0, called = false, callAt = -9e9, beat = '', whose = '', flare = 0;
const place = (x, y, z, W, H) => { const u = (x - W / 2) / (W / 2), v = (y - H / 2) / (H / 2), off = Math.max(0, Math.hypot(u, v) - .55), k = near(z), r = Math.hypot(u, v), g = (.30 + .70 * k) / (1 + off * off * (1.2 + 2.2 * k)) * (Math.abs(u) > 1.1 || Math.abs(v) > 1.1 ? .5 : 1); return { late: (1 - k) * .22 + .18 * ss(.35, 1.15, r), g, pan: clamp(u * .75, -.9, .9), hi: mix(700, 16000, k) / (1 + off * 1.6), k }; };
function hear(kind, x, y, z, W, H, loud = 1, at = 0) { const q = place(x, y, z, W, H); if (SITE.has(kind)) { if (x < -.1 * W || x > 1.1 * W || y < -.1 * H || y > 1.1 * H) return; return one(kind, { v: q.g * loud * (.55 + .45 * q.k), pan: q.pan, hi: q.hi, at }); } /* 镜头以外的工地不出声 */ if (kind === 'charge') return one(kind, { v: Math.max(.5, q.g) * loud * tune('gallop') ** .5, pan: q.pan * .5, hi: 9000, at, free: true }); if (LEAD[kind]) return one(kind, { v: q.g * loud, pan: q.pan, hi: q.hi, at }); const wait = q.late / Math.max(1, pace) * (kind === 'cannon' ? 1 : .6); loud *= tune(kind); if (kind === 'cannon' || kind === 'boom') warm(q.g * loud * (kind === 'cannon' ? .5 : 1.4)); if (kind === 'cannon' && q.k < .3) return one('far', { v: q.g * 1.15 * loud, pan: q.pan, wait }); one(kind, { v: q.g * loud, pan: q.pan, hi: q.hi, wait }); }
/* 画面里正在放的一铳、一箭、一舷炮。画到的那一刻由 battle.js 逐个告知，人多时抽着响；整排齐放另有声音，不叠 */
let sides = new Map(), sideAt = -9e9, beatAt = -9e9;
function shot(kind, x, y, z, W, H, key) {
  const now = performance.now(); if (!war) return;
  if (kind === 'side') { if (sides.has(key)) return; if (sides.size > 300) sides.clear(); sides.set(key, 1); const q = place(x, y, z, W, H); if (now - sideAt < 250) { /* 邻船几乎同时开的，只添一声轻的 */ if (live < 16) one('cannon', { v: q.g * .26, pan: q.pan, hi: q.hi * .8, wait: q.late, free: true, cut: .5, rate: .92 + R() * .2 }); return; } sideAt = now; hear('cannon', x, y, z, W, H, .5); if (q.k > .3 && live < 15) for (const [w, v] of [[.10 + R() * .05, .34], [.21 + R() * .08, .26]]) one('cannon', { v: q.g * v, pan: q.pan, hi: q.hi * .8, wait: q.late + w, free: true, cut: .5, rate: .92 + R() * .2 }); return; }
  if (key !== undefined) { if (now - (seen.get(key) || -9e9) < 700) return; seen.set(key, now); if (seen.size > 900) seen.clear(); } const c = burst[kind]; while (c.length && now - c[0] > 140) c.shift(); if (x > -.05 * W && x < 1.05 * W && y > -.05 * H && y < 1.05 * H) c.push(now);
  if (kind === 'musket' && c.length >= 5 && now - volleyAt > 700) { salvo(c.length, x, y, z, W, H); return; } if (R() > .45) return; if (kind === 'musket') { if (now < nextShot || now - volleyAt < 500) return; nextShot = now + 80 + R() * 170; } const q = place(x, y, z, W, H); one(kind, { v: q.g * ((z > 2 && kind === 'musket' ? .75 : .6) + R() * .5) * calm, pan: q.pan, hi: q.hi, wait: q.late * .6 });
}
const seen = new Map(), burst = { musket: [], arrows: [] }, hit = new Map(), gap = new Map(); let swell = 0, struck = -9e9, apart = 0;
/* 一排铳：先一声齐的，后面零落几响；人少只响单支 */
function salvo(n, x, y, z, W, H) {
  const q = place(x, y, z, W, H), wait = q.late * .6, k = tune('volley'); volleyAt = performance.now(); if (n >= 3) one('volley', { v: q.g * k * (.55 + .045 * Math.min(10, n)), pan: q.pan, hi: q.hi, wait });
  const m = n >= 3 ? Math.min(5, 1 + n / 3 | 0) : n; for (let i = 0; i < m; i++) one('musket', { v: q.g * k * (.5 + R() * .4), pan: q.pan + (R() - .5) * .25, hi: q.hi, wait: wait + (n >= 3 ? .06 : 0) + R() * (n >= 3 ? .42 : .16), free: true });
}
/* 城塌：先是裂响，继而大片塌下，再是零落的砖石。a 为还有几秒塌下，at 为从声音的第几秒放起，d 为塌的过程有多长 */
function fall(x, y, z, W, H, a, at, d) {
  const q = place(x, y, z, W, H), k = q.late * .6, g = q.g * tune('breach'), o = { pan: q.pan, free: true };
  one('breach', { ...o, v: g, hi: q.hi, wait: k, at });
  for (let i = 0; i < 4; i++) one('thud', { ...o, v: g * (.72 - i * .12), hi: 4200, rate: .8 + R() * .3, wait: k + a + d * (.45 + i * .28) + R() * .15 }); warm(q.g * 1.4);
}
/* 两军相接的一刻：兵刃齐响，有马的先一声嘶，喊声随之一涌 */
function strike(q, horse) {
  const now = performance.now(), k = tune('hit'); if (now - struck < 1500) return; struck = now; if (horse) one('neigh', { v: q.g * k, pan: q.pan, hi: q.hi, free: true });
  [1.2, 1, .8].forEach((v, i) => one('clang', { v: q.g * v * k, pan: q.pan + (R() - .5) * .4, hi: q.hi, wait: i * .11 + R() * .06, free: true })); swell = now + 1600;
}
/* 循环声的音量，按配乐在约负二十一分贝定：厮杀垫在曲子下面 */
const VOL = { fray: .92, roar: .74, sword: .92, gallopbed: .84, rout: 1, guncart: 1, flags: 1, shore: 1, fire: 1, ship: .8, row: .8, storm: 1, rain: 1, insects: 1, hush: 1, drums: 1, drumjp: 1.78, drumeu: 1, drumot: 1 };
function mixWar() {
  if (M.sfx.hold) return; const s = M.battle?.sense?.(); if (!s || !war || !M.sounding() || document.hidden) { if (loops.size) quiet(); return; } if (s.still) { for (const n of loops.keys()) if (!AIR.has(n)) loop(n, 0); rp = performance.now(); return; } /* 暂停时只留风声、水声、虫声与雨声 */ const { b, t, fx, D, z, W, H, st, units, at } = s, k = near(z), here = (x, y) => { const p = at(x, y); return place(p[0], p[1], z, W, H); }, T = Object.fromEntries(Object.keys(VOL).map(n => [n, 0])), pan = {}, add = (n, v, p) => { if (v > T[n]) pan[n] = p || 0; T[n] = Math.min(1, Math.hypot(T[n], v)); }, now = performance.now(), key = b.id + s.pi; let fight = null; scene = [b.id, s.pi, t]; const over = !!s.over; calm = over ? .4 : 1; const duel = s.duel || { n: 0 }, thick = (b.env === 'sea' || M.battle.sea ? .62 : .34) + (b.env === 'sea' || M.battle.sea ? .38 : .66) * ss(0, 5, duel.n), cl = tune('clash'); if (b.id !== whose) { whose = b.id; hit.clear(); gap.clear(); apart = now; }
  if (key !== sig) { sig = key; vt = {}; called = false; } else if (now > rp && t > tp) pace = mix(pace, clamp((t - tp) * D * 1000 / (now - rp), .5, 4), .25); const once = (i, f) => { const on = t >= f[1], was = vt['f' + i]; vt['f' + i] = on; return on && was === false && t - f[1] < .06; }; tp = t; rp = now;
  fx.forEach((f, i) => { const on = t >= f[1] && t <= f[2]; if (f[0] === 'fire') { if (t >= f[1]) { if (once(i, f)) flare = now + 2200; const q = here(f[3], f[4]); add('fire', q.g * .42 * (flare > now ? 1.6 : 1) * (over ? 1.7 : 1) * tune('fire') * Math.min(1.5, f[5] || 1), q.pan); } return; }
    if (f[0] === 'board' || f[0] === 'ladder' || f[0] === 'gate') { if (once(i, f)) { const u = f[0] === 'board' ? st[f[4]] : null, x = u ? u.x : f[3], y = u ? u.y : f[4]; if (isFinite(x) && isFinite(y)) { const q = here(x, y); one(f[0] === 'ladder' ? 'wood' : 'ram', { v: q.g * (f[0] === 'ladder' ? 1 : .5), pan: q.pan, hi: Math.min(q.hi, 1600), rate: f[0] === 'ladder' ? .8 : .85 }); } } } /* 船靠帮、梯搭墙、城门开 */
    if (!on) return;
    if (f[0] === 'clash') { const q = here(f[3], f[4]); const e = cl * thick * ss(0, .9, (t - f[1]) * D + .25); add('fray', q.g * .42 * e, q.pan); add('roar', q.g * .36 * e, q.pan); add('sword', q.g * q.k * .46 * e, q.pan); if (!fight || q.g > fight.g) fight = q; } else if (f[0] === 'ladder') { const q = here(f[3], f[4]); add('fray', q.g * .32, q.pan); add('roar', q.g * .38, q.pan); add('sword', q.g * q.k * .30, q.pan); if (!fight || q.g > fight.g) fight = q; } else if (f[0] === 'board') { const u = st[f[4]]; if (u) { const q = here(u.x, u.y); add('roar', q.g * .38, q.pan); add('sword', q.g * q.k * .42, q.pan); fight ||= q; } } else if (f[0] === 'cart') { const q = here(mix(f[3], f[5], (t - f[1]) / (f[2] - f[1])), f[6]); if (R() < .05) one('ram', { v: q.g, pan: q.pan, hi: q.hi }); } else if (f[0] === 'wind') add('storm', .55); else if (f[0] === 'snow') add('storm', .34); });
  if (!over && duel.n >= 2) { const q = here(duel.x, duel.y); if (now - apart > 2200) strike(q, duel.h); apart = now; if (!fight) { const e = cl * ss(0, 8, duel.n); add('fray', q.g * .40 * e, q.pan); add('sword', q.g * q.k * .40 * e, q.pan); fight = q; } } /* 换段时仍有人交手，声不断；隔了一阵重又交手，算作新的相接 */
  if (over) { for (const n of MELEE) T[n] = 0; fight = null; }
  const foe = (u, U) => { let d = 1e9; for (const id in st) { const v = st[id], V = units[id]; if (!v || !v.n || (s.camp ? s.camp(V) === s.camp(U) : V.f === U.f) || v.st === 'hide' || v.st === 'rout' || v.st === 'gone') continue; d = Math.min(d, Math.hypot(v.x - u.x, v.y - u.y)); } return d; };
  let atk = 0, lead = null, flee = null; const push = {}; for (const id in st) { const u = st[id], U = units[id]; if (over || !u || !u.n || u.st === 'hide') continue; const q = here(u.x, u.y), w = Math.min(1, Math.sqrt((U.m || 1000) * u.n / 9000)); if (u.st === 'attack' && u.moving) { const m = famOf(b, U); if (!(push[m]?.[0] > q.g)) push[m] = [q.g, U]; } if (!u.moving) continue; if (u.st === 'rout') flee = U;
    if (u.sea || U.ship) { const l = U.fl || (U.sk ? [U.sk] : U.f === 'H' ? ['dutch'] : ['sampan', 'fu', 'gan', 'fu']), oar = l.filter(n => ROW.has(n)).length / l.length; add('row', q.g * w * .34 * oar, q.pan); add('ship', q.g * w * .24 * (1 - oar), q.pan); } /* 桨船有桨声，帆船只有船浪 */ else if (s.cav(U)) { const on = u.st === 'attack', d = on ? foe(u, U) : 99, e = on ? mix(1, .38, ss(5, 34, d)) : u.st === 'rout' ? .7 : .42; if (d < 7 && !(hit.get(id) > now)) { hit.set(id, now + 9000); if (gap.get(id) > 9) strike(q, true); } if (on || !gap.has(id)) gap.set(id, d); add(u.st === 'rout' ? 'rout' : 'gallopbed', q.g * w * (u.st === 'rout' ? .45 : .66) * e * tune('gallop'), q.pan); /* 三十余单位外只有四成，逼近时渐满；行军更轻 */ if (R() < .010) one('neigh', { v: q.g * (.4 + .6 * q.k), pan: q.pan, hi: q.hi }); } else if (u.st === 'attack') add('roar', q.g * w * .30, q.pan); else if (u.st === 'rout') add('rout', q.g * w * .40, q.pan); }
  if (T.rout > .02) { if (!fled) fled = now; T.rout *= mix(1, .5, ss(6, 11, (now - fled) / 1000)); } else fled = 0; /* 一圈只有八秒多，久了就压低 */
  { let r = 0; for (const [x, y] of s.roll()) { const q = here(x, y), v = q.g * (.3 + .7 * q.k); if (v > r) { r = v; pan.guncart = q.pan; } } T.guncart = r * .3; }
  { const l = Object.keys(push).sort((m, n) => push[n][0] - push[m][0])[0]; const was = beat; beat = l && push[beat] && (push[beat][0] > push[l][0] * .5 || Math.abs(performance.now() - beatAt) < 6000) ? beat : l || ''; if (beat !== was) beatAt = performance.now(); if (beat) [atk, lead] = push[beat]; } /* 两边都在进攻时，不因镜头稍偏就来回换鼓，换过之后至少隔 6 秒 */
  const sea = b.env === 'sea' || M.battle.sea, cold = b.look === 'winter' || COLD.has(b.id); if (sea) add('ship', .30 + .10 * k); add('storm', b.look === 'winter' ? .36 : sea ? 0 : .26); add('rain', RAIN[b.id]?.[s.pi] || 0); /* 陆上也留一点风，静场不至于全无声息 */ if (s.night > .2) add(sea || cold ? 'hush' : 'insects', (sea || cold ? .34 : .14) * (fight ? .4 : 1)); if (lead) add(DRUM[famOf(b, lead)], (.20 + .22 * atk) * (1 - ss(.55, .8, t)) * (fight ? .45 : .8)); { const n = s.bank && !sea && !cold && now - bankAt > 700 ? (bankAt = now, wetness = s.bank()) : wetness; if (!sea && !cold) add('shore', .3 * ss(.04, .36, n) * (.35 + .65 * k)); if (!sea) add('flags', .16 * (fight || lead ? .3 : 1)); } if (!over) add('fray', .035); if (swell > now) T.roar = Math.min(1, Math.max(T.roar, .12) * 1.5);
  for (const n in T) loop(n, T[n] * VOL[n], pan[n]); if (fight && now > nextClang) { nextClang = now + (90 + R() * 520 / (.4 + fight.k)) * Math.max(1, pace); one('clang', { v: fight.g * fight.k * (.4 + R() * .8), pan: fight.pan + (R() - .5) * .7, hi: fight.hi }); }
  if (!called) { const cn = U => famOf(b, U) === 'cn'; if (lead) { called = true; if (now - callAt > 26000) { callAt = now; const f = famOf(b, lead); one(f === 'jp' ? 'conch' : f === 'cn' ? 'roll' : 'horn', { v: .5, hi: 3600 }); } } else if (t > .12 && flee && cn(flee)) { called = true; one('gong', { v: .7, hi: 5000 }); } } /* 动身进攻的那一刻击鼓吹号，败退才鸣金 */
}
setInterval(() => { if (war || loops.size) mixWar(); }, 110);
/* 第一视角：a 为声源在场景里的位置，按远近减弱，按面朝定左右 */
function from(kind, x, z, o = {}) { const e = M.view?.eye; if (!e) return one(kind, o); const dx = x - e.x, dz = z - e.z, d = Math.hypot(dx, dz), a = Math.atan2(dx, -dz) - (e.yaw ?? e.a ?? 0), far = o.far || 60; one(kind === 'cannon' && d > far * 3 ? 'far' : kind, { v: (o.v ?? 1) / (1 + d / far), pan: Math.sin(a) * Math.min(1, d / 4) * .85, hi: 18000 / (1 + d / far / 1.4), wait: Math.min(.9, d / 340), rate: o.rate }); }
M.sfx = { LEAD, ready: k => !!has[k], wake: boot, one, loop, hear, shot, salvo, fall, hush, get heat() { return heatNow(); }, from, quiet, war(on) { war = on; if (on) { boot(); [...Object.values(KIND).flat(), 'drums', 'drumjp', 'drumeu', 'drumot', 'fray', 'roar', 'sword', 'gallopbed', 'rout', 'guncart', 'flags', 'shore'].forEach(want); } else { quiet(); hush(.3); } }, want: l => l.forEach(k => (KIND[k] || [k]).forEach(want)), get state() { return { war, live, loops: [...loops].map(([n, q]) => [n, +q.v.toFixed(3)]), ctx: ac?.state, loaded: Object.keys(has).filter(k => has[k]).length }; } };
/* 切到别处时收声停住，回来再接着 */
let nap = 0; document.addEventListener('visibilitychange', () => { if (!ac) return; clearTimeout(nap); if (document.hidden) { out.gain.setTargetAtTime(0, ac.currentTime, .08); nap = setTimeout(() => { if (document.hidden) ac.suspend().catch(() => {}); }, 450); } else { ac.resume().catch(() => {}); out.gain.setTargetAtTime(vol, ac.currentTime, .25); } });
const l0 = M.story?.loud; if (l0) M.story.loud = k => { l0(k); vol = k; if (out && !document.hidden) out.gain.setTargetAtTime(k, ac.currentTime, .1); };
})();

;
/* 地图与界面的音效：翻书叶、改元、易代、两个甲申年、开合卡片、远行、进出战场、拖时间条。
   声音在 audio/sfx/ui-*.ogg，由 Astra 用程序合成（_非论文/_openai信箱/任务/两度甲申_音效_1226），音量与间隔照它的用法表。
   本文件只看 MJ 的现成状态和页面上卡片的显隐，不改别处。悬停、缩放、平移、普通按钮、自动收起的卡片都不出声。
   对外：MJ.uisfx.play(名)，名为下表各项，要指定第几声就写 'seal2'；书封开合用 bookopen、bookclose，书封两方印用 seal1、seal2，片尾大印用 greatseal。 */
(() => {
'use strict';
const M = window.MJ, $ = M.$, doc = document, now = () => performance.now() / 1000;
/* [几种, 音量, 同名最短间隔, 轻重]。同时有几样，只响最重的；重的响过以后，在它的间隔里轻的不响 */
const S = { cycle: [2, .19, 2, 7], greatseal: [1, .31, 1.2, 7], bookopen: [1, .24, 1.4, 7], bookclose: [1, .20, 1.4, 7], battlein: [1, .18, .6, 6], battleout: [1, .15, .6, 6], dynasty: [2, .20, 1.5, 5], reign: [2, .16, .9, 4], seal: [2, .23, .14, 4], leaf: [6, .12, .5, 3], castoff: [1, .16, .75, 3], berth: [2, .13, .55, 3], slip: [2, .085, .2, 2], tuck: [1, .065, .15, 2], news: [2, .085, 8, 1], peg: [2, .065, .08, 1], tick: [4, .022, .045, 0] };
const fileOf = (k, n) => 'ui-' + (k === 'news' ? 'slip' : k) + (S[k][0] > 1 ? n : ''), path = f => `audio/sfx/${f}.ogg`;

/* ---------- 放声 ---------- */
let ac = null, out = null, asked = false; const buf = {}, live = new Set(), last = {}, bag = {}, log = []; let block = { t: 0, r: -1 };
const loud = () => M.songs.volume() / .75; // 与战场声、环境声同一算法，随选曲面板里的音量走
const can = () => M.sounding() && loud() > .004 && !doc.hidden;
function boot() { if (!ac) { ac = M.sfx?.wake ? M.sfx.wake() : new AudioContext(); out = ac.createGain(); out.gain.value = loud(); out.connect(ac.destination); } if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; }
const load = f => buf[f] ||= (async () => { try { buf[f] = await boot().decodeAudioData(await (M.blob ? await M.blob(path(f)) : await fetch(M.asset(path(f)))).arrayBuffer()); } catch { buf[f] = null; } })();
function warm() { if (asked) return; asked = true; for (const k in S) if (k !== 'news') for (let n = 1; n <= S[k][0]; n++) load(fileOf(k, n)); }
/* 几种轮着来：一轮之内不重样，换轮时也不接着重样 */
function turn(k) { const n = S[k][0]; if (n < 2) return 1; let b = bag[k]; if (!b?.l.length) { const l = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } if (b && l[n - 1] === b.was) l.reverse(); b = bag[k] = { l, was: b?.was }; } return b.was = b.l.pop(); }
const hush = (q, s = .03) => { q.g.gain.setTargetAtTime(0, ac.currentTime, s); try { q.s.stop(ac.currentTime + s * 6); } catch { /* 已停 */ } live.delete(q); };
function sound(k, n, free) {
  const [, v, gap, r] = S[k], t = now(); if (!can() || t - (last[k] ?? -99) < gap || !free && t < block.t && r <= block.r) return false; boot(); warm(); n ||= turn(k); const b = buf[fileOf(k, n)]; if (!(b instanceof AudioBuffer)) return false;
  for (const q of live) if (q.r < r) hush(q); const s = ac.createBufferSource(), g = ac.createGain(), q = { s, g, r }; s.buffer = b; if (k === 'leaf' || k === 'tick' || k === 'news') s.playbackRate.value = .97 + Math.random() * .06; g.gain.value = v; out.gain.value = loud(); s.connect(g).connect(out); s.start(); live.add(q); s.onended = () => live.delete(q);
  last[k] = t; if (r && (t >= block.t || r >= block.r)) block = { t: t + (k === 'news' ? .3 : gap), r }; log.push([+t.toFixed(2), k + (S[k][0] > 1 ? n : ''), M.P === undefined ? 0 : +M.P.toFixed(2)]); if (log.length > 200) log.shift(); return true;
}
/* 由别处点名来放（书封、朱印）：只守自己的间隔 */
let sealed = false; function play(name) { const m = /^([a-z]+)(\d?)$/.exec(name) || [], k = m[1]; if (!S[k]) return false; if (k === 'greatseal') sealed = true; return sound(k, Math.min(+m[2] || 0, S[k][0]), true); }

/* ---------- 年代：翻书叶、改元、易代、甲申 ---------- */
/* 改元与易代照 data.js 的年号印：印上换字或立起新印为改元，印碎为易代。随事件挪动的不算 */
const marks = (window.SEALS || []).flatMap(s => { const at = q => M.idx[q[0]] + q[1], pos = p => { let r = null; for (const q of s.p) if (at(q) <= p + 1e-6 && q[2]) r = q[2]; return r; }; return [...s.t.map(q => ({ p: at(q), k: 'reign', at: pos(at(q)) })), ...s.p.filter(q => !q[2]).map(q => ({ p: at(q), k: 'dynasty', at: pos(at(q)) }))]; }).filter(q => q.p > .01 && q.at).sort((a, b) => a.p - b.p);
/* 年号印在画面里才响：镜头在别处，或拉得太远、图上不画印时不响 */
const seen = q => { if (M.cam.z < .5) return false; const n = Array.isArray(q.at) ? null : M.nodes.find(n => n.name === q.at), [x, y] = n ? [n.x, n.y] : Array.isArray(q.at) ? M.proj(...q.at) : [0, 0]; if (Array.isArray(q.at) === false && !n) return false; const [a, b] = M.S(x, y); return a > 0 && b > 0 && a < M.VW && b < M.VH; };
const shows = e => !!e && (e.checkVisibility ? e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : !!e.getClientRects().length);
const inside = () => M.battle?.on || M.view?.on || M.story?.on, body = doc.body.classList;
const onMap = () => !inside() && !M.book?.on && !M.voyage?.on && !M.voyage?.every && !body.contains('cover') && !body.contains('coda');
const yearOf = () => Math.floor(M.nowDate() + 1e-6), JIA = { 1584: 1, 1644: 2 };
const leafOf = () => $('e-g').textContent + $('e-t').textContent, look = () => { const d = doc.documentElement; return d.lang + d.dataset.face; }; // 书叶上写着什么就认什么，逐件走、按年走都一样；换语言、字体不算翻页
let was = null, scrub = null, tag = '';
function years(put) {
  const v = { P: M.P, y: yearOf(), k: leafOf(), on: onMap(), l: look(), t: now() }, o = was; was = v; if (!o || !v.on || !o.on || v.P === o.P && v.k === o.k) return;
  if (scrub) { if (scrub.moved && v.y !== scrub.y) put('tick'); scrub.y = v.y; was = { ...o, P: v.P, t: v.t }; return; } // 按住时间条：只有刻度声；松手时再看停在哪里
  if (M.ban || !shows($('leaf'))) return; const d = v.P - o.P, ran = M.playing && d > 0 && d < .5 && d / Math.max(v.t - o.t, .004) < 1.2; // 跳过去的、没选上而一掠而过的史事不算走到
  if (v.y !== o.y && JIA[v.y]) { put('cycle', JIA[v.y]); return; } if (v.y === 1644) return; // 1644 年只响这一声
  for (const q of marks) if (ran ? q.p > o.P && q.p <= v.P : d > 0 && Math.abs(q.p - v.P) < .01) if (seen(q)) put(q.k);
  if (v.k !== o.k && v.l === o.l && !(M.playing && marks.some(q => q.p > v.P && q.p - v.P < .13 && (M.follow || seen(q))))) put('leaf'); // 改元紧跟在换页之后的，只留改元一声
  const w = M.world.recent(v.P, M.nowDate()), g = w ? w.t : ''; if (g !== tag) { tag = g; if (g && ran && v.P % 1 < .9 && shows($('tick'))) put('news'); } // 几件连着来，隔几秒才响一次；快换页时让给书叶
}
{ const s = $('stream'), end = () => { if (!scrub) return; const q = scrub; scrub = null; if (q.moved) was = null; };
  s.addEventListener('pointerdown', e => { scrub = { x: e.clientX, y: yearOf(), moved: false }; }, true); s.addEventListener('pointermove', e => { if (scrub && Math.abs(e.clientX - scrub.x) > 3) scrub.moved = true; }, true);
  s.addEventListener('pointerup', () => { if (scrub && !scrub.moved && was) was.P = -1; end(); }, true); s.addEventListener('pointercancel', end, true); s.addEventListener('lostpointercapture', end); }

/* ---------- 卡片与开关 ---------- */
const CARDS = [['event', '#v-t'], ['city', '#c-name'], ['nation', '#n-t'], ['mcard', 'h3'], ['who', 'h3'], ['topic', '.top h3']], up = {};
let hand = -9; const touch = e => { hand = e.type !== 'click' && !e.isPrimary ? -9 : now(); }; // 只有人点开、关上的才响
addEventListener('pointerdown', touch, true); addEventListener('click', touch, true); addEventListener('wheel', () => { hand = -9; }, { capture: true, passive: true });
addEventListener('keydown', e => { hand = '+=-_'.includes(e.key) ? -9 : now(); }, true);
function cards(put) {
  const by = now() - hand < 1.2, dlg = by && doc.querySelector('dialog[open]'); let open = false, shut = false;
  for (const [id, h] of CARDS) { const e = $(id); if (!e) continue; const v = !e.hidden, t = v ? e.querySelector(h)?.textContent || '' : '', o = up[id]; if (o && o.v===v && o.t===t) continue; up[id] = { v, t }; if (!o) continue; if (v && (!o.v || t && t !== o.t && !dlg)) open = true; else if (!v && o.v) { shut = true; if (id === 'topic') open = false; } }
  if (!by || inside()) return; if (open) put('slip'); else if (shut) put('tuck');
}
/* 能开能关的一项才算开关；几项里选一项的、带出面板的、开关音乐的都不算 */
let flip = null; const NOT = '#music,#s-snd,#mapbtn,#seabtn,#hint *,#g-list *', on = b => b.getAttribute('aria-pressed');
addEventListener('click', e => { const b = e.target.closest?.('button[aria-pressed]'); if (!b || b.matches(NOT)) return; flip = { b, was: on(b), kin: [...b.parentElement.children].filter(q => q !== b && q.hasAttribute('aria-pressed')).map(q => [q, on(q)]) }; }, true);
function pegs(put) { const f = flip; if (!f) return; flip = null; const v = on(f.b); if (inside() || !f.b.isConnected || v === f.was || v === 'true' && f.kin.some(([q, w]) => w === 'true' && on(q) !== w)) return; put('peg', v === 'true' ? 1 : 2); }

/* ---------- 远行：离岸一声，每到一处一声；走陆路的只有展开图文的纸声 ---------- */
let sail = null; const wet = (v, k) => { let i = v.q.findIndex(p => p[3] === k); return /海|河/.test(v.ways[v.wi[Math.max(0, i - 1)]].k); };
function voyage(put) {
  const v = M.voyage?.on; if (!v?.T) { sail = null; return; } const u = M.voyage.u, o = sail; sail = { v, u }; if (!o || o.v !== v || u === o.u || inside()) return;
  const d = u - o.u, by = now() - hand < .6, at = v.at, home = at.length && at[0] - v.t0 < .3, off = home ? at[0] + v.stay[0] : v.t0;
  if (d > 0 && d < .5) { if (off > o.u && off <= u && /海|河/.test(v.ways[v.wi[Math.min(home ? 3 : 1, v.wi.length - 1)]].k)) put('castoff'); at.forEach((t, k) => { if (t > o.u && t <= u) put(k || !home ? wet(v, k) ? 'berth' : 'slip' : 'slip'); }); } else if (by && at.some(t => Math.abs(u - t) < .2)) put('slip');
}

/* ---------- 进出战场，片尾大印 ---------- */
let war = false, coda = 0;
function scenes(put) {
  const b = !!M.battle?.on; if (b !== war) { war = b; if (!(M.showing && yearOf() === 1644) && !M.view?.on && !M.story?.on) put(b ? 'battlein' : 'battleout'); }
  if (!body.contains('coda')) { coda = 0; sealed = false; } else if (!coda) coda = now(); else if (!sealed && now() - coda > (M.REDUCED ? 1.2 : 2.1)) play('greatseal'); // 片尾文字显出之后落印，与书封那边大印落纸的时刻相合
}

/* 同一件事引出的几样，有的晚一两帧才显出来，所以等两帧再定响哪一样；刻度声不等 */
let mute = true, pend = null; function tickAll() {
  requestAnimationFrame(tickAll); if (!doc.documentElement.classList.contains('ready')) return; let best = pend; const put = (k, n) => { if (!best || S[k][3] > S[best.k][3]) best = { k, n, left: best ? best.left : k === 'tick' ? 0 : 2 }; }; scenes(put); years(put); voyage(put); cards(put); pegs(put);
  const c = can(); if (c) { if (!asked) warm(); if (mute || Math.abs(out.gain.value - loud()) > .01) out.gain.setTargetAtTime(loud(), ac.currentTime, .03); } else if (!mute) for (const q of live) hush(q, .05); mute = !c; if (best && c && best.left-- > 0) pend = best; else { pend = null; if (best && c) sound(best.k, best.n, best.k === 'tick'); }
}
M.uisfx = { play, log, names: Object.keys(S), get state() { return { ready: Object.values(buf).filter(b => b instanceof AudioBuffer).length, bad: Object.keys(buf).filter(k => buf[k] === null), live: live.size, gain: out?.gain.value, ctx: ac?.state }; } };
requestAnimationFrame(tickAll);
})();

;
/* 实景各处的声音：底下是几层长声（风、火、远处的喊杀），上面是跟着画面动作响的单声（开炮、凿城、撑篙、斟酒）和自己的脚步。
   每处一段：lay(e, t) 给出各层此刻的音量与左右，tick(t, dt, e) 管单声，foot(e) 说脚下是什么。坐标与场景相同，单位米 */
(() => {
'use strict';
const M = window.MJ, X = M.sfx, R = Math.random, { clamp, ss, mix } = M, D = {}, memo = {};
/* 某点传来的长声：按距离减弱，按面朝定左右 */
const at = (e, x, z, v, far) => { const dx = x - e.x, dz = z - e.z, d = Math.hypot(dx, dz), a = Math.atan2(dx, -dz) - e.yaw; return [v / (1 + d / far), Math.sin(a) * Math.min(1, d / 5) * .75]; };
const once = (k, on) => { const was = memo[k]; memo[k] = on; return on && was === false; }, maybe = (dt, per) => R() < dt / per;
const HOLE = [-37, 95, 150, 205];
D.ningyuan = { use: ['cannon', 'far', 'musket', 'volley', 'arrows', 'ram', 'thud', 'stone', 'neigh'], loops: ['fray', 'roar', 'sword', 'wind', 'fire', 'gallopbed', 'drums'], foot: () => 'stone',
  lay: (e, t) => ({ wind: [.20, 0], fray: at(e, e.x * .5 + 20, 70, e.z > 1 ? .46 : .34, 90), roar: at(e, e.x * .6 - 10, 60, e.z > 1 ? .40 : .28, 80), sword: at(e, e.x, 26, e.z > 1 ? .22 : .10, 30), gallopbed: at(e, -40, 110, .26, 110), drums: at(e, 30, 170, .30 * (.55 + .45 * Math.sin(t * .07)), 150), fire: at(e, 60, 6, .5, 14) }),
  tick(t, dt, e) {
    const C = window.CAST; if (C?.GUN) for (const g of C.GUN) { const u = (t + g.off) % C.CYC; if (once('g' + g.i, u < 1.4)) { X.from('cannon', g.x, 4, { far: 70, v: 1.25 }); setTimeout(() => X.from('thud', g.x + 20, 120, { far: 90, v: .8 }), 900); } }
    if (C?.list) for (const p of C.list) if (p.as === 'chong' && p.d < 60 && once(p.id, p.ph < .5)) X.from('musket', p.x, p.z + 1, { far: 22 });
    if (maybe(dt, 5.5)) X.from('far', -120 + R() * 380, 30, { far: 200, v: .8 }); if (maybe(dt, 3.4)) X.from('arrows', e.x + (R() - .5) * 40, 12, { far: 26, v: .9 }); if (maybe(dt, 16)) X.from('neigh', -60 + R() * 120, 90, { far: 90 }); if (maybe(dt, 8)) X.from('volley', e.x + (R() - .5) * 120, 6, { far: 50, v: .7 });
    for (const x of HOLE) if (Math.abs(x - e.x) < 26) for (let i = 0; i < 2; i++) { const u = t * (1.5 + .2 * i) + i * 2.3 + x; if (once('h' + x + i, u % 1 < .5)) X.from('ram', x + i - .5, 4.4, { far: e.z > 1 ? 13 : 7, v: .8 }); }
  } };
/* 万岁山：傍晚只有风和城里的更鼓，暮色中听到城外的炮，夜里火声、喊杀随风传来，天明前是雨 */
D.jiashen = { use: ['far', 'gong', 'stone'], loops: ['wind', 'hush', 'fire', 'roar', 'rain', 'drums'], foot: () => 'stone',
  lay: (e, t) => { const T = window.HILL?.W?.T ?? 0, on = (a, b, c, d) => ss(a, b, T) * (1 - ss(c, d, T)), hi = e.gy > 24 ? 1 : .55; return { wind: [(.30 - .10 * ss(3.2, 4, T)) * hi, 0], hush: [.24, 0], fire: at(e, -900, 700, .55 * on(.5, 1.6, 3.3, 3.9), 900), roar: at(e, -900, 600, .34 * on(.4, 1.5, 3.1, 3.8), 900), drums: at(e, -30, 620, .20 * (1 - ss(.4, 1.2, T)), 900), rain: [.30 * ss(3.1, 3.9, T), 0] }; },
  tick(t, dt, e) { const T = window.HILL?.W?.T ?? 0; if (T > .6 && T < 3.4 && maybe(dt, mix(9, 4.5, ss(.6, 2, T)))) X.from('far', -1100 + R() * 500, 200 + R() * 900, { far: 1500, v: .9 }); if (T < 3.2 && maybe(dt, 34)) X.from('gong', 40, 500, { far: 420, v: .55 }); } };
/* 湖心亭：大雪之后人鸟声俱绝。只留低低的风、篙下的水、炉火和踩雪声 */
D.huxin = { use: ['pole', 'pour', 'cup', 'snow', 'stone'], loops: ['hush', 'fire', 'row'], foot: e => window.HX && Math.abs(e.x) < 4.2 && Math.abs(e.z) < 4.2 && HX.mode === 'wait' ? 'stone' : 'snow',
  lay: (e, t) => { const H = window.HX, ride = H?.riding, s = H?.stove, near = ride ? [.17, -.1] : s ? at(e, s[0], s[1], .55, 1.8) : [0, 0]; return { hush: [.30, 0], fire: near, row: [ride ? .055 : 0, 0] }; },
  tick(t, dt, e) { const H = window.HX, C = window.CAST; if (!H || !C) return; const go = H.riding && (H.moving || 0) > .4 && !H.say; if (once('pole', go && H.ph > .13 && H.ph < .6)) X.from('pole', H.boat.x - Math.sin(H.boat.yaw) * 2.4 + .4, H.boat.z + Math.cos(H.boat.yaw) * 2.4, { far: 6 });
    if (H.stage && H.mode === 'wait') { const f = p => p && p.act === 'sit' ? p.fr[p.fr[2] > .5 ? 1 : 0] : -1, y = C.of('yi'), j = C.of('jia'), z = C.of('zhang'); if (y && once('pour', f(y) === 2)) X.from('pour', y.x - .4, y.z + .5, { far: 3 }); for (const p of [y, j, z]) if (p && once('cup' + p.id, p === y ? f(p) === 0 : p === z ? f(p) === 0 : f(p) === 0)) X.from('cup', p.x * .6, p.z + .5, { far: 2.4, v: .7 }); } } };
/* 正阳门外：近处几摊人声，车马走过 */
D.zhengyang = { use: ['stone', 'wood'], loops: ['market', 'walla', 'horse', 'hush'], foot: () => 'stone', lay: () => ({ market: [.34, 0], walla: [.20, 0], horse: [.10, 0], hush: [.10, 0] }) };
let cur = null, go = 0, lx = null, lz = 0, side = 0;
X.view = { has: id => !!D[id], open(id) { cur = D[id] ? id : null; lx = null; go = 0; for (const k in memo) delete memo[k]; if (cur) X.want([...D[id].use, ...D[id].loops]); X.hold = !!cur; }, close() { cur = null; X.hold = false; X.quiet(); },
  step(dt, t, e) { if (!cur) return; const d = D[cur]; if (!M.sounding()) { X.quiet(); return; } const L = d.lay(e, t); for (const n of d.loops) { const q = L[n] || [0, 0]; X.loop(n, clamp(q[0], 0, 1), q[1]); } d.tick?.(t, dt, e);
    const w = M.view?.world, r = lx === null ? 0 : Math.hypot(e.x - lx, e.z - lz); lx = e.x; lz = e.z; if (w?.ride || r > .6) { go = 0; return; } go += r; if (r < .002) go = Math.max(0, go - dt * .2); if (go > .72) { go = 0; side = 1 - side; X.one(d.foot(e), { v: .9, pan: side ? .12 : -.12 }); } } };
})();

;
/* 选曲面板：分组列出全部曲子，点哪首放哪首；可加进歌单，也可改回自动换曲。放曲的逻辑在 app.js 的“配乐”一节 */
(() => {
const M = window.MJ, G = M.songs, $ = M.$, box = $('songs'), rows = new Map(); let cat = G.hand.loop === 'map' ? 'map' : 'order', timer = 0, drag = false, seen = '';
const CATS = [['map', '地图配乐'], ['order', '播放队列'], ['rec', '当地推荐'], ['bt', '战役配乐'], ['free', '可用于发视频'], ['mine', '歌单']];
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
const TRI = '<svg class="a" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 1.5v15L16 9z"/></svg><svg class="b" viewBox="0 0 18 18" aria-hidden="true"><path d="M3.5 2h4v14h-4zM10.5 2h4v14h-4z"/></svg><svg class="c" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 8h3v8H2zM7.5 2h3v14h-3zM13 6h3v10h-3z"/></svg>', ADD = '<svg class="n" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1v12M1 7h12"/></svg><svg class="y" viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l4 4 7-9"/></svg>';
function row(v) {
  const li = el('li'), s = el('button', 's'), m = el('button', 'm'); s.type = m.type = 'button'; const no = cat !== 'order' ? 0 : G.guqin() ? G.queue().indexOf(v.src) + 1 : v.no; s.innerHTML = (no ? `<i>${no}</i>` : '') + TRI; m.innerHTML = ADD;
  s.append(el('strong', '', v.name), el('em', '', li.sub = v.who), el('time', '', v.len ? mmss(v.len) : '')); s.onclick = () => { G.pick(v.src, cat === 'rec' && !(G.now().src === v.src)); sync(); };
  m.onclick = () => { G.mine(v.src); if (cat === 'mine') { const y = $('g-list').scrollTop, k = [...rows.values()].indexOf(li); list(); $('g-list').scrollTop = y; const b = [...$('g-list').querySelectorAll('.m')]; (b[Math.min(k, b.length - 1)] || $('g-cat').lastChild).focus(); } sync(); };
  li.append(s, m); rows.set(li, li); li.s = s; li.m = m; li.v = v; s.tabIndex = m.tabIndex = -1; return li;
}
/* 正放的曲子在表里的一行；同一首在世界主线与中国线各列一次的，按所走的线取 */
const spot = () => { const l = [...rows.values()].filter(li => li.v.src === G.now().src); return M.walk === 'cn' ? l.at(-1) : l[0]; };
let recShown='';
const recStamp=r=>[r.place,r.key,...r.list.map(q=>q.v.src)].join('|');
function list(activeRecs) {
  rows.clear(); const o = $('g-list'), all = G.book.flatMap(g => g.list), put = (title, l) => { if (!l.length) return; const h = el('h3', '', title), ol = el('ol'); ol.append(...l.map(row)); o.append(h, ol); }; o.replaceChildren();
  if (cat === 'mine') { put('歌单', G.hand.mine.map(s => all.find(v => v.src === s)).filter(Boolean)); if (!rows.size) o.append(el('p', '', '歌单还是空的。点击曲目右侧的加号即可添加。')); }
  else if (cat === 'rec') { const r=activeRecs||G.recs(), ol=el('ol'); recShown=recStamp(r);o.append(el('h3','',r.place)); if (r.list.length) { ol.append(...r.list.map(q => row(q.v))); o.append(ol); } else o.append(el('p', '', '当前曲库没有适合这里的曲目。')); }
  else if (cat === 'order' && G.guqin()) put('古琴四首', window.MUSIC.guqin.list.map(q => all.find(v => v.src === q[1])).filter(Boolean));
  else G.book.forEach(g => put(g.title, g.list.filter(v => cat === 'free' ? v.free && g.kind !== 'map' : g.kind === cat))); seen = ''; const f = spot() || rows.values().next().value; if (f) f.s.tabIndex = 0;
}
function sync() {
  M.syncOpt(); const n = G.now(), H = G.hand; $('g-cat').querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', b.v === cat); if (b.v === 'mine') b.textContent = H.mine.length ? `歌单 ${H.mine.length}` : '歌单'; });
  box.querySelector('[data-v=mine]').disabled = !H.mine.length; $('g-prev').disabled = $('g-next').disabled = !n.many;
  rows.forEach(li => { const s = li.v.src, here = s === n.src; li.toggleAttribute('aria-current', here); li.classList.toggle('on', here && n.on && !n.bad); const bad = n.badOf(s); if (bad !== !!li.bad) { li.bad = bad; li.s.querySelector('em').textContent = bad ? '加载失败，点击重试' : li.sub; } const p = H.mine.includes(s); li.m.setAttribute('aria-pressed', p); li.m.setAttribute('aria-label', (p ? '从歌单移除：' : '加入歌单：') + li.v.name); });
  $('g-name').textContent = n.v.name; $('g-who').textContent = n.v.who; $('g-play').dataset.on = n.on ? 1 : 0; $('g-play').setAttribute('aria-label', n.on ? '关闭配乐' : '播放');
  const nx = n.next ? `下一首是《${n.next}》。` : ''; $('g-note').textContent = !n.on ? '配乐已关闭。' : n.bad ? `《${n.v.name}》加载失败。` : n.still ? `返回地图后继续播放《${n.main}》。` : n.lost ? `《${n.lost}》加载失败，已切换到下一首。` : n.war ? `返回地图后继续播放《${n.main}》。` : H.back ? nx : { map: '配乐会随年代和地区自动切换。' + nx, order: n.pos ? `第 ${n.pos} 首，共 ${n.total} 首。${nx}` : nx, mix: `随机播放 ${n.total} 首。${nx}`, one: '正在单曲循环。', mine: `歌单共 ${n.total} 首。${nx}` }[H.loop]; tick();
}
function tick() {
  if(cat==='rec'){
    const r=G.recs();
    if(recStamp(r)!==recShown){list(r);$('g-list').scrollTop=0}
  }
  const n = G.now(), k = [n.src, n.on, n.moving, n.still, n.war, n.next, n.total, n.bad, n.lost, n.many, n.pos, G.hand.loop].join('|'); if (k !== seen) { seen = k; sync(); return; }
  const p = n.len ? Math.min(1, n.t / n.len) : 0; $('g-len').textContent = mmss(n.len); if (!drag) { $('g-pos').value = p * 1000; $('g-t').textContent = mmss(n.t); } $('g-pos').style.setProperty('--at', $('g-pos').value / 10 + '%'); $('g-pos').setAttribute('aria-valuetext', mmss(n.t));
}
function open(c) { if (typeof c === 'string') cat = c; else if (G.now().war) cat = 'bt'; else if (cat === 'bt') cat = G.hand.loop === 'map' ? 'map' : 'order'; $('tip').hidden = true; list(); $('g-vol').value = G.volume() * 100; $('g-vol').style.setProperty('--at', $('g-vol').value + '%'); sync(); box.showModal(); { const o = $('g-list'), li = spot(); if (li) o.scrollTop += li.getBoundingClientRect().top - o.getBoundingClientRect().top - (o.clientHeight - li.offsetHeight) / 2; } clearInterval(timer); timer = setInterval(tick, 250); }
CATS.forEach(([v, t]) => { const b = el('button', '', t); b.type = 'button'; b.v = v; b.onclick = () => { cat = v; list(); sync(); $('g-list').scrollTop = 0; }; $('g-cat').append(b); });
box.addEventListener('click', e => { if (e.target === box) { const r = box.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) box.close(); } else { const b = e.target.closest('[data-k]'); if (b) { if (b.dataset.k === 'set') list(); sync(); } } });
box.addEventListener('close', () => { clearInterval(timer); if ($('setup').open) M.syncOpt(); });
$('g-x').onclick = () => box.close(); $('g-play').onclick = () => { G.toggle(); sync(); }; $('g-prev').onclick = () => { G.step(-1); sync(); }; $('g-next').onclick = () => { G.step(1); sync(); };
$('g-pos').oninput = () => { drag = true; const n = G.now(); $('g-t').textContent = mmss($('g-pos').value / 1000 * n.len); $('g-pos').style.setProperty('--at', $('g-pos').value / 10 + '%'); }; $('g-pos').onchange = () => { drag = false; G.seek($('g-pos').value / 1000); };
$('g-pos').onkeydown = e => { const d = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key]; if (!d) return; e.preventDefault(); const n = G.now(); if (n.len) { G.seek(Math.max(0, n.t + d) / n.len); tick(); } };
/* 方向键在曲目间移动，Tab 只停一处 */
$('g-list').onkeydown = e => { const li = e.target.closest?.('li'), l = [...rows.values()], i = l.indexOf(li); if (i < 0) return; const side = e.target === li.m ? 'm' : 's', to = { ArrowDown: l[i + 1]?.[side], ArrowUp: l[i - 1]?.[side], ArrowRight: li.m, ArrowLeft: li.s, Home: l[0][side], End: l[l.length - 1][side] }[e.key]; if (e.key in { ArrowDown: 1, ArrowUp: 1, ArrowRight: 1, ArrowLeft: 1, Home: 1, End: 1 }) { e.preventDefault(); to?.focus(); } };
$('g-list').addEventListener('focusin', e => { if (e.target.tagName !== 'BUTTON') return; $('g-list').querySelectorAll('[tabindex="0"]').forEach(b => { b.tabIndex = -1; }); e.target.tabIndex = 0; });
$('g-vol').oninput = () => { G.volume($('g-vol').value / 100); $('g-vol').style.setProperty('--at', $('g-vol').value + '%'); };
for (const id of ['songbtn', 'b-song', 's-song', 'handbtn']) $(id).onclick = open; G.open = open;
})();

;
/* 面板、对话框、战场、风物、航程的底子。主画面（图题、底栏、题签、卡片、更多）在 ban.js，书卷在 juan.js，
   两者排在本文件之后，尺寸与颜色以那里的变量为准。后半是几处结构上的小改：年表把年月与地名拆成几段，名录配小图。 */
(() => {
'use strict';
const M = window.MJ, $ = id => document.getElementById(id);
const uri = s => `url("data:image/svg+xml,${s.replace(/"/g, "'").replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')}")`;
const CROSS = c => uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round"><path d="M9.5 9.5L22.5 22.5M22.5 9.5L9.5 22.5"/></svg>`);
const DUEL = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none" stroke="#e2c482" stroke-linecap="round"><circle cx="9" cy="9" r="8.3" stroke-width="1.2"/><path d="M5.8 5.8L12.2 12.2M12.2 5.8L5.8 12.2M5.6 10.4L7.6 12.4M12.4 10.4L10.4 12.4" stroke-width="1.3"/></svg>`);
const SHEET = ':is(#menu,#mapbox,#voybox,#topic,#who,#vy-side)', CARD = ':is(#event,#city,#nation,#mcard,#vy-card)', DLG = ':is(#chron,#wars,#setup,#texts,#srcs,#songs,#sou)', LEAF = ':is(#b-leaf,#s-leaf,#vw-leaf,#vy-all)', LEAFS = ':is(#b-leaf,#s-leaf,#vw-leaf)', PG = ':is(#b-page,#s-page,#vw-page,#vy-all .page)', SPINE = ':is(#b-spine,#s-spine,#vw-spine,#vy-all .spine)';
const HEADED = ':is(#chron,#wars,#setup,#texts,#srcs,#songs,#sou,#mapbox,#voybox,#topic)', TITLE = ':is(#sou h2,#chron h2,#wars h2,#setup h2,#texts h2,#srcs h2,#songs h2,#mapbox h2,#voybox h2,#topic header>span)';
const SHUT = ':is(#close,#w-close,#g-x,#src-x,#v-close,#c-close,#n-close,#p-close,#mapbox header button:not(.ding),#mcard header button,#who .shut,#voybox header .sk-shut,.sk-x)';
const SEG = ':is(.seg,.kinds) button', LINK = ':is(#setup .end button,#event footer button,#mcard footer button,#who footer button,#nation footer button,#p-body footer button,.know button,#p-map,#p-back,#voybox header button:not(.sk-shut),#c-about .tale,#u-go,#h-more,#leaf #aside>button:not(#tick,#watch),#vy-all .spine button)';
const MAINBTN = ':is(#begin,#x-close,#event #v-war,#mcard footer .main)', STRIP = ':is(#s-opts,#vw-opts,#vy-opts,#b-opts)', KEYS = ':is(#keys,#b-keys,#s-keys,#vy-keys,#vw-keys,#g-keys)';
const HALO = (w = 2.2) => `-webkit-text-stroke:${w}px rgba(9,15,29,.84);paint-order:stroke fill;text-shadow:none`;

const css = `
/* ---------- 几档尺寸 ----------
   字号五档：40 题名与年份，26 面板的标题，18 小标题与去处，16 正文与按钮，14 次要文字（画布上的刻度 12）
   灰度三档：象牙白、次要、不可用；金色只给书题、当前一件、选中与最要紧的按钮
   间距都是 8 的倍数，画面四边一律 32（手机 16）；线只有一种，一像素的淡牙色；选中加两像素金线 */
:root{--u:1;--ink:#0c1424;--mute:#c6c1b2;--dim:#96958d;--rule:rgba(247,239,220,.16);--au:#e2c482;--cloth:var(--ink);--t1:40px;--t2:26px;--t3:18px;--t4:16px;--t5:14px;--edge:32px;--w1:432px;--w2:560px;--quick:.2s cubic-bezier(.3,0,.2,1)}
:is(${SHEET},${CARD},${DLG},${LEAF},#leaf,#hint,#b-info,#b-unit){--gold:var(--mute)}
:is(button,a,[tabindex]):focus-visible{outline:1px solid var(--au);outline-offset:3px}
button{transition:color var(--quick),opacity var(--quick)}

${KEYS}{display:flex;align-items:center;gap:0}${KEYS} button{width:40px!important;height:40px!important;padding:0;display:grid;place-items:center;border:0!important;background:none!important;color:var(--ivory)}${KEYS} button:hover{color:var(--au)}${KEYS} svg{width:18px;height:18px;fill:currentColor;overflow:visible}${KEYS} button:disabled{opacity:.3;cursor:default}
:is(#play,#b-play,#vy-play,#g-play) .b{display:none}:is(#play,#b-play,#vy-play).on .a{display:none}:is(#play,#b-play,#vy-play).on .b{display:block}
body:has(dialog:modal) #rt{pointer-events:none}:is(#battle,#story,#view){z-index:9}
#chap{position:absolute;pointer-events:none;opacity:0;transition:opacity .3s}#chap.on{opacity:1}

/* ---------- 面板与小卡：一律从右边展开，同一种底、同一种题头、同一处关闭 ---------- */
${SHEET}{position:absolute;left:auto;right:0;top:0;bottom:var(--bar);width:var(--w1);height:auto;max-height:none;margin:0;border:0;border-left:1px solid var(--rule);outline:0;background:var(--ink);z-index:6;overflow:auto;animation:in-r .2s cubic-bezier(.3,0,.2,1)}:is(#voybox,#topic){width:var(--w2)}@keyframes in-r{from{opacity:0;transform:translateX(16px)}}
${CARD}:not(#vy-card){position:absolute;left:auto;right:0;top:0;bottom:auto;width:var(--w1);max-height:calc(100cqh - var(--bar))!important;max-width:none;overflow:auto;background:var(--ink);border:0;border-left:1px solid var(--rule);border-bottom:1px solid var(--rule);outline:0;box-shadow:none;padding:0 24px 24px 32px;scrollbar-gutter:stable;z-index:7;animation:in-r .2s cubic-bezier(.3,0,.2,1)}
@container (min-width:1100px){#stage:has(:is(#who,#mapbox):not([hidden])) ${CARD}:not(#vy-card),body.voy ${CARD}:not(#vy-card){right:var(--w1)}#stage:has(:is(#topic,#voybox):not([hidden])) ${CARD}:not(#vy-card){right:var(--w2)}}
/* 题头 */
${HEADED}>header,${CARD}:not(#vy-card)>header{position:sticky;top:0;z-index:2;flex:none;display:flex;align-items:center;flex-wrap:wrap;gap:0 24px;width:auto;margin:0;padding:24px 32px 8px!important;border:0;background:var(--ink)}${CARD}:not(#vy-card)>header{margin:0 -24px 0 -32px;padding-right:24px!important;gap:0 12px;font-size:var(--t5);line-height:24px;min-height:72px;color:var(--mute)}#voybox>header>.ic{display:none}
${TITLE}{margin:0 auto 0 0;font:900 var(--t2)/40px var(--display);letter-spacing:.06em;color:var(--ivory)}:is(#v-t,#mcard h3,#n-t,#c-name,#who h3,#p-body .top h3){font:900 var(--t2)/1.35 var(--display);letter-spacing:.04em;margin:0}
${SHUT}{flex:none;width:40px;height:40px;min-width:0;margin:0 -12px 0 0;padding:0!important;font-size:0!important;border:0!important;background:${CROSS('#f7efdc')} center/32px 32px no-repeat!important}${CARD}>header ${SHUT}{margin-left:auto!important}${SHUT}>*{display:none}${SHUT}:hover{background-image:${CROSS('#e2c482')}!important}
/* 可选的几项：选中的转金，下加一道金线 */
${SEG}{height:40px;border:0!important;background:none!important;padding:0!important;font-size:var(--t4);line-height:40px;color:var(--mute);box-shadow:none}${SEG}:hover{color:var(--ivory)}${SEG}[aria-pressed=true]{color:var(--au);font-weight:700;box-shadow:inset 0 -2px 0 var(--au)}.seg,.kinds{gap:0 24px!important}.kinds button::before{display:none!important}
/* 可以多选的几项：选着的用亮字，去掉的变暗，不加线，免得一片金色 */
#mapbox .kinds button{color:var(--dim)!important;box-shadow:none!important;font-weight:500!important}#mapbox .kinds button[aria-pressed=true]{color:var(--ivory)!important;font-weight:700!important}#mapbox .kinds button:hover{color:var(--au)!important}
/* 说明末尾的几项：素字，悬停转金 */
${LINK}{height:40px;border:0!important;background:none!important;padding:0!important;font-size:var(--t4);line-height:40px;color:var(--ivory)!important}${LINK}:hover,${LINK}[aria-pressed=true]{color:var(--au)!important}${LINK}:disabled{opacity:.35;cursor:default}
:is(#event,#mcard,#who,#nation,#p-body) footer{position:static;display:flex;flex-wrap:wrap;gap:0 24px!important;margin:16px 0 0;padding:8px 0 0;border-top:1px solid var(--rule);background:none}#event footer span{gap:24px;margin-left:0}:is(#event,#mcard,#nation)>footer{position:sticky;bottom:-24px;z-index:2;margin:16px 0 -24px;padding:8px 0 16px;background:var(--ink)}
${MAINBTN}:not(#_):not(#_):not(#_):not(#_){height:40px;background:none!important;color:var(--au)!important;border:0!important;padding:0!important;font-size:var(--t4);font-weight:800;line-height:40px}${MAINBTN}:not(#_):not(#_):not(#_):not(#_):hover{box-shadow:inset 0 -1px 0 var(--au)}
@supports selector(::-webkit-scrollbar){:is(#stage,dialog) *{scrollbar-color:auto!important;scrollbar-width:auto!important}:is(#stage,dialog) ::-webkit-scrollbar,dialog::-webkit-scrollbar{width:8px;height:8px}:is(#stage,dialog) ::-webkit-scrollbar-thumb{background:rgba(247,239,220,.28);border:solid transparent;border-width:0 3px;background-clip:padding-box;min-height:40px}:is(#stage,dialog) ::-webkit-scrollbar-button,:is(#stage,dialog) ::-webkit-scrollbar-corner{display:none}:is(#menu,#lg-reg)::-webkit-scrollbar{display:none}}

/* 入口点开的一层：几项设置与全部图例 */
#menu{padding:24px 32px}#opts,#tune{display:contents}#opts>.sub{display:grid;grid-template-columns:1fr 1fr;gap:0 24px;padding-top:40px}#opts .sub button{min-height:40px;padding:8px 0;justify-content:flex-start;text-align:left;font-size:var(--t4);line-height:24px;color:var(--ivory)}#opts :is(#mapbtn,#textbtn){order:1}#opts #showbtn{order:2}#opts #songbtn{order:3}#opts #follow{order:4}#opts #whobtn{order:5}#opts #speed{order:6}#opts #music{order:7}
#opts button:hover{color:var(--au)}#opts button[aria-pressed=true]{color:var(--au)}#opts button:disabled{opacity:.4;cursor:default}
#legend{margin-top:24px;padding-top:24px;border-top:1px solid var(--rule);font-size:var(--t5);line-height:24px}#legend #lg:not([hidden]),#legend #lg-reg:not([hidden]),#legend .sym{display:grid;grid-template-columns:1fr 1fr;gap:4px 24px}#lg[hidden],#lg-reg[hidden]{display:none!important}#legend .sym{margin-top:24px}#legend span span{align-items:center;gap:8px}#legend span:not(#lg,#lg-reg,.sym){display:flex}body.wide #legend #lg .near,body:not(.wide) #legend #lg .far{display:none}
:is(#legend,#lg-reg) i{flex:none;width:12px;height:12px}:is(#legend,#lg-reg) .fire{background:rgb(184,58,44) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath fill='%23344058' d='M4 1h5l1.4 3 1 1V9l-3 2H5L4 8.4 2 8l.6-4z'/%3E%3C/svg%3E") center/100% 100%}:is(#legend,#lg-reg) .hatch{background:repeating-linear-gradient(135deg,rgba(247,239,220,.75) 0 2px,transparent 2px 5px)}#legend .he{height:2px;background:#eec468}:is(#legend,#lg-reg) i.two{width:24px}:is(#legend,#lg-reg) i.big{border-radius:50%;background:rgba(190,60,46,.7)}:is(#legend,#lg-reg) i.own{border:1px solid var(--au)}#legend :is(canvas,b){flex:none;width:18px;height:18px;margin:0 -3px}#legend i{margin:0}

/* 小卡里的内容 */
#c-type{color:var(--mute)}#v-g,#n-kind{font-size:var(--t5)}#v-s{margin-top:4px;color:var(--mute)}:is(#v-x,#n-x,#c-about .x,#mcard p,#p-body .x){font:500 var(--t4)/28px var(--read);margin-top:12px}#n-top{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:0 24px;align-items:start;margin-top:0}#n-top>div:nth-child(2){order:-1}#n-top figure{margin:8px 0 0}#n-top :is(#n-flag,#n-arms){width:88px;margin:0}#n-top img{max-width:88px!important;max-height:72px!important}#n-flag i{height:56px}#n-top figcaption{font-size:12px;line-height:16px;margin-top:8px;color:var(--mute)}#n-o,#n-f{line-height:24px}#n-o{color:var(--mute)}#c-list{margin-left:0;padding:0}#city>header{row-gap:0}#c-type{order:-1}#city>header #c-close{order:-1}#city>header #c-name{color:var(--ivory);flex:0 0 100%;margin:4px 0 0}#c-about .then{margin-top:12px;font-size:var(--t4)}#c-about .then span:first-child{color:var(--mute)}:is(#n-dl,#c-about dl){font-size:var(--t4);line-height:24px;margin-top:16px}#c-about dl{gap:0}#c-about dt{padding-right:24px!important}#n-dl{gap:0}#n-dl dt{padding-right:24px!important}:is(#n-dl,#c-about dl)>*{padding:8px 0}:is(#n-dl,#c-about) dt{color:var(--mute)}#c-list li,#n-ev li{padding:8px 0;font-size:var(--t4);line-height:24px}#c-list{margin-top:16px}#c-list i{width:12px;height:12px}#c-list li:has(>button:only-child){justify-content:flex-start;border:0;padding:4px 0 0}#c-list li>button:only-child{height:32px;margin:0;padding:0;border:0;text-decoration:none;font-size:var(--t4)}
.folk{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 24px}#c-about .folk,#n-more .folk{display:flex;flex-wrap:wrap;gap:0 24px;margin:0;font-size:var(--t4);line-height:32px}#c-about .folk{margin-top:4px}#c-about .folk:not(.folk~.folk){margin-top:16px}#c-about .then+.folk:not(.folk~.folk){margin-top:4px}.folk>span:first-child{color:var(--mute)!important}.folk button{padding:0;font-size:var(--t4);line-height:32px;text-decoration:none!important;color:var(--ivory)}.folk button:hover{background:none!important;color:var(--au)}
#c-about .then button{text-decoration:none!important;color:var(--ivory);font-size:var(--t4);line-height:32px}#c-about .then button:hover{color:var(--au)}
:is(#c-list button,#n-dl button,#n-ev button){color:var(--ivory);text-decoration:underline;text-decoration-color:rgba(247,239,220,.35);text-underline-offset:4px}:is(#c-list button,#n-dl button,#n-ev button):hover{color:var(--au)}#c-about .tale{margin:0 24px 0 0}#n-flag i{border:0;outline:0}:is(#mcard .foes i,#mcard .keys i,#mcard li>i){border:0}#nation button:hover{background:none}

#mcard .plan{height:auto;max-height:168px;object-fit:cover;margin-top:8px}
/* 地图设置、远行、人物、足迹 */
#mapbox{padding:0 32px 32px}#mapbox>header{margin:0 -32px}#mapbox h3{margin-top:24px;font-size:var(--t5);font-weight:500;line-height:24px;color:var(--mute)}#mapbox .seg{margin-top:0}#mapbox .know{margin-top:16px;border-top:1px solid var(--rule)}
#voybox{display:flex;flex-direction:column}#voybox[hidden]{display:none}#voybox .seg{padding:0 32px 16px}#voybox .seg i{border:0}#voybox ol,#voybox ul{margin-left:0}#voybox li{margin:0 32px}#voybox .age{padding-left:0;padding-right:0;margin:0 32px}#voybox li button{padding-left:0;padding-right:0;border-top-color:var(--rule)}#voybox .age{color:var(--mute)}#voybox .age::after{display:none!important}#voybox li :is(.p,.mini),#voybox li .p.none{border:0;padding:0;background:#16233d}#voybox li button:hover{background:none}#voybox li button:hover strong{color:var(--au)}#voybox li strong{font-size:var(--t3)}
#topic header button{border:0}#p-map{margin-left:0!important}#p-body{padding:8px 32px 40px}#p-body .part{border-left:0;padding-left:0}#p-body .part.on h4{color:var(--au)}.faces i{border:0;background:#16233d;color:var(--ivory)}.faces button:hover{background:none!important}.faces button:hover strong,.faces [aria-current] strong{color:var(--au)}
#who{padding:24px 32px 16px;overflow:hidden}#who header{padding:0 0 16px;gap:16px}#who .pic{border:0;padding:0;background:#16233d}#who .kd{border-left:0;padding-left:0}#who .shut{right:0;top:0}#who .way{border-top-color:var(--rule)}#who .way,#who .same{padding-left:0;padding-right:8px}#who .way button{padding:3px 0}#who .way .x{line-height:20px}
.way i{font-size:12px!important;border-color:rgba(247,239,220,.5);background:var(--ink);color:var(--ivory)}.way .on i{background:#e9e2d0;border-color:#e9e2d0;color:#121c32}.way .now i{background:var(--au);border-color:var(--au);color:#121c32}.way .now strong{color:var(--au)}:is(#who .way,#vy-way) .now button{background:none}.way li+li::before{display:none}.way button:hover strong{color:var(--au)}

/* ---------- 全屏的几框：年表、出处、放映、文字、选曲靠右满高，名录铺满 ---------- */
${DLG}{position:fixed;inset:0 0 0 auto;margin:0;width:min(var(--w2),100vw);height:100vh;max-width:none;max-height:none;padding:0;overflow:hidden;background:var(--ink)!important;color:var(--ivory);border:0;border-left:1px solid var(--rule)}${DLG}[open]{display:flex;flex-direction:column;animation:in-r .2s cubic-bezier(.3,0,.2,1)}${DLG}::backdrop{background:rgba(6,10,20,.36)}:is(#texts,#songs)::backdrop{background:none}
.sk-body{flex:1 1 auto;min-height:0;overflow:auto;padding:8px 32px 16px}:is(#setup,#texts) .row{margin-top:8px;align-items:start;font-size:var(--t4)}:root:not(.hz) :is(#setup,#texts) .row{grid-template-columns:96px minmax(0,1fr)}:is(#setup,#texts) .row>span{color:var(--mute);font-size:var(--t5);line-height:40px}:is(#setup,#texts)>.end{flex:none;margin:0 32px;padding:16px 0 24px;border-top:1px solid var(--rule);gap:24px}#texts .end{justify-content:flex-end}#length{font-size:var(--t5);color:var(--mute)}
#src-l{flex:1 1 auto;min-height:0;overflow:auto;padding:0 32px 32px}#srcs h3{color:var(--ivory)}:is(#srcs,.note) a{color:var(--ivory);text-decoration:underline;text-decoration-color:rgba(247,239,220,.4);text-underline-offset:4px}:is(#srcs,.note) a:hover{color:var(--au)}#srcs .bk{color:var(--mute)}
#c-reg{flex-basis:100%;margin-top:8px}.sk-roll{flex:1 1 auto;min-height:0;overflow:auto;padding:0 32px 8px;scroll-padding:16px;border-top:1px solid var(--rule)}
#list button{grid-template-columns:120px minmax(0,1fr);gap:0 24px;padding:16px 0;border-bottom:1px solid var(--rule)}#list button:hover,#list button[aria-current]{background:none}#list span{grid-row:1/span 2;line-height:24px;color:var(--mute)}#list em{display:block;font-style:normal}#list .d{font-size:var(--t5);color:var(--ivory)}#list .d b{font:800 var(--t3)/24px var(--display);font-variant-numeric:tabular-nums;margin-right:1px}#list .again b{font-size:var(--t5);font-weight:500}#list .again{color:var(--mute)}#list .r{font-size:var(--t5)}#list strong{font:800 var(--t3)/24px var(--display)}#list p{font-size:var(--t4);line-height:28px;margin-top:4px}#list button:hover strong,#list button[aria-current] :is(strong,.d,.d b){color:var(--au)}
#chron .note{padding:16px 0 24px}
/* 选曲：播放条在最上，三样设置收成一行，点哪样展开哪样，曲目从面板的三分之一处开始 */
#g-opt{display:flex;gap:0 24px;margin-top:8px}#g-opt button{height:40px;padding:0;font-size:var(--t5);line-height:40px;color:var(--mute)}#g-opt button:hover{color:var(--ivory)}#g-opt button::after{content:"";display:inline-block;width:6px;height:6px;margin:0 0 3px 8px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg);transition:transform var(--quick)}#g-opt button[aria-expanded=true]{color:var(--ivory)}#g-opt button[aria-expanded=true]::after{transform:translateY(3px) rotate(225deg)}#songs>.row:not(.open){display:none!important}#songs>.row.open{display:block!important;padding-bottom:4px}#songs>.row>span{display:none}#songs .seg button:disabled{opacity:1;color:var(--dim)}#songs #g-note{margin-top:4px;font-size:var(--t5);line-height:24px;color:var(--mute)}#songs #g-cat{margin-top:8px;margin-bottom:0}
#songs>:not(header,#g-list){margin-left:32px;margin-right:32px}#songs>#g-list{margin:0;padding:0 32px 16px;border-top-color:var(--rule)}#g-now{border-top:0;margin-top:0!important}#songs input::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,var(--au) var(--at,0%),rgba(247,239,220,.24) var(--at,0%))}#songs input::-webkit-slider-thumb{border-radius:50%;transform:none;background:var(--ivory)}#g-list li{border-top-color:var(--rule)}#g-list li[aria-current]{background:none}#g-list li[aria-current] strong{color:var(--au)}#g-list .m{border-left:0}#songs button:hover{background:none}#songs .row{margin-top:0;grid-template-columns:96px minmax(0,1fr);align-items:start}#songs .row>span{color:var(--mute);line-height:40px}#songs .row .seg button,#g-cat button{padding:0!important;font-size:var(--t4)}
#g-name{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;text-wrap:balance}
/* 名录 */
#wars{width:100vw;border-left:0}#w-cols{display:block;flex:1 1 auto;min-height:0;overflow:auto;padding:0 32px 32px}#w-cols h3{margin:32px 0 16px;font:800 var(--t3)/24px var(--display);color:var(--mute)}#w-cols section:first-child h3{margin-top:8px}
#w-list,#i-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(256px,1fr));gap:24px}#s-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(208px,1fr));gap:24px}#w-cols button{border:0;padding:0}#w-cols button:hover{background:none}#w-cols button:hover strong{color:var(--au)}
#w-list button{display:grid;grid-template-columns:120px minmax(0,1fr);grid-template-rows:1fr auto auto 1fr;gap:0 16px;height:100%}#w-list .th{grid-row:1/-1}#w-list strong{grid-row:2;font:800 var(--t4)/24px var(--display);text-wrap:balance}#w-list button>span:last-child{grid-row:3;text-align:left;font-size:var(--t5);line-height:24px;color:var(--mute)}
.th{position:relative;display:block;aspect-ratio:16/10;overflow:hidden;background:#16233d}.th canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .25s}.th canvas.in{opacity:1}
#s-list button{display:flex;flex-direction:column;align-items:stretch;gap:0;text-align:left}#s-list .th{aspect-ratio:3/2;margin-bottom:8px}#s-list strong{font:800 var(--t4)/24px var(--display);text-wrap:balance}#s-list strong em{display:block;font:500 var(--t5)/24px var(--body);color:var(--mute)}#s-list .tt{color:inherit;font:inherit}#s-list button>span:last-child{text-align:left;font-size:var(--t5);color:var(--mute);line-height:24px}

/* ---------- 战场、风物、漫游、航程：与主画面同一布局，题名在左上，说明在左下，工具在右上 ---------- */
:is(#b-title,#vy-title,#s-place,#vw-place){left:var(--edge);top:var(--edge);text-shadow:none!important}#battle{--bn:40px}:is(#b-name,#s-place,#vw-place,#vy-name){font-size:var(--t1)!important;line-height:1!important;letter-spacing:.12em;text-shadow:none!important;color:var(--au)!important;${HALO(2)}}:is(#b-date,#vy-sub){font-size:var(--t5);line-height:1;letter-spacing:.16em;margin:2px 12px 0 0;text-shadow:none;color:var(--ivory);${HALO(2)}}
:is(#battle,#story,#view,#vy)::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none}
${LEAFS}{left:var(--edge)!important;right:auto!important;top:auto!important;bottom:calc(var(--foot,96px) + 8px)!important;width:416px!important;height:auto!important;max-height:none!important;display:block!important;padding:0!important;border:0;background:none!important}${PG}{background:none!important;border:0!important}${LEAFS} ${PG}{writing-mode:horizontal-tb!important;width:auto!important;height:auto!important;min-height:0;padding:0!important;overflow:visible!important}${SPINE}{border:0!important}${SPINE} svg{display:none}#b-spine,#s-spine,#vw-spine{display:none!important}
:is(#b-t,#s-t,#vw-t,#vy-all .t){background:none!important;border:0!important}:is(#b-r,#s-r,#vw-r){font-size:var(--t5)!important;line-height:24px!important;letter-spacing:.04em;color:var(--ivory)!important}:is(#b-t,#s-t,#vw-t){margin:0!important;padding:0!important;font:900 var(--t1)/1.2 var(--display)!important;letter-spacing:.04em}:is(#b-x,#s-x,#vw-x){margin-top:8px;font:500 var(--t4)/28px var(--read)!important;letter-spacing:.02em}${LEAFS}{${HALO(1.6)}}
:is(#b-bar,#s-bar,#vw-bar,#vy-bar){background:none!important;gap:0 32px;padding:16px var(--edge)!important;align-items:center;min-height:72px;text-shadow:none}#vy::before{display:none}:is(#b-keys,#s-keys,#vw-keys,#vy-keys){margin-left:-11px}
${STRIP}{display:flex;gap:0 24px;border:0;background:none}:is(${STRIP},#vw-bar) button:not(#vw-prev,#vw-next){height:40px;border:0!important;background:none!important;padding:0;font-size:var(--t4);line-height:40px;color:var(--ivory)!important;white-space:nowrap}:is(${STRIP},#vw-bar) button:hover,${STRIP} button[aria-pressed=true]{color:var(--au)!important}${STRIP} button[aria-pressed=false]{color:var(--mute)!important}
#s-cap{font-size:var(--t5);line-height:24px;text-shadow:none;color:var(--mute);${HALO(1.6)}}#s-cap #s-q{font-size:var(--t4)}#vw-bar :is(button,#vw-tip){text-shadow:none;${HALO(1.6)}}
/* 战场的工具在右上，兵力在其下，小图在右下 */
#b-tools{z-index:2;left:auto!important;right:var(--edge);top:24px!important;max-width:none!important;flex-wrap:nowrap;gap:32px}#b-tools .grp{gap:24px;padding:0;border:0;background:none}#b-tools button{height:40px;padding:0!important;font-size:var(--t4);line-height:40px;color:var(--ivory);${HALO(1.6)}}#b-tools button:hover,#b-tools button[aria-pressed=true]{color:var(--au);background:none}
#b-info{top:72px;right:0;width:368px;max-height:calc(100cqh - var(--foot,96px) - 72px - 208px);padding:16px 32px 24px 64px;font-size:var(--t5);line-height:24px;isolation:isolate;${HALO(1.6)}}#b-info::before{content:"";position:absolute;inset:-72px 0 -40px;z-index:-1;background:linear-gradient(to left,rgba(9,15,29,.86),rgba(9,15,29,.72) 56%,rgba(9,15,29,.34) 80%,transparent);mask:linear-gradient(to bottom,#000 80%,transparent);pointer-events:none}#b-unit{background:rgba(12,20,36,.94);border:0;padding:16px;font-size:var(--t5);line-height:24px}#b-key em{font-style:normal;margin-left:8px;color:var(--mute);font-variant-numeric:tabular-nums}#b-key em:empty{display:none}#b-sum{color:var(--ivory)}#b-force{margin-top:8px;padding-top:8px;border-top-color:var(--rule)}#b-force li{font-size:var(--t5);line-height:24px;grid-template-columns:112px 1fr 64px;gap:8px}#b-force i{height:2px;background:none}#b-force li:hover{background:none}#b-force li:hover>span:first-child{color:var(--au)}#b-key{margin-top:8px;gap:0 24px}#b-key i{width:12px;height:12px}
#b-map{left:auto;right:var(--edge);bottom:calc(var(--foot,96px) + 16px);width:224px;height:152px;border:0;padding:0;background:none}
#b-steps{gap:8px}#b-steps button{height:40px;padding:0 4px;font-size:var(--t4);line-height:38px;color:var(--mute);border:0;border-image:none;background:linear-gradient(to right,var(--au) var(--p),rgba(247,239,220,.2) var(--p)) 0 100%/100% 2px no-repeat}#b-steps button[aria-current]{color:var(--ivory)}#b-steps button:hover{color:var(--au)}
/* 航程 */
#vy-side{width:var(--w1);max-height:none!important;bottom:var(--sk-vy,72px);padding:24px 32px 16px;outline:0;overflow:hidden}#vy-side #vy-pic img,#vy-shot{border:0}#vy-num{background:var(--au);border:0;color:#121c32}#vy-card{border:0;outline:0;padding:16px;background:var(--ink)}#vy-ticks i{font-size:12px!important;border-color:rgba(247,239,220,.5);background:var(--ink);color:var(--ivory)}#vy-ticks i.on{background:#e9e2d0;color:#121c32}#vy-ticks i.now{background:var(--au);border-color:var(--au);color:#121c32}#vy-line{background:linear-gradient(rgba(247,239,220,.3),rgba(247,239,220,.3)) 0 40px/100% 1px no-repeat}#vy-fill{top:39px;height:2px;background:var(--au)}#vy-head{filter:none}#vy-yr{font-size:var(--t1);line-height:40px}#vy-mo{color:var(--mute)}
#vy-all{right:0;top:0;width:var(--w1);height:auto;bottom:auto;max-height:calc(100cqh - var(--bar));padding:24px 32px;display:block;border:0;border-left:1px solid var(--rule);background:var(--ink)!important;overflow:auto}#vy-all[hidden]{display:none}#vy-all :is(.page,.spine){writing-mode:horizontal-tb!important;width:auto!important;height:auto!important;padding:0!important}#vy-all .spine{display:flex;gap:24px;margin-top:16px;padding-top:8px!important;border-top:1px solid var(--rule)!important}#vy-all .page{background:none;border:0;min-width:0}#vy-all .r{font-size:var(--t5);line-height:24px;color:var(--mute)}#vy-all .t{display:block;margin:8px 0;padding:0;font:900 var(--t2)/40px var(--display)}#vy-all .l{height:auto;border-top:1px solid var(--rule)}#vy-all .l button{display:block;writing-mode:horizontal-tb;width:100%;height:auto;padding:12px 0;line-height:24px;text-align:left;border:0;border-bottom:1px solid var(--rule)}#vy-all .l strong{font-size:var(--t4)}#vy-all .l i{width:12px;height:12px;margin:0 12px 0 0;border:0;vertical-align:-1px}#vy-all .l span,:root.hz #vy-all .l span{display:block;margin:0 0 0 24px;font-size:var(--t5);color:var(--mute)}#vy-all .l button:hover strong{color:var(--au)}#vy-all .spine{line-height:40px;justify-content:flex-start}#vy-all .spine svg,#vy-all .spine p:empty{display:none}#vy-all .spine button{writing-mode:horizontal-tb;height:40px;padding:0;border:0!important;background:none!important;font-size:var(--t4);line-height:40px;color:var(--ivory)!important}#vy-all .spine button:hover,#vy-all .spine button[aria-pressed=true]{color:var(--au)!important}#stage:has(#vy-all:not([hidden])) #nav{right:calc(var(--w1) + 32px)}
#vy-way #vy-card{position:static;width:auto;visibility:visible;opacity:1;display:none;background:none;padding:4px 0 12px;box-shadow:none;transform:none!important}#vy-way #vy-card.in{display:block}#vy-way #vy-hd{display:none}#vy-way #vy-shot{aspect-ratio:16/9}#vy-way :is(#vy-cap,#vy-txt){padding-left:0;padding-right:0}#vy-way #vy-cap{font-size:var(--t5);line-height:20px;color:var(--mute);padding-top:8px}#vy-way #vy-txt{font-size:var(--t4);line-height:26px;padding-top:8px}
#vy-side.run{bottom:auto;max-height:calc(100cqh - var(--sk-vy,72px))!important;border-bottom:1px solid var(--rule)}#vy-all .l>:last-child,#vy-all .l>:last-child button{border-bottom:0}#vy-all .spine .n{letter-spacing:0;font-size:var(--t5);color:var(--mute)}#vy-pic{margin:0}#vy-pic img{height:128px}#vy-pic figcaption{font-size:var(--t5);line-height:20px;margin-top:8px;color:var(--mute)}#vy-x{flex:none;max-height:none;overflow:visible;padding:12px 0 8px;font-size:var(--t4);line-height:26px}#vy-dl{padding:4px 0 12px;font-size:var(--t5);line-height:24px;gap:0 16px}#vy-dl>*{align-self:baseline;line-height:24px}#vy-dl dt{color:var(--mute)}#vy-dl dt .ic{display:none}#vy-way{padding:4px 0}#vy-way button{padding:4px 0}
:root:not(.hz) :is(#b-date,#vy-sub){text-orientation:upright;letter-spacing:.06em}
#quit,#vw-auto{border:0!important}#quit{background:var(--ink)}#cover span{border:0;padding:0}#sk-step{display:none}
body.show #page>*{zoom:var(--sh,1)}body.show #leaf{width:min(560px,calc(100cqw - 64px))}

/* ---------- 英文、韩文、日文 ---------- */
:root.hz #title{max-width:min(420px,32cqw)}:root.hz #title h1{font-size:32px;line-height:1.1;font-weight:700}:root.hz #title p{margin:8px 0 0;line-height:20px}
:root.hz :is(#e-t,#b-t,#s-t,#vw-t){font-size:32px!important;line-height:1.15!important}:root[data-lang=en] :is(#e-t,#ch-name,#b-t,#s-t,#vw-t){font-weight:700!important}:root.hz :is(#e-x,#b-x,#s-x,#vw-x){line-height:24px!important;text-align:left}:root.hz #ch-name{font-size:56px}:root.hz #chap.long #ch-name{font-size:min(56px,4.2vw,8vh)}
:root.hz #gz{white-space:normal;letter-spacing:0;line-height:16px;width:112px}:root.hz #list button{grid-template-columns:136px minmax(0,1fr)}:root.hz #list p,:root.hz :is(#v-x,#n-x,#c-about .x,#mcard p,#p-body .x){line-height:24px}:root.hz #tick{grid-template-columns:auto minmax(0,1fr)}:root.hz #t-g{grid-column:2;grid-row:2}:root.hz #t-h{white-space:normal}
:root.hz :is(#songs,#setup,#texts) .row{grid-template-columns:128px minmax(0,1fr)}:root.hz #row{right:calc(100% + 12px);width:96px}
:is(:root.hz,:root[data-lang=ja]) #b-steps button{white-space:normal;text-wrap:balance;font-size:var(--t5);line-height:16px;height:48px}:root.hz :is(#b-name,#s-place,#vw-place,#vy-name){font-size:32px!important;line-height:1.1!important;letter-spacing:0}:root.hz :is(#b-title,#s-place,#vw-place,#vy-title){writing-mode:horizontal-tb;max-width:min(420px,32cqw)}:root.hz :is(#b-date,#vy-sub){margin:8px 0 0}

/* ---------- 窄屏：一千二百以下，面板收窄，字不变小 ---------- */
@container (max-width:1199px) and (min-width:760px){#leaf,${LEAFS}{width:360px!important}#bar{gap:0 96px;grid-template-columns:104px minmax(0,1fr)}#nav .main{gap:24px}#stage>*{--w1:384px;--w2:480px}#hint>span{display:none}#b-info{width:312px;padding-left:40px}#b-info:not(.open) #b-force{display:none}#b-key{cursor:pointer}#b-steps button{font-size:var(--t5)}#b-tools{gap:24px}#b-tools .grp{gap:16px}}
@container (max-height:680px) and (min-width:760px){#stage>*{--t1:32px}#menu{padding-top:16px}#s-pic{display:none}}
/* 横拿的手机：说明只留题名一栏，面板占右边一半 */
@container (max-height:480px) and (min-width:760px){#stage>*{--t1:26px;--edge:16px;--w1:min(400px,52cqw);--w2:min(480px,60cqw)}:is(#title,#b-title,#vy-title,#s-place,#vw-place){writing-mode:horizontal-tb!important;top:16px!important;max-width:44cqw}:is(#b-name,#s-place,#vw-place,#vy-name){font-size:26px!important;letter-spacing:.06em}#title p{display:none}:root:not(.hz) :is(#b-date,#vy-sub){text-orientation:mixed;margin-top:8px}#nav{top:8px;right:16px}#leaf{width:360px!important}#page{margin-top:0}#e-x{line-height:24px;font-size:var(--t5)}#leaf:not(.open) #e-x{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}#leaf:not(.open) #tick{display:none}#leaf.open{display:flex;flex-direction:column;max-height:calc(100cqh - var(--bar) - 16px)}#leaf.open #cap{flex:none}#leaf.open #page{flex:0 1 auto;min-height:72px;overflow:auto}#leaf.open #aside{flex:0 1 auto;min-height:40px;overflow:auto}#title{transition:opacity var(--quick)}#stage:has(#leaf.open) #title{opacity:0}#bar{padding:32px 16px 4px}#keys{margin-bottom:0}#yr{line-height:26px}#gz{display:none}${HEADED}>header,${CARD}:not(#vy-card)>header{padding-top:8px!important}#menu{padding:8px 24px}#opts>.sub{padding-top:32px}${LEAFS}{max-height:calc(100cqh - 120px)!important;overflow:auto!important}#b-map{width:112px;height:76px}#b-info{display:none}}
@media (max-height:480px){${DLG}{--edge:16px}${DLG}>header{padding-top:8px!important}}

/* ---------- 手机竖拿：面板与小卡一律从底下升起 ---------- */
@container (max-width:759px){
  #stage>*{--edge:16px;--t1:28px}
  #title,:root.hz #title{writing-mode:horizontal-tb;max-width:calc(100% - 80px);top:16px}#title h1,:root.hz #title h1{font-size:24px;line-height:32px;letter-spacing:.06em}#title p,:root.hz #title p{margin:0;line-height:20px;letter-spacing:.1em}
  #nav{top:12px;right:16px;height:44px}#nav::before{display:none}#nav #more{width:44px;height:44px;margin-right:-11px}#nav .main{position:fixed;left:16px;right:16px;top:72px;margin:0;gap:0;justify-content:space-between}#nav .main button{height:44px;line-height:44px;${HALO(2)}}
  #stage:has(:is(#event,#city,#nation,#mcard,#mapbox,#who,#voybox,#topic):not([hidden])) #nav{right:16px}#stage:has(:is(#event,#city,#nation,#mcard,#mapbox,#who,#voybox,#topic):not([hidden])) #nav .main{display:none}
  #leaf{left:16px;right:16px;width:auto!important;bottom:calc(var(--bar) + 4px)}#e-x{text-align:left;line-height:26px}#leaf:not(.open) #e-x{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}#leaf.open{display:flex;flex-direction:column;max-height:min(56cqh,calc(100cqh - var(--bar) - 88px))}#leaf.open #cap{flex:none}#leaf.open #page{flex:0 1 auto;min-height:84px;overflow:auto}#leaf.open #aside{flex:0 1 auto;min-height:44px;overflow:auto}#aside{display:block;margin-top:0;white-space:nowrap;overflow:auto hidden;scrollbar-width:none}#aside::-webkit-scrollbar{display:none}#aside>button:not(#tick){height:44px;margin-right:24px;vertical-align:top}#leaf:not(.open) #tick{width:100%}#tick{white-space:normal}#e-v{right:0;opacity:1!important}
  body:not(.awake) #aside:not(:has(#watch:not([hidden])))>button:not(#tick){display:none}
  #now-l{display:none!important}#bar:not(:has(#now>#lg-reg:not([hidden]),#hint:not([hidden]))){padding-top:8px!important}
  #bar{grid-template-columns:minmax(0,1fr);gap:4px;padding:32px 16px 8px}#track{order:-1}#head{height:44px;flex-direction:row;align-items:center}#when{display:flex;align-items:baseline;gap:8px}#yr{line-height:32px}#gz,:root.hz #gz{margin:0;width:auto;white-space:nowrap}${KEYS} button{width:44px!important;height:44px!important}#keys{margin:0 -13px 0 0}body:not(.awake) :is(#prev,#next){opacity:.7!important}
  #now{gap:12px;bottom:calc(100% + 4px)}:is(#now-l,#now>#lg-reg:not([hidden])){gap:0 16px}#now:has(#hint:not([hidden])) #now-l{display:none}#hint{max-width:100%;flex:1}
  #row{display:none}
  #chap{left:16px}#ch-name,:root.hz #ch-name{font-size:48px}#chap.long{max-width:calc(100% - 32px)}#chap.long #ch-name,:root.hz #chap.long #ch-name{font-size:32px;letter-spacing:.06em}:root[data-lang=en] #chap.long #ch-name{font-size:28px;letter-spacing:0}
  ${SHEET},${CARD}:not(#vy-card){left:0;right:0!important;top:auto;bottom:0;width:100%!important;max-height:62%!important;border-left:0;border-bottom:0;border-top:1px solid var(--rule);z-index:7;animation-name:in-b}@keyframes in-b{from{opacity:0;transform:translateY(16px)}}:is(#voybox,#topic){height:66%;max-height:66%!important}
  ${CARD}:not(#vy-card){padding:0 16px 16px}${HEADED}>header,${CARD}:not(#vy-card)>header{padding:12px 16px 4px!important}${CARD}:not(#vy-card)>header{margin:0 -16px;min-height:56px}${SHUT}{width:44px;height:44px;margin-right:-14px}
  #menu{padding:16px}#opts>.sub{padding-top:32px}#opts .sub button{min-height:44px;padding:10px 0}#stage:has(#menu:not([hidden])) #nav{z-index:8;top:calc(100cqh - var(--menuh,62cqh) + 8px)}
  #mapbox{padding:0 16px 24px}#mapbox>header{margin:0 -16px}#voybox .seg{padding-left:16px;padding-right:16px}#voybox :is(li,.age){margin:0 16px!important}#p-body{padding:0 16px 32px}#who{padding:16px}body.who :is(#leaf,#title){visibility:hidden}
  ${SEG},${LINK}{height:44px;line-height:44px}
  :is(#b-title,#vy-title,#s-place,#vw-place),:root.hz :is(#b-title,#vy-title,#s-place,#vw-place){writing-mode:horizontal-tb;left:16px;top:16px;max-width:calc(100% - 32px)}:is(#b-name,#s-place,#vw-place,#vy-name),:root.hz :is(#b-name,#s-place,#vw-place,#vy-name){font-size:24px!important;line-height:32px!important}:is(#b-date,#vy-sub),:root.hz :is(#b-date,#vy-sub){margin:0;line-height:20px;letter-spacing:.1em}
  ${LEAFS}{left:16px!important;right:16px!important;width:auto!important}${LEAFS} ${PG}{max-height:26cqh;overflow:auto!important}:is(#b-t,#s-t,#vw-t){font-size:26px!important}:is(#b-x,#s-x,#vw-x){margin-top:4px;line-height:26px!important}
  :is(#b-bar,#s-bar,#vw-bar,#vy-bar){padding:8px 16px!important;gap:0 16px;flex-wrap:wrap}#sk-step{display:block;order:-2;flex:0 0 100%;font:800 var(--t4)/24px var(--display)}#b-steps{order:-1;flex:0 0 100%;gap:4px}#b-steps button{position:relative;height:16px!important;padding:0;font-size:0!important}#b-steps button::after{content:"";position:absolute;inset:-14px 0}#b-opts{margin-left:auto}${STRIP}{min-width:0;gap:0 16px;flex-wrap:wrap}${STRIP} button{height:44px!important;line-height:44px!important}
  #b-tools{left:0!important;right:0;top:72px!important;padding:0 16px;gap:24px;overflow-x:auto;scrollbar-width:none}#b-tools::-webkit-scrollbar{display:none}#b-tools .grp{gap:24px;flex:none}#b-tools button{height:40px;line-height:40px;font-size:var(--t5)}
  #vy-side{display:none!important}#vy-card{bottom:calc(var(--sk-vy,150px) + 8px)}#vy-yr{font-size:26px;line-height:32px}#vy-all{left:0;right:0;top:auto;bottom:var(--bar);width:100%!important;max-height:44cqh;padding:16px;border-left:0;border-top:1px solid var(--rule)}
}
@media (max-width:759px){
  ${DLG}{--edge:16px;width:100vw;border-left:0}${DLG}>header{padding:12px 16px 4px!important}.sk-body,.sk-roll,#src-l,#w-cols{padding-left:16px;padding-right:16px}:is(#setup,#texts)>.end{margin:0 16px;padding:8px 0 16px;flex-wrap:wrap}:root:not(.hz) :is(#setup,#texts,#songs) .row{grid-template-columns:72px minmax(0,1fr)}:root.hz :is(#setup,#texts,#songs) .row{grid-template-columns:96px minmax(0,1fr)}
  #c-reg{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none!important;gap:0 24px;margin:0 -16px;padding:0 16px;width:calc(100% + 32px);flex-basis:calc(100% + 32px)}#c-reg::-webkit-scrollbar{display:none}#c-reg button{flex:none;white-space:nowrap}
  #list button,:root.hz #list button{grid-template-columns:1fr}#list span{grid-row:auto;display:flex;flex-wrap:wrap;align-items:baseline;gap:0 12px}#list p{grid-column:1}#w-list{grid-template-columns:1fr}#s-list{grid-template-columns:1fr 1fr;gap:16px}
  #songs>:not(header,#g-list){margin-left:16px;margin-right:16px}#songs>#g-list{padding:0 16px 16px}:is(${SEG},${LINK}){min-height:44px}
}
/* 不高的窗口里，选曲的控制部分已占去大半，整框一起滚动，题头留在上面 */
@media (max-height:780px){#songs[open]{display:block;overflow:auto!important}#songs>header{position:sticky;top:0;z-index:2;background:var(--ink)}#songs>#g-list{overflow:visible}}
@media (prefers-reduced-motion:reduce){#stage *,#stage *::before,#stage *::after,dialog,dialog *{transition:none!important}${SHEET},${CARD},${DLG}{animation:none!important}}
/* 右侧地方够，兵力说明都留着 */
@container (min-width:760px) and (min-height:700px){#b-sum,:root.hz #b-sum{display:block}}
/* 收起文字、只留图标的几处 */
@container (min-width:760px) and (max-width:1099px) and (min-height:481px){#b-tools .grp~.grp button:not(#b-pace) .ic{display:block}}@container (max-width:1399px){:root.hz #b-tools .grp~.grp button:not(#b-pace) .ic{display:block}}@container (max-width:759px) or (max-height:480px){#b-tools .grp button .tx{display:inline!important}#b-tools #b-pace::after{display:none!important}}
@container ((min-width:760px) and (max-width:999px)) or (max-height:480px){#vy-opts button:not(#vy-pace) .ic{display:block}}@container (min-width:760px) and (max-width:1179px){:root.hz #vy-opts button:not(#vy-pace) .ic{display:block}}
`;
/* 1440 宽以内照原样；再宽，尺寸随画面放大（--u 由 app.js 按窗口大小给出）。三像素以下的线与边不放大，容器查询里的界限不动 */
const grown = css.replace(/@(?:container|media|supports)[^{]*\{|url\((?:"[^"]*"|[^)]*)\)|(-?)(\d*\.?\d+)px/g, (t, s, n) => n === undefined || +n < 4 ? t : `calc(${s || ''}${n}px*var(--u))`);
document.head.append(Object.assign(document.createElement('style'), { id: 'skin', textContent: grown }));

/* ---------- 结构上的小改 ---------- */
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
/* 选曲的三样设置收成一行 */
{ const rows = [...$('songs').querySelectorAll(':scope>.row')], bar = el('div'), note = $('g-note'); bar.id = 'g-opt'; const bs = rows.map((r, i) => { const b = el('button', '', r.firstElementChild.textContent); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.onclick = () => rows.forEach((q, k) => { const v = k === i && !q.classList.contains('open'); q.classList.toggle('open', v); bs[k].setAttribute('aria-expanded', v); }); return b; }); bar.append(...bs); rows[0]?.before(note, bar); }
/* 窄一些的窗口，兵力先只写各方合计，点开再列各部 */
$('b-key').addEventListener('click', () => $('b-info').classList.toggle('open'));
{ const h = $('voybox')?.querySelector('header'); h?.lastElementChild.classList.add('sk-shut'); }
/* 放映、语言文字两框原无题头，补一个，右上角同样有关闭；内容另装一层，滚动时题头不动 */
for (const id of ['setup', 'texts']) { const d = $(id), h = d.querySelector('h2'), t = el('header'), x = el('button', 'sk-x', '关闭'), b = el('div', 'sk-body'), end = d.querySelector('.end'); b.append(...[...d.childNodes].filter(n => n !== h && n !== end)); x.type = 'button'; x.onclick = () => d.close(); t.append(h, x); d.append(t, b, end); } // 末行的按钮不随内容滚走
/* 手机上战场分段只写当前一段的标题，照录按钮上已经译好的字 */
{ const s = $('b-steps'), e = el('div'); e.id = 'sk-step'; e.dataset.raw = ''; e.setAttribute('aria-hidden', 'true'); s.before(e); new MutationObserver(() => { const t = s.querySelector('[aria-current]')?.textContent || ''; if (e.textContent !== t) e.textContent = t; }).observe(s, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-current'] }); }
{ const b = $('vy-bar'); if (b) new ResizeObserver(() => requestAnimationFrame(() => { if (b.offsetHeight) $('vy').style.setProperty('--sk-vy', b.offsetHeight + 'px'); })).observe(b); } // 手机上说明卡停在航程底栏之上
/* --foot 是底栏的高，--lh 是说明的高 */
for (const [i, b, l] of [['battle', 'b-bar', 'b-leaf'], ['story', 's-bar', 's-leaf'], ['view', 'vw-bar', 'vw-leaf'], ['vy', 'vy-bar', '']]) { const s = $(i), bar = $(b), leaf = l && $(l); const fit = () => { if (bar.offsetHeight) { s.style.setProperty('--foot', bar.offsetHeight + 'px'); s.style.setProperty('--lh', (leaf ? leaf.offsetHeight : 0) + 'px'); } }, o = new ResizeObserver(fit); o.observe(bar); if (leaf) o.observe(leaf); s.style.setProperty('--foot', '72px'); s.style.setProperty('--lh', leaf ? '200px' : '0px'); }
{ const m = $('menu'); new ResizeObserver(() => $('stage').style.setProperty('--menuh', m.offsetHeight + 'px')).observe(m); }
/* 题头不动，只让下面的内容滚动；别处仍按对话框的 scrollTop 归零 */
const roll = (box, inner) => Object.defineProperty(box, 'scrollTop', { configurable: true, get: () => inner.scrollTop, set: v => { inner.scrollTop = v; } });
{ const c = $('chron'), r = el('div', 'sk-roll'); r.append($('list'), c.querySelector('.note')); c.append(r); roll(c, r); roll($('srcs'), $('src-l')); }

/* “年月　年号或地点”、“地名　题目”拆成两段；拆时译文已经换好，照录即可 */
const CUT = /^(.*?\S)(?:\s*·\s*|\u3000|\s{2,})(\S.*)$/, raw = e => { e.dataset.raw = ''; return e; };
const years = () => { let last = ''; for (const s of $('list').querySelectorAll('li>button>span')) {
  if (s.firstElementChild) continue; const t = s.textContent, m = CUT.exec(t), a = m ? m[1] : t, y = /1[56]\d\d/.exec(a), d = raw(el('em', 'd')); if (y) d.append(a.slice(0, y.index), el('b', '', y[0]), a.slice(y.index + 4)); else d.append(a); if (y && y[0] === last) d.classList.add('again'); last = y ? y[0] : ''; s.replaceChildren(d); if (m) s.append(' ', raw(el('em', 'r', m[2]))); } };
new MutationObserver(years).observe($('list'), { childList: true });

/* 名录的小图：逐张画成缩略，画完即放掉原图 */
const jobs = []; let busy = false, sheet = null;
const pump = async () => { if (busy) return; busy = true; while (jobs.length) { if (!$('wars').open) await new Promise(r => { const k = setInterval(() => { if ($('wars').open) { clearInterval(k); r(); } }, 400); }); const j = jobs.shift(); try { await j(); } catch { /* 缺图时留素底 */ } await new Promise(r => setTimeout(r, 12)); } busy = false; sheet = null; };
const thumb = (box, w, h, draw) => { const c = el('canvas'); c.width = w; c.height = h; jobs.push(async () => { await draw(c.getContext('2d'), w, h); box.append(c); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('in'))); }); };
const cover = (g, i, iw, ih, w, h, px = .5, py = .5, zoom = 1) => { const k = Math.max(w / iw, h / ih) * zoom, sw = w / k, sh = h / k; g.imageSmoothingQuality = 'high'; g.drawImage(i, (iw - sw) * px, (ih - sh) * py, sw, sh, 0, 0, w, h); };
const paint = src => async (g, w, h) => { // 原画宽达数千像素：能取到文件时交后台解码并缩小，取不到（直接双击打开文件夹里的网页）再走寻常办法
  try { const m = await createImageBitmap(await (await fetch(M.asset(src))).blob(), { resizeHeight: 400, resizeQuality: 'medium' }); cover(g, m, m.width, m.height, w, h); m.close(); return; } catch { /* 走下面 */ }
  const i = new Image(); i.src = M.asset(src); await i.decode(); cover(g, i, i.naturalWidth, i.naturalHeight, w, h); i.src = ''; };
const tileObserver=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){
 tileObserver.unobserve(e.target); e.target.start(); delete e.target.start;
}},{root:$('w-cols'),rootMargin:'160px'});
function album(id, list, each) { const fill = () => [...$(id).children].forEach((li, n) => { const b = li.firstElementChild, q = list()[li.dataset.n ?? n]; if (!q || b.querySelector('.th')) return; const s = b.querySelector('strong'), m = CUT.exec(s.textContent); if (m) s.replaceChildren(raw(el('em', '', m[1])), ' ', raw(el('span', 'tt', m[2]))); const t = el('span', 'th'); t.setAttribute('aria-hidden', 'true'); b.prepend(t); if(id==='w-list') {t.start=()=>{each(t,q);pump();};tileObserver.observe(t);}
 else each(t,q); }); new MutationObserver(fill).observe($(id), { childList: true }); fill(); }
/* 战役小图取自各场演示的一帧，合在一张图里，次序如下；由 _制作/截战役小图.mjs 生成。表里没有的战役，用卡片上的小战图 */
const TH = 'sarhu ningyuan songjin shanhai yangzhou lidingguo yunnan changjiang taiwan penghu baishan breitenfeld lutzen rocroi naseby fourdays hara vienna nagashino pingrang sekigahara lepanto gravelines luliang bozhou yakesa'.split(' '), TW = 300, TT = 188;
let wanliSheet,secondSheet,thirdSheet,fourthSheet;
const frames = () => sheet ||= (async () => { const i = new Image(); i.src = M.asset('art/battles-th.webp'); await i.decode(); return i; })().catch(() => null);
album('w-list', () => M.battle.list, (t, q) => thumb(t, TW, TT, async (g, w, h) => { const j4=["gule","liaoluo","beijing","tongguan45","xinhui","wlbt","jinju","hormuz","mborore","kombi","dunes","saraighat","quebec","poltava"].indexOf(q.id);
 if(j4>=0){const pic=await(fourthSheet||=(async()=>{const r=new Image();r.src=M.asset('art/round4-battles.ec6065936cb77a69.webp');await r.decode();return r;})().catch(()=>null));
 if(pic){g.drawImage(pic,j4*TW,0,TW,TT,0,0,w,h);return;}}
 const j3=["macau","daling","julu","jiaxian","haengju","haldi","batavia","kircholm","marston","curalaba","mbwila"].indexOf(q.id);
 if(j3>=0){const pic=await(thirdSheet||=(async()=>{const r=new Image();r.src=M.asset('art/round3-battles.8c42a26eedb495ff.webp');await r.decode();return r;})().catch(()=>null));
 if(pic){g.drawImage(pic,j3*TW,0,TW,TT,0,0,w,h);return;}}
 const j2=["liaoshen","jiangyin","kasr","tennoji","breda","guara","samugarh"].indexOf(q.id);
 if(j2>=0){const pic=await(secondSheet||=(async()=>{const r=new Image();r.src=M.asset('art/round2-battles.fa5bf6e8cd163636.webp');await r.decode();return r;})().catch(()=>null));
 if(pic){g.drawImage(pic,j2*TW,0,TW,TT,0,0,w,h);return;}}
 const j=['ningxia','pyongyang'].indexOf(q.id);
 if(j>=0){const pic=await(wanliSheet||=(async()=>{const r=new Image();r.src=M.asset('art/wanli-battles.0b92b70d20d838b6.webp');await r.decode();return r;})().catch(()=>null));
 if(pic){g.drawImage(pic,j*TW,0,TW,TT,0,0,w,h);return;}}
 const n = TH.indexOf(q.id), i = n < 0 ? null : await frames(); if (i) g.drawImage(i, n % 6 * TW, Math.floor(n / 6) * TT, TW, TT, 0, 0, w, h); else { const p = M.war.plan(q); cover(g, p, p.width, p.height, w, h); } }));
album('s-list', () => window.STORIES || STORIES, (t, q) => ((i)=>{
  i.alt='';i.loading='lazy';i.decoding='async';i.src=M.asset('art/thumb/'+q.id+'.webp');t.append(i);
})(new Image()));

/* 各处样式里零散的字号一律归到上面的几档：14、16、18、26、40。写成算式的与编号小圆里的不动 */
for (const sh of document.styleSheets) { if (sh.ownerNode?.id === 'skin') continue; const go = l => { for (const r of l) { if (r.cssRules?.length) go(r.cssRules); const f = r.style?.fontSize; if (f && /^[\d.]+px$/.test(f) && !/#cover|#coda|#ch-|\.way i|ticks/.test(r.selectorText || '')) { const v = parseFloat(f); r.style.fontSize = `var(--t${v < 15 ? 5 : v < 17.5 ? 4 : v < 23 ? 3 : v < 32 ? 2 : 1})`; } } }; try { go(sh.cssRules); } catch { /* 读不到的不管 */ } }
dispatchEvent(new Event('resize')); // 样式换过，重排一次
})();

;
/* “阅读”：右上角一枚窄轴，点开展成竖排书卷；图上点开的内容也写进这一卷。尺寸、颜色取 ban.js 的变量。
   接口（ban.js 来用）：M.juan.open(一件内容) 展开并写入，close(立即) 收回窄轴，box() 书卷展开后占的方框，size() 重排。
   一件内容的写法见 ban.js“卡片”一节，正文各块是现成的节点，这里只换排法。
   排法只有一条规矩：先定高，再按字数定栏，每一页都是整栏；放不下先加栏，再收字距、减字号，最后才分页，页数写在卷脚。
   战场、风物、漫游三处的说明用同一种书卷，由同一个 pour 来排。 */
(() => {
'use strict';
const M = window.MJ, $ = M.$, stage = $('stage'), B = document.body, BC = B.classList, R0 = document.documentElement, mk = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, bt = (t, f, c) => { const b = mk('button', c, t); b.type = 'button'; b.onclick = f; return b; };
const ARR = (d, c = '') => `<svg class="${c}" viewBox="0 0 10 10" aria-hidden="true"><path d="${d > 0 ? 'M3 1l4 4-4 4' : 'M7 1L3 5l4 4'}"/></svg>`, hz = () => R0.classList.contains('hz'), on = () => B.dataset.ui === 'scroll', wide = e => e.getBoundingClientRect();
const zhou = bt('', () => M.ka.unfold()), juan = mk('section'); zhou.id = 'zhou'; zhou.hidden = true; zhou.innerHTML = ARR(-1) + '<span class="z"></span><span class="n"></span>'; juan.id = 'juan'; juan.hidden = true; juan.tabIndex = -1; juan.setAttribute('aria-label', '阅读'); stage.append(zhou, juan); let cur = null, key = '', BX = null, moving = null;

/* ---------- 窄轴：写当前史事的题名与年份 ---------- */
function tick() {
  const v = on() && !cur && !moving && !BC.contains('voy'); if (zhou.hidden === v) { zhou.hidden = !v; M.huds?.(); } const q = M.leaf?.(); if (!v || !q) return;
  const Z = M.ban.Z, k = [q.key, Z.w, Z.h, M.lang(), R0.dataset.face].join(); if (k === key) return; key = k; const z = zhou.querySelector('.z'), n = zhou.querySelector('.n'), t = q.h || q.t; z.textContent = t; n.textContent = Z.sj ? q.g : Math.floor(q.d + 1e-6) + '年'; zhou.setAttribute('aria-label', '展开阅读栏'); zhou.title = t;
  requestAnimationFrame(() => { z.style.fontSize = ''; const max = Z.sj ? Z.w - Z.M * 2 - 58 - n.offsetWidth : Z.h - Z.G - Z.R - Z.M - 10 - 74 - n.offsetHeight, len = () => Z.sj ? z.scrollWidth : z.scrollHeight; let fs = parseFloat(getComputedStyle(z).fontSize); while (len() > max && fs > 13) z.style.fontSize = (fs -= 1) + 'px'; if (len() > max) { const s = z.textContent; let i = s.length; while (len() > max && i > 6) z.textContent = s.slice(0, i -= 2).trim() + '…'; } M.huds?.(); });
}
setInterval(tick, 200);

/* ---------- 排版：把一段竖排的文字放进整栏的框里 ----------
   q：{ root 写变量的框, ye 版心, foot 页码放在哪里, h 标题, flag 标题栏底的旗徽, p 末段, col 栏宽, fs 字号, ts 标题字号, room 至多多高, cap 平常多高, min 至少几栏, most 至多几栏, fixed 栏数已定（手机） } */
function pour(q) {
  const { root, ye, h, col, room, cap, most } = q, S = root.style, set = (k, v) => S.setProperty('--' + k, v), f = parseFloat(getComputedStyle(R0).getPropertyValue('--fit')) || 1; ye.querySelector('.kong')?.remove(); ye.style.height = ye.style.marginBottom = ye.style.clipPath = ''; ye.style.transition = 'none'; root.classList.remove('er'); ye.scrollLeft = 0;
  let fs = q.fs, ls = .08, pit = fs * f * (1 + ls), K = 0; const tall = k => { K = k; set('jh', Math.ceil(k * pit + 33) + 'px'); }, need = k => { tall(k); set('jn', 1); return Math.max(1, Math.ceil((ye.scrollWidth - 3) / col)); }, type = () => { set('fs', fs + 'px'); set('ls', ls + 'em'); pit = fs * f * (1 + ls); }, most1 = v => Math.max(8, Math.floor((v - 33) / pit)); set('col', col + 'px'); type();
  /* 标题：一行写得下就占两栏宽；太长先缩字，再折成两行 */
  let ts = q.ts, len = 0; const gap = q.flag ? 56 : 0; if (h) { set('ts', ts + 'px'); tall(200); const g = document.createRange(); g.selectNodeContents(h.firstChild || h); len = wide(g).height * 1.02; const lim = most1(Math.min(room, cap)) * pit - gap; if (len > lim) { const t = Math.max(ts * .74, ts * lim / len); len *= t / ts; ts = t; if (len > lim) { root.classList.add('er'); ts = Math.min(ts, col * .72); len = lim * .8; } set('ts', ts.toFixed(1) + 'px'); } }
  const top = most1(room), base = Math.min(top, most1(cap)), low = Math.min(base, Math.max(12, Math.ceil((len + gap) / pit) + (gap ? 0 : 1), q.low || 0)), full = q.fixed || most; let n = need(base);
  if (n < q.min) { while (K > low && need(K - 1) <= q.min); n = need(K); if (n > q.min) n = need(K + 1); } /* 字少：矮一些 */
  const good = Math.min(full, q.good || 11); if (n > good) { const lim = q.fixed ? top : Math.min(top, Math.round(base * 1.16)); while (K < lim && (n = need(K + 1)) > good); if (n > good && !(n > full)) n = need(base); } /* 字多：先略高一些，收不进来就还照原来的高，改为加栏 */
  if (n > full && n < full * 1.3) { ls = .04; type(); n = need(most1(room)); } if (n > full && n < full * 1.3) { fs -= 1; type(); n = need(most1(room)); } if (n > full) { /* 分页时一页不必太高 */ const k = K; if (!q.fixed && k > most1(cap)) n = need(most1(cap)); }
  /* 末栏不足四字：先试加高一两个字，把它收进前一栏；不行再一个字一个字地减，直到末栏满四字，若因此多出一栏就不减 */
  const last = () => { if (!q.p?.isConnected) return 1e3; const g = document.createRange(); g.selectNodeContents(q.p); const l = [...g.getClientRects()]; if (!l.length) return 1e3; const x = Math.min(...l.map(r => r.left)); return l.filter(r => r.left < x + 4).reduce((s, r) => s + r.height, 0); };
  if (n <= full && last() < pit * 3.6) { const k = K, n0 = n; let ok = false; for (let i = 1; i < 4 && k + i <= top && !ok; i++) if (need(k + i) < n0 && last() >= pit * 3.6) { ok = true; n = need(k + i); } for (let i = 1; !ok && i < 7 && k - i >= low; i++) if (need(k - i) <= n && last() >= pit * 3.6) ok = true; if (!ok) need(k); }
  let pages = Math.ceil(n / full); const w = q.fixed || Math.min(full, Math.max(q.min, pages > 1 ? 8 : 0, Math.ceil(n / pages))); pages = Math.ceil(n / w); set('jn', w); if (pages > 1) { const k = mk('div', 'kong'); k.style.width = (pages * w - n) * col + 1 + 'px'; k.setAttribute('aria-hidden', 'true'); ye.append(k); } void ye.offsetWidth; ye.style.transition = ''; pager(q, pages, w * col);
}
/* 页码：竖排的书往左翻，所以向左的箭头是下一页；横排的往下翻 */
function pager(q, pages, step) { turner(q, Array.from({ length: pages }, (_, i) => -i * step), 'Left'); }
function turner({ ye, foot }, at, side, each) {
  foot.querySelector('.fy')?.remove(); ye._turn = null; ye.onscroll = null; const pages = at.length; if (pages < 2) return; const key = 'scroll' + side, now = () => { let b = 0; at.forEach((v, i) => { if (Math.abs(v - ye[key]) < Math.abs(at[b] - ye[key])) b = i; }); return b; }, down = side === 'Top', box = mk('div', 'fy' + (down ? ' xia' : '')), hush = box.addEventListener('click', e => e.stopPropagation()), a = bt('', () => go(want + 1)), n = mk('span'), b = bt('', () => go(want - 1)); a.innerHTML = ARR(down ? 1 : -1); b.innerHTML = ARR(down ? -1 : 1); n.dataset.raw = '';
  let want = 0, t = 0; const go = i => { want = Math.min(pages - 1, Math.max(0, i)); ye.scrollTo({ [side.toLowerCase()]: at[want], behavior: M.REDUCED || down ? 'auto' : 'smooth' }); show(want); if (down && !M.REDUCED) ye.animate([{ opacity: .2 }, { opacity: 1 }], 200); }, show = i => { each?.(i); n.textContent = i + 1 + ' / ' + pages; a.disabled = i >= pages - 1; b.disabled = i <= 0; a.setAttribute('aria-label', Math.min(pages, i + 2) + ' / ' + pages); b.setAttribute('aria-label', Math.max(1, i) + ' / ' + pages); }; box.append(...(down ? [b, n, a] : [a, n, b])); foot.prepend(box); show(0); ye.onscroll = () => { clearTimeout(t); t = setTimeout(() => { const i = now(); if (Math.abs(ye[key] - at[i]) > 1) ye[key] = at[i]; if (i !== want) { want = i; show(i); } }, 160); }; ye._turn = d => go(want + d);
}
/* 横排放不下时也按整行分页：每一页从一行的上沿起，到一行的下沿止 */
function cut(ye, foot, max) {
  const o = ye.getBoundingClientRect(), g = document.createRange(), S = ye.style, txt = [], T = document.createTreeWalker(ye, 4); ye.scrollTop = 0; for (let t; (t = T.nextNode());) if (t.data.trim()) { g.selectNodeContents(t); txt.push(...g.getClientRects()); } const l = [...txt, ...[...ye.querySelectorAll('img,.pt,.plan,.yg .b')].map(wide)].filter(r => r.height > 1).map(r => [r.top - o.top, r.bottom - o.top]).sort((a, b) => a[0] - b[0]), out = []; let a = 0;
  while (out.length < 9) { let end = a, next = Infinity; for (const [t, b] of l) if (t >= a - 1) { if (b - a <= max - 8 && t < next) end = Math.max(end, b); else next = Math.min(next, t); } if (next === Infinity || end <= a) { out.push([a, end + 8 - a]); break; } end = Math.min(end, next); out.push([a, end - a + 6]); a = next - 10; }
  if (out.length < 2) return; const H = Math.ceil(Math.max(...out.map(q => q[1]))), k = mk('div', 'kong'); k.style.height = max + 'px'; ye.append(k); turner({ ye, foot }, out.map(q => Math.round(q[0])), 'Top', i => { const h = Math.floor(out[i][1]); S.setProperty('height', h + 'px', 'important'); S.setProperty('margin-bottom', H - h + 'px', 'important'); S.clipPath = i ? 'inset(9px 0 0)' : ''; });
}
/* 滚轮、左右键、手指横划都翻页 */
const turns = ye => { let last = 0, x0 = null; ye.addEventListener('wheel', e => { if (!ye._turn) return; e.preventDefault(); const t = performance.now(), d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? -e.deltaX : e.deltaY; if (t - last < 320 || Math.abs(d) < 4) return; last = t; ye._turn(d > 0 ? 1 : -1); }, { passive: false }); ye.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true }); ye.addEventListener('touchend', e => { const d = x0 === null ? 0 : e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 40) ye._turn?.(d > 0 === !hz() ? 1 : -1); }); };
juan.addEventListener('keydown', e => { const y = $('ye'); if (y?._turn && /^(ArrowLeft|ArrowRight|PageDown|PageUp)$/.test(e.key)) { const f = hz() ? /Right|Down/ : /Left|Down/; y._turn(f.test(e.key) ? 1 : -1); e.stopPropagation(); e.preventDefault(); } });

/* ---------- 书卷 ---------- */
let redo = 0; const later = () => { cancelAnimationFrame(redo); redo = requestAnimationFrame(() => fit()); }, watch = new MutationObserver(l => { if (l.some(m => ![...m.addedNodes, ...m.removedNodes].every(n => n.className === 'kong') || m.type !== 'childList')) later(); });
function open(o) {
  const was = moving ? null : BX && !juan.hidden ? [BX[2], BX[3]] : null; moving?.cancel(); moving = null; cur = o; watch.disconnect(); const inn = mk('div', 'in'), ye = mk('div'), r = mk('p', 'r'), h = mk('h3'), nm = mk('span'), ji = bt('', () => M.ka.fold()), jf = mk('div'); ye.id = 'ye'; ji.id = 'ji'; jf.id = 'jf'; ji.setAttribute('aria-label', '收起阅读栏'); ji.title = '收起阅读栏';
  const lei = o.g && !hz() && !/\d/.test(o.g) ? o.g : ''; /* 不是日期的类别（这里、府城、国家）和身份写在一处，不分到书卷两头 */ if (lei) r.append(mk('b', 'lei', lei)); if (o.s) r.append(o.s instanceof Node ? o.s : document.createTextNode(o.s)); nm.append(o.t instanceof Node ? o.t : document.createTextNode(o.t)); h.append(nm, ...(o.flag ? [o.flag] : [])); ye.append(...(o.s || lei ? [r] : []), h, ...o.body.filter(Boolean), ...(o.tong ? [o.tong] : [])); ji.append(mk('span', '', lei ? '' : o.g)); ji.insertAdjacentHTML('beforeend', ARR(1));
  for (const d of ye.querySelectorAll('dl')) if (!d.querySelector('.pr')) { let p = null, ri0 = null; for (const c of [...d.children]) { if (c.tagName === 'DT') { const ri = /^\d/.test(c.textContent); if (!(ri && p?.classList.contains('ri'))) { p = mk('div', 'pr' + (ri ? ' ri' : '')); c.before(p); } } (ri0 = c.tagName === 'DT' && p.classList.contains('ri') ? p.appendChild(mk('span', 'yi')) : ri0 && c.tagName === 'DD' ? ri0 : p)?.append(c); } } /* 写着日期的几条接着排，不各占一栏 */ /* 一项名目与它的内容收在一起，各从栏头起排 */
  inn.append(ye, ji, ...(M.hd ? [M.hd.tag()] : []) /* hudong：分享这张卡片 */, M.ding.btn('juan')); jf.append(...o.foot.filter(Boolean)); juan.replaceChildren(inn, jf, ...[M.bq?.row(o)].filter(Boolean) /* hudong：表情 */); juan.hidden = false; const Z = M.ban.Z, zh = zhou.hidden ? 0 : zhou.offsetHeight; zhou.hidden = true; turns(ye); fit(); watch.observe(ye, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
  if (!M.REDUCED && !BC.contains('huan')) { const ease = 'cubic-bezier(.2,.7,.2,1)', from = was || [44 * Z.u, zh || Math.min(200, BX[3])]; if (Z.sj) { if (!was) juan.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: ease }); } else juan.animate([{ width: from[0] + 'px', height: from[1] + 'px' }, { width: BX[2] + 'px', height: BX[3] + 'px' }], { duration: 240, easing: ease }); for (const e of [ye, jf]) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, delay: was ? 40 : 110, easing: 'ease-out', fill: 'backwards' }); }
}
const thumb = w => { const n = Math.max(6, Math.floor(w / 30)); return [n, Math.floor(w / n)]; }; // 手机通栏：栏数与栏宽，余下的不满一栏
const kuan = Z => { const v = Z.sj && Z.w > 520; BC.toggle('kuan', v); return v; }; // 竖着的平板、窄窗口：书卷照字数定宽，不必通栏
function fit() {
  if (!cur || juan.hidden) return; for (const a of juan.getAnimations()) a.finish(); /* 展开到一半又要重排，先走完再量 */ const Z = M.ban.Z, ye = $('ye'), jf = $('jf'), u = Z.u, S = juan.style, foot = Z.sj ? 46 : Z.heng ? 32 : Math.round(36 * u), low = Z.h - Z.G - Z.R - (Z.sj ? 12 : 10) - (!Z.sj && M.modebar ? 44 : 0) /* 让开右下角图层那一行 */ - (juan.querySelector('.bq') ? M.bq.H() : 0) /* hudong：表情一行 */, room = low - Z.M - 12 - foot; jf.hidden = false; S.setProperty('--jf', foot + 'px');
  if (hz()) { const k = kuan(Z); /* 横排：先加宽，再加高，最后才上下滚 */
    jf.querySelector('.fy')?.remove(); ye.querySelector('.kong')?.remove(); ye._turn = null; ye.style.height = ye.style.marginBottom = ye.style.clipPath = ''; const cap = Math.min(room, Z.sj ? Z.h * .4 : 440 * u), top = Z.sj ? 1 : Z.w * (Z.heng ? .5 : .36), W = Z.sj ? [Math.min(k ? 420 : 999, Z.w - Z.M * 2)] : [Z.heng ? 320 : 340 * u, 400 * u, 460 * u].filter((w, i) => !i || w <= top); S.setProperty('--ph', '9999px'); let w = 0; for (w of W) { S.setProperty('--jw', Math.round(w) + 'px'); if (ye.scrollHeight <= cap) break; } S.setProperty('--ph', Math.floor(ye.scrollHeight <= cap || Z.sj ? cap : Math.min(room, ye.scrollHeight + 1)) + 'px'); if (ye.scrollHeight > ye.clientHeight + 2) cut(ye, jf, ye.clientHeight);
  } else { const k = kuan(Z), [N, C] = thumb(Z.w - Z.M * 2 - 12 - 30), col = Z.sj ? C : Z.heng ? 27 : Z.ai ? 31 : Math.round(34 * u), ps = [...ye.querySelectorAll('.t:not([hidden])')]; pour({ root: juan, ye, foot: jf, h: ye.querySelector('h3'), flag: cur.flag, p: ps.pop(), col, fs: Z.sj || Z.ai ? 15 : 16 * u, ts: Z.sj ? 26 : Z.heng ? 23 : Z.ai ? 27 : 30 * u, room: Z.sj ? Math.min(room, Z.h * .42) : room, cap: Z.sj ? 262 : Z.ai ? 360 : 396 * u, min: 6, good: Z.heng ? 13 : 11, most: Math.max(6, Math.min(cur.proxy === 'nation' ? 11 : 16, Math.floor((Z.w * (Z.heng ? .52 : k ? .7 : .44) - 44) / col), k ? N : 99)), fixed: Z.sj && !k ? N : 0, low: ye.querySelector('.pt,.plan') ? 17 : ye.querySelector('.pic') ? 15 : 0 }); }
  jf.hidden = !jf.children.length; const b = wide(juan); BX = [juan.offsetLeft, juan.offsetTop, juan.offsetWidth, juan.offsetHeight]; if (!b.width) BX = null; M.huds?.(); M.dirty?.();
}
const gone = () => { moving = null; juan.hidden = true; juan.replaceChildren(); BX = null; key = ''; tick(); };
function close(now) {
  if (!cur) return; cur = null; watch.disconnect(); cancelAnimationFrame(redo); moving?.cancel(); if (now || M.REDUCED || BC.contains('huan') || !on() || !BX) { gone(); return; } const Z = M.ban.Z, ease = 'cubic-bezier(.5,0,.6,1)'; for (const e of [$('ye'), $('jf')]) e?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, fill: 'forwards' });
  key = ''; const a = moving = Z.sj ? juan.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(16px)' }], { duration: 160, easing: ease }) : juan.animate([{ width: BX[2] + 'px', height: BX[3] + 'px' }, { width: 44 * Z.u + 'px', height: Math.min(200, BX[3]) + 'px' }], { duration: 200, easing: ease }); a.onfinish = () => { if (moving === a) gone(); }; BX = null; M.huds?.();
}

/* ---------- 战场、风物、漫游的说明：同一种书卷 ---------- */
const LEAF = [['b', 'battle'], ['s', 'story'], ['vw', 'view']], lead2 = {}; let lt = 0;
function leaves() {
  const Z = M.ban?.Z; if (!Z?.w) return; for (const [i, host] of LEAF) {
    const root = $(i + '-leaf'), ye = $(i + '-page'); if (!root || $(host).hidden) continue; const f = lead2[i] ||= root.appendChild(mk('div', 'jj')); ye.querySelector('.kong')?.remove(); if (!on() || hz()) { f.replaceChildren(); ye._turn = null; ye.style.height = ye.style.marginBottom = ye.style.clipPath = ''; root.style.removeProperty('--jh'); if (!on() || !root.offsetWidth) continue; } if (!root.offsetWidth) continue; root.style.removeProperty('--fit');
    const s = stage.getBoundingClientRect(), y = wide(root).top - s.top, bar = $(i + '-bar'), map = i === 'b' && $('b-map'), floor = map && map.offsetWidth && !Z.sj ? wide(map).top - s.top - 12 : wide(bar).top - s.top - 16, [N, C] = thumb(Z.w - Z.M * 2 - 12 - 28), col = Z.sj ? C : Z.heng ? 26 : Z.ai ? 30 : Math.round(33 * Z.u), shut = $(host).classList.contains('fold') && i === 's';
    const hold = (Z.sj ? Math.min(230, Z.h * .3) : floor - y - 10) - (!Z.sj && root.querySelector('.bq')?.offsetHeight || 0) /* hudong：表情一行，手机上另加，不占正文 */; if (hz()) { const most = hold - (Z.sj || Z.ai ? 24 : 34); if (ye.scrollHeight > most) cut(ye, f, Math.floor(most - 32)); continue; }
    pour({ root, ye, foot: f, h: $(i + '-t'), p: shut ? null : $(i + '-x'), col, fs: Z.sj ? 14.5 : Z.heng ? 14 : Z.ai ? 15 : 16 * Z.u, ts: Z.sj || Z.heng ? 23 : Z.ai ? 26 : 29 * Z.u, room: hold - (f.children.length ? 32 : 0), cap: Z.sj ? 230 : Z.ai ? 340 : 380 * Z.u, min: shut ? 3 : 6, most: Math.floor(Z.w * .42 / col), fixed: Z.sj && !kuan(Z) ? N : 0 });
  }
}
const soon = () => { cancelAnimationFrame(lt); lt = requestAnimationFrame(leaves); };
{ const o = new MutationObserver(soon); for (const [i, host] of LEAF) { for (const k of ['-r', '-t', '-x']) o.observe($(i + k), { childList: true, subtree: true, characterData: true }); new MutationObserver(soon).observe($(host), { attributes: true, attributeFilter: ['hidden', 'class'] }); turns($(i + '-page')); } }

const size = () => { key = ''; fit(); soon(); }; document.fonts?.addEventListener?.('loadingdone', () => { if (on()) { later(); soon(); key = ''; } });
M.juan = { open, close, size, box: () => juan.hidden ? null : BX };

/* ---------- 样式 ---------- */
const LF = ':is(#b-leaf,#s-leaf,#vw-leaf)', PG = ':is(#b-page,#s-page,#vw-page)', SP = ':is(#b-spine,#s-spine,#vw-spine)', ON = ':root body[data-ui=scroll] #stage', V = ':root:not(.hz) body[data-ui=scroll] #stage';
const RULED = 'repeating-linear-gradient(to left,transparent 0 calc(var(--col) - 1px),var(--xi) calc(var(--col) - 1px) var(--col)) local';
const CSS = `
#zhou,#juan{position:absolute;z-index:6;right:var(--M);top:var(--M);background:rgba(10,17,32,.985);border:2px solid var(--jin);color:var(--ya);box-sizing:border-box}:is(#zhou,#juan)[hidden]{display:none!important}
#zhou::before{content:"";position:absolute;inset:3px;border:1px solid var(--xi);pointer-events:none;transition:border-color 160ms}#stage #zhou:hover::before{border-color:rgba(226,196,130,.8)}#zhou{width:44px;padding:18px 0 16px;display:flex;flex-direction:column;align-items:center;gap:14px}#zhou .z{writing-mode:vertical-rl;font:900 calc(18px*var(--fit))/1.2 var(--display);letter-spacing:.14em;white-space:nowrap}#zhou .n{writing-mode:vertical-rl;font-size:12px;letter-spacing:.14em;line-height:1;color:var(--jin);font-weight:600;white-space:nowrap}:is(#zhou,#juan,${LF} .jj) svg{width:10px;height:10px;flex:none;stroke:var(--jin);fill:none;stroke-width:1.5}#zhou:hover .z{color:#fff6e0}:root.hz #zhou :is(.z,.n){letter-spacing:.01em}:root.hz #zhou .z{font-size:17px;font-weight:700}
#juan{padding:3px;overflow:hidden;outline:0}#juan .in{border:1px solid var(--xi);display:flex;flex-direction:row-reverse;overflow:hidden}
#ye{writing-mode:vertical-rl;box-sizing:border-box;padding:16px 0;height:var(--jh);width:calc(var(--col)*var(--jn));flex:0 1 auto;min-width:0;overflow:hidden;background:${RULED};text-align:left}
#ye>*{box-sizing:border-box}#ye .r{margin:0;line-height:var(--col);font-size:13.5px;letter-spacing:.1em;color:var(--jin);font-weight:600}#ye .r .lk0 b{margin-top:8px;border-left:1px solid var(--xi)}
#stage #ye h3{font:900 calc(var(--ts,30px)*var(--fit))/calc(var(--col)*2) var(--display);letter-spacing:.1em;margin:-16px 0;padding:16px 0;height:calc(100% + 32px);background:#0c1426;border-left:1px solid var(--xi);display:flex;justify-content:space-between;align-items:center;white-space:nowrap}#juan.er #ye h3{line-height:var(--col);white-space:normal}#ye h3 .fq{height:36px;width:auto;max-width:calc(var(--col)*2 - 14px);object-fit:contain;flex:none;box-shadow:0 0 0 1px var(--xi)}
#stage #ye .t{font:500 calc(var(--fs,16px)*var(--fit))/var(--col) var(--read);letter-spacing:var(--ls,.08em);margin:0;text-align:justify;text-wrap:wrap}#ye .t[hidden]{display:none}#ye .t:is(:has(+.zk),:has(+.t[hidden])){display:inline}#ye .zk{display:inline;margin:12px 0 0;border:0!important;font-size:13px;font-weight:600;letter-spacing:.06em;color:var(--jin);line-height:var(--col);padding:0}
#ye dl{display:flex;flex-flow:row wrap;gap:0 22px;margin:0;font-size:14px;line-height:var(--col);align-content:flex-start}#ye .pr{display:block;max-height:100%}#ye :is(dt,dd){display:inline;margin:0;line-height:var(--col)}#ye dt{color:var(--jin);font-weight:600;letter-spacing:.06em}#ye dt::after{content:"";display:inline-block;height:10px}#ye dd{letter-spacing:.06em}#ye dd small{margin:6px 0 0;font-size:12px}
#ye .lk{display:inline;margin:0 0 12px;padding:0;border:0!important;line-height:var(--col);text-decoration:underline;text-decoration-color:var(--xi);text-decoration-thickness:1px;text-underline-offset:4px}#ye .lk:last-child{margin:0}#ye .zk.lk{text-decoration:none}
#ye :is(.pt,.plan){float:left;box-sizing:border-box;width:calc(var(--col)*6 - 17px);height:calc((var(--col)*6 - 17px)*.5137);margin:0 8px 14px;aspect-ratio:auto;background:#16233d center/600% auto no-repeat;box-shadow:0 0 0 1px var(--xi)}#ye .hd{display:contents}#ye .pic{float:left;width:calc(var(--col)*3 - 17px);height:calc((var(--col)*3 - 17px)*1.24);margin:0 8px 14px;object-fit:cover;object-position:50% 12%;display:block;box-shadow:0 0 0 1px var(--xi)}#ye .sub{margin:0;font-size:14px;letter-spacing:.06em;line-height:var(--col)}#ye .sub em{display:inline-block;margin-top:12px}
#ye .foes{display:block;margin:0;font-size:14px;line-height:var(--col);font-weight:700}#ye .foes p{margin:0;padding:0;border:0;display:block}#ye :is(.foes,.yg .l,li) i{display:inline-block;width:10px;height:10px;margin:0 0 8px;border:0}#ye .foes strong{font-size:14px}#ye .foes .who{display:inline;font-weight:500;font-size:13px;color:var(--hui);margin-top:10px}#ye .foes span+span{margin-top:12px}
#ye .yg{margin:0}#ye .yg .b{display:none}#ye .yg .l{display:flex;flex-flow:row wrap;gap:0 22px;margin:0;font-size:14px;line-height:var(--col)}#ye .yg .l button{display:block;writing-mode:vertical-rl;line-height:var(--col);max-height:100%;white-space:nowrap}#ye .yg .l b{margin:0 0 10px}
#ye :is(ol,ul){list-style:none;margin:0;padding:0;font-size:14px;line-height:var(--col)}#ye li{display:block}#ye li p{display:inline;margin:0}#ye li :is(span,em){color:var(--hui);font-style:normal;margin-top:10px}#ye .val{margin:0;font-size:15px;font-weight:700;color:var(--jin);line-height:var(--col);letter-spacing:.06em}
#stage #ye .tq{display:block;writing-mode:vertical-rl;box-sizing:border-box;height:auto;margin:0;padding:0;border:0!important;overflow:visible;white-space:normal;font-size:13.5px;line-height:var(--col);letter-spacing:.06em}#ye .tq :is(b,em){margin:12px 0 0;overflow:visible}#ye .tq span{color:var(--jin);font-weight:600}
#ji{writing-mode:vertical-rl;flex:none;width:30px;box-sizing:border-box;line-height:29px;font-size:12px;letter-spacing:.16em;color:var(--jin);display:flex;justify-content:space-between;align-items:center;padding:16px 0;border-right:1px solid var(--xi);font-weight:600;white-space:nowrap}#ji:hover{color:#fff6e0;background:rgba(226,196,130,.07)}
#juan #jf{border:1px solid var(--xi);border-top:0;margin:0;padding:0 14px;min-height:0;height:var(--jf);align-items:center;overflow:hidden}#jf[hidden]{display:none!important}#juan #jf button{height:var(--jf);line-height:var(--jf);margin-top:0;margin-bottom:0;border:0!important}
.fy{display:flex;align-items:center;font-size:12px;font-weight:600;color:var(--hui);white-space:nowrap;font-variant-numeric:tabular-nums}#jf .fy{margin-left:-10px}.fy span{min-width:30px;text-align:center}.fy button{width:32px;height:32px;padding:0!important;display:grid;place-items:center;background:none;border:0}.fy button:disabled{opacity:.28;cursor:default!important}.fy button:not(:disabled):hover svg{stroke:#fff6e0}
/* 横排（英文、韩文）：同一副金线框，里面自上而下 */
:root.hz #juan:not(.x){width:var(--jw,346px)}:root.hz #juan .in{display:block;position:relative}:root.hz #ye{writing-mode:horizontal-tb;width:auto;height:auto;max-height:var(--ph);overflow:hidden;padding:12px 18px 14px;background:none}:root.hz #ye .r{line-height:20px;letter-spacing:0;font-size:14px;padding-right:56px}:root.hz #ye .r .lk0 b{margin:0 0 0 6px;border:0;text-decoration:underline;text-decoration-color:var(--xi)}
:root.hz #stage #ye h3{font:700 27px/1.15 var(--display);letter-spacing:0;margin:5px 0 10px;padding:0 0 11px;height:auto;background:none;border:0;border-bottom:1px solid var(--xi);white-space:normal;text-wrap:balance;gap:14px}:root.hz #ye>h3:first-child{padding-right:30px}:root.hz #ye h3 .fq{max-width:60px}:root[data-lang=ko] #stage #ye h3{font-size:24px;word-break:keep-all}
:root.hz #stage #ye .t{font-size:17px;line-height:1.48;letter-spacing:0;text-align:left;text-wrap:pretty}:root[data-lang=ko] #stage #ye .t{font-size:15.5px;line-height:1.65;word-break:keep-all}:root.hz #ye .t:not([hidden])+.t:not([hidden]){margin-top:8px}:root.hz #ye .zk.lk{margin:0 0 0 8px;font-size:14px;letter-spacing:0}
:root.hz #ye dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:3px 14px;margin-top:10px;padding-top:9px;border-top:1px solid var(--xi);font-size:14px}:root.hz #ye :is(.pr,.yi){display:contents}:root.hz #ye :is(dl,dt,dd,.lk,.foes,.foes p,.yg .l,.yg .l button,ol,li){line-height:21px;letter-spacing:0}:root.hz #ye dt{white-space:nowrap;color:var(--hui);font-weight:500}:root.hz #ye dt::after{display:none}:root.hz #ye .lk{margin:0 10px 0 0}:root.hz #ye dd small{margin:0 0 0 8px}
:root.hz #ye :is(.pt,.plan){float:none;display:block;width:100%;height:auto;aspect-ratio:292/130;margin:0 0 10px}:root.hz #ye .hd{display:flex;gap:14px;align-items:flex-end;margin-bottom:10px}:root.hz #ye .pic{float:none;width:72px;height:90px;margin:0}:root.hz #ye .sub{line-height:20px;letter-spacing:0}:root.hz #ye .sub em{display:block;margin:0}:root.hz #ye .foes{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:9px}:root.hz #ye .foes i,:root.hz #ye :is(.yg .l,li) i{margin:0 7px 0 0}:root.hz #ye .foes .who{display:block;margin:2px 0 0;line-height:18px}:root.hz #ye .foes span+span{margin:0}
:root.hz #ye .yg{margin-top:12px}:root.hz #ye .yg .b{display:flex}:root.hz #ye .yg .l{gap:0 16px;margin-top:6px;font-size:13px}:root.hz #ye .yg .l button{display:flex;writing-mode:horizontal-tb;white-space:normal}:root.hz #ye .yg .l b{margin:0 6px 0 0}:root.hz #ye li :is(span,em){margin:0 0 0 8px}:root.hz #ye .val{line-height:24px;letter-spacing:0}
:root.hz #stage #ye .tq{display:flex;gap:10px;writing-mode:horizontal-tb;margin-top:12px;padding-top:9px;border-top:1px solid var(--xi)!important;font-size:14px;line-height:20px;letter-spacing:0;align-items:baseline;width:100%}:root.hz #ye .tq :is(b,em){margin:0}:root.hz #ye .tq em{margin-left:auto;white-space:nowrap}
:root.hz #ji{position:absolute;right:2px;top:4px;width:32px;height:32px;padding:0;border:0;justify-content:center}:root.hz #ji span{display:none}:root.hz #juan #jf{font-size:14px;gap:16px}
/* 手机：竖拿时窄轴、书卷横放在时间线上方 */
body.sj #zhou{left:var(--M);right:var(--M);top:auto;bottom:calc(var(--G) + var(--R) + 12px);width:auto;height:46px;flex-direction:row;padding:0 16px}body.sj #zhou :is(.z,.n){writing-mode:horizontal-tb;letter-spacing:.06em}body.sj #zhou .z{font-size:calc(17px*var(--fit))}body.sj #zhou svg{transform:rotate(90deg);order:3}body.sj #zhou .n{margin-left:auto}
body.sj #juan:not(.x){left:var(--M);right:var(--M);top:auto;width:auto;bottom:calc(var(--G) + var(--R) + 12px)}body.sj #juan #ye{flex:none}body.sj #juan #ji{flex:1;width:auto;min-width:30px;line-height:1;justify-content:space-between}body.sj.kuan #juan:not(.x){left:auto}:root.hz body.sj #juan #ji{width:44px;height:44px;right:0;top:0;justify-content:center}
body.bare #zhou,body.voy #juan{display:none!important}
body.huan :is(#juan,#zhou){animation:none!important}
/* 战场、风物、漫游：说明写在右上的书卷里；战场的功能键排在书卷上方，两军兵力移到左下 */
${LF} .jj{display:none}
${V} ${LF}{left:auto!important;right:var(--M)!important;top:var(--M)!important;bottom:auto!important;width:auto!important;height:auto!important;max-height:none!important;box-sizing:border-box;display:grid!important;grid-template:"b a" auto "c c" auto/auto auto;padding:3px!important;border:2px solid var(--jin)!important;background:var(--ka)!important;box-shadow:none!important;overflow:hidden!important}
${V} ${LF} ${PG}{grid-area:a;writing-mode:vertical-rl!important;box-sizing:border-box;width:calc(var(--col)*var(--jn,6))!important;height:var(--jh,320px)!important;min-height:0!important;max-height:none!important;padding:16px 0!important;border:0!important;outline:1px solid var(--xi);outline-offset:-1px;overflow:hidden!important;background:${RULED}!important}
${V} ${LF} ${SP}{grid-area:b;display:flex!important;writing-mode:vertical-rl;box-sizing:border-box;width:28px;line-height:27px;font-size:12px;letter-spacing:.2em;color:var(--jin);padding:16px 0;border:1px solid var(--xi)!important;border-right:0!important;justify-content:space-between;align-items:center;font-weight:600}
${V} ${LF} .jj:not(:empty){grid-area:c;display:flex;height:32px;padding:0 6px;border:1px solid var(--xi);border-top:0}
${V} :is(#b-r,#s-r,#vw-r){margin:0;font-size:13.5px!important;line-height:var(--col)!important;letter-spacing:.1em;white-space:nowrap}${V} :is(#b-t,#s-t,#vw-t){display:block!important;font:900 calc(var(--ts,29px)*var(--fit))/calc(var(--col)*2) var(--display)!important;letter-spacing:.1em;margin:-16px 0!important;padding:16px 0!important;height:calc(100% + 32px);box-sizing:border-box;background:#0c1426;border-left:1px solid var(--xi);white-space:nowrap}${V} ${LF}.er :is(#b-t,#s-t,#vw-t){line-height:var(--col)!important;white-space:normal}${ON} #s-t::after{display:none!important}
${V} :is(#b-x,#s-x,#vw-x){margin:0!important;font:500 calc(var(--fs,16px)*var(--fit))/var(--col) var(--read)!important;letter-spacing:var(--ls,.08em)!important;text-align:justify;text-wrap:wrap}
:root:not(.hz) body[data-ui=scroll]:not(.sj) #stage #b-leaf#b-leaf{top:calc(var(--M) + 44px)!important}:root.hz body[data-ui=scroll] #stage ${LF}{left:auto!important;right:var(--M)!important;top:var(--M)!important;bottom:auto!important;padding:13px calc(var(--P) + 1px) 11px!important;max-height:none!important;overflow:hidden!important;border:2px solid var(--jin)!important;box-shadow:inset 0 0 0 3px #0a1120,inset 0 0 0 4px var(--xi)!important}:root.hz body[data-ui=scroll]:not(.sj) #stage #b-leaf{top:calc(var(--M) + 44px)!important}
:root body[data-ui=scroll]:not(.sj) #stage #b-info{left:var(--M);right:auto;top:auto;bottom:calc(var(--foot,56px) + 16px)}
body.sj[data-ui=scroll] #stage#stage ${LF}{left:var(--M)!important;right:var(--M)!important;top:auto!important;bottom:calc(var(--foot,120px) + 10px)!important;width:auto!important}:root:not(.hz) body.sj[data-ui=scroll] #stage#stage ${LF}{grid-template-columns:1fr auto}:root:not(.hz) body.sj[data-ui=scroll] #stage#stage ${SP}{width:auto;min-width:28px;line-height:1}body.sj.kuan[data-ui=scroll] #stage#stage ${LF}{left:auto!important;max-width:460px}:root:not(.hz) body.sj[data-ui=scroll] #stage #b-map{bottom:calc(var(--foot,120px) + var(--jh,230px) + 56px)}
:root.hz body[data-ui=scroll] #stage ${LF} ${PG}{overflow:hidden!important}:root.hz body[data-ui=scroll] #stage ${LF} .jj:not(:empty){display:flex;height:32px;margin:0 -10px -6px}:root.hz body:is(.ai,.heng,.sj) #stage #ye .t{font-size:15.5px;line-height:1.45}:root.hz body:is(.ai,.heng,.sj) #stage #ye h3{font-size:23px}:root.hz body:is(.ai,.heng,.sj) #stage#stage :is(#b-x,#s-x,#vw-x){font-size:15px!important;line-height:1.45!important}:root.hz body:is(.ai,.heng,.sj) #stage #ye :is(.pt,.plan){height:92px;aspect-ratio:auto;background-position-y:45%}
.fy.xia svg{transform:rotate(90deg)}body.heng #ye h3 .fq{height:28px}:root.hz body[data-ui=scroll] #stage#stage :is(#b-x,#s-x,#vw-x){font-size:16px!important;line-height:1.5!important}
/* 足迹卡与航程的行程框：同一副金线框 */
body[data-ui=scroll]:not(.sj) #stage#stage :is(#who,#vy-side){border:2px solid var(--jin);box-shadow:inset 0 0 0 3px #0a1120,inset 0 0 0 4px var(--xi)}
@media (prefers-reduced-motion:reduce){#zhou::before{transition:none}}
`;
const put = () => M.ban ? M.ban.style('juan-css', CSS) : setTimeout(put, 0); put();
})();

;
/* 版面：两套共用的一层，与“浏览”整套。“阅读”的窄轴与书卷在 juan.js。
   地图是主角：平时画面上只有图题、当前史事的一枚题签、细时间线和右下几个字，其余都在图上，点到哪里，就在哪里展开。
   题签是收起的卡，卡是展开的题签，都由一根金线牵在地点上。
   这个文件管：尺寸与变量、版面的切换、底栏与时间线、“更多”、当前史事的记号、题签、各种地点共用的卡片、引线与小签。
   样式全在本文件后半的 CSS 一段，颜色、线、间距只在 :root 里写一次。 */
(() => {
'use strict';
const M = window.MJ, $ = M.$, B = document.body, BC = B.classList, R0 = document.documentElement, { clamp, ss, mix } = M, stage = $('stage');
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined && x !== null) e.textContent = x; return e; };
const btn = (t, f, c) => { const b = el('button', c, t); b.type = 'button'; b.onclick = f; return b; };
const raw = e => { e.dataset.raw = ''; return e; }, now = () => performance.now(), still = () => M.REDUCED;
const SVG = { x: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11"/></svg>', more: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 4.5H17M1 9H17M1 13.5H17"/></svg>', back: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 6V2h4M12 2h4v4M16 12v4h-4M6 16H2v-4"/></svg>' };
const store = (() => { try { return JSON.parse(localStorage.getItem('mjsh-ban') || '{}'); } catch { return {}; } })(), keep = () => { try { localStorage.setItem('mjsh-ban', JSON.stringify(store)); } catch { /* 不记 */ } };

/* ---------- 新添的界面字（Astra 定），别的语言先补在这里；源表收进以后，这里的自然不再用到 ---------- */
const WORDS = { 浏览: ['Browse', '閲覧', '둘러보기'], 阅读: ['Read', '読書', '읽기'], 版式: ['Layout', 'レイアウト', '화면 구성'], 切换到浏览: ['Switch to browse mode', '閲覧モードに切り替え', '둘러보기 모드로 전환'], 切换到阅读: ['Switch to reading mode', '読書モードに切り替え', '읽기 모드로 전환'], 收起阅读栏: ['Collapse reading panel', '読書パネルを閉じる', '읽기 패널 접기'], 展开阅读栏: ['Expand reading panel', '読書パネルを開く', '읽기 패널 펼치기'], 只看地图: ['Map only', '地図のみ', '지도만 보기'], 恢复界面: ['Restore UI', 'UIを再表示', 'UI 다시 표시'], 展开图例: ['Expand legend', '凡例を開く', '범례 펼치기'], 收起图例: ['Collapse legend', '凡例を閉じる', '범례 접기'], 展开正文: ['Expand text', '本文を開く', '본문 펼치기'], 收起正文: ['Collapse text', '本文を閉じる', '본문 접기'], 自动播放时显示: ['Show during autoplay', '自動再生時の表示', '자동 재생 시 표시'], 仅标题: ['Title only', 'タイトルのみ', '제목만'], 标题和正文: ['Title and text', 'タイトルと本文', '제목과 본문'], 同一时期的别处: ['Meanwhile', '一方', '한편'], 看风物: ['Explore local highlights', '地域の見どころを見る', '지역 볼거리 보기'] };
Object.assign(WORDS,{"綦江":["Qijiang","綦江","기강"],"毕节":["Bijie","畢節","필절"],"乌撒":["Wusa","烏撒","오살"],"平越":["Pingyue","平越","평월"],"龙里":["Longli","龍里","용리"],"阿迷":["Ami","阿迷","아미"],"中甸":["Zhongdian","中甸","중전"],"都匀":["Duyun","都勻","도균"],"大定":["Dading","大定","대정"],"威宁":["Weining","威寧","위녕"],"奢崇明":["She Chongming","奢崇明","사숭명"],"安邦彦":["An Bangyan","安邦彦","안방언"],"沙定洲":["Sha Dingzhou","沙定洲","사정주"],"水西安坤":["An Kun of Shuixi","水西の安坤","수서 안곤"],"乌撒安重圣":["An Chongsheng of Wusa","烏撒の安重聖","오살 안중성"],"播州宣慰司":["Bozhou Pacification Commission","播州宣慰司","파주선위사"],"永宁宣抚司":["Yongning Pacification Office","永寧宣撫司","영녕선무사"],"丽江土府":["Lijiang Native Prefecture","麗江土府","여강토부"],"木氏辖地":["Territories of the Mu clan","木氏領","목씨 영지"],"乌撒土府":["Wusa Native Prefecture","烏撒土府","오살토부"],"播州杨氏":["Yang of Bozhou","播州楊氏","파주 양씨"],"丽江木氏":["Mu of Lijiang","麗江木氏","여강 목씨"],"水西安氏":["An of Shuixi","水西安氏","수서 안씨"],"永宁奢氏":["She of Yongning","永寧奢氏","영녕 사씨"],"乌撒安氏":["An of Wusa","烏撒安氏","오살 안씨"],"车里刀氏":["Dao of Cheli","車里刀氏","거리 도씨"],"土司隶属":["Tusi under","土司の所属","토사 소속"]});
Object.assign(WORDS,{"孟养":["Mohnyin","孟養","멍양"],"孟密":["Momeik","孟密","멍미"],"孟连":["Menglian","孟連","멍롄"],"孟琏":["Menglian","孟璉","멍롄"],"陇川":["Longchuan","隴川","룽촨"],"干崖":["Ganya","干崖","간야"],"猛卯":["Mong Mao","猛卯","멍마오"],"勐腊":["Mengla","勐臘","멍라"],"孟艮":["Kengtung","孟艮","켕퉁"],"蛮莫":["Bhamo","蠻莫","바모"],"里塘":["Litang","里塘","리탕"],"大车里":["Greater Cheli","大車里","대거리"],"小车里":["Lesser Cheli","小車里","소거리"],"孟连土司":["Menglian chieftaincy","孟連土司","맹련 토사"],"孟琏长官司":["Menglian Native Office","孟璉長官司","맹련 장관사"],"孟连长官司":["Menglian Native Office","孟連長官司","맹련 장관사"],"孟连宣抚司":["Menglian Pacification Office","孟連宣撫司","맹련 선무사"],"木邦土司":["Hsenwi chieftaincy","木邦土司","목방 토사"],"木邦宣慰司":["Hsenwi Pacification Commission","木邦宣慰司","목방 선위사"],"孟养思氏":["Si of Mohnyin","孟養思氏","맹양 사씨"],"孟养土司":["Mohnyin chieftaincy","孟養土司","맹양 토사"],"孟养长官司":["Mohnyin Native Office","孟養長官司","맹양 장관사"],"孟密土司":["Momeik chieftaincy","孟密土司","맹밀 토사"],"孟密宣抚司":["Momeik Pacification Office","孟密宣撫司","맹밀 선무사"],"蛮莫安抚司":["Bhamo Pacification Office","蠻莫安撫司","만막 안무사"],"李定国部进驻":["Li Dingguo’s troops arrived","李定国軍の進駐","이정국군 진주"],"南明军撤离":["Southern Ming troops withdrew","南明軍の撤退","남명군 철수"],"蛮莫土司":["Bhamo chieftaincy","蠻莫土司","바모 토사"],"孟艮土司":["Kengtung chieftaincy","孟艮土司","켕퉁 토사"],"陇川宣抚司":["Longchuan Pacification Office","隴川宣撫司","농천 선무사"],"陇川岳凤":["Yue Feng of Longchuan","隴川の岳鳳","농천 악봉"],"干崖宣抚司":["Ganya Pacification Office","干崖宣撫司","간애 선무사"],"干崖土司":["Ganya chieftaincy","干崖土司","간애 토사"],"理塘宣抚司":["Litang Pacification Office","理塘宣撫司","리탕 선무사"],"巴塘宣抚司":["Batang Pacification Office","巴塘宣撫司","바탕 선무사"],"孟连刀氏":["Dao of Menglian","孟連刀氏","맹련 도씨"],"木邦罕氏":["Han of Hsenwi","木邦罕氏","목방 한씨"],"陇川多氏":["Duo of Longchuan","隴川多氏","농천 다씨"],"白文选":["Bai Wenxuan","白文選","백문선"],"李嗣兴":["Li Sixing","李嗣興","이사흥"],"白文选部":["Bai Wenxuan’s troops","白文選軍","백문선군"],"李定国部":["Li Dingguo’s troops","李定国軍","이정국군"],"驻军":["Garrison","駐留軍","주둔군"],"别称":["Also called","別称","별칭"],"应缅甸":["Answered to Burma","ビルマに応じる","버마에 호응"],"应明朝":["Answered to the Ming","明に応じる","명에 호응"],"复职":["Reinstated","復職","복직"],"受缅甸节制":["Under Burmese authority","ビルマの統制下","버마의 통제 아래"],"归附授职":["Investiture","帰附・授職","귀부 및 수직"],"升宣抚司":["Raised to a pacification office","宣撫司に昇格","선무사로 승격"],"阿瓦城外":["Outside Ava","アヴァ城外","아바성 밖"],"与白文选商议，分兵驻守边境":["He and Bai Wenxuan divided their forces along the frontier.","白文選と協議し、兵を分けて辺境に駐屯した。","백문선과 의논하여 국경에 병력을 나누어 주둔시켰다."],"移驻孟连，收拢散兵":["He moved to Menglian and regrouped his troops.","孟連に移り、散兵を集めた。","맹련으로 옮겨 흩어진 병사들을 모았다."],"据守孟艮，白文选从阿瓦退兵来会":["He held Kengtung, where Bai Wenxuan joined him after withdrawing from Ava.","孟艮を守り、アヴァから退いた白文選と合流した。","켕퉁을 지키다 아바에서 철수한 백문선과 합류했다."],"与白文选合兵，迎救永历帝":["He joined Bai Wenxuan in an attempt to rescue the Yongli Emperor.","白文選と合流し、永暦帝の救出を図った。","백문선과 힘을 합쳐 영력제를 구하려 했다."],"迎驾未成，退回孟艮":["After the attempt failed, he returned to Kengtung.","救出に失敗し、孟艮に戻った。","구출에 실패하여 켕퉁으로 돌아갔다."],"派人向车里、暹罗等地求援":["He sent envoys to seek help from Cheli and Siam, among others.","車里やシャムなどへ援軍を求めた。","거리와 시암 등에 사절을 보내 원군을 청했다."],"1585年":["1585","1585年","1585년"],"1709年":["1709","1709年","1709년"],"1718年":["1718","1718年","1718년"],"1719年":["1719","1719年","1719년"]});
Object.assign(WORDS,{"共主":["Shares a monarch with","同君連合","동군연합"],"王朝领地":["Dynastic lands","王朝領","왕조 영지"],"王冠领地":["Crown lands of","王冠領","왕관령"],"君主家族":["Ruling house","統治家門","통치 가문"],"哈布斯堡家":["House of Habsburg","ハプスブルク家","합스부르크가"],"联合政体":["Composite state","複合国家","복합 국가"],"宗主国":["Suzerain","宗主国","종주국"],"勃兰登堡":["Brandenburg","ブランデンブルク","브란덴부르크"],"莱茵普法尔茨":["Electoral Palatinate","ライン宮中伯領","라인팔츠"],"兼属波兰与奥斯曼":["Under Polish and Ottoman suzerainty","ポーランドとオスマン帝国の両属","폴란드와 오스만 양국에 종속"],"起兵反抗奥斯曼":["In revolt against the Ottomans","オスマン帝国に反旗を翻す","오스만 제국에 맞서 봉기"],"哈布斯堡军占领":["Occupied by Habsburg forces","ハプスブルク軍が占領","합스부르크군 점령"],"朝贡于":["Pays tribute to","朝貢先","조공 대상"],"兼属":["Also subject to","兼属先","이중 예속"],"受保护于":["Protected by","保護国","보호국"],"奥斯曼自治行省":["Autonomous Ottoman province","オスマン帝国の自治州","오스만 제국 자치주"],"萨摩藩":["Satsuma Domain","薩摩藩","사쓰마번"],"明朝":["Ming dynasty","明朝","명나라"],"清朝":["Qing dynasty","清朝","청나라"],"弗吉尼亚":["Virginia","ヴァージニア","버지니아"],"家族":["Houses","王家","왕가"],"朱氏":["House of Zhu","朱氏","주씨"],"爱新觉罗氏":["Aisin Gioro","愛新覚羅氏","아이신기오로씨"],"波旁家":["Bourbon","ブルボン家","부르봉가"],"霍亨索伦家":["Hohenzollern","ホーエンツォレルン家","호엔촐레른가"],"维特尔斯巴赫家":["Wittelsbach","ヴィッテルスバッハ家","비텔스바흐가"],"韦廷家":["Wettin","ヴェッティン家","베틴가"],"布拉干萨家":["Braganza","ブラガンサ家","브라간사가"],"瓦萨家":["Vasa","ヴァーサ家","바사가"],"奥尔登堡家":["Oldenburg","オルデンブルク家","올덴부르크가"],"都铎家":["Tudor","テューダー家","튜더가"],"斯图亚特家":["Stuart","ステュアート家","스튜어트가"],"奥兰治与斯图亚特":["Orange and Stuart","オラニエ家とステュアート家","오라녜가와 스튜어트가"],"奥兰治家":["Orange","オラニエ家","오라녜가"],"汉诺威家":["Hanover","ハノーヴァー家","하노버가"],"罗曼诺夫家":["Romanov","ロマノフ家","로마노프가"],"奥斯曼家":["House of Osman","オスマン家","오스만가"],"萨法维家":["Safavid","サファヴィー家","사파비가"],"莫卧儿皇室":["Mughal dynasty","ムガル皇室","무굴 황실"],"朝鲜李氏":["House of Yi","朝鮮李氏","조선 이씨"],"琉球尚氏":["House of Shō","琉球尚氏","류큐 쇼씨"],"绰罗斯氏":["Choros","チョロース氏","초로스씨"],"萨伏依家族":["Savoy","サヴォイア家","사보이아가"],"共主邦国":["Shared monarch","同君連合","동군연합"],"附庸":["Dependency","従属国","종속국"],"帝国边界":["Imperial boundary","帝国境界","제국 경계"]});
Object.assign(WORDS, { 固定: ['Pin', '固定', '고정'], 取消固定: ['Unpin', '固定を解除', '고정 해제'] });
const words = () => ['en', 'ja', 'ko'].forEach((l, i) => { const d = window.LANG?.[l]?.d; if (d) for (const k in WORDS) if (!d.has(k)) d.set(k, WORDS[k][i]); }); words();

/* ---------- 尺寸：四档窗口，全部写成变量 ---------- */
const Z = { M: 28, G: 42, R: 42, W: 328, P: 18, u: 1, sj: false, heng: false, ai: false, w: 0, h: 0 }; let ui = store.ui === 'scroll' ? 'scroll' : 'full', bare = false;
const mode = () => BC.contains('show') ? 'full' : ui; // 放映一律用浏览
function size() {
  const q = stage.getBoundingClientRect(), w = q.width, h = q.height; if (!w || !h) return;
  if (ka.cur && (Z.w > Z.h) !== (w > h)) ka.moved = false;
  Z.w = w; Z.h = h; const heng = Z.heng = h < 480 && w > h, sj = Z.sj = !heng && w < 760, ai = Z.ai = !sj && h < 680, u = Z.u = sj || ai ? 1 : clamp(1 + (Math.min(w / 1440, h / 810) - 1) * .36, 1, 1.3), r = Math.round;
  Z.M = sj ? 16 : heng ? 14 : ai ? 20 : r(28 * u); Z.G = sj ? 92 : heng ? 46 : r(52 * u); Z.R = sj ? 26 : heng ? 4 : ai ? 32 : r(32 * u); Z.W = heng ? 300 : r(328 * u); Z.P = sj || ai ? 16 : r(18 * u);
  for (const [k, v] of [['M', Z.M], ['G', Z.G], ['R', Z.R], ['W', Z.W], ['P', Z.P]]) R0.style.setProperty('--' + k, v + 'px'); BC.toggle('sj', sj); BC.toggle('heng', heng); BC.toggle('ai', ai); fitRt(); shanSize(); sign.dirty = ka.dirty = true; M.juan?.size();
}

/* ---------- 底栏：三个键、时间线、右端几个字 ---------- */
const bar = $('bar'), rt = el('div'), menu = $('menu'), more = $('more'), ENT = ['open', 'warbtn', 'topicbtn', 'seabtn', 'mapbtn'].map($), RULE = el('i');
rt.id = 'rt'; const uB = {}; for (const [k, t] of [['full', '浏览'], ['scroll', '阅读']]) { const b = uB[k] = btn('', () => setUi(k), 'u'); b.append(el('span', '', t)); b.setAttribute('aria-label', '切换到' + t); }
more.innerHTML = SVG.more; more.removeAttribute('style'); const FN = el('div', 'fn'), CO = el('div', 'co'), cu = el('div'); cu.append(uB.full, uB.scroll); CO.append(cu, RULE, more); rt.append(FN, CO); bar.append($('keys'), $('stream'), rt); $('nav').remove();
/* “更多”：入口两列，几项开关，图例 */
const mA = el('div', 'g'), mB = el('div', 'g k'), bareBtn = btn('只看地图', () => setBare(true)); mB.append($('follow'), $('whobtn') || '', $('speed'), $('music'), bareBtn); menu.prepend(mA, mB); $('opts').hidden = true;
const fitRt = () => { const main = [...ENT.slice(0, 4), $('songbtn'), $('showbtn')], small = Z.sj || Z.heng; (small ? mA : FN).append(...(small || !M.hd ? main : M.hd.eight(main))); /* hudong：八件，四列两行 */ mA.append($('mapbtn'), $('textbtn')); FN.hidden = small; BC.toggle('zhai', !small && Z.w < 1160); BC.toggle('zhai2', !small && Z.w < (R0.classList.contains('hz') ? 1160 : 900)); };
/* 刚打开的框还在淡入，量不到，淡完再量一次 */
const remeasure = () => { M.huds?.(); M.dirty?.(); setTimeout(() => { M.huds?.(); M.dirty?.(); }, 330); };
addEventListener('animationend', e => { if (/^zhan[23]$/.test(e.animationName)) { M.huds?.(); M.dirty?.(); } }, true); // 电脑忙时淡入会晚，照实际淡完的时候再量
/* 钉子：钉住的面板，播放、点别处都不收。阅读栏开局就钉着；收起后留窄轴，点开又固定 */
const DG = M.ding = { s: (() => { try { return { juan: 1, ...JSON.parse(localStorage.getItem('mjsh-ding') || '{}') }; } catch { return { juan: 1 }; } })(), fold: false, all: [], on: i => !!DG.s[i] && !(Z.sj && (i !== 'juan' && i !== 'ka' || i === 'juan' && DG.s.juan !== 2)), set(i, v) { DG.s[i] = v ? i === 'juan' && Z.sj ? 2 : 1 : 0; try { localStorage.setItem('mjsh-ding', JSON.stringify(DG.s)); } catch { /* 不记 */ } for (const f of DG.all) f(); DG.after?.(i, !!v); },
  btn(i) { const b = btn('', e => { e.stopPropagation(); DG.set(i, !DG.on(i)); }, 'ding'), f = () => { const v = DG.on(i); b.setAttribute('aria-pressed', v); b.title = v ? '取消固定' : '固定'; b.setAttribute('aria-label', b.title); }; b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path class="t" d="M5.2 1.8h5.6l-.8 1.5v3.4l2.3 2.6H3.700l2.300-2.600V3.300z"/><path d="M8 9.300V14.600"/></svg>'; f(); DG.all.push(f); if (DG.all.length > 60) DG.all.splice(20, 20); return b; },
  /* 地图上没有别的东西占着右边 */
  clear: () => (!$('sou').open || (DG.room && DG.on('sou') && !DG.on('menu'))) && B.dataset.mode === 'map' && !bare && !['voy', 'sea', 'show', 'cover', 'coda', 'huan', 'hd-news' /* hudong：收掉大事时不自动开卡 */].some(c => BC.contains(c)) && !M.book?.on && !M.jie?.on && !document.querySelector('dialog:modal') && !['battle', 'story', 'view'].some(i => $(i) && !$(i).hidden) && [...PANES, 'menu'].every(i => !$(i) || $(i).hidden || DG.on(i) && DG.room) };
const held = o => o && DG.on(inJuan() ? 'juan' : 'ka') && (!inJuan() || o.now) && !(inJuan() && DG.fold);
const openMenu = v => { if (v) { ka.close(1); shut(); } menu.hidden = !v; more.setAttribute('aria-expanded', v); remeasure(); };
more.onclick = () => { if (!menu.hidden && DG.on('menu')) DG.set('menu', false); openMenu(menu.hidden); }; menu.addEventListener('click', e => { if (e.target.closest('#menu .g:first-of-type button') && !DG.on('menu')) openMenu(false); }); menu.prepend(DG.btn('menu'));
for (const b of ENT) b.addEventListener('click', () => { ka.close(1); if (b.id !== 'mapbtn' && !$('mapbox').hidden) $('mapbox').hidden = true; });
/* 面板同时只开一个 */
const PANES = ['mapbox', 'voybox', 'topic'], shut = but => { for (const i of PANES) if (i !== but && $(i) && !$(i).hidden && (but || !DG.on(i))) i === 'voybox' ? $(i).querySelector('.sk-shut')?.click() : $(i).hidden = true; };
for (const i of PANES) if ($(i)) new MutationObserver(() => { if (!$(i).hidden) { shut(i); if (!menu.hidden) openMenu(false); if (i !== 'topic') ka.close(1); } remeasure(); }).observe($(i), { attributes: true, attributeFilter: ['hidden'] });
for (const i of ['dy', 'marks']) $(i).addEventListener('pointerdown', () => { if (!menu.hidden && !DG.on('menu')) openMenu(false); });

/* ---------- 两套版面的切换：只换窄轴、入口、图例色块与内容落在哪里，镜头、年份、播放、点开的一件都不动 ---------- */
const PARTS = () => [ka.e, $('juan'), $('zhou'), rt, sign.e, $('now')].filter(Boolean); let turning = 0;
function applyUi() { B.dataset.ui = mode(); for (const k in uB) { uB[k].setAttribute('aria-pressed', k === mode()); } for (const b of document.querySelectorAll('[data-ban]')) b.setAttribute('aria-pressed', b.dataset.ban === ui); fitRt(); shanSize(); ka.move(); sign.dirty = true; M.juan?.size(); M.huds?.(); M.dirty?.(); }
function setUi(k) { if (!DG.on('menu')) menu.hidden = true; if (k === ui) return; ui = store.ui = k; keep(); if (still()) { applyUi(); return; } const t = ++turning; BC.add('huan'); setTimeout(() => { if (t !== turning) return; applyUi(); requestAnimationFrame(() => requestAnimationFrame(() => BC.remove('huan'))); }, 120); }
/* 地图设置里的两项：版式，与播放时题签自己展开 */
{ const seg = el('div', 'seg'), a = btn('浏览', () => setUi('full')), b = btn('阅读', () => setUi('scroll')); a.dataset.ban = 'full'; b.dataset.ban = 'scroll'; seg.append(a, b); const s2 = el('div', 'seg'), t = [['仅标题', false], ['标题和正文', true]].map(([n, v]) => btn(n, () => { store.text = v; keep(); mark2(); })), mark2 = () => t.forEach((b, i) => b.setAttribute('aria-pressed', !!store.text === !!i)); s2.append(...t); mark2(); const s3 = el('div', 'seg'), sty = () => store.edge === false ? 'xian' : store.edge === true || !store.edge ? 'jin' : store.edge, e3 = [['洒金', 'jin'], ['水墨', 'mo'], ['勾边', 'xian']].map(([n, v]) => btn(n, () => M.setEdge(v))), mark3 = () => e3.forEach((b, i) => b.setAttribute('aria-pressed', sty() === ['jin', 'mo', 'xian'][i])); M.setEdge = v => { store.edge = v; keep(); mark3(); M.world.edges(v); M.modebar?.refresh(); }; s3.append(...e3); mark3(); M.world.edges(sty()); {
 const C=M.world.crowns;
 if([0,1,2].includes(store.crowns))C.set(store.crowns);
 if([0,1,2].includes(store.realmHint))C.setHint(store.realmHint);
 const text={"标题":["领地设色","Territory colours","領地の色分け","영지 색상"],"b0":["分色","Distinct","個別","개별"],"b1":["叠色","Overlay","重ね色","겹치기"],"b2":["合色","Grouped","統一","통합"],"h0":["各政权均显本色，不叠主色。","Each territory keeps its own colour.","領地ごとに異なる色で示します。","영지마다 고유한 색을 씁니다."],"h1":["沿边叠主色，共主与王朝领地实边，藩属断续，朝贡点色。","Solid edges mark unions and dynastic lands, dashes mark dependencies and dots mark tribute.","同君連合や王朝領は実線、従属国は破線、朝貢国は点線で示します。","동군연합과 왕조 영지는 실선, 종속국은 파선, 조공국은 점선으로 표시합니다."],"h2":["共主与王朝领地通常同色，藩属用近色。葡萄牙和朝贡国保留本色。","Unions usually share a colour. Vassals use shades of it. Portugal and tributaries keep their own.","同君連合や王朝領は原則同色、属国は近似色。ポルトガルと朝貢国は固有の色です。","동군연합과 왕조 영지는 대개 같은 색, 종속국은 비슷한 색을 씁니다. 포르투갈과 조공국은 고유 색을 유지합니다."],"提示":["领地提示","Territory focus","領地の強調","영지 강조"],"s0":["关闭","Off","なし","끄기"],"s1":["浅染","Tint","淡彩","옅은 색"],"s2":["亮边","Glow","縁取り","윤곽선"],"t0":["移入或点选领地时，只显示地名与说明。","Show names and details only.","地名と説明のみ表示します。","지명과 설명만 표시합니다."],"t1":["所选领地略微提亮，相关领地稍稍提色。","Lighten the selected territory and tint related lands more subtly.","選択した領地を明るくし、関係する領地も淡く示します。","선택한 영지를 밝게 표시하고 관련 영지에 옅은 색을 입힙니다."],"t2":["只勾亮疆界和海岸，领地内部保留原色。","Highlight borders and coasts while keeping the fill colour unchanged.","国境と海岸線だけを明るくし、領内の色はそのままにします。","경계와 해안선만 밝게 표시하고 영지 내부의 색은 그대로 유지합니다."]},tx=k=>text[k][{zh:0,en:1,ja:2,ko:3}[M.lang?.()]||0];
// 开卷与图内设置共用同一组选项、事件和保存逻辑。图例中以两个相邻领地示意共主。
const legend53={
 h0:['各政权保留自己的颜色。','Each state keeps its own colour.','各国を固有の色で示します。','각 나라의 고유한 색을 유지합니다.'],
 h1:['保留各自底色，沿边叠上共主或宗主的颜色。','A coloured rim shows a shared ruler or overlord.','領地の縁に共通の君主や宗主国の色を重ねます。','본래 색 위에 군주나 종주국의 색을 둘러 표시합니다.'],
 h2:["共主与王朝领地通常同色，藩属用近色。葡萄牙和朝贡国保留本色。","Unions usually share a colour. Vassals use shades of it. Portugal and tributaries keep their own.","同君連合や王朝領は原則同色、属国は近似色。ポルトガルと朝貢国は固有の色です。","동군연합과 왕조 영지는 대개 같은 색, 종속국은 비슷한 색을 씁니다. 포르투갈과 조공국은 고유 색을 유지합니다."],
 t0:['只显示地名和说明。','Selecting a territory shows its name and details only.','領地を選ぶと地名と説明だけを表示します。','선택한 영지의 이름과 설명만 표시합니다.'],
 t1:['提亮选中的领地，关联领地也稍稍提亮。','Lighten the selected territory and gently tint related lands.','選んだ領地を明るくし、関係する領地も少し明るくします。','선택한 영지를 밝게 하고 관련 영지도 살짝 밝힙니다.'],
 t2:['只勾亮疆界和海岸，领地内部保留原色。','Light up borders and coasts without changing the fill.','国境と海岸線だけを明るくし、領内の色はそのままにします。','경계와 해안선만 밝게 표시하고 영지의 색은 유지합니다.']
};
const mapText53=s=>M.lang?.()==='zh'&&M.han ? M.han(s) : s;
function swatch53(){
 const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
 icon.setAttribute('viewBox','0 0 62 38');icon.setAttribute('fill','none');icon.setAttribute('aria-hidden','true');
 icon.setAttribute('stroke-linejoin','round');icon.setAttribute('stroke-linecap','round');icon.setAttribute('focusable','false');
 const path=(d,cl)=>{const p=document.createElementNS(icon.namespaceURI,'path');p.setAttribute('d',d);p.setAttribute('class',cl);icon.append(p)};
 // 海口、两块相邻的领地和远山。浅染只改填色，亮边只加轮廓。
 const seam='L31 29Q29 27 33 24L36 22 32 19 32 15 28 13 31 9 30 6';
 const a='M30 6 25 5 21 7 15 6 12 10 7 10 4 13 -1 12V39H30L28 35'+seam+'Z';
 const b='M30 6 36 7 41 4 46 5 51 0H63V39H30L28 35'+seam+'Z';
 path(b,'east');path('M34 36 35 31 34 28 41 22 36 17 36 13 33 11 37 11 42 8 47 9 54 3H60','inset');
 path(a,'west');path('M30 39 28 35'+seam,'seam');
 path('M5 29 10 21 12 25 16 18 20 25M44 24 48 17 50 21 53 15 58 24','peaks');
 path('M10 21 11 25 13 26M16 18 17 23 20 25M48 17 49 21 50 21M53 15 55 22 58 24','sunlit');
 path(a,'focus-edge');return icon;
}
function caption53(el,detail,which){
 const mini=el.classList.contains('folio53'), key=(detail?'t':'h')+which;
 el.querySelector('.realm-hint').textContent=mini?mapText53(M.ux.t(...legend53[key])):tx(key);
 if(mini)el.dataset.choice=String(which);
}

 function light(el){
  const lang=M.lang?.(),which=el.classList.contains('realm-light')?C.hint:C.style;
  if(el.renderLang===lang&&el.renderChoice===which)return;
  const init=el.renderLang!==lang||el.renderChoice==null;
  el.renderLang=lang;el.renderChoice=which;
  const detail=el.classList.contains('realm-light'),m=detail?C.hint:C.style,head=mapText53(tx(detail?'提示':'标题'));
  if(init)el.querySelector('b').textContent=head;
  el.querySelector('.realm-choice').setAttribute('aria-label',head);
  el.querySelectorAll('button').forEach((b,j)=>{
   const name=mapText53(tx((detail?'s':'b')+j));
   if(el.classList.contains('folio53'))b.tabIndex=j===m?0:-1;
   b.setAttribute('aria-pressed',String(j===m));if(!init)return;b.title=mapText53(tx((detail?'t':'h')+j));b.setAttribute('aria-label',name);
   b.lastChild.textContent=name;
  });
  caption53(el,detail,m);
 }
 const update=()=>document.querySelectorAll('.realm-pick').forEach(light);
 function section(detail,folio){
  const c=el('section','realm-pick '+(detail?'realm-light':'realm-tones')),g=el('div','realm-choice');
  c.dataset.raw='';if(folio)c.classList.add('folio53');g.setAttribute('role','group');
  for(let j=0;j<3;j++){
   const a=document.createElement('button');a.type='button';
   const ico=folio?swatch53():el('i',(detail?'c':'r')+j);ico.setAttribute('aria-hidden','true');
   a.append(ico,el('span'));
   a.addEventListener('click',ev=>{
    ev.stopPropagation();if((detail?C.hint:C.style)===j)return;
    if(detail){store.realmHint=j;C.setHint(j)}else{store.crowns=j;C.set(j)}
    keep();update();
    if(!detail)M.modebar?.repaintRealms?.();
    M.dirty?.();
    // 保留原按钮，键盘焦点也留在本面板。
   });g.append(a);
  }
  const note=el('p','realm-hint');note.setAttribute('aria-live','polite');
  c.append(el('b'),g,note);light(c);return c;
 }
 M.realmSettings=(ties=true,folio=false)=>{
   const panels=el('div','realm-panels');panels.dataset.raw='';
   if(ties)panels.append(section(false,folio));panels.append(section(true,folio));return panels;
 };
 new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-lang']});
 $('mapbox').querySelector('header').after(el('h3', '', '版式'), seg, el('h3', '', '自动播放时显示'), s2, el('h3', '', '疆域画法'), s3,M.realmSettings());
} }
/* 只看地图 */
const back = btn('', () => setBare(false)); back.id = 'back'; back.innerHTML = SVG.back; back.setAttribute('aria-label', '恢复界面'); back.title = '恢复界面'; back.hidden = true; stage.append(back); let backT = 0;
function setBare(v) { bare = v; if (v) { openMenu(false); ka.close(1); shut(); } BC.toggle('bare', v); back.hidden = !v; wakeBack(); M.huds?.(); M.dirty?.(); }
const wakeBack = () => { back.classList.remove('dim'); clearTimeout(backT); if (bare) backT = setTimeout(() => back.classList.add('dim'), 2000); };
addEventListener('pointermove', () => { if (bare) wakeBack(); if (BC.contains('show')) { BC.add('stir'); clearTimeout(backT); backT = setTimeout(() => BC.remove('stir'), 2400); } }, true);
addEventListener('keydown', e => { if ($('sou').open && (e.key === 'Escape' || $('sou').contains(e.target)) || M.jie?.on || document.querySelector('dialog:modal') || B.dataset.mode !== 'map' || M.story?.on || M.view?.on || BC.contains('show') || M.voyage?.on) return; const eat = () => { e.stopImmediatePropagation(); e.preventDefault(); };
  if ((e.key === 'h' || e.key === 'H') && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest?.('input,textarea')) { setBare(!bare); eat(); } else if (e.key === 'Escape') { if (bare) setBare(false); else if (!menu.hidden) { DG.on('menu') && DG.set('menu', false); openMenu(false); more.focus(); } else if (ka.cur) ka.fold(); else return; eat(); } }, true);

/* ---------- 时间线：两重山脊，一枚金针；指到时长高，拆成十行 ---------- */
const cv = $('stream'), Y0 = 1571, YN = 152, ZONES = window.ZONES, INKB = '#0a1120', T = { x0: 0, x1: 1, w: 1, h: 0, hh: 0, e: 0, to: 0, s: 0, so: 0, xs: -1, hot: null, dirty: true, key: '' };
const HILL = new Map(); function hill(z, ww) {
  const id = z + (ww || ''); let q = HILL.get(id); if (q) return q; const c = new Float32Array(YN); for (const d of M.world.deeds) if (z === 'all' || d.rg === z) c[clamp(Math.floor(d.d - Y0 + 1e-6), 0, YN - 1)]++; const w = ww || (z === 'all' ? .9 : 1.15), v = new Float32Array(YN), m = new Float32Array(YN); let top = 0;
  for (let i = 0; i < YN; i++) { let s = 0, t = 0; for (let j = Math.max(0, i - 7); j <= Math.min(YN - 1, i + 7); j++) { const k = Math.exp(-((i - j) ** 2) / (2 * w * w)); s += c[j] * k; t += k; } top = Math.max(top, v[i] = s / t); } for (let i = 0; i < YN; i++) v[i] /= top || 1;
  for (let i = 1; i < YN - 1; i++) { const a = v[i] - v[i - 1], b = v[i + 1] - v[i]; m[i] = a * b > 0 ? 2 * a * b / (a + b) : 0; } HILL.set(id, q = { v, m }); return q;
}
const rise = (q, x) => { const t = clamp(x * YN - .5, 0, YN - 1.001), i = Math.floor(t), f = t - i, a = f * f, b = a * f; return q.v[i] * (2 * b - 3 * a + 1) + q.m[i] * (b - 2 * a + f) + q.v[i + 1] * (3 * a - 2 * b) + q.m[i + 1] * (b - a); };
const xAt = d => T.x0 + clamp((d - Y0) / YN, 0, 1) * T.w, dAt = x => Y0 + clamp((x - T.x0) / T.w, 0, .99999) * YN, eye = () => M.eye || 'all', rowH = () => Z.ai ? 13 : Math.round(15 * Z.u), bandH = () => 0, tall = () => Math.round((Z.ai ? 74 : 88) * Z.u);
function shanSize() {
  if (T.drag) T.drag.left = null;
  if (!Z.w) return; const left = stage.getBoundingClientRect().left, q = $('keys').getBoundingClientRect(), r = rt.getBoundingClientRect(); if (Z.sj) { T.x0 = Z.M; T.x1 = Z.w - Z.M; } else { T.x0 = BC.contains('show') ? Z.M + 10 : q.right - left + 8; T.x1 = BC.contains('show') ? Z.w - Z.M - 10 : r.left - left - 14; } R0.style.setProperty('--rw', Math.round(Z.w - (r.left - left)) + 'px'); T.w = Math.max(1, T.x1 - T.x0); T.hh = Z.G + (Z.ai ? 13 : Math.round(15 * Z.u)) * ZONES.length + Math.round(38 * Z.u) + Math.round(48 * Z.u) + 6;
  const D = M.DPR || devicePixelRatio || 1, W = Math.round(Z.w * D), H = Math.round(T.hh * D); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } cv.style.cssText = `width:${Z.w}px;height:${T.hh}px`; clipTo(); T.key = ''; T.dirty = true; T.face = getComputedStyle(B).fontFamily;
}
const clipTo = () => { const h = T.to || T.e > 0 ? Z.G + tall() : Z.G + (Z.sj ? Z.R + 4 : 0); if (Z.sj) $('stage').style.setProperty('--timeline-h',h+'px'); cv.style.clipPath = `inset(${Math.max(0, T.hh - h)}px 0 0 0)`; };
const P2 = {}; function paths(base, R = Z.R * (1 - ss(0, 1, T.s))) { // 山形只在尺寸或所看地区变了时重算
  const k = [T.w, T.x0, Z.w, R, eye(), base].join(); if (P2.k === k) return P2; P2.k = k; const all = eye() === 'all', edge = x => { const d = x < T.x0 ? T.x0 - x : x > T.x1 ? x - T.x1 : 0, t = Math.max(0, 1 - d / 26); return t * t * (3 - 2 * t); }, y = (q, x, h) => base - rise(q, clamp((x - T.x0) / T.w, 0, 1)) * h * edge(x), line = (q, h) => { const p = new Path2D(); for (let x = 0; x <= Z.w + 1; x += 1) p.lineTo(x, y(q, x, h)); return p; }, fill = p => { const f = new Path2D(p); f.lineTo(Z.w + 1, T.hh); f.lineTo(0, T.hh); f.closePath(); return f; };
  const nr = hill(eye()), K = all ? R : R * .8; P2.near = line(nr, K); P2.nearF = fill(P2.near); P2.far = all ? null : line(hill('all'), R); P2.farF = P2.far && fill(P2.far); P2.y = x => y(nr, x, K); P2.top = x => Math.min(P2.y(x), all ? 1e9 : y(hill('all'), x, R)); return P2;
}
/* 时间带：所看地区各方所领土地的消长，常显。走过的亮，没到的暗；看中国时上半写明的年号，下半写清的年号。先画成一张小图，逐帧只贴图 */
const DAI = { m: new Map(), a: { c: document.createElement('canvas'), k: '' }, b: { c: document.createElement('canvas'), k: '' } };
const swayOf = z => { const q = DAI.m.get(z); if (q) return q === 1 ? null : q; DAI.m.set(z, 1); (window.requestIdleCallback || (f => setTimeout(f, 60)))(() => { DAI.m.set(z, M.world.sway(z)); T.dirty = true; M.dirty(); }, { timeout: 900 }); return null; };
setTimeout(() => { swayOf('all'); swayOf('cn'); }, 1200);
function daiUp(h, D, da, DC = da ? DAI.b : DAI.a) {
  const z = eye(), s = swayOf(z), k = [z, !!s, T.w, h, D, M.lang(), T.face].join(); if (k === DC.k) return DC.c; DC.k = k; const c = DC.c, w = T.w, u = Z.u; c.width = Math.max(1, Math.round(w * D)); c.height = Math.max(1, Math.round(h * D)); const g = c.getContext('2d'); g.scale(D, D); g.fillStyle = 'rgb(29,41,66)'; g.fillRect(0, 0, w, h); if (!s) return c;
  /* 各方所占：先把每一方的消长磨平一点，零碎的（最多时也不到二十分之一）并成一片底色 */
  const n = s.n, X = i => i >= n ? w : clamp((s.d(i) - Y0) / YN, 0, 1) * w, CN5 = ['M', 'S', 'X', 'W', 'Q'], mild = v => { const o = new Float32Array(n + 1), K = [.38, .24, .07]; for (let i = 0; i <= n; i++) { let a = 0, b = 0; for (let d = -2; d <= 2; d++) { const q = i + d; if (q < 0 || q > n) continue; a += v[q] * K[Math.abs(d)]; b += K[Math.abs(d)]; } o[i] = a / b; } return o; };
  let big; if (z === 'cn') { const five = CN5.map(k => s.l.find(l => l.k === k)).filter(Boolean); big = five; } else { const l = s.l.filter(q => z === 'all' || Math.max(...q.v) >= .05).slice(0, z === 'all' ? 9 : 8), o = []; let p = l.find(q => q.k === 'M') || l[0]; while (p) { o.push(p); l.splice(l.indexOf(p), 1); const c = p.c; p = l.reduce((b, q) => { const d = Math.hypot(q.c[0] - c[0], q.c[1] - c[1], q.c[2] - c[2]); return !b || d > b[0] ? [d, q] : b; }, null)?.[1]; } big = o; }
  const sum = new Float32Array(n + 1); for (const l of z === 'cn' || z === 'all' ? big : s.l) for (let i = 0; i <= n; i++) sum[i] += l.v[i]; big = big.map(l => ({ ...l, v: mild(l.v.map((v, i) => v / (sum[i] || 1))) }));
  g.fillStyle = 'rgb(38,49,72)'; g.fillRect(0, 0, w, h);
  /* 边界走缓坡：相邻两点之间用中点连成曲线 */
  const run = (p, a, back) => { const P = i => [X(i), a[i] * h], q = back ? n : 0, e = back ? 0 : n, d = back ? -1 : 1; p.lineTo(...P(q)); for (let i = q; i !== e; i += d) { const [x0, y0] = P(i), [x1, y1] = P(i + d), m = (x0 + x1) / 2; p.bezierCurveTo(m, y0, m, y1, x1, y1); } };
  let ac = new Float32Array(n + 1); const names = [], edge = []; for (const l of big) { const nx = ac.map((v, i) => v + l.v[i]), p = new Path2D(); p.moveTo(X(0), ac[0] * h); run(p, ac); run(p, nx, true); p.closePath(); const C = l.c.map((v, i) => Math.round(v * .9 + [15, 25, 45][i] * .1)); g.fillStyle = g.strokeStyle = `rgb(${C})`; g.lineWidth = .5; g.fill(p); g.stroke(p); const e = new Path2D(); e.moveTo(X(0), nx[0] * h); run(e, nx); edge.push([e, l, nx]); names.push([l, ac]); ac = nx; }
  /* 布纹与明暗，和地图是一块料子 */
  { const t = document.createElement('canvas'); t.width = t.height = 4; const q = t.getContext('2d'); q.fillStyle = 'rgba(255,246,224,.055)'; q.fillRect(0, 0, 4, 1); q.fillRect(0, 2, 4, 1); q.fillStyle = 'rgba(6,10,22,.10)'; q.fillRect(1, 0, 1, 4); q.fillRect(3, 0, 1, 4); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = g.createPattern(t, 'repeat'); g.fillRect(0, 0, c.width, c.height); g.restore(); const L = g.createLinearGradient(0, 0, 0, h); L.addColorStop(0, 'rgba(255,246,224,.07)'); L.addColorStop(.5, 'rgba(9,15,29,0)'); L.addColorStop(1, 'rgba(9,15,29,.24)'); g.fillStyle = L; g.fillRect(0, 0, w, h); }
  /* 两方之间一道细金线，同地图上的国界；挨着上下沿的一段不画 */
  g.save(); g.beginPath(); g.rect(0, 1.2, w, h - 2.4); g.clip(); g.strokeStyle = `rgba(236,210,150,${da ? .62 : .34})`; g.lineWidth = da ? 1 : .7; for (const [e] of edge) g.stroke(e); g.restore();
  g.textBaseline = 'middle'; g.textAlign = 'center'; const put = (t, x, y, a = 1) => { g.save(); g.shadowColor = 'rgba(9,15,29,.9)'; g.shadowBlur = 5 * D; g.fillStyle = `rgba(247,239,220,${a})`; g.fillText(t, x, y); g.fillText(t, x, y); g.restore(); };
  /* 国名放在各自最宽厚的一段正中，窄条字小一些；让开年号、指针和别的国名 */
  if (da) { const seat = [], xn = T.xs - T.x0; if (z === 'cn') for (const [t, y, lo] of ERAS) seat.push([(y - Y0) / YN * w + 20 * u, lo ? h - 9 * u : 9.5 * u, 22 * u]); seat.push([clamp(xn, 0, w), -99, 0]);
    for (const [l, at] of names.sort((a, b) => b[0].s - a[0].s)) { let nm = ''; try { nm = M.tr(M.world.who(l.k) || ''); } catch { /* 没有名字的不写 */ } if (!nm) continue; let b = null, bs = 0;
      for (const fs of [13.5 * u, 11 * u]) { g.font = `600 ${fs}px ${T.face}`; const tw = g.measureText(nm).width / 2 + 6, dx = Math.max(1, Math.ceil(tw / w * n)), row = []; for (let i = dx + 1; i < n - dx; i++) { let lo = 0, hi = 1; for (let k = i - dx; k <= i + dx; k++) { lo = Math.max(lo, at[k]); hi = Math.min(hi, at[k] + l.v[k]); } row.push([i, (hi - lo) * h, (hi + lo) / 2 * h]); }
        const top = Math.max(0, ...row.map(r => r[1])); if (top < fs * 1.02) continue; const ok = row.filter(r => r[1] >= Math.max(fs * 1.02, Math.min(top * .82, 34 * u))), mid = ok[ok.length >> 1][0]; for (const [i, t, y] of ok) { const x = X(i), v = 1e3 - Math.abs(i - mid); if (v > bs && Math.abs(x - xn) > tw + 6 && !seat.some(q => Math.abs(q[0] - x) < q[2] + tw && Math.abs(q[1] - y) < fs * 1.1)) { bs = v; b = [x, y, tw]; } } if (b) break; }
      if (b) { seat.push(b); put(nm, b[0], b[1], .95); } } }
  if (z === 'cn' && !Z.sj && h > 20 && (da || w > 320*u)) { g.textAlign = 'left'; g.font = `600 ${(da ? 11 : 10.5) * u}px ${T.face}`; ERAS.forEach(([t, y, lo], i) => { const x = (y - Y0) / YN * w, nx = ERAS[i + 1]?.[2] === lo ? (ERAS[i + 1][1] - Y0) / YN * w : w, q = M.tr(t), yy = lo ? h - (da ? 9 : 6.5) * u : (da ? 9.5 : 7) * u; if (nx - x < g.measureText(q).width + 8) return; put(q, x + 4, yy, .86); }); }
  return c;
}
function dai(g, X, y, h, sk, D, da) {
  const full = da || (Z.sj ? Z.R - 6 : 25 * Z.u), c = daiUp(full, D, !!da), w = T.w, x = clamp(X, T.x0, T.x1), cut = Math.max(0, Math.min(1, (x - T.x0) / w)); g.save(); g.beginPath(); g.roundRect(T.x0, y, w, h, 2); g.clip(); g.drawImage(c, T.x0, y, w, h); const F = g.createLinearGradient(x, 0, Math.min(T.x1, x + 46 * Z.u) + .1, 0); F.addColorStop(0, 'rgba(10,17,32,.2)'); F.addColorStop(1, 'rgba(10,17,32,.42)'); g.fillStyle = F; g.fillRect(x, y, T.x1 - x, h); g.restore();
  g.fillStyle = '#ffe3a0'; g.fillRect(x - .75, y - 3, 1.5, h + 5); g.beginPath(); g.moveTo(x, y - 7 * Z.u); g.lineTo(x + 3.6 * Z.u, y - 3.2 * Z.u); g.lineTo(x, y + .6 * Z.u); g.lineTo(x - 3.6 * Z.u, y - 3.2 * Z.u); g.closePath(); g.fill();
}
const ERAS = [['万历', 1573, 0], ['天启', 1621, 0], ['崇祯', 1628, 0], ['永历', 1647, 0], ['天命', 1616, 1], ['天聪', 1627, 1], ['顺治', 1644, 1], ['康熙', 1662, 1]];
const scaleBuffer = document.createElement('canvas');
function shan(dt) {
  const clean = !T.dirty && T.e === 0 && T.to === 0 && T.s === T.so;
  if (T.e !== T.to) { T.e = still() ? T.to : clamp(T.e + (T.to > T.e ? dt : -dt) / .22, 0, 1); T.dirty = true; if (T.e === 0) clipTo(); } if (T.s !== T.so) { T.s = still() ? T.so : clamp(T.s + (T.so > T.s ? dt : -dt) / .24, 0, 1); T.dirty = true; } const X0 = xAt(M.nowDate()); if (T.xs < 0 || T.drag || still() || Math.abs(X0 - T.xs) < .5) { if (T.xs !== X0) { T.xs = X0; T.dirty = true; } } else { T.xs += (X0 - T.xs) * (1 - Math.exp(-dt * 6)); T.dirty = true; }
  const k = eye() + M.lang() + BC.contains('show'); if (k !== T.key) { T.key = k; T.dirty = true; clipTo(); } if (!(T.dirty || T.deferred) || !Z.w || !cv.width) return;
  // 手机播放时，折起的时间线指针有时一帧只走百分之几像素。只合并这种微移，暂停、换年和界面变化立即画。
  const year = Math.floor(M.nowDate() + 1e-6);
  if (Z.sj && clean && k === T.paintedKey && !T.drag && M.playing && year === T.year &&
      Math.abs(T.xs - T.paintedX) * cv.width / Z.w < .25 && now() - T.paintedAt < 64) {
    T.dirty = false; T.deferred = true; return;
  }
  T.deferred = false; T.paintedAt = now(); T.paintedX = T.xs; T.paintedKey = k; T.year = year; T.dirty = false;
  const layer = Z.sj ? scaleBuffer : cv;
  if(layer.width!==cv.width || layer.height!==cv.height){layer.width=cv.width;layer.height=cv.height;}
  const D = cv.width / Z.w, g = layer.getContext('2d'), H = T.hh, sk = ss(0, 1, T.s), base = mix(H - Z.G, H - 2, sk), X = T.xs, e = ss(0, 1, T.e), u = Z.u, by0 = mix(Z.sj ? H - Z.G - Z.R + 4 : H - Z.G + 4 * u, H - 7, sk), bh0 = mix(Z.sj ? Z.R - 6 : 25 * u, 7, sk), F = (w, s) => `${w} ${s}px ${M.SERIF}`; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, Z.w, H); g.lineJoin = 'round'; g.textBaseline = 'middle';
  g.globalAlpha = .97 * (1 - sk); g.fillStyle = INKB; g.fillRect(0, H - Z.G - (Z.sj ? Z.R : 0), Z.w, H); g.globalAlpha = 1;
  if (e > 0) { // 只画眼下所看的一处：上面一条史事疏密的曲线，下面疆域消长，与平时那条彩带连成一块
    const HH = tall(), top = base - HH * e, a = ss(.35, 1, e), kk = eye(), n = kk === 'all' ? '世界' : (ZONES.find(q => q[0] === kk) || [])[1] || '', CH = (Z.ai ? 14 : 20) * u, cb = base - HH + 25 * u + CH, y1 = cb; g.fillStyle = INKB; g.fillRect(0, top, Z.w, H - top); const L = g.createLinearGradient(0, 0, Z.w, 0); L.addColorStop(0, 'rgba(226,196,130,.15)'); L.addColorStop(.3, 'rgba(226,196,130,.85)'); L.addColorStop(.7, 'rgba(226,196,130,.85)'); L.addColorStop(1, 'rgba(226,196,130,.15)'); g.fillStyle = L; g.fillRect(0, top, Z.w, 1);
    g.save(); g.beginPath(); g.rect(0, top + 1, Z.w, H - top); g.clip(); g.globalAlpha = a; g.translate(0, (1 - e) * 10); const q = hill(kk, .9), ln = new Path2D(); for (let x = T.x0; x <= T.x1; x += 1.5) ln.lineTo(x, cb - rise(q, (x - T.x0) / T.w) * CH); const f = new Path2D(ln); f.lineTo(T.x1, cb); f.lineTo(T.x0, cb); f.closePath();
    for (const [l, r, c, d] of [[T.x0, X, '#e2c482', .2], [X, T.x1, 'rgba(226,196,130,.42)', .07]]) { g.save(); g.beginPath(); g.rect(l, cb - CH - 6, Math.max(0, r - l), CH + 8); g.clip(); const G = g.createLinearGradient(0, cb - CH, 0, cb); G.addColorStop(0, `rgba(226,196,130,${d * .9})`); G.addColorStop(1, `rgba(226,196,130,${d * 1.5})`); g.fillStyle = G; g.fill(f); g.strokeStyle = c; g.lineWidth = 1.2; g.stroke(ln); g.restore(); }
    const s = M.tr(n); g.textAlign = 'left'; g.font = `700 ${14 * u}px ${T.face}`; g.fillStyle = '#e2c482'; g.fillText(s, T.x0, base - HH + 14 * u); if (T.hit) { const w0 = g.measureText(s).width + 18 * u; g.font = `600 ${13 * u}px ${T.face}`; g.fillStyle = '#e2c482'; g.fillText(T.hit[0], T.x0 + w0, base - HH + 14 * u); const w1 = g.measureText(T.hit[0]).width + 9 * u; g.fillStyle = '#f7efdc'; g.fillText(M.tr(T.hit[1]), T.x0 + w0 + w1, base - HH + 14 * u, Math.max(40, T.w - w0 - w1)); }
    g.restore(); { const y = mix(by0, y1, e), h = by0 + bh0 - y; g.save(); dai(g, X, y, h, sk, D, by0 + bh0 - y1); g.restore(); } if (T.hx != null) { g.fillStyle = 'rgba(247,239,220,.6)'; g.fillRect(T.hx, cb - CH, 1, by0 + bh0 - cb + CH); }
  } else dai(g, X, by0, bh0, sk, D);
  const yy = String(Math.floor(M.nowDate() + 1e-6)), cy = mix(Z.sj ? H - Z.G + 22 : H - 11.5 * u, H - 20 * u, sk); g.textAlign = 'center'; g.font = F(900, Math.round((Z.sj ? 25 : 21) * u)); const yw = g.measureText(yy).width, xr = X + 10 * u + yw / 2, YX = mix(Math.min(T.x1 - yw / 2, Math.max(T.x0 + yw / 2, X)), xr + yw / 2 > Z.w - 6 ? X - 10 * u - yw / 2 : xr, sk); if (sk) { g.lineWidth = 4; g.strokeStyle = `rgba(9,15,29,${.86 * sk})`; g.strokeText(yy, YX, cy); } g.fillStyle = '#f7efdc'; g.fillText(yy, YX, cy); 
  const fs = Math.round(12 * u), stepW = Math.abs(xAt(1620)-xAt(1610)); g.font = F(600, fs); const space = g.measureText('1688').width + 9*u, gap = [10,20,40,80,160].find(n => stepW*n/10>=space) || 160; g.globalAlpha = Math.max(0, 1 - sk * 2); if (sk < .5) for (let y = 1580; y < 1723; y += gap) { const x = xAt(y + .5); if (Math.abs(x - YX) < yw / 2 + 22 * u || x > T.x1 - 12*u || x < T.x0 + 12*u) continue; g.fillStyle = 'rgba(226,196,130,.5)'; g.fillRect(x - .5, by0 + bh0, 1, 3); g.fillStyle = '#bdb7a4'; g.fillText(y, x, cy); } g.globalAlpha = 1;
  if(layer!==cv){
    const dest=cv.getContext('2d');dest.save();
    dest.resetTransform();dest.globalCompositeOperation='copy';dest.drawImage(layer,0,0);dest.restore();
  }
  M.onmap?.mark(YX, yw, cy - H);
}
/* 指到、点、拖 */
const grow = v => { v = v && !BC.contains('show') ? 1 : 0; if (v === T.to) return; T.to = v; BC.toggle('kai', !!v); clipTo(); T.dirty = true; if (!v) { T.hx = T.hit = null; T.row = -1; } }; let growT = 0;
const nearDeed = x => { const d = dAt(x), k = eye(); let b = null, bd = 1.5; for (const q of M.world.deeds) { if (k !== 'all' && q.rg !== k) continue; const v = Math.abs(q.d - d) - (q.m ? .15 : 0); if (v < bd) { bd = v; b = q; } } return b; };
function hoverT(e,r = cv.getBoundingClientRect()) {
  const x = clamp(e.clientX - r.left, T.x0, T.x1), y = e.clientY - r.top, q = T.near = nearDeed(x, y); T.hx = x; T.dirty = true; T.hit = [String(Math.floor(dAt(x))), q ? q.h || q.t : ''];
}
cv.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(growT); growT = setTimeout(() => grow(true), Math.max(320, M.dock?.wait() ?? 0)); /* 停一下才展开，路过不展开 */ } });
cv.addEventListener('pointerleave', () => { if (T.drag) return; clearTimeout(growT); growT = setTimeout(() => grow(false), 250); });
cv.addEventListener('pointerdown', e => { if (T.drag || BC.contains('show') || e.button) return; if(e.pointerType!=='mouse') clearTimeout(growT); cv.setPointerCapture(e.pointerId); T.drag = { x: e.clientX, was: M.playing, moved: false,
    id:e.pointerId, touch:e.pointerType==='touch', left:cv.getBoundingClientRect().left, next:null }; if (M.playing) M.pause(); ka.close(); if (e.pointerType !== 'mouse') growT = setTimeout(() => { grow(true); hoverT(e); }, 420); });
// 时间条随舞台布置，触控时位置在按下或重新布局时读取。
function moveYear(d,x) {
  if(d.left==null)d.left=cv.getBoundingClientRect().left;
  const dx=x-d.left;
  if(d.lastX!==x){d.lastMove=performance.now();d.lastX=x;}
  M.toDate(dAt(dx));
  if (T.to || T.e) hoverT({clientX:x,clientY:0},{left:d.left,top:0});
}
T.flushMove=()=>{
  const d=T.drag;
  if (!d || d.next==null) return;
  const x=d.next; d.next=null;
  moveYear(d,x);
};
cv.addEventListener('pointermove', e => {
  const d=T.drag;
  if (d && d.id!==e.pointerId) return;
  if (d && !d.moved && Math.abs(e.clientX-d.x)>3) {
    d.moved=true;
    if(e.pointerType!=='mouse') clearTimeout(growT);
  }
  if(d?.touch) { if(d.moved)d.next=e.clientX; return; }
  if(!d?.moved && e.pointerType!=='mouse')return;
  const r=cv.getBoundingClientRect();
  if(d?.moved) M.toDate(dAt(e.clientX-r.left));
  hoverT(e,r);
});
const end = e => { const d = T.drag;
  if (!d || d.id!==e.pointerId) return;
  if (d.touch && d.moved && e.type==='pointerup') d.next=e.clientX;
  T.flushMove();
  // 一次扫动若在两次刷新之间完成，年份指针直接落到最后的选中年份。
  if (d.touch && d.moved) T.xs=xAt(M.nowDate());
  T.drag = null; clearTimeout(growT); if (!d.moved && e.type === 'pointerup' && M.onmap?.year(e.clientX - M.SX, e.clientY - M.SY)) d.was = false; else if (!d.moved && e.type === 'pointerup') { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, q = nearDeed(x, e.clientY - r.top); if (q && T.e > .6 && Math.abs(xAt(q.d) - x) < 7) M.toTimelineEvent(q, !d.was); else M.toDate(dAt(x)); } if (d.was && !(M.freeView && M.P >= M.N - .002)) M.play(true); if (e.pointerType !== 'mouse') { growT = setTimeout(() => { if (!T.drag) grow(false); }, 900); } T.dirty = true; };
cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.addEventListener('lostpointercapture', end); cv.addEventListener('blur', () => grow(false));

/* ---------- 图上的位置与避让 ---------- */
const pin = btn('', () => ka.openNow(true)); pin.id = 'pin'; pin.hidden = true; pin.append(el('i'), el('b')); const xian = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); xian.id = 'xian'; xian.setAttribute('aria-hidden', 'true'); xian.innerHTML = '<g id="x-s"></g><g id="x-k"></g><g id="x-h"></g>'; stage.append(xian, pin);
const box = e => { const r = e.getBoundingClientRect(); return [r.left - M.SX, r.top - M.SY, r.width, r.height]; }, seen = e => e && !e.hidden && e.offsetWidth > 0 && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > .05, lap = (a, b) => Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1])), swell = (b, n) => [b[0] - n, b[1] - n, b[2] + n * 2, b[3] + n * 2], sq = (x, y, r) => [x - r, y - r, r * 2, r * 2];
/* 界面占住的地方：图题、底栏、图例、章名、推荐曲目、更多、面板、窄轴与书卷 */
const DIAS = ['sou', 'chron', 'wars', 'setup', 'texts', 'srcs', 'songs']; for (const i of DIAS) new MutationObserver(remeasure).observe($(i), { attributes: true, attributeFilter: ['open'] });
/* 从浏览的卡片里打开史料出处：两块框压在一处时，卡片换到空处 */
new MutationObserver(() => setTimeout(() => { if (!$('srcs').open || innerWidth < 960 || !ka.cur || !ka.on || ka.flat || Z.sj || !ka.b || !lap(ka.b, box($('srcs')))) return; ka.off = null; ka.sd = 0; ka.moved = ka.on = false; ka.dirty = true; kE.classList.remove('in'); M.huds(); M.dirty(); }, 340)).observe($('srcs'), { attributes: true, attributeFilter: ['open'] });
let HUD = [], hudK = ''; const FIX = ['title', 'modebar', 'zhou', 'juan', 'now', 'chap', 'hint', 'menu', 'who', 'vy-title', 'dang', 'zx', ...PANES, 'quit', 'back', ...DIAS];
function huds() { if (M.hd?.still) return []; /* hudong：取图时不量界面 */ const q = stage.getBoundingClientRect(); if (q.width !== Z.w || q.height !== Z.h) { size(); requestAnimationFrame(() => M.reseat?.(1)); } let menuIndex=-1; HUD = B.dataset.mode === 'map' && !bare ? FIX.map($).filter(e => e && (e.id !== 'now' || e.querySelector('#lg-reg:not([hidden]),#now-l')) && (e.id !== 'chap' || BC.contains('chapter')) && seen(e)).map((e,i) => {if(e.id==='modebar')menuIndex=i;return box(e)}) : []; { const k = HUD.map(b => b.map(Math.round)).join(); if (k !== hudK) { hudK = k; sign.chk = 0; M.dirty?.(); } } const l = HUD.map(b => swell(b, 8)); if(menuIndex>=0)l[menuIndex].modebar=true; if (!bare) { const n = M.dock?.band() ?? Z.G + Z.R + 4; l.push([0, Z.h - n, Z.w, n], ...(M.dock?.both() || [])); } return l; }
const hard = () => { const l = []; if ((!pin.hidden || sign.canvas65) && sign.p) l.push(sq(sign.p[0], sign.p[1], 26)); for (const o of [sign, ka]) if (o.b && o.on) { l.push(swell(o.b, 6)); if (o.p && !o.flat) { const x = o.sd > 0 ? o.b[0] : o.b[0] + o.b[2], a = o.p[0] + o.sd * ((o.p[2] > 1 ? o.p[2] : 17) + 5); if ((x - a) * o.sd > 4) l.push([Math.min(x, a), o.p[1] - 5, Math.abs(x - a), 10]); } } return l; };
/* 摆放：先右后左，几种高低各试一次；压着界面的不用，尽量不压国名、城名、人物与别的记号 */
function soft() { const l = []; for (const h of M.named?.() || []) l.push([h.x, h.y, h.w, h.h, h.h > 26 ? 1.6 : 1]); for (const p of M.people?.all || []) if (p.al > .2 && p.pc) l.push([...sq(p.pc[0], p.pc[1], 22), 1.4]); for (const c of M.world.cities) if (c.vis && c.lb && c.on) l.push([...c.lb.slice(0, 4), 1]); return l; }
function put(w, h, p, r, gap, up, extra, side, S = soft()) {
  const lo = Z.h - Z.G - Z.R - 10, out = [], hud = HUD.map(b => swell(b, 12)); for (const sd of [1, -1]) for (const k of [up, h * .5, h - up, ...(h > 120 ? [h * .3, h * .7] : [])]) { const x = sd > 0 ? p[0] + r + gap : p[0] - r - gap - w, y = Math.min(lo - h, Math.max(Z.M, p[1] - k)), b = [x, y, w, h]; let s = (sd < 0 ? 60 : 0) + Math.abs(k - up) * .12 + (side && sd !== side ? 3e4 : 0); if (x < Z.M || x + w > Z.w - Z.M || p[1] < y - 2 || p[1] > y + h + 2) s += 1e6; for (const o of hud) s += lap(b, o) * 50; for (const o of extra) s += lap(b, o) * 50; for (const o of S) s += lap(b, o) * .25 * o[4]; out.push([s, b, sd]); }
  out.sort((a, b) => a[0] - b[0]); return { s: out[0][0], b: out[0][1], sd: out[0][2] };
}
/* 城标自身指示所选地点。贴近的卡片只留白，较远的题签沿用细引线。 */
const DK='rgba(11,18,32,.72)', JN='#edd197';
const thread=d=>'<path d="'+d+'" stroke="'+DK+'" stroke-width="2.3" stroke-linejoin="round"/><path d="'+d+'" stroke="'+JN+'" stroke-width="1" stroke-linejoin="round"/>';
function lead(p,r,b,sd){
  const x=sd>0?b[0]:b[0]+b[2],y=Math.round(p[1]-.5)+.5;
  const a=p[0]+sd*(p[4]===true?2:r+3),gap=(x-a)*sd;
  if(gap<=1 || y<b[1]+3 || y>b[1]+b[3]-3)return '';
  if(gap<38 && p[4]!==true && !p[3])return '';
  return thread('M'+a+' '+y+'H'+x);
}
// 只有点在没有城标、人物、地名的空地上，才需一个坐标点。
function accent(p) {
  if(p[4]!==true)return '';
  return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.8" fill="#ffe09a" stroke="#101929" stroke-width="1.35"/>';
}

/* 引线与选标的样子不变、只挪了位置时，就地改坐标；重插一遍节点会引起整页样式重算 */
const XA = /\b(d|cx|cy|r)="([^"]*)"/g, setX = (id, s) => { const g = $(id); if (g._s === s) return; g._s = s; const k = s.replace(XA, ''); if (!s || g._k !== k) { g._k = k; g.innerHTML = s; return; } const l = s.split('/>'); for (let i = 0; i < g.children.length; i++) for (const [, a, v] of l[i].matchAll(XA)) if (g.children[i].getAttribute(a) !== v) g.children[i].setAttribute(a, v); };
/* 画面上一点是哪里：球面与平面各有算法，算出来的是底图坐标 */
function whereIs(x, y) { const v = M.globe(); if (v.g <= 0 /* hudong：原作 .02，刚要转成球面的一小段里 unS 不给值，会落到南极 */) { const u = M.world?.surfaceAt?.(x,y)??M.unS(x,y); return [u[0] * 5, u[1] * 5]; } const R = 1007.226 * M.scale(), a = (x - M.ox) / R, b = -(y - M.oy) / R, c = Math.hypot(a, b); if (c > .99) return null; const z = Math.sqrt(1 - c * c), la = Math.asin(clamp(b * Math.cos(v.p) + z * Math.sin(v.p), -1, 1)), lo = v.l + Math.atan2(a, z * Math.cos(v.p) - b * Math.sin(v.p)); return M.proj(lo * 180 / Math.PI + 108, la * 180 / Math.PI); }

/* ---------- 当前史事：记号与题签 ---------- */
const sign = { e: btn('', () => ka.openNow(true), 'ka q'), q: null, p: null, b: null, sd: 0, off: null, on: false, dirty: true, t: 0, v: 1e4 }; sign.e.id = 'sign'; const sD = el('div', 'd'), sG = el('b'), sP = el('span'), sT = el('h3'); sD.append(sG, sP); sign.e.append(sD, sT); stage.append(sign.e); let main = null, side = null;
const flash = v => { sign.on = v; sign.e.classList.toggle('in', v); if (!v) setX('x-s', ''); };
let signTimer;
function tell(q, w) { const o = main; main = q; side = w; if (!o || o.key !== q?.key) T.dirty = true; if (!q || o && o.key === q.key) { if (ka.cur?.now) ka.tong(w); return; } sign.t = now(); sign.v = 1e4; sign.sd = 0; sign.off = null; flash(false); pin.classList.remove('in'); if (held(ka.cur) && ka.cur.now && DG.clear()) { if (nudged) { nudged = false; M.nudge(0, 0); } const o = nowCard(); if (o) { o.auto = true; ka.open(o); } } else if (ka.cur?.now) { const re = !M.freeView && !M.playing && !ka.cur.auto; ka.close(1); if (re) ka.next = q.key; } if (nudged) { nudged = false; M.nudge(0, 0); } clearTimeout(signTimer);
  // 在定位结束前再次定位到同一条史事时，沿用当前版本的地点和题签。
  signTimer=setTimeout(()=>{ if(main && main.key===q.key)fill(main); },still()?0:160); }
function fill(q) { sG.textContent = q.g; sP.textContent = q.p || ''; sP.hidden = !q.p; sT.textContent = q.h || q.t; const k = M.mark.kind(q.src || q); const ink65=M.mark.url(k,38,'');
  pin.style.setProperty('--i',ink65);
  if(Z.sj && sign.url65!==ink65 && ink65.startsWith('url("')){
    sign.url65=ink65;
    const img=new Image();img.src=ink65.slice(5,-2);sign.pin65=img;
  } pin.style.setProperty('--ih', M.mark.url(k, 38, 'hot')); pin.setAttribute('aria-label', q.h || q.t); sign.q = q; sign.dirty = true; M.dirty(); }
let nudged = false, last = now(), prev = null; const PK = [0, 0, 0, 0, 0]; let maxWas = -1; const setMax = () => { const m = maxH(); if (m === maxWas) return false; maxWas = m; kE.style.setProperty('--max', m + 'px'); return true; }; /* 时间线先于各处样式改动画好 */ const shanNow = () => shan(Math.min(.1, (now() - last) / 1000)); let boxes65=null,measure65=true,lastItem65=null,lastWidth65=0,lastHeight65=0;
function peek() {
    if (Z.sj && !ka.cur && typeof ResizeObserver==='function'){
      if (!boxes65){
        boxes65=new ResizeObserver(()=>{measure65=true});
        boxes65.observe($('title')); boxes65.observe(sign.e);
      }
      if(!measure65 && PK[0] && lastItem65===sign.q && lastWidth65===Z.w && lastHeight65===Z.h)return;
      measure65=false;lastItem65=sign.q;lastWidth65=Z.w;lastHeight65=Z.h;
    }else measure65=true;
    if (T.drag?.touch && T.drag.moved && !ka.cur && PK[0]) return;
    PK[0] = $('title').offsetWidth; PK[1] = sign.e.offsetWidth; PK[2] = sign.e.offsetHeight; if (ka.cur && ka.on) { PK[3] = kE.offsetWidth; PK[4] = kE.offsetHeight; } }
function frame(cur,overlay65,slide65) {
  const t = now(), dt = Math.min(.1, (t - last) / 1000); last = t; const live = B.dataset.mode === 'map' && !bare && !(M.voyage?.on || BC.contains('voy')) && !BC.contains('sea'), q = live && cur && sign.q && (cur.key === sign.q.key) ? sign.q : null; let p = q && M.S(...M.proj(...q.at)); if (p && ((p[2] ?? 1) < .12 || p[0] < 4 || p[1] < 4 || p[0] > Z.w - 4 || p[1] > Z.h - Z.G - 4 || HUD[0] && PK[0] && lap(HUD[0], sq(p[0], p[1], 14)) > 60)) p = null;
  /* 镜头移动得多快：慢下来才摆题签 */
  { const s = M.scale(), c = [M.cam.x, M.cam.y, Math.log(M.cam.z)], v = prev && dt > 0 ? (Math.hypot(c[0] - prev[0], c[1] - prev[1]) * s + Math.abs(c[2] - prev[2]) * 400) / dt : 1e4; prev = c; sign.v = Math.min(1e4, mix(sign.v, v, .35)); }
  if (live && sign.v >= 150) M.dirty(); /* 镜头刚停，再走几帧，认清它停了 */
  const calm = sign.v < 150 || still(), since = t - sign.t; sign.p = p;
  const travel65=!!(overlay65 && Z.sj && !ka.cur && menu.hidden && !BC.contains('chapter') &&
       (slide65 || (!calm && since<1450)) && sign.pin65?.complete && sign.pin65.naturalWidth);
  if (sign.canvas65 && !travel65){sign.dirty=true;sign.off=null;}
  sign.canvas65=travel65;
  const hidden65=!p || travel65;
  if (pin.hidden !== hidden65) pin.hidden=hidden65;
  if (p && travel65 && pin.classList.contains('in')){
    const g=overlay65;g.save();g.setTransform(M.DPR,0,0,M.DPR,0,0);
    g.globalAlpha=1;g.globalCompositeOperation='source-over';
    g.drawImage(sign.pin65,p[0]-23,p[1]-23,46,46);g.restore();
  }
  if (p && !travel65) { 
    const snap65=Z.sj&&M.playing&&M.follow;
    const tf='translate('+(snap65?Math.round(p[0]):p[0].toFixed(1))+'px,'+(snap65?Math.round(p[1]):p[1].toFixed(1))+'px)';
    if (pin._t !== tf) pin.style.transform = pin._t = tf; if ((calm || since > 1500) && !pin.classList.contains('in')) pin.classList.add('in'); } pin.classList.toggle('on', !!ka.cur?.now); pin.classList.toggle('xia', !!(p && ka.on && ka.b && !ka.cur?.now && lap(ka.b, sq(p[0], p[1], 22)) > 0));
  const hide = travel65 || !p || ka.cur?.now || Z.sj && (ka.cur || !menu.hidden) || BC.contains('chapter') && Z.sj; if (hide) { if (sign.on) flash(false); } else if (calm || since > 1500) {
    const w = PK[1], h = PK[2], kb = ka.on && ka.b ? [swell(ka.b, 12)] : [];
    if (!sign.off || sign.dirty || calm && t - (sign.chk || 0) > 700) { sign.chk = t; const S = soft(), gap = Z.sj ? 16 : 26;
      // 小题签也避开国都，城标可能在第一轮排版时已被原来的题签隐藏。
      if(Z.h<560||Z.w<850)for(const n of M.nodes){
        if(n.type==='n'||n.ghost||n.rank>2||!M.isCap(n)||Math.abs(n.sx-p[0])>w+110||Math.abs(n.sy-p[1])>h+42)continue;
        const [cx,cy]=M.projectTown(n.x,n.y,n);
        if(cx>=0&&cy>=0&&cx<Z.w&&cy<Z.h)S.push([cx-17,cy-17,34,34,78]);
      } if (!sign.sd && !Z.sj) { const m = measure(q); sign.sd = put(m[0], m[1], p, 21, 26, 44, [], 0, S).sd; } const o = put(w, h, p, 17, gap, 30, kb, sign.dirty || !sign.off ? sign.sd : 0, S), old = sign.off && score(sign, w, h, p, kb, S); if (!sign.off || sign.dirty || old > 200 && o.s < old * .6) { const jump = sign.off && Math.hypot(o.b[0] - p[0] - sign.off[0], o.b[1] - p[1] - sign.off[1]) > 30; if (jump && sign.on && !sign.dirty) { flash(false); setTimeout(() => M.dirty(), 170); } sign.off = [o.b[0] - p[0], o.b[1] - p[1]]; sign.sd = o.sd; } sign.dirty = false; }
    const b = sign.b = [Math.round(p[0] + sign.off[0]), Math.round(clamp(p[1] + sign.off[1], 6, Z.h - Z.G - Z.R - 6 - h)), w, h]; const out = b[0] < 2 || b[0] + w > Z.w - 2 || p[1] < b[1] - 20 || p[1] > b[1] + h + 20 || HUD.some(o => lap(b, o) > 40) || kb.some(o => lap(b, o) > 40); { const tf = `translate(${b[0]}px,${b[1]}px)`; if (sign.tf !== tf) sign.e.style.transform = sign.tf = tf; } if (out) { if (sign.on) flash(false); if (calm) sign.off = null; } else { if (!sign.on) flash(true); setX('x-s', lead(p, 17, b, sign.sd)); }
  }
  ka.frame(t, calm, since); { const v = !!(ka.on && ka.b && !Z.sj && lap(ka.b, box($('title'))) > 0); if (v !== BC.contains('rang')) BC.toggle('rang', v); } if (T.e !== T.to || T.s !== T.so || Math.abs(xAt(M.nowDate()) - T.xs) > .5) M.dirty();
}
const score = (o, w, h, p, kb, S) => { const b = [p[0] + o.off[0], p[1] + o.off[1], w, h]; let s = o.sd < 0 ? 60 : 0; if (b[0] < Z.M || b[0] + w > Z.w - Z.M || b[1] < 6 || b[1] + h > Z.h - Z.G - Z.R - 6) s += 1e6; for (const q of [...HUD.map(b => swell(b, 12)), ...kb]) s += lap(b, q) * 50; for (const q of S) s += lap(b, q) * .25 * q[4]; return s; };
/* 整张卡有多大：先按它定下站在哪一边，点开时标题不搬家 */
let mE = null; function measure(q) { if (!mE) { mE = el('section', 'ka'); mE.style.cssText = 'visibility:hidden;left:0;top:0;pointer-events:none'; mE.setAttribute('aria-hidden', 'true'); stage.append(mE); } const h = el('header'), b = el('div', 'bd'); h.append(el('div', 'd', '　'), raw(el('h3', '', q.h || q.t))); b.append(raw(el('p', 't', q.x))); mE.replaceChildren(h, b, el('footer')); mE.hidden = false; const r = [mE.offsetWidth, Math.min(mE.offsetHeight + (side ? 40 : 0), maxH())]; mE.hidden = true; return r; }
const maxH = () => Math.min(460 * Z.u + (M.bq ? 38 : 0) /* hudong：底下多一行表情 */, Z.h - Z.G - Z.R - Z.M - 10);

/* ---------- 卡片：各种地点共用一个壳 ----------
   一件内容写成 { key 键, at 锚点（见 anchor）, g 日期或类别, s 其后的灰字, t 标题, flag 旗徽, body 正文各块, foot 脚上的动作, proxy 沿用的旧框 }。
   旧框 #event #city #nation #mcard 不再显示，只作开关：别处的程序把它们收起，这里的卡随之收起。 */
const kE = el('section', 'ka'), PROXY = ['event', 'city', 'nation', 'mcard']; kE.id = 'ka'; kE.hidden = true; kE.tabIndex = -1; stage.append(kE);
const ka = { e: kE, cur: null, p: null, b: null, on: false, sd: 0, off: null, dirty: true, get who() { return this.cur?.who || ''; } };
const para = s => String(s || '').split('\n').filter(Boolean).map(v => el('p', 't', v)), srcOf = l => l?.length ? l : null;
const link = (t, f) => btn(t, f, 'lk'), dl = rows => { const l = rows.filter(r => r[1].length); if (!l.length) return null; const d = el('dl'); for (const [a, b] of l) { const v = el('dd'); v.append(...b); d.append(typeof a === 'string' ? el('dt', '', a) : a, v); } return d; };
/* 长文先露第一段，其余点开 */
const fold = (ps, n = 1) => { if (ps.length <= n) return ps; const rest = ps.slice(n), b = btn('展开正文', () => { const v = rest[0].hidden; rest.forEach(p => { p.hidden = !v; }); b.textContent = v ? '收起正文' : '展开正文'; ka.dirty = true; M.dirty(); }, 'lk zk'); rest.forEach(p => { p.hidden = true; }); return [...ps, b]; };
function build(o) { // 横排的卡
  const h = el('header'), d = el('div', 'd'), g = el('b', '', o.g || ''); d.append(g); if (o.s) d.append(o.s instanceof Node ? o.s : el('span', '', o.s)); const t = el('h3'); t.append(o.t instanceof Node ? o.t : document.createTextNode(o.t || '')); h.append(d, t); const x = btn('', () => ka.fold(), 'x'); x.innerHTML = SVG.x; x.setAttribute('aria-label', '关闭'); const b = el('div', 'bd'); b.append(...o.body.filter(Boolean)); const f = el('footer'); f.append(...o.foot.filter(Boolean)); f.hidden = !f.children.length; kE.className = 'ka ' + (o.cls || ''); kE.setAttribute('aria-label', typeof o.t === 'string' ? o.t : ''); kE.replaceChildren(h, ...(o.flag ? [o.flag] : []), ...(M.hd ? [M.hd.tag()] : []) /* hudong：分享这张卡片 */, DG.btn('ka'), x, b, ...(o.tong ? [o.tong] : []), f, ...[M.bq?.row(o)].filter(Boolean) /* hudong：表情 */); BC.toggle('kabu', !!o.flag); b.addEventListener('scroll', () => b.classList.toggle('run', b.scrollTop + b.clientHeight < b.scrollHeight - 2)); requestAnimationFrame(() => b.classList.toggle('run', b.scrollHeight > b.clientHeight + 2));
}
const inJuan = () => mode() === 'scroll' && !BC.contains('voy') && !!M.juan;
ka.open = o => {
  const c = ka.cur; if (c && c.key === o.key && !o.auto && !o.keep) { ka.close(); return; } if (!o.auto) { M.people?.sel && M.people.drop(); if (M.playing) M.pause(); if (!menu.hidden && !DG.on('menu')) openMenu(false); shut(); }
  ka.cur = o; o.t0 = now(); o.openDate=M.nowDate();o.openEpoch=M.period.epoch(o.openDate);o.wasHere=M.period.has(o.key,o.openDate); ka.off = null; ka.sd = o.now ? sign.sd : 0; ka.dirty = true; ka.p = null; ka.moved = false; ka.on = false; for (const i of PROXY) $(i).hidden = i !== (o.proxy || 'event'); { const h = { event: $('v-t'), city: $('c-name'), mcard: $('mcard').querySelector('h3') }[o.proxy || 'event']; if (h) h.textContent = typeof o.t === 'string' ? o.t : o.t.textContent; } $('tip').hidden = true;
  mount(); M.dirty(); return o;
};
function mount() { const o = ka.cur; if (!o) return; M.onmap?.dress(o); ka.on = false; setX('x-k', ''); if (inJuan()) { kE.hidden = true; M.juan.open(o); } else { M.juan?.close(); build(o); kE.classList.remove('in'); kE.hidden = false; } }
ka.move = () => { ka.dirty = true; ka.off = null; if (ka.cur) mount(); else M.juan?.close(); };
/* 由人收起：阅读栏收成窄轴；浏览的卡连钉子一起松开 */
ka.fold = () => { if (inJuan()) DG.fold = true; else if (DG.on('ka')) DG.set('ka', false); ka.close(1); };
ka.unfold = () => { DG.fold = false; if (!DG.on('juan')) { ka.openNow(); return; } keepOpen(); };
const keepOpen = () => { const J = inJuan(), hush = !DG.clear(); if (hush) { if (ka.cur && DG.on(J ? 'juan' : 'ka') && ka.cur.auto) ka.close(1); return; } if (!ka.cur && main && DG.on(J ? 'juan' : 'ka') && !(J && DG.fold)) { const o = nowCard(); if (o) { o.auto = true; ka.open(o); } } if (DG.on('menu') && menu.hidden) openMenu(true); };
{ let pw = -1; setInterval(() => { DG.room = Z.w >= 1080 && !Z.sj; let w = 0; for (const e of [...PANES.map($), menu, ...DIAS.map($)]) if (e && DG.on(e.id) && (e.open === undefined ? !e.hidden : e.open && !e.matches(':modal'))) w = Math.max(w, e.offsetWidth + 14); if (DG.room && ka.cur && $('srcs').matches(':modal')) w = Math.max(w, $('srcs').offsetWidth + 14); /* 从卡片里打开史料出处：卡片往左让 */ if (w !== pw) { pw = w; ka.pw = w; R0.style.setProperty('--pw', w + 'px'); if (ka.cur && inJuan()) M.juan.size(); M.huds?.(); M.dirty(); } BC.toggle('ding-l', DG.on('layers')); keepOpen(); }, 250); }
ka.close = by => { const o = ka.cur; if (!o) return; if (!by && held(o)) { const e = $(o.proxy || 'event'); if (e.hidden) e.hidden = false; return; } ka.cur = null; ka.on = false; ka.b = ka.p = null; for (const i of PROXY) $(i).hidden = true; if (M.cards?.open) M.cards.hide(); setX('x-k', ''); M.juan?.close(); kE.classList.remove('in'); const k = ka.gen = (ka.gen || 0) + 1; setTimeout(() => { if (!ka.cur && ka.gen === k) { kE.hidden = true; kE.replaceChildren(); } }, still() ? 0 : 160); if (nudged) { nudged = false; M.nudge(0, 0); } sign.dirty = true; M.dirty(); };
{ const watch = new MutationObserver(() => { const o = ka.cur; if (o && $(o.proxy || 'event').hidden) ka.close(); }); for (const i of PROXY) watch.observe($(i), { attributes: true, attributeFilter: ['hidden'] }); }
/* 锚点：优先认图上画着的那枚记号，其次人物小像、国名，再其次按经纬度 */
function anchor(o) {
  if (o.now) { const p = main && M.S(...M.proj(...main.at)); return p && (p[2] ?? 1) > .1 ? [p[0], p[1], 21] : null; } const a = o.at || {};
/* 城点以当帧显示的标志为准，采用缩放重投影后的位置和实际半径。隐去时只计算卡片位置。 */
if(a.town && a.w){
 const q=M.mark.where('c:'+a.town);
 const p=M.S(...a.w);
 if((p[2]??1)<=.1 || p[0]<=-9000)return null;
 if(q && Number.isFinite(q[0]+q[1]) && Math.hypot(q[0]-p[0],q[1]-p[1])<28){
  return [q[0],q[1],Math.max(7,Math.min(26,(q[4]??q[2])+2))];
 }
 return [p[0],p[1],4];
}
  if (a.who) { const p = M.people.all.find(p => p.n === a.who), r = (M.VW<760?16:17.2*M.big())+2.6; 
    if (p && a.w) {
      const base = M.S(...(p.go && p.w ? M.proj(p.w[0], p.w[1]) : a.w));
      if(base[0]<=-9000||(base[2]??1)<=.1)return null;
      if(!(p.go&&p.xy&&p.pc&&p.al>.05))return [base[0],base[1],4,null,true];
      const c=[base[0]+p.pc[0]-p.xy[0],base[1]+p.pc[1]-p.xy[1]];
      if (c) return base[0] > -9000 && (base[2] ?? 1) > .1 ? [...c,r] : null;
    } }
  if (a.mark?.startsWith('b:')) {const m=M.battlePoint(a.mark.slice(2));if(m)return m;} if (a.mark) { const q = M.mark.where(a.mark); if (q) return [q[0], q[1], Math.max(7,Math.min(20,q[2]||10)+2)]; } if (a.lab) { const h = (M.named?.() || []).find(h => h.t === a.lab); if (h) return [h.x + h.w / 2, h.y + h.h / 2, h.w / 2 + 6, h]; } if (!a.w) return null; const p = M.S(...a.w); return (p[2] ?? 1) > .1 && p[0] > -9000 ? [p[0], p[1], 4, null, true] : null;
}
/* 从点按处认出锚点 */
const pick = (x, y) => { const q = M.mark.nearest(x, y, 20); if (q) return { mark: q[3], w: whereIs(q[0], q[1]) }; const w = whereIs(x, y); return { w }; };
ka.frame = (t, calm) => {
  if (ka.next && main?.key === ka.next && sign.p && calm) { ka.next = ''; ka.openNow(); } if (store.text !== undefined ? store.text || BC.contains('show') : BC.contains('show')) if (M.playing && !ka.cur && !BC.contains('fy-title') && !BC.contains('fy-none') && main && sign.p && sign.on && calm && t - sign.t > 600 && !BC.contains('chapter')) { const o = nowCard(); if (o) { o.auto = true; ka.open(o); } }
  /* 目录能打开任意年代的资料。随地图打开的卡片过期即收起，钉住的卡片可继续读，撤去引线。 */
  const o = ka.cur; if (!o) return;
  const HD=held(o), date=M.nowDate(), change=Math.abs(date-o.openDate)>1e-7;
  const activeKey=k=>M.period.has(k,date);
  const valid=o.layerLive?o.layerLive(date):o.timeKeys?o.timeKeys.every(activeKey):activeKey(o.key);
  if(valid)o.wasHere=true;
  const expired=!valid&&(change||o.wasHere);
  if(expired&&!HD){ka.close(1);return;}
  if(change && o.townSource && M.period.epoch(date)!==o.openEpoch){
    const c=o.townSource, xy=M.S(...o.at.w);
    // 只在跨月或当地资料更替时重绘，播放不因重绘而暂停。
    ka.refresh=true;
    try {
      if(c.flips)M.openCity(c);
      else M.world.history(c,xy[0],xy[1]);
    } finally {ka.refresh=false;}
    return;
  }
  if(change && o.key?.startsWith('g:') && o.c && !HD && M.period.epoch(date)!==o.openEpoch){ka.close(1);return;}
  const wait = t - o.t0, p = expired ? null : anchor(o); if (HD && !Z.sj && !inJuan()) { /* 钉住的卡停在右上角，不随图走 */ const w = kE.offsetWidth, h = kE.offsetHeight; if (!w) return; setMax(); ka.flat = true; ka.p = p; const b = ka.b = [Math.max(0, Math.min(Z.M, Z.w - w), Z.w - Z.M - w - (ka.pw || 0)), Z.M, w, h]; kE.style.transform = `translate(${b[0]}px,${b[1]}px)`; if (!ka.on) { ka.on = true; void kE.offsetWidth; kE.classList.add('in'); } setX('x-k', o.at?.town ? '' : p && p[0] > 0 && p[0] < b[0] - 30 ? (o.now ? '' : p[3] ? under(p[3]) : accent(p)) + toJuan(p, p[2], b) : ''); return; } if (HD && (!p || p[0] < 0 || p[1] < 0 || p[0] > Z.w || p[1] > Z.h)) { ka.on = true; ka.flat = true; ka.b = inJuan() ? M.juan.box() : ka.b; if (Z.sj && !inJuan()) kE.classList.add('in'); setX('x-k', ''); return; } if (o.wait && !(calm && wait > 250) && wait < 2200) { setX('x-k','');ka.p = null; return; }
  if (!p) { setX('x-k','');ka.p=null; if (wait > 2600 && !o.lost) o.lost = t; if (o.lost && t - o.lost > 400) ka.close(); return; } o.lost = 0; if (!Z.sj && (p[0] < -80 || p[1] < -80 || p[0] > Z.w + 80 || p[1] > Z.h + 80)) { ka.close(); return; } ka.p = p; const main1 = o.now, r = p[2]; if (M.freeView && (o.auto || main1)) ka.moved = true;
  if (inJuan()) { ka.on = true; const J = M.juan.box(); ka.b = J; ka.flat = true; if (!ka.moved && calm && J) { ka.moved = true; let dx = 0, dy = 0; if (Z.sj) { if (p[1] > J[1] - 60 || p[1] < 110) dy = (110 + J[1]) / 2 - p[1]; if (p[0] > Z.w - 50 || p[0] < 50) dx = clamp(p[0], 90, Z.w - 90) - p[0]; } else if (p[0] > J[0] - 64 && p[1] < J[1] + J[3] + 40) dx = J[0] - 64 - p[0]; if (dx || dy) { nudged ||= M.follow || Z.sj && M.globe().g >= 1; M.pan(dx, dy); } } setX('x-k', o.at?.town ? '' : (main1 ? '' : p[3] ? under(p[3]) : accent(p)) + (J && !Z.sj ? toJuan(p, r, J) : '')); return; }
  const same = !setMax() && ka.on, w = same ? PK[3] : kE.offsetWidth, h = same ? PK[4] : kE.offsetHeight; if (!w) return;
  if (Z.sj) { ka.flat = true; const top = Z.h - Z.G - h; kE.style.transform = ''; ka.b = [0, top, Z.w, h]; if (!ka.moved) { ka.moved = true; let dx = 0, dy = 0; if (p[1] > top - 70 || p[1] < 110) dy = (110 + top) / 2 - p[1]; if (p[0] > Z.w - 50 || p[0] < 50) dx = clamp(p[0], 90, Z.w - 90) - p[0]; if (dx || dy) { nudged ||= M.follow || M.globe().g >= 1; M.pan(dx, dy); } } if (!ka.on) { ka.on = true; kE.classList.add('in'); } setX('x-k', o.at?.town ? '' : main1 ? '' : p[3] ? under(p[3]) : accent(p)); return; }
  ka.flat = false; if (!ka.off || ka.dirty) { const S = soft(), ex = main1 || !sign.p ? [] : [sq(sign.p[0], sign.p[1], 40)], q = put(w, h, p, r, o.at?.lab ? 14 : 20, Math.min(44, h - 6), ex, main1 && sign.sd ? sign.sd : ka.dirty && ka.off ? ka.sd : 0, S); ka.dirty = false;
    let b = q.b; if (q.s >= 1e6 && !ka.moved) { /* 哪边都放不下：图平移一点，卡停在画面里 */ ka.moved = true; const right = p[0] < Z.w / 2, sd = q.sd = right ? 1 : -1, x = clamp(sd > 0 ? p[0] + r + 26 : p[0] - r - 26 - w, Z.M, Z.w - Z.M - w), y = clamp(p[1] - 44, Z.M, Z.h - Z.G - Z.R - 10 - h), nx = sd > 0 ? x - 26 - r : x + w + 26 + r, ny = clamp(p[1], y + 6, y + h - 6); nudged ||= M.follow || M.globe().g >= 1; M.pan(nx - p[0], ny - p[1]); b = [x - (nx - p[0]), y - (ny - p[1]), w, h]; } ka.off = [b[0] - p[0], b[1] - p[1]]; ka.sd = q.sd; }
  const b = ka.b = [Math.round(p[0] + ka.off[0]), Math.round(p[1] + ka.off[1]), w, h]; // 视口缩窄时，旧的图上偏移可能已把卡片带出屏幕。让引线与卡片共用最终位置。
  const edgeX = Math.max(0, Math.min(Z.M, Math.floor((Z.w - w) / 2)));
  b[0] = Math.max(edgeX, Math.min(b[0], Math.floor(Z.w - w - edgeX)));
  b[1] = Math.max(Math.round(Z.M), Math.min(b[1], Math.round(Z.h - Z.G - Z.R - 8 - h))); kE.style.transform = `translate(${b[0]}px,${b[1]}px)`; if (!ka.on) { ka.on = true; void kE.offsetWidth; kE.classList.add('in'); } setX('x-k', o.at?.town ? '' : lead(p, r, b, ka.sd) + (main1 ? '' : p[3] ? under(p[3]) : accent(p)));
};
/* 金线牵到书卷：能平着过去就平着；路上有题签、记号，或高低不在书卷上下沿之间，便先直上直下，再平着过去 */
const X0 = (p, r, J) => J[0] - p[0] - r, names = p => soft().filter(b => b[4] !== 1.4 && !(p[0] > b[0] - 4 && p[0] < b[0] + b[2] + 4 && p[1] > b[1] - 4 && p[1] < b[1] + b[3] + 4)).map(b => swell(b, 2));
function toJuan(p, r, J) {
  if (X0(p, r, J) > 300 * Z.u) return ''; /* 距离太远时由城标颜色定位 */ const block = [...names(p), sign.on && sign.b && swell(sign.b, 5), !pin.hidden && sign.p && !ka.cur.now && Math.hypot(sign.p[0] - p[0], sign.p[1] - p[1]) > 30 && sq(sign.p[0], sign.p[1], 27), HUD[0] && $('title').offsetWidth && HUD[0]].filter(Boolean), X = J[0], folk = (M.people?.all || []).filter(q => q.al > .2 && q.pc && Math.hypot(q.pc[0] - p[0], q.pc[1] - p[1]) > 24).map(q => sq(q.pc[0], q.pc[1], 22)), y0 = Math.round(p[1]) + .5, x0 = Math.round(p[0]) + .5, lo = J[1] + 24, hi = J[1] + J[3] - 24, v = p[3] ? p[3].h / 2 + 5 : r + 3; let d = '';
  for (const shy of [block.concat(folk), block]) { const free = b => !shy.some(o => lap(o, b) > 0); /* 先连人物小像也让开，让不开再从像下穿过 */
  if (y0 > lo - 20 && y0 < hi + 20 && p[0] + r + 24 < X && free([p[0] + r, y0 - 1, X - p[0] - r, 2])) d = `M${p[0] + r + 3} ${y0}H${X}`;
  else { const at = [lo, hi, ...block.flatMap(o => [o[1] - 10, o[1] + o[3] + 10])].filter(y => y >= lo && y <= hi && Math.abs(y - y0) > v + 6).sort((a, b) => Math.abs(a - y0) - Math.abs(b - y0)); if (p[0] + 24 < X) for (const q of at) { const y = Math.round(q) + .5, s = y > y0 ? 1 : -1; if ((shy === block || Math.abs(y - y0) < v + 110) && free([p[0] - 1, Math.min(y, y0 + s * v), 2, Math.abs(y - y0) - v]) && free([p[0], y - 1, X - p[0], 2])) { d = `M${x0} ${y0 + s * v}V${y}H${X}`; break; } } } if (d) break; }
  return d && thread(d);
}
const under = h => `<path d="M${h.x} ${h.y + h.h + 3}H${h.x + h.w}" stroke="${JN}" stroke-width="1.5"/>`;
/* 手机上往下拖便收起 */
{ let y0 = null; kE.addEventListener('touchstart', e => { y0 = Z.sj && !(e.target.closest('.bd') && kE.querySelector('.bd').scrollTop > 0) ? e.touches[0].clientY : null; }, { passive: true }); kE.addEventListener('touchmove', e => { if (y0 !== null) kE.style.translate = `0 ${Math.max(0, e.touches[0].clientY - y0)}px`; }, { passive: true }); kE.addEventListener('touchend', e => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 60) ka.fold(); kE.style.translate = ''; y0 = null; }); }

/* ---------- 各种地点的内容 ---------- */
const battleOf = q => M.battle?.list.find(b => b.id === (q.b || q.id || q.t)), srcDeed = w => window.SRC?.[w.c ? 'e:' + w.id : 'w:' + w.t], SB = (t, f) => btn(t, f, 's');
/* 大事 */
function deedCard(q, x, y) { const w = q.src || q, b = battleOf(w), tale=window.STORIES?.find(t=>t.t===w.t&&M.mark.due(t.id,M.nowDate())); return { key: 'e:' + w.key, at: x === undefined ? { w: M.proj(...w.at) } : { mark: 'e:' + w.key, w: M.proj(...w.at), r: 13 }, g: w.g, s: [w.c?(w.d>=1690&&w.p&&w.t.startsWith(w.p)?w.r.split('　').at(-1):w.r):w.p||w.r,w.h&&w.h!==w.t?w.t:''].filter(Boolean).join('　'), t: w.h || w.t, body: para(w.x), foot: [b && btn('战役演示', () => M.battle.open(b.id), 'm'), tale && btn('看风物',()=>ka.tale(tale.id),'m'), srcDeed(w) && SB('史料出处', () => M.srcOfNews(w))] }; }
const tongRow = w => { if (!w || Z.heng) return null; const r = btn('', () => { ka.close(); M.toEvent(w, undefined, true); ka.openNow(); }, 'tq'); r.append(el('span', '', '同一时期的别处'), el('b', '', w.h || w.t), el('em', '', w.g)); return r; };
const nowCard = () => { if (!main) return null; const o = deedCard(main); o.key = 'now:' + main.key; o.now = true; o.tong = tongRow(side); return o; };
ka.tong = w => { const o = ka.cur; if (!o?.now) return; const n = tongRow(w); if (o.tong?.textContent === n?.textContent) return; const old = o.tong; o.tong = n; if (old?.isConnected) n ? old.replaceWith(n) : old.remove(); };
ka.openNow = hand => {
  if (M.voyage?.on) return;
  if (ka.cur?.now) { if (hand) ka.close(); return; }
  if (M.playing) M.pause();
  if (B.dataset.ui !== 'scroll' && (!sign.q || sign.q.key !== main?.key || !sign.p || sign.v > 150)) {
    // 旧的延时回调不能替下一件开卡，镜头未到时先等待定位。
    const key = ka.next = main?.key;
    M.dirty();
    clearTimeout(ka.openTimer);
    ka.openTimer = setTimeout(() => {
      if (!key || ka.next !== key || main?.key !== key || ka.cur) return;
      ka.next = '';
      const o = nowCard();
      if (o) { o.wait = true; ka.open(o); }
    }, 900);
    return;
  }
  const o = nowCard(); if (o) ka.open(o);
};
ka.deed = (w, x, y) => { if (main && (main.src || main) === (w.src || w)) return ka.openNow(true); ka.open(deedCard(w, x, y)); };
if (M.war) { const o = M.war.battle; M.war.deed = (q, x, y) => { const b = battleOf(q); if (main && (main.src || main) === (q.src || q)) ka.openNow(true); else b ? o(b.id, x, y) : ka.deed(q, x, y); }; }
/* 专题图、战役、航线等处原来的小卡：题头分成日期与灰字，图与两方各归其位 */
const TH = 'sarhu ningyuan songjin shanhai yangzhou lidingguo yunnan changjiang taiwan penghu baishan breitenfeld lutzen rocroi naseby fourdays hara vienna nagashino pingrang sekigahara lepanto gravelines luliang bozhou yakesa'.split(' ');
ka.note = (kind, title, body, foot, x, y, revision) => {
  body = body.filter(Boolean); foot = foot.filter(Boolean); const [g, ...s] = String(kind || '').split('　'), plan = body.find(b => b.classList?.contains('plan')), bt = plan && M.battle.list.find(b => b.name === title); if (bt) { /* 战役：小图、两方各半，一段经过 */ const i = TH.indexOf(bt.id), ps = body.filter(b => b.tagName === 'P'), foes = body.find(b => b.classList?.contains('foes')); let pic = plan;
 const j=['ningxia','pyongyang'].indexOf(bt.id);
 const u2=["liaoshen","jiangyin","kasr","tennoji","breda","guara","samugarh"].indexOf(bt.id);
 const u3=["macau","daling","julu","jiaxian","haengju","haldi","batavia","kircholm","marston","curalaba","mbwila"].indexOf(bt.id);
 const u4=["gule","liaoluo","beijing","tongguan45","xinhui","wlbt","jinju","hormuz","mborore","kombi","dunes","saraighat","quebec","poltava"].indexOf(bt.id);
 if(u4>=0){pic=el('div','pt');pic.style.backgroundImage='url("'+M.asset('art/round4-battles.ec6065936cb77a69.webp')+'")';pic.style.backgroundSize='1400% 100%';pic.style.backgroundPosition=(u4*100/13)+'% 0';}
 else if(u3>=0){pic=el('div','pt');pic.style.backgroundImage='url("'+M.asset('art/round3-battles.8c42a26eedb495ff.webp')+'")';pic.style.backgroundSize='1100% 100%';pic.style.backgroundPosition=(u3*100/10)+'% 0';}
 else if(u2>=0){pic=el('div','pt');pic.style.backgroundImage='url("'+M.asset('art/round2-battles.fa5bf6e8cd163636.webp')+'")';pic.style.backgroundSize='700% 100%';pic.style.backgroundPosition=(u2*100/6)+'% 0';}
 else if(j>=0){pic=el('div','pt');pic.style.backgroundImage='url("'+M.asset('art/wanli-battles.0b92b70d20d838b6.webp')+'")';pic.style.backgroundSize='200% 100%';pic.style.backgroundPosition=(j*100)+'% 0';}
 else if (i >= 0) { pic = el('div', 'pt'); pic.style.backgroundImage = `url("${M.asset('art/battles-th.webp')}")`; pic.style.backgroundPosition = `${i % 6 * 20}% ${Math.floor(i / 6) / (Math.ceil(TH.length / 6) - 1) * 100}%`; } body = [pic, foes, ...fold(ps.map(p => { p.className = 't'; return p; }))]; }
  else body = body.map(b => { if (b.tagName === 'P' && !b.className) b.className = 't'; return b; }); foot = foot.map(b => { if (b.textContent === '史料出处') b.classList.add('s'); return b; }).sort((a, b) => a.classList.contains('s') - b.classList.contains('s'));
  if(revision && revision===ka.cur && revision.proxy==='mcard'){
    Object.assign(revision,{key:'n:'+title+kind,t:title,g,s:s.join('　').trim(),body,foot});
    $('mcard').querySelector('h3').textContent=title;
    if(inJuan())M.juan.open(revision);
    else {build(revision);ka.dirty=true;kE.classList.add('in')}
    M.dirty();return;
  }
  ka.open({ key: bt ? 'b:' + bt.id : 'n:' + title + kind, at: bt ? { mark: 'b:' + bt.id, w: M.proj(...bt.at), r: 17 } : x === undefined || !(x > 0) ? { w: whereIs(Z.w / 2, Z.h * .42) } : pick(x, y), g, s: s.join('　').trim(), t: title, body, foot, proxy: 'mcard', wait: bt && ka.fly });
};
/* 城邑：沿革是一条按年比例分段的归属横条，点一段到那一年 */
const borderSources={"ming":["《明史》卷三一五","https://zh.wikisource.org/zh-hans/明史/卷315"],"dian":["《滇系》卷三十六","https://www.shidianguji.com/book/NLG312001084570/chapter/1ligdymjjble7"],"meng":["《方志里的普洱》第十五期","https://peds.gov.cn/ne/zx_nr.asp?id=7032"],"xi":["《方志里的普洱》第十六期","https://peds.gov.cn/ne/zx_nr.asp?id=7033"],"li":["《清史稿》卷二二四","https://www.shidianguji.com/book/LS0025/chapter/1kt95ntvvd3xy"],"kham":["《清史稿》卷五一三","https://zh.wikisource.org/zh-hans/清史稿/卷513"],"fang":["《读史方舆纪要》卷一一九","https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷一百十九"],"long":["《天下郡国利病书》陇川宣抚司","https://www.shidianguji.com/book/SBCK421/chapter/SBCK421_374"],"che":["《大清一统志》卷三七七","https://zh.wikisource.org/zh-hans/欽定大清一統志_(四庫全書本)/卷377"],"seal":["车里宣慰使司印","https://www.neac.gov.cn/seac/c103108/202104/1144794.shtml"]},borderRefs={"木邦":"ming li","孟养":"ming fang","孟密":"dian ming fang","八莫":"fang ming","陇川":"long ming","猛卯":"long fang","干崖":"ming fang","孟连":"meng xi ming","理塘":"kham","巴塘":"kham","车里":"ming che seal","勐腊":"li","景栋":"li ming"},borderText={"木邦":["1584年，明军击退缅军，立罕钦。1606年，缅军围城，明朝援兵未至，木邦城陷。","In 1584 Ming forces repelled the Burmese army and installed Han Qin. In 1606 Hsenwi fell before Ming relief could arrive.","1584年、明軍はビルマ軍を退け、罕欽を立てた。1606年、明の援軍が届かぬうちに木邦は陥落した。","1584년 명군이 버마군을 물리치고 한흠을 세웠다. 1606년 명의 원군이 도착하기 전에 목방이 함락되었다."],"孟养":["1583年，思威率部归明。两年后，明廷在孟养设长官司。1604年，缅军攻入，思轰败亡。","Si Wei submitted to the Ming in 1583. Two years later the court established a native office at Mohnyin. In 1604 Burmese forces invaded and Si Hong died in defeat.","1583年に思威が明に帰順し、翌々年に孟養長官司が置かれた。1604年、ビルマ軍が侵入し、思轟は敗死した。","1583년 사위가 명에 귀순했다. 2년 뒤 명은 맹양에 장관사를 두었다. 1604년 버마군이 쳐들어오자 사굉은 패하여 목숨을 잃었다."],"孟密":["思忠归明后又投缅甸，明廷改由其母罕烘掌印。1588年，缅军攻下孟密，罕烘率家人退往孟广。","When Si Zhong switched allegiance back to Burma, the Ming entrusted the seal of office to his mother Han Hong. In 1588 she fled with her family to Mengguang as Momeik fell.","思忠が明に帰順したのち再びビルマ側につくと、明は母の罕烘に印を託した。1588年、孟密は陥落し、罕烘は一族を率いて孟広に逃れた。","사충이 명에 귀순했다가 다시 버마로 돌아서자 명은 그의 어머니 한홍에게 관인을 맡겼다. 1588년 맹밀이 함락되자 한홍은 가족을 이끌고 맹광으로 피신했다."],"陇川":["万历初年，岳凤借缅军之力控制陇川。明军收复陇川后，多思顺出任宣抚使，多俺驻猛卯。","Early in the Wanli reign, Yue Feng took control of Longchuan with Burmese support. After the Ming recovered it, Duo Sishun took office and Duo An was stationed at Mong Mao.","万暦初年、岳鳳はビルマ軍の力で隴川を支配した。明軍の奪回後、多思順が宣撫使となり、多俺は猛卯に駐屯した。","만력 초 악봉은 버마군의 도움으로 농천을 장악했다. 명군이 수복한 뒤 다사순이 선무사를 맡았고 다엄은 멍마오에 주둔했다."],"猛卯":["猛卯又作孟卯。明军收复陇川后，陇川宣抚司同知多俺驻在这里。","Duo An, deputy to the Longchuan chieftain, was stationed here after Ming forces recovered Longchuan.","猛卯は孟卯とも書く。明軍が隴川を奪回したのち、隴川宣撫司同知の多俺がここに駐屯した。","멍마오는 孟卯라고도 썼다. 명군이 농천을 되찾은 뒤 농천선무사 동지 다엄이 이곳에 주둔했다."],"干崖":["万历初年，木邦罕拔夺得干崖的印信，交给妹妹罕氏。1582年，岳凤攻破干崖，印信再度易手。","Early in the Wanli reign, Han Ba of Hsenwi seized the seal of Ganya and gave it to his sister. It changed hands again when Yue Feng took Ganya in 1582.","万暦初年、木邦の罕抜は干崖の印を奪い、妹の罕氏に渡した。1582年に岳鳳が干崖を攻め落とし、印は再び持ち主を変えた。","만력 초 목방의 한발이 간애의 관인을 빼앗아 여동생에게 주었다. 1582년 악봉이 간애를 함락시키면서 관인의 주인이 다시 바뀌었다."],"孟连":["明代称孟琏。1585年，明廷复设长官司，辖地包括今西盟一带。1662年，孟连土官归清，1709年升为宣抚司。","The Ming restored the native office here in 1585. Its territory included present-day Ximeng. The chieftain submitted to the Qing in 1662. In 1709 the office became a pacification office.","明代には孟璉と呼ばれた。1585年に長官司が再設され、今の西盟一帯も管轄した。1662年に土官が清に帰順し、1709年に宣撫司に昇格した。","명대에는 孟璉으로 적었다. 1585년 장관사를 다시 두었고 지금의 시멍 일대도 관할했다. 1662년 토관이 청에 귀순했고 1709년 선무사로 승격되었다."],"巴塘":["1719年，巴塘头人罗布阿旺归附清廷，受授土职，比理塘晚一年。两地的土司按例都从当地头人中选任。","In 1719 the Qing court granted office to the chief of Batang, a year after Litang. In both places local headmen were eligible for appointment.","1719年、巴塘の首長が清に帰順し、理塘の翌年に土職を授かった。両地の土司は地元の首長から選ばれた。","1719년 바탕의 수장이 청에 귀순하여 리탕보다 한 해 늦게 관직을 받았다. 두 곳 모두 현지 수장 중에서 토사를 뽑았다."],"勐腊":["李定国退到勐腊，曾派人向车里、暹罗等地求援。1662年，他得知永历帝遇害，不久病逝。","Li Dingguo withdrew to Mengla and sent envoys to Cheli and Siam for help. In 1662 he fell ill and died soon after learning of the Yongli Emperor’s death.","勐臘に退いた李定国は車里やシャムなどに援軍を求めた。1662年、永暦帝の死を知り、ほどなく病没した。","멍라로 물러난 이정국은 거리와 시암 등에 원군을 요청했다. 1662년 영력제가 살해되었다는 소식을 듣고 얼마 뒤 병으로 세상을 떠났다."]};
ka.city = (c, x, y) => {
  const sp = c.spot, tw = M.cards?.town(c.key, sp), f = tw?.f, ps = f ? [...f.querySelectorAll('p.x')] : [], w = sp ? M.proj(sp.lon, sp.lat) : whereIs(x, y), yr = r => parseInt(r[0]) || 1571, rows = c.rows, folk = f ? [...f.querySelectorAll('.folk')] : [], then = f?.querySelector('.then'); ps.forEach(p => { p.className = 't'; });
  const yg = el('div', 'yg'); { const br = el('div', 'b'), lb = el('div', 'l'), few = rows.length < 4; rows.forEach((r, i) => { const a = yr(r), b = rows[i + 1] ? yr(rows[i + 1]) : 1723, wd = Math.max(1.5, (b - a) / 152 * 100), go = () => { M.townJump59(r);
      // 同月乃至同日换手也要在下一帧重读卡头，等地块和城标先按新时刻更新。
      if(ka.cur?.townSource){ka.cur.openDate=-1;ka.cur.openEpoch=-1;} }, s = btn('', go); s.style.flex = `${wd} 1 0`; s.style.background = r[2]; s.title = r[1]; s.setAttribute('aria-label', r[0] + '　' + r[1]); br.append(s); const t = btn('', go); const i2 = el('i'); i2.style.background = r[2]; t.append(i2, el('b', '', r[1]), el('span', '', r[0])); lb.append(t); }); yg.append(br, lb); if (!few) yg.classList.add('many'); }
  const kin = [...folk.flatMap(p => [...p.querySelectorAll('button')]).map(b => { b.className = 'lk'; return b; })]; for (const [t, g] of M.topics?.of(c.key) || []) if (!kin.some(b => b.textContent === t)) kin.push(link(t, () => { ka.close(); g(); })); const own = c.own && M.cards?.find(c.own[0], c.own[1]); let s = null; if (c.own?.[0]) { const isPost=c.own[1]==='Q.ks'||c.own[1]==='Q.tf';s = own?btn('', () => M.cards.show(own, x, y)):el('span',''); s.className = 'lk0'; s.append(el('span', '', isPost?'驻军':c.own[2] ? '此时是' : '此时属于'), el('b', '', isPost?'清军':c.own[2] || c.own[0])); }
  // 城镇卡先列六人。把开关放在新增姓名之前，展开后可直接用键盘继续选人。
  if (kin.length > 6) {
    const more = kin.splice(6);
    const labels = {en:['More','Show less'], ja:['もっと見る','閉じる'], ko:['더 보기','접기']};
    const show = open => {
      const [expand,collapse] = labels[M.lang()] || [M.tr('更多'), M.tr('收起')];
      toggle.textContent = open ? collapse : expand + ' (+' + more.length + ')';
      toggle.setAttribute('aria-expanded', String(open));
    };
    const toggle = raw(link('', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      if (open) toggle.after(...more); else more.forEach(b => b.remove());
      show(open); ka.dirty = true; M.dirty();
    }));
    show(false); kin.push(toggle);
  }
  const border=borderRefs[c.key],entry=borderText[c.key];
  const sources=border?border.split(' ').map(k=>({b:borderSources[k][0],u:borderSources[k][1]})):[];
  if(entry){
    const short=el('p','t',M.lang()==='zh'?M.tr(entry[0]):entry[{en:1,ja:2,ko:3}[M.lang()]]||entry[0]);
    ps.push(short);
  }
  const src = M.srcOfCity?.(c.key,border?[...(tw?.refs||[]),...sources]:tw?.refs);
  const srcs = src || (border&&M.srcList?()=>M.srcList(c.name,[...(tw?.refs||[]),...sources]):tw?.src);
  ka.open({ key: 'c:' + c.name, auto:!!ka.refresh, townSource:sp, hd: 'c:' + (sp?.name || c.key) /* hudong：分享与表情用的编号。图上的名字随年份改，又有同名的城，所以另用本名 */, at: { w, r: 11, town:sp?.name || c.key }, g: c.type, s, t: c.name, proxy: 'city', body: [...fold(ps,tw?.refs ? 2 : 1), yg, dl([[then ? then.firstElementChild.textContent : '', then ? [el('span', '', then.lastElementChild.textContent)] : []], ...M.world.townLinks55(c.key,c.own).map(([heading,t,to])=>[heading,[to?link(t,()=>M.cards.show(to,x,y)):el('span','',t)]]), ['人物', kin], ['风物', (c.tale || []).filter(q=>M.period.has('t:'+q.id)).map(q => link(q.t, () => ka.tale(q.id)))], ...c.here.slice(-4).map(q => { const t = el('dt', '', q.g); return [t, [link(q.h || q.t, () => { M.toEvent(q, undefined, true); ka.openNow(); })]]; })])], foot: [srcs && SB('史料出处', srcs)] });
  const current=ka.cur, language=M.lang();
  if (!ka.refresh && current?.townSource === sp && sp && M.loadTx &&
      (!window.TX?.[language] || !window.TXMAP) && (!ps.length || !srcs)) {
    M.loadTx().then(()=>{
      if (ka.cur!==current || M.lang()!==language || !window.TX?.[language] || !window.TXMAP) return;
      ka.refresh=true;
      try { ka.city(c,x,y); } finally { ka.refresh=false; }
    });
  }
};
/* 风物 */
ka.tale = (id, x, y) => {
  const q = window.STORIES?.find?.(q => q.id === id) || (typeof STORIES !== 'undefined' && STORIES.find(q => q.id === id)); if (!q) return; const c = M.world.cities.find(c => c.tale?.some(t => t.id === id)), im = el('div', 'pt'); im.style.backgroundImage = `url("${M.asset('art/' + id + '.webp')}")`; im.style.backgroundSize = 'cover';
  ka.open({ key: 't:' + id, at: { mark: 't:' + id, w: c ? [c.x * 5, c.y * 5] : whereIs(x, y), r: 14 }, g: q.n, s: [q.g,q.r].filter(Boolean).join('　'), t: q.t, body: [im, ...para(q.x)], foot: [btn('看风物', () => M.story.open(id), 'm'), q.s && SB('史料出处', () => M.srcList(q.t, [{ b: q.s, q: q.q }]))], wait: ka.fly });
};
/* 人物 */
ka.person = (n, x, y) => {
  const p = M.people.all.find(p => p.n === n); if (!p) return; const q = p.q, hd = el('div', 'hd'), sub = el('p', 'sub'); if (q.img) { const i = el('img', 'pic'); i.alt = ''; i.src = M.asset('sages/' + q.img); hd.append(i); } sub.append(el('span', '', q.kind || ''), el('em', '', q.p || p.s[0].p), ...(q.pic ? [el('em', 'by', `${q.pic.k}　${q.pic.b}`)] : [])); hd.append(sub); const text = q.x || q.sub || '';
  ka.open({ key: 'p:' + n, who: n, at: { who: n, w: p.w ? M.proj(p.w[0], p.w[1]) : M.proj(p.s[0].lo, p.s[0].la), r: 20 }, g: (q.yFull || `${Math.floor(q.y[0])}至${Math.floor(q.y[1])}年`), t: n, body: [hd, ...fold(para(text))], foot: [btn('足迹', () => { ka.close(); M.people.select(n); }, 'm'), btn('生平', () => { ka.close(); M.topics[q.topic ? 'topic' : 'sage'](q.topic || n); }, 'm'), q.s?.length && SB('史料出处', () => M.srcList(n, q.s))], wait: ka.fly });
};
/* 国家与地区：cardui.js 已按年份写好的一框，照抄过来；连带的宗教、文化也用这一张 */
function nationSpec(o) {
  const g = i => $(i), tx = e => e.textContent, two = (a, b) => btn(a, b, 'lk'), copy = b => { const c = two(tx(b), () => { b.click(); }); const r = b.closest('[data-raw]') || b.querySelector('[data-raw]'); if (r) raw(c); return c; }, ps = [...g('n-x').querySelectorAll('p')].map(p => { const e = el('p', 't', tx(p)); if ('raw' in p.dataset) raw(e); return e; }), rows = [];
  if (!g('n-dl').hidden) { const c = [...g('n-dl').children]; for (let i = 0; i < c.length; i += 2) { const b = c[i + 1].querySelector('button'), sm = c[i + 1].querySelector('small'); rows.push([tx(c[i]), [b ? copy(b) : el('span', '', tx(c[i + 1].firstElementChild)), ...(sm ? [el('small', '', tx(sm))] : [])]]); } } if (!g('n-more').hidden) for (const p of g('n-more').querySelectorAll('.folk')) rows.push([tx(p.firstElementChild), [...p.querySelectorAll('button')].map(copy)]); if (!g('n-ev').hidden) for (const li of g('n-ev').children) rows.push([tx(li.firstElementChild), [two(tx(li.lastElementChild), () => { li.lastElementChild.click(); ka.openNow(); })]]);
  const im = g('n-flag').hidden ? null : g('n-flag').querySelector('img,canvas'); let flag = null; if (im) { flag = im.cloneNode(true); if (im.tagName === 'CANVAS') { flag = null; } else { flag.className = 'fq'; if (!im.src) { const k = setInterval(() => { if (im.src) { flag.src = im.src; clearInterval(k); } }, 120); setTimeout(() => clearInterval(k), 6000); } } }
  const full = tx(g('n-f')), t = g('n-t').firstElementChild ? raw(el('span', '', tx(g('n-t')))) : tx(g('n-t')); { const had = new Set(); for (let i = 0; i < rows.length; i++) { const k = rows[i][0]; if (/宗教|文化/.test(k) && had.has(k)) rows.splice(i--, 1); else had.add(k); } } const first=dl(rows.splice(0,Number(g('n-dl').dataset.asof||0)));
  if(first)first.className='asof57';
  return { ...o, g: tx(g('n-kind')), s: [tx(g('n-yr')), full].filter(Boolean).join('　'), t, flag, body: [...(first?[first]:[]), ...fold(ps), dl(rows)], foot: [!g('n-back').hidden && btn('返回', () => g('n-back').click(), 'm'), !g('n-src').hidden && SB('史料出处', () => g('n-src').click())] };
}
ka.nation = (c, x, y) => { const L = c.lab, old = ka.cur; let at = L ? { lab: L.t, w: whereIs(L.x + L.w / 2, L.y + L.h / 2) } : x > 0 ? { w: whereIs(x, y) } : null; if (!at) { const h = (M.named?.() || []).find(h => M.cards.find(h.t) === c.n); at = h ? { lab: h.t, w: whereIs(h.x + h.w / 2, h.y + h.h / 2) } : old?.at || { w: whereIs(Z.w / 2, Z.h * .42) }; } if (old?.now) at = at.w ? at : { w: M.proj(...main.at) }; const o = nationSpec({ key: 'g:' + c.n, at, proxy: 'nation', c }); if (old?.key === o.key) { $('nation').hidden = true; ka.close(); return; } ka.open(o); };
// 搜索可直接翻到城邑和政权卡中附载的小传、宗教、文化，沿用卡片的出处、折叠和链接。
ka.searchArticle = (kind, [title,text], sources, links, label) => {
  const at = { w: whereIs(Z.w / 2, Z.h * .42) };
  const ps = text.split(/\n+/).filter(Boolean).map(t=>{
    const p = el('p','t',t);
    return M.lang()==='zh'?p:raw(p);
  });
  const body = [...fold(ps),dl([[label,links]])].filter(Boolean);
  const src = () => M.srcList(title, sources.map(u=>{
    const m = /^https?:\/\/([\w-]+)\.wikipedia\.org\/wiki\/(.+)$/.exec(u);
    let t = m?m[2].replace(/_/g,' '):u.replace(/^https?:\/\//,'').slice(0,70);
    try{ t=decodeURIComponent(t); }catch{}
    return {b:m?'Wikipedia ('+m[1]+'): '+t:t,u,n:''};
  }));
  ka.open({key:'h:'+title,at,keep:1,g:kind,t:raw(el('span','',title)),body,
    foot:sources?.length?[SB('史料出处',src)]:[]});
};

ka.leaf = title => { const at = ka.cur?.at || { w: whereIs(Z.w / 2, Z.h * .42) }; ka.open(nationSpec({ key: 'h:' + title, at, proxy: 'nation', keep: 1 })); };
ka.fresh = () => { const o = ka.cur; if (!o || o.proxy !== 'nation' || !o.key.startsWith('g:')) return; const n = nationSpec({ key: o.key, at: o.at, proxy: 'nation', c: o.c }); Object.assign(n, { t0: o.t0 }); M.onmap?.dress(n); ka.cur = n; if (inJuan()) M.juan.open(n); else { build(n); kE.classList.add('in'); } };
/* 从年表、目录、别的卡片里点一件：镜头过去，在当地开卡 */
const fly = f => { ka.fly = true; try { f(); } finally { ka.fly = false; } };
ka.toPerson = n => { const p = M.people.all.find(p => p.n === n); if (!p) return; ka.close(); shut(); const d = M.nowDate(), y = d > p.born + 15 && d < p.end ? d : clamp(p.q.d || (p.s.find(s => s.y >= Math.max(1571.3, p.born + 15)) || { y: p.end }).y, 1571.1, Math.max(1571.2, Math.min(1722.97, p.end))), w = M.people.where(p, y) || [p.s[0].lo, p.s[0].la]; M.goto(w[0], w[1], clamp(M.cam.z, 1.7, 3), y + .02); p.w = null; fly(() => ka.person(n)); if (ka.cur) ka.cur.at.w = M.proj(w[0], w[1]); };
ka.toBattle = b => { const e = M.idx[b.id], w = e !== undefined ? M.world.china[e] : M.world.news.find(w => w.b === b.id); ka.close(); M.pause(); if (w) M.visit(w); const y = +(/\d{4}/.exec(b.ad || b.date) || [0])[0]; M.goto(b.at[0], b.at[1], clamp(M.cam.z, 1.5, 3), M.period.has('b:'+b.id) ? 0 : (M.period.span('b:'+b.id)?.[0]??y+.5)); setTimeout(() => fly(() => M.war.battle(b.id))); };
ka.toTale = q => { const c = M.world.cities.find(c => c.tale?.some(t => t.id === q.id)), y = M.taleOf(q.id); ka.close(); if (c) M.goto(c.lon, c.lat, 2.1, y && !M.period.has('t:'+q.id) ? y[2]+Math.min(.04,(y[3]-y[2])/2) : 0); fly(() => ka.tale(q.id)); };

/* ---------- 指到时的小签 ---------- */
function tip(b) { // 名在前，象牙色；地名、日期一类在后，灰色；贴着所指之物的右边，放不下换左边
  const t = $('tip'); t.className = 'xq'; if (!t.querySelector('b')) { const [a, ...r] = t.textContent.split('　').filter(Boolean), dated = /^(\d{3,4}|十|公元)/.test(a || '') && r.length; t.replaceChildren(el('b', '', dated ? r[0] : a || ''), ...(dated ? [el('span', '', a)] : r.length ? [el('span', '', r.join('　'))] : [])); } t.hidden = false; const w = t.offsetWidth, h = t.offsetHeight, x = b[0] + b[2] + 8 + w > Z.w - 8 ? b[0] - 8 - w : b[0] + b[2] + 8, y = clamp(b[1] + b[3] / 2 - h / 2, 8, Z.h - Z.G - Z.R - h - 4); t.style.left = Math.max(8, x) + 'px'; t.style.top = y + 'px';
}
let labOn = ''; $('dy').addEventListener('pointermove', e => { const h = !e.buttons && e.pointerType === 'mouse' && $('tip').hidden && !BC.contains('show') ? M.labelAt?.(e.clientX - M.SX, e.clientY - M.SY) : null, k = h ? h.t : ''; if (k === labOn) return; labOn = k; const g = $('x-h'); g._s = null; g.innerHTML = h ? `<path class="hx" pathLength="1" d="M${h.x} ${h.y + h.h + 3}H${h.x + h.w}" stroke="${JN}" stroke-width="1.5"/>` : ''; }); $('dy').addEventListener('pointerleave', () => { labOn = ''; $('x-h').innerHTML = ''; }); $('dy').addEventListener('pointerdown', () => { labOn = ''; $('x-h').innerHTML = ''; });

/* ---------- 图例：阅读时左下露一排色块，点开成列；专题图的图例两套都露在左下 ---------- */
const nw = $('now'); stage.append(nw); { const b = btn('', () => { const v = nw.classList.toggle('on'); b.setAttribute('aria-label', v ? '收起图例' : '展开图例'); M.huds(); M.dirty(); }); b.id = 'lgb'; b.setAttribute('aria-label', '展开图例'); nw.prepend(b); $('now-l').addEventListener('click', () => b.click()); }
new MutationObserver(() => { nw.classList.toggle('zt', $('lg-reg').parentElement === nw); M.huds?.(); }).observe(nw, { childList: true });

/* ---------- 样式 ---------- */
const HALO = w => `-webkit-text-stroke:${w}px rgba(9,15,29,.86);paint-order:stroke fill;text-shadow:none`;
const PANE = '#stage :is(#mapbox,#voybox,#topic,#vy-side,#vy-all)', DLG = ':is(#chron,#wars,#setup,#texts,#srcs,#songs,#sou)';
const CSS = `
:root{--mo:#0a1120;--ka:rgba(10,17,32,.965);--jin:#e2c482;--ya:#f7efdc;--hui:#bdb7a4;--xi:rgba(226,196,130,.26);--ink:var(--mo);--au:var(--jin);--mute:var(--hui);--rule:var(--xi);--dong:200ms cubic-bezier(.2,.7,.2,1);--fit:1;--top:calc(var(--G) + var(--R) + 10px)}
:root:is([data-face=li],[data-face=kai],[data-face=ma],[data-face=wen],[data-face=xing],[data-face=cao]){--fit:.94}:root[data-face=li]{--fit:.87}
#stage :is(#shade,.sk-shade,#leaf,#when,#track,#opts){display:none!important}#event,#city,#nation,#mcard{display:none!important}
#stage button{cursor:pointer}
/* 图题 */
#stage #title{left:var(--M);top:var(--M);max-width:none;z-index:5;writing-mode:vertical-rl;pointer-events:none}#stage #title h1{font:900 44px/1 var(--display);letter-spacing:.16em;color:var(--jin);${HALO(5)}}#stage #title p{font-size:12.5px;line-height:1;letter-spacing:.24em;margin:4px 8px 0 0;font-weight:600;color:var(--ya);${HALO(3)}}.ai #stage #title h1{font-size:36px}
:root.hz #stage #title{writing-mode:horizontal-tb;max-width:min(300px,34cqw)}:root.hz #stage #title h1{font-weight:700;font-size:32px;line-height:1.1;letter-spacing:0;text-wrap:balance;word-break:keep-all}:root.hz #stage #title p{margin:8px 0 0;font-size:14px;letter-spacing:.04em}
body:is(.sj,.heng) #stage #title{writing-mode:horizontal-tb;max-width:calc(100% - 2*var(--M))}body:is(.sj,.heng) #stage #title h1{font-size:24px;letter-spacing:.1em}body.sj #stage #title p{margin:7px 0 0;font-size:12px;letter-spacing:.12em}body.heng #stage #title p{display:none}:root.hz body:is(.sj,.heng) #stage #title h1{font-size:22px;letter-spacing:0}
/* 底栏 */
#stage #bar{position:absolute;left:0;right:0;bottom:0;height:calc(var(--G) + var(--R));padding:0;margin:0;display:block;background:none;z-index:7;pointer-events:none}#bar>*{pointer-events:auto}#keys,#rt{z-index:2}#stage #stream{position:absolute;left:0;bottom:0;margin:0;cursor:ew-resize;touch-action:none;outline:0}
#stage #keys{position:absolute;left:calc(var(--M) - 11px);bottom:0;height:var(--G);margin:0;display:flex;align-items:center;gap:0}#stage #keys button{width:36px!important;height:36px!important;opacity:1!important;color:var(--ya)}#stage #keys svg{width:14px;height:14px;fill:currentColor}#stage #keys #play{color:var(--jin)}#stage #keys #play svg{width:17px;height:17px}#stage #keys button:hover{color:var(--jin)}#stage #keys button:disabled{opacity:.35!important}
#rt{position:absolute;right:calc(var(--M) - 9px);bottom:0;height:var(--G);display:flex;align-items:center;font-size:14px;font-weight:600;white-space:nowrap;color:var(--ya)}#rt button{height:36px;padding:0 9px;display:flex;align-items:center;font:inherit;color:var(--ya)}#rt button:hover{color:var(--jin)}#rt .ic,#menu .ic{display:none!important}#rt>i{width:1px;height:14px;background:var(--xi);margin:0 8px}#rt>i[hidden]{display:none}#rt .u{color:var(--hui);padding:0 7px}#rt .u span{padding:3px 0;border-bottom:1px solid transparent}#rt .u[aria-pressed=true]{color:var(--jin)}#rt .u[aria-pressed=true] span{border-color:var(--jin)}#rt #more{padding:0 9px;color:var(--ya)}#rt #more svg{width:18px;height:18px;stroke:currentColor;stroke-width:1.5;fill:none}#rt #more[aria-expanded=true]{color:var(--jin)}
/* 题签与卡：同一个壳 */
.ka{position:absolute;left:0;top:0;z-index:6;width:var(--W);background:var(--ka);border:0;border-top:1.5px solid var(--jin);box-shadow:0 0 0 1px var(--xi);color:var(--ya);text-align:left;outline:0}.ka[hidden]{display:none!important}
.ka .d{font-size:12.5px;line-height:18px;font-weight:600;color:var(--hui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ka .d b{color:var(--jin);font-weight:600;margin-right:10px}.ka h3{margin:0;font:900 calc(26px*var(--fit))/1.3 var(--display);letter-spacing:.03em;text-wrap:balance;color:var(--ya)}
.ka.q{width:auto;padding:7px 14px 8px;opacity:0;pointer-events:none;transition:opacity 160ms}.ka.q.in{opacity:1;pointer-events:auto;transition:opacity 200ms}.ka.q h3{font-size:calc(20px*var(--fit));white-space:nowrap}.ka.q .d [hidden]{display:none}.ka.q:hover h3{color:#fff6e0}
#ka{display:flex;flex-direction:column;max-height:var(--max,460px);opacity:0;pointer-events:none;transition:opacity 160ms}#ka.in{opacity:1;pointer-events:auto;transition:opacity 200ms}#ka.in>*{animation:zhan 200ms cubic-bezier(.2,.7,.2,1) both}@keyframes zhan{from{opacity:0;transform:translateY(-5px)}}
.ka header{flex:none;padding:12px 44px 0 var(--P);position:static}#ka>.x{position:absolute;right:6px;top:6px;width:32px;height:32px;display:grid;place-items:center;padding:0;color:var(--hui)}#ka>.x:hover{color:var(--ya)}.x svg{width:11px;height:11px;stroke:currentColor;stroke-width:1.4;fill:none}
.ka .bd{flex:0 1 auto;min-height:0;overflow:auto;padding:6px var(--P) 14px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--xi) transparent}.ka .bd.run{box-shadow:inset 0 -1px 0 var(--xi)}:is(#ka,#juan) .t,.ka p.t{margin:0;font:500 calc(15px*var(--fit))/1.8 var(--read);text-wrap:pretty;text-align:justify;color:var(--ya)}.ka .t+.t{margin-top:8px}.ka .t[hidden]{display:none}
.ka footer,#jf{display:flex;gap:18px;border-top:1px solid var(--xi);margin:0 var(--P);min-height:41px;font-size:13px;font-weight:600;white-space:nowrap;flex:none;background:none;padding:0;position:static}.ka footer[hidden]{display:none}:is(.ka footer,#jf) button{height:40px;padding:0;font:inherit;color:var(--jin);border:0;background:none}:is(.ka footer,#jf) .ic{display:none!important}:is(.ka footer,#jf) button:hover{color:#fff6e0}:is(.ka footer,#jf) .s{color:var(--hui);margin-left:auto}:is(.ka footer,#jf) .s:first-child{margin-left:0}
.tq{flex:none;padding:0;border-top:1px solid var(--xi)!important;margin:0 var(--P);height:40px;display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;white-space:nowrap;text-align:left;overflow:hidden;color:var(--ya)}.tq span{color:var(--hui);font-weight:500}.tq b{font-weight:600;overflow:hidden;text-overflow:ellipsis}.tq em{font-style:normal;color:var(--hui);font-weight:500;margin-left:auto}.ka .tq em{display:none}.tq:hover b{color:var(--jin)}
:is(#ka,#juan) dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;font-size:13px;line-height:20px;margin:10px 0 0}:is(#ka,#juan) dt{color:var(--hui);white-space:nowrap}
#ka dl.asof57{margin:0 0 9px;gap:3px 12px;grid-template-columns:fit-content(38%) minmax(0,1fr);align-items:baseline}
#ka dl.asof57 dt{white-space:normal;overflow-wrap:anywhere}
#ka dl.asof57 dd{color:var(--jin);overflow-wrap:anywhere}
#ka dl.asof57+.t{margin-top:0}:is(#ka,#juan) dd{margin:0;font-weight:600}:is(#ka,#juan) dd small{font-size:12px;color:var(--hui);font-weight:500;margin-left:8px}.lk{font:inherit;color:inherit;padding:0 0 1px;border-bottom:1px solid var(--xi)!important;margin-right:10px;text-align:left}.lk:hover{color:var(--jin)}.zk{font-size:13px;font-weight:600;margin:8px 0 0;color:var(--hui)}.lk0{padding:0;font:inherit;color:inherit}.ka .d .lk0 b{color:var(--ya);margin:0 0 0 6px;border-bottom:1px solid var(--xi)}.lk0:hover b{color:var(--jin)!important}
.yg{margin-top:14px}.yg .b{height:6px;display:flex}.yg .b button{height:6px;min-width:3px;padding:0;position:relative}.yg .b button::after{content:"";position:absolute;inset:-8px 0}.yg .l{display:flex;flex-wrap:wrap;gap:0 16px;font-size:12px;line-height:18px;margin-top:5px;color:var(--hui)}.yg .l button{font:inherit;color:inherit;padding:0;display:flex;align-items:baseline;text-align:left}.yg .l i{flex:none;width:7px;height:7px;margin-right:6px}.yg .l span{white-space:nowrap}.yg .l b{color:var(--ya);font-weight:600;margin-right:6px}.yg .l button:hover b{color:var(--jin)}
#ka .pt{width:100%;aspect-ratio:292/150;margin:4px 0 0;background:#16233d center/600% auto no-repeat}#ka .plan{display:block;width:100%;height:auto;max-height:none;margin:4px 0 0}#ka .pt+.t{margin-top:10px}#ka .foes{margin:12px 0 10px;display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px;font-weight:700;line-height:18px}#ka .foes p{margin:0;padding:0;border:0;display:block}#ka .foes i{display:inline-block;width:9px;height:9px;margin-right:7px;border:0}#ka .foes strong{font-size:13px}#ka .foes .who{display:block;font-weight:500;font-size:12px;color:var(--hui);line-height:17px;margin-top:2px}
#ka :is(ol,ul){list-style:none;margin:4px 0 0;padding:0;font-size:13px;line-height:20px}#ka li{display:flex;gap:10px;padding:5px 0}#ka li>i{flex:none;width:9px;height:9px;margin-top:6px}#ka li p{margin:0;display:flex;flex-wrap:wrap;gap:0 10px}#ka li :is(span,em){color:var(--hui);font-style:normal}#ka .val{font-size:15px;font-weight:700;color:var(--jin);margin:4px 0}
.hd{display:flex;gap:14px;align-items:flex-end;margin-bottom:10px}#ka .pic{width:84px;height:104px;object-fit:cover;object-position:50% 12%;display:block;flex:none}.sub{margin:0;font-size:13px;line-height:20px;font-weight:600}.sub em{display:block;font-style:normal;color:var(--hui)}#ka .fq{position:absolute;right:46px;top:14px;height:34px;width:auto;max-width:72px;object-fit:contain;box-shadow:0 0 0 1px var(--xi)}body.kabu #ka header{padding-right:124px}#ka .d{white-space:normal;overflow:visible}
.ai{--P:16px}.ai .ka h3{font-size:calc(23px*var(--fit))}.ai .ka.q h3{font-size:calc(18px*var(--fit))}.ai .ka p.t,.ai :is(#ka,#juan) .t{font-size:calc(14.5px*var(--fit));line-height:1.7}.ai .ka header{padding-top:10px}.ai .ka .bd{padding-bottom:10px}.ai .ka .d{font-size:12px;line-height:17px}
/* 当前史事的记号 */
#pin{position:absolute;left:0;top:0;width:36px;height:36px;margin:-18px 0 0 -18px;padding:0;z-index:5;border-radius:50%;opacity:0;pointer-events:none;transition:opacity 260ms}#pin[hidden]{display:none}#pin.xia{visibility:hidden}body.rang #stage #title{visibility:hidden}#pin.in{opacity:1;pointer-events:auto}#pin b{position:absolute;inset:-5px;background:var(--i) center/46px 46px no-repeat;transition:transform 120ms}#pin.in b{animation:luo 260ms cubic-bezier(.2,.7,.2,1)}@keyframes luo{from{transform:scale(.5)}}#pin:hover b{background-image:var(--ih);transform:scale(1.08)}#pin::before{content:"";position:absolute;inset:-7px;border-radius:50%;border:0;transition:inset 200ms,border-color 200ms}#pin.on::before{inset:-3px;border:1.5px solid var(--jin)}
#pin i{position:absolute;left:50%;top:34px;width:88px;height:30px;margin:-15px -44px;border-radius:50%;border:1px solid var(--jin);opacity:0;pointer-events:none}#pin.in:not(.on) i{animation:shui 2.4s ease-out infinite}@keyframes shui{from{transform:scale(.386);opacity:.5}to{transform:scale(1);opacity:0}}
#xian{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none;overflow:visible;fill:none}.hx{stroke-dasharray:1;animation:hua 160ms ease-out}@keyframes hua{from{stroke-dashoffset:1}}
/* 小签 */
#stage#stage#stage .xq{position:absolute;z-index:8;width:auto;max-width:300px;transform:none;translate:none;margin:0;padding:0 11px;background:var(--ka);border:0;box-shadow:0 0 0 1px var(--xi);font-size:13px;line-height:28px;font-weight:600;white-space:nowrap;color:var(--ya);text-align:left;pointer-events:none;animation:none}.xq[hidden]{display:none}.xq b{font-weight:600}.xq span{color:var(--hui);font-weight:500;margin-left:9px}#shi{pointer-events:none}#shi b{color:var(--jin)}#shi span{color:var(--ya)}
/* 更多 */
#stage #menu{left:auto;right:var(--M);top:auto;bottom:var(--top);width:300px;height:auto;max-height:calc(100cqh - var(--top) - var(--M));overflow:auto;padding:8px var(--P) 14px;background:var(--ka);border:0;border-top:1.5px solid var(--jin);box-shadow:0 0 0 1px var(--xi);font-size:14px;font-weight:600;z-index:8;animation:zhan2 200ms cubic-bezier(.2,.7,.2,1)}#stage #menu[hidden]{display:none}@keyframes zhan2{from{opacity:0;transform:translateY(8px)}}#menu .g{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}#stage #menu .g button{min-height:36px;padding:0;text-align:left;justify-content:flex-start;font:inherit;line-height:18px;color:var(--ya)}#stage #menu .g button:hover{color:var(--jin)}#menu .g+.g,#stage #menu #legend{border-top:1px solid var(--xi);margin-top:7px;padding-top:7px}#stage #menu .k button{color:var(--hui)}#stage #menu .k button[aria-pressed=true]{color:var(--jin)}#stage #menu button:disabled{opacity:.4}
#stage #menu #legend{font-size:13px;line-height:26px;color:var(--hui);padding-top:9px}#stage #legend :is(#lg-reg,.sym):not([hidden]){display:flex;flex-wrap:wrap;gap:4px 16px}#stage #legend #lg-reg>span:nth-child(n+9){display:none}#stage #legend .sym{margin-top:6px;padding-top:6px;border-top:1px solid var(--xi)}#stage #legend span span{display:flex;align-items:center;gap:8px}.ai #stage #legend .sym{display:none}#legend i,#now i{width:11px;height:11px;box-shadow:0 0 0 1px rgba(247,239,220,.55)}#stage #legend i.hatch{box-shadow:none}
/* 左下：图例色块，与此地推荐的曲目 */
#stage #now{position:absolute;left:var(--M);bottom:calc(var(--G) + var(--R)*.55 + 8px);right:auto;width:auto;height:auto;max-width:calc(100% - 2*var(--M));z-index:5;display:block;font-size:13px;font-weight:600;visibility:visible}#now #lgb{display:none}#stage #now #now-l:not([hidden]){display:flex;gap:6px;height:auto;padding:8px 0;cursor:pointer;overflow:visible;flex-wrap:nowrap}body:not([data-ui=scroll]) #stage #now #now-l,#stage #now.zt #now-l{display:none!important}#now:not(.on) #now-l>span{font-size:0;gap:0}#now #now-l i{display:block;flex:none;width:11px;height:11px}#stage #now.on #now-l{flex-direction:column;gap:0;background:var(--ka);box-shadow:0 0 0 1px var(--xi);padding:8px 16px 8px 12px;line-height:26px;font-size:13px}#now.on #now-l>span{gap:10px}
body[data-ui=scroll] #stage #now.on,#stage #now.zt{bottom:var(--top)}#stage #now #lg-reg:not([hidden]){display:flex;flex-direction:column;align-items:flex-start;gap:0;height:auto;max-height:46cqh;overflow:auto;background:var(--ka);box-shadow:0 0 0 1px var(--xi);padding:8px 16px 8px 12px;line-height:24px;color:var(--ya)}#stage #now #lg-reg>*{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600}body:is(.voy,.sea,.show,.bare) #stage #now{display:none}body.sj #stage #now:not(.zt),body.heng #stage #now:not(.zt){display:none}body.sj #stage #now.zt #lg-reg{max-height:28cqh}
#stage #hint{position:static;display:flex;align-items:center;gap:14px;height:auto;max-width:min(460px,calc(100cqw - 2*var(--M)));padding:0 4px 0 12px;margin-top:8px;background:var(--ka);box-shadow:0 0 0 1px var(--xi);font-size:13px;line-height:32px;animation:none}#stage #hint[hidden]{display:none}#hint button{font-size:13px!important;line-height:32px!important}#stage #hint #h-x{width:32px;height:32px;padding:10px;margin:0}
/* 章名 */
#stage #chap{left:var(--M);bottom:calc(var(--G) + var(--R) + 26px);max-width:calc(100% - 2*var(--M));z-index:5}#stage #chap #ch-name{font:900 calc(44px*var(--fit))/1.2 var(--display);letter-spacing:.1em;color:var(--ya);${HALO(5)}}#stage #chap #ch-yr{font-size:14px;letter-spacing:.2em;font-weight:600;color:var(--jin);margin-top:4px;${HALO(3)}}.ai #stage #chap #ch-name{font-size:36px}body.sj #stage #chap #ch-name,body.heng #stage #chap #ch-name{font-size:28px;letter-spacing:.06em}:root.hz #stage #chap #ch-name{font-size:32px;letter-spacing:0;font-weight:700}
#stage #chap.on{opacity:1}
/* 面板：年表、选曲、地图设置、语言文字、放映设置、名录、人物、远行 */
${PANE}{left:auto;right:var(--M);top:var(--M);bottom:var(--top);width:min(380px,calc(100% - 2*var(--M)));height:auto;max-height:none;margin:0;background:var(--ka)!important;border:0;border-top:1.5px solid var(--jin);box-shadow:0 0 0 1px var(--xi);outline:0;z-index:8;overflow-x:hidden;animation:zhan3 200ms cubic-bezier(.2,.7,.2,1)}@keyframes zhan3{from{opacity:0;transform:translateX(12px)}}
${DLG}{inset:var(--M) var(--M) var(--top) auto;width:min(380px,calc(100vw - 2*var(--M)));height:auto;margin:0;background:var(--ka)!important;border:0;border-top:1.5px solid var(--jin);box-shadow:0 0 0 1px var(--xi);color:var(--ya)}${DLG}[open]{animation:zhan3 200ms cubic-bezier(.2,.7,.2,1)}${DLG}::backdrop{background:none}
:is(${PANE.replace('#stage ', '')},${DLG})>header{background:none!important;padding:10px 8px 4px var(--P)!important}:is(#sou h2,#chron h2,#wars h2,#setup h2,#texts h2,#srcs h2,#songs h2,#mapbox h2,#voybox h2,#topic header>span){font:900 20px/36px var(--display)!important;letter-spacing:.03em}
${DLG} :is(.sk-body,.sk-roll,#src-l,#w-cols){padding-left:var(--P);padding-right:var(--P)}${DLG} .row{grid-template-columns:1fr!important;gap:0!important;margin-top:4px!important}${DLG} .row>span{line-height:26px!important;font-size:13px;color:var(--hui)}${DLG} .seg button,#stage :is(.seg,.kinds) button{font-size:14px!important;height:32px!important;line-height:32px!important}:is(.seg,.kinds){gap:0 16px!important}:is(#setup,#texts)>.end{margin:0 var(--P);padding:8px 0 12px}
#stage #mapbox{padding:0 var(--P) 16px}#stage #mapbox>header{margin:0 calc(-1*var(--P))}#mapbox h3{margin-top:14px;font-size:13px}.edg{font-size:13px;line-height:1.6;opacity:.78}.k0 .edg{margin-top:10px;max-width:26em}#songs>:not(header,#g-list){margin-left:var(--P);margin-right:var(--P)}#songs>#g-list{padding:0 var(--P) 12px}#voybox :is(.seg,li,.age){margin-left:0;margin-right:0;padding-left:0;padding-right:0}#stage #voybox{padding:0 var(--P) 12px}#stage #voybox>header{margin:0 calc(-1*var(--P))}#stage #p-body{padding:8px var(--P) 24px}
#stage #voybox li .mini{display:none}#stage #voybox li button>:first-child{width:88px!important;max-width:100%}#stage #voybox li button{grid-template-columns:88px minmax(0,1fr)!important;gap:0 14px!important}#list p{display:none}#list button,:root.hz #list button{grid-template-columns:104px minmax(0,1fr)!important;padding:9px 0!important}#list .r{display:none}#list strong{font-size:15px!important;line-height:22px!important;font-weight:700!important}#list .d,#list .d b,#list .again b{font-size:13px!important;line-height:22px!important}
#w-list,#s-list,#i-list{grid-template-columns:1fr 1fr!important;gap:16px 14px!important}#w-list button{display:flex!important;flex-direction:column;align-items:stretch;text-align:left}#w-list .th{margin-bottom:6px}#w-cols strong{font-size:14px!important;line-height:20px!important}#w-cols button>span:last-child{font-size:12px!important;line-height:18px!important}#w-cols h3{margin:18px 0 10px!important;font-size:14px!important}
#songs :is(#g-name,#g-who){white-space:normal;overflow:visible;text-wrap:balance}
body.heng:not(.cover,.coda) #stage#stage #title{opacity:1!important}
/* 内容不多的几个面板只占所需的高，下面仍是地图 */
body:not(.sj) :is(#texts,#setup)[open]{inset:var(--M) var(--M) auto auto;height:fit-content;max-height:calc(100vh - var(--M) - var(--top))}body:not(.sj) #stage #mapbox{bottom:auto;max-height:calc(100cqh - var(--M) - var(--top))!important}
/* 足迹：卡收成题签大小，停在右上，图上画行迹 */
#stage #who{left:auto;right:var(--M);top:var(--M);bottom:auto;width:var(--W);max-height:none;padding:0;background:var(--ka);border:0;border-top:1.5px solid var(--jin);box-shadow:0 0 0 1px var(--xi);outline:0;z-index:6;overflow:hidden;animation:none}#who header{padding:10px 44px 6px var(--P)!important;gap:12px!important;align-items:center}#stage #who .pic{width:44px;height:54px}#who .pic b{font-size:24px}#stage #who h3{font:900 20px/1.3 var(--display);padding:0}#who .hd{display:block;margin:0;align-self:center}#who .yr{font-size:12.5px;line-height:18px;color:var(--hui)}#who .kd{display:none}#stage #who .shut{right:6px;top:6px;width:32px;height:32px;margin:0;background-size:26px!important}#stage #who .way{max-height:none;min-height:0;padding:0 var(--P);overflow:visible}#who .way li:not(.now){display:none}#stage #who .way .x{font-size:13px;line-height:20px;color:var(--hui)}#who .same{display:none}#stage #who footer{margin:0 var(--P);padding:0;gap:18px!important;border-top:1px solid var(--xi);min-height:41px}#stage #who footer button{height:40px;line-height:40px;font-size:13px;font-weight:600;color:var(--jin)!important}#who footer .ic{display:none!important}#who footer button[aria-pressed]{margin-left:auto;color:var(--hui)!important}
/* 只看地图、放映、换版面 */
/* 展开图层时书卷让开 */body.mb-open[data-ui="scroll"]:not(.sj) #stage :is(#juan,#zhou,#xian){opacity:0;visibility:hidden}#stage:has(:is(#topic,#voybox,#mapbox,#menu):not([hidden])) #hint,body:has(dialog[open]) #hint{visibility:hidden}/* 功能键两行，直接摆在时间带右边 */body:not(.sj,.heng) #stage #rt{height:calc(var(--G) + var(--R));gap:0;align-items:stretch}#rt .co{display:flex;align-items:center}#rt .co>div{display:flex}body:not(.sj,.heng) #rt .co{flex-direction:column;align-items:flex-end;justify-content:space-evenly;padding:3px 0 3px 10px}body:not(.sj,.heng) #rt .co>i{display:none}body:not(.sj,.heng) #rt .co button{height:32px}#rt .fn{display:grid;grid-template-columns:repeat(3,auto);grid-auto-rows:1fr;padding:5px 8px 5px 12px;border:solid rgba(226,196,130,.26);border-width:0 1px;gap:0 4px;margin:4px 0}#rt .fn[hidden]{display:none}#rt .fn button{height:auto;padding:0 10px 0 6px;gap:8px;justify-content:flex-start;font-size:14px;font-weight:700;color:var(--ya);transition:background 140ms,color 140ms}#rt .fn button:is(:hover,[aria-pressed=true],[aria-expanded=true]){background:rgba(226,196,130,.12);color:var(--jin)}#rt .fn .ic{display:block!important;width:22px;height:22px;flex:none}body:not(.sj,.heng) #modebar{right:calc(var(--rw) + 12px)!important}#menu .hou{order:9}#stage#stage #chap{bottom:calc(var(--G) + var(--R) + 20px)!important}/* 图题：柔和的晕影，不套硬边 */#stage#stage #title h1{-webkit-text-stroke:0;text-shadow:0 0 2px rgba(9,15,29,.95),0 0 7px rgba(9,15,29,.95),0 0 18px rgba(9,15,29,.95),0 0 34px rgba(9,15,29,.55)}#stage #now{bottom:calc(var(--G) + var(--R) + 10px)!important}/* 图题去小字 */#stage#stage #title p{display:none}#stage#stage #title h1{font-size:calc(50px*var(--u,1));letter-spacing:.14em;margin-bottom:-.14em}.ai #stage#stage #title h1{font-size:41px}:root.hz #stage#stage #title h1{font-size:36px;letter-spacing:0;margin:0}body:is(.sj,.heng) #stage#stage #title h1{font-size:26px;letter-spacing:.1em;margin:0}:root.hz body:is(.sj,.heng) #stage#stage #title h1{font-size:23px;letter-spacing:0}
body.bare #stage :is(#title,#bar,#chap,#hint,#sign,#xian,#pin,#marks,#tip){visibility:hidden!important}#back{position:absolute;right:var(--M);bottom:var(--M);width:36px;height:36px;display:grid;place-items:center;background:var(--ka);box-shadow:0 0 0 1px var(--xi);z-index:8;transition:opacity 300ms}#back[hidden]{display:none}#back.dim{opacity:0}#back svg{width:18px;height:18px;stroke:var(--jin);stroke-width:1.5;fill:none}
body.show :is(#rt,#keys){display:none!important}body.show #stage #stream{pointer-events:none}body.show #stage #quit{right:var(--M);top:var(--M);bottom:auto;left:auto;height:36px;padding:0 14px;font-size:14px;background:var(--ka);box-shadow:0 0 0 1px var(--xi);opacity:0;transition:opacity 200ms}body.show.stir #stage #quit,#stage #quit:focus-visible{opacity:1}
#stage:has(:is(#menu,#mapbox,#voybox,#topic,#who):not([hidden])) #zhou,body:has(:is(#chron,#wars,#setup,#texts,#srcs,#songs,#sou)[open]) #zhou,body.sj.chapter #zhou{visibility:hidden}
body.huan :is(#ka,#juan,#zhou,#rt,#sign,#xian,#now){opacity:0!important;transition:opacity 120ms!important}:is(#juan,#zhou,#rt,#xian,#now){transition:opacity 200ms}
#stage:has(:is(#battle,#story,#view):not([hidden],.out)) :is(#sign,#pin,#xian,#ka,#now,#zhou,#juan,#bar,#title),body.voy :is(#sign,#pin,#now,#zhou,#bar,#title){visibility:hidden!important}body:is(.cover,.coda) #stage :is(#title,#sign,#pin,#xian,#bar,#ka,#chap){opacity:0!important}
/* 战场、风物、漫游、航程：说明写在同一张卡里，停在左下，底栏实色 */
#stage :is(#b-leaf,#s-leaf,#vw-leaf){left:var(--M)!important;bottom:calc(var(--foot,56px) + 16px)!important;width:var(--W)!important;max-height:calc(100cqh - var(--foot,56px) - 120px)!important;overflow:auto!important;padding:12px var(--P) 14px!important;background:var(--ka)!important;border-top:1.5px solid var(--jin)!important;box-shadow:0 0 0 1px var(--xi);-webkit-text-stroke:0}#stage :is(#b-r,#s-r,#vw-r){font-size:12.5px!important;line-height:18px!important;font-weight:600;color:var(--jin)!important;letter-spacing:0}#stage :is(#b-t,#s-t,#vw-t){font:900 calc(24px*var(--fit))/1.3 var(--display)!important;letter-spacing:.03em}#stage :is(#b-x,#s-x,#vw-x){margin-top:6px;font:500 calc(15px*var(--fit))/1.8 var(--read)!important;letter-spacing:0;text-align:justify;text-wrap:pretty}
#stage :is(#b-title,#vy-title,#s-place,#vw-place){left:var(--M);top:var(--M);max-width:none}#stage :is(#b-name,#s-place,#vw-place,#vy-name){font:900 44px/1 var(--display)!important;letter-spacing:.16em;color:var(--jin)!important;${HALO(5)}}.ai #stage :is(#b-name,#s-place,#vw-place,#vy-name){font-size:36px!important}#stage :is(#b-date,#vy-sub){font:400 17px/1 var(--display);letter-spacing:.2em;color:#d8c08c;margin:5px 9px 0 0;${HALO(3)}}:root.hz #stage :is(#b-date,#vy-sub){font-size:14px;letter-spacing:.04em;margin:9px 0 0}body:is(.sj,.heng) #stage :is(#b-date,#vy-sub){font-size:14px;letter-spacing:.08em;margin:6px 0 0}#vy>:is(#vy-side,#vy-title){transition:opacity 1.1s ease}#vy.kai>:is(#vy-side,#vy-title){opacity:0;transition:none}:root.hz #stage :is(#b-name,#s-place,#vw-place,#vy-name){font-size:32px!important;line-height:1.1!important;letter-spacing:0}body:is(.sj,.heng) #stage :is(#b-name,#s-place,#vw-place,#vy-name){font-size:24px!important;letter-spacing:.08em}
#stage :is(#b-bar,#s-bar,#vw-bar,#vy-bar){background:var(--mo)!important;border-top:1px solid var(--xi);min-height:56px;padding:6px var(--M)!important}#stage :is(#b-bar,#s-bar,#vw-bar,#vy-bar) :is(button,#s-cap,p){-webkit-text-stroke:0}
#stage #b-tools{right:var(--M);top:calc(var(--M) - 8px)!important}#stage #b-info{top:calc(var(--M) + 40px);right:var(--M);width:var(--W);padding:10px var(--P);background:var(--ka);box-shadow:0 0 0 1px var(--xi);font-size:13px;line-height:20px;-webkit-text-stroke:0}#stage #b-info::before{display:none}#stage #b-info:not(.open) #b-force{display:none}#b-key{cursor:pointer}#stage #b-map{right:var(--M)}#stage #b-unit{background:var(--ka);box-shadow:0 0 0 1px var(--xi)}#stage #b-info:not(.open) #b-key{margin-top:0}#stage #b-sum{display:none}#stage #b-info.open #b-sum{display:block}
#stage #vy-side{bottom:calc(var(--sk-vy,72px) + 12px);width:min(var(--W),calc(100% - 2*var(--M)));padding:12px 0 8px}#stage #vy-side.run{bottom:auto;max-height:calc(100cqh - var(--sk-vy,72px) - var(--M) - 12px)!important}#stage #vy-side>*{padding-left:var(--P);padding-right:var(--P)}#stage #vy-side #vy-pic{margin:0}#stage #vy-all{bottom:auto;max-height:calc(100cqh - var(--bar) - 2*var(--M));padding:12px var(--P)}#stage #vy-line{background:linear-gradient(var(--jin),var(--jin)) 0 40px/100% 1px no-repeat}
body.voy #stage #ka{visibility:visible}
/* 竖拿的手机：卡从底下升起，坐在时间线上 */
body.sj #stage :is(#keys,#rt){height:52px}body.sj #stage #keys{left:4px}body.sj #stage #keys button{width:46px!important;height:44px!important}body.sj #rt{right:7px}body.sj #rt button{height:44px;min-width:42px;justify-content:center}
body.sj #ka{left:0;right:0;width:auto;top:auto;bottom:var(--G);max-height:min(56cqh,460px);padding-bottom:calc(var(--R) + 4px);box-shadow:none;transform:none!important;translate:0 24px;transition:opacity 160ms,translate 160ms}body.sj #ka.in{translate:0 0;transition:opacity 200ms,translate 200ms cubic-bezier(.2,.7,.2,1)}body.sj #ka>.x{width:44px;height:44px;right:2px;top:2px}body.sj :is(#ka footer,#ka footer button){height:46px}body.sj .tq{height:46px}body.sj .ka.q h3{font-size:calc(18px*var(--fit))}body.sj .ka.q .d span{display:none}body.sj #ka .pt{aspect-ratio:292/120}body.sj #ka .foes,body.sj .yg .l button{min-height:28px}
body.sj #stage #menu{left:0;right:0;width:auto;bottom:var(--G);padding:8px 16px calc(var(--R) + 12px);max-height:62cqh;box-shadow:none;z-index:6}body.sj #stage #menu .g button{min-height:44px}
body.sj ${PANE.replace('#stage ', '#stage ')}{left:0;right:0;top:auto;bottom:0;width:auto;height:66cqh;max-height:66cqh!important;z-index:8;box-shadow:none}body.sj #stage #who{left:0;right:0;top:auto;bottom:calc(var(--G) + var(--R) - 6px);width:auto}
body.sj ${DLG}{inset:auto 0 0 0;width:100vw;height:72vh;max-height:none}body.sj ${DLG} .seg button,body.sj #stage :is(.seg,.kinds) button{height:40px!important;line-height:40px!important}
body.sj #stage :is(#b-leaf,#s-leaf,#vw-leaf){left:0!important;right:0!important;width:auto!important;bottom:var(--foot,120px)!important;max-height:34cqh!important}body.sj #stage #b-info{display:none}body.sj #stage #b-tools{left:0!important;right:0!important;top:calc(var(--M) + 56px)!important;padding:0 calc(var(--M) - 8px);gap:0;justify-content:space-between;overflow:visible}body.sj #stage #b-tools .grp{gap:calc((100cqw - 2*var(--M) - 248px)/5);flex:none}body.sj #stage #b-tools button{width:44px;height:44px;padding:0!important;display:grid;place-items:center;font-size:0;gap:0}body.sj #stage #b-tools .grp button .tx{display:none!important}body.sj #stage #b-tools .grp button .ic{display:block!important;margin:0}body.sj #stage #b-tools button[aria-pressed=true]{background:rgba(226,196,130,.2)}body.sj #stage #b-page{max-height:none!important}body.sj #stage #b-title{z-index:3}body.sj #stage #b-tools::before{content:"";position:absolute;z-index:-1;left:0;right:0;top:calc(-56px - var(--M));bottom:-14px;pointer-events:none;background:linear-gradient(rgba(9,15,29,.86) 72%,transparent)}body.sj #stage #b-map{bottom:calc(var(--foot,120px) + 34cqh + 8px);width:108px;height:72px}body.sj #stage #vy-all{bottom:var(--bar);height:auto;max-height:44cqh!important}
body.heng #stage :is(#s-close,#b-close) .ic{display:none}body.heng #stage #s-opts button:not(#s-close){font-size:0;gap:0;padding:0 7px}body.heng #stage #s-cap{max-height:50px;overflow:auto;scrollbar-width:none;font-size:12px;line-height:16px}body.heng #stage #s-cap *{font-size:12px!important;line-height:16px!important}:root.hz body.heng #stage #b-steps button{font-size:10.5px!important;line-height:12px!important}body.heng #stage #b-tools button{font-size:0;gap:0}body.heng #stage :is(#b-title,#s-place){max-width:46cqw}@container (max-width:1100px) and (min-width:760px){#stage #b-steps{gap:6px}#stage #b-steps button{padding:0 1px!important;font-size:12px!important;letter-spacing:0;white-space:normal;text-wrap:balance;line-height:14px!important;overflow:visible}#stage #b-bar .ic{display:none}}
body.ai #stage :is(#b-title,#b-name,#b-date,#s-place,#vw-place){writing-mode:horizontal-tb}body.ai #stage :is(#b-name,#s-place,#vw-place){font-size:30px!important;letter-spacing:.06em}body.ai #stage #b-date{margin:7px 0 0}body.ai:not(.heng) #stage :is(#b-leaf,#s-leaf,#vw-leaf){max-height:calc(100cqh - var(--foot,56px) - 116px)!important}:root.hz body.heng #stage :is(#b-leaf,#s-leaf,#vw-leaf){max-height:calc(100cqh - var(--foot,56px) - 100px)!important}body.heng #ka .pt{aspect-ratio:292/110}body.heng #stage :is(#b-leaf,#s-leaf,#vw-leaf){max-height:calc(100cqh - var(--foot,56px) - 72px)!important}body.heng #stage :is(#b-info,#b-map){display:none}
/* 英文、韩文、日文 */
:root[data-lang=en] .ka .d{font-size:14px}:root[data-lang=en] .ka h3{font-weight:700;font-size:25px;line-height:1.18;letter-spacing:0}:root[data-lang=en] .ka.q h3{font-size:20px}:root[data-lang=en] :is(#ka,#juan) .t,:root[data-lang=en] .ka p.t{font-size:16.5px;line-height:1.45;text-align:left}:root[data-lang=en] :is(.ka footer,#rt,#menu){font-size:15px}:root.hz :is(#ka,#juan) .t,:root.hz #stage#stage :is(#b-x,#s-x,#vw-x){text-align:left}:root.hz .ka .t{word-break:keep-all}:root[data-lang=en] .ka .t{word-break:normal}:root.hz .ka h3{word-break:keep-all}
@media (prefers-reduced-motion:reduce){#pin i{display:none}#ka.in>*,#pin.in b{animation:none!important}}
`;
/* 尺寸随画面放大：四像素及以上的写成乘 --u */
const grown = s => s.replace(/@(?:container|media|supports)[^{]*\{|url\((?:"[^"]*"|[^)]*)\)|(-?)(\d*\.?\d+)px/g, (t, a, n) => n === undefined || +n < 4 ? t : `calc(${a || ''}${n}px*var(--u))`);
const style = (id, s) => document.head.append(Object.assign(document.createElement('style'), { id, textContent: grown(s) })); style('ban-css', CSS);

/* ---------- 起用 ---------- */
M.ban = { /* 放映设置里选年份的一条，与底栏彩带同一画法 */ band(w, h, D) { const a = T.w, C = DAI.c ??= { c: document.createElement('canvas'), k: '' }; T.w = w; try { return swayOf(eye()) ? daiUp(h, D, false, C) : null; } finally { T.w = a; } }, fix: FIX, whereIs, lap, huds, hard, tell, frame, peek, line: shanNow, tip, words, played(v) { if (v && ka.cur && !ka.cur.auto) ka.close(); if (v && !menu.hidden && !DG.on('menu')) openMenu(false); }, setUi, setBare, style, el, btn, raw, Z, lead, get ui() { return mode(); }, shan: T, sign, layout: applyUi }; M.ka = ka;
new MutationObserver(() => { if (sign.q) fill(sign.q); HILL.size; T.dirty = true; requestAnimationFrame(() => { size(); M.dirty(); }); }).observe(R0, { attributes: true, attributeFilter: ['data-lang', 'data-face', 'lang'] });
{ let sh = false; new MutationObserver(() => { const v = BC.contains('show'); if (v !== sh) { sh = v; applyUi(); size(); } }).observe(B, { attributes: true, attributeFilter: ['class'] }); }
addEventListener('resize', size); document.fonts?.ready.then(() => { shanSize(); fitRt(); }); size(); applyUi(); B.dataset.ui = mode(); dispatchEvent(new Event('resize'));
})();

;
/* 图层：右下角、山脊之上的一行，写着这幅图此刻按什么设色，后面接着图例的色条。
   点名字，就地向上、向左展开全部图层与“已知范围”；点色条，展开图例。两套版面、桌面与手机共用一件，样式也在本文件里。
   对外只有 MJ.modebar = { mount(父元素或位置函数), refresh(), open('layers'｜'legend'｜'known'), close(), key(按键事件) }。
     mount 不给参数时挂在 #stage 右下；给元素则挂进那个元素；给函数则每次排版时问它要 { right, bottom }（离舞台右、下边的像素）。
     refresh 由 atlas.js 的 mark() 来叫：图层、已知范围不论从哪里换（键盘、地图设置、国家卡），都会走到那里。
   别处要放图层的小图标（如国家卡脚上一排），按钮写上 data-layer="war" 一类，点了叫 MJ.mode.use('war') 即可，aria-pressed 由这里统一改。
   图标一律经 pic(图层, 像素) 取得：有 MJ.layerIcon(图层, 像素) 就用它（返回 svg 字符串或节点），没有就用 icons.js 里现有的 m_*。
   图例的内容取自 #lg-reg（app.js 与 atlas.js 随镜头写好的那一份），色块原样照搬，所以与图上的颜色总是一回事。 */
(() => {
'use strict';
const M = window.MJ, $ = id => document.getElementById(id), B = document.body, BC = B.classList, D = M.mode, KN = window.KNOWS || {};
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, btn = (f, c) => { const b = el('button', c); b.type = 'button'; b.onclick = f; return b; };
/* Astra 定的几个词，译文还没有收进源表的先补上；源表有了就用源表的 */
const WORDS = { 切换图层: ['Switch layers', 'レイヤーを切り替え', '레이어 변경'], 展开图例: ['Expand legend', '凡例を開く', '범례 펼치기'], 收起图例: ['Collapse legend', '凡例を閉じる', '범례 접기'] };
const words = () => ['en', 'ja', 'ko'].forEach((l, i) => { const d = window.LANG?.[l]?.d; if (d) for (const k in WORDS) if (!d.has(k)) d.set(k, WORDS[k][i]); });
const Zz = () => M.ban?.Z || { M: 28, G: 42, R: 42, u: 1, w: innerWidth, h: innerHeight, sj: innerWidth < 760, heng: false };
// 家族沿用疆域底图，保持城市、战役、分年和点选一致。原有的数字快捷键不换位。
const families=M.world.crowns;
const familyActive=()=>D.id==='map'&&families.dynastic;
const currentLayer=()=>familyActive()?'family':D.id;
const layerName=()=>M.tr('家族');
const layerUse=D.use;
D.use=id=>{
 const family=id==='family',reset=families.dynastic!==family;
 if(reset)families.familySet(family);
 layerUse(family?'map':id);
 if(reset){
   M.modebar?.reset();M.resetLegend?.();M.modebar?.refresh();M.dirty?.();
 }
};
const familyIcon=px=>{
 const node=document.createElement('span');
 node.innerHTML='<svg viewBox="0 0 28 28" width="'+px+'" height="'+px+'" aria-hidden="true" fill="none" stroke="#f1d28e" stroke-width="1.4" stroke-linejoin="round"><path fill="#8b463c" d="M4 5 Q10 6 14 2 Q18 6 24 5 L23 15 Q22 21 14 25 Q6 21 5 15Z"/><path fill="#415d81" d="M14 3V24 Q6 20 6 15L5 6 Q11 6 14 3" stroke="none"/><path d="M9 16l-1-6 4 3 2-6 2 6 4-3-1 6zm0 2h10" fill="#f1d28e" stroke-linecap="round"/></svg>';
 return node.firstElementChild;
};
const familyPanel=()=>{
 const s=M.realmSettings(false),p=el('p','realm-hint');
 p.dataset.raw='';
 p.style.cssText='max-width:360px;line-height:1.6;font-size:13px;white-space:normal;color:#dfcfac;margin:4px 0 6px';
 p.textContent=["同色代表同一家族领地，连续色边为共主邦国，断续色边为紧密附庸，未标家族处呈淡色，战时占领以斜纹标示。","One colour per ruling house. Solid rims show a shared monarch, broken rims a dependent state. Muted areas have no house marked. Hatching shows occupation.","同じ色は同じ王家の領地。実線は同君連合、破線は従属国、淡色は王家の表示なし、斜線は占領地です。","같은 색은 같은 왕가의 영지입니다. 실선은 동군연합, 점선은 종속국, 옅은 색은 왕가 미표시, 사선은 점령지입니다."][{zh:0,en:1,ja:2,ko:3}[M.lang()]||0];
 const keys=el('div','');keys.dataset.raw='';
 keys.style.cssText='display:flex;align-items:center;gap:5px 15px;flex-wrap:wrap;max-width:360px;font-size:12px;color:#e5d9c0;margin:2px 0 5px';
 for(const [word,ink] of [['共主邦国','#ffdf8a'],['附庸','repeating-linear-gradient(90deg,#9cd8fa 0 6px,transparent 6px 10px)'],['帝国边界','linear-gradient(#bf5a45 0 33%,#ffe3ae 33% 67%,#bf5a45 67%)']]){
   const label=el('span',''),mark=el('i','');
   label.style.cssText='display:inline-flex;gap:6px;white-space:nowrap;align-items:center';
   mark.setAttribute('aria-hidden','true');
   mark.style.cssText='display:inline-block;width:26px;height:'+(word==='帝国边界'?5:3)+'px;background:'+ink;
   label.append(mark,M.tr(word));keys.append(label);
 }
 s.prepend(p,keys);return s;
};
// 直达链接只在初次打开时选中家族，不覆盖之后手动选择的图层。
if(new URLSearchParams(location.search).get('layer')==='family'){
 const openHouse=()=>{
   if(M.world?.cities?.[1]?.i&&M.modebar)D.use('family');
   else if(!window.errInk?.length)requestAnimationFrame(openHouse);
 };
 requestAnimationFrame(openHouse);
}

const pic = (id, px) => { if(id==='family')return familyIcon(px);const q = M.layerIcon?.(id, px); if (q instanceof Node) return q; const t = el('span'); t.innerHTML = q || M.svgOf?.(id === 'known' ? 'fog' : 'm_' + id, px >= 30) || ''; return t.firstElementChild || t; };

/* ---------- 骨架 ---------- */
const root = el('section'), row = el('div', 'row'), pop = el('div', 'pop'), nm = btn(() => { if (state === 'layers' || state === 'known') { M.ding?.on('layers') && M.ding.set('layers', 0); shut(); } else open('layers'); }, 'nm'), lg = btn(() => state === 'legend' ? shut() : open('legend'), 'lg');
root.id = 'modebar'; root.setAttribute('aria-label', '切换图层'); pop.hidden = true; pop.id = 'mb-pop'; nm.setAttribute('aria-controls', 'mb-pop'); lg.setAttribute('aria-controls', 'mb-pop'); row.append(nm, lg); root.append(pop, row);
let state = '', where = null, wasLegend = false, sig = '', cells = [];

/* ---------- 图例 ---------- */
const items = () => [...($('lg-reg')?.children || [])].filter(e => e.tagName === 'SPAN').map(e => ({ i: e.querySelector('i'), t: e.textContent }));
const chip = i => { const c = el('i', i.className); if(i.dataset.tie)c.dataset.tie=i.dataset.tie;if (i.style.background) c.style.background = i.style.background; if (i.style.width) c.style.setProperty('width', i.style.width, 'important'); return c; };
function strip() { const n = Zz().sj ? 3 : 8, l = cells.filter(q => q.i && !/hatch|big|he/.test(q.i.className)).slice(0, n); lg.replaceChildren(...l.map(q => chip(q.i))); lg.hidden = !l.length;
 if(Zz().sj){const s=el('span','','图例');s.className='ux-lg';lg.prepend(s);} }
/* 图例直接排在时间带上面：左边颜色，右边符号。放不下时先少排国名，再少排符号，余下的点右端色条展开看 */
const tuli = el('div'), tA = el('div', 'a'), tB = el('div', 'b'); tuli.id = 'tuli'; tuli.append(tA, tB); let tuK = '', tuT = 0;
function tuliUp() {
  tuT=0; const Z = Zz(); if (!tuli.isConnected) $('stage').append(tuli); if (Z.sj || Z.heng || !tuli.offsetWidth) return; const syms = D.id === 'map' ? [...($('lg-sym')?.children || [])] : [], unit = window.MODES?.[D.id]?.unit, k = [Z.w, Z.u, D.id, unit, document.documentElement.style.getPropertyValue('--rw'), /* hudong：进出自定义地图时右边的功能键收起又放回，图例可用的宽度随之改变 */ M.lang?.(), row.offsetWidth, cells.map(q => q.t + (q.i?.dataset.tie||q.i?.style.background || '')).join(), syms.map(s => s.innerHTML).join()].join('|'); if (k === tuK) return;
  tA.replaceChildren(...(unit ? [el('em', '', unit)] : []), ...cells.slice(0,18).map(q => { const s = el('span', q.i ? '' : 'vs'); s.dataset.raw = ''; if (q.i) s.append(chip(q.i)); s.append(q.t); return s; })); tB.replaceChildren(...syms.map(s => { const c = s.cloneNode(true); [...c.querySelectorAll('b')].slice(1).forEach(b => b.remove()); return c; }));
  // 图例的两个分组均为不换行的 flex，先读出每个前缀的宽度，再统一剪掉尾部。
  // 保持原来先留五个色块、三个符号，再依次缩短的规则。
  root.classList.remove('more');
  tuli.style.paddingRight = `calc(var(--rw, 60px) + ${nm.offsetWidth + 56}px)`;
  const css = getComputedStyle(tuli);
  const room = tuli.clientWidth - parseFloat(css.paddingRight) - parseFloat(css.paddingLeft);
  const widths = group => {
    const w = [0], rect = group.getBoundingClientRect();
    if (rect.width > 0) {
      const ratio = (parseFloat(getComputedStyle(group).width) || rect.width) / rect.width;
      const left = group.firstElementChild?.getBoundingClientRect().left || 0;
      for (const item of group.children) {
        w.push(Math.round((item.getBoundingClientRect().right - left) * ratio));
      }
      w[w.length - 1] = group.scrollWidth;
    }
    return w;
  };
  const a = widths(tA), b = widths(tB);
  let i = a.length - 1, j = b.length - 1;
  const over = () => a[i] + b[j] + 22 > room;
  while (over() && i > 5) i--;
  while (over() && j > 3) j--;
  // 疆域图上长译名会被城邑图标挤到只剩一项。先容纳三个色块，余宽仍用于城邑图标。
  if (D.id==='map' && over()) {
    while (over() && i > 3) i--;
    while (over() && j > 0 && i > 1) j--;
    while (i > 1 && a[i] + b[j] + (j ? 22 : 0) > room) i--;
    while (j + 1 < b.length && a[i] + b[j + 1] + 22 <= room) j++;
  } else {
    while (over() && i > 1) i--;
    while (over() && j > 0) j--;
  }
  const cut = i < tA.children.length || j < tB.children.length;
  while (tA.children.length > i) tA.lastChild.remove();
  while (tB.children.length > j) tB.lastChild.remove();
  root.classList.toggle('more', cut); tuK = [Z.w, Z.u, D.id, unit, document.documentElement.style.getPropertyValue('--rw'), M.lang?.(), row.offsetWidth, cells.map(q => q.t + (q.i?.dataset.tie||q.i?.style.background || '')).join(), syms.map(s => s.innerHTML).join()].join('|');
}
const tuSoon = () => { if(!tuT)tuT=requestAnimationFrame(tuliUp); }; if ($('lg-sym')) new MutationObserver(tuSoon).observe($('lg-sym'), { childList: true, subtree: true });
function keysOf(justKeys=false) { const box = el('div', 'keys'), unit = window.MODES?.[D.id]?.unit; box.append(...cells.map(q => { const s = el('span', q.i ? '' : 'vs'); s.dataset.raw = ''; if (q.i) s.append(chip(q.i)); s.append(q.t); return s; })); if(justKeys)return box; return [...(unit ? [el('p', 'unit', unit)] : []), ...(D.id==='map'&&M.realmSettings?[familyActive()?familyPanel():M.realmSettings()]:[]), box]; }
/* 说明在左、贴着底边，色块在右：图例的行数、列宽怎样变，说明与“史料出处”都不挪位置 */
function legendOf() {
  const col = el('div', 'k0'), out = [col], k = KN[D.viewing]; col.append(...keysOf()); if (D.id === 'map' && M.world?.edges()) col.append(el('p', 'edg', '颜色渐淡处，控制较弱或疆界不明。'));
  if (k) { const n = el('div', 'note'); const x = el('div', 'x'); x.append(...(k.x || '').split('\n').filter(Boolean).map(t => el('p', '', t))); n.append(el('b', '', k.t), x); if (k.s?.length) { const s = btn(() => M.srcList(k.t, k.s), 'src'); s.textContent = '史料出处'; n.append(s); } out[Zz().sj ? 'push' : 'unshift'](n); } return out;
}
/* 换了已知范围、镜头正飞过去：图例先淡下去，停稳了当场算一次再现，不留着上一处的 */
const camKey = () => [M.cam.x.toFixed(1), M.cam.y.toFixed(1), M.cam.z.toFixed(3)].join(); let fresh = null, flyT = 0;
const regKey = () => [currentLayer(),families.style,M.world.inkSerial57,$('lg-reg')?.textContent||''].join('|');
function fly() {
  clearInterval(flyT); fresh = null; let was = camKey(), calm = 0; const t0 = performance.now();
  flyT = setInterval(() => {
    const k = camKey(), t = performance.now() - t0; if (k !== was) { was = k; calm = 0; root.classList.add('fly'); if (t < 7000) return; } else if (++calm < 3) return; clearInterval(flyT);
    if (D.id === 'map' && M.world?.legend) { const l = M.world.legend(), c = l.list.map(([n, c, k,dual,has,tie]) => { const i = el('i', k || ''); if(has)i.dataset.tie=tie; if (c) i.style.background = dual||'rgb('+c+')'; return { i, t: M.tr?.(n) ?? n }; }); if (l.occ) c.push({ i: el('i', 'hatch'), t: M.tr?.('战时占领') ?? '战时占领' }); if (c.length) fresh = { c, reg: regKey(), cam: k, t: performance.now() }; } else D.legend?.();
    refresh(); root.classList.remove('fly');
  }, 100);
}
const cellsNow = () => { if (fresh && (fresh.reg !== regKey() || fresh.cam !== camKey() || performance.now() - fresh.t > 6000)) fresh = null; return fresh ? fresh.c : items(); };

/* ---------- 图层与已知范围 ---------- */
const radio = (on, t, f, c) => { const b = btn(f, c); b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', on); b.append(el('span', '', t)); return b; };
function layers() {
  const g = el('div', 'ly'); g.setAttribute('role', 'radiogroup'); g.setAttribute('aria-label', '图层');
  D.list().forEach((q, i) => { const b = radio(q.id === currentLayer(), q.t, () => choose(q.id)); b.dataset.m = q.id; b.setAttribute('aria-keyshortcuts', i + 1); b.prepend(pic(q.id, 24)); { const s = el('small', '', String(i + 1)); s.dataset.raw = ''; s.setAttribute('aria-hidden', 'true'); b.append(s); } g.append(b);
    if(q.id==='map'){
      const f=radio(familyActive(),layerName(),()=>choose('family'));f.dataset.m='family';f.prepend(familyIcon(24));g.append(f);
    }
  }); return g;
}
function known() {
  const g = el('div', 'kn'); g.setAttribute('role', 'radiogroup'); g.setAttribute('aria-label', '当时已知范围');
  for (const [i, t] of [['', '显示全图'], ...Object.entries(KN).map(([i, q]) => [i, q.t])]) { const b = radio(i === D.viewing, t, () => { D.view(i); settle(); }); b.dataset.w = i; g.append(b); } return g;
}
/* 换图层，点选与数字键同一条规矩：浏览时卡收成题签；阅读栏由人收放，不动它（卡上内容随图层作废的，atlas.js 自会收） */
const swap = id => { if (id !== D.id && M.ban?.ui !== 'scroll') M.ka?.close(); D.use(id); }, choose = id => { swap(id); settle(); }, settle = () => { if (wasLegend && !Zz().sj) open('legend'); else shut(1); if (root.contains(document.activeElement) || document.activeElement === B) nm.focus({ preventScroll: true }); };
const mark = () => { const a = document.activeElement; if (!pop.contains(a)) return null; return a.dataset.m ? `[data-m="${a.dataset.m}"]` : a.dataset.w !== undefined ? `[data-w="${a.dataset.w}"]` : a.className ? '.' + a.className.split(' ')[0] : null; };
function build() { const at = mark(); fill(); if (at) pop.querySelector(at)?.focus({ preventScroll: true }); }
function fill() {
  const Z = Zz(), k = KN[D.viewing]; pop.className = 'pop ' + state; if (state === 'legend') { pop.replaceChildren(...legendOf()); return; }
  const l = el('div', 'l'), kb = btn(() => open(state === 'known' ? 'layers' : 'known'), 'kb'); kb.append(pic('known', 24), el('span', '', '当时已知范围'), el('em', '', k ? k.t : '显示全图')); kb.setAttribute('aria-expanded', state === 'known'); if (k) kb.classList.add('on');
  l.append(layers()); if (Z.sj) { const h = el('h4', '', '当时已知范围'), q = el('div', 'keys0'); q.append(...legendOf()); pop.replaceChildren(l, q, h, known()); return; }
  if (Object.keys(KN).length) l.append(kb); pop.replaceChildren(l, ...(state === 'known' ? [known()] : []));
}

/* ---------- 摆放：图题之下、山脊之上有多高，就排几行；排不下改成两列 ---------- */
function place() {
  const Z = Zz(), S = root.style, st = state && !Z.sj ? $('stage').getBoundingClientRect():null, p = where?.() || {}; S.right = p.right === undefined ? '' : p.right + 'px'; p.bottom === undefined ? B.style.removeProperty('--mbb') : B.style.setProperty('--mbb', p.bottom + 'px'); if (state && !Z.sj) {
    const u = Z.u, r = row.getBoundingClientRect(), base = r.top - st.top, up = ['title', 'zhou'].map(i => $(i)?.getBoundingClientRect()).filter(t => t && t.width && t.right > r.left - 60 && t.bottom < r.top - 150), cut = up.length ? Math.max(...up.map(t => t.bottom)) - st.top + 14 : Z.M, room = base - cut - 18 * u; S.setProperty('--w0', Z.w - 2 * Z.M + 'px');
    if (state === 'legend') {
      const legRoom57=Math.max(164,Math.min(Z.w-2*Z.M,r.right-st.left-Z.M-4));S.setProperty('--w0',legRoom57+'px');
      const h = Math.round(25 * u), used = (pop.querySelector('.unit') ? 24 * u : 0)+(pop.querySelector('.realm-panels')?.offsetHeight||0), n = cells.length, fit = Math.max(4, Math.floor((room - used) / h)), cols = Math.min(Z.w < 1100 ? 3 : 5, Math.ceil(n / fit)); S.setProperty('--n', Math.ceil(n / (cols||1))||1); S.setProperty('--h', h + 'px'); S.setProperty('--room', room + 'px'); /* 有说明时先保证两边都在画面里：放不下就少排一栏，图例在自己框里上下滚；说明太长、窗口又矮，就放宽一档，仍放不下才滚 */
      const nt = pop.querySelector('.note'), x = nt?.querySelector('.x'), ks = pop.querySelector('.keys');
      if(!x&&ks){
        const max=legRoom57-24;
        for(let c=cols;c>1&&ks.scrollWidth>max;c--)S.setProperty('--n',Math.ceil(n/(c-1)));
      }
      if (x) { const W = legRoom57 - 52; nt.style.width = 252 * u + 'px'; for (let c = cols; c > 1 && 252 * u + ks.scrollWidth > W; c--) S.setProperty('--n', Math.ceil(n / (c - 1))); for (const w of [320, 400]) { if (x.scrollHeight <= x.clientHeight + 1 || w * u + ks.scrollWidth > W) break; nt.style.width = w * u + 'px'; } } }
    else { const n = D.list().length+1, H = Z.heng ? 40 : Math.round(32 * u), one = room >= (n + 1) * H + 14, all = Math.max(3, Math.floor((room - 14) / H)), k = Z.heng ? Math.min(3, all - 1) : one ? n : Math.ceil(n / 2); S.setProperty('--n', k); S.setProperty('--k', Z.heng ? all - 1 : k + 1); S.setProperty('--h', H + 'px'); }
  }
  document.documentElement.style.setProperty('--mb', root.offsetHeight + 'px'); M.huds?.(); M.dirty?.();
}

/* 手机上一屏放不下时，下沿停在半行上，看得出还能往上滑 */
function peek() { pop.style.maxHeight = ''; if (!state || !Zz().sj || pop.scrollHeight <= pop.clientHeight + 2) return; const t = pop.getBoundingClientRect().top - pop.scrollTop; let y = 0; for (const e of pop.querySelectorAll('.kn button,.keys span')) { const r = e.getBoundingClientRect(), c = r.top - t + r.height * .56; if (c <= pop.clientHeight && c > y) y = c; } if (y) pop.style.maxHeight = Math.round(y + pop.offsetHeight - pop.clientHeight) + 'px'; }

/* ---------- 开合 ---------- */
function open(s = 'layers') { const had = root.contains(document.activeElement); if (s === 'legend' && Zz().sj && !$('menu').hidden) $('more').click(); if (!state || state === 'legend') wasLegend = state === 'legend'; state = s; if (s !== 'legend') { if (Zz().sj) M.ka?.close(); if (!$('menu').hidden) $('more').click(); } show(); pop.scrollTop = 0; aside(); if (s !== 'legend' && had) pop.querySelector(s === 'known' && !Zz().sj ? '.kn [aria-checked=true]' : '.ly [aria-checked=true]')?.focus({ preventScroll: true }); }
/* 展开的框压到正开着的卡，卡往左让出来，不收；框收起以后卡按原来的办法重新排一次 */
let pushed = false; function aside() {
  const K = M.ka, Z = Zz(); if (!K?.cur || !K.b || !K.p || !K.off || K.flat || Z.sj) return; const [x, y, w, h] = K.b, q = $('stage').getBoundingClientRect(), a = root.getBoundingClientRect(), L = a.left - q.left - 11 - 12 - w;
  if (x + w > a.left - q.left - 23 && x < a.right - q.left && y + h > a.top - q.top - 20 && y < a.bottom - q.top && L > 8) { K.off = [L - K.p[0], K.off[1]]; pushed = true; M.dirty?.(); }
}
const DG = () => M.ding?.on('layers') && B.dataset.mode === 'map' && !BC.contains('show'); /* 钉住时只有人自己收，或别的面板占了位置才收 */
function shut(soft) { if (!state || soft === 1 && DG()) return; if (pushed) { pushed = false; if (M.ka) M.ka.dirty = true; } state = ''; wasLegend = false; show(); }
function show() { pop.hidden = !state; root.dataset.open = state; BC.toggle('mb-open', !!state); if (state) build(); else pop.replaceChildren(); nm.setAttribute('aria-expanded', state === 'layers' || state === 'known'); lg.setAttribute('aria-expanded', state === 'legend'); lg.setAttribute('aria-label', state === 'legend' ? '收起图例' : '展开图例'); place(); peek(); again(); }
/* 外文是插进页面以后才换上的，换好再量一次 */
let later = 0; const again = () => { clearTimeout(later); if (state && M.lang?.() !== 'zh') later = setTimeout(() => { place(); peek(); aside(); }, 60); };
function refresh() {
  words(); const id = currentLayer(), v = D.viewing, t = id==='family'?layerName():D.list().find(q => q.id === id)?.t || '', k = KN[v]; cells = cellsNow(); const s = [id, v, cells.map(q => (q.i ? q.i.className + (q.i.dataset.tie||q.i.style.background) : '') + q.t).join('|'), M.lang?.()].join(); if (s === sig) return; const was = sig.split(','), same = was.slice(0, 2).join() === [id, v].join(), lang = was.at(-1) === String(M.lang?.()); if (sig && was[1] !== v) fly(); sig = s;
  if (!same || !lang || !nm.firstChild) { nm.replaceChildren(pic(id, 24), el('b', '', t), ...(k ? [el('em', '', k.t)] : [])); nm.setAttribute('aria-label', '切换图层　' + t); for (const b of document.querySelectorAll('[data-layer]')) b.setAttribute('aria-pressed', b.dataset.layer === id); }
  strip(); tuSoon(); const k0 = pop.querySelector('.k0'); if (state && same && lang) { if (k0) { const h = k0.offsetHeight; const list=k0.querySelector('.keys');
 if(D.id==='map'&&list&&k0.querySelector('.realm-panels'))list.replaceWith(keysOf(true));
 else{const hint57=k0.querySelector('.edg');k0.replaceChildren(...keysOf());if(hint57)k0.append(hint57)} if (Zz().sj && h) k0.style.minHeight = Math.max(h, parseFloat(k0.style.minHeight) || 0) + 'px'; } } else if (state) { const y = pop.scrollTop; build(); pop.scrollTop = y; again(); } place();
}
let due = 0; const soon = () => { if(!due)due=requestAnimationFrame(()=>{due=0;refresh()}); };

/* ---------- 键盘：数字直接换图层，方向键在展开的一列里走，Esc 收起 ----------
   由 index.html 开头的一句最先交到这里：列表开着时 Esc 只收列表，不连旁边的卡一起收；开着的是图例，则先让卡片收 */
const idle = e => B.dataset.mode === 'map' && !document.querySelector('dialog:modal') && !M.story?.on && !M.view?.on && !M.voyage?.on && !BC.contains('show') && !BC.contains('sea') && !e.target.closest?.('input,textarea,select,[contenteditable]');
function key(e) {
  if (e.ctrlKey || e.metaKey || e.altKey || !idle(e)) return; const eat = () => { e.preventDefault(); e.stopImmediatePropagation(); }, q = /^[1-9]$/.test(e.key) && D.list()[e.key - 1];
  if (q) { eat(); if (state && state !== 'legend') choose(q.id); else swap(q.id); return; } if (!state) return; if (e.key === 'Escape') { if (state === 'legend' && (M.ka?.cur || !$('menu').hidden)) return; eat(); const back = state === 'known' ? 'layers' : ''; if (back && !Zz().sj) { open(back); pop.querySelector('.kb')?.focus(); } else { const f = root.contains(document.activeElement); M.ding?.on('layers') && M.ding.set('layers', 0); shut(); if (f) nm.focus(); } return; }
  const on = document.activeElement; if (!pop.contains(on) || state === 'legend') { if (on === nm && e.key === 'ArrowUp' && state !== 'legend') { eat(); pop.querySelector('.kb,.ly button:last-child')?.focus(); } return; } const l = [...pop.querySelectorAll('button')].filter(b => b.offsetWidth), a = on.getBoundingClientRect(), dir = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (e.key === 'Home' || e.key === 'End') { eat(); l.at(e.key === 'Home' ? 0 : -1).focus(); return; } if (!dir) return; eat();
  let best = null, bd = 1e9; for (const b of l) { if (b === on) continue; const r = b.getBoundingClientRect(), dx = r.left - a.left, dy = r.top - a.top, f = dx * dir[0] + dy * dir[1], g = Math.abs(dx * dir[1]) + Math.abs(dy * dir[0]); if (f > 3 && f + g * 3 < bd) { bd = f + g * 3; best = b; } } if (!best && dir[1]) best = dir[1] > 0 ? l[0] : l.at(-1); best?.focus();
}
for (const i of ['dy', 'marks']) $(i)?.addEventListener('pointerdown', () => { if (state && (state !== 'legend' || Zz().sj)) shut(1); });
/* 别的面板打开时让开 */
const yield_ = s => { if (state && (state !== 'legend' || Zz().sj)) shut(s); };
setInterval(() => { if (M.ding?.on('layers') && !state && $('menu').hidden && ['mapbox', 'voybox', 'topic'].every(i => $(i).hidden) && !BC.contains('sea') && !BC.contains('voy') && M.ding.clear()) open('layers'); }, 400);
/* 进战场、远行、放映，图层列表先收起，回来时不再盖着地图；图例留着 */
new MutationObserver(() => { if (state && (B.dataset.mode !== 'map' || ['show', 'sea', 'voy'].some(c => BC.contains(c)))) yield_(); }).observe(B, { attributes: true, attributeFilter: ['class', 'data-mode'] });
for (const i of ['menu', 'mapbox', 'voybox', 'topic', 'who', 'ka', 'juan', 'battle', 'story', 'view']) if ($(i)) new MutationObserver(() => { if (!$(i).hidden) yield_(i === 'ka' || i === 'juan' || i === 'who' ? 1 : 0); }).observe($(i), { attributes: true, attributeFilter: ['hidden'] });

/* ---------- 样式 ---------- */
const HALO = w => `-webkit-text-stroke:${w}px rgba(9,15,29,.86);paint-order:stroke fill`;
const CSS = `
/* --mbb 是这一行离画面底边多高，--mb 是它自己多高；推荐曲目与章名照这两个数让到上面 */
body{--mbb:calc(var(--G,42px) + var(--R,42px) + 10px)}body.sj{--mbb:calc(var(--G) + var(--R) + 2px)}body.sj[data-ui=scroll]{--mbb:calc(var(--G) + var(--R) + 60px)}
#modebar{position:absolute;right:var(--M,28px);bottom:var(--mbb);z-index:6;isolation:isolate;display:flex;flex-direction:column;align-items:flex-end;font-size:14px;font-weight:600;line-height:1;color:var(--ya,#f7efdc);white-space:nowrap;pointer-events:none;transition:opacity 160ms}#modebar button{pointer-events:auto;border:0;background:none;padding:0;margin:0;font:inherit;color:inherit;cursor:pointer;outline:0;border-radius:0}#modebar [hidden]{display:none!important}
body:not(.sj,.heng){--mbb:calc(var(--G) + (var(--R) - 34px)/2)!important}#tuli{position:absolute;left:0;right:0;bottom:var(--G);height:var(--R);z-index:5;display:flex;align-items:center;justify-content:space-between;gap:22px;padding:0 var(--M);background:rgba(10,17,32,.97);border-top:1px solid rgba(226,196,130,.42);font-size:calc(13px*var(--u,1));font-weight:600;line-height:1;color:#d9d3c0;white-space:nowrap;overflow:hidden;transition:opacity 180ms}#tuli>div{display:flex;align-items:center;gap:12px;flex:none}#tuli span{display:flex;align-items:center;gap:7px}#tuli em{font-style:normal;color:var(--hui);font-weight:500}#tuli i{flex:none;width:13px;height:10px;box-shadow:0 0 0 1px rgba(247,239,220,.5)}#tuli i.he{height:2px;background:#eec468;box-shadow:none}#tuli i.hatch{background:repeating-linear-gradient(135deg,rgba(247,239,220,.75) 0 2px,transparent 2px 5px)!important}#tuli i.big{border-radius:50%;width:11px;height:11px}#tuli .b b{flex:none;width:19px;height:19px;background-size:contain!important}#tuli .b span{gap:4px}:is(body.sj,body.heng,body.bare,body.show,body.voy,body.sea,body:not([data-mode=map])) #tuli{display:none}#stage:has(:is(#battle,#story,#view):not([hidden],.out)) #tuli{visibility:hidden}body:is(.kai,.chen) #tuli{opacity:0;pointer-events:none}body:not(.sj,.heng) #modebar:not(.more) .lg{display:none!important}body:not(.sj,.heng) #modebar .lg i{display:none}body:not(.sj,.heng) #modebar .lg::after{content:"···";font-size:20px;font-weight:900;letter-spacing:1px;color:var(--jin);width:24px;text-align:right}body:not(.sj,.heng) #modebar .nm{padding-right:6px}body.sj #stage #menu #lg-reg{display:none!important}body:not(.sj,.heng) #menu #legend{display:none!important}#stage #legend .sym b{width:22px!important;height:22px!important;background-size:contain!important}
#modebar .row{display:flex;align-items:center;justify-content:flex-end;height:34px;position:relative}#modebar .nm{display:flex;align-items:center;gap:8px;height:34px;padding-right:12px}#modebar .nm b{font-size:16px;font-weight:800;letter-spacing:.12em;${HALO(3)}}#modebar .nm em{font-style:normal;font-size:13px;color:var(--jin,#e2c482);${HALO(3)}}#modebar svg.ic{display:block;width:24px;height:24px;filter:drop-shadow(0 0 1px #0a1120) drop-shadow(0 0 2px rgba(9,15,29,.8))}#modebar .nm:hover :is(b,em),#modebar .nm[aria-expanded=true] b{color:var(--jin,#e2c482)}
#modebar .lg{display:flex;align-items:center;height:34px;padding:0 2px 0 0}#modebar .lg i{width:13px;height:9px;box-shadow:0 0 0 1px #0a1120,0 0 0 2px rgba(247,239,220,.6)}#modebar .lg i+i{margin-left:1px;clip-path:inset(-2px -2px -2px 0)}#modebar .lg:hover i{box-shadow:0 0 0 1px #0a1120,0 0 0 2px var(--jin,#e2c482)}
#modebar i{flex:none;display:block;background-origin:border-box}#modebar i.hatch{background:repeating-linear-gradient(135deg,rgba(247,239,220,.75) 0 2px,transparent 2px 5px)!important}#modebar .pop i.big{border-radius:50%;background:rgba(190,60,46,.7)}#modebar i.fire{background:rgb(184,58,44)}
/* 展开以后，一行与上面的一列在同一个细框里，图标上下对齐：框右边同“更多”取齐 */
#modebar::before,#modebar::after{content:"";position:absolute;z-index:-1;pointer-events:none;opacity:0;transition:opacity 160ms}#modebar::before{inset:-9px -11px 0 -14px;background:rgba(10,17,32,.86);box-shadow:0 0 0 1px rgba(226,196,130,.55)}#modebar::after{inset:-6px -8px 3px -11px;border:1px solid var(--xi,rgba(226,196,130,.26))}#modebar:is([data-open=layers],[data-open=known],[data-open=legend])::before,#modebar:is([data-open=layers],[data-open=known],[data-open=legend])::after{opacity:1}
#modebar .pop{pointer-events:auto;position:relative;margin:0;padding:0 0 5px;display:flex;align-self:stretch;animation:mb-up 200ms cubic-bezier(.2,.7,.2,1)}#modebar .pop+.row::before{content:"";position:absolute;left:0;right:0;top:0;border-top:1px solid var(--xi,rgba(226,196,130,.26))}#modebar .pop[hidden]+.row::before{display:none}#modebar:not([data-open=""]) .row{align-self:stretch}@keyframes mb-up{from{opacity:0;transform:translateY(8px)}}
#modebar .ly{display:grid;grid-auto-flow:column;grid-template-rows:repeat(var(--n),var(--h));gap:0 28px}#modebar .pop button{display:flex;align-items:center;gap:10px;height:var(--h)}#modebar .ly button span{letter-spacing:.1em}#modebar .ly small{margin-left:auto;font-size:12px;font-weight:500;color:var(--hui,#bdb7a4);opacity:.8}body:is(.sj,.heng) #modebar .ly small{display:none}#modebar .pop button:hover{color:#fff6e0}#modebar .pop [aria-checked=true]{color:var(--jin,#e2c482)}#modebar [role=radio] span{padding:3px 0 2px;border-bottom:1px solid transparent}#modebar [aria-checked=true] span{border-color:currentColor}
#modebar .kb{width:100%;border-top:1px solid var(--xi,rgba(226,196,130,.26))!important;margin-top:6px!important;padding-top:2px!important;height:calc(var(--h) + 2px)!important}#modebar .kb em{font-style:normal;font-size:12.5px;color:var(--hui,#bdb7a4);margin-left:4px}#modebar .kb.on em,#modebar .kb[aria-expanded=true] span{color:var(--jin,#e2c482)}
#modebar .known{flex-direction:row-reverse}#modebar .l{flex:1 0 auto}#modebar .kn{display:grid;grid-auto-flow:column;grid-template-rows:repeat(var(--k),var(--h));gap:0 20px;margin-right:16px;padding-right:16px;border-right:1px solid var(--xi,rgba(226,196,130,.26));font-size:13px}
#modebar .legend{max-width:var(--w0);justify-content:flex-end}#modebar .legend .k0{flex:none;align-self:flex-end;max-height:var(--room);overflow:hidden auto;padding-right:10px;margin-right:-10px}#modebar :is(.k0,.lg){transition:opacity 160ms}#modebar.fly :is(.k0,.lg){opacity:0}#modebar .keys{display:grid;grid-auto-flow:column;grid-template-rows:repeat(var(--n),var(--h));gap:0 22px;font-size:13px}#modebar .keys span{display:flex;align-items:center;gap:10px}#modebar .pop .keys i{width:15px;height:10px;box-shadow:0 0 0 1px rgba(247,239,220,.5)}#modebar i.he{background:#eec468}#modebar .pop .keys i.he{height:2px;box-shadow:0 0 0 1px #0a1120}#modebar .pop .keys i.big{width:11px;height:11px;margin:0 2px}#modebar .keys .vs{color:var(--hui,#bdb7a4)}#modebar .unit{margin:2px 0 4px;font-size:12px;line-height:18px;color:var(--hui,#bdb7a4)}
#modebar .note{width:252px;white-space:normal;flex:none;align-self:flex-end;border-right:1px solid var(--xi,rgba(226,196,130,.26));margin:0 18px 0 0;padding:2px 18px 0 0;font-size:13px;line-height:20px;text-align:left}#modebar .legend .note{display:flex;flex-direction:column;align-items:flex-start;max-height:var(--room)}#modebar .legend .note .x{min-height:0;overflow:auto}#modebar .note .src{flex:none}#modebar .note b{color:var(--jin,#e2c482)}#modebar .note p{margin:2px 0 0;font-weight:500}#modebar .note .src{height:32px;font-size:12.5px;color:var(--hui,#bdb7a4)}
#modebar button:focus-visible{outline:1px solid var(--jin,#e2c482);outline-offset:1px}
body:is(.voy,.sea,.show,.bare) #modebar,body:not([data-mode=map]) #modebar{display:none}#stage:has(:is(#battle,#story,#view):not([hidden],.out)) #modebar{visibility:hidden}body.kai #modebar{opacity:0;pointer-events:none}body.kai #modebar button{pointer-events:none}
/* 原来的左下图例由这里接手。推荐曲目与章名在左下，桌面上同一行高；手机窄，仍让到上面 */
#stage #now :is(#lgb,#now-l,#lg-reg){display:none!important}#stage :is(#now#now,#chap#chap){bottom:var(--mbb);max-width:calc(100% - 2*var(--M) - 230px)}#stage #now #hint{transform:none}body.sj #stage :is(#now#now,#chap#chap){bottom:calc(var(--mbb) + var(--mb,34px) + 12px);max-width:calc(100% - 2*var(--M))}body.mb-open:is(.sj,.heng) #stage :is(#now,#chap){visibility:hidden}
/* 手机：平时只留图标与名字，点开从底下升起 */
body.sj #modebar :is(.row,.nm){height:40px}body.sj #modebar .lg{display:none}body.sj:has(:is(#juan,#ka):not([hidden])) #modebar{display:none}
body.sj #modebar .pop{position:fixed;left:0;right:0;bottom:var(--G);margin:0;max-height:58%;overflow:auto;display:block;padding:8px var(--M) 0;border-bottom:calc(var(--R) + 2px) solid rgb(10,17,32);background:rgb(10,17,32);box-shadow:0 -1px 0 0 var(--jin);--h:42px}body.sj.mb-open #modebar .row{visibility:hidden}body.sj #modebar::before,body.sj #modebar::after,body.sj #modebar .pop+.row::before{display:none}body.sj #modebar .ly{grid-auto-flow:row;grid-template:none;grid-template-columns:repeat(3,1fr);gap:0}body.sj #modebar .kn{grid-auto-flow:row;grid-template:none;grid-template-columns:repeat(auto-fill,minmax(76px,auto));gap:0 14px;margin:0;padding:0;border:0;--h:40px}
body.sj #modebar .kn{padding-bottom:14px}body.sj #modebar .pop::after{content:"";position:sticky;bottom:0;display:block;height:24px;margin-top:-24px;background:linear-gradient(rgba(10,17,32,0),rgb(10,17,32));pointer-events:none}body.sj #modebar .keys{grid-auto-flow:row;display:flex;flex-wrap:wrap;gap:0 16px;line-height:24px}body.sj #modebar .keys0{border-top:1px solid var(--xi);padding-top:8px;margin-top:4px}body.sj #modebar h4{margin:8px 0 0;padding-top:10px;border-top:1px solid var(--xi);font-size:12.5px;color:var(--hui);font-weight:600}body.sj #modebar .note{width:auto;border:0;margin:6px 0 0;padding:0}body.sj #modebar .note .src{height:40px}
body.sj.mb-open #zhou{visibility:hidden}
:root:is(.hz,[data-lang=ja]) body.sj #modebar .kn{display:flex;flex-wrap:wrap;gap:0 20px}
/* 横拿的手机：三列三行，已知范围就地换上，不往右再展一列 */
body.heng #modebar :is(.row,.nm,.lg){height:40px}body.heng #modebar .known{flex-direction:column-reverse}body.heng #modebar .known .ly{display:none}body.heng #modebar .kn{margin:0;padding:0;border:0}
@media (prefers-reduced-motion:reduce){#modebar,#modebar .pop{animation:none;transition:none}}
`;
if (M.ban?.style) M.ban.style('modebar-css', CSS); else document.head.append(Object.assign(document.createElement('style'), { id: 'modebar-css', textContent: CSS }));

/* ---------- 起用 ---------- */
function mount(at) { where = typeof at === 'function' ? at : null; (at instanceof Element ? at : $('stage')).append(root); refresh(); place(); }
M.modebar = { mount, refresh, open, close: shut, key,repaintRealms(){
 const C=M.world.crowns,changes=new Map();
 function paint(i){
   const id=i?.dataset?.tie;if(!id)return;
   if(!changes.has(id))changes.set(id,C.chipInk(id));
   i.style.background=changes.get(id);
 }
 document.querySelectorAll('i[data-tie]').forEach(paint);
 if(fresh)for(const q of fresh.c)paint(q.i);
},reset(){
 clearInterval(flyT);root.classList.remove('fly');fresh=null;cells=[];sig='';tuK='';
 tA.replaceChildren();tB.replaceChildren();strip();
} };
new ResizeObserver(() => { document.documentElement.style.setProperty('--mb', root.offsetHeight + 'px'); M.huds?.(); M.dirty?.(); }).observe(root); /* 自己的大小一变，地名就照新的框让开 */
if ($('lg-reg')) new MutationObserver(soon).observe($('lg-reg'), { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
new MutationObserver(() => { sig = ''; soon(); setTimeout(() => { if (state) show(); }, 80); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang', 'data-face', 'lang'] });
new MutationObserver(() => requestAnimationFrame(place)).observe(B, { attributes: true, attributeFilter: ['data-ui'] }); addEventListener('resize', () => requestAnimationFrame(() => { tuSoon(); strip(); if (state) show(); else place(); })); document.fonts?.ready.then(place);
mount();
})();

;
/* 自动隐藏：不用时底栏沉到画面底边，压成一条金线，只留金针与年份；右下图层收成一枚小图标，图题变淡。光标在底边慢下来，或键盘走到栏上，就升起。
   三种状态：全现（body 无 chen）、收着（body.chen）、只看地图（ban.js 的 bare）。放映时一律收着。
   画在 #stream 上的部分由 ban.js 按 T.s（0 升起，1 沉下）来画，这里只管何时升、何时沉，以及网页上几件跟着移动。
   升沉都不动地图：平时就把底边窄窄一条留作不写地名，栏升起来只是盖在上面，地名不因此重排（band）。
   对外：MJ.dock = { up(毫秒) 升起并至少停这么久, down() 沉下, band() 底边留多高不写地名, wait() 光标进时间线后多久才长高, auto 现在是否自动隐藏, set('auto'｜'show') }。 */
(() => {
'use strict';
const M = window.MJ, D = M.ban, B = document.body, BC = B.classList, $ = M.$, stage = $('stage'), { Z, el, btn, shan: T } = D, now = () => performance.now(), touch = () => Z.sj || matchMedia('(pointer:coarse)').matches;
/* 用不用自动隐藏：两套版面各记各的；没有选过的，浏览自动，阅读一直显示，窗口矮于 640 都自动 */
const KEY = 'mjsh-dock', store = (() => { try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); return s.v === 2 ? s : { v: 2 }; /* 底栏改为一直显示，旧存的“自动隐藏”不再沿用 */ } catch { return { v: 2 }; } })();
const auto = () => (store[D.ui] || (Z.h < 480 ? 'auto' : 'show')) === 'auto';
let hold = now() + 6000, timer = 0, dwell = 0, inside = false, last = [0, 0, 0], wheelAt = 0, rose = 0, hand = null;

const seen = i => { const e = $(i); return e && !e.hidden && e.offsetWidth > 0; };
/* 有东西开着、人正按着或键盘停在栏上，就不沉 */
const OPEN = ['menu', 'mapbox', 'voybox', 'topic', 'dang', 'zx'], NEAR = '#bar,#modebar,#menu,#dang,#zx,#duan,#xuan,#nian';
const busy = () => OPEN.some(seen) || BC.contains('chapter') || T.drag || T.to || T.e > 0 || !!document.querySelector('dialog:modal') || !!document.activeElement?.closest?.(NEAR) && document.activeElement.matches(':focus-visible') || Z.sj && !!M.ka.cur;
const sunk = () => BC.contains('chen');
function put(v) { if (v === sunk()) return; BC.toggle('chen', v); if (!v) rose = now(); T.so = v ? 1 : 0; T.dirty = true; if (M.REDUCED) $('stream').animate([{ opacity: 0 }, { opacity: 1 }], 200); M.dirty(); }
const want = () => BC.contains('show') || auto();
function up(ms = 1200) { if (BC.contains('show')) return; hold = Math.max(hold, now() + ms); put(false); }
function down() { hold = 0; tick(); }
function tick() { /* 图层列开着时维持原样：栏这时升起，会把列表从指针底下顶走 */
  if (BC.contains('show')) { put(true); return; } if (!auto()) { put(false); return; } if (BC.contains('mb-open') && sunk()) return;
  if (busy()) { if (sunk()) put(false); hold = Math.max(hold, now() + 1200); return; } if (inside || now() < hold) { if (inside) hold = Math.max(hold, now() + 1200); return; } if (!sunk() && !BC.contains('mb-open')) put(true);
}
setInterval(tick, 200);

/* ---------- 光标 ---------- */
const ZONE = () => Math.max(96, Z.G + Z.R + 12), onMap = t => t === document.documentElement || !!t.closest?.('#dy,#marks,#stream,#bar') || t.id === 'stage' || t.tagName === 'CANVAS';
addEventListener('wheel', () => { wheelAt = now(); clearTimeout(dwell); dwell = 0; }, { capture: true, passive: true });
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return; const t = now(), v = Math.hypot(e.clientX - last[0], e.clientY - last[1]) / Math.max(8, t - last[2]); last = [e.clientX, e.clientY, t]; const y = stage.getBoundingClientRect().bottom - e.clientY;
  if (!sunk()) { inside = y < ZONE() || !!e.target.closest?.(NEAR); return; } inside = false;
  /* 慢下来停 80 毫秒才升，快速掠过、按着拖动、刚滚过滚轮的都不算。指着图上能点的记号时，要到底边 40 像素以内才升，免得栏起来把它盖住 */
  const hot = M.mark.hot || $('dy').style.cursor === 'pointer', ok = y < (hot ? 40 : ZONE()) && y >= 0 && !e.buttons && t - wheelAt > 400 && onMap(e.target) && !BC.contains('show') && !BC.contains('bare');
  if (!ok || v > 1.1) { clearTimeout(dwell); dwell = 0; } if (ok && !dwell) dwell = setTimeout(() => { dwell = 0; if (now() - wheelAt > 400) { inside = true; up(); } }, 80);
}, true);
document.documentElement.addEventListener('pointerleave', () => { inside = false; clearTimeout(dwell); dwell = 0; });
/* ---------- 键盘：Tab 走到哪件，哪件先现 ---------- */
addEventListener('focusin', e => { if (e.target.closest?.(NEAR) && e.target.matches(':focus-visible') && !e.target.closest('#modebar')) up(2000); });

/* ---------- 手指：底边 40 像素高的一条，中间一根短横；点它或往上滑就升起，点地图、四秒不动就沉下 ---------- */
const duan = btn('', () => up(4000)); duan.id = 'duan'; duan.setAttribute('aria-label', '展开底栏'); duan.append(el('i')); stage.append(duan);
duan.addEventListener('pointerdown', e => { hand = e.clientY; }); duan.addEventListener('pointermove', e => { if (hand !== null && hand - e.clientY > 14) { hand = null; up(4000); } }); for (const n of ['pointerup', 'pointercancel']) duan.addEventListener(n, () => { hand = null; });
{ let p = null; $('dy').addEventListener('pointerdown', e => { p = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY]; }); $('dy').addEventListener('pointerup', e => { if (p && Math.hypot(e.clientX - p[0], e.clientY - p[1]) < 8 && !sunk()) down(); p = null; }); }
addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && e.target.closest?.('#bar')) hold = now() + 4000; }, true);

/* ---------- 图题：换了题、指到时写亮 ---------- */
{ let t = 0; new MutationObserver(() => { BC.add('liang'); clearTimeout(t); t = setTimeout(() => BC.remove('liang'), 4000); }).observe($('t-name'), { childList: true, characterData: true, subtree: true }); }

/* ---------- “更多”里的一项开关 ---------- */
const row = el('div', 'dk'), seg = el('div', 'seg'), bs = [['auto', '自动隐藏'], ['show', '始终显示']].map(([k, t]) => { const b = btn(t, () => set(k)); b.dataset.k = k; return b; }); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', '面板显示'); seg.append(...bs); row.append(el('span', '', '面板显示'), seg); $('menu').querySelector('.g.k').after(row);
const mark = () => { const k = auto() ? 'auto' : 'show'; for (const b of bs) b.setAttribute('aria-pressed', b.dataset.k === k); };
function set(k) { store[D.ui] = k; try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* 不记 */ } mark(); if (k === 'auto') hold = now() + 1200; tick(); M.huds?.(); M.dirty(); }
new MutationObserver(() => { mark(); hold = Math.max(hold, now() + 2500); if (!auto()) put(false); }).observe(B, { attributes: true, attributeFilter: ['data-ui'] }); mark();
{ let was = false; new MutationObserver(() => { const v = BC.contains('show'); if (v === was) return; was = v; if (v) { BC.add('liang'); setTimeout(() => BC.remove('liang'), 6000); } else hold = now() + 2500; tick(); }).observe(B, { attributes: true, attributeFilter: ['class'] }); }

const CSS = `
#rt,#keys,#modebar,#zhou,#stage #now{transition:transform 240ms cubic-bezier(.2,.7,.2,1),opacity 200ms}
body.chen :is(#rt,#keys){transform:translateY(calc(var(--G) + var(--R) + 4px));opacity:0;pointer-events:none}body.chen :is(#rt,#keys) *{pointer-events:none}body.chen #stage #stream{pointer-events:none}
/* 右下图层只剩图标，停在右边线上；指到就向左伸出名字和图例。用移动与裁切，不改宽度，图上的地名不必重排。收着时整条都算名字的点按范围，点下去总是换图层 */
body{--chen:calc(var(--G) + var(--R) - 6px)}body.sj{--chen:calc(var(--G) + var(--R) - 40px)}body.chen #modebar{transform:translateY(var(--chen))}#modebar .nm{transition:clip-path 200ms cubic-bezier(.2,.7,.2,1);clip-path:inset(-6px -6px -6px -6px)}#modebar .lg{transition:opacity 200ms}
#modebar .row{transition:transform 200ms cubic-bezier(.2,.7,.2,1)}body.chen:not(.mb-open) #modebar .lg{pointer-events:none}body.chen:not(.mb-open) #modebar .nm{clip-path:inset(-6px -260px -6px -6px)}body.chen:not(.mb-open) #modebar .nm::after{content:"";position:absolute;inset:0 0 0 -4px}
body.chen:not(.mb-open) #modebar:not(:hover,:focus-within) .row{transform:translateX(var(--mbx,0))}body.chen:not(.mb-open) #modebar:not(:hover,:focus-within) .nm{clip-path:inset(-6px calc(100% - 28px) -6px -6px)}body.chen:not(.mb-open) #modebar:not(:hover,:focus-within) .lg{opacity:0}
body.chen #stage #now{transform:translateY(calc(var(--G) + var(--R) - 6px))}body:not(.sj,.heng){--chen:calc(var(--G) + (var(--R) - 34px)/2 - 6px)!important}body.sj.chen #zhou{transform:translateY(var(--chen))}
#stage #title{transition:opacity 600ms}body.show.chen:not(.liang) #stage #title{opacity:0}
#duan{position:absolute;left:0;right:0;bottom:0;height:40px;padding:0;z-index:7;display:none;touch-action:none}#duan i{display:none;position:absolute;left:50%;bottom:13px;width:44px;height:3px;margin-left:-22px;background:var(--ya);opacity:.8;box-shadow:0 0 0 1px rgba(9,15,29,.6)}
body.chen.shou:not(.show,.bare,.voy,.sea) #duan{display:block}#stage:has(:is(#battle,#story,#view):not([hidden],.out)) #duan{display:none!important}
#stage #menu .dk{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0 12px;border-top:1px solid var(--xi);margin-top:7px;padding-top:7px;min-height:44px}#menu .dk>span{color:var(--hui)}#stage #menu .dk .seg{display:flex;gap:0 14px!important;border:0;background:none;padding:0;margin:0}#stage #menu .dk .seg button{min-height:32px;padding:0;border:0;background:none;color:var(--hui);font:inherit;font-size:inherit!important}#stage #menu .dk .seg button[aria-pressed=true]{color:var(--jin)}
/* 横拿手机、阅读：右边是窄轴，图层让到它左边 */
body.heng[data-ui=scroll]:not(.mb-open) #modebar{right:calc(var(--M) + 56px)}
/* 手机上面板从底下升起，图层在它底下，先隐去；电脑上图层在图例行里，面板压不到，照旧可点 */
body:is(.sj,.heng) #stage:has(:is(#menu,#mapbox,#voybox,#topic):not([hidden])) #modebar,body:is(.sj,.heng):has(dialog:modal) #modebar{visibility:hidden}
@media (prefers-reduced-motion:reduce){#rt,#keys,#modebar,#zhou,#stage #now{transition:opacity 200ms}#modebar .nm{transition:none}}
`;
D.style('dock-css', CSS); const shou = () => BC.toggle('shou', touch()); shou(); addEventListener('resize', shou); addEventListener('pointerdown', e => { if (e.pointerType === 'touch') BC.add('shou'); }, true);
/* 右下图层升起与沉下两处都一直空着，不写地名 */
const both = () => { const e = $('modebar'); if (!want() || !e || !e.offsetWidth || BC.contains('mb-open') || BC.contains('show')) return []; const r = [e.offsetLeft - 8, e.offsetTop - 4, e.offsetWidth + 16, e.offsetHeight + 8], d = Z.G + Z.R - (Z.sj ? 40 : 6); return [r, [r[0] + r[2] - 48, r[1] + d, 48, r[3]]]; };
{ const w = $('modebar')?.querySelector('.row'); if (w) new ResizeObserver(() => { const v = w.offsetWidth - 24; if (v > 0) w.style.setProperty('--mbx', v + 'px'); }).observe(w); }
M.dock = { up, down, both, set, get auto() { return want(); }, band: () => want() ? Math.round(34 * Z.u) : Z.G + Z.R + 4, wait: () => now() - rose < 700 ? 420 : 60, get sunk() { return sunk(); } };
/* 开头六秒从画面真正出来时算起 */
{ const w = setInterval(() => { if (document.documentElement.classList.contains('ready') && !BC.contains('cover')) { clearInterval(w); hold = Math.max(hold, now() + 6000); } }, 200); }
})();

;
/* 各项功能在地图上的入口。卡片外壳、引线与摆放都用 ban.js 的，这里只管从图上哪里进、卡里列什么。
   · 城邑卡、国家卡：补列当时在这里的人、周边战役、风物、从这里出发的远行、这里的配乐；国家卡脚上一排图层
   · 点空白处先出小签（属谁、近旁哪座城；海上写航线），再点小签才出“这里”的卡；桌面右键、手机长按直接出卡
   · 远行起点的船或行人记号 → 航程卡 → 出发；卡开着时，航线画在图上
   · 点图题换主线；点时间线上的年份，升出当年与前后两年的大事
   接口：world.js、app.js、voyage.js、ban.js 里各加了几处，见 合版_1227/补_上图.py。
   记号的图样一律经 pic() 取得，图标重定以后只改那一处。 */
(() => {
'use strict';
const M = window.MJ, D = M.ban, A = M.mode, W = M.world, ka = M.ka, $ = M.$, B = document.body, BC = B.classList, stage = $('stage'), { el, btn, raw, Z } = D, { clamp } = M, D0 = Math.PI / 180, ZONES = window.ZONES, V = () => (window.VOYAGES || []).filter(v => v.path?.length > 1);
/* Astra 定的字，译文还没有收进源表的先补上 */
const WORDS = { 这里: ['Here', 'ここ', '이곳'], 当地大事: ['Major local events', 'この地域の主な出来事', '이 지역의 주요 사건'], 当时在这里的人: ['People here at the time', '当時ここにいた人物', '당시 이곳에 있던 인물'], 周边战役: ['Nearby battles', '周辺の戦い', '인근 전투'], 风物: ['Local highlights', '地域の見どころ', '이 지역의 볼거리'], 从这里出发的远行: ['Journeys from here', 'ここから始まる旅', '이곳에서 출발한 여정'], 切换图层: ['Switch layers', 'レイヤーを切り替え', '레이어 변경'], 这里的配乐: ['Music for this location', 'この場所のBGM', '이곳의 배경 음악'], 选择主线: ['Choose a storyline', 'メインストーリーを選択', '주요 이야기 선택'], 经过这里的航线: ['Sea routes through here', 'ここを通る航路', '이곳을 지나는 항로'], '图上的标记、地名、国名都能点开': ['Click or tap any map marker, place name or country name', '地図上のマーカー・地名・国名はどれもタップして開けます', '지도의 마커, 지명, 국가명은 모두 눌러서 열 수 있습니다'], 当年大事: ['Major events of the year', 'この年の主な出来事', '그해의 주요 사건'], 出发: ['Set out', '出発する', '출발하기'], 看风物: ['Explore local highlights', '地域の見どころを見る', '지역 볼거리 보기'], '这里有 N 件大事': ['N events here', 'この場所の出来事はN件', '이곳의 사건 N건'],
  面板显示: ['Panel visibility', 'パネルの表示設定', '패널 표시 설정'], 自动隐藏: ['Auto-hide', '自動的に隠す', '자동 숨기기'], 始终显示: ['Always show', '常に表示', '항상 표시'], 展开底栏: ['Expand bottom bar', '下部バーを展開', '하단 바 펼치기'], 选择其他图层: ['Choose another layer', '別のレイヤーを選択', '다른 레이어 선택'], '标记都能点开。鼠标靠近地图边缘，面板就会出现。': ['Click any marker to open it. Move the pointer near the edge of the map to show hidden panels.', 'マーカーはどれもクリックで開けます。地図の端にポインターを近づけると、パネルが表示されます。', '모든 마커는 클릭해서 열 수 있습니다. 지도 가장자리에 포인터를 가까이 대면 패널이 나타납니다.'] };
const words = () => ['en', 'ja', 'ko'].forEach((l, i) => { const d = window.LANG?.[l]?.d; if (d) for (const k in WORDS) if (!d.has(k)) d.set(k, WORDS[k][i]); }); words(); { const w0 = D.words; D.words = () => { w0(); words(); }; }

/* ---------- 图样：只在这里取 ---------- */
if (!M.mark.ICON.xing) M.mark.ICON.xing = ['-B 1.5 M23.5 7.5V29', 'b M9.6 29.4L12 14.6q3.6-2.4 7 0l2.6 14.8Z', 'Z M10.4 24.4L12 14.6q3.6-2.4 7 0l1.8 9.8Z', 'R M7.4 15.4h4.8v6.4H7.4Z', 'S M13 9.4h5.4v3.4q-2.7 2-5.4 0Z', 'Y M8 9.8L15.7 3.6l7.7 6.2Z', '-S 1.7 M18.6 16.6l4.6 2']; // 戴笠持杖的行人，暂用
const pic = { voyage: v => M.voyMark?.(v) || (v.kind === '陆' ? 'i:xing' : 'i:voyage'), layer: (id, px) => { const q = M.layerIcon?.(id, px); if (q instanceof Node) return q; const t = el('span'); t.innerHTML = q || M.svgOf?.('m_' + id, px >= 30) || ''; return t.firstElementChild || t; } };

/* ---------- 某处有些什么 ---------- */
const gap = (a, b, c, d) => Math.acos(clamp(Math.sin(b * D0) * Math.sin(d * D0) + Math.cos(b * D0) * Math.cos(d * D0) * Math.cos((a - c) * D0), -1, 1)) / D0, ll = w => { const [l, b] = M.inv(w[0], w[1]); return [((l / D0 + 108 + 180) % 360 + 360) % 360 - 180, b / D0]; }, wrap = v => ((v + 180) % 360 + 360) % 360 - 180;
const cx = document.createElement('canvas').getContext('2d'), dry = w => W.dryAt(w[0]/5,w[1]/5), cname = c => W.tipOf(c, M.P, M.nowDate()).split('　')[0], nat = (lo, la) => { const o = W.ownerNear(lo, la); return o && o.name ? M.cards.find(o.name, o.code) || o.name : null; };
/* 近旁的城：先认眼前写着名字的，太远就不写 */
function townBy(w, lo, la) { const p = M.S(...w), d = M.nowDate(); let r = null, bd = 130; for (const c of W.cities) if (c.vis && c.name !== '·' && c.sx > 0 && !(c.from>d||c.until22<=d)) { const e = Math.hypot(c.sx - p[0], c.sy - p[1]); if (e < bd) { bd = e; r = c; } } if (r) return r; bd = 5; for (const c of W.cities) if (c.name !== '·' && c.type !== 'n' && c.rank < 6 && !(c.from > d || c.until22<=d)) { const e = gap(lo, la, c.lon, c.lat); if (e < bd) { bd = e; r = c; } } return r; }
function look(w, rt) { const [lo, la] = ll(w), land = dry(w), own = land ? W.ownerNear(lo, la) : null; return { w, lo, la, land, rt, own, city: townBy(w, lo, la) }; }
const by = (d, l, f) => l.map(q => [Math.abs(f(q) - d), q]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
/* 一处的各样内容；near(经, 纬, 限) 判断在不在这一处：城与空地按远近，国按当时属谁 */
const find = {
  deeds: near => { const d = M.nowDate(); return by(d, W.deeds.filter(q => q.at && near(q.at[0], q.at[1], 4)), q => q.d).map(q => ({ t: q.h || q.t, n: q.g, d: q.d, f: () => { M.toEvent(q, undefined, true); ka.openNow(); } })); },
  folk: (near, but) => { const d = M.nowDate(); return M.people.all.filter(p => { if (but?.has(p.n)) return false; const v = M.people.where(p, d); return v && d <= p.end && !(v[3] > 0) && near(wrap(v[0]), v[1], 1.3); }).sort((a, b) => (b.face !== undefined) - (a.face !== undefined)).map(p => ({ t: p.n, f: () => ka.toPerson(p.n) })); },
  wars: near => { const d = M.nowDate(), y = b => +(/\d{4}/.exec(b.ad || b.date) || [0])[0]; return by(d, M.battle.list.filter(b => M.period.has('b:'+b.id,d) && near(b.at[0], b.at[1], 4)), y).map(b => ({ t: b.name, n: b.ad?.includes('至') ? b.ad : y(b) + '年', f: () => ka.toBattle(b) })); },
  tales: near => W.cities.filter(c => c.tale && near(c.lon, c.lat, 2.5)).flatMap(c => c.tale).filter((t, i, l) => M.period.has('t:'+t.id) && l.findIndex(q => q.id === t.id) === i).map(t => ({ t: t.t, f: () => ka.toTale(t) })),
  trips: near => { const d = M.nowDate(); return by(d, V().filter(v => M.period.has('v:'+v.id,d) && near(wrap(v.path[0][0]), v.path[0][1], 2)), v => v.d[0]).map(v => ({ t: v.n, n: Math.floor(v.d[0]) + '年', f: () => trip(v) })); },
  lanes: (w, r = 9) => { const d = M.nowDate(), had = new Set(); return W.routes.filter(q => d >= q.a && d <= q.b && !had.has(q.long) && q.q.some(p => Math.hypot(p[0] - w[0] / 5, p[1] - w[1] / 5) < r) && had.add(q.long)).map(q => ({ t: q.name || q.long.split('　')[0], n: q.n, f: () => lane(q, w) })); },
  songs: (lo, la) => { const z = window.zoneOf(lo, la), l = M.songs.book.filter(g => g.kind !== 'bt').flatMap(g => g.list).filter((v, i, l) => l.findIndex(q => q.src === v.src) === i).map(v => [v, v.at && v.at[2] !== 'globe' ? gap(lo, la, v.at[0], v.at[1]) : 999]).filter(([v, g]) => (v.at ? v.at[2] : v.zone) === z || g < 6).sort((a, b) => a[1] - b[1]); return l.slice(0, 2).map(([v]) => ({ t: v.name, song: v.src, f: () => { M.songs.pick(v.src, true); setTimeout(tunes); } })); },
};
const tunes = () => { for (const b of document.querySelectorAll('[data-song]')) b.setAttribute('aria-pressed', M.sounding() && M.songs.hand.src === b.dataset.song); };
/* 写成一张两栏的表：左为名目，右为可点的名字；多的收在一个数字后面，大事写明件数 */
function table(rows) {
  const l = rows.filter(r => r[1].length); if (!l.length) return null; const d = el('dl', 'zai');
  for (const [k, items, most] of l) { const v = el('dd', 'zd'), lk = q => { const s = el('span', 'xi'), b = btn(q.t, q.f, 'lk'); if (q.song) b.dataset.song = q.song; s.append(b); if (q.n) s.append(el('small', '', q.n)); return s; }; v.append(...items.slice(0, most).map(lk)); const rest = items.slice(most);
    if (rest.length) { const big = k === '当地大事', b = btn(big ? '' : '+' + rest.length, () => { b.remove(); v.append(...rest.map(lk)); ka.dirty = true; M.dirty(); }, 'lk zk'); b.dataset.raw = ''; if (big) b.textContent = M.tr('这里有 N 件大事').replace('N', items.length); else b.setAttribute('aria-label', M.tr(k) + ' ' + items.length); (!big && v.querySelector(':scope>.xi:last-child') || v).append(b); /* “+2”跟着末一条走，不单占一行 */ } d.append(el('dt', 'zt', k), v); }
  setTimeout(tunes); return d;
}

/* ---------- 卡片打开前补上本地内容 ---------- */
function layers() {
  const d = el('div', 'cen'); d.setAttribute('role', 'group'); d.setAttribute('aria-label', '切换图层'); for (const q of A.list()) { const b = btn('', () => swap(q.id)); b.dataset.layer = q.id; b.title = q.t; b.setAttribute('aria-label', q.t); b.setAttribute('aria-pressed', A.id === q.id); b.append(pic.layer(q.id, 24)); d.append(b); } return d;
}
/* 换图层：浏览时卡收成小签，点小签原样打开；阅读时书卷不动。再点一次换回政区 */
function swap(id) { const o = ka.cur, p = ka.p, to = A.id === id ? 'map' : id; if (D.ui === 'scroll' || !o) { A.use(to); return; } const w = o.at?.w; ka.close(); A.use(to); if (w && p) sign({ w, t: typeof o.t === 'string' ? o.t : o.t.textContent, raw: typeof o.t !== 'string', f: () => o.c ? M.cards.show(o.c.n, p[0], p[1], o.c.lab) : ka.open(o) }); }
const add = (o, t) => { if (!t) return; const d = o.body.filter(b => b?.tagName === 'DL').pop(); d ? d.append(...t.children) : o.body.push(t); }; // 同卡上原有的几行合成一张表，左边一栏对得齐
function dress(o) {
  if (!o.now && o.key?.[0] !== 'v') lit(null); closePops(); drop(); if (!o.auto) known();
  if (!o.zai) {
    o.zai = 1; const k = o.key || '', had = new Set(o.body.filter(Boolean).flatMap(b => b.querySelectorAll ? [...b.querySelectorAll('button')].map(b => b.textContent) : []));
    if (k.startsWith('c:') && o.at?.w) { const [lo, la] = ll(o.at.w), near = (a, b, r) => gap(lo, la, a, b) < r, no = l => l.filter(q => !had.has(q.t)); add(o, table([['当时在这里的人', no(find.folk(near)), 5], ['周边战役', no(find.wars(near)), 3], ['从这里出发的远行', find.trips((a, b) => gap(lo, la, a, b) < 1), 3], ['这里的配乐', find.songs(lo, la), 2]])); }
    else if (k.startsWith('g:') && o.c) { const n = o.c.n, m = new Map(), near = (a, b) => { const i = a.toFixed(1) + ',' + b.toFixed(1); if (!m.has(i)) m.set(i, nat(a, b)); return m.get(i) === n; }, no = l => l.filter(q => !had.has(q.t)), c = o.at?.w && ll(o.at.w); add(o, table([['当时在这里的人', no(find.folk(near)), 5], ['周边战役', no(find.wars(near)), 3], ['风物', find.tales(near), 3], ['从这里出发的远行', by(M.nowDate(), V().filter(v => M.period.has('v:'+v.id) && M.cards.find(W.who(v.code), v.code) === n), v => v.d[0]).map(v => ({ t: v.n, n: Math.floor(v.d[0]) + '年', f: () => trip(v) })), 3], ['这里的配乐', c ? find.songs(...c) : [], 2]])); }
    if (k.startsWith('g:') || k.startsWith('x:')) o.cen = layers();
  }
  if (o.cen) { const i = o.body.indexOf(o.cen); if (i >= 0) o.body.splice(i, 1); if (D.ui === 'scroll') { o.tong = null; o.body.push(o.cen); } else o.tong = o.cen; }
}

/* ---------- 小签：点空白处先出这一枚 ---------- */
const qian = btn('', () => { const q = tag; if (!q || performance.now() - q.born < 350) return; /* 手机上同一下点按会落到刚冒出来的小签上，头三分之一秒不算 */ drop(); q.f(); }, 'xq'); qian.id = 'qian'; qian.hidden = true; stage.append(qian); let tag = null, tagT = 0;
const drop = () => { if (!tag) return; tag = null; qian.hidden = true; clearTimeout(tagT); M.huds(); M.dirty(); };
function sign(q) { // { w 图上位置, t 名, n 附注, f 点开做什么 }
  tag = q; q.ink=W.inkSerial57; q.born = performance.now(); q.yr = Math.floor(M.nowDate()); q.z0 = M.cam.z; const a = el('b', '', q.t); if (q.raw) raw(a); qian.classList.toggle('region57',!!q.own); qian.dataset.realm=q.own?.realm||q.own?.code||'';
  if(q.own){
    const mark=el('i','paint57'),copy=el('span','copy57');
    if(q.own.tie)mark.dataset.tie=q.own.tie;mark.style.background=q.own.dual||(q.own.swatch?'rgb('+q.own.swatch+')':'transparent');
    copy.append(a);
    const facts=(q.own.facts||[]).filter(([k,v])=>!/[0-9]{4}年/.test(k+v)), line=facts.find(([k])=>k==='占领方')||facts.find(([k])=>k!=='地区'&&k!=='当地管治')||facts[0];
    const other=W.crowns.dynastic?facts.find(q=>q!==line&&['共主','宗主国','君主家族','隶属','兼属'].includes(q[0])):facts.find(([k])=>k==='兼属');
    const liege=W.crowns.dynastic&&facts.find(t=>t!==line&&t!==other&&(t[0]==='宗主国'||t[0]==='共主'));
    for(const row of [line,other,liege].filter((a,i,r)=>a&&r.indexOf(a)===i)){
      const note=el('small','');const [k,v]=row;
      const target=M.lang?.()==='ja'&&(v==='清朝'||v==='明朝')?v:M.tr(v);
      note.append(...(k==='地区'?[target]:[M.tr(k),'　',target]));note.dataset.raw='';W.crowns.decorate(note,q.own.code,k);copy.append(note)}
    qian.replaceChildren(mark,copy);
  }else qian.replaceChildren(a, ...(q.n ? [el('span', '', q.n)] : [])); qian.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 7 10" aria-hidden="true"><path d="M1.5 1l4 4-4 4"/></svg>'); qian.hidden = false; $('tip').hidden = true; q.sd = 0; place(); requestAnimationFrame(() => { if (tag === q) { q.sd = 0; place(); M.huds(); M.dirty(); } }); clearTimeout(tagT); stay();
}
const stay = () => { tagT = setTimeout(() => { if (qian.matches(':hover,:focus')) stay(); else drop(); }, 9000); };
function place() {
  if (!tag) return; const p = M.S(...tag.w); if (Math.floor(M.nowDate()) !== tag.yr && (!M.playing||tag.own) || tag.own && W.inkSerial57!==tag.ink || Math.abs(Math.log(M.cam.z / tag.z0)) > .3 || (p[2] ?? 1) < .1 || p[0] < 0 || p[1] < 0 || p[0] > Z.w || p[1] > Z.h) { drop(); return; } const w = qian.offsetWidth, h = qian.offsetHeight; if (!w) return;
  // 先给关联地、城名和现有注记留位置。只在落签、换向或尺寸改变时选一次方向。
  const mobileRealm=tag.own&&Z.w<840;
  const floor=Z.h-(mobileRealm?Math.max(10,Z.G+Z.R+8):4);
  const gap=tag.own?.code?.startsWith('HR.')?84:34;
  const offset=side=>mobileRealm?([0,0,28,65,98][Math.abs(side)]||28):gap;
  const candidate=side=>side===1?[p[0]+14,p[1]-h/2]:
     side===-1?[p[0]-w-14,p[1]-h/2]:
     [clamp(p[0]-w/2,6,Z.w-w-6),side>0?p[1]-offset(side)-h:p[1]+offset(side)];
  const fits=sd=>{const [x,y]=candidate(sd);return x>=6&&x+w<=Z.w-6&&y>=6&&y+h<=floor};
  const layout=[Z.w,Z.h,w,h].join('/');
  if(!tag.sd||layout!==tag.sized||mobileRealm&&!fits(tag.sd)&&tag.stuck!==true){
    const capitals=W.cities.filter(c=>c.vis&&c.lb&&c.on).map(c=>c.lb);
    const avoid=[D.sign.on&&D.sign.b,...(M.named?.()||[]).map(r=>[r.x,r.y,r.w,r.h]),...capitals].filter(Boolean);
    const family=mobileRealm&&W.crowns.root(tag.own.code,M.nowDate());
    function penalty(side){
      const [x,y]=candidate(side),rect=[x,y,w,h],vertical=Math.abs(side)>1;
      let cost=(fits(side)?0:1e6)+(vertical?65+offset(side)*1.6:side<0?40:0);
      if(cost>=1e6&&mobileRealm)return cost;
      for(const box of avoid)cost+=D.lap(rect,box);
      if(mobileRealm)for(const box of capitals)if(D.lap(rect,box)>16)cost+=540;
      if(mobileRealm&&window.JX)for(const fraction of [.19,.5,.81]){
        const [u,v]=W.surfaceAt(x+fraction*w,y+h/2)??[NaN,NaN];
        if(!Number.isFinite(u+v)||!W.dryAt(u,v))continue;
        const k=W.codes[JX.at(u,v)?.code];
        cost+=k===tag.own.code?230:family&&k&&W.crowns.root(k,M.nowDate())===family?190:28;
      }
      return cost;
    }
    let choices=mobileRealm?[1,-1,2,-2,3,-3,4,-4]:[1,-1];
    tag.sd=choices.map(s=>[s,penalty(s)]).sort((u,v)=>u[1]-v[1])[0][0];
    if(mobileRealm&&!fits(tag.sd))tag.sd=p[1]>28+h+6?2:-2;
    tag.stuck=!fits(tag.sd);tag.sized=layout;
  }
  const rise=mobileRealm?Math.abs(tag.sd)>1:tag.own&&p[0]<w+20&&Z.w-p[0]<w+20;
  const [px,py]=candidate(rise&&!mobileRealm?(p[1]>gap+h+26?2:-2):tag.sd);
  const left=clamp(px,6,Z.w-w-6),top=clamp(py,6,Z.h-h-(rise||mobileRealm?Math.max(10,Z.G+Z.R+8):4));
  qian.classList.toggle('zuo',tag.sd===-1);
  qian.style.left=left+'px';qian.style.top=top+'px';
  qian.classList.toggle('rise53',!!rise);
  if(rise){
   const down=p[1]>top+h;
   qian.style.setProperty('--tagX',(p[0]-left)+'px');qian.style.setProperty('--pointY',(p[1]-top)+'px');
   qian.style.setProperty('--tagY',(down?h:p[1]-top)+'px');qian.style.setProperty('--tagH',Math.max(0,down?p[1]-top-h:top-p[1])+'px')
  }
}
const quan = n => ({ 明: '大明', 清: '大清' })[n] || n; // 与图上的国名写成一样
function word(q) { // 小签上写什么
  const c = q.city ? cname(q.city) : ''; if (q.rt) return [q.rt.name || q.rt.long.split('　')[0], q.rt.b>=1723?q.rt.a+'年起':q.rt.a+'至'+q.rt.b+'年']; if (q.land) return q.own?.name ? [quan(q.own.name),q.own.group|| (c===q.own.name?'':c)] : c ? [c, ''] : null; return [q.city && gap(q.lo, q.la, q.city.lon, q.city.lat) < 7 ? '海' : '大洋', c];
}
/* 由 app.js 来叫：点的地方没有记号、城名、国名。had 为点之前正开着卡，那一下只算收起 */
function blank(x, y, rt, had) {
  const old = tag; drop(); if (had || M.showing || A.voyage || A.sea) return; const go = () => {
    if (ka.cur) return; const w = D.whereIs(x, y); if (!w) return; if (old && Math.hypot(M.S(...old.w)[0] - x, M.S(...old.w)[1] - y) < 14) return; const q = look(w, rt); if (A.veil(q.lo, q.la, 1)) return; const t = word(q); if (t) sign({ w, t: t[0], n: t[1],own:!rt&&q.land?q.own:null, f: () => rt ? lane(rt, w) : here(q) }); };
  A.plain || A.id === 'relief' ? go() : setTimeout(go); // 专题图上点一处，先出那一层自己的说明；没有说明才出小签
}
/* 同一处叠着三个以上年份的几件：卡上写起止，名字后面各注年份 */
const yrs = all => { const l = all.map(o => +/^(\d{4})年/.exec(o.g)?.[1]); return l.every(Boolean) && new Set(l).size > 2 ? l : null; }, span = all => { const l = yrs(all); return l && `${Math.min(...l)}至${Math.max(...l)}年`; }, dated = (b, o, all) => { if (!yrs(all)) return null; b.append(el('small', 'nd', /^\d{4}年/.exec(o.g)[0])); return b; };
/* “这里”的卡 */
function fact57(q){
 if(!q.land||!q.own)return null;
 const o=q.own,lines=el('dl','zai lookup57');
 const mark=el('i','paint57');mark.style.background=o.dual||(o.swatch?'rgb('+o.swatch+')':'transparent');
 const name=el('dd','zd');if(o.swatch)name.append(mark);
 name.append(el('span','',o.name));
 lines.append(el('dt','','图例'),name);
 for(const [k,v] of o.facts||[])if(v&&v!==o.name)lines.append(el('dt','',k),el('dd','zd',v));
 return lines;
}
function here(q) {
  const near = (a, b, r) => gap(q.lo, q.la, a, b) < r, t = word({ ...q, rt: null }); if (!t) return; let head = t[0]; if (q.own?.name && M.cards.find(q.own.name, q.own.code)) { head = btn(quan(q.own.name), () => { const p = M.S(...q.w); ka.close(); M.cards.show(M.cards.find(q.own.name, q.own.code), p[0], p[1]); }, 'lk0 da'); }
  let s = null; if (q.city) { s = btn(cname(q.city), () => { const c = q.city; ka.close(); const p = M.S(c.x * 5, c.y * 5); W.history(c, p[0], p[1]); }, 'lk0 cz'); }
  const nearby61=[];
  if(s&&q.own){
    const area=q.own.group||'',city=cname(q.city);
    if(city!==area&&city!==q.own.name){
      const jump=s;
      nearby61.push({t:city,f:()=>jump.click()});
      s=area&&area!==q.own.name?el('span','',area):null;
    }
  }
  const d = table([['附近城镇',nearby61,1],['当地大事', find.deeds(near), 3], ['当时在这里的人', q.land ? find.folk((a, b) => near(a, b, 1.8)) : [], 5], ['周边战役', find.wars(near), 3], ['风物', find.tales(near), 3], ['从这里出发的远行', find.trips(near), 3], ['经过这里的航线', q.land ? [] : find.lanes(q.w), 4], ['这里的配乐', find.songs(q.lo, q.la), 2]]);
  ka.open({ key: `x:${q.lo.toFixed(2)},${q.la.toFixed(2)}`, at: { w: q.w, r: 7 }, g: q.land&&q.own?String(Math.floor(M.nowDate()))+'年':'这里', s, t: head, body: [fact57(q),d], foot: [] });
}
/* 航线：名称、所运的货、起讫年 */
function lane(q,w){
  const [x,y]=M.S(...w);
  A.laneCard({old:1,n:q.name,k:q.n,x:q.long,d:[q.a,q.b]},x,y);
  if(ka.cur)ka.cur.at={w,r:7};
  W.setHot(q);
}
/* 直接出“这里”的卡：右键、长按 */
function direct(x, y) { if (M.showing || A.voyage || A.sea || M.story?.on || M.view?.on || B.dataset.mode !== 'map') return false; const w = D.whereIs(x, y); if (!w) return false; const q = look(w, null); if (A.veil(q.lo, q.la, 1)) return false; here(q); return true; }
let press = null, long = 0, eaten = false;
{ const dy = $('dy'), stop = () => { clearTimeout(long); press = null; }; dy.addEventListener('pointerdown', e => { eaten = false; stop(); if (e.pointerType === 'mouse' || !e.isPrimary) return; press = [e.clientX, e.clientY]; long = setTimeout(() => setTimeout(() => { if (!press) return; const [x, y] = press; press = null; if (direct(x - M.SX, y - M.SY)) { eaten = true; navigator.vibrate?.(8); } }, 24), 480); /* 再让一拍：画面一时卡住时，先等已经抬起的手指算完 */ });
  dy.addEventListener('pointermove', e => { if (press && Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 8) stop(); }); for (const n of ['pointerup', 'pointercancel']) dy.addEventListener(n, stop);
  stage.addEventListener('contextmenu', e => { if (!e.target.closest?.('#dy,#marks,#pin')) return; e.preventDefault(); if (eaten || press) return; direct(e.clientX - M.SX, e.clientY - M.SY); }); }
/* app.js 松手时先问一句：右键与长按不再当作点选 */
const held = e => { const v = eaten || e.button === 2; eaten = false; return v; };

/* ---------- 远行的起点 ---------- */
let shown = null; const lit = v => { if (shown !== v) { shown = v; M.voyage.peek?.(v); } };
function trip(v) {
  const [lo0, la] = v.path[0], lo = wrap(lo0), p = M.S(...M.proj(lo, la)), y0 = Math.floor(v.d[0]), y1 = Math.floor(v.d[1]), out = (p[2] ?? 1) < .2 || p[0] < 60 || p[1] < 60 || p[0] > Z.w - 60 || p[1] > Z.h - Z.G - Z.R - 20; ka.close(); if (out) M.goto(lo, la, clamp(M.cam.z, 1.1, 3)); let im = null; if (v.img) { im = el('div', 'pt'); im.style.backgroundImage = `url("${M.asset((v.sage22 ? 'sages/' : 'voy/') + v.img)}")`; im.style.backgroundSize = 'cover'; im.style.backgroundPosition = '50% 25%'; const q = new Image(); q.onload = () => { if (q.height > q.width * 1.05) Object.assign(im.style, { backgroundSize: 'contain', backgroundPosition: '50% 50%', backgroundRepeat: 'no-repeat' }); }; q.src = M.asset((v.sage22 ? 'sages/' : 'voy/') + v.img); /* 竖幅的像整张放进去，不裁头脸 */ }
  ka.open({ key: 'v:' + v.id, at: { mark: 'v:' + v.id, w: M.proj(lo, la), r: 14 }, g: y0 === y1 ? y0 + '年' : `${y0}至${y1}年`, s: v.who || v.by || '', t: v.n, body: [im, ...String(v.x || '').split('\n').filter(Boolean).map(t => el('p', 't', t))], foot: [btn('出发', () => { ka.close(); M.voyage.enter(v.id); }, 'm'), v.s?.length && btn('史料出处', () => M.srcList(v.n, v.s), 's')], wait: out }); lit(v);
}
A.extra.push({ under(Y, d) {
  if (!M.busy) place(); /* 手机上由 app.js 逐帧来叫 */ if (A.voyage || A.sea || M.showing || !(A.plain || A.id === 'trade' || A.id === 'relief')) return; const z = M.mark.near(); if (z < .5) return; let on = null; /* 画面里的城，整帧只挑一次 */
  for (const v of V()) { if(!M.period.has('v:'+v.id,d))continue; const [lo, la] = v.path[0]; if (A.veil(wrap(lo), la)) continue; const w = M.proj(wrap(lo), la), [x, y, f] = M.S(...w); if ((f ?? 1) < .2) continue; const c = (on ||= W.cities.filter(c => c.vis)).find(c => Math.abs(c.sx - x) < 16 && Math.hypot(c.sx - x, c.sy - y) < 16);
    M.mark.put({ key: 'v:' + v.id, id: pic.voyage(v), cls: 'voy', x: c ? c.sx : x, y: c ? c.sy : y, w0: w, s: 23, w: 40, pale: false, off: (c ? M.mark.ext(c) : 4) + 14, tip: v.n, g: Math.floor(v.d[0]) + '年', fn: () => trip(v) }); }
} });
new MutationObserver(() => { if ($('event').hidden && !ka.cur) lit(null); }).observe($('event'), { attributes: true, attributeFilter: ['hidden'] });

/* ---------- 图题：换主线 ---------- */
const xuan = btn('', () => zx.hidden ? openLines() : closePops()); xuan.id = 'xuan'; xuan.setAttribute('aria-label', '选择主线'); xuan.title = '选择主线'; xuan.setAttribute('aria-expanded', false); $('title').append(xuan); const zx = el('div', 'tan'); zx.id = 'zx'; zx.hidden = true; zx.setAttribute('role', 'radiogroup'); zx.setAttribute('aria-label', '选择主线'); stage.append(zx);
function openLines() {
  closePops(); drop(); if (!$('menu').hidden) $('more').click(); ka.close(); const cur = B.dataset.walk || 'world'; zx.replaceChildren(...[['world', '世界'], ...ZONES].map(([k, t]) => { const b = btn('', () => { closePops(); M.setWalk(k); }); b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', k === cur); b.append(el('span', '', t)); return b; })); zx.hidden = false; xuan.setAttribute('aria-expanded', true);
  const q = stage.getBoundingClientRect(), t = $('title').getBoundingClientRect(), flat = getComputedStyle($('title')).writingMode === 'horizontal-tb', S = zx.style, x = flat ? Z.M : t.right - q.left + 16, y = flat ? t.bottom - q.top + 12 : Z.M, h = Z.sj ? 44 : Math.round(34 * Z.u), n = Math.max(3, Math.min(11, Math.floor((Z.h - Z.G - Z.R - y - 26) / h))); S.left = x + 'px'; S.top = y + 'px'; S.setProperty('--n', n); S.setProperty('--h', h + 'px'); pops(); if (xuan.matches(':focus-visible')) zx.querySelector('[aria-checked=true]')?.focus();
}
/* ---------- 年份：当年大事 ---------- */
const nian = btn('', () => dang.hidden ? openYear() : closePops()); nian.id = 'nian'; nian.setAttribute('aria-label', '当年大事'); nian.title = '当年大事'; nian.setAttribute('aria-expanded', false); const dang = el('section', 'tan'); dang.id = 'dang'; dang.hidden = true; dang.setAttribute('aria-label', '当年大事'); stage.append(nian, dang); let yx = [0, 0, 0];
const mark = (x, w, y) => { yx = [x, w, y]; const left=x-w/2-6,tf='translateX('+(Z.sj&&M.playing&&dang.hidden?Math.round(left):left)+'px)';
  if(nian._tf!==tf) nian.style.transform=nian._tf=tf;
  if(nian._w!==w){nian._w=w; nian.style.width=(w+12)+'px';nian.style.left='0px';}
  if(nian._y!==y){nian._y=y; nian.style.bottom=Math.max(0,-y-16)+'px';} if (!dang.hidden) seat(); const i = $('duan')?.firstChild; if (i && Z.w) { const c = Z.w / 2, hit = x + w / 2 + 10 > c - 22 && x - w / 2 - 44 < c + 22; i.style.left = !hit ? '50%' : x > c ? '25%' : '75%'; } };
const seat = () => { if (!Z.sj) dang.style.left = clamp(yx[0] - dang.offsetWidth / 2, Z.M, Z.w - Z.M - dang.offsetWidth) + 'px'; };
function openYear() {
  closePops(); drop(); if (!$('menu').hidden) $('more').click(); ka.close(); if (M.playing) M.pause(); M.dock?.up(1500); const y = Math.floor(M.nowDate() + 1e-6), z = M.eye && M.eye !== 'all' ? M.eye : '', yl = el('div', 'nl'); let now = null;
  for (const k of [y - 1, y, y + 1]) { const l = W.deeds.filter(q => Math.floor(q.d + 1e-6) === k).sort((a, b) => a.d - b.d); if (!l.length && k !== y) continue; const h = el('h3', k === y ? 'on' : ''); h.append(el('b', '', k + '年'), ...(k === y ? [el('span', '', '当年大事')] : [])); if (k === y) now = h; yl.append(h, ...l.map(q => { const b = btn('', () => { closePops(); M.toEvent(q, undefined, true); ka.openNow(); }); const month = q.g?.match(/^\d+年\d+月/); if (month) b.append(el('time', '', month[0])); b.append(el('span', '', q.h || q.t), el('small', '', ZONES.find(o => o[0] === q.rg)?.[1] || '')); if (q.rg === z) b.classList.add('me'); return b; })); }
  const f = el('footer'); f.append(btn('大事年表', () => { closePops(); $('open').click(); })); dang.replaceChildren(yl, f); dang.hidden = false; nian.setAttribute('aria-expanded', true); seat(); yl.scrollTop = Math.max(0, now.offsetTop - yl.offsetTop - (Z.sj ? 50 : 42)); pops(); if (nian.matches(':focus-visible')) dang.querySelector('h3.on + button')?.focus();
}
const pops = () => { M.huds(); M.dirty(); }, open_ = () => !zx.hidden || !dang.hidden;
function closePops() { if (!open_()) return; const f = zx.contains(document.activeElement) ? xuan : dang.contains(document.activeElement) ? nian : null; zx.hidden = dang.hidden = true; xuan.setAttribute('aria-expanded', false); nian.setAttribute('aria-expanded', false); f?.focus({ preventScroll: true }); M.huds(); M.dirty(); }
addEventListener('pointerdown', e => { if (open_() && !e.target.closest?.('#zx,#dang,#xuan,#nian') && !(e.target.id === 'stream' && inYear(e.clientX - M.SX, e.clientY - M.SY) && !dang.hidden)) closePops(); }, true);
/* 时间线上松手时由 ban.js 来问：点的是不是年份 */
const inYear = (x, y) => Math.abs(x - yx[0]) < yx[1] / 2 + 6 && Math.abs(y - (Z.h + yx[2])) < 18, year = (x, y) => { if (!inYear(x, y)) return false; dang.hidden ? openYear() : closePops(); return true; };
$('stream').addEventListener('pointermove', e => { if (!e.buttons) $('stream').style.cursor = inYear(e.clientX - M.SX, e.clientY - M.SY) ? 'pointer' : ''; });

/* ---------- 键盘：Esc 先收这里开着的；方向键在两张小表里走 ---------- */
function key(e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const eat = () => { e.preventDefault(); e.stopImmediatePropagation(); };
  if (e.key === 'Escape' && (open_() || tag)) { if (document.querySelector('dialog:modal') || M.voyage?.on || B.dataset.mode !== 'map') return; eat(); open_() ? closePops() : drop(); return; } if (!open_()) return; const p = zx.hidden ? dang : zx, l = [...p.querySelectorAll('button')], i = l.indexOf(document.activeElement); if (i < 0) return; const d = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { eat(); l[(i + d + l.length) % l.length].focus(); }
}

new MutationObserver(() => { if (!$('menu').hidden) { drop(); closePops(); } }).observe($('menu'), { attributes: true, attributeFilter: ['hidden'] });

/* ---------- 头一次打开：记号轻轻动一下，旁边一行短字，点过一次不再出现 ---------- */
const KEY = 'mjsh-onmap', read = () => { try { return localStorage.getItem(KEY); } catch { return '1'; } }; let tipE = null;
function known() { if (tipE) { tipE.remove(); tipE = null; $('pin').classList.remove('dou'); } if (!read()) try { localStorage.setItem(KEY, '1'); } catch { /* 不记 */ } }
function teach() {
  if (read() || M.showing || M.battle?.on || ka.cur || BC.contains('chapter')) return false; const s = D.sign; if (!s.on || !s.b) return false; tipE = el('div', 'xq', Z.sj || !M.dock?.auto || matchMedia('(pointer:coarse)').matches ? '图上的标记、地名、国名都能点开' : '标记都能点开。鼠标靠近地图边缘，面板就会出现。'); tipE.id = 'jiao'; stage.append(tipE); $('pin').classList.add('dou');
  let tipKey='',row65=null,rowH65=40;
  const el65=$('modebar')?.querySelector('.row');
  if(el65&&typeof ResizeObserver==='function'){
    row65=new ResizeObserver(entries=>{
      const q=entries[0];rowH65=q.borderBoxSize?.[0]?.blockSize??q.contentRect.height;
      tipKey='';
    });
    row65.observe(el65);
  }
  const lay = () => { if (!tipE) {row65?.disconnect();return} if (M.battle?.on) { tipKey='';tipE.style.visibility='hidden'; requestAnimationFrame(lay); return; } if (Z.sj) {
    const key=[Z.w,Z.h,Z.M,BC.contains('chapter'),rowH65].join('/');
    if(key!==tipKey || !row65){
      tipKey=key;
      const h=row65?rowH65:el65?.getBoundingClientRect().height;
      tipE.style.visibility=h&&!BC.contains('chapter')?'':'hidden';
      tipE.style.left=Z.M+'px';tipE.style.top='auto';
      tipE.style.bottom='calc(var(--mbb) + '+((h||0)+8)+'px)';
    }
  } else if(tipKey){
    tipE.style.bottom='';tipKey='';tipE.style.visibility='hidden';
  } else if (!s.on || !s.b || BC.contains('chapter')) { tipE.style.visibility = 'hidden'; } else { tipE.style.visibility = ''; const w = tipE.offsetWidth, h = tipE.offsetHeight, y = s.b[1] + s.b[3] + 10; tipE.style.left = clamp(s.b[0], 8, Z.w - w - 8) + 'px'; tipE.style.top = (y + h > Z.h - Z.G - Z.R ? s.b[1] - h - 10 : y) + 'px'; } requestAnimationFrame(lay); }; lay(); setTimeout(() => { if (tipE) { tipE.remove(); tipE = null; $('pin').classList.remove('dou'); } }, 9000); return true;
}
{ let n = 0; const w = setInterval(() => { if (!document.documentElement.classList.contains('ready') || BC.contains('cover')) return; if (++n > 8 && teach() || n > 120) clearInterval(w); }, 500); }

/* ---------- 样式 ---------- */
D.style('onmap-css', `
#stage#stage#stage #qian{pointer-events:auto;cursor:pointer;height:32px;line-height:32px;display:flex;align-items:center;padding:0 11px;z-index:6}#stage#stage#stage #qian[hidden]{display:none}#qian svg{width:7px;height:10px;margin-left:10px;stroke:var(--jin);stroke-width:1.5;fill:none}#qian::before{content:"";position:absolute;left:-17px;top:50%;width:7px;height:7px;margin-top:-3.5px;border-radius:50%;background:var(--jin);box-shadow:0 0 0 2px rgba(9,15,29,.75)}#qian::after{content:"";position:absolute;left:-10px;width:10px;top:50%;height:1.5px;margin-top:-.75px;background:var(--jin)}#qian.zuo::before{left:auto;right:-17px}#qian.zuo::after{left:auto;right:-10px}#stage#stage#stage #qian:hover{background:var(--mo)}#stage#stage#stage #qian:hover b{color:#fff6e0}body.sj #stage#stage#stage #qian{height:40px;line-height:40px}@keyframes xian{from{opacity:0}}#qian{animation:xian 160ms!important}
#stage#stage#stage #qian.region57{max-width:min(268px,calc(100% - 36px));gap:10px;height:auto!important;min-height:40px;line-height:1.36!important;padding:8px 12px!important;background:#0c1525!important;mask-image:none!important;-webkit-mask-image:none!important;white-space:normal}
#stage #qian.region57 .copy57{display:grid;gap:2px;margin:0!important;min-width:0;line-height:1.4;color:var(--ya);overflow-wrap:anywhere}
#qian.region57 b{font-size:15px;font-weight:600;line-height:1.35}#qian.region57 small{font-size:12px;line-height:1.4;color:var(--hui)}
#qian.region57 svg{flex:none;margin:0}#qian.region57 .paint57,#ka .lookup57 .paint57{display:inline-block;flex:none;width:12px;height:10px;box-shadow:0 0 0 1px rgba(240,222,179,.68)}
#ka .lookup57{padding-bottom:10px;border-bottom:1px solid var(--xi)}#ka .lookup57 dd{display:flex;align-items:center;gap:9px}
#modebar .legend .k0{max-width:100%;overscroll-behavior:contain}#modebar .legend .keys span{white-space:normal;line-height:1.25}#modebar .legend .keys i{flex:none}
body:not(.sj) #modebar .legend .keys{grid-auto-columns:max-content;grid-template-rows:repeat(var(--n),minmax(var(--h),auto));column-gap:19px;padding:1px 2px}
body:not(.sj) #modebar .legend .keys span{max-width:min(18em,calc(var(--w0) - 30px));overflow-wrap:anywhere;padding:3px 0}
body.sj #stage #modebar .legend .keys{row-gap:5px;padding:3px 1px 4px}
body.sj #stage #modebar .legend .keys:has(span:nth-child(9)){display:grid;grid-template-rows:none;grid-template-columns:repeat(auto-fit,minmax(min(138px,100%),1fr));grid-auto-rows:minmax(23px,auto);gap:4px 13px;padding-bottom:12px}
body.sj #stage #modebar .legend .keys span{overflow-wrap:anywhere;min-width:0;line-height:1.42}
:is(#ka,#juan) .zai{gap:6px 14px}#ka .zt{max-width:104px;white-space:normal}.zd{display:flex;flex-wrap:wrap;gap:0 12px}.zd .xi{display:inline-flex;flex-wrap:wrap;align-items:baseline;max-width:100%}.zd .lk{margin-right:0}:is(#ka,#juan) .zd small{white-space:nowrap;margin-left:6px}.zd [aria-pressed=true]{color:var(--jin)}.zd .zk{margin:0;font-size:12.5px}.zd .xi>.zk{margin-left:12px}#ka .bd>dl+dl.zai{margin-top:6px}#ka .bd>.zai:first-child{margin-top:2px}.lk0.da{font:inherit;letter-spacing:inherit}.lk0.da:hover,.lk0.cz:hover{color:var(--jin)}.lk0.cz{border-bottom:1px solid var(--xi)!important;font-weight:600;color:var(--ya)}
#ka .cen{flex:none;display:flex;justify-content:space-between;margin:0 var(--P);height:42px;align-items:center;border-top:1px solid var(--xi)}.cen button{width:32px;height:34px;padding:0;display:grid;place-items:center;opacity:.72}.cen button svg{width:24px;height:24px;display:block}.cen button:hover{opacity:1}.cen button[aria-pressed=true]{opacity:1;box-shadow:inset 0 -1.5px 0 var(--jin)}body.sj #ka .cen{height:48px}body.sj .cen button{width:40px;height:44px}
button .nd{margin-left:8px;font-weight:500;font-size:12px;color:var(--hui)}
#ye .zd,#ye .zd .xi{display:block}#ye .zd .zk{line-height:var(--col)}#ye .cen button{display:inline-grid;width:var(--col);height:33px;vertical-align:middle}#juan#juan #ye .cen svg{width:22px;height:22px}#ye .cen button[aria-pressed=true]{box-shadow:none;background:linear-gradient(var(--jin),var(--jin)) 50% 100%/22px 1.5px no-repeat}
#stage #title #xuan{position:absolute;inset:-6px -8px;pointer-events:auto;padding:0;background:none;border:0}#title:has(#xuan:hover) h1{color:#f3dda6!important}#title #xuan:hover::after,#title #xuan[aria-expanded=true]::after{content:"";position:absolute;background:var(--jin);right:0;top:6px;bottom:6px;width:1.5px}:root.hz #title #xuan::after,body:is(.sj,.heng) #title #xuan::after{right:8px!important;left:8px;top:auto!important;bottom:0!important;width:auto!important;height:1.5px}
.tan{position:absolute;z-index:8;background:var(--ka);border-top:1.5px solid var(--jin);box-shadow:0 0 0 1px var(--xi);color:var(--ya);font-size:14px;font-weight:600;animation:zhan 200ms cubic-bezier(.2,.7,.2,1)}.tan[hidden]{display:none}.tan button{text-align:left;font:inherit;color:inherit;padding:0}
#zx{display:grid;grid-auto-flow:column;grid-template-rows:repeat(var(--n),var(--h));gap:0 26px;padding:7px 18px 9px;white-space:nowrap}#zx button span{padding:3px 0 2px;border-bottom:1px solid transparent}#zx button:hover,#zx [aria-checked=true]{color:var(--jin)}#zx [aria-checked=true] span{border-color:var(--jin)}
#nian{position:absolute;height:32px;padding:0;z-index:7;pointer-events:none;background:none}body.chen:not(.show) #nian{pointer-events:auto}body:is(.voy,.sea,.show,.bare) #nian,#stage:has(:is(#battle,#story,#view):not([hidden],.out)) #nian{display:none}
#dang{bottom:var(--top);width:300px;display:flex;flex-direction:column;max-height:min(380px,calc(100cqh - var(--top) - var(--M)))}#dang .nl{flex:1;min-height:0;overflow:auto;padding:4px 18px 8px;scrollbar-width:thin;scrollbar-color:var(--xi) transparent}#dang h3{display:flex;align-items:baseline;gap:10px;margin:10px 0 2px;font-size:13px;font-weight:600;line-height:22px;color:var(--hui)}#dang h3 b{font-weight:600}#dang h3.on b{font-size:20px;font-weight:900;color:var(--ya)}#dang h3.on span{color:var(--jin)}#dang .nl button{display:flex;align-items:baseline;gap:12px;width:100%;min-height:32px;padding:5px 0;line-height:22px}#dang .nl time{flex:none;font-size:12px;color:var(--hui);white-space:nowrap}#dang .nl span{min-width:0;overflow-wrap:anywhere}#dang .nl small{margin-left:auto;flex:none;font-size:12px;font-weight:500;color:var(--hui)}#dang .nl button:hover{color:var(--jin)}#dang footer{border-top:1px solid var(--xi);margin:0 18px;flex:none}#dang footer button{height:40px;font-size:13px;color:var(--jin)}
body.sj #dang{left:0!important;right:0;width:auto;bottom:var(--G);max-height:56cqh;padding-bottom:var(--R)}body.sj #dang .nl button{min-height:44px;align-items:center}body.chen.sj #dang{bottom:0}body.sj #stage:has(#dang:not([hidden])) :is(#zhou,#modebar){visibility:hidden}:root.hz body:not(.sj) #dang{width:364px}:root.hz body.sj #juan#juan:not(.x){width:auto}:root.hz #ye .zt{white-space:normal;max-width:92px}
/* hudong：头一次的提示排在菜单、名录底下，免得压住里面的字 */#stage#stage#stage #jiao{z-index:6;white-space:normal;max-width:min(380px,calc(100cqw - 32px));text-wrap:balance;line-height:20px;padding:7px 12px;animation:xian 300ms}#pin.dou b{animation:dou 900ms cubic-bezier(.3,.6,.3,1) 2}@keyframes dou{30%{transform:scale(1.18)}60%{transform:scale(.96)}}
body.bare :is(.tan,#jiao),body:is(.voy,.sea,.show) :is(#qian,.tan,#jiao),#stage:has(:is(#battle,#story,#view):not([hidden],.out)) :is(#qian,.tan,#jiao){display:none!important}
@media (prefers-reduced-motion:reduce){.tan,#pin.dou b{animation:none}}
`);
D.fix.push('qian', 'zx', 'dang', 'jiao');
{ const nm = $('modebar')?.querySelector('.nm'); if (nm) nm.title = '选择其他图层'; }
M.onmap = { place, lane /* hudong：由链接重开航线的卡 */, span, dated, blank, held, dress, key, mark, year, direct, trip, here, pic, get tag() { return tag; } };
D.layout(); D.shan.dirty = true; M.dirty();
})();

;
/* 功能介绍：翻开书封以后、进地图之前出一页，讲清九项功能（实景排头，图最大；没有实景的版本不列），点某一张就直接打开那一项。看过一次以后不再自动出，菜单里可以再打开。
   文字在下面的 window.JIE（四种文字，Astra 执笔）；图在 art/jie_<项>_<语言>.webp，都是地图上的实景。对外 MJ.jie = { due(), open(关闭后做什么), close(), on } */
window.JIE = {"zh": {"title": "地图怎么用", "lead": "浏览以地图为主，阅读时右侧常开说明栏，可选中英日韩多种语言。", "items": [{"id": "shi", "t": "实景", "x": "登上宁远城头，到杭州湖心亭看雪，在实景中自由走动、转头观看。人物会动，能听到周围的声音，沿途各站都有说明。"}, {"id": "time", "t": "时间轴", "x": "底部色带显示中国各方或世界大国历年领土面积。点击或拖动选年，按播放键逐年看。"}, {"id": "event", "t": "大事年表", "x": "点地图标记看大事、战事简介和史料出处，点国名或城市名看介绍和沿革。"}, {"id": "battle", "t": "战役演示", "x": "中日朝、欧洲、南亚等地的战役，可分段看战场全景、部队近景或跟随战斗。"}, {"id": "scenes", "t": "风物", "x": "从当时的画看各地城市、市集和节庆。画面会动，还能听到周围的声音。"}, {"id": "people", "t": "人物", "x": "人物都有画像，可以看他们的生平，也能在地图上看他们当时在哪里。"}, {"id": "voyage", "t": "远行", "x": "跟随镜头看航海、出使、探险等远行的路线，沿途各站都有说明。"}, {"id": "layers", "t": "图层", "x": "看地形、人口、经济、贸易、宗教、文化、战争、外交等，或看各国当时所知的世界。"}, {"id": "music", "t": "选曲", "x": "移动地图或观看远行时，配乐自动换成适合当地的曲子。也可自己选曲。"}], "go": "进入地图", "again": "以后可以从右下角的菜单重新打开这一页。", "menu": "功能介绍"}, "en": {"title": "Using the Map", "lead": "Browse gives the map more room, while Read keeps the information panel open on the right. The interface is available in Chinese, English, Japanese and Korean.", "items": [{"id": "shi", "t": "Walk-through", "x": "Explore scenes on foot, from the walls of Ningyuan to Hangzhou’s Lake Pavilion in the snow. Look around, watch people move, listen to the sounds around you and stop to read notes along the way."}, {"id": "time", "t": "Timeline", "x": "Colored bands below show territory held by Chinese factions or world powers. Click or drag to choose a year, or press Play."}, {"id": "event", "t": "Events", "x": "Select a map marker for an event or battle summary and sources. Select a country or city name for its history."}, {"id": "battle", "t": "Battle animation", "x": "Battles unfold in stages in China, Japan, Korea, Europe and South Asia. Wide views, troop close-ups or tracking."}, {"id": "scenes", "t": "Local highlights", "x": "See cities, markets and festivals in animated art from the period, with sounds of everyday life."}, {"id": "people", "t": "People", "x": "View portraits and biographies, and find out where people were on the map at the time."}, {"id": "voyage", "t": "Journeys", "x": "Follow sea voyages, diplomatic missions and expeditions on the map, with notes at each stop along the way."}, {"id": "layers", "t": "Map Layers", "x": "Switch between terrain, population, economy, trade, religion, culture, war and diplomacy, or see the world as a particular country knew it."}, {"id": "music", "t": "Music", "x": "As you pan the map or travel, the music changes automatically to suit each region. You can also choose a track."}], "go": "Open the Map", "again": "You can reopen this page from the menu in the bottom right corner.", "menu": "Using the Map"}, "ja": {"title": "地図の使い方", "lead": "「閲覧」では地図を広く表示し、「読書」では右側に解説欄を常に表示します。画面の言語は中国語、英語、日本語、韓国語から選べます。", "items": [{"id": "shi", "t": "実景", "x": "寧遠の城壁の上や雪の杭州湖心亭などを自由に歩きながら見渡せます。人々が動き、周りの音も聞こえ、道中の各所には解説があります。"}, {"id": "time", "t": "時間軸", "x": "画面下の色帯は、中国の各勢力や世界の大国の領土の広さを年ごとに示します。クリックやドラッグで年を選ぶか、再生ボタンで自動的に年を進めます。"}, {"id": "event", "t": "年表", "x": "地図上の印を押すと、主な出来事や戦いの概要と史料の出典が読めます。国名や都市名を押すと、その概要や歴史がわかります。"}, {"id": "battle", "t": "戦場の再現", "x": "中国、日本、朝鮮、ヨーロッパ、南アジアなどの戦いを段階ごとに再現。戦場の全景、部隊の近景、戦闘を追う視点を選べます。"}, {"id": "scenes", "t": "各地の特色", "x": "当時の絵をもとに、各地の街並みや市場、祭りの様子を紹介します。絵が動き、周囲の音も聞こえます。"}, {"id": "people", "t": "人物", "x": "人物の肖像画と生涯を紹介します。それぞれの人物が当時どこにいたかも地図で確認できます。"}, {"id": "voyage", "t": "旅路", "x": "航海、使節の派遣、探検などの旅路をカメラがたどります。途中で立ち寄った場所ごとに解説があります。"}, {"id": "layers", "t": "地図のレイヤー", "x": "地形、人口、経済、貿易、宗教、文化、戦争、外交などの表示に切り替えられます。ある国が当時知っていた世界の範囲もわかります。"}, {"id": "music", "t": "選曲", "x": "地図を動かしたり旅路をたどったりすると、地域に合った曲に自動で切り替わります。自分でも選曲できます。"}], "go": "地図を開く", "again": "このページは画面右下のメニューからいつでも開けます。", "menu": "地図の使い方"}, "ko": {"title": "지도 사용법", "lead": "‘둘러보기’에서는 지도가 넓게 보이고, ‘읽기’에서는 오른쪽에 설명란이 항상 열려 있습니다. 화면 언어는 중국어, 영어, 일본어, 한국어 중에서 선택할 수 있습니다.", "items": [{"id": "shi", "t": "현장", "x": "영원성 성벽 위와 눈 내리는 항저우 호심정 등 여러 곳을 자유롭게 걸으며 둘러보세요. 사람들이 움직이고 주변 소리도 들리며, 길을 따라 곳곳에 설명이 있습니다."}, {"id": "time", "t": "시간축", "x": "화면 아래의 색 띠는 중국의 각 세력이나 세계 주요국의 영토 크기를 연도별로 보여 줍니다. 누르거나 드래그해 연도를 고르세요. 재생 버튼을 누르면 한 해씩 자동으로 넘어갑니다."}, {"id": "event", "t": "주요 사건 연표", "x": "지도의 표시를 누르면 주요 사건과 전투에 대한 짧은 설명과 사료 출처가 나옵니다. 나라나 도시 이름을 누르면 소개와 연혁을 볼 수 있습니다."}, {"id": "battle", "t": "전장 재현", "x": "중국, 일본, 조선, 유럽, 남아시아 등지에서 벌어진 전투를 단계별로 보여 줍니다. 전장 전체를 보거나 부대를 가까이서 살펴보거나 전투를 따라갈 수 있습니다."}, {"id": "scenes", "t": "지역 특색", "x": "당시 그림으로 여러 지역의 도시와 시장, 축제 모습을 소개합니다. 그림 속 장면이 움직이고 주변 소리도 들립니다."}, {"id": "people", "t": "인물", "x": "인물들의 초상화와 생애를 살펴보고, 각 인물이 당시 어디에 있었는지 지도에서 확인할 수 있습니다."}, {"id": "voyage", "t": "여정", "x": "항해, 사절단 파견, 탐험 등 여러 여정을 따라 화면이 이동합니다. 도중에 들른 곳마다 설명이 나옵니다."}, {"id": "layers", "t": "지도 레이어", "x": "지형, 인구, 경제, 무역, 종교, 문화, 전쟁, 외교 등으로 지도 표시를 바꿀 수 있습니다. 특정 국가가 당시 세계의 어디까지 알고 있었는지도 볼 수 있습니다."}, {"id": "music", "t": "음악 선택", "x": "지도를 움직이거나 여정을 따라가면서 지역이 바뀌면 그곳에 어울리는 음악으로 자동으로 바뀝니다. 직접 곡을 고를 수도 있습니다."}], "go": "지도 열기", "again": "나중에 화면 오른쪽 아래 메뉴에서 이 페이지를 다시 열 수 있습니다.", "menu": "지도 사용법"}};
(() => {
const M = window.MJ, W = window.JIE, stage = document.getElementById('stage'); if (!M || !W || !stage) return;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, KEY = 'mjsh-jie', $ = id => document.getElementById(id);
const wars = id => () => { $('warbtn').click(); requestAnimationFrame(() => M.ux.album(id)); }, DO = { shi: wars('i-list'), time: null, event: () => $('open').click(), battle: wars('w-list'), scenes: wars('s-list'), people: () => $('topicbtn').click(), voyage: () => $('seabtn').click(), layers: () => M.modebar?.open('layers'), music: () => $('songbtn').click() };
const LANG = [['中文', 'zh'], ['English', 'en'], ['日本語', 'ja'], ['한국어', 'ko']];
let box = null, done = null, was = null;
const lang = () => W[M.lang()] ? M.lang() : 'en';
function fill() {
  const l = lang(), w = W[l], pane = el('div', 'jw'), hd = el('header'), h = el('h2', '', w.title), tl = el('div', 'jl'), g = el('div', 'jg'), ft = el('footer'), go = el('button', 'go', w.go); box.setAttribute('aria-label', w.title);
  for (const [t, k] of LANG) { const b = el('button', '', t); b.type = 'button'; b.lang = k; b.setAttribute('aria-pressed', k === l); b.onclick = () => { if (box?.contains(b) && k !== lang()) document.querySelector('#texts [data-x=lang][data-v=' + k + ']')?.click(); }; tl.append(b); }
  const tx = el('div'); tx.append(h,el('p','ux-guide',w.lead)); hd.append(tx, tl);
  for (const q of w.items) { if (q.id === 'shi' && !M.view?.list?.length) continue; const b = el('button', q.id === 'shi' ? 'jc shi' : 'jc'), im = el('img'), d = el('div'); b.type = 'button'; im.src = q.id === 'shi' ? 'shi/qinhuai.webp' : `art/jie_${q.id}_${l}.webp`; im.alt = ''; im.decoding = 'async'; d.append(el('b', '', q.t), el('span', '', q.x)); b.append(im, d); b.onclick = () => { close(); const f = DO[q.id]; if (f) setTimeout(f, 260); }; g.append(b); }
  go.type = 'button'; go.onclick = close; ft.append(el('small', '', w.again), go); pane.append(hd, g, ...(M.hd ? [M.hd.jie(close)] : []) /* hudong：分享此刻、猜年份、自定义地图各一句 */, ft); pane.querySelectorAll('*').forEach(e => { e.dataset.raw = ''; }); box.replaceChildren(pane); const m = $('jiebtn'); if(m){const text=m.querySelector('.tx');if(text)text.textContent=w.menu;} M.ux.guide?.(pane,w);
}
function open(f) { if (box) return; was = document.activeElement; done = f || null; if (!f && M.playing) { M.play(false); done = () => M.play(true); } box = el('section'); box.id = 'jie'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.dataset.raw = ''; fill(); stage.append(box); void box.offsetWidth; box.classList.add('on'); box.querySelector('.go').focus({ preventScroll: true }); try { localStorage.setItem(KEY, '1'); } catch { /* 不记 */ } }
function close() { if (!box) return; const b = box; box = null; b.classList.remove('on'); setTimeout(() => b.remove(), 260); const f = done; done = null; f?.(); }
const due = () => { try { return !localStorage.getItem(KEY); } catch { return true; } };
addEventListener('keydown', e => { if (!box) return; if (e.key === 'Escape') { close(); e.preventDefault(); } if (e.key !== 'Tab') { if (e.key !== 'Enter' && e.key !== ' ') e.preventDefault(); e.stopImmediatePropagation(); return; } const l = [...box.querySelectorAll('button')], i = l.indexOf(document.activeElement), n = e.shiftKey ? i - 1 : i + 1; e.preventDefault(); e.stopImmediatePropagation(); l[(n + l.length) % l.length].focus(); }, true);
const mb = el('button', 'hou', W[lang()].menu); mb.id = 'jiebtn'; mb.type = 'button'; mb.dataset.raw = ''; mb.style.order = 8; mb.addEventListener('click', () => setTimeout(open, 60)); document.querySelector('#menu .g')?.append(mb);
new MutationObserver(() => { if (box) fill(); else (mb.querySelector('.tx')||mb).textContent = W[lang()].menu; }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang', 'lang'] });
const st = el('style'); st.textContent = `
#jie{position:absolute;inset:0;z-index:60;display:grid;place-items:center;overflow:auto;background:repeating-linear-gradient(0deg,rgba(247,239,220,.022) 0 1px,transparent 1px 3px),#0a1120;color:#f7efdc;opacity:0;transition:opacity 240ms;font-family:var(--read,inherit)}#jie.on{opacity:1}
#jie .jw{width:min(1180px,100% - 56px);padding:22px 0 0;transform:translateY(10px);transition:transform 320ms cubic-bezier(.2,.7,.2,1)}#jie.on .jw{transform:none}#jie footer{position:sticky;bottom:0;z-index:1;margin:0 -8px;padding:12px 8px 16px;background:linear-gradient(transparent,#0a1120 10px)}
#jie header{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding-bottom:14px;border-bottom:1px solid rgba(226,196,130,.42)}#jie h2{font:900 34px/1.2 var(--display);letter-spacing:.06em;color:#e2c482;margin:0}#jie header p{margin:8px 0 0;font-size:15px;line-height:1.6;color:#d9d3c0}
#jie button{font:inherit;color:inherit;background:none;border:0;border-radius:0;padding:0;cursor:pointer}#jie .jl{display:flex;gap:18px;flex:none;font-size:14px}#jie .jl button{padding:6px 0;border-bottom:1px solid transparent;color:#bdb7a4}#jie .jl button:hover,#jie .jl [aria-pressed=true]{color:#e2c482}#jie .jl [aria-pressed=true]{border-color:#e2c482}
#jie .jg{display:grid;grid-template-columns:repeat(4,1fr);gap:20px 18px;margin:18px 0 16px}#jie .jc{display:flex;flex-direction:column;text-align:left;outline-offset:4px}#jie .jc img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#111b30;box-shadow:0 0 0 1px rgba(226,196,130,.38);transition:box-shadow 160ms,filter 160ms;filter:saturate(.95)}#jie .jc:hover img{box-shadow:0 0 0 2px #e2c482;filter:none}#jie .jc b{display:block;margin:10px 0 3px;font-size:17px;font-weight:800;letter-spacing:.04em;color:#f7efdc}#jie .jc:hover b{color:#e2c482}#jie .jc span{display:block;font-size:13.5px;line-height:1.62;color:#cfc9b7}
#jie footer{display:flex;align-items:center;justify-content:space-between;gap:20px}#jie footer small{font-size:13px;color:#bdb7a4}#jie .go{height:44px;padding:0 34px;background:#e2c482;color:#0a1120;font-weight:800;font-size:16px;letter-spacing:.06em}#jie .go:hover{background:#f3dda6}#jie :focus-visible{outline:2px solid #e2c482;outline-offset:3px}
/* 实景一项占两列两行，图随格子撑满；中等宽度时横在最上面一行 */
@container (min-width:1200px){#jie .jw:has(.shi){width:min(1480px,100% - 72px)}#jie .jw:has(.shi) .jg{grid-template-columns:repeat(6,1fr)}#jie .jc.shi{grid-area:1/1/span 2/span 2}#jie .jc.shi img{flex:1 1 0;min-height:0;aspect-ratio:auto}#jie .jc.shi b{font-size:22px;margin:12px 0 4px}#jie .jc.shi span{font-size:15px;line-height:1.66}}
@container (min-width:1200px) and (max-height:780px){#jie .jw{padding-top:12px}#jie .jc:not(.shi) img{aspect-ratio:21/10}#jie .jg{gap:12px 16px;margin:12px 0 8px}#jie .jc span{line-height:1.5}#jie .jc.shi span{line-height:1.5}#jie h2{font-size:28px}#jie header{padding-bottom:10px}#jie footer{padding:8px 8px 12px}}
@container (min-width:760px) and (max-width:1199px){#jie .jc.shi{grid-column:1/-1;flex-direction:row;gap:20px;align-items:center}#jie .jc.shi img{width:calc(50% - 9px);flex:none;aspect-ratio:21/9}#jie .jc.shi b{font-size:20px;margin:0 0 4px}#jie .jc.shi span{font-size:14.5px}}
@container (max-height:700px){#jie .jg{gap:12px 16px;margin:12px 0}#jie .jc img{aspect-ratio:21/9}#jie h2{font-size:26px}#jie .jw{padding:12px 0 0}#jie footer{padding:10px 8px 12px}}@container (max-height:480px){#jie .jw{width:calc(100% - 28px)}#jie .jg{gap:12px 14px}#jie header p{margin-top:4px;font-size:13px;line-height:1.5}#jie .jc b{margin-top:7px;font-size:15px}#jie .jc span{font-size:12.5px;line-height:1.5}#jie footer{padding:8px}#jie .go{height:40px}}
body:is(.sj) #jie{place-items:start center}body.sj #jie .jw{width:calc(100% - 32px);padding:16px 0 84px}body.sj #jie header{flex-direction:column-reverse;align-items:flex-start;gap:8px}body.sj #jie h2{font-size:26px}body.sj #jie .jg{grid-template-columns:1fr;gap:14px;margin:14px 0}body.sj #jie .jc{flex-direction:row;gap:12px;align-items:center}body.sj #jie .jc img{width:128px;flex:none;aspect-ratio:16/9}body.sj #jie .jc b{margin:0 0 2px;font-size:16px}body.sj #jie .jc span{font-size:13px;line-height:1.5}body.sj #jie footer{position:fixed;margin:0;left:0;right:0;bottom:0;padding:10px 16px;background:#0a1120;border-top:1px solid rgba(226,196,130,.42)}body.sj #jie footer small{font-size:12px;flex:1}body.sj #jie .go{padding:0 24px}
@media (prefers-reduced-motion:reduce){#jie,#jie .jw{transition:none}}`; document.head.append(st);
M.jie = { due, skip(){try{localStorage.setItem(KEY,"1")}catch{} this.skipped=true;}, open, close: () => { M.xuan?.close(); close(); }, get on() { return !!box || !!M.xuan?.on; } };
})();

;
/* 选择地图风格：第一次进地图前出一页，三张小图是同一处的三种画法，点中即选，按钮进入。选过一次不再自动出，之后在地图设置里换。
   原画法说明由 Astra 执笔（四种文字）；图在 art/xuan_<画法>.webp，都是地图上的实景。对外 MJ.xuan = { due(), open(关闭后做什么), close(), on } */
window.XUAN = {"zh": {"title": "选择疆域的画法", "jin": "洒金", "mo": "水墨", "xian": "勾边", "jin_d": "颜色渐淡，边缘散落细碎金箔", "mo_d": "颜色向外渐淡，如水墨洇开", "xian_d": "颜色涂满，四周勾出清晰界线", "go": "进入地图", "tip": "以后可在“地图设置”里更换。", "row": "疆域画法", "next": "继续"}, "en": {"title": "Choose how territories are drawn", "jin": "Gold flecks", "mo": "Ink wash", "xian": "Outline", "jin_d": "The color fades into scattered flecks of gold leaf.", "mo_d": "The color fades outward like ink spreading on paper.", "xian_d": "Each territory has a solid fill and a clear outline.", "go": "Open map", "tip": "You can change this later in Map settings.", "row": "Territory style", "next": "Continue"}, "ja": {"title": "領域の描き方を選択", "jin": "金箔", "mo": "墨のにじみ", "xian": "輪郭線", "jin_d": "外側ほど色が薄くなり、縁に細かな金箔が散ります。", "mo_d": "紙に墨がにじむように、外側ほど色が薄くなります。", "xian_d": "領域全体を塗りつぶし、周囲をくっきりとした線で囲みます。", "go": "地図を開く", "tip": "あとから「地図設定」で変更できます。", "row": "領域の描き方", "next": "次へ"}, "ko": {"title": "영역 표시 방식 선택", "jin": "금박", "mo": "먹 번짐", "xian": "윤곽선", "jin_d": "바깥쪽으로 갈수록 색이 옅어지고 가장자리에 작은 금박 조각이 흩어져 있습니다.", "mo_d": "종이에 먹이 번지듯 바깥쪽으로 갈수록 색이 옅어집니다.", "xian_d": "영역 전체에 색을 채우고 테두리를 선명하게 그립니다.", "go": "지도 보기", "tip": "나중에 ‘지도 설정’에서 변경할 수 있습니다.", "row": "영역 표시 방식", "next": "계속"}};
(() => {
const M = window.MJ, W = window.XUAN, stage = document.getElementById('stage'); if (!M || !W || !stage) return;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, KEY = 'mjsh-xuan', KIND = ['jin', 'mo', 'xian'];
const LANG = [['中文', 'zh'], ['English', 'en'], ['日本語', 'ja'], ['한국어', 'ko']], lang = () => W[M.lang()] ? M.lang() : 'en';
let box = null, done = null, cur = 'jin';
function pick(k) { cur = k; if(M.world?.edges.sty!==k)M.setEdge?.(k); for (const b of box.querySelectorAll('.xc')) { const on = b.dataset.k === k; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; } }
function fill() {
  const l=lang(), label=txt=>l==='zh'&&M.han&&document.documentElement.lang==='zh-Hant'?M.han(txt).replaceAll('洒金','灑金'):txt;
  const w=Object.fromEntries(Object.entries(W[l]).map(([k,v])=>[k,label(v)]));
  w.title=label(M.ux.t('选择地图风格','Choose a map style','地図の表示を選択','지도 스타일 선택'));
  const pane = el('div', 'xw'), tl = el('div', 'xl'), g = el('div', 'xg'), ft = el('footer'), go = el('button', 'go', M.jie?.due() ? w.next : w.go); box.setAttribute('aria-label', w.title); g.setAttribute('role', 'radiogroup'); g.setAttribute('aria-label', w.row);
  for (const [t, k] of LANG) { const b = el('button', '', t); b.type = 'button'; b.lang = k; b.setAttribute('aria-pressed', k === l); b.onclick = () => { if (k !== lang()) document.querySelector('#texts [data-x=lang][data-v=' + k + ']')?.click(); }; tl.append(b); }
  for (const k of KIND) { const b = el('button', 'xc'), f = el('span', 'xf'), im = el('img'); b.type = 'button'; b.dataset.k = k; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', w[k]+' '+w[k+'_d']); im.src = `art/xuan_${k}.webp`; im.alt = ''; f.append(im); b.append(f, el('b', '', w[k]), el('span', 'xd', w[k + '_d'])); b.onclick = () => pick(k); g.append(b); }
  go.type = 'button'; go.onclick = close; const actions=el('div','ux-starts');
 if(M.jie?.due()){
  const skip=el('button','go',w.go);skip.type='button';
  skip.onclick=()=>{M.jie.skip();close();};go.className='ux-help';go.textContent=label(M.ux.t('先看介绍','Show guide','使い方を見る','안내 보기'));actions.append(skip);
 }
 actions.append(go);ft.append(actions,el('small','',w.tip)); pane.append(tl, el('h2', '', w.title), g, M.realmSettings(true,true), ft); pane.querySelectorAll('*').forEach(e => { e.dataset.raw = ''; }); box.replaceChildren(pane); pick(cur);
}
function open(f) { if (box) return; done = f || null; cur = M.world?.edges.sty || 'jin'; box = el('section'); box.id = 'huafa'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.dataset.raw = ''; fill(); stage.append(box); void box.offsetWidth; box.classList.add('on'); const node=box;const focus=()=>{if(box===node)node.querySelector('[aria-checked=true]').focus({preventScroll:true})};focus();if (stage.closest('[inert]')) {const obs=new MutationObserver(()=>{if(!stage.closest('[inert]')||node!==box){obs.disconnect();focus()}});obs.observe(stage.closest('[inert]'),{attributes:true,attributeFilter:['inert']})} }
function close() { if (!box) return; const b = box; box = null; b.inert=true;try { localStorage.setItem(KEY, '1'); } catch { /* 不记 */ } b.classList.remove('on'); setTimeout(() => b.remove(), 320); const f = done; done = null; f?.(); }
const due = () => { try { return !localStorage.getItem(KEY); } catch { return false; } };
addEventListener('keydown', e => {
 if (!box) return;
 e.stopImmediatePropagation();
 const a=document.activeElement,key=e.key;
 if (key==='Escape') {e.preventDefault();close();return}
 if (key==='Tab') {
   const list=[...box.querySelectorAll('button')].filter(b=>b.tabIndex>=0&&!b.disabled);
   const i=list.indexOf(a);e.preventDefault();
   list[(i+(e.shiftKey?-1:1)+list.length)%list.length]?.focus();return;
 }
 const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[key];
 if(d||key==='Home'||key==='End'){
   const group=a?.closest?.('.xg,.realm-choice,.xl,.ux-starts');
   if(!group||!box.contains(group))return;
   e.preventDefault();
   const items=[...group.querySelectorAll('button')];
   const idx=key==='Home'?0:key==='End'?items.length-1:(items.indexOf(a)+d+items.length)%items.length;
   const next=items[idx];
   if(group.matches('.xg,.realm-choice'))next.click();
   next.focus();
 }
},true);
new MutationObserver(()=>{
 if(!box)return;
 const a=document.activeElement,targets=['.xl [aria-pressed=true]','.xg [aria-checked=true]','.realm-tones [aria-pressed=true]','.realm-light [aria-pressed=true]','.ux-starts .go','.ux-starts .ux-help'];
 const key=targets.find(t=>a?.matches(t))|| (a?.closest('.xl')?targets[0]:targets[1]);
 fill();
 box.querySelector(key)?.focus({preventScroll:true});
}).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang','lang']});
const st = el('style'); st.textContent = `
#huafa{position:absolute;inset:0;z-index:61;display:grid;place-items:center;overflow:auto;background:repeating-linear-gradient(0deg,rgba(247,239,220,.022) 0 1px,transparent 1px 3px),radial-gradient(120% 90% at 50% 42%,#14203a,#0a1120 72%);color:#f7efdc;opacity:0;transition:opacity 300ms;font-family:var(--read,inherit)}#huafa.on{opacity:1}
#huafa .xw{width:min(1360px,100% - 72px);padding:28px 0;display:flex;flex-direction:column;align-items:center}
#huafa button{font:inherit;color:inherit;background:none;border:0;border-radius:0;padding:0;cursor:pointer}
#huafa .xl{display:flex;gap:22px;font-size:14px}#huafa .xl button{padding:6px 0;border-bottom:1px solid transparent;color:#bdb7a4}#huafa .xl button:hover,#huafa .xl [aria-pressed=true]{color:#e2c482}#huafa .xl [aria-pressed=true]{border-color:#e2c482}
#huafa h2{font:900 38px/1.25 var(--display);letter-spacing:.08em;color:#e2c482;margin:20px 0 30px;text-align:center}
#huafa .xg{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;width:100%}#huafa .xc{display:flex;flex-direction:column;align-items:center;text-align:center;outline:0}
#huafa .xf{position:relative;display:block;width:100%;aspect-ratio:4/3;overflow:hidden;background:#111b30;box-shadow:0 0 0 1px rgba(226,196,130,.30);transition:box-shadow 260ms}#huafa .xf img{display:block;width:100%;height:100%;object-fit:cover;filter:brightness(.72) saturate(.85);transition:filter 320ms,transform 900ms cubic-bezier(.2,.7,.2,1)}
#huafa .xc:hover img{filter:brightness(.92)}#huafa [aria-checked=true] .xf{box-shadow:0 0 0 2px #e2c482,0 0 0 7px #0d1629,0 0 0 8px rgba(226,196,130,.62),0 18px 50px rgba(0,0,0,.45)}#huafa [aria-checked=true] img,#huafa [aria-checked=true]:hover img{filter:none;transform:scale(1.05)}#huafa .xc:focus-visible .xf{outline:2px solid #f7efdc;outline-offset:11px}
#huafa .xc b{margin:24px 0 6px;font:900 25px/1.3 var(--display);letter-spacing:.12em;margin-right:-.12em;color:#cfc9b7;transition:color 260ms}#huafa [aria-checked=true] b{color:#e2c482}#huafa .xd{font-size:15px;line-height:1.6;color:#bdb7a4;max-width:24em;text-wrap:balance}#huafa [aria-checked=true] .xd{color:#e6dfcb}
#huafa footer{display:flex;flex-direction:column;align-items:center;gap:12px;margin-top:32px}#huafa .go{height:48px;padding:0 46px;background:#e2c482;color:#0a1120;font-weight:800;font-size:17px;letter-spacing:.08em}#huafa .go:hover{background:#f3dda6}#huafa .go:focus-visible,#huafa .xl :focus-visible{outline:2px solid #f7efdc;outline-offset:3px}#huafa small{font-size:13px;color:#bdb7a4}
html:not([lang^=zh]) #huafa h2,html:not([lang^=zh]) #huafa .xc b{letter-spacing:.02em;margin-right:0}
/* 桌面沿用三幅实景。两组小图例讲解同一对领地，可直接点选。 */
#huafa{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;overscroll-behavior:contain;touch-action:pan-y;scroll-padding-block:12px}
#huafa .xw{box-sizing:border-box;width:min(1300px,90%);margin-block:auto;padding:22px 0;flex:none}
#huafa h2{font-size:clamp(28px,4cqh,40px);line-height:1.23;margin:clamp(10px,1.65cqh,20px) 0 clamp(18px,2.75cqh,32px)}
#huafa .xg{gap:clamp(22px,2.2cqw,34px);grid-template-columns:repeat(3,minmax(0,1fr))}
#huafa .xc{min-width:0}
#huafa .xf{aspect-ratio:auto;height:min(29cqh,22cqw,308px)}
#huafa .xf img{object-position:50% 65%}
#huafa .xc b{font-size:clamp(19px,2.85cqh,26px);margin:clamp(13px,2.1cqh,24px) 0 4px}
#huafa .xd{font-size:clamp(13px,1.85cqh,16px);line-height:1.45}
#stage #huafa .realm-panels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(30px,4.9cqw,72px);width:100%;max-width:1120px;margin-top:clamp(14px,3cqh,40px);align-items:start}
#stage #huafa .folio53{padding:0;text-align:center;min-width:0;--edge53:#15233b;--east53:#39827d;--west53:#bd703d}
#stage #huafa .folio53 b{display:flex;align-items:center;gap:16px;font:700 clamp(17px,2.3cqh,21px)/1.4 var(--display);letter-spacing:.10em;color:#e4c98d;margin-bottom:clamp(7px,1.2cqh,14px)}
#stage #huafa .folio53 b:before,#stage #huafa .folio53 b:after{content:"";height:1px;flex:1;background:linear-gradient(90deg,transparent,#d8b57966)}
#stage #huafa .folio53 b:after{transform:scaleX(-1)}
#stage #huafa .realm-choice{border:1px solid #dfc48852;border-radius:2px;background:#08112047;overflow:visible}
#stage #huafa .realm-choice button{position:relative;min-height:clamp(42px,6.45cqh,60px);gap:clamp(3px,.7cqw,11px);padding:4px;color:#e0d8c4;font:600 clamp(15px,1.95cqh,18px)/1.25 var(--display);letter-spacing:.075em}
#stage #huafa .realm-choice button[aria-pressed=true]{color:#ffe5a9;box-shadow:0 0 0 1px #e5c37f,inset 0 -2px 0 #e5c37f;background:linear-gradient(0deg,#d8b57830,#d8b57817);z-index:1}
#stage #huafa .realm-choice button:hover{color:#fff4da;background-color:#ebcb8721}
#stage #huafa .realm-choice button:focus-visible,#huafa .ux-help:focus-visible{outline:2px solid #fff3d1;outline-offset:3px;z-index:2}
#stage #huafa .realm-choice svg{flex:none;width:clamp(36px,3.6cqw,56px);height:auto;pointer-events:none;background:#0a1221;box-shadow:0 0 0 1px #edce8b49;overflow:hidden;border-radius:1px}
#stage #huafa .realm-choice .west,#stage #huafa .realm-choice .east{stroke:#edcc88;stroke-width:.9;fill:var(--west53)}
#stage #huafa .realm-choice .east{fill:var(--east53)}
#stage #huafa .realm-choice .inset{stroke:var(--west53);stroke-width:4.9;opacity:0}
#stage #huafa .realm-choice .seam{stroke:var(--edge53);stroke-width:1.32}
#stage #huafa .realm-choice .focus-edge{opacity:0;stroke-width:3.1;stroke:#fff1b6}
#stage #huafa .realm-choice .peaks{stroke:#251a12;stroke-width:1.25;opacity:.46}
#stage #huafa .realm-choice .sunlit{stroke:#ffdf93;stroke-width:1.2;opacity:.86}
#stage #huafa .realm-tones button:nth-child(2) .inset,#stage #huafa .realm-tones[data-choice="1"]+.realm-light .inset{opacity:1}
#stage #huafa .realm-tones button:nth-child(3) .east,#stage #huafa .realm-tones[data-choice="2"]+.realm-light .east{fill:var(--west53)}
#stage #huafa .realm-light button:nth-child(2) .west{fill:#edab6f}
#stage #huafa .realm-light button:nth-child(3) .focus-edge{opacity:1}
#stage #huafa .realm-hint{color:#cfc7b5;font-size:clamp(13px,1.77cqh,15px);letter-spacing:.025em;line-height:1.56;margin:9px 0 0;padding:0;min-height:1.56em;text-align:center;text-wrap:balance;white-space:normal}
#huafa footer{margin-top:clamp(18px,3.4cqh,38px);gap:10px}
#huafa .go{height:clamp(42px,5.8cqh,50px)}
#huafa .ux-starts button{cursor:pointer}
html:not([lang^=zh]) #stage #huafa .realm-choice button,html:not([lang^=zh]) #stage #huafa .folio53 b{letter-spacing:.01em}
html:not([lang^=zh]) #stage #huafa .realm-hint{min-height:3.12em;letter-spacing:0}
@container(max-width:1100px){
 #huafa .xw{width:92%}
 #stage #huafa .realm-panels{gap:24px}
 #stage #huafa .realm-hint{min-height:3.12em}
 #stage #huafa .realm-choice button{font-size:15px;letter-spacing:0}
 html:not([lang^=zh]) #stage #huafa .realm-choice svg{width:31px}
}
@container(max-width:940px) and (min-height:561px){
 #stage #huafa .realm-choice button{flex-direction:column;gap:3px;font-size:14px}
 #stage #huafa .realm-panels{gap:16px}
 #stage #huafa .realm-choice svg,html:not([lang^=zh]) #stage #huafa .realm-choice svg{width:40px}
}
@container(max-height:700px){
 #huafa .xw{padding:12px 0}
 #huafa h2{font-size:25px;margin:7px 0 15px}
 #huafa .xf{height:min(24cqh,19cqw)}
 #huafa .xc b{margin:14px 0 3px}
 #stage #huafa .realm-panels{margin-top:16px}
 #huafa footer{margin-top:14px;gap:6px}
}
@container(max-height:560px) and (min-width:530px){
 #huafa .xw{padding:8px 0;width:min(1040px,94%)}
 #huafa .xl{position:absolute;right:3%;top:7px;gap:13px;font-size:12px}
 #huafa h2{font-size:19px;margin:2px 0 12px;align-self:flex-start}
 #huafa .xg{gap:17px}
 #huafa .xf{height:clamp(62px,21cqh,121px)}
 #huafa .xc b{font-size:16px;margin:9px 0 1px}
 #huafa .xd{font-size:12px}
 #stage #huafa .realm-panels{margin-top:10px;gap:21px}
 #stage #huafa .folio53 b{font-size:14px;margin:0 0 5px}
 #stage #huafa .realm-choice button{flex-direction:row;font-size:13px;gap:3px;padding:3px;min-height:35px}
 #stage #huafa .realm-choice svg{width:33px}
 #stage #huafa .realm-hint,html:not([lang^=zh]) #stage #huafa .realm-hint{font-size:12px;margin-top:5px;line-height:1.35;min-height:2.7em}
 #huafa footer{margin-top:8px;gap:16px;flex-direction:row}
 #huafa .go{height:36px}
 #huafa small{font-size:11.5px}
}
@container(max-width:750px) and (max-height:560px){
 #stage #huafa .realm-choice svg,html:not([lang^=zh]) #stage #huafa .realm-choice svg{width:27px}
}
@container (max-width:529px) or ((max-width:680px) and (min-height:561px)){
 #stage #huafa .xw{width:calc(100% - 40px);max-width:500px;padding:14px 0 max(18px,env(safe-area-inset-bottom))}
 #stage #huafa .xl{font-size:14px;gap:20px}
 #stage #huafa h2{font-size:clamp(21px,3cqh,26px);margin:8px 0 16px}
 #stage #huafa .xg{grid-template-columns:1fr;gap:14px}
 #stage #huafa .xc{display:grid;grid-template-columns:39% 1fr;column-gap:18px;justify-items:start;text-align:left}
 #stage #huafa .xf{grid-row:1/3;height:clamp(60px,10.5cqh,110px);aspect-ratio:auto}
 #stage #huafa [aria-checked=true] .xf{box-shadow:0 0 0 1px #e2c482,0 0 0 4px #0d1629,0 0 0 5px #e2c482aa}
 #stage #huafa .xc:focus-visible .xf{outline-offset:6px}
 #stage #huafa .xc b{font-size:18px;align-self:end;margin:0 0 3px}
 #stage #huafa .xd{font-size:13px;line-height:1.4;align-self:start}
 #stage #huafa .realm-panels{grid-template-columns:1fr;margin-top:clamp(14px,2.35cqh,23px);gap:9px}
 #stage #huafa .folio53 b{font-size:16px;line-height:1.3;margin-bottom:6px}
 #stage #huafa .realm-choice button{flex-direction:row;gap:6px;font-size:15.5px;min-height:44px;padding:3px;letter-spacing:0}
 #stage #huafa .realm-choice svg{width:35px}
 #stage #huafa .realm-hint{font-size:12.8px;min-height:2.84em;line-height:1.42;margin-top:5px;letter-spacing:0}
 #stage #huafa footer{flex-direction:column;width:100%;gap:7px;margin-top:14px}
 #stage #huafa .go{height:43px}
 #stage #huafa small{font-size:12px;text-align:center}
 html:not([lang^=zh]) #stage #huafa .realm-choice button{gap:3px;font-size:14px}
 html:not([lang^=zh]) #stage #huafa .realm-choice svg{width:32px}
}
@container(max-width:365px){
 #stage #huafa .xw{width:calc(100% - 32px)}
 #stage #huafa .xl{gap:12px}
 #stage #huafa .realm-choice button{font-size:14px;gap:4px}
 #stage #huafa .realm-choice svg{width:31px}
 html:not([lang^=zh]) #stage #huafa .realm-choice button{flex-direction:column;gap:2px;font-size:13px}
}

@container (max-width:529px) and (max-height:769px){
 #stage #huafa .xw{padding-block:7px 10px}
 #stage #huafa h2{margin:4px 0 12px}
 #stage #huafa .xf{height:clamp(59px,9.65cqh,76px)}
 #stage #huafa .realm-panels{gap:5px;margin-top:12px}
 #stage #huafa .realm-hint{margin-top:4px}
 #stage #huafa footer{margin-top:9px;gap:5px}
}

@container (max-width:529px) and (max-height:670px){
 #stage #huafa .xg{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;position:relative;padding-bottom:36px}
 #stage #huafa:lang(zh) .xg{padding-bottom:22px}
 #stage #huafa .xc{display:flex;align-items:center;text-align:center}
 #stage #huafa .xc b{font-size:15px;margin:8px 0 2px;align-self:center;line-height:1.3}
 #stage #huafa .xf{height:clamp(58px,13cqh,87px)}
 #stage #huafa .xd{display:none}
 #stage #huafa .xc[aria-checked=true] .xd{display:block;position:absolute;bottom:0;left:0;right:0;max-width:none;font-size:12.25px;text-align:center;line-height:1.4}
 #stage #huafa .realm-panels{margin-top:9px;gap:5px}
 #stage #huafa .realm-choice button{min-height:40px}
 #stage #huafa .realm-hint{min-height:2.8em;font-size:12px}
 #stage #huafa .go{height:39px;padding-inline:14px}
 #stage #huafa footer{margin-top:4px}
}
@container(max-width:680px) and (min-width:530px) and (max-height:560px) {
 #stage #huafa .xw{width:94%;padding:6px 0}
 #stage #huafa .xl{gap:10px}
 #stage #huafa .xf{height:clamp(50px,19cqh,95px)}
 #stage #huafa .realm-panels{gap:14px}
 #stage #huafa .realm-choice button{min-height:34px;font-size:12px}
 #stage #huafa .realm-choice svg{width:24px}
 #stage #huafa footer{gap:10px}
 #stage #huafa .go{padding:0 12px}
 #stage #huafa .ux-starts{gap:12px}
}
@container(max-height:350px) and (min-width:530px){
 #stage #huafa .xf{height:16cqh}
 #stage #huafa .xc .xd{display:none}
 #stage #huafa .realm-panels{margin-top:6px}
 #stage #huafa .realm-hint{font-size:11px}
 #stage #huafa footer{margin-top:4px}
}

@media (prefers-reduced-motion:reduce){#huafa,#huafa *{transition:none!important}}`; document.head.append(st);
M.xuan = { due, open, close, get on() { return !!box; } };
})();


;document.head.append(Object.assign(document.createElement('style'),{id:'realm53',textContent:"#stage .realm-pick{padding:9px 0 4px;line-height:1.45;text-align:left;white-space:normal;color:#c8c3b2;font-size:13px;letter-spacing:.01em;max-width:100%;box-sizing:border-box}\n#stage .realm-pick b{display:block;font-weight:500;font-size:13px;color:var(--hui,#c8bea6);margin-bottom:6px}\n#stage .realm-choice{display:flex;border:1px solid #cfb37e49;border-radius:3px;overflow:hidden;align-items:stretch}\n#stage .realm-choice button{display:flex;align-items:center;justify-content:center;text-align:center;gap:7px;line-height:1.15;min-width:0;min-height:32px;flex:1 1 0;padding:5px 4px;color:#c2b89e;font-size:14px;box-sizing:border-box;white-space:normal;box-shadow:none;background:none}\n#stage .realm-choice button+button{border-left:1px solid #cfb37e40}\n#stage .realm-choice button[aria-pressed=true]{background:#d8b57826;color:#ffe3aa}\n#stage .realm-choice button:hover,#stage .realm-choice button:focus-visible{background:#e3c58e26;color:#fff3d2}\n#stage .realm-choice button:focus-visible{outline-offset:-2px;outline:1px solid #e2c482}\n#stage .realm-choice i{display:inline-block;background:linear-gradient(103deg,#83a191 0 46%,#0e1727 46% 54%,#b95261 54%);width:20px;height:14px;border-radius:2px;flex:none}\n#stage .realm-choice .r1{background:linear-gradient(103deg,#e2c381 0 45%,#0e1727 45% 51%,#e2c381 51% 66%,#b95261 66%)}\n#stage .realm-choice .r2{background:linear-gradient(103deg,#e2c381 0 46%,#0e1727 46% 54%,#f6dba1 54%)}\n#stage .realm-hint{margin:6px 0 0;padding:0;line-height:1.55;font-size:13px;color:#b9b3a3;max-width:32em;letter-spacing:0;text-wrap:pretty}\n#stage #modebar .realm-pick{margin:0 0 9px;padding:0 0 8px;border-bottom:1px solid #e2c48238;display:flex;align-items:center;gap:14px;flex-wrap:wrap;max-width:100%;row-gap:4px}\n#stage #modebar .realm-pick .realm-choice{flex:0 1 292px}\n#stage #modebar .realm-pick .realm-hint{flex:1 1 205px;min-width:150px;margin:0;font-size:12.5px}\n#stage #modebar .realm-pick b{display:none}\n#stage #modebar .realm-choice{max-width:330px}\n#stage #modebar .realm-pick .realm-hint{max-width:26em}\n#stage #apkey small{display:block;color:#d1c9b2;font-size:13px;line-height:1.6;letter-spacing:.04em;margin-left:24px}\n@media(max-width:750px){#stage .realm-choice button{min-height:38px;gap:4px;font-size:13px}#stage .realm-choice i{width:15px;height:12px}#stage #modebar .realm-pick{width:100%;display:block}#stage #modebar .realm-pick .realm-hint{margin:4px 0}#stage .realm-hint{font-size:12px}}\nhtml:not(:lang(zh)) #stage .realm-choice i{display:none}\n\n#stage .realm-light .realm-choice i{width:18px;height:14px;border-radius:45% 37% 40% 32%;background:#5b837f;box-sizing:border-box}\n#stage .realm-light .realm-choice .c0{background:#506c71;opacity:.73}\n#stage .realm-light .realm-choice .c1{background:radial-gradient(ellipse at 42% 52%,#ebd3a1 0,#adc29e 29%,#74a099 72%,#689395)}\n#stage .realm-light .realm-choice .c2{background:#507c7a;box-shadow:inset 0 0 0 1.6px #ffdb91,inset 0 0 4px #fae3ae67}\n#stage #modebar .realm-panels{display:flex;flex-direction:column;gap:5px;padding-bottom:8px;border-bottom:1px solid #d9bf7a47;margin-bottom:9px}\n#stage #modebar .realm-pick{width:100%;gap:5px 12px;align-items:center;margin:0;border:none;padding:0;display:flex;flex-wrap:wrap}\n#stage #modebar .realm-pick b{display:block;flex:0 0 59px;margin:0;line-height:1.3;font-size:13px;color:#dec9a2}\n#stage #modebar .realm-choice{flex:1 1 202px;min-width:0;max-width:262px}\n#stage #modebar .realm-choice button{min-height:31px;gap:4px;font-size:13px}\n#stage #modebar .realm-pick .realm-hint{flex:1 1 188px;max-width:320px;line-height:1.4;margin:0;min-height:2.8em;display:flex;align-items:center}\n#stage #apkey{max-width:min(390px,42vw);pointer-events:none}\nhtml:not(:lang(zh)) #stage #modebar .realm-pick b{flex-basis:83px;font-size:12px}\n#stage #mapbox .realm-panels{flex:none;display:grid;grid-template-columns:minmax(0,1fr)}\n#stage #mapbox .realm-pick{width:100%}\n#stage #mapbox .realm-pick .realm-choice button{min-height:35px}\n#stage #mapbox .realm-pick .realm-hint{font-size:12px}\n@media(max-width:900px),(max-height:600px){\n #stage #modebar .realm-pick .realm-hint{display:none}\n #stage #modebar #mb-pop .k0 .edg{white-space:normal;overflow-wrap:anywhere;line-height:1.55;height:auto;text-wrap:pretty}\n #stage #modebar .realm-choice{max-width:none;flex:1 1 0}\n #stage #modebar .realm-choice button{min-height:35px}\n #stage #modebar .realm-choice i{display:none}\n #stage #modebar .realm-pick{flex-wrap:nowrap;gap:6px}\n #stage #modebar .realm-pick b{flex-basis:54px}\n html:not(:lang(zh)) #stage #modebar .realm-pick b{flex-basis:68px}\n #stage #modebar .realm-pick button{font-size:12px;padding:3px 1px}\n}\n/* 在窄屏上让常用开关尽量留在第一屏，继续保留提示与手指点击的高度。 */\n@media(max-width:760px){\n #stage #mapbox .realm-pick{display:grid;grid-template-columns:minmax(59px,22%) minmax(0,1fr);gap:5px;align-items:center;padding:8px 0 3px}\n #stage #mapbox .realm-pick b{margin:0}\n #stage #mapbox .realm-choice{min-width:0}\n #stage #mapbox .realm-hint{grid-column:1/-1;margin:0;line-height:1.4;color:#c8c1ae}\n #stage #mapbox .realm-pick button{font-size:13px;gap:4px;padding:4px 1px}\n #stage #mapbox .realm-pick i{display:none}\n html:lang(zh) #stage #mapbox>h3:nth-of-type(-n+3){float:left;clear:left;width:33%;height:44px;margin:0;display:flex;align-items:center}\n html:lang(zh) #stage #mapbox>h3:nth-of-type(-n+3)+.seg{flex-wrap:wrap;min-height:44px}\n #stage #mapbox .realm-panels{clear:both}\n}\n@media(max-width:360px){\n html:lang(en) #stage :is(#mapbox,#modebar) .realm-pick button{font-size:11.5px;letter-spacing:0}\n #stage #modebar .realm-pick .realm-choice{min-width:0}\n}\n@media(max-height:490px) and (min-width:660px){\n #stage #modebar .realm-panels{flex-direction:row;gap:16px}\n #stage #modebar .realm-pick{flex:1 1 0;min-width:0}\n #stage #modebar .realm-pick b{display:none}\n #stage #modebar .realm-pick .realm-choice button{min-height:31px}\n}\n#stage #apshort{position:absolute;top:0;left:0;z-index:6;pointer-events:none;box-sizing:border-box;padding:4px 10px 4px 11px;\n background:linear-gradient(100deg,#101d2bf7,#0b1523ef);border:1px solid #edcc8969;border-radius:3px;box-shadow:inset 3px 0 var(--pigment),0 3px 10px #02071254;\n color:#ffebc0;font:600 14px/1.45 MingSerif,SimSun,serif;letter-spacing:.05em;\n max-width:min(230px,30vw);white-space:nowrap;text-overflow:ellipsis;overflow:hidden;user-select:none}\n#stage #apshort[hidden]{display:none!important}\n#stage #apkey small[data-relation],#stage #qian small[data-relation]{position:relative}\n#stage #apkey small[data-relation]::before,#stage #qian small[data-relation]::before{\n content:\"\";position:absolute;top:50%;left:-23px;width:12px;height:5px;transform:translateY(-50%);box-sizing:border-box;\n background:var(--realm);filter:drop-shadow(0 0 1px #e7dbb054)}\n#stage #qian small[data-relation]::before{left:-21px;width:11px}\n#stage :is(#apkey,#qian) small[data-relation=\"2\"]::before{background:linear-gradient(90deg,var(--realm) 0 40%,transparent 40% 60%,var(--realm) 60%)}\n#stage :is(#apkey,#qian) small[data-relation=\"3\"]::before{background:radial-gradient(circle,var(--realm) 1.45px,transparent 1.8px) 0 50% / 4px 4px repeat-x}\n@media(prefers-reduced-motion:no-preference){#stage #apshort:not([hidden]){animation:inkCardIn 105ms ease-out}}\n@keyframes inkCardIn{from{opacity:0}to{opacity:1}}\n#stage #aplead{position:absolute;z-index:5;pointer-events:none;left:0;top:0;height:1px;transform-origin:0 50%;background:#ffe6ad;box-shadow:0 0 0 1px #07101d80}\n#stage #aplead[hidden]{display:none!important}\n#stage #aplead::before{content:\"\";width:4px;height:4px;position:absolute;left:-2px;top:-1.5px;border-radius:50%;background:#ffdfa2;box-shadow:0 0 0 1px #141826e0}\n#stage #apkey.nearby{visibility:hidden}\n#stage #qian.region57 .paint57{align-self:flex-start;margin-top:5px}\n#stage #mapbox .realm-pick .realm-hint{min-height:3.1em}\n@media(max-width:760px){#stage #mapbox .realm-pick .realm-hint{min-height:2.8em}}\n\n"}));
