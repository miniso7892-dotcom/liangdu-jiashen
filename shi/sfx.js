/* 音效：战场按镜头所见分层混合（厮杀、马蹄、火、水、风、鼓），炮、铳、爆炸、城墙崩塌、金铁相击等随画面里发生的那一刻响起，
   远近和左右依画面位置定；第一视角里按人面朝的方向定。单发声在 audio/sfx，由 _制作 里的 换实录音效.py、合成音效.py 生成；循环声用 audio/amb。 */
(() => {
'use strict';
const M = window.MJ, { clamp, ss, mix } = M, R = Math.random, buf = {}, loops = new Map(); let ac = null, out = null, vol = 1, live = 0, war = false, pace = 1; vol = M.songs.volume() / .75; /* 上次调过的音量，一开始就照着来 */ /* pace 为战场放映的快慢 */
const KIND = { cannon: ['cannon1', 'cannon2', 'cannon3', 'cannon4', 'cannon5'], far: ['far1', 'far2', 'far3', 'far4'], musket: ['musket1', 'musket2', 'musket3', 'musket4'], volley: ['volley1', 'volley2', 'volley3'], boom: ['boom'], crash: ['crash'], clang: ['clang1', 'clang3', 'clang4', 'clang5', 'clang6'], splash: ['splash1', 'splash2'], thud: ['thud1', 'thud2'], arrows: ['arrows'], ram: ['ram1', 'ram2', 'ram3'], horn: ['horn'], conch: ['conch'], neigh: ['neigh1', 'neigh2'], gong: ['gong'], roll: ['roll'], stone: ['stone1', 'stone2', 'stone3'], snow: ['snow1', 'snow2', 'snow3', 'snow4'], wood: ['wood1', 'wood2'], pole: ['pole1', 'pole2', 'pole3'], pour: ['pour'], cup: ['cup'], qgu: ['qgu1', 'qgu2', 'qgu3'], qgk: ['qgu4'], qbo: ['qbo1', 'qbo2'], qbs: ['qbo3'], qluo: ['qluo1', 'qluo2'], qyao: ['qyao1', 'qyao2', 'qyao3'], qdi_: ['qdi1', 'qdi2'], qxiao: ['qxiao1', 'qxiao2', 'qxiao3', 'qxiao4'], geta: ['geta1', 'geta2', 'geta3', 'geta4'], dirt: ['dirt1', 'dirt2', 'dirt3'], cbell: ['cbell1', 'cbell2'], ro: ['ro1', 'ro2', 'ro3'], crate: ['crate1', 'crate2'], straw: ['straw1', 'straw2'], haozi: ['haozi1', 'haozi2', 'haozi3'], hao2: ['haozi4'], bark: ['bark1', 'bark2'], lash: ['lash1', 'lash2'], canvas: ['canvas1', 'canvas2']};
const GAIN = { cannon: .45, far: .42, musket: .15, volley: .34, boom: .5, crash: .5, clang: .15, splash: .26, thud: .17, arrows: .34, ram: .42, horn: .26, conch: .26, gong: .22, roll: .34, stone: .20, snow: .40, wood: .2, pole: .42, pour: .34, cup: .22, neigh: .20, qgu: .46, qgk: .30, qbo: .20, qbs: .13, qluo: .15, qyao: .30, qdi_: .16, qxiao: .30, geta: .30, dirt: .24, cbell: .5, ro: .34, crate: .42, straw: .3, haozi: .34, hao2: .3, bark: .22, lash: .34, canvas: .4}, GAP = { cannon: .11, far: .16, musket: .05, volley: .5, clang: .06, arrows: .45, ram: .3, splash: .12, thud: .14, neigh: 2.5 }, MINOR = new Set(['thud', 'clang', 'neigh', 'musket', 'arrows', 'splash']), last = {};
function boot() { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; c.attack.value = .004; c.release.value = .28; out = ac.createGain(); out.gain.value = vol; const a = ac.createGain(), k = ac.createDynamicsCompressor(), z = ac.createGain(); a.gain.value = .6; z.gain.value = .8; k.threshold.value = -6; k.knee.value = 0; k.ratio.value = 20; k.attack.value = .001; k.release.value = .12; out.connect(c).connect(a).connect(k).connect(z).connect(ac.destination); /* 先压平，再限住峰值，炮密时不破 */ } if (ac.state === 'suspended' && !document.hidden) ac.resume().catch(() => {}); return ac; }
const path = n => /^(ys|sx)-/.test(n) ? 'shi/tone/'+n+'.mp3' : n === 'drums' || !AMB.has(n) ? `audio/sfx/${n}.ogg` : `audio/amb/${n}.ogg`, AMB = new Set(['battle', 'horse', 'fire', 'ship', 'row', 'storm', 'insects', 'walla', 'market', 'gull', 'rain', 'bell', 'night', 'muyu', 'village', 'cnnight', 'shore']);
const retry = new Map(), has = {};
function get(n) {
  if (retry.get(n) > performance.now()) return Promise.resolve(null);
  return buf[n] ||= Promise.resolve().then(async () => {
    const ctx = boot(), file = M.blob ? await M.blob(path(n)) : await fetch(M.asset(path(n)));
    if (file.ok === false) throw Error(file.status);
    const b = await ctx.decodeAudioData(await file.arrayBuffer());
    retry.delete(n); return b;
  }).catch(() => { delete buf[n]; retry.set(n, performance.now() + 10000); return null; });
} const want = n => { get(n).then(b => { has[n] = b; }); };
/* 一声：v 音量，pan 左右，hi 高频上限（越远越闷），wait 稍后再响（光先到、声后到） */
function one(kind, { v = 1, pan = 0, hi = 20000, wait = 0, rate = 1 } = {}) {
  if (!M.sounding() || document.hidden || v < .012 || live > (MINOR.has(kind) ? 15 : 24)) return; /* 同时响的太多时，先舍零碎的 */ boot(); const now = ac.currentTime; if (now - (last[kind] ?? -9) < (GAP[kind] || 0) * (MINOR.has(kind) ? Math.max(1, pace) : 1)) return; last[kind] = now; const l = KIND[kind] || [kind], n = l[R() * l.length | 0], b = has[n]; if (!b) { want(n); return; }
  const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(), p = ac.createStereoPanner(); s.buffer = b; s.playbackRate.value = rate * (.94 + R() * .12); f.type = 'lowpass'; f.frequency.value = clamp(hi, 200, 20000); g.gain.value = v * (GAIN[kind] ?? .5) * (.88 + R() * .24); p.pan.value = clamp(pan, -.95, .95); s.connect(f).connect(g).connect(p).connect(out); s.start(now + wait); live++; s.onended = () => { live--; };
}
const famOf = (b, U) => { const v = b.sides && (b.sides[U.f] || b.sides[U.sd]); return v ? v.fam || (/明|清|土司|播州|藤牌|朝鲜/.test(v.n) ? 'cn' : 'eu') : U.f === 'H' ? 'eu' : 'cn'; }, DRUM = { cn: 'drums', jp: 'drumjp', eu: 'drumeu', ot: 'drumot' }; /* 战鼓随进攻的一方而异 */
/* 循环声：每次给出目标音量，自行渐变；归零一会儿即停 */
function loop(n, v, pan = 0) {
  let q = loops.get(n); if (!q) { if (v < .004 || retry.get(n) > performance.now()) return; q = { v: 0, idle: 0 }; loops.set(n, q); get(n).then(b => { if (loops.get(n) !== q) return; if (!b) { loops.delete(n); return; } q.s = ac.createBufferSource(); q.g = ac.createGain(); q.p = ac.createStereoPanner(); q.s.buffer = b; q.s.loop = true; q.g.gain.value = 0; q.s.connect(q.g).connect(q.p).connect(out); q.s.start(0, n.startsWith('drum') ? 0 : R() * b.duration); if (q.v) q.g.gain.setTargetAtTime(q.v, ac.currentTime, .6); }); }
  if (Math.abs(v - q.v) > .004 || !v && q.v) { q.v = v; q.g?.gain.setTargetAtTime(v, ac.currentTime, v > .02 ? .45 : .7); } q.p?.pan.setTargetAtTime(clamp(pan, -.8, .8), ac.currentTime, .5); if (v < .004) { if (++q.idle > 30) { try { q.s?.stop(); } catch { /* 已停 */ } loops.delete(n); } } else q.idle = 0;
}
/* 场内配乐只有一路。开声后才下载，整曲间隔一段环境声。用音频时钟计时，不依赖帧率。 */
let tune=null;
function score(name,volume=0) {
  if(tune && (tune.name!==name || !(volume>0))) {
    const q=tune; tune=null;
    if(q.g) q.g.gain.setTargetAtTime(0,ac.currentTime,.168);
    if(q.src) try{q.src.stop(ac.currentTime+.98)}catch{}
  }
  if(!name || volume<=0) return;
  if(!tune){
    if(retry.get(name)>performance.now())return;
    const q=tune={name,volume,b:null,next:0,src:null};
    get(name).then(b=>{
      if(tune!==q)return;
      if(!b){tune=null;return}
      q.b=b;q.g=ac.createGain(); q.g.gain.value=0; q.g.connect(out);
      q.g.gain.setTargetAtTime(q.volume,ac.currentTime,.65);
    });
  }
  const q=tune;
  if(Math.abs(q.volume-volume)>.002){
    q.g?.gain.setTargetAtTime(volume,ac.currentTime,volume<q.volume?.23:.96);
    q.volume=volume;
  }
  if(q.b && !q.src && ac.currentTime>=q.next && ac.state==='running'){
    const s=q.src=ac.createBufferSource(); s.buffer=q.b; s.connect(q.g);
    s.onended=()=>{s.disconnect(); if(q.src===s)q.src=null; if(tune!==q)q.g.disconnect()};
    s.start(); q.next=ac.currentTime+q.b.duration+14+R()*13;
  }
}
function scoreState(){
  return tune?{track:tune.name,gain:+tune.volume.toFixed(3),phase:tune.src?'playing':tune.b?'rest':'loading'}:null;
}
const quiet = (keepScore=false) => { if(!keepScore)score(null); for (const n of loops.keys()) loop(n, 0); };

/* ---------- 战场 ---------- */
const near = z => ss(1.05, 3.3, z), ROW = new Set(['gal', 'galn', 'galiot', 'lgss', 'panok', 'turtle', 'atake', 'seki', 'pat', 'sampan', 'raft']), COLD = new Set(['ningyuan', 'baishan', 'lutzen', 'pingrang', 'luliang']); let sig = '', nextClang = 0, nextShot = 0, volleyAt = -9e9, vt = {}, tp = 0, rp = 0, called = false, callAt = -9e9, beat = '';
const place = (x, y, z, W, H) => { const u = (x - W / 2) / (W / 2), v = (y - H / 2) / (H / 2), off = Math.max(0, Math.hypot(u, v) - .55), k = near(z), g = (.30 + .70 * k) / (1 + off * off * (1.2 + 2.2 * k)); return { g, pan: clamp(u * .75, -.9, .9), hi: mix(700, 16000, k) / (1 + off * 1.6), k }; };
function hear(kind, x, y, z, W, H, loud = 1) { const q = place(x, y, z, W, H); if (kind === 'volley') volleyAt = performance.now(); if (kind === 'cannon' && q.k < .3) return one('far', { v: q.g * 1.5 * loud, pan: q.pan }); one(kind, { v: q.g * loud, pan: q.pan, hi: q.hi, wait: (1 - q.k) * .12 }); }
/* 画面里正在放的一铳、一箭、一舷炮。画到的那一刻由 battle.js 逐个告知，人多时抽着响；整排齐放另有声音，不叠 */
let sides = new Map(), sideAt = -9e9, beatAt = -9e9;
function shot(kind, x, y, z, W, H, key) {
  const now = performance.now(); if (!war) return;
  if (kind === 'side') { if (sides.has(key)) return; if (sides.size > 300) sides.clear(); sides.set(key, 1); if (now - sideAt < 340) return; sideAt = now; hear('cannon', x, y, z, W, H, .55); return; }
  if (R() > .35) return; if (kind === 'musket') { if (now < nextShot || now - volleyAt < 1100) return; nextShot = now + 90 + R() * 200; } const q = place(x, y, z, W, H); one(kind, { v: q.g * (.6 + R() * .5), pan: q.pan, hi: q.hi, wait: (1 - q.k) * .12 });
}
/* 循环声的音量，按配乐在约负二十一分贝定：厮杀垫在曲子下面 */
const VOL = { fray: .62, roar: .55, sword: .6, gallop: .75, fire: .7, ship: .8, row: .8, storm: 1, insects: 1, hush: 1, drums: 1, drumjp: 1, drumeu: 1, drumot: 1 };
function mixWar() {
  if (M.sfx.hold) return; const s = M.battle?.sense?.(); if (!s || !war || !M.sounding() || document.hidden) { if (loops.size) quiet(); return; } const { b, t, fx, D, z, W, H, st, units, at } = s, k = near(z), here = (x, y) => { const p = at(x, y); return place(p[0], p[1], z, W, H); }, T = Object.fromEntries(Object.keys(VOL).map(n => [n, 0])), pan = {}, add = (n, v, p) => { if (v > T[n]) pan[n] = p || 0; T[n] = Math.min(1, Math.hypot(T[n], v)); }, now = performance.now(), key = b.id + s.pi; let fight = null;
  if (key !== sig) { sig = key; vt = {}; called = false; } else if (now > rp && t > tp) pace = mix(pace, clamp((t - tp) * D * 1000 / (now - rp), .5, 4), .25); const once = (i, f) => { const on = t >= f[1], was = vt['f' + i]; vt['f' + i] = on; return on && was === false && t - f[1] < .06; }; tp = t; rp = now;
  fx.forEach((f, i) => { const on = t >= f[1] && t <= f[2]; if (f[0] === 'fire') { if (t >= f[1]) { const q = here(f[3], f[4]); add('fire', q.g * .42 * Math.min(1.5, f[5] || 1), q.pan); } return; }
    if (f[0] === 'board' || f[0] === 'ladder' || f[0] === 'gate') { if (once(i, f)) { const u = f[0] === 'board' ? st[f[4]] : null, x = u ? u.x : f[3], y = u ? u.y : f[4]; if (isFinite(x) && isFinite(y)) { const q = here(x, y); one(f[0] === 'ladder' ? 'wood' : 'ram', { v: q.g * (f[0] === 'ladder' ? 1 : .5), pan: q.pan, hi: Math.min(q.hi, 1600), rate: f[0] === 'ladder' ? .8 : .85 }); } } } /* 船靠帮、梯搭墙、城门开 */
    if (!on) return;
    if (f[0] === 'clash') { const q = here(f[3], f[4]); add('fray', q.g * .42, q.pan); add('roar', q.g * .40, q.pan); add('sword', q.g * q.k * .46, q.pan); if (!fight || q.g > fight.g) fight = q; } else if (f[0] === 'ladder') { const q = here(f[3], f[4]); add('fray', q.g * .32, q.pan); add('roar', q.g * .38, q.pan); add('sword', q.g * q.k * .30, q.pan); if (!fight || q.g > fight.g) fight = q; } else if (f[0] === 'board') { const u = st[f[4]]; if (u) { const q = here(u.x, u.y); add('roar', q.g * .38, q.pan); add('sword', q.g * q.k * .42, q.pan); fight ||= q; } } else if (f[0] === 'cart') { const q = here(mix(f[3], f[5], (t - f[1]) / (f[2] - f[1])), f[6]); if (R() < .05) one('ram', { v: q.g, pan: q.pan, hi: q.hi }); } else if (f[0] === 'wind') add('storm', .55); else if (f[0] === 'snow') add('storm', .34);
    else if (f[0] === 'volley') { const q = 'v' + i; if (!(vt[q] > now)) { vt[q] = now + (2100 + R() * 1500) / Math.max(1, pace); const p = at(f[3], f[4]); hear('volley', p[0], p[1], z, W, H); } } });
  let atk = 0, lead = null, flee = null; const push = {}; for (const id in st) { const u = st[id], U = units[id]; if (!u || !u.n || u.st === 'hide') continue; const q = here(u.x, u.y), w = Math.min(1, Math.sqrt((U.m || 1000) * u.n / 9000)); if (u.st === 'attack' && u.moving) { const m = famOf(b, U); if (!(push[m]?.[0] > q.g)) push[m] = [q.g, U]; } if (!u.moving) continue; if (u.st === 'rout') flee = U;
    if (u.sea || U.ship) { const l = U.fl || (U.sk ? [U.sk] : U.f === 'H' ? ['dutch'] : ['sampan', 'fu', 'gan', 'fu']), oar = l.filter(n => ROW.has(n)).length / l.length; add('row', q.g * w * .34 * oar, q.pan); add('ship', q.g * w * .24 * (1 - oar), q.pan); } /* 桨船有桨声，帆船只有船浪 */ else if (s.cav(U)) { add('gallop', q.g * w * .58, q.pan); if (R() < .010) one('neigh', { v: q.g * (.4 + .6 * q.k), pan: q.pan, hi: q.hi }); } else if (u.st === 'attack') add('roar', q.g * w * .30, q.pan); }
  { const l = Object.keys(push).sort((m, n) => push[n][0] - push[m][0])[0]; const was = beat; beat = l && push[beat] && (push[beat][0] > push[l][0] * .5 || Math.abs(performance.now() - beatAt) < 6000) ? beat : l || ''; if (beat !== was) beatAt = performance.now(); if (beat) [atk, lead] = push[beat]; } /* 两边都在进攻时，不因镜头稍偏就来回换鼓，换过之后至少隔 6 秒 */
  const sea = b.env === 'sea' || M.battle.sea, cold = b.look === 'winter' || COLD.has(b.id); if (sea) add('ship', .24 + .16 * k); add('storm', b.look === 'winter' ? .28 : sea ? 0 : .14); /* 陆上也留一点风，静场不至于全无声息 */ if (s.night > .2) add(sea || cold ? 'hush' : 'insects', (sea || cold ? .34 : .24) * (fight ? .4 : 1)); if (lead) add(DRUM[famOf(b, lead)], (.20 + .22 * atk) * (1 - ss(.55, .8, t))); add('fray', .035);
  for (const n in T) loop(n, T[n] * VOL[n], pan[n]); if (fight && now > nextClang) { nextClang = now + (90 + R() * 520 / (.4 + fight.k)) * Math.max(1, pace); one('clang', { v: fight.g * fight.k * (.4 + R() * .8), pan: fight.pan + (R() - .5) * .7, hi: fight.hi }); }
  if (!called) { const cn = U => famOf(b, U) === 'cn'; if (lead) { called = true; if (now - callAt > 26000) { callAt = now; const f = famOf(b, lead); one(f === 'jp' ? 'conch' : f === 'cn' ? 'roll' : 'horn', { v: .8, hi: 6000 }); } } else if (t > .12 && flee && cn(flee)) { called = true; one('gong', { v: .7, hi: 5000 }); } } /* 动身进攻的那一刻击鼓吹号，败退才鸣金 */
}
setInterval(() => { if (war || loops.size) mixWar(); }, 110);
/* 第一视角：a 为声源在场景里的位置，按远近减弱，按面朝定左右 */
function from(kind, x, z, o = {}) { const e = M.view?.eye; if (!e) return one(kind, o); const dx = x - e.x, dz = z - e.z, d = Math.hypot(dx, dz), a = Math.atan2(dx, -dz) - (e.yaw ?? e.a ?? 0), far = o.far || 60; one(kind === 'cannon' && d > far * 3 ? 'far' : kind, { v: (o.v ?? 1) / (1 + d / far), pan: Math.sin(a) * Math.min(1, d / 4) * .85, hi: 18000 / (1 + d / far / 1.4), wait: Math.min(.9, d / 340), rate: o.rate }); }
M.sfx = { score, wake: boot, one, loop, hear, shot, from, quiet, war(on) { war = on; if (on) { boot(); [...Object.values(KIND).flat(), 'drums', 'drumjp', 'drumeu', 'drumot', 'fray', 'roar', 'sword', 'gallop'].forEach(want); } else quiet(); }, want: l => l.forEach(k => (KIND[k] || [k]).forEach(want)), get state() { return { music:scoreState(),war, live, loops: [...loops].map(([n, q]) => [n, +q.v.toFixed(3)]), ctx: ac?.state, loaded: Object.keys(has).filter(k => has[k]).length }; } };
/* 切到别处时收声停住，回来再接着 */
let nap = 0; document.addEventListener('visibilitychange', () => { if (!ac) return; clearTimeout(nap); if (document.hidden) { out.gain.setTargetAtTime(0, ac.currentTime, .08); nap = setTimeout(() => { if (document.hidden) ac.suspend().catch(() => {}); }, 450); } else { ac.resume().catch(() => {}); out.gain.setTargetAtTime(vol, ac.currentTime, .25); } });
const l0 = M.story?.loud; if (l0) M.story.loud = k => { l0(k); vol = k; if (out && !document.hidden) out.gain.setTargetAtTime(k, ac.currentTime, .1); };
})();
