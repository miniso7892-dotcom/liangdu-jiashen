/* 实景各处的声音：底下是几层长声（风、火、远处的喊杀），上面是跟着画面动作响的单声（开炮、凿城、撑篙、斟酒）和自己的脚步。
   每处一段：lay(e, t) 给出各层此刻的音量与左右，tick(t, dt, e) 管单声，foot(e) 说脚下是什么。坐标与场景相同，单位米 */
(() => {
'use strict';
const M = window.MJ, X = M.sfx, R = Math.random, { clamp, ss, mix } = M, D = {}, memo = {};
/* 某点传来的长声：按距离减弱，按面朝定左右 */
const at = (e, x, z, v, far) => { const dx = x - e.x, dz = z - e.z, d = Math.hypot(dx, dz), a = Math.atan2(dx, -dz) - e.yaw; return [v / (1 + d / far), Math.sin(a) * Math.min(1, d / 5) * .75]; };
const once = (k, on) => { const was = memo[k]; memo[k] = on; return on && was === false; }, maybe = (dt, per) => R() < dt / per;
const HOLE = [-37, 95, 150, 205];
const pick = (n, k) => n + (1 + Math.floor(R() * k)), later = (ms, f) => setTimeout(() => { if (cur) f(); }, ms);
/* 宁远：垛口上的风、旗声、城外的喊杀与马队打底；炮一响，先是近处一震，再是耳里发闷、旷野上滚过的回声，弹着处的土块声晚到 */
D.ningyuan = { use: ['cannon', 'far', 'musket', 'volley', 'arrows', 'ram', 'thud', 'stone', 'neigh', 'rolling', 'ear', 'stuck1', 'stuck2', 'stuck3', 'bowstring1', 'bowstring2', 'bowstring3', 'chain1', 'chain2', 'clods1', 'clods2', 'swab1', 'swab2'], loops: ['fray', 'roar', 'sword', 'wind', 'crenel', 'flags', 'fire', 'gallop', 'drums', 'guncart'], foot: () => 'stone',
  lay: (e, t) => { const out = e.z > 1 ? 1 : 0, C = window.NY_CARTS, G = window.CAST?.GUN || []; let c = null, d0 = 1e9; if (C) for (const q of C) if (q.mv) { const d = Math.hypot(q.x - e.x, q.s - e.z); if (d < d0) { d0 = d; c = q; } } const f = [70.5, -37, 95, 205].reduce((a, x) => Math.abs(x - e.x) < Math.abs(a - e.x) ? x : a); /* 炮响之后，别的声音压低一会儿 */ let q = 1; for (const g of G) { const u = (t + g.off) % window.CAST.CYC, d = Math.hypot(g.x - e.x, e.z - 2); if (u < 4) q = Math.min(q, 1 - .6 * (1 - ss(8, 30, d)) * (1 - ss(1.2, 4, u))); }
    const m = ([v, p]) => [v * q, p]; return { wind: m([.13, 0]), crenel: m([out ? .30 : .20, -.2]), flags: m(at(e, Math.round(e.x / 45) * 45, 3, .22, 16)), fray: m(at(e, e.x * .5 + 20, 70, out ? .42 : .28, 90)), roar: m(at(e, e.x * .6 - 10, 60, (out ? .40 : .26) * (.75 + .25 * Math.sin(t * .23)), 80)), sword: m(at(e, e.x, 26, out ? .12 : .05, 30)), gallop: m(at(e, -40 + 90 * Math.sin(t * .05), 110, .26, 110)), drums: m(at(e, 60, 176, .46 * (.6 + .4 * Math.sin(t * .11)), 150)), fire: m(at(e, f, f === 70.5 ? 29 : 5, .55, 14)), guncart: c ? m(at(e, c.x, c.s, .30, 34)) : [0, 0] }; },
  tick(t, dt, e) { /* 城里营地拴着的马 */ if (e.z < 1.4 && e.x < 62 && maybe(dt, 24)) X.from(pick('neigh', 2), -34 + R() * 70, -22 - R() * 24, { far: 15, v: .5 });
    const C = window.CAST; if (C?.GUN) for (const g of C.GUN) { const u = (t + g.off) % C.CYC, d = Math.hypot(g.x - e.x, 3 - e.z); if (once('g' + g.i, u < 1.4)) { X.from('cannon', g.x, 4, { far: 80, v: 2.8 }); later(260, () => X.from('rolling', g.x + 10, 90, { far: 260, v: 1.5 })); if(d<22 && !(memo.lastDust>t)){memo.lastDust=t+6;lowerFor(1.75);later(440,()=>X.from('sx-stone',g.x,4,{v:.76,far:8}));}
    if (d < 14) later(90, () => X.one('ear', { v: .16 * (1 - d / 16) })); const h = window.NY_TARGET?.(g, t); if (h) { later(780, () => X.from('thud', h.x, h.z, { far: 110, v: 2 })); later(900, () => X.from(pick('clods', 2), h.x, h.z, { far: 60, v: .8 })); later(1500, () => X.from('neigh', h.x + 12, h.z + 8, { far: 130, v: 1 })); } }
      /* 炮膛里进出的刷杆 */ if (d < 24 && once('s' + g.i, u > 5.2 && u < 9)) for (let k = 0; k < 3; k++) later(k * 1250, () => X.from(pick('swab', 2), g.x + .6, 2.6, { far: 8, v: .55 })); }
    if (C?.list) for (const p of C.list) if (p.d < 60) { if (p.as === 'chong' && once(p.id, p.ph < .5)) X.from('musket', p.x, p.z + 1, { far: 22, v: 2 }); /* 近处的弓手，松弦才响 */ else if ((p.as === 'gongA' || p.as === 'gongB') && p.d < 22 && once(p.id, p.ph > .58)) X.from(pick('bowstring', 3), p.x, p.z, { far: 5, v: .5 }); else if (p.as === 'lian' && p.d < 26 && once(p.id, p.ph > .4)) X.from(pick('chain', 2), p.x, p.z + 1, { far: 8, v: .5 }); }
    if (maybe(dt, 7)) X.from('far', -120 + R() * 380, 30, { far: 200, v: 1.7 }); if (maybe(dt, 4.2)) { const x = e.x + (R() - .5) * 40; X.from('arrows', x, 12, { far: 26, v: 1.1 }); if (R() < .7) later(420, () => X.from(pick('stuck', 3), x + (R() - .5) * 6, 4.2, { far: 9, v: .6 })); } if (maybe(dt, 19)) X.from('neigh', -60 + R() * 220, 120, { far: 110 }); if (maybe(dt, 9)) X.from('volley', e.x + (R() - .5) * 120, 6, { far: 50, v: 1.5 });
    for (const x of HOLE) if (Math.abs(x - e.x) < 26) for (let i = 0; i < 2; i++) { const u = t * (1.5 + .2 * i) + i * 2.3 + x; if (once('h' + x + i, u % 1 < .5)) X.from('ram', x + i - .5, 4.4, { far: e.z > 1 ? 13 : 7, v: 1.4 }); }
  } };
/* 万岁山：傍晚只有风和城里的更鼓，暮色中听到城外的炮，夜里火声、喊杀随风传来，天明前是雨 */
D.jiashen = { use: ['far', 'gong', 'zhong1', 'zhong2', 'bang', 'shantu1', 'shantu2', 'shantu3', 'shantu4', 'stone'], loops: ['wind', 'hush', 'fire', 'roar', 'fray', 'rain', 'drums', 'insects'], foot: e => window.HILL && Math.abs(e.x - HILL.PAV.x) < 4.3 && Math.abs(e.z - HILL.PAV.z) < 4.3 ? 'stone' : 'shantu' + (1 + (R() * 4 | 0)),
  lay: (e, t) => { const T = window.HILL?.W?.T ?? 0, on = (a, b, c, d) => ss(a, b, T) * (1 - ss(c, d, T)), hi = e.gy > 24 ? 1 : .55, gust = .5 + .5 * Math.sin(t * .23) * Math.sin(t * .071 + 1), /* 喊声随风一阵高一阵低 */ sw = .35 + .65 * Math.max(0, Math.sin(t * .19) * .6 + Math.sin(t * .083 + 2) * .6); return { wind: [((.20 - .06 * ss(3.2, 4, T)) + .16 * gust) * hi, 0], hush: [.24, 0], fire: at(e, -900, 700, .5 * on(.5, 1.6, 3.3, 3.9), 900), roar: at(e, -900, 600, .34 * sw * on(.4, 1.5, 3.1, 3.8), 900), fray: at(e, -1000, 500, .15 * (1.1 - sw) * on(.9, 1.8, 2.9, 3.6), 900), drums: at(e, -30, 620, .20 * (1 - ss(.4, 1.2, T)), 900), rain: [.30 * ss(3.1, 3.9, T), 0], insects: [.05 * on(1.6, 2.8, 3.1, 3.6) * (e.gy > 24 ? .3 : 1), .1] }; },
  tick(t, dt, e) { const T = window.HILL?.W?.T ?? 0; if (T > .6 && T < 3.4 && maybe(dt, mix(9, 4.5, ss(.6, 2, T)))) X.from('far', -1100 + R() * 500, 200 + R() * 900, { far: 1500, v: .9 });
    if (T < 3.2 && maybe(dt, 38)) { X.from('bang', 60, 480, { far: 420, v: .6 }); setTimeout(() => X.from('gong', 40, 500, { far: 420, v: .5 }), 1500); }
    if (T < 1.4 && once('dg', t % 23 < 9)) X.from('zhong2', -302, 45, { far: 300, v: 1 }); if (T > 3.3 && once('qd', (t + 3 * Math.sin(Math.floor(t / 13))) % 13 < 5)) X.from('zhong1', 0, 850, { far: 900, v: 1.35 }); } };
/* 湖心亭：大雪之后人鸟声俱绝。只有近身的几样：雪落在篷上、水拍船帮、炉火和滚酒、撑篙滴水、枝上落雪 */
D.huxin = { use: ['pole', 'pour', 'cup', 'snow', 'stone', 'drip1', 'drip2', 'slump1', 'slump2', 'creak1', 'creak2'], loops: ['hush', 'fire', 'row', 'sift', 'lap', 'boil'], foot: e => window.HX && Math.abs(e.x) < 7.7 && Math.abs(e.z + 2) < 5.2 && HX.mode === 'wait' ? 'stone' : 'snow',
  lay: (e, t) => { const H = window.HX, ride = H?.riding && !H.sit, s = H?.stove, on = H?.mode === 'wait', b = H?.boat || { x: 0, z: 0 }, sn = Math.sin(b.yaw || 0), cs = Math.cos(b.yaw || 0), bx = b.x - .33 * cs + 1.27 * sn, bz = b.z - .33 * sn - 1.27 * cs; const g = .5 + .5 * Math.sin(t * .13) * Math.sin(t * .047 + 1), fire = ride ? at(e, bx, bz, .34, 1.4) : on && s ? at(e, s[0], s[1], .55, 1.8) : [0, 0];
    /* 亭檐底下听不到落雪，出来才有 */ const roof = on && Math.abs(e.x) < 7.7 && Math.abs(e.z + 2) < 5; return { hush: [.20 + .06 * g, 0], fire, boil: on && s ? at(e, s[0], s[1], .85, 1.5) : [0, 0], sift: [(roof ? .06 : .28) * (.6 + .4 * g), ride ? 0 : .1], lap: ride ? [.10 + .12 * Math.min(1, H.v || 0), -.15] : H?.mode === 'shore' ? at(e, b.x, b.z, .22, 7) : on ? at(e, 0, 18.5, .20, 7) : [0, 0], row: [ride ? .035 * Math.min(1, H.v || 0) : 0, 0] }; },
  tick(t, dt, e) { const H = window.HX, C = window.CAST; if (!H || !C) return; const go = H.riding && !H.sit && (H.moving || 0) > .4 && !H.say, sx = H.boat.x - Math.sin(H.boat.yaw) * 2.4, sz = H.boat.z + Math.cos(H.boat.yaw) * 2.4; if (once('pole', go && H.ph > .13 && H.ph < .6)) X.from('pole', sx + .4, sz, { far: 6, v: 1.3 }); if (once('drip', go && H.ph > .70)) X.from(pick('drip', 2), sx - .6, sz, { far: 5, v: .5 }); if (once('creak', go && H.ph > .3 && H.ph < .5) && R() < .6) X.from(pick('creak', 2), sx, sz, { far: 5, v: .28 });
    /* 近旁的树、苇丛上偶尔滑下一堆雪 */ if (maybe(dt, 15)) { const a = R() * 6.28, d = 7 + R() * 14; X.from(pick('slump', 2), e.x + Math.cos(a) * d, e.z + Math.sin(a) * d, { far: 11, v: .6 }); }
    if (H.stage && H.mode === 'wait') { const f = p => p && p.act === 'sit' ? p.fr[p.fr[2] > .5 ? 1 : 0] : -1, y = C.of('yi'), j = C.of('jia'), z = C.of('zhang'); if (y && once('pour', f(y) === 2)) X.from('pour', y.x - .4, y.z + .5, { far: 3 }); for (const p of [y, j, z]) if (p && once('cup' + p.id, f(p) === 0)) X.from('cup', p.x * .6, p.z + .5, { far: 2.4, v: .7 }); } } };
/* 正阳门外：近处几摊人声，车马走过 */
D.zhengyang = { shu: [[3.7, -181.5], [-3.6, -56.5]], use: ['stone', 'wood', 'cup', 'neigh', 'chirp', 'swallow', 'lvling', 'tuoling', 'huolang', 'guban', 'canvas', 'tread'].flatMap(n => ({ chirp: ['chirp1', 'chirp2', 'chirp3'], swallow: ['swallow1', 'swallow2'], lvling: ['lvling1', 'lvling2'], tuoling: ['tuoling1', 'tuoling2'], huolang: ['huolang1', 'huolang2'], guban: ['guban1', 'guban2'], canvas: ['canvas1', 'canvas2'], tread: ['tread1', 'tread2', 'tread3', 'tread4'] }[n] || [n])), loops: ['yuanshi', 'tingzhong', 'cnmarket', 'carriage', 'horse', 'wind', 'hush'],
  foot: e => e.z < -140 || Math.abs(e.x) < 20 && Math.abs(e.z + 100) < 3 ? 'stone' : 'tread' + (1 + (R() * 4 | 0)),
  lay(e, t) { const st = Math.max(0, 1 - Math.max(0, Math.abs(e.x) - 14) / 26), S = e.z > -112 ? 1 : .55, br = Math.exp(-(((e.z + 160) / 16) ** 2)), gust = .5 + .5 * Math.sin(t * .31), cart = window.CAST?.extra?.[CAST.set]?.find(p => p.as === 'luoche' && !p.off); return { yuanshi: [(.13 + .20 * st) * S + .10 * br, clamp(-Math.sin(e.yaw) * .3, -.3, .3)], cnmarket: at(e, e.x > 0 ? 13 : -13, clamp(e.z, -96, -20), .30, 14), tingzhong: at(e, ...(Math.abs(e.z + 160) < 40 ? [14, -160] : D.zhengyang.shu[1]), .30, 20), carriage: cart ? at(e, cart.x, cart.z, .5 * clamp((cart.v || 0) / .6, 0, 1), 9) : [0, 0], horse: at(e, 0, -128, .10, 40), wind: [.05 + .09 * gust * (e.z < -120 ? 1.5 : 1), -.2], hush: [.14, 0] }; },
  tick(t, dt, e) {
    const C = window.CAST, L = C ? [...C.list, ...(C.extra?.[C.set] || [])].filter(p => !p.off) : [], pick = (n, k) => n + (1 + (R() * k | 0)), near = (p, d) => Math.hypot(p.x - e.x, p.z - e.z) < d, ev = (p, n) => once(n + p.id, p.q % 1 < .5);
    for (const p of L) { const go = (p.v || 0) > .12 || p.moving; if (!go) continue; if ((p.as || p.id) === 'lv' && near(p, 34) && ev(p, 'lv')) X.from(pick('lvling', 2), p.x, p.z, { far: 7, v: .34 }); if (p.as === 'luo' && near(p, 40) && ev(p, 'lu')) X.from(pick('lvling', 2), p.x, p.z, { far: 8, v: .34, rate: .84 }); if (p.as === 'luotuo' && near(p, 60) && ev(p, 'tt')) X.from(pick('tuoling', 2), p.x, p.z, { far: 13, v: .42 }); }
    const H = L.filter(p => p.as === 'huo' && near(p, 32)); if (H.length && maybe(dt, 11)) { const p = H[R() * H.length | 0]; X.from(pick('huolang', 2), p.x, p.z, { far: 9, v: .42 }); }
    for (const [i, [x, z]] of D.zhengyang.shu.entries()) if (Math.hypot(x - e.x, z - e.z) < 48 && once('gb' + i, (t + i * 5.3) % 10.6 < 5)) X.from(pick('guban', 2), x, z, { far: 9, v: .62 });
    if (maybe(dt, 4.6)) X.from(pick('chirp', 3), e.x + (R() - .5) * 26, e.z + (R() - .5) * 26, { far: 10, v: .30, rate: .92 + R() * .2 }); if (e.z > -140 && maybe(dt, 13)) X.from(pick('swallow', 2), e.x + (R() - .5) * 18, e.z - 8 - R() * 12, { far: 10, v: .22 });
    if (e.z > -112 && maybe(dt, 15)) X.from(pick('canvas', 2), (R() < .5 ? -1 : 1) * 13, e.z - 6 + R() * 12, { far: 6, v: .26 }); if (maybe(dt, 12) && Math.abs(e.z + 60) < 50) X.from('wood', (R() < .5 ? -1 : 1) * 12, e.z - 10 + R() * 20, { far: 6, v: .5 });
    /* 摊上的盏碟、偶尔一声马嘶 */ if (maybe(dt, 10) && Math.abs(e.z + 60) < 50) X.from('cup', (R() < .5 ? -1 : 1) * 12, e.z - 6 + R() * 12, { far: 5, v: .6 }); if (maybe(dt, 44)) X.from('neigh', 40, e.z - 30 + R() * 60, { far: 40, v: .45 });
  } };
/*〔amsterdam〕*/
/* 水坝广场（阿姆斯特丹，1656年）：底下是集市人声、鸥、水拍船帮、风过帆索；上面的单声跟着画面走：凿石、过秤、滚桶、铁圈、马蹄和橇、独轮车、撑篙、狗吠，远处交易所塔楼的钟琴 */
D.amsterdam = { use: ['dam-klok1', 'dam-klok2', 'dam-hoef1', 'dam-hoef2', 'dam-hoef3', 'dam-hoef4', 'dam-beitel1', 'dam-beitel2', 'dam-beitel3', 'dam-schaal1', 'dam-schaal2', 'dam-munt1', 'dam-munt2', 'dam-touw1', 'dam-touw2', 'dam-touw3', 'dam-canvas1', 'dam-canvas2', 'dam-hond1', 'dam-hond2', 'thud', 'splash2', 'stone', 'wood', 'neigh'], loops: ['dam-adam', 'dam-westmkt', 'gull', 'dam-kabbel', 'wind', 'dam-slee', 'dam-kruiwagen', 'dam-hoepel', 'dam-ton'], foot: e => { const A = window.DAM, q = A?.uv(e.x, e.z); return q && q[1] > 0 && q[1] < 5.7 && q[0] > -9.3 && q[0] < -4.3 ? 'wood' : 'stone'; },
  lay(e, t) { const A = window.DAM, C = window.CAST, [u, v] = A.uv(e.x, e.z), wet = clamp(1 - Math.max(0, Math.abs(u) - 18, -v, 0) / 26, 0, 1), p = A.P(clamp(u, -15, 15), clamp(v, 4, 150)), out = { 'dam-adam': at(e, 14, -8, .30, 70), 'dam-westmkt': at(e, 34, -26, .34, 20), gull: at(e, ...A.P(0, 45), .30, 55), 'dam-kabbel': [at(e, ...p, .5, 9)[0] * wet, at(e, ...p, 1, 9)[1]], wind: [.07 + .06 * wet + .03 * Math.sin(t * .21), 0] };
    /* 跟着人走的几样滚动声：取最近的一个 */ const near = (f, k, vol, far) => { let b = null, d0 = 1e9; for (const q of C.WALK) if (f(q) && q.v > .05) { const d = Math.hypot(q.x - e.x, q.z - e.z); if (d < d0) { d0 = d; b = q; } } out[k] = b && d0 < far * 7 ? at(e, b.x, b.z, vol * Math.min(1, b.v / b.v0), far) : [0, 0]; if (b && d0 > far * 4) out[k][0] *= 1 - (d0 - far * 4) / (far * 3); };
    near(q => q.sled, 'dam-slee', .42, 6); near(q => q.wheel, 'dam-kruiwagen', .34, 5); near(q => q.hoop, 'dam-hoepel', .20, 4); near(q => q.roll, 'dam-ton', .34, 5); return out; },
  tick(t, dt, e) { const A = window.DAM, C = window.CAST, b = C.by, any = L => L[R() * L.length | 0], fr = p => p.fr[p.fr[2] > .5 ? 1 : 0];
    /* 凿子落下的那一幅 */ for (const id of ['zao', 'zao2']) { const p = b[id]; if (once(id, fr(p) === 2)) X.from(any(['dam-beitel1', 'dam-beitel2', 'dam-beitel3']), p.x - .6, p.z, { far: 11, v: .75, rate: .95 + R() * .1 }); }
    if (once('schaal', fr(b.gong) === 2)) X.from(any(['dam-schaal1', 'sx-weight', 'dam-schaal2']), 7.2, -20.4, { far: 7, v: 1.02 }); if (once('munt', fr(b.t_yi) === 6)) X.from(any(['dam-munt1', 'dam-munt2']), b.t_yi.x, b.t_yi.z, { far: 3.2, v: .8 }); if (once('dam-munt2', fr(b.t_fu) === 3)) X.from('dam-munt1', b.t_fu.x, b.t_fu.z, { far: 3, v: .6 });
    /* 马蹄：一个循环四下 */ for (const id of ['ma1', 'ma2']) { const p = b[id], k = Math.floor(p.ph * 4); if (p.v > .1 && memo['h' + id] !== k) { memo['h' + id] = k; if (Math.hypot(p.x - e.x, p.z - e.z) < 60) X.from('dam-hoef' + (1 + k), p.x, p.z, { far: 9, v: .8 }); } }
    /* 吊绳：每拉一把，绞索吱一声 */ if (once('hijs', fr(b.la) === 1)) X.from('dam-touw3', -39, 14.6, { far: 9, v: .5 }); /* 撑篙入水 */ if (A.boat.on && A.boat.sp > .2 && once('gao', fr(b.gao) === 1)) X.from('splash2', b.gao.x, b.gao.z, { far: 5, v: .45 });
    /* 狗追着铁圈叫两声，坐下以后不叫 */ if (b.gou.v > .5 && maybe(dt, 11)) X.from(any(['dam-hond1', 'dam-hond2']), b.gou.x, b.gou.z, { far: 16, v: .8 });
    /* 帆索与帆布：离水越近越听得见 */ const [u, v] = A.uv(e.x, e.z); if (v > -26 && maybe(dt, 5.5)) { const p = A.P((R() < .5 ? -1 : 1) * 13, clamp(v + R() * 40 - 12, 8, 150)); X.from(any(['dam-touw1', 'dam-touw2', 'dam-touw3']), ...p, { far: 13, v: .8 }); } if (v > -30 && maybe(dt, 12)) { const p = A.P(u > 0 ? 12 : -12, clamp(v + R() * 40, 12, 150)); X.from(any(['dam-canvas1', 'dam-canvas2']), ...p, { far: 16, v: .5 }); } void u;
    /* 钟琴在广场南面的交易所塔楼上：进来不久奏一段，以后隔一两分钟报一次 */ if (once('klok', t % 96 > 9)) X.from('dam-klok1', 34, 190, { far: 170, v: 1.15 }); if (once('klokk', t % 96 > 58)) X.from('dam-klok2', 34, 190, { far: 170, v: 1.1 }); if (maybe(dt, 40)) X.from('neigh', 20 + R() * 20, 14, { far: 30, v: .6 }); } };
/*〔/amsterdam〕*/
/*〔vienna〕*/
/* 维也纳城头：近处自己这边的炮、中间奥斯曼炮垛的炮、天边的闷炮分三层；城脚下听得见地底的掘进；奥斯曼军乐隔着营地传来。
   塔上只有大风和远声；夜里是火箭的嘶声；十二日上午是山脚的枪声；傍晚马蹄由右边远处过来，从城下过去，城头欢呼，城里钟响 */
D.vienna = { use: ['cannon', 'far', 'musket', 'volley', 'thud', 'stone', 'neigh', 'wood', 'clang', 'wien-rocket1', 'wien-rocket2', 'wien-mine', 'wien-cheer1', 'wien-cheer2', 'wien-pile1', 'wien-pile2', 'wien-pile3', 'wien-dig1', 'wien-dig2', 'wien-dig3'], loops: ['wind', 'fray', 'roar', 'wien-walla', 'fire', 'gallop', 'wien-gallopbed', 'wien-mehter', 'wien-undermine', 'drumeu', 'wien-dombell', 'night'], foot: () => window.VN?.W.T === 0 || window.VN?.W.T === 3 ? 'stone' : 'stone',
  lay(e, t) { const V = window.VN; if (!V) return {}; const T = V.W.T, up = e.y > 40, S = (a, b, p) => .5 + .5 * Math.sin((t / p + a) * 6.283) * b, w = up ? .42 : T === 1 ? .16 : .2;
    const L = { wind: [w * (.8 + .3 * Math.sin(t * .23) + .15 * Math.sin(t * .61)), .15 * Math.sin(t * .1)], 'wien-mehter': at(e, -30, 900, (T === 1 ? 0 : T === 2 ? .30 : T === 3 ? .10 : .42) * (up ? .8 : 1) * ss(.25, .6, S(0, 1, 97)), 420) };
    if (T === 0) { const br = V.BR.reduce((m, c) => { const d = Math.hypot(c.c[0] - e.x, c.c[1] - e.z); return !m || d < m[1] ? [c, d] : m; }, null); Object.assign(L, { fray: at(e, e.x * .6, 90, up ? .10 : .20, 160), roar: at(e, 0, 220, up ? .08 : .12, 200), 'wien-undermine': up ? [0, 0] : at(e, br[0].c[0], br[0].c[1], .50, 16), 'wien-walla': up ? [0, 0] : at(e, br[0].c[0], br[0].c[1], .30, 14), fire: up ? [0, 0] : at(e, 74, -58, .2, 60) }); }
    if (T === 1) Object.assign(L, { night: [.20, 0], 'wien-walla': [.11, 0], fire: at(e, 281.5, -12, .6, 3.2), roar: at(e, 0, 500, .05, 300) });
    if (T === 2) Object.assign(L, { fray: at(e, V.TW[0] - 1700, V.TW[1] - 200, .34, 1500), roar: at(e, V.TW[0] - 1500, V.TW[1] - 100, .20, 1500), drumeu: at(e, V.TW[0] - 1900, V.TW[1] - 500, .20 * ss(.3, .7, S(.3, 1, 61)), 1500), 'wien-walla': [.05, 0] });
    if (T === 3) { const u = window.VNG?.cav || [e.x, e.z + 200, .3], g = at(e, u[0], u[1], 1.5, 55); Object.assign(L, { gallop: [Math.min(.85, g[0] * 1.25) * u[2], g[1]], 'wien-gallopbed': at(e, e.x, e.z + 260, .30, 260), fray: at(e, -300, 600, .32, 500), roar: at(e, -200, 400, .34, 400), 'wien-dombell': at(e, V.TW[0], V.TW[1], .34, 700), 'wien-walla': [.16, 0] }); }
    return L; },
  tick(t, dt, e) { const V = window.VN, C = window.CAST, G = window.VNG; if (!V || !C) return; const T = V.W.T, up = e.y > 40;
    /* 城上的炮：与炮口的烟同一刻 */ if (T === 0 || T === 3) for (const g of V.GUN) { const u = (t + g.off) % C.CYC, d = Math.hypot(g.x - e.x, g.z - e.z); if (once('g' + g.i, u < 1.4)) { if(d<31 && !(memo.lastDust>t)){memo.lastDust=t+7;lowerFor(2.1);later(360,()=>X.from('sx-stone',g.x,g.z,{far:12,v:.8,rate:.89}));} X.from(d > 260 ? 'far' : 'cannon', g.x + g.f[0] * 2, g.z + g.f[1] * 2, { far: d > 260 ? 700 : 60, v: d > 260 ? 1.1 : 1.3 }); } if (d < 40 && once('m' + g.i, u > 15.6 && u < 19)) X.from('wood', g.x, g.z, { far: 9, v: 1.2 }); }
    if (T === 0) { /* 奥斯曼炮垛：先见烟后闻声 */ (G?.bat || []).forEach((b, i) => { const u = (t + b.off) % b.per; if (once('b' + i, u < 1.2)) { X.from('far', b.x, b.z, { far: 320, v: 1.15 }); if (Math.hypot(b.x - e.x, b.z - e.z) < 260) setTimeout(() => X.from('thud', e.x + (b.x - e.x) * .25, e.z + 12, { far: 30, v: 1 }), 1100); } });
      if (G?.mine && once('wien-mine' + G.mine.n, G.mine.a < 3)) X.from('wien-mine', G.mine.x, G.mine.z, { far: 170, v: 2.2 }); if (!G?.mine) memo.x = 0;
      if (maybe(dt, up ? 7 : 2.6)) X.from('musket', e.x + (R() - .5) * 160, 70 + R() * 60, { far: 60, v: .9 }); if (maybe(dt, 13)) X.from('volley', (R() - .5) * 300, 70, { far: 90, v: .7 });
      if (!up) for (const p of C.list) { if (p.d > 40 || p.off) continue; if (p.as === 'mu' && once(p.id, p.ph > .69)) X.from('wien-pile' + (1 + (R() * 3 | 0)), p.x, p.z, { far: 7, v: .75 }); if (p.as === 'bing' && p.act === 'work' && once(p.id, p.ph > .706 && p.ph < .8)) X.from('musket', p.x, p.z + 1, { far: 20, v: 1.1 }); } if (!up && maybe(dt, 6)) X.from('wien-dig' + (1 + (R() * 3 | 0)), e.x + (R() - .5) * 20, e.z + 10, { far: 12, v: .6 }); }
    if (T === 1) { const q = G?.rk || []; q.forEach((n, j) => { if (memo['r' + j] !== undefined && memo['r' + j] !== n) X.from('wien-rocket' + (1 + (R() * 2 | 0)), V.TW[0], V.TW[1], { far: 420, v: 1.2 }); memo['r' + j] = n; }); if (maybe(dt, 11)) X.from('far', -300 + R() * 600, 500 + R() * 400, { far: 700, v: .8 }); if (maybe(dt, 25)) X.from('clang', e.x + 9, e.z - 6, { far: 6, v: .5 }); }
    if (T === 2) { if (maybe(dt, 3.6)) X.from('far', V.TW[0] - 1500 - R() * 700, V.TW[1] - 200 - R() * 700, { far: 1500, v: 1.1 }); if (maybe(dt, 2.2)) X.from('volley', V.TW[0] - 1100, V.TW[1] + (R() - .7) * 900, { far: 520, v: .8 }); if (maybe(dt, 17)) X.from('far', -100 + R() * 300, 120, { far: 700, v: 1 }); }
    if (T === 3) { if (maybe(dt, 5)) X.from('neigh', e.x - 30 + R() * 60, e.z + 50, { far: 60, v: 1.1 }); if (maybe(dt, 9)) X.from('wien-cheer' + (1 + (R() * 2 | 0)), e.x + (R() - .5) * 26, e.z - 2, { far: 20, v: .9 }); if (maybe(dt, 4)) X.from('clang', e.x + (R() - .5) * 90, e.z + 60, { far: 40, v: .8 }); if (maybe(dt, 5)) X.from('volley', e.x - 200 + R() * 300, e.z + 260, { far: 200, v: .8 }); }
  } };
/*〔/vienna〕*/
/* 秦淮灯船：近处听得见鼓点落在槌上，远处鼓吹过水面混成一片；水声、橹声贴着船；岸上人声、帘后笑语、弦索随远近进退。
   桥洞里高处的声音被石头挡住，只剩闷响与滴水；到了渡口，热闹退到桥那边 */
D.qinhuai = { use: ['qgu', 'qgk', 'qbo', 'qbs', 'qluo', 'qyao', 'qdi_', 'qxiao', 'stone', 'wood'], loops: ['qgc', 'qdi', 'village', 'cnnight', 'walla', 'shore', 'row', 'qxian', 'insects'], foot: e => e.x > -4.8 ? 'wood' : 'stone',
  near(e) { const F = window.QH?.fleet || []; let b = null, d = 1e9, w = 0, px = 0, pz = 0; for (const f of F) { const r = Math.hypot(f.x - e.x, f.z - e.z), k = 1 / (1 + (r / 16) ** 2); w += k; px += f.x * k; pz += f.z * k; if (r < d) { d = r; b = f; } } return { b, d, w, x: px / (w || 1), z: pz / (w || 1) }; },
  lay(e, t) { const Q = window.QH, q = this.near(e), ride = Q?.riding, cave = e.x > 60 && e.x < 65.6 && Math.abs(e.z) < 3.4 ? 1 : 0, m = 1 - .55 * cave, side = Math.abs(e.z), far = at(e, 20, 0, .30, 60), g = at(e, q.x, q.z, .34 * Math.min(1.25, q.w), 26), di = at(e, q.b?.x ?? 0, q.b?.z ?? 0, .22, 11), bank = ss(2, 11, side), br = at(e, 62, 0, .26, 13);
    return { qgc: [clamp(g[0] * m, 0, .42), g[1]], qdi: [di[0] * m, di[1]], village: [far[0] * .55 * m, far[1]], cnnight: [(.10 + .13 * bank) * m, e.z > 0 ? Math.cos(e.yaw) * 0 + .1 : -.1], walla: [br[0] * m, br[1]], shore: [ride ? .20 + .10 * cave : .10 + .10 * (1 - ss(9.6, 13, e.z)), 0], row: [ride && Q.moving > .3 ? .07 : 0, 0], qxian: at(e, 1.72, 12.74, .30, 2.6), insects: [.05 * ss(90, 125, e.x) + .015, 0] }; },
  tick(t, dt, e) { const Q = window.QH; if (!Q) return;
    /* 最近两条船的鼓、钹，照画里落槌的那一幅响 */ const L = Q.fleet.map(b => [Math.hypot(b.x - e.x, b.z - e.z), b]).sort((a, b) => a[0] - b[0]).slice(0, 2), cave = e.x > 60 && e.x < 65.6 && Math.abs(e.z) < 3.4 ? .5 : 1;
    L.forEach(([d, b], j) => { if (d > 34) return; const T = t + b.i * .37 * Q.TB, u = ((T % Q.TB) + Q.TB) % Q.TB; let s = 0, f = 0; for (const [n, l] of Q.BEAT) { if (u < s + l) { f = n; break; } s += l; } const key = 'g' + j; if (memo[key + 'b'] !== b.i) { memo[key + 'b'] = b.i; memo[key] = true; memo[key + 'c'] = true; } if (once(key, f === 1 || f === 4)) X.from(f === 1 ? 'qgu' : 'qgk', b.x, b.z, { far: 8, v: (j ? .7 : 1) * cave }); if (b.i % 3 !== 1 && once(key + 'c', u < .3)) X.from((Math.floor(T / Q.TB)) % 4 ? 'qbs' : 'qbo', b.x, b.z, { far: 8, v: (j ? .6 : .9) * cave }); });
    if (maybe(dt, 11)) { const b = Q.fleet[R() * Q.fleet.length | 0]; X.from('qluo', b.x, b.z, { far: 16, v: .8 }); }
    /* 橹：每推一下 */ if (once('yao', Q.riding && Q.moving > .4 && Q.ph > .08 && Q.ph < .55)) {const sound=['qyao','qyao','sx-water','sx-dip'][R()*4|0];X.from(sound, Q.boat.x - Math.sin(Q.boat.yaw) * 2.8, Q.boat.z + Math.cos(Q.boat.yaw) * 2.8, { far: 5,v:sound==='qyao'?1:.69 });} for (const [d, b] of L) if (d < 14 && once('y' + b.i, ((t / 2.36 + b.i * .31) % 1) < .5)) X.from('qyao', b.x - Math.sin(b.yaw) * 3, b.z + Math.cos(b.yaw) * 3, { far: 5, v: .5 });
    if (cave < 1 && maybe(dt, 2.2)) X.from('qdi_', 60.5 + R() * 4.5, (R() - .5) * 5, { far: 7 });
    /* 帘后笑语：自家楼上、左右邻家、行到哪里就从哪里的河房传来 */ if (maybe(dt, Math.abs(e.x - 62) < 6 ? 14 : 6.5)) { const s = R() < .5 ? -1 : 1; X.from('qxiao', e.x + (R() - .5) * 34, s * 13.6, { far: 9, v: .85 }); } } };
/* 长崎：底下三层是拍岸的浪、海上的船、町里的人声，另有一层海风；上面是缆绳、收帆、号子、海鸥、摇橹、木屐、货箱、狗、马和教会的钟 */
D.nagasaki = { use: ['geta', 'dirt', 'cbell', 'ro', 'crate', 'straw', 'haozi', 'hao2', 'bark', 'lash', 'canvas', 'neigh', 'stone', 'wood', 'splash'], loops: ['shore', 'ship', 'gull', 'walla', 'wind'], foot: e => e.x < 3.4 && e.z < -5 || e.x > 73.8 && e.x < 80.2 ? 'stone' : 'dirt',
  lay: (e, t) => { const N = window.NG, sea = Math.max(.6, e.x - N.shore(e.z)), z = clamp(e.z, -70, 60), sx = N.shore(z) - 2, swell = .78 + .22 * Math.sin(t * .62), hi = e.x > 80 && e.z < -46 ? 1 : 0; return { shore: at(e, sx, z, .52 * swell, hi ? 34 : 13), ship: at(e, N.SHIP.x, N.SHIP.z, .34, 60), gull: at(e, -12, clamp(e.z, -40, 40), .16, 55), walla: at(e, clamp(e.x, 18, 70), -30, .20, 20), wind: [.05 + .10 * hi + .03 * (1 - ss(4, 30, sea)), 0] }; },
  tick(t, dt, e) { const N = window.NG, C = window.CAST; if (!C) return; const S = N.SHIP;
    /* 走着的人脚下：换脚那一刻响。日本人穿木屐、草鞋，南蛮人穿皮鞋或赤脚，马是蹄声 */ const walk = p => { if (p.off || p.act !== 'walk') { memo['w' + p.id] = undefined; return; } const d = Math.hypot(p.x - e.x, p.z - e.z); if (d > 22) return; const k = Math.floor(p.ph * 2 + .08) % 2, was = memo['w' + p.id]; memo['w' + p.id] = k; if (was === undefined || was === k) return; const ge = p.as === '町男' || p.as === '町女'; X.from(ge ? 'geta' : p.as === '马' ? 'wood' : 'dirt', p.x, p.z, { far: 5, v: ge ? .95 : p.as === '马' ? .5 : .55, rate: p.as === '马' ? .8 : 1 }); }; for (const p of C.list) walk(p); for (const p of C.extra?.[2] || []) walk(p);
    /* 力夫放下草包、小艇靠岸、摇橹 */ for (const p of C.list) if (p.as === '挑力空' && p.id.startsWith('free') && once('dn' + p.id, !p.off && p.x > 6.6 && p.z < -22)) X.from('straw', p.x, p.z, { far: 10 }); if (once('oar', !N.BB.off && C.by.oarB.beat > 0 && C.by.oarB.beat < .5)) X.from('ro', N.BB.x, N.BB.z, { far: 14 }); if (once('dock', N.BB.row === 0)) { X.from('crate', N.BB.x, N.BB.z, { far: 12, v: .8 }); setTimeout(() => X.from('splash', N.BB.x, N.BB.z, { far: 9, v: .4 }), 260); } if (N.BB.row === 0 && maybe(dt, 5)) X.from('crate', 2.4, -18.4, { far: 12, v: .7 });
    /* 大船上收帆、绞缆，水手应和 */ if (S.v > .12) { if (maybe(dt, 7)) X.from('canvas', S.x, S.z, { far: 75, v: .9 }); if (maybe(dt, 13)) X.from('haozi', S.x, S.z, { far: 85, v: .9 }); } if (maybe(dt, 9)) X.from('lash', S.x + 14, S.z, { far: 60, v: .8 });
    /* 码头的号子与缆绳 */ if (maybe(dt, 17)) X.from('haozi', 1, -14, { far: 16, v: .8, rate: 1.03 }); if (maybe(dt, 11)) X.from('hao2', 1, -14, { far: 14, v: .7 }); if (maybe(dt, 6)) X.from('lash', 3.7, -15.2, { far: 7, v: .55 });
    /* 猎犬、马 */ const g = C.by.dog, h = C.by.horse; if (!g.off && maybe(dt, 14)) X.from('bark', g.x, g.z, { far: 14 }); if (!h.off && maybe(dt, 24)) X.from('neigh', h.x, h.z, { far: 16 });
    /* 船长到了堂前，钟响七下；平时隔一阵敲一下 */ const T = C.LEAD.T, k = T - C.T.T1 + 9; if (k > 0 && k < 17.5) { if (once('bell', k % 2.5 < 1.2)) X.from('cbell', 96.2, -23.6, { far: 40, v: 1 }); } else if (maybe(dt, 40)) X.from('cbell', 96.2, -23.6, { far: 48, v: .7 }); } };
// 市声在檐内，橹声贴着河埠。把骑队与城头、绞索与浪声分开。
// 各处先算听者到声源的距离与方向。石桥和木桥、内港和外河在过渡段交替。
const nearest=(e,a)=>a.reduce((p,q)=>Math.hypot(e.x-q[0],e.z-q[1])<Math.hypot(e.x-p[0],e.z-p[1])?q:p);
const fadeAt=(e,x,z,a,b)=>1-ss(a,b,Math.hypot(x-e.x,z-e.z));
const blend=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)];
const stalls=[[-7,-15],[-14,11],[6,16],[35,-10],[37,-23],[61,17]];
const tents=[23,36,49].flatMap(x=>[-40,-28,28,40].map(z=>[x,z]));
const flagsAt=[[-8.52,-52.03],[-3.52,-7.27],[-3.52,19],[-3.52,-35],[2.74,-21],[2.74,9.98],[41,11.8],[41,-11.8],[41,47.19],[41,-47.19]];
D.suzhou = {use:['creak1','pour','stone','wood'],loops:['cnmarket','lap','row','wind'],foot:e=>Math.abs(e.x-47)<2.2&&Math.abs(e.z)<11.81?'wood':'stone',
  lay:(e,t)=>{
    const port=ss(54,74,e.x),ship=ss(23,46,e.x),market=nearest(e,stalls);
    return {cnmarket:at(e,...market,.304,12),
      lap:blend(at(e,e.x,0,.438,10),at(e,74,e.z,.548,10),port),
      row:blend(at(e,-9,5,.178,14),at(e,63,5,.155,14),ship),wind:[.073+.028*port+.022*Math.sin(t*.45),0]}
  }};
D.shanhai = {use:['stone','far','cannon','volley','neigh','qgu','dirt'],loops:['fray','wind','crenel','flags','gallop','drums'],foot:e=>e.x>9.85||e.x>4.3&&Math.abs(e.z)>54?'dirt':'stone',
  lay:(e,t)=>{
    const c=ss(5,16,e.x),pole=nearest(e,flagsAt);
    return {fray:at(e,-29,e.z,.263-.138*c,38),wind:[.209-.079*c+.048*Math.cos(.26*t),0],
      crenel:at(e,-4,e.z,.152,5),flags:at(e,...pole,.19,7),gallop:at(e,-32,-20,.269-.14*c,33),drums:at(e,-49,8,.142-.04*c,55)}
  }};
D.rotterdam = {use:['wood','stone','sx-weight'],loops:['dam-adam','dam-kabbel','gull','wind'],foot:e=>e.z>0||Math.abs(e.x-22)<2.5&&Math.abs(e.z+37)<8.85?'wood':'stone',
  lay:(e,t)=>{
    const inner=ss(11,20,-e.z),side=ss(32,42,-e.z),fish=fadeAt(e,-30,-22,2,15);
    return {'dam-adam':blend(at(e,e.x,-11,.292,10),blend(at(e,-26,-22,.354,17),at(e,-5,-52,.36,17),side),inner),
      'dam-kabbel':blend(at(e,e.x,6,.562,12),at(e,e.x,-37,.409,12),inner),
      gull:blend(at(e,11*Math.sin(t*.075),13,.199,21),at(e,-18+11*Math.sin(t*.23),-32,.151+.041*fish,19),inner),wind:[.09-.023*inner,0]}
  }};
const cues={
 suzhou:[.267,'tap dip water bird tea timber'],shanhai:[.254,'gallop flag canvas mule'],rotterdam:[.258,'roll fall thump water knife timber'],
 zhengyang:[.155,'coin'],jiashen:[.206,'pine'],huxin:[.175,'ember'],qinhuai:[.181,'dip water'],ningyuan:[.218,'stone'],nagasaki:[.217,'fall'],amsterdam:[.225,'weight'],vienna:[.253,'stone']
};
for(const [id,[,sounds]] of Object.entries(cues))D[id].use.push(...sounds.split(' ').map(q=>'sx-'+q));
let scoreEnabled=window===parent||parent.SHIHOST?.scoreOn!==false, duckTo=0;
const lowerFor=sec=>{duckTo=Math.max(duckTo,performance.now()+sec*1000)};
function listen(id,t,dt,e,L){
 const muted=!scoreEnabled||document.hidden;
 const song=cues[id];
 if(!song)return;
 let gain=song[0];
 // 乐船与城外军乐始终让来客听得清楚。越靠近，配乐越轻。
 if(id==='qinhuai')gain*=1-.84*ss(.07,.323,Math.max(L.qgc[0],L.qxian[0],L.qdi[0]));
 if(id==='vienna')gain*=1-.55*ss(.03,.165,L['wien-mehter']?.[0]||0);
 if(id==='suzhou')gain*=1-.28*fadeAt(e,37,-22.6,3,11)-.164*fadeAt(e,-7,-15,2,10)+.045*ss(53,72,e.x);
 if(id==='shanhai')gain*=1-.17*ss(7,20,e.x)-.14*fadeAt(e,22.86,-8.38,1,11)-.109*fadeAt(e,-6,-55,1,9);
 if(id==='rotterdam')gain*=1-.263*fadeAt(e,-30,-22,2,11)-.214*fadeAt(e,-5,-53,2,12)-.164*fadeAt(e,-2,-1,1,8);
 if(performance.now()<duckTo)gain*=.49;
 X.score(muted?'':'ys-'+id,muted?0:gain);
 if(document.hidden)return;
 // 高频短声设最短复现间隔，切换视点不会重复触发。
 const pulse=(name,x,z,v,far,period,first,range)=>{
   const d=Math.hypot(e.x-x,e.z-z); if(d>range)return;
   const key='amb-'+name;
   memo[key]=(memo[key]??first)-Math.min(dt,.2);
   if(memo[key]>0)return;
   memo[key]=period*(.83+R()*.67);
   X.from('sx-'+name,x,z,{v:v*(1-ss(.72*range,range,d)),far});
   return true;
 };
 if(id==='suzhou'){
   if(pulse('tea',37.37,-22.58,1.14,5.3,18,1.17,10))memo.teaAt=t+1.49;
   if(memo.teaAt&&t>memo.teaAt){memo.teaAt=0;if(fadeAt(e,37,-22.5,3,9)>.27)X.from('pour',36.2,-22.65,{v:.46,far:4.3})}
   if(Math.abs(e.x-47)<2.19&&Math.abs(e.z)<11.8)pulse('timber',47,e.z+.43,.76,4.2,17,.38,4);
   pulse('bird',e.x>31?43:e.x<-2?-14:14,e.x>31?-25:e.z>0?16:-17,.47,9,33,5.8,29);
   if(performance.now()>=duckTo)pulse('water',e.x>36?67:e.x>1?8:-12,e.z>0?4:-2,.49,8,18,6.6,20);
 }else if(id==='shanhai'){
   const [x,z]=nearest(e,tents);
   pulse('canvas',x,z,.76,7.83,18.6,.86,14.6);
   pulse('mule',31.48,-17.16,.71,6,24,2.14,11);
 }else if(id==='rotterdam'){
   pulse('water',e.z< -16?8:3.1,e.z< -16?-32:4.7,.33,6,24,6.8,17);
   pulse('weight',-5.3,-52.8,.61,5,11,3.8,11);
   pulse('knife',-28.41,-22.49,1.47,6.2,11.1,.54,12.67);
   const [x,z]=nearest(e,[[22,-40.8],[22,-33.61],[1,-1.36],[-17,10.1],[13,7.46]]);
   if(performance.now()>=duckTo)pulse('timber',x,z,.91,6.31,18,.79,11.9);
 }
 else if(id==='zhengyang')pulse('coin',11.2,e.z<-59?-71:-46,.93,5.6,16,2.7,17);
 else if(id==='jiashen')pulse('pine',e.x-6,e.z+3,.58,14,21,1.3,12);
 else if(id==='huxin'&&window.HX?.mode==='wait'&&HX.stove)pulse('ember',HX.stove[0],HX.stove[1],1,3.5,12,1.1,11);
 else if(id==='nagasaki')pulse('fall',3.7,-15.2,.52,8,24,4.6,18);
}
let cur = null, go = 0, lx = null, lz = 0, side = 0;
X.view = {
  tune(dt,t,e){if(cur)listen(cur,t,dt,e,{})},
  score(on){scoreEnabled=!!on;if(!scoreEnabled)X.score(null)},duck:lowerFor,
  has: id => !!D[id], open(id) { duckTo=0; cur = D[id] ? id : null; lx = null; go = 0; for (const k in memo) delete memo[k]; if (cur) X.want([...D[id].use, ...D[id].loops]); X.hold = !!cur; }, close() { cur = null; X.hold = false; X.quiet(); },
  step(dt, t, e) { if (!cur) return; const d = D[cur]; if (!M.sounding()) { X.quiet(); return; } const L = d.lay(e, t); for (const n of d.loops) { const q = L[n] || [0, 0]; X.loop(n, clamp(q[0], 0, 1), q[1]); } d.tick?.(t, dt, e);listen(cur,t,dt,e,L);
    const w = M.view?.world, r = lx === null ? 0 : Math.hypot(e.x - lx, e.z - lz); lx = e.x; lz = e.z; if (w?.ride || r > .6) { go = Math.floor(e.bob || 0); return; } /* 画面起伏到最低的一刻就是落脚，脚步声跟着它响 */ const b = Math.floor(e.bob || 0); if (b !== go) { const fresh = Math.abs(b - go) > 1; go = b; if (fresh || r < .001) return; side = 1 - side; X.one(d.foot(e), { v: .9, pan: side ? .12 : -.12 }); } } };
})();
