/* 界面精修：一套框、一套横条、一套分隔线，最后载入，整份撤下即回到原样。
   框：深底带细布纹，不围死，只在四角留金线；图上的标签与提示用两头渐隐的横条；框里的横线一律由左向右淡去。播放、暂停等图标不动 */
(() => {
const B = document.body, K = 'rgba(226,196,130,.95)', L = 15, W = 1.5, g = (p, s) => `linear-gradient(${K},${K}) ${p}/${s} no-repeat`;
const JIAO = [['left top', 1], ['left top', 0], ['right top', 1], ['right top', 0], ['left bottom', 1], ['left bottom', 0], ['right bottom', 1], ['right bottom', 0]].map(([p, h]) => g(p, h ? `${L}px ${W}px` : `${W}px ${L}px`)).join(',');
const BU = 'repeating-linear-gradient(0deg,rgba(247,239,220,.022) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(247,239,220,.016) 0 1px,transparent 1px 3px)', DI = 'linear-gradient(170deg,rgba(17,28,50,.965),rgba(9,15,29,.975))';
const KUANG = `background:${JIAO},${BU},${DI}!important;background-attachment:scroll!important;border:0!important;outline-offset:-3px;box-shadow:0 12px 34px rgba(4,8,18,.42)!important`;
const TIAO = 'background:linear-gradient(90deg,transparent,rgba(226,196,130,.6) 14%,rgba(226,196,130,.6) 86%,transparent) 0 0/100% 1px no-repeat,linear-gradient(90deg,transparent,rgba(226,196,130,.6) 14%,rgba(226,196,130,.6) 86%,transparent) 0 100%/100% 1px no-repeat,linear-gradient(90deg,transparent,rgba(10,17,32,.93) 9%,rgba(10,17,32,.93) 91%,transparent)!important;border:0!important;box-shadow:none!important';
const XIAN = 'border:0!important;background-image:linear-gradient(90deg,rgba(226,196,130,.42),rgba(226,196,130,.06))!important;background-size:100% 1px!important;background-repeat:no-repeat!important;background-position:0 0!important';
const D = ':is(#chron,#wars,#setup,#texts,#srcs,#songs,#sou)', PC = 'body:not(.sj)', st = document.createElement('style'); st.textContent = `
${PC} ${D}[open],${PC} #stage#stage#stage :is(#menu,#mapbox,#voybox,#topic,#who,#dang,#zx,#vy-side,#vy-all),${PC} #stage#stage#stage :is(#b-leaf,#s-leaf,#vw-leaf,#b-unit),${PC} #stage #ka.ka,${PC} .tan{${KUANG}}
/* 图层展开：原来内外两层框，只留一层 */
${PC} #modebar#modebar::before{${KUANG.replaceAll('!important', '')}}#modebar#modebar::before{inset:-9px -11px 5px -14px}#modebar#modebar::after{display:none}#modebar .pop+.row::before,#modebar .kb{${XIAN}}#modebar :is(.kn,.note){border-right-color:rgba(226,196,130,.16)!important}
/* 横条 */
#stage#stage#stage .xq:not(#sign){${TIAO};padding-left:18px;padding-right:18px}#stage#stage#stage #hint{${TIAO};padding:0 10px 0 22px;gap:20px}#stage#stage#stage #hint :is(button,#h-list,#h-list *){border:0!important;box-shadow:none!important;background:none!important}#stage#stage#stage #hint #h-list{display:flex;gap:20px}#stage#stage#stage #hint button{padding:0!important;color:var(--ya)}#stage#stage#stage #hint button:hover{color:var(--jin)}#stage#stage#stage #hint #h-x{padding:10px!important}#stage#stage#stage #hint>span{color:var(--jin)}
#stage#stage #sign{${TIAO.replace(/transparent,rgba\(10,17,32,\.93\) 9%,rgba\(10,17,32,\.93\) 91%,transparent/, 'rgba(10,17,32,.93),rgba(10,17,32,.93) 82%,rgba(10,17,32,.3)').replaceAll('transparent,rgba(226,196,130,.6) 14%,rgba(226,196,130,.6) 86%,transparent', 'rgba(226,196,130,.85),rgba(226,196,130,.7) 70%,transparent')}}
/* 战场兵力：贴着内容宽，靠右一条 */
${PC} #stage#stage #b-info:not(.open){${TIAO};width:max-content;max-width:min(560px,60cqw);padding:7px 26px}${PC} #stage#stage #b-info.open{${KUANG}}
${PC} #stage #b-map{box-shadow:0 0 0 1px rgba(226,196,130,.5),0 10px 28px rgba(4,8,18,.4)!important;border:0!important}
/* 分隔线 */
:is(.ka footer,#jf,.tq,#menu .g+.g,#stage #menu .dk,#dang footer,#stage #who footer,#ka .cen){${XIAN}}.ka footer{background-image:none!important}
${D} :is(li,.row,button){border-color:rgba(226,196,130,.13)!important}#voybox li button{border-top-color:rgba(226,196,130,.12)!important}
/* 关闭钮：各处一样，没有方框；只有用键盘走到时才描边 */
${D} header button,:is(#mapbox,#voybox,#topic,#vy-side) header button{border:0!important;box-shadow:none!important;background:none!important}body.anxia ${D} :focus,body.anxia #stage :focus{outline:0!important;box-shadow:none}
/* 选曲：曲名两行时不压住作者 */
#songs :is(#g-name,#g-who){position:static!important;height:auto!important;max-height:none!important;line-height:1.35!important;display:block!important}#songs #g-name{font-size:18px!important}
/* 介绍页同一套分隔线 */
#jie header{border:0;background:linear-gradient(90deg,rgba(226,196,130,.6),rgba(226,196,130,.08)) 0 100%/100% 1px no-repeat}#jie .jc img{box-shadow:none;outline:1px solid rgba(226,196,130,.3);outline-offset:3px}#jie .jc:hover img{box-shadow:none;outline-color:#e2c482}
/* 底栏：竖线改短、上沿一条由中间向两边淡去的金线 */
#tuli{border-top:0!important;background:linear-gradient(90deg,rgba(226,196,130,.15),rgba(226,196,130,.85) 30%,rgba(226,196,130,.85) 70%,rgba(226,196,130,.15)) 0 0/100% 1px no-repeat,${BU},linear-gradient(rgba(15,25,45,.98),rgba(10,17,32,.98))!important}#rt .fn{border:0!important;background:linear-gradient(transparent,rgba(226,196,130,.4) 30%,rgba(226,196,130,.4) 70%,transparent) 0 0/1px 100% no-repeat,linear-gradient(transparent,rgba(226,196,130,.4) 30%,rgba(226,196,130,.4) 70%,transparent) 100% 0/1px 100% no-repeat}
#stage :is(#b-bar,#s-bar,#vw-bar,#vy-bar){border-top:0!important;background:linear-gradient(90deg,rgba(226,196,130,.15),rgba(226,196,130,.85) 30%,rgba(226,196,130,.85) 70%,rgba(226,196,130,.15)) 0 0/100% 1px no-repeat,${BU},#0a1120!important}
/* 章题：贴着底栏上沿的一条，左起右淡，字下有底，不再浮在地名与海岸上 */
#stage#stage#stage #chap#chap{left:0;right:auto;bottom:calc(var(--G) + var(--R))!important;box-sizing:border-box;max-width:100%;padding:11px 110px 10px var(--M);display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 20px;z-index:6;background:linear-gradient(90deg,rgba(226,196,130,.85),rgba(226,196,130,.6) 60%,transparent) 0 0/100% 1px no-repeat,linear-gradient(90deg,rgba(10,17,32,.96),rgba(10,17,32,.94) calc(100% - 130px),transparent)}#stage#stage#stage #chap :is(#ch-name,#ch-yr){-webkit-text-stroke:0;text-shadow:none;margin:0}#stage#stage#stage #chap #ch-name{font-size:30px;line-height:1.25;letter-spacing:.08em}#stage#stage#stage #chap #ch-yr{font-size:15px;line-height:1.4;letter-spacing:.1em;white-space:nowrap;color:var(--jin)}:root.hz #stage#stage#stage #chap #ch-name{font-size:26px;letter-spacing:.01em}:root.hz #stage#stage#stage #chap #ch-yr{letter-spacing:.02em}
body.ai #stage#stage#stage #chap #ch-name{font-size:26px}body:is(.sj,.heng) #stage#stage#stage #chap#chap{padding:9px 60px 8px var(--M);gap:0 14px}body:is(.sj,.heng) #stage#stage#stage #chap #ch-name{font-size:22px;letter-spacing:.04em}:root.hz body:is(.sj,.heng) #stage#stage#stage #chap #ch-name{font-size:19px}body:is(.sj,.heng) #stage#stage#stage #chap #ch-yr{font-size:13px}body.sj #stage#stage#stage #chap#chap{right:0;padding-right:var(--M);background:linear-gradient(90deg,rgba(226,196,130,.85),rgba(226,196,130,.3)) 0 0/100% 1px no-repeat,rgba(10,17,32,.96)}body.chapter #stage #now,body.sj.chapter #modebar,body.heng.chapter #modebar{visibility:hidden!important}
/* 阅读栏、收起时的窄轴，与战场、风物、足迹、行程的说明：同是四角细线，竖格与天头地脚留着 */
#stage#stage#stage :is(#juan,#zhou),body[data-ui=scroll] #stage#stage#stage :is(#b-leaf,#s-leaf,#vw-leaf),${PC}[data-ui=scroll] #stage#stage#stage :is(#who,#vy-side){border:2px solid transparent!important;background:${JIAO},${BU},${DI}!important;background-origin:border-box!important;background-clip:border-box!important;outline:0!important;box-shadow:0 12px 34px rgba(4,8,18,.42)!important}
#stage #juan .in,#stage #zhou::before{border-color:transparent!important}#stage #zhou:hover{background-color:#14213c}
/* 卡与面板里还有下文时，下沿渐淡，不把一行字切成半行 */
@property --shang{syntax:"<length>";inherits:false;initial-value:0px}@property --xia{syntax:"<length>";inherits:false;initial-value:0px}@keyframes jx-dan{0%{--shang:0px;--xia:30px}1%{--shang:4px}4%{--shang:20px}96%{--xia:30px}100%{--shang:20px;--xia:0px}}
@supports (animation-timeline:scroll()){:is(.ka .bd,.sk-roll,.sk-body,#w-cols,#p-body,#src-l,#voybox ol,#vy-way,#dang .nl,#vy>#vy-card #vy-txt,#s-cap){-webkit-mask:linear-gradient(transparent,#000 var(--shang),#000 calc(100% - var(--xia)),transparent);mask:linear-gradient(transparent,#000 var(--shang),#000 calc(100% - var(--xia)),transparent);animation:jx-dan linear!important;animation-timeline:scroll(self)!important}@keyframes jx-you{0%{--xia:44px}96%{--xia:44px}100%{--xia:0px}}body.sj #b-tools,body.heng #voybox .seg,body.sj #c-reg{-webkit-mask:linear-gradient(90deg,#000 calc(100% - var(--xia)),transparent);mask:linear-gradient(90deg,#000 calc(100% - var(--xia)),transparent);animation:jx-you linear!important;animation-timeline:scroll(self inline)!important}}.ka .bd.run{box-shadow:none!important}
#songs{overflow-x:hidden!important}#songs::-webkit-scrollbar-corner,#stage ::-webkit-scrollbar-corner{background:transparent}
/* 曲名占满一行，音量排到进度条右边 */
#songs #g-now{grid-template-columns:auto minmax(0,1fr) auto}#songs #g-head{grid-column:2/-1}#songs #g-line{grid-column:1/3;grid-row:2}#songs #g-loud{grid-column:3;grid-row:2;width:auto;display:flex;align-items:center;gap:8px}#songs #g-loud input{width:52px}
#topic header{flex-wrap:nowrap!important}#topic header>*{white-space:nowrap}
/* 图层表开着时，被它压住的那几个图例先收起 */
body.mb-open:not(.sj,.heng) #tuli .b{visibility:hidden}
:root.hz #stage #s-cap :is(#s-src,#s-pic){display:block;margin-left:0}
@container (min-width:760px) and (max-width:1359px) and (min-height:481px){:root.hz #stage :is(#s-opts,#s-src) .ic{display:none}:root.hz #stage #s-opts{gap:0}:root.hz #stage #s-opts button{padding:0 9px}:root.hz #stage #s-cap,:root.hz #stage #s-cap #s-q{font-size:13px;line-height:18px}:root.hz #stage #s-cap :is(#s-src,#s-pic){display:inline}:root.hz #stage #s-pic::before{content:"\\2002"}}
:root.hz #stage #ye .tq{display:block}:root.hz #stage #ye .tq :is(span,b,em){display:inline;margin:0 8px 0 0;white-space:normal}
body.chen #stage#stage#stage #chap#chap{bottom:36px!important}
/* 图例表靠左起排，与上下的字对齐 */
#stage#stage #modebar .legend{justify-content:flex-start}
/* 战场与远行：竖排的题名与年代分开一些 */
:root:not(.hz) body:not(.sj,.heng) :is(#b-date,#vy-sub){margin-right:10px!important}
/* 横拿手机：船在左半边时，介绍卡让到右边；窄屏上的介绍卡与别处同是四角细线 */
body.heng #vy #vy-card.you{left:auto;right:12px}body:is(.sj,.heng) #stage#stage #vy>#vy-card{background:${JIAO},${BU},${DI}!important;background-origin:border-box!important;background-clip:border-box!important;border:2px solid transparent!important}body.heng #stage#stage #vy-pace .tx{display:none}
body.sj #ka>.ding{right:42px}body:is(.sj,.heng) .ka footer button{min-width:44px;text-align:left;justify-content:flex-start}body:is(.sj,.heng) .ka :is(.lk,.lk0,.zk){position:relative}body:is(.sj,.heng) .ka :is(.lk,.lk0,.zk)::after{content:"";position:absolute;inset:-5px -6px}
:root.hz #stage #ye h3+dl.zai{border-top:0!important;padding-top:0}:root.hz .ka .d span,:root.hz #ye .r{white-space:pre-wrap}:root.hz body:not(.sj) #stage #ye .r,:root.hz body:not(.sj) #stage #ye>h3:first-child{padding-right:52px}:root[data-lang=ko] :is(.ka,#ye) dt{word-break:keep-all}
/* 远行开头的总说：窗口矮时可滚动，末尾渐隐 */
#stage #vy-side:not(.run){overflow:hidden auto!important;scrollbar-width:thin;scrollbar-color:rgba(226,196,130,.35) transparent}@supports (animation-timeline:scroll()){@keyframes jx-mo{0%,90%{opacity:1}100%{opacity:0}}#stage #vy-side:not(.run)::after{content:"";flex:none;position:sticky;bottom:-8px;height:44px;margin:-44px 16px 0;padding:0!important;background:linear-gradient(transparent,#0d1527);pointer-events:none;opacity:0;animation:jx-mo linear;animation-timeline:scroll(nearest)}}
body.sj #texts#texts[open]{width:100%!important}body.heng #stage:has(#dang:not([hidden])) :is(#juan,#pin,#modebar){visibility:hidden!important}
:root.hz #stage #juan #jf{padding:0 20px;background-origin:content-box!important}
:root.hz body.sj #stage #b-tools{top:calc(var(--M) + 60px)!important}
:is(.ka,#ye) .foes p>span:has(>i:first-child):not(:has(>*:nth-child(2))){display:inline-flex;align-items:center;gap:6px;white-space:nowrap;margin:0 12px 0 0!important}#ye .foes p>span:has(>i:first-child)>i{margin:0}:root:not(.hz) #ye .foes p>span:has(>i:first-child):not(:has(>*:nth-child(2))){margin:0 0 14px!important}.ka .foes p>span>i{margin:0}
/* 国旗让开钉子与关闭号 */
#stage #ka .fq{right:80px!important}body.kabu #ka header .d{padding-right:158px!important}body.kabu #ka header h3{padding-right:140px}body.heng #stage #ka .fq{right:20px!important;top:40px!important;height:26px!important}body.heng.kabu #ka header .d{padding-right:76px!important}body.heng.kabu #ka header h3{padding-right:52px}body.sj #stage #zx{${KUANG}}
/* 窗口窄时功能键照旧带字：先收紧间距，再窄就只留字 */
body.zhai #stage #rt .fn{gap:0 2px;padding:5px 4px 5px 8px}body.zhai #stage #rt .fn button{font-size:13px;gap:5px;padding:0 6px 0 4px}body.zhai #stage #rt .fn .ic{width:20px;height:20px}body.zhai2 #stage #rt .fn .ic{display:none!important}body.zhai2 #stage #rt .fn button{padding:0 7px}body.zhai #rt .co{padding-left:6px!important}
/* 阅读的竖排书卷：每一类从栏头起排，名目、条目与“+2”接着写，不再东一处西一处 */
:root:not(.hz) #stage #ye dl{display:block}:root:not(.hz) #stage #ye .pr{max-height:none}:root:not(.hz) #stage #ye :is(.zd,.zd .zk){display:inline}:root:not(.hz) #stage #ye .zd .xi{display:inline-block;margin:0 0 16px}:root:not(.hz) #stage #ye .zd .xi .lk{margin:0}:root:not(.hz) #stage #ye .yi{display:inline-block;white-space:nowrap;margin:0 0 16px}:root:not(.hz) #stage #ye .r .lei{font-weight:600;margin:0 0 14px}:root:not(.hz) #stage #ye .lk0.cz{border-bottom:0!important;border-left:1px solid var(--xi)!important}
:root.hz #stage #ye .zd>.zk{margin-left:0}/* 将领、人名不从中间断开 */
.foes .who{word-break:keep-all;overflow-wrap:anywhere}
/* 选曲的曲目表与别的面板一样，下沿渐淡 */
@supports (animation-timeline:scroll()){body:not(.sj,.heng) #songs #g-list{-webkit-mask:linear-gradient(transparent,#000 var(--shang),#000 calc(100% - var(--xia)),transparent);mask:linear-gradient(transparent,#000 var(--shang),#000 calc(100% - var(--xia)),transparent);animation:jx-dan linear!important;animation-timeline:scroll(self)!important}}
/* 时间带展开时比平常高一截，开着的菜单随之抬高，不压在它上面 */
body:not(.sj,.heng) #stage #menu{transition:bottom 200ms cubic-bezier(.2,.7,.2,1)}body.kai:not(.sj,.heng) #stage #menu{bottom:calc(var(--G) + 88px*var(--u) + 10px)}body.kai.ai:not(.sj,.heng) #stage #menu{bottom:calc(var(--G) + 84px)}
/* 退出放映：与别处同是四角细线；放映时卡片上的钉子与关闭号用不着 */
body.show #stage #quit{transform:none;background:${JIAO.replaceAll('15px', '9px')},${DI}!important;box-shadow:none!important;border:0!important}body.show #ka>:is(.ding,.x){display:none!important}
/* 手机竖拿放映：说明卡、章题与时间线之间不露出地图 */
body.sj.show:is(.chapter,:has(#ka.in)) #stage #stream{background:linear-gradient(#0a1120,#0a1120) 0 100%/100% 37px no-repeat}body.sj.show #stage#stage#stage #chap#chap{min-height:58px;align-content:center}body.sj.show #stage #ka{transition:opacity 160ms,transform 160ms,bottom 300ms,padding-bottom 300ms}body.sj.show:not(.chapter) #stage #ka{bottom:36px;padding-bottom:8px}
/* 横拿手机的国旗小一些，不碰正文 */
body.heng #stage #ka .fq{top:36px!important;height:20px!important}
/* 风物底栏：出处与画名同在一条线上；英韩译文首行不缩进，窗口窄时把右边的键收紧，留给文字 */
#stage #s-cap #s-q .orig+span{margin-left:0}#stage #s-cap :is(#s-src,#s-pic) .ic{vertical-align:middle}:root:not(.hz) body:not(.sj,.heng) #stage #s-cap p:last-child{display:flex;align-items:center;flex-wrap:wrap}
@container (min-width:760px) and (max-width:1179px) and (min-height:481px){:root.hz #stage #s-opts button{padding:0 6px;font-size:13px}:root.hz #stage #s-cap p{text-wrap:pretty}}
/* 手机竖拿的远行：六个键三个一行，两行对齐 */
body.sj #stage #vy-opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px}body.sj #stage #vy-opts button{justify-content:flex-start;padding:0;overflow:hidden}
/* 远行的题目：字下垫一层由深到无的底，海岸与地名不穿过字 */
#stage #vy-title{isolation:isolate}#stage #vy-title::before{content:"";position:absolute;z-index:-1;inset:-28px -70px -46px -28px;background:rgba(9,15,29,.86);-webkit-mask:linear-gradient(#000 62%,transparent),linear-gradient(90deg,#000 62%,transparent);-webkit-mask-composite:source-in;mask:linear-gradient(#000 62%,transparent),linear-gradient(90deg,#000 62%,transparent);mask-composite:intersect;pointer-events:none}:root.hz body.heng #stage #vy-title{max-width:300px}
/* 地图设置整块滚动，下沿垫一层渐隐，滚到底即收去 */
@supports (animation-timeline:scroll()){@keyframes jx-mo{0%,96%{opacity:1}100%{opacity:0}}#stage #mapbox::after{content:"";display:block;position:sticky;bottom:-16px;height:52px;margin:-52px 0 0;flex:none;pointer-events:none;opacity:0;background:linear-gradient(transparent,#0a1222 72%);animation:jx-mo linear;animation-timeline:scroll(nearest)}}
/* 标题停在上沿时，滚上来的字不从它底下透出 */
#stage #mapbox>header{isolation:isolate}#stage #mapbox>header::before{content:"";position:absolute;z-index:-1;inset:4px 4px -6px;background:linear-gradient(#101b31 84%,transparent);pointer-events:none}body.sj #stage #mapbox>header::before{inset:0 0 -6px;background:linear-gradient(#0e1422 84%,transparent)}@supports (animation-timeline:scroll()){@keyframes jx-tou{0%{opacity:0}4%,100%{opacity:1}}#stage #mapbox>header::before{opacity:0;animation:jx-tou linear;animation-timeline:scroll(nearest)}}body.sj #stage #mapbox::after{background:linear-gradient(transparent,#0e1422 72%)}
/* 手机上面板不透出底栏的年份 */body.sj #stage#stage#stage#stage :is(#mapbox,#voybox,#topic,#who),body.sj :is(#chron,#wars,#setup,#texts,#srcs,#songs,#sou)[open][open][open]{background-color:#0e1422!important}
/* 卡片上端的两段年份放不进一行时，整段换行 */body[data-ui=full] #ka header .d>span{display:inline-block}

/* 横拿手机的年表：地区排成一行横滑，把地方留给条目 */
body.heng #c-reg{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none!important}body.heng #c-reg button{flex:none;white-space:nowrap}@supports (animation-timeline:scroll()){body.heng #c-reg{-webkit-mask:linear-gradient(90deg,#000 calc(100% - var(--xia)),transparent);mask:linear-gradient(90deg,#000 calc(100% - var(--xia)),transparent);animation:jx-you linear!important;animation-timeline:scroll(self inline)!important}}
#jie footer small{text-wrap:balance}#jie :is(header p,.jc span){text-wrap:pretty}
`; document.head.append(st);
addEventListener('pointerdown', () => B.classList.add('anxia'), true); addEventListener('keydown', e => { if (e.key === 'Tab' || e.key.startsWith('Arrow')) B.classList.remove('anxia'); }, true);
})();

;
/* 钉子的样式，以及年表、选曲等对话框与右侧面板上的钉子（规则在 ban.js 的 M.ding）。
   对话框钉住后改用非模态打开：地图照常能拖、能点、能播放。一处只留一个，新开的顶掉旧的 */
(() => {
const M = window.MJ, G = M.ding, $ = M.$, DI = { sou: 'sou-close', chron: 'close', wars: 'w-close', texts: 'x-close', srcs: 'src-x', songs: 'g-x' }, PA = { mapbox: 0, voybox: 0, topic: 0 };
const others = me => { if (me !== 'menu' && !$('menu').hidden) $('menu').hidden = true; for (const i in DI) if (i !== me && $(i).open && !$(i).matches(':modal')) { $(i)._by = 1; $(i).close(); } for (const i in PA) if (i !== me && !$(i).hidden) i === 'voybox' ? $(i).querySelector('.sk-shut')?.click() : $(i).hidden = true; };
G.only = others;
for (const i in DI) {
  const d = $(i), P = HTMLDialogElement.prototype, x = $(DI[i]);
  d.showModal = () => { if (d.open) { if (d.matches(':modal')) return; P.close.call(d); } others(i); (G.mapReady?.() || G.on(i)) ? P.show.call(d) : P.showModal.call(d); };
  d.close = v => { const by = d._by; d._by = 0; if (!by && d.open && !d.matches(':modal') && G.on(i)) return; P.close.call(d, v); };
  d.addEventListener('click', e => { if (e.target.closest?.('#' + DI[i])) d._by = 1; else if (e.target === d && !d.matches(':modal')) e.stopImmediatePropagation(); }, true);
  d.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.isComposing && !d.matches(':modal')) { e.stopPropagation(); d._by = 1; d.close(); } });
  (x.closest('header') || d).insertBefore(G.btn(i), x.closest('header') ? x : d.firstChild); if (!x.closest('header')) d.classList.add('dgx');
}
for (const i in PA) { const h = $(i)?.querySelector('header'); if (h) { const bs = [...h.querySelectorAll('button')]; h.insertBefore(G.btn(i), bs.at(-1) || null); } }
/* 右侧的面板新开一个，原先钉着的对话框让位，不叠在一处 */
const re = () => { for (const t of [0, 330]) setTimeout(() => { M.huds?.(); M.dirty?.(); }, t); }; for (const i of ['menu', 'dang', 'zx']) if ($(i)) new MutationObserver(re).observe($(i), { attributes: true, attributeFilter: ['hidden'] });
for (const i in PA) { let was = $(i).hidden; new MutationObserver(() => { const h = $(i).hidden; if (h === was) return; was = h; if (!h) others(i); re(); }).observe($(i), { attributes: true, attributeFilter: ['hidden'] }); }
G.after = (i, v) => { const d = $(i); if (v && i === 'menu') others('menu'); if (i in DI && d.open && !G.mapReady?.()) { const P = HTMLDialogElement.prototype, y = [...d.querySelectorAll('*')].filter(e => e.scrollTop).map(e => [e, e.scrollTop]); P.close.call(d); if (v) others(i); v ? P.show.call(d) : P.showModal.call(d); for (const [e, t] of y) e.scrollTop = t; } if (v && i === 'menu') G.set('layers', 0); if (v && i === 'layers') { if (G.on('menu')) G.set('menu', 0); } M.huds?.(); M.dirty?.(); };
const lay = G.btn('layers'); $('modebar').querySelector('.row').append(lay);
const st = document.createElement('style'); st.textContent = `
.ding{flex:none;width:32px;height:32px;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;display:inline-grid!important;place-items:center;cursor:pointer;color:var(--hui);transition:color 160ms}.ding::before,.ding::after{display:none!important}.ding.ding svg{width:17px!important;height:17px!important;fill:none;stroke:currentColor;stroke-width:1.25;stroke-linejoin:round;stroke-linecap:round;transform:rotate(38deg);transition:transform 180ms cubic-bezier(.2,.7,.2,1)}.ding:hover{color:var(--ya)}.ding[aria-pressed=true]{color:var(--jin)}.ding[aria-pressed=true] svg{transform:none}.ding[aria-pressed=true] .t{fill:currentColor}
#ka>.ding{position:absolute;right:36px;top:6px;z-index:2}#ka header{padding-right:0!important}#ka header .d{padding-right:64px;letter-spacing:0}body:not(.sj,.heng) #stage #ka.ka{width:358px;max-width:calc(100% - 2*var(--M))}
#stage #menu>.ding{position:absolute;right:8px;top:8px;height:32px;z-index:2;min-height:0}
#juan .in{position:relative}#juan .in>.ding{position:absolute;right:0;bottom:36px;width:30px;height:30px}:root.hz #juan .in>.ding{right:36px;top:4px;bottom:auto;width:32px;height:32px}:root.hz #juan h3{padding-right:70px!important}
#modebar .row>.ding{display:none!important}body.mb-open #modebar .row>.ding{display:inline-grid!important;pointer-events:auto}body.sj .ding:not(#ka>.ding,#juan .ding){display:none!important}
dialog.dgx{position:relative}dialog>.ding{position:absolute;right:44px;top:12px}
dialog[open]:not(:modal){position:fixed!important;z-index:30}#stage:has(#menu:not([hidden]))~dialog[open]:not(:modal),#stage:has(#menu:not([hidden])) :is(#mapbox,#voybox,#topic){visibility:hidden}body:not([data-mode=map]) dialog[open]:not(:modal,#songs),body:is(.show,.bare,.voy) dialog[open]:not(:modal),#stage:has(:is(#story,#view):not([hidden],.out))~dialog[open]:not(:modal,#songs){display:none!important}
body:not(.sj) :is(#juan,#zhou){right:calc(var(--M) + var(--pw,0px))!important}body.ding-l.mb-open[data-ui="scroll"]:not(.sj) #stage :is(#juan,#zhou,#xian){opacity:1!important;visibility:visible!important}
/* 图题：旧版那样的柔和晕影；四周留出余地，换题时晕影不被切齐 */
#stage #title h1{padding:24px;margin:-24px!important;-webkit-text-stroke:0;text-shadow:0 0 18px rgba(9,15,29,.95),0 0 7px rgba(9,15,29,.95),0 0 2px rgba(9,15,29,.95)}#stage #title .ghost{font:900 44px/1 var(--display);letter-spacing:.16em;color:var(--jin)}body:is(.sj,.heng) #stage #title .ghost{left:0;right:auto;font-size:24px;letter-spacing:.1em}:root.hz #stage #title .ghost{left:0;right:auto;font-weight:700;font-size:32px;line-height:1.1;letter-spacing:0}:root.hz body:is(.sj,.heng) #stage #title .ghost{font-size:22px}
`; document.head.append(st);
})();

;
/* 画面丢失后自动恢复。显卡重置、手机切到后台、笔记本休眠后，浏览器会清掉地图的画面，原地补不回来，
   所以记下年月、位置与是否在播，重新载入，跳过书封直接回到原处。两分钟内最多自动载入两次，再丢就请人点一下。
   书封由 index.html 与 book.js 里的 window.HUI 跳过。 */
(() => {
const M = window.MJ, KEY = 'mjsh-hui', LOG = 'mjsh-hui-n', root = document.documentElement; if (!M) return;
const ready = f => { if (root.classList.contains('ready')) f(); else new MutationObserver((l, o) => { if (root.classList.contains('ready')) { o.disconnect(); f(); } }).observe(root, { attributes: true, attributeFilter: ['class'] }); };
const WORD = { zh: '画面中断了，点此恢复', en: 'The map was interrupted. Tap to restore.', ja: '画面が中断しました。タップして再開', ko: '화면이 중단되었습니다. 눌러서 복구하세요' };
let gone = false;
const keep = () => { try { const D = Math.PI / 180, [l, p] = M.inv(M.cam.x, M.cam.y), lon = (l / D + 108 + 540) % 360 - 180, lat = p / D; sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: M.nowDate(), lon, lat, z: M.cam.z, play: !!M.playing && !M.showing })); return true; } catch (e) { return false; } };
const again = () => { keep(); location.reload(); };
const lost = e => { e.preventDefault(); if (gone) return; gone = true; if (!root.classList.contains('ready')) return;
  let log = []; try { log = JSON.parse(sessionStorage.getItem(LOG) || '[]').filter(t => Date.now() - t < 120000); } catch (x) { /* 当作没有 */ }
  const veil = document.createElement('button'); veil.type = 'button'; veil.style.cssText = 'position:fixed;inset:0;z-index:9999;width:100%;height:100%;border:0;background:#0b1324;color:#e2c482;font:600 18px/1.8 var(--display,serif);letter-spacing:.06em;cursor:pointer'; veil.onclick = again;
  if (log.length > 1) { veil.dataset.raw = ''; veil.textContent = WORD[root.dataset.lang] || WORD.zh; document.body.append(veil); return; }
  const go = () => { try { sessionStorage.setItem(LOG, JSON.stringify([...log, Date.now()])); } catch (x) { return; } document.body.append(veil); setTimeout(again, 250); };
  if (document.hidden) document.addEventListener('visibilitychange', function f() { if (!document.hidden) { document.removeEventListener('visibilitychange', f); go(); } }); else go(); };
for (const id of ['ws', 'ln']) document.getElementById(id)?.addEventListener('webglcontextlost', lost);
const h = window.HUI; if (h) ready(() => { try { M.toDate(h.d); M.look(h.lon, h.lat, h.z); if (h.play) M.play(true); } catch (e) { console.error(e); } });
})();

;
/* 作者与版权：书封最下一行、放映片尾的落款，菜单里的一页。改名字、主页只改 WHO 一处；文字由 Codex Astra 执笔。排在 jieshao.js 之后 */
(() => {
const WHO = { name: 'Mira_C', year: '2026', home: 'https://space.bilibili.com/32188111' };
const W = {"zh":{"btn":"作者与版权","title":"作者与版权","by":"{作者}　编绘","body":["《两度甲申：明清之际的中国与世界（1571—1722年）》\n© 2026 {作者}","地图绘制、程序、版式与原创文字的版权归 {作者} 所有，保留所有权利。","部分城市、人物、宗教与文化介绍改写自三款游戏模组中以 CC BY-SA 4.0 授权的文字，改写后的文字仍按 CC BY-SA 4.0 共享。","古画、旗帜、纹章、肖像、照片、录音等第三方素材的权利归各自的作者或收藏机构所有，逐项署名见本页“素材署名”。","引用本作请注明作者、作品名及网址 https://liangdu-jiashen.pages.dev 。","德那地、班达群岛局部岸线 © OpenStreetMap contributors (ODbL 1.0)\nhttps://www.openstreetmap.org/copyright"],"credits":"素材署名","close":"关闭"},"en":{"btn":"Author & Copyright","title":"Author and Copyright","by":"By {作者}","body":["Two Jiashen Years: China and the World in the Ming–Qing Transition (1571–1722)\n© 2026 {作者}","{作者} holds the copyright in the cartography, software, layout and original text. All rights reserved.","Some descriptions of cities, historical figures, religions and cultures are adapted from texts in three game mods licensed under CC BY-SA 4.0. These adaptations are shared under the same license.","The rights to third-party materials, including historical paintings, flags, coats of arms, portraits, photographs and sound recordings, belong to their respective creators or holding institutions. Credits are listed under “Material Credits” on this page.","When citing this work, include the author, title and URL (https://liangdu-jiashen.pages.dev).","Ternate and Banda Islands coastlines © OpenStreetMap contributors (ODbL 1.0)\nhttps://www.openstreetmap.org/copyright"],"credits":"Material Credits","close":"Close"},"ja":{"btn":"著者と著作権","title":"著者と著作権","by":"作図・執筆　{作者}","body":["『二度の甲申――明清交替期の中国と世界（1571～1722年）』\n© 2026 {作者}","地図、プログラム、レイアウトおよびオリジナルの文章の著作権は{作者}に帰属し、すべての権利を留保します。","都市、人物、宗教、文化に関する解説の一部は、3種のゲーム用MODに収録された CC BY-SA 4.0 のライセンスに基づく文章を書き改めたものです。改稿した文章も CC BY-SA 4.0 のもとで公開します。","古画、旗、紋章、肖像画、写真、録音など、第三者の素材に関する権利は、それぞれの著作者または所蔵機関に帰属します。各素材のクレジットは本ページの「素材クレジット」に記載しています。","本作品を引用する際は、著者名、作品名およびURL（https://liangdu-jiashen.pages.dev）を明記してください。","Ternate and Banda Islands coastlines © OpenStreetMap contributors (ODbL 1.0)\nhttps://www.openstreetmap.org/copyright"],"credits":"素材クレジット","close":"閉じる"},"ko":{"btn":"저자 및 저작권","title":"저자 및 저작권","by":"글·지도 제작　{作者}","body":["『두 번의 갑신년 ― 명청 교체기의 중국과 세계(1571~1722년)』\n© 2026 {作者}","지도, 프로그램, 편집 디자인 및 창작 글의 저작권은 {作者}에게 있으며, 저작권자는 모든 권리를 보유합니다.","도시, 인물, 종교, 문화에 관한 설명 일부는 게임 모드 3종에 수록된 글 중 CC BY-SA 4.0으로 허가된 글을 개작한 것입니다. 개작한 글 역시 CC BY-SA 4.0에 따라 공유합니다.","옛 그림, 깃발, 문장(紋章), 초상화, 사진, 녹음 등 제3자 자료의 권리는 각 저작자 또는 소장 기관에 있습니다. 개별 출처와 저작자 정보는 이 페이지의 ‘자료별 출처’에 기재합니다.","이 작품을 인용할 때는 저자명, 작품명 및 웹 주소(https://liangdu-jiashen.pages.dev)를 밝혀 주십시오.","Ternate and Banda Islands coastlines © OpenStreetMap contributors (ODbL 1.0)\nhttps://www.openstreetmap.org/copyright"],"credits":"자료별 출처","close":"닫기"}};
const root = document.documentElement;
/* 关注账号的入口：长的用在书封、片尾和本页，短的用在菜单 */
const F = {"zh": ["去 B 站关注 Mira_C", "关注作者"], "en": ["Follow Mira_C on Bilibili", "Follow"], "ja": ["BilibiliでMira_Cをフォロー", "フォローする"], "ko": ["Bilibili에서 Mira_C 팔로우하기", "팔로우"]}, f = i => (F[root.dataset.lang] || F.zh)[i].replace('Mira_C', WHO.name);
const M = window.MJ, $ = id => document.getElementById(id); if (!M) return;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; e.dataset.raw = ''; return e; }, say = s => s.replaceAll('{作者}', WHO.name), w = () => W[root.dataset.lang] || W.zh;
/* 繁体时沿用作品自己的简繁对照 */
const T = s => { try { return root.lang === 'zh-Hant' && M.han ? M.tr?.(s) ?? s : s; } catch { return s; } };
const guan = x => { const a = el('a', 'guan'); a.href = WHO.home; a.target = '_blank'; a.rel = 'noopener'; a.append(el('u', '', x)); a.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 9.5L9.5 2.5M4 2.5H9.5V8"/></svg>'); return a; };
/* 点它只打开主页，不当作翻书、退出放映 */
for (const n of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click', 'keydown']) addEventListener(n, e => { if (e.target.closest?.('.guan') && (n !== 'keydown' || e.key === 'Enter')) e.stopImmediatePropagation(); }, true);
const link = (h, x) => { const a = el('a', '', x); a.href = h; a.target = '_blank'; a.rel = 'noopener'; return a; };
const rich = s => s.split(/(https:\/\/[\w.\/-]+|CC BY-SA 4\.0)/).map(x => x.startsWith('https') ? link(x, x.replace('https://', '')) : x === 'CC BY-SA 4.0' ? link('https://creativecommons.org/licenses/by-sa/4.0/', x) : x);
const st = el('style'); st.textContent = `
#book.is-out .bk-zuo{opacity:0;transition:opacity .3s ease-out}#book .bk-zuo{position:absolute;left:0;right:0;bottom:calc(50% - 393*var(--u));margin:0;display:grid;grid-template-columns:1fr 1fr;column-gap:calc(34*var(--u));font-weight:500;font-size:max(11px,calc(12.5*var(--u)));line-height:1.5;letter-spacing:.08em;white-space:nowrap;color:rgba(241,234,216,.72)}#book .bk-zuo span:first-child{justify-self:end}#book.is-film .bk-zuo{display:none}@container (max-aspect-ratio:9/10){#book .bk-zuo{display:block;left:var(--pd);right:var(--pd);bottom:max(5px,calc(7*var(--u)));font-size:max(10.5px,calc(11*var(--u)));line-height:1}#book .bk-zuo a.guan{margin-left:1.2em}#book .bk-foot{padding-bottom:calc(14*var(--u));box-sizing:border-box}}@container (min-aspect-ratio:9/10){#book .bk-zuo{left:calc(34*var(--u));right:calc(34*var(--u));bottom:calc(50% - 367*var(--u));font-size:max(12px,calc(15*var(--u)))}#book .bk-zuo span:first-child{justify-self:start}#book .bk-zuo a.guan{justify-self:end}}@container (orientation:landscape) and (max-height:480px){#book .bk-zuo{display:none}}
a.guan{display:inline-flex;align-items:center;gap:.45em;color:#e2c482;text-decoration:none;white-space:nowrap;cursor:pointer;pointer-events:auto}a.guan u{text-decoration:none;font-weight:600;border-bottom:1px solid rgba(226,196,130,.5);line-height:1.5}a.guan svg{width:.72em;height:.72em;fill:none;stroke:currentColor;stroke-width:1.5}a.guan:hover{color:#f7e3b0}a.guan:hover u{border-color:currentColor}a.guan:focus-visible{outline:2px solid #e2c482;outline-offset:4px}
#book .bk-zuo a.guan{position:relative}#book .bk-zuo a.guan::after{content:"";position:absolute;inset:-12px -10px}body:not(.coda) #coda a.guan{pointer-events:none}
#coda .zuo a.guan{font-size:1.15em}#coda .zuo{display:flex;flex-direction:column;align-items:center;gap:1.2em;font-size:max(12px,min(2cqh,3.2cqw));letter-spacing:.08em;color:var(--gold)}
#zuo{position:fixed;inset:0;margin:auto;width:min(720px,calc(100vw - 32px));height:fit-content;max-height:min(760px,calc(100vh - 48px));padding:0;box-sizing:border-box;overflow:hidden;background:var(--ka,#101a30);color:#f7efdc;border:0;border-top:1.5px solid var(--jin,#e2c482);box-shadow:0 0 0 1px var(--xi,rgba(226,196,130,.3))}#zuo[open]{display:flex;flex-direction:column}#zuo::backdrop{background:rgba(6,10,20,.6)}
#zuo header{flex:none;display:flex;justify-content:space-between;align-items:center;padding:12px 28px 10px;border-bottom:1px solid rgba(226,196,130,.28)}#zuo h2{margin:0;font:900 20px/36px var(--display);letter-spacing:.03em;color:#e2c482}#zuo header button{min-height:36px;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;border-radius:0;font:inherit;font-size:15px;font-weight:600;color:#f7efdc;cursor:pointer}#zuo header button:hover{color:#e2c482}#zuo :focus-visible{outline:2px solid #e2c482;outline-offset:3px}
#zuo .zs:focus{outline:0}#zuo .zs{overflow:auto;padding:18px 28px 24px}#zuo .z{font-size:15px;line-height:1.85;color:#e9e2cf}#zuo .z p{margin:0 0 .8em}#zuo .z .h{white-space:pre-line;color:#f7efdc;font-weight:700}#zuo .z a:not(.guan){color:#e2c482;text-decoration:underline;text-decoration-color:rgba(226,196,130,.5);text-underline-offset:4px}#zuo .note{border-top:1px solid rgba(226,196,130,.28);margin:14px 0 0;padding:14px 0 0;overflow-wrap:anywhere}`; document.head.append(st);
/* 书封 */
const line = el('p', 'bk-zuo'), foot = document.querySelector('#book .bk-in'); foot?.append(line);
/* 片尾 */
const end = el('div', 'zuo'); $('coda')?.append(end);
/* 菜单里的一页。素材署名原在大事年表末尾，整块移来 */
const box = el('dialog'); box.id = 'zuo'; delete box.dataset.raw; const hd = el('header'), h = el('h2'), x = el('button'), body = el('div', 'z'); x.type = 'button'; x.onclick = () => box.close(); hd.append(h, x); h.id = 'zuo-h'; box.setAttribute('aria-labelledby', 'zuo-h'); const zs = el('div', 'zs'); delete zs.dataset.raw; zs.append(body); zs.tabIndex = -1; box.append(hd, zs); const note = document.querySelector('#chron details.note'); if (note) zs.append(note); box.onclick = e => { if (e.target === box) box.close(); }; ($('chron')?.parentElement || document.body).append(box);
const mb = el('button', 'hou'); mb.id = 'zuobtn'; mb.type = 'button'; mb.style.order = 9; mb.addEventListener('click', () => setTimeout(() => { box.showModal(); zs.scrollTop = 0; zs.focus({ preventScroll: true }); }, 60)); const fb = guan(''); fb.classList.add('hou'); fb.style.order = 10; document.querySelector('#menu .g')?.append(mb, fb);
document.head.append(Object.assign(document.createElement('meta'), { name: 'author', content: WHO.name }));
const fill = () => { const q = w(), by = T(say(q.by)); line.replaceChildren(el('span', '', by), guan(f(0))); end.replaceChildren(el('span', '', by + '　© ' + WHO.year), guan(T(f(0)))); fb.querySelector('u').textContent = T(f(1)); h.textContent = T(q.title); x.textContent = T(q.close); mb.textContent = T(q.btn);
  const sm = note?.querySelector('summary'); if (sm) { sm.dataset.raw = ''; sm.textContent = T(q.credits); }
  body.replaceChildren(...q.body.map((s, i) => { const p = el('p', i ? '' : 'h'); p.append(...rich(T(say(s)))); if (!i) p.append('\n', guan(T(f(0)))); return p; })); };
fill(); new MutationObserver(fill).observe(root, { attributes: true, attributeFilter: ['data-lang', 'lang'] });
})();

;
/* 计划的图标与计划名（中外歷史動態輿圖計劃）：放在书封顶上、“作者与版权”页、分享出的图上。由 _制作/改名_1228/图标/定稿/出jihua.py 生成，改字改图都在那里改，不直接改本文件。
   对外：MJ.jihua.draw(画布, 左, 上, 高)，返回占去的宽。排在 shuming.js 之后 */
(() => {
const MARK = {"s":["0 0 48 34","M28.36 20.28L28.5 20.06L28.78 19.92L29.32 19.85L29.46 19.8L29.72 19.47L30.22 19.14L30.37 19.11L30.73 19.13L31.22 18.84L31.52 18.9L31.69 18.98L31.79 19.1L31.84 19.24L31.87 19.56L31.96 19.69L32.15 19.84L32.29 19.88L32.44 19.86L32.72 19.63L32.89 19.57L33.11 19.61L33.27 19.76L33.4 20.48L33.71 20.92L34.1 22.06L34.1 22.22L33.97 22.75L33.54 23.31L33.18 23.52L32.57 24.05L32.04 24.22L31.81 24.2L31.65 24.09L31.51 23.8L31.27 23.57L31.21 23.43L31.17 23.08L30.85 22.75L30.69 22.26L30.45 22.02L30.2 21.92L29.69 21.89L29.2 22.01L28.98 21.95L28.66 21.94L28.47 21.82L28.39 21.64L28.38 21.1L28.29 20.63ZM32.26 17.72L32.33 17.55L32.48 17.44L32.67 17.41L32.86 17.46L33.42 17.7L33.6 17.83L33.73 18.04L33.71 18.27L33.63 18.4L33.51 18.49L33.05 18.66L32.82 18.63L32.42 18.32L32.27 17.91ZM27.12 17.15L27.21 17.03L27.37 16.93L27.73 16.95L27.87 16.91L28.09 16.75L28.51 16.56L28.81 16.3L29.02 16.25L29.26 16.35L29.48 16.71L29.82 16.9L29.9 17.03L29.93 17.17L29.86 17.49L29.72 17.66L29.51 17.73L29.15 17.61L28.97 17.63L28.81 17.73L28.6 18.05L28.35 18.13L27.85 18.02L27.53 17.89L27.14 17.48L27.09 17.3ZM23.5 31.14L22.16 31.75L20.98 32.17L19.77 32.5L18.58 32.73L17.33 32.86L16.07 32.9L14.82 32.83L13.61 32.68L12.37 32.42L11.2 32.07L10.02 31.62L8.91 31.1L7.81 30.47L6.8 29.77L5.81 28.98L4.92 28.13L4.06 27.19L3.31 26.21L2.62 25.15L2.03 24.07L1.51 22.9L1.1 21.74L0.78 20.55L0.55 19.34L0.41 18.11L0.38 16.88L0.43 15.64L0.59 14.38L0.84 13.17L1.2 11.95L1.63 10.79L2.18 9.64L3.08 8.12L4.17 6.69L5.41 5.38L6.8 4.23L8.3 3.24L9.9 2.43L11.59 1.8L13.32 1.37L14.61 1.19L15.91 1.1L17.21 1.13L18.54 1.27L19.81 1.51L21.1 1.86L22.31 2.31L23.5 2.86L24.47 2.4L25.45 2.02L26.48 1.69L27.51 1.44L28.58 1.25L29.63 1.14L30.68 1.1L31.74 1.13L33.39 1.32L35.02 1.69L36.61 2.22L38.09 2.9L39.43 3.69L40.69 4.6L41.85 5.64L42.91 6.78L43.85 8.02L44.67 9.35L45.35 10.76L45.89 12.22L46.29 13.73L46.53 15.28L46.62 16.84L46.56 18.4L46.35 19.95L45.99 21.46L45.48 22.94L44.82 24.36L44.06 25.67L43.14 26.93L42.11 28.1L40.97 29.16L39.74 30.11L38.41 30.92L37.02 31.61L35.57 32.15L34.11 32.54L32.63 32.79L31.13 32.9L29.59 32.86L28.22 32.7L26.84 32.41L25.14 31.87ZM17.02 31.97L15.49 31.83L14.11 31.57L12.72 31.17L11.41 30.65L10.16 30.02L8.94 29.24L7.83 28.38L6.78 27.39L5.83 26.3L5.01 25.16L4.3 23.94L3.7 22.67L3.23 21.34L2.89 19.98L2.67 18.55L2.59 17.15L2.64 15.74L2.83 14.31L3.15 12.94L3.6 11.61L4.16 10.32L4.85 9.09L5.65 7.93L6.58 6.83L7.58 5.84L8.67 4.95L9.87 4.15L11.11 3.49L12.51 2.9L14 2.46L15.49 2.17L17.02 2.03L16.59 2.03L15.15 2.12L13.68 2.35L12.24 2.72L10.85 3.23L9.55 3.86L8.29 4.63L7.12 5.52L6.03 6.52L5.05 7.62L4.19 8.81L3.45 10.08L2.83 11.42L2.35 12.8L2.01 14.23L1.81 15.68L1.75 17.15L1.84 18.62L2.07 20.06L2.44 21.48L2.95 22.86L3.59 24.18L4.36 25.44L5.25 26.61L6.25 27.69L7.35 28.67L8.55 29.53L9.82 30.28L11.13 30.88L12.53 31.37L13.98 31.71L15.49 31.92ZM26.82 2.62L28.24 2.72L29.54 2.94L30.84 3.28L32.07 3.73L33.29 4.31L34.42 4.98L35.51 5.77L36.5 6.64L37.43 7.63L38.24 8.66L38.97 9.8L39.58 10.97L40.09 12.23L40.47 13.49L40.73 14.79L40.88 16.1L40.9 17.42L40.8 18.74L40.58 20.04L40.24 21.32L39.79 22.56L39.22 23.75L38.55 24.88L37.78 25.95L36.73 27.13L35.56 28.19L34.29 29.11L32.89 29.9L31.44 30.51L29.94 30.97L28.4 31.26L26.82 31.38L27.79 31.41L28.73 31.38L30.14 31.22L31.53 30.92L32.88 30.49L34.18 29.93L35.42 29.24L36.59 28.43L37.67 27.52L38.63 26.52L39.5 25.44L40.27 24.25L40.92 22.99L41.45 21.68L41.84 20.31L42.1 18.92L42.22 17.51L42.2 16.09L42.04 14.68L41.75 13.33L41.32 11.97L40.76 10.67L40.08 9.43L39.27 8.26L38.36 7.18L37.34 6.19L36.24 5.3L35.05 4.53L33.78 3.88L32.47 3.36L31.1 2.97L29.71 2.71L28.26 2.6ZM29.98 31.97L31.51 31.92L32.99 31.72L34.43 31.38L35.83 30.9L37.14 30.3L38.42 29.56L39.62 28.69L40.73 27.72L41.73 26.64L42.62 25.47L43.39 24.22L44.04 22.9L44.55 21.52L44.93 20.1L45.16 18.65L45.25 17.19L45.2 15.72L45 14.27L44.66 12.84L44.18 11.45L43.57 10.12L42.83 8.84L41.97 7.65L40.99 6.55L39.91 5.55L38.74 4.65L37.48 3.88L36.18 3.25L34.79 2.73L33.36 2.36L31.89 2.12L30.44 2.03L29.98 2.03L31.51 2.17L33.04 2.46L34.52 2.92L35.92 3.5L37.16 4.17L38.33 4.95L39.42 5.84L40.45 6.85L41.35 7.93L42.15 9.09L42.85 10.35L43.42 11.64L43.86 12.98L44.17 14.35L44.36 15.78L44.41 17.19L44.33 18.59L44.1 20.02L43.76 21.38L43.28 22.7L42.68 23.98L41.95 25.22L41.13 26.36L40.17 27.44L39.11 28.43L38 29.28L36.81 30.03L35.55 30.67L34.24 31.18L32.89 31.57L31.44 31.84ZM20.18 2.62L18.6 2.6L17.19 2.73L15.8 2.99L14.47 3.38L13.15 3.91L11.9 4.57L10.71 5.34L9.61 6.23L8.59 7.23L7.68 8.31L6.89 9.49L6.21 10.73L5.65 12.04L5.23 13.39L4.95 14.78L4.8 16.16L4.79 17.57L4.91 18.99L5.18 20.38L5.58 21.74L6.09 23.02L6.75 24.28L7.52 25.47L8.41 26.57L9.41 27.59L10.49 28.5L11.64 29.28L12.88 29.96L14.18 30.52L15.54 30.94L16.92 31.23L18.33 31.39L19.24 31.41L20.18 31.38L18.63 31.26L17.09 30.98L15.59 30.52L14.14 29.91L12.77 29.14L11.49 28.23L10.31 27.18L9.26 26L8.48 24.94L7.81 23.81L7.24 22.61L6.78 21.38L6.43 20.1L6.21 18.8L6.1 17.48L6.12 16.16L6.26 14.85L6.51 13.55L6.89 12.29L7.39 11.03L7.99 9.86L8.7 8.74L9.51 7.7L10.43 6.71L11.41 5.83L12.47 5.05L13.6 4.37L14.81 3.78L16.04 3.32L17.34 2.97L18.76 2.72ZM22.98 3.46L21.53 3.29L20.18 3.27L18.85 3.39L17.5 3.64L16.21 4.01L14.96 4.51L13.77 5.13L12.63 5.88L11.58 6.71L10.62 7.65L9.76 8.67L8.99 9.79L8.34 10.96L7.81 12.22L7.4 13.49L7.12 14.83L6.97 16.15L6.96 17.52L7.08 18.87L7.32 20.19L7.7 21.5L8.2 22.73L8.83 23.95L9.56 25.06L10.42 26.13L11.36 27.08L12.38 27.94L13.49 28.7L14.69 29.36L15.92 29.88L17.2 30.29L18.51 30.56L19.63 30.7L20.76 30.74L21.86 30.69L22.98 30.54ZM24.02 30.54L25.47 30.71L26.82 30.73L28.15 30.61L29.5 30.36L30.79 29.99L32.04 29.49L33.23 28.87L34.37 28.12L35.42 27.29L36.4 26.33L37.26 25.31L38.03 24.18L38.67 23.01L39.2 21.75L39.61 20.48L39.89 19.14L40.02 17.94L40.05 16.73L39.97 15.52L39.79 14.35L39.51 13.17L39.12 12.02L38.63 10.91L38.06 9.87L37.38 8.86L36.62 7.92L35.78 7.04L34.88 6.26L33.9 5.55L32.88 4.94L31.79 4.4L30.67 3.97L30.72 4.21L30.6 4.56L30.58 5.05L30.71 5.23L31.11 5.47L31.21 5.58L31.38 5.92L31.41 6.19L31.37 6.33L31.18 6.51L30.95 6.54L30.76 6.44L30.41 6.08L30.23 6.04L30.05 6.08L29.63 6.43L29.19 6.87L29.12 7.04L29.13 7.43L29.2 7.6L29.3 7.71L29.47 7.77L29.73 7.74L29.92 7.78L30.54 8.35L30.63 8.48L30.71 8.76L31.06 9.17L31.08 9.43L31.01 9.57L30.87 9.68L30.72 9.71L30.41 9.68L30.2 9.79L30.01 10.09L29.78 10.26L29.7 10.38L29.62 10.83L29.67 11.16L29.6 11.33L29.43 11.47L29.07 11.54L28.9 11.71L28.85 11.86L28.88 12.04L28.98 12.19L29.2 12.42L29.29 12.75L29.03 12.85L28.8 13.09L28.66 13.46L28.67 13.82L28.35 13.99L28.17 14.15L28.28 14.33L28.22 14.54L28.06 14.7L27.89 14.72L27.89 14.75L27.99 15.25L27.94 15.46L27.19 16.11L27.28 16.45L27.27 16.6L27.2 16.73L27.01 16.86L26.82 16.87L26.57 16.72L26.43 16.47L26.47 16.21L26.68 15.98L26.62 15.82L26.6 15.36L26.45 15.12L26.13 14.92L26.01 14.68L25.8 14.42L25.57 14.31L25.33 14.34L24.96 14.63L24.7 14.89L24.7 5.87L24.88 5.7L25.14 5.67L25.33 5.73L25.55 5.92L25.76 5.95L25.9 5.91L26.21 5.69L26.57 5.68L26.71 5.63L26.86 5.46L26.92 5.19L27 5.06L27.31 4.8L27.61 4.69L27.85 4.33L28.24 4.09L28.38 3.82L28.4 3.42L27.3 3.3L26.21 3.26L25.11 3.32L24.02 3.46ZM22.07 14.09L21.97 14.32L21.72 14.66L21.43 14.86L21.17 14.96L20.97 15.15L20.9 15.33L20.9 15.74L20.6 16.27L20.28 16.65L19.89 16.94L19.47 17.45L19.39 17.63L19.38 17.79L19.43 18.14L19.57 18.44L19.62 18.97L19.54 19.14L19.24 19.35L19.05 19.63L19.02 19.81L19.09 20.07L19.07 20.22L18.86 20.55L18.81 20.91L18.59 21.4L18.39 21.72L18.17 21.92L17.61 22.15L17.46 22.17L17.22 22.07L16.84 21.51L16.55 21.28L16.19 20.5L15.69 19.89L15.63 19.54L15.69 19.15L15.81 18.88L15.8 18.73L15.7 18.49L15.65 18.22L15.47 17.82L14.99 17.26L14.96 17.07L15.05 16.62L14.95 16.38L14.8 16.28L14.49 16.21L14.25 15.95L14.05 15.87L13.74 15.88L13.07 16.06L12.66 15.98L12.33 15.99L11.96 16.07L11.77 16.02L10.93 15.32L10.84 15.18L10.72 14.79L10.27 14.17L10.22 13.95L10.27 13.5L10.69 12.83L10.72 12.12L10.86 11.87L11.19 11.59L11.44 11.46L11.72 11.2L12.11 11.02L12.42 11.01L12.74 10.92L12.88 10.81L13.04 10.55L13.27 10.37L13.42 10.32L13.71 10.32L13.87 10.24L13.98 10.09L14.01 9.94L13.87 9.54L13.91 9.27L14.46 8.65L14.64 8.59L14.79 8.6L15.12 8.86L15.36 8.96L15.55 8.94L15.7 8.83L15.78 8.7L15.8 8.53L15.73 8.08L15.91 7.44L15.8 7.13L15.79 6.98L15.84 6.84L15.94 6.72L16.11 6.65L16.34 6.65L16.71 6.69L16.87 6.78L16.97 6.9L17.01 7.04L16.91 7.65L16.94 7.83L17.14 8.02L17.55 8.08L17.75 7.99L17.98 7.7L18.04 7.53L18.05 7.18L18.39 6.75L18.54 6.7L18.94 6.72L19.29 6.65L19.83 6.41L20.33 6.3L20.76 6.35L20.93 6.44L21.02 6.56L21.15 6.91L21.31 7.14L21.45 7.25L21.83 7.37L21.98 7.37L22.18 7.26L22.3 7.07L22.3 13.92ZM15.29 10.47L15.72 10.69L16 10.77L16.3 10.96L16.4 11.16L16.36 11.43L16.41 11.62L16.71 11.9L16.95 12.2L17.16 12.25L17.48 12.14L17.67 12.15L18.09 12.44L18.46 12.6L18.68 12.56L18.84 12.41L18.89 12.16L18.77 11.93L18.33 11.62L17.92 11.51L17.68 11.13L17.25 10.91L16.83 9.94L16.67 9.78L16.1 9.65L15.43 9.77L15.27 9.92L15.19 10.13L15.2 10.31ZM29.07 13.64L29.16 13.3L29.26 13.19L29.39 13.16L29.57 13.25L29.6 13.34L29.58 13.66L29.47 13.96L29.37 14L29.25 13.96L29.09 13.76Z"],"m":["-340.6 -236.0 681.1 472.1","M-73.2 67L-75.2 69.8L-77.6 71.5L-79 72.2L-82.8 73.1L-84.7 74.5L-87.8 75.9L-89.5 75.8L-91 74.9L-92.1 73.4L-92.8 70.8L-93.5 69.8L-82.3 66.8L-71.6 64.3ZM-48 29.7L-44.4 28.1L-43.3 28L-42.3 28.2L-41.3 28.7L-40.6 29.5L-40.1 30.5L-39.9 31.6L-40.1 33.3L-42.1 41.6L-42.6 44.6L-43.1 45.5L-43.9 46.2L-44.8 46.7L-45.8 46.9L-46.8 46.9L-47.6 46.6L-49.2 31ZM-57.9 5.3L-60.1 9.6L-60.3 11L-59.5 13.5L-59.4 15.8L-59.1 16.9L-58.5 18.4L-57.6 19.7L-57.2 20.7L-56.7 25.4L-56.3 27.5L-56.3 28.5L-56.6 29.6L-57.9 31.5L-59 32.4L-62.1 34.3L-63.8 36.6L-64.9 37.7L-65.4 38.6L-65.6 39.6L-65.6 40.6L-65.2 42L-64.3 44.1L-64.2 46.8L-64.8 48.3L-67 50.1L-67.7 51.3L-67.9 52.4L-67.8 54.3L-68.2 57.1L-83.1 60.4L-98.2 64.5L-99.9 63.4L-101.1 62.2L-102.1 60.6L-103 58.9L-103.6 57.2L-104.7 55.2L-105.8 51.7L-106.6 50.5L-107.6 45.7L-109.5 35.7L-110.9 24.9L-111.8 14L-112.2 3.2L-56.8 3.2L-56.8 4.2ZM-118.5 9.8L-122.7 5.6L-124.1 3.2L-118.6 3.2ZM-6 207.6L-14.5 211.4L-22.6 214.8L-31.4 217.9L-39.7 220.6L-48.8 223.1L-57.3 225.1L-66 226.7L-74.6 228L-84 229.1L-92.7 229.7L-101.5 230L-110.4 230L-119.7 229.6L-128.5 228.8L-137.3 227.7L-146 226.3L-155.2 224.4L-163.8 222.3L-172.3 219.9L-180.7 217.1L-189.5 213.8L-197.7 210.4L-205.7 206.7L-213.6 202.6L-221.8 198L-229.4 193.3L-236.7 188.3L-243.9 183.1L-251.3 177.2L-258 171.4L-264.5 165.4L-270.8 159.1L-277.2 152.1L-282.9 145.3L-288.4 138.3L-293.6 131.1L-298.8 123.2L-303.5 115.6L-307.8 107.8L-311.8 99.9L-315.7 91.2L-319.1 83L-322.1 74.6L-324.9 66.2L-327.3 57.6L-329.3 48.9L-331 40.2L-332.4 31.4L-333.5 22.5L-334.2 13.7L-334.5 4.8L-334.5 -4.2L-334.2 -13.1L-333.5 -21.9L-332.5 -30.8L-331 -40.2L-329.3 -48.9L-327.3 -57.6L-324.9 -66.2L-321.9 -75.2L-318.9 -83.5L-315.5 -91.8L-311.8 -99.9L-307.5 -108.3L-301.3 -119.2L-294.3 -130.1L-286.6 -140.7L-278.3 -150.8L-269.5 -160.4L-260.2 -169.4L-250.4 -178L-240.1 -185.9L-229.9 -193L-218.8 -199.7L-207.3 -205.9L-195.5 -211.3L-183.5 -216.1L-171.2 -220.2L-158.7 -223.6L-146 -226.3L-136.7 -227.8L-127.4 -228.9L-118 -229.7L-108.6 -230L-99.2 -230L-89.8 -229.5L-80.5 -228.7L-71.2 -227.5L-61.9 -226L-52.8 -224L-43.7 -221.7L-34.7 -219L-25.9 -216L-17.2 -212.6L-8.6 -208.8L0 -204.6L7 -208.1L13.9 -211.2L20.9 -214.1L28.1 -216.8L35.8 -219.4L43.1 -221.6L50.5 -223.5L57.9 -225.2L66 -226.7L73.5 -227.9L81 -228.8L88.6 -229.5L96.8 -229.9L104.5 -230L112.1 -229.9L119.7 -229.6L132 -228.4L144.3 -226.6L156.4 -224.2L167.8 -221.2L179.6 -217.5L190.6 -213.4L202 -208.4L212.6 -203.2L222.8 -197.4L232.3 -191.3L241.5 -184.9L250.4 -178L258.9 -170.6L267 -162.9L274.8 -154.7L282.2 -146.2L289.1 -137.4L295.6 -128.2L301.6 -118.7L307.2 -108.9L312.3 -98.8L316.9 -88.5L321 -78L324.5 -67.3L327.5 -56.4L330 -45.4L332 -34.3L333.4 -23.1L334.3 -11.9L334.6 -0.6L334.3 10.7L333.5 21.9L332.2 33.1L330.3 44.3L327.8 55.3L324.9 66.2L321.4 76.9L317.3 87.4L312.8 97.7L307.5 108.3L302.3 117.6L296.3 127.2L289.8 136.4L282.9 145.3L276 153.4L268.3 161.6L260.2 169.4L251.7 176.8L243.4 183.5L234.3 190L224.9 196.1L215.2 201.8L205.2 206.9L195 211.6L184.6 215.7L174 219.4L163.8 222.3L153.5 224.8L143.1 226.8L132.6 228.3L122.1 229.4L111.5 229.9L101 230L89.8 229.5L78.1 228.5L66.5 226.8L55 224.6L43.7 221.7L32.5 218.3L21.5 214.3L10.7 209.8L0 204.6ZM37.5 2.8L7.5 2.8L7.5 50.9L17.1 51.2L27.2 51.8L37.4 52.8L47.1 54L48.4 43.6L49.4 33.6L50.1 23.5L50.6 13.4L53 13.5L56.2 12.9L55.7 23.2L54.9 34.1L54 44.3L52.6 54.8L60.1 56L61 60.2L60.9 61.8L51.8 60.3L49.8 72.3L47.4 84.8L44.5 97.1L41.3 109.3L37.6 121.5L33.8 132.9L29.5 144.8L24.8 156.4L28.8 158.6L32.7 161.1L36.3 163.9L39.8 167.1L49 158.1L57.3 149L65.5 138.9L72.7 129L79.4 118.6L85.8 107.3L91.3 96.3L96.4 84.5L97.7 87.8L98.9 89.7L99.9 90.8L94.9 101.9L89.1 113.1L82.7 123.9L76.1 133.9L69.1 143.4L61.1 153.2L52.6 162.5L43.6 171.3L46.1 174.5L48.2 177.8L50.2 181.3L51.9 185L53.4 188.9L54.5 192.6L55.4 196.4L56 200.5L68.8 199.1L81.5 196.9L94.6 193.8L107.8 189.7L120.2 184.9L132.8 179L144.5 172.5L156.1 165L167.2 156.8L177.6 147.8L184 141.6L190.2 135.1L196 128.4L201.4 121.6L190.9 114.3L179.7 107.1L168 100.2L156.9 94.3L160.5 89.8L171.8 96L182.7 102.4L194 109.6L204.7 117.1L209.8 109.8L214.2 102.6L218.4 95.2L222.2 87.7L225.8 80L229 72.2L231.8 64.2L234.5 55.7L237.8 42.8L240.2 29.7L241.7 16.4L242.4 2.8L151.3 2.8L149.2 1.5L146.2 0L142.7 -1.2L139.1 -2.8L242.4 -2.8L242 -12.4L241.2 -21.8L240 -31L238.3 -40.2L235.9 -50.6L232.9 -60.9L229.4 -70.9L225.6 -80.4L221.1 -90.1L216.2 -99.1L210.7 -108.3L204.7 -117.1L192.9 -108.9L181.6 -101.7L169.6 -94.8L158.2 -88.7L145.4 -82.5L133.2 -77.2L120.6 -72.3L108.2 -68L110.5 -59.9L112.3 -52.4L113.9 -44.9L115.3 -37.3L117.2 -22.7L117.9 -12.9L118.3 -2.8L118.6 -2.8L116.1 -0.7L114.5 1.4L113.4 3.8L112.7 6.4L112.5 9L112.9 11.6L113.7 14.1L115.2 16.6L112.1 16.5L112.7 2.8L103.9 2.8L104 0.1L103.4 -2.8L112.7 -2.8L112.2 -14.7L111.1 -26.9L109.4 -38.4L107 -50.5L105.1 -58.5L102.8 -66.3L94.2 -63.7L93.8 -66L92.8 -69.1L101.1 -71.6L98.1 -80.2L98.9 -82.6L99.2 -84.3L99.3 -86.6L99 -89L99.5 -91.5L99.6 -91.6L102.7 -83.9L106.5 -73.3L118.7 -77.5L131 -82.4L143.1 -87.6L155.7 -93.7L166.9 -99.7L178.6 -106.5L189.8 -113.5L201.4 -121.6L196.6 -127.7L191.7 -133.5L186.5 -139L181.2 -144.4L175.7 -149.6L169.9 -154.5L164 -159.2L157.9 -163.8L151.7 -168L145.2 -172.1L138.7 -175.9L132 -179.4L125.1 -182.7L118.2 -185.7L111.1 -188.5L103.6 -191.1L104.3 -189.6L104.9 -187.6L105 -186.6L104.6 -185.2L103.2 -183.4L102.7 -182.1L102.6 -180.9L103.1 -178.6L102.3 -175.3L102.4 -173.5L102 -172.1L100.9 -170.8L99.7 -170.2L98.6 -170.1L96.7 -170.5L94.5 -170.6L93.1 -170.2L92 -169.3L91.4 -168.1L91.2 -166.7L92.3 -163.2L93.6 -161.5L94 -160.6L94.1 -159.2L93.6 -157.7L92.3 -156L89.6 -154.5L85.8 -150.1L83.2 -148.3L82.1 -146.7L81.7 -145.2L81.6 -142.5L81.9 -140.8L81.6 -138.1L81.7 -136.4L82 -134.2L82.9 -132.7L84.5 -131.8L85.9 -131.7L88.9 -132.7L91.2 -134L92.6 -134.1L93.6 -133.8L94.8 -133L96.6 -130.5L100 -127.6L102.5 -125.8L103.4 -124.3L103.5 -121.7L103.9 -119.9L103.7 -118.5L103.1 -117.6L102.4 -116.9L99.2 -115.7L98.4 -115L97.9 -114.1L97.6 -113.1L97.6 -111.4L96.5 -105.5L96.4 -103.6L95.4 -101.7L90.8 -110.8L86 -119.3L80.8 -127.7L75.3 -135.8L69.4 -143.7L62.8 -151.8L56.2 -159.2L49.3 -166.4L49.7 -167.1L50 -168.2L49.6 -170.6L49.7 -171.7L50.2 -172.7L51.2 -173.9L55.3 -177.5L56.3 -177.9L58.4 -178.1L60.5 -179.1L61.4 -180.2L62.1 -182.4L63.4 -184.5L64.9 -185.4L67.5 -185.8L68.5 -186.4L69.1 -187.2L71.2 -191.8L71.3 -195.2L70.9 -197.3L71.2 -198.8L63.4 -199.8L55.4 -200.5L47.4 -200.9L39.3 -201L31.3 -200.7L23.2 -200.2L15.2 -199.3L7.5 -198.1L7.5 -150.3L8.3 -150.9L14.1 -152L19.4 -153.7L24.1 -142.1L28.2 -131L31.9 -119.7L35.5 -107.7L38.7 -95.6L41.4 -84.1L43.8 -71.8L45.8 -59.9L36.1 -58.7L26.7 -57.8L17.4 -57.2L7.5 -56.9L7.5 -50.5L17.1 -50.8L27.2 -51.5L36.8 -52.3L46.8 -53.5L48.4 -39.5L49.9 -20.6L49 -20.5L47.9 -20.6L46.3 -21.4L45.5 -22.6L44.1 -26.5L43.4 -27.8L42.2 -28.6L39.8 -29.2L38.6 -29.9L37.8 -31L37.1 -33.3L35.1 -35.8L32.4 -38.7L31.5 -39.2L30.1 -39.5L26.4 -38.7L25.2 -38.1L23.5 -36.1L21.2 -34.7L19.6 -32.7L17.3 -30.7L16.3 -29.4L14.6 -28.3L13.6 -27.2L13 -26L12.9 -24.9L13.1 -22.8L12.2 -19.7L11.7 -18.7L11 -17.9L9.8 -17.3L8.8 -17.1L7.5 -17.4L7.5 -2.8L33.8 -2.8L35.3 -0.1ZM-7.5 2.8L-40.6 2.8L-36.6 -1.3L-35.4 -2.8L-7.5 -2.8L-7.5 -41.6L-8.7 -42.6L-9.7 -43.9L-11.1 -44.8L-12.1 -45L-16.4 -45L-18.9 -44.7L-20.2 -44.1L-21 -43.4L-21.5 -42.5L-21.9 -39.9L-22.3 -38.9L-24.6 -36L-25.7 -34.3L-27.8 -32.5L-30 -31.1L-33.8 -29.9L-35.8 -28.2L-37.9 -27L-38.7 -25.8L-39 -24.5L-38.7 -23.1L-37.9 -21.7L-37.6 -20.8L-37.6 -19.3L-37.8 -18.2L-41.3 -12.5L-41.9 -11.1L-43.8 -8.2L-47.2 -4.7L-49.6 -3.2L-50.4 -3.2L-50.2 -11L-49.8 -21.7L-49.1 -32.4L-48.1 -43L-46.8 -53.5L-36.8 -52.3L-27.2 -51.5L-17.1 -50.8L-7.5 -50.5L-7.5 -56.9L-17.4 -57.2L-26.7 -57.8L-36.1 -58.7L-45.8 -59.9L-44.2 -70.1L-42.2 -80L-39.9 -90.4L-37.5 -100.3L-34.7 -110.6L-31.7 -120.2L-28.4 -130.4L-24.9 -140L-23.4 -138.7L-21.7 -138.3L-19.5 -138.6L-18.4 -139L-17.4 -139.6L-15.7 -141.2L-14.4 -141.7L-12.7 -141.6L-11.1 -140.7L-9.5 -140.1L-8.5 -140L-7.5 -140.2L-7.5 -155.3L-9.5 -153.7L-11.2 -151.8L-15.5 -152.8L-19.6 -154.2L-21.5 -149.6L-24.7 -150.8L-25.9 -152.4L-26.1 -153.3L-24.8 -156.4L-28.2 -158.2L-29.7 -160.2L-31.7 -162L-34.9 -163.7L-37 -164.5L-39.8 -167.1L-41.8 -165.2L-46.1 -165.6L-49.9 -165.2L-43.6 -171.3L-46.1 -174.5L-48.2 -177.8L-50.2 -181.3L-51.9 -185L-53.4 -188.9L-54.5 -192.6L-55.4 -196.4L-56 -200.5L-64.8 -199.6L-73.6 -198.4L-82 -196.8L-90.7 -194.8L-98.8 -192.6L-107.3 -189.9L-115.7 -186.7L-123.9 -183.3L-131.6 -179.6L-139.5 -175.4L-147.1 -170.9L-154.6 -166L-161.5 -161.1L-168.5 -155.6L-175.3 -149.9L-181.8 -143.8L-186.8 -138.7L-192 -133.1L-196.9 -127.4L-201.4 -121.6L-192.1 -115.1L-181.9 -108.5L-172.2 -102.6L-162.7 -97.4L-164.8 -97.5L-167.2 -97.2L-168.9 -96.8L-171.3 -95.7L-179.3 -100.4L-188.3 -105.9L-196.3 -111.2L-204.7 -117.1L-212.1 -106L-218.8 -94.4L-224.5 -82.9L-229.6 -70.5L-233.7 -58.3L-237.2 -45.4L-239.8 -32.3L-241.5 -19.1L-242.1 -11.1L-242.4 -2.8L-136.5 -2.8L-133.9 -1.6L-134.3 0.5L-134.3 2.8L-242.4 2.8L-242.1 10.7L-241.6 18.2L-240.7 25.7L-239.6 33.2L-238.1 41.1L-236.5 48.4L-234.5 55.7L-232.3 63L-229.8 70.1L-227 77.1L-223.9 84.1L-220.7 90.9L-217.1 97.6L-213.3 104.1L-209.3 110.5L-204.7 117.1L-194 109.6L-182.7 102.4L-170.7 95.4L-159.3 89.2L-147.3 83.4L-135 78L-122.4 72.9L-109.1 68.3L-107.1 70.4L-104.4 72.4L-102.1 75.3L-101.2 77.6L-100 79.7L-98.6 81.4L-97.1 82.9L-91.9 95.1L-85.8 107.3L-79 119.2L-71.6 130.6L-64.7 140L-56.9 149.5L-48.5 158.6L-39.8 167.1L-36.3 163.9L-32.7 161.1L-28.8 158.6L-24.8 156.4L-29.5 144.8L-33.8 132.9L-37.6 121.5L-41.3 109.3L-44.5 97.1L-47.4 84.8L-49.8 72.3L-51.8 60.3L-59.2 61.5L-58.3 58.7L-57.9 55.6L-53.2 54.9L-51.1 56L-49.5 56.5L-47.3 56.9L-44.7 56.9L-42.1 56.4L-39.6 55.4L-37.4 53.9L-36.1 52.7L-21.8 51.5L-7.5 50.9ZM-56 200.5L-54.8 193.7L-53.7 190L-51.1 183.3L-47.7 176.9L-43.6 171.3L-54 161L-63.8 150L-72.9 138.4L-81.2 126.3L-88.8 113.7L-95.5 100.6L-101.4 87.1L-106.5 73.3L-118.7 77.5L-131 82.4L-143.1 87.6L-155.7 93.7L-166.9 99.7L-178.6 106.5L-189.8 113.5L-201.4 121.6L-194.6 130.1L-187.1 138.4L-179.3 146.2L-170.9 153.6L-162.2 160.6L-153.1 167L-143.7 173L-134 178.4L-122.7 183.8L-111.5 188.3L-99.7 192.3L-88.1 195.5L-80.2 197.2L-72.3 198.6L-64.3 199.7ZM-7.5 -198.1L-19.7 -199.8L-29.9 -200.7L-40.2 -201L-50.4 -200.8L-49.7 -196.8L-48.7 -192.7L-47.4 -188.8L-45.8 -185.1L-43.9 -181.6L-41.7 -178L-39.2 -174.8L-36.3 -171.5L-33.4 -168.8L-30.1 -166.2L-26.7 -163.9L-23.2 -161.9L-19.5 -160.2L-15.5 -158.7L-11.5 -157.6L-7.5 -156.8ZM50.4 200.8L49.2 194.4L48 190.4L46.6 186.9L44.9 183.3L42.9 179.9L40.6 176.5L38.2 173.6L35.4 170.7L32.5 168L29.4 165.7L26.2 163.6L22.7 161.6L19 160L15.3 158.6L11.5 157.6L7.5 156.8L7.5 198.1L15.7 199.4L24.1 200.3L32.6 200.8L41.1 201ZM-7.5 156.8L-13.1 158L-16.9 159.2L-20.6 160.6L-24.2 162.4L-27.7 164.5L-30.9 166.7L-34.1 169.4L-36.9 172.2L-39.6 175.2L-41.9 178.3L-44.1 181.9L-45.9 185.4L-47.5 189.1L-48.8 193L-49.7 196.8L-50.4 200.8L-39.8 201L-29 200.6L-18.3 199.7L-7.5 198.1ZM-15.5 152.8L-11.5 151.9L-7.5 151.2L-7.5 56.5L-17.4 56.8L-26.8 57.4L-36.8 58.4L-46.3 59.5L-43.5 76L-39.9 92.3L-35.6 109L-30.6 124.9L-25.5 139.5L-19.6 154.2ZM7.5 151.2L14.6 152.6L19.6 154.2L21.8 148.9L26.1 137.8L29.9 127.1L33.4 116.4L36.7 105L39.5 94L42.1 82.4L44.4 70.7L46.3 59.5L36.8 58.4L26.8 57.4L17.4 56.8L7.5 56.5ZM-73.5 217.5L-88.1 217.8L-98.3 217.5L-108.5 216.7L-118.6 215.4L-128.7 213.7L-138.7 211.4L-149.1 208.6L-158.8 205.4L-168.4 201.8L-177.8 197.7L-187 193.2L-195.9 188.2L-204.6 182.9L-213.1 177.1L-221.7 170.6L-229.6 164.1L-237.1 157.2L-244.3 149.9L-251.2 142.3L-257.7 134.4L-264.1 125.8L-269.9 117.3L-275.2 108.6L-280 99.6L-284.5 90.4L-288.5 81L-292.1 71.4L-295.2 61.6L-297.9 51.7L-300.1 41.8L-301.8 31.7L-303.1 21.5L-303.8 11.3L-304.1 1.1L-303.9 -9.2L-303.3 -19.4L-302.1 -29.5L-300.5 -39.6L-298.4 -49.7L-295.8 -59.6L-292.8 -69.3L-289.3 -79L-285.4 -88.4L-281.3 -97.2L-276.5 -106.2L-271.3 -115L-265.7 -123.6L-259.7 -131.9L-251.2 -142.3L-242.5 -151.9L-232.8 -161.2L-222.5 -170L-212.2 -177.8L-201 -185.2L-189.3 -191.9L-177.3 -197.9L-164.9 -203.2L-152.7 -207.5L-139.8 -211.2L-126.6 -214.1L-113.3 -216.2L-99.9 -217.4L-86.4 -217.8L-73.5 -217.5L-85.4 -218.5L-97.1 -218.9L-108.8 -218.7L-120.5 -217.9L-131 -216.6L-141.5 -214.8L-151.8 -212.5L-162.6 -209.5L-172.6 -206.2L-183 -202.2L-192.6 -197.9L-202.6 -192.9L-211.7 -187.7L-220.7 -182.1L-229.3 -176.1L-238 -169.2L-246 -162.4L-254.1 -154.7L-261.3 -147.1L-268.5 -138.7L-275 -130.5L-281.1 -121.9L-286.7 -113L-292.2 -103.4L-296.9 -94L-301.4 -83.9L-305.2 -74.1L-308.7 -63.7L-311.5 -53.6L-313.9 -42.8L-315.7 -32.5L-317.1 -21.5L-317.9 -11L-318.2 -0L-317.9 11L-317.1 21.5L-315.7 32.5L-313.9 42.8L-311.5 53.6L-308.7 63.7L-305.2 74.1L-301.4 83.9L-296.9 94L-292.2 103.4L-286.7 113L-281.1 121.9L-274.7 130.9L-268.2 139.2L-260.9 147.5L-253.7 155.1L-246 162.4L-238 169.2L-229.3 176.1L-220.7 182.1L-211.3 188L-202.1 193.2L-192.1 198.2L-182.5 202.4L-172.6 206.2L-162.6 209.5L-151.3 212.6L-140.4 215L-129.4 216.8L-118.3 218.1L-107.1 218.8L-96 218.9L-84.8 218.5ZM-37.3 -207.8L-51.9 -209L-62.2 -209.3L-72.4 -209L-82.7 -208.2L-92.8 -206.9L-102.9 -205.1L-113 -202.8L-122.8 -200.1L-132.6 -196.8L-142.2 -193.1L-151.5 -188.9L-160.7 -184.3L-169.6 -179.2L-178.3 -173.7L-186.6 -167.7L-194.7 -161.4L-202.5 -154.7L-209.9 -147.6L-217 -140.1L-223.6 -132.3L-229.9 -124.2L-235.8 -115.8L-241.3 -107.1L-246.3 -98.2L-250.9 -89L-255.1 -79.6L-258.7 -70L-261.9 -60.3L-264.6 -50.4L-266.9 -40.3L-268.6 -30.2L-269.8 -20L-270.6 -9.8L-270.8 0.5L-270.5 10.8L-269.7 21L-268.5 31.2L-266.7 41.3L-264.4 51.3L-261.7 61.2L-258.4 70.9L-254.7 80.5L-250.5 89.9L-245.9 99L-240.8 108L-235.3 116.6L-229.4 125L-223 133.1L-216.3 140.8L-209.2 148.3L-201.8 155.3L-194 162L-185.9 168.3L-177.5 174.2L-168.8 179.7L-159.8 184.7L-150.6 189.3L-141.3 193.5L-131.7 197.2L-121.9 200.4L-112 203.1L-102 205.3L-91.9 207L-81.7 208.3L-70.9 209L-59.7 209.2L-48.5 208.8L-37.3 207.8L-49.9 207.9L-62.3 207.1L-74.7 205.6L-87 203.4L-99.2 200.4L-111.2 196.7L-122.9 192.3L-134.3 187.2L-145.4 181.4L-156.1 174.9L-166.5 167.8L-176.3 160.1L-185.8 151.8L-194.6 143L-203 133.6L-210.8 123.8L-216.4 115.8L-221.4 107.9L-226.2 99.5L-230.5 91.2L-234.6 82.3L-238.1 73.7L-241.3 64.5L-244 55.6L-246.4 46.1L-248.3 37L-249.8 27.4L-250.8 18.1L-251.4 8.4L-251.6 -0.9L-251.3 -10.2L-250.6 -20L-249.5 -29.2L-247.9 -38.8L-245.9 -48.4L-243.4 -57.8L-240.6 -66.7L-237.2 -75.9L-233.5 -84.9L-229.3 -93.7L-224.9 -101.9L-219.9 -110.3L-214.5 -118.5L-208.8 -126.4L-203 -133.6L-196.5 -140.9L-189.8 -148L-182.7 -154.6L-175.6 -160.7L-168 -166.7L-160.4 -172.1L-152.2 -177.4L-144.2 -182L-135.5 -186.5L-126.7 -190.6L-117.7 -194.3L-108.1 -197.7L-98.3 -200.6L-88.4 -203.1L-77.9 -205.1L-67.9 -206.5L-57.7 -207.5L-47.5 -207.9ZM37.3 -207.8L49.4 -207.9L59.1 -207.4L68.8 -206.4L78.4 -205L88 -203.2L97.4 -200.9L106.8 -198.1L115.5 -195.1L124.6 -191.6L133.5 -187.6L142.1 -183.2L150.2 -178.6L158.5 -173.4L166.5 -167.8L174.2 -161.9L181.3 -155.9L188.4 -149.3L195.3 -142.3L201.8 -135L207.7 -127.8L213.5 -120L218.9 -111.9L224 -103.5L228.4 -95.4L232.7 -86.6L236.6 -77.6L240 -68.5L242.8 -59.6L245.4 -50.2L247.6 -40.7L249.2 -31.1L250.4 -21.8L251.2 -12.1L251.6 -2.8L251.5 6.5L250.9 16.3L250 25.5L248.6 35.2L246.8 44.3L244.5 53.8L241.9 62.7L238.7 72L235.3 80.6L231.3 89.5L227.1 97.8L222.3 106.3L217.4 114.2L211.9 122.3L204.2 132.2L195.9 141.6L187.1 150.5L177.4 159.2L167.6 167L157.3 174.1L146.6 180.7L135.1 186.8L123.7 191.9L112 196.4L100.1 200.1L87.5 203.3L75.2 205.5L62.3 207.1L49.9 207.9L37.3 207.8L49 208.9L60.7 209.3L71.9 209L83.6 208.1L93.8 206.8L103.9 204.9L113.9 202.6L123.8 199.8L133.5 196.5L143.1 192.7L152.4 188.5L161.5 183.8L170.4 178.7L179.1 173.1L187.4 167.2L195.5 160.8L203.2 154L210.6 146.9L217.6 139.4L224.3 131.6L230.5 123.4L236.4 115L241.8 106.3L246.8 97.3L251.3 88.1L255.4 78.7L259.1 69.1L262.2 59.3L264.9 49.4L267.1 39.4L268.7 29.2L269.9 19L270.6 8.8L270.8 -1.5L270.5 -11.7L269.6 -22L268.3 -32.1L266.5 -42.2L264.2 -52.2L261.4 -62.1L258.1 -71.9L254.3 -81.4L250.1 -90.8L245.4 -99.9L240.3 -108.8L234.7 -117.4L228.8 -125.8L222.4 -133.8L215.6 -141.6L208.5 -149L201 -156L193.2 -162.6L185.1 -168.9L176.6 -174.8L167.9 -180.2L159 -185.2L149.8 -189.7L140.3 -193.8L130.3 -197.6L120.5 -200.8L110.6 -203.4L100.5 -205.6L90.4 -207.3L79.7 -208.5L69 -209.1L58.7 -209.2L48 -208.8ZM73.5 217.5L87 218.6L97.6 218.9L108.3 218.7L119.4 218L129.9 216.7L140.4 215L150.7 212.7L161.5 209.8L171.5 206.6L181.4 202.9L191.1 198.6L201.1 193.7L210.3 188.6L219.7 182.7L228.4 176.7L237.2 169.9L245.2 163.1L252.9 155.9L260.2 148.3L267.5 140L274 131.8L280.5 122.8L286.1 114L291.7 104.4L296.5 95L301 85L304.8 75.2L308.4 64.7L311.2 54.6L313.7 43.9L315.6 33.5L317 22.6L317.8 12.1L318.2 1.1L317.9 -9.9L317.2 -20.4L315.9 -31.4L314.2 -41.7L311.8 -52.5L309 -62.6L305.6 -73.1L301.8 -82.9L297.4 -93L292.7 -102.4L287.3 -112.1L281.7 -120.9L275.7 -129.6L269.2 -137.9L262.1 -146.3L254.8 -154L246.8 -161.6L238.9 -168.5L230.2 -175.4L221.6 -181.5L212.7 -187.2L203.5 -192.4L193.6 -197.5L184 -201.8L173.6 -205.8L163.6 -209.2L152.9 -212.2L142.6 -214.6L132.1 -216.4L121.6 -217.8L109.4 -218.7L97.6 -218.9L85.4 -218.5L73.5 -217.5L86.4 -217.8L99.9 -217.4L113.3 -216.2L126.6 -214.1L139.8 -211.2L152.7 -207.5L165.4 -203L177.8 -197.7L189.8 -191.7L201.5 -184.9L212.7 -177.4L223.4 -169.3L233.6 -160.5L243.2 -151.1L252.3 -141.1L260.3 -131L266.3 -122.7L271.9 -114.1L277 -105.3L281.7 -96.2L286 -86.9L289.9 -77.4L293.3 -67.8L296.3 -58L298.8 -48.1L300.8 -38L302.3 -27.9L303.4 -17.8L304 -7.5L304.1 2.7L303.8 12.9L303 22.6L301.7 32.7L299.8 43.3L297.5 53.3L294.8 63.2L291.6 72.9L287.9 82.5L283.8 91.8L279.3 101L274.3 110L269 118.7L263.2 127.1L256.7 135.7L250.1 143.6L243.2 151.1L235.9 158.3L228.3 165.2L220.4 171.6L212.2 177.8L203.7 183.5L195 188.8L186 193.7L176.8 198.1L167.4 202.2L157.8 205.8L148.1 208.9L138.2 211.6L128.2 213.8L118.1 215.5L106.9 216.9L95.6 217.6L84.3 217.8ZM-94.8 -63.5L-84.6 -60.8L-74 -58.3L-63.6 -56.2L-53.1 -54.4L-54.7 -41.3L-55.8 -28.7L-56.5 -16L-56.8 -3.2L-112.2 -3.2L-112 -11.3L-111.5 -18.7L-110.8 -26.2L-109.8 -33.7L-108.5 -41.1L-107.1 -48.4L-105.3 -55.7L-103.4 -63L-102.6 -65.8ZM-122.6 -4.3L-122.2 -7.1L-122.6 -8.5L-123.3 -9.3L-124.7 -10.4L-126.3 -11.1L-127.8 -11.1L-129.7 -10.8L-131.1 -11.2L-132.4 -12.3L-133.4 -14.3L-134.1 -15.3L-135.2 -16.1L-136.3 -16.4L-140.1 -16.5L-142.3 -16.3L-144.3 -15.5L-146.3 -15.2L-148.7 -14.2L-151.8 -13.5L-153.1 -13.6L-156.7 -14.7L-158.1 -14.8L-162.3 -14.8L-167.3 -13.3L-169.2 -13.4L-172.8 -15.5L-175.9 -18.8L-177.6 -19.9L-180.2 -22.4L-182.1 -23.6L-183.9 -25.8L-184.4 -27.1L-184.6 -29.8L-185.9 -32.4L-187.3 -33.9L-189.5 -36.8L-190.5 -38.8L-192.5 -41.2L-193.1 -42.3L-193.2 -44L-192.5 -47.6L-192.7 -49.4L-192.7 -50.4L-191.9 -52L-190 -53.9L-188.8 -56.6L-187 -59L-186.4 -60.2L-185.8 -63.4L-185.9 -65.4L-185.2 -67.8L-185.3 -68.9L-185.8 -70.3L-185.8 -71.4L-185.5 -72.4L-184.8 -73.7L-183.5 -74.9L-181.8 -75.9L-179 -78.9L-175.2 -80.6L-173.6 -82.5L-171.6 -84.3L-168.5 -85.2L-166.4 -86.9L-165.4 -87.4L-164.3 -87.5L-162.6 -87.2L-161.2 -87.2L-159.1 -87.8L-157.7 -88L-145.6 -82.1L-133.3 -76.8L-120.8 -71.9L-108.7 -67.7L-110.9 -60L-112.9 -51.8L-114.6 -43.6L-115.9 -36L-116.9 -28.3L-117.8 -20L-118.4 -11.6L-118.6 -3.2L-123.1 -3.2ZM-87.1 -71.1L-85.5 -71.1L-84.1 -70.6L-83.3 -70L-81.7 -68.3L-80.1 -67.5L-78.7 -66.4L-76.7 -65.5L-90.3 -68.9L-88.4 -70.6ZM-97.5 -71.9L-96.7 -70.7L-100.6 -71.9L-99.6 -74.9L-98.2 -73.4ZM-51.9 -154.4L-46.8 -155.6L-43.6 -155.4L-41.8 -155L-39.6 -154.9L-37.5 -153.8L-36.8 -153L-36.1 -151.8L-35.5 -149.2L-34.4 -147L-33.1 -145.5L-31.7 -142.8L-31 -141.9L-34.6 -131.9L-37.8 -122.2L-40.8 -112.4L-43.7 -101.9L-46.2 -91.9L-48.5 -81.3L-50.5 -71.2L-52.2 -60.8L-64.1 -62.8L-63.1 -63.4L-62.3 -64.2L-60.9 -66.4L-60.1 -67.9L-60 -69.7L-60.4 -70.7L-61 -71.5L-62.1 -72.3L-64 -72.8L-66 -73.9L-68.6 -74.2L-69.6 -74.6L-72.2 -76.4L-72.8 -77.3L-73.6 -79L-74.9 -80.2L-76.7 -80.6L-78.5 -80.1L-79.6 -80.1L-81.2 -80.7L-82 -81.4L-82.5 -82.3L-83.1 -85.8L-83.8 -87.1L-84.6 -87.8L-85.6 -88.2L-88.3 -88.2L-89.8 -88.8L-90.8 -89.8L-92.4 -93L-87.7 -102.9L-82.5 -112.5L-76.9 -121.9L-70.8 -131L-62.2 -142.4L-57.4 -148.2L-52.5 -153.8ZM-66 -85.2L-64.7 -84.5L-63.4 -84.4L-59.9 -85.2L-58.5 -86.2L-57.8 -87.4L-57.7 -89.2L-58.6 -91.6L-59.5 -92.7L-60.7 -93.4L-62.2 -93.6L-64.5 -92.7L-65.6 -91.9L-67 -89.7L-67.4 -88.3L-67.1 -86.6ZM-150.2 -95.2L-148.9 -96.4L-147 -97.2L-143.8 -97.1L-141.5 -97.5L-139.6 -98.7L-137.5 -100.5L-136.9 -101.8L-136.8 -103.5L-137.5 -105.1L-139.2 -106.7L-139.9 -107.9L-140.1 -109.3L-139.6 -112.6L-138.7 -114.1L-136.7 -115.4L-134.3 -117.7L-132 -121.7L-130.8 -122.9L-129.1 -123.4L-127.3 -123L-123.9 -120.4L-122 -118.4L-120.5 -117.6L-118.9 -116.4L-117.9 -116L-116.8 -116L-115.5 -116.4L-114.6 -117L-113 -118.9L-112.1 -121.1L-111.9 -124.4L-112 -125.5L-113.1 -128.5L-113.1 -129.8L-112.6 -131.1L-111.3 -132.8L-110.7 -135.5L-108.8 -137.8L-108.4 -139.6L-108.6 -140.6L-109 -141.6L-111 -143.3L-111.6 -144.2L-111.9 -145.2L-111.9 -146.2L-111.3 -147.9L-110.1 -149.4L-109.2 -150.1L-107.5 -150.7L-105.4 -150.4L-103.9 -150.5L-101.3 -149.7L-100.3 -149.6L-98.1 -150.3L-97.1 -150.4L-95.7 -150.1L-94.8 -149.6L-94 -148.5L-93.5 -146.8L-93.7 -145.8L-94.2 -144.6L-94.5 -143.3L-95.4 -141.2L-95.5 -138.4L-96.3 -135.8L-96.2 -134.7L-95.3 -132.1L-94.5 -130.9L-93.3 -130.2L-92.2 -130.1L-89.6 -130L-87.4 -129.4L-85.7 -129.2L-84.4 -129.6L-83.2 -130.4L-82.6 -131.2L-81.8 -133.2L-79.5 -136L-79.1 -137.7L-79.7 -140.8L-79.4 -142.5L-78.6 -144L-77.4 -145.4L-76.2 -147.2L-74.9 -148.7L-74 -149.4L-72.7 -149.9L-69.9 -150L-68.3 -149.6L-66.4 -149.5L-64.4 -149.9L-69 -144.2L-73.6 -138.1L-81.9 -125.9L-89.5 -113.3L-96.1 -100.2L-96.7 -103.7L-97.2 -104.6L-98.2 -105.5L-99.2 -105.9L-100.5 -106.1L-102.4 -105.9L-103.4 -106L-104.4 -106.3L-106.2 -107.5L-107.6 -107.7L-109 -107.4L-110.5 -106.4L-111.4 -106L-113.5 -105.7L-115.4 -105.8L-118.5 -104.9L-119.6 -104L-120.8 -101.6L-122.5 -99.7L-122.9 -98.7L-122.9 -97.3L-122.4 -96L-121.5 -95L-119.1 -94L-115.4 -93L-112.6 -91.4L-110.7 -91.2L-109.1 -90.6L-107.2 -89.4L-104.8 -88.7L-103.6 -87.5L-103.1 -85.8L-103.3 -83.9L-103.7 -83L-104.8 -81.3L-105 -80.2L-104.9 -79.1L-106.7 -73.8L-118.6 -77.9L-130 -82.4L-142 -87.5L-152.9 -92.7L-152 -94ZM17.5 -161.6L18.3 -163.3L19.1 -164L20 -164.5L24.6 -164.8L25.8 -164.6L26.5 -164.2L20.7 -161.1L14.4 -158.8L16.2 -159.8ZM145 92.8L143.8 93.6L141.9 94.1L141 94.7L138.5 96.7L136.9 98.4L134.7 99.7L132.5 102.2L131.3 102.9L129.6 103.1L127.7 102.5L126.6 102.4L124.1 103L122 103.7L120.9 103.7L119.9 103.3L118.8 102.4L117.8 100.7L115.7 98L113.9 96.6L112.6 95L112 92.9L112.3 89.9L111.8 88.3L109.8 86L107.2 83.9L106.4 82.8L106.1 81.8L106 79.8L105.3 78.1L106.7 73.8L116.8 77.3L127.3 81.3L137.3 85.4L147.7 90.2ZM96.7 71.5L92.8 71.6L89.7 71.1L87 71.7L85.2 72.7L84.1 73L82.1 72.7L80.5 71.9L79.4 71.7L78.1 71.8L74.4 72.8L73.3 72.8L72.1 72.4L71 71.6L70.3 70.4L70.1 69L70.3 67.9L71.3 65.7L71.4 64.3L86.1 67.8L100.6 71.9L100.4 72.5L98.5 71.8ZM120.4 29.7L120.9 30.7L121.1 31.8L121 32.8L120.4 34.1L120.2 35.2L120.4 36.2L120.8 37.2L121.4 38L123.8 39.9L124.8 41L127.8 42.9L128.8 43.2L129.9 43.2L130.9 42.9L131.7 42.3L132.6 41.2L133.5 39.1L134.3 36.8L135.2 35.8L136.5 35.2L138.2 35.2L139.5 35.8L141.3 37.6L142.5 39.4L142.9 40.8L142.9 43.9L143.5 45.8L143.6 47.6L143.4 49L143.7 50.6L144.4 51.9L145.7 53.1L146.7 54.6L147.9 55.8L148.5 56.7L149.6 61.5L151.3 64.3L151.5 65.3L151.4 66.7L151.6 67.7L152.9 69.8L154.3 74L154.3 75.9L152.9 80.2L152.6 83.1L152.2 84.2L151.6 85L140.8 80L130.6 75.7L119.9 71.6L108.7 67.7L111.4 58L113.8 47.7L115.6 38.1L117 27.9L119.3 28.8ZM71.4 45.9L71.9 45.1L72.7 44.4L75.1 43.5L77.1 42.3L79.8 42.2L82.6 41.6L85 41.6L86.5 41.1L87.3 40.5L88.8 38.7L89.7 36.8L90.4 35.8L91.5 35.1L93.8 34.2L98 30.8L99.1 30.5L100.2 30.5L101.2 30.8L103.1 31.8L104.2 32L105.2 31.8L106.7 30.9L108.6 28.6L110.6 27.5L109.2 37L107.3 47.1L105.2 56.4L102.6 65.8L87 61.4L70.7 57.6L70.4 56.4L70.3 55L69.8 53.5L69.7 52.5L70.3 50.2L70.4 48.5ZM122.7 7.5L123.3 6.3L124.1 5.5L126.3 4.3L128 4L129 4.2L132 5.6L134.6 6.2L138.9 8.1L141.7 9L145 10.6L146.9 12.1L147.6 12.8L148.4 14.2L149.4 15.3L149.9 16.2L150.2 17.7L149.8 19L149 20.2L147.8 20.9L146.4 21.1L144.5 20.7L143 20.8L141.5 21.7L140.4 23.3L139.1 24.3L137.7 24.6L136.3 24.4L134.5 23.3L132.6 21.2L130.7 20.2L129.9 19.5L129.1 17.8L128.6 15.4L127.5 13.5L126.6 12.6L124.1 11.5L123.1 10.5L122.6 8.9ZM92.6 4.7L92.4 7.3L91.8 8.6L90.8 9.5L89.4 9.9L88 9.8L87 9.4L86.2 8.7L85.1 7.1L84.3 6.3L83.3 5.9L82.3 5.7L80.5 6.1L79 7.3L77.1 8.2L74.4 9.1L72.9 9.2L71.2 8.5L69.7 6.8L68.4 5.7L67.8 4.9L67.2 3.2L93.3 3.2ZM69.4 -4.5L70.6 -5.4L72.4 -6L73.3 -6.6L75.3 -8.9L77.9 -10.6L78.9 -11L79.9 -11.1L81.6 -10.6L82.9 -9.3L83.3 -8L83.4 -5.4L83.8 -4.1L84.4 -3.2L66.7 -3.2L67.7 -3.8ZM43.3 -9.6L45.8 -12.8L47 -13.5L48.8 -13.8L50.2 -13.3L50.4 -3.2L45.8 -3.2L44.3 -4.6L43.1 -6.5L42.8 -7.9ZM68.9 -39.3L69 -38.3L68.2 -37.1L68.1 -36.2L67 -34.8L66 -34L65.2 -33.7L64.6 -33.6L63.4 -33.9L63.1 -33.2L63.1 -31.5L64.3 -29.2L65.4 -25.3L65.4 -23.7L64.8 -22.4L63.4 -21L61.8 -20L59.9 -18.5L58.2 -18.1L56.5 -18.6L56.4 -18.7L55 -38.3L53.1 -54.4L68.8 -57.2L84 -60.6L83.5 -59.5L82.3 -59L81.3 -58.2L79.7 -56.8L78.9 -55.6L77.3 -51.2L77.2 -47.8L76.8 -47.3L75.4 -46.2L71.1 -44.3L68.4 -42.8L67.7 -42L67.2 -41.2L68.3 -40.5ZM81.6 -49.7L82.8 -53.5L84.2 -54.9L84.8 -55.3L85.7 -55.3L87.1 -54.8L87.8 -54.2L88.2 -53L87.8 -50.8L87.8 -48.7L87.1 -47.1L87.1 -45.6L86.4 -44.6L85.2 -44.3L84.4 -44.4L83.8 -44.8L81.8 -47.4ZM34.5 -160.4L36 -161.3L37.1 -163L37.9 -163.8L40 -164.8L41.7 -164.9L50.6 -155.8L55.7 -150.3L60.9 -144L65.6 -138.1L70.4 -131.5L74.7 -125.3L79.1 -118.4L82.9 -111.9L86.8 -104.7L90.4 -97.3L89.6 -95.4L89.6 -92.7L88.5 -89.7L88.6 -88.3L89.3 -86.3L89.2 -84.9L88.5 -83.7L87.1 -82.6L85.8 -82.3L83.6 -82.4L82.6 -82.1L81.7 -81.5L80.3 -79.4L78.4 -77.5L77.5 -75.9L77.3 -74.9L77.3 -73.9L77.6 -72.9L79.5 -70.1L80.4 -69.1L82.1 -68L82.9 -66.9L67.5 -63.5L52.2 -60.8L50.1 -73L47.6 -85.4L44.9 -97.2L41.6 -109.5L38 -121.6L34.2 -133.1L29.8 -145L25.3 -156.2L31.1 -159.5L32.3 -159.6ZM101.9 -169.6L102.8 -170.2L103.8 -170.5L104.8 -170.4L106.5 -170L107.5 -169.6L109 -168.5L110.6 -167.8L111.6 -166.8L112.6 -164.4L113.8 -162.9L114.3 -162L114.5 -161L114.4 -158.3L114.7 -157.4L115.8 -155.8L116.1 -154.8L116.2 -153.1L116 -152.1L115.5 -151.1L114.5 -150.2L112.9 -149.6L111.8 -149.7L110.9 -150.1L105.6 -153.5L104 -155.1L102.7 -156.8L102 -158.6L101.1 -160.3L100.9 -161.3L101.2 -164L100.7 -167.2L101.1 -168.5Z"]}, HALF = {"zh":[[4840,"M236 345H446V180Q446 128 444 91Q519 116 550 128Q580 139 580 148Q580 158 539 174V345H763L789 296Q795 285 802 285Q812 285 863 314Q914 344 914 355Q914 366 864 389V625Q864 640 865 653L867 674Q867 681 857 687Q847 693 819 700Q791 708 778 708Q772 708 772 698V645H539V870Q539 903 541 940L542 974Q542 982 535 987Q528 992 492 1004Q455 1015 449 1015Q443 1015 443 999L445 960Q446 920 446 870V645H216V688Q216 695 208 701Q200 707 166 718Q133 729 126 729Q118 729 119 719Q124 685 124 644V372Q124 330 121 287Q193 315 236 345ZM446 374H216V616H446ZM772 616V374H539V616ZM1553 344Q1526 401 1504 441Q1558 488 1584 517Q1610 546 1618 564Q1625 583 1625 607Q1625 631 1601 661Q1577 691 1558 691Q1540 691 1539 644Q1536 559 1492 461Q1442 540 1334 651L1319 641Q1488 401 1541 93Q1643 143 1653 149Q1663 155 1663 163Q1663 171 1646 176Q1616 185 1602 222Q1589 258 1566 313H1714L1737 272Q1746 257 1758 257Q1769 257 1788 274L1829 309Q1851 327 1851 337Q1851 344 1834 348Q1818 353 1810 368Q1801 384 1797 408Q1752 661 1639 780Q1526 899 1313 995L1306 978Q1520 852 1604 720Q1689 589 1719 344ZM1996 394Q2094 433 2146 464Q2197 494 2214 518Q2232 543 2232 576Q2232 608 2218 638Q2203 669 2190 669Q2177 669 2170 660Q2162 651 2147 617Q2106 527 1996 435V858Q1996 900 1998 938Q1999 975 1999 978Q1999 987 1988 996Q1977 1004 1948 1014Q1919 1025 1911 1025Q1903 1025 1903 1012L1905 956Q1906 924 1906 882V186Q1906 136 1904 97Q1947 106 1990 122Q2033 137 2033 146Q2033 155 1996 166ZM2801 163H3357L3395 112Q3405 99 3413 99Q3421 99 3464 137Q3508 175 3508 184Q3508 192 3483 192H2785Q2782 510 2768 644Q2753 778 2713 867Q2673 956 2591 1043L2580 1034Q2657 923 2678 768Q2698 612 2698 248Q2698 174 2697 112Q2747 134 2801 163ZM3226 310Q3156 326 3087 331V317Q3200 283 3336 200Q3366 219 3390 242Q3413 264 3413 270Q3413 275 3410 276Q3406 277 3382 277Q3357 277 3295 293V410H3365L3399 362Q3408 349 3415 349Q3422 349 3460 384Q3497 419 3497 429Q3497 439 3476 439H3327Q3373 554 3519 620L3517 634Q3500 631 3487 631Q3449 631 3420 660Q3413 667 3409 667Q3400 667 3362 608Q3324 548 3306 439H3295V651Q3295 657 3293 660Q3291 662 3278 668Q3266 674 3250 679Q3234 684 3228 684Q3223 684 3223 671L3225 634Q3226 596 3226 551V504Q3189 584 3063 692L3052 683Q3150 568 3190 439H3156Q3138 439 3119 443L3104 406Q3124 410 3148 410H3226ZM2929 317Q2871 330 2812 339L2809 326Q2926 286 3047 202Q3113 259 3113 271Q3113 277 3100 276Q3088 275 3085 275Q3065 275 3042 284Q3018 292 2997 298V408H3008L3030 377Q3037 368 3044 368Q3050 368 3074 396Q3098 423 3098 428Q3098 434 3080 434H2997V468Q3056 486 3075 500Q3094 515 3094 538Q3094 560 3084 575Q3074 590 3064 590Q3055 590 3050 585Q3046 580 3041 567Q3021 514 2997 488V676Q2997 684 2993 687Q2989 690 2965 700Q2941 710 2934 710Q2926 710 2926 698L2928 661Q2929 623 2929 578V510Q2892 592 2794 690L2785 680Q2860 559 2911 434H2849Q2829 434 2812 438L2797 404Q2816 408 2841 408H2929ZM3203 803H3319L3350 760Q3360 746 3370 746Q3381 746 3412 782Q3443 817 3443 824Q3443 831 3423 831H3203V958H3378L3420 903Q3429 891 3435 891Q3445 891 3486 930Q3528 970 3528 981Q3528 987 3510 987H2756Q2731 987 2715 994L2699 953Q2718 958 2747 958H2902V817Q2902 767 2900 728Q2922 730 2962 742Q3002 753 3002 764Q3002 774 2978 785V958H3124V774Q3124 724 3122 685Q3190 699 3211 706Q3232 714 3232 722Q3232 729 3203 744ZM4124 298H4295L4286 88Q4332 95 4371 106Q4410 118 4418 124Q4427 129 4427 134Q4427 139 4413 146Q4399 154 4394 164Q4388 173 4388 193V298H4563L4592 256Q4598 247 4604 247Q4611 247 4643 268Q4675 289 4690 300Q4704 310 4704 318Q4704 327 4665 350V525L4668 590Q4668 598 4664 602Q4661 606 4645 616Q4629 625 4610 632Q4591 639 4584 639Q4577 639 4577 618V573H4380Q4376 722 4326 815Q4416 864 4532 886Q4647 907 4814 908L4813 932Q4745 943 4718 957Q4692 971 4674 1001Q4667 1012 4658 1012Q4642 1012 4500 967Q4359 922 4284 868Q4175 978 3882 1037L3877 1018Q4113 945 4222 815Q4152 742 4105 645L4125 632Q4185 719 4254 770Q4285 718 4293 573H4107V594Q4107 602 4104 606Q4102 609 4085 618Q4068 628 4049 635Q4030 642 4022 642Q4014 642 4015 629Q4019 589 4019 544V335Q4019 293 4016 250Q4075 271 4124 298ZM4296 332H4107V537H4295Q4297 479 4297 428Q4297 377 4296 332ZM4577 537V332H4387Q4387 445 4382 537Z"],[7400,"M743 389Q728 680 675 800Q622 919 436 1029L426 1013Q570 914 610 800Q649 685 661 389H577Q553 389 539 397L523 356Q544 363 568 363H663Q667 282 667 212Q667 143 665 86Q711 98 738 107Q764 116 772 120Q781 123 781 128Q781 134 764 145Q756 150 754 162Q751 173 750 234Q748 294 744 363H824L845 324Q849 316 856 316Q864 316 894 334Q924 353 936 362Q949 370 949 378Q949 387 913 404Q910 626 904 740Q899 853 892 889Q886 925 866 951Q846 977 806 994Q767 1011 750 1011Q743 1011 740 1006Q738 1002 738 980Q738 958 720 943Q702 928 636 908L640 887Q718 900 752 900Q787 900 798 882Q809 865 819 767Q829 669 829 389ZM186 403H279V327H104Q77 327 62 334L36 295Q57 300 86 300H279V220Q186 230 73 236V217Q255 191 480 101Q533 182 533 190Q533 197 527 197Q521 197 510 194Q500 192 485 192Q470 192 437 198Q404 204 359 210V300H464L500 254Q507 245 512 245Q518 245 554 280Q591 315 591 321Q591 327 575 327H359V403H445L458 383Q462 376 469 376Q476 376 516 394Q555 413 555 421Q555 429 527 441V616Q527 636 528 651L530 677Q530 684 522 689Q514 694 489 702Q464 709 454 709Q448 709 448 698V677H359V766H458L484 734Q491 726 498 726Q506 726 533 754Q560 783 560 789Q560 795 540 795H359V874L554 860V878L273 930Q234 937 175 952Q116 968 100 974Q84 979 80 979Q75 979 73 976Q71 972 64 947Q57 922 49 886Q141 889 279 879V795H150Q123 795 108 802L88 761Q109 766 138 766H279V677H185V692Q185 703 178 708Q171 713 144 722Q118 730 111 730Q104 730 104 721L106 698Q107 675 107 652V461Q107 419 104 376Q146 385 186 403ZM279 429H185V523H279ZM448 523V429H359V523ZM185 552V650H279V552ZM448 650V552H359V650ZM1709 288Q1539 304 1474 314Q1408 324 1394 330Q1379 335 1374 335Q1370 335 1364 320Q1357 305 1347 268Q1405 265 1433 244Q1461 223 1493 185Q1525 147 1557 99Q1655 143 1655 156Q1655 163 1636 163Q1618 163 1600 180Q1544 229 1476 270L1694 267Q1674 242 1637 215L1645 198Q1712 219 1744 234Q1776 248 1787 262Q1798 277 1798 299Q1798 321 1786 340Q1775 359 1762 359Q1749 359 1737 336Q1725 312 1709 288ZM1902 236Q1995 191 2064 123Q2092 147 2112 169Q2132 191 2132 198Q2132 204 2126 204Q2120 204 2114 202Q2109 201 2098 201Q2086 201 2063 212Q1991 245 1902 259V294Q1902 313 1904 320Q1906 328 1912 330Q1918 332 1949 334Q1980 336 2004 336Q2028 336 2062 334Q2097 331 2106 328Q2114 324 2121 302Q2128 280 2135 211H2153Q2157 272 2168 294Q2178 317 2199 327Q2211 332 2211 338Q2211 349 2193 370Q2175 391 2150 396Q2124 401 2024 401Q1923 401 1885 396Q1847 391 1837 370Q1827 350 1827 289V191Q1827 142 1824 101Q1938 123 1938 136Q1938 143 1902 156ZM1491 369H1655L1665 349Q1668 342 1674 342Q1683 342 1721 363Q1759 384 1759 392Q1759 401 1734 410V647Q1734 681 1718 698Q1702 715 1673 725Q1644 735 1636 735Q1628 735 1625 721Q1620 699 1606 686Q1592 674 1551 658L1555 638Q1616 649 1632 649Q1649 649 1653 644Q1657 639 1657 626V578H1493V706Q1493 718 1486 724Q1478 729 1452 736Q1427 743 1418 743Q1410 743 1411 732Q1419 665 1419 621V434Q1419 384 1417 345Q1451 352 1491 369ZM1493 463H1657V397H1493ZM1657 489H1493V552H1657ZM1899 541Q1995 498 2063 436Q2129 500 2129 512Q2129 519 2118 517Q2106 515 2101 515Q2091 515 2040 531Q1988 547 1899 562V608Q1899 627 1902 634Q1904 642 1913 644Q1922 647 1958 650Q1995 653 2021 653Q2102 653 2118 638Q2135 623 2141 512H2159Q2162 561 2168 586Q2174 610 2183 620Q2192 630 2207 637Q2222 644 2222 653Q2222 662 2206 688Q2191 713 2142 717Q2093 721 2006 721Q1919 721 1883 715Q1847 709 1836 688Q1824 666 1824 609V516Q1824 448 1821 404Q1858 411 1887 420Q1916 428 1926 432Q1935 436 1935 442Q1935 448 1899 461ZM1720 723Q1780 743 1809 758Q1838 772 1848 785Q1857 798 1857 821Q1857 844 1842 867Q1828 890 1811 890Q1803 890 1798 884Q1794 879 1784 848Q1774 816 1757 792Q1740 768 1710 738ZM1971 796Q1971 852 1980 884Q1988 916 2015 929Q2027 935 2027 942Q2027 948 2016 967Q2004 986 1982 996Q1961 1007 1933 1010Q1905 1013 1824 1013Q1742 1013 1686 1009Q1629 1005 1602 997Q1575 989 1569 970Q1563 952 1563 899V819Q1563 778 1560 737Q1601 743 1630 750Q1658 758 1662 760Q1667 762 1667 765Q1667 772 1643 785V883Q1643 917 1646 922Q1650 928 1656 930Q1662 933 1722 937Q1782 941 1830 941Q1878 941 1903 932Q1928 924 1936 890Q1945 856 1952 794ZM2027 766Q2113 795 2162 827Q2210 859 2210 900Q2210 940 2196 966Q2181 991 2163 991Q2152 991 2146 982Q2139 973 2130 945Q2107 870 2016 781ZM1469 773Q1476 832 1476 869Q1476 952 1438 976Q1401 1001 1375 1001Q1349 1001 1336 992Q1323 983 1323 970Q1323 957 1351 937Q1404 898 1422 862Q1441 825 1450 773ZM3024 320V257H2940Q2913 257 2898 264L2872 224Q2893 229 2922 229H3024V193Q3024 132 3021 89Q3118 114 3118 126Q3118 133 3087 147V229H3137L3161 195Q3167 186 3176 186Q3184 186 3211 212Q3238 239 3238 248Q3238 257 3223 257H3087V320H3139L3155 297Q3159 291 3164 291Q3173 291 3206 310Q3238 329 3238 337Q3238 345 3213 358V481Q3213 501 3214 516L3216 542Q3216 554 3191 562Q3166 571 3158 571Q3151 571 3151 560V553H3087V626H3179L3201 592Q3207 583 3212 583Q3218 583 3248 612Q3277 640 3277 646Q3277 653 3258 653H3087V727H3312L3321 576H3288Q3261 576 3246 583L3228 542Q3249 547 3278 547H3322L3331 403H3281Q3254 403 3239 410L3221 369Q3242 374 3271 374H3332L3340 237H3298Q3279 237 3262 244L3236 202Q3260 204 3286 204H3326L3349 165Q3354 156 3362 156Q3370 156 3414 182Q3459 208 3459 220Q3459 231 3418 254L3391 727H3401L3433 676Q3443 660 3452 660Q3461 660 3478 678Q3496 696 3518 718Q3540 741 3540 748Q3540 755 3527 755H2644Q2617 755 2602 762L2584 722Q2605 727 2634 727H2714L2685 270Q2682 220 2677 181Q2728 202 2762 221Q2837 165 2879 120Q2911 143 2932 164Q2952 185 2952 190Q2952 198 2942 196Q2933 195 2928 195Q2910 195 2884 207Q2833 232 2761 250L2769 374H2801L2819 345Q2824 338 2830 338Q2837 338 2862 364Q2888 391 2888 396Q2888 402 2874 402H2771L2780 548H2806L2824 519Q2830 510 2834 510Q2844 510 2869 536Q2894 561 2894 568Q2894 576 2881 576H2781L2791 727H3024V653H2914Q2887 653 2872 660L2852 621Q2873 626 2902 626H3024V553H2965V558Q2965 567 2959 573Q2953 579 2934 586Q2916 594 2910 594Q2904 594 2904 586L2905 554Q2906 540 2906 517V369Q2906 327 2903 284Q2949 301 2979 320ZM3024 420V349H2965V420ZM3087 349V420H3151V349ZM3024 526V449H2965V526ZM3087 449V526H3151V449ZM2915 771Q2936 781 2974 801Q3012 821 3018 825Q3023 829 3023 834Q3023 839 3000 839Q2977 839 2948 859Q2877 909 2802 944Q2726 978 2618 1013L2608 996Q2719 939 2787 890Q2855 840 2915 771ZM3124 790Q3272 823 3350 852Q3427 882 3454 911Q3481 940 3481 980Q3481 1019 3456 1019Q3436 1019 3404 989Q3334 923 3280 889Q3227 855 3116 808ZM4052 160H4643L4667 129Q4676 117 4687 117Q4698 117 4732 146Q4765 176 4765 184Q4765 195 4735 204V865Q4735 928 4736 951L4737 993Q4737 1001 4728 1006Q4720 1011 4692 1021Q4664 1031 4657 1031Q4650 1031 4650 1018V962H4047V983Q4047 994 4044 998Q4041 1002 4026 1009Q4011 1016 3987 1022Q3963 1029 3957 1029Q3951 1029 3952 1016Q3956 971 3956 884V252Q3956 169 3953 120Q4015 140 4052 160ZM4650 933V187H4047V933ZM4242 262H4450L4465 238Q4470 231 4478 231Q4487 231 4517 250Q4547 270 4547 278Q4547 285 4525 295V326Q4525 345 4526 360L4528 386Q4528 396 4502 406Q4477 417 4464 417Q4457 417 4457 406V389H4378V452H4520L4544 419Q4554 405 4564 405Q4573 405 4604 433Q4634 461 4634 470Q4634 478 4613 478H4378V542H4495L4511 516Q4515 507 4522 507Q4530 507 4568 529Q4606 551 4606 560Q4606 569 4576 585V769Q4576 801 4577 822L4579 855Q4579 868 4548 879Q4518 890 4510 890Q4503 890 4503 880V851H4181V857Q4181 867 4174 872Q4168 878 4144 887Q4121 896 4114 896Q4106 896 4106 885L4108 789V590Q4108 550 4105 507Q4155 521 4193 542H4304V478H4125Q4100 478 4084 485L4067 447Q4087 452 4116 452H4304V389H4227V399Q4227 414 4200 423Q4173 432 4164 432Q4156 432 4156 423L4158 355V312Q4158 271 4155 229Q4203 242 4242 262ZM4457 364V290H4227V364ZM4503 825V568H4181V825ZM4304 622H4381L4396 605Q4400 601 4406 601Q4413 601 4439 616Q4465 630 4465 640Q4465 649 4442 655V692Q4442 712 4443 727L4445 752Q4445 764 4422 772Q4400 779 4394 779Q4387 779 4387 760H4300Q4300 768 4294 772Q4287 777 4270 782Q4254 787 4248 787Q4243 787 4243 780L4245 712V668Q4245 642 4242 600Q4279 609 4304 622ZM4387 735V646H4300V735ZM5855 460H5933L5972 397Q5982 381 5989 381Q5996 381 6045 426Q6094 471 6094 481Q6094 491 6075 491H5855V879Q5855 912 5856 949L5858 983Q5858 991 5856 994Q5853 996 5830 1006Q5808 1015 5790 1020Q5772 1025 5767 1025Q5762 1025 5762 1009L5764 970Q5765 930 5765 880V491H5643Q5616 491 5601 498L5583 455Q5604 460 5633 460H5765V183Q5765 112 5763 94Q5810 105 5850 120Q5890 136 5890 145Q5890 154 5855 170ZM5308 112Q5381 132 5418 152Q5454 173 5454 203Q5454 222 5436 242Q5417 263 5398 263Q5379 263 5372 233Q5365 203 5351 182Q5337 161 5299 129ZM5488 280 5523 232Q5530 222 5535 222Q5542 222 5577 258Q5612 293 5612 303Q5612 309 5594 309H5236Q5209 309 5194 316L5168 275Q5189 280 5218 280ZM5454 415 5492 369Q5500 359 5505 359Q5513 359 5548 393Q5582 427 5582 434Q5582 440 5565 440H5279Q5252 440 5237 447L5216 410Q5237 415 5266 415ZM5457 545 5488 502Q5497 489 5504 489Q5510 489 5542 522Q5574 556 5574 564Q5574 572 5555 572H5282Q5255 572 5240 579L5216 540Q5237 545 5266 545ZM5331 686H5447L5467 658Q5473 650 5479 650Q5485 650 5512 666L5551 688Q5564 695 5564 704Q5564 712 5537 727V856Q5537 876 5538 892L5540 917Q5540 929 5504 945Q5467 961 5462 961Q5458 961 5458 949V892H5321V968Q5321 977 5316 982Q5312 987 5282 1000Q5252 1014 5247 1014Q5242 1014 5242 1010Q5242 1005 5243 988Q5244 970 5244 934V742Q5244 695 5241 650Q5291 666 5331 686ZM5458 865V713H5321V865ZM6721 238H6589Q6562 238 6547 245L6529 204Q6550 209 6579 209H6721Q6721 153 6719 111Q6821 132 6821 145Q6821 151 6792 165V209H6880L6906 180Q6917 169 6924 169Q6930 169 6959 193Q6988 217 6988 226Q6988 237 6962 245V300H6980L7005 265Q7012 256 7022 256Q7031 256 7060 282Q7088 308 7088 318Q7088 329 7069 329H6962V354L6964 404Q6964 413 6958 418Q6952 423 6933 430Q6914 438 6905 438Q6896 438 6896 415H6792V475H6906L6925 452Q6934 440 6941 440Q6948 440 6976 466Q7003 491 7003 498Q7003 504 6983 504H6792V561H6940L6966 530Q6977 517 6986 517Q6996 517 7028 548Q7060 578 7060 584Q7060 590 7040 590H6533Q6506 590 6491 597L6473 556Q6494 561 6523 561H6721V504H6571Q6544 504 6529 511L6511 470Q6532 475 6561 475H6721V415H6585Q6558 415 6543 422L6525 381Q6546 386 6575 386H6721V329H6501Q6474 329 6459 336L6441 295Q6462 300 6491 300H6721ZM6896 300V238H6792V300ZM6896 386V329H6792V386ZM7229 115Q7343 136 7343 154Q7343 165 7309 181V911Q7309 942 7297 962Q7285 981 7250 998Q7215 1014 7201 1014Q7193 1014 7189 1001Q7178 968 7156 949Q7133 930 7072 907L7076 888Q7172 907 7196 907Q7220 907 7226 899Q7231 891 7231 870V204Q7231 154 7229 115ZM7092 232Q7112 236 7152 252Q7192 267 7192 274Q7192 281 7163 297V656L7165 746Q7165 756 7162 760Q7159 763 7134 774Q7108 784 7096 784Q7091 784 7091 775L7093 737Q7094 692 7094 654V328Q7094 272 7092 232ZM6619 640H6887L6905 610Q6910 601 6920 601Q6931 601 6964 624Q6998 648 6998 660Q6998 672 6968 676V786Q6968 807 6969 822L6971 847Q6971 859 6943 870Q6915 882 6904 882Q6898 882 6898 872V849H6611Q6611 858 6609 861Q6607 864 6592 871Q6578 878 6561 882Q6544 886 6540 886Q6537 886 6537 878L6539 809V679Q6539 630 6538 610Q6581 622 6619 640ZM6720 665H6611V729H6720ZM6898 729V665H6790V729ZM6611 823H6720V756H6611ZM6898 823V756H6790V823ZM7025 906 6701 964Q6604 980 6573 988Q6542 995 6526 1002Q6511 1009 6508 1009Q6504 1009 6500 1005Q6497 1001 6488 976Q6479 952 6470 919Q6527 922 7025 885Z"]],"ja":[[7600,"M36 206H425L477 142Q477 142 493 155Q509 167 531 184Q553 202 570 219Q567 235 543 235H44ZM51 676H406L453 617Q453 617 468 629Q484 640 504 657Q525 673 542 689Q538 704 515 704H59ZM37 818Q80 815 159 807Q237 799 336 788Q435 776 540 764L543 778Q470 804 364 837Q258 871 109 912Q100 931 82 935ZM117 432H467V461H117ZM117 554H467V583H117ZM454 14 543 103Q526 117 486 100Q429 109 354 117Q280 125 199 130Q119 135 42 137L39 120Q92 111 150 99Q208 86 264 71Q321 57 370 42Q419 27 454 14ZM248 105 332 88V809Q331 814 312 825Q293 836 262 836H248ZM72 309V272L165 309H427L468 262L552 326Q548 333 540 337Q531 342 515 344V585Q515 588 496 597Q476 607 444 607H429V338H154V602Q154 607 135 616Q117 625 86 625H72ZM535 264H876V293H544ZM643 27 771 40Q769 51 761 59Q752 66 735 68Q734 193 732 302Q730 411 719 506Q708 600 678 680Q648 760 592 827Q536 893 444 947L431 931Q502 872 544 801Q586 731 607 649Q628 566 636 471Q643 375 643 264Q643 154 643 27ZM844 264H832L883 211L974 289Q969 296 959 300Q949 305 932 307Q930 449 926 551Q922 654 914 722Q907 790 895 831Q883 871 866 891Q844 915 814 925Q784 936 750 936Q751 914 748 897Q745 881 736 871Q726 861 705 852Q685 844 660 838L661 823Q677 824 697 826Q717 828 734 829Q752 830 762 830Q775 830 782 827Q789 824 796 817Q812 801 822 737Q831 673 836 556Q841 438 844 264ZM1728 927Q1711 927 1699 918Q1686 909 1679 896Q1670 881 1660 861Q1650 841 1630 809Q1598 759 1540 701Q1482 643 1393 567Q1374 551 1365 534Q1355 517 1355 502Q1355 488 1363 473Q1370 459 1384 443Q1400 424 1424 397Q1449 370 1478 339Q1508 308 1536 277Q1564 247 1587 221Q1610 196 1623 180Q1635 165 1640 156Q1645 146 1645 137Q1645 122 1632 105Q1618 87 1592 67L1603 51Q1623 53 1642 57Q1661 61 1677 70Q1702 82 1722 102Q1742 121 1755 141Q1768 161 1768 177Q1768 190 1760 199Q1752 207 1738 216Q1724 225 1703 240Q1677 259 1643 287Q1609 314 1574 344Q1540 373 1511 399Q1482 424 1467 440Q1446 461 1439 472Q1431 483 1431 492Q1431 502 1441 513Q1450 523 1466 535Q1516 572 1564 607Q1613 642 1657 680Q1701 718 1736 762Q1760 792 1772 818Q1784 845 1784 869Q1784 884 1778 897Q1773 911 1760 919Q1748 927 1728 927ZM2386 40 2518 54Q2517 64 2509 72Q2502 79 2482 82V910Q2482 915 2470 924Q2458 932 2441 938Q2423 945 2404 945H2386ZM2890 31 3022 44Q3021 54 3013 62Q3005 70 2985 72V649Q2985 654 2974 661Q2962 668 2944 674Q2926 679 2908 679H2890ZM2636 21 2767 33Q2766 43 2758 51Q2750 59 2730 61V671Q2730 676 2719 683Q2707 690 2690 695Q2672 700 2654 700H2636ZM2233 297H3019L3075 222Q3075 222 3086 231Q3096 239 3112 252Q3127 266 3144 281Q3162 296 3175 309Q3172 325 3149 325H2241ZM2682 577H2935V606H2682ZM2439 828H2969L3030 747Q3030 747 3041 756Q3052 765 3069 779Q3086 794 3106 810Q3125 826 3140 841Q3138 849 3131 853Q3124 857 3113 857H2439ZM3752 79H3845V416H3752ZM4040 75H4030L4077 24L4177 99Q4172 105 4162 112Q4151 118 4136 121V450Q4136 454 4122 460Q4108 466 4090 471Q4072 476 4056 476H4040ZM3523 236H4096V265H3523ZM3522 404H4096V433H3522ZM3471 75V33L3573 75H4090V104H3566V455Q3566 460 3554 467Q3542 475 3524 481Q3506 487 3486 487H3471ZM3671 409H3782V425Q3718 521 3605 585Q3493 648 3342 685L3335 670Q3450 626 3536 559Q3622 492 3671 409ZM3877 408Q3914 457 3978 492Q4041 528 4117 551Q4194 573 4268 585L4267 596Q4239 603 4221 625Q4203 647 4195 682Q4124 657 4060 620Q3996 583 3946 532Q3896 482 3864 417ZM3892 540 4012 552Q4011 559 4005 565Q4000 570 3986 572V917Q3986 921 3974 928Q3961 934 3944 939Q3927 944 3910 944H3892ZM3616 542 3742 554Q3741 563 3734 570Q3727 577 3710 579V660Q3709 702 3696 744Q3683 786 3647 824Q3612 862 3547 894Q3482 925 3377 946L3370 933Q3448 908 3496 876Q3545 845 3571 809Q3597 773 3606 734Q3616 696 3616 658ZM4669 549Q4710 628 4779 682Q4848 736 4939 769Q5030 802 5139 819Q5247 836 5367 841L5366 852Q5334 860 5314 884Q5294 908 5287 944Q5170 929 5071 903Q4972 876 4893 832Q4813 788 4753 721Q4693 654 4655 559ZM4543 200V158L4646 200H5209V228H4638V542Q4638 546 4626 553Q4614 561 4596 567Q4577 572 4557 572H4543ZM5170 200H5160L5207 148L5308 225Q5303 231 5292 237Q5282 242 5266 245V537Q5266 541 5253 548Q5239 554 5221 560Q5202 565 5185 565H5170ZM4594 461H5214V489H4594ZM4853 21 4987 34Q4985 44 4978 52Q4970 59 4951 62V451Q4950 547 4925 626Q4900 705 4843 768Q4786 830 4689 874Q4591 919 4444 945L4439 929Q4558 895 4638 849Q4718 803 4765 744Q4812 685 4833 612Q4853 539 4853 452ZM6107 18 6232 31Q6231 41 6223 48Q6215 56 6196 59V723Q6196 728 6185 735Q6174 742 6158 747Q6141 753 6123 753H6107ZM5908 97 6035 111Q6034 121 6026 128Q6018 136 6000 139V780Q6000 803 6014 812Q6027 821 6069 821H6210Q6254 821 6287 820Q6319 819 6335 817Q6358 815 6368 802Q6376 788 6388 749Q6401 711 6415 659H6427L6430 806Q6455 815 6464 824Q6473 833 6473 847Q6473 865 6461 877Q6450 888 6421 896Q6392 903 6339 906Q6286 910 6204 910H6060Q6003 910 5970 901Q5937 893 5923 870Q5908 847 5908 804ZM5537 323H5760L5806 250Q5806 250 5815 258Q5824 267 5837 280Q5850 293 5864 308Q5878 323 5889 336Q5885 352 5863 352H5545ZM5651 37 5778 50Q5777 60 5769 67Q5761 75 5742 78V694L5651 723ZM5526 732Q5557 723 5613 704Q5669 684 5738 657Q5808 630 5878 601L5883 612Q5836 649 5765 702Q5694 754 5598 817Q5593 837 5576 845ZM6300 239 6326 230 6337 257 5799 455 5780 431ZM6319 236H6308L6357 187L6448 261Q6443 267 6433 271Q6424 276 6409 278Q6408 377 6406 444Q6403 512 6397 555Q6391 598 6382 623Q6372 647 6358 661Q6340 678 6315 686Q6291 693 6263 693Q6263 673 6261 657Q6259 641 6252 631Q6245 622 6233 615Q6220 609 6202 604V589Q6216 590 6236 591Q6255 593 6267 593Q6284 593 6292 584Q6301 574 6307 537Q6312 500 6315 427Q6318 353 6319 236ZM6852 217Q6910 239 6944 266Q6977 293 6991 320Q7005 347 7004 369Q7004 392 6992 406Q6980 420 6962 421Q6944 421 6924 405Q6920 375 6907 342Q6894 309 6876 278Q6859 246 6841 222ZM7012 158Q7069 181 7102 208Q7135 235 7149 262Q7162 289 7161 312Q7159 334 7147 348Q7135 361 7116 362Q7097 363 7077 346Q7074 316 7062 283Q7050 250 7034 219Q7018 188 7001 164ZM6837 434Q6971 470 7064 508Q7157 547 7216 585Q7274 624 7304 658Q7334 693 7341 721Q7349 749 7340 766Q7331 783 7312 787Q7292 791 7269 777Q7238 734 7175 677Q7112 620 7025 560Q6937 500 6832 448ZM7277 180 7400 233Q7396 241 7386 246Q7376 251 7358 249Q7303 396 7223 504Q7143 612 7042 685Q6941 759 6821 806L6811 792Q6913 735 7004 647Q7095 560 7166 443Q7236 325 7277 180ZM6744 838H7447V867H6744ZM7414 89H7404L7453 34L7552 113Q7547 119 7536 125Q7525 130 7510 134V904Q7510 908 7497 916Q7484 924 7465 930Q7446 936 7428 936H7414ZM6689 89V45L6792 89H7445V117H6784V907Q6784 913 6773 922Q6762 931 6744 937Q6727 944 6706 944H6689Z"],[6500,"M165 888Q270 835 358 766Q445 697 512 618Q580 539 625 455Q670 371 691 287Q693 278 690 276Q687 273 680 273Q666 273 638 276Q610 280 574 285Q538 291 499 297Q461 303 425 310Q389 316 361 322Q333 328 319 331Q300 335 282 346Q265 356 249 356Q229 356 208 340Q187 325 171 303Q154 282 149 266Q145 250 143 236Q142 222 141 202L158 195Q175 215 194 232Q213 249 240 249Q258 249 290 247Q323 245 364 242Q405 238 448 233Q492 228 531 224Q570 219 600 215Q629 211 642 208Q659 204 668 199Q677 194 685 190Q692 185 703 185Q718 185 740 197Q762 210 783 228Q805 246 819 265Q834 283 834 295Q834 309 825 319Q816 329 805 340Q793 350 785 367Q729 490 647 593Q564 696 450 776Q335 855 178 909ZM884 239Q839 239 807 207Q775 175 775 130Q775 85 807 54Q839 22 884 22Q929 22 961 54Q992 85 992 130Q992 175 961 207Q929 239 884 239ZM884 201Q914 201 934 180Q955 160 955 130Q955 101 934 80Q914 60 884 60Q855 60 834 80Q813 101 813 130Q813 160 834 180Q855 201 884 201ZM1754 677Q1762 635 1770 583Q1778 531 1785 480Q1792 430 1796 388Q1800 347 1800 327Q1800 313 1786 313Q1765 313 1732 315Q1699 317 1662 320Q1625 323 1592 326Q1559 329 1539 331Q1515 334 1493 340Q1471 345 1457 345Q1441 345 1417 333Q1394 321 1376 307V284Q1400 283 1441 280Q1482 277 1530 273Q1577 269 1623 265Q1668 260 1703 257Q1737 253 1751 251Q1771 248 1782 240Q1793 232 1802 225Q1811 217 1822 217Q1834 217 1854 228Q1875 240 1895 257Q1916 274 1930 292Q1944 310 1944 323Q1944 336 1935 346Q1926 356 1915 366Q1905 376 1901 392Q1896 413 1889 447Q1882 480 1874 519Q1866 559 1858 600Q1849 642 1840 681ZM1384 816Q1370 816 1358 805Q1345 794 1337 776Q1330 757 1330 736Q1330 724 1331 705Q1332 687 1333 666Q1334 645 1333 625Q1333 606 1331 576Q1330 547 1327 512Q1324 478 1321 443Q1317 409 1313 378Q1309 348 1304 329Q1298 302 1285 284Q1271 265 1245 242L1255 227Q1295 229 1330 238Q1365 247 1398 276Q1406 283 1408 289Q1409 296 1410 310Q1411 326 1412 361Q1414 395 1415 439Q1416 484 1417 530Q1419 577 1420 618Q1422 660 1422 687Q1423 708 1424 726Q1424 743 1424 768Q1424 789 1415 802Q1406 816 1384 816ZM1391 675Q1427 673 1475 669Q1523 665 1574 661Q1626 657 1675 653Q1725 649 1765 647Q1805 645 1830 645Q1851 645 1869 651Q1888 657 1900 668Q1912 679 1912 694Q1912 711 1902 722Q1893 732 1873 732Q1852 732 1815 729Q1778 725 1739 725Q1697 725 1639 727Q1581 730 1516 733Q1452 737 1391 741ZM2997 285Q2985 285 2975 274Q2965 262 2951 244Q2937 223 2915 196Q2893 170 2860 141L2872 126Q2912 141 2945 157Q2978 174 2998 194Q3016 210 3023 224Q3030 238 3030 253Q3030 267 3021 276Q3011 285 2997 285ZM2504 886Q2485 886 2459 874Q2434 861 2411 842Q2388 823 2374 803Q2364 786 2358 760Q2352 734 2351 717L2365 710Q2377 723 2392 738Q2406 752 2423 763Q2440 773 2458 773Q2482 773 2526 754Q2570 735 2627 702Q2684 669 2748 624Q2813 580 2877 528Q2941 476 2998 420Q3055 364 3099 307L3118 320Q3079 396 3020 469Q2961 542 2889 609Q2816 676 2736 734Q2655 793 2573 840Q2560 848 2550 859Q2540 870 2530 878Q2519 886 2504 886ZM2546 536Q2526 536 2511 524Q2496 512 2480 493Q2464 475 2439 454Q2407 426 2380 405Q2352 385 2325 371L2333 351Q2367 357 2398 363Q2430 369 2467 381Q2501 391 2529 407Q2556 423 2573 444Q2590 464 2590 491Q2590 501 2585 511Q2581 522 2572 529Q2562 536 2546 536ZM2673 332Q2653 332 2638 320Q2622 309 2605 289Q2588 269 2561 247Q2534 222 2506 202Q2478 181 2455 168L2464 148Q2490 152 2524 159Q2559 166 2598 177Q2633 190 2659 206Q2684 222 2699 242Q2714 261 2714 287Q2714 304 2702 318Q2691 332 2673 332ZM3101 203Q3088 203 3077 191Q3067 179 3051 160Q3036 141 3016 119Q2996 97 2960 67L2971 52Q3012 64 3044 79Q3075 94 3095 110Q3131 140 3131 172Q3131 186 3123 195Q3115 203 3101 203ZM3559 826Q3545 826 3527 814Q3510 803 3496 786Q3482 770 3477 759Q3473 749 3471 738Q3469 726 3468 708L3479 704Q3495 719 3512 729Q3530 739 3552 739Q3570 739 3607 736Q3645 733 3693 729Q3741 724 3791 719Q3842 714 3888 710Q3934 706 3967 705Q3999 702 4011 697Q4023 691 4032 691Q4046 691 4066 698Q4085 705 4103 716Q4121 727 4133 740Q4145 752 4145 764Q4145 779 4136 789Q4126 799 4110 799Q4096 799 4067 793Q4039 786 3998 780Q3957 773 3906 773Q3877 772 3842 774Q3807 776 3770 780Q3733 784 3700 790Q3667 795 3643 802Q3615 809 3595 818Q3576 826 3559 826ZM3760 745Q3762 719 3763 687Q3764 656 3765 624Q3766 593 3766 570Q3766 536 3758 515Q3750 493 3734 476L3743 464Q3762 468 3784 474Q3805 481 3824 490Q3842 499 3854 510Q3866 521 3866 533Q3866 544 3860 557Q3854 570 3851 585Q3848 603 3845 629Q3842 655 3839 684Q3836 713 3834 742ZM3643 511Q3628 511 3612 498Q3596 486 3585 470Q3576 456 3569 441Q3561 426 3557 412L3567 406Q3586 421 3607 430Q3627 440 3650 440Q3680 440 3725 436Q3770 431 3815 423Q3853 417 3874 410Q3896 403 3906 397Q3917 391 3922 387Q3928 384 3935 384Q3955 384 3979 392Q4003 400 4020 411Q4038 423 4038 435Q4038 448 4029 459Q4021 471 4001 471Q3989 472 3968 473Q3946 474 3918 477Q3891 479 3857 482Q3823 486 3786 490Q3733 496 3699 504Q3665 511 3643 511ZM4535 894Q4631 843 4720 773Q4809 703 4885 623Q4961 542 5018 459Q5075 376 5105 300Q5111 282 5095 282Q5087 282 5069 285Q5051 287 5030 291Q5008 295 4988 299Q4968 303 4957 307Q4941 311 4927 315Q4914 320 4901 320Q4888 320 4871 307Q4853 294 4834 278L4851 246Q4867 248 4878 249Q4888 250 4898 250Q4913 250 4940 248Q4967 245 4997 241Q5026 238 5050 234Q5074 230 5084 227Q5104 222 5117 210Q5129 198 5144 198Q5154 198 5172 206Q5191 215 5210 227Q5229 240 5243 254Q5256 268 5256 281Q5256 294 5246 302Q5237 311 5225 320Q5212 329 5204 343Q5133 469 5039 577Q4945 685 4823 771Q4702 857 4548 915ZM4525 537Q4573 500 4617 455Q4661 411 4699 365Q4736 319 4764 277Q4792 235 4807 202Q4823 169 4823 151Q4823 137 4806 122Q4789 108 4764 96L4768 80Q4782 78 4797 77Q4813 76 4834 78Q4862 80 4890 92Q4918 103 4936 117Q4955 131 4955 143Q4955 157 4947 166Q4938 175 4926 195Q4883 267 4823 335Q4764 403 4692 460Q4621 517 4539 556ZM5937 906Q5916 906 5901 890Q5885 874 5878 848Q5870 823 5870 794Q5870 776 5875 757Q5880 738 5883 707Q5886 679 5888 641Q5890 602 5891 560Q5891 519 5892 481Q5892 444 5892 419Q5892 388 5891 352Q5891 317 5890 282Q5889 248 5888 219Q5886 189 5883 172Q5880 147 5860 138Q5840 129 5805 123L5804 105Q5825 98 5845 91Q5865 84 5883 84Q5901 84 5922 91Q5944 98 5964 110Q5985 121 5998 133Q6010 146 6010 157Q6010 169 6005 178Q6000 187 5994 197Q5988 207 5985 225Q5982 249 5980 280Q5978 311 5977 345Q5977 379 5976 411Q5976 444 5975 487Q5975 529 5975 576Q5975 624 5976 669Q5976 714 5977 752Q5978 788 5979 812Q5980 836 5980 848Q5980 878 5971 892Q5961 906 5937 906ZM6244 610Q6225 610 6212 602Q6200 594 6188 580Q6176 565 6159 545Q6142 526 6116 504Q6086 480 6048 459Q6010 437 5958 417V384Q6038 394 6109 417Q6181 439 6225 466Q6254 483 6273 505Q6291 528 6291 560Q6291 580 6279 595Q6266 610 6244 610Z"]],"ko":[[7295,"M812 450Q832 450 855 453Q878 456 899 459Q921 463 933 467Q948 472 948 487Q948 504 939 517Q930 530 921 534Q909 532 886 531Q862 530 839 530Q815 529 799 529Q782 529 739 529Q695 530 637 530Q579 531 515 532Q452 532 395 533Q338 534 297 535Q255 536 241 537Q228 538 208 541Q187 545 167 549Q146 553 133 557Q104 547 76 529Q47 511 27 494Q21 489 24 482L32 466Q60 471 93 474Q127 477 153 477Q167 477 203 477Q240 477 291 477Q342 476 401 476Q459 475 518 474Q577 473 629 472Q681 471 719 470Q757 468 772 467ZM251 704Q232 683 197 670L204 643Q205 638 214 638Q232 638 257 639Q282 641 307 643Q332 646 350 649L352 711ZM280 966Q275 955 272 940Q268 924 267 909L251 703L352 695L354 896Q355 922 350 938Q345 954 334 966ZM731 933 349 937 352 875Q381 875 416 875Q452 875 490 874Q527 874 561 873Q594 872 618 871L648 862Q670 855 685 855Q699 855 711 863L737 876Q746 880 746 890Q746 904 741 916Q737 928 731 933ZM646 706Q577 706 497 708Q417 709 350 711L349 649Q375 649 414 648Q454 647 498 647Q542 646 581 645Q621 644 646 643ZM718 870 639 871 642 706 742 705Q739 745 732 788Q726 831 718 870ZM742 706 642 706 644 643 682 627Q692 622 701 627Q712 631 728 639Q744 647 752 652Q758 656 754 666ZM452 677Q447 657 445 628Q442 600 442 577V501H539V558Q539 587 532 621Q525 655 515 677ZM719 226Q719 276 688 315Q658 355 605 377Q552 400 484 400Q415 400 362 377Q309 355 279 315Q248 276 248 226Q248 175 279 135Q309 96 362 74Q415 51 484 51Q552 51 605 74Q658 96 688 135Q719 175 719 226ZM620 226Q620 190 602 165Q585 140 554 127Q523 114 484 114Q445 114 414 127Q382 140 365 165Q347 190 347 226Q347 260 365 285Q382 310 414 323Q445 337 484 337Q523 337 554 323Q585 310 602 285Q620 260 620 226ZM1737 594Q1735 582 1733 562Q1731 541 1730 518Q1728 495 1728 474Q1727 452 1727 437V96Q1716 80 1694 65Q1672 50 1646 41L1656 10Q1658 4 1670 4Q1691 5 1719 9Q1746 14 1772 20Q1798 26 1814 34Q1828 39 1827 58L1824 114V410Q1824 440 1820 475Q1816 510 1809 541Q1802 573 1793 594ZM1734 696Q1713 696 1679 696Q1645 696 1606 696Q1567 697 1530 697Q1493 698 1464 699Q1435 700 1423 701Q1404 702 1376 706Q1347 711 1329 718Q1303 707 1278 693Q1254 678 1235 662Q1228 657 1231 650L1239 635Q1264 639 1294 641Q1324 643 1346 643Q1358 643 1387 643Q1416 642 1455 642Q1494 641 1536 640Q1578 639 1618 638Q1658 638 1689 636Q1719 635 1734 634ZM1819 699 1721 695 1730 634 1762 620Q1771 616 1780 620Q1791 625 1806 634Q1822 643 1829 648Q1834 653 1831 662ZM1731 979Q1728 963 1726 939Q1724 916 1722 891Q1721 867 1721 850V695H1819L1816 827Q1816 849 1813 877Q1809 906 1803 933Q1797 960 1789 979ZM1467 185Q1450 185 1421 185Q1393 185 1361 185Q1330 186 1305 187Q1280 187 1269 188Q1255 189 1232 194Q1209 198 1194 204Q1173 194 1151 179Q1128 164 1112 150Q1107 144 1109 138L1116 125Q1138 129 1164 131Q1190 132 1209 132Q1220 132 1246 132Q1271 132 1303 131Q1335 131 1367 130Q1400 130 1426 129Q1453 128 1467 127ZM1561 185 1443 184 1466 127 1503 110Q1513 107 1524 110Q1536 115 1554 123Q1573 132 1581 137Q1589 142 1583 152ZM1081 594Q1076 589 1081 583Q1164 526 1234 460Q1303 394 1357 323Q1410 252 1443 184L1503 163L1561 185Q1522 264 1454 342Q1386 421 1298 489Q1209 558 1109 608Q1100 613 1096 609ZM1576 544 1385 372 1549 429 1593 441Q1606 456 1619 477Q1632 497 1638 510Q1648 530 1644 540Q1640 551 1626 557Q1613 563 1602 560Q1596 559 1589 554Q1583 549 1576 544ZM1549 429 1543 436 1385 372 1424 326ZM2575 413Q2575 476 2545 525Q2514 575 2461 603Q2408 631 2339 631Q2271 631 2217 603Q2164 575 2133 525Q2102 476 2102 413Q2102 349 2133 299Q2164 250 2217 222Q2271 194 2339 194Q2408 194 2461 222Q2514 250 2545 299Q2575 349 2575 413ZM2475 413Q2475 368 2457 336Q2440 304 2409 287Q2379 270 2339 270Q2301 270 2270 287Q2239 304 2222 336Q2204 368 2204 413Q2204 457 2222 489Q2239 521 2270 538Q2301 555 2339 555Q2379 555 2409 538Q2440 521 2457 489Q2475 457 2475 413ZM2743 969Q2741 954 2739 927Q2738 900 2736 869Q2735 838 2734 809Q2733 781 2733 764V96Q2722 80 2699 65Q2677 50 2651 41L2661 10Q2662 7 2665 6Q2667 4 2674 4Q2695 5 2723 9Q2751 14 2778 20Q2804 26 2820 34Q2835 39 2834 58L2830 115V733Q2830 756 2828 787Q2826 817 2822 851Q2818 884 2812 915Q2806 945 2798 969ZM3343 189H3243V141Q3232 131 3215 123Q3197 114 3178 109L3184 82Q3186 75 3197 75Q3216 75 3241 76Q3267 78 3291 80Q3314 82 3328 86Q3345 89 3345 108L3343 158ZM3794 922 3350 925 3378 866Q3397 866 3427 866Q3456 866 3491 866Q3525 866 3559 865Q3593 865 3622 864Q3651 864 3670 863L3707 842Q3731 842 3762 844Q3793 847 3809 851Q3825 854 3825 869Q3825 887 3820 899Q3815 912 3811 916Q3805 922 3794 922ZM3792 375 3339 381 3366 323Q3386 323 3417 323Q3448 323 3484 323Q3520 322 3556 321Q3591 320 3622 320Q3652 319 3671 318L3706 298Q3730 298 3760 300Q3790 303 3806 307Q3821 310 3821 325Q3821 342 3817 354Q3813 366 3808 370Q3802 375 3792 375ZM3339 381Q3290 381 3267 358Q3243 335 3243 292V178H3343V297Q3343 311 3349 317Q3354 323 3368 323ZM3351 925Q3302 924 3281 903Q3260 883 3260 839V755H3358V840Q3358 853 3363 859Q3369 866 3382 866ZM3830 478Q3850 478 3873 481Q3896 484 3917 487Q3939 491 3951 495Q3966 500 3966 515Q3966 532 3957 545Q3948 558 3939 562Q3927 560 3904 559Q3880 558 3857 558Q3833 557 3817 557Q3800 557 3757 558Q3713 558 3655 559Q3597 559 3533 560Q3470 560 3413 561Q3356 562 3315 563Q3273 564 3259 565Q3246 566 3226 570Q3205 573 3185 577Q3164 581 3151 585Q3122 575 3094 557Q3065 540 3045 522Q3039 517 3042 510L3050 494Q3078 499 3111 502Q3145 505 3171 505Q3185 505 3221 505Q3258 505 3309 505Q3360 504 3419 504Q3477 503 3536 502Q3595 501 3647 500Q3699 499 3737 498Q3775 496 3790 495ZM3358 791H3260V725Q3247 715 3228 706Q3210 697 3190 692L3196 665Q3198 657 3209 657Q3228 657 3254 659Q3280 660 3304 662Q3328 664 3343 668Q3360 673 3360 691L3358 740ZM5090 969Q5088 955 5086 929Q5084 903 5083 873Q5081 843 5080 815Q5080 788 5080 771V92Q5070 77 5049 63Q5029 49 5005 41L5015 11Q5016 7 5019 6Q5023 4 5029 4Q5048 5 5074 9Q5101 13 5125 20Q5150 26 5164 33Q5179 39 5177 56L5174 109V741Q5174 771 5170 813Q5167 855 5160 897Q5153 938 5143 969ZM4908 905Q4906 890 4904 865Q4902 841 4900 813Q4899 785 4898 760Q4898 734 4898 718V158Q4888 144 4869 132Q4850 120 4828 111L4839 82Q4842 75 4853 75Q4872 76 4896 80Q4920 84 4942 90Q4965 96 4979 103Q4991 109 4991 125L4988 173V690Q4988 719 4984 758Q4981 798 4974 837Q4967 876 4958 905ZM4595 241Q4588 229 4573 216Q4558 203 4540 193L4554 166Q4557 160 4567 161Q4588 164 4612 170Q4636 176 4658 183Q4680 191 4692 198Q4706 206 4706 219ZM4361 682Q4356 677 4362 670Q4425 604 4473 531Q4521 458 4552 383Q4584 309 4595 241L4706 219Q4707 233 4704 244Q4690 320 4649 400Q4607 480 4543 555Q4478 631 4391 696Q4384 702 4378 697ZM4748 649 4582 430 4738 524 4778 543Q4788 561 4799 585Q4809 609 4814 624Q4822 647 4815 657Q4809 667 4795 671Q4781 676 4771 671Q4766 668 4759 662Q4753 655 4748 649ZM4738 524 4731 531 4582 430 4615 377ZM4850 436Q4838 437 4821 441Q4803 445 4790 450Q4770 440 4753 427Q4735 415 4721 401Q4716 395 4719 390L4726 378Q4743 379 4765 380Q4786 381 4805 381ZM4933 432Q4915 432 4889 433Q4862 434 4850 436L4805 381Q4820 381 4844 381Q4867 380 4891 379Q4916 378 4933 377ZM6096 969Q6094 955 6092 929Q6090 903 6089 873Q6087 843 6086 815Q6086 788 6086 771V92Q6076 77 6055 63Q6035 49 6011 41L6021 11Q6022 7 6025 6Q6029 4 6035 4Q6054 5 6080 9Q6107 13 6131 20Q6156 26 6170 33Q6185 39 6183 56L6180 109V741Q6180 771 6176 813Q6173 855 6166 897Q6159 938 6149 969ZM5915 902Q5912 888 5911 863Q5909 838 5907 810Q5906 782 5905 757Q5905 732 5905 716V157Q5895 143 5876 131Q5857 119 5835 110L5846 81Q5849 74 5860 74Q5879 75 5903 79Q5927 83 5949 89Q5972 95 5986 102Q5998 108 5998 124L5995 172V687Q5995 716 5991 756Q5988 795 5981 834Q5974 874 5965 902ZM5695 254Q5683 254 5661 254Q5640 254 5616 255Q5593 255 5573 256Q5554 256 5546 257Q5531 258 5508 263Q5485 267 5471 272Q5451 263 5430 249Q5410 236 5394 222Q5390 217 5392 211L5399 198Q5419 200 5443 201Q5466 202 5484 202Q5496 202 5525 202Q5553 202 5587 202Q5621 201 5651 200Q5681 198 5695 197ZM5781 253 5675 254 5692 198 5726 179Q5735 175 5745 179Q5755 184 5772 193Q5789 202 5797 207Q5803 212 5799 221ZM5374 729Q5368 724 5373 717Q5449 651 5509 572Q5570 494 5612 412Q5655 329 5675 254L5730 235L5781 253Q5766 318 5732 385Q5698 452 5648 517Q5598 582 5536 639Q5474 696 5403 741Q5396 746 5391 744ZM5830 380Q5817 381 5801 385Q5785 388 5772 393Q5754 383 5737 370Q5720 358 5707 345Q5702 338 5704 333L5712 322Q5728 324 5748 326Q5768 327 5786 327ZM5938 377Q5922 377 5901 377Q5880 378 5860 379Q5841 379 5830 380L5786 327Q5803 327 5831 327Q5860 326 5889 325Q5918 323 5938 322ZM5814 578Q5802 579 5786 582Q5770 585 5758 590Q5721 569 5696 543Q5691 537 5694 531L5701 521Q5717 523 5735 524Q5754 526 5771 526ZM5931 575Q5914 574 5891 575Q5868 575 5847 576Q5826 577 5814 578L5771 526Q5789 526 5819 525Q5848 525 5879 524Q5910 522 5931 520ZM6621 219Q6614 204 6597 189Q6580 173 6561 163L6575 136Q6578 131 6588 132Q6608 134 6634 141Q6660 148 6684 157Q6707 165 6720 173Q6734 181 6734 195ZM6352 681Q6347 676 6353 669Q6424 600 6479 524Q6534 447 6570 369Q6606 291 6621 219L6734 195Q6734 209 6732 220Q6715 301 6669 385Q6622 470 6549 549Q6477 628 6382 694Q6375 698 6369 695ZM6815 643 6610 411 6781 501 6836 525Q6849 544 6863 569Q6877 594 6884 610Q6889 623 6890 632Q6891 640 6888 647Q6882 659 6867 664Q6852 670 6841 665Q6835 663 6828 656Q6821 650 6815 643ZM6781 501 6775 508 6610 411 6643 357ZM7254 476 7069 480V422L7152 418L7184 398Q7206 397 7233 398Q7260 400 7273 403Q7291 407 7292 423Q7293 439 7289 451Q7285 463 7280 468Q7276 472 7268 474Q7261 476 7254 476ZM7003 969Q7001 954 7000 927Q6998 900 6996 869Q6995 838 6994 809Q6994 781 6994 764V96Q6982 80 6960 65Q6937 50 6911 41L6921 10Q6923 7 6925 6Q6928 4 6934 4Q6956 5 6984 9Q7011 14 7038 20Q7065 26 7081 34Q7095 39 7094 58L7091 115V733Q7091 756 7088 787Q7086 817 7082 851Q7078 884 7072 915Q7066 945 7058 969Z"],[6289,"M731 969Q729 954 727 927Q726 900 724 869Q723 838 722 809Q721 781 721 764V96Q710 80 687 65Q665 50 639 41L649 10Q650 7 653 6Q655 4 662 4Q683 5 711 9Q739 14 766 20Q792 26 808 34Q823 39 822 58L818 115V733Q818 756 816 787Q814 817 810 851Q806 884 800 915Q794 945 786 969ZM564 671 369 466 537 540 584 557Q596 575 609 599Q623 623 630 638Q639 662 634 673Q629 684 615 689Q601 695 590 691Q584 689 577 682Q570 676 564 671ZM537 540 530 547 369 466 410 419ZM456 243Q439 243 410 243Q381 242 349 243Q318 243 293 244Q267 244 257 245Q242 246 218 251Q194 255 179 261Q158 251 136 237Q113 223 97 208Q91 203 94 197L101 184Q123 187 149 189Q174 190 194 190Q205 190 231 190Q257 190 289 190Q321 189 355 189Q388 188 415 187Q442 187 456 186ZM551 242 431 242 456 186 494 169Q504 165 514 169Q526 173 545 182Q563 191 572 196Q581 201 573 210ZM66 718Q61 712 67 706Q154 639 225 561Q296 483 348 401Q401 319 431 242L492 221L551 242Q525 309 480 377Q435 444 376 508Q316 573 245 629Q175 686 96 731Q88 736 83 733ZM1776 514 1314 521 1342 462Q1362 462 1394 462Q1426 462 1464 462Q1501 461 1538 460Q1576 460 1607 459Q1638 458 1658 457L1688 440Q1711 440 1742 442Q1773 444 1789 448Q1805 452 1805 466Q1805 482 1801 494Q1797 505 1792 509Q1787 514 1776 514ZM1314 521Q1264 522 1242 499Q1220 477 1220 434V293H1320V438Q1320 462 1343 462ZM1320 304H1220V208Q1208 197 1189 187Q1170 178 1148 173L1155 144Q1158 138 1166 138Q1179 138 1200 139Q1222 140 1245 142Q1268 143 1288 145Q1309 147 1322 149L1320 207ZM1767 199 1284 208V149Q1306 149 1343 149Q1381 148 1425 148Q1470 147 1513 146Q1556 145 1591 144Q1627 143 1646 142L1678 125Q1701 125 1732 127Q1762 128 1780 132Q1796 135 1796 150Q1796 165 1792 176Q1789 188 1784 193Q1779 199 1767 199ZM1818 716Q1838 716 1861 719Q1884 722 1905 725Q1927 729 1939 733Q1954 738 1954 753Q1954 769 1945 783Q1936 796 1927 800Q1915 798 1892 797Q1868 796 1845 796Q1821 795 1805 795Q1788 795 1745 795Q1701 796 1643 796Q1585 797 1521 798Q1458 798 1401 799Q1344 800 1303 801Q1261 802 1247 803Q1234 804 1214 807Q1193 811 1173 815Q1152 819 1139 823Q1110 813 1082 795Q1053 777 1033 760Q1027 755 1030 748L1038 732Q1066 737 1099 740Q1133 743 1159 743Q1173 743 1209 743Q1246 743 1297 743Q1348 742 1407 741Q1465 741 1524 740Q1583 739 1635 738Q1687 737 1725 735Q1763 734 1778 733ZM1540 776H1445V490H1540ZM2609 327Q2601 315 2587 303Q2573 292 2556 284L2566 258Q2568 255 2571 253Q2573 252 2580 252Q2597 253 2619 258Q2640 262 2661 267Q2681 272 2693 278Q2705 283 2704 297L2701 341ZM2889 295Q2882 285 2867 276Q2852 267 2836 261L2843 234Q2844 232 2847 230Q2850 228 2857 229Q2874 229 2896 231Q2919 233 2940 236Q2962 240 2975 244Q2987 248 2986 263L2982 308ZM2704 521H2621L2609 327L2701 341ZM2968 517H2885L2889 295L2982 308ZM3023 119Q3048 120 3078 124Q3109 128 3124 133Q3137 137 3137 150Q3137 167 3129 180Q3122 193 3115 197Q3105 196 3085 195Q3065 195 3045 195Q3024 194 3012 194Q2999 194 2968 195Q2937 195 2895 195Q2853 196 2808 196Q2762 197 2721 198Q2679 198 2649 199Q2618 199 2607 200Q2591 201 2566 206Q2541 210 2526 215Q2502 206 2478 190Q2453 173 2436 157Q2431 152 2434 147L2441 132Q2466 136 2496 139Q2526 142 2546 142Q2559 142 2592 142Q2625 142 2670 141Q2715 141 2764 140Q2813 139 2859 138Q2904 137 2939 137Q2973 136 2987 135ZM3021 491Q3047 492 3077 496Q3108 500 3123 505Q3136 509 3136 521Q3136 538 3128 551Q3120 565 3114 568Q3104 567 3084 566Q3064 566 3044 566Q3023 565 3011 565Q2998 565 2967 566Q2936 566 2895 566Q2854 567 2809 567Q2765 568 2724 569Q2683 570 2653 570Q2622 571 2611 572Q2595 573 2570 577Q2545 582 2530 587Q2506 577 2482 561Q2457 545 2440 528Q2435 523 2438 518L2445 504Q2470 508 2500 511Q2530 513 2550 513Q2562 513 2595 513Q2628 513 2672 513Q2717 512 2766 512Q2814 511 2860 510Q2905 509 2939 508Q2972 508 2986 507ZM3117 714Q3137 714 3160 717Q3183 720 3204 723Q3226 727 3238 731Q3253 736 3253 751Q3253 768 3244 781Q3235 794 3226 798Q3214 796 3191 795Q3167 794 3144 794Q3120 793 3104 793Q3087 793 3044 794Q3000 794 2942 795Q2884 795 2820 796Q2757 796 2700 797Q2643 798 2602 799Q2560 800 2546 801Q2533 802 2513 806Q2492 809 2472 813Q2451 817 2438 821Q2409 811 2381 793Q2352 776 2332 758Q2326 753 2329 746L2337 730Q2365 735 2398 738Q2432 741 2458 741Q2472 741 2508 741Q2545 741 2596 741Q2647 740 2706 740Q2764 739 2823 738Q2882 737 2934 736Q2986 735 3024 734Q3062 732 3077 731ZM4100 577 3605 585 3632 526Q3655 526 3691 526Q3727 526 3769 525Q3811 525 3853 524Q3895 523 3929 522Q3964 521 3986 520L4014 504Q4038 503 4068 505Q4099 507 4114 511Q4130 515 4130 529Q4130 545 4125 556Q4121 568 4117 572Q4111 577 4100 577ZM3605 585Q3561 584 3542 565Q3523 546 3523 506V397H3623V504Q3623 526 3644 526ZM3623 463H3523V376Q3502 357 3466 347L3470 323Q3472 317 3481 317Q3498 317 3526 317Q3554 318 3582 319Q3610 320 3625 322L3623 378ZM3975 178Q3957 178 3924 178Q3891 178 3851 178Q3811 179 3771 179Q3732 180 3701 180Q3671 181 3658 182Q3642 183 3615 188Q3588 192 3568 198Q3543 186 3520 171Q3497 155 3478 139Q3472 134 3475 127L3483 113Q3505 117 3535 120Q3566 122 3585 122Q3602 122 3640 122Q3679 122 3729 122Q3778 121 3828 120Q3878 120 3917 119Q3957 118 3975 117ZM4071 176 3964 178 3970 118 4011 99Q4020 95 4030 99Q4041 103 4058 111Q4075 119 4083 125Q4090 130 4085 141ZM3961 314Q3963 300 3964 272Q3965 245 3965 218Q3965 191 3964 177L4071 174Q4069 193 4065 220Q4061 246 4056 272Q4051 298 4045 314ZM4061 371 3615 378V322Q3634 322 3668 322Q3701 321 3742 321Q3783 320 3823 320Q3862 319 3894 318Q3925 317 3939 316L3965 310Q3985 305 4007 305Q4029 305 4040 310L4067 322Q4073 326 4073 334Q4073 346 4069 356Q4065 367 4061 371ZM3847 788H3751V558H3847ZM4123 727Q4143 728 4166 730Q4189 733 4210 737Q4232 740 4244 745Q4259 750 4259 765Q4259 781 4250 794Q4241 808 4232 812Q4220 810 4197 809Q4173 808 4150 807Q4126 807 4110 807Q4093 807 4050 807Q4006 807 3948 808Q3890 809 3826 809Q3763 810 3706 811Q3649 812 3608 813Q3566 814 3552 815Q3539 816 3519 819Q3498 822 3478 826Q3457 831 3444 835Q3415 824 3387 807Q3358 789 3338 771Q3332 766 3335 760L3343 744Q3371 748 3404 751Q3438 754 3464 755Q3478 755 3514 755Q3551 755 3602 754Q3653 754 3712 753Q3770 752 3829 751Q3888 750 3940 749Q3992 748 4030 747Q4068 746 4083 745ZM4691 213Q4679 213 4657 213Q4635 213 4611 214Q4586 214 4567 215Q4547 215 4539 216Q4525 217 4503 221Q4481 224 4467 229Q4447 220 4428 206Q4408 193 4394 180Q4388 173 4391 169L4398 156Q4417 158 4439 159Q4462 160 4480 160Q4492 160 4520 160Q4549 160 4583 160Q4617 159 4646 159Q4676 158 4691 157ZM4778 211 4667 212 4690 157 4727 140Q4737 135 4746 140Q4757 144 4772 152Q4788 160 4794 165Q4802 170 4796 179ZM4368 605Q4363 600 4366 593Q4436 540 4494 475Q4552 411 4596 343Q4640 276 4667 212L4724 192L4778 211Q4749 285 4692 361Q4636 436 4560 502Q4484 568 4396 616Q4387 622 4383 618ZM4758 451 4752 458 4627 401 4667 360ZM4770 565 4627 401 4758 451 4795 467Q4806 482 4818 503Q4829 524 4834 538Q4841 557 4836 568Q4830 579 4816 583Q4802 588 4792 584Q4780 580 4770 565ZM5090 599Q5087 583 5085 555Q5082 527 5081 499Q5080 470 5080 451V92Q5070 77 5049 63Q5029 49 5005 41L5015 11Q5016 7 5019 6Q5023 4 5029 4Q5048 5 5074 9Q5101 13 5125 20Q5150 26 5164 33Q5179 39 5177 56L5174 109V426Q5174 452 5170 485Q5167 518 5160 548Q5153 579 5145 599ZM4915 597Q4912 581 4910 554Q4907 527 4906 499Q4905 471 4905 451V143Q4896 129 4877 117Q4858 105 4836 96L4846 67Q4849 60 4861 60Q4879 61 4903 65Q4927 69 4950 76Q4973 82 4986 88Q4999 94 4998 110L4996 158V426Q4996 456 4992 489Q4989 521 4982 549Q4975 578 4967 597ZM4859 382Q4848 383 4832 387Q4816 390 4804 394Q4786 385 4771 373Q4755 361 4744 349Q4738 342 4741 337L4749 325Q4764 327 4782 329Q4800 330 4817 330ZM4931 380Q4916 379 4893 380Q4871 380 4859 382L4817 330Q4831 330 4852 329Q4873 329 4894 328Q4916 327 4931 325ZM5079 706Q5056 706 5020 706Q4985 706 4944 706Q4903 707 4864 707Q4825 708 4795 709Q4764 710 4751 711Q4732 712 4704 717Q4675 721 4657 728Q4631 718 4606 703Q4582 688 4562 673Q4556 668 4559 661L4567 645Q4592 649 4622 651Q4652 654 4674 654Q4687 654 4717 653Q4747 653 4787 652Q4828 652 4872 651Q4916 650 4958 649Q5000 648 5032 647Q5064 645 5079 644ZM5165 709 5067 705 5076 644 5109 630Q5118 625 5126 630Q5137 635 5153 644Q5169 653 5176 658Q5181 663 5178 672ZM5077 979Q5075 963 5072 940Q5070 917 5069 893Q5067 869 5067 852V705H5165L5163 829Q5163 851 5159 879Q5155 907 5149 934Q5144 960 5136 979ZM6049 385 5604 393V335Q5625 335 5659 335Q5694 334 5735 334Q5776 333 5817 332Q5857 331 5890 330Q5923 329 5941 328L5972 313Q5994 313 6021 315Q6048 317 6063 319Q6071 321 6075 325Q6080 330 6080 337Q6080 351 6076 363Q6072 374 6068 378Q6061 385 6049 385ZM6085 578 5629 585 5656 526Q5677 526 5708 526Q5740 526 5777 526Q5813 525 5850 525Q5886 524 5917 523Q5948 522 5967 521L5997 504Q6021 504 6052 506Q6082 508 6099 512Q6115 516 6115 530Q6115 547 6110 558Q6106 569 6103 573Q6097 578 6085 578ZM5629 585Q5579 586 5557 563Q5534 541 5534 498V357H5634V502Q5634 526 5658 526ZM5634 394H5534V208Q5522 196 5503 187Q5484 178 5463 172L5469 144Q5472 138 5480 138Q5494 138 5515 139Q5536 139 5559 141Q5582 143 5603 145Q5624 146 5636 149L5634 207ZM6072 199 5622 207V149Q5643 149 5676 148Q5710 148 5751 147Q5791 147 5830 146Q5870 145 5902 144Q5935 143 5952 142L5984 125Q6007 124 6038 126Q6068 128 6086 132Q6102 135 6102 149Q6102 165 6098 176Q6095 187 6090 193Q6085 199 6072 199ZM6135 716Q6155 716 6178 719Q6201 722 6222 725Q6244 729 6256 733Q6271 738 6271 753Q6271 769 6262 783Q6253 796 6244 800Q6232 798 6209 797Q6185 796 6162 796Q6138 795 6122 795Q6105 795 6062 795Q6018 796 5960 796Q5902 797 5838 798Q5775 798 5718 799Q5661 800 5620 801Q5578 802 5564 803Q5551 804 5531 807Q5510 811 5490 815Q5469 819 5456 823Q5427 813 5399 795Q5370 777 5350 760Q5344 755 5347 748L5355 732Q5383 737 5416 740Q5450 743 5476 743Q5490 743 5526 743Q5563 743 5614 743Q5665 742 5724 741Q5782 741 5841 740Q5900 739 5952 738Q6004 737 6042 735Q6080 734 6095 733Z"]],"en":[[9158,"M24 865Q12 865 4 862Q-4 858 -4 850Q-4 841 4 836Q11 831 23 827Q52 819 73 803Q95 786 108 757Q133 698 156 644Q179 589 200 535Q221 481 242 425Q264 369 286 307Q297 276 301 259Q305 242 308 234Q323 230 336 226Q349 222 365 216Q379 209 389 198Q399 187 404 181Q407 179 410 178Q413 178 416 183Q419 189 421 195Q423 201 425 208Q447 279 470 351Q494 424 517 495Q540 565 562 630Q583 694 601 748Q610 775 624 791Q637 807 654 815Q670 824 690 829Q703 832 710 837Q717 842 717 851Q717 857 711 860Q704 863 694 863Q676 863 648 862Q621 861 592 860Q563 858 540 858Q520 858 495 859Q471 860 446 861Q422 862 405 862Q395 862 387 858Q380 855 380 848Q380 840 388 835Q396 829 407 827Q443 821 459 808Q475 796 471 772Q468 755 462 731Q456 708 449 683Q443 657 436 636Q434 628 430 625Q426 621 415 621H235Q228 621 224 625Q220 630 218 639Q214 652 208 668Q203 685 197 702Q192 720 188 735Q183 750 181 761Q176 788 190 804Q205 819 241 828Q268 835 268 849Q268 855 262 858Q255 862 243 862Q220 862 195 860Q170 859 140 859Q110 859 81 862Q53 865 24 865ZM262 575H401Q415 575 415 569Q415 566 415 564Q414 562 413 558L343 327Q339 313 336 313Q334 313 329 326L245 558Q243 563 243 566Q243 571 249 573Q254 575 262 575ZM798 863Q790 863 784 860Q778 856 778 850Q778 842 785 838Q791 834 801 831Q816 827 828 820Q841 813 841 793V569Q841 546 834 529Q828 513 807 508Q803 506 800 503Q797 499 797 491Q797 478 806 476Q841 468 875 454Q910 441 936 426Q940 424 944 421Q948 418 952 418Q957 418 958 422Q960 425 960 429Q960 436 957 455Q955 474 955 488Q955 492 955 497Q956 501 957 502Q991 470 1027 452Q1064 434 1110 434Q1161 434 1195 473Q1230 512 1230 576V794Q1230 814 1242 820Q1254 826 1269 831Q1277 834 1284 838Q1291 843 1291 851Q1291 857 1285 860Q1278 863 1272 863Q1252 863 1237 862Q1222 860 1207 859Q1193 858 1175 858Q1158 858 1143 859Q1128 860 1113 862Q1097 863 1077 863Q1072 863 1066 860Q1060 857 1060 851Q1060 843 1066 838Q1072 834 1080 831Q1095 826 1107 820Q1118 814 1118 794V591Q1118 551 1099 528Q1079 505 1046 505Q1019 505 999 513Q979 521 960 536Q956 539 954 545Q952 550 952 556V794Q952 814 964 820Q975 827 990 831Q1011 838 1011 850Q1011 856 1006 859Q1001 863 993 863Q973 863 958 862Q943 860 929 859Q915 858 897 858Q880 858 865 859Q850 860 834 862Q818 863 798 863ZM1394 863Q1386 863 1381 860Q1376 856 1376 850Q1376 842 1382 838Q1388 834 1396 832Q1420 826 1431 819Q1441 812 1441 795V578Q1441 546 1431 530Q1421 514 1397 510Q1392 509 1389 505Q1386 500 1386 494Q1386 480 1397 479Q1445 469 1480 451Q1516 434 1535 424Q1549 417 1553 417Q1564 417 1564 427Q1563 441 1560 465Q1557 490 1555 518Q1552 545 1552 569V794Q1552 809 1563 817Q1574 825 1598 832Q1606 835 1612 838Q1618 842 1618 850Q1618 862 1601 862Q1582 862 1565 861Q1547 860 1531 859Q1514 858 1496 858Q1479 858 1463 859Q1447 860 1430 862Q1414 863 1394 863ZM1493 359Q1465 359 1445 339Q1425 319 1425 291Q1425 260 1445 240Q1465 220 1493 220Q1524 220 1544 240Q1564 260 1564 291Q1564 319 1544 339Q1524 359 1493 359ZM1720 863Q1713 863 1706 860Q1700 857 1700 850Q1700 842 1707 838Q1714 834 1723 831Q1737 826 1750 820Q1763 813 1763 793V569Q1763 546 1757 528Q1751 511 1729 508Q1725 507 1722 503Q1719 500 1719 491Q1719 479 1728 476Q1754 470 1777 462Q1801 454 1822 444Q1844 434 1862 424Q1865 422 1868 420Q1871 418 1874 418Q1882 418 1882 428Q1882 436 1879 456Q1877 475 1877 489Q1877 499 1879 501H1881Q1909 474 1945 454Q1982 434 2032 434Q2064 434 2090 454Q2115 473 2129 508H2133Q2163 474 2202 454Q2241 434 2288 434Q2320 434 2344 452Q2368 471 2382 503Q2396 535 2396 576V794Q2396 814 2408 820Q2420 826 2435 831Q2444 834 2450 838Q2457 842 2457 850Q2457 856 2452 860Q2447 863 2438 863Q2418 863 2403 862Q2387 860 2373 859Q2359 858 2341 858Q2324 858 2311 859Q2297 860 2283 862Q2269 863 2249 863Q2241 863 2236 860Q2231 856 2231 850Q2231 842 2237 838Q2243 834 2252 831Q2266 827 2275 821Q2284 814 2284 797V591Q2284 566 2276 547Q2268 528 2253 516Q2239 505 2221 505Q2204 505 2187 510Q2169 516 2153 529Q2134 545 2134 581V794Q2134 814 2144 820Q2155 827 2170 831Q2178 834 2185 838Q2191 842 2191 850Q2191 856 2186 860Q2180 863 2173 863Q2153 863 2138 862Q2124 860 2111 859Q2098 858 2080 858Q2063 858 2049 859Q2036 860 2021 862Q2007 863 1987 863Q1980 863 1975 860Q1969 856 1969 850Q1969 842 1976 838Q1982 834 1990 831Q2004 827 2014 820Q2023 814 2023 797V591Q2023 566 2015 547Q2007 528 1993 517Q1978 505 1960 505Q1943 505 1926 511Q1909 516 1891 529Q1874 542 1874 579V794Q1874 812 1883 819Q1891 826 1906 831Q1914 834 1921 838Q1927 842 1927 850Q1927 856 1922 859Q1917 863 1909 863Q1889 863 1875 862Q1861 860 1848 859Q1835 858 1817 858Q1800 858 1786 859Q1771 860 1755 862Q1740 863 1720 863ZM2645 874Q2621 874 2600 861Q2578 848 2565 827Q2552 806 2552 784Q2552 750 2572 729Q2592 707 2632 690L2725 650Q2745 642 2749 635Q2754 628 2754 609L2756 550Q2757 522 2744 505Q2732 488 2707 488Q2694 488 2680 493Q2666 498 2658 506Q2654 510 2652 516Q2651 523 2651 529Q2651 534 2652 542Q2652 549 2652 555Q2652 561 2637 570Q2622 579 2603 586Q2584 593 2571 593Q2564 593 2560 588Q2556 583 2556 576Q2556 560 2566 544Q2577 527 2600 508Q2625 487 2655 470Q2685 454 2713 444Q2742 434 2763 434Q2811 434 2840 465Q2869 497 2868 548L2863 762Q2862 784 2871 799Q2881 814 2895 814Q2916 814 2929 802Q2933 798 2936 798Q2941 798 2944 802Q2948 805 2948 810Q2948 821 2932 837Q2914 855 2894 864Q2873 874 2853 874Q2800 874 2767 819H2764Q2731 848 2703 861Q2676 874 2645 874ZM2700 814Q2714 814 2724 810Q2734 805 2741 797Q2745 792 2748 785Q2750 778 2751 765L2753 701Q2754 691 2751 687Q2748 684 2744 684Q2742 684 2738 685Q2734 685 2729 688Q2692 703 2676 720Q2660 737 2660 764Q2660 791 2673 803Q2686 814 2700 814ZM3199 874Q3139 874 3108 842Q3077 810 3077 749V518Q3077 510 3070 506Q3064 502 3045 501H3034Q3028 501 3024 492Q3020 482 3020 473Q3020 471 3021 468Q3023 464 3026 463Q3049 453 3073 435Q3097 418 3118 400Q3139 381 3153 368Q3160 363 3164 359Q3169 355 3175 355Q3183 355 3187 358Q3192 362 3190 372L3184 427Q3183 439 3189 443Q3196 447 3208 447H3326Q3329 447 3332 454Q3335 461 3335 468Q3335 481 3331 492Q3328 503 3323 503H3228Q3205 503 3196 508Q3188 513 3188 529V721Q3188 765 3205 787Q3222 810 3253 810Q3281 810 3296 805Q3310 800 3322 793Q3325 791 3327 791Q3332 791 3334 797Q3337 803 3337 810Q3337 815 3317 831Q3298 847 3266 860Q3235 874 3199 874ZM3602 874Q3547 874 3505 846Q3463 818 3439 769Q3415 719 3415 656Q3415 595 3443 544Q3472 494 3520 464Q3568 434 3625 434Q3667 434 3700 452Q3733 469 3753 499Q3772 530 3772 568Q3772 604 3741 604H3538Q3524 604 3518 611Q3511 619 3511 639Q3511 681 3530 715Q3548 749 3579 769Q3610 789 3650 789Q3679 789 3703 777Q3728 766 3750 746Q3754 743 3757 741Q3760 738 3763 738Q3773 738 3773 750Q3773 764 3761 784Q3749 807 3727 828Q3704 849 3672 862Q3640 874 3602 874ZM3538 565H3609Q3635 565 3648 564Q3661 563 3673 560Q3678 559 3680 551Q3682 544 3682 534Q3682 507 3662 488Q3641 470 3611 470Q3590 470 3570 482Q3550 495 3537 514Q3524 533 3525 553Q3525 565 3538 565ZM4201 879Q4198 879 4193 873Q4187 868 4187 865Q4189 851 4191 836Q4192 820 4193 809V803Q4174 831 4139 853Q4105 874 4061 874Q4005 874 3962 845Q3919 817 3895 769Q3870 722 3870 667Q3870 602 3900 550Q3929 497 3982 466Q4035 436 4105 436Q4122 436 4140 438Q4157 441 4170 445Q4182 448 4183 448Q4188 448 4188 431V305Q4188 267 4178 252Q4168 237 4146 233Q4135 230 4135 218Q4135 207 4145 204Q4184 195 4219 183Q4253 172 4275 162Q4285 158 4289 156Q4294 155 4295 155Q4305 155 4305 165Q4305 165 4304 177Q4303 189 4301 209Q4300 230 4299 256L4296 743Q4296 777 4301 792Q4306 807 4318 807Q4323 807 4331 807Q4339 806 4359 804Q4374 803 4374 814Q4374 822 4368 830Q4363 837 4358 837Q4324 841 4289 850Q4254 859 4218 873Q4211 876 4207 878Q4204 879 4201 879ZM4107 811Q4126 811 4149 801Q4172 792 4188 775L4188 567Q4188 546 4174 526Q4160 505 4137 492Q4114 478 4088 478Q4064 478 4041 496Q4018 513 4002 549Q3987 585 3987 641Q3987 687 3998 719Q4010 752 4028 772Q4046 792 4067 801Q4088 811 4107 811ZM4743 864Q4734 864 4727 860Q4720 856 4720 850Q4720 836 4745 831Q4781 823 4793 809Q4805 795 4805 762V309Q4805 276 4795 262Q4785 248 4748 240Q4723 235 4723 220Q4723 213 4730 210Q4736 206 4746 206Q4770 206 4791 207Q4812 208 4832 209Q4852 210 4872 210Q4892 210 4913 209Q4935 208 4958 207Q4981 206 5004 206Q5026 206 5026 221Q5026 229 5020 233Q5014 237 5001 240Q4962 250 4948 265Q4935 280 4935 310V496Q4935 503 4939 505Q4944 508 4950 508H5249Q5260 508 5260 494V309Q5260 280 5247 265Q5234 250 5195 240Q5182 237 5176 233Q5169 229 5169 221Q5169 206 5191 206Q5215 206 5239 207Q5263 208 5285 209Q5308 210 5329 210Q5348 210 5366 209Q5384 208 5404 207Q5425 206 5449 206Q5458 206 5465 210Q5472 213 5472 220Q5472 235 5446 240Q5411 248 5400 263Q5390 278 5390 309V762Q5390 795 5401 809Q5412 823 5448 831Q5473 836 5473 850Q5473 856 5466 860Q5459 864 5450 864Q5427 864 5406 862Q5385 861 5365 860Q5344 859 5324 859Q5304 859 5282 860Q5260 861 5237 862Q5214 863 5190 863Q5181 863 5175 860Q5169 856 5169 849Q5169 841 5175 837Q5181 834 5193 831Q5229 822 5245 807Q5260 792 5260 762V572Q5260 566 5259 561Q5257 556 5250 556H4946Q4935 556 4935 571V758Q4935 788 4952 805Q4970 822 5006 831Q5019 834 5025 837Q5031 841 5031 849Q5031 856 5025 860Q5020 863 5009 863Q4986 863 4962 862Q4938 861 4915 860Q4893 859 4872 859Q4851 859 4830 860Q4809 861 4787 862Q4765 864 4743 864ZM5584 863Q5576 863 5571 860Q5566 856 5566 850Q5566 842 5572 838Q5578 834 5586 832Q5610 826 5621 819Q5631 812 5631 795V578Q5631 546 5621 530Q5611 514 5587 510Q5582 509 5579 505Q5576 500 5576 494Q5576 480 5587 479Q5635 469 5670 451Q5706 434 5725 424Q5739 417 5743 417Q5754 417 5754 427Q5753 441 5750 465Q5747 490 5745 518Q5742 545 5742 569V794Q5742 809 5753 817Q5764 825 5788 832Q5796 835 5802 838Q5808 842 5808 850Q5808 862 5791 862Q5772 862 5755 861Q5737 860 5721 859Q5704 858 5686 858Q5669 858 5653 859Q5637 860 5620 862Q5604 863 5584 863ZM5683 359Q5655 359 5635 339Q5615 319 5615 291Q5615 260 5635 240Q5655 220 5683 220Q5714 220 5734 240Q5754 260 5754 291Q5754 319 5734 339Q5714 359 5683 359ZM6026 874Q5994 874 5964 866Q5935 857 5911 840Q5904 826 5900 796Q5897 766 5897 737Q5897 725 5914 725Q5921 725 5926 729Q5931 733 5933 738Q5950 782 5976 809Q6002 835 6035 835Q6063 835 6079 818Q6095 800 6095 777Q6095 750 6075 732Q6056 714 6022 695Q5991 678 5967 659Q5942 640 5928 616Q5914 591 5914 558Q5914 521 5933 493Q5952 465 5987 449Q6021 433 6066 433Q6098 433 6123 440Q6149 447 6159 454Q6167 464 6172 491Q6177 517 6177 546Q6177 555 6162 555Q6155 555 6148 551Q6141 547 6139 543Q6126 506 6106 487Q6086 468 6060 468Q6037 468 6018 482Q6000 497 6000 523Q6000 544 6018 561Q6035 578 6068 596Q6131 630 6159 660Q6187 691 6187 742Q6187 803 6145 838Q6103 874 6026 874ZM6470 874Q6410 874 6379 842Q6348 810 6348 749V518Q6348 510 6341 506Q6335 502 6316 501H6305Q6299 501 6295 492Q6291 482 6291 473Q6291 471 6292 468Q6294 464 6297 463Q6320 453 6344 435Q6368 418 6389 400Q6410 381 6424 368Q6431 363 6435 359Q6440 355 6446 355Q6454 355 6458 358Q6463 362 6461 372L6455 427Q6454 439 6460 443Q6467 447 6479 447H6597Q6600 447 6603 454Q6606 461 6606 468Q6606 481 6602 492Q6599 503 6594 503H6499Q6476 503 6467 508Q6459 513 6459 529V721Q6459 765 6476 787Q6493 810 6524 810Q6552 810 6567 805Q6581 800 6593 793Q6596 791 6598 791Q6603 791 6605 797Q6608 803 6608 810Q6608 815 6588 831Q6569 847 6537 860Q6506 874 6470 874ZM6897 874Q6838 874 6791 847Q6744 821 6716 774Q6688 727 6688 668Q6688 622 6706 580Q6724 538 6755 505Q6786 472 6828 453Q6870 433 6918 433Q6979 433 7028 462Q7076 490 7105 537Q7134 584 7134 640Q7134 702 7108 755Q7081 809 7029 842Q6976 874 6897 874ZM6917 835Q6942 835 6962 825Q6981 815 6993 794Q7005 773 7009 738Q7014 704 7014 664Q7014 611 7000 568Q6986 525 6961 499Q6936 473 6902 473Q6883 473 6867 479Q6852 486 6839 501Q6821 522 6815 558Q6808 595 6808 643Q6808 691 6822 735Q6837 779 6861 807Q6886 835 6917 835ZM7250 863Q7242 863 7236 860Q7230 856 7230 850Q7230 842 7236 838Q7243 834 7253 831Q7274 825 7282 817Q7291 808 7291 793V568Q7291 545 7284 529Q7278 514 7257 509Q7253 507 7249 504Q7245 500 7245 493Q7245 480 7256 477Q7286 469 7321 455Q7356 442 7380 429Q7385 426 7391 423Q7397 420 7400 420Q7408 420 7408 430Q7408 434 7408 448Q7407 462 7406 479Q7406 495 7405 508Q7405 514 7408 514Q7424 493 7444 475Q7464 457 7487 445Q7509 433 7532 433Q7561 433 7576 445Q7590 457 7590 475Q7590 489 7583 505Q7575 521 7563 533Q7552 544 7538 544Q7530 544 7521 540Q7512 537 7503 532Q7494 528 7484 524Q7475 520 7467 520Q7442 520 7422 539Q7402 557 7402 611V787Q7402 805 7415 814Q7428 824 7455 832Q7466 835 7471 838Q7477 842 7477 850Q7477 863 7459 863Q7429 863 7403 860Q7376 858 7350 858Q7333 858 7318 859Q7302 860 7286 862Q7270 863 7250 863ZM7679 863Q7671 863 7666 860Q7661 856 7661 850Q7661 842 7667 838Q7673 834 7681 832Q7705 826 7716 819Q7726 812 7726 795V578Q7726 546 7716 530Q7706 514 7682 510Q7677 509 7674 505Q7671 500 7671 494Q7671 480 7682 479Q7730 469 7765 451Q7801 434 7820 424Q7834 417 7838 417Q7849 417 7849 427Q7848 441 7845 465Q7842 490 7840 518Q7837 545 7837 569V794Q7837 809 7848 817Q7859 825 7883 832Q7891 835 7897 838Q7903 842 7903 850Q7903 862 7886 862Q7867 862 7850 861Q7832 860 7816 859Q7799 858 7781 858Q7764 858 7748 859Q7732 860 7715 862Q7699 863 7679 863ZM7778 359Q7750 359 7730 339Q7710 319 7710 291Q7710 260 7730 240Q7750 220 7778 220Q7809 220 7829 240Q7849 260 7849 291Q7849 319 7829 339Q7809 359 7778 359ZM8175 874Q8123 874 8081 847Q8039 820 8015 772Q7990 725 7990 666Q7990 601 8020 549Q8050 496 8099 465Q8149 434 8210 434Q8286 434 8338 482Q8348 491 8348 500Q8348 507 8340 518Q8332 529 8321 537Q8310 545 8302 545Q8294 545 8287 540Q8280 535 8273 529Q8248 509 8221 495Q8194 481 8175 481Q8134 481 8111 517Q8088 553 8088 625Q8088 674 8105 710Q8122 746 8153 766Q8184 786 8225 786Q8255 786 8276 777Q8298 767 8322 746Q8326 743 8329 741Q8333 738 8337 738Q8348 738 8348 754Q8348 758 8346 766Q8344 773 8338 782Q8327 802 8302 824Q8278 846 8246 860Q8214 874 8175 874ZM8543 874Q8519 874 8498 861Q8476 848 8463 827Q8450 806 8450 784Q8450 750 8470 729Q8490 707 8530 690L8623 650Q8643 642 8647 635Q8652 628 8652 609L8654 550Q8655 522 8642 505Q8630 488 8605 488Q8592 488 8578 493Q8564 498 8556 506Q8552 510 8550 516Q8549 523 8549 529Q8549 534 8550 542Q8550 549 8550 555Q8550 561 8535 570Q8520 579 8501 586Q8482 593 8469 593Q8462 593 8458 588Q8454 583 8454 576Q8454 560 8464 544Q8475 527 8498 508Q8523 487 8553 470Q8583 454 8611 444Q8640 434 8661 434Q8709 434 8738 465Q8767 497 8766 548L8761 762Q8760 784 8769 799Q8779 814 8793 814Q8814 814 8827 802Q8831 798 8834 798Q8839 798 8842 802Q8846 805 8846 810Q8846 821 8830 837Q8812 855 8792 864Q8771 874 8751 874Q8698 874 8665 819H8662Q8629 848 8601 861Q8574 874 8543 874ZM8598 814Q8612 814 8622 810Q8632 805 8639 797Q8643 792 8646 785Q8648 778 8649 765L8651 701Q8652 691 8649 687Q8646 684 8642 684Q8640 684 8636 685Q8632 685 8627 688Q8590 703 8574 720Q8558 737 8558 764Q8558 791 8571 803Q8584 814 8598 814ZM8925 863Q8917 863 8911 860Q8905 857 8905 851Q8905 843 8911 839Q8918 835 8928 831Q8943 826 8955 820Q8968 814 8968 793V305Q8968 277 8959 257Q8951 238 8926 233Q8916 231 8916 218Q8916 206 8925 204Q8950 199 8977 190Q9003 181 9027 172Q9050 163 9066 158Q9073 155 9076 155Q9081 155 9083 158Q9085 162 9085 165Q9085 173 9082 196Q9079 218 9079 256V792Q9079 813 9091 819Q9103 825 9118 830Q9128 834 9135 838Q9141 842 9141 850Q9141 856 9135 859Q9129 862 9121 862Q9102 862 9086 861Q9070 859 9054 859Q9039 858 9021 858Q9004 858 8990 859Q8975 860 8960 862Q8945 863 8925 863Z"],[5777,"M24 865Q12 865 4 862Q-4 858 -4 850Q-4 841 4 836Q11 831 23 827Q52 819 73 803Q95 786 108 757Q133 698 156 644Q179 589 200 535Q221 481 242 425Q264 369 286 307Q297 276 301 259Q305 242 308 234Q323 230 336 226Q349 222 365 216Q379 209 389 198Q399 187 404 181Q407 179 410 178Q413 178 416 183Q419 189 421 195Q423 201 425 208Q447 279 470 351Q494 424 517 495Q540 565 562 630Q583 694 601 748Q610 775 624 791Q637 807 654 815Q670 824 690 829Q703 832 710 837Q717 842 717 851Q717 857 711 860Q704 863 694 863Q676 863 648 862Q621 861 592 860Q563 858 540 858Q520 858 495 859Q471 860 446 861Q422 862 405 862Q395 862 387 858Q380 855 380 848Q380 840 388 835Q396 829 407 827Q443 821 459 808Q475 796 471 772Q468 755 462 731Q456 708 449 683Q443 657 436 636Q434 628 430 625Q426 621 415 621H235Q228 621 224 625Q220 630 218 639Q214 652 208 668Q203 685 197 702Q192 720 188 735Q183 750 181 761Q176 788 190 804Q205 819 241 828Q268 835 268 849Q268 855 262 858Q255 862 243 862Q220 862 195 860Q170 859 140 859Q110 859 81 862Q53 865 24 865ZM262 575H401Q415 575 415 569Q415 566 415 564Q414 562 413 558L343 327Q339 313 336 313Q334 313 329 326L245 558Q243 563 243 566Q243 571 249 573Q254 575 262 575ZM965 874Q905 874 874 842Q843 810 843 749V518Q843 510 836 506Q830 502 811 501H800Q794 501 790 492Q786 482 786 473Q786 471 787 468Q789 464 792 463Q815 453 839 435Q863 418 884 400Q905 381 919 368Q926 363 930 359Q935 355 941 355Q949 355 953 358Q958 362 956 372L950 427Q949 439 955 443Q962 447 974 447H1092Q1095 447 1098 454Q1101 461 1101 468Q1101 481 1097 492Q1094 503 1089 503H994Q971 503 962 508Q954 513 954 529V721Q954 765 971 787Q988 810 1019 810Q1047 810 1062 805Q1076 800 1088 793Q1091 791 1093 791Q1098 791 1100 797Q1103 803 1103 810Q1103 815 1083 831Q1064 847 1032 860Q1001 874 965 874ZM1193 863Q1185 863 1179 860Q1173 857 1173 851Q1173 843 1179 839Q1186 835 1196 831Q1211 826 1223 820Q1236 814 1236 793V305Q1236 277 1227 257Q1219 238 1194 233Q1184 231 1184 218Q1184 206 1193 204Q1218 199 1245 190Q1271 181 1295 172Q1318 163 1334 158Q1341 155 1344 155Q1349 155 1351 158Q1353 162 1353 165Q1353 173 1350 196Q1347 218 1347 256V792Q1347 813 1359 819Q1371 825 1386 830Q1396 834 1403 838Q1409 842 1409 850Q1409 856 1403 859Q1397 862 1389 862Q1370 862 1354 861Q1338 859 1322 859Q1307 858 1289 858Q1272 858 1258 859Q1243 860 1228 862Q1213 863 1193 863ZM1596 874Q1572 874 1551 861Q1529 848 1516 827Q1503 806 1503 784Q1503 750 1523 729Q1543 707 1583 690L1676 650Q1696 642 1700 635Q1705 628 1705 609L1707 550Q1708 522 1695 505Q1683 488 1658 488Q1645 488 1631 493Q1617 498 1609 506Q1605 510 1603 516Q1602 523 1602 529Q1602 534 1603 542Q1603 549 1603 555Q1603 561 1588 570Q1573 579 1554 586Q1535 593 1522 593Q1515 593 1511 588Q1507 583 1507 576Q1507 560 1517 544Q1528 527 1551 508Q1576 487 1606 470Q1636 454 1664 444Q1693 434 1714 434Q1762 434 1791 465Q1820 497 1819 548L1814 762Q1813 784 1822 799Q1832 814 1846 814Q1867 814 1880 802Q1884 798 1887 798Q1892 798 1895 802Q1899 805 1899 810Q1899 821 1883 837Q1865 855 1845 864Q1824 874 1804 874Q1751 874 1718 819H1715Q1682 848 1654 861Q1627 874 1596 874ZM1651 814Q1665 814 1675 810Q1685 805 1692 797Q1696 792 1699 785Q1701 778 1702 765L1704 701Q1705 691 1702 687Q1699 684 1695 684Q1693 684 1689 685Q1685 685 1680 688Q1643 703 1627 720Q1611 737 1611 764Q1611 791 1624 803Q1637 814 1651 814ZM2099 874Q2067 874 2037 866Q2008 857 1984 840Q1977 826 1973 796Q1970 766 1970 737Q1970 725 1987 725Q1994 725 1999 729Q2004 733 2006 738Q2023 782 2049 809Q2075 835 2108 835Q2136 835 2152 818Q2168 800 2168 777Q2168 750 2148 732Q2129 714 2095 695Q2064 678 2040 659Q2015 640 2001 616Q1987 591 1987 558Q1987 521 2006 493Q2025 465 2060 449Q2094 433 2139 433Q2171 433 2196 440Q2222 447 2232 454Q2240 464 2245 491Q2250 517 2250 546Q2250 555 2235 555Q2228 555 2221 551Q2214 547 2212 543Q2199 506 2179 487Q2159 468 2133 468Q2110 468 2091 482Q2073 497 2073 523Q2073 544 2091 561Q2108 578 2141 596Q2204 630 2232 660Q2260 691 2260 742Q2260 803 2218 838Q2176 874 2099 874ZM2646 864Q2637 864 2630 861Q2623 857 2623 851Q2623 836 2648 831Q2686 823 2702 809Q2718 795 2718 762V322Q2718 284 2705 266Q2693 248 2657 240Q2643 237 2637 232Q2631 226 2631 220Q2631 213 2637 210Q2644 206 2655 206Q2679 206 2699 206Q2720 207 2739 208Q2758 209 2778 209Q2800 209 2820 207Q2839 205 2860 203Q2880 201 2907 201Q3026 201 3097 251Q3168 301 3168 389Q3168 451 3142 503Q3117 556 3064 588Q3012 620 2932 620Q2907 620 2894 612Q2881 605 2881 596Q2881 590 2888 585Q2894 581 2899 581Q2908 581 2917 583Q2925 584 2942 584Q2989 584 3014 536Q3038 488 3038 408Q3038 320 3003 279Q2967 239 2907 239Q2879 239 2863 251Q2848 262 2848 287L2847 756Q2847 789 2863 806Q2880 822 2920 831Q2933 833 2939 837Q2945 842 2945 850Q2945 857 2940 860Q2934 863 2923 863Q2900 863 2876 862Q2852 860 2829 859Q2807 858 2787 858Q2765 858 2741 859Q2718 860 2694 862Q2670 864 2646 864ZM3282 863Q3274 863 3268 860Q3262 856 3262 850Q3262 842 3268 838Q3275 834 3285 831Q3306 825 3314 817Q3323 808 3323 793V568Q3323 545 3316 529Q3310 514 3289 509Q3285 507 3281 504Q3277 500 3277 493Q3277 480 3288 477Q3318 469 3353 455Q3388 442 3412 429Q3417 426 3423 423Q3429 420 3432 420Q3440 420 3440 430Q3440 434 3440 448Q3439 462 3438 479Q3438 495 3437 508Q3437 514 3440 514Q3456 493 3476 475Q3496 457 3519 445Q3541 433 3564 433Q3593 433 3608 445Q3622 457 3622 475Q3622 489 3615 505Q3607 521 3595 533Q3584 544 3570 544Q3562 544 3553 540Q3544 537 3535 532Q3526 528 3516 524Q3507 520 3499 520Q3474 520 3454 539Q3434 557 3434 611V787Q3434 805 3447 814Q3460 824 3487 832Q3498 835 3503 838Q3509 842 3509 850Q3509 863 3491 863Q3461 863 3435 860Q3408 858 3382 858Q3365 858 3350 859Q3334 860 3318 862Q3302 863 3282 863ZM3907 874Q3848 874 3801 847Q3754 821 3726 774Q3698 727 3698 668Q3698 622 3716 580Q3734 538 3765 505Q3796 472 3838 453Q3880 433 3928 433Q3989 433 4038 462Q4086 490 4115 537Q4144 584 4144 640Q4144 702 4118 755Q4091 809 4039 842Q3986 874 3907 874ZM3927 835Q3952 835 3972 825Q3991 815 4003 794Q4015 773 4019 738Q4024 704 4024 664Q4024 611 4010 568Q3996 525 3971 499Q3946 473 3912 473Q3893 473 3877 479Q3862 486 3849 501Q3831 522 3825 558Q3818 595 3818 643Q3818 691 3832 735Q3847 779 3871 807Q3896 835 3927 835ZM4219 1147Q4205 1147 4195 1143Q4185 1140 4185 1133Q4185 1126 4190 1121Q4195 1117 4202 1113Q4218 1107 4233 1095Q4248 1083 4261 1055Q4272 1033 4278 1000Q4284 968 4288 931Q4291 895 4292 861Q4293 827 4293 803V578Q4293 546 4283 530Q4272 514 4249 510Q4243 509 4241 504Q4238 500 4238 494Q4238 481 4248 479Q4295 469 4331 451Q4367 434 4386 424Q4392 421 4397 419Q4402 417 4404 417Q4414 417 4414 427Q4412 456 4408 499Q4404 542 4404 578L4405 769Q4405 800 4403 842Q4401 883 4393 928Q4386 972 4369 1012Q4356 1046 4330 1077Q4303 1108 4274 1128Q4245 1147 4219 1147ZM4343 359Q4315 359 4295 339Q4274 319 4274 291Q4274 260 4295 240Q4315 220 4343 220Q4373 220 4394 240Q4414 260 4414 291Q4414 319 4394 339Q4373 359 4343 359ZM4726 874Q4671 874 4629 846Q4587 818 4563 769Q4539 719 4539 656Q4539 595 4567 544Q4596 494 4644 464Q4692 434 4749 434Q4791 434 4824 452Q4857 469 4877 499Q4896 530 4896 568Q4896 604 4865 604H4662Q4648 604 4642 611Q4635 619 4635 639Q4635 681 4654 715Q4672 749 4703 769Q4734 789 4774 789Q4803 789 4827 777Q4852 766 4874 746Q4878 743 4881 741Q4884 738 4887 738Q4897 738 4897 750Q4897 764 4885 784Q4873 807 4851 828Q4828 849 4796 862Q4764 874 4726 874ZM4662 565H4733Q4759 565 4772 564Q4785 563 4797 560Q4802 559 4804 551Q4806 544 4806 534Q4806 507 4786 488Q4765 470 4735 470Q4714 470 4694 482Q4674 495 4661 514Q4648 533 4649 553Q4649 565 4662 565ZM5179 874Q5127 874 5085 847Q5043 820 5019 772Q4994 725 4994 666Q4994 601 5024 549Q5054 496 5103 465Q5153 434 5214 434Q5290 434 5342 482Q5352 491 5352 500Q5352 507 5344 518Q5336 529 5325 537Q5314 545 5306 545Q5298 545 5291 540Q5284 535 5277 529Q5252 509 5225 495Q5198 481 5179 481Q5138 481 5115 517Q5092 553 5092 625Q5092 674 5109 710Q5126 746 5157 766Q5188 786 5229 786Q5259 786 5280 777Q5302 767 5326 746Q5330 743 5333 741Q5337 738 5341 738Q5352 738 5352 754Q5352 758 5350 766Q5348 773 5342 782Q5331 802 5306 824Q5282 846 5250 860Q5218 874 5179 874ZM5631 874Q5571 874 5540 842Q5509 810 5509 749V518Q5509 510 5502 506Q5496 502 5477 501H5466Q5460 501 5456 492Q5452 482 5452 473Q5452 471 5453 468Q5455 464 5458 463Q5481 453 5505 435Q5529 418 5550 400Q5571 381 5585 368Q5592 363 5596 359Q5601 355 5607 355Q5615 355 5619 358Q5624 362 5622 372L5616 427Q5615 439 5621 443Q5628 447 5640 447H5758Q5761 447 5764 454Q5767 461 5767 468Q5767 481 5763 492Q5760 503 5755 503H5660Q5637 503 5628 508Q5620 513 5620 529V721Q5620 765 5637 787Q5654 810 5685 810Q5713 810 5728 805Q5742 800 5754 793Q5757 791 5759 791Q5764 791 5766 797Q5769 803 5769 810Q5769 815 5749 831Q5730 847 5698 860Q5667 874 5631 874Z"]]}, NAME = {"zh":"中外歷史動態輿圖計劃","en":"Animated Historical Atlas Project","ja":"動く世界史地図プロジェクト","ko":"움직이는 세계사 지도 프로젝트"}, LINE = {"zh":"《两度甲申：明清之际的中国与世界》是中外历史动态舆图计划的一部作品。","en":"Two Jiashen Years: China and the World is part of the Animated Historical Atlas Project.","ja":"『二度の甲申』は「動く世界史地図プロジェクト」の一環として制作されました。","ko":"『두 번의 갑신년』은 ‘움직이는 세계사 지도 프로젝트’의 일환으로 제작되었습니다."};
const root = document.documentElement, M = window.MJ, B = window.BOOK, lg = () => HALF[root.dataset.lang] ? root.dataset.lang : 'zh';
const box = k => MARK[k][0].split(' ').map(Number), svg = (vb, d, c, er = '') => `<svg class="${c}" viewBox="${vb}" aria-hidden="true"><path fill="currentColor"${er} d="${d}"/></svg>`;
const mark = k => svg(MARK[k][0], MARK[k][1], 'jh-m', ' fill-rule="evenodd"'), half = (l, i) => svg(`0 0 ${HALF[l][i][0]} 1000`, HALF[l][i][1], 'jh-n').replace('<svg', `<svg style="aspect-ratio:${HALF[l][i][0]}/1000"`);
/* 书封：图标的书脊接着中缝，计划名分在两边。年份略收小下移，给它让出地方 */
document.head.append(Object.assign(document.createElement('style'), { id: 'jh-css', textContent: `
#book .jh{position:absolute;z-index:1;left:0;right:0;top:calc(50% - 387*var(--u));height:calc(37*var(--u));color:var(--au);pointer-events:none}
#book .jh svg{position:absolute;top:50%;transform:translateY(-50%);display:block;overflow:visible}#book .jh .jh-m{left:50%;height:100%;aspect-ratio:48/34;transform:translate(-50%,-50%)}#book .jh .jh-n{height:calc(17.5*var(--u))}#book .jh .jh-n:nth-of-type(2){right:calc(50% + 40*var(--u))}#book .jh .jh-n:nth-of-type(3){left:calc(50% + 40*var(--u))}
#book.is-out .jh{opacity:0;transition:opacity .3s ease-out}
@container (min-aspect-ratio:9/10){#book .bk-n{font-size:calc(292*var(--u));top:calc(50% - 396*var(--u))}#book .bk-fold::after{top:max(0px,calc(50% - 352*var(--u)));height:calc(690*var(--u))}}
@container (max-aspect-ratio:9/10){#book .bk-n{font-size:calc(144*var(--u));top:calc(50% - 178*var(--u))}#book .jh{top:calc(50% - 412*var(--u));height:calc(23*var(--u))}#book .jh .jh-n{height:calc(12*var(--u))}#book .jh .jh-n:nth-of-type(2){right:calc(50% + 25*var(--u))}#book .jh .jh-n:nth-of-type(3){left:calc(50% + 25*var(--u))}}
@container (orientation:landscape) and (max-height:480px){#book .jh .jh-n{height:11px}}
#zuo .jh{display:flex;align-items:center;gap:26px;margin:2px 0 16px}#zuo .jh>.jh-m{flex:none;width:168px;color:#e2c482}#zuo .jh .h{margin:0!important}@media (max-width:560px){#zuo .jh{flex-direction:column;align-items:flex-start;gap:14px}#zuo .jh>.jh-m{width:132px}}
` }));
const inn = document.querySelector('#book .bk-in'), top = document.createElement('div'); top.className = 'jh'; top.dataset.raw = ''; top.setAttribute('role', 'img'); inn?.append(top);
/* 版权页：图标在作品名左边，再加一句说明它属于这个计划 */
const page = () => { const z = document.querySelector('#zuo .z'), h = z?.querySelector(':scope>.h'); if (!h) return; const d = document.createElement('div'), p = document.createElement('p'), l = lg(), zt = root.lang === 'zh-Hant'; d.className = 'jh'; d.innerHTML = mark('m'); h.before(d); d.append(h); p.dataset.raw = ''; let s = LINE[l]; try { if (zt && M?.han) s = M.tr?.(s) ?? s; } catch { /* 用简体 */ } p.textContent = s; d.after(p); };
const fill = () => { const l = lg(); top.innerHTML = mark('s') + half(l, 0) + half(l, 1); top.setAttribute('aria-label', NAME[l]); top.dataset.l = l; page(); };
fill(); new MutationObserver(fill).observe(root, { attributes: true, attributeFilter: ['data-lang', 'lang'] });
if (M) M.jihua = { draw(g, x, y, h, col = '#e2c482') { const l = lg(), [a, b, w, k] = box('s'), q = h / k, n = h * .5, t = n / 1000; g.save(); g.fillStyle = col; g.translate(x, y); g.save(); g.scale(q, q); g.translate(-a, -b); g.fill(new Path2D(MARK.s[1]), 'evenodd'); g.restore(); let X = w * q + n * .72; for (const i of [0, 1]) { g.save(); g.translate(X, (h - n) / 2); g.scale(t, t); g.fill(new Path2D(HALF[l][i][1])); g.restore(); X += HALF[l][i][0] * t + n * ({ en: .3, ko: .3, ja: .1 }[l] ?? .28); } g.restore(); return X; } };
})();

;
/* 实景：十一处第一视角的现场，从地图上走进去。
   画面在 shi/index.html 里另成一页，装进 #vw-fr，退出就整页撤掉；这里只管入口、过渡、说明与按钮。
   说明与译文在 shi/zi.json，第一次进实景时才取。素材由 _制作/合版_1227/配实景.py 配出。
   入口：城邑卡、大事卡、战役卡、战场页、“战场与风物”、图上的记号。译文随作品的语言走。 */
(() => {
'use strict';
const M = window.MJ, D = M.ban, $ = M.$, stage = $('stage'), vw = $('view'), { el, btn } = D, { clamp } = M;
/* fig 进来先用哪一套人物：1 明代原画　2 AI 仿明画，不写就是 2　vol 现场声音的大小　at 地　t 题　r 年号　g 公历　d 年月　span 图上记号出现的年份　kb 约要取多少　map 停留点对应的说明 */
const ALL = /*表*/[
  { id: "ningyuan", vol: .95, at: "宁远", t: "宁远城头", r: "天启六年正月二十四日", g: "1626年2月", d: 1626.14, span: [1625.6, 1627.2], ll: [120.71, 40.62], city: "宁远", battle: "ningyuan", event: ["ningyuan", "宁远之战"], kb: 5610, map: [0, 1, 3, 4, 2, 5], stops: 6, x: "宣德三年，明朝在山海关外筑宁远卫城。天启三年重筑，袁崇焕定下城墙的尺寸，墙高三丈二尺，城垛高六尺。次年完工，宁远遂成关外重镇。" },
  { id: "huxin", vol: 1.3, at: "杭州", t: "湖心亭看雪", r: "崇祯五年十二月", g: "1633年1月", d: 1633.03, span: [1632, 1634.5], ll: [120.17, 30.25], city: "杭州", tale: "huxin", kb: 4670, stops: 6, x: "崇祯五年十二月，杭州连下三天大雪，西湖上听不见人声鸟鸣。这天起更后，张岱乘一只小船，往湖心亭看雪。" },
  { id: "zhengyang", vol: 1.5, at: "北京", t: "正阳门外大街", r: "崇祯年间　三月午后", g: "1628—1644年", d: 1637.3, span: [1628.1, 1644.2], ll: [116.4, 39.9], city: "北京", kb: 10022, stops: 6, x: "正阳门外大街两旁，百姓搭棚开铺，由来已久。崇祯七年元宵夜，成国公朱纯臣家失火，官府随后拆除占街的棚房。御史金光辰上疏劝止，崇祯帝下旨停拆。" },
  { id: "jiashen", vol: 1.5, at: "北京", t: "甲申三月万岁山", r: "崇祯十七年三月十八日", g: "1644年4月", d: 1644.31, span: [1644.2, 1645.2], ll: [116.4, 39.9], city: "北京", event: ["beijing", "北京陷落"], kb: 5813, stops: 5, x: "十八日傍晚，宣武桥起火，内城方知外城已失。一更过后，太监入宫禀报，崇祯帝同王承恩登上万岁山。望见烽火照天，崇祯帝叹道：“苦我民耳。”在山上徘徊良久，方回乾清宫。" },
  { id: "amsterdam", one: 1, tale: "amsterdam", vol: 1.4, at: "阿姆斯特丹", t: "水坝广场", r: "1656年初夏", g: "1656年", d: 1656.45, span: [1655.6, 1658], ll: [4.89, 52.37], city: "阿姆斯特丹", kb: 7053, stops: 6, x: "初夏的上午，乘小船在水坝边上岸。鱼市上，卖鱼的妇人正把一条鲱鱼递给女仆。称量所里，工人往秤盘上添砝码。" },
  { id: "vienna", one: 1, tale: "vienna", battle: "vienna", event: ["vienna", "维也纳解围"], vol: 1.0, at: "维也纳", t: "维也纳城头", r: "1683年9月8日至12日", g: "1683年9月", d: 1683.69, span: [1683.5, 1684.3], ll: [16.37, 48.21], city: "维也纳", kb: 6719, stops: 7, x: "9月8日夜，城头的人仰望教堂塔上接连升起的求援火箭。四天后，守军在城头挥起帽子，三千翼骑兵正领头冲向奥斯曼军营。" },
  { id: "qinhuai", tale: "qinhuai", vol: 1.2, at: "南京", t: "秦淮灯船", r: "万历至崇祯　端午夜", g: "1573—1644年", d: 1630.45, span: [1573, 1644.4], ll: [118.79, 32.02], city: "南京", kb: 8660, stops: 7, one: 1, x: "南京秦淮河两岸的河房租金很贵，却天天有人租住。每年五月初五，城里人纷纷赶到河边看灯船。傍晚，灯船在河上聚齐，船上响起鼓声，桃叶渡口争着过河的人喊声不断。" },
  { id: "nagasaki", tale: "nagasaki", vol: 1.2, at: "长崎", t: "南蛮船来航", r: "庆长年间　夏日午后", g: "约1605年", d: 1605.5, span: [1596.8, 1615.5], ll: [129.87, 32.75], city: "长崎", kb: 9100, stops: 6, one: 1, x: "长崎于1571年开港。每年夏天，葡萄牙人乘大船从澳门来，用中国的生丝、绢织物、黄金、陶瓷和生药换取日本的白银。当时日本人称他们为“南蛮人”。" },
  {"id":"shanhai","at":"山海关","t":"山海关之战","r":"崇祯十七年四月二十二日","g":"1644年5月","x":"李自成亲率大顺军东征吴三桂。四月二十二日，吴三桂先与大顺军交战。午间风沙大作，清军乘势出击。","city":"山海关","ll":[119.75,40],"d":1644.405,"span":[1644.3,1644.9],"kb":3996,"one":1,"vol":1.15,"stops":5,"battle":"shanhai","event":["shanhai","山海关之战"]},
  {"id":"suzhou","at":"苏州","t":"晓关舟挤","r":"顺治三年　清晨","g":"1646年","x":"天刚亮，苏州城门外，等着过关的船挤满了河道。顺治三年，袁尚统把这一幕画进了《晓关舟挤图》。","city":"苏州","ll":[120.62,31.3],"d":1646.42,"span":[1645.9,1647.9],"kb":2877,"one":1,"vol":1.15,"stops":5},
  {"id":"rotterdam","at":"鹿特丹","t":"新马斯河畔","r":"十七世纪后半叶","g":"约1670年","x":"从新马斯河上看鹿特丹，先看见帆樯，帆樯背后才是高低相间的屋顶。沿岸走一段，能看见搬货的脚夫和等船的商人。","city":"鹿特丹","ll":[4.48,51.92],"d":1670.5,"span":[1666,1680],"kb":1979,"one":1,"vol":1.15,"stops":5}
]/*表*/;
/* 单文件版不列。设备缺少 WebGL 时，点入口也能看到原因 */
const LIST = location.protocol === 'file:' || window.MEDIA ? [] : ALL;
const WORD = { shi: '实景', load: '正在加载', network: '文件没下载好，请检查网络后重试。', webgl: '设备不支持或显存不足。请关闭其他页面后重试，或换台设备。', bad: '实景打不开，请重试或刷新页面。', son: '声音：开', soff: '声音：关', map: '返回地图', war: '返回战场' };
const WORDS = /*字*/{
  "实景": ["Walk-through", "実景", "현장"],
  "返回战场": ["Back to battle", "戦場へ戻る", "전장으로 돌아가기"],
  "正在加载": ["Loading", "読み込み中", "불러오는 중"],
  "重试": ["Retry", "再試行", "다시 시도"],
  "文件没下载好，请检查网络后重试。": ["Download failed. Check your connection and try again.", "ファイルを取得できませんでした。接続を確認して再試行してください。", "파일을 받지 못했습니다. 인터넷 연결을 확인한 뒤 다시 시도하세요."],
  "设备不支持或显存不足。请关闭其他页面后重试，或换台设备。": ["Graphics unavailable or out of video memory. Close other tabs and retry, or switch devices.", "端末が未対応か、ビデオメモリが不足しています。他のタブを閉じて再試行するか、別の端末をお使いください。", "기기가 지원하지 않거나 그래픽 메모리가 부족합니다. 다른 페이지를 닫고 다시 시도하거나 다른 기기를 사용하세요."],
  "实景打不开，请重试或刷新页面。": ["The scene couldn’t open. Try again or reload the page.", "実景を開けませんでした。再試行するか、ページを再読み込みしてください。", "현장을 열 수 없습니다. 다시 시도하거나 페이지를 새로 고치세요."],
  "明代原画": ["Ming originals", "明代の原画", "명대 원화"],
  "AI 仿明画": ["AI, Ming style", "AIによる明画風", "AI 명화풍"],
  "人物图像来源": ["Source of the figures", "人物画像の出典", "인물 그림의 출처"],
  "只看实景": ["Scene only", "実景のみ", "현장만 보기"],
  "1626年2月": ["February 1626", "1626年2月", "1626년 2월"],
  "1633年1月": ["January 1633", "1633年1月", "1633년 1월"],
  "1644年4月": ["April 1644", "1644年4月", "1644년 4월"],
  "1628—1644年": ["1628–1644", "1628～1644年", "1628~1644년"],
  "战场、风物与实景": ["Battles, daily life, and walk-throughs", "戦場・風物・実景", "전장, 풍물, 현장"],
  "崇祯十七年三月十八日": ["Chongzhen 17, 3rd month, 18th day", "崇禎十七年三月十八日", "숭정 17년 3월 18일"],
  "天启六年正月二十四日": ["Tianqi 6, 1st month, 24th day", "天啓六年正月二十四日", "천계 6년 정월 24일"],
  "崇祯年间　三月午后": ["Chongzhen reign, an afternoon in the 3rd month", "崇禎年間　三月の午後", "숭정 연간  3월 오후"],
  "湖心亭看雪": ["Viewing Snow from Huxin Pavilion", "湖心亭で雪を見る", "호심정에서 본 눈"],
  "崇祯五年十二月，杭州连下三天大雪，西湖上听不见人声鸟鸣。这天起更后，张岱乘一只小船，往湖心亭看雪。": ["In Chongzhen 5, 12th month, heavy snow fell on Hangzhou for three days. On West Lake no voice could be heard, not even a bird. That evening, after the first watch, Zhang Dai took a small boat to Huxin Pavilion to see the snow.", "崇禎五年十二月、杭州に三日続けて大雪が降った。西湖には人の声も鳥の声も聞こえない。その日の初更過ぎ、張岱は小舟に乗り、湖心亭へ雪を見に出かけた。", "숭정 5년 12월, 항주에 사흘 동안 큰눈이 내렸다. 서호에는 사람 소리도 새소리도 들리지 않았다. 이날 초경이 지난 뒤 장대는 작은 배를 타고 눈을 보러 호심정으로 떠났다."],
  "甲申三月万岁山": ["Wansui Hill, Spring 1644", "甲申三月の万歳山", "갑신년 3월의 만세산"],
  "十八日傍晚，宣武桥起火，内城方知外城已失。一更过后，太监入宫禀报，崇祯帝同王承恩登上万岁山。望见烽火照天，崇祯帝叹道：“苦我民耳。”在山上徘徊良久，方回乾清宫。": ["At dusk on the 18th a fire at Xuanwu Bridge told the inner city that the outer city had fallen. After the first watch a eunuch brought word to the palace, and the Chongzhen Emperor climbed Wansui Hill with Wang Chengen. Seeing the beacon fires light the sky, he sighed over the suffering of his people. He lingered a long while before returning to the Palace of Heavenly Purity.", "十八日の夕方、宣武橋に火の手が上がり、内城はようやく外城の陥落を知った。初更過ぎ、太監が宮中に知らせ、崇禎帝は王承恩とともに万歳山に登った。戦火が空を照らすのを見て、民を苦しめたと嘆いた。長く山上をさまよい、乾清宮へ戻った。", "18일 저녁 선무교에 불이 나고서야 내성은 외성이 무너진 것을 알았다. 초경이 지나 태감이 궁에 알리자 숭정제는 왕승은과 함께 만세산에 올랐다. 불길이 하늘을 비추는 것을 보고 백성이 고생한다며 탄식했다. 산 위에서 오래 서성이다가 건청궁으로 돌아갔다."],
  "宁远城头": ["On the Walls of Ningyuan", "寧遠の城壁", "영원성 위에서"],
  "宣德三年，明朝在山海关外筑宁远卫城。天启三年重筑，袁崇焕定下城墙的尺寸，墙高三丈二尺，城垛高六尺。次年完工，宁远遂成关外重镇。": ["In Xuande 3 the Ming built the garrison town of Ningyuan beyond Shanhai Pass. It was rebuilt in Tianqi 3. Yuan Chonghuan set the dimensions: walls three zhang two chi high, with battlements of six chi. The work was finished the next year, and Ningyuan became a stronghold beyond the pass.", "宣徳三年、明は山海関の外に寧遠衛城を築いた。天啓三年に築き直し、袁崇煥が寸法を定めた。城壁の高さは三丈二尺、女墻は六尺。翌年に完成し、寧遠は関外の要衝となった。", "선덕 3년에 명은 산해관 밖에 영원위성을 쌓았다. 천계 3년에 다시 쌓으면서 원숭환이 성벽의 치수를 정했다. 성벽 높이는 석 길 두 자, 여장 높이는 여섯 자였다. 이듬해 완공되어 영원은 관외의 요충이 되었다."],
  "正阳门外大街": ["The Street Outside Zhengyang Gate", "正陽門外の大街", "정양문 밖 큰길"],
  "正阳门外大街两旁，百姓搭棚开铺，由来已久。崇祯七年元宵夜，成国公朱纯臣家失火，官府随后拆除占街的棚房。御史金光辰上疏劝止，崇祯帝下旨停拆。": ["People had long put up sheds and kept shops on both sides of the street outside Zhengyang Gate. On the Lantern Festival night of Chongzhen 7 the house of Zhu Chunchen, Duke of Chengguo, caught fire. Officials then tore down sheds that stood in the street. The censor Jin Guangchen protested, and the emperor ordered a halt.", "正陽門外の大街の両側では、昔から人々が小屋を建てて店を開いていた。崇禎七年の元宵の夜、成国公朱純臣の屋敷が火事になり、役所は街路をふさぐ小屋を取り壊した。御史の金光辰が上奏していさめ、崇禎帝は取り壊しをやめさせた。", "정양문 밖 큰길 양쪽에서는 오래전부터 백성들이 가건물을 짓고 가게를 열었다. 숭정 7년 원소절 밤 성국공 주순신의 집에 불이 나자 관청은 길을 차지한 가건물을 헐었다. 어사 김광진이 상소해 말렸고 숭정제는 철거를 멈추게 했다."],
  "水坝广场": ["Dam Square", "ダム広場", "담 광장"],
  "1656年初夏": ["Early summer 1656", "1656年初夏", "1656년 초여름"],
  "1656年": ["1656", "1656年", "1656년"],
  "初夏的上午，乘小船在水坝边上岸。鱼市上，卖鱼的妇人正把一条鲱鱼递给女仆。称量所里，工人往秤盘上添砝码。": ["On an early summer morning, step ashore from a small boat at the dam. At the fish market, a woman hands a herring to a maid. Inside the Waag, a workman adds weights to the scales.", "初夏の午前、小舟でダムのたもとに着く。魚市では魚売りの女性が女中にニシンを一尾手渡している。ワーグでは、職人が天秤の皿に分銅を足している。", "초여름 아침, 작은 배를 타고 댐 옆 부두에 내린다. 생선 시장에서는 상인이 하녀에게 청어 한 마리를 건넨다. 계량소에서는 일꾼이 저울판에 추를 더 얹고 있다."],
  "维也纳城头": ["On the Walls of Vienna", "ウィーンの城壁の上", "빈 성벽 위"],
  "1683年9月8日至12日": ["September 8–12, 1683", "1683年9月8日〜12日", "1683년 9월 8일~12일"],
  "1683年9月": ["September 1683", "1683年9月", "1683년 9월"],
  "9月8日夜，城头的人仰望教堂塔上接连升起的求援火箭。四天后，守军在城头挥起帽子，三千翼骑兵正领头冲向奥斯曼军营。": ["On the night of September 8, people on the walls watch rocket after rocket rise from the church tower, calling for help. Four days later, the defenders wave their hats as 3,000 winged hussars lead the charge toward the Ottoman camp.", "9月8日の夜、城壁の上から人々が見上げる先に、教会の塔から救援を求める信号弾が次々と上がる。四日後、三千の有翼騎兵が先頭に立ってオスマン軍の陣営に突撃し、守備兵たちは城壁の上で帽子を振る。", "9월 8일 밤, 성벽 위의 사람들이 교회 탑에서 잇달아 솟아오르는 구원 요청 신호탄을 올려다본다. 나흘 뒤, 후사리아 3천 명이 앞장서서 오스만군 진영으로 돌격하자 수비병들이 성벽 위에서 모자를 흔든다."],
  "秦淮灯船": ["Lantern Boats on the Qinhuai", "秦淮河の灯船", "친화이허의 등불 밝힌 배들"],
  "万历至崇祯　端午夜": ["Wanli to Chongzhen reigns　Night of the Dragon Boat Festival", "万暦年間から崇禎年間　端午の夜", "만력 연간부터 숭정 연간까지　단옷날 밤"],
  "1573—1644年": ["1573–1644", "1573～1644年", "1573~1644년"],
  "南京秦淮河两岸的河房租金很贵，却天天有人租住。每年五月初五，城里人纷纷赶到河边看灯船。傍晚，灯船在河上聚齐，船上响起鼓声，桃叶渡口争着过河的人喊声不断。": ["The riverside houses along the Qinhuai in Nanjing were expensive to rent, yet never stood empty. On the fifth day of the fifth month each year, people from across the city flocked to the river to see the lantern boats. By dusk the boats had gathered, drums sounded on board, and the cries of people jostling for a crossing at Taoye Ferry filled the air.", "南京の秦淮河の両岸に並ぶ河房は、家賃が高くても借り手のない日はなかった。毎年五月五日には、町の人々が灯船を見に川辺に押し寄せた。夕暮れには灯船が出そろい、船上で太鼓が鳴り、桃葉渡では先を争って川を渡ろうとする人々の声が絶えなかった。", "난징 친화이허 양안의 강변 집들은 집세가 비쌌지만 하루도 비는 날이 없었다. 해마다 음력 오월 초닷새가 되면 사람들은 등불을 밝힌 배를 구경하러 강가로 몰려들었다. 해 질 무렵 배들이 다 모이면 배 위에서 북소리가 울리고, 타오예두 나루에서는 먼저 강을 건너려는 사람들의 외침이 끊이지 않았다."],
  "南蛮船来航": ["Arrival of a Nanban Ship", "南蛮船来航", "남만선의 입항"],
  "庆长年间　夏日午后": ["Keichō era　A summer afternoon", "慶長年間　夏の午後", "게이초 연간　여름날 오후"],
  "约1605年": ["c. 1605", "1605年頃", "1605년 무렵"],
  "长崎于1571年开港。每年夏天，葡萄牙人乘大船从澳门来，用中国的生丝、绢织物、黄金、陶瓷和生药换取日本的白银。当时日本人称他们为“南蛮人”。": ["Nagasaki opened to trade in 1571. Each summer the Portuguese sailed from Macao in a great ship, bringing Chinese raw silk, silk fabrics, gold, ceramics and medicinal ingredients to exchange for Japanese silver. The Japanese called them Nanbanjin, or “southern barbarians.”", "長崎は1571年に開港した。毎年夏になると、ポルトガル人がマカオから大船で来航し、中国産の生糸、絹織物、金、陶磁器、生薬を日本の銀と交換した。当時、日本では彼らを「南蛮人」と呼んだ。", "나가사키는 1571년에 개항했다. 해마다 여름이면 포르투갈인들이 마카오에서 큰 배를 타고 와 중국산 생사, 견직물, 금, 도자기, 생약을 일본의 은과 맞바꾸었다. 당시 일본인들은 이들을 ‘남만인’이라고 불렀다."],
  "长崎": ["Nagasaki", "長崎", "나가사키"],
  "山海关":["Shanhai Pass","山海関","산해관"],"山海关之战":["Battle of Shanhai Pass","山海関の戦い","산해관 전투"],"崇祯十七年四月二十二日":["Chongzhen 17, fourth month, day 22","崇禎十七年四月二十二日","숭정 17년 4월 22일"],"1644年5月":["May 1644","1644年5月","1644년 5월"],"李自成亲率大顺军东征吴三桂。四月二十二日，吴三桂先与大顺军交战。午间风沙大作，清军乘势出击。":["Li Zicheng led the Shun army east against Wu Sangui. On the twenty-second day of the fourth month Wu’s men engaged first. At midday a sandstorm rose and the Qing attacked.","李自成は大順軍を率いて東に進んだ。四月二十二日、まず呉三桂の軍と交戦。昼に砂塵が舞い、清軍が攻め込んだ。","이자성이 대순군을 이끌고 동쪽으로 나아갔다. 4월 22일 오삼계 군과 먼저 싸웠다. 한낮에 모래바람이 일자 청군이 공격했다."],"苏州":["Suzhou","蘇州","쑤저우"],"晓关舟挤":["Boats at the Water Gate","暁の水門","새벽 수문에 몰린 배"],"顺治三年　清晨":["Dawn, Shunzhi 3","順治三年　明け方","순치 3년 새벽"],"1646年":["1646","1646年","1646년"],"天刚亮，苏州城门外，等着过关的船挤满了河道。顺治三年，袁尚统把这一幕画进了《晓关舟挤图》。":["At daybreak, boats waiting to pass the gate crowded the canal outside Suzhou. Yuan Shangtong painted the scene in 1646.","夜明けの蘇州。関を通る船で城外の川が埋まる。順治三年、袁尚統はこの光景を『暁関舟擠図』に描いた。","날이 밝자 쑤저우 성문 밖으로 배가 몰려들었다. 순치 3년 원상통은 이 풍경을 〈효관주제도〉에 그렸다."],"鹿特丹":["Rotterdam","ロッテルダム","로테르담"],"新马斯河畔":["On the Nieuwe Maas","新マース川の岸辺","니우어마스 강변"],"十七世纪后半叶":["Late seventeenth century","十七世紀後半","17세기 후반"],"约1670年":["c. 1670","1670年頃","1670년경"],"从新马斯河上看鹿特丹，先看见帆樯，帆樯背后才是高低相间的屋顶。沿岸走一段，能看见搬货的脚夫和等船的商人。":["Seen from the Nieuwe Maas, Rotterdam is a line of masts with uneven roofs behind. On the quay, porters pass merchants waiting for ships.","新マース川から見るロッテルダム。帆柱の向こうに高低のある屋根が連なる。岸壁には荷を運ぶ人や船を待つ商人の姿がある。","니우어마스강에서 로테르담을 바라보면 돛대 너머로 높낮이가 다른 지붕들이 보인다. 부두에선 짐꾼들이 배를 기다리는 상인 곁을 지난다."]
}/*字*/;
const words = () => ['en', 'ja', 'ko'].forEach((l, i) => { const d = window.LANG?.[l]?.d; if (d) for (const o of [WORDS, zi?.t]) for (const k in o || {}) if (!d.has(k)) d.set(k, o[k][i]); });
let zi = null; words(); { const w0 = D.words; D.words = () => { w0(); words(); }; }

/* 走动、查看、导览、平面图、拍照和去别处用的字，键名对应四种文字：中、英、日、韩 */
const UI = /*用*/{"roam": ["点击画面，按 WASD 走动，按 Esc 放开鼠标", "Click to look around. WASD moves, Esc releases the mouse.", "画面をクリック、WASD で歩く、Esc でマウスを解除", "화면 클릭 후 WASD로 이동, Esc로 마우스 해제"], "aboard": ["点击画面转头看，按 Esc 放开鼠标", "Click to look around. Esc releases the mouse.", "画面をクリックして見回す。Esc でマウスを解除", "화면 클릭 후 둘러보기, Esc로 마우스 해제"], "fold": ["收起说明", "Hide caption", "説明を閉じる", "설명 접기"], "waitAct": ["稍候可再试", "Available again shortly", "まもなく再開", "잠시 후 다시 시도"], "scoreOff": ["只关配乐，保留环境声", "Mute music and keep ambient sounds", "音楽だけを消す", "배경 음악만 끄기"], "scoreOn": ["开启实景配乐", "Play scene music", "音楽を流す", "배경 음악 켜기"], "bothOn": ["开启环境声和配乐", "Play sound and music", "環境音と音楽を流す", "환경음과 배경 음악 켜기"], "soundBoth": ["环境声与配乐总开关", "All scene audio", "すべての音声", "장면 전체 소리"], "travel": ["前往", "Travel", "行く", "이동"], "spotsLabel": ["沿途各处", "Stops", "立ち寄り先", "지점"],"act_jian": ["递箭", "Pass arrows", "矢を渡す", "화살 건네기"], "act_bei": ["推下被褥", "Push quilt over", "布団を押し落とす", "이불 밀어 떨어뜨리기"], "act_luo": ["敲锣", "Strike gong", "銅鑼を鳴らす", "징 치기"], "act_dun": ["蹲下", "Crouch", "しゃがむ", "웅크리기"], "act_qi": ["起身", "Stand up", "立ち上がる", "일어서기"], "o_zhen": ["炮响时微震", "Cannon shake", "砲撃時の揺れ", "포격 시 화면 흔들림"], "o_yan": ["扑面硝烟", "Drifting gunsmoke", "吹き寄せる硝煙", "밀려오는 포연"], "o_cong": ["从头看", "Watch from the start", "初めから見る", "처음부터 보기"], "k_again": ["重看操作提示", "Review controls", "操作説明をもう一度", "조작법 다시 보기"], "k_dun": ["蹲下 / 起身", "Crouch / Stand up", "しゃがむ / 立つ", "웅크리기 / 일어서기"], "o_zhan": ["攻城战", "Siege", "攻城戦", "공성전"], "start": ["点击画面开始走动", "Click to start walking", "画面をクリックすると歩き始める", "화면을 클릭하면 걷기 시작한다."], "startTouch": ["用左下角摇杆走动，滑动画面转头", "Walk with the lower-left stick. Swipe to look around.", "左下のスティックで歩き、スワイプで向きを変える", "왼쪽 아래 스틱으로 걷고 화면을 밀어 시선을 돌린다."], "ops": ["操作", "Controls", "操作", "조작"], "look_lock": ["移动鼠标", "Move the mouse", "マウスを動かす", "마우스 이동"], "look_drag": ["按住拖动", "Click and drag", "ドラッグする", "마우스 드래그"], "look": ["转头方式", "Look controls", "視点の操作方法", "시선 조작 방식"], "sens": ["灵敏度", "Sensitivity", "感度", "감도"], "bob": ["走动时画面起伏", "Head bob while walking", "歩行時の画面の揺れ", "걸을 때 화면 흔들림"], "on": ["开", "On", "オン", "켜기"], "off": ["关", "Off", "オフ", "끄기"], "k_move": ["走动", "Walk", "歩く", "걷기"], "k_look": ["转头", "Look around", "見回す", "둘러보기"], "k_run": ["快走", "Walk faster", "早歩き", "빠르게 걷기"], "k_act": ["查看或动手", "Inspect or use", "調べる・操作する", "살펴보기 또는 조작하기"], "k_follow": ["跟随", "Follow", "ついて行く", "따라가기"], "k_spots": ["前往停留点", "Go to a stop", "立ち寄り地点へ移動", "경유지로 이동"], "k_tour": ["导览", "Guided tour", "ガイドツアー", "자동 안내"], "k_map": ["平面图", "Plan view", "平面図", "평면도"], "k_photo": ["拍照", "Take a photo", "写真を撮る", "사진 찍기"], "k_hide": ["收起文字", "Hide text", "文字を隠す", "글 숨기기"], "k_tele": ["望远", "Zoom in", "遠くを見る", "멀리 보기"], "k_free": ["放开鼠标", "Release cursor", "マウスの固定を解除", "마우스 잠금 해제"], "touch_move": ["用左下角摇杆走动", "Walk with the lower-left stick", "左下のスティックで歩く", "왼쪽 아래 스틱으로 걷는다."], "touch_look": ["滑动画面转头", "Swipe to look around", "スワイプで向きを変える", "화면을 밀어 시선을 돌린다."], "touch_tele": ["双指张开拉近", "Spread two fingers to zoom in", "指を2本広げて拡大する", "두 손가락을 벌려 확대한다."], "touch_tap": ["点按人或物查看说明", "Tap a person or object for details", "人や物をタップして説明を見る", "사람이나 물건을 탭하면 설명이 나온다."], "act": ["动手", "Try it", "自分でやってみる", "직접 해 보기"], "act_pao": ["点燃引线", "Light the fuse", "導火線に火をつける", "도화선에 불붙이기"], "act_gu": ["击鼓", "Beat the drum", "太鼓をたたく", "북 치기"], "follow": ["跟随", "Follow", "ついて行く", "따라가기"], "unfollow": ["停止跟随", "Stop following", "ついて行くのをやめる", "따라가기 중지"], "tour": ["导览", "Guided tour", "ガイドツアー", "자동 안내"], "tour_on": ["按空格键停止导览", "Press Space to stop the tour", "スペースキーでツアーを停止", "스페이스바를 누르면 안내가 멈춘다."], "map": ["平面图", "Plan view", "平面図", "평면도"], "shot": ["拍照", "Take a photo", "写真を撮る", "사진 찍기"], "shot_done": ["照片已保存", "Photo saved", "写真を保存しました", "사진이 저장되었다."], "shot_title": ["在照片一角加上题名和网址", "Add the title and URL in one corner", "写真の隅に題名とURLを入れる", "사진 한쪽 모서리에 제목과 URL 표시"], "nolock": ["按住鼠标拖动画面即可转头", "Click and drag to look around", "画面をドラッグして向きを変える", "마우스 버튼을 누른 채 화면을 끌어 시선을 돌린다."], "src": ["出处", "Source", "出典", "출처"], "qu": ["可去的地方", "Destinations", "行き先", "갈 수 있는 곳"], "to_map": ["返回地图", "Back to map", "地図に戻る", "지도로 돌아가기"], "esc_map": ["按 Esc 停在地图上", "Press Esc to stop on the map", "Escキーで地図上の移動を停止", "Esc 키를 누르면 지도에서 이동을 멈춘다."], "arrive": ["到{y}的{p}", "Arriving in {p}, {y}", "{y}の{p}へ", "{y}의 {p}에 도착한다."], "way_road": ["上路", "Take the road", "陸路で行く", "육로로 가기"], "way_ship": ["上船", "Board a boat", "船に乗る", "배 타기"], "way_horse": ["骑马", "Ride a horse", "馬に乗る", "말 타기"], "near": ["查看", "Inspect", "調べる", "살펴보기"], "do": ["动手", "Use", "操作する", "조작하기"],"act_signal":["看骑兵突进","Watch the charge","騎兵の突撃を見る","기병 돌격 보기"],"act_lift":["吊起货包","Hoist the bales","荷を揚げる","짐 들어 올리기"],"act_push":["把船撑开","Push off","竿で離す","배 밀어내기"],"done_trip":["收起去处","Close destinations","行き先を閉じる","목적지 닫기"]}/*用*/; for (const k in UI) { WORD[k === 'map' ? 'plan' : k] = UI[k][0]; if (!WORDS[UI[k][0]]) WORDS[UI[k][0]] = UI[k].slice(1); } words();
const lang = () => ['zh', 'en', 'ja', 'ko'].indexOf(document.documentElement.dataset.lang || 'zh'), tr = t => { const l = document.documentElement.dataset.lang; return l && l !== 'zh' && window.LANG?.[l]?.d?.get(t) || t; }, say4 = (k, o = {}) => { let t = UI[k]?.[Math.max(0, lang())] || ''; for (const q in o) t = t.replace('{' + q + '}', o[q]); return t; };

/* ---------- 版面 ---------- */
document.head.append(Object.assign(el('style'), { textContent: `
#view{opacity:0;transition:opacity .5s;overflow:hidden}#view.in{opacity:1}#view.out{transition-duration:.6s;pointer-events:none}
#vw-bg{position:absolute;inset:0;background:#090f1d center/cover no-repeat;transition:opacity 1.1s}#view.on #vw-bg{opacity:0;pointer-events:none}#vw-bg::after{content:"";position:absolute;inset:0;background:rgba(9,15,29,.42)}
#vw-fr{position:absolute;inset:0}#vw-fr iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;opacity:0;transition:opacity .9s}#view.on #vw-fr iframe{opacity:1}
#vw-load{position:absolute;left:50%;top:50%;width:min(240px,60cqw);transform:translate(-50%,-50%);display:grid;justify-items:center;gap:14px;transition:opacity .4s;color:var(--ivory)}#vw-load p{margin:0;font-size:15px;line-height:24px;text-align:center;text-wrap:balance;text-shadow:0 0 6px #090f1d,0 0 2px #090f1d}#vw-load i{display:block;width:100%;height:2px;background:rgba(247,239,220,.22)}#vw-load i::after{content:"";display:block;height:100%;width:var(--p,0%);background:var(--jin,#e2c482);transition:width .3s}
#stage #vw-load button{min-width:112px;height:44px;padding:0 20px;border:1px solid var(--jin,#e2c482);background:rgba(13,21,39,.9);color:var(--jin,#e2c482);font-size:15px}#view.on:not(.busy,.note) #vw-load{opacity:0;pointer-events:none}#view.on.note #vw-load{top:auto;bottom:calc(var(--foot,56px) + 14px);width:max-content;max-width:86cqw;transform:translate(-50%,0);padding:8px 16px;background:var(--ka);box-shadow:0 0 0 1px var(--xi);pointer-events:none;z-index:2}#view.on.note #vw-load :is(i,button){display:none}#view.on.note #vw-load p{display:block}#view.on.busy #vw-load p{display:none}#view.on.busy #vw-load{top:auto;bottom:calc(var(--foot,56px) + 10px);transform:translate(-50%,0)}#view.bad #vw-load i{display:none}
#stage #vw-bar{justify-content:flex-start;gap:0 24px}#vw-steps{display:flex;gap:0 20px;min-width:0;flex:1 1 auto}#stage #vw-steps button{position:relative;color:var(--mute)!important;height:40px;line-height:40px}#stage #vw-steps button[aria-current]{color:var(--ivory)!important}#stage #vw-steps button:hover{color:var(--au)!important}#vw-steps button::before{content:"";position:absolute;left:0;right:0;top:-7px;height:2px;background:var(--jin,#e2c482);transform:scaleX(0);transition:transform .25s}#vw-steps button[aria-current]::before{transform:none}
#vw-opts{margin-left:auto;flex:none;align-items:center}#vw-ver{display:flex;gap:0 14px;padding-right:22px;border-right:1px solid var(--xi,rgba(226,196,130,.35))}#stage #vw-ver button[aria-pressed=false]{color:var(--mute)!important}#stage #vw-ver button[aria-pressed=true]{color:var(--au)!important}#view:not(.on) :is(#vw-steps,#vw-keys,#vw-ver,#vw-src,#vw-snd,#vw-bare){visibility:hidden}
#stage #vw-leaf{cursor:pointer}#stage #vw-leaf.off{opacity:0;pointer-events:none}#view:not(.on) #vw-leaf{opacity:0;pointer-events:none}
@container (min-width:560px){#stage #vw-steps button{flex:none;word-break:keep-all}:root:is(.hz,[data-lang=ja]) #stage #vw-steps button{font-size:14px!important}}
#stage #vw-bar.k1{gap:0 18px}.k1 #vw-steps{gap:0 14px}#stage .k1 #vw-opts{gap:0 16px}#stage .k1 #vw-ver{gap:0 10px;padding-right:15px}#stage #vw-bar.k1 button:not(#vw-prev,#vw-next){font-size:14px!important}#stage .k1 .ic{display:none}
@container (min-width:560px){#stage #vw-bar.k2{flex-wrap:wrap;gap:0 18px}#stage .k2 #vw-steps{flex:1 0 calc(100% - 110px)}}
@container (max-width:559px){#stage #vw-bar{gap:0 12px;padding:6px 12px!important}#stage #vw-keys{display:none}#stage #vw-steps{flex:0 0 100%;justify-content:space-between;gap:6px;padding-top:6px}#stage #vw-steps button{flex:1;font-size:0!important;height:22px;min-width:0}#vw-steps button::before{top:4px;height:3px;transform:none;background:rgba(247,239,220,.26)}#stage #vw-steps button[aria-current]::before{background:var(--jin,#e2c482)}#vw-steps button::after{content:"";position:absolute;inset:-12px 0 -6px}#stage #vw-opts{flex:1;margin:0;gap:0 12px;justify-content:space-between}#stage #vw-ver{gap:0 10px;padding-right:12px}#stage #vw-bar button{font-size:13.5px;padding:0;height:44px;line-height:44px}#stage #vw-bar .ic,#stage #vw-bar #vw-bare{display:none}:root:is(.hz,[data-lang=ja]) #stage #vw-opts button{font-size:12px}:root:is(.hz,[data-lang=ja]) #stage #vw-opts,:root:is(.hz,[data-lang=ja]) #stage #vw-ver{gap:0 8px}}
@container (max-height:460px) and (min-width:560px){#stage #vw-keys,#stage #vw-bar .ic,#stage #vw-bar #vw-bare{display:none}#stage #vw-bar#vw-bar{min-height:44px;padding-top:0!important;padding-bottom:0!important;gap:0 14px}#stage #vw-steps#vw-steps{gap:0 11px}#stage #vw-bar#vw-bar button:not(#vw-prev,#vw-next){font-size:12.5px!important;height:44px;line-height:44px}#stage #vw-steps button::before{top:0}#stage #vw-opts#vw-opts{gap:0 12px}#stage #vw-ver#vw-ver{gap:0 9px;padding-right:11px}}
body.heng #stage#stage #vw-leaf{left:0!important;right:0!important;width:auto!important;bottom:var(--foot,44px)!important;max-height:104px!important;padding:8px var(--M) 9px!important;border-top:1px solid var(--jin)!important}body.heng #stage#stage #vw-page{display:grid;grid-template-columns:minmax(96px,max-content) 1fr;gap:0 20px;align-items:start;max-height:none}body.heng #stage#stage #vw-r{grid-column:1;line-height:18px!important;max-width:22cqw}body.heng #stage#stage #vw-t{grid-column:1;font-size:18px!important;line-height:24px!important;max-width:22cqw}body.heng #stage#stage #vw-x{grid-column:2;grid-row:1/span 2;margin:0!important;font-size:14px!important;line-height:21px!important}
#stage #vw-back{position:absolute;right:var(--M);bottom:var(--M);width:44px;height:44px;display:none;place-items:center;background:none;border:0;opacity:.5;transition:opacity .3s;z-index:3}#view.on.bare #vw-back{display:grid}#stage #vw-back:is(:hover,:focus-visible){opacity:1}#vw-back svg{width:22px;height:22px;stroke:#f7efdc;stroke-width:1.6;fill:none;filter:drop-shadow(0 0 2px #090f1d) drop-shadow(0 0 1px #090f1d)}
#stage .shi-go{margin-inline-start:8px;padding:0 7px;height:20px;line-height:18px;font-size:12px;border:1px solid var(--jin,#e2c482);color:var(--jin,#e2c482);background:none;vertical-align:1px;white-space:nowrap}#stage .shi-go:hover{background:rgba(226,196,130,.16)}
#juan#juan .xi.shi{display:inline-block;white-space:nowrap;margin-inline-end:14px}:root.hz #juan#juan .xi.shi{white-space:normal}#ka .xi.shi{margin-inline-end:12px}#wars #w-cols{display:flex;flex-direction:column}#wars #w-cols>section:last-child{order:-1}#wars #w-cols>section:last-child h3{margin-top:8px!important}#wars #i-list button{display:flex!important;flex-direction:column;align-items:stretch;text-align:left;gap:0;width:100%}#i-list .th{aspect-ratio:8/5;margin-bottom:6px;background:#16233d center/cover}#i-list button>span:last-child{text-align:left;color:var(--mute)}
#ka .shi-pt,#juan .shi-pt{background-size:cover;background-position:center}
#view.suo{cursor:none}#vw-bar,#vw-ic,#vw-place{transition:opacity .45s}#view.suo:not(.pan) :is(#vw-bar,#vw-ic,#vw-place){opacity:0!important;pointer-events:none!important}#view.suo:not(.pan) :is(#vw-bar>*,#vw-leaf,#vw-back){pointer-events:none!important}#view.bare #vw-say{opacity:0}
#vw-dot{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none;opacity:0;transition:opacity .3s;z-index:1}#view.on.suo:not(.bare,.pan) #vw-dot{opacity:1}#vw-dot i{position:absolute;left:-2px;top:-2px;width:4px;height:4px;border-radius:50%;background:#f7efdc;box-shadow:0 0 0 1px rgba(9,15,29,.55);transition:all .16s}#vw-dot.see i{left:-9px;top:-9px;width:18px;height:18px;background:transparent;box-shadow:inset 0 0 0 1.6px #f7efdc,inset 0 0 0 2.6px rgba(9,15,29,.35),0 0 0 1px rgba(9,15,29,.45)}
#vw-dot p{position:absolute;left:20px;top:-14px;margin:0;padding:1px 10px 2px;background:rgba(13,21,39,.58);display:flex;align-items:baseline;gap:9px;white-space:nowrap;font:700 17px/28px var(--read);color:#f7efdc;text-shadow:0 0 5px #090f1d,0 0 2px #090f1d,0 0 2px #090f1d;opacity:0;transition:opacity .16s}#vw-dot.see p{opacity:1}#vw-dot small{font:500 13px/20px var(--read);color:var(--jin,#e2c482)}
.vw-k{display:inline-block;min-width:20px;height:20px;padding:0 5px;margin-inline-end:5px;border:1px solid currentColor;border-radius:3px;font:500 12px/18px var(--read);text-align:center;box-sizing:border-box}
#vw-go{position:absolute;left:50%;bottom:calc(var(--foot,56px) + 8cqh);transform:translateX(-50%);margin:0;padding:7px 18px;font:500 16px/26px var(--read);color:#f7efdc;background:rgba(13,21,39,.62);box-shadow:0 0 0 1px var(--xi,rgba(226,196,130,.35));white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .4s;z-index:1}#view.on.ask:not(.suo,.bare,.pan,.hint) #vw-go{opacity:1}
#vw-say{position:absolute;left:50%;top:calc(var(--M,24px) + 2px);transform:translateX(-50%);margin:0;padding:6px 16px;max-width:86cqw;font:500 15px/24px var(--read);color:#f7efdc;background:rgba(13,21,39,.72);box-shadow:0 0 0 1px var(--xi,rgba(226,196,130,.35));pointer-events:none;opacity:0;transition:opacity .4s;z-index:4;text-align:center;text-wrap:balance}#vw-say.on{opacity:1}
#vw-do{position:absolute;left:50%;bottom:calc(var(--foot,56px) + 18px);transform:translateX(-50%);display:flex;gap:10px;opacity:0;pointer-events:none;transition:opacity .3s;z-index:3}#view.on:not(.bare,.pan) #vw-do.on{opacity:1}#view:not(.suo) #vw-do.on{pointer-events:auto}#stage #vw-do button{height:42px;padding:0 16px;font:500 15px/40px var(--read);color:#f7efdc;background:rgba(13,21,39,.82);border:1px solid var(--jin,#e2c482);white-space:nowrap}#view.suo #vw-do button{border-color:transparent;background:none;text-shadow:0 0 5px #090f1d,0 0 2px #090f1d,0 0 2px #090f1d}
#vw-ic{display:flex;gap:0 4px;flex:none;padding-right:16px;border-right:1px solid var(--xi,rgba(226,196,130,.35))}#stage #vw-ic button{width:36px;height:40px;padding:0!important;display:grid;place-items:center;border:0!important;background:none!important;color:#f7efdc!important}#stage #vw-ic button:hover,#stage #vw-ic button[aria-pressed=true]{color:var(--jin,#e2c482)!important}#vw-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
#view:not(.on) #vw-ic{visibility:hidden}
body:is(.sj,.heng) #stage #view.pan.tu #vw-ic #vw-score{visibility:hidden;pointer-events:none}
#stage #vw-ic #vw-score[aria-pressed=false] .score-slash{stroke-width:1.9}
@container(max-width:1050px){body:not(.sj,.heng) #stage #vw-ic button{width:31px}body:not(.sj,.heng) #vw-ic{gap:0;padding-right:8px}}
#vw-pan{position:absolute;right:var(--M,24px);bottom:calc(var(--foot,56px) + 14px);width:min(430px,92cqw);max-height:calc(100cqh - var(--foot,56px) - 32px);overflow:auto;padding:16px 20px 14px;background:var(--ka,#0d1527);box-shadow:0 0 0 1px var(--xi,rgba(226,196,130,.35));color:#f7efdc;font:500 15px/24px var(--read);z-index:5;opacity:0;pointer-events:none;transition:opacity .22s}#view.on.pan.ops #vw-pan{opacity:1;pointer-events:auto}
#vw-pan .ln{display:flex;align-items:center;gap:8px 14px;min-height:38px;flex-wrap:wrap}#vw-pan .ln>span:first-child{flex:none;min-width:4.5em;color:var(--mute,#b9b6a6)}#stage #vw-pan button{height:32px;padding:0 10px;font:500 14px/30px var(--read);color:var(--mute,#b9b6a6);background:none;border:1px solid transparent;white-space:nowrap}#stage #vw-pan button[aria-pressed=true]{color:var(--jin,#e2c482);border-color:var(--xi,rgba(226,196,130,.35))}#vw-pan input{flex:1;min-width:120px;height:24px;margin:0;appearance:none;background:linear-gradient(var(--xi,rgba(226,196,130,.4)),var(--xi,rgba(226,196,130,.4))) center/100% 2px no-repeat}#vw-pan input::-webkit-slider-thumb{appearance:none;width:14px;height:14px;border-radius:50%;background:var(--jin,#e2c482)}#vw-pan input::-moz-range-thumb{width:14px;height:14px;border:0;border-radius:50%;background:var(--jin,#e2c482)}
#vw-pan dl{margin:10px 0 0;padding-top:10px;border-top:1px solid var(--xi,rgba(226,196,130,.35));display:grid;grid-template-columns:auto 1fr auto 1fr;gap:3px 10px;font-size:14px}#vw-pan dt{white-space:nowrap;text-align:end}#vw-pan dt .vw-k{margin:0 0 0 2px}#vw-pan dd{margin:0;color:var(--mute,#cfcab8)}:root[data-lang=en] #vw-pan dl{font-size:13px}
#vw-tu{position:absolute;left:50%;top:calc(50% - var(--foot,56px)/2);transform:translate(-50%,-50%);z-index:5;opacity:0;pointer-events:none;transition:opacity .25s;box-shadow:0 0 0 1px rgba(90,70,40,.5),0 0 0 7px #e9dfc6,0 0 0 8px rgba(90,70,40,.55),0 10px 40px rgba(9,15,29,.5)}#view.on.pan.tu #vw-tu{opacity:1;pointer-events:auto}#vw-tuq{position:absolute;right:0;top:calc(100% + 15px);min-height:36px;padding:0 14px;border:0;font:700 15px/36px var(--read);color:#f7efdc;background:rgba(13,21,39,.88);cursor:pointer}#vw-tuq:hover,#vw-tuq:focus-visible{color:#e2c482}@media (pointer:coarse){#vw-tuq{min-height:44px;line-height:44px}}#vw-tu canvas{display:block;cursor:pointer;touch-action:manipulation}
#vw-qu{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);z-index:5;display:none;min-width:min(380px,84cqw);padding:16px 22px 14px;background:var(--ka,#0d1527);box-shadow:0 0 0 1px var(--xi,rgba(226,196,130,.35));color:#f7efdc}#view.on.pan.qu #vw-qu{display:grid}#vw-qu h3{margin:0 0 6px;font:900 22px/34px var(--display);color:var(--jin,#e2c482)}#stage #vw-qu button{display:flex;align-items:baseline;gap:12px;width:100%;min-height:44px;padding:9px 2px;text-align:start;font:500 16px/24px var(--read);color:#f7efdc;background:none;border:0;border-top:1px solid var(--xi,rgba(226,196,130,.25))}#stage #vw-qu button:hover{color:var(--jin,#e2c482)}#vw-qu small{margin-inline-start:auto;font-size:13px;color:var(--mute,#b9b6a6)}
#vw-s{margin:6px 0 0;font:500 12.5px/20px var(--read)!important;color:var(--mute,#b9b6a6)}#vw-s:empty{display:none}
body:is(.sj,.heng) #stage#stage #vw-leaf#vw-leaf{top:10px!important;bottom:auto!important;border-top:0!important;border-bottom:1px solid var(--jin,#e2c482)!important}body.sj #stage#stage #vw-leaf#vw-leaf{max-height:42cqh!important}
body:is(.sj,.heng) #vw-ic{position:absolute;right:8px;top:8px;padding:0;border:0;flex-direction:column;z-index:2;background:rgba(13,21,39,.4)}body:is(.sj,.heng) #stage #vw-ic button{width:44px;height:42px}body.heng #vw-ic{flex-direction:row}body.heng #stage #vw-ic button{height:38px}body:is(.sj,.heng) #view:has(#vw-leaf:not(.off)) #vw-ic{opacity:0;pointer-events:none}body:is(.sj,.heng) #view.pan #vw-ic{z-index:6;background:rgba(13,21,39,.72)}body:is(.sj,.heng) #vw-place{opacity:0}
body.heng #vw-pan{max-height:calc(100cqh - var(--foot,44px) - 74px)}body.sj #vw-do{bottom:calc(var(--foot,56px) + 150px)}body.heng #vw-do{bottom:calc(var(--foot,44px) + 14px)}body.sj #vw-go{bottom:auto;top:64%;font-size:15px;white-space:normal;width:max-content;max-width:82cqw;text-align:center}
/* 开着平面图时，说明与“照片已保存”让开，不在图边上露半截 */#view.pan.tu :is(#vw-leaf,#vw-say),body:is(.sj,.heng) #view.pan #vw-leaf{opacity:0!important;pointer-events:none!important}/* 还没点画面时只留“点击画面”一句 */#view.on.ask:not(.suo) #yin-box{opacity:0!important}/* 操作提示在正中，不压左下的说明 */@container (min-width:900px){#view:has(#vw-leaf:not(.off)) #yin-box{max-width:max(340px,calc(100cqw - 780px))}}/* 手机上开着平面图时，右上只留收图的那一个，不盖住图上的点 */body:is(.sj,.heng) #view.pan.tu #vw-ic{background:none!important;pointer-events:none}body:is(.sj,.heng) #stage #view.pan.tu #vw-ic button{visibility:hidden;pointer-events:none}body:is(.sj,.heng) #stage #view.pan.tu #vw-ic button[aria-pressed=true]{visibility:visible;pointer-events:auto;background:rgba(13,21,39,.88)!important}
#stage #vw-dun{position:absolute;right:18px;bottom:calc(var(--foot,56px) + 22px);min-width:64px;height:64px;padding:0 8px;border-radius:32px;font:500 15px/20px var(--read);color:#f7efdc;background:rgba(13,21,39,.4);border:1px solid rgba(247,239,220,.45);z-index:3}#stage #vw-dun[aria-pressed=true]{color:var(--jin,#e2c482);border-color:var(--jin,#e2c482)}#view:not(.on) #vw-dun,#view:is(.pan,.bare,.ride) #vw-dun{display:none}
/* 街图与去处共用原来的墨底、细金线、宋体。窄屏保留地名，可以顺着横向滑动。 */
#view.on.pan.qu #vw-qu{box-sizing:border-box;top:calc((100% - var(--foot,56px))/2);width:min(456px,91cqw);max-height:calc(100cqh - var(--foot,56px) - 20px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--xi) transparent;min-width:0}
#stage #vw-qu button[data-trip]{align-items:center;gap:14px;min-height:64px}
#stage #vw-qu button[data-trip]:is(:hover,:focus-visible) strong{color:var(--jin)}
#stage #vw-qu img{width:76px;height:46px;object-fit:cover;flex:none}
#stage .vw-trip{display:grid;gap:2px;line-height:1.4}
#stage .vw-trip strong{font:700 17px/1.42 var(--read);letter-spacing:.035em}
#stage .vw-trip span,#stage #vw-qu small{font:400 13px/1.5 var(--read);color:var(--mute)}
#stage #vw-qu small{white-space:nowrap}
#stage #vw-qu .vw-trip-x{display:grid;place-items:center;position:absolute;top:8px;right:12px;width:44px;height:44px;min-height:0;font:400 25px/1 var(--read);border:0;padding:0;color:var(--mute)}
#stage #vw-qu .vw-trip-x:hover{color:var(--jin)}
#stage #vw-steps{scrollbar-width:none;overscroll-behavior-x:contain}
#stage #vw-steps::-webkit-scrollbar{display:none}
#stage #vw-bar.k2 #vw-steps{overflow-x:auto;overflow-y:hidden}
#stage #vw-bar.k2 #vw-steps button::before{top:0}
@container (max-width:559px){
 #stage #vw-steps#vw-steps{justify-content:flex-start;gap:0 16px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;padding:0;touch-action:pan-x}
 #stage #vw-steps#vw-steps button{height:38px;line-height:38px;flex:1 0 auto;white-space:nowrap;font-size:14px!important;scroll-snap-align:center}
 #stage #vw-steps#vw-steps button::before{top:0;height:2px;transform:scaleX(0);background:var(--jin)}
 #stage #vw-steps#vw-steps button[aria-current]::before{transform:none}
 #stage #vw-steps#vw-steps button::after{content:none}
 #stage #vw-qu#vw-qu{padding:10px 13px 7px}
 #stage #vw-qu .vw-trip-x{top:5px;right:5px}
 #stage #vw-qu button[data-trip]{gap:9px}
 #stage #vw-qu img{width:58px;height:43px}
 #stage .vw-trip strong{font-size:15px}
 #stage #vw-qu button[data-trip] small{display:none}
 #stage #vw-qu button[data-trip] .vw-k{display:none}
}
@container (max-height:530px){
 #stage #vw-qu#vw-qu{padding:8px 18px;top:50%;max-height:calc(100cqh - 18px)}
 #stage #vw-qu button[data-trip]{min-height:46px;padding:4px 2px}
 #stage #vw-qu img{width:53px;height:36px}
 #stage .vw-trip strong{font-size:15px}
 #stage .vw-trip span{font-size:12px}
 #stage #vw-qu h3{font-size:18px;margin:0;line-height:36px}
 #stage #vw-qu .vw-trip-x{top:3px}
}
@media(prefers-reduced-motion:reduce){#stage #vw-steps button::before{transition:none}}

/* 书页合上以后再让出手势和工具栏。窄屏时把书页收齐到画幅边缘。 */
#stage #vw-leaf #vw-fold{display:none}
body:is(.sj,.heng) #stage #view.on #vw-leaf:not(.off) #vw-fold{display:grid;place-items:center;position:absolute;top:1px;right:3px;min-width:40px;height:40px;font:400 23px/1 var(--read);color:var(--jin);border:0;background:transparent;z-index:1}
body:is(.sj,.heng) #stage #view.on #vw-leaf:not(.off) :is(#vw-r,#vw-t){padding-right:30px}
body:is(.sj,.heng) #stage #view.on:has(#vw-leaf:not(.off)) #vw-place{visibility:hidden!important}
body.sj #stage #view #vw-leaf#vw-leaf{top:0!important;margin-top:0;max-height:calc(100cqh - var(--foot,100px) - 52px);overflow:auto;overscroll-behavior:contain;padding-top:calc(12px + env(safe-area-inset-top,0px))!important}
body.sj #stage #view #vw-leaf #vw-fold{top:env(safe-area-inset-top,0px)!important}
#stage #vw-steps#vw-steps{--sl:0px;--sr:0px}
#stage #vw-steps.earlier{--sl:26px}
#stage #vw-steps.later{--sr:26px}
#stage #vw-steps:is(.earlier,.later){mask-image:linear-gradient(90deg,transparent,#000 var(--sl),#000 calc(100% - var(--sr)),transparent)}
#stage #vw-steps#vw-steps button[aria-current]::before{left:0!important;right:0!important;width:auto!important;transform:none!important}
#stage #vw-steps#vw-steps button.vw-story{padding-right:11px!important}
#stage #vw-steps#vw-steps button.vw-story::after{display:block;content:"";position:absolute;width:4px;height:4px;right:0;left:auto;top:calc(50% - 3px);border:1px solid var(--jin);background:transparent;opacity:.89;transform:rotate(45deg);border-radius:0}
#stage #vw-steps#vw-steps button.vw-story[aria-current]::after{background:var(--jin)}
#stage #vw-bar button:focus-visible,#stage #vw-leaf button:focus-visible,#stage #vw-ic button:focus-visible{outline:1px solid var(--jin);outline-offset:-2px}
#stage #vw-page #vw-play-scene:not([hidden]){min-height:36px;line-height:1.45;text-align:left}
#stage #vw-page #vw-play-scene:disabled{opacity:.59}
#stage #view.on:not(.suo,.bare) #vw-go{font:500 14px/1.6 var(--read);padding:6px 14px;bottom:calc(var(--foot,56px) + 20px);background:rgba(12,21,38,.79);max-width:52cqw;text-align:center;white-space:normal}
#stage #view:is(.pan,.bare,.dao,.suo,.busy) #vw-go,#stage #view:has(#vw-say.on) #vw-go,#stage #view:has(#vw-do.on) #vw-go,#stage #view:has(#vw-leaf:not(.off) #vw-play-scene:not([hidden])) #vw-go{opacity:0!important}
@container(max-width:1130px){#stage #view.on:has(#vw-leaf:not(.off)) #vw-go{opacity:0!important}}
@container(max-width:559px){
 #stage #vw-steps#vw-steps{scroll-padding-inline:23px}
 #stage #view.on #vw-steps#vw-steps button{min-height:40px}
 #stage #view.on:not(.suo,.bare) #vw-go{max-width:85cqw;width:max-content;top:auto}
}
body.heng #stage #view.on:not(.suo,.bare) #vw-go{top:auto;bottom:calc(var(--foot,44px) + 10px);font-size:13px}

#stage #view #vw-steps#vw-steps.earlier{--sl:30px}
#stage #view #vw-steps#vw-steps.later{--sr:30px}
body.heng #stage #view #vw-leaf#vw-leaf{top:0!important;margin-top:0!important;padding-right:48px!important;max-height:calc(100cqh - var(--foot,50px) - 16px)!important;overflow-y:auto;box-sizing:border-box}
body.heng #stage #view #vw-leaf #vw-page{max-width:100%;min-width:0}
body.heng #stage #view #vw-leaf :is(#vw-r,#vw-t){padding-right:0!important}

/* 保留地图本身的五个回应。未选时压低彩度，移入、选中、键盘聚焦时显色。 */
#stage :is(#b-leaf,#s-leaf,#vw-leaf) .bq button[aria-pressed="false"]:not(:hover,:focus-visible) .f{filter:grayscale(.89) sepia(.72) brightness(1.055);opacity:.84}
#stage #view #vw-leaf .bq button:focus-visible{outline:1px solid var(--jin);outline-offset:-1px}

body:is(.sj,.heng) #stage #view #vw-play-scene .vw-k, #stage #view #vw-play-scene:disabled .vw-k{display:none}
body:is(.sj,.heng) #stage #view #vw-play-scene:not([hidden]){min-height:41px;padding-inline:0 12px}
@media (prefers-reduced-motion:reduce){#stage #view :is(#vw-leaf,#vw-steps,#vw-go){transition:none!important;scroll-behavior:auto!important}}

/* 教程的单句提示放在摇杆旁。对白与物件介绍保留原来的排法。 */
#stage #view:not(.ask):has(#yin-box p.on) #vw-go{opacity:0!important}
body.sj #stage #view #yin-box:has(#yin-ti.on):not(:has(#yin-ci.on)){
  bottom:calc(var(--foot,96px) + 44px);left:calc(50% + 57px);max-width:calc(100% - 146px);width:max-content
}
body.sj #stage #view #yin-box #yin-ti{padding:7px 12px;font-size:15px;line-height:1.6}
body.heng #stage #view #yin-box:has(#yin-ti.on):not(:has(#yin-ci.on)){bottom:calc(var(--foot,44px) + 13px)}
body.heng #stage #view #yin-box #yin-ti{padding:5px 12px;font-size:14px;line-height:1.55}

/* 说明与右上工具共用同一区域，先收起一方，再显示另一方。 */
body:is(.sj,.heng) #stage #view #vw-leaf.off,
body:is(.sj,.heng) #stage #view:has(#vw-leaf:not(.off)):not(.pan) :is(#vw-place,#vw-ic){visibility:hidden!important}
body:is(.sj,.heng) #stage #view #vw-leaf{transition-duration:.16s}
#stage #view #vw-leaf.off button{visibility:hidden}

/* 弹层只拦住画面，工具栏仍可一键切换去处与平面图。 */
#view.pan #vw-opts #vw-ic{position:relative;z-index:6;pointer-events:auto}
#view.pan.qu :is(#vw-leaf,#vw-go,#vw-say),#view.pan.tu #vw-go{opacity:0!important;pointer-events:none!important}
#view.pan.qu #vw-tu{visibility:hidden}
#view:not(.pan) #vw-tu{visibility:hidden}
@container (max-width:559px){#stage #vw-bar#vw-bar{flex-wrap:wrap}#stage #vw-bar #vw-opts{min-width:0}}


#stage #vw-page #vw-play-scene:not([hidden]){display:inline-flex;align-items:center;gap:9px;margin-top:5px;padding:2px 6px 1px 0;background:none;color:var(--jin);border:0;font:600 14px/2 var(--read);letter-spacing:.04em}
#stage #vw-page #vw-play-scene:hover{color:var(--ivory)}
#stage #vw-play-scene[hidden]{display:none!important}
#stage #vw-page #vw-play-scene .vw-k{color:inherit;border-color:var(--xi)}


#view.on.ask:has(#vw-play-scene:not([hidden])):has(#vw-leaf:not(.off)) #vw-go{opacity:0!important}
@container (min-width:560px){#stage #vw-bar.k2 #vw-steps{min-width:0}#stage #vw-steps button{white-space:nowrap}}

#view.quiet,#view.quiet *{pointer-events:none!important}#view.quiet{opacity:0!important;transition:none!important}#view.fall{transition:opacity 1.3s!important}#view.fall #vw-bg{display:none}#view.rise{transition:opacity 1s .55s!important}
body.lutu :is(#tuli,#nian,#modebar,#pin,#sign,#bar,#leaf,#title,#more,#ka,#tick,#hint,#nav,#chap,#legend,#ban,#hud,#dock){opacity:0!important;pointer-events:none!important;transition:none}
#lu-cap{position:absolute;left:50%;bottom:9cqh;transform:translateX(-50%);z-index:5;margin:0;padding:8px 22px;text-align:center;font:700 20px/32px var(--read);color:#f7efdc;background:rgba(13,21,39,.66);box-shadow:0 0 0 1px var(--xi,rgba(226,196,130,.35));opacity:0;transition:opacity .5s;pointer-events:none;max-width:88cqw;text-wrap:balance}#lu-cap.on{opacity:1}#lu-cap small{display:block;font:500 13px/22px var(--read);color:var(--mute,#c9c4b2)}#lu-cap b{display:block;font:700 26px/34px var(--read);color:var(--jin,#e2c482);letter-spacing:.04em}#lu-cap i{display:block;height:2px;margin-top:4px;background:var(--jin,#e2c482);transform:scaleX(var(--p,0));transform-origin:0 50%;opacity:.8}` }));
const bg = el('div'), fr = el('div'), load = el('div'), steps = el('div'), ver = el('div'); bg.id = 'vw-bg'; fr.id = 'vw-fr'; load.id = 'vw-load'; steps.id = 'vw-steps'; ver.id = 'vw-ver'; load.setAttribute('role', 'status');
const say = el('p'), line = el('i'), again = btn('重试', () => { bg.style.backgroundImage = `url("shi/${S.id}.webp?r=${Date.now() % 1e6}")`; fetchIt(); }), pct = el('span'); pct.dataset.raw = ''; load.append(say, line, again); vw.prepend(bg, fr); $('vw-leaf').before(load); $('vw-keys').after(steps); $('vw-opts').prepend(ver);
const VERS = [[1, '明代原画'], [2, 'AI 仿明画']].map(([n, t]) => { const b = btn(t, () => draw(n)); b.dataset.n = n; ver.append(b); return b; }); ver.setAttribute('role', 'group'); ver.setAttribute('aria-label', '人物图像来源');

/* ---------- 进出 ---------- */
let S = null, ac = null, win = null, live = false, gone = 0, lv = 0, sound = false, mine_ = null, at = 0, pendingAt = null, set = 2, FIG = {}, seen = -1, turn = 0, dog = 0, prog = 0, back = null, was = null, leave = null, poll = 0;
let next = null, pre = false; const V = M.view = { list: LIST, on: false, all: (k, v) => LIST.filter(s => Array.isArray(s[k]) ? s[k].includes(v) : s[k] === v), has: id => LIST.some(s => s.id === id), get id() { return V.on ? S.id : ''; }, get ready() { return live; }, get frame_() { return win; } };
async function zis(id) {
  if (zi?.[id]) return zi;
  let text;
  try {
    const r = await fetch('shi/zi.json?build=52.4');
    if (!r.ok) throw Error(r.status);
    text = await r.text();
  } catch (e) { throw Object.assign(Error('shi/zi.json'), { kind: 'network', cause: e }); }
  const j = JSON.parse(text);
  if (!Array.isArray(j[id]?.spots) || !Array.isArray(j[id]?.stops) || !j[id].spots.length || !j[id].stops.length) throw Error('缺实景说明');
  zi = j; words(); return j;
}
V.open = (id, o = {}) => { /* 还在升起或赶路时又从别处点进来：先了结那一程 */ if (!o.quiet) V.halt?.();
  const q = LIST.find(s => s.id === id); if (!q || V.on || pre) return false; if (!vw.hidden) { next = [id, o]; return true; } /* 上一处还在退出，退完接着进 */ S = q; set = FIG[id] || S.fig || 2; /* 人物默认用 AI 仿明画那一套，各处分别记着观众换过的 */ ver.style.display = q.one ? 'none' : ''; if (o.quiet) pre = true; else V.on = true; leave = o.leave || null; was = document.activeElement; /* 用键盘点进来的，出去才把焦点还给那个按钮；用鼠标点的不还，不然回到战场一按空格又进了实景 */ if (!was?.matches?.(':focus-visible')) was = null; at = 0; seen = -1; lv = 0; clearTimeout(gone);
  if (!o.quiet) M.hold(true); if (M.battle?.playing && document.body.dataset.mode === 'battle') { M.battle.toggle(); back = () => M.battle.toggle(); } else back = null; { /* 每次进来都照外面当时开着没有；在这里亲手改过、外面没再动，才照改过的 */ const now = !!M.sounding(); sound = mine_ && mine_.out === now ? mine_.v : now; }
  try { ac = new (window.AudioContext || window.webkitAudioContext)(); ac.resume?.(); } catch (e) { ac = null; }
  word($('vw-out'), o.war ? WORD.war : WORD.map); $('tip').hidden = true; $('vw-place').textContent = q.t; bg.style.backgroundImage = `url("shi/${id}.webp")`; vw.classList.remove('on', 'bare', 'out', 'busy', 'bad', 'note', 'hint'); $('vw-leaf').classList.add('off'); steps.replaceChildren(); ui0(); vw.classList.toggle('quiet', !!o.quiet); vw.hidden = false; void vw.offsetWidth; vw.classList.add('in'); if (!o.quiet) $('vw-out').focus({ preventScroll: true });
  if (!o.quiet && !history.state?.shi) history.pushState({ ...history.state, shi: id }, ''); snd(); fetchIt(); return true;
};
const word = (b, t) => { const x = b.querySelector('.tx'); if (x) { x.textContent = t; return; } const n = [...b.childNodes].find(n => n.nodeType === 3 && n.data.trim()); if (n) n.data = t; else b.append(t); };
const bar = v => { prog = Math.max(prog, v); line.style.setProperty('--p', (prog * 100).toFixed(1) + '%'); pct.textContent = '　' + Math.round(prog * 100) + '%'; };
const clear = () => { clearInterval(poll); clearTimeout(dog); const w = win; win = null; live = false; try { w?.SHI?.end(); } catch (e) { /* 已经撤掉 */ } fr.replaceChildren(); };
const message = kind => kind === 'network' ? WORD.network : kind === 'webgl' ? WORD.webgl : WORD.bad;
let noteT = 0;
const note = kind => { say.textContent = message(kind); vw.classList.add('note'); clearTimeout(noteT); noteT = setTimeout(() => vw.classList.remove('note'), 5000); };
function fail(kind) {
  clearInterval(poll); clearTimeout(dog);
  if (!V.on && !pre) return;
  if (live && kind !== 'webgl') { vw.classList.remove('busy'); note(kind); return; }
  // 作废这一轮，防止迟到的加载消息改写提示或让旧画面重新出现。
  ++turn; clear(); ui0(); at = 0; seen = -1; $('vw-leaf').classList.add('off'); clearTimeout(leafT); clearTimeout(hintT);
  vw.classList.remove('on','busy','bare','note','hint','fall');
  vw.classList.add('bad'); say.textContent = message(kind); again.hidden = false;
  if (!pre) again.focus({ preventScroll: true });
}
const watch = () => { clearTimeout(dog); dog = setTimeout(() => fail('network'), 45000); }; // 四十五秒没有进展才算没有载入
function fetchIt() {
  clear(); const my = ++turn, mine = () => my === turn && (V.on || pre); vw.classList.remove('bad', 'on'); again.hidden = true; prog = 0; bar(0); say.replaceChildren(el('span', '', WORD.load), pct); watch();
  if (!window.WebGL2RenderingContext) return fail('webgl');
  let ok = 0; const both = () => { if (++ok === 3 && mine()) ready(); }; // 说明、首帧、内页窗口都就绪
  window.SHIHOST = { ac, snd: sound,scoreOn, pageKey: from=>from===win&&mine()&&doPage(true), get bare() { return vw.classList.contains('bare'); }, get quiet() { return pre && live; }, on(k, a, b, c) {
    if (!mine()) return; if (k === 'load') { if (live && !vw.classList.contains('busy')) return; /* 进来以后接着取的，不动进度，也不计时 */ watch(); if (live) bar(clamp(a / Math.max(1,b), 0, 1)); else bar(clamp(a / Math.max(b, S.kb * 1000), 0, .97)); } else if (k === 'ready') { bar(1); both(); } else if (k === 'spot') spot(a); else if (k === 'near') { if (S.id === 'jiashen') return spot(a); const i = S.map ? S.map.indexOf(a) : a;
      if (i >= 0 && i < steps.children.length) {
        if(i!==at||!steps.children[i].hasAttribute('aria-current')){at=i;markStep(i);}
        $('vw-prev').disabled = i === 0; $('vw-next').disabled = i === steps.children.length - 1;
      }
      if (a >= 0 && a !== seen && !(D.Z?.sj || D.Z?.heng)) leaf(a); /* 手机上说明会挡住走路的手，只在到停留点时出来 */ } else if (k === 'key') hot(a, b); else if (k === 'drag') { if (hand) hint(1); shutLeaf(); } else if (k === 'tap') vw.classList.remove('bare'); else if (ON[k]) ON[k](a, b, c); else if (k === 'bad') fail(a); } };
  zis(S.id).then(() => { if (mine()) both(); }, e => { if (mine()) fail(e.kind); });
  const f = document.createElement('iframe'); f.title = S.t; f.allow = 'autoplay'; f.src = `shi/index.html?build=52.4&s=${S.id}&v=${set}`; f.onload = () => { if (!mine()) return; let w = null; try { w = f.contentWindow.SHI && f.contentWindow; } catch (e) { /* 断网时是浏览器自己的错误页 */ } if (!w) return fail('network'); win = w; both(); }; fr.append(f);
}
function ready() {
  clearTimeout(dog); live = true; const z = zi[S.id]; steps.replaceChildren(...z.spots.map((n, i) => btn(n, () => { if (pendingAt === null && at === i && win?.SHI?.at === i && !$('vw-leaf').classList.contains('off')&&!kanNow)closeCard(); else go(i); }))); vw.classList.add('on'); pressed(); late = 1; side0 = performance.now() + 2000; spot(0); late = 0; uiReady();
 if(window.__rollEye?.id===S.id){
   const [x,y,z,yaw,pit]=window.__rollEye.pose;delete window.__rollEye;
   const target=win;
   requestAnimationFrame(()=>{if(!live||target!==win||!win?.MJ?.view)return;
     win.CMP.free();win.MJ.view.set({x,y,z,yaw,pit});
     Object.assign(win.MJ.view.eye,{y,yaw,pit});
   });
 } if (!pre) { win.SHI.blur(); win.focus(); }
}
const go = i => { if (live && i >= 0 && i < zi[S.id].spots.length) { pan(''); kanOff(); if(win.SHI.led)win.SHI.stop(); pendingAt=i; markStep(i); clearTimeout(leafT); stopAt=null; pageAction.hidden=true; win.SHI.spot(i); win.focus(); } };
function centerStop(i){
  const b=steps.children[i];edges();if(!b||steps.scrollWidth<=steps.clientWidth+1)return;
  const a=b.getBoundingClientRect(),r=steps.getBoundingClientRect();
  if(a.left<r.left+23||a.right>r.right-23)steps.scrollLeft+=a.x-r.x-(r.width-a.width)/2; edges();
}
const markStep=i=>{[...steps.children].forEach((b,k)=> k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')); centerStop(i)};
function spot(i) { if (!live) return; pendingAt = null; if (i >= 0) at = i;else {pageAction.hidden=true;clearTimeout(leafT);} markStep(i); $('vw-prev').disabled = i === 0; $('vw-next').disabled = i === steps.children.length - 1; if (i >= 0) leaf(S.map ? S.map[i] : i); }
let late = 0, leafT = 0, stopAt = null; function leaf(n) { actionAt(n); const q = zi[S.id].stops[n], L = $('vw-leaf'), w = win; clearTimeout(leafT);
  /* 刚进来先看景，过一会儿才出说明；横着的手机上读完就自己收起 */ const open = () => { if (w !== win || !live) return; try { const e = win.SHI.eye; stopAt = [e.x, e.z]; } catch (e) { stopAt = null; } L.classList.remove('off'); if (D.Z?.heng) leafT = setTimeout(() => { if (w === win) L.classList.add('off'); }, 3500 + q.x.length * 130); };
  if (!q) L.classList.add('off'); else if (late) { L.classList.add('off'); leafT = setTimeout(open, 1900); } else open(); if (!q || n === seen) return; seen = n; kanNow = ''; kanAt = null;
  L.classList.toggle('edge-right', S.id==='jiashen'&&(n===0||n===2)||S.id==='huxin'&&n===0);
  L.classList.toggle('edge-sky', S.id==='vienna'&&n===2); btns(); $('vw-s').textContent = ''; $('vw-r').textContent = q.r || S.r; $('vw-t').textContent = q.t; $('vw-x').textContent = q.x; }
/* 底栏先照常排，放不下时收紧，再放不下就分成两行 */
const barE = $('vw-bar'), fitBar = () => { barE.classList.remove('k1', 'k2'); if(!steps.children.length)return;requestAnimationFrame(()=>centerStop(at));if(vw.clientWidth<560)return; const over = () => steps.scrollWidth > steps.clientWidth + 1 || barE.scrollWidth > barE.clientWidth + 1; if (over()) barE.classList.add('k1'); if (over()) barE.classList.add('k2'); }; new ResizeObserver(fitBar).observe(vw);document.fonts?.addEventListener('loadingdone',fitBar); new MutationObserver(fitBar).observe(steps, { childList: true, subtree: true, characterData: true });
const pressed = () => VERS.forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === set));
async function draw(n) { if (!live || n === set || vw.classList.contains('busy')) return; const w = win, old = set, scene = S.id; set = n; pressed(); vw.classList.add('busy'); prog = 0; bar(0); try { await w.SHI.go(n); FIG[scene] = n; } catch (e) { if (w === win && V.on) { set = old; pressed(); note(e.kind); } } if (w === win) { vw.classList.remove('busy'); clearTimeout(dog); w.focus(); } }
const snd = () => { scoreName(); $('vw-snd').textContent = sound ? WORD.son : WORD.soff; $('vw-snd').setAttribute('aria-pressed', !!sound); };
/* 每帧由 app.js 叫一次：现场的声音慢慢起来，收的时候也慢慢落下去 */
V.frame = dt => { if (live) uiFrame(dt); if (live) try { win.SHI.side?.(!vw.classList.contains('bare') && !$('vw-leaf').classList.contains('off') || late1()); vw.classList.toggle('ride', !!win.MJ.view.world?.ride); } catch (e) { /* 正在撤 */ } const to = V.on && live && sound && !document.hidden ? 1 : 0; if (lv !== to || to) { lv = to > lv ? Math.min(to, lv + dt / 2.2) : Math.max(to, lv - dt / .5); try { win?.SHI.loud(lv * lv * S.vol * M.songs.volume() / .75); } catch (e) { /* 正在撤 */ } } };
/* 头一回进来的三步操作由 yin.js 画；这里只记着有没有走动过 */
const hand = matchMedia('(pointer:coarse)').matches, HK = 'mjsh-shi2';
let hintT = 0; const hinted = () => { try { return localStorage.getItem(HK); } catch (e) { return hinted.v; } }, hint = done => { clearTimeout(hintT); if (done) { if (vw.classList.contains('hint')) { vw.classList.remove('hint'); try { localStorage.setItem(HK, '1'); } catch (e) { hinted.v = 1; } } return; } if (hinted()) return; hintT = setTimeout(() => { if (!live) return; vw.classList.add('hint'); hintT = setTimeout(() => hint(1), 14000); }, hand ? 1100 : 250); };
/* 只看实景时右下角留一个淡的记号，点了界面就回来 */
const backB = btn('', () => { vw.classList.remove('bare'); win?.focus(); }); backB.id = 'vw-back'; backB.innerHTML = '<svg viewBox="0 0 22 22"><path d="M8 3H3V8M14 3H19V8M3 14V19H8M19 14V19H14"/></svg>'; backB.setAttribute('aria-label', '恢复界面'); backB.title = '恢复界面'; vw.append(backB);
const late1 = () => performance.now() < side0; let side0 = 0;
function shut(pop, slow) {
  if (!V.on || vw.classList.contains('out')) return; if (!pop && history.state?.shi) history.back(); /* 手机的返回键也走这里 */ const w = win, a = ac, g = S.vol, l0 = lv, t0 = performance.now(); ++turn; clearTimeout(dog); ac = null; if ($('srcs').open) $('srcs').close();
  const down = () => { const k = clamp(1 - (performance.now() - t0) / (slow ? 1500 : 520), 0, 1); try { w?.SHI.loud(l0 * l0 * k * k * g * M.songs.volume() / .75); } catch (e) { /* 正在撤 */ } if (k > 0) setTimeout(down, 40); }; down();
  V.calm = performance.now() + 4000; V.on = false; win?.SHI?.unlock?.(); vw.classList.toggle('rise', !!slow); vw.classList.add('out'); vw.classList.remove('in', 'hint', 'note'); clearTimeout(hintT); clearTimeout(leafT); M.hold(false); back?.(); back = null; M.huds?.(); /* 图题和底栏同画面一起换 */ M.dirty();
  gone = setTimeout(() => { clear(); a?.close?.().catch(() => {}); vw.hidden = true; vw.classList.remove('on', 'bare', 'busy', 'bad', 'out', 'suo', 'pan', 'tu', 'ops', 'qu', 'ask', 'rise', 'fall'); bg.style.backgroundImage = ''; delete window.SHIHOST; leave?.(); leave = null; if (next) { const n = next; next = null; setTimeout(() => V.open(...n)); } if (was?.isConnected && was.offsetParent) was.focus({ preventScroll: true }); was = null; M.huds?.(); M.dirty(); }, slow ? 1650 : 640);
}
V.close = () => shut(); V.step = d => go(clamp((pendingAt ?? at) + d, 0, (zi?.[S?.id]?.spots.length || 1) - 1)); V.go = go; V.draw = draw;
if (history.state?.shi) history.replaceState({ ...history.state, shi: undefined }, ''); addEventListener('popstate', () => { if (V.on && !history.state?.shi) shut(true); });
$('vw-prev').onclick = () => V.step(-1); $('vw-next').onclick = () => V.step(1); $('vw-out').onclick = () => shut();
$('vw-snd').onclick = () => { sound = !sound; mine_ = { v: sound, out: !!M.sounding() }; snd(); win?.SHI?.sound?.(sound);if(sound)win?.MJ?.sfx?.wake?.(); win?.focus(); }; $('vw-bare').onclick = () => { vw.classList.add('bare'); win?.focus(); };
$('vw-leaf').onclick = e => { if (!e.target.closest('button,a,input'))closeCard(); };
$('vw-src').onclick = () => { if (!live) return; M.srcList(S.t, zi[S.id].src); const d = $('srcs'); if (d.open && !d.matches(':modal')) { HTMLDialogElement.prototype.close.call(d); HTMLDialogElement.prototype.showModal.call(d); } };
/* ---------- 走动时的界面 ---------- 准星、名字、说明、操作面板、平面图、拍照；画面里的事由 window.SHIHOST.on 报上来，在这里画 */
const mk = (id, tag = 'div') => { const e = el(tag); e.id = id; return e; }, dot = mk('vw-dot'), goP = mk('vw-go', 'p'), sayP = mk('vw-say', 'p'), doB = mk('vw-do'), ic = mk('vw-ic'), panE = mk('vw-pan'), tuE = mk('vw-tu'), quE = mk('vw-qu'), dotN = el('p'), dotT = el('span'), dotK = el('small'), srcP = mk('vw-s', 'p');
dotN.append(dotT, dotK); dot.append(el('i'), dotN); dot.setAttribute('aria-hidden', 'true'); sayP.setAttribute('role', 'status'); vw.append(dot, goP, doB, panE, tuE, quE, sayP); $('vw-x').after(srcP);
const dunB = btn('', () => { win?.ZHAN?.crouch?.(); win?.focus(); }); dunB.id = 'vw-dun'; dunB.hidden = true; vw.append(dunB); const dunT = on => { dunB.textContent = on ? WORD.act_qi : WORD.act_dun; dunB.setAttribute('aria-pressed', !!on); };
const LK = 'mjsh-shi-cao', opt = { lock: true, sens: 1, bob: true, ti: false, zhen: true, yan: true }; try { Object.assign(opt, JSON.parse(localStorage.getItem(LK) || '{}')); } catch (e) { /* 用默认的 */ }
const keep = () => { try { localStorage.setItem(LK, JSON.stringify(opt)); } catch (e) { /* 忽略 */ } toIn(); ask(); }, /* 选择交给画面；打仗的两处另有微震、硝烟两样，写在它的 ZHAN.set 里 */ toIn = () => { win?.SHI?.set({ ...opt }); const z = win?.ZHAN?.set; if (z) for (const k of ['zhen', 'yan']) if (k in z) z[k] = opt[k] ? 1 : 0; }, key = t => { const k = el('span', 'vw-k', t); k.dataset.raw = ''; return k; };
let lk = false, kanNow = '', kanAt = null, kanI = null, did = 0, sayT = 0, noLk = false;
const phone = () => !!(D.Z?.sj || D.Z?.heng), shutLeaf = () => { if (phone()) { clearTimeout(leafT); $('vw-leaf').classList.add('off'); } };
const flash = (t, ms = 2600) => { sayP.textContent = t; sayP.classList.toggle('on', !!t); clearTimeout(sayT); if (ms) sayT = setTimeout(() => sayP.classList.remove('on'), ms); };
/* 没锁住鼠标时，中间偏下写一句怎么开始 */
const ask = () => {
 const ride=!!win?.MJ?.view?.world?.ride;rideWas=ride;
 const on=live&&!lk&&!hand&&!noLk&&opt.lock&&!panNow&&performance.now()<guideUntil;
 goP.textContent=hand?WORD.startTouch:say4(ride?'aboard':'roam');
 vw.classList.toggle('ask',!!on);
};
function firstHint(){
 clearTimeout(guideTimer);guideUntil=performance.now()+Math.max(hinted()?4100:7600,pre?7500:0);
 guideTimer=setTimeout(()=>vw.classList.remove('ask'),Math.max(0,guideUntil-performance.now())+45);ask();
}
/* 说明卡：借用停留点那张书叶，写名字、说明、出处 */
// 走到有动作的视点时，在书页里给出一次可点的提示。照常可以直接看着物件按 E。
const liveMark = {suzhou:[1,'boat'],shanhai:[4,'riders'],rotterdam:[2,'cargo']};
const pageAction=btn('',()=>doPage(false)),fold=btn('×',()=>{closeCard();icB.map.focus({preventScroll:true});});
pageAction.id='vw-play-scene';pageAction.hidden=true;$('vw-page').append(pageAction);
fold.id='vw-fold';fold.dataset.raw='';$('vw-leaf').append(fold);
function closeCard(){
  clearTimeout(leafT); stopAt=null; if(kanNow)kanOff();
  $('vw-leaf').classList.add('off');win?.focus();
}
let actionIndex=-1,guideTimer=0,guideUntil=0,rideWas=null;
function doPage(byKey){
  if(!live||!win||!S||pre||panNow||pendingAt!==null||lk||pageAction.hidden||vw.classList.contains('bare')||vw.classList.contains('out')||$('vw-leaf').classList.contains('off'))return false;
  const a=liveMark[S.id]; if(!a||actionIndex!==a[0]||win.SHI.at!==a[0])return false;
  if(pageAction.disabled){if(byKey)flash(say4('waitAct'),1300);return true}
  if(win.SHI.led) win.SHI.stop();
  const ok=win.SHI.act(a[1]);win.focus();return !!ok;
}
function actState(){
  if(!win||!S||pageAction.hidden)return;
  const item=liveMark[S.id];if(!item)return;
  const k=win.GONG?.D?.kan?.find(v=>v.id===item[1])?.zuo;
  const busy=!!win.GONG?.busy?.[k];
  if(pageAction.disabled!==busy || pageAction.getAttribute("aria-busy")!==String(busy)){
    pageAction.disabled=busy;
    pageAction.setAttribute("aria-busy",String(busy));
    pageAction.title=busy?say4('waitAct'):'';
    const lab=pageAction.querySelector('.vw-act-label');
    if(lab)lab.textContent=busy?pageAction.title:say4(zi[S.id].kan[item[1]].d);
  }
}
function actionAt(n){
  const item=liveMark[S.id]; actionIndex=n;
  pageAction.hidden=true;
  if(!item||n!==item[0]||win?.SHI.at!==item[0])return;
  const q=zi[S.id].kan[item[1]];
  pageAction.replaceChildren();
  if(!hand)pageAction.append(key('E'));
  pageAction.append(el('span','vw-act-label',WORD[q.d]));
  pageAction.removeAttribute('aria-busy');
  pageAction.hidden=false;actState();
}
function edges(){
 const l=steps.scrollLeft,v=steps.scrollWidth-steps.clientWidth;
 steps.classList.toggle('earlier',l>2&&v>2);steps.classList.toggle('later',l<v-2);
}
steps.addEventListener('scroll',edges,{passive:true});
function labelStops(){
 fold.textContent=M.ux.t('工具','Tools','ツール','도구');
 fold.title=M.ux.t('收起说明，显示工具','Hide caption and show tools','説明を閉じてツールを表示','설명을 닫고 도구 표시');
 fold.setAttribute('aria-controls','vw-ic');fold.setAttribute('aria-label',fold.title);
 steps.setAttribute('aria-label',say4('spotsLabel'));steps.setAttribute('role','group');
 const a=liveMark[S?.id];
 [...steps.children].forEach((b,i)=>{
   const f=a&&a[0]===i,act=f?zi[S.id].kan[a[1]].d:'';
   b.classList.toggle('vw-story',!!f);
   b.title=[!hand?String(i+1):'',tr(zi[S.id].spots[i]),f?say4(act):''].filter(Boolean).join('  ');
   if(!hand)b.setAttribute('aria-keyshortcuts',String(i+1));
 });
 requestAnimationFrame(()=>{centerStop(at);edges()});
}
function kan(id, i) { pageAction.hidden = true; const q = zi[S.id].kan?.[id], L = $('vw-leaf'); if (!q) return; if (kanNow === id && !L.classList.contains('off') && !i?.did) { kanOff(); return; } clearTimeout(leafT); kanNow = id; seen = -1; kanI = i; L.classList.remove('edge-right','edge-sky'); $('vw-r').textContent = ''; $('vw-t').textContent = q.n; $('vw-x').textContent = q.x; srcP.textContent = q.s || ''; L.classList.remove('off'); try { const e = win.SHI.eye; kanAt = [e.x, e.z]; } catch (e) { kanAt = null; } btns(); }
const kanOff = () => { if (!kanNow) return; kanNow = ''; kanAt = null; $('vw-leaf').classList.add('off'); btns(); };
/* 说明卡底下的两个动作；锁着鼠标时写成键名，放开时、手机上是按钮 */
function btns() { const L = [], led = win?.SHI?.led, add = (k, t, f) => { const b = btn('', f); if (!hand) b.append(key(k)); b.append(el('span', '', t)); L.push(b); }; if (kanNow && kanI?.zuo) add('E', WORD[zi[S.id].kan[kanNow].d] || WORD.act, () => { win.SHI.act(kanNow); win.focus(); }); if (led === 'gen') add('F', WORD.unfollow, () => { win.SHI.follow(); win.focus(); }); else if (kanNow && kanI?.gen) add('F', WORD.follow, () => { win.SHI.follow(); win.focus(); }); doB.replaceChildren(...L); doB.classList.toggle('on', L.length > 0); }
/* 面板一次只开一个：ops 操作　tu 平面图　qu 去哪里 */
let panNow = '', relock = false; function pan(k) { if (k === panNow) return; panNow = k; for (const c of ['ops', 'tu', 'qu']) vw.classList.toggle(c, c === k); vw.classList.toggle('pan', !!k); icB.ops.setAttribute('aria-pressed', k === 'ops'); icB.map.setAttribute('aria-pressed', k === 'tu'); icB.qu.setAttribute('aria-pressed', k === 'qu'); if (!live) return; win.SHI.hush(k === 'ops' || k === 'qu'); if (k) { if (lk) { relock = true; win.SHI.unlock(); } win.SHI.blur(); if (k === 'ops') drawOps(); if (k === 'tu') drawTu(); } else { win.focus(); if (relock) win.SHI.lock(); relock = false; ask(); } }
const SV = { qu: 'M3 19V7M3 8H17L20 5L17 2H3V8ZM4 11H16L19 14L16 17H4', tour: 'M4 17c3-6 6 1 9-4s2-7 6-8M17.5 3.500L20 5l-1.500 2.600M4 17h.01', map: 'M3 5l5-2 6 2 5-2v14l-5 2-6-2-5 2zM8 3v14M14 5v14', shot: 'M3 7h4l1.500-2.500h5L15 7h4v11H3zM11 9a3.300 3.300 0 1 0 .01 0z', ops: 'M3 6h9M16 6h3M3 11h3M10 11h9M3 16h8M15 16h4M14 4v4M8 9v4M13 14v4' }, icB = {};
for (const [k, f] of [['tour', () => tour()], ['map', () => pan(panNow === 'tu' ? '' : 'tu')], ['qu', () => panNow === 'qu' ? pan('') : quOpen()], ['shot', () => shot()], ['ops', () => pan(panNow === 'ops' ? '' : 'ops')]]) { const b = icB[k] = btn('', () => { if (!live) return; f(); if (!panNow) win.focus(); }); b.innerHTML = `<svg viewBox="0 0 22 22"><path d="${SV[k]}"/></svg>`; ic.append(b); }
const seatIc = () => { const p = phone() ? vw : $('vw-opts'); if(ic.parentNode!==p){if(p===vw)vw.insertBefore(ic,$('vw-leaf'));else p.prepend(ic);requestAnimationFrame(fitBar)} }; seatIc(); new ResizeObserver(seatIc).observe(vw);
// 曲子可单独收起，保留脚步和市声。音符与原来的小图标共用工具栏。
let scoreOn=true;
try{scoreOn=localStorage.getItem('mj-shi-score')!=='0'}catch{}
const scoreButton=btn('',()=>{
  if(!live)return;
  scoreOn=!(scoreOn && sound);
  try{localStorage.setItem('mj-shi-score',scoreOn?'1':'0')}catch{}
  win?.MJ?.sfx?.view?.score(scoreOn);
  if(scoreOn&&!sound)$('vw-snd').click();
  scoreName();win?.focus();
});
scoreButton.id='vw-score';
scoreButton.setAttribute('data-raw','');
scoreButton.innerHTML='<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M8 16V6l10-2v10M8 9l10-2M8 16c0 2-2 3-4 3-1.8 0-2.5-1.5-1.4-2.9 1.2-1.4 3.6-1.7 5.4-1.1M18 14c0 2-2 3-4 3-1.8 0-2.5-1.5-1.4-2.9 1.2-1.4 3.6-1.7 5.4-1.1"/><path class="score-slash" d="M3 3 20 20"/></svg>';
ic.insertBefore(scoreButton,icB.ops);
function scoreName(){
  const on=scoreOn&&sound;
  const name=['实景配乐','Scene music','情景の音楽','장면 음악'][lang()]||'实景配乐';
  scoreButton.title=say4(!sound?'bothOn':scoreOn?'scoreOff':'scoreOn');
  $('vw-snd').title=say4('soundBoth');
  scoreButton.setAttribute('aria-label',name);
  scoreButton.setAttribute('aria-pressed',String(on));
  scoreButton.querySelector('.score-slash').style.display=on?'none':'';
}
const icName = () => {scoreName(); requestAnimationFrame(fitBar); for (const k in icB) { icB[k].title = tr(WORD[k === 'map' ? 'plan' : k] || '')+(!hand?'  '+({qu:'G',map:'M',shot:'P',ops:'O',tour:'Space'})[k]:''); icB[k].setAttribute('aria-label', icB[k].title); } }; icName(); new MutationObserver(()=>{icName();if(live){labelStops();ask()}}).observe(document.documentElement, {attributes:true,attributeFilter:['data-lang']});
function drawOps() { const row = (t, ...c) => { const d = el('div', 'ln'); d.append(el('span', '', t), ...c); return d; }, pick = (on, t, f) => { const b = btn(t, () => { f(); keep(); drawOps(); }); b.setAttribute('aria-pressed', !!on); return b; }, L = [];
  if (!hand) L.push(row(WORD.look, pick(opt.lock, WORD.look_lock, () => { opt.lock = true; noLk = false; }), pick(!opt.lock, WORD.look_drag, () => { opt.lock = false; relock = false; }))); { const r = el('input'); r.type = 'range'; r.min = -1; r.max = 1; r.step = .05; r.value = Math.log2(opt.sens) / 1.6; r.setAttribute('aria-label', WORD.sens); r.oninput = () => { opt.sens = Math.pow(2, r.value * 1.6); keep(); }; L.push(row(WORD.sens, r)); }
  L.push(row(WORD.bob, pick(opt.bob, WORD.on, () => { opt.bob = true; }), pick(!opt.bob, WORD.off, () => { opt.bob = false; })), row(WORD.shot_title, pick(opt.ti, WORD.on, () => { opt.ti = true; }), pick(!opt.ti, WORD.off, () => { opt.ti = false; })));
  { const z = win?.ZHAN; for (const k of ['zhen', 'yan']) if (z?.set && k in z.set) L.push(row(WORD['o_' + k], pick(opt[k], WORD.on, () => { opt[k] = true; }), pick(!opt[k], WORD.off, () => { opt[k] = false; }))); if (z?.from) L.push(row(WORD.o_zhan, btn(WORD.o_cong, () => { z.from(0); pan(''); }))); if (hand && win?.YIN?.again) L.push(row(WORD.ops, btn(WORD.k_again, () => { pan(''); win.YIN.again(); }))); }
  const dl = el('dl'); if (hand) { dl.style.gridTemplateColumns = '1fr'; for (const k of ['touch_move', 'touch_look', 'touch_tele', 'touch_tap']) dl.append(el('dd', '', WORD[k])); } else for (const [t, k] of [['W A S D', 'k_move'], ['Shift', 'k_run'], ['↔', 'k_look'], ['E', 'k_act'], ['F', 'k_follow'], ...(win?.ZHAN?.crouch ? [['C', 'k_dun']] : []), ...(win?.YIN?.again ? [['T', 'k_again']] : []), ['1—8', 'k_spots'], ['Space', 'k_tour'], ['M', 'k_map'], ['P', 'k_photo'], ['H', 'k_hide'], ['⦿', 'k_tele'], ['Esc', 'k_free']]) { const d = el('dt'); if (k === 'k_look' || k === 'k_tele') d.innerHTML = `<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.300" style="vertical-align:-4px"><rect x="5" y="2" width="10" height="16" rx="5"/><path d="M10 2V8M5 8H15"/>${k === 'k_tele' ? '<path fill="currentColor" stroke="none" d="M10.600 2.600V7.400H14.400V7A4.400 4.400 0 0 0 10.600 2.600Z"/>' : ''}</svg>`; else d.append(...t.split(' ').map(key)); dl.append(d, el('dd', '', WORD[k])); }
  if(M.quality)L.push(M.quality.controls(1));L.push(dl); panE.replaceChildren(...L); }
/* ---------- 平面图 ---------- 纸底、墨线，走过的地方留一道淡痕。各处另有画法的写在它的数据里（tu.draw），没有就照走得到的地方勾出来 */
const tuC = el('canvas'); tuE.append(tuC); const tuQ = btn('', () => quOpen()); tuQ.id = 'vw-tuq'; tuE.append(tuQ); let tuK = null, tuT = 0, tuBase = null, tuResize = 0;
new ResizeObserver(()=>{ if(panNow!=='tu')return; cancelAnimationFrame(tuResize); tuResize=requestAnimationFrame(drawTu) }).observe(vw);
function drawTu() { /* 刚进门就开图：地面还没量完，分几帧量，画面不停 */ if (!vw.classList.contains('tu') || !win?.SHI) return; if (win.SHI.tuOk && !win.SHI.tuOk()) { requestAnimationFrame(drawTu); return; } tuQ.textContent = WORD.qu; tuQ.hidden = !(LU.qu[S.id] || []).length; let T; try { T = win.SHI.tu(); } catch (e) { return; } const [x0, z0, x1, z1] = T.box, W = vw.clientWidth * (phone() ? .92 : .8), /* 图和底下的“可去的地方”一起放进底栏以上那一块，矮屏上也不压住底栏 */ low = tuQ.hidden ? 0 : 60, room = vw.clientHeight - $('vw-bar').offsetHeight, H = Math.min((vw.clientHeight - 60) * .8, room - low - 30), rot = false, k = Math.max(.1, Math.min(W / (x1 - x0), H / (z1 - z0), 14)), w = Math.max(Math.min(260,W), (x1-x0)*k), h = Math.max(Math.min(150,H),(z1-z0)*k), r = Math.min(2, devicePixelRatio || 1), X = x => w / 2 + (x - (x0 + x1) / 2) * k, Z = z => h / 2 + (z - (z0 + z1) / 2) * k; tuK = { T, k, X, Z, w, h, r }; tuC.width = Math.round(w * r); tuC.height = Math.round(h * r); tuC.style.width = w + 'px'; tuC.style.height = h + 'px'; tuE.style.top = Math.max(15 + h / 2, (room - low) / 2) + 'px'; tuBase = el('canvas'); tuBase.width = tuC.width; tuBase.height = tuC.height; const g = tuBase.getContext('2d'); g.scale(r, r); g.fillStyle = T.ink?.paper || '#ece2c8'; g.fillRect(0, 0, w, h);
  { /* 纸纹 */ let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; g.globalAlpha = .05; g.strokeStyle = '#6b5226'; g.lineWidth = .6; for (let i = 0; i < w * h / 900; i++) { const x = R() * w, y = R() * h, l = 6 + R() * 22; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + R() * 2 - 1); g.stroke(); } g.globalAlpha = 1; }
  const ink = T.ink?.line || '#4a3f33'; g.lineJoin = g.lineCap = 'round'; if (T.draw) T.draw(g, { X, Z, k, w, h, ink, tr }); else { /* 走得到的地方：淡色铺底，边上勾一道墨线 */ const at = (i, j) => i >= 0 && j >= 0 && i < T.w && j < T.h && !!T.a[j * T.w + i], E = new Map(), W1 = T.w + 1, add = (a, b) => { const l = E.get(a); l ? l.push(b) : E.set(a, [b]); }; for (let j = 0; j < T.h; j++) for (let i = 0; i < T.w; i++) if (at(i, j)) { const a = j * W1 + i; if (!at(i, j - 1)) add(a, a + 1); if (!at(i + 1, j)) add(a + 1, a + 1 + W1); if (!at(i, j + 1)) add(a + 1 + W1, a + W1); if (!at(i - 1, j)) add(a + W1, a); }
    /* 边线连成圈，再抹平格子的锯齿 */ g.beginPath(); for (const [a0] of E) while (E.get(a0)?.length) { let P = [], a = a0, l; while ((l = E.get(a)) && l.length) { P.push([a % W1, Math.floor(a / W1)]); a = l.pop(); } if (P.length < 8) continue; for (let n = 0; n < 5; n++) P = P.map((p, i) => { const u = P[(i + P.length - 1) % P.length], v = P[(i + 1) % P.length]; return [(u[0] + 2 * p[0] + v[0]) / 4, (u[1] + 2 * p[1] + v[1]) / 4]; }); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](X(x0 + (p[0] - .5) * T.g), Z(z0 + (p[1] - .5) * T.g))); g.closePath(); }
    g.fillStyle = 'rgb(214,197,156)'; g.fill('evenodd'); g.strokeStyle = ink; g.lineWidth = 1.1; g.globalAlpha = .75; g.stroke(); g.globalAlpha = 1; }
  if (T.img) { const m = new Image(); m.onload = () => { if (tuK?.T !== T) return; g.drawImage(m, X(x0), Z(z0), (x1 - x0) * k, (z1 - z0) * k); names(g); tuLive(); }; m.src = T.img; } else names(g); tuLive(); }
/* 停留点：朱红小点，旁边写名；名字挤在一起时只留点 */
function names(g) { const { T, X, Z, w } = tuK, z = zi[S.id], box = []; g.font = `600 ${phone() ? 12 : 14}px ${getComputedStyle(goP).fontFamily}`; g.textBaseline = 'middle'; const put = (t, x, y, col, d = 9) => { const l = g.measureText(t).width; for (const [dx, dy, far] of [[d, 0], [-d - l, 0], [-l / 2, -17], [-l / 2, 18], [d, 14], [d, -14], [-d - l, 14], [-d - l, -14], [14, -30, 1], [-14 - l, -30, 1], [14, 30, 1], [-14 - l, 30, 1], [26, -48, 1], [-26 - l, -48, 1], [26, 48, 1], [-26 - l, 48, 1]]) { const b = [x + dx - 2, y + dy - 9, l + 4, 18]; if (b[0] < 2 || b[0] + b[2] > w - 2 || b[1] < 1 || b[1] + b[3] > tuK.h - 1 || box.some(o => b[0] < o[0] + o[2] && b[0] + b[2] > o[0] && b[1] < o[1] + o[3] && b[1] + b[3] > o[1])) continue; /* 引线不从别的字上穿过 */ if (far) { const lx = dx > 0 ? dx - 3 : dx + l + 3; if ([.3, .4, .5, .6, .7, .8, .9].some(t => box.some(o => o[2] > 14 && x + lx * t > o[0] && x + lx * t < o[0] + o[2] && y + dy * t > o[1] && y + dy * t < o[1] + o[3]))) continue; } box.push(b); if (far) { g.beginPath(); g.moveTo(x + Math.sign(dx) * 4, y + Math.sign(dy) * 5); g.lineTo(dx > 0 ? x + dx - 3 : x + dx + l + 3, y + dy); g.strokeStyle = 'rgba(74,63,51,.7)'; g.lineWidth = 1; g.stroke(); } g.strokeStyle = 'rgba(236,226,200,.92)'; g.lineWidth = 4; g.strokeText(t, x + dx, y + dy); g.fillStyle = col; g.fillText(t, x + dx, y + dy); return; } }; try { const e = win.SHI.eye; box.push([X(e.x) - 9, Z(e.z) - 10, 18, 20]); } catch (e) { /* 正在撤 */ } for (const q of T.qu || []) box.push([X(q.x) - 7, Z(q.z) - 7, 14, 14]); for (const s of T.spots) box.push([X(s.x) - 5, Z(s.z) - 5, 10, 10]); for (const s of T.spots) { const x = X(s.x), y = Z(s.z); g.beginPath(); g.arc(x, y, 4.2, 0, 7); g.fillStyle = '#a63a28'; g.fill(); g.lineWidth = 1.2; g.strokeStyle = '#f3ead2'; g.stroke(); put(tr(z.spots[s.i]), x, y, '#3b2a20'); } for (const m of T.marks || []) { const n = z.tu?.[m.id]; if (n) { const t = tr(n); put(t, X(m.x), Z(m.z), '#7a6446', -g.measureText(t).width / 2); } } for (const q of T.qu) { const x = X(q.x), y = Z(q.z); g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x + 6, y); g.lineTo(x, y + 6); g.lineTo(x - 6, y); g.closePath(); g.fillStyle = '#2f5a63'; g.fill(); put(tr(WORD.qu), x, y, '#2f5a63', 11); } }
function tuLive() { if (!tuK) return; const { X, Z, r } = tuK, g = tuC.getContext('2d'); let T; try { T = { eye: win.SHI.eye, trail: win.SHI.trail }; } catch (e) { return; } g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(tuBase, 0, 0); g.scale(r, r); g.beginPath(); (T.trail || []).forEach((p, i) => { if (!i || p[2]) g.moveTo(X(p[0]), Z(p[1])); else g.lineTo(X(p[0]), Z(p[1])); }); g.lineWidth = 3.4; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = 'rgba(166,58,40,.30)'; g.stroke(); const e = T.eye; g.save(); g.translate(X(e.x), Z(e.z)); g.rotate(e.yaw); { const c = g.createRadialGradient(0, 0, 2, 0, 0, 34); c.addColorStop(0, 'rgba(47,90,99,.42)'); c.addColorStop(1, 'rgba(47,90,99,0)'); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 34, -PI / 2 - .5, -PI / 2 + .5); g.fill(); } g.beginPath(); g.moveTo(0, -9); g.lineTo(5.6, 6.500); g.lineTo(0, 3.4); g.lineTo(-5.6, 6.500); g.closePath(); g.fillStyle = '#1f4450'; g.fill(); g.lineWidth = 1.2; g.strokeStyle = '#f3ead2'; g.stroke(); g.restore(); }
const PI = Math.PI; tuC.onclick = e => { if (!tuK) return; const b = tuC.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, { T, X, Z, k } = tuK; let n = -1, d = phone() ? 26 : 18; for (const s of T.spots) { const q = Math.hypot(X(s.x) - x, Z(s.z) - y); if (q < d) { d = q; n = s.i; } } if (n >= 0) { relock = relock || !hand && opt.lock && !noLk; go(n); return; } const wx = (T.box[0] + T.box[2]) / 2 + (x - tuK.w / 2) / k, wz = (T.box[1] + T.box[3]) / 2 + (y - tuK.h / 2) / k; if (win.SHI.goto(wx, wz)) { spot(-1); kanOff(); pan(''); } };
/* ---------- 拍照 ---------- */
let shotT = 0; async function shot() { if (!live || shotT) return; shotT = 1; try { let b = await win.SHI.photo(); if (opt.ti) b = await titled(b); if (!b) return; const u = URL.createObjectURL(b), a = el('a'), n = new Date(); a.href = u; a.download = `${tr(S.t).replace(/[\\/:*?"<>|]/g, '')}_${n.getHours()}${String(n.getMinutes()).padStart(2, '0')}${String(n.getSeconds()).padStart(2, '0')}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 20000); V.shot_ = b; flash(WORD.shot_done, 1800); } finally { shotT = 0; } }
async function titled(b) { const m = await createImageBitmap(b), c = el('canvas'); c.width = m.width; c.height = m.height; const g = c.getContext('2d'), u = Math.min(m.width, m.height * 1.6) / 1600, f = getComputedStyle($('vw-t')).fontFamily, f2 = getComputedStyle(goP).fontFamily; g.drawImage(m, 0, 0); g.textAlign = 'right'; g.textBaseline = 'alphabetic'; g.fillStyle = '#f7efdc'; g.shadowColor = 'rgba(9,15,29,.75)'; g.shadowBlur = 10 * u; for (const i of [0, 1]) { void i; g.font = `900 ${34 * u}px ${f}`; g.fillText(tr(S.t), m.width - 34 * u, m.height - 58 * u); g.font = `500 ${17 * u}px ${f2}`; g.fillText('liangdu-jiashen.pages.dev', m.width - 34 * u, m.height - 32 * u); } return new Promise(r => c.toBlob(r, 'image/png')); }
const tour = () => { if (!live) return; pan(''); kanOff(); shutLeaf(); win.SHI.tour(); };
/* ---------- 画面里报上来的事 ---------- */
const ON = {
  lock(on, how) { lk = on; vw.classList.toggle('suo', on); if (on) { guideUntil=0;hint(); vw.classList.remove('ask'); } else { ON.aim(null); if (!panNow) offAt = performance.now(); /* 按 Esc 放开的：藏起的底栏回来，导览、跟随也停下 */ if (how === 'esc' && !panNow) { vw.classList.remove('bare'); if (win?.SHI.led && win.SHI.led !== 'fly') win.SHI.stop(); } } ask(); btns(); },
  nolock() { noLk = true; ask(); flash(WORD.nolock, 4200); },
  aim(a) { dot.classList.toggle('see', !!a); if (!a) return; const q = zi[S.id].kan?.[a.id]; dotT.textContent = a.go ? WORD.qu : q?.n || ''; dotK.replaceChildren(key('E'), el('span', '', a.zuo ? WORD[q?.d] || WORD.do : WORD.near)); if (a.gen) dotK.append(' ', key('F'), el('span', '', WORD.follow)); },
  dun: on => dunT(on), kan, qu(id, to) { quOpen(to); }, gen() { btns(); if (!win.SHI.led) kanOff(); }, dao(on) { icB.tour.setAttribute('aria-pressed', !!on); vw.classList.toggle('dao', !!on); if (on) flash(hand ? '' : WORD.tour_on, 3200); else flash(''); },
  walk() { if(guideUntil){guideUntil=0;vw.classList.remove("ask")} if (!walk0) try { const e = win.SHI.eye; walk0 = [e.x, e.z]; } catch (e) { /* 正在撤 */ } if (phone()) shutLeaf(); } };
let offAt = 0, walk0 = null;
const ui0 = () => { lastFoot=-1; pageAction.hidden=true; lk = false; noLk = false; panNow = ''; for(const k of ['map','qu','ops','tour'])icB[k].setAttribute('aria-pressed','false'); kanNow = ''; kanAt = null; walk0 = null; relock = false; dot.classList.remove('see'); doB.classList.remove('on'); vw.classList.remove('suo', 'pan', 'tu', 'ops', 'qu', 'ask', 'dao', 'rise', 'fall'); flash(''); srcP.textContent = ''; for (const k in icB) icB[k].setAttribute('aria-pressed', 'false'); };
const uiReady = () => { labelStops(); firstHint();icName();win.MJ.sfx?.view?.score(scoreOn);win.SHI.sound(sound); toIn(); dunB.hidden = !hand || !win.ZHAN?.crouch; dunT(win.ZHAN?.duck); ask(); if (hand) hint(); };
let lastFoot=-1;
const walkBarSize=new ResizeObserver(()=>{lastFoot=-1;});
walkBarSize.observe(barE);
function uiFrame() { try {
  if(rideWas!==!!win?.MJ?.view?.world?.ride)ask();
  if(!pageAction.hidden){if(win.SHI.at!==actionIndex&&!win.SHI.led)pageAction.hidden=true;else actState()}
  if(lastFoot<0) { const height=barE.offsetHeight; win.SHI.foot(height); lastFoot=height; } const e = win.SHI.eye; if (walk0 && Math.hypot(e.x - walk0[0], e.z - walk0[1]) > 1.5) { hint(1); walk0 = null; } /* 走开几步，说明就收起 */ if (kanAt && !win.SHI.led && Math.hypot(e.x - kanAt[0], e.z - kanAt[1]) > 3.2) kanOff(); if (stopAt && !kanNow && !win.SHI.led && !win.MJ.view.world?.ride && Math.hypot(e.x - stopAt[0], e.z - stopAt[1]) > 5) { stopAt = null; $('vw-leaf').classList.add('off'); } } catch (e) { /* 正在撤 */ } if (panNow === 'tu' && performance.now() - tuT > 60) { tuT = performance.now(); tuLive(); } }
/* 按键：走动、看、跟着走由画面自己用掉，其余到这里。c 是键的位置，开着中文输入法也认得 */
const codeOf = e => e.code && e.code !== 'Unidentified' ? e.code : /^[a-z]$/i.test(e.key) ? 'Key' + e.key.toUpperCase() : /^\d$/.test(e.key) ? 'Digit' + e.key : e.key === ' ' ? 'Space' : e.key;
const hot = (k, c) => { c = c || codeOf({ key: k }); if ((c==='F2'||k==='F2')&&!J&&!panNow&&live){M.fankui?.walk?.();return;} if (J) { if (c === 'Escape' || k === 'Escape') halt(); return; } if (c === 'Escape' || k === 'Escape') { /* 放开鼠标的那一下，有的浏览器会把同一个按键再送来一次 */ if (performance.now() - offAt < 90) return; if (panNow) { relock = false; pan(''); } else if (vw.classList.contains('bare')) vw.classList.remove('bare'); else if (live && win.SHI.led) win.SHI.stop(); else if(kanNow) closeCard(); else shut(); return; } if (c === 'Tab') { vw.classList.remove('bare'); (steps.querySelector('[aria-current]') || $('vw-out')).focus(); return; } if (!live) return;
  const n = /^(?:Digit|Numpad)([1-9])$/.exec(c); if (n) { if (panNow === 'qu') { quE.querySelectorAll('button:not(.vw-trip-x)')[n[1] - 1]?.click(); return; } if(!panNow)go(n[1] - 1); return; } if(c==='KeyG'){if(panNow==='qu')pan('');else quOpen();return;} if(panNow && !['KeyM','KeyO'].includes(c))return; if (c === 'Space') tour(); else if (c === 'KeyH') vw.classList.toggle('bare'); else if (c === 'KeyM') pan(panNow === 'tu' ? '' : 'tu'); else if (c === 'KeyP') shot(); else if (c === 'KeyO') pan(panNow === 'ops' ? '' : 'ops'); };
/* 实景开着时键盘不再传给地图；焦点在外面这一页时，把键转给画面 */
const keyIn = (t, e) => {
  if (vw.hidden || pre) return; if (document.querySelector('dialog:modal')) { if (live) win.SHI.blur(); return; } e.stopImmediatePropagation(); if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab') return; const b = e.target.closest?.('button,input'); if (b && (e.key === ' ' || e.key === 'Enter' || b.matches('input') && /^Arrow/.test(e.key))) return; e.preventDefault(); if (live && !(panNow && t === 'keydown' && panNow !== 'tu') && win.SHI.key(t, e)) return; if (t === 'keydown' && !e.repeat) hot(e.key, codeOf(e));
}; for (const t of ['keydown', 'keyup']) addEventListener(t, e => keyIn(t, e), true);
/* 切走窗口、弹出对话框时按键清零 */ const zero = () => { try { win?.SHI?.blur(); } catch (e) { /* 正在撤 */ } }; addEventListener('blur', () => { if (document.activeElement?.tagName !== 'IFRAME') zero(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) zero(); }); new MutationObserver(zero).observe($('srcs'), { attributes: true, attributeFilter: ['open'] });
/* 点面板外面就收起 */ vw.addEventListener('pointerdown', e => { if (panNow && !e.target.closest('#vw-pan,#vw-tu,#vw-qu,#vw-ic')) { pan(''); } }); { const d = mk('vw-cover'); d.style.cssText = 'position:absolute;inset:0;display:none;z-index:4'; vw.append(d); new MutationObserver(() => { d.style.display = panNow ? 'block' : 'none'; }).observe(vw, { attributes: true, attributeFilter: ['class'] }); }
vw.addEventListener('wheel', e => e.stopPropagation());

/* ---------- 各处之间 ---------- 从脚下升起来，正是地图上这座城；沿当时走得通的路线走一段，年月跟着变，再落到下一处。全程用地图原有的镜头与船马 */
/* 路口：n 地点 [经度, 纬度]；w 两地之间的路 [甲, 乙, 走法, 途经…]。走法：ma 陆路骑马　he 江河与运河　hai 海船 */
const LU = { n: { 宁远: [120.71, 40.62], 山海关: [119.75, 40.0], 北京: [116.4, 39.9], 天津: [117.2, 39.13], 临清: [115.7, 36.85], 济宁: [116.58, 35.4], 淮安: [119.0, 33.5], 扬州: [119.43, 32.39], 南京: [118.79, 32.02], 苏州: [120.62, 31.3], 杭州: [120.17, 30.25], 舟山: [122.1, 30.0], 长崎: [129.87, 32.75], 巴达维亚: [106.83, -6.12], 好望角: [18.4, -34.3], 阿姆斯特丹: [4.89, 52.37], 科隆: [6.96, 50.94], 雷根斯堡: [12.1, 49.02], 维也纳: [16.37, 48.21] },
  w: [['宁远', '山海关', 'ma', [120.3, 40.3]], ['山海关', '北京', 'ma', [118.9, 39.88], [118.2, 40.0], [117.4, 40.03]], ['北京', '天津', 'he', [116.66, 39.9], [117.0, 39.5]], ['天津', '临清', 'he', [116.85, 38.3], [116.3, 37.45]], ['临清', '济宁', 'he', [115.98, 36.45], [116.3, 35.9]], ['济宁', '淮安', 'he', [117.3, 34.7], [118.3, 34.0]], ['淮安', '扬州', 'he', [119.3, 33.0]], ['扬州', '南京', 'he', [119.2, 32.24]], ['扬州', '苏州', 'he', [119.5, 32.2], [119.95, 31.78]], ['苏州', '杭州', 'he', [120.75, 30.75]], ['杭州', '舟山', 'hai', [120.7, 30.3], [121.5, 30.3]], ['舟山', '长崎', 'hai', [124.5, 30.8], [127.6, 32.0], [129.5, 32.5]],
    ['长崎', '巴达维亚', 'hai', [128.6, 31.6], [124.2, 27.4], [120.0, 23.6], [117.2, 20.0], [112.6, 13.0], [109.2, 5.0], [107.2, -1.5], [106.7, -5.2]], ['巴达维亚', '好望角', 'hai', [105.4, -6.4], [96, -11], [78, -19], [58, -26], [38, -32.5], [27, -35.2]], ['好望角', '阿姆斯特丹', 'hai', [10, -28], [-4, -16], [-16, -2], [-25, 12], [-28, 28], [-22, 42], [-10, 48.6], [-3, 50.0], [1.5, 51.1], [3.6, 52.6], [4.7, 53.05], [5.1, 52.6]], ['阿姆斯特丹', '科隆', 'he', [5.1, 52.05], [6.1, 51.85], [6.6, 51.4]], ['科隆', '雷根斯堡', 'ma', [7.6, 50.35], [8.68, 50.11], [9.93, 49.79], [11.08, 49.45]], ['雷根斯堡', '维也纳', 'he', [12.9, 48.85], [13.46, 48.57], [14.29, 48.31], [15.6, 48.4]]],
  /* 各处从这里可以去的地方 */ qu: { ningyuan: ['zhengyang', 'jiashen'], huxin: ['qinhuai', 'nagasaki', 'zhengyang'], zhengyang: ['jiashen', 'ningyuan', 'huxin'], jiashen: ['zhengyang', 'qinhuai'], amsterdam: ['vienna', 'nagasaki'], vienna: ['amsterdam'], qinhuai: ['huxin', 'nagasaki', 'zhengyang'], nagasaki: ['huxin', 'qinhuai', 'amsterdam'] }, at: { 'huxin': '杭州' } };
const D0 = Math.PI / 180, km = (a, b) => { const p = a[1] * D0, q = b[1] * D0, h = Math.sin((q - p) / 2) ** 2 + Math.cos(p) * Math.cos(q) * Math.sin((b[0] - a[0]) * D0 / 2) ** 2; return 12742 * Math.asin(Math.min(1, Math.sqrt(h))); }, spotOf = q => q.at;
/* 找一条路：[{ way, p:[[经, 纬]…] }…]，按路程取短的 */
function route(a, b) { if (a === b) return []; const dist = { [a]: 0 }, prev = {}, todo = new Set(Object.keys(LU.n)); const segs = LU.w.map(([p, q, way, ...via]) => { const L = [LU.n[p], ...via, LU.n[q]]; let d = 0; for (let i = 1; i < L.length; i++) d += km(L[i - 1], L[i]); return { p, q, way, L, d }; }); while (todo.size) { let u = null; for (const n of todo) if (dist[n] !== undefined && (u === null || dist[n] < dist[u])) u = n; if (u === null || u === b) break; todo.delete(u); for (const s of segs) { const v = s.p === u ? s.q : s.q === u ? s.p : null; if (!v || !todo.has(v)) continue; const d = dist[u] + s.d; if (dist[v] === undefined || d < dist[v]) { dist[v] = d; prev[v] = [u, s]; } } } if (dist[b] === undefined) return null; const out = []; for (let v = b; v !== a;) { const [u, s] = prev[v]; out.unshift({ way: s.way, p: s.p === u ? s.L : s.L.slice().reverse() }); v = u; } return out; }
/* 一程：匀顺的曲线，按公里取点 */
function trip(a, b) { const L = route(a, b); if (!L) return null; const P = [], raw = []; for (const s of L) s.p.forEach((q, i) => { if (!i && raw.length) return; raw.push([q[0], q[1], s.way]); }); if (raw.length < 2) return { P: [[...LU.n[a], 0, 'ma']], len: 0, first: 'ma' }; for (let i = 1; i < raw.length; i++) if (raw[i][0] - raw[i - 1][0] > 180) raw[i][0] -= 360; let len = 0; const g = (i, j) => raw[Math.max(0, Math.min(raw.length - 1, i))][j]; for (let i = 0; i < raw.length - 1; i++) for (let k = 0; k < 14; k++) { const t = k / 14, c = j => { const p0 = g(i - 1, j), p1 = g(i, j), p2 = g(i + 1, j), p3 = g(i + 2, j); return p1 + .5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0))); }, q = [c(0), c(1), 0, raw[i + 1][2]]; if (P.length) len += km(P.at(-1), q); q[2] = len; P.push(q); } { const e = raw.at(-1), q = [e[0], e[1], 0, e[2]]; len += km(P.at(-1), q); q[2] = len; P.push(q); } return { P, len, first: raw[1][2] }; }
const WAY = { ma: 'way_horse', he: 'way_ship', hai: 'way_ship' }, whenOf = q => lang() < 1 && !/　|至/.test(q.r) ? q.r : q.g;
/* 要去哪里 */
// 保留原来出行的方式、数字键和行程动画，补上往返路线和实景小样。
LU.n.鹿特丹=[4.48,51.92];
LU.w.push(['鹿特丹','阿姆斯特丹','he',[4.54,51.97],[4.71,52.014],[4.66,52.13],[4.76,52.23]]);
Object.assign(LU.qu,{suzhou:['huxin','qinhuai','zhengyang'],shanhai:['ningyuan','jiashen','zhengyang'],rotterdam:['amsterdam','vienna']});
for(const [k,v] of [['suzhou','huxin qinhuai'],['shanhai','ningyuan jiashen zhengyang'],['rotterdam','amsterdam vienna']])for(const from of v.split(' ')) LU.qu[from].unshift(k);
function quOpen(to) {
  if(!live)return;
  const L=LU.qu[S.id]||[],b=[];
  for(const id of L){
    const q=LIST.find(o=>o.id===id);
    if(!q)continue;
    const T=trip(spotOf(S),spotOf(q)); if(!T)continue;
    const k=btn('',()=>V.go2(id)),im=el('img'),label=el('span','vw-trip');
    im.alt='';im.decoding='async';im.src='shi/'+id+'.webp';im.onerror=()=>{im.hidden=true};
    label.append(el('strong','',tr(q.t)),el('span','',tr(q.at)+'　'+tr(q.g)));
    k.append(im,label,el('small','',T.len?say4('travel'):''));
    k.dataset.raw='';k.dataset.trip=id;b.push(k);
  }
  b.push(btn(WORD.to_map,()=>V.up()));
  b.forEach((k,i)=>k.prepend(key(i+1)));
  const head=el('h3','',WORD.qu),x=btn('',()=>pan(''));
  x.setAttribute('aria-label',say4('done_trip'));x.className='vw-trip-x';x.textContent='×';
  quE.replaceChildren(head,...b,x);quE.scrollTop=0;
  pan('qu');
  if(to)b.find(k=>k.dataset.trip===to)?.focus({preventScroll:true});
}
let J = null; const cap = mk('lu-cap', 'p'); stage.append(cap); const capT = el('span'), capS = el('small'), capI = el('i'), capY = el('b'); capT.dataset.raw = capS.dataset.raw = capY.dataset.raw = ''; capY.setAttribute('aria-hidden', 'true'); cap.append(capY, capT, capS, capI); cap.setAttribute('role', 'status');
const Z1 = 7.5, midZ = T => { /* 路上退到多远：看得见去路的大半 */ if (!T.len) return 2.6; let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const p of T.P) { const q = M.proj(p[0], p[1]); a = Math.min(a, q[0]); b = Math.max(b, q[0]); c = Math.min(c, q[1]); d = Math.max(d, q[1]); } const s = M.scale() / M.cam.z; return clamp(Math.min(M.VW * .62 / Math.max(b - a, 8), M.VH * .5 / Math.max(d - c, 8)) / s, .42, 4.2); };
/* 升起：画面里的镜头往上走，同时露出底下的地图，地图从这座城的近处接着往后退 */
function rise(then) { const ll = S.ll, d = S.d; relock = false; pan(''); kanOff(); V.stir = true; M.setFollow(false); vw.classList.add('bare'); win.SHI.unlock(); win.SHI.fly(true); document.body.classList.add('lutu'); setTimeout(() => { if (!V.on) return; /* 从战场、风物里进来的，先把那一页收掉，底下才是地图 */ back = null; leave = null; if (document.body.dataset.mode === 'battle') M.battle.close(); if (M.story?.on) M.story.close?.(); M.play?.(false); M.seek(M.pAt(d)); const [x, y] = M.proj(...ll); shut(false, true); M.setFollow(false); M.play?.(false); M.aim(ll[0], ll[1], Z1); M.cam.x = x; M.cam.y = y; M.cam.z = Z1; M.dirty(); then?.(); }, 700); }
V.up = () => { if (!live || J) return; const ll = S.ll; rise(() => { J = { up: 1, t: 0, ll }; }); };
/* 去另一处 */
V.go2 = id => { const q = LIST.find(o => o.id === id); if (!q || !live || !V.on || J) return false; const a = S, T = trip(spotOf(a), spotOf(q)); if (!T) return false; rise(() => { const w = T.len ? clamp(5.5 + 2.1 * Math.log(1 + T.len / 160), 6, 17) : 3; J = { T, a, q, t: 0, run: w, d0: a.d, d1: q.d, z: midZ(T), u: 0, clock: 0 }; capT.textContent = say4('arrive', { y: tr(whenOf(q)), p: tr(q.at) }); capS.textContent = hand ? '' : tr(WORD.esc_map); capI.style.setProperty('--p', 0); setTimeout(() => cap.classList.toggle('on', !!J), 1500); amb(T.first); setTimeout(() => { if (J?.q === q) V.open(id, { quiet: true }); }, 1750); }); return true; };
/* 路上的声音：马蹄或行船，取地图已有的录音 */
let ambE = null, ambK = ''; function amb(k) { const f = k ? { ma: 'horse', he: 'row', hai: 'ship' }[k] : ''; if (f === ambK) return; ambK = f; const o = ambE; ambE = null; if (o) { const v = o.volume; let i = 0; const h = setInterval(() => { o.volume = Math.max(0, v * (1 - ++i / 14)); if (i >= 14) { clearInterval(h); o.pause(); o.src = ''; } }, 50); } if (!f || !sound) return; try { const e = ambE = new Audio('audio/amb/' + f + '.ogg'), to = .34 * M.songs.volume(); e.loop = true; e.volume = 0; e.play().catch(() => {}); let i = 0; const h = setInterval(() => { if (e !== ambE || ++i > 20) return clearInterval(h); e.volume = Math.min(1, to * i / 20); }, 60); } catch (e) { /* 没有这段录音就不出声 */ } }
/* 停在地图上 */
function halt() { if (!J) return; const q = J; J = null; amb(''); cap.classList.remove('on'); document.body.classList.remove('lutu'); if (pre) { pre = false; clear(); ac?.close?.().catch(() => {}); ac = null; delete window.SHIHOST; vw.classList.remove('quiet', 'in', 'on'); vw.hidden = true; } M.setFollow(false); M.huds?.(); M.dirty(); void q; }
/* 地图自己的一处毛病：都城迁走后，名字原先靠上靠下的写法不再有，world.js 第 459 行就报错，整张图停住。年份跳得远时容易碰上，这里先把旧写法改回左右 */ if (M.cityType) { const f = M.cityType; M.cityType = c => { const k = c?.look; if (k && k.b > 3 && M.tierOf(c)) k.b = k.b % 2 ? 0 : 1; return f(c); }; }
V.halt = halt; Object.defineProperty(V, 'trip', { get: () => J && { u: J.u, t: J.t, run: J.run, wait: !!J.wait, to: J.q?.id, up: !!J.up, z: M.cam.z } });
const onP = (T, s) => { const P = T.P; let a = 0, b = P.length - 1; if (!b) return [P[0][0], P[0][1], P[0][3], 0]; while (b - a > 1) { const m = a + b >> 1; P[m][2] <= s ? a = m : b = m; } const k = clamp((s - P[a][2]) / (P[b][2] - P[a][2] || 1), 0, 1); return [P[a][0] + (P[b][0] - P[a][0]) * k, P[a][1] + (P[b][1] - P[a][1]) * k, P[b][3], a + k]; }, sm = u => u * u * u * (u * (6 * u - 15) + 10);
const DOWN = 3; /* 起头退远、末了推近各用的秒数 */
function ride(dt) { if (!J) return; if (document.activeElement?.tagName === 'IFRAME') { document.activeElement.blur(); window.focus(); } J.t += Math.min(dt, .05); const o = J; if (o.up) { const u = clamp(o.t / 3.2, 0, 1); M.aim(o.ll[0], o.ll[1], Math.exp(Math.log(Z1) + (Math.log(1.6) - Math.log(Z1)) * sm(u))); if (o.t > 1) { document.body.classList.remove('lutu'); } if (u >= 1) J = null; return; }
  o.clock += dt; const T = o.T, all = o.run + DOWN * .8, u = clamp((o.t - .8) / o.run, 0, 1), k = o.u = T.len ? sm(u) * .5 + u * .5 : u, ready_ = pre && live; let s = o.t < DOWN ? 1 - sm(o.t / DOWN) : 0; if (u >= 1 && !ready_) { o.wait = 1; o.t = Math.min(o.t, .8 + o.run); if (vw.classList.contains('bad')) {
    // 赶路时预载失败，到达后让同一个重试按钮可用。
    pre = false; halt(); vw.classList.remove('quiet'); V.on = true; M.hold(true);
    if (!history.state?.shi) history.pushState({ ...history.state, shi: S.id }, '');
    again.focus({ preventScroll: true }); return;
  } } else if (o.t > .8 + o.run - DOWN * .55) { o.t1 = (o.t1 || 0) + (ready_ ? dt : 0); s = Math.max(s, sm(clamp(o.t1 / DOWN, 0, 1))); }
  const p = onP(T, k * T.len); o.p = p; amb(T.len ? p[2] : ''); M.seek(M.pAt(o.d0 + (o.d1 - o.d0) * sm(u))); M.aim(((p[0] + 540) % 360 + 360) % 360 - 180, p[1], Math.exp(Math.log(o.z) + (Math.log(Z1) - Math.log(o.z)) * s)); M.setFollow(false); { const y = $('yr').textContent + (['年', '', '年', '년'][lang()] ?? ''); if (y !== capY.textContent) capY.textContent = y; } capI.style.setProperty('--p', o.wait ? .85 + .15 * prog : .85 * k);
  if (ready_ && u >= 1 && (o.t1 || 0) >= DOWN * .86) land(); void all; }
function land() { const q = J; J = null; amb(''); cap.classList.remove('on'); vw.classList.remove('quiet', 'in', 'bare'); void vw.offsetWidth; vw.classList.add('fall', 'in'); pre = false; win.SHI.fly(false); at = 0; seen = -1; late = 1; side0 = performance.now() + 3200; spot(0); late = 0; clearTimeout(leafT); { const w = win; leafT = setTimeout(() => { if (w === win && live && !kanNow) $('vw-leaf').classList.remove('off'); }, 3400); } if (!history.state?.shi) history.pushState({ ...history.state, shi: S.id }, ''); setTimeout(() => { V.on = true; M.hold(true); document.body.classList.remove('lutu'); vw.classList.remove('fall'); ask(); win?.focus(); win?.SHI.blur(); if (V.want && !hand) win?.SHI.lock(); }, 1250); void q; }
/* 在地图上画：走过的一段实线，前面的虚线，领头的一枚和随行的两枚 */
if (LIST.length) M.mode.extra.push({ under(Y) { const o = J; if (!o || o.up || !o.p || !o.T.len) return; const P = o.T.P, n = o.p[3]; const line = (a, b, w, c, dash) => { Y.save(); Y.beginPath(); let up = true; const put = (l, t) => { const [x, y, z] = M.S(...M.proj(((l + 540) % 360 + 360) % 360 - 180, t)); if ((z ?? 1) < .05) { up = true; return; } up ? Y.moveTo(x, y) : Y.lineTo(x, y); up = false; }; for (let i = Math.ceil(a); i <= Math.floor(b); i++) { if (i === Math.ceil(a) && a < i) put(...onP(o.T, P[Math.floor(a)][2] + (P[Math.ceil(a)][2] - P[Math.floor(a)][2]) * (a - Math.floor(a)))); put(P[i][0], P[i][1]); } if (b > Math.floor(b)) put(o.p[0], o.p[1]); Y.lineCap = Y.lineJoin = 'round'; if (dash) Y.setLineDash(dash); Y.lineWidth = w; Y.strokeStyle = c; Y.stroke(); Y.restore(); };
  line(n, P.length - 1, 1.4, 'rgba(247,239,220,.5)', [2, 7]); line(0, n, 4.2, 'rgba(13,21,39,.55)'); line(0, n, 2.1, 'rgba(226,196,130,.95)'); },
  over(Y) { const o = J; if (!o || o.up || !o.p || !o.T.len) return; const n0 = { ma: 'horse', he: 'peng', hai: 'junk' }, e = o.a.ll[0] < 40 && o.q.ll[0] < 40 || Math.max(o.T.len, 0) > 9000; const s0 = o.p; const pxk = (() => { const a = M.S(...M.proj(s0[0], s0[1])), b = M.S(...M.proj(s0[0], s0[1] + .5)); return Math.hypot(a[0] - b[0], a[1] - b[1]) / 55; })(); for (const j of [2, 1, 0]) { const s = clamp(o.u * o.T.len - j * 34 / Math.max(pxk, 1e-4), 0, o.T.len); if (j && s <= 0) continue; const p = onP(o.T, s), a = onP(o.T, Math.max(0, s - 6 / Math.max(pxk, 1e-4))), b = onP(o.T, Math.min(o.T.len, s + 6 / Math.max(pxk, 1e-4))), [x, y, z] = M.S(...M.proj(((p[0] + 540) % 360 + 360) % 360 - 180, p[1])); if ((z ?? 1) < .1) continue; if (b[0] - a[0]) o.dir = b[0] > a[0] ? 1 : -1; const nm = e ? { ma: 'horseW', he: 'canoe', hai: 'fluyt' }[p[2]] : n0[p[2]], m = M.token(nm, [196, 160, 96]); if (m) M.stamp(Y, m, x, y, o.dir || 1, (j ? .74 : 1.05) * clamp(M.VW / 1300, .75, 1.15), M.REDUCED ? 0 : o.clock + j * .7, j * 3.1, null); } },
  tick(dt) { ride(dt); } });
/* 路上只认 Esc：停在地图上；其余的键不传给地图 */
const keyJ = e => { if (!J) return false; if (e.key === 'Escape') halt(); e.stopImmediatePropagation(); e.preventDefault(); return true; }; addEventListener('keydown', keyJ, true);
/* 地图上换图层的数字键、收小表和人物卡的 Esc 都登记得比这里早。index.html 最先叫的是 modebar.key，就在那里抢先接过来，进了实景、赶着路的时候地图一个键也收不到 */
if (M.modebar?.key) { const k0 = M.modebar.key; M.modebar.key = e => { if (keyJ(e)) return; if (!vw.hidden && !pre) { keyIn('keydown', e); return; } k0(e); }; }
/* 上一处是锁着鼠标走的，到了下一处接着锁 */ V.want = false; { const l0 = ON.lock; ON.lock = (on, how) => { if (on) V.want = true; else if (how === 'esc') V.want = false; l0(on, how); }; }

/* ---------- 入口 ---------- */
const enter = (q, f) => { f?.(); V.open(q.id); }, icon = b => M.icon ? M.icon(b, 'eye') : b;
V.door = (b, k, v, named, before) => { const s = V.all(k, v)[0]; b.hidden = !s; if (!s) return; b.textContent = named ? WORD.shi + '　' + s.t : WORD.shi; b.onclick = () => { const r = before?.(); V.open(s.id, { leave: typeof r === 'function' ? r : null }); }; };
if (LIST.length) {
  { const go0 = M.battle.open; M.battle.open = (id, o) => { const r = go0(id, o), s = V.all('battle', id)[0]; $('b-ingrp').hidden = !s; $('b-in').onclick = () => s && V.open(s.id, { war: 1 }); return r; }; }
  new MutationObserver((l, o) => { const b = $('i-list').querySelectorAll('button'); if (b.length < LIST.length) return; o.disconnect(); b.forEach((b, i) => { const s = el('span', 'th'); s.style.backgroundImage = `url("shi/${LIST[i].id}.webp")`; b.prepend(s); }); }).observe($('i-list'), { childList: true });
  /* 卡片：城邑列在表里，大事与战役排在脚上 */
  const dress0 = M.onmap.dress; M.onmap.dress = o => {
    if (!o.shi) { o.shi = 1; const [, k, v] = /^(c|e|now|b|t):(.+)$/.exec(o.key || '') || []; if (k === 'c') { const l = V.all('city', v).filter(q=>M.period.has('i:'+q.id)), d = l.length && o.body.filter(b => b?.tagName === 'DL').pop(); if (d) { const dd = el('dd'); const feng = [...d.querySelectorAll('dt')].find(t => t.textContent === '风物')?.nextElementSibling; for (const q of l) { const same = [...feng?.querySelectorAll('button.lk') || []].find(x => x.textContent === q.t); if (same) { /* 当地特色里已有这一处，就在那一行后面加一个入口 */ same.after(btn(WORD.shi, () => enter(q), 'shi-go')); continue; } const s = el('span', 'xi shi'); s.append(btn(q.t, () => enter(q), 'lk'), el('small', '', q.g)); dd.append(s); } if (dd.childNodes.length) feng?.after(el('dt', 'zt', WORD.shi), dd) ; if (dd.childNodes.length && !d.contains(dd)) d.append(el('dt', 'zt', WORD.shi), dd); } }
      else if (k) { const q = V.all(k === 'b' ? 'battle' : k === 't' ? 'tale' : 'event', v.split('@')[0]).find(q=>M.period.has('i:'+q.id)); if (q) { const f = o.foot.filter(Boolean), i = f.findIndex(b => b.classList.contains('s')); f.splice(i < 0 ? f.length : i, 0, btn(WORD.shi, () => enter(q), 'm')); o.foot = f; } } }
    dress0(o);
  };
  /* 图上的记号：到了年份，当地多一枚，点开是一张小卡 */
  M.mark.ICON.shi = /*样*/["sI31;M3 14H45V46H3Z", "2hg.7/2.1;M34 16V45~M44 16V45", "sB27;M0 14.500L5 7H43L48 14.500Z", "lI1.1;M0 14.500L5 7H43L48 14.500Z", "2lK.7;M11 8L8 14M17.500 8L15.500 14M24 8V14M30.500 8L32.500 14M37 8L40 14", "fK;M24 17.5a12.5 12.5 0 1 0 .01 0Z", "fG;M30 20.500a2.700 2.700 0 1 0 .01 0Z", "fT;M12.500 35Q16 27 20.500 31.500 25 23.500 29.500 30 33 28 35.500 34 33.500 42.500 24 42.500 14.500 42 12.500 35Z", "1lI.8;M12.500 35Q16 27 20.500 31.500 25 23.500 29.500 30 33 28 35.500 34", "lG1.600;M24 17.5a12.5 12.5 0 1 0 .01 0Z", "lI1;M3 14.500V46H45V14.500", "1lI1;M0 46.500H48"]/*样*/;
  const card = q => { const im = el('div', 'pt shi-pt'), w = M.proj(q.ll[0], q.ll[1]); im.style.backgroundImage = `url("shi/${q.id}.webp")`; M.ka.open({ key: 'i:' + q.id, at: { mark: 'i:' + q.id, w, r: 14 }, g: q.g, s: q.at, t: q.t, body: [im, el('p', 't', q.x)], foot: [btn(WORD.shi, () => enter(q), 'm')] }); }; V.card = id => card(LIST.find(q => q.id === id));
  const A = M.mode, W = M.world; /* 北京一带人像、城名、大事题签挤在一处，给记号先占一个空位：由近到远、先右后左地找，占住以后不轻易挪动 */
  const kept = {}, seatBy = (boxes, x, y, s, id) => { const r = s / 2 + 1, free = (X, Y, k) => X > r + 6 && Y > r + 6 && X < M.VW - r - 6 && Y < M.VH - r - 6 && !boxes.some(b => X - r + k < b[0] + b[2] && X + r - k > b[0] && Y - r + k < b[1] + b[3] && Y + r - k > b[1]), o = kept[id]; let q = o && free(x + o[0], y + o[1], 5) ? o : null; if (!q) for (let R = 24; R < 190 && !q; R += 13) for (const a of [0, .5, -.5, 1, -1, 1.57, -1.57, 2.1, -2.1, 2.7, -2.7, 3.14]) { const v = [Math.cos(a) * R, Math.sin(a) * R]; if (free(x + v[0], y + v[1], -2)) { q = v; break; } } kept[id] = q; if (!q) return null; boxes.push([x + q[0] - r, y + q[1] - r, r * 2, r * 2]); return [x + q[0], y + q[1]]; };
  A.extra.push({ under(Y, d, boxes) { if (A.voyage || A.sea || M.showing || !A.plain) return; const z = M.mark.near(); if (z < .8) return; for (const q of LIST) { if (!M.period.has('i:'+q.id,d) || A.veil(...q.ll)) continue; const w = M.proj(...q.ll), [x, y, f] = M.S(...w); if ((f ?? 1) < .2) continue; const c = W.cities.find(c => c.vis && c.name === q.city), e = c && q.city === '北京' ? M.mark.ext(c) + 18 + (c.ok && c.lab > .3 && c.box && c.box[0] > c.sx ? c.box[2] + 4 : 0) : 0; /* 北京上下常有人像与城名，记号放在城的右边 */ const pin = c && boxes && q.city === '北京' ? seatBy(boxes, c.sx, c.sy, Math.round(27 * M.mark.U()), q.id) : null; M.mark.put({ key: 'i:' + q.id, id: 'i:shi', cls: 'shi', x: pin ? pin[0] : (c ? c.sx : x) + e, y: pin ? pin[1] : c ? c.sy : y, ding: pin, w0: w, s: 27, w: 2e4, tip: q.t, g: q.g, fn: () => card(q) }); } } });
}
})();

;
/* 放映的自定义选项：设置面板、哪一件之后插播什么、片长、存下的搭配与链接、放映中的按键与小条。放映本身怎样走在 app.js 的“放映”一节，两边只经 MJ.film（那边给的）与 MJ.fang（这边给的）往来。
   界面文字由 Codex Astra 执笔，四种语言都在下面 W 里，不经译文表 */
(() => {
const M = window.MJ, F = M.film, opt = F.opt, $ = M.$, WL = window.WORLDLINE, box = $('setup'), B = document.body, root = document.documentElement, clamp = M.clamp, Y0 = 1571, Y1 = 1722;
const W = {
  zh: {"g1":"内容","g2":"播放","g3":"声音","yr":"年份","yr_from":"起始年份","yr_to":"结束年份","q_all":"全部年份","q_1592":"万历三大征","q_1618":"三十年战争","q_1641":"明清交替","q_1690":"1690—1722","q_1673":"三藩至尼布楚","ev":"史事","ev_all":"全部","ev_five":"精选约5分钟","ev_ins":"只放有插播的","pick":"逐项选","picked":"已选{n}项","man":"人物足迹","voy":"远行","p_back":"返回设置","p_all":"全选","p_none":"全不选","p_empty":"所选年份和主线中没有可插播的内容","cap":"字幕","cap_all":"全部","cap_title":"仅标题","cap_off":"不显示","big":"字幕大小","cam":"镜头","cam_go":"跟随史事","cam_still":"固定全图","step":"下一件","step_off":"自动继续","step_on":"按空格继续","loop":"循环播放","mus_off":"关","amb":"音效","keys":"按键","keys_t":"空格键暂停或继续，←/→上一件/下一件，↑/↓调速，T键切换字幕，M键切换声音，Esc退出","s_full":"默认全片","s_five":"五分钟速览","s_war":"只看战役","s_class":"课堂用","s_calm":"慢速欣赏","t_full":"按默认设置从头到尾放映全片","t_five":"自动选出重要史事，约五分钟放完","t_war":"只播放战役演示","t_class":"只显示大号标题，每件暂停，按空格继续","t_calm":"慢速播放，不显示字幕，只保留配乐","save":"保存设置","save_ph":"给设置起名","save_ok":"保存","save_max":"已存满12套设置，请先删除一套","del":"删除设置“{n}”","link":"复制链接","link_ok":"已复制","link_no":"请选中网址并手动复制","guest":"已应用链接中的设置","none":"所选范围内没有可播放的内容","len":"全片约 {m} 分 {s} 秒","len_step":"全片约 {m} 分 {s} 秒，不含暂停时间","b_speed":"调节速度","b_cap_all":"全部字幕","b_cap_title":"仅标题","b_cap_off":"无字幕","b_snd_all":"配乐和音效","b_snd_mus":"仅配乐","b_snd_amb":"仅音效","b_snd_off":"静音","b_prev":"上一件","b_next":"下一件"},
  en: {"g1":"Content","g2":"Playback","g3":"Audio","yr":"Year range","yr_from":"Start year","yr_to":"End year","q_all":"All years","q_1592":"Wanli’s Three Campaigns","q_1618":"Thirty Years’ War","q_1641":"Ming to Qing","q_1690":"1690—1722","q_1673":"Three Feudatories to Nerchinsk","ev":"Events","ev_all":"All events","ev_five":"5-minute highlights","ev_ins":"With extras only","pick":"Choose items","picked":"{n} selected","man":"People’s travels","voy":"Journeys","p_back":"Back to settings","p_all":"Select all","p_none":"Deselect all","p_empty":"No extras are available for the selected years and storyline.","cap":"Captions","cap_all":"Full captions","cap_title":"Titles only","cap_off":"Off","big":"Caption size","cam":"Camera","cam_go":"Follow events","cam_still":"Fixed full map","step":"Next event","step_off":"Auto-advance","step_on":"Press Space","loop":"Loop","mus_off":"Off","amb":"Sound effects","keys":"Keyboard shortcuts","keys_t":"Space to pause or resume, ←/→ for the previous or next event, ↑/↓ to adjust speed, T to cycle captions, M to cycle audio modes, Esc to exit","s_full":"Full Show","s_five":"5-minute overview","s_war":"Battles only","s_class":"Classroom","s_calm":"Slow with music","t_full":"Play the entire Show with the default settings.","t_five":"Automatically select key events for a Show of about five minutes.","t_war":"Play only the battle reenactments.","t_class":"Show only large titles and pause after each event until you press Space.","t_calm":"Play slowly with no captions and only background music.","save":"Save preset","save_ph":"Preset name","save_ok":"Save","save_max":"You’ve saved 12 presets. Delete one before saving another.","del":"Delete preset “{n}”","link":"Copy link","link_ok":"Copied","link_no":"Select the URL and copy it manually.","guest":"Settings from the link have been applied.","none":"Nothing to play in the selected range.","len":"About {m} min {s} sec total","len_step":"About {m} min {s} sec, excluding pauses","b_speed":"Adjust speed","b_cap_all":"Full captions","b_cap_title":"Titles only","b_cap_off":"Captions off","b_snd_all":"Music and effects","b_snd_mus":"Music only","b_snd_amb":"Effects only","b_snd_off":"Muted","b_prev":"Previous event","b_next":"Next event"},
  ja: {"g1":"内容","g2":"再生","g3":"音声","yr":"年代","yr_from":"開始年","yr_to":"終了年","q_all":"全期間","q_1592":"万暦の三大征","q_1618":"三十年戦争","q_1641":"明清交代","q_1690":"1690—1722","q_1673":"三藩の乱からネルチンスク条約まで","ev":"出来事","ev_all":"すべて","ev_five":"約5分のダイジェスト","ev_ins":"追加シーンがあるもののみ","pick":"個別に選択","picked":"{n}件選択済み","man":"人物の足跡","voy":"旅路","p_back":"設定に戻る","p_all":"すべて選択","p_none":"すべて解除","p_empty":"選択した年代と本編には、追加できるシーンがありません。","cap":"字幕","cap_all":"すべて表示","cap_title":"見出しのみ","cap_off":"非表示","big":"字幕の大きさ","cam":"カメラ","cam_go":"出来事を追う","cam_still":"全図で固定","step":"次の出来事","step_off":"自動で進む","step_on":"スペースキーで進む","loop":"繰り返し再生","mus_off":"オフ","amb":"効果音","keys":"キー操作","keys_t":"スペースキーで一時停止と再開、←/→で前後の出来事へ、↑/↓で速度調整、Tキーで字幕切り替え、Mキーで音声切り替え、Escキーで終了","s_full":"全編上映","s_five":"5分で見る","s_war":"戦闘のみ","s_class":"授業用","s_calm":"音楽でゆっくり鑑賞","t_full":"標準設定で最初から最後まで上映します。","t_five":"主な出来事を自動で選び、約5分で上映します。","t_war":"戦闘の再現シーンだけを上映します。","t_class":"見出しだけを大きく表示し、出来事ごとに一時停止します。スペースキーで次へ進みます。","t_calm":"字幕を消し、音楽だけを流しながらゆっくり上映します。","save":"設定を保存","save_ph":"設定名を入力","save_ok":"保存","save_max":"設定は12件まで保存できます。先に1件削除してください。","del":"設定「{n}」を削除","link":"リンクをコピー","link_ok":"コピー済み","link_no":"URLを選択してコピーしてください。","guest":"リンク先の設定を適用しました。","none":"選択した範囲に再生できる内容がありません。","len":"全編で約{m}分{s}秒","len_step":"一時停止を除いて約{m}分{s}秒","b_speed":"再生速度を変更","b_cap_all":"字幕をすべて表示","b_cap_title":"見出しのみ","b_cap_off":"字幕なし","b_snd_all":"音楽と効果音","b_snd_mus":"音楽のみ","b_snd_amb":"効果音のみ","b_snd_off":"消音","b_prev":"前の出来事","b_next":"次の出来事"},
  ko: {"g1":"콘텐츠","g2":"재생","g3":"소리","yr":"연도","yr_from":"시작 연도","yr_to":"종료 연도","q_all":"전체 기간","q_1592":"만력제의 세 원정","q_1618":"30년 전쟁","q_1641":"명청 교체기","q_1690":"1690—1722","q_1673":"삼번의 난부터 네르친스크 조약까지","ev":"사건","ev_all":"전체","ev_five":"주요 사건 약 5분","ev_ins":"추가 장면이 있는 사건만","pick":"직접 선택","picked":"{n}개 선택됨","man":"인물의 발자취","voy":"먼 여정","p_back":"설정으로 돌아가기","p_all":"전체 선택","p_none":"전체 해제","p_empty":"선택한 연도와 본편에 추가할 수 있는 장면이 없습니다.","cap":"자막","cap_all":"전체 표시","cap_title":"제목만","cap_off":"숨기기","big":"자막 크기","cam":"카메라","cam_go":"사건 따라가기","cam_still":"전체 지도 고정","step":"다음 사건","step_off":"자동 진행","step_on":"스페이스바로 진행","loop":"반복 재생","mus_off":"끄기","amb":"효과음","keys":"단축키","keys_t":"스페이스바로 일시 정지 또는 재개, ←/→로 이전 또는 다음 사건 보기, ↑/↓로 속도 조절, T로 자막 전환, M으로 소리 전환, Esc로 종료","s_full":"전체 상영","s_five":"5분 요약","s_war":"전투만 보기","s_class":"수업용","s_calm":"음악과 함께 천천히","t_full":"기본 설정으로 처음부터 끝까지 상영합니다.","t_five":"주요 사건을 자동으로 골라 약 5분간 상영합니다.","t_war":"전투 재현 장면만 상영합니다.","t_class":"제목만 크게 표시하고 사건마다 멈춥니다. 스페이스바를 누르면 다음으로 넘어갑니다.","t_calm":"자막 없이 배경 음악만 들으며 느린 속도로 감상합니다.","save":"설정 저장","save_ph":"설정 이름 입력","save_ok":"저장","save_max":"설정을 12개까지 저장할 수 있습니다. 먼저 하나를 삭제해 주세요.","del":"‘{n}’ 설정 삭제","link":"링크 복사","link_ok":"복사됨","link_no":"주소를 선택한 후 직접 복사해 주세요.","guest":"링크에 포함된 설정을 적용했습니다.","none":"선택한 범위에 재생할 내용이 없습니다.","len":"전체 약 {m}분 {s}초","len_step":"일시 정지 시간 제외 약 {m}분 {s}초","b_speed":"재생 속도 조절","b_cap_all":"자막 전체 표시","b_cap_title":"제목만","b_cap_off":"자막 끔","b_snd_all":"음악과 효과음","b_snd_mus":"음악만","b_snd_amb":"효과음만","b_snd_off":"음소거","b_prev":"이전 사건","b_next":"다음 사건"}
};
const tx = (k, o = {}) => { const l = M.lang(), s = ((W[l] || W.zh)[k] || W.zh[k]).replace(/\{(\w)\}/g, (_, c) => o[c]); return l === 'zh' ? M.han(s) : s; };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
/* 自己的字：登记下来，换语言时重写一遍 */
const said = []; const say = (e, k, at) => { e.dataset.raw = ''; said.push([e, k, at]); return e; }, words = () => said.forEach(([e, k, at]) => at ? e.setAttribute(at, tx(k)) : e.textContent = tx(k));

/* ---------- 选项：认得的项与值。存在本机的、存下的搭配、别人给的链接，都从这里过一遍，不认得的一律丢开 ---------- */
const OO = ['on', 'off'], ONE = { ratio: ['full', '16:9', '9:16'], set: Object.keys(window.MUSIC), btl: OO, speed: ['1', '0.7', '1.5'], cards: OO, war: ['off', 'on', 'pick'], tale: ['off', 'on', 'pick'], ev: ['all', 'five', 'ins'], man: ['off', 'pick'], voy: ['off', 'pick'], cap: ['all', 'title', 'off'], big: ['off', 'on'], cam: ['go', 'still'], step: ['off', 'on'], loop: ['off', 'on'], mus: ['', 'on', 'off'], amb: ['', 'on', 'off'] };
ONE.set = ['mingjia', ...ONE.set.filter(k => k !== 'mingjia')]; const WALKS = ['world', ...ZONES.map(z => z[0])], MANY = { wars: ['war', id => M.battle.has(id)], tales: ['tale', id => STORIES.some(q => q.id === id)], men: ['man', id => M.people.all.some(p => p.n === id)], voys: ['voy', id => VOYAGES.some(v => v.id === id)] }, LIST = { war: 'wars', tale: 'tales', man: 'men', voy: 'voys' };
function clean(o) {
  const r = {}; if (!o || typeof o !== 'object') o = {}; for (const k in ONE) r[k] = typeof o[k] === 'string' && ONE[k].includes(o[k]) ? o[k] : ONE[k][0]; const y = (v, d) => { v = Math.round(Number(v)); return v >= Y0 && v <= Y1 ? v : d; };
  r.y0 = y(o.y0, Y0); r.y1 = y(o.y1, Y1); if (r.y0 > r.y1) [r.y0, r.y1] = [r.y1, r.y0];
  for (const k in MANY) { const [own, ok] = MANY[k]; r[k] = Array.isArray(o[k]) ? [...new Set(o[k].slice(0, 400).filter(v => typeof v === 'string' && ok(v)))] : []; if (r[own] === 'pick' && !r[k].length) r[own] = 'off'; if (r[own] !== 'pick') r[k] = []; } return r;
}
const BASE = clean({}), KEYS = Object.keys(BASE), LOOK = ['ratio', 'set', 'btl'], str = v => Array.isArray(v) ? [...v].sort().join() : String(v);
let setupDraft = null; const chosenWalk = () => setupDraft?.walk ?? M.walk;
const state = () => ({ walk: chosenWalk(), ...clean(opt) }), same = (a, b, skip = []) => (a.walk || 'world') === (b.walk || 'world') && KEYS.every(k => skip.includes(k) || str(a[k]) === str(b[k]));
Object.assign(opt, { ...clean(opt) });

/* ---------- 排片：放哪几件，哪一件之后插播什么，一共多长 ---------- */
const zoneAt = (lo, la) => window.zoneOf(((lo + 180) % 360 + 360) % 360 - 180, la), WHO = { war: id => M.battle.list.find(b => b.id === id), tale: id => STORIES.find(q => q.id === id), man: id => M.people.all.find(p => p.n === id), voy: id => VOYAGES.find(v => v.id === id) };
const near = (l, d, rg) => { let b = null, s = 1e9; for (const q of l) { const v = Math.abs(q.d - d) + (rg && q.rg !== rg ? 3 : 0); if (v < s) { s = v; b = q; } } return b; };
/* 某条线、某段年份里能插播的四类，各带挂在哪一年；不在范围里的不列 */
function offers(k, a, b, R) {
  const o = { war: [], tale: [], man: [], voy: [] }; if (!R.length) return o; const own = (z, d) => ({ z, d }), put = (t, id, z, d) => { if (!o[t].some(q => q.id === id) && WHO[t](id)) o[t].push({ id, ...own(z, d) }); };
  for (const q of R) if (q.b && M.battle.has(q.b)) o.war.push({ id: q.b, z: q.rg, d: q.d, q });
  if (k === 'cn') { for (const q of R) if (q.c && F.inter[M.EV[q.i].id]) put('tale', F.inter[M.EV[q.i].id], '', q.d); } else for (const [id, z, s, e] of WL.tales) if ((k === 'world' || z === k) && s < b + 1 && e > a) put('tale', id, z, clamp((Math.max(s, a) + Math.min(e, b + 1)) / 2, s, e));
  for (const p of M.people.all) { let at = null; p.s.forEach((s, i) => { if ((at === null || i === 1) && s.y < b + 1 && (p.s[i + 1]?.y ?? p.end) >= a && (k === 'world' || zoneAt(s.lo, s.la) === k)) at = Math.max(s.y, a); }); /* 不挂在出生那年，挂在他头一次出门的那年 */ if (at !== null) put('man', p.n, k === 'world' ? '' : k, at); }
  for (const v of VOYAGES) { if (v.d[0] >= b + 1 || v.d[1] < a) continue; const s = k === 'world' ? [0, 0, v.d[0]] : v.path.find(q => q[2] >= a && q[2] < b + 1 && zoneAt(q[0], q[1]) === k); if (s) put('voy', v.id, '', Math.max(s[2], a)); } return o;
}
/* 照原来的办法配风物：一件配一则，年月、地区都对得上的先配 */
const greedy = (k, R, busy) => { const got = new Map(), done = new Set(); if (k === 'cn') { for (const q of R) { const id = q.c && F.inter[M.EV[q.i].id]; if (id && !done.has(id)) { done.add(id); got.set(id, q); } } return got; }
  for (const q of R) { if (busy.has(q.key)) continue; const t = WL.tales.find(([id, z, a, b]) => z === q.rg && q.d >= a && q.d < b && !done.has(id)); if (t) { done.add(t[0]); got.set(t[0], q); } } return got; };
/* 五分钟：要紧的先取（名目见 worldline.js 的 brief），其余按年份匀着取，取到放得下为止 */
function five(k, R, o, must) {
  const rest = R.filter(q => !must.has(q.key)), rank = []; if (k === 'world') for (const t of WL.brief.split(' ')) { const i = rest.findIndex(q => q.t === t); if (i >= 0) rank.push(...rest.splice(i, 1)); }
  const have = [...rank, ...R.filter(q => must.has(q.key))]; while (rest.length) { let b = 0, s = -1; rest.forEach((q, i) => { const v = (have.length ? Math.min(...have.map(h => Math.abs(h.d - q.d))) : 1) * (q.m ? 1.7 : 1) + (q.b ? .3 : 0); if (v > s) { s = v; b = i; } }); const q = rest.splice(b, 1)[0]; have.push(q); rank.push(q); }
  const keep = new Set(must); let miss = 0; for (const q of rank) { keep.add(q.key); if (span(M.world.cut(k, keep), k, o) > 302) { keep.delete(q.key); if (++miss > 6) break; } } if (!keep.size && rank.length) keep.add(rank[0].key); return keep;
}
/* 史事本身放多久：各件的长短随快慢变，镜头赶远路、片头片尾不随快慢变 */
const span = (L, k, o) => L.dur / +o.speed + (o.cam === 'still' ? 0 : L.fly + (k === 'world' ? 2.5 : 0)) + (o.cards === 'on' ? F.T.cover + F.T.coda : 0);
const long = (t, id, v) => t === 'war' ? M.battle.time(id) / v + 1.8 : t === 'tale' ? F.T.tale : (t === 'man' ? M.people.time(WHO.man(id)) : M.voyage.timing(WHO.voy(id)).end) / v + 1.2;
let memo = '', last = null; function plan(o = opt, k = chosenWalk()) {
  const key = JSON.stringify([k, o]); if (key === memo) return last; const full = M.world.lineOf(k), a = o.y0, b = o.y1, R = a === Y0 && b === Y1 ? full : full.filter(q => q.d >= a && q.d < b + 1), can = offers(k, a, b, R), map = new Map(), got = { war: [], tale: [], man: [], voy: [] }, put = (q, t, id) => { if (!map.has(q.key)) map.set(q.key, []); map.get(q.key).push({ k: t, id }); got[t].push(id); };
  const picked = t => can[t].filter(q => o[LIST[t]].includes(q.id)), must = new Set(o.war === 'pick' ? picked('war').map(q => q.q.key) : []); let keep = null, pool = R; if (o.ev === 'five' && R.length) { keep = five(k, R, o, must); pool = R.filter(q => keep.has(q.key)); }
  if (o.war !== 'off') for (const q of can.war) if (pool.includes(q.q) && (o.war === 'on' || o.wars.includes(q.id))) put(q.q, 'war', q.id);
  if (pool.length) { if (o.tale !== 'off') { const G = greedy(k, pool, o.war !== 'off' ? map : new Map()), set = new Map(); if (o.tale === 'on') for (const [id, q] of G) set.set(q, id); else for (const q of picked('tale')) set.set(q.id, q); if (o.tale === 'on') set.forEach((id, q) => put(q, 'tale', id)); else for (const q of set.values()) put(near(pool, q.d, q.z), 'tale', q.id); }
    for (const t of ['man', 'voy']) if (o[t] === 'pick') for (const q of picked(t)) put(near(pool, q.d, q.z), t, q.id); }
  if (o.ev === 'ins') keep = new Set(map.keys()); const cut = R !== full || !!keep, L = !cut ? null : M.world.cut(k, keep || new Set(R.map(q => q.key))), T = L || { ...M.world.cut(k) }, none = !T.line.length; if (k === 'cn' && !cut) T.dur = M.EV.reduce((s, e) => s + e.dur, 0);
  let s = none ? 0 : span(T, k, o); if (!none) for (const [key, l] of map) { const q = T.line.find(q => q.key === key); s -= .09 * (q?.dur || 0) / +o.speed; for (const x of l) s += long(x.k, x.id, +o.speed); }
  memo = key; return last = { L, map, can, got, none, secs: Math.round(s), n: T.line.length };
}
const whole = k => { const l = M.world.lineOf(k).map(q => M.proj(...q.at)), x = l.map(q => q[0]), y = l.map(q => q[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
function begin() { Object.assign(opt, clean(opt)); const p = plan(); if (p.none) { sync(); return { none: true }; } list(null); finishSetup(true); return { L: p.L, plan: p.map, box: opt.cam === 'still' && M.walk !== 'world' ? whole(M.walk) : null }; }

/* ---------- 设置面板 ---------- */
const sheet = el('style'); document.head.append(sheet);
const pick = (k, v, key) => { const b = el('button'); b.type = 'button'; b.dataset.k = k; b.dataset.v = v; F.wire(b); return key ? say(b, key) : b; }, old = k => box.querySelector(`[data-k=${k}]`).closest('.row'), row = (label, ...x) => { const r = el('div', 'fy-r'), s = typeof label === 'string' ? say(el('span'), label) : label; r.append(s, ...x); return r; }, seg = (...x) => { const s = el('div', 'seg'); s.append(...x); return s; };
const reuse = k => { const r = old(k); return row(r.querySelector('span'), r.querySelector('.seg')); }, tri = (k, a, b) => seg(...[a, b].map(q => { const e = pick(k, q[0], q[1]); if (!q[1]) e.textContent = q[2]; return e; })), oo = k => tri(k, ['on', 0, '开'], ['off', 0, '关']);
const body = box.querySelector('.sk-body') || box, wrap = el('div', 'fyw'), sets = el('div', 'seg fy-sets'), ask = el('form', 'fy-ask'), note = el('p', 'fy-note'), left = el('section'), right = el('section'), sheetList = el('div', 'fy-list'); note.dataset.raw = ''; note.setAttribute('role', 'status'); ask.hidden = note.hidden = sheetList.hidden = true;
/* 年份：两头可拖的一条，彩带与底栏同一画法 */
const band = el('div', 'fy-band'), cv = el('canvas'), dim = [el('i'), el('i')], nob = ['y0', 'y1'].map((k, i) => { const b = say(el('button'), i ? 'yr_to' : 'yr_from', 'aria-label'); b.type = 'button'; b.setAttribute('role', 'slider'); b.setAttribute('aria-valuemin', Y0); b.setAttribute('aria-valuemax', Y1); return b; }), num = ['y0', 'y1'].map((k, i) => { const n = say(el('input'), i ? 'yr_to' : 'yr_from', 'aria-label'); n.type = 'text'; n.inputMode = 'numeric'; n.maxLength = 4; n.autocomplete = 'off'; return n; }); band.append(cv, ...dim, ...nob);
const YN = Y1 + 1 - Y0, setY = (i, v) => { v = clamp(Math.round(v), Y0, Y1); if (i) opt.y1 = Math.max(v, opt.y0); else opt.y0 = Math.min(v, opt.y1); lines(); }, commit = () => { M.syncOpt(); }, yrs = (a, b) => { opt.y0 = a; opt.y1 = b; commit(); };
let grab = -1; const atX = e => { const r = band.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width, 0, 1) * YN + Y0; }; band.addEventListener('pointerdown', e => { if (e.button) return; const d = atX(e), k = nob.indexOf(e.target.closest('button')); grab = k >= 0 ? k : Math.abs(d - opt.y0) <= Math.abs(d - opt.y1 - 1) ? 0 : 1; if (opt.y0 === opt.y1) grab = d > opt.y0 + .5 ? 1 : 0; band.setPointerCapture(e.pointerId); setY(grab, grab ? d - 1 : d); nob[grab].focus({ preventScroll: true }); e.preventDefault(); });
band.addEventListener('pointermove', e => { if (grab >= 0) setY(grab, atX(e) - (grab ? 1 : 0)); }); for (const t of ['pointerup', 'pointercancel']) band.addEventListener(t, () => { if (grab < 0) return; grab = -1; commit(); });
nob.forEach((b, i) => b.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageUp: 10, PageDown: -10, Home: -999, End: 999 }[e.key]; if (!d) return; e.preventDefault(); setY(i, (i ? opt.y1 : opt.y0) + d); commit(); }));
num.forEach((n, i) => { n.onchange = () => { const v = parseInt(n.value.replace(/[０-９]/g, c => '０１２３４５６７８９'.indexOf(c)), 10); if (v > 0) { const w = clamp(v, Y0, Y1); if (i) { opt.y1 = w; if (opt.y0 > w) opt.y0 = w; } else { opt.y0 = w; if (opt.y1 < w) opt.y1 = w; } } lines(); n.value = i ? opt.y1 : opt.y0; commit(); }; n.onfocus = () => n.select(); n.onkeydown = e => { const d = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); setY(i, (i ? opt.y1 : opt.y0) + d); commit(); } else if (e.key === 'Enter') { e.preventDefault(); n.onchange(); n.select(); } }; });
const QUICK = [['q_all', Y0, Y1], ['q_1592', 1592, 1600], ['q_1618', 1618, 1648], ['q_1641', 1641, 1647], ['q_1673', 1673, 1689], ['q_1690', 1690, 1722]].map(([k, a, b]) => { const e = say(el('button'), k); e.type = 'button'; e.onclick = () => yrs(a, b); e.on = () => opt.y0 === a && opt.y1 === b; return e; }), yrBox = el('div', 'fy-yr'), yrLine = el('div', 'fy-yl'); yrLine.append(num[0], band, num[1]); yrBox.append(yrLine, seg(...QUICK));
let inked = false; function ink() { const w = cv.clientWidth, h = cv.clientHeight, D = Math.min(3, devicePixelRatio || 1); if (!w || !box.open) return; const c = M.ban?.band?.(w, h, D); if (!c) { setTimeout(ink, 300); return; } inked = true; cv.width = c.width; cv.height = c.height; cv.getContext('2d').drawImage(c, 0, 0); }
function lines() { const a = (opt.y0 - Y0) / YN * 100, b = (opt.y1 + 1 - Y0) / YN * 100; dim[0].style.width = a + '%'; dim[1].style.left = b + '%'; dim[1].style.right = 0; nob[0].style.left = a + '%'; nob[1].style.left = b + '%'; [opt.y0, opt.y1].forEach((v, i) => { nob[i].setAttribute('aria-valuenow', v); if (document.activeElement !== num[i] || grab >= 0) num[i].value = v; }); QUICK.forEach(q => q.setAttribute('aria-pressed', q.on())); }
/* 四类插播：不插播、全放（只有战役、风物有）、逐项选 */
const CH = {}; for (const t of ['war', 'tale', 'man', 'voy']) { const r = t === 'war' || t === 'tale' ? reuse(t) : row(t, seg(pick(t, 'off'))), b = el('button'); if (t === 'man' || t === 'voy') r.querySelector('button').textContent = '不插播'; b.type = 'button'; b.dataset.raw = ''; b.onclick = () => list(t); r.querySelector('.seg').append(b); CH[t] = { r, b, all: r.querySelector('[data-v=on]') }; }
const h3 = k => say(el('h3'), k), handRow = $('handname').closest('.row'), musOff = say(el('button'), 'mus_off'); musOff.type = 'button'; musOff.onclick = () => { opt.mus = F.want ? 'off' : ''; M.syncOpt(); };
const ambs = OO.map(v => { const b = el('button', '', v === 'on' ? '开' : '关'); b.type = 'button'; b.onclick = () => { opt.amb = v === 'on' ? F.want ? '' : 'on' : F.want ? 'off' : ''; M.syncOpt(); }; return b; }), setRow = reuse('set'); setRow.querySelector('.seg').append(musOff); setRow.classList.add('fy-mus');
const yrR = row('yr', yrBox); left.append(h3('g1'), yrR, reuse('walk'), row('ev', seg(pick('ev', 'all', 'ev_all'), pick('ev', 'five', 'ev_five'), pick('ev', 'ins', 'ev_ins'))), ...['war', 'tale', 'man', 'voy'].map(t => CH[t].r));
const g3 = el('div', 'fy-g'); g3.append(h3('g3'), setRow, row(handRow.querySelector('span'), handRow.querySelector('.seg')), reuse('btl'), row('amb', seg(...ambs)));
right.append(h3('g2'), reuse('ratio'), reuse('speed'), row('cap', seg(pick('cap', 'all', 'cap_all'), pick('cap', 'title', 'cap_title'), pick('cap', 'off', 'cap_off'))), row('big', tri('big', ['off', 0, '标准'], ['on', 0, '加大'])), row('cam', seg(pick('cam', 'go', 'cam_go'), pick('cam', 'still', 'cam_still'))), row('step', seg(pick('step', 'off', 'step_off'), pick('step', 'on', 'step_on'))), row('loop', oo('loop')), reuse('cards'), g3);
const keyRow = row('keys', say(el('p', 'fy-keys'), 'keys_t')), cols = el('div', 'fy-cols'); cols.append(left, right); wrap.append(sets, ask, note, cols, keyRow, sheetList); body.replaceChildren(wrap); box.classList.add('fy-on');
const moreSettings=document.createElement('details'),summary=document.createElement('summary'),extra=el('div','ux-filmgrid'), inserts=el('section');
moreSettings.className='ux-details';summary.dataset.raw='';
inserts.append(...['war','tale','man','voy'].map(t=>CH[t].r));
extra.append(inserts,right);moreSettings.append(summary,extra,keyRow);cols.append(moreSettings);

/* 底下一行：片长、复制链接、保存设置 */
const save = say(el('button', 'fy-lk'), 'save'), link = say(el('button', 'fy-lk'), 'link'), end = box.querySelector('.end'); save.type = link.type = 'button'; $('length').dataset.raw = ''; $('length').setAttribute('role', 'status'); $('length').after(link, save);

/* 挑选：在原处换成一张单子 */
const TICK = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l4 4 7-9"/></svg>', KIND = [['si', '思想'], ['ke', '科学'], ['wen', '文学'], ['yi', '美术和音乐'], ['zheng', '政治与军事'], ['hai', '航海与交流'], ['jiao', '宗教']]; let on = null, kind = 'si', scrolled = 0;
const NAME = { war: id => { const b = WHO.war(id), q = b ? 0 : M.world.lineOf('cn').find(q => q.b === id); return b ? [b.name, `${parseInt(b.ad) || ''}年`] : [q.t, `${Math.floor(q.d)}年`]; }, tale: id => { const q = WHO.tale(id); return [`${q.n}　${q.t}`, '']; }, man: id => { const p = WHO.man(id); return [p.n, `${Math.floor(p.q?.y?.[0] ?? p.born)}至${Math.floor(p.q?.y?.[1] ?? p.end)}年`]; }, voy: id => { const v = WHO.voy(id), a = Math.floor(v.d[0]), b = Math.floor(v.d[1]); return [v.n, a === b ? `${a}年` : `${a}至${b}年`]; } };
function list(t) {
  if (on && on !== t && !opt[LIST[on]].length) opt[on] = 'off'; const was = on; on = t; const v = !!t; if (v && !was) { /* 单子不矮于原来的面板，手机上只到看得见的高度；从头看起，返回时回到原处 */ const c = getComputedStyle(body); wrap.style.minHeight = Math.min(wrap.offsetHeight, body.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom)) + 'px'; scrolled = body.scrollTop; } else if (!v) wrap.style.minHeight = ''; for (const e of [sets, cols]) e.hidden = v; if (v) ask.hidden = true; sheetList.hidden = !v; box.classList.toggle('fy-pick', v); if (!v) { sheetList.replaceChildren(); if (was) { M.syncOpt(); body.scrollTop = scrolled; CH[was].b.focus({ preventScroll: true }); } return; }
  if (opt[t] === 'on') opt[LIST[t]] = [...plan().got[t]]; if (opt[t] !== 'pick') { if (opt[t] !== 'on') opt[LIST[t]] = []; opt[t] = 'pick'; }
  const L = plan().can[t], K = LIST[t], head = el('header'), back = el('button', 'fy-back', tx('p_back')), all = el('button', '', tx('p_all')), no = el('button', '', tx('p_none')), ul = el('div', 'fy-ul'), tabs = el('div', 'seg'), title = CH[t].r.querySelector('span').cloneNode(true); for (const b of [back, all, no]) { b.type = 'button'; b.dataset.raw = ''; } title.className = 'fy-t';
  back.onclick = () => list(null); const set = l => { opt[K] = l; opt[t] = 'pick'; M.syncOpt(); mark(); }, seen = () => t === 'man' ? L.filter(q => WHO.man(q.id).g === kind) : L; all.onclick = () => set([...new Set([...opt[K], ...seen().map(q => q.id)])]); no.onclick = () => { const s = new Set(seen().map(q => q.id)); set(opt[K].filter(id => !s.has(id))); };
  const mark = () => { ul.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', opt[K].includes(b.v))); tabs.querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', b.v === kind); const n = L.filter(q => WHO.man(q.id).g === b.v && opt[K].includes(q.id)).length; b.lastChild.textContent = n || ''; }); }, fill = () => { ul.replaceChildren(...seen().map(q => { const b = el('button'), [n, y] = NAME[t](q.id); b.type = 'button'; b.v = q.id; b.innerHTML = TICK; b.append(el('strong', '', n)); if (y) b.append(el('span', '', y)); b.onclick = () => { const h = opt[K].includes(q.id); set(h ? opt[K].filter(v => v !== q.id) : [...opt[K], q.id]); }; return b; })); if (!L.length) { const p = el('p', '', tx('p_empty')); p.dataset.raw = ''; ul.append(p); } mark(); };
  head.append(back, title, all, no); all.hidden = no.hidden = !L.length; sheetList.replaceChildren(head); if (t === 'man' && L.length) { const ks = KIND.filter(q => L.some(p => WHO.man(p.id).g === q[0])); if (!ks.some(q => q[0] === kind)) kind = ks[0][0]; tabs.append(...ks.map(([k, n]) => { const b = el('button'); b.type = 'button'; b.v = k; b.append(el('span', '', n), el('i')); b.onclick = () => { kind = k; fill(); ul.scrollTop = 0; }; return b; })); sheetList.append(tabs); } ul.classList.toggle('wide', t === 'voy'); sheetList.append(ul); fill(); body.scrollTop = 0; M.syncOpt(); back.focus({ preventScroll: true });
}

/* ---------- 搭配：现成的五套与自己存的 ---------- */
const PRE = [['full', {}], ['five', { ev: 'five' }], ['war', { war: 'on', ev: 'ins' }], ['class', { cap: 'title', big: 'on', step: 'on' }], ['calm', { cap: 'off', speed: '0.7', mus: 'on', amb: 'off' }]].map(([k, o]) => ({ k, s: { walk: 'world', ...clean(o) } })), MAX = 12, ROOM = 'mjsh-unified-show-sets', trim = s => String(s ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e]/g, '').trim();
const slim = s => { const o = {}; if (s.walk !== 'world') o.walk = s.walk; for (const k of KEYS) if (str(s[k]) !== str(BASE[k])) o[k] = s[k]; return o; }, thick = o => ({ walk: WALKS.includes(o?.walk) ? o.walk : 'world', ...clean(o) });
const load = () => {
 const merged=[];
 const get=key=>{try{const data=JSON.parse(localStorage.getItem(key));return Array.isArray(data)?data:null}catch{return null}};
 const current=get(ROOM);
 for(const rows of current?[current]:[get('mjsh-all1722-show-sets'),get('mjsh-show-sets')]){
  if(!rows)continue;
  for(const row of rows.slice(0,current?2*MAX:MAX)){
   const t=[...trim(row?.n)].slice(0,16).join('');if(!t)continue;
   const s=thick(row?.s);
   if(merged.some(v=>v.n===t && JSON.stringify(v.s)===JSON.stringify(s)))continue;
   let n=t,i=1;
   while(merged.some(v=>v.n===n)){const suffix=' '+(++i);n=[...t].slice(0,16-suffix.length).join('')+suffix}
   merged.push({n,s});
  }
 }
 return merged;
}, store = l => { try { localStorage.setItem(ROOM, JSON.stringify(l.map(q => ({ n: q.n, s: slim(q.s) })))); } catch (e) { /* 无本地存储时只在这一次有效 */ } }; let mine = load();
let guest = false; function apply(s, keepLook) { const k = s.walk, o = { ...s }; delete o.walk; if (keepLook) for (const q of LOOK) delete o[q]; const set = opt.set; Object.assign(opt, o); if (k !== chosenWalk()) stageWalk(k); if (opt.set !== set) M.songs.refit(); M.syncOpt(); }
/* 先在面板里试排，确定开映才切换主图。取消、点遮罩和 Esc 共用一处收尾。 */
function stage() {
  if (!setupDraft) setupDraft = { opt: JSON.parse(JSON.stringify(opt)), walk: M.walk, guest, playing: M.playing };
}
function stageWalk(k) {
  if (setupDraft) setupDraft.walk = k;
  else if (guest) F.walkTo(k);
  else M.setWalk(k);
}
function finishSetup(start) {
  const d = setupDraft;
  if (!d) return;
  setupDraft = null;
  if (start) {
    if (d.walk !== M.walk) stageWalk(d.walk);
  } else {
    const set = opt.set;
    guest = d.guest;
    Object.assign(opt, d.opt);
    if (set !== opt.set) M.songs.refit();
    if (d.playing) M.play(true);
  }
  M.syncOpt();
}
new MutationObserver(() => {
  if (box.open) stage();
  else finishSetup(false);
}).observe(box, { attributes: true, attributeFilter: ['open'] });
function chips() {
  const now = state(), hit = PRE.find(p => same(now, p.s, LOOK)), l = [...PRE.map(p => { const b = el('button', '', tx('s_' + p.k)); b.title = tx('t_' + p.k); b.setAttribute('aria-pressed', p === hit); b.onclick = () => apply(p.s, true); return b; }), ...mine.map(q => { const w = el('span', 'fy-own'), b = el('button', '', q.n), x = el('button', 'fy-x'); b.setAttribute('aria-pressed', same(now, q.s)); b.onclick = () => apply(q.s); x.type = 'button'; x.title = tx('del', { n: q.n }); x.setAttribute('aria-label', x.title); x.innerHTML = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9"/></svg>'; x.onclick = () => { mine = mine.filter(o => o !== q); store(mine); tell(''); chips(); }; w.append(b, x); return w; })];
  l.forEach(e => { e.dataset.raw = ''; if (e.tagName === 'BUTTON') e.type = 'button'; else e.firstChild.type = 'button'; }); sets.replaceChildren(...l);
}
const tell = k => { note.hidden = !k; note.textContent = k ? tx(k) : ''; note.dataset.say = k || ''; };
/* 起名、手动复制共用的一行 */
function line(mode) {
  ask.replaceChildren(); ask.hidden = !mode; ask.dataset.m = mode || ''; if (!mode) return; const i = el('input'); i.type = 'text'; i.autocomplete = 'off'; i.dataset.raw = ''; i.onkeydown = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); line(''); (mode === 'save' ? save : link).focus(); } };
  if (mode === 'save') { i.maxLength = 16; i.placeholder = tx('save_ph'); i.setAttribute('aria-label', i.placeholder); const ok = el('button', '', tx('save_ok')); ok.type = 'submit'; ok.dataset.raw = ''; ok.disabled = true; i.oninput = () => { ok.disabled = !trim(i.value); }; ask.append(i, ok); } else { i.readOnly = true; i.value = mode; i.setAttribute('aria-label', tx('link')); i.onfocus = () => i.select(); const p = el('span', '', tx('link_no')); p.dataset.raw = ''; ask.append(i, p); } i.focus(); if (mode !== 'save') i.select();
}
ask.onsubmit = e => { e.preventDefault(); const n = [...trim(ask.querySelector('input').value)].slice(0, 16).join(''); if (!n || ask.dataset.m !== 'save') return; const s = state(), i = mine.findIndex(q => q.n === n); if (i >= 0) mine[i] = { n, s }; else mine.push({ n, s }); store(mine); line(''); tell(''); chips(); save.focus(); };
save.onclick = () => { if (on) list(null); if (ask.dataset.m === 'save' && !ask.hidden) { line(''); return; } if (mine.length >= MAX) { tell('save_max'); return; } tell(''); line('save'); };

/* ---------- 链接：只写与默认不同的几项，不写搭配的名字 ---------- */
const SHORT = { walk: 'w', y0: 'a', y1: 'b' }, HOME = 'https://liangdu-jiashen.pages.dev/', enc = v => encodeURIComponent(Array.isArray(v) ? v.join('~') : v), url = () => { const o = slim(state()), l = Object.keys(o).map(k => (SHORT[k] || k) + '=' + enc(o[k])); return (/^https?:$/.test(location.protocol) ? location.origin + location.pathname : location.href.split('#')[0]) + '#fy' + l.map(q => '&' + q).join(''); };
function read(h) { if (!/^#fy(&|$)/.test(h) || h.length > 20000) return null; const o = {}, back = Object.fromEntries(Object.entries(SHORT).map(q => [q[1], q[0]])); for (const p of h.slice(4).split('&')) { const i = p.indexOf('='); if (i < 1) continue; const k = p.slice(0, i), n = Object.hasOwn(back, k) ? back[k] : k; let v; try { v = decodeURIComponent(p.slice(i + 1)); } catch (e) { continue; } if (Object.hasOwn(MANY, n)) o[n] = v.split('~'); else if (n === 'walk' || Object.hasOwn(BASE, n)) o[n] = v; } return o; }
let linkT = 0; link.onclick = async () => { const u = url(); clearTimeout(linkT); let ok = false; try { await navigator.clipboard.writeText(u); ok = true; } catch (e) { /* 改由人自己复制 */ } if (on) list(null); if (!ok) { line(u); return; } line(''); link.textContent = tx('link_ok'); linkT = setTimeout(() => { link.textContent = tx('link'); }, 1800); };
/* 打开别人给的链接：开卷以后弹出设置，照链接摆好；自己原先存的选择不动 */
let sent = null; const take = () => { const o = read(location.hash); if (!o) return false; sent = o; history.replaceState(null, '', location.pathname + location.search); wait(); return true; }; function wait() { if (!sent) return; if (!root.classList.contains('ready') || M.book?.on || M.jie?.on || !M.world || F.show || document.querySelector('dialog:modal')) { setTimeout(wait, 250); return; } const s = thick(sent); sent = null; stage(); guest = true; M.closeAll(); M.play(false); apply(s); box.showModal(); tell('guest'); }
addEventListener('hashchange', e => { if (take()) { M.cai?.drop?.(); M.zuo?.quit?.(); /* hudong：正在猜年份或自定义地图时先收起 */ e.stopImmediatePropagation(); } }, true);

/* ---------- 各处照着选项写 ---------- */
let fresh = ''; function sync() {
  if (!M.world?.cut || !M.battle?.time || !M.people || !M.voyage) return; const o = clean(opt), p = plan(on ? { ...o, [on]: 'pick', [LIST[on]]: opt[LIST[on]] } : o), H = n => n === 2 && M.lang() === 'zh' ? '两' : F.hann(n); /* 译文表里只有“二场”，别的语言照旧 */
  box.querySelectorAll('[data-k]').forEach(b => { const k = b.dataset.k; b.setAttribute('aria-pressed', k === 'walk' ? chosenWalk() === b.dataset.v : k === 'set' ? F_mus() && opt.set === b.dataset.v : o[k] === b.dataset.v); }); musOff.setAttribute('aria-pressed', !F_mus()); const amb = opt.amb ? opt.amb === 'on' : F.want; ambs[0].setAttribute('aria-pressed', amb); ambs[1].setAttribute('aria-pressed', !amb);
  for (const t in CH) { const { r, b, all } = CH[t], n = p.can[t].filter(q => opt[LIST[t]].includes(q.id)).length, some = p.can[t].length, own = o[t] === 'pick'; b.textContent = own && n ? tx('picked', { n }) : tx('pick'); b.setAttribute('aria-pressed', own); if (all) { const c = t === 'war' ? new Set(p.can.war.filter(q => o.ev !== 'five' || p.got.war.includes(q.id) || o.war !== 'on').map(q => q.id)).size : o.tale === 'on' ? p.got.tale.length : tales(o); all.hidden = !c; if(c&&M.ux){all.dataset.raw='';all.textContent=t==='war'?M.ux.t('当前可插播 '+c+' 场战役',c+' battles available','対象の戦い '+c+' 件','전투 '+c+'개 가능'):M.ux.t('当前可插播 '+c+' 则风物',c+' scenes available','対象の風物 '+c+' 件','풍물 '+c+'개 가능');}else if (c) all.textContent = t === 'war' ? `插播${H(c)}场战役` : `${H(c)}则风物`; } r.classList.toggle('fy-no', !some); }
  if(M.ux) summary.textContent=M.ux.t('插播、画面与声音','Interludes, display and sound','挿入・映像・音声','삽입, 화면과 소리');
 const s = p.secs; $('length').textContent = p.none ? tx('none') : runs(o.step === 'on' ? 'len_step' : 'len', s); $('length').classList.toggle('no', p.none); $('begin').disabled = p.none; if (grab < 0) lines(); chips(); if (F.show) dress(true);
}
/* 不到一分钟的，不写“0 分” */ const runs = (k, s) => { const t = tx(k, { m: Math.floor(s / 60), s: s % 60 }); return s < 60 ? t.replace(/0 ?(分|min|분) ?/, '') : t; };
const F_mus = () => opt.mus ? opt.mus === 'on' : F.want, tales = o => plan2({ ...o, tale: 'on', tales: [] }).got.tale.length; const seen2 = new Map(); function plan2(o) { const k = JSON.stringify([chosenWalk(), o]); if (!seen2.has(k)) { const a = memo, b = last; if (seen2.size > 40) seen2.clear(); seen2.set(k, plan(o)); memo = a; last = b; } return seen2.get(k); }

/* ---------- 放映中：字幕、小条、按键 ---------- */
const bar = el('div'), mk = (id, f) => { const b = el('button'); b.type = 'button'; b.id = id; b.dataset.raw = ''; b.onclick = () => { f(); stir(); }; return b; }, CAPS = ['all', 'title', 'off'], SP = ['0.7', '1', '1.5'], SPN = ['慢速', '原速', '快速'];
const speed = d => { const i = SP.indexOf(String(opt.speed)), n = d ? clamp(i + d, 0, 2) : (i + 1) % 3; F.setSpeed(SP[n]); M.syncOpt(); }, caps = () => { opt.cap = CAPS[(CAPS.indexOf(opt.cap) + 1) % 3]; M.syncOpt(); }, SND = [['on', 'on', 'all'], ['on', 'off', 'mus'], ['off', 'on', 'amb'], ['off', 'off', 'off']], sndAt = () => SND.findIndex(q => (q[0] === 'on') === F.mus && (q[1] === 'on') === F.amb);
const sound = () => { const q = SND[(sndAt() + 1) % 4]; [opt.mus, opt.amb] = q; if (M.story?.on) { M.story.hush(); const s = STORIES.find(q => q.id === $('story').dataset.id); if (s) M.story.amb(s.snd); } M.unlock?.(); M.syncOpt(); };
const go = () => { const s = F.show; if (!s || s.phase === 'cover') return; if (s.phase !== 'run') { F.again(); return; } if (s.wait || opt.step === 'on' && !s.ins && !s.hold) F.skip(1); else F.hold(!s.hold); };
bar.id = 'fy-bar'; const pb = mk('fy-play', go), sb = mk('fy-speed', () => speed(0)), cb = mk('fy-cap', caps), nb = mk('fy-snd', sound), prev = mk('fy-prev', () => F.skip(-1)), next = mk('fy-next', () => F.skip(1)); for (const [a, b] of [[pb, 'play'], [prev, 'prev'], [next, 'next']]) a.innerHTML = $(b).innerHTML; say(prev, 'b_prev', 'aria-label'); say(next, 'b_next', 'aria-label'); sb.removeAttribute('data-raw'); say(cb, 'cap', 'title'); say(nb, 'g3', 'title'); const quit = $('quit'); quit.before(bar); bar.append(prev, pb, next, sb, cb, nb, quit);
let stirT = 0; const stir = () => { if (!F.show) return; B.classList.add('fy-stir', 'wake'); clearTimeout(stirT); stirT = setTimeout(() => { if (bar.contains(document.activeElement) && document.activeElement.matches(':focus-visible')) return; B.classList.remove('fy-stir', 'wake'); }, 2600); }; for (const t of ['pointermove', 'pointerdown']) addEventListener(t, stir, true);
/* 停住等人时，点画面也往下走 */
$('stage').addEventListener('click', e => { if (F.show?.wait && !e.target.closest('button,a')) { e.stopPropagation(); F.skip(1); } }, true);
function face() { const s = F.show; if (!s) return; const still = s.hold || s.wait || s.phase !== 'run' && s.phase !== 'cover'; pb.classList.toggle('on', !still); pb.setAttribute('aria-label', M.tr(still ? '播放' : '暂停')); sb.textContent = SPN[SP.indexOf(String(opt.speed))]; const i = Math.max(0, sndAt()); cb.textContent = tx('b_cap_' + opt.cap); nb.textContent = tx('b_snd_' + SND[i][2]); B.classList.toggle('fy-hold', !!s.hold); if (bar.offsetWidth) $('stage').style.setProperty('--fyb', bar.offsetWidth + 'px'); }
function dress(v) { const c = B.classList; c.toggle('fy-title', v && opt.cap === 'title'); c.toggle('fy-none', v && opt.cap === 'off'); c.toggle('fy-big', v && opt.big === 'on'); if (v && opt.cap !== 'all' && M.ka?.cur) M.ka.close(); if (v) face(); else { c.remove('fy-stir', 'fy-hold'); clearTimeout(stirT); } }
/* 放映中的按键：认得的都在这里办完。返回真的，别处不再理会 */
function key(e) {
  const k = e.key; if (k === ' ' || k === 'Enter') { if (e.target.closest?.('button')) return false; if (k === ' ' && !e.repeat) go(); return true; } if (k === 'Escape') { F.quit(); return true; }
  const f = { ArrowRight: () => F.skip(1), PageDown: () => F.skip(1), ArrowLeft: () => F.skip(-1), PageUp: () => F.skip(-1), ArrowUp: () => speed(1), ArrowDown: () => speed(-1), t: caps, T: caps, m: sound, M: sound, Home: 0, End: 0, f: 0, F: 0, h: 0, H: 0, '+': 0, '-': 0, '=': 0, _: 0 }; if (!(k in f)) return false; if (f[k] && !(e.repeat && !k.startsWith('Arrow') )) f[k](); return true;
}

sheet.textContent = `#setup.fy-on .fyw{font-size:14px;color:var(--ya)}#setup .fyw [hidden]{display:none!important}
#setup .fy-sets{padding-bottom:10px;border-bottom:1px solid var(--xi);align-items:center}#setup .fy-sets>button,#setup .fy-own>button:first-child{font-weight:700}#setup .fy-own{display:inline-flex;align-items:center;max-width:100%}#setup .fy-own>button:first-child{max-width:12em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#setup .seg .fy-x{width:24px;padding:0;display:grid;place-items:center;color:var(--hui)}#setup .fy-x svg{width:8px;height:8px;stroke:currentColor;stroke-width:1.4;fill:none}#setup .fy-x:hover{color:var(--ya)}
#setup .fy-ask{display:flex;align-items:center;gap:14px;padding-top:8px;font-size:14px;color:var(--hui)}#setup .fy-ask input{flex:1;min-width:0;max-width:340px;height:32px;padding:0 2px;background:none;border:0;border-bottom:1px solid var(--jin);border-radius:0;color:var(--ya);font:inherit;outline:0}#setup .fy-ask input::placeholder{color:var(--hui);opacity:.75}#setup .fy-ask button{height:32px;font-weight:700;color:var(--jin)}#setup .fy-ask button:disabled{opacity:.4}
#setup .fy-note{margin:8px 0 0;font-size:13px;line-height:20px;color:var(--jin)}
#setup .fy-cols{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:0 36px;padding-top:10px}#setup .fyw h3{margin:0 0 2px;font:900 16px/28px var(--display);letter-spacing:.04em;color:var(--jin)}#setup .fy-g h3{margin-top:10px}
#setup .fy-r{display:grid;grid-template-columns:var(--fl,64px) minmax(0,1fr);gap:0 12px;align-items:start}#setup .fy-r>span{font-size:13px;line-height:32px;color:var(--hui)}#setup .fy-r .seg{min-height:32px}:root.hz #setup{--fl:112px}:root[data-lang=ja] #setup{--fl:112px}:root.hz #setup .fy-r>span{line-height:16px;padding:8px 0}
#setup .fy-r.fy-no{opacity:.42}#setup .fy-r .seg [hidden]{display:none}
#setup .fy-yl{display:flex;align-items:center;gap:12px;height:36px}#setup .fy-yl input{flex:none;width:42px;height:26px;padding:0;text-align:center;background:none;border:0;border-bottom:1px solid var(--xi);border-radius:0;color:var(--ya);font:600 15px/1 var(--body,inherit);font-variant-numeric:tabular-nums;outline:0}#setup .fy-yl input:focus{border-color:var(--jin)}
#setup .fy-band{position:relative;flex:1;height:18px;cursor:pointer;touch-action:none}#setup .fy-band canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:2px;background:rgb(29,41,66)}#setup .fy-band i{position:absolute;top:0;bottom:0;left:0;background:rgba(9,15,29,.74);pointer-events:none}
#setup .fy-band button{position:absolute;top:-6px;width:24px;height:30px;margin-left:-12px;padding:0;background:none;border:0;cursor:ew-resize;touch-action:none}#setup .fy-band button::before{content:"";position:absolute;left:11px;top:3px;bottom:3px;width:2px;background:var(--ya);box-shadow:0 0 0 1px rgba(9,15,29,.7)}#setup .fy-band button::after{content:"";position:absolute;left:8px;top:0;border:4px solid transparent;border-top:6px solid var(--ya);border-bottom:0}#setup .fy-band button:focus-visible{outline:1px solid var(--jin);outline-offset:-2px}
#setup .fyw>.fy-r{margin-top:10px;padding-top:8px;border-top:1px solid var(--xi)}body:is(.sj,.heng) #setup .fyw>.fy-r{display:none}#setup .fy-keys{margin:0;padding:6px 0;font-size:13px;line-height:20px;color:var(--hui)}
#setup>.end{display:flex;align-items:center;gap:0 24px}#setup>.end #length{margin-right:auto;font-variant-numeric:tabular-nums}#setup>.end #length.no{color:var(--jin)}#setup #begin:disabled{opacity:.4;cursor:default}
#setup .fy-list>header{display:flex;align-items:center;gap:0 20px;padding:0 0 8px;border-bottom:1px solid var(--xi);background:none!important}#setup .fy-list>header button{height:32px;padding:0;font-size:14px;color:var(--ya)}#setup .fy-list>header .fy-back{color:var(--jin);font-weight:700}#setup .fy-list .fy-t{flex:1;font:900 16px/32px var(--display);text-align:center;color:var(--ya)}#setup .fy-list>.seg{padding:6px 0 0}#setup .fy-list .seg i{font-style:normal;font-size:12px;margin-left:4px;color:var(--jin)}
#setup .fy-ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:0 24px;padding-top:6px}#setup .fy-ul.wide{grid-template-columns:repeat(auto-fill,minmax(310px,1fr))}#setup .fy-ul p{grid-column:1/-1;margin:20px 0;font-size:14px;color:var(--hui)}#setup .fy-ul button{display:flex;align-items:center;gap:8px;min-height:32px;padding:3px 0;text-align:left;font-size:14px;line-height:19px;color:var(--ya)}#setup .fy-ul strong{font-weight:600;min-width:0}#setup .fy-ul span{margin-left:auto;font-size:12px;color:var(--hui);white-space:nowrap}
#setup .fy-ul svg{flex:none;width:14px;height:14px;padding:2px;border:1px solid var(--hui);border-radius:1px;fill:none;stroke:transparent;stroke-width:2.4}#setup .fy-ul [aria-pressed=true]{color:var(--jin)}#setup .fy-ul [aria-pressed=true] svg{border-color:var(--jin);stroke:var(--jin)}#setup .fy-ul button:hover strong{color:var(--jin)}
body:not(.sj) #setup.fy-on[open]{width:min(860px,calc(100vw - 2*var(--M)))}:root:is(.hz,[data-lang=ja]) body:not(.sj) #setup.fy-on[open]{width:min(980px,calc(100vw - 2*var(--M)))}body.heng #setup.fy-on[open]{top:0;bottom:0;max-height:100vh;height:100vh}
@media (max-width:720px){:root:is(.hz,[data-lang=ja]) #setup .fy-list>header{flex-wrap:wrap}:root:is(.hz,[data-lang=ja]) #setup .fy-list .fy-t{order:3;flex:1 0 100%;text-align:left}:root:is(.hz,[data-lang=ja]) #setup .fy-list>header .fy-back{margin-right:auto}#setup .fy-cols{grid-template-columns:minmax(0,1fr)}#setup .fy-cols>section+section{margin-top:12px}#setup>.end{flex-wrap:wrap;gap:0 20px}#setup>.end #length{flex:1 0 100%}#setup>.end #s-off{margin-left:auto}}
@media (max-height:860px) and (min-width:721px){body:not(.sj,.heng) #setup.fy-on .seg button,body:not(.sj,.heng) #setup.fy-on .seg>*{height:28px!important;line-height:28px!important}body:not(.sj,.heng) #setup .fy-r .seg{min-height:28px}:root:not(.hz) body:not(.sj,.heng) #setup .fy-r>span{line-height:28px!important}:root.hz body:not(.sj,.heng) #setup .fy-r>span{padding:5px 0}body:not(.sj,.heng) #setup .fy-cols{padding-top:4px}body:not(.sj,.heng) #setup .fyw h3{line-height:24px}body:not(.sj,.heng) #setup .fy-g h3{margin-top:4px}body:not(.sj,.heng) #setup .fy-yl{height:32px}body:not(.sj,.heng) #setup .fyw>.fy-r{margin-top:4px;padding-top:2px}body:not(.sj,.heng) #setup .fy-sets{padding-bottom:4px}body:not(.sj,.heng) #setup.fy-on>.end{padding:2px 0 4px}body:not(.sj,.heng) #setup.fy-on .sk-body{padding-top:2px;padding-bottom:4px}}
/* 放映中的小条 */
#fy-bar{display:none}body.show #stage #fy-bar{position:absolute;right:var(--M);bottom:40px;z-index:30;display:flex;align-items:center;height:38px;padding:0 6px;background:var(--ka);box-shadow:0 0 0 1px var(--xi);opacity:0;visibility:hidden;transition:opacity 200ms,visibility 200ms}body.show.fy-stir #stage #fy-bar,body.show #stage #fy-bar:focus-within:has(:focus-visible){opacity:1;visibility:visible}body.show:is([data-mode=battle],:has(#story:not([hidden]))) #stage #fy-bar{bottom:72px}body.show.voy:not(.sj,.heng) #stage #fy-bar{bottom:14px;background:none;box-shadow:none}body.show:is(.sj,.heng) #stage #fy-bar{bottom:auto;top:8px;right:8px}body.show.heng.who #stage #fy-bar{top:auto;bottom:44px}body.show.sj #stage #fy-bar{left:8px;justify-content:space-between;padding:0 2px}body.show.sj #stage #fy-bar button{padding:0 4px;font-size:13px}:root.hz body.show.sj #stage #fy-bar{flex-wrap:wrap;height:auto}:root.hz body.show.sj #stage #fy-bar::after{content:"";order:1;flex-basis:100%;height:0}:root.hz body.show.sj #stage #fy-bar #quit{margin-left:auto}:root.hz body.show.sj #stage #fy-bar :is(#fy-speed,#fy-cap,#fy-snd){order:2}body.show.cover #stage #fy-bar>:not(#quit),body.show.coda #stage #fy-bar>:is(#fy-prev,#fy-next,#fy-speed,#fy-cap){display:none}
body.show #stage #fy-bar button{position:static;display:flex;align-items:center;justify-content:center;height:38px;padding:0 10px;margin:0;font:600 14px/1 var(--body,inherit);color:var(--ya);background:none!important;border:0;box-shadow:none!important;opacity:1;white-space:nowrap;clip-path:none;transform:none}body.show #stage #fy-bar button:hover{color:var(--jin)}body.show #stage #fy-bar :is(#fy-play,#fy-prev,#fy-next){width:36px;padding:0}#fy-bar svg{width:14px;height:14px;fill:currentColor}#fy-bar #fy-play svg{width:17px;height:17px}#fy-bar #fy-play:not(.on) svg:nth-of-type(2),#fy-bar #fy-play.on svg:nth-of-type(1){display:none}
/* 字幕：只留标题、不出字、加大 */
body.show :is(#vy-keys,#vy-opts,#who footer,#who .shut,#who .same){display:none!important}body.show #vy{pointer-events:none}body.show.voy:not(.sj,.heng) #stage #vy-bar{padding-right:calc(var(--fyb,380px) + 52px)!important}body.show.sj #stage #who{bottom:0;padding-bottom:58px;z-index:5}body.show.sj.who #stage :is(#now,#zhou){z-index:6}
body.fy-title :is(#ka,#b-x,#s-x,#s-bar,#b-info,#b-sum,#b-force,#b-key,#vy-pic,#vy-x,#vy-dl,#vy-shot,#vy-cap,#vy-txt,#who ol,#who .kd){display:none!important}
body.fy-none #stage :is(#title,#sign,#ka,#pin,#xian,#chap,#now,#zhou,#juan,#leaf,#who,#hint,#stream,#track){visibility:hidden!important}body.fy-none #stage :is(#b-leaf,#b-info,#b-bar,#b-name,#b-date,#b-info *,#s-leaf,#s-place,#s-bar,#vy-title,#vy-side,#vy-card,#vy-bar,#vy-side *,#vy-card *){visibility:hidden!important}
/* 加大 */
body.fy-big #stage #sign h3{font-size:28px}body.fy-big #stage #sign .d{font-size:17px;line-height:24px}body.fy-big #stage #ka h3{font-size:32px}body.fy-big #stage #ka p.t{font-size:19px;line-height:1.75}body.fy-big #stage #ka .d{font-size:16px;line-height:24px}
body.fy-big #stage :is(#b-t,#s-t){font-size:31px!important}body.fy-big #stage :is(#b-x,#s-x){font-size:19px!important;line-height:1.75!important}body.fy-big #stage :is(#b-r,#s-r){font-size:16px!important}body.fy-big #stage #b-steps button{font-size:20px!important}body.fy-big #stage :is(#b-key,#b-force,#b-sum){font-size:17px!important}body.fy-big #stage :is(#s-cap,#s-q,#s-src,#s-pic){font-size:18px!important}
body.fy-big #stage :is(#vy-x,#vy-txt){font-size:19px!important;line-height:1.7!important}body.fy-big #stage :is(#vy-way strong,#vy-t){font-size:19px!important}body.fy-big #stage :is(#vy-way .y,#vy-dl){font-size:16px!important}body.fy-big #stage #vy-way button{grid-template-columns:22px 96px 1fr!important}
body.fy-big #stage #who h3{font-size:28px!important}body.fy-big #stage #who :is(ol,ol *){font-size:17px!important;line-height:1.6!important}body.fy-big #stage #chap #ch-name{font-size:62px}
body.fy-big:not(.sj,.heng) #stage #ka{width:450px}body.fy-big:not(.sj,.heng) #stage :is(#b-leaf,#s-leaf,#vy-side,#who){width:430px!important}`;
$('showbtn').addEventListener('click', () => { list(null); line(''); tell(guest ? 'guest' : ''); inked = false; requestAnimationFrame(ink); }); box.addEventListener('close', () => { if (on) list(null); line(''); }); new ResizeObserver(() => { if (box.open) ink(); }).observe(cv);
box.addEventListener('keydown', e => { if (e.key === 'Escape' && on) { e.preventDefault(); e.stopPropagation(); list(null); } });
const relang = () => { words(); chips(); if (note.dataset.say) note.textContent = tx(note.dataset.say); if (on) list(on); sync(); face(); }; new MutationObserver(relang).observe(root, { attributes: true, attributeFilter: ['data-lang', 'lang'] });
M.fang = { stage, stageWalk, get editing() { return !!setupDraft; }, sync, begin, dress, face, key, plan, clean, read, url, state, apply, thick, get guest() { return guest; }, get sets() { return mine; } };
words(); if (root.classList.contains('ready')) M.syncOpt(); take();
})();

;
/* 共用底子与“分享此刻”。取眼前这一处、回到某一处、写成链接、取一张没有按钮的地图、出海报、画二维码、分享面板，都在 MJ.hd；猜年份、自定义地图、表情三件也用它。各函数的用法写在 _制作/互动_1228/接口.md。
   界面文字由 Codex Astra 执笔，四种语言都在下面 W 里，不经译文表。从链接里读到的一律当数据：逐项核过，只用 textContent 放进页面 */
(() => {
'use strict';
const M = window.MJ, $ = M.$, stage = $('stage'), B = document.body, root = document.documentElement, clamp = M.clamp, HOME = 'https://liangdu-jiashen.pages.dev/', SITE = 'liangdu-jiashen.pages.dev';
const W = {
  zh: {"now":"分享此刻","cai":"看图猜史","zuo":"自定义地图","card":"分享这张卡片","title":"分享此刻","v":"竖版","h":"横版","ph":"给图片和链接留句话（选填）","copy":"复制链接","copied":"已复制","copyno":"请选中下方网址，手动复制","save":"保存图片","sys":"更多分享","close":"关闭","wait":"正在生成图片","fail":"图片生成失败，仍可复制链接","scan":"扫码在地图上查看此处","home":"内容过长，扫码只到首页，请用链接查看完整内容","same":"对方会看到相同的年月和地点，你打开的卡片也会一起显示","note":"分享者的留言","noteX":"关闭","bad":"分享链接不完整或已损坏，已打开默认地图","soon":"正在加载，请稍后再试","j_now":"把当前地图保存为图片，或用链接分享这个年月和地点","j_cai":"猜国家、猜年份、找名城，也可以和朋友联机对战","j_zuo":"标出地点、画出路线、加上文字，制作并分享自己的地图","ym":"{y}年{m}月","yy":"{y}年"},
  en: {"now":"Share View","cai":"Map Quiz","zuo":"Custom Map","card":"Share this card","title":"Share View","v":"Portrait","h":"Landscape","ph":"Add a message to the image and link (optional)","copy":"Copy link","copied":"Copied","copyno":"Select the link below and copy it manually.","save":"Save image","sys":"Share via…","close":"Close","wait":"Creating image…","fail":"Couldn't create the image. You can still copy the link.","scan":"Scan to see this spot on the map","home":"Too much content for the QR code. Scan to visit the homepage or use the shared link to see everything.","same":"Anyone who opens the link will see the same place, month, and year, along with any card you have open.","note":"Message from the sender","noteX":"Close","bad":"This link is incomplete or damaged. The default map is open instead.","soon":"Still loading. Please try again shortly.","j_now":"Save the current map as an image or share a link to this place and date.","j_cai":"Name countries, guess years or find cities. Play solo or with a friend.","j_zuo":"Mark places, draw routes, and add text to create and share your own map.","ym":"{M} {y}","yy":"{y}"},
  ja: {"now":"今の表示を共有","cai":"地図クイズ","zuo":"地図を作る","card":"このカードを共有","title":"今の表示を共有","v":"縦向き","h":"横向き","ph":"画像とリンクに添える一言（任意）","copy":"リンクをコピー","copied":"コピーしました","copyno":"下のURLを選択してコピーしてください。","save":"画像を保存","sys":"その他の共有","close":"閉じる","wait":"画像を作成中…","fail":"画像を作成できませんでした。リンクはコピーできます。","scan":"スキャンして地図でこの場所を見る","home":"内容が長いため、QRコードからはトップページが開きます。すべての内容を見るには共有リンクを開いてください。","same":"リンクを開くと、同じ年月の同じ場所が表示されます。カードを開いている場合は、そのカードも表示されます。","note":"共有した人からのメッセージ","noteX":"閉じる","bad":"共有リンクが不完全か破損しているため、通常の地図を開きました。","soon":"読み込み中です。しばらくしてからもう一度お試しください。","j_now":"今の地図を画像として保存したり、同じ年月の同じ場所をリンクで共有したりできます。","j_cai":"国当て、年当て、都市探し。一人でも二人でも遊べます。","j_zuo":"場所に印を付けたり、ルートを描いたり、文字を入れたりして、自分だけの地図を作って共有できます。","ym":"{y}年{m}月","yy":"{y}年"},
  ko: {"now":"현재 지도 공유","cai":"지도 퀴즈","zuo":"지도 만들기","card":"이 카드 공유","title":"현재 지도 공유","v":"세로","h":"가로","ph":"이미지와 링크에 넣을 한마디 (선택)","copy":"링크 복사","copied":"복사됨","copyno":"아래 주소를 선택해 직접 복사하세요.","save":"이미지 저장","sys":"더 공유하기","close":"닫기","wait":"이미지 생성 중…","fail":"이미지를 만들지 못했습니다. 링크는 복사할 수 있습니다.","scan":"스캔해서 지도에서 이곳 보기","home":"내용이 길어 QR 코드를 스캔하면 홈페이지가 열립니다. 전체 내용은 공유 링크에서 확인하세요.","same":"링크를 열면 같은 연도와 같은 달의 같은 장소가 표시됩니다. 열어 둔 카드가 있으면 그 카드도 함께 열립니다.","note":"보낸 사람의 메시지","noteX":"닫기","bad":"공유 링크가 불완전하거나 손상되어 기본 지도를 열었습니다.","soon":"불러오는 중입니다. 잠시 후 다시 시도하세요.","j_now":"현재 지도를 이미지로 저장하거나 지금 보고 있는 시점과 장소를 링크로 공유할 수 있습니다.","j_cai":"나라와 연도를 맞히고 도시를 찾아보세요. 친구와 대결할 수도 있습니다.","j_zuo":"장소를 표시하고 경로를 그리고 글을 넣어 나만의 지도를 만들고 공유할 수 있습니다.","ym":"{y}년 {m}월","yy":"{y}년"}
};
const tx = (k, o = {}) => { const l = M.lang(), s = ((W[l] || W.zh)[k] || W.zh[k]).replace(/\{(\w)\}/g, (_, c) => o[c]); return l === 'zh' ? M.han(s) : s; };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, btn = (c, f) => { const b = el('button', c); b.type = 'button'; b.dataset.raw = ''; b.onclick = f; return b; };
/* 自己的字：登记下来，换语言时重写一遍 */
const said = [], langs = new Set(), put = (e, k, at) => { for (const a of [at || ''].flat()) { const s = tx(k); if (a) e.setAttribute(a, s); else e.textContent = s; } }, say = (e, k, at) => { e.dataset.raw = ''; said.push([e, k, at]); put(e, k, at); return e; };
const words = () => { for (let i = said.length - 1; i >= 0; i--) { const [e, k, at] = said[i]; put(e, k, at); } for (const f of langs) f(); }; let wasLang = '';
new MutationObserver(() => { const l = M.lang() + root.lang; if (l !== wasLang) { wasLang = l; words(); } }).observe(root, { attributes: true, attributeFilter: ['data-lang', 'lang'] });
const later = s => new Promise(r => setTimeout(r, s)), once = f => new Promise(r => { const t0 = performance.now(), k = setInterval(() => { if (f() || performance.now() - t0 > 6000) { clearInterval(k); r(); } }, 60); });

/* ---------- 经纬、屏幕与远近 ---------- */
const DEG = Math.PI / 180, D0 = 870.7 * DEG, wrap = v => ((v + 180) % 360 + 360) % 360 - 180, FXL = p => { const q = p * p, r = q * q; return .8707 - .131979 * q + r * (-.013791 + r * (.003971 * q - .001529 * r)); };
const unp = (x, y) => { const [l, p] = M.inv(x, y); return [wrap(l / DEG + 108), p / DEG]; }, xy = (lon, lat) => { const [x, y, f] = M.S(...M.proj(lon, lat)); return [x, y, f ?? 1]; }, ll = (x, y) => { const w = M.ban.whereIs(x, y); return w ? unp(...w) : null; };
/* 画面底数，算法同 app.js 的 reseat */
const base = () => M.VW < 760 ? Math.max(M.VW / 470, .8) : Math.min((M.VH - 40 * M.K) / 480, M.VW / 700), round = (v, n) => +v.toFixed(n);

/* ---------- 此刻：取、核、去 ---------- */
const PRE = 'ebctpgvlhnxifr', keyOf = c => !c ? '' : c.hd ? c.hd : c.key.startsWith('now:') ? 'e:' + c.key.slice(4) : c.key, atOf = c => { const w = c?.now ? M.leaf()?.at : c?.at?.w && unp(...c.at.w); return w ? [round(w[0], 2), round(w[1], 2)] : null; };
function view(all) {
  const c = M.cam, [lon, lat] = unp(c.x, c.y), v = { d: (d => { const q = round(d, 4); return q < d - 1e-6 ? round(q + 1e-4, 4) : q; })(M.nowDate()) /* 宁大勿小，免得落到前一件 */, p: [round(lon, 3), round(lat, 3), +(.5 * Math.min(M.VW, M.VH) / (M.scale() * D0)).toPrecision(4)], w: M.walk || 'world', l: M.mode.id || 'map' }; if (M.mode.viewing) v.k = M.mode.viewing;
  const kd = M.P-M.idx.kuidong;
  if (kd>=0 && kd<1 && v.d===M.EV[M.idx.kuidong].d) v.kd=Math.min(.55,round(kd,7));
  const mode = B.dataset.mode; if (M.view?.on) v.i = M.view.id; else if (M.story?.on) v.s = $('story').dataset.id; else if (mode === 'battle') { const q = M.battle.cur(); if (q) { v.b = q.b.id; v.n = q.i; } } else if (M.voyage?.on) { v.v = M.voyage.on.id; v.u = round(M.voyage.u, 2); }
  else { const o = M.ka.cur, k = o?.share59 || o?.timeKeys?.find(t=>t.startsWith('f:')) || keyOf(o); if (o && (all || !o.auto) /* 阅读时自动开着的一张，点它自己的分享才算 */ && PRE.includes(k[0]) && k[1] === ':') { v.c = k; const a = atOf(o); if (a) v.a = a; } } return clean(v);
}
const num = (v, a, b) => typeof v === 'number' && Number.isFinite(v) && v >= a && v <= b, str = (v, n) => typeof v === 'string' && v.length > 0 && v.length <= n, trim = (s, n = 60) => { let w = 0; /* 汉字、假名、谚文算一个字，拉丁字母算半个 */ return Array.from(String(s ?? '').normalize('NFC').replace(/[\p{Cc}\p{Zl}\p{Zp}\p{Cf}]/gu, ' ').replace(/\s+/g, ' ').trim()).filter(c => (w += /[\u1100-\uffff]/.test(c) || c.length > 1 ? 1 : .5) <= n).join(''); };
/* 逐项核过，认不得的丢开 */
function clean(o) {
  const v = {}; if (!o || typeof o !== 'object') return v; if (num(o.d, 1571, 1723)) v.d = Math.min(o.d, 1722.99); if (Array.isArray(o.p) && num(o.p[0], -180, 180) && num(o.p[1], -89, 89) && num(o.p[2], .02, 400)) v.p = o.p.slice(0, 3);
  if (v.d===M.EV[M.idx.kuidong].d && num(o.kd,0,.55)) v.kd=o.kd;
  if (o.w === 'world' || window.ZONES.some(z => z[0] === o.w)) v.w = o.w; if (M.mode.list().some(q => q.id === o.l)) v.l = o.l; if (str(o.k, 12) && window.KNOWS && Object.hasOwn(window.KNOWS, o.k)) v.k = o.k;
  if (str(o.c, 90) && PRE.includes(o.c[0]) && o.c[1] === ':') v.c = o.c; if (Array.isArray(o.a) && num(o.a[0], -180, 180) && num(o.a[1], -90, 90)) v.a = o.a.slice(0, 2);
  if (str(o.b, 40) && M.battle.has(o.b)) { v.b = o.b; v.n = num(o.n, 0, 40) ? Math.floor(o.n) : 0; } else if (str(o.s, 40) && STORIES.some(q => q.id === o.s)) v.s = o.s; else if (str(o.i, 40) && M.view?.list?.some(q => q.id === o.i)) v.i = o.i; else if (str(o.v, 60) && VOYAGES.some(q => q.id === o.v)) { v.v = o.v; if (num(o.u, 0, 1e5)) v.u = o.u; }
  const m = typeof o.m === 'string' ? trim(o.m) : ''; if (m) v.m = m; return v;
}
/* 把别的画面都收起来，回到地图 */
function home() { M.zuo?.quit?.(); /* 正在自定义地图里时先收好 */ if (M.showing) M.film.quit(); M.jie?.close?.(); for (const d of document.querySelectorAll('dialog[open]')) { d._by = 1; d.close(); } if (M.view?.on) M.view.close(); if (M.story?.on) M.story.close(); if (B.dataset.mode === 'battle') M.battle.close(); if (M.voyage?.on) M.voyage.leave(); if (M.people?.sel) M.people.drop(); M.ban.setBare(false); M.ka.close(1); M.hideIntro?.(); $('menu').hidden = true; M.play(false); }
const deed = k => M.world.deeds.find(q => q.key === k), calm = async () => { let a = null, n = 0; await once(() => { const c = M.cam, b = [c.x, c.y, c.z * 1e3], s = a && Math.hypot(a[0] - b[0], a[1] - b[1]) * M.scale() < .4 && Math.abs(a[2] / b[2] - 1) < .002; a = b; n = s ? n + 1 : 0; return n > 2; }); };
let trip = 0; async function go(o, { fast = false, card = true } = {}) {
  const v = clean(o), my = ++trip; home(); if (v.w && v.w !== M.walk) M.film.walkTo(v.w); M.setFollow(false); if (v.l && v.l !== M.mode.id) M.mode.use(v.l); if (v.k && v.k !== M.mode.viewing) M.mode.view(v.k, true); else if (!v.k && M.mode.viewing) M.mode.view(null, true);
  const e = card && v.c?.startsWith('e:') && deed(v.c.slice(2)); if (e) M.visit(e); if (v.kd!==undefined) M.seek(M.idx.kuidong+v.kd);
  else if (v.d && (!e || Math.abs(M.nowDate() - v.d) > .02)) M.seek(M.pAt(v.d));
  if (v.p) { const z = .5 * Math.min(M.VW, M.VH) / (v.p[2] * D0) / base(); fast ? M.look(v.p[0], v.p[1], z) : M.goto(v.p[0], v.p[1], z); } if (!fast || !v.p) await calm(); else await later(60); if (my !== trip) return;
  if (v.b) { M.battle.open(v.b); for (let i = 0; i < v.n; i++) M.battle.next(); } else if (v.s) M.story.open(v.s); else if (v.i) M.view.open(v.i); else if (v.v) { M.voyage.enter(v.v); if (v.u) M.voyage.seek(v.u); } else if (card && v.c) { if(/^[rnh]:/.test(v.c)&&!M.search?.reopen59)await once(()=>!!M.search?.reopen59);
    if(v.c.startsWith('h:')&&(!window.TX?.[M.lang()]||!window.TXMAP))await M.loadTx?.();
    if(my!==trip)return;
    open(v.c, v.a, e); await later(400); }
}
/* 照编号重开一张卡片 */
function open(k, a, e) {
  const id = k.slice(2), [x, y] = a ? xy(...a) : [M.VW / 2, M.VH * .42], W0 = M.world, fly = f => { M.ka.fly = true; try { f(); } finally { M.ka.fly = false; } };
  try { switch (k[0]) {
    case 'e': if (e) M.ka.deed(e, x, y); break; case 'b': if (M.battle.list.some(b => b.id === id)) fly(() => M.war.battle(id)); break;
    case 'c': { const l = W0.cities.filter(c => c.name === id && id !== '·'); if (a) l.sort((p, q) => Math.hypot(p.lon - a[0], p.lat - a[1]) - Math.hypot(q.lon - a[0], q.lat - a[1])); if (l[0]) { const p = xy(l[0].lon, l[0].lat); W0.history(l[0], p[0], p[1]); } break; }
    case 't': if (STORIES.some(q => q.id === id)) fly(() => M.ka.tale(id, x, y)); break; case 'p': if (M.people.all.some(p => p.n === id)) { fly(() => M.ka.person(id)); if (a && M.ka.cur) M.ka.cur.at.w = M.proj(...a); } break;
    case 'g': { const c = M.cards.find(id); if (c) M.cards.show(c, x, y); break; } case 'v': { const q = VOYAGES.find(q => q.id === id); if (q) M.onmap.trip(q); break; }
    case 'l': { const q = W0.routes?.find(q => q.long === id); if (q && a) M.onmap.lane(q, M.proj(...a)); break; } case 'x': if (a) M.onmap.direct(x, y); break; case 'i': if(M.view?.list.some(v=>v.id===id))fly(()=>M.view.card(id)); break;
    case 'f': {const q=FIGHTS.find(v=>v.id===id);if(q)fly(()=>M.war.fight(q,x,y));break;}
    case 'n': case 'r': case 'h': {
      const handled=M.search?.reopen59?.(k,a);
      if(!handled && k[0]==='n' && a) M.mode.tap?.(x,y);
      break;
    }
  } } catch (err) { console.warn('卡片未能重开', k, err); }
}

/* ---------- 链接 ---------- */
const enc = v => typeof v === 'number' ? String(v) : (/^['*]|^-?[\d.]/.test(v) ? "'" : '') + encodeURIComponent(v).replace(/~/g, '%7E').replace(/'/g, '%27'), flatOK = v => typeof v === 'number' || typeof v === 'string', b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
function flat(o) { const l = []; for (const [k, v] of Object.entries(o)) { if (v === undefined || v === null) continue; if (!/^[a-zA-Z]\w{0,11}$/.test(k) || k === 'z' || k === 'j') return null; if (flatOK(v)) l.push(k + '=' + (typeof v === 'string' ? enc(v).replace(/^'/, '%27') : enc(v))); else if (Array.isArray(v) && v.length && v.every(flatOK)) l.push(k + '=*' + v.map(enc).join('~')); else return null; } return l.map(s => '&' + s).join(''); }
const unq = s => { if (/^-?\d*\.?\d+(e[+-]?\d+)?$/i.test(s)) return +s; const t = decodeURIComponent(s); return t[0] === "'" ? t.slice(1) : t; };
const pack = async o => { const u = new TextEncoder().encode(JSON.stringify(o)); if (!window.CompressionStream) return '&j=' + b64(u); try { return '&z=' + b64(new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer())); } catch { return '&j=' + b64(u); } };
const hash = async (kind, o) => { const a = flat(o), b = a !== null && a.length < 90 ? null : await pack(o); return '#hd=' + kind + (b === null || a !== null && a.length <= b.length ? a : b); };
/* 与平常相同的项不写，二维码疏一些 */ const slim = v => { const o = { ...v }; if (o.w === 'world') delete o.w; if (o.l === 'map') delete o.l; if (!o.n) delete o.n; return o; };
const link = async (kind, o) => (/^https?:$/.test(location.protocol) ? location.origin + location.pathname : location.href.split('#')[0]) + await hash(kind, kind === 'v' ? slim(o) : o);
/* 解 deflate-raw：自己写，旧浏览器也能开，解开的长度有上限 */
function inflate(u, MAX) {
  let i = 0, b = 0, n = 0; const out = [], bit = c => { while (n < c) { if (i >= u.length) throw Error('短'); b |= u[i++] << n; n += 8; } const v = b & (1 << c) - 1; b >>>= c; n -= c; return v; }, tree = L => { const c = new Uint16Array(16), o = new Uint16Array(16), s = []; for (const l of L) c[l]++; c[0] = 0; for (let k = 1; k < 16; k++) o[k] = o[k - 1] + c[k - 1]; L.forEach((l, k) => { if (l) s[o[l]++] = k; }); return { c, s }; };
  const sym = t => { let code = 0, first = 0, at = 0; for (let l = 1; l < 16; l++) { code |= bit(1); const c = t.c[l]; if (code - first < c) return t.s[at + code - first]; at += c; first = first + c << 1; code <<= 1; } throw Error('码'); };
  const LB = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258], LX = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0], DB = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577], DX = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  for (let end = 0; !end;) { end = bit(1); const t = bit(2); if (t === 0) { b = n = 0; const l = u[i] | u[i + 1] << 8; i += 4; if (!(i + l <= u.length) || out.length + l > MAX) throw Error('长'); for (let k = 0; k < l; k++) out.push(u[i++]); continue; } if (t === 3) throw Error('类'); let lt, dt;
    if (t === 1) { lt = tree([...Array(288)].map((_, k) => k < 144 ? 8 : k < 256 ? 9 : k < 280 ? 7 : 8)); dt = tree(Array(30).fill(5)); } else { const nl = bit(5) + 257, nd = bit(5) + 1, nc = bit(4) + 4, cl = Array(19).fill(0); for (let k = 0; k < nc; k++) cl[[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15][k]] = bit(3); const ct = tree(cl), L = []; while (L.length < nl + nd) { const s = sym(ct); if (s < 16) L.push(s); else { const v = s === 16 ? L.at(-1) : 0; for (let c = s === 16 ? 3 + bit(2) : s === 17 ? 3 + bit(3) : 11 + bit(7); c--;) L.push(v); } } lt = tree(L.slice(0, nl)); dt = tree(L.slice(nl, nl + nd)); }
    for (;;) { const s = sym(lt); if (s < 256) out.push(s); else if (s === 256) break; else { const l = LB[s - 257] + bit(LX[s - 257]), q = sym(dt), d = DB[q] + bit(DX[q]); if (!(d <= out.length) || out.length + l > MAX) throw Error('长'); for (let k = 0; k < l; k++) out.push(out[out.length - d]); } if (out.length > MAX) throw Error('长'); } } return new Uint8Array(out);
}
function read(h = location.hash) {
  try { const m = /^#?hd=([a-z]{1,8})(?:&(.*))?$/s.exec(h || ''); if (!m || h.length > 24000) return null; const kind = m[1], s = m[2] || '', q = /^([zj])=([\w-]*)$/.exec(s); if (q) { const u = Uint8Array.from(atob(q[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), o = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(q[1] === 'z' ? inflate(u, 2e5) : u)); return o && typeof o === 'object' && !Array.isArray(o) ? { kind, o } : null; }
    const o = {}; for (const p of s ? s.split('&').slice(0, 60) : []) { const i = p.indexOf('='), k = p.slice(0, i), v = p.slice(i + 1); if (i < 1 || !/^[a-zA-Z]\w{0,11}$/.test(k)) return null; o[k] = v[0] === '*' ? v.slice(1).split('~').slice(0, 2000).map(unq) : unq(v); } return { kind, o }; } catch { return null; }
}
const kinds = new Map(), kind = (name, k) => { if (/^[a-z]{1,8}$/.test(name)) { kinds.set(name, k); if (name === due) go1(); } };
/* 打开链接：初次载入时先盖一层底色，直接摆好，再淡开；已经在地图上时，平滑移过去 */
let due = '', cover = null; const isHd = () => /^#hd=/.test(location.hash), lift = () => { const c = cover; cover = null; if (c) { c.classList.add('go'); setTimeout(() => c.remove(), 700); } };
async function take(first) { const q = read();
 if(q && (q.kind==='cai'||q.kind==='zuo') && M[q.kind]?.ensure){
   try{await M[q.kind].ensure();}catch{lift();return}
   if(read()?.kind!==q.kind){lift();return}
 }
 const k = q && kinds.get(q.kind); let v = null; if (k) try { v = k.clean ? k.clean(q.o) : q.o; } catch { v = null; } if (!v) { lift(); toast(tx('bad'), 5200); return; } if (q.kind !== 'cai') M.cai?.drop?.(); /* 猜着年份时先收起，免得别的链接停在题目那一年 */ try { await k.open(v, { first }); } catch (e) { console.warn('分享的链接未能打开', e); } lift(); }
let started = false; function go1() { if (started || !root.classList.contains('ready')) return; const q = read(); if (q && !kinds.has(q.kind) && !(window.KAI ? KAI.all : document.readyState === 'complete')) { due = q.kind; return; } started = true; take(true); }
if (isHd()) { cover = el('div'); cover.id = 'hd-mu'; stage.append(cover); setTimeout(lift, 15000); if (root.classList.contains('ready')) setTimeout(go1); else new MutationObserver((l, o) => { if (root.classList.contains('ready')) { o.disconnect(); setTimeout(go1); } }).observe(root, { attributes: true, attributeFilter: ['class'] }); addEventListener(window.KAI ? 'mj-all' : 'load', () => setTimeout(go1)); }
addEventListener('hashchange', e => { if (!isHd()) return; e.stopImmediatePropagation(); if (M.book?.on) M.book.drop(); take(false); }, true);
kind('v', { clean: o => { const v = clean(o); return v.p || v.d || v.b || v.s || v.i || v.v ? { w: 'world', l: 'map', ...v } : null; }, open: async (v, { first }) => { await go(v, { fast: first }); if (v.m) note(v.m); } });
/* 对方附的一句话：画面上方一枚小签 */
let slip = null; function note(m) { slip?.remove(); const e = slip = el('aside', 'hd-note'); e.id = 'hd-note'; const x = btn('hd-x', () => { e.classList.remove('on'); setTimeout(() => { e.remove(); M.huds?.(); M.dirty(); }, 220); }); e.dataset.raw = ''; x.innerHTML = X; x.setAttribute('aria-label', tx('noteX')); e.append(el('b', '', tx('note')), el('p', '', m), x); stage.append(e); seatNote(); void e.offsetWidth; e.classList.add('on'); setTimeout(seatNote, 500); setTimeout(() => { M.huds?.(); M.dirty(); }, 520); }
/* 小签不压着卡片：上方正中、右上、左下、右下，依次找空处 */
function seatNote() { const e = slip; if (!e?.isConnected) return; e.style.cssText = ''; if (B.classList.contains('sj')) return; const w = e.offsetWidth, h = e.offsetHeight, bar = $('bar').offsetHeight || 90, up = [$('ka'), $('juan'), $('title')].filter(k => k && !k.hidden && k.offsetWidth && getComputedStyle(k).visibility !== 'hidden' && (k.id !== 'ka' || M.ka.cur && B.dataset.ui !== 'scroll')).map(k => k.getBoundingClientRect()), X = M.SX || 0, Y = M.SY || 0, m = 20; const at = [[(M.VW - w) / 2, 18], [M.VW - w - m, 18], [m, M.VH - bar - h - 18], [M.VW - w - m, M.VH - bar - h - 18]], free = ([x, y]) => !up.some(r => r.left - X < x + w + 10 && r.right - X > x - 10 && r.top - Y < y + h + 10 && r.bottom - Y > y - 10), p = at.find(free) || at[0]; if (p !== at[0]) { e.style.boxSizing = 'border-box'; e.style.width = w + 1 + 'px'; e.style.left = p[0] + w / 2 + 'px'; e.style.top = p[1] + 'px'; } }
let bubble = null; function toast(s, ms = 2600) { bubble?.remove(); const e = bubble = el('div', 'hd-say', s); e.dataset.raw = ''; e.setAttribute('role', 'status'); (document.querySelector('dialog:modal') || stage).append(e); void e.offsetWidth; e.classList.add('on'); setTimeout(() => { e.classList.remove('on'); setTimeout(() => e.remove(), 260); }, ms); return e; }

/* ---------- 暂时收掉图上的东西 ---------- */
const HID = { year: 0, news: 0, people: 0, ships: 0, war: 0, music: 0, title: 0, ui: 0 }, off = { news: 0, people: 0, ships: 0, war: 0 }; let once_ = null, keep = [];
const sync = () => { for (const k in HID) { if (k in off) off[k] = HID[k] > 0 || !!once_?.[k]; if (!once_) B.classList.toggle('hd-' + k, HID[k] > 0); } };
const hide = o => { const l = Object.keys(HID).filter(k => o?.[k]); for (const k of l) HID[k]++; sync(); M.huds?.(); M.dirty(); let done = false; return () => { if (done) return; done = true; for (const k of l) HID[k]--; sync(); M.huds?.(); M.dirty(); }; };
const no = o => off.news || off.war || off.ships ? { news: o.news || off.news, war: o.war || off.war, route: o.route || off.ships } : null, MUTE = { e: 'news', t: 'news', i: 'news', b: 'war', f: 'war', v: 'ships' }, mute = k => off[MUTE[k?.[0]]] && k[1] === ':';

/* ---------- 取一张没有按钮的地图 ---------- */
function shot({ w = 1080, h = 1440, em = 620, view: at, mid = [.5, .5], hide: hid, clear = [] } = {}) {
  const v = { ...view(), ...clean(at) }, k = Math.min(w, h) / em, sw = w / k, sh = h / k, [lon, lat, r] = v.p, out = document.createElement('canvas'); out.width = w; out.height = h; let q = null; once_ = hid || null; keep = clear.map(b => b.map(n => n / k)); sync();
  try { M.shoot({ w: sw, h: sh, dpr: k, d: v.d, lon, lat, s: .5 * Math.min(sw, sh) / (r * D0), x: sw * mid[0], y: sh * mid[1] }, (dy, c) => { q = c; const g = out.getContext('2d'); g.fillStyle = '#0a1120'; g.fillRect(0, 0, w, h); for (const e of [$('mp'), dy]) g.drawImage(e, 0, 0, w, h); }); } finally { once_ = null; sync(); }
  out.at = (lo, la) => { const [x, y] = M.proj(lo, la), G = q.g, [l, p] = M.inv(x, y); let d = l - G.l; d -= Math.PI * 2 * Math.round(d / (Math.PI * 2)); const lean = G.m > 0 ? G.m * (G.l * 1000 * FXL(p) - q.x) : 0, fx = q.ox + ((d + G.l) * 1000 * FXL(p) - q.x - lean) * q.s, fy = q.oy + (y - q.y) * q.s; if (G.g <= 0) return [fx * k, fy * k, 1]; const cp = Math.cos(p), sp = Math.sin(p), Z = G.s * sp + G.c * cp * Math.cos(d), R = 1007.226 * q.s; if (G.g >= 1 && Z < .02) return [-9999, -9999, 0]; const t = G.g >= 1 ? 1 : G.g * M.ss(0, .17, Z) * (1 - M.ss(1.66, 2.1, Math.abs(d))); return [M.mix(fx, q.ox + R * cp * Math.sin(d), t) * k, M.mix(fy, q.oy - R * (G.c * sp - G.s * cp * Math.cos(d)), t) * k, G.g >= 1 ? Z : 1]; };
  return out;
}

/* ---------- 二维码：字节方式，容错 M，放不下用 L ---------- */
const EC = { L: [[7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30], [1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25], 1], M: [[10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28], [1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49], 0] };
const rawBits = v => { let r = (16 * v + 128) * v + 64; if (v > 1) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v > 6) r -= 36; } return r; }, room = (v, e) => (rawBits(v) >> 3) - EC[e][0][v - 1] * EC[e][1][v - 1];
function matrix(text) {
  const u = new TextEncoder().encode(text), need = v => 4 + (v < 10 ? 8 : 16) + u.length * 8; let v = 1, e = 'M'; while (v <= 40 && room(v, 'M') * 8 < need(v)) v++; if (v > 13) { let k = 1; while (k <= 40 && room(k, 'L') * 8 < need(k)) k++; if (k > 40) return null; v = k; e = 'L'; }
  const bits = [], push = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push(x >>> i & 1); }; push(4, 4); push(u.length, v < 10 ? 8 : 16); for (const b of u) push(b, 8); const cap = room(v, e) * 8; push(0, Math.min(4, cap - bits.length)); push(0, (8 - bits.length % 8) % 8); for (let p = 0xEC; bits.length < cap; p ^= 0xEC ^ 0x11) push(p, 8); const D = []; for (let i = 0; i < bits.length; i += 8) D.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  /* 纠错码：GF(256) 上的里德—所罗门 */
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = z << 1 ^ (z >>> 7) * 0x11D; z ^= (y >>> i & 1) * x; } return z; }, nb = EC[e][1][v - 1], ne = EC[e][0][v - 1], total = rawBits(v) >> 3, short = nb - total % nb, len = Math.floor(total / nb), gen = Array(ne).fill(0); gen[ne - 1] = 1; for (let i = 0, r = 1; i < ne; i++) { for (let j = 0; j < ne; j++) { gen[j] = mul(gen[j], r); if (j + 1 < ne) gen[j] ^= gen[j + 1]; } r = mul(r, 2); }
  const bl = []; for (let i = 0, k = 0; i < nb; i++) { const d = D.slice(k, k + len - ne + (i < short ? 0 : 1)); k += d.length; const r = Array(ne).fill(0); for (const b of d) { const f = b ^ r.shift(); r.push(0); gen.forEach((c, j) => { r[j] ^= mul(c, f); }); } bl.push([d, r]); }
  const all = []; for (let i = 0; i <= len - ne; i++) for (const [d] of bl) if (i < d.length) all.push(d[i]); for (let i = 0; i < ne; i++) for (const [, r] of bl) all.push(r[i]);
  const n = v * 4 + 17, m = Array.from({ length: n }, () => Array(n).fill(0)), fx = Array.from({ length: n }, () => Array(n).fill(0)), set = (x, y, d) => { m[y][x] = d ? 1 : 0; fx[y][x] = 1; };
  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); } const eye = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy, d = Math.max(Math.abs(dx), Math.abs(dy)); if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, d !== 2 && d !== 4); } }; eye(3, 3); eye(n - 4, 3); eye(3, n - 4);
  if (v > 1) { const c = Math.floor(v / 7) + 2, st = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (c * 2 - 2)) * 2, P = [6]; for (let p = n - 7; P.length < c; p -= st) P.splice(1, 0, p); P.forEach((a, i) => P.forEach((b, j) => { if (i === 0 && (j === 0 || j === c - 1) || i === c - 1 && j === 0) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); })); }
  const fmt = k => { const d = EC[e][2] << 3 | k; let r = d; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >>> 9) * 0x537; const b = (d << 10 | r) ^ 0x5412, g = i => b >>> i & 1; for (let i = 0; i <= 5; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, g(i)); for (let i = 0; i < 8; i++) set(n - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) set(8, n - 15 + i, g(i)); set(8, n - 8, 1); }; fmt(0);
  if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >>> 11) * 0x1F25; const b = v << 12 | r; for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, c = Math.floor(i / 3); set(a, c, b >>> i & 1); set(c, a, b >>> i & 1); } }
  let k = 0; for (let r = n - 1; r >= 1; r -= 2) { if (r === 6) r = 5; for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const x = r - j, y = (r + 1 & 2) === 0 ? n - 1 - i : i; if (!fx[y][x] && k < all.length * 8) { m[y][x] = all[k >>> 3] >>> 7 - (k & 7) & 1; k++; } } }
  const MASK = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2], flip = f => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fx[y][x] && f(x, y) === 0) m[y][x] ^= 1; };
  const bad = () => { let s = 0, dark = 0; for (let t = 0; t < 2; t++) for (let i = 0; i < n; i++) { let run = 0, was = -1, line = ''; for (let j = 0; j < n; j++) { const c = t ? m[j][i] : m[i][j]; line += c; if (c === was) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else { run = 1; was = c; } if (!t) dark += c; } for (const q of ['10111010000', '00001011101']) for (let a = line.indexOf(q); a >= 0; a = line.indexOf(q, a + 1)) s += 40; } for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) s += 3; return s + Math.floor(Math.abs(dark * 20 / (n * n) - 10)) * 10; };
  let best = 0, low = 1e9; for (let i = 0; i < 8; i++) { flip(MASK[i]); fmt(i); const s = bad(); if (s < low) { low = s; best = i; } flip(MASK[i]); } flip(MASK[best]); fmt(best); return m;
}
function qr(text, { size = 220, dot = 2, dark = '#0a1120', light = '#f4ecd8' } = {}) { const long = new TextEncoder().encode(text).length > 600, m = matrix(long ? HOME : text) || matrix(HOME), n = m.length + 6, u = Math.max(dot, Math.round(size / n)), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = n * u; c.home = long; g.fillStyle = light; g.fillRect(0, 0, n * u, n * u); g.fillStyle = dark; m.forEach((r, y) => r.forEach((d, x) => { if (d) g.fillRect((x + 3) * u, (y + 3) * u, u, u); })); return c; }

/* ---------- 年月与地名 ---------- */
const MON = 'January February March April May June July August September October November December'.split(' '), date = (d, far) => { const y = Math.floor(d + 1e-6), m = clamp(Math.floor((d - y + 1e-6) * 12), 0, 11); return far ? tx('yy', { y }) : tx('ym', { y, m: m + 1, M: MON[m] }); };
const zoneName = (lo, la) => { const z = window.zoneOf(wrap(lo), la); return M.tr((window.ZONES.find(q => q[0] === z) || [0, '世界'])[1]); };
function place(lon, lat, r = 3) { if (r > 34) return M.tr('世界'); if (r > 13) return zoneName(lon, lat); let b = null, s = 9; const R = Math.max(1.2, r * .6); for (const c of M.world.cities) { if (!c.name || c.name === '·') continue; const dy = c.lat - lat; if (Math.abs(dy) > R) continue; const dx = wrap(c.lon - lon) * Math.cos(lat * DEG), d = Math.hypot(dx, dy) / R + (c.rank ?? 5) * .2; if (Math.hypot(dx, dy) < R && d < s) { s = d; b = c; } } return b ? M.tr(b.label || b.name) : zoneName(lon, lat); }

/* ---------- 出图：地图铺满，一侧渐深，字写在深处 ---------- */
const probe = el('i'); probe.style.cssText = 'position:absolute;visibility:hidden'; const fam = v => { probe.style.fontFamily = `var(${v})`; stage.append(probe); const f = getComputedStyle(probe).fontFamily; probe.remove(); return f; };
const wrapText = (g, s, w, max) => { const l = [], T = /[\u3000-\u9fff\uac00-\ud7a3\uff00-\uffef]/.test(s) && M.lang() !== 'ko' ? Array.from(s) : s.split(/(?<=\s)/).flatMap(q => g.measureText(q).width > w ? Array.from(q) : [q]); let c = ''; for (const t of T) { if (c && g.measureText(c + t.trimEnd()).width > w && !/^[，。、；：？！,.;:?!）」』》]/.test(t)) { l.push(c.trimEnd()); c = t.trimStart(); } else c += t; } if (c.trim()) l.push(c.trimEnd()); if (l.length > max) { l.length = max; let q = l[max - 1]; while (q && g.measureText(q + '…').width > w) q = q.slice(0, -1); l[max - 1] = q + '…'; } return l; };
const title = () => { const q = window.BOOK?.STR?.[window.BOOK.key], l = M.lang(), t = q?.t ? [q.t].flat().join(/^(en|ko)/.test(l) ? ' ' : '') : '两度甲申'; return l === 'zh' ? `《${t}》` : l === 'ja' ? `『${t}』` : t; };
/* 先排字，量出字占到哪里，地图上的名字让开它，再取图 */
async function poster(o = {}) {
  const H = o.shape === 'h', w = H ? 1600 : 1080, h = H ? 900 : 1440, v = { ...(o.view ? clean(o.view) : view()) }, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = w; c.height = h;
  const D = fam('--display'), R = fam('--read'), text = [o.big, o.name, o.words, title(), o.scan || tx('scan'), tx('home'), SITE, ...(o.lines || [])].filter(Boolean).join(''); await Promise.race([Promise.all([[900, D], [700, D], [500, R], [600, R]].map(([k, f]) => document.fonts.load(`${k} 40px ${f}`, text))), later(2500)]).catch(() => {});
  const X = H ? 72 : 76, cjk = M.lang() !== 'en', code = o.url ? qr(o.url, { size: H ? 190 : 210, dot: 4 }) : null, cw = code ? code.width : 0, yb = h - (H ? 72 : 76), ops = [], fitTo = (s, wt, px, f, mw, sp = 0) => { for (; px > 18; px -= 2) { g.font = `${wt} ${px}px ${f}`; if (g.measureText(s).width + sp * s.length <= mw) break; } return px; }, line = (s, wt, px, f, x, y, col, sp = 0) => ops.push([s, `${wt} ${px}px ${f}`, x, y, col, sp]), wrap2 = (s, wt, px, f, mw, n) => { g.font = `${wt} ${px}px ${f}`; return wrapText(g, s, mw, n); };
  const big = o.big || date(v.d), name = o.name === undefined ? (o.view ? place(...v.p) : '') : o.name, said1 = trim(o.words || ''), extra = (o.lines || []).slice(0, 3).map(s => String(s ?? '').slice(0, 80)).filter(Boolean), T = title(), lead = /^[《『]/.test(T), cap = code ? code.home ? tx('home') : o.scan || tx('scan') /* 二维码旁的话可以另给 */ : ''; let top = 0;
  if (H) { /* 横：字在左边，年月在上，二维码在下 */
    let y = 172; const bp = fitTo(big, 900, 92, D, 500, 2); line(big, 900, bp, D, X - 3, y, '#f7efdc', cjk ? 2 : 0); if (name) for (const s of wrap2(name, 700, 38, D, 490, 3)) { y += cjk || y > 172 ? 62 : 70; line(s, 700, 38, D, X, y, '#e2c482', cjk ? 2 : 0); } if (!name && extra.length) y += 18; for (const s of extra.flatMap(s => wrap2(s, 500, 25, R, 490, 2))) { y += 42; line(s, 500, 25, R, X, y, '#d9d3c0'); } if (said1) { y += 26; for (const s of wrap2(said1, 500, 27, R, 470, 4)) { y += 44; line(s, 500, 27, R, X, y, '#f7efdc'); } }
    const x = X + (cw ? cw + 26 : 0), mw = 606 - x, cl = cap ? wrap2(cap, 500, 18, R, mw, 5) : [], y0 = yb - 6 - (cl.length - 1) * 25; cl.forEach((s, i) => line(s, 500, 18, R, x, y0 + i * 25, '#bdb7a4')); line(SITE, 500, fitTo(SITE, 500, 21, R, mw), R, x, y0 - 34, '#e2c482'); line(T, 900, fitTo(T, 900, 36, D, mw), D, x - (lead ? 11 : 0), y0 - 72, '#f7efdc'); }
  else { /* 竖：字在下边，二维码在右下 */
    const mw = w - X * 2 - (cw ? cw + 40 : 0), cl = cap ? wrap2(cap, 500, 21, R, mw, 4) : [], y0 = yb - 4 - (cl.length - 1) * 28; cl.forEach((s, i) => line(s, 500, 21, R, X, y0 + i * 28, '#bdb7a4')); line(SITE, 500, fitTo(SITE, 500, 26, R, mw), R, X, y0 - 40, '#e2c482'); line(T, 900, fitTo(T, 900, 42, D, mw), D, X - (lead ? 13 : 0), y0 - 84, '#f7efdc');
    let y = y0 - 176; if (said1) { for (const s of wrap2(said1, 500, 31, R, mw, 4).reverse()) { line(s, 500, 31, R, X, y, '#f7efdc'); y -= 47; } y -= 12; } for (const s of extra.flatMap(s => wrap2(s, 500, 27, R, mw, 2)).reverse()) { line(s, 500, 27, R, X, y, '#d9d3c0'); y -= 43; } if (name) { for (const s of wrap2(name, 700, 46, D, y < yb - cw - 20 ? w - X * 2 : mw, 3).reverse()) { line(s, 700, 46, D, X, y, '#e2c482', cjk ? 2 : 0); y -= 60; } y -= cjk ? 10 : 20; } else if (extra.length || said1) y -= 26; const bw = y < yb - cw - 20 ? w - X * 2 : mw, bp = fitTo(big, 900, 112, D, bw, 3); line(big, 900, bp, D, X - 4, y, '#f7efdc', cjk ? 3 : 0); top = Math.min(y - bp * .95, yb - cw - 24); }
  const cut = H ? { mid: [.665, .47], clear: [[0, 0, 624, h]] } : { mid: [.5, clamp((top - 20) / 2 / h, .3, .37)], clear: [[0, top - 90, w, h], [0, 0, 560, 130]] /* 左上角留给计划的图标 */ }, key = o.cache && JSON.stringify([H, v, o.hide, cut]), art = o.art || o.cache?.get(key) || shot({ w, h, view: v, hide: o.hide, ...cut }); o.cache?.set(key, art);
  { const aw = art.width || art.naturalWidth, ah = art.height || art.naturalHeight, k = Math.max(w / aw, h / ah), a = aw * k, b = ah * k; g.fillStyle = '#0a1120'; g.fillRect(0, 0, w, h); g.drawImage(art, o.fx ? H ? clamp(w * .665 - o.fx * a, w - a, w * .24) : clamp(w / 2 - o.fx * a, w - a, 0) : (w - a) / 2 /* fx：要紧之处在画面从左数几分之几，写了就让它落在没有字的一边正中 */, o.fy ? clamp((H ? h : top) / 2 - o.fy * b, h - b, 0) /* 手机上说明占住下半屏，露在外面的是上半截 */ : H ? (h - b) / 2 : Math.min(0, Math.max(h - b, (top - b) / 2)), a, b); }
  if (o.mark && art.at) { const [x, y, f] = art.at(...o.mark); if (f > .2 && (H ? x > 640 : y < top - 20)) for (const [lw, s] of [[7, 'rgba(9,15,29,.75)'], [2.6, '#e2c482']]) { g.beginPath(); g.arc(x, y, (H ? 24.5 : 29.5), 0, 7); g.lineWidth = lw; g.strokeStyle = s; g.stroke(); } }
  /* 写字的一侧缓缓加深，看不出边 */
  const fade = (x0, y0, x1, y1, a, b) => { const q = g.createLinearGradient(x0, y0, x1, y1); for (let i = 0; i <= 12; i++) { const t = i / 12, s = t * t * (3 - 2 * t); q.addColorStop(t, `rgba(10,17,32,${(a + (b - a) * s).toFixed(3)})`); } g.fillStyle = q; g.fillRect(0, 0, w, h); };
  if (H) fade(w * .55, 0, w * .23, 0, 0, .97); else fade(0, top - 190, 0, top + 130, 0, .98); { const q = g.createRadialGradient(w * (H ? .66 : .5), h * .42, Math.min(w, h) * .45, w * (H ? .66 : .5), h * .42, Math.max(w, h) * .72); q.addColorStop(0, 'rgba(8,13,26,0)'); q.addColorStop(1, 'rgba(8,13,26,.5)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
  if (!H && M.jihua) { const q = g.createLinearGradient(0, 0, 0, 250); for (let i = 0; i <= 10; i++) { const t = i / 10; q.addColorStop(t, `rgba(8,13,26,${(.9 * (1 - t * t * (3 - 2 * t))).toFixed(3)})`); } g.fillStyle = q; g.fillRect(0, 0, w, 250); } M.jihua?.draw(g, X, H ? 34 : 50, H ? 36 : 46);
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.shadowColor = 'rgba(8,13,26,.85)'; g.shadowBlur = 16; for (const [s, f, x, y, col, sp] of ops) { g.font = f; g.letterSpacing = sp + 'px'; g.fillStyle = col; g.fillText(s, x, y); } g.shadowBlur = 0; g.letterSpacing = '0px'; if (code) g.drawImage(code, H ? X : w - X - cw, yb - cw);
  c.home = !!code?.home; return c;
}

/* ---------- 复制、保存 ---------- */
async function copy(s) { try { await navigator.clipboard.writeText(s); return true; } catch { /* 换旧办法 */ } try { const t = el('textarea'); t.value = s; t.style.cssText = 'position:fixed;opacity:0;top:0'; (document.querySelector('dialog:modal') || B).append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok; } catch { return false; } }
const blob = c => new Promise(r => c.toBlob(r, 'image/png')), save = async (c, n = 'liangdu-jiashen') => { const b = await blob(c); if (!b) return false; const u = URL.createObjectURL(b), a = el('a'); a.href = u; a.download = n + '.png'; B.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3e4); return true; };

/* ---------- 分享面板 ---------- */
const X = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg>', FEN = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 10.400V1.900M4.900 4.700L8 1.600 11.100 4.700M5.100 6.900H2.700V14.300H13.300V6.900H10.900"/></svg>';
let D = null, U = null; function build() {
  const d = el('dialog'), hd = el('header'), x = btn('hd-x', () => d.close()), pic = el('div', 'pic'), img = el('img'), wait = el('p', 'wait'), side = el('div', 'side'), seg = el('div', 'seg'), inp = el('input'), same = el('p', 'same'), man = el('div', 'man'), url = el('input'), acts = el('div', 'acts'), h2 = say(el('h2'), 'title'); d.id = 'hd-share'; d.dataset.raw = ''; h2.id = 'hd-h'; d.setAttribute('aria-labelledby', 'hd-h'); x.innerHTML = X; say(x, 'close', 'aria-label'); img.alt = ''; hd.append(x); pic.append(img, wait);
  const sh = ['v', 'h'].map(k => { const b = btn('', () => { if (U.shape === k) return; U.shape = k; mark(); draw(); }); b.append(say(el('span'), k)); b.k = k; b.prepend(el('i', k)); return b; }); seg.append(...sh); inp.type = 'text'; inp.maxLength = 120; inp.autocomplete = 'off'; say(inp, 'ph', ['placeholder', 'aria-label']); url.readOnly = true; url.onfocus = () => url.select(); man.append(say(el('p'), 'copyno'), url); man.hidden = true; say(same, 'same');
  const latest=async()=>{
    const q=U;
    if(!q)return;
    clearTimeout(t);
    if(q.words!==trim(inp.value)){q.words=trim(inp.value);q.pending=null;q.canvas=null;}
    if(!q.canvas)await (q.pending || draw());
    if(q===U && q.canvas && d.open)return q;
    if(q===U&&!q.canvas)q.pending=null;
  };
  const cp=say(btn('m',async()=>{
    const q=await latest();if(!q)return;
    const s=await q.url;
    if(await copy(s)){put(cp,'copied');clearTimeout(cp.t);cp.t=setTimeout(()=>put(cp,'copy'),2200);}
    else {url.value=s;man.hidden=false;url.focus();url.select();}
  }),'copy');
  const sv=say(btn('',async()=>{
    const q=await latest(); if(!q)return;
    const a=el('a');a.href=URL.createObjectURL(q.png);
    a.download=(q.o.file||'liangdu-jiashen-'+Math.floor(q.o.obj?.d||M.nowDate()))+'.png';
    B.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }),'save');
  const sy=say(btn('',async()=>{
    const u=await latest(); if(!u)return;
    const f=new File([u.png],'liangdu-jiashen.png',{type:'image/png'});
    const q={title:title(),url:await u.url};
    try {await navigator.share(navigator.canShare?.({files:[f]})?{...q,files:[f]}:q);}
    catch(e){if(e.name!=='AbortError')toast(tx('fail'));}
  }),'sys');
  sy.hidden=!navigator.share;
  const refresh=btn('ux-retake',()=>{
    if(!U)return;
    clearTimeout(t);clearTimeout(cp.t);put(cp,'copy');
    U.o=now(false); U.v=view(); U.arts=new Map(); U.words=trim(inp.value);draw();
  });
  const titleRow=el('div','ux-sharetitle');titleRow.append(h2,refresh);
  acts.append(cp,sv,sy);const controls=el('div','share-fields');
  controls.append(titleRow,seg,inp,same);side.append(controls,acts,man);
  const bd=el('div','bd');bd.append(pic,side);d.append(hd,bd);
/* 复用原先的收起键，拖动整个标题区或按住预览。 */
  let grab=null, dx=0,dy=0;
  const shift=(x,y)=>{
    const w=d.offsetWidth,h=d.offsetHeight,v=window.visualViewport;
    const room=(n,size,extent,origin,full)=>{
      const pad=Math.min(8,Math.max(0,(extent-size)/2)),a=origin+pad-(full-size)/2;
      return Math.min(a+Math.max(0,extent-size-2*pad),Math.max(a,n));
    };
    dx=room(x,w,v?.width||innerWidth,v?.offsetLeft||0,innerWidth);
    const available=d.matches(':modal')?null:window.MJ?.mapSpace;
    dy=available?room(y,h,available.height,0,available.height):room(y,h,v?.height||innerHeight,v?.offsetTop||0,innerHeight);
    d.style.translate=dx+'px '+dy+'px';
    window.dispatchEvent(new Event('atlas-share-move'));
  };
  const center=()=>{dx=dy=0;grab=null;d.style.removeProperty('translate');window.dispatchEvent(new Event('atlas-share-move'));};
  const fit=()=>{if(d.open&&!grab)shift(dx,dy);};
  const grip=el('button','ux-grip');grip.type='button';hd.prepend(grip);img.draggable=false;
  for(const area of [hd,titleRow,pic]){
    const active=e=>!e.target.closest('button:not(.ux-grip),input,a');
    area.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary||!active(e))return;
      grab={id:e.pointerId,x:e.clientX-dx,y:e.clientY-dy,area};area.setPointerCapture(e.pointerId);d.classList.add('ux-moving');
    });
    area.addEventListener('pointermove',e=>{if(grab?.id===e.pointerId)shift(e.clientX-grab.x,e.clientY-grab.y);});
    for(const typ of ['pointerup','pointercancel','lostpointercapture'])area.addEventListener(typ,e=>{
      if(grab?.id===e.pointerId){grab=null;d.classList.remove('ux-moving');fit()}
    });
    area.addEventListener('dblclick',e=>{if(active(e))center()});
  }
  grip.onclick=e=>{if(!e.detail)center()};
  grip.onkeydown=e=>{
    const a={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
    if(a){e.preventDefault();shift(dx+a[0]*18,dy+a[1]*18);}
    if(e.key==='Home'){e.preventDefault();center()}
  };
  new ResizeObserver(fit).observe(d);window.visualViewport?.addEventListener('resize',fit);
  window.addEventListener('atlas-map-space',fit);
  window.visualViewport?.addEventListener('scroll',fit);
  d.addEventListener('close',()=>{d.classList.remove('ux-moving');center()});
  d.addEventListener('animationend',fit);
  const retakeIcon='<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.4 7A7 7 0 1 0 17 12M16.6 2.6v4.7H12"/></svg>';B.append(d);
  const mark = () => { sh.forEach(b => b.setAttribute('aria-pressed', b.k === U.shape)); d.dataset.shape = U.shape; }; let t=0;
  inp.oninput = () => {
    if (!U) return;
    clearTimeout(t);clearTimeout(cp.t);put(cp,'copy');man.hidden=true;
    U.words=trim(inp.value); U.my++; U.canvas=null; U.pending=null;
    t=setTimeout(()=>{ if(U)draw(); },300);
  };
  d.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter' && e.target === inp) { e.preventDefault(); inp.blur(); } }); d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => { if(d.open)return; clearTimeout(t);const q = U; U = null; if (img.src) { URL.revokeObjectURL(img.src); img.removeAttribute('src'); } if (q?.play) M.play(true); q?.from?.focus?.({ preventScroll: true }); }); D = { d, img, wait, inp, same, man, sv, mark, h2, cp, refresh, reset(){
    clearTimeout(t);clearTimeout(cp.t);put(cp,'copy');d.classList.remove('folded');
    refresh.hidden=!!(U.o.kind!=='v'|| d.matches(':modal') || M.view?.on || M.story?.on || M.battle?.cur());
    refresh.innerHTML=retakeIcon;refresh.append(document.createTextNode(M.ux.t('更新视野','Update view','表示を更新','화면 갱신')));
    refresh.title=M.ux.t('按当前视野更新，保留留言','Refresh the view and keep your message','メッセージを残して現在の地図を反映','메시지를 유지하고 현재 지도로 갱신');
    hd.title=grip.title=titleRow.title=M.ux.t('拖动窗口，双击回中','Drag to move, double-click to center','ドラッグで移動、ダブルクリックで中央へ','드래그해 이동, 두 번 눌러 중앙으로');
    grip.setAttribute('aria-label',grip.title);
  } };
}
const urlOf = q => link(q.o.kind || 'v', { ...(typeof q.o.obj === 'function' ? q.o.obj(q.words) : q.o.obj), ...(q.words && typeof q.o.obj !== 'function' ? { m: q.words } : {}) });
function draw(){
  if(!U)return;
  D.d.classList.remove('fail');
  return U.pending=renderLatest();
}
async function renderLatest() {
  const q = U; if (!q) return; const my = q.my = (q.my || 0) + 1; q.url = urlOf(q); q.canvas = null; put(D.wait, 'wait'); D.d.classList.add('busy'); D.man.hidden = true; try {const url = await q.url; await new Promise(r => requestAnimationFrame(() => setTimeout(r, 30))); if (U !== q || q.my !== my) return;
  const p = { ...await (typeof q.o.poster === 'function' ? q.o.poster(q.words, q.shape) : q.o.poster || {}) }; if (!p.art && !p.view) p.view = q.v; const c = await poster({ ...p, shape: q.shape, words: q.words, url, cache: q.arts }), b = await blob(c); if (U !== q || q.my !== my) return; if (D.img.src) URL.revokeObjectURL(D.img.src); D.img.src = URL.createObjectURL(b); await D.img.decode?.().catch(() => {}); if(U!==q||my!==q.my)return; q.canvas = c; q.png=b; put(D.same, c.home ? 'home' : 'same'); D.same.hidden = !c.home && !!q.o.kind && q.o.kind !== 'v'; D.d.classList.remove('busy'); }
  catch (e) { console.warn('分享图未能画出', e); if (U === q && q.my===my) { put(D.wait, 'fail'); D.d.classList.remove('busy'); D.d.classList.add('fail'); } }
}
/* “分享此刻”用的一套 */
function now(all) {
  const v = view(all), c = M.ka.cur, bt = v.b && M.battle.list.find(b => b.id === v.b), tl = v.s && STORIES.find(q => q.id === v.s), vw = v.i && M.view.list.find(q => q.id === v.i), T = s => M.tr(String(s || '')), P = { view: v.a && v.p && v.c?.[0] !== 'g' && (M.VW < 760 || Math.hypot(wrap(v.a[0] - v.p[0]) * Math.cos(v.a[1] * DEG), v.a[1] - v.p[1]) > v.p[2] * .6) ? { ...v, p: [v.a[0], clamp(v.a[1], -80, 80), v.p[2]] } : v };
  if (bt) Object.assign(P, { art: snap($('bt')), fx: M.VW < 760 ? .5 : .4, fy: M.VW < 760 ? .32 : 0, big: T(bt.name), name: T(bt.ad || bt.date), lines: [T(bt.phases[v.n]?.t)] }); else if (tl) Object.assign(P, { art: snap($('st-cv')), fy: M.VW < 760 ? .14 : 0, big: T(tl.t), name: T(tl.n) }); else if (vw) Object.assign(P, { art: null, pic: `shi/${vw.id}.webp`, big: T(vw.t), name: '' });
  else if (v.c && c) { const t = typeof c.t === 'string' ? T(c.t) : c.t.textContent, e = v.c[0] === 'e' && deed(v.c.slice(2)); P.name = t; if (e) { const w = T(String(e.p || e.r || '').split('　')[0]), g = date(e.d); P.lines = [g === date(v.d) ? w : g + '　' + w]; } /* 地图上的年月与这件事不同时，另注明这件事的年月 */ if (v.a && v.c[0] !== 'g') P.mark = v.a; } else P.name = place(...v.p); return { kind: 'v', obj: P.view, poster: async () => { if (P.pic && !P.art) { const i = new Image(); i.src = P.pic; await i.decode(); P.art = i; } return { ...P }; } };
}
const snap = c => { if (c.id === 'st-cv') M.story.frame(0); /* 风物的画布不留底，先重画一遍再取 */ const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; o.getContext('2d').drawImage(c, 0, 0); return o; };
function share(o, all) {
  if (!D) build(); const q = o && !(o instanceof Event) ? o : now(all), play = M.playing; if (play) M.play(false); $('menu').hidden = true; U = { o: q, v: view(), shape: M.VW < 760 ? 'v' : U?.shape || 'v', words: '', arts: new Map(), play, from: document.activeElement }; D.inp.value = ''; D.h2.textContent = q.title || tx('title') /* 面板标题可以另给 */; D.inp.hidden = q.words === false; D.man.hidden = true; D.d.classList.remove('fail'); put(D.same, 'same'); D.same.hidden = !!q.kind && q.kind !== 'v'; if (D.img.src) D.img.removeAttribute('src'); D.mark(); if (!D.d.open) M.ding?.openShare ? M.ding.openShare(D.d) : D.d.showModal(); D.reset(); D.cp.focus({ preventScroll: true }); draw();
}
share.close = () => D?.d.open && D.d.close();

/* ---------- 入口：底栏、“更多”、卡片、战场与风物 ---------- */
const S = window.ICONSET, ink = (d, k) => `<path d="${d}" fill="none" stroke="#0c1730" stroke-opacity=".7" stroke-width="${k}" stroke-linejoin="round"/>`, f = (c, d) => `<path fill="${c}" stroke="none" d="${d}"/>`, ln = (c, w, d, x = '') => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x} d="${d}"/>`;
{ const plate = 'M8.500 2.500H39.500V8.500H8.500ZM8.500 39.500H39.500V45.500H8.500Z', glass = 'M14.500 8.500H33.500C33.500 17 27.500 20.500 26 24 27.500 27.500 33.500 31 33.500 39.500H14.500C14.500 31 20.500 27.500 22 24 20.500 20.500 14.500 17 14.500 8.500Z', sheet = 'M3 13L16.500 8.500 31 13 45 8.500V39L31 43.500 16.500 39 3 43.500Z';
  const cai = ink(plate, 5) + ink(glass, 5) + ln('#b48e55', 2.4, 'M11 8V40M37 8V40') + f('#f4e9cf', glass) + f('#5c8ab9', 'M17.200 14H30.800C29.500 18.500 25.500 20.500 24 24 22.500 20.500 18.500 18.500 17.200 14Z') + ln('#5c8ab9', 1.3, 'M24 23V33') + f('#5c8ab9', 'M16 39.500C16.500 35 20.500 32 24 31.500 27.500 32 31.500 35 32 39.500Z') + ln('#e6bf73', 1.3, glass) + f('#c98f49', plate) + ln('#e6bf73', 1.3, plate) + ln('#0c1730', 1.1, 'M12 5.500H36M12 42.500H36', 'stroke-opacity=".5"');
  const brush = 'M43.500 1.500L47.500 5.500 32.500 24.500 28 20Z', tip = 'M28 20L32.500 24.500Q30.500 32.500 21.500 33.500 23.500 25 28 20Z', zuo = ink(sheet, 5) + ink(brush, 5) + f('#f4e9cf', sheet) + f('#cdbb95', 'M16.500 8.500L31 13V43.500L16.500 39Z') + f('#66a58c', 'M3 32Q9 27.500 16.500 31V39L3 43.500Z') + f('#66a58c', 'M31 32Q38 29 45 33V39L31 43.500Z') + ln('#cb5138', 2.3, 'M8 21Q13 14.500 17.500 21T22.500 31', 'stroke-dasharray=".1 4.300"') + ln('#e6bf73', 1.4, sheet) + ln('#0c1730', 1, 'M16.500 8.500V39M31 13V43.500', 'stroke-opacity=".45"') + ink(brush, 3.4) + f('#5c8ab9', brush) + ln('#e6bf73', 1.2, brush) + f('#0c1730', tip) + ln('#f4e9cf', 1.1, tip);
  const g = (s, k) => `<g transform="scale(${k})">${s}</g>`; S.cai = { s: g(cai, .5), l: g(cai, 1) }; S.zuo = { s: g(zuo, .5), l: g(zuo, 1) }; S.fen = { s: `<g transform="scale(1.500)" fill="none" stroke="currentColor" stroke-width="1.150" stroke-linecap="round" stroke-linejoin="round">${/<path.*\/>/.exec(FEN)[0]}</g>` }; }
const ask = k => { const q = k === 'cai' ? M.cai : M.zuo; $('menu').hidden = true; if (q?.open) { M.ka.close(1); q.open(); } else toast(tx('soon')); }, entry = (k, id, f, c = '') => { const b = btn(c, f); b.id = id; M.icon(b, { now: 'fen' }[k] || k); say(b, k); return b; };
const caiB = entry('cai', 'caibtn', () => ask('cai')), zuoB = entry('zuo', 'zuotubtn', () => ask('zuo')), eight = l => [l[0], l[2], l[4], caiB, l[1], l[3], l[5], zuoB];
const tag = () => { const b = say(btn('hd-fx', e => { e.stopPropagation(); share(null, true); }), 'card', ['aria-label', 'title']); b.innerHTML = FEN; if (said.length > 160) said.splice(60, 20); return b; };
{ const more = $('more'), box = el('div', 'mo'), b = say(btn('hd-now', () => share()), 'now', ['aria-label', 'title']); b.id = 'hdnow'; b.innerHTML = FEN; more.before(box); box.append(b, more); }
$('menu').querySelector('.g').append(entry('now', 'm-now', () => share(), 'hd-m'), entry('cai', 'm-cai', () => ask('cai'), 'hd-m'), entry('zuo', 'm-zuo', () => ask('zuo'), 'hd-m'));
for (const [i, ref] of [['b-opts', 'b-close'], ['s-opts', 's-close']]) { const b = say(btn('hd-op', () => share()), 'now', ['aria-label', 'title']); M.icon(b, 'fen'); $(ref)?.before(b); }
/* 功能介绍里的一行 */
const jie = close => { const r = el('div', 'jx'); for (const [k, f] of [['cai', () => ask('cai')], ['zuo', () => ask('zuo')], ['now', () => share()]]) { const b = btn('', () => { close(); setTimeout(f, 280); }), t = el('span', 't'); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${S[{ now: 'fen' }[k] || k].s}</svg>`; t.append(el('b', '', tx(k)), el('span', '', tx('j_' + k))); b.append(t); r.append(b); } return r; };

/* ---------- 给别的功能：卡片换了、地图重画了 ---------- */
const onC = new Set(), onD = new Set(), drawn = () => { for (const f of onD) f(); }, card = () => { const c = M.ka.cur; return c ? { key: keyOf(c), t: typeof c.t === 'string' ? M.tr(c.t) : c.t?.textContent || '', at: atOf(c), el: B.dataset.ui === 'scroll' && !$('juan').hidden ? $('juan') : $('ka') } : null; };
{ let cur = M.ka.cur, due1 = false; Object.defineProperty(M.ka, 'cur', { configurable: true, enumerable: true, get: () => cur, set(v) { cur = v; if (due1 || !onC.size) return; due1 = true; queueMicrotask(() => { due1 = false; const q = card(); for (const f of onC) f(q); }); } }); }
onC.add(() => slip?.isConnected && setTimeout(seatNote, 300));
const sub = s => f => { s.add(f); return () => s.delete(f); };

const st = el('style'); st.textContent = `
#hd-mu{position:absolute;inset:0;z-index:70;background:#0a1120;transition:opacity 640ms ease}#hd-mu.go{opacity:0;pointer-events:none}
/* 底栏：四列两行；“更多”左边一枚分享 */
#stage#stage #rt .fn{grid-template-columns:repeat(4,auto)}#rt .co .mo{display:flex;align-items:center;gap:2px}#rt .hd-now{width:36px;height:32px;padding:0!important;display:grid;place-items:center;color:var(--ya);background:none;border:0;cursor:pointer}#rt .hd-now svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.25;stroke-linecap:round;stroke-linejoin:round}#rt .hd-now:hover{color:var(--jin)}
.hd-fx{flex:none;width:32px;height:32px;padding:0!important;border:0!important;background:none!important;display:inline-grid!important;place-items:center;cursor:pointer;color:var(--hui);transition:color 160ms}.hd-fx::before,.hd-fx::after{display:none!important}.hd-fx.hd-fx svg{width:17px!important;height:17px!important;fill:none!important;stroke:currentColor!important;stroke-width:1.25;stroke-linecap:round;stroke-linejoin:round}.hd-fx:hover{color:var(--jin)}
#ka>.hd-fx{position:absolute;right:66px;top:6px;z-index:2}#stage #ka header .d{padding-right:96px}#stage#stage #ka .fq{right:112px!important}body.kabu #stage #ka header .d{padding-right:190px!important}body.kabu #stage #ka header h3{padding-right:172px}body.heng #stage#stage #ka .fq{right:20px!important}body.heng.kabu #stage #ka header .d{padding-right:108px!important}body.heng.kabu #stage #ka header h3{padding-right:52px}body.sj #ka>.hd-fx{right:76px}
#juan .in>.hd-fx{position:absolute;right:0;bottom:68px;width:30px;height:30px}:root.hz #juan .in>.hd-fx{right:68px;top:4px;bottom:auto;width:32px;height:32px}:root.hz #stage #juan h3{padding-right:102px!important}/* 放映时不留按钮；日期一行也让开分享与图钉 */body.show .hd-fx{display:none!important}:root.hz #stage #juan #ye .r{padding-right:86px}:root:not(.hz) #stage #juan #ye .r{padding-bottom:88px}
/* 城的卡片上，实景的年月不从中间断行 */#stage :is(#ka,#juan) .xi.shi small{white-space:nowrap}
/* “更多”添了三项以后，“关注作者”自成一行，行高与别的一样 */#stage #menu .g{grid-auto-rows:minmax(36px,auto)}body.sj #stage #menu .g{grid-auto-rows:minmax(44px,auto)}body.sj #stage#stage #menu{max-height:calc(100dvh - var(--G) - 64px)!important}
/* 暂时收掉的 */
body.hd-year :is(#stream,#dang,#when,#nian){visibility:hidden!important}body.hd-year:not(.hd-ui) #bar{background:linear-gradient(#0b1526,#0b1526) 0 100%/100% var(--G) no-repeat!important}body.hd-news :is(#sign,#pin,#marks,#tip,#leaf,#chap,#zhou,#x-s,#qian){visibility:hidden!important}body.hd-music #hint{display:none!important}body.hd-title #title{visibility:hidden!important}body.hd-ui :is(#bar,#tuli,#nian,#menu,#modebar,#now,#xian,#pin,#hint){visibility:hidden!important;pointer-events:none!important}
/* 分享面板：左边整幅是图，贴到框边；右边一栏，题目和要按的都收在下面，与图上的字齐平 */
#hd-share{--sw:320px;--ph:min(660px,calc(100dvh - 48px));--pw:calc(var(--ph)*.75);position:fixed;inset:0;margin:auto;width:fit-content;height:fit-content;max-width:100vw;max-height:calc(100dvh - 24px);padding:0;border:0;overflow:auto;color:#f7efdc;font-family:var(--read,inherit);background:linear-gradient(170deg,#15233f,#0d172b);box-shadow:0 0 0 1px rgba(226,196,130,.42),0 18px 50px rgba(4,8,18,.6)}:root.hz #hd-share{--sw:346px}#hd-share[data-shape=h]{--pw:min(880px,calc(100vw - 48px - var(--sw)),calc((100dvh - 48px)*1.7778));--ph:calc(var(--pw)*.5625)}#hd-share::backdrop{background:rgba(6,10,20,.66)}#hd-share[open]{animation:hd-in 200ms ease-out}@keyframes hd-in{from{opacity:0;transform:translateY(8px)}}
#hd-share header{position:absolute;right:10px;top:10px;z-index:1}#hd-share h2{margin:0 0 4px;font:900 30px/1.3 var(--display);letter-spacing:.05em;color:#e2c482}:root.hz #hd-share h2{letter-spacing:0}#hd-share button{font:inherit;color:inherit;background:none;border:0;border-radius:0;cursor:pointer}
.hd-x{width:40px;height:40px;display:grid;place-items:center;padding:0;border:0;background:none;color:#bdb7a4!important;cursor:pointer}.hd-x:hover{color:#f7efdc!important}.hd-x svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round}
#hd-share .bd{display:grid;grid-template-columns:var(--pw) var(--sw);align-items:stretch}#hd-share .pic{position:relative;display:grid;place-items:center;min-height:var(--ph);background:#0a1120;overflow:hidden}#hd-share .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:opacity 180ms}#hd-share .pic img:not([src]){visibility:hidden}#hd-share.busy .pic img{opacity:.28}#hd-share .wait{position:relative;margin:0;padding:0 20px;text-align:center;font-size:15px;color:#d9d3c0;opacity:0}#hd-share:is(.busy,.fail) .wait{opacity:1}
#hd-share .side{display:flex;flex-direction:column;gap:14px;justify-content:flex-end;padding:60px 28px 28px}
#hd-share .seg{display:grid;grid-template-columns:1fr 1fr;gap:10px}#hd-share .seg button{display:flex;align-items:center;justify-content:center;gap:12px;height:52px;font-size:15px;color:#bdb7a4}#hd-share .seg i{flex:none;width:15px;height:20px;box-shadow:inset 0 0 0 1.25px currentColor}#hd-share .seg i.h{width:25px;height:14px}#hd-share .seg button:hover{color:#f7efdc}#hd-share .seg button[aria-pressed=true]{color:#e2c482;font-weight:700}#hd-share .seg button[aria-pressed=true] i{background:rgba(226,196,130,.34)}
#hd-share input{width:100%;height:44px;padding:0 12px;font:inherit;font-size:15px;color:#f7efdc;background:rgba(6,10,20,.55);border:1px solid rgba(226,196,130,.34);border-radius:0;outline:none}#hd-share input::placeholder{color:#a29c8a}:root.hz #hd-share input::placeholder{font-size:13px}#hd-share input:focus{border-color:#e2c482;outline:none}#hd-share :is(.same,.man p){margin:0;font-size:13.5px;line-height:1.65;color:#bdb7a4;text-wrap:pretty}#hd-share .man{display:flex;flex-direction:column;gap:6px}#hd-share .man[hidden]{display:none}
#hd-share .acts{display:flex;flex-wrap:wrap;gap:10px}#hd-share .acts button{flex:1 1 auto;min-height:44px;padding:4px 10px;font-size:15px;line-height:1.3;font-weight:700;border:1px solid rgba(226,196,130,.42);transition:background 140ms}#hd-share .acts button[hidden],#hd-share [hidden]{display:none}#hd-share .acts button:hover{background:rgba(226,196,130,.12)}#hd-share .acts button.m{flex-basis:100%;font-size:16px;background:#e2c482;color:#0a1120;border-color:#e2c482}#hd-share .acts button.m:hover{background:#f3dda6}#hd-share .acts button:disabled{opacity:.4;cursor:default}#hd-share button:focus-visible{outline:2px solid #e2c482;outline-offset:2px}
@media (max-width:759px){#hd-share#hd-share{--sw:100vw;width:100vw;max-height:100dvh;margin:auto 0 0}#hd-share[data-shape=h]{--pw:100vw}#hd-share header{right:4px;top:4px}#hd-share .hd-x{background:rgba(10,17,32,.72)}#hd-share h2{font-size:22px;margin:0}#hd-share .bd{display:block}#hd-share .pic{min-height:0;height:min(52dvh,460px)}#hd-share[data-shape=h] .pic{height:56.25vw}#hd-share .side{gap:10px;padding:12px 18px 18px}#hd-share .seg button{height:44px}#hd-share .acts button,#hd-share .acts button.m{flex:1 1 0;padding:4px 6px;font-size:15px}:root:lang(ja) #hd-share .acts button,:root:lang(ja) #hd-share .acts button.m{flex:1 1 auto;white-space:nowrap;font-size:13.5px}}
@media (min-width:760px) and (max-height:620px){#hd-share#hd-share{--sw:300px;--ph:calc(100dvh - 24px)}#hd-share[data-shape=h]{--pw:min(calc(100vw - 24px - var(--sw)),calc((100dvh - 24px)*1.7778))}#hd-share header{right:2px;top:2px}#hd-share h2{font-size:21px;margin:0}#hd-share .side{gap:8px;padding:14px 18px}#hd-share .seg button{height:36px}#hd-share .acts{gap:8px}#hd-share .acts button{min-height:36px;font-size:14px}#hd-share input{height:36px}#hd-share .same{font-size:12px;line-height:1.5}}
/* 小签与提示 */
.hd-note{position:absolute;left:50%;top:18px;z-index:9;max-width:min(440px,calc(100% - 32px));padding:10px 44px 12px 18px;background:linear-gradient(170deg,rgba(17,28,50,.965),rgba(9,15,29,.975));box-shadow:0 0 0 1px rgba(226,196,130,.42),0 12px 34px rgba(4,8,18,.42);transform:translate(-50%,-8px);opacity:0;transition:opacity 220ms,transform 220ms}.hd-note.on{opacity:1;transform:translate(-50%,0)}.hd-note b{display:block;font-size:12.5px;font-weight:600;color:#e2c482}.hd-note p{margin:3px 0 0;font:600 16px/1.6 var(--read,inherit);color:#f7efdc;overflow-wrap:anywhere}.hd-note .hd-x{position:absolute;right:2px;top:2px}body.sj .hd-note{top:62px;width:calc(100% - 32px)}body:is(.show,.bare) .hd-note{display:none}
.hd-say{position:absolute;left:50%;bottom:calc(var(--G,52px) + var(--R,32px) + 28px);z-index:80;transform:translateX(-50%);max-width:calc(100% - 40px);padding:9px 20px;font-size:15px;line-height:1.6;color:#f7efdc;background:rgba(9,15,29,.94);box-shadow:0 0 0 1px rgba(226,196,130,.42);opacity:0;transition:opacity 220ms;pointer-events:none}.hd-say.on{opacity:1}dialog .hd-say{position:fixed;bottom:40px}
/* 功能介绍里的一行 */
#jie .jx{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:0 0 16px;padding-top:14px;border-top:1px solid rgba(226,196,130,.26)}#jie .jx button{display:flex;gap:14px;align-items:flex-start;text-align:left}#jie .jx svg{width:34px;height:34px;flex:none;color:#e2c482}#jie .jx b{display:block;font-size:16px;font-weight:800;letter-spacing:.03em}#jie .jx button:hover b{color:#e2c482}#jie .jx .t>span{display:block;margin-top:2px;font-size:13.5px;line-height:1.55;color:#cfc9b7}body.sj #jie .jx{grid-template-columns:1fr;gap:14px}@container (min-width:1200px) and (max-height:780px){#jie .jx{padding-top:9px;margin-bottom:4px}#jie .jx svg{width:28px;height:28px}#jie .jx .t>span{margin-top:0;font-size:13px;line-height:1.35}#jie .jc:not(.shi) img{aspect-ratio:21/9}#jie header p{font-size:14px}}
#b-opts .hd-op .tx,#s-opts .hd-op .tx{display:none}/* 英文和手机上别的键只写字、收起图标，这一个只有图标，不能收 */#stage#stage .hd-op.hd-op svg{display:block!important;visibility:visible!important;width:21px;height:21px;flex:none}
@media (prefers-reduced-motion:reduce){#hd-share[open]{animation:none}#hd-mu,.hd-note,.hd-say{transition:none}}`; document.head.append(st);

M.hd = { get keep() { return keep; }, HOME, SITE, view, clean, go, link, hash, read, kind, shot, poster, qr, share, hide, off, no, mute, still: 0, drawn, eight, tag, jie, xy, ll, card, onCard: sub(onC), onDraw: sub(onD), onLang: sub(langs), copy, save, say: toast, date, place, trim };
M.ban.fix.push('hd-note'); M.ban.layout();
})();

;
(() => {
 const M=window.MJ,k='cai';let loading=null;
 const ensure=()=>loading??=new Promise((resolve,reject)=>{
   const s=document.createElement('script');
   s.src='fast/cai.603ac04b6332dbe2.js';if(location.protocol!=='file:')s.integrity='sha256-YDrAS2My2+IBEgyx/8CMItZs066Hj1HWSwi4oe8KXHU=';
   const fail=()=>{s.remove();loading=null;
    M.hd.say(M.ux.t('暂时无法打开，请重试。','Could not open. Try again.','開けません。もう一度お試しください。','다시 시도해 주세요.'));
    reject(Error('load '+k));};
   s.onload=()=>M[k].ensure?fail():resolve(M[k]);
   s.onerror=fail;document.head.append(s);
 });
 let asked=false;
 M[k]={ensure,on:false,swift:0,open(){
   if(asked)return;
   asked=true;
   ensure().then(api=>{if(!M.view?.on&&!M.story?.on&&!window.BOOK?.on&&!M.showing&&document.body.dataset.mode==='map'
     &&!document.querySelector('dialog[open]')&&!M[k==='cai'?'zuo':'cai']?.on)api.open();},()=>{asked=false;});
 }};
})();

;
(() => {
 const M=window.MJ,k='zuo';let loading=null;
 const ensure=()=>loading??=new Promise((resolve,reject)=>{
   const s=document.createElement('script');
   s.src='fast/zuo.3efcfa74b8d906ba.js';if(location.protocol!=='file:')s.integrity='sha256-Pvz6dLjZBrpUCQ1btN/1vzdM1iFYJCi4tF12vx0CCFE=';
   const fail=()=>{s.remove();loading=null;
    M.hd.say(M.ux.t('暂时无法打开，请重试。','Could not open. Try again.','開けません。もう一度お試しください。','다시 시도해 주세요.'));
    reject(Error('load '+k));};
   s.onload=()=>M[k].ensure?fail():resolve(M[k]);
   s.onerror=fail;document.head.append(s);
 });
 let asked=false;
 M[k]={ensure,on:false,swift:0,open(){
   if(asked)return;
   asked=true;
   ensure().then(api=>{if(!M.view?.on&&!M.story?.on&&!window.BOOK?.on&&!M.showing&&document.body.dataset.mode==='map'
     &&!document.querySelector('dialog[open]')&&!M[k==='cai'?'zuo':'cai']?.on)api.open();},()=>{asked=false;});
 }};
})();

;
/* 卡片最底下的一行表情：点一下记上，再点取消，每张卡片每人一个，旁边是人数；不能打字。
   API 是开关：空着就是没有开通，表情照样能点，只记在自己的浏览器里，不显示人数；开通后改成 '/api/biaoqing'（代码与开通办法在 _制作/互动_1228/后台）。
   卡片打开时才取数，几张合在一次里；取不到就当没有，过一阵再试。界面文字由 Codex Astra 执笔 */
(() => {
'use strict';
const API = location.hostname === '127.0.0.1' ? '' : window.KAI.apiOrigin + '/api/biaoqing';
const M = window.MJ, H = M.hd, $ = M.$, B = document.body, root = document.documentElement;
const W = {
  zh: {"a":"悼念逝者","b":"心有触动","c":"感叹变迁","d":"学到新知","e":"想多了解","g":"为这张卡片选一个表情","n":"{n} 人","off":"再点一次就取消"},
  en: {"a":"Paying respects","b":"Feeling moved","c":"Reflecting","d":"Learned something","e":"Curious","g":"Choose a reaction to this card","n":"Selected by {n}","off":"Click again to remove your reaction"},
  ja: {"a":"亡き人を悼む","b":"心を動かされた","c":"時の流れを思う","d":"初めて知った","e":"もっと知りたい","g":"このカードへのリアクションを1つ選んでください","n":"{n}人","off":"もう一度クリックすると取り消せます"},
  ko: {"a":"추모","b":"마음의 울림","c":"세월의 흐름","d":"새로운 배움","e":"궁금증","g":"이 카드에 대한 반응을 하나 선택하세요","n":"{n}명","off":"한 번 더 클릭하면 취소됩니다"}
};
const FACE = ['🕯️', '❤️', '⏳', '💡', '📖'], tx = (k, o = {}) => { const l = M.lang(), s = ((W[l] || W.zh)[k] || W.zh[k]).replace(/\{(\w)\}/g, (_, c) => o[c]); return l === 'zh' ? M.han(s) : s; }, name = i => tx('abcde'[i]);
const el = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; }, small = n => { try { return new Intl.NumberFormat(M.lang(), { notation: n > 9999 ? 'compact' : 'standard', maximumFractionDigits: 1, useGrouping: false }).format(n); } catch { return String(n); } };

/* ---------- 编号：四种语言下都相同，与后台的名单一致。空白处的“这里”和图层说明没有 ---------- */
const fights = new Map((window.FIGHTS || []).map(q => [q.n, q.id]));
function keyOf(o) {
  const k = String(o?.hd || o?.key || ''), id = k.slice(2); if (k.startsWith('now:')) return 'e:' + k.slice(4); if (k === 'c:·') return '';
  if (k[0] === 'h') { const t = window.TX?.[M.lang()] || {}, h = Object.keys(t.h || {}).find(q => t.h[q][0] === id); if (h) return 'h:' + h; const i = (t.p || []).findIndex(q => q[0] === id); return i < 0 ? '' : 'p:' + window.TXMAP.who[i]; } // 宗教与文化、人物小传
  if (k[0] === 'n') { const f = [...fights.keys()].find(n => k.startsWith('n:' + n)); return f ? 'f:' + fights.get(f) : ''; } // 只有介绍的战役
  return /^[ebctpgvil]:./.test(k) ? k : '';
}

/* ---------- 自己点过的：{ 编号: [表情, 已送到后台] }，-1 是取消了还没送到 ---------- */
const BOX = 'mjsh-bq', read = () => { try { const q = JSON.parse(localStorage.getItem(BOX)); return q && typeof q.v === 'object' && q.v ? q : { v: {} }; } catch { return { v: {} }; } }; let mem = read();
const save = () => { try { localStorage.setItem(BOX, JSON.stringify(mem)); } catch { /* 存不下就只在这一次有效 */ } }, mine = k => { const q = Object.hasOwn(mem.v, k) ? mem.v[k] : null; return Array.isArray(q) && q[0] >= 0 && q[0] < FACE.length ? q[0] : -1; };
const id = () => { if (!/^[0-9a-f]{32}$/.test(mem.id || '')) { mem.id = [...crypto.getRandomValues(new Uint8Array(16))].map(v => v.toString(16).padStart(2, '0')).join(''); save(); } return mem.id; };
addEventListener('storage', e => { if (e.key === BOX) { mem = read(); for (const r of rows()) paint(r); } });

/* ---------- 人数：num 里是别人加自己，at 是哪时取的 ---------- */
const num = new Map(), want = new Set(), out = new Map(); let rest = 0, wait = 2e4, ask = 0;
const good = n => Array.isArray(n) && n.length === FACE.length && n.every(v => Number.isInteger(v) && v >= 0), up = () => API && Date.now() > rest && navigator.onLine !== false, fail = () => { rest = Date.now() + wait; wait = Math.min(wait * 2, 6e5); };
const call = async (u, o) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 6000); try { return await fetch(u, { ...o, signal: c.signal, credentials: 'omit', cache: 'no-store' }); } finally { clearTimeout(t); } };
/* 卡片开着满半秒才去取：放映时一闪而过的、连着翻看的都不取 */
function need(k) { if (!up()) return; const q = num.get(k); if (mem.v[k] && !mem.v[k][1]) push(k); if (q && Date.now() - q.at < 3e5) return; want.add(k); clearTimeout(ask); ask = setTimeout(load, 500); }
async function load() {
  const open = new Set(rows().map(r => r.k)), l = [...want].filter(k => open.has(k)).slice(0, 12); want.clear(); if (!l.length || !up()) return;
  try { const r = await call(API + '?' + l.map(k => 'k=' + encodeURIComponent(k)).join('&')); if (!r.ok) throw 0; const j = await r.json(); wait = 2e4; for (const k of l) if (good(j?.n?.[k])) { const n = j.n[k]; /* 自己的还没送到，先替自己加上 */ const q = mem.v[k]; if (q && !q[1] && q[0] >= 0) n[q[0]]++; num.set(k, { n, at: Date.now() }); } for (const r of rows()) paint(r); late(); } catch { fail(); }
}
/* 断网时、后台开通以前点过的，等取数通了，每次补送几张 */
const late = () => { for (const k of Object.keys(mem.v).filter(k => Array.isArray(mem.v[k]) && !mem.v[k][1] && !out.has(k)).slice(0, 4)) push(k, 1500); };
/* 送出：连点几下只送最后一次 */
function push(k, ms = 600) { if (!API) return; clearTimeout(out.get(k)); out.set(k, setTimeout(() => send(k), ms)); }
async function send(k) {
  clearTimeout(out.get(k)); out.delete(k); const q = mem.v[k]; if (!q || q[1] || !up()) return; const e = q[0];
  try { const r = await call(API, { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ k, e, id: id() }) }); if (r.status === 429) { rest = Date.now() + 6e4; return; } if (r.status >= 500) throw 0; const j = r.ok ? await r.json() : null; if (mem.v[k]?.[0] !== e) return; /* 送的时候又改了，等下一次 */ if (e < 0) delete mem.v[k]; else mem.v[k] = [e, 1]; save(); if (good(j?.n)) num.set(k, { n: j.n, at: Date.now() }); for (const r of rows()) paint(r); } catch { fail(); }
}
addEventListener('pagehide', () => { for (const k of [...out.keys()]) send(k); });

/* ---------- 一行表情 ---------- */
const rows = () => [...document.querySelectorAll('.bq')].filter(r => r.k && r.offsetWidth);
function paint(r) {
  const k = r.k, m = mine(k), c = num.get(k)?.n; r.setAttribute('aria-label', tx('g')); [...r.querySelectorAll('button')].forEach((b, i) => { const on = i === m, v = API && c ? c[i] : 0; b.setAttribute('aria-pressed', on); b.title = on ? name(i) + '\n' + tx('off') : name(i); b.setAttribute('aria-label', name(i) + (v ? ' ' + tx('n', { n: v }) : '')); b.lastChild.textContent = v ? small(v) : ''; }); fit(r);
}
/* 窄书卷里一排放不下，数目写到表情下面。书卷展开时宽度还在变，变完再量一次 */
function fit(r) { if (!r.clientWidth) return; const a = r.children[0], b = r.children[FACE.length - 1]; r.classList.remove('duo'); r.classList.toggle('duo', b.offsetLeft + b.offsetWidth - a.offsetLeft > r.clientWidth - 2 * (parseFloat(getComputedStyle(r).paddingLeft) || 0) + 6); word(r); roll(r); }
const wide = new ResizeObserver(l => { for (const q of l) fit(q.target); });
/* 说明太长、要上下滚时，这一行停在底下，加一层底色盖住滚过的字 */
const roll = r => { const L = r.parentElement; if (L) r.classList.toggle('roll', L.scrollHeight > L.clientHeight + 2); };
/* 右端写出正指着的或自己选的那个的名字，放不下就不写 */
function word(r, i = mine(r.k)) { const w = r.lastChild; w.textContent = i < 0 ? '' : name(i); w.classList.toggle('no', w.scrollWidth > w.clientWidth + 1); }
function tap(r, i) {
  const k = r.k, was = mine(k), now = was === i ? -1 : i, q = num.get(k); if (q) { if (was >= 0) q.n[was] = Math.max(0, q.n[was] - 1); if (now >= 0) q.n[now]++; }
  if (now < 0 && !API) delete mem.v[k]; else mem.v[k] = [now, 0]; save(); for (const x of rows()) if (x.k === k) paint(x); push(k);
}
function make(k) {
  const r = el('div', 'bq'); r.k = k; r.dataset.raw = ''; r.setAttribute('role', 'group');
  FACE.forEach((f, i) => { const b = el('button'), e = el('span', 'f'), n = el('span', 'n'); b.type = 'button'; e.textContent = f; e.setAttribute('aria-hidden', 'true'); b.append(e, n); b.onclick = v => { v.stopPropagation(); tap(r, i); }; b.onpointerenter = v => { if (v.pointerType === 'mouse') word(r, i); }; b.onpointerleave = () => word(r); b.onfocus = () => { if (b.matches(':focus-visible')) word(r, i); }; b.onblur = () => word(r); r.append(b); }); r.append(el('span', 'w')); r.lastChild.setAttribute('aria-hidden', 'true');
  requestAnimationFrame(() => paint(r)); wide.observe(r); return r;
}
/* 卡片每次写好以后叫一次（ban.js、juan.js），没有编号的卡片不放 */
function row(o) { const k = keyOf(o); if (!k) return null; const r = make(k); need(k); return r; }

/* 战场、风物、实景里的说明：同一行，放在说明的最底下 */
const LEAF = [['b', 'battle', () => M.battle.cur()?.b.id], ['s', 'story', () => $('story').dataset.id], ['vw', 'view', () => M.view?.id]], put = () => { for (const [i, host, get] of LEAF) { const L = $(i + '-leaf'); if (!L || $(host).hidden) continue; const n = get(); if (!n) continue; const k = { b: 'b:', s: 't:', vw: 'i:' }[i] + n, r = L.querySelector(':scope>.bq'); if (r?.k === k) { requestAnimationFrame(() => roll(r)); continue; } r?.remove(); L.append(make(k)); need(k); } };
{ const o = new MutationObserver(put); for (const [i, host] of LEAF) { if ($(host)) o.observe($(host), { attributes: true, attributeFilter: ['hidden', 'data-id'] }); if ($(i + '-t')) o.observe($(i + '-t'), { childList: true, characterData: true, subtree: true }); } }
H.onLang(() => { for (const r of document.querySelectorAll('.bq')) paint(r); });

const LF = ':is(#b-leaf,#s-leaf,#vw-leaf)', st = el('style'); st.textContent = `
.bq{flex:none;display:flex;align-items:stretch;height:44px;margin:0 var(--P,18px);border-top:1px solid var(--xi,rgba(226,196,130,.3));container-type:inline-size;contain:inline-size layout style}#stage .bq{writing-mode:horizontal-tb}
#stage .bq button{flex:none;display:flex;align-items:center;justify-content:flex-start;gap:5px;min-width:42px;height:auto;margin:0;padding:0 6px!important;border:0!important;background:none!important;font:600 12.5px/1 var(--body);font-variant-numeric:tabular-nums;letter-spacing:0;color:var(--hui,#bdb7a4);cursor:pointer;position:relative}#stage .bq button:first-child{margin-left:-6px}
.bq .f{font:400 21px/1.15 "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif;transition:opacity 180ms,transform 180ms cubic-bezier(.2,.8,.3,1.3)}.bq .n:empty{display:none}
.bq:has([aria-pressed=true]) button[aria-pressed=false]:not(:hover) .f{opacity:.5}.bq button:hover .f{transform:translateY(-1px) scale(1.16)}.bq button:active .f{transform:scale(.88)}#stage .bq button:hover{color:var(--ya,#f7efdc)}#stage .bq button[aria-pressed=true]{color:var(--jin,#e2c482)}.bq button::after{content:"";position:absolute;left:6px;right:6px;bottom:4px;height:1.5px;background:var(--jin,#e2c482);opacity:0;transition:opacity 160ms}.bq button[aria-pressed=true]::after{opacity:1}
.bq .w{flex:1 1 0;min-width:0;align-self:center;overflow:hidden;white-space:nowrap;text-align:right;font-size:12.5px;line-height:1.4;color:var(--hui,#bdb7a4)}.bq .w.no{visibility:hidden}
#stage .bq.duo button{flex:1 1 0;min-width:0;flex-direction:column;justify-content:center;gap:2px;margin:0;padding:0 0 1px!important;font-size:10.5px}#stage .bq.duo .f{font-size:18px}.bq.duo .n:empty{display:block;height:1em}.bq.duo .w{display:none}.bq.duo button::after{bottom:1px;left:22%;right:22%}
#juan>.bq{margin:0;padding:0 15px;border:0;height:43px;box-sizing:border-box}
body.sj .bq{height:46px}body.sj #juan>.bq{height:44px}#stage body.sj .bq button,body.sj #stage .bq button{min-width:44px}body.sj #stage .bq .f{font-size:22px}body.sj #ka{max-height:min(calc(56cqh + 40px),500px)}
.ka footer[hidden]+.bq{margin-top:0}
#stage ${LF}>.bq{position:sticky;bottom:-14px;margin:10px 0 -14px;z-index:1}#stage ${LF}>.bq.roll{background:rgb(12,20,37)}
:root:not(.hz) body[data-ui=scroll] #stage ${LF}{grid-template:"b a" auto "c c" auto "d d" auto/auto auto}:root:not(.hz) body[data-ui=scroll] #stage ${LF}>.bq{grid-area:d;position:static;margin:0;padding:0 12px;border:1px solid var(--xi);border-top:0;background:none}
body.heng #stage ${LF}>.bq,body.show .bq{display:none}
@media (prefers-reduced-motion:reduce){.bq *{transition:none!important}}`; document.head.append(st);

M.bq = { row, H: () => B.classList.contains('sj') ? 44 : 43 };
if (M.ka.cur) M.ka.move(); put(); // 载入前已经开着的卡片，补上这一行
})();


;
/* 《两度甲申》反馈试作。放在 biaoqing.js 之后。试作只写浏览器本地。
   取景、日期、简繁、图标、金线、回看都沿用地图本身。无常驻计时与取图。 */
(() => {
'use strict';
const M = window.MJ, H = M.hd, $ = id => document.getElementById(id);
const body = document.body, stage = $('stage'), root = document.documentElement;
const TXT = {
  drag:['拖动标题栏移动，双击归位','Drag the title bar to move. Double-click to reset.','タイトルをドラッグで移動、ダブルクリックで元の位置に戻す','제목을 끌어 이동하고 두 번 눌러 원위치로'],
  reset:['恢复位置','Reset position','位置を戻す','위치 복원'],
  tuck:['收起窗口','Minimize','折りたたむ','접기'],
  untuck:['展开窗口','Expand','展開する','펼치기'],
  capture:['截取地图','Capture map','地図を撮影','지도 캡처'],
  addFile:['添加图片','Add image','画像を追加','사진 추가'],
  pasteTip:['也可直接粘贴图片','You can also paste an image','画像の貼り付けも可能です','이미지를 붙여 넣을 수도 있습니다'],
  attachTip:['最多附三张图，也可直接粘贴','Add up to three images or paste here.','画像は3枚まで。貼り付けもできます。','최대 3장까지 붙여 넣을 수 있습니다'],
  full:['最多添加三张图片','Up to three images','画像は3枚まで','최대 3장'],
  preview:['预览图片','Preview image','画像を見る','사진 보기'],
  remove:['移除图片','Remove image','画像を外す','사진 제거'],
  invalid:['请选择 20 MB 以内的 PNG、JPG 或 WebP 图片','Choose a PNG, JPG or WebP file up to 20 MB.','20 MB 以下の PNG・JPG・WebP を選択してください','20 MB 이하의 PNG, JPG, WebP를 선택하세요'],
  missing:['暂时无法取图，请重试或添加图片','Cannot capture the map. Retry or add an image.','撮影できません。もう一度試すか画像を追加してください','캡처할 수 없습니다. 다시 시도하거나 사진을 추가하세요'],
  edit:['编辑截图','Edit screenshot','画像の編集','캡처 편집'],
  crop:['裁剪','Crop','切り抜き','자르기'],
  circle:['圈注','Circle','丸で囲む','동그라미'],
  freehand:['画笔','Pen','ペン','펜'],
  use:['附上图片','Attach','添付する','첨부'],
  download:['保存图片','Save image','画像を保存','사진 저장'],
  backEdit:['返回','Back','戻る','돌아가기'],
  cropHelp:['拖动框选保留的范围','Drag over the area to keep','残す範囲をドラッグ','남길 부분을 드래그하세요'],
  penHelp:['在图上画出问题所在','Draw on the image','画像に書き込んでください','사진에 그리세요'],
  circleHelp:['拖动圈出有问题的地方','Drag to circle the issue','問題の箇所をドラッグで囲む','문제가 있는 부분을 드래그하세요'],
  busy:['正在准备图片…','Preparing image…','画像を準備中…','사진 준비 중…'],
  again:['保存失败，请重试或先保存图片','Save failed. Retry or save the images separately.','保存できません。再試行するか画像を保存してください','저장 실패. 재시도하거나 사진을 따로 저장하세요'],
  toNotice:['返回公告','Back to announcements','お知らせに戻る','공지로 돌아가기'],
  title:['意见反馈','Feedback','ご意見・ご報告','의견 보내기'],
  short:['反馈','Feedback','報告','의견'],
  about:['反馈此条','Give feedback on this entry','この項目について報告','이 항목에 대한 의견'],
  close:['关闭','Close','閉じる','닫기'],
  hist:['史实纠错','Correction','史実の訂正','역사 오류'],
  bug:['使用问题','Problem','不具合','사용 문제'],
  idea:['改进建议','Suggestion','ご提案','개선 제안'],
  histHint:['哪里有误？你认为应当怎样改？','What should be corrected, and how?','どこを、どのように直すとよいですか。','어떤 내용을 어떻게 고치면 좋을까요?'],
  bugHint:['刚才做了什么？遇到了什么问题？','What did you do, and what went wrong?','どの操作で、何が起きましたか。','어떤 동작을 할 때 무슨 문제가 있었나요?'],
  ideaHint:['你希望增加或改进什么？','What would you like to add or change?','追加・改善してほしい点をお書きください。','어떤 점을 추가하거나 개선하면 좋을까요?'],
  source:['出处','Source','出典','출처'],
  sourceHint:['书名、卷次、页码或链接（选填）','Book, page or link (optional)','書名・巻数・リンクなど（任意）','책 이름, 권수, 링크 등 (선택)'],
  mark:['图上选点','Mark spot','地点を指定','위치 선택'],
  remark:['重选','Move','選び直す','다시 선택'],
  undo:['撤销','Undo','元に戻す','되돌리기'],
  cancel:['取消','Cancel','キャンセル','취소'],
  pick:['点一下要标记的位置','Tap the spot on the map','地図上で場所を選んでください','지도에서 위치를 선택하세요'],
  outside:['请点在地图范围内','Choose a point on the map','地図の内側を選んでください','지도 안에서 선택하세요'],
  coords:['所标位置','Marked spot','指定した地点','지정 위치'],
  near:['附近','Near ','付近',' 부근'],
  exportPhoto:['保存附图','Save image','画像を保存','이미지 저장'],
  addHint:['界面有误时，可粘贴或添加系统截图。','For interface issues, paste or attach a screenshot.','画面の不具合はスクリーンショットを添付できます。','화면 문제는 스크린샷을 붙여 넣거나 첨부하세요.'],
  empty:['请先写下反馈内容','Please add a comment first.','内容を入力してください','의견을 입력하세요'],
  problem:['本机无法保存，请复制内容。','Could not save. Copy your text instead.','保存できません。内容をコピーしてください。','저장할 수 없습니다. 내용을 복사하세요.'],
  copy:['复制反馈','Copy feedback','内容をコピー','의견 복사'],
  copied:['已复制','Copied','コピーしました','복사했습니다'],
  manual:['请选中下方文字复制','Select the text below to copy','下の文章を選択してコピーしてください','아래 글을 선택해 복사하세요'],
  back:['返回地图','Back to map','地図に戻る','지도로 돌아가기'],
  noMail:['还没有保存的反馈。','No feedback saved yet.','保存したご意見はありません。','아직 저장한 의견이 없습니다.'],
  prev:['上一条','Previous','前へ','이전'],
  next:['下一条','Next','次へ','다음'],
  replay:['回到这一刻','Reopen view','この場面を開く','이 장면 보기'],
  excerpt:['查看原文','Show entry','本文を表示','본문 보기'],
  fold:['收起原文','Hide entry','本文を閉じる','본문 접기'],
  mapTime:['地图时间','Map date','地図の年月','지도 시점'],
  cardLink:['查看原卡','View entry','元の項目','원래 항목'],
  kind:['反馈类型','Feedback type','種類','의견 유형'],
  link:['地图链接','Map link','地図へのリンク','지도 링크'],
};
const lang = () => Math.max(0,['zh','en','ja','ko'].indexOf(M.lang()));
const T = k => {
  const v = TXT[k][lang()];
  if (lang()) return v;
  return M.han(v);
};
const el = (tag, cls='', text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};
const button = (cls, text, click) => {
  const n = el('button',cls,text); n.type = 'button'; n.onclick = click;
  return n;
};
const vector = (d, size=16) => {
  const s = document.createElementNS('http://www.w3.org/2000/svg','svg');
  s.setAttribute('viewBox','0 0 '+size+' '+size); s.setAttribute('aria-hidden','true');
  const p = document.createElementNS(s.namespaceURI,'path'); p.setAttribute('d',d); s.append(p);
  return s;
};
const cross = () => vector('M2 2L14 14M14 2L2 14');
const pen = () => vector('M2 13.6l1.25-3.9 8.2-8.1 2.8 2.8-8.2 8.05L2 13.6Zm7.9-10.4 2.85 2.8M3.25 9.7l2.8 2.75M8.65 13.65H14');
const aim = () => vector('M8 1v3m0 8v3M1 8h3m8 0h3M13.3 8a5.3 5.3 0 1 1-10.6 0 5.3 5.3 0 0 1 10.6 0M8 7.3v1.4M7.3 8h1.4');
const focused = e => e?.focus({preventScroll:true});
const tool = (b, s) => { b.title = s; b.setAttribute('aria-label',s); return b; };
const kinds = ['hist','bug','idea'];
const menu = button('hou',T('title'),()=>open(false));
menu.id='fk-open'; menu.dataset.raw=''; menu.style.order='11';
$('menu').querySelector('.g').append(menu);

/* 两套版式的页脚都由原卡片重建。反馈放在页脚的余位，不占用表情和分享键。 */
let current = null;
function entry() {
  for (const f of document.querySelectorAll('#ka:not([hidden]) footer,#juan:not([hidden]) #jf')) {
    if (f.querySelector('.fk-entry') || !M.ka.cur) continue;
    const b = button('fk-entry',null,e=>{e.stopPropagation();open(true);});
    b.dataset.raw=''; b.append(pen(),el('span','',T('short'))); tool(b,T('about'));
    f.append(b); f.hidden=false;
    requestAnimationFrame(()=>{
      if (!b.isConnected || !f.clientWidth) return;
      if (f.scrollWidth>f.clientWidth+1) b.classList.add('fk-tiny');
      if (f.scrollWidth>f.clientWidth+1) f.classList.add('fk-tight');
    });
  }
}
const watch = new MutationObserver(entry);
for (const id of ['ka','juan']) watch.observe($(id),{childList:true,attributes:true,attributeFilter:['hidden']});
H.onCard(entry); entry();
function rename() {
  menu.textContent=T('title');
  for (const b of document.querySelectorAll('.fk-entry')) {
    tool(b,T('about')); b.querySelector('span').textContent=T('short');
  }
}
H.onLang(rename);
new MutationObserver(rename).observe(root,{attributes:true,attributeFilter:['data-script','data-lang','lang']});

/* 保留原有本机记录与草稿。 */
const prefix = 'mjsh-fankui-1722-v1-' + (new URLSearchParams(location.search).has('check') ? 'check-' : 'trial-');
const legacyPrefix=prefix.replace('1722-v1-', 'demo-v1-');
const recordKeys=new WeakMap();
const drafts = new Map();
/* 只在明确点击提交时上传。反馈正文与图像绝不进入回放网址。 */
Object.assign(TXT,{
 save:['提交反馈','Send feedback','送信','의견 제출'],
 only:['匿名发送给作者','Send anonymously','匿名で作者に送信','작성자에게 익명 전송'],
 saving:['正在提交…','Sending…','送信中…','보내는 중…'],
 saved:['已提交反馈','Feedback sent','送信しました','전송 완료'],
 savedNote:['作者已收到。也可以在 B 站评论区留言。','Received. You can also comment on Bilibili.','送信済みです。Bilibili でもコメントできます。','접수되었습니다. 빌리빌리에 댓글을 남길 수도 있습니다.'],
 outbound:['提交时附上所选图片、地图位置或视角、版本、画质和帧率。请遮住图片中的私人信息。','Includes pictures, map view, version, quality and FPS. Hide any personal information in images.','選択した画像、位置、視点、バージョン、画質、FPSを送信します。画像の個人情報は隠してください。','선택한 사진, 위치, 시점, 버전, 화질, FPS를 전송합니다. 사진 속 개인정보는 가려 주세요.'],
 warnSend:['未取得回执，请检查网络后重试。','No receipt. Check your connection and retry.','送信を確認できません。再試行してください。','접수를 확인할 수 없습니다. 다시 시도하세요.'],
 busySend:['提交较频繁，请稍后重试。','Please retry later.','しばらくしてから再送してください。','잠시 후 다시 시도하세요.'],
 largeSend:['图片过大或暂时无法接收，请减少附图再提交。','Please send fewer or smaller images.','画像を減らしてから再送してください。','첨부 이미지를 줄이고 다시 시도하세요.'],
 offlineSend:['仅存本机，尚未提交。','Local only. Not sent.','未送信。端末のみです。','기기에만 저장됨, 전송 안 됨.'],
 noKeep:['已提交。此浏览器未能保留副本。','Sent. Could not keep a local copy.','送信済み。端末に保存できませんでした。','전송 완료. 기기에 저장하지 못했습니다.'],
 retrySend:['重新提交','Retry','再送','다시 전송'],
 legacySend:['把这条记录和附图提交给作者？','Submit this record and its images to the author?','この記録と画像を作者に送りますか？','이 기록과 사진을 작성자에게 보내시겠습니까?'],
 receipt:['本机反馈记录','Local history','この端末の記録','이 기기의 기록'],
 numSend:['回执','Receipt','受付番号','접수 번호'],
 localHint:['此处只显示本浏览器保存的副本。','This list is local to this browser.','このブラウザーの記録のみです。','이 브라우저에 보관된 기록만 표시합니다.']
});
const uid=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('');
function metricsForFeedback(){
 const q=M.quality;
 return {version:'v'+document.querySelector('meta[name="application-version"]').content,resolution:innerWidth+'×'+innerHeight,
 quality:['原画','均衡','流畅'][M.view?.on?q?.walk||0:q?.balanced||0]+(q?.auto?'（自动）':''),
 fps:M.feedbackFPS && performance.now()-M.feedbackFPS.at<18000?M.feedbackFPS.n:null};
}
async function cleanPhoto(photo){
 const bmp=await createImageBitmap(photo);
 try{
  let d=Math.min(1,1800/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');
  for(const quality of [.87,.81,.78,.75,.7]){
   c.width=Math.max(1,Math.round(bmp.width*d));c.height=Math.max(1,Math.round(bmp.height*d));
   const x=c.getContext('2d');x.fillStyle='#10192a';x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality='high';x.drawImage(bmp,0,0,c.width,c.height);
   const file=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',quality));
   if(file?.type==='image/jpeg'&&file.size<=360000){
    const result=await new Promise((ok,no)=>{const rd=new FileReader();rd.onload=()=>ok(rd.result);rd.onerror=no;rd.readAsDataURL(file)});
    return result.split(',')[1];
   }d*=.8;
  }
 }finally{bmp.close()}
 throw Object.assign(new Error('photo'),{status:413});
}
async function deliver(r){
 const payload={edition:'all'};
 for(const k of ['ref','view','point','day','layer','mapTime','context','label','kind','lang','message','source','version','resolution','quality','fps','scene','eye'])if(r[k]!=null)payload[k]=r[k];
 if(payload.view)payload.view=Object.fromEntries(['d','p','w','l','k','c','a','b','s','i','v','u','n'].filter(k=>payload.view[k]!=null).map(k=>[k,payload.view[k]]));
 payload.photos=[];
 for(const photo of r.photos||[])payload.photos.push(await cleanPhoto(photo));
 const ctrl=new AbortController(),id=setTimeout(()=>ctrl.abort(),30000);
 try{
   const res=await fetch(window.KAI.apiOrigin + '/api/feedback/submit',{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json','X-Jiashen':'feedback-v1'},body:JSON.stringify(payload),signal:ctrl.signal});
   if(!res.ok)throw Object.assign(new Error('feedback'),{status:res.status});
   const data=await res.json();if(data.ok!==true||data.ref!==r.ref)throw Error('receipt');
   return data.ref;
 }finally{clearTimeout(id)}
}
const deliveryError=e=>T(e?.status===429?'busySend':e?.status===413||e?.status===507?'largeSend':'warnSend');
const receiptKey=r=>(recordKeys.get(r)||prefix)+'receipt-'+r.time;
function ticket(r){
 if(r.received)return r.received;
 try{const id=localStorage.getItem(receiptKey(r));if(/^[0-9a-f]{32}$/.test(id))return id}catch{}
 return '';
}
function markDelivery(r,block){
 const ref=ticket(r),note=el('div','fk-delivery');
 const line=el('span','',ref?T('numSend')+'  '+ref.slice(0,10).toUpperCase():T('offlineSend'));note.append(line);
 if(!ref){
  const resend=button('',T('save'),async()=>{
    const s=current;if(!s||s.saving||!confirm(T('legacySend')))return;
    if(!r.ref){try{r.ref=localStorage.getItem(receiptKey(r)+'-id')||uid();localStorage.setItem(receiptKey(r)+'-id',r.ref)}catch{r.ref=uid()}}
    s.saving=true;resend.disabled=true;line.textContent=T('saving');
    try{
      r.received=await deliver(r);try{localStorage.setItem(receiptKey(r),r.received)}catch{}
      line.textContent=T('numSend')+'  '+r.received.slice(0,10).toUpperCase();resend.remove();
    }catch(e){line.textContent=deliveryError(e)}finally{s.saving=false;resend.disabled=false;reflow()}
  });note.append(resend)
 }
 block.append(note);
}
// 图片和文字一起写入同一条 IndexedDB 记录。老的纯文字反馈仍可回看。
function imageStore(record,key=prefix){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open(key+'images',1);
    request.onerror=request.onblocked=()=>reject(new Error('open'));
    request.onupgradeneeded=()=>request.result.createObjectStore('feedback',{autoIncrement:true});
    request.onsuccess=()=>{
      const db=request.result;
      try{
        const tx=db.transaction('feedback',record?'readwrite':'readonly'), store=tx.objectStore('feedback');
        const op=record?store.add(record):store.getAll();
        tx.oncomplete=()=>resolve(record?true:op.result);
        tx.onabort=()=>reject(tx.error);
      }catch(e){reject(e);}
      finally{db.close();}
    };
  });
}
async function retain(record) {
  try {
    if(record.photos?.length) return await imageStore(record);
    const id = prefix+Date.now()+'-'+Math.random().toString(36).slice(2,9);
    localStorage.setItem(id,JSON.stringify(record));
    return true;
  } catch { return false; }
}
async function letters() {
  const list=[];
  function add(r,key){
    if(r?.v!==1 || typeof r.message!=='string' || !(r.scene?sceneKinds:kinds).includes(r.kind) || (!r.view && r.general!==true))return;
    if(!r.general){r.view=H.clean(r.view);if(!r.view.d)return;}
    r.photos=Array.isArray(r.photos)?r.photos.filter(p=>p instanceof Blob && /^image\/(png|webp|jpeg)$/.test(p.type)).slice(0,3):[];
    recordKeys.set(r,key);list.push(r);
  }
  try {
    for (let i=0;i<localStorage.length;i++) {
      const k=localStorage.key(i); const key=[prefix,legacyPrefix].find(p=>k?.startsWith(p));if (!key) continue;
      try {add(JSON.parse(localStorage.getItem(k)),key);} catch { /* 跳过不完整的一条 */ }
    }
  } catch { /* 存储被关闭 */ }
  for(const key of [prefix,legacyPrefix])try{for(const r of await imageStore(null,key))add(r,key);}catch{ /* 仍可回看文字 */ }
  return list.sort((a,b)=>b.time-a.time);
}
const round = v=>Number(v.toFixed(4));
function degrees(point) {
  const [x,y]=point;
  return Math.abs(y).toFixed(3)+'°'+(y<0?'S':'N')+'  '+Math.abs(x).toFixed(3)+'°'+(x<0?'W':'E');
}
function locationName(pt) {
  let d=Infinity, name='';
  const [lon,lat]=pt;
  for (const c of M.world.cities) {
    if(!c.name || c.name==='·' || !Number.isFinite(c.lat) || !Number.isFinite(c.lon)) continue;
    const dist=Math.hypot(((c.lon-lon+540)%360-180)*Math.cos(lat*Math.PI/180),c.lat-lat);
    if (dist < d) {d=dist;name=M.tr(c.label || c.name);}
  }
  if(!name || d>.75) return degrees(pt);
  if(d<.035) return name;
  return lang()===1?T('near')+name:name+T('near');
}
function getContext(withCard) {
  const c=withCard && H.card(), view=H.view(!!c);
  if(!c) {delete view.c;delete view.a;}
  const layer=M.tr(M.mode.list().find(q=>q.id===view.l)?.t || '');
  const e=view.c?.startsWith('e:') && M.world.deeds.find(d=>d.key===view.c.slice(2));
  // 如在 1644 年的地图上打开 1626 年的战役，题头照录战役本身的年代，回看仍到 1644 年。
  const month=H.date(view.d);
  const kind=view.c?.split(':')[0], g=c && M.ka.cur.g;
  const when=e?.g || (kind==='t' ? window.STORIES?.find(t=>t.id===view.c.slice(2))?.g : ['b','v'].includes(kind) && typeof g==='string' && g);
  const day=when ? M.tr(when) : month;
  const mapTime=day!==month && !(e && Math.abs(e.d-view.d)<.003) ? month : '';
  const place=e?.p ? M.tr(e.p.split('　')[0]) : '';
  const title=c ? H.trim(c.t,100) : '';
  // 直接借用卡片已排好的正文，显示原来的语言。展开供核对，收件中不重复存。
  const excerpt=c ? (M.ka.cur.body || []).filter(p=>p?.tagName==='P' && p.classList.contains('t')).map(p=>p.textContent.trim()).filter(Boolean).join('\n') : '';
  const context=[...new Set([place,title || layer].filter(Boolean))].join('　');
  // 平移或缩放有惯性，关窗后坐标还会变化。地图草稿按日期和图层保留，精确位置另存于 view 和 point。
  const key=JSON.stringify([view.c || 'map',H.date(view.d),view.l]);
  return {key,view,layer,day,mapTime,context,excerpt,withCard:!!c};
}


/* 反馈展开时，卡片还留在原处。合上便能从原文接着读。 */
const dlg=el('dialog'); dlg.id='fk'; dlg.dataset.raw='';
const pane=el('section','tan fk-pane'), line=el('div','fk-lead'), hint=el('div','fk-pick');
pane.id='fk-panel';
dlg.append(line,pane,hint); body.append(dlg);
// 跟原有面板一样，让地名排布给展开的卡片留位。
M.ban.fix.push(pane.id);
function updateLabels() { M.huds(); M.dirty(); }
pane.addEventListener('transitionend',e=>{if(e.target===pane && e.propertyName==='opacity') updateLabels();});
const resizer=new ResizeObserver(()=>reflow());
resizer.observe(pane);
let redraw=0;
const reflow=()=>{
  if (!current || redraw) return;
  redraw=requestAnimationFrame(()=>{redraw=0;arrange();});
};
window.addEventListener('resize',reflow);
window.visualViewport?.addEventListener('resize',reflow);
window.visualViewport?.addEventListener('scroll',reflow);
window.addEventListener('atlas-map-space',reflow);
function start(data) {
  const parent=document.querySelector('dialog:modal');
  if (current || dlg.open || (parent && !(data.viaNotice && parent.id==='jt'))) return false;
  current={...data,diagnostics:metricsForFeedback(), prior:document.activeElement, playing:M.playing};
  if(M.playing) M.play(false);
  if(data.withCard && M.ka.cur?.auto) {current.auto=M.ka.cur; current.auto.auto=false;}
  let last='';
  current.off=H.onDraw(()=>{
    if(current?.movedMap && !current.withCard && !current.general && current.target?.isConnected){
      const day=H.date(M.nowDate()),label=M.tr(M.mode.list().find(q=>q.id===M.mode.id)?.t || '');
      if(current.day!==day || label!==current.context){current.day=day;current.context=label;setTarget();}
    }
    const stamp=[M.VW,M.VH,Math.round(M.ka.p?.[0]||0),Math.round(M.ka.p?.[1]||0),M.ka.sd,Math.round(M.oy),Math.round(M.ox),Math.round(M.cam.y*M.scale())].join(',');
    if(last!==stamp){last=stamp;reflow();}
  });
  $('menu').hidden=true; $('more').setAttribute('aria-expanded','false');
  body.classList.toggle('fk-cover',!!data.general);
  body.classList.add('fk-on');
  if(!data.viaNotice && M.ding?.mapReady?.()) M.ding.only?.('fk');
  current.initial=M.ka.cur;body.classList.toggle('fk-source',!!current.initial);
  dlg.className='';
  line.replaceChildren();
  return true;
}
function open(withCard=false,notice='') {
  if(current) return;
  // 在书封还没有选定时间地点，不附上初始化时的年份和坐标。
  const general=!!(notice && window.BOOK?.on);
  const c=general ? {key:'cover',view:null,day:'',mapTime:'',layer:'',context:notice,withCard:false} : getContext(withCard);
  c.viaNotice=!!notice;
  c.general=general;
  const draft=drafts.get(c.key);
  if(!start({...c,kind:draft?.kind || 'hist',message:draft?.message || '',source:draft?.source || '',point:draft?.point || null,photos:draft?.photos || []})) return;
  compose();
}
function remember(s) {
  if(s.key && !s.sent) {
    if (s.message.trim() || s.source.trim() || s.point || s.photos.length) drafts.set(s.key,{kind:s.kind,message:s.message,source:s.source,point:s.point,photos:s.photos});
    else drafts.delete(s.key);
    if(drafts.size>24) drafts.delete(drafts.keys().next().value);
  }
}
function finish(resume=true) {
  const s=current; if(!s) return;
  if(s.saving)return;
  s.editing?.();freePhotos(s);
  // 从菜单填写时，若已变换日期或图层，更新草稿位置。史事卡的草稿仍跟随原卡。
  if(s.key && s.movedMap && !s.sent && !s.withCard && !s.general){
    const key=getContext(false).key;
    if(key!==s.key && !drafts.has(key)){drafts.delete(s.key);s.key=key;}
  }
  remember(s); s.off(); resetPosition(s); if(s.auto) s.auto.auto=true; current=null;
  body.classList.remove('fk-on','fk-cover','fk-source'); dlg.className='';
  if(dlg.open) dlg.close();
  updateLabels();
  pane.replaceChildren(); line.replaceChildren(); hint.replaceChildren();
  if(s.scene){if(M.view?.frame_===s.walkWin){s.walkWin.SHI?.hush(false);s.walkWin.focus();}return;}
  if(resume && !s.movedMap) {
    const a=s.prior;
    focused(a?.isConnected && a.offsetWidth && a!==body ? a : s.withCard ? document.querySelector('#ka:not([hidden]) .fk-entry,#juan:not([hidden]) .fk-entry') || $('more') : $('more'));
    if(s.playing) M.play(true);
  }
}
dlg.addEventListener('close',()=>{if(!dlg.open && current) finish(false);});
// 面板只接管内部操作。第一次操作底图时，固定住正在填写的窗口。
function touchMap(e){
  const s=current;
  if(!s||!dlg.open||dlg.matches(':modal')||s.picking||s.editing||s.moving||!s.followPanel)return;
  if(!e.target.closest?.('#dy,#marks,#stream,#bar,#modebar,#now,#nav,#ka,#juan'))return;
  if(!s.pos)s.followPanel();
  s.shift=0;s.movedMap=true;
}
for(const type of ['pointerdown','wheel'])stage.addEventListener(type,touchMap,{capture:true,passive:true});
H.onCard(()=>{if(current)reflow();});
document.addEventListener('keydown',e=>{
  if(current && dlg.open && !dlg.matches(':modal') && !dlg.contains(e.target) && !document.querySelector('dialog:modal') && e.key==='Escape'){
    e.preventDefault();e.stopImmediatePropagation();dismiss();
  }
},true);
function dismiss(){if(current?.editing)current.editing();else if(current?.picking)pick(false);else finish();}
dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
dlg.addEventListener('keydown',e=>{
  e.stopPropagation();
  if (e.isComposing || !current) return;
  if (e.key==='Escape') { e.preventDefault(); dismiss(); return; }
  if (current.picking && ['ArrowLeft','ArrowUp','ArrowRight','ArrowDown','Enter'].includes(e.key) && e.target===dlg) {
    e.preventDefault();
    if(e.key==='Enter') choose(...current.cursor);
    else {
      const [dx,dy]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],p=current.cursor, k=e.shiftKey?20:3;
      p[0]=M.clamp(p[0]+dx*k,10,innerWidth-10);
      p[1]=M.clamp(p[1]+dy*k,10,innerHeight-10);
      draw(p,null,7);
    }
  }
});
dlg.addEventListener('click',e=>{
  if (!current || current.editing || e.target!==dlg) return;
  if (current.picking) choose(e.clientX,e.clientY); else if(dlg.matches(":modal"))finish();
});
// 按住题头可以避开要看的地名。手动位置只跟随本次填写，重新打开时按地图自动安排。
function moveTitle(row) {
  const s=current;
  const reset=tool(button('fk-home','',home),T('reset')), fold=button('fk-fold','',()=>collapse(!s.tucked));
  reset.append(vector('M2 6a6.1 6.1 0 1 1 0 4.8M2 2v4h4'));
  const grip=el('span','fk-grip');grip.setAttribute('aria-hidden','true');
  reset.hidden=!s.pos; row.title=T('drag');
  row.insertBefore(grip,row.lastElementChild);row.insertBefore(reset,row.lastElementChild);row.insertBefore(fold,row.lastElementChild);
  function home(){s.pos=null;s.cardHome=null;reset.hidden=true;arrange();}
  function collapse(on){
    s.tucked=on;pane.classList.toggle('fk-tucked',on);pane.scrollTop=0;
    tool(fold,T(on?'untuck':'tuck'));fold.setAttribute('aria-expanded',String(!on));
    fold.replaceChildren(vector(on?'M2 6l6 6 6-6':'M2.5 8h11'));arrange();
  }
  function offset(x,y){
    s.pos={x,y};reset.hidden=false;
    const h=pane.offsetHeight,w=pane.offsetWidth, v=window.visualViewport;
    const area=dlg.matches(':modal')?null:M.mapSpace;
    const y0=area?.top??(v?.offsetTop||0),room=area?.bottom??Math.min(innerHeight,(v?.height||innerHeight)+y0);
    const a=Math.round(M.clamp(x,0,Math.max(0,innerWidth-w))), b=Math.round(M.clamp(y,y0,Math.max(y0,room-h)));
    pane.style.left=a+'px';pane.style.top=b+'px';s.pos={x:a,y:b};
    line.replaceChildren();
  }
  s.tucked=false;tool(fold,T('tuck'));fold.setAttribute('aria-expanded','true');fold.append(vector('M2.5 8h11'));
  let drag=null;
  s.followPanel=()=>{s.pos={x:pane.offsetLeft,y:pane.offsetTop};reset.hidden=false;};
  row.ondblclick=e=>{if(!e.target.closest('button'))home();};
  row.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||e.target.closest('button')||s.saving)return;
    e.preventDefault();row.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:pane.offsetLeft,top:pane.offsetTop};
  };
  row.onpointermove=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if(!s.moving && Math.abs(dx)+Math.abs(dy)<4)return;
    s.moving=true;row.classList.add('fk-moving');
    offset(drag.left+dx,drag.top+dy);
  };
  row.onlostpointercapture=row.onpointerup=row.onpointercancel=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    drag=null;row.classList.remove('fk-moving');s.moving=false;arrange();
  };
  // 收起按钮获得焦点后，方向键也可移位。
  fold.onkeydown=e=>{
    const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
    if(!dir)return;
    e.preventDefault();offset(pane.offsetLeft+dir[0]*24,pane.offsetTop+dir[1]*24);arrange();
  };
}

// 取已经画在本页的底图和标注层。只在按下取图按钮后访问画布，不请求桌面录制权限。
function fitPhoto(w,h){
  const ratio=Math.min(1,2880/Math.max(w,h),Math.sqrt(5200000/(w*h)));
  const c=el('canvas');c.width=Math.max(1,Math.round(w*ratio));c.height=Math.max(1,Math.round(h*ratio));
  return c;
}
async function snapshot(s){
  dlg.classList.add('fk-exposing');updateLabels();
  try{
    await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
    if(s!==current)return;
    const mp=$('mp'), dy=$('dy');
    if(!mp.width||!dy.height)throw Error();
    // 和分享此刻复用同一高清绘制函数，取当前镜头。被弹窗压住的地名也按完整亮度绘制。
    const w=M.VW,h=M.VH,scale=Math.min(2,2880/Math.max(w,h),Math.sqrt(5200000/(w*h)));
    let c;
    try{
      c=H.shot({w:Math.round(w*scale),h:Math.round(h*scale),em:Math.min(w,h),mid:[M.ox/w,M.oy/h],view:H.view()});
    }catch{
      c=fitPhoto(Math.max(mp.width,dy.width),Math.max(mp.height,dy.height));
      const bg=c.getContext('2d');bg.fillStyle='#0a1120';bg.fillRect(0,0,c.width,c.height);
      for(const layer of [mp,dy])bg.drawImage(layer,0,0,c.width,c.height);
    }
    if(s.point){
      const r=c.width/w,p=c.at?c.at(...s.point):H.xy(...s.point).map(v=>v*r);
      const g=c.getContext('2d');
      g.save();g.translate(p[0],p[1]);g.scale(r,r);
      g.beginPath();g.arc(0,0,8,0,2*Math.PI);g.strokeStyle='#101828';g.lineWidth=5;g.stroke();
      g.strokeStyle='#ffda81';g.lineWidth=2;g.stroke();g.fillStyle='#ffda81';
      g.beginPath();g.arc(0,0,2.8,0,2*Math.PI);g.fill();g.restore();
    }
    return c;
  }finally{dlg.classList.remove('fk-exposing');updateLabels();}
}
async function photoFile(file){
  if(!file || !/^image\/(png|jpeg|webp)$/.test(file.type) || file.size>20*1024*1024)throw Error();
  const img=el('img'),url=URL.createObjectURL(file);
  try{
    img.src=url;await img.decode();
    const w=img.naturalWidth,h=img.naturalHeight;
    if(!w||!h||w*h>52000000)throw Error();
    const c=fitPhoto(w,h), g=c.getContext('2d');
    g.imageSmoothingQuality='high';g.drawImage(img,0,0,c.width,c.height);return c;
  }finally{URL.revokeObjectURL(url);}
}
const photoURL=(s,file)=>{
  const url=URL.createObjectURL(file);
  (s.urls||(s.urls=[])).push(url);
  return url;
};
function freePhotos(s){for(const url of s.urls||[])URL.revokeObjectURL(url);s.urls=[];}
function photosRow(s,box,list,edit=false){
  box.replaceChildren();freePhotos(s);
  for(const [i,f] of list.entries()){
    const wrap=el('div','fk-thumb');
    const b=tool(button('fk-see','',()=>openEditor(s,b,f,edit?i:-2)),T('preview')+' '+(i+1));
    b.dataset.seq=i+1;const im=el('img');im.src=photoURL(s,f);im.alt='';im.draggable=false;b.append(im);wrap.append(b);
    if(edit){
      const x=tool(button('fk-remove','',()=>{list.splice(i,1);s.refreshImages();focused(s.add);}),T('remove')+' '+(i+1));
      x.append(cross());wrap.append(x);
    }
    if (!edit) {
      const a=el('a','ux-photo',T('exportPhoto'));
      a.setAttribute('aria-label',T('exportPhoto')+' '+(i+1));
      a.href=im.src;a.download='jiashen-'+(i+1)+'.'+(f.type.split('/')[1]||'png');
      wrap.append(a);
    }
    box.append(wrap);
  }
  box.hidden=!list.length;
}
function filesBar(s) {
  const bar=el('div','fk-attachments'), row=el('div','fk-tools'), box=el('div','fk-thumbs'), input=el('input');
  input.type='file';input.accept='image/jpeg,image/png,image/webp';input.hidden=true;
  const map=button('fk-camera','',()=>openEditor(s,map));
  map.append(vector('M1.3 5H4.4L6 2.7H10L11.6 5H14.7V13.7H1.3Z M10.8 9.3a2.8 2.8 0 1 1-5.6 0a2.8 2.8 0 1 1 5.6 0'),el('span','',T('capture')));
  const add=button('fk-add','',()=>input.click());
  add.append(vector('M5 8.3L10.7 2.6A2.35 2.35 0 0 1 14 5.9L6.5 13.4A3.45 3.45 0 0 1 1.65 8.5L8.4 1.75M4.35 9.2a1.35 1.35 0 0 0 1.9 1.9l5.2-5.2'),el('span','',T('addFile')));
  add.title=T('attachTip');s.add=add;
  input.onchange=()=>{const file=input.files?.[0];input.value='';if(file)openEditor(s,add,file);};
  const count=el('span','fk-count'), info=el('small','fk-paste',T('pasteTip'));
  if(!s.general||s.scene)row.append(map);if(s.scene)map.lastElementChild.textContent=T('snapView');
  row.append(add,input,info,count);bar.append(row,box);
  s.refreshImages=()=>{
    photosRow(s,box,s.photos,true);
    const n=s.photos.length;
    count.textContent=n+' / 3';count.hidden=!n;info.hidden=!!n;
    map.disabled=add.disabled=n>=3;count.title=T('full');
    s.status();reflow();
  };
  return bar;
}
function importing(s){return s && !s.editing && !s.saving && !s.picking && !s.tucked && s.m?.isConnected;}
dlg.addEventListener('paste',e=>{
  const s=current, file=e.clipboardData?.files?.[0];
  if(!importing(s)||!file)return;
  e.preventDefault();openEditor(s,s.add,file);
});
dlg.addEventListener('dragover',e=>{if(e.dataTransfer?.types.includes('Files'))e.preventDefault();});
dlg.addEventListener('drop',e=>{
  const s=current,file=e.dataTransfer?.files?.[0];
  if(!file)return;
  e.preventDefault();if(importing(s))openEditor(s,s.add,file);
});
const toPNG=c=>new Promise((ok,bad)=>c.toBlob(blob=>blob?ok(blob):bad(Error()),'image/png'));
async function openEditor(s,origin,file=null,index=-1) {
  if(s!==current||s.saving||s.editing||s.picking)return;
  const readonly=index===-2, fresh=index===-1;
  if(fresh && s.photos.length>=3){s.warn(T('full'));return;}
  const err=()=>{const msg=T(file?'invalid':'missing');if(s.m?.isConnected)s.warn(msg);else origin.title=msg;};
  let source,stopped=false;
  const sheet=el('section','fk-editor'), bar=el('div','fk-edit-top'), caption=el('span','fk-edit-tip',T('busy'));
  const holder=el('div','fk-canvas'), c=el('canvas'), foot=el('div','fk-edit-tools'), g=c.getContext('2d');
  const wasInert=stage.inert;
  const stop=()=>{
    if(stopped)return;
    stage.inert=wasInert;
    stopped=true; sheet.remove();s.editing=null;
    dlg.classList.remove('fk-editing','fk-exposing');pane.inert=false;
    dlg.setAttribute('aria-labelledby','fk-title');updateLabels();arrange();focused(origin.isConnected?origin:s.add);
  };
  s.editing=stop;stage.inert=true;
  const close=button('fk-edit-close',T(readonly?'backEdit':'cancel'),stop);
  const title=el('b','',T(readonly?'preview':'edit'));title.id='fk-photo-title';
  sheet.setAttribute('role','group');bar.append(title,caption,close);
  c.setAttribute('aria-label',T('preview'));holder.append(c);
  sheet.append(bar,holder,foot);dlg.append(sheet);pane.inert=true;dlg.setAttribute('aria-labelledby',title.id);
  dlg.classList.add('fk-editing');focused(close);
  try{source=file?await photoFile(file):s.scene?await photoFile(await captureWalk(s.walkWin)):await snapshot(s);}
  catch{if(!stopped){stop();err();}return;}
  if(stopped||!source||current!==s)return;
  const stack=[],start={x:0,y:0,w:source.width,h:source.height};
  let mode='circle', gesture=null, writing=false;
  const rect=()=>stack.findLast(a=>a.type==='crop')||start;
  const tools=[];
  const undo=tool(button('fk-edit-undo','',()=>{if(!gesture){stack.pop();paint();}}),T('undo'));
  undo.append(vector('M1.5 6L5.8 1.7M1.5 6L5.8 10.3M2 6h7.2A4.6 4.6 0 0 1 14 10.6V14'),el('span','',T('undo')));
  const use=button('fk-edit-yes',T(readonly?'download':'use'),async()=>{
    if(writing||gesture||stopped)return;
    if(readonly){
      const a=el('a');a.href=origin.querySelector('img').src;a.download='两度甲申-反馈-'+(origin.dataset.seq||1)+'.png';a.click();return;
    }
    writing=true;use.disabled=true;
    try{
      const blob=await toPNG(c);if(stopped||current!==s)return;
      if(fresh)s.photos.push(blob);else s.photos[index]=blob;
      s.refreshImages();stop();
    }catch{caption.textContent=T('again');use.disabled=false;writing=false;}
  });
  function modeTo(key){
    gesture=null;mode=key;c.className='fk-mode-'+key;caption.textContent=T(key==='crop'?'cropHelp':key==='circle'?'circleHelp':'penHelp');
    for(const b of tools)b.setAttribute('aria-pressed',String(b.dataset.mode===key));
    paint();
  }
  if(!readonly){
    for(const [key,icon] of [['circle',vector('M14.75 8A6.75 5.5 0 1 1 1.25 8a6.75 5.5 0 1 1 13.5 0')],['freehand',pen()],['crop',vector('M4 1v11h11M1 4h11v11')]]){
      const b=button('fk-edit-mode','',()=>modeTo(key));b.append(icon,el('span','',T(key)));b.dataset.mode=key;tools.push(b);
    }
    foot.append(...tools,undo);
  }
  foot.append(use);
  function outline(a){
    const [x,y]=a.p[0], [u,v]=a.p[a.p.length-1];
    g.beginPath();
    if(a.type==='circle'){
      const tiny=Math.hypot(x-u,y-v)<a.wd*2;
      g.ellipse((x+u)/2,(y+v)/2,tiny?a.wd*7:Math.max(a.wd,Math.abs(x-u)/2),tiny?a.wd*7:Math.max(a.wd,Math.abs(y-v)/2),0,0,Math.PI*2);
    }else{
      g.moveTo(x,y);for(const p of a.p)g.lineTo(...p);
      if(a.p.length===1)g.lineTo(x+.2,y);
    }
    g.lineCap=g.lineJoin='round';g.strokeStyle='rgba(255,244,210,.97)';g.lineWidth=a.wd*1.67;g.stroke();
    g.strokeStyle='#d93520';g.lineWidth=a.wd;g.stroke();
  }
  function box(a){
    const [x,y]=a.p[0], [u,v]=a.p[a.p.length-1];
    return {type:'crop',x:Math.min(x,u),y:Math.min(y,v),w:Math.abs(x-u),h:Math.abs(y-v)};
  }
  function paint(){
    const r=rect();
    if(c.width!==r.w||c.height!==r.h){c.width=r.w;c.height=r.h;}
    g.clearRect(0,0,c.width,c.height);g.save();g.translate(-r.x,-r.y);g.drawImage(source,0,0);
    for(const a of stack)if(a.type!=='crop')outline(a);
    if(gesture){
      if(mode==='crop'){
        const t=box(gesture);g.beginPath();g.rect(r.x,r.y,r.w,r.h);g.rect(t.x,t.y,t.w,t.h);
        g.fillStyle='rgba(2,8,17,.55)';g.fill('evenodd');
        g.strokeStyle='#ffdd8b';g.lineWidth=gesture.wd*.7;g.strokeRect(t.x,t.y,t.w,t.h);
      }else outline(gesture);
    }
    g.restore();undo.disabled=!stack.length;
  }
  if(readonly){caption.textContent=source.width+' × '+source.height;paint();return;}
  modeTo(mode);
  const coord=e=>{
    const b=c.getBoundingClientRect(),r=rect();
    return [r.x+Math.round(r.w*M.clamp((e.clientX-b.left)/b.width,0,1)),r.y+Math.round(r.h*M.clamp((e.clientY-b.top)/b.height,0,1))];
  };
  c.onpointerdown=e=>{
    if(writing||!e.isPrimary||e.button!==0||gesture)return;
    e.preventDefault();c.setPointerCapture(e.pointerId);
    gesture={type:mode,p:[coord(e)],wd:Math.max(1.4,3*c.width/c.getBoundingClientRect().width),id:e.pointerId};
  };
  let raf=0;
  c.onpointermove=e=>{
    if(!gesture||e.pointerId!==gesture.id)return;
    if(mode==='freehand')gesture.p.push(coord(e));else gesture.p[1]=coord(e);
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(!stopped)paint();});
  };
  c.onpointercancel=c.onlostpointercapture=e=>{if(gesture?.id===e.pointerId){gesture=null;paint();}};
  c.onpointerup=e=>{
    if(!gesture||gesture.id!==e.pointerId)return;
    const a=gesture;gesture=null;a.p.push(coord(e));
    if(a.type==='crop'){const b=box(a);if(b.w>10 && b.h>10)stack.push(b);}
    else stack.push(a);
    paint();
  };
  sheet.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo.click();}};
}

function top(title) {
  const row=el('div','fk-head'), h=el('h2','',title), x=tool(button('fk-x','',()=>finish()),T('close'));
  h.id='fk-title'; M.icon(h,'k_wen',1); x.append(cross());
  row.append(h,x);moveTitle(row);dlg.setAttribute('aria-labelledby',h.id);
  return row;
}
function show(s) {
  if(!dlg.open) {
    if(current.general || !M.ding?.mapReady?.())dlg.showModal();
    else dlg.show();
  }
  arrange();
  focused(s);
  requestAnimationFrame(()=>{if(current){arrange();pane.classList.add('fk-in');}});
}
function compose() {
  const s=current;
  const head=top(T(s.scene?'report':'title')), target=el('div','fk-target'), choices=el('div','fk-choices'), m=el('textarea','fk-message'), ref=el('label','fk-src'), src=el('input'), note=el('span','fk-note'), footer=el('div','fk-foot'), save=button('fk-yes',T('save'),submit);
  choices.setAttribute('role','group');choices.setAttribute('aria-label',T('kind'));
  for(const k of s.scene?sceneKinds:kinds) {
    const b=button('',T(k),()=>{s.kind=k; refresh();});
    if(s.scene&&!lang()){b.title=T(k);b.setAttribute('aria-label',T(k));b.textContent=M.han(({prop:'画面与物件',move:'操作',soundIssue:'声音',hist:'史实',idea:'建议'})[k]);}b.dataset.what=k;choices.append(b);
  }
  m.rows=5;m.maxLength=1600;m.value=s.message; m.dir='auto';
  m.oninput=()=>{s.message=m.value;status();reflow();};
  src.value=s.source;src.maxLength=400;src.placeholder=T('sourceHint');src.dir='auto';
  src.oninput=()=>{s.source=src.value;};
  ref.append(el('span','',T('source')),src);
  note.setAttribute('role','status');
  save.append(vector('M5 2.5L10.5 8 5 13.5'));
  const meter=el('span','fk-meter');meter.setAttribute('aria-hidden','true');
  footer.append(note,meter,save);
  const status=()=>{
    const left=m.maxLength-m.value.length;
    meter.textContent=m.value.length+' / '+m.maxLength;
    meter.hidden=!m.value.length;
    meter.classList.toggle('fk-near',left<100);
    note.textContent=T('only');
    note.classList.remove('fk-warn');m.removeAttribute('aria-invalid');
  };
  function refresh() {
    for (const b of choices.children) b.setAttribute('aria-pressed',String(b.dataset.what===s.kind));
    m.setAttribute('aria-label',T(s.kind+'Hint'));
    m.placeholder=T(s.kind+'Hint');
    ref.hidden=s.kind!=='hist';status(); reflow();
  }
  const warn=msg=>{note.textContent=msg;note.classList.add('fk-warn');};
  async function submit() {
    if(s.saving||s.editing)return;if(s.captureBusy){warn(T('snapWait'));return;}
    if(!s.message.trim()){
      note.textContent=T('empty');note.classList.add('fk-warn');m.setAttribute('aria-invalid','true');focused(m);return;
    }
    const context=s.movedMap && !s.withCard && !s.general ? getContext(false) : s;
    const r={v:1,time:Date.now(),general:s.general,view:context.view,layer:context.layer,day:context.day,mapTime:context.mapTime,context:context.context,point:s.point,
      label:s.point ? locationName(s.point) : '',kind:s.kind,lang:M.lang(),message:s.message.trim(),source:s.kind==='hist'?s.source.trim():''};
    if(s.scene){r.scene=s.scene;r.eye=s.pose}if(s.photos.length)r.photos=s.photos.slice();
    Object.assign(r,s.diagnostics);
    const attempt=JSON.stringify([r.kind,r.message,r.source,r.context,r.point,r.view,r.eye]);
    const reuse=s.attempt===attempt && (r.photos||[]).length===(s.prevPics||[]).length && (r.photos||[]).every((p,i)=>p===s.prevPics[i]);
    r.ref=reuse?s.prevRef:uid();s.prevRef=r.ref;s.attempt=attempt;s.prevPics=r.photos||[];
    s.saving=true;pane.inert=true;note.textContent=T('saving');
    try{
      r.received=await deliver(r);s.sent=true;s.retained=await retain(r);
    }catch(e){
      warn(deliveryError(e));save.firstChild.textContent=T('retrySend');
      s.saving=false;pane.inert=false;focused(save);reflow();return;
    }finally{s.saving=false;pane.inert=false}
    drafts.delete(s.key);
    receive([r],0,true);
  }
  Object.assign(s,{target,m,ref,choices,footer,status,warn});
  pane.className='tan fk-pane';
  const tips=el('div','ux-tip');
  let first=true;
  try{first=!sessionStorage.getItem('jiashen-fk-move')}catch{}
  s.tips=tips;const explain=()=>{tips.textContent=T('outbound');tips.hidden=false;};
  head.addEventListener('pointerdown',()=>{first=false;try{sessionStorage.setItem('jiashen-fk-move','1')}catch{}},{once:true});
  choices.addEventListener('click',explain);
  const fields=el('div','fk-fields');
  fields.append(target,choices,m,ref,filesBar(s),tips);
  pane.replaceChildren(head,fields,footer);
  explain();
  setTarget();refresh();s.refreshImages();
  show(head.querySelector('.fk-x'));
}
function setTarget() {
  const s=current, tag=el('div','fk-caption');
  if(s.day) tag.append(el('b','',s.day));
  const text=el('div','fk-quote',s.excerpt);text.id='fk-quote';text.tabIndex=0;text.hidden=!s.expanded;
  if (s.excerpt) {
    const trigger=button('fk-context','',()=>{
      s.expanded=!s.expanded; text.hidden=!s.expanded;
      markExpanded(); reflow();
    });
    const markExpanded=()=>{
      trigger.setAttribute('aria-expanded',String(!!s.expanded));
      trigger.title=T(s.expanded?'fold':'excerpt');
      trigger.setAttribute('aria-label',s.context+'　'+trigger.title);
    };
    trigger.append(el('span','',s.context));
    if(!lang()) trigger.append(el('span','fk-tag',M.han('原文')));
    trigger.append(vector('M2 5L8 11L14 5'));
    trigger.setAttribute('aria-controls',text.id); markExpanded();
    tag.append(trigger);
  } else tag.append(el('span','',s.context));
  const mark=button('fk-mark','',()=>pick(true));
  mark.append(aim(),el('span','',T(s.point?'remark':'mark')));s.mark=mark;
  if(s.point) {
    const spot=el('div','fk-spot'), name=el('span','',locationName(s.point));
    name.title=degrees(s.point);
    const undo=button('fk-undo',T('undo'),()=>{resetPosition(s);s.point=null;setTarget();arrange();focused(s.mark);});
    spot.append(name,mark,undo);s.target.replaceChildren(tag,spot);
  } else if(s.scene){
    const details=el('details','fk-viewpoint');details.append(el('summary','',T('detailsView')),el('div','',s.scene));
    details.ontoggle=()=>reflow();s.target.replaceChildren(tag,details);
  } else if(s.general) s.target.replaceChildren(tag);
  else s.target.replaceChildren(tag,mark);
  if(s.mapTime) {const mt=el('span','fk-mapdate',T('mapTime')+'　'+s.mapTime);s.target.append(mt);}
  if (s.excerpt) s.target.append(text);
}
function pick(on) {
  const s=current; s.picking=on;
  dlg.classList.toggle('fk-picking',on);
  hint.replaceChildren();
  if(on) {
    resetPosition(s);
    const title=el('span','',T('pick'));
    title.setAttribute('role','status');
    hint.append(title,button('',T('cancel'),()=>pick(false)));
    s.cursor=[innerWidth/2,(innerHeight-M.ban.Z.G)/2];
    line.replaceChildren();focused(dlg);updateLabels();
  } else {
    s.rect=null;setTarget();arrange();focused(s.mark);
  }
}
function choose(x,y) {
  const z=M.ban.Z, a=stage.getBoundingClientRect(), u=x-a.left,v=y-a.top;
  const q=(v>=0 && v<z.h-z.G-z.R && u>=0 && u<z.w) ? H.ll(u,v) : null;
  if(!q || !q.every(Number.isFinite) || Math.abs(q[1])>89) {hint.firstChild.textContent=T('outside');return;}
  current.point=q.map(round);pick(false);
}
function draw(point,box,r=6,ring=true) {
  if (!point) {line.replaceChildren();return;}
  const [x,y]=point;
  const sd=box && x>box[0]+box[2]/2 ? -1 : 1;
  const length=box ? Math.abs((sd>0?box[0]:box[0]+box[2])-x) : 0;
  const link=box && length < 108 ? M.ban.lead(point,r,box,sd) : '';
  const mark=ring ? '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="#09101e" stroke-opacity=".78" stroke-width="4"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="var(--jin)" stroke-width="1.5"/><circle cx="'+x+'" cy="'+y+'" r="2.4" fill="var(--jin)" stroke="#0a1120" stroke-width="1"/>' : '';
  line.innerHTML='<svg aria-hidden="true" width="100%" height="100%" fill="none">'+link+mark+'</svg>';
}
/* 窄屏的卡从下方展开，选到画面下半部时暂时把图往上让。
   和原卡共用平移函数，离开时抵消临时的偏移。记录仍使用点选前保存的镜头。 */
function resetPosition(s) {
  if (!s.shift) return;
  M.pan(0,-s.shift);s.shift=0;
}
function uncover(s,pt,y) {
  if (!pt || s.shift || y<95 || (pt[1]>=55 && pt[1]<=y-35)) return;
  s.shift=Math.round((y+40)*.5-pt[1]);
  M.pan(0,s.shift);
}
function arrange() {
  const s=current; if(!s || !dlg.open || s.picking || s.editing || s.moving) return;
  const same=!!s.initial && s.initial===M.ka.cur;
  body.classList.toggle('fk-source',same);
  const z=M.ban.Z, q=stage.getBoundingClientRect(), vv=window.visualViewport, small=z.sj || innerWidth<580, y0=vv?.offsetTop || 0;
  const bottom=Math.min(innerHeight,y0+(vv?.height||innerHeight)), keyboard=bottom<innerHeight-76 || y0>60 || (small && bottom-y0<430);
  const gap=small || keyboard ? 0 : z.M, band=keyboard ? 0 : s.general ? gap : small ? z.G+z.R : z.G+z.R+10;
  const area=dlg.matches(':modal')?null:M.mapSpace;
  const low=area?.bottom??(bottom-band),high=area?Math.max(area.top,y0+gap):y0+gap;
  const leave=small && !keyboard && !s.general && bottom>515 && (!area || area.height>500) ? Math.min(132,Math.max(54,Math.round((bottom-500)*.55))) : 0;
  const room=Math.max(area?1:128,low-high-leave);
  pane.style.maxHeight=room+'px';
  // 先为原文、出处和提交栏留出空间。长意见随输入增加横线，尽量不挤到地图底栏。
  if(s.m?.isConnected && !s.tucked){
    const m=s.m, pos=m.scrollTop, lh=parseFloat(getComputedStyle(m).lineHeight);
    const old=pane.scrollTop,within=m.parentElement.scrollTop;
    m.style.height=lh+'px';
    const fields=m.parentElement;
    const used=Math.max(pane.scrollHeight,pane.offsetHeight)-m.offsetHeight+Math.max(0,fields.scrollHeight-fields.clientHeight);
    const free=Math.max(2, Math.floor((room-used-2)/lh));
    const rows=Math.max(keyboard?2:small?4:5, Math.ceil((m.scrollHeight-1)/lh));
    const lines=Math.min(rows,free,small?6:8);
    m.style.height=lines*lh+'px';
    m.scrollTop=pos;
    pane.scrollTop=old;m.parentElement.scrollTop=within;
  }
  const w=pane.offsetWidth,h=pane.offsetHeight;
  let pt=null,rad=6,ring=true;
  if (s.point) pt=H.xy(...s.point);
  else if (same && s.withCard && M.ka.p) {pt=M.ka.p;rad=M.clamp(Number(pt[2])||11,7,34);ring=false;}
  else if(s.withCard && s.view.a) {pt=H.xy(...s.view.a);rad=12;ring=false;}
  if(pt) pt=[pt[0]+q.left,pt[1]+q.top];
  if(pt && !(pt[0]>=0 && pt[1]>0 && pt[0]<innerWidth && pt[1]<low)) pt=null;
  let x=innerWidth-gap-w,y=low-h;
  if (small && !keyboard && !s.pos && !s.tucked && (s.point || s.withCard)) uncover(s,pt,y);
  else if (!small && s.shift && !keyboard) resetPosition(s);
  if(s.general) {x=(innerWidth-w)/2;y=high+Math.max(0,(low-high-h)/2);}
  else if(small) x=0;
  else if(pt) {
    const dist=rad+Math.floor(32*z.u), right=pt[0]+dist+w<=innerWidth-gap,left=pt[0]-dist-w>=gap;
    const fromSide=same && s.withCard && !s.point ? M.ka.sd : 0;
    const side=right && (!left || (fromSide ? fromSide>0 : pt[0]<innerWidth*.58));
    const next=side?pt[0]+dist:pt[0]-dist-w;
    x=M.clamp(next,gap,innerWidth-w-gap);
    const originalBox=same && s.withCard && !s.point && M.ka.b;
    if(originalBox && !M.ka.flat && side===(M.ka.sd>0)) x=M.clamp((side ? originalBox[0] : originalBox[0]+originalBox[2]-w)+q.left,gap,innerWidth-w-gap);
    y=M.clamp(originalBox ? originalBox[1]+q.top : pt[1]-77,high,low-h);
    if(body.dataset.ui==='scroll' && s.withCard && pt[0]<innerWidth-gap-w-32) {x=innerWidth-gap-w;y=high;}
    if(!right && !left && y<pt[1] && y+h>pt[1]) {
      if(pt[1]+h+14<=low) y=pt[1]+14;
      else if(pt[1]-h-14>=high) y=pt[1]-h-14;
    }
  }
  if(s.pos){
    x=M.clamp(s.pos.x,0,Math.max(0,innerWidth-w));
    const ceiling=area?.top??y0, floor=area?.bottom??bottom;
    y=M.clamp(s.pos.y,ceiling,Math.max(ceiling,floor-h));
  }

  // 反馈框只在首次打开或视口改变时定位。地图移动时只需重画引线。
  if (!small && !s.pos && s.withCard && !s.point && !s.general && !s.tucked && !keyboard) {
    const key=[innerWidth,innerHeight,w,high,low].join();
    if (s.cardHome?.key !== key) s.cardHome={key,x,y};
    x=M.clamp(s.cardHome.x,gap,Math.max(gap,innerWidth-w-gap));
    y=M.clamp(s.cardHome.y,high,Math.max(high,low-h));
  } else if(small || s.point) s.cardHome=null;
  x=Math.round(x);y=Math.round(y);
  pane.style.left=x+'px';pane.style.top=y+'px';
  const rect=[x,y,w,h].join();
  if (s.rect!==rect){s.rect=rect;updateLabels();}
  draw(pt,small || !pt || (pt[0]>=x && pt[0]<=x+w) || pt[1]<y || pt[1]>y+h ? null : [x,y,w,h],rad,ring);
}


/* 同一条记录可从本地收件预览里重看，也可复制成不含设备信息的纯文本。 */
function pointText(r) {
  const geo=degrees(r.point);
  return T('coords')+'　'+(r.label && r.label!==geo ? r.label+'　':'')+geo;
}
function recallView(r) {
  const v=H.clean(r.view);
  if (Array.isArray(r.point) && r.point.length===2 && r.point.every(Number.isFinite) && v.p) {
    // 另选的位置放在镜头正中，免得竖屏丢掉视野两侧。原卡、原镜头仍保存在记录里。
    delete v.c; delete v.a; v.p=[...r.point,v.p[2]];
  }
  return H.clean(v);
}
async function asText(r) {
  if(r.general) return [(r.scene?T('report')+' '+r.day+'　':'')+T(r.kind)+'　'+r.context,r.message,r.scene?T('locationView')+' '+r.scene:'',r.source?T('source')+'　'+r.source:''].filter(Boolean).join('\n');
  if(location.hostname==='127.0.0.1')return [T(r.kind)+'　'+r.day+'　'+r.context,r.mapTime?T('mapTime')+'　'+r.mapTime:'',r.message,r.source?T('source')+'　'+r.source:'',r.point?pointText(r):''].filter(Boolean).join('\n');
  const url=await H.link('v',recallView(r));
  const from=r.point && r.view.c && await H.link('v',r.view);
  return [T(r.kind)+'　'+r.day+'　'+r.context, r.mapTime ? T('mapTime')+'　'+r.mapTime : '', r.message, r.source ? T('source')+'　'+r.source : '',
    r.point ? pointText(r) : '',T('link')+'　'+url,from ? T('cardLink')+'　'+from : ''].filter(Boolean).join('\n');
}
async function readInbox(s){
  const list=await letters();
  if(current===s)receive(list,0,false);
}
function inbox(){
  if(!start({}))return;
  readInbox(current);
}
function receive(list,i,after) {
  const s=current, r=list[i], content=el('div','fk-letter'), foot=el('div','fk-foot');
  if(!after) {resetPosition(s);s.point=null;s.withCard=false;}
  freePhotos(s);
  const head=top(after && s.sent ? T('saved') : T('receipt'));
  pane.className='tan fk-pane fk-read';
  pane.replaceChildren(head,content,foot);
  if (!r) {
    content.append(el('p','fk-muted',T('noMail')));
    foot.append(button('fk-yes',T('back'),()=>finish()));show(head.querySelector('.fk-x'));return;
  }
  const cap=el('div','fk-caption');
  if(r.day) cap.append(el('b','',r.day));
  cap.append(el('span','',r.context));
  const meta=el('div','fk-meta');
  meta.append(el('span','',T(r.kind)),el('small','',r.scene||r.layer===r.context ? '' : r.layer));
  const message=el('p','fk-body',r.message);message.dir='auto';
  content.append(cap,meta,message);if(r.scene)content.append(el('p','fk-viewpoint',T('locationView')+'　'+r.scene));
  if(r.photos?.length){
    const thumbs=el('div','fk-thumbs');photosRow(s,thumbs,r.photos);content.append(thumbs);
  }
  if(r.source) {
    const source=el('p','fk-ref');
    source.append(el('b','',T('source')),document.createTextNode(r.source));content.append(source);
  }
  if(r.mapTime) content.append(el('p','fk-ref',T('mapTime')+'　'+r.mapTime));
  if(r.point) content.append(el('p','fk-ref',pointText(r)));markDelivery(r,content);
  if(after) {
    const note=el('div','fk-after');
    note.append(el('span','',s.retained?T('savedNote'):T('noKeep')));
    if(s.retained)note.append(button('',T('receipt'),()=>readInbox(s)));
    content.append(note);
  } else if(list.length>1) {
    const nav=el('div','fk-pages'), prev=button('',T('prev'),()=>receive(list,i-1,false)), next=button('',T('next'),()=>receive(list,i+1,false));
    prev.disabled=i===0;next.disabled=i===list.length-1;
    nav.append(prev,el('span','',(i+1)+' / '+list.length),next);content.append(nav);
  }
  const copy=button('fk-copy',T('copy'),async()=>{
    const txt=await asText(r);
    if(await H.copy(txt)) {copy.textContent=T('copied');return;}
    copy.textContent=T('manual');
    let fallback=content.querySelector('textarea');
    if(!fallback){fallback=el('textarea','fk-message');fallback.readOnly=true;fallback.value=txt;content.append(fallback);}
    fallback.focus();fallback.select();
  });
  const leave=after || r.general || s.general;
  const act=button('fk-yes',T(s.scene?'walkBack':leave?(s.viaNotice?'toNotice':'back'):'replay'),async()=>{
    if(leave||s.scene){finish();return;}
    finish(false);
    if(s.viaNotice) M.bulletin.close();
    await H.go(recallView(r),{fast:true});
    if (r.point) showPoint(r.point);
  });
  act.append(vector('M5 2.5L10.5 8 5 13.5'));
  foot.append(copy);
  if(!after && !s.general && r.point && r.view?.c) foot.append(button('fk-original',T('cardLink'),()=>{finish(false);if(s.viaNotice)M.bulletin.close();H.go(r.view,{fast:true});}));
  foot.append(act);show(head.querySelector('.fk-x'));
}
if(window.__rollPin){
   const p=window.__rollPin;delete window.__rollPin;
   const endAt=performance.now()+25000;
   function pin(){if(performance.now()>endAt)return;if(!window.KAI?.all||window.BOOK?.on||!M.VW){requestAnimationFrame(pin);return}
     requestAnimationFrame(()=>showPoint(p))}
   requestAnimationFrame(pin)
 }
 function showPoint(pt) {
  const mark=el('div','fk-pin');mark.dataset.raw='';
  stage.append(mark);
  const update=()=>{const [x,y]=H.xy(...pt);mark.style.left=x+'px';mark.style.top=y+'px';};
  const remove=()=>{mark.remove();off();clearTimeout(timer);removeEventListener('pointerdown',remove,true);removeEventListener('keydown',remove,true);removeEventListener('wheel',remove,true);};
  const off=H.onDraw(update),timer=setTimeout(remove,8000);update();
  for(const e of ['pointerdown','keydown','wheel']) addEventListener(e,remove,{capture:true,passive:true});
}
/* 实景问题沿用反馈的图片编辑、草稿和本机记录。截图仅通过用户点击取得。 */
const sceneKinds=['prop','move','soundIssue','hist','idea'];
Object.assign(TXT,{
 hdQ:['原画','Original','オリジナル','원본'],normalQ:['均衡','Balanced','標準','균형'],liteQ:['流畅','Smooth','軽量','부드럽게'],
 beta:['Beta 测试版','Beta','ベータ版','베타 버전'],
 report:['实景反馈','Walk feedback','実景の報告','실경 의견'],
 issue:['反馈','Report','報告','의견'],
 prop:['画面与物件','Objects','描画・物','화면과 사물'],
 propHint:['哪里看起来不对？请写明物件和看到的问题。','What looks wrong? Does an object rotate with you or hang in the air?','向きや浮きなど、気になった箇所をお書きください。','떠 있거나 함께 도는 물건 등 어색한 부분을 알려 주세요.'],
 move:['行走与操作','Controls','移動・操作','이동과 조작'],
 moveHint:['从哪里走向哪里，做了什么操作，遇到了什么问题？','Where were you going and what happened?','どこで、何をしたときに起きましたか。','어디에서 어떤 조작을 하셨나요?'],
 soundIssue:['声音','Sound','音声','소리'],
 soundIssueHint:['哪种声音有问题？当时在走动、乘船，还是操作物件？','What sounded wrong and what were you doing?','どんな音で、いつ起きましたか。','무슨 소리에 문제가 있었나요?'],
 walkFree:['自由行走','Free walk','自由移動','자유 이동'],
 snapView:['截取实景','Capture view','実景を撮影','실경 캡처'],
 tipView:['点缩略图可以圈注、裁剪。保存后可复制文字、另存图片，在 B 站评论区留言。','Select the picture to mark or crop it. Save here, then copy the text and download the images to post on Bilibili.','画像を選ぶと印の追加や切り抜きができます。保存後、文章と画像を Bilibili のコメント欄に投稿できます。','사진을 눌러 표시하거나 잘라내세요. 저장한 뒤 글과 사진을 Bilibili 댓글에 남겨 주세요.'],
 walkBack:['返回实景','Back to walk','実景に戻る','실경으로'],
 snapWait:['正在截取实景…','Capturing the view…','撮影中…','캡처 중…'],
 snapFail:['未能取得实景截图，可重试或手动添加图片。','Retry the capture or add an image.','再撮影するか画像を追加してください。','다시 캡처하거나 이미지를 추가해 주세요.'],
 detailsView:['查看视角','View details','視点情報','시점 정보'],
 locationView:['视角','View','視点','시점'],
});
const walkButton=button('','',()=>reportWalk());
walkButton.id='vw-report';walkButton.dataset.raw='';
function mountWalk(){
 const vw=$('view'), opts=$('vw-opts');if(!vw||!opts)return;
 const phone=body.matches('.sj,.heng'), parent=phone?opts:vw;
 if(walkButton.parentNode!==parent){ if(phone)opts.insertBefore(walkButton,$('vw-snd'));else vw.append(walkButton); }
 const label=T('beta')+'　'+T('report')+' (F2)';if(walkButton.title===label)return;
 const beta=el('small','','Beta');beta.append(el('span','',T('beta').startsWith('Beta')?T('beta').slice(4):''));
 walkButton.replaceChildren(beta,el('b','',T('issue')));
 tool(walkButton,T('beta')+'　'+T('report')+' (F2)');walkButton.setAttribute('aria-keyshortcuts','F2');
}
new MutationObserver(mountWalk).observe(body,{attributes:true,attributeFilter:['class']});
new MutationObserver(mountWalk).observe(root,{attributes:true,attributeFilter:['lang']});
mountWalk();
const captureWalk=async w=>{
 let timer;
 try{
   const b=await Promise.race([w.SHI.photo(),new Promise((_,no)=>{timer=setTimeout(()=>no(Error()),3500)})]);
   if(!b?.size)throw Error();
   if(b.size<6400000)return b;
   const src=await createImageBitmap(b);
   try{const cv=fitPhoto(src.width,src.height);
     cv.getContext('2d').drawImage(src,0,0,cv.width,cv.height);
     return await new Promise((ok,no)=>cv.toBlob(blob=>blob?ok(blob):no(Error()),'image/webp',.95));
   }finally{src.close();}
 }finally{clearTimeout(timer);}
};
function reportWalk(){
 const w=M.view?.frame_,W=w?.SHI;if(current||!W||!M.view.ready||document.querySelector('dialog:modal'))return;
 const eye=W.eye, index=W.at, id=W.id, place=$('vw-place').textContent.trim(), version='v'+document.querySelector('meta[name="application-version"]').content;
 const here=index<0?T('walkFree'):($('vw-t').textContent.trim()||String(index+1));
 const xyz=[eye.x,eye.y,eye.z].map(v=>Number(v.toFixed(2))), deg=n=>Math.round(n*1800/Math.PI)/10;
 const tag=id+'#'+(index+1)+'  '+xyz.join(', ')+'  '+deg(eye.yaw)+'° / '+deg(eye.pit)+'°  '+innerWidth+'×'+innerHeight+'  '+T(['hdQ','normalQ','liteQ'][M.quality?.walk||0]);
 const key='scene:'+id+':'+index+':'+xyz.join()+':'+Math.round(deg(eye.yaw))+':'+Math.round(deg(eye.pit)),draft=drafts.get(key);
 if(!start({key,general:true,scene:tag,view:null,layer:version,day:version,mapTime:'',context:place+'　'+here,withCard:false,kind:draft?.kind||'prop',message:draft?.message||'',source:draft?.source||'',point:null,photos:draft?.photos||[]}))return;
 const s=current;s.pose={id,at:index,pose:[eye.x,eye.y,eye.z,eye.yaw,eye.pit].map(v=>+v.toFixed(5))};s.view=H.view(false);W.blur();W.unlock();W.hush(true);
 s.walkWin=w;s.prior=walkButton;
 const cv=(!draft&&captureWalk(w));dlg.classList.add('fk-scene');compose();
 if(!cv)return;
 s.captureBusy=true;s.tips.textContent=T('snapWait');
 cv.then(b=>{
   if(current!==s||s.sent||s.saving||!s.m?.isConnected)return;
   if(s.photos.length<3){s.photos.push(b);s.refreshImages();}
   s.tips.textContent=T('outbound');reflow();
 },()=>{if(current===s)s.tips.textContent=T('snapFail');}).finally(()=>{s.captureBusy=false});
}

M.fankui={open,inbox,walk:reportWalk,close:(resume=true)=>finish(resume),get on(){return !!current;},
  fromBulletin(title){
    if(!M.bulletin?.on)return;
    open(!window.BOOK?.on && !!M.ka.on, title);
  }
};


// 桌面直接用 jingxiu.js 的 .tan 取四角、布纹和阴影。手机沿用底部卡片。
const style=el('style');
style.textContent=`
#menu .g #fk-open{white-space:normal}
#stage :is(#ka footer,#jf) button.fk-entry{display:inline-flex;align-items:center;justify-content:flex-end;flex:0 0 auto;gap:6px;min-width:32px;margin-left:auto;color:var(--hui);font-size:13px;white-space:nowrap;cursor:pointer}
#stage :is(#ka footer,#jf) button.fk-entry:is(:hover,:focus-visible){color:var(--jin)}
#stage .fk-entry svg,#fk button>svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;flex:none}
#stage .fk-entry.fk-tiny span{display:none}
#stage :is(#ka footer,#jf).fk-tight{gap:7px;overflow-x:auto}
#stage .fk-tight .fk-entry{min-width:20px}
body.fk-on.fk-source #stage :is(#ka,#juan,#x-k,#zhou),body.fk-on #stage :is(#sign,#x-s,#hint){visibility:hidden!important;pointer-events:none}
body #fk[open]:not(:modal){pointer-events:none;z-index:34}
body #fk[open]:not(:modal) .fk-pane,body #fk[open]:not(:modal):is(.fk-picking,.fk-editing){pointer-events:auto}
body #fk[open]:not(:modal):is(.fk-editing,.fk-picking){z-index:92}
body.fk-on #stage:has(#menu:not([hidden]))~#fk[open]:not(:modal):is(.fk-editing,.fk-picking){visibility:visible!important}
body.fk-on #stage:has(#menu:not([hidden]))~#fk[open]:not(:modal):not(.fk-editing,.fk-picking){visibility:hidden}

#fk[open]{display:block;position:fixed;inset:0;margin:0;padding:0;overflow:hidden;width:100%;height:100%;max-width:none;max-height:none;background:none!important;box-shadow:none!important;outline:none!important;border:0!important;color:var(--ya);font:600 14px/1.6 var(--body);transition:none!important;animation:none!important;transform:none;overscroll-behavior:contain;text-align:left;letter-spacing:0}
#fk::backdrop{background:rgba(4,9,18,.09);backdrop-filter:none}
#fk :where(button,input,textarea){font:inherit;color:inherit;letter-spacing:inherit;padding:0;border:none;border-radius:0;margin:0;appearance:none;background:none;box-shadow:none;outline:none}
#fk :where(button){cursor:pointer;transition:color 160ms}
#fk button:hover{color:var(--jin)}
#fk button:focus-visible{outline:1px solid var(--jin);outline-offset:3px}
#fk button:disabled{opacity:.4;cursor:default}
#fk [hidden]{display:none!important}
#fk .fk-lead{position:absolute;inset:0;pointer-events:none}
#fk .fk-pane{position:absolute;display:block;width:min(clamp(448px,36vw,548px),calc(100vw - 40px));height:auto;min-height:0;inset:auto;margin:0;padding:19px 29px 14px;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--xi) transparent;opacity:0;transform:translateY(-5px);transition:opacity var(--dong),transform var(--dong);font:600 15px/1.65 var(--body);text-align:left;outline:0;background:var(--ka);color:var(--ya);max-width:none;overscroll-behavior:contain}
#fk .fk-pane.fk-in{opacity:1;transform:none}
#fk :is(.fk-head,.fk-choices,.fk-target,.fk-foot,.fk-spot,.fk-pages,.fk-after,.fk-meta){display:flex;align-items:center;justify-content:space-between;gap:12px}
#fk .fk-head{min-height:42px}
#fk .fk-head h2{display:flex;align-items:center;gap:12px;margin:0;padding:0;color:var(--ya);font:850 25px/1.34 var(--display);letter-spacing:.04em}
#fk .fk-head h2 svg.ic{width:35px;height:35px;display:block;flex:none}
#fk button.fk-x{width:42px;height:42px;display:grid;place-items:center;flex:none;margin:-5px -10px 0 0;color:var(--hui);outline-offset:-4px}
#fk button.fk-x:hover{color:var(--ya)}
#fk .fk-x svg{width:16px;height:16px;stroke-width:1.55}
#fk .fk-target{gap:8px 14px;flex-wrap:wrap;padding:8px 0 13px;position:relative}
#fk .fk-caption{display:flex;align-items:baseline;flex:1;min-width:0;gap:3px 12px;flex-wrap:wrap;font-size:15px;line-height:1.65;color:var(--ya);overflow-wrap:anywhere}
#fk .fk-caption b{font-weight:600;color:var(--jin)}
#fk .fk-mapdate{flex-basis:100%;color:var(--hui);font-size:12.5px}
#fk .fk-caption button.fk-context{display:inline-flex;align-items:center;gap:6px;max-width:100%;min-width:0;text-align:left;white-space:normal;line-height:1.65;font-weight:600}
#fk .fk-caption .fk-context span{display:block;overflow-wrap:anywhere}
#fk .fk-context svg{width:13px;height:13px;stroke-width:1.5;color:var(--jin);transition:transform var(--dong)}
#fk .fk-context[aria-expanded=true] svg{transform:rotate(180deg)}
#fk .fk-quote{flex:0 0 100%;max-height:8.9em;overflow:auto;padding-right:4px;white-space:pre-line;overflow-wrap:anywhere;user-select:text;color:var(--ya);font:500 16px/1.78 var(--read);scrollbar-width:thin;scrollbar-color:var(--xi) transparent;margin:3px 0 0}
#fk .fk-caption .fk-context[aria-expanded=true]{color:var(--jin)}
#fk :is(.fk-target,.fk-letter){background:linear-gradient(90deg,rgba(226,196,130,.42),rgba(226,196,130,.06)) left bottom/100% 1px no-repeat}
#fk .fk-target:has(.fk-spot) .fk-caption{flex-basis:100%}
#fk .fk-spot{width:100%;color:var(--hui);font-size:14px}
#fk .fk-spot>span{flex:1;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
#fk button.fk-mark,#fk .fk-undo{display:inline-flex;gap:7px;align-items:center;color:var(--hui);font:600 14px/34px var(--body);white-space:nowrap;flex:none}
#fk button.fk-mark:hover,#fk button.fk-undo:hover{color:var(--jin)}
#fk .fk-choices{justify-content:flex-start;gap:clamp(26px,2.6vw,42px);margin:11px 0 14px}
#fk .fk-choices button{position:relative;display:block;line-height:1.4;min-height:40px;padding:4px 0;white-space:nowrap;color:var(--hui);font-size:16px;letter-spacing:.025em}
#fk .fk-choices button:after{content:'';height:1.5px;background:var(--jin);position:absolute;left:0;right:0;bottom:0;opacity:0;transition:opacity 160ms}
#fk .fk-choices [aria-pressed=true]{color:var(--jin);font-weight:800}
#fk .fk-choices [aria-pressed=true]:after{opacity:1}
#fk .fk-choices button:hover{color:var(--ya)}
#fk .fk-message{--lh:34px;box-sizing:content-box;display:block;resize:none;width:100%;height:calc(5 * var(--lh));min-height:0;max-width:100%;padding:0;margin:0;border:0;border-radius:0;outline:0;font:500 17px/var(--lh) var(--read);color:var(--ya);background:linear-gradient(to top,rgba(226,196,130,.21) 0 1px,transparent 1px 100%) left top/100% var(--lh) repeat-y;caret-color:var(--jin);scrollbar-width:thin;scrollbar-color:var(--xi) transparent;overflow-wrap:anywhere;overscroll-behavior:contain;user-select:text;touch-action:auto;background-attachment:local;overflow-y:auto}
#fk :is(input,textarea)::placeholder{color:var(--hui);opacity:.84;font-weight:500}
#fk textarea:focus{background-image:linear-gradient(to top,rgba(226,196,130,.34) 0 1px,transparent 1px 100%)}
#fk textarea[aria-invalid=true]{box-shadow:inset 0 -1.5px var(--jin)}
#fk .fk-src{display:flex;align-items:center;gap:16px;padding:7px 0 0;color:var(--hui);font-size:15px;min-height:48px}
#fk .fk-src>span{flex:none}
#fk .fk-src input{width:0;flex:1;min-width:0;height:36px;color:var(--ya);font:500 16px/1.5 var(--read);caret-color:var(--jin);user-select:text;touch-action:auto}
#fk .fk-src:focus-within>span{color:var(--jin)}
#fk .fk-foot{margin-top:9px;padding-top:7px;min-height:53px;font-size:14px;background:linear-gradient(90deg,rgba(226,196,130,.42),rgba(226,196,130,.06)) 0 0/100% 1px no-repeat}
#fk .fk-note{font-size:14px;line-height:1.45;font-weight:500;color:var(--hui)}
#fk .fk-note.fk-warn,#fk .fk-meter.fk-near{color:var(--jin)}
#fk .fk-meter{font:500 13px/1.4 var(--body);font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--hui);margin-left:auto}
#fk .fk-meter:not([hidden])+button.fk-yes{margin-left:12px}
#fk .fk-context:hover,#fk .fk-caption .fk-context:focus-visible{color:var(--jin)}
#fk .fk-quote:focus-visible{outline:1px solid var(--xi);outline-offset:3px}
#fk .fk-src:focus-within{box-shadow:inset 0 -1px var(--xi)}
body.fk-cover #fk::backdrop{background:rgba(3,8,17,.70)}
body.fk-cover #fk .fk-target{padding-block:10px 16px}
body.fk-cover #fk .fk-caption{color:var(--jin)}
body.sj.fk-cover #fk .fk-pane{width:min(100vw - 24px,520px);padding:16px 21px 9px}
body.sj #fk .fk-message{--lh:32px;font-size:16px;height:calc(4 * var(--lh))}
body.sj #fk .fk-choices button{font-size:15px}
body.sj #fk .fk-caption{font-size:14px}
body.sj #fk .fk-spot,body.sj #fk .fk-note{font-size:13px}
body.sj #fk .fk-foot{gap:8px}
body.sj #fk button.fk-yes{font-size:16px}
body.sj #fk .fk-meter{font-size:12px}
body.sj #fk .fk-meter:not([hidden])+button.fk-yes{margin-left:4px}
body.sj #fk .fk-head h2 svg.ic{width:31px;height:31px}
body.sj #fk .fk-src{font-size:14px;min-height:43px}
body.sj #fk button.fk-mark,body.sj #fk .fk-undo{font-size:13px}
#fk .fk-foot{flex-wrap:wrap}
#fk .fk-foot:has(.fk-note) {flex-wrap:nowrap}
#fk .fk-note{min-width:0}
#fk .fk-caption .fk-context[aria-expanded=true]{color:var(--jin)}
#fk .fk-caption .fk-context span{min-width:0}
#fk .fk-context .fk-tag{font:500 13px/1.4 var(--body);color:var(--hui);flex:none;padding-left:4px}
@media(max-width:1200px){
  #fk .fk-caption .fk-context .fk-tag{display:none}
}
@media(max-width:960px){
  #fk .fk-pane{width:min(448px,calc(50vw - 56px));padding-inline:19px}
  #fk .fk-caption{font-size:13.5px}
  #fk .fk-target{gap:4px 10px}
  #fk .fk-choices{gap:22px}
  #fk .fk-choices button{font-size:15px}
  #fk .fk-foot{gap:8px}
  #fk .fk-note{font-size:13px}
  #fk .fk-src{gap:11px}
  #fk .fk-src input{font-size:15px}
}
@media(max-width:440px){
  #fk .fk-choices{justify-content:space-between}
  body.sj #fk .fk-meter{display:none}
  body.sj #fk .fk-meter.fk-near{display:block}
  body.sj #fk .fk-foot:has(.fk-meter.fk-near) .fk-note:not(.fk-warn){display:none}
  body.sj #fk .fk-meter:not([hidden])+button.fk-yes{margin-left:auto}
}
@media(max-height:760px) and (min-width:760px){
  #fk .fk-pane{padding-block:12px 9px}
  #fk .fk-message{--lh:31px;font-size:16px}
  #fk .fk-head{min-height:38px}
  #fk .fk-head h2{font-size:22px}
  #fk .fk-target{padding-block:3px 9px}
  #fk .fk-choices{margin:7px 0 10px}
  #fk .fk-quote{max-height:6.9em}
  #fk .fk-src{min-height:42px;padding-top:5px}
  #fk .fk-foot{margin-top:5px;padding-top:4px;min-height:46px}
}
#fk .fk-foot button{display:inline-flex;align-items:center;gap:5px;min-height:40px}
#fk button.fk-yes{color:var(--jin);font-weight:750;font-size:17px;white-space:nowrap;margin-left:auto;letter-spacing:.04em;gap:8px}
#fk button.fk-yes:hover{color:var(--ya)}
#fk button.fk-yes svg{width:15px;height:15px;stroke-width:1.6}
#fk .fk-pick{display:none}
#fk.fk-picking{cursor:crosshair;touch-action:none}
body.sj.fk-on:has(#fk.fk-picking) #stage #title{visibility:hidden!important}
#fk.fk-picking .fk-pane{display:none}
#fk.fk-picking .fk-pick{display:flex;align-items:center;gap:23px;position:absolute;top:var(--M);left:50%;transform:translateX(-50%);max-width:100%;padding:2px 36px;white-space:nowrap;font-size:14px;color:var(--ya);background:linear-gradient(90deg,transparent,rgba(226,196,130,.65) 12%,rgba(226,196,130,.65) 88%,transparent) 0 0/100% 1px no-repeat,linear-gradient(90deg,transparent,rgba(226,196,130,.65) 12%,rgba(226,196,130,.65) 88%,transparent) 0 100%/100% 1px no-repeat,linear-gradient(90deg,transparent,rgba(10,17,32,.94) 9%,rgba(10,17,32,.94) 91%,transparent)}
#fk .fk-pick button{min-height:40px;color:var(--jin)}
#fk .fk-letter{background:none;overflow-wrap:anywhere;user-select:text}
#fk .fk-letter .fk-caption{padding:9px 0 12px}
#fk .fk-meta{border-top:1px solid var(--xi);padding:12px 0 6px;color:var(--jin)}
#fk .fk-meta small{color:var(--hui);font-size:13px}
#fk .fk-body{white-space:pre-wrap;margin:4px 0 14px;color:var(--ya);font:500 17px/1.8 var(--read);max-height:36vh;overflow:auto}
#fk .fk-ref,#fk .fk-muted{font-size:14px;line-height:1.7;color:var(--hui);margin:10px 0}
#fk .fk-ref b{margin-right:12px;font-weight:600;color:var(--jin)}
#fk .fk-pages,#fk .fk-after{color:var(--hui);font-size:14px}
#fk :is(.fk-pages,.fk-after) button{color:var(--jin);font-size:14px;min-height:36px;flex:none}
.fk-pin{position:absolute;z-index:8;width:18px;height:18px;pointer-events:none;transform:translate(-50%,-50%);border-radius:50%;border:1.5px solid var(--jin);box-shadow:0 0 0 1.5px var(--mo),inset 0 0 0 1.5px var(--mo);background:radial-gradient(circle,var(--jin) 0 2.8px,var(--mo) 3px 4.2px,transparent 4.5px)}
:root.hz #fk .fk-choices{gap:20px}
:root.hz #fk :is(button.fk-yes,h2){letter-spacing:0}
body.sj #fk .fk-pane{width:100vw;max-width:none;padding:12px var(--P,16px) 5px;border-top:1.5px solid var(--jin);background:var(--ka);box-shadow:0 0 0 1px var(--xi)}
body.sj #fk .fk-choices{margin:6px 0 10px;gap:25px}
body.sj #fk .fk-choices button{min-height:40px}
body.sj #fk .fk-target{padding:3px 0 9px;gap:4px 10px}
body.sj #fk .fk-src input{font-size:16px}
body.sj #fk .fk-src input::placeholder{font-size:14px}
body.sj #fk button.fk-mark,body.sj #fk .fk-undo{min-height:40px}
body.sj #fk .fk-foot button{min-height:44px}
body.sj #fk .fk-foot{margin-top:7px;min-height:48px;padding-top:5px}
body.sj #fk .fk-head h2{font-size:22px}
body.sj #fk .fk-quote{max-height:6.8em;margin:3px 0}
body.sj #fk .fk-x{width:42px;height:42px}
@media(max-width:365px){
#fk .fk-pick{padding-inline:20px!important;font-size:13px!important;gap:12px!important}
#fk .fk-choices{gap:14px!important}
#fk .fk-choices button{font-size:13px}
#fk .fk-caption{font-size:12.5px;gap:1px 9px}
#fk .fk-choices button{white-space:normal}
:root.hz #fk .fk-caption .fk-context{font-size:12px}
#fk .fk-note{font-size:12px}
#fk .fk-head h2 svg.ic{width:27px;height:27px}
}
@media(min-width:760px) and (max-width:930px){
  #fk .fk-pane{width:calc(50vw - 51px);padding-inline:17px}
  #fk .fk-choices{gap:16px}
  #fk .fk-caption{gap:0 8px}
  #fk .fk-choices button{font-size:14px}
  #fk .fk-meter:not(.fk-near){display:none}
  #fk .fk-meter:not([hidden])+button.fk-yes{margin-left:auto}
}
@media(max-height:650px) and (max-width:759px){
  body.sj #fk .fk-pane{padding-block:5px 3px}
  body.sj #fk .fk-target{padding-block:0 4px}
  body.sj #fk .fk-choices{margin:1px 0 3px}
  body.sj #fk .fk-message{--lh:27px;height:calc(2 * var(--lh))}
  body.sj #fk .fk-src{min-height:36px;padding-top:0}
  body.sj #fk .fk-foot{min-height:40px;margin-top:2px;padding-top:0}
  body.sj #fk .fk-quote{max-height:4.8em}
}
@media(max-height:540px){
#fk .fk-pane{padding:5px 16px 3px}
#fk .fk-target{padding:0 0 4px}
#fk .fk-head h2{font-size:18px}
#fk .fk-head h2 svg.ic{width:26px;height:26px}
#fk .fk-choices{margin:0 0 4px}
#fk .fk-message{--lh:27px;height:calc(2 * var(--lh))}
#fk .fk-foot{min-height:40px;margin-top:4px;padding-top:0}
#fk .fk-src{min-height:36px;padding-top:0}
}
@media(max-width:579px){
  body:not(.sj) #fk .fk-pane{width:100%;padding-inline:16px}
  body.fk-cover:not(.sj) #fk .fk-pane{width:calc(100% - 24px)}
  body:not(.sj) #fk .fk-choices{gap:14px}
}
@media(max-height:480px){
  body:not(.sj) #fk .fk-pane{width:min(475px,calc(100vw - 28px));padding:5px 16px 4px}
  body:not(.sj):not(.fk-cover) #fk .fk-pane{width:min(475px,calc(100vw - 28px))}
  body #fk .fk-head{min-height:0;height:31px}
  body #fk .fk-head h2{font-size:19px}
  body #fk .fk-head h2 svg.ic{width:24px;height:24px}
  body #fk .fk-target,body.fk-cover #fk .fk-target{gap:4px 8px;padding-block:2px 5px}
  body #fk .fk-caption{font-size:13px;gap:1px 7px}
  body #fk .fk-quote{max-height:3.3em;line-height:1.65;margin:0;font-size:14px}
  body #fk button.fk-mark,body #fk .fk-undo{line-height:26px;font-size:13px}
  body #fk .fk-choices{margin:1px 0 4px}
  body #fk .fk-choices button{min-height:30px;font-size:14px}
  body #fk .fk-src{min-height:32px;height:32px;padding:0}
  body #fk .fk-src input{height:30px}
  body #fk .fk-foot{margin-top:2px;padding-top:1px;min-height:33px}
  body #fk .fk-foot button{min-height:32px;font-size:15px}
  body #fk .fk-message{--lh:26px}
  body #fk .fk-x{height:31px}
}
@media(max-width:579px) and (max-height:480px){
  body:not(.sj):not(.fk-cover) #fk .fk-pane{width:100%}
}

/* 拖移、收起和附件沿用反馈窗口的字号与细线。 */
#fk .fk-head{cursor:grab;touch-action:none;user-select:none;gap:8px}
#fk .fk-head.fk-moving{cursor:grabbing}
#fk .fk-head h2{min-width:0;overflow-wrap:anywhere}
#fk .fk-grip{flex:1;min-width:4px;background:radial-gradient(circle at 50% 50%,currentColor 1px,transparent 1.45px) center / 6px 5px;height:10px;color:var(--hui);opacity:.66;mask-image:linear-gradient(to right,transparent calc(50% - 15px),#000 calc(50% - 14px) calc(50% + 14px),transparent calc(50% + 15px))}
#fk .fk-head button:is(.fk-fold,.fk-home){display:grid;place-items:center;width:34px;height:36px;flex:none;color:var(--hui);outline-offset:-3px}
#fk .fk-head button:is(.fk-fold,.fk-home):hover{color:var(--jin)}
#fk .fk-head .fk-fold svg,#fk .fk-head .fk-home svg{width:17px;height:17px;stroke-width:1.5}
#fk .fk-head .fk-x{margin-top:0}
#fk .fk-pane.fk-tucked{padding-block:8px;overflow:hidden}
#fk .fk-tucked>:not(.fk-head){display:none}
#fk .fk-tools,#fk .fk-thumbs,#fk .fk-tools button{display:flex;align-items:center}
#fk .fk-tools{gap:24px;margin-top:6px}
#fk .fk-tools button{gap:7px;min-height:38px;white-space:nowrap;font:600 14px/1.4 var(--body);color:var(--hui)}
#fk .fk-tools button.fk-camera{color:var(--jin)}
#fk .fk-tools button:not(:disabled):hover{color:var(--ya)}
#fk .fk-tools svg{width:17px;height:17px}
#fk .fk-count,#fk .fk-paste{font:500 12px/1.4 var(--body);color:var(--hui);margin-left:auto;text-align:right}
#fk .fk-thumbs{gap:18px;padding:6px 0 5px;flex-wrap:wrap}
#fk .fk-thumb{position:relative}
#fk .fk-thumb .fk-see{display:block;cursor:zoom-in;outline-offset:2px}
#fk .fk-thumb img{display:block;width:clamp(64px,6.2vw,93px);height:56px;object-fit:cover;border:1px solid var(--xi)}
#fk .fk-see:hover img{border-color:var(--jin)}
#fk .fk-remove{position:absolute;top:-9px;right:-9px;width:22px;height:22px;display:grid;place-items:center;color:var(--ya);background:#101b30;border:1px solid var(--xi);border-radius:50%}
#fk .fk-remove svg{width:11px;height:11px;stroke-width:1.6}
#fk .fk-letter .fk-thumbs{padding-block:10px}
#fk .fk-attachments+.fk-foot{margin-top:2px}
#fk.fk-editing :is(.fk-pane,.fk-lead),#fk.fk-exposing .fk-pane{display:none}
#fk .fk-editor{position:absolute;inset:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;isolation:isolate;gap:0;color:var(--ya);background:#080e1c;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
#fk .fk-edit-top,#fk .fk-edit-tools{display:flex;gap:clamp(14px,2.6vw,44px);padding:7px clamp(18px,3vw,56px);align-items:center;justify-content:center;background:var(--ka)}
#fk .fk-edit-top{border-bottom:1px solid var(--xi);justify-content:space-between}
#fk .fk-edit-top b{color:var(--jin);font:750 19px/1.35 var(--display);white-space:nowrap;letter-spacing:.04em}
#fk .fk-edit-tip{font:500 15px/1.4 var(--body);color:var(--hui);text-align:center}
#fk .fk-edit-tools{border-top:1px solid var(--xi);font-size:16px}
#fk .fk-editor button{min-height:44px;display:inline-flex;align-items:center;gap:7px;font-size:16px;white-space:nowrap;outline-offset:-1px}
#fk .fk-editor button>svg{width:19px;height:19px}
#fk .fk-editor button[aria-pressed=true]{color:var(--jin);box-shadow:inset 0 -2px var(--jin)}
#fk .fk-editor .fk-edit-yes{color:var(--jin);font-weight:800;padding-left:clamp(18px,2.6vw,44px);position:relative}
#fk .fk-editor .fk-edit-yes:only-child{padding:0}
#fk .fk-edit-yes:not(:only-child):before{content:'';position:absolute;width:1px;left:0;top:25%;height:50%;background:var(--xi)}
#fk .fk-canvas{display:flex;justify-content:center;align-items:center;min-width:0;min-height:0;padding:12px}
#fk .fk-canvas canvas{display:block;position:static;max-width:100%;max-height:100%;width:auto;height:auto;box-shadow:0 0 0 1px var(--xi);touch-action:none;user-select:none;object-fit:contain}
#fk .fk-canvas canvas[class]{cursor:crosshair}
@media(max-width:1100px),(pointer:coarse){#fk .fk-paste{display:none}#fk .fk-tools{gap:18px}#fk .fk-tools button{min-height:40px}}
@media(max-width:760px){
 #fk .fk-editor button{font-size:14px;gap:4px}
 #fk .fk-edit-top,#fk .fk-edit-tools{gap:7px;padding:4px 14px}
 #fk .fk-edit-top b{font-size:16px}
 #fk .fk-edit-tip{font-size:12px}
 #fk .fk-canvas{padding:5px}
 #fk .fk-edit-tools{justify-content:space-evenly}
 #fk .fk-tools{margin-top:0}
 #fk .fk-tools button{font-size:13px}
 #fk .fk-head{gap:3px}
 #fk .fk-edit-tools .fk-edit-yes{padding-left:10px}
 #fk .fk-edit-tools button:not(.fk-edit-yes){flex-direction:column;justify-content:center;min-width:36px;font-size:12px;white-space:normal;text-align:center;line-height:1.2;max-width:23%}
 #fk .fk-thumb img{height:47px;width:69px}
 #fk .fk-remove{width:26px;height:26px}
}
@media(max-height:515px){
 #fk .fk-editor button{min-height:34px;font-size:13px}
 #fk .fk-canvas{padding:3px}
 #fk .fk-edit-top,#fk .fk-edit-tools{padding-block:3px}
 #fk .fk-tools{margin-top:0}
 #fk .fk-tools button{min-height:32px;font-size:13px}
 #fk .fk-thumbs{padding-block:4px}
 #fk .fk-thumb img{height:35px;width:58px}
 #fk .fk-head button:is(.fk-fold,.fk-home){height:30px}
}
@media(max-width:370px){
 #fk .fk-head h2{font-size:18px}
 #fk .fk-head button:is(.fk-fold,.fk-home){width:31px}
 #fk .fk-edit-top b{font-size:14px}
 #fk .fk-editor .fk-edit-yes{padding-left:7px;font-size:13px}
}

@media(prefers-reduced-motion:reduce){#fk *,#fk .fk-pane{transition:none!important}}
`;
document.head.append(style);
})();


;
/* 书封、更多菜单和底栏。只调整本机合并版中已有的按钮，保留原按钮的事件、翻译、开关和固定状态。 */
(() => {
'use strict';
function mount(){
 const root=document.documentElement;
 const M=window.MJ, $=id=>document.getElementById(id);
 const menu=$('menu'), strip=document.querySelector('#rt .fn'), name=document.querySelector('#book .jh');
 if(!menu||!strip||menu.classList.contains('mm'))return;
 // 题字原稿由四字、六字两段宋体轮廓组成。依原字距接成十字，双球与书脊相接。
 function balance(){
   if(!name || name.dataset.l!=='zh')return;
   const mark=name.querySelector(':scope > .jh-m'), halves=name.querySelectorAll(':scope > .jh-n');
   if(!mark || halves.length!==2 || halves[0].viewBox.baseVal.width!==4840 || halves[1].viewBox.baseVal.width!==7400)return;
   const create=(tag,attrs)=>{
     const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
     for(const [n,v] of Object.entries(attrs))el.setAttribute(n,v);
     return el;
   };
   const label=create('svg',{class:'jh-title',viewBox:'0 60 12520 1000','aria-hidden':true});
   for(const [i,half] of halves.entries()){
     const glyphs=half.firstElementChild;
     if(i)glyphs.setAttribute('transform','translate(5120 0)');
     label.append(glyphs);
   }
   // 中缝接在图标实际中轴。左右细线不跨进下方的年份。
   const emblem=create('svg',{class:'jh-emblem',viewBox:'-103 -17 206 34','aria-hidden':true,fill:'currentColor'});
   const earth=mark.firstElementChild;
   earth.setAttribute('transform','translate(-23.5 -17)');
   emblem.append(earth);
   for(const side of [1,-1]){
     const rule=create('g',{transform:'scale('+side+' 1)'});
     rule.append(create('path',{d:'M34 -.56L95 -.3V.3L34 .56Z',opacity:'.78'}),
        create('path',{d:'M96.6 0L100 -1.72L103.4 0L100 1.72Z'}));
     emblem.append(rule);
   }
   name.replaceChildren(label,emblem);
 }
 balance();
 if(name)new MutationObserver(balance).observe(name,{childList:true});
 const first=menu.querySelector('.g'), prefs=menu.querySelector('.g.k'), bare=prefs?.querySelector('button:not([id])');
 const home=$('hou'), follow=first.querySelector('a.guan'), help=$('jiebtn');
 if(!home||!bare||!follow||!help||!$('jt-menu')||!$('fk-open'))return;
 menu.classList.add('mm');
 const head=document.createElement('header'),links=document.createElement('footer');
 head.className='g mm-head';links.className='g mm-links';
 bare.classList.add('mm-bare');
 first.classList.add('mm-tools');
 head.append(home,bare);first.before(head);
 links.append($('jt-menu'),$('fk-open'),$('zuobtn'),follow);
 menu.querySelector('.dk').after(links);
 M.icon(bare,'bare');
 // 打开的说明册。保留原按钮和语言切换用的文字节点。
 const manual=document.createElementNS('http://www.w3.org/2000/svg','svg');
 manual.setAttribute('viewBox','0 0 48 48');manual.setAttribute('class','ic');manual.setAttribute('aria-hidden','true');
 manual.innerHTML='<g stroke-linejoin="round" stroke-linecap="round">'+
   '<path d="M2 10.5Q13 7 24 13Q35 7 46 10.5V40Q35 37 25 42H23Q13 37 2 40Z" fill="#405675" stroke="#e8be73" stroke-width="2"/>'+
   '<path d="M5 7Q14 5 24 11.6Q34 5 43 7V35Q33 33 24 39Q15 33 5 35Z" fill="#f5e5bd" stroke="#efcd8c" stroke-width="1.8"/>'+
   '<path d="M24 12Q31 7 42 7.8V34Q32 32 24 38Z" fill="#e2c899"/>'+
   '<path d="M24 12V38M10 15Q14 14.5 19 17M10 21Q14 20.5 19 23M10 27Q14 26.5 17 28M29 27Q34 24.5 38 25" fill="none" stroke="#63533e" stroke-width="1.65"/>'+
   '<path d="M31 8Q34.5 6.7 38.5 6.7V21.5L34.8 19.1L31 23Z" fill="#b74d3c" stroke="#95392c" stroke-width=".7"/></g>';
 M.icon(help,'tale');
 help.querySelector('svg.ic').replaceWith(manual);
 // 仅在普通地图中让窗口与地图并用。钉住仍表示选中一项后保留列表。
 const mapReady=()=>document.body.dataset.mode==='map' && !window.BOOK?.on &&
   !M.showing && !M.jie?.on && !M.view?.on && !M.story?.on && !M.voyage?.on &&
   !document.body.matches('.caing,.zt,.show,.cover,.coda') && !document.querySelector('dialog:modal');
 M.ding.mapReady=mapReady;
 const floatSelector='dialog:is(#sou,#chron,#wars,#texts,#songs,#srcs,#setup,#zuo,#jt,#hd-share)[open]:not(:modal)';
 const clearMap=M.ding.clear;
 M.ding.clear=()=>!M.fankui?.on && !(M.ding.on('menu')&&document.querySelector(floatSelector)) && clearMap();
 function dismissSide(except){
   for(const panel of document.querySelectorAll(floatSelector)){
     if(panel===except)continue;
     panel._by=1;panel.close();
   }
 }
 // 这些工具在独立的入口里打开；从书封、战场或实景打开时保持原有行为。
 M.ding.openShare=d=>{
   if(!mapReady() || $('setup').open || M.fankui?.on)return d.showModal();
   M.ding.only?.('hd-share');dismissSide(d);d.show();
 };
 for(const id of ['setup','zuo','jt']){
   const d=$(id);
   if(!d)continue;
   const normal=d.showModal.bind(d);
   d.showModal=()=>{
     if(d.open)return;
     if(!mapReady())return normal();
     M.ding.only?.(id);
     dismissSide(d);
     d.show();
   };
 }
 // 右侧始终只占一个位置，切到另一项时不让旧面板挡在新面板上。
 const openTools='#sou-btn,#open,#warbtn,#topicbtn,#seabtn,#mapbtn,#textbtn,#songbtn,#showbtn,#jt-menu,#zuobtn,#fk-open,#m-now,#jiebtn,#caibtn,#zuotubtn,#m-cai,#m-zuo,#hou';
 document.addEventListener('click',e=>{
   const b=e.target.closest?.(openTools);
   if(!b || !mapReady() || (b.id==='sou-btn' && $('sou').open))return;
   if(M.fankui?.on)M.fankui.close(false);
   dismissSide();
 },true);
 // 保留弹窗内的输入和方向键操作。焦点已回到地图时也能用 Esc 收起窗口。
 document.addEventListener('keydown',e=>{
   if(e.key!=='Escape'||e.defaultPrevented||e.isComposing||!mapReady()||M.fankui?.on)return;
   const d=document.querySelector(floatSelector);
   if(d && (d.id==='hd-share'||!d.contains(e.target))){e.preventDefault();e.stopImmediatePropagation();dismissSide();}
 },true);
 for(const d of document.querySelectorAll('dialog:is(#chron,#wars,#texts,#songs,#srcs,#setup,#zuo,#jt)')){
   d.addEventListener('keydown',e=>{
     if(!d.open||d.matches(':modal'))return;
     e.stopPropagation();
     if(e.key==='Escape'&&!e.defaultPrevented&&!e.isComposing){e.preventDefault();d._by=1;d.close();}
   });
 }

 const sort=(parent,keys)=>{
   const chosen=keys.map($).filter(el=>el?.parentElement===parent);
   chosen.forEach((el,i)=>{if(parent.children[i]!==el)parent.insertBefore(el,parent.children[i]||null);});
 };
 // 窄屏时原程序把六个按钮移入“更多”，重新排列时不复制处理函数。
 function place(){
   sort(first,['open','warbtn','topicbtn','seabtn','songbtn','showbtn','m-cai','m-zuo','mapbtn','textbtn','m-now','jiebtn']);
 }
 const watcher=new MutationObserver(place);
 watcher.observe(first,{childList:true});place();
 // 宽屏会切换字级。等字和图标的尺寸落定，再为时间线留出工具栏的实际宽度。
 const rt=$('rt'),stage=$('stage');
 let pending=0;
 new ResizeObserver(()=>{
   if(pending)return;
   pending=requestAnimationFrame(()=>{
     pending=0;
     if(strip.hidden||!rt.offsetWidth||window.BOOK?.on||!M.ban?.layout)return;
     const width=stage.getBoundingClientRect().right-rt.getBoundingClientRect().left;
     if(Math.abs(width-parseFloat(root.style.getPropertyValue('--rw')))>1)M.ban.layout();
   });
 }).observe(rt);
 // 按钮保留原有读屏文字，中文把名称和当前值分栏。切换语言时仍读原界面。
 const controls=[$('whobtn'),$('speed'),$('music')];
 function values(){
   for(const b of controls){
     const raw=b.querySelector('.tx')?.textContent.trim();
     let tag='',val='';
     if(raw && M.lang()==='zh'){
       if(b.id==='speed'){tag='速度';val=raw;}
       else if(b.id==='whobtn'){tag='人物';val=M.han(b.getAttribute('aria-pressed')==='true'?'显示':'隐藏');}
       else {const cut=raw.indexOf('：');if(cut>0){tag=raw.slice(0,cut);val=raw.slice(cut+1);}}
     }
     if(tag&&val){
       b.setAttribute('aria-label',tag+'，'+val);
       if(b.dataset.keyText!==tag)b.dataset.keyText=tag;
       if(b.dataset.valText!==val)b.dataset.valText=val;
     }else if(b.dataset.keyText){delete b.dataset.keyText;delete b.dataset.valText;b.removeAttribute('aria-label');}
   }
 }
 const readout=new MutationObserver(values);
 readout.observe(prefs,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-pressed']});
 readout.observe(root,{attributes:true,attributeFilter:['lang','data-lang','data-script']});
 values();
}
if(window.KAI?.all)queueMicrotask(mount);
else window.addEventListener('mj-all',()=>queueMicrotask(mount),{once:true});
})();

;
/* 《两度甲申》全图搜索。地名、年代、旧称和可打开的卡片都取自当前地图。 */
(() => {
'use strict';
function mount() {
  const M=window.MJ, $=M.$, W=M.world, A=M.ka, G=M.ding, H=M.hd, B=document.body;
  const box=$('sou'), input=$('sou-q'), list=$('sou-list'), tabs=$('sou-filters'), roll=$('sou-roll');
  if(!box || $('sou-btn')) return;
  const {el,btn}=M.ban;
  const words={
    title:['全图搜索','Search the atlas','地図全体を検索','지도 전체 검색'],
    prompt:['地名、人名、史事或年份','Place, person, event or year','地名・人名・出来事・年','지명, 인물, 사건, 연도'],
    clear:['清空','Clear','消去','지우기'],
    close:['关闭','Close','閉じる','닫기'],
    all:['全部','All','すべて','전체'],
    place:['地名','Places','地名','지명'],
    city:['城邑','Town','都市','도시'],
    nation:['政权','State','政権','정권'],
    region:['地区','Region','地域','지역'],
    person:['人物','People','人物','인물'],
    event:['史事','Events','出来事','사건'],
    battle:['战役','Battles','戦い','전투'],
    war:['战争','War','戦争','전쟁'],
    tale:['风物','Scenes','風物','풍물'],
    view:['实景','On site','街歩き','현장'],
    voyage:['远行','Voyages','遠征','여정'],
    trade:['商路','Trade','交易路','교역로'],
    layer:['专题','Themes','主題','주제'],
    bio:['小传','Profile','略伝','약전'],
    topic:['专题','Theme','主題','주제'],
    faith:['宗教','Religion','宗教','종교'],
    culture:['文化','Culture','文化','문화'],
    year:['时间线','Timeline','年表','연표'],
    jump:['前往{n}','Go to {n}','{n}へ移動','{n} 이동'],
    twins:['两度甲申','Two Jiashen Years','二つの甲申','두 번의 갑신년'],
    around:['{n}前后','Around {n}','{n}前後','{n} 전후'],
    mention:['文中提及','In the text','本文中の記述','본문에 언급'],
    recent:['最近查阅','Recently viewed','最近見た項目','최근 본 항목'],
    none:['没有找到相关条目','No matches','該当する項目はありません','검색 결과가 없습니다'],
    retry:['试试简称，或只输入姓名中的几个字','Try a shorter name or another spelling.','短い地名や名前の一部で検索できます。','이름의 일부나 다른 표기로 검색해 보세요.'],
    range:['可查年份为 1571 至 1722 年','Choose a year from 1571 to 1722.','1571年から1722年まで検索できます。','1571년부터 1722년까지 검색할 수 있습니다.'],
    count:['共 {n} 条','{n} results','{n} 件','{n}건'],
    keys:['↑ ↓ 选择　回车前往','↑ ↓ Select　Enter Go','↑ ↓ 選択　Enter 移動','↑ ↓ 선택　Enter 이동'],
    more:['继续查看','Show more','さらに表示','더 보기'],
    time:['{n}年','{n}','{n}年','{n}년'],
    last:['{n}起','From {n}','{n}以降','{n}부터'],
    waiting:['正在查找译名','Looking up names…','訳名を検索中','번역명 검색 중'],
    dates:['1571 至 1722 年','1571–1722','1571～1722年','1571–1722년']
  };
  const say=(k,n='')=>{
    const i={en:1,ja:2,ko:3}[M.lang()]||0, s=words[k][i].replace('{n}',n);
    return i?s:M.han(s);
  };
  const trigger=btn('',toggle,'hd-now');
  trigger.id='sou-btn';trigger.dataset.raw='';
  trigger.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.2" cy="8.1" r="5.95"/><path d="M12.6 12.5 18 18"/></svg>';
  trigger.setAttribute('aria-controls','sou');trigger.setAttribute('aria-expanded','false');
  trigger.setAttribute('aria-keyshortcuts','/ Control+k Meta+k');
  $('hdnow').before(trigger);
  const tr=s=>s?M.tr(String(s)):'';
  const dateYear=d=>Math.floor(d+1e-6);
  const year=d=>say('time',dateYear(d));
  const years=(a,b)=>dateYear(a)===dateYear(b)?year(a):dateYear(a)+'—'+dateYear(b);
  const foldMap=new Map();
  for(const [pairs,k] of [[HANZI.m,1],[HANZI.r,0],['臺台灣湾裏里後后發发曆历歷历復复國国鄉乡紀纪廣广爾尔齊齐瀋沈闖闯臺台餘余於于鄭郑龍龙濟济劉刘島岛',0]])
    for(let i=0;i<pairs.length;i+=2)foldMap.set(pairs[i+k],pairs[i+1-k]);
  const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[\u4e00-\u9fff]/g,c=>foldMap.get(c)||c)
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/[\p{P}\p{Z}\s]/gu,'');
  const split=s=>(s||'').split(/[\u3000/；、]/).map(x=>x.trim()).filter(Boolean);
  const alias={
    '北京':['京师','顺天府','北平','Peking'],'南京':['应天府','金陵','江宁'],'沈阳':['盛京','奉天','Mukden'],
    '江户':['东京','Tokyo'],'大坂':['大阪'],'新阿姆斯特丹':['纽约','New York'],'汉城':['首尔','汉阳','Seoul'],
    '乌斯藏与朵甘':['西藏','Tibet'],'南直隶':['南直隸'],'台湾':['台南','东宁','承天府'],
    '大明':['明'],'大清':['清'],'南明':['明郑'],'俄罗斯':['俄国'],'奥斯曼':['奥斯曼土耳其'],
    '北京陷落':['甲申之变','甲申国变','闯王进京'],'山海关之战':['一片石之战'],
    '崇祯帝':['崇祯','朱由检','明思宗'],'康熙帝':['康熙','玄烨'],'李自成':['闯王']
  };
  const icons={city:'x_city',nation:'x_nation',region:'map',person:'people',event:'chron',battle:'war',war:'war',tale:'tale',view:'x_scene',voyage:'sea',trade:'x_ship',layer:'m_eco',bio:'people',topic:'m_faith',year:'x_time'};
  const categories=['all','place','person','event','battle','tale','view','voyage','layer'];
  const kinds={city:'place',nation:'place',region:'place',war:'battle',trade:'voyage',bio:'person',topic:'layer'};
  // 各地区沿用年表的分区。这里给的是镜头中心和远近，不作疆界。
  const centres={cn:[111,34,.86],jp:[135,37,1.05],eu:[7,48,.73],ne:[32,56,.66],me:[43,33,.66],
    ca:[75,49,.51],in:[78,22,.8],se:[111,8,.62],af:[19,3,.42],am:[-82,13,.37],oc:[157,-18,.46]};
  const cities=W.cities.filter(c=>c.type!=='n' && c.label && c.label!=='·');
  const locale=()=>document.documentElement.lang;
  const regionOf=new Map(), localities=new Map(), namedTowns=new Map();
  const searchSites59={"江南":[1645.5,1661.93,2.6,[1645.5,118.32,32.65]],"江南左司":[1661.93,1667.62,2.6,[1661.93,117.49,32.38]],"江南右司":[1661.93,1667.62,2.6,[1661.93,119.31,31.735]],"安徽":[1667.62,1723,2.6,[1667.62,117.49,32.38]],"江苏":[1667.62,1723,2.6,[1667.62,119.31,31.735]],"湖广左司":[1664.32,1667.62,2.6,[1664.32,112.94,30.78]],"湖北":[1667.62,1723,2.6,[1667.62,112.94,30.78]],"湖广右司":[1664.32,1667.62,2.6,[1664.32,111.97,28.04]],"湖南":[1667.62,1723,2.6,[1667.62,111.97,28.04]],"陕西左司":[1664.32,1667.62,2.6,[1664.32,109.28,35.37]],"陕西右司":[1664.32,1667.62,2.6,[1664.32,105.23,35.71]],"巩昌司":[1667.62,1668,2.6,[1667.62,105.23,35.71]],"甘肃":[1668,1723,2.6,[1668,105.23,35.71]],"辽阳府":[1653.91,1657.36,3.6,[1653.91,122.64,41.08]],"奉天府":[1657.36,1723,3.6,[1657.36,122.64,41.08]],"广宁府":[1664.51,1665,3.6,[1664.51,121.84,41.135]],"锦州府":[1665,1723,3.6,[1665,121.84,41.135]],"宁古塔将军":[1662,1723,2.6,[1662,129.56,44.89],[1676,126.7,44.08]],"黑龙江将军":[1683.9,1723,2.6,[1683.9,127.32,50.69],[1690,125.32,49.32],[1699,124.13,47.21]],"河西边外":[1571,1637.15,2.6,[1571,102.36,41.19]],"西套诸部":[1637.15,1686,2.6,[1637.15,102.36,41.19]],"额济讷河":[1686,1723,2.6,[1686,99.16,41.68]],"阿拉善旗":[1697.77,1723,2.6,[1697.77,104.39,40.48]],"三藩":[1673.99,1681.93,1.45,[1673.99,110.3,25.3],[1678.22,112.61,26.89],[1678.855,106.71,26.58],[1680.86,102.71,25.04]],"丽江木氏土司":[1617,1635,2.4,[1617,100.23,26.87]],"鲁王监国":[1645.63,1646.54,3.6,[1645.63,120.58,30]],"隆武朝廷":[1645.63,1646.76,3.6,[1645.63,119.3,26.08],[1646.7,116.36,25.84]],"绍武朝廷":[1646.948,1647.054,4.2,[1646.948,113.26,23.13]],"永历朝廷":[1646.978,1662.42,3.2,[1646.978,112.46,23.05]],"山西义军":[1649.121,1649.886,2.9,[1649.121,112.73,38.42],[1649.431,112.55,37.42]],"宽甸诸寨":[1571,1723,3.6,[1571,124.78,40.73]],"蓟北诸部":[1571,1636.37,2.6,[1571,117.85,41.1]],"拉科齐军":[1703.46,1711.327,2.1,[1703.46,23.22,48.82],[1705.72,19.9,48.3]],"明正土司":[1666,1701.137,3.1,[1666,101.9,30.05]]};
  // 地区清单里的名称包括 @ 之后的分区。先比全名，同一键有多地时取距本区最近者。
  function townInRegion(key,region){
    const choices=namedTowns.get(key)||localities.get(key);
    if(!choices?.length)return;
    if(choices.length===1)return choices[0];
    const [x,y]=region.at, rad=Math.PI/180;
    const distance=c=>Math.sin((c.lat-y)*rad/2)**2+Math.cos(y*rad)*Math.cos(c.lat*rad)*Math.sin((c.lon-x)*rad/2)**2;
    return choices.reduce((a,c)=>distance(c)<distance(a)?c:a);
  }
  const regionTowns=r=>[...new Set((r.c||[]).map(key=>townInRegion(key,r)).filter(Boolean))];
  for(const [id,r] of Object.entries(MREG))for(const key of r.c)regionOf.set(key,id);
  for(const c of cities) {
    if(!localities.has(c.label))localities.set(c.label,[]);
    localities.get(c.label).push(c);
    if(!namedTowns.has(c.name))namedTowns.set(c.name,[]);
    namedTowns.get(c.name).push(c);
  }
  const regName=c=>MREG[regionOf.get(c.name)]?.n || ZONES.find(z=>z[0]===W.zoneOf(c.lon,c.lat))?.[1] || '';
  const placeName=(c,d)=>M.pname(c.label,c.name,c.lon,c.lat,d);
  const cityName=(c,d)=>c.was && d<c.was[1]?c.was[0]:placeName(c,d);
  const keyOfYear=(s,d)=>Number(String(s).match(/(\d{4})年/)?.[1])||dateYear(d);
  const aliases=(a)=>a.flat().filter(x=>typeof x==='string'&&x);
  // 一条对应一张原卡。索引按需建立，在换语言时才重建。
  let rows=null,langKey='',places,english=null,loading=false;
  const englishName=(key)=>window.LANG?.en?.d.get(key);
  function index(){
    const tx=window.TX?.[M.lang()],lib=window.TXMAP;
    const key=locale()+(window.LANG?.en?' en':'')+(tx && lib?' tx':'');
    if(rows && key===langKey)return rows;
    rows=[];places=new Map();langKey=key;
    function add(kind,name,q,props={}){
      const row={kind,group:kinds[kind]||kind,q,name,...props};
      const names=aliases([name,tr(name),alias[name]||[],row.alias||[],englishName(name)]);
      const fields=aliases(row.info||[]);
      row.keys=[...new Set(names.map(norm).filter(Boolean))];
      row.head=norm(name);row.local=norm(tr(name));
      row.context=fields.flatMap(s=>[s,window.LANG?.[M.lang()]?.d.get(s),englishName(s)]).filter(Boolean).map(norm).join('|');
      const x=row.body||'';
      // 部分政权和城邑按时期换正文。检索时保留各段的起讫时间，点开读同一段。
      if(Array.isArray(x)){
        row.sections=x.map(([a,s],i)=>({a,b:x[i+1]?.[0]||1723,s,
          key:norm(s)+'|'+norm(window.LANG?.[M.lang()]?.d.get(s))}));
        row.prose=row.sections.map(part=>part.key).join('|');
      }else row.prose=x?norm(x)+'|'+norm(window.LANG?.[M.lang()]?.d.get(x)):'';
      rows.push(row);return row;
    }
    const codes=new Map(), labels=new Map();
    for(const [id,n] of ZONES)if(centres[id])add('region',n,{at:centres[id],n},{id,zone:true,options:[]});
    for(const c of W.cities){
      if(c.name==='·')continue;
      const times=c.hist||[];
      for(let j=0;j<times.length;j++){
        const [a,k]=times[j],b=times[j+1]?.[0]||1723;
        if(k==='-'||!k)continue;
        if(!codes.has(k))codes.set(k,[]);
        codes.get(k).push({c,a:a||1571,b});
      }
    }
    for(const c of cities){
      const tag=c.name.split('@')[1],rn=regName(c),name=placeName(c);
      // 与卡片一样用原名和经纬度取正文，避免把日本松江和南直隶松江混在一起。
      const tile=tx?.t?.[c.name]?.find(v=>Math.abs(v[0]-c.lon)<.6 && Math.abs(v[1]-c.lat)<.6);
      const town=tile?null:TOWNS[c.name]||TOWNS[c.label];
      const region=tag||rn;
      places.set(c,add('city',name,c,{
        alias:[c.label,c.was?.[0],...(M.townNames59?.(c.name)||[]),...split(town?.own),...(alias[c.label]||[]),englishName(c.name),englishName(c.label)],
        info:[rn,tag,region+c.label, ZONES.find(z=>z[0]===W.zoneOf(c.lon,c.lat))?.[1]],
        region,body:[TOWNS[c.name]?.brief?.[0]||town?.brief?.[0]||'',tile?.[2]||town?.x||''].flat(Infinity).join(' '),rank:c.rank
      }));
    }
    for(const [name,lo,la,size,a,b] of WLABELS){
      const k=M.cards.find(name);
      if(!k||b<1571||a>=1723)continue;
      if(!labels.has(k))labels.set(k,[]);
      labels.get(k).push({at:[lo,la],name,size,a:a||1571,b:b||1723});
    }
    const nations=new Map();
    for(const [name,q] of Object.entries(CARDS)){
      const labs=labels.get(name)||[], caps=[];
      if(name==='南明'){
        const start=q.cap.find(([a,n])=>a>=1644 && n==='南京');
        const seat=localities.get('南京')?.[0];
        if(start && seat)labs.push({name,at:[seat.lon,seat.lat],a:start[0],b:W.china[M.idx.guitai].d,size:11,capital:true});
      }
      for(const [a,title] of q.cap||[]){
        const n=title.split(/[（、，至 ]/)[0], c=localities.get(n)?.[0]||(n.startsWith('台湾') && localities.get('台湾')?.[0]);
        if(c)caps.push({a,c});
      }
      const seats=(q.code||[]).flatMap(k=>codes.get(k)||[]);
      const c=W.cities.find(c=>c.name===name);
      const region=Object.values(MREG).find(r=>r.n.includes(name));
      const site=Object.hasOwn(searchSites59,name)?searchSites59[name]:null; const fallback=site?site[3].slice(1):c?[c.lon,c.lat]:region?.at;
      const nation=add('nation',name,q,{labs,caps,seats,fallback,site,alias:[q.full,...split(q.own),...(q.also||[]),...labs.map(l=>l.name)],info:[...(q.cap||[]).map(t=>t[1])],body:tx?.c?.[name]||q.x});
      nations.set(name,nation);
      if(!labs.length&&!caps.length&&!seats.length&&!fallback)console.warn('待核对国名坐标',nation.name);
    }
    for(const [id,r] of Object.entries(MREG)){
      const options=['pop','culture','eco','faith'].filter(k=>MODES[k]&&(k==='pop'||MODES[k].of?.[id]!=null));
      add('region',r.n,r,{id,options,info:[],alias:id==='cn_bzl'?['直隶']:[]});
    }
    // 没有独立国名卡的藩邦，归到实际有过该政权的治所，点开看沿革。
    for(const [k,v] of Object.entries(W.POL)){
      if(!v.name || M.cards.find(v.name))continue;
      const loc=(codes.get(k)||[]).filter(t=>places.has(t.c)).sort((a,b)=>Number(!!b.c.seat)-Number(!!a.c.seat)||a.c.rank-b.c.rank)[0];
      if(!loc)continue;
      const item=places.get(loc.c);
      (item.polities??=[]).push({...loc,n:v.name,key:norm(v.name),local:norm(tr(v.name))});
    }
    for(const p of M.people.all){
      const q=p.q;
      add('person',p.n,p,{alias:split(q.own),info:[q.p,q.kind,q.sub],body:q.x||q.sub});
    }
    // 附载的小传与独立人物卡重名时，沿用有生平轨迹的独立卡。
    if(tx && lib){
      const names=new Set(M.people.all.map(p=>p.n)),linked=new Map();
      for(const [k,ids] of Object.entries(lib.at)){
        const [n,x,y]=k.split('|');
        const town=cities.find(c=>c.name===n && Math.abs(c.lon-x)<.6 && Math.abs(c.lat-y)<.6);
        if(!town)continue;
        for(const i of ids){
          if(!linked.has(i))linked.set(i,[]);
          linked.get(i).push(places.get(town));
        }
      }
      for(const [i,q] of tx.p.entries()){
        if(names.has(lib.who[i]))continue;
        const refs=linked.get(i)||[];
        add('bio',q[0],q,{i,refs,alias:[lib.who[i]],info:refs.map(r=>r.name),body:q[1],src:lib.ps[i]});
      }
      const links=new Map();
      for(const [n,lists] of Object.entries(lib.nat)){
        if(!nations.has(n))continue;
        lists.forEach((ids,i)=>ids.forEach(id=>{
          if(!links.has(id))links.set(id,{field:i?'culture':'faith',refs:[]});
          links.get(id).refs.push(nations.get(n));
        }));
      }
      for(const [id,q] of Object.entries(tx.h)){
        const {field,refs}=links.get(id)||{field:'culture',refs:[]};
        add('topic',q[0],q,{id,refs,field,alias:field==='culture'&&!q[0].endsWith('文化')?[q[0]+'文化']:[],body:q[1],src:lib.hs[id],icon:'m_'+field});
      }
    }
    for(const w of W.deeds)add('event',w.t,w,{alias:[w.h],info:[w.p,w.r,w.vs,w.g,...(w.a||[]).map(a=>a[1])],d:w.d,date:w.g,body:w.x});
    for(const b of M.battle.list){
      const w=W.china[M.idx[b.id]]||W.news.find(w=>w.b===b.id);
      const date=b.ad||b.date, d=w?.d||keyOfYear(date,0)+((Number(date.match(/(\d+)月/)?.[1])||6)-.5)/12;
      add('battle',b.name,b,{d,date,w,info:[b.date,w?.p,...Object.values(b.units||{}).map(u=>u.n)],body:b.sum});
    }
    for(const f of FIGHTS)add('battle',f.n,f,{d:f.d,fight:true,info:[...f.a.slice(1),...f.b.slice(1)],body:f.x});
    for(const q of WARS)add('war',q.n,q,{span:q.d,body:q.x});
    for(const q of STORIES){
      const l=M.taleOf(q.id);
      add('tale',q.t,q,{info:[q.n,q.at,q.r,q.g],span:l?.slice(2,4),body:q.x});
    }
    for(const q of M.view.list)add('view',q.t,q,{d:q.d,date:q.g,info:[q.at,q.city,q.r],body:q.x});
    for(const q of VOYAGES)add('voyage',q.n,q,{span:q.d,info:[q.by,q.who,q.ships,...q.legs.map(l=>l.h)],body:q.x});
    for(const q of TRADE)add('trade',q.n,q,{span:q.d,info:[q.k,...(q.goods||[])],body:q.x});
    for(const q of W.routes)add('trade',q.name,q,{old:true,span:[q.a,q.b],info:[q.n,q.long],body:q.long});
    for(const layer of ['eco','faith'])for(const q of MODES[layer].marks||[])
      add('layer',q.n,q,{layer,span:q.d,info:[q.k,MODES[layer].t],body:q.x,icon:'m_'+layer});
    return rows;
  }

  // 沿用政权卡的年号起点。以年份检索，仍保留岁末跨公历年的原始纪年。
  const reignYears=new Map();
  for(const [name,end] of [['大明',W.china[M.idx.end].d],['大清',1723]]){
    const eras=CARDS[name].era;
    for(let j=0;j<eras.length;j++){
      const [a,era]=eras[j],b=eras[j+1]?.[0]||end;
      for(let y=Math.max(1571,dateYear(a));y<=Math.min(1722,dateYear(b));y++){
        // 政权卡里正月改元的条目在一季度，泰昌、隆武、崇德则是同年先后用过两个年号。
        if(y===dateYear(b) && b%1<.25 && j+1<eras.length)break;
        const n=y-dateYear(a)+1,c='一二三四五六七八九';
        const t=n<10?c[n-1]:(n>=20?c[Math.floor(n/10)-1]:'')+'十'+(c[n%10-1]||'');
        const value={y,d:Math.max(y+.5/12,a),info:era+(n===1?'元':t)+'年'};
        for(const suffix of [n,t,n===1?'元':t])reignYears.set(norm(era+suffix),value);
      }
    }
  }
  // 年份单查可直接移动时间线，合查时只取该年的史事、战场和行程。
  function parse(text){
    let s=text.normalize('NFKC').trim().replace(/[〇零一二三四五六七八九]{4}(?=年|$|\s)/g,v=>Array.from(v,x=>String(Math.max(0,'〇一二三四五六七八九'.indexOf(x)))).join(''));
    const match=s.match(/(?<!\d)(\d{4})(?!\d)(?:\s*(?:年|년|[-/.])\s*(?:(\d{1,2})(?:月|월|[-/.])?(?:(\d{1,2})[日일]?)?)?)?/u);
    let y,mo,day;
    if(match){y=+match[1];mo=+match[2]||0;day=+match[3]||0;s=s.replace(match[0],' ');}
    const tokens=s.split(/[\s,，、]+/).map(norm).filter(Boolean);
    const invalid=!!match&&(y<1571||y>1722||mo>12||(match[2]&&mo===0)||(match[3]&&(day===0||day>new Date(Date.UTC(y,mo,0)).getUTCDate())));
    const d=y?y+(mo?mo-1+(day?Math.min(.99,(day-1)/31):.5):.5)/12:0;
    if(!match){
      const term=s.match(/[\u4e00-\u9fff]{2}(?:元|[一二三四五六七八九十]{1,3}|\d{1,2})年?(?=$|\s|[,，、])/u);
      const reign=term && reignYears.get(norm(term[0].replace(/年$/,'')));
      if(reign)return {...reign,tokens:s.replace(term[0],' ').split(/[\s,，、]+/).map(norm).filter(Boolean)};
    }
    return {y,mo,day,d,tokens,invalid};
  }
  const dayOf=(r)=>+r.date?.match(/(\d+)日/)?.[1]||0;
  const monthOf=r=>+r.date?.match(/(\d+)月/)?.[1]||Math.floor((r.d%1+1e-6)*12)+1;
  const spans=(l,y,mo)=>l && (mo?l[0]<y+mo/12 && l[1]>=y+(mo-1)/12 : l[0]<y+1 && l[1]>=y);
  const inside=(a,b,d)=>d>=a && d<b;
  function matchesDate(r,p){
    if(!p.y)return true;
    if(p.info && r.kind==='event' && r.q.r?.includes(p.info))return true;
    if(r.d)return dateYear(r.d)===p.y && (!p.mo||p.mo===monthOf(r)) && (!p.day||p.day===dayOf(r));
    if(!p.tokens.length)return false;
    if(r.span)return spans(r.span,p.y,p.mo);
    if(r.kind==='person')return spans([r.q.born,r.q.end],p.y,p.mo);
    if(r.kind==='city')return !(r.q.from>=p.y+(p.mo?p.mo/12:1));
    if(r.kind==='nation'&&r.site&&r.q.fs54)return r.site[0]<p.y+(p.mo?p.mo/12:1)&&r.site[1]>p.y+(p.mo?(p.mo-1)/12:0);
    if(r.kind==='nation'&&r.labs.length)return r.labs.some(l=>spans([l.a,l.b],p.y,p.mo));
    return true;
  }
  // 干支和地图年份用同一算法。同一干支在本图可能出现两次，两年都列出。
  const cyclical=y=>'甲乙丙丁戊己庚辛壬癸'[(y-4)%10]+'子丑寅卯辰巳午未申酉戌亥'[(y-4)%12];
  function byCycle(query){
    const pairOnly=query===norm('两度甲申')||query===norm(say('twins'));const tag=(pairOnly?'甲申':query).replace(/年$/,'');
    if(tag.length!==2||!'甲乙丙丁戊己庚辛壬癸'.includes(tag[0]))return [];
    const years=[];
    for(let y=1571;y<=1722;y++){
      if(cyclical(y)!==tag||pairOnly&&y!==1584&&y!==1644)continue;
      const d=y+.5/12,saved={y,d,tokens:[]};
      const info=W.china.filter(w=>dateYear(w.d)===y).map(w=>w.r?.split('　').at(-1)?.match(/^.{2,3}?[元一二三四五六七八九十]+年/)?.[0])
        .find(n=>n && reignYears.get(norm(n.slice(0,-1)))?.y===y);
      years.push({r:{kind:'year',group:'year',d,cycle:tag,info:info||(y===1704?'康熙四十三年':'')},saved,score:-1});
    }
    return years;
  }
  function find(text){
    const p=parse(text), hits=[];
    if(p.invalid)return {hits,p};
    const query=p.tokens.join('');
    if(!p.y && query)hits.push(...byCycle(query));
    if(!query && p.y && !p.day)hits.push({r:{kind:'year',group:'year',d:p.d,info:p.info,cycle:p.info?cyclical(p.y):''},score:-1});
    for(const r of index()){
      if(!matchesDate(r,p))continue;
      if(!query && !p.y)continue;
      let score=0,pol=null,body=false,section=null;
      if(query){
        if(r.head===query || r.local===query)score=0;
        else if(r.keys.includes(query))score=1;
        else{
          for(const t of p.tokens){
            if(r.keys.some(s=>s.startsWith(t)))score+=3;
            else if(r.keys.some(s=>s.includes(t)))score+=5;
            else if(r.polities && (pol=r.polities.find(x=>(x.key.includes(t)||x.local.includes(t))&&(!p.y||spans([x.a,x.b],p.y,p.mo)))))score+=pol.key===t||pol.local===t?2:7;
            else if(t.length>=2 && r.context.includes(t))score+=9;
            else if(t.length>=2 && r.prose.includes(t)){
              if(r.sections){
                const matches=r.sections.filter(s=>(!section||s===section) && s.key.includes(t) && (!p.y||spans([s.a,s.b],p.y,p.mo)));
                section=matches.find(s=>inside(s.a,s.b,p.d||now()))||matches[0];
                if(!section){score=Infinity;break;}
              }
              score+=17;body=true;
            }
            else{score=Infinity;break;}
          }
        }
      }
      if(!Number.isFinite(score))continue;
      if(body && ['nation','city','bio','topic'].includes(r.kind))score+=4;
      if(p.y && query && !r.d)score+=r.kind==='city'||r.kind==='person'||r.kind==='nation'?6:10;
      if(r.kind==='region' && r.zone && score===0)score=-.5;
      hits.push({r,score,pol,body,section});
    }
    const order={year:-1,event:0,city:1,nation:2,person:3,battle:4,war:5,view:6,tale:7,region:8,voyage:9,trade:10,layer:11,bio:3,topic:11};
    // 同一史事有演示、有实景时仍分别保留入口，按种类标明。
    hits.sort((a,b)=>Number(a.body||false)-Number(b.body||false)||a.score-b.score || (p.y?(a.r.d||a.r.span?.[0]||Infinity)-(b.r.d||b.r.span?.[0]||Infinity):0)
      ||order[a.r.kind]-order[b.r.kind]||((a.r.rank??0)-(b.r.rank??0))||(a.r.d||0)-(b.r.d||0));
    if(!hits.length && p.day && !query)hits.push({r:{kind:'year',group:'year',d:p.d},score:-1});
    return {hits,p};
  }
  // 查拉丁字母时才借用站内的英文译名。失败时仍能查原名和已经加载的语言。
  function checkEnglish(s){
    if(!/[a-z]/i.test(s)||english||window.LANG?.en||M.lang()==='en')return;
    loading=true;
    const done=()=>{
      loading=false;
      // 本轮重绘不再发起同一个失败请求。下一次输入、重开搜索仍可重试。
      try { if(box.open)render(); } finally { english=null; }
    };
    if(window.KAI?.language){
      english=window.KAI.language('en');
      english.then(done,done);
      return;
    }
    english=el('script');
    english.src='lang_en.js';english.onload=done;english.onerror=done;
    if($('lang_en'))english.textContent=$('lang_en').textContent;
    if(english.textContent){english.removeAttribute('src');document.head.append(english);done();}
    else document.head.append(english);
  }
  const now=()=>M.nowDate();
  const bound=d=>M.clamp(d,M.EV[0].d,M.EV.at(-1).d);
  const forSpan=(s,t)=>!s||inside(s[0],s[1],t)?t:Math.max(s[0],Math.min(t,s[1]-.025));
  function country(r,t,explicit=false){
    if(r.site){
      const [a,b,z,...positions]=r.site;
      const d=explicit?t:forSpan([a,b],t);
      if(r.name==='永历朝廷'){
        const seal=window.SEALS?.find(s=>s.t[0][2]==='永历'&&s.p[0][2]==='肇庆');
        const tick=M.pAt(d);
        const key=seal?.p.filter(v=>M.idx[v[0]]+v[1]<=tick+1e-7&&v[2]).at(-1)?.[2];
        const seat=namedTowns.get(key)?.[0]||W.cities.find(c=>c.name===key);
        if(seat)return {at:[seat.lon,seat.lat],d,z};
      }
      const point=positions.filter(v=>v[0]<=d).at(-1)||positions[0];
      return {at:point.slice(1),d,z};
    }
    const active=r.labs.filter(z=>inside(z.a,z.b,t));
    const l=active.sort((a,b)=>(b.name===r.name)-(a.name===r.name)||b.size-a.size)[0]
      || r.labs.slice().sort((a,b)=>Math.abs(forSpan([a.a,a.b],t)-t)-Math.abs(forSpan([b.a,b.b],t)-t))[0];
    if(l && !l.capital)return {at:l.at,d:forSpan([l.a,l.b],t),z:M.clamp(18/l.size,.65,2.4)};
    if(l?.capital)t=forSpan([l.a,l.b],t);
    const cap=r.caps.filter(q=>q.a<=t).at(-1)||r.caps[0];
    if(cap)return {at:[cap.c.lon,cap.c.lat],d:Math.max(t,cap.a),z:2.6};
    const seat=r.seats.find(q=>inside(q.a,q.b,t))||r.seats[0];
    if(seat)return {at:[seat.c.lon,seat.c.lat],d:forSpan([seat.a,seat.b],t),z:1.5};
    return {at:r.fallback,d:t,z:1.3};
  }
  function cityDate(c,p,pol){
    let d=Math.max(c.from||0,p.d||now());
    if(pol)d=forSpan([pol.a,pol.b],d);
    if(c.was && !p.y && p.tokens.length){
      const t=p.tokens.join('');
      if([norm(c.was[0]),norm(tr(c.was[0]))].includes(t))d=Math.max(c.from||0,Math.min(d,c.was[1]-.05));
      else if([norm(c.label),norm(tr(placeName(c)))].includes(t))d=Math.max(d,c.was[1]+.01);
    }
    return bound(d);
  }
  const compose=(...values)=>values.filter(Boolean).join(M.lang()==='zh'||M.lang()==='ja'?'　':'  ');
  const timeLabel=p=>p.mo?H.date(p.d):year(p.y);
  function detail(hit,p){
    const {r,pol}=hit,q=r.q,k=r.kind;
    let title=tr(r.name),note='',kind=M.lang()==='en'?({person:'Person',event:'Event',battle:'Battle',tale:'Scene',voyage:'Voyage',layer:'Theme'})[k]||say(k):say(k);
    switch(k){
      case 'year':
        title=say('jump',timeLabel(p));
        if(r.cycle)note=compose(tr(r.cycle+'年'),M.lang()==='zh'?tr(r.info):'');
        break;
      case 'city':{
        const d=cityDate(q,p,pol), n=cityName(q,d);
        title=tr(n);
        const old=q.was && tr(n===q.was[0]?placeName(q):q.was[0]);
        const extra=q.from && now()<q.from?say('last',year(q.from)):'';
        note=compose(tr(r.region),pol?tr(pol.n):old||extra);
        if(!note)note=tr(regName(q));
        break;
      }
      case 'region':
        note=r.zone?'':regionTowns(q).slice(0,3).map(c=>tr(cityName(c,p.d||now()))).join(M.lang()==='en'?', ':'、');
        break;
      case 'nation':note=tr(q.full);if(!note||note===title)note=split(q.own).find(x=>norm(x)!==norm(title))||'';break;
      case 'person':note=compose(years(...q.q.y),tr(q.q.kind||q.q.p));break;
      case 'event':note=compose(tr(q.g),tr(q.p));break;
      case 'battle':
        if(M.battle.list.some(b=>b.name===r.name)&&FIGHTS.some(f=>f.n===r.name)){
          kind=r.fight?M.ux.t('战役简介','Battle summary','戦いの概要','전투 개요'):M.ux.t('战役演示','Battle replay','戦闘再現','전투 재현');
        }
        note=compose(r.date?tr(r.date):H.date(r.d),tr(r.w?.p));break;
      case 'bio':case 'topic':
        if(k==='topic')kind=say(r.field);
        note=r.refs.slice(0,3).map(o=>tr(o.name)).join(M.lang()==='en'?', ':'、')+(r.refs.length>3?'…':'');
        break;
      case 'war':note=years(...r.span);break;
      case 'tale':case 'view':note=compose(tr(q.at),tr(q.g));break;
      case 'voyage':note=compose(years(...r.span),tr(q.who||q.by));break;
      case 'trade':note=r.old?tr(q.long.split('　').at(-1)):tr(q.k||(q.goods||[]).join('、'));break;
      case 'layer':note=compose(tr(MODES[r.layer].t),tr(q.k));break;
    }
    if(hit.body && r.body){
      const prose=hit.section?.s||r.body;
      const s=window.LANG?.[M.lang()]?.d.get(prose)||prose, token=p.tokens.find(t=>norm(s).includes(t));
      if(token){
        const text=M.lang()==='zh'?M.han(s):s;
        const idx=Array.from(text).findIndex((_,i)=>norm(text.slice(i,i+token.length))===token);
        if(idx>=0){
          const before=text.slice(0,idx), start=Math.max(before.lastIndexOf('。')+1,before.lastIndexOf('，')+1,idx-6);
          const piece=text.slice(start,idx+34).split(/[。\n]/)[0];
          note=(start===idx-6?'…':'')+piece;
          hit.highlight=text.slice(idx,idx+token.length);
        }
      }
    }
    return {title,note,kind};
  }

  const wrap=lon=>((lon+180)%360+360)%360-180;
  const tripPoint=q=>{
    if(q.at)return q.at;
    if(q.path)return q.path[Math.floor(q.path.length/2)];
    const [x,y]=q.q[Math.floor(q.q.length/2)], [l,p]=M.inv(x*5,y*5);
    return [wrap(108+l*180/Math.PI),p*180/Math.PI];
  };
  function regionCard(r,d){
    const q=r.q, at=M.proj(...q.at),dl=el('dl');
    const add=(term,links)=>{if(!links.length)return;const dd=el('dd');dd.append(...links);dl.append(el('dt','',term),dd);};
    const towns=regionTowns(q).filter(c=>!(c.from>d)).slice(0,12);
    add(say('city'),towns.map(c=>btn(cityName(c,d),()=>navigate({r:places.get(c)},{}),'lk')));
    const articles=W.deeds.filter(w=>r.zone?w.rg===r.id:towns.some(c=>w.p?.split('　').includes(c.label)));
    for(const w of articles.sort((a,b)=>Math.abs(a.d-d)-Math.abs(b.d-d)).slice(0,4).sort((a,b)=>a.d-b.d))
      add(w.g,[btn(w.t,()=>navigate({r:{kind:'event',q:w}},{}),'lk')]);
    const foot=r.options.map(id=>btn(MODES[id].t,()=>{
      A.close(1);M.mode.use(id);M.mode.regCard({reg:r.id});
      if(A.cur)A.cur.at={w:at};M.dirty();
    },'m'));
    if(dl.childElementCount||foot.length)A.open({key:'n:'+q.n,share59:'r:'+(r.zone?'zone:':'area:')+r.id,g:say('region'),t:q.n,at:{w:at},body:[dl],foot});
  }
  function openArticle59(r){
    const k=r.kind,q=r.q;

          const link=item=>btn(item.name,()=>navigate({r:item},{}),'lk');
          const refs=r.refs.slice(0,6).map(link);
          if(r.refs.length>6){
            let shown=6;
            const more=btn(say('more'),()=>{
              more.before(...r.refs.slice(shown,shown+12).map(link));
              shown+=12;if(shown>=r.refs.length)more.remove();
              A.dirty=true;M.dirty();
            },'lk');
            refs.push(more);
          }
          A.searchArticle(k==='bio'?'人物':r.field==='culture'?'文化':'宗教',q,r.src,refs,k==='bio'?'城邑':'政权');
    if(A.cur?.key?.startsWith('h:'))A.cur.share59='h:'+(k==='bio'?'bio:'+r.i:'topic:'+r.id);
  }
  function reopen59(key,at){
    const tag=key.slice(2), split=tag.indexOf(':'), type=tag.slice(0,split), id=tag.slice(split+1);
    let fn;
    if(key[0]==='h'){
      const tx=window.TX?.[M.lang()];
      if(!tx||!window.TXMAP)return false;
      const r=index().find(r=>r.kind==='bio'&&(type==='bio'?String(r.i)===id:r.name===tag)
        ||r.kind==='topic'&&(type==='topic'?r.id===id:r.name===tag));
      if(r)fn=()=>openArticle59(r);
      else if(type==='bio'&&/^[0-9]+$/.test(id)&&tx.p[Number(id)])fn=()=>M.cards.bio(Number(id));
    }else if(key[0]==='r'){
      if(type==='area'||type==='zone'){
        const r=index().find(r=>r.kind==='region'&&!!r.zone===(type==='zone')&&r.id===id);
        if(r)fn=()=>regionCard(r,now());
      }else if(type==='trade'){
        const q=TRADE.find(q=>q.n===id);if(q)fn=()=>M.mode.laneCard(q);
      }else if(type==='war'){
        const q=WARS.find(q=>String(q.id)===id);if(q)fn=()=>M.mode.warCard(q);
      }else if(type==='eco'||type==='faith'){
        const items=MODES[type].marks.filter(q=>q.n===id);
        const dist=q=>at&&q.at?Math.hypot(q.at[0]-at[0],q.at[1]-at[1]):0;
        const q=items.sort((a,b)=>dist(a)-dist(b))[0];if(q)fn=()=>M.mode.note(q.k,q.n,q.x,q.s);
      }
    }else if(key[0]==='n'){
      // 兼容旧分区和简卡，只有其余旧式地图注记仍交给图层取点。
      const fight=FIGHTS.find(q=>tag===q.n+Math.floor(q.d)+'年'+Math.floor(q.d%1*12+1.001)+'月');
      if(fight)fn=()=>M.war.fight(fight);
      else if(Object.values(MREG).some(q=>q.n===tag)||ZONES.some(q=>q[1]===tag)){
        const r=index().find(r=>r.kind==='region'&&r.name===tag);
        if(r)fn=()=>regionCard(r,now());
      }
    }
    if(!fn)return false;
    A.fly=true;try{fn();}finally{A.fly=false;}
    if(A.cur){
      if(key[0]==='r')A.cur.share59=key;
      if(at)A.cur.at={...A.cur.at,w:M.proj(...at)};
      A.dirty=true;M.dirty();
    }
    return true;
  }
  let afterMap;
  // 只让选中的内容改变镜头。按年份跳转时保留眼前的地方与图层。
  function navigate(hit,p){
    const {r,pol}=hit,q=r.q,k=r.kind, t=p.d||now();
    afterMap?.();afterMap=null;
    M.pause();A.next='';clearTimeout(A.openTimer);A.close(1);
    if(M.people?.sel)M.people.drop();
    M.setFollow(false);
    if(k==='year'){M.seek(M.pAt(bound(p.d)));M.dirty();return;}
    if(k==='event'){M.visit(q);A.openNow();return;}
    if(k==='person'&&!p.y){A.toPerson(q.n);return;}
    if(k==='tale'&&!p.y){A.toTale(q);return;}
    let at,d=forSpan(r.span,t),z=2.8,layer,openCard;
    switch(k){
      case 'city':
        at=[q.lon,q.lat];d=cityDate(q,p,pol);z=M.clamp(M.cam.z,3.1,6.2);
        openCard=()=>W.history(q,...H.xy(...at));
        break;
      case 'nation':
        ({at,d,z}=country(r,r.name==='南明' && p.tokens?.includes('明郑') && !p.y?Math.max(t,W.china[M.idx.end].d+.01):t,!!p.y&&!r.q.fs54));
        openCard=()=>M.cards.show(r.name);
        break;
      case 'region':
        at=q.at;z=r.zone?at[2]:M.clamp(29/(q.a||15),.75,3.4);
        openCard=()=>regionCard(r,d);
        break;
      case 'person':
        d=M.clamp(d,q.born,q.end);
        at=M.people.where(q,d)||[q.s[0].lo,q.s[0].la];q.w=null;
        openCard=()=>A.person(q.n);
        break;
      case 'bio':case 'topic':{
        // 若一条介绍关联多地，保留当前视角，供读者自己选地点。
        const article=()=>openArticle59(r);
        if(r.refs.length!==1){article();return;}
        const ref=r.refs[0];
        if(k==='bio'){at=[ref.q.lon,ref.q.lat];z=3.1;d=Math.max(t,ref.q.from||0);}
        else ({at,d,z}=country(ref,t));
        openCard=article;break;
      }
      case 'battle':
        at=q.at;d=r.d;
        if(r.w)M.visit(r.w);
        openCard=()=>r.fight?M.war.fight(q):M.war.battle(q.id);
        break;
      case 'war':
        layer='war';at=q.at;z=1.6;
        openCard=()=>M.mode.warCard(q);
        break;
      case 'tale':{
        const c=W.cities.find(c=>c.tale?.some(t=>t.id===q.id))||q.node;
        at=[c.lon,c.lat];openCard=()=>A.tale(q.id);break;
      }
      case 'view':
        d=q.d;at=q.ll;z=4.5;openCard=()=>M.view.card(q.id);
        break;
      case 'voyage':
        at=[wrap(q.path[0][0]),q.path[0][1]];d=p.y?d:q.d[0];z=1.7;
        openCard=()=>M.onmap.trip(q);
        break;
      case 'trade':
        layer='trade';at=tripPoint(q);z=q.at?2.5:.9;
        openCard=()=>r.old?M.onmap.lane(q,M.proj(...at)):M.mode.laneCard(q);
        break;
      case 'layer':
        layer=r.layer;at=q.at;
        openCard=()=>M.mode.note(q.k,q.n,q.x,q.s);
        break;
    }
    if(!at||!at.slice(0,2).every(Number.isFinite)){
      if(openCard && ['nation','topic','bio'].includes(k)){openCard();M.dirty();}
      return;
    }
    if(hit.section)d=forSpan([hit.section.a,hit.section.b],d);
    if(layer && M.mode.id!==layer)M.mode.use(layer);
    M.goto(wrap(at[0]),at[1],z,bound(d));
    // 国名、战争和专题卡平时取鼠标落点。搜索时改接所选地点，镜头停稳再展开。
    const placeCard=()=>{
      A.fly=true;
      try{openCard();}finally{A.fly=false;}
      if(A.cur){
        if(k==='trade'&&!r.old)A.cur.share59='r:trade:'+q.n;
        if(k==='war'&&q.id!=null)A.cur.share59='r:war:'+q.id;
        if(k==='layer')A.cur.share59='r:'+r.layer+':'+q.n;
        A.cur.at={...A.cur.at,w:M.proj(wrap(at[0]),at[1])};
        A.cur.wait=true;A.dirty=true;
      }
      M.dirty();
    };
    // 地图在绘制时才按新年份切换城名、归属与分期正文。沿革卡须在这一帧之后读取。
    if(k==='city'||(k==='nation'&&(hit.section||r.site))){
      afterMap=H.onDraw(()=>{
        afterMap();afterMap=null;
        if(!ready() || M.playing || (A.cur && !A.cur.auto))return;
        if(A.cur)A.close(1);
        placeCard();
      });
      M.dirty();
    }else placeCard();
  }
  const recent=[];
  let filter='all',parsed={},options=[],active=-1,count=0,rendered=0,composing=false;
  const batch=36;
  function choose(i){
    const hit=options[i];
    if(!hit)return;
    const p=hit.saved||parsed;
    const j=recent.findIndex(v=>v.r.q===hit.r.q&&v.r.kind===hit.r.kind&&v.saved.y===p.y);
    if(j!==-1)recent.splice(j,1);
    recent.unshift({...hit,saved:p});recent.length=Math.min(3,recent.length);
    if(!G.on('sou')||!G.room)dismiss();
    else input.focus({preventScroll:true});
    navigate(hit,p);
  }
  function caption(text){
    const line=el('div','sou-cap',text);line.setAttribute('role','presentation');list.append(line);
  }
  const art=new Map();
  function option(hit,i){
    const {r}=hit,{title,note,kind}=detail(hit,hit.saved||parsed);
    const row=el('div','sou-row'),pic=el('span','sou-art'), copy=el('span','sou-copy');
    row.id='sou-row-'+i;row.setAttribute('role','option');row.setAttribute('aria-selected','false');
    const ic=r.icon||icons[r.kind];
    if(r.kind==='event'){
      pic.style.backgroundImage=M.mark.url(M.mark.kind(r.q),32,'');
      pic.classList.add('sou-mark');
    }else{
      if(!art.has(ic))art.set(ic,M.svgOf(ic));
      pic.innerHTML=art.get(ic);
    }
    copy.append(el('strong','',title));
    if(note){
      const sub=el('small','',note),i=hit.highlight?note.indexOf(hit.highlight):-1;
      if(i>=0)sub.replaceChildren(note.slice(0,i),el('em','',hit.highlight),note.slice(i+hit.highlight.length));
      copy.append(sub);
    }
    row.append(pic,copy,el('span','sou-kind',kind));
    row.onclick=()=>choose(i);
    row.onpointerdown=e=>{if(e.pointerType==='mouse')e.preventDefault();};
    row.onpointermove=e=>{if(e.pointerType==='mouse'&&(e.movementX||e.movementY))select(i,false);};
    return row;
  }
  function appendRows(){
    $('sou-more')?.remove();
    const end=Math.min(options.length,rendered+batch),f=document.createDocumentFragment();
    while(rendered<end){
      if(options[rendered].body && !options[rendered-1]?.body && options[rendered-1] && input.value.trim()){
        const cap=el('div','sou-cap',say('mention'));cap.setAttribute('role','presentation');f.append(cap);
      }
      f.append(option(options[rendered],rendered));rendered++;
    }
    if(rendered<options.length){
      const more=btn(say('more'),()=>{const i=rendered;appendRows();input.focus({preventScroll:true});select(i);},'sou-more');
      more.id='sou-more';f.append(more);
    }
    list.append(f);
  }
  function select(i,scroll=true){
    if(!options.length)return;
    const next=Math.max(0,Math.min(options.length-1,i));
    if(next===active)return;
    const prev=$('sou-row-'+active);
    if(prev)prev.setAttribute('aria-selected','false');
    while(next>=rendered)appendRows();
    active=next;
    const row=$('sou-row-'+next);
    row.setAttribute('aria-selected','true');input.setAttribute('aria-activedescendant',row.id);
    if(scroll)row.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  function render(){
    const s=input.value.trim();
    active=-1;rendered=0;options=[];count=0;
    input.removeAttribute('aria-activedescendant');
    $('sou-clear').hidden=!input.value;
    roll.scrollTop=0;list.replaceChildren();tabs.replaceChildren();tabs.hidden=true;
    if(!s){
      parsed={};filter='all';
      const d=now(),y=dateYear(d);
      if(recent.length){
        caption(say('recent'));
        for(const hit of recent){options.push(hit);list.append(option(hit,rendered++));}
      }else{
        const pair=el('div','sou-pair');
        pair.append(el('span','',say('twins')));
        for(const hit of byCycle('甲申').filter(h=>[1584,1644].includes(h.saved.y))){
          const i=options.length;
          const item=el('span','',String(hit.saved.y));
          item.id='sou-row-'+i;item.setAttribute('role','option');item.setAttribute('aria-selected','false');
          if(M.lang()==='zh' && hit.r.info)item.append(el('small','',tr(hit.r.info)));
          item.onclick=()=>choose(i);pair.append(item);options.push(hit);rendered++;
        }
        list.append(pair);
      }
      const events=W.deeds.filter(w=>!recent.some(h=>h.r.q===w)).sort((a,b)=>Math.abs(d-a.d)-Math.abs(d-b.d)).slice(0,8).sort((a,b)=>a.d-b.d);
      caption(say('around',year(y)));
      options.push(...events.map(q=>({r:{kind:'event',name:q.t,q}})));
      appendRows();
      $('sou-count').textContent=say('dates');$('sou-keys').hidden=false;return;
    }
    checkEnglish(s);
    const result=find(s),hits=result.hits;parsed=result.p;
    const cats=categories.slice(1).filter(k=>hits.some(({r})=>r.group===k));
    if(!cats.includes(filter))filter='all';
    if(cats.length>1){
      tabs.hidden=false;
      for(const id of ['all',...cats]){
        const tab=btn(say(id),()=>{filter=id;render();if(!M.ban.Z.sj)input.focus({preventScroll:true});});
        tab.setAttribute('aria-pressed',id===filter);tabs.append(tab);
      }
    }
    options=filter==='all'?hits:hits.filter(({r})=>r.group===filter);
    count=options.length;
    if(!count){
      const none=el('div','sou-none',loading?say('waiting'):say('none'));
      if(!loading)none.append(el('small','',say(parsed.invalid?'range':'retry')));
      list.append(none);
    }else{appendRows();select(0,false);}
    $('sou-count').textContent=say('count',count);
    $('sou-keys').hidden=!count;
  }
  function change(){
    filter='all';$('sou-keys').hidden=false;render();
  }
  let lastLanguage=locale();
  function labels(){
    if(lastLanguage!==locale()){lastLanguage=locale();recent.length=0;}
    trigger.title=say('title')+'  /';trigger.setAttribute('aria-label',say('title'));
    $('sou-heading').querySelector('.tx').textContent=say('title');
    input.setAttribute('aria-label',say('title'));input.placeholder=say('prompt');
    list.setAttribute('aria-label',say('title'));
    $('sou-close').setAttribute('aria-label',say('close'));
    $('sou-clear').textContent=say('clear');$('sou-keys').textContent=say('keys');
    if(box.open){render();prepare();}
  }
  function prepare(){
    const warm=()=>window.requestIdleCallback?.(()=>{if(box.open)index();});
    if(!window.TX?.[M.lang()]||!window.TXMAP)M.loadTx?.().then(()=>{
      if(box.open && input.value.trim() && !composing)render();
      else warm();
    });
    else warm();
  }
  function keyboardFit(){
    const v=window.visualViewport;if(!v||!box.open)return;
    box.style.setProperty('--sou-vh',Math.max(0,v.height-6)+'px');
    box.style.setProperty('--sou-offset',Math.max(0,innerHeight-v.height-v.offsetTop)+'px');
    box.classList.toggle('low',v.height<620);
  }
  function ready(){
    return G.mapReady?.() && !B.matches('.bare,.voy,.sea,.huan') && !$('huafa') && !$('hd-mu');
  }
  function toggle(){
    if(box.open){dismiss();return;}
    if(!ready())return;
    prepare();
    afterMap?.();afterMap=null;
    M.pause();
    if(M.fankui?.on)M.fankui.close(false);
    A.close(1);
    $('more').setAttribute('aria-expanded','false');
    box.showModal();
    trigger.setAttribute('aria-expanded','true');
    keyboardFit();render();
    input.focus({preventScroll:true});input.select();
  }
  function dismiss(){
    if(!box.open)return;
    box._by=1;box.close();
    if(!B.classList.contains('anxia'))trigger.focus({preventScroll:true});
  }
  $('sou-close').onclick=dismiss;
  $('sou-clear').onclick=()=>{input.value='';change();input.focus({preventScroll:true});};
  input.oncompositionstart=()=>{composing=true;};
  input.oncompositionend=()=>{composing=false;change();};
  input.oninput=e=>{if(!composing&&!e.isComposing)change();};
  box.addEventListener('keydown',e=>{
    e.stopPropagation();
    if(e.isComposing||composing||e.keyCode===229)return;
    if(e.key==='Escape'){e.preventDefault();dismiss();return;}
    if(e.target!==input)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();select(active+(e.key==='ArrowDown'?1:-1));
    }else if(e.key==='Enter'){
      e.preventDefault();if(active>=0)choose(active);
    }else if(e.key==='PageDown'||e.key==='PageUp'){
      e.preventDefault();select(active+(e.key==='PageDown'?1:-1)*Math.max(1,Math.floor(roll.clientHeight/64)-1));
    }
  },true);
  box.addEventListener('close',()=>{
    if(box.open)return;
    composing=false;trigger.setAttribute('aria-expanded','false');
    M.huds();M.dirty();
  });
  window.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.isComposing||e.repeat||e.altKey||e.target?.closest?.('input,textarea,select,[contenteditable=true]'))return;
    if(!((e.key==='/'&&!e.metaKey&&!e.ctrlKey)||(e.key.toLowerCase()==='k'&&(e.metaKey||e.ctrlKey)&&!e.shiftKey)))return;
    if(!ready()||M.fankui?.on)return;
    e.preventDefault();e.stopImmediatePropagation();
    if(!box.open)trigger.click();
    else{input.focus({preventScroll:true});input.select();}
  },true);
  window.visualViewport?.addEventListener('resize',keyboardFit);
  window.visualViewport?.addEventListener('scroll',keyboardFit);
  H.onLang(labels);labels();
  M.search={open(){if(!box.open)trigger.click();},close:dismiss,find,reopen59};
  M.ban.layout();
  // 本机审阅链接可直达搜索窗，不改变从书封进入的流程。
  if(location.hostname==='127.0.0.1' && new URLSearchParams(location.search).has('search') && location.hash.startsWith('#hd=')){
    const start=performance.now();
    function preview(){
      if(document.documentElement.classList.contains('ready') && ready() && !window.BOOK?.on){M.search.open();return;}
      if(performance.now()-start<20000)requestAnimationFrame(preview);
    }
    requestAnimationFrame(preview);
  }
}
if(window.KAI?.all)queueMicrotask(mount);
else window.addEventListener('mj-all',()=>queueMicrotask(mount),{once:true});
})();


;
(() => {
'use strict';
const M=window.MJ, $=id=>document.getElementById(id), B=document.body;
function t(zh,en,ja,ko){const i={en,ja,ko}[M.lang()];return i||M.han(zh)}
function button(cls,fn){
  const b=document.createElement('button');b.type='button';b.className=cls;b.dataset.raw='';b.addEventListener('click',fn);return b;
}
function inView(at){
  if(!at||at.length<2)return false;
  const [x,y,z]=M.S(...M.proj(at[0],at[1]));
  return (z??1)>.1&&x>=0&&x<=M.VW&&y>=0&&y<=M.VH;
}
M.ux={t,button,inView};
function mountCameraSwitch(){
  const follow=$('follow'), play=$('play'), group=document.createElement('div');
  const free=button('',()=>{if(!M.freeView)M.setFreeView(true)});
  group.className='camera-choice';
  group.setAttribute('role','group');
  group.dataset.raw='';
  const caption=document.createElement('span');
  caption.id='camera-caption';
  group.setAttribute('aria-labelledby',caption.id);
  free.id='freeView';
  follow.before(group);
  group.append(caption,follow,free);
  function sync(){
    const on=M.freeView;
    free.setAttribute('aria-pressed',String(on));
    play.toggleAttribute('data-free',on);
    const hint=on?t('自由观看中，长按恢复跟随','Free view. Hold to follow events.','自由視点。長押しで追跡を再開','자유 시점. 길게 눌러 사건 따라가기'):
      t('长按可自由观看','Hold for free view','長押しで自由視点','길게 눌러 자유 시점으로 전환');
    play.title=hint;
    play.setAttribute('aria-description',hint);
  }
  function label(){
    caption.textContent=t('镜头','View','視点','시점');
    follow.dataset.choice=t('跟随','Follow','追従','추적');
    follow.setAttribute('aria-label',t('跟随事件','Follow events','出来事を追跡','사건 따라가기'));
    free.textContent=t('自由','Free','自由','자유');
    free.setAttribute('aria-label',t('自由观看','Free view','自由視点','자유 시점'));
    follow.title=t('跟随事件移动，点左上角图题可选主线','Follow events on the selected timeline','選択した出来事を追跡','선택한 사건 따라가기');
    free.title=t('时间照常走，镜头由你控制','Pan and zoom while time passes','時間を進めながら自由に操作','시간이 흘러도 시점은 직접 조작합니다');
    sync();
  }
  label();
  new MutationObserver(label).observe(document.documentElement,{attributeFilter:['lang','data-lang','data-script']});
  new MutationObserver(sync).observe(follow,{attributeFilter:['aria-pressed']});

  // 短按留给原播放逻辑。长按、移出和取消时，松手不能再触发一次播放。
  let held=null, suppress=false;
  function cancel(){
    if(!held)return;
    clearTimeout(held.timer);
    held=null;
    suppress=true;
  }
  play.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary||M.showing)return;
    cancel();
    suppress=false;
    const p=held={id:e.pointerId,x:e.clientX,y:e.clientY};
    play.setPointerCapture(p.id);
    p.timer=setTimeout(()=>{
      if(held!==p)return;
      cancel();
      if(document.hidden||M.showing||!play.offsetWidth)return;
      M.setFreeView(!M.freeView);
      M.hd?.say(M.freeView?t('自由观看','Free view','自由視点','자유 시점'):
        t('跟随事件','Following events','出来事を追跡','사건 따라가기'),1250)?.classList.add('camera-note');
    },500);
  });
  play.addEventListener('pointermove',e=>{
    if(held?.id===e.pointerId&&Math.hypot(e.clientX-held.x,e.clientY-held.y)>10)cancel();
  });
  play.addEventListener('pointerup',e=>{
    if(held?.id!==e.pointerId)return;
    clearTimeout(held.timer);
    held=null;
  });
  for(const n of ['pointercancel','lostpointercapture'])play.addEventListener(n,e=>{if(held?.id===e.pointerId)cancel()});
  window.addEventListener('blur',cancel);
  document.addEventListener('visibilitychange',cancel);
  document.addEventListener('pointerdown',e=>{if(held&&held.id!==e.pointerId)cancel()},true);
  play.addEventListener('contextmenu',e=>{if(held||e.pointerType==='touch')e.preventDefault()});
  play.addEventListener('click',e=>{
    if(!suppress||!e.detail)return;
    suppress=false;
    e.preventDefault();
    e.stopImmediatePropagation();
  },true);
}
if(window.KAI?.all)queueMicrotask(mountCameraSwitch);else addEventListener('mj-all',()=>queueMicrotask(mountCameraSwitch),{once:true});
function localNotes(){
 const target=document.querySelector('#menu .mm-tools');if(!target)return;
 const b=button('hou',()=>{$('menu').hidden=true;M.fankui.inbox()});b.id='ux-notes';b.classList.add('icb');
 b.innerHTML='<svg viewBox="0 0 44 44" class="ic" aria-hidden="true"><g fill="#365a77" stroke="#e5c17e" stroke-width="2.4" stroke-linejoin="round"><path d="M5 15h34v24H5z"/><path fill="#eedbb1" d="M10 6h24v25H10z"/><path d="M4 22h11l4 5h6l4-5h11v17H4z"/><path stroke="#765333" d="M15 12h14m-14 5h10"/><path stroke="#f2dbae" d="M18 32h8"/></g></svg><span class="tx"></span>';
 const label=()=>{b.lastChild.textContent=t('反馈记录','Saved notes','保存したご意見','저장된 의견')};
 label();target.append(b);
 new MutationObserver(label).observe(document.documentElement,{attributeFilter:['lang']});
}
if(window.KAI?.all)queueMicrotask(localNotes);else addEventListener('mj-all',()=>queueMicrotask(localNotes),{once:true});
})();

;
/* 在原来的面板上调节高度。保留滚动位置、列表与表单，不复制对话框。 */
(() => {
const start=()=>{
 const M=window.MJ,$=M.$,B=document.body,{t,button}=M.ux;
 const panes=['chron','wars','songs','topic','voybox','setup','texts','srcs','sou','mapbox'];
 const compact=['jt','hd-share'];
 const active=d=>d&&d.isConnected&&(d.tagName==='DIALOG'?d.open&&!d.matches(':modal'):!d.hidden);
 const handle=button('ux-handle',()=>{}),mini=button('ux-mini',()=>{}),fold=button('ux-fold',()=>{});
 handle.setAttribute('role','slider'); handle.setAttribute('aria-orientation','vertical');
 handle.setAttribute('aria-valuemin','1');handle.setAttribute('aria-valuemax','3');
 fold.innerHTML='<svg viewBox="0 0 20 20" width="19" height="19" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 10H17"/></svg>';
 handle.hidden=mini.hidden=fold.hidden=true;B.append(handle,mini,fold);
 const observed=new Set(),levels=new Map();
 let panel=null,release=null,manual=false,drag=null,ignore=false;
 const phone=()=>B.classList.contains('sj');
 const refresh=()=>{M.huds?.();M.dirty?.()};
// 让浮窗使用地图中底栏以上的部分。测量布局高度，忽略底栏自动隐藏时的过渡位移。
 const mapBar=$('bar'), modes=$('modebar'), viewport=window.visualViewport;
 let lastSpace='', frameLayout=0;
 function measureSpace(){
   frameLayout=0;
   const start=Math.max(0,Math.ceil(viewport?.offsetTop||0));
   const barTop=Math.floor(Math.min(innerHeight-mapBar.offsetHeight,start+(viewport?.height||innerHeight)));
   // 手机上的图层选择在年代尺上方。更多菜单展开时图层选择会隐藏。
   const end=modes?.offsetHeight&&modes.offsetParent===mapBar.offsetParent?
     Math.min(barTop,modes.offsetTop):barTop;
   const span=Math.max(0,end-start);
   const edge=Math.max(6,Math.min(20,Math.round(span*.024)));
   const top=start+edge, bottom=Math.max(top+1,end-edge), height=bottom-top;
   const stamp=[top,bottom,barTop,innerHeight,innerWidth,phone()].join(':');
   if(stamp===lastSpace)return;
   lastSpace=stamp;
   M.mapSpace={top,bottom,height,edge};
   for(const [name,v] of Object.entries({top,end:innerHeight-bottom,height,edge,menu:innerHeight-barTop+edge})){
     B.style.setProperty('--atlas-'+name,v+'px');
   }
   window.dispatchEvent(new Event('atlas-map-space'));
   if(panel&&active(panel)){
     if(phone()&&!compact.includes(panel.id)&&!drag)position(getLevel(),false);
     place();
   }
 }
 function queueSpace(){
   if(!frameLayout)frameLayout=requestAnimationFrame(measureSpace);
 }
 const watchSpace=new ResizeObserver(measureSpace);
 watchSpace.observe(mapBar);
 if(modes)watchSpace.observe(modes);
 viewport?.addEventListener('resize',measureSpace);
 viewport?.addEventListener('scroll',queueSpace);
 window.addEventListener('resize',measureSpace,true);
 measureSpace();
 const sizes=()=>{
   const max=Math.max(1,M.mapSpace.height-24);
   const low=panel?.id==='setup'?238:panel?.id==='songs'?214:190;
   return [Math.min(Math.floor(max*.54),Math.max(low,Math.round(max*.38))),Math.round(max*.67),max];
 };
 const getLevel=()=>levels.get(panel.id)??(panel.id==='sou' && M.mapSpace.height<480 ? 2 : 1);
 $('sou-q').addEventListener('input',()=>{
    if(panel?.id==='sou' && phone() && !drag && $('sou-q').value.trim() && getLevel()<2) position(2,false);
 });
 addEventListener('atlas-share-move',()=>{if(panel?.id==='hd-share')place()});
 function place(){
   if(!active(panel))return;
   const r=panel.getBoundingClientRect(),visible=!!r.width&&getComputedStyle(panel).visibility==='visible'&&
    !B.matches('.bare,.show,.voy,.caing,.zt')&&!document.querySelector('dialog:modal')&&!M.view?.on&&!M.story?.on;
   const isTool=compact.includes(panel.id),folded=panel.classList.contains('ux-down');
   handle.hidden=isTool||!phone()||!visible;
   if(!handle.hidden){
     handle.style.top=Math.round(r.top-24)+'px';
     handle.style.left=Math.round(r.left+r.width/2)+'px';
   }
   mini.hidden=!isTool||!folded||B.dataset.mode!=='map'||!!document.querySelector('dialog:modal')||
      B.matches('.bare,.show,.voy,.caing,.zt')||M.view?.on||M.story?.on;
   fold.hidden=!isTool||folded||!visible;
   if(!fold.hidden){
     const u=[...panel.querySelectorAll('.jt-close,.hd-x')].find(e=>e.offsetWidth)?.getBoundingClientRect();
     const xx=u&&u.y>=r.y&&u.y<r.y+90?u.left:r.right-55;
     fold.style.left=Math.round(xx-43)+'px';
     fold.style.top=Math.round(u&&u.y>=r.y&&u.y<r.y+90?(u.y+u.height/2-20):r.top+6)+'px';
   }
 }
 function collapse(on,focus=true){
   if(!panel)return;
   panel.classList.toggle('ux-down',on);panel.inert=on;
   if(on){
     mini.textContent=(panel.id==='jt'?t('公告与更新','News','お知らせ','공지'):t('分享此刻','Share','共有','공유'))+' ︿';
     mini.setAttribute('aria-label',t('展开','Expand','展開','펼치기')+' '+mini.textContent.slice(0,-2));
   }
   place(); if(focus)(on?mini:fold).focus({preventScroll:true});refresh();
 }
 fold.onclick=()=>collapse(true);mini.onclick=()=>collapse(false);
 function shiftView(n){
   if(manual||!M.sheetMove||M.cai?.on||M.showing||B.dataset.mode!=='map')return;
   if(release&&!release()){manual=true;release=null;return}
   release=n?M.sheetMove(n):null; refresh();
 }
 function position(level,settle=true){
    if(!panel)return;
    const h=sizes()[level];levels.set(panel.id,level);
    panel.style.setProperty('--sheetH',h+'px');
    panel.dataset.sheet=String(level);
    handle.setAttribute('aria-valuenow',level+1);
    handle.setAttribute('aria-valuetext',Math.round(h/innerHeight*100)+'%');
    place();
    if(settle&&!manual&&['chron','wars','topic','voybox','songs','setup'].includes(panel.id)){
       const shift=-Math.round((h+M.mapSpace.edge)/2);
       shiftView(shift);
    }
 }
 const resize=new ResizeObserver(place);
 function unset(){
   if(!panel)return;
   resize.unobserve(panel);
   if(panel.classList.contains('ux-down'))panel.inert=false;
   panel.classList.remove('ux-down');delete panel.dataset.sheet;panel.style.removeProperty('--sheetH');
   if(release) {release(manual||M.showing||M.cai?.on||B.dataset.mode!=='map');refresh()}
   release=null;manual=false;panel=null;drag=null;handle.hidden=mini.hidden=fold.hidden=true;
 }
 function sync(){
   const found=[...compact,...panes].map($).find(active);
   if(!found||B.dataset.mode!=='map'||!compact.includes(found.id)&&!phone()){unset();return;}
   if(found!==panel){
     unset();panel=found;resize.observe(panel);
     if(compact.includes(found.id)){
       const a=t('收起','Minimize','折りたたむ','접기');
       fold.title=a;fold.setAttribute('aria-label',a);requestAnimationFrame(()=>{for(const anim of found.getAnimations())anim.finished.then(place,()=>{});});
     }else{
       const s=t('拖动调整高度，点按切换','Drag or tap to resize','ドラッグまたはタップで高さを変更','끌거나 눌러 높이 조절');
       handle.title=s;handle.setAttribute('aria-label',s);handle.setAttribute('aria-controls',found.id);
       position(getLevel());
     }
   }
   place();
 }
 const mo=new MutationObserver(sync);
 const connect=()=>{for(const id of [...panes,...compact]){
    const d=$(id);if(!d||observed.has(d))continue;
    observed.add(d);mo.observe(d,{attributes:true,attributeFilter:['hidden','open']});
    d.addEventListener('transitionend',place);d.addEventListener('animationend',place);
 }};
 connect();
 new MutationObserver(()=>{const n=observed.size;connect();if(n!==observed.size)sync()}).observe(B,{childList:true});
 mo.observe(B,{attributes:true,attributeFilter:['class','data-mode']});
 for(const n of ['fk','menu','view','story'])if($(n))mo.observe($(n),{attributes:true,attributeFilter:['open','hidden']});
 const moved=e=>{
   if(!panel||manual||!release)return;
   if(e.target.closest?.('dialog,#topic,#voybox,#mapbox,.ux-handle'))return;
   if(e.target.closest?.('#stage'))manual=true;
 };
 document.addEventListener('pointerdown',moved,true);document.addEventListener('wheel',moved,{capture:true,passive:true});
 handle.addEventListener('pointerdown',e=>{
   if(e.button||!panel)return;
   drag={id:e.pointerId,y:e.clientY,h:panel.offsetHeight,moved:false};handle.setPointerCapture(e.pointerId);
 });
 handle.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId||!panel)return;
   const dy=drag.y-e.clientY;if(!drag.moved&&Math.abs(dy)<4)return;
   drag.moved=true; const a=sizes();
   panel.style.setProperty('--sheetH',Math.round(Math.max(a[0],Math.min(a[2],drag.h+dy)))+'px');place();
 });
 const done=e=>{
   if(!drag||!panel||drag.id!==e.pointerId)return;
   let k=getLevel();ignore=drag.moved;
   if(e.type==='pointerup'&&drag.moved){
     const dy=drag.y-e.clientY;
     if(Math.abs(dy)>26)k=Math.max(0,Math.min(2,k+Math.sign(dy)));
     if(Math.abs(dy)>innerHeight*.39)k=dy>0?2:0;
   }
   drag=null;position(k);
 };
 handle.addEventListener('pointerup',done);handle.addEventListener('pointercancel',done);
 handle.onclick=e=>{if(!panel)return;if(!ignore||!e.detail)position((getLevel()+1)%3);ignore=false;};
 handle.onkeydown=e=>{if(!panel)return;const k=getLevel(),v={ArrowDown:k-1,ArrowUp:k+1,Home:0,End:2}[e.key];if(v==null)return;e.preventDefault();e.stopPropagation();position(Math.max(0,Math.min(2,v)));};
 addEventListener('resize',()=>requestAnimationFrame(()=>{sync();if(panel&&phone()&&!compact.includes(panel.id)&&!drag)position(getLevel())}));
 M.sheets={escape(e){
   if(!active(panel)||M.fankui.on||M.jie?.on||M.cai?.on||M.view?.on)return false;
   if(panel.classList.contains('ux-down')){collapse(false);return true;}
   if(panel.id==='setup'&&panel.classList.contains('fy-pick')){panel.querySelector('.fy-back')?.click();return true}
   return false;
 }};
 sync();
};
if(window.KAI?.all)queueMicrotask(start);else addEventListener('mj-all',()=>queueMicrotask(start),{once:true});
})();

;
(() => {
const M=window.MJ,$=M.$,{button,t}=M.ux,B=document.body;
function mount(){
 const wars=$('wars'),roll=$('w-cols');
 const nav=document.createElement('div');nav.className='ux-tabs';nav.dataset.raw='';nav.setAttribute('role','tablist');
 roll.before(nav);
 const records=[['i-list','实景','Walks','実景','실경'],['w-list','战役','Battles','戦い','전투'],['s-list','风物','Scenes','風物','풍물']];
 let which=M.view.list.length?'i-list':'w-list',restore=0;
 const list=records.map(([id,...names])=>{
   const ol=$(id),pane=ol.closest('section'),b=button('',()=>choose(id));
   b.id='ux-'+id;b.setAttribute('role','tab');b.setAttribute('aria-controls',pane.id='ux-pane-'+id);
   pane.setAttribute('role','tabpanel');pane.setAttribute('aria-labelledby',b.id);
   b.onkeydown=e=>{
     const v={ArrowLeft:-1,ArrowRight:1,Home:-8,End:8}[e.key];if(!v)return;
     e.preventDefault();e.stopPropagation();
     const ready=list.filter(q=>!q.b.hidden),n=ready.length,i=ready.findIndex(q=>q.id===id);
     const next=ready[v===8?n-1:v===-8?0:(i+v+n)%n];choose(next.id);next.b.focus({preventScroll:true});
   };
   nav.append(b);return {id,ol,pane,b,names,y:0};
 });
 function choose(id,opening=false){
   if(!opening && id===which)return;
   if(!opening)list.find(q=>q.id===which).y=roll.scrollTop;
   which=id;
   for(const q of list){
     const on=q.id===which;
     q.b.hidden=q.id==='i-list'&&!M.view.list.length;
     q.b.replaceChildren(t(...q.names));
     const n=document.createElement('small');n.textContent=q.ol.children.length||({ 'i-list':M.view.list.length,'w-list':M.battle.list.length,'s-list':STORIES.length })[q.id];q.b.append(n);
     q.pane.hidden=!on;q.b.setAttribute('aria-selected',on);q.b.tabIndex=on?0:-1;
   }
   cancelAnimationFrame(restore);
   const scroll=()=>{roll.scrollTop=list.find(q=>q.id===id).y;};
   scroll();restore=requestAnimationFrame(scroll);
 }
 roll.addEventListener('scroll',()=>{if(wars.open)list.find(q=>q.id===which).y=roll.scrollTop;},{passive:true});
 new MutationObserver(()=>{if(wars.open)choose(which,true);}).observe(wars,{attributeFilter:['open']});
 new MutationObserver(()=>{if(wars.open)choose(which,true)}).observe(document.documentElement,{attributeFilter:['lang']});
 M.ux.album=choose;
 choose(which,true);
}
function guide(pane,w){
 const lead=pane.querySelector('.ux-guide');
 const size=()=>{lead.textContent=B.classList.contains('sj')?
   t('拖动地图，双指缩放。切换到“阅读”，点下方标题展开说明。','Drag to move. Pinch to zoom. In Read mode, tap the title below to open the text.','地図をドラッグし、二本指で拡大縮小します。読書では下の題名をタップします。','드래그로 이동하고 두 손가락으로 확대하세요. 읽기 모드에서 아래 제목을 누르세요.'):w.lead;};
 size();const ro=new ResizeObserver(()=>{if(!pane.isConnected)ro.disconnect();else size()});ro.observe(pane);
 const row=pane.querySelector('.jx');if(!row)return;
 for(const [id,title,sub,path] of [
   ['showbtn',t('放映','Screening','上映','상영'),t('选年份和主线，按顺序回放史事。','Replay a period along a chosen timeline.','年代と主題を選んで再生します。','연도와 주제를 골라 재생합니다.'),'M3 4H21V17H3ZM10 8L15 10.5L10 13ZM12 17V21M7 21H17'],
   ['fk-open',t('截图反馈','Feedback','ご意見','의견 보내기'),t('截取地图，圈出有误之处，直接提交给作者。','Send an annotated map to the author.','地図に印を付けて作者へ送信します。','지도에서 오류를 표시하고 작성자에게 보냅니다.'),'M3 8V4H8M16 4H21V8M21 16V20H16M8 20H3V16M8 10H16M8 14H13'],
   ['sou-btn',t('全图搜索','Search','全図検索','지도 검색'),t('按地点、人物、年份或史事查找。','Find a place, person, year or event.','地名・人物・年代・出来事から検索。','지명, 인물, 연도, 사건을 검색합니다.'),'M15 15L21 21M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10']
 ]){
   if(!$(id))continue;
   const b=button('',()=>{M.jie.close();setTimeout(()=>$(id).click(),280)});
   b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="'+path+'"/></svg><span class="t"><b></b><span></span></span>';
   b.querySelector('b').textContent=title;b.querySelector('.t span').textContent=sub;row.append(b);
 }
}
M.ux.guide=guide;
if(window.KAI?.all)queueMicrotask(mount);else addEventListener('mj-all',()=>queueMicrotask(mount),{once:true});
})();

;
/* 画质只作用于地图底图与实景的渲染分辨率。文字、控件和分享图原尺寸绘制。 */
(()=>{
 const M=window.MJ, D=document, $=id=>D.getElementById(id), key='jiashen-quality-v1';
 let pref;try{pref=JSON.parse(localStorage.getItem(key))}catch{}
 const valid=v=>[0,1,2].includes(v);
 let level=valid(pref?.level)?pref.level:0,auto=pref?.auto===true;
 const actual=[level,level],muted=[false,false];
 const msg={
 title:['画质','Quality','画質','화질'],auto:['自动调节画质','Auto-adjust quality','画質の自動調整','화질 자동 조절'],
 on:['开','On','オン','켜기'],off:['关','Off','オフ','끄기'],
 hd:['原画','Original','オリジナル','원본'],balance:['均衡','Balanced','標準','균형'],speed:['流畅','Smooth','軽量','부드럽게'],
 about:['仅调整底图和实景的清晰度。文字与分享图不变。','Affects map and walk detail only. Text and exports stay sharp.','地図と実景に適用。文字と共有画像の解像度は変わりません。','지도와 실경에 적용됩니다. 글자와 공유 사진의 해상도는 유지됩니다.'],
 adapting:['卡顿时逐档调低，流畅后逐档恢复，最高不超过所选画质。','Steps down on slow frames and back up to your selection when smooth.','動作が重いときに画質を下げ、安定すれば選択した画質まで戻します。','느려지면 한 단계씩 낮추고 원활해지면 선택한 화질까지 복원합니다.'],
 now:['当前','Now','現在','현재'],low:['画面持续卡顿，建议调低一档画质。','Frame rate is low. Try a lower setting.','動作が重いため、画質を下げてみてください。','프레임이 낮습니다. 화질을 낮춰 보세요.'],
 down:['降低一档','Lower quality','一段下げる','한 단계 낮추기'],skip:['暂不调整','Keep current','今はしない','그대로 유지']
 };
 const tr=k=>{let i=['zh','en','ja','ko'].indexOf(M.lang());return i>0?msg[k][i]:M.han(msg[k][0])}, names=['hd','balance','speed'];
 const make=(a,c,s)=>{const b=D.createElement(a);b.className=c;b.dataset.raw='';if(s)b.textContent=s;return b};
 const btn=(s,fn)=>{const b=make('button','',s);b.type='button';b.onclick=fn;return b};
 const notice=make('aside','q-notice');notice.id='q-notice';notice.hidden=true;notice.setAttribute('role','status');D.body.append(notice);
 let scope='',where=0,last=0,since=0,count=0,slow=0,fast=0,next=0,until=0;
 const pause=(now=performance.now(),wait=3500)=>{last=since=count=slow=fast=0;next=now+wait;notice.hidden=true};
 function apply(i){
   if(i===1){
     const v=M.view?.frame_?.MJ?.view;if(v?.on)v.q=v.q;
   }else if(M.world?.size&&M.VW){M.world.size();M.dirty()}
 }
 function choose(l,a){
   level=l;auto=a;
   try{localStorage.setItem(key,JSON.stringify({level,auto}))}catch{}
   for(let i=0;i<2;i++){muted[i]=false;if(actual[i]!==level){actual[i]=level;apply(i)}}
   refresh();pause(performance.now(),4800);
 }
 function render(el,i){
   const bar=make('div','q-row'),label=make('strong','',tr('title')),group=make('div','q-modes');
   group.setAttribute('role','group');group.setAttribute('aria-label',tr('title'));
   names.forEach((k,j)=>{const b=btn(tr(k),()=>choose(j,auto));b.dataset.level=j;b.setAttribute('aria-pressed',j===level);group.append(b)});
   bar.append(label,group);
   const a=btn('',()=>choose(level,!auto));a.className='q-auto';a.setAttribute('role','switch');a.setAttribute('aria-checked',auto);
   a.setAttribute('aria-label',tr('auto'));a.append(make('span','',tr('auto')),make('span','q-state',tr(auto?'on':'off')));
   const more=(auto?tr('now')+' '+tr(names[actual[i]])+'　'+tr('adapting'):tr('about'));
   el.replaceChildren(bar,a,make('p','q-info',more));
 }
 function controls(i=0){const r=make('div','q-panel');r.dataset.quality=i;render(r,i);return r}
 function refresh(){
   for(const el of D.querySelectorAll('.q-panel[data-quality]')){
     const f=D.activeElement,sel=el.contains(f)?(f.hasAttribute('data-level')?'[data-level="'+f.dataset.level+'"]':'.q-auto'):null;
     render(el,+el.dataset.quality);if(sel)el.querySelector(sel)?.focus({preventScroll:true});
   }
 }
 function warn(now){
   const i=where;
   const lower=btn(tr('down'),()=>choose(Math.min(2,level+1),false)),ignore=btn(tr('skip'),()=>{muted[i]=true;notice.hidden=true});
   notice.replaceChildren(make('span','',tr('low')),lower,ignore);
   muted[i]=true;notice.hidden=false;until=now+12500;
 }
 // 以滚动的两秒区间计数，排除加载、标签页切换和设备休眠。低速连续六秒才处理，恢复更慢。
 function sample(now,active){
   if(!last){last=since=now;return}
   const delta=now-last;last=now;
   if(!active||delta>1000||delta<0){pause(now,2200);return}
   if(now<next)return;
   if(!since){since=now;return}
   count++;if(now-since<2000)return;
   const rate=count*1000/(now-since);
   count=0;since=now;
   slow=rate<26?slow+1:0;fast=rate>48?fast+1:0;
   const cur=actual[where];
   if(slow>=3&&cur<2){
     if(!auto){
       if(!muted[where]){if($('view')?.matches('.on.suo,.on.bare')){slow=2;return}warn(now)}
       slow=0;return
     }
     actual[where]=cur+1;
   }else if(auto&&fast>=7&&cur>level){actual[where]=cur-1}
   else return;
   apply(where);refresh();pause(now,4800);
 }
 let fStart=0,fLast=0,frames=0;
 function tick(now,active){
   if(!active||D.hidden||now-fLast>1000||now<fLast){frames=fStart=0}
   if(active&&!D.hidden){
     if(!fStart)fStart=now;
     else if(++frames&&now-fStart>=1000){M.feedbackFPS={n:Math.round(frames*1000/(now-fStart)),at:now};fStart=now;frames=0}
     fLast=now;
   }
   const isWalk=M.view?.on,place=isWalk?M.view.id:'map';
   if(scope!==place){scope=place;where=+!!isWalk;pause(now,4500);return}
   if(!notice.hidden&&(now>=until||D.hidden||M.fankui?.on||window.BOOK?.on||M.story?.on||D.querySelector('dialog[open]:not(.ux-down),#mapbox:not([hidden]),#view.on.pan,#view.on.suo,#view.on.bare')))notice.hidden=true;
   if(!active||D.hidden){if(last){last=since=count=slow=fast=0;next=now+1400}return}
   if(now<next)return;
   if(isWalk&&(!M.view.ready||M.view.frame_?.CMP?.pause||M.view.frame_?.CMP?.hush)){pause(now,2900);return}
   if((!auto&&muted[where]||level===2))return;
   if(!count&&(D.querySelector('dialog[open]:not(.ux-down),#mapbox:not([hidden]),#view.on.pan')||D.body.classList.contains('bare'))){pause(now,2300);return}
   sample(now,true);
 }
 function install(){
   const map=$('mapbox');if(!map||map.querySelector('.q-panel'))return;
   const title=[...map.children].find(a=>a.tagName==='H3'&&a.nextElementSibling?.querySelector('[data-m]'));
   if(title)title.before(controls());else map.append(controls());
   refresh();
 }
 M.quality={tick,controls,get balanced(){return actual[0]},get scale(){return [1,.9,.76][actual[0]]},get walk(){return actual[1]},get auto(){return auto},get level(){return level}};
 for(const k of ['visibilitychange','pageshow','resize'])window.addEventListener(k,()=>pause(),true);
 new MutationObserver(refresh).observe(D.documentElement,{attributes:true,attributeFilter:['lang','data-lang','data-script']});
 install();window.KAI?.done?.then?.(install);window.addEventListener('load',install,{once:true});
})();

;(() => {
function start() {
 const M=window.MJ, t=M.ux.t;
 // 分类仍由原组件生成。翻页键放在分类栏外，重建曲目或切换地区不会打断操作。
 for(const selector of ['#c-reg','#voybox .seg','#g-cat']){
   const rail=document.querySelector(selector);
   if(!rail) continue;
   const wrap=document.createElement('div');
   wrap.className='atlas-tabs';
   rail.before(wrap);wrap.append(rail);
   const arrows=[-1,1].map(dir=>{
     const b=document.createElement('button');
     b.type='button';b.className='atlas-page '+(dir<0?'prev':'next');
     b.hidden=true;b.dataset.raw='';
     b.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2.5 11.5 8 6 13.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
     b.onclick=e=>{
       e.stopPropagation();
       rail.scrollBy({left:dir*Math.max(64,rail.clientWidth-79),behavior:M.REDUCED?'instant':'smooth'});
     };
     if(dir<0)wrap.prepend(b);else wrap.append(b);return b;
   });
   function update(){
     const w=rail.clientWidth,left=rail.scrollLeft,max=rail.scrollWidth-w;
     if(!w)return;
     const used=wrap.classList.contains('paged');
     const overflow=rail.scrollWidth>(used ? wrap.clientWidth : w)+2 && ['scroll','auto'].includes(getComputedStyle(rail).overflowX);
     wrap.classList.toggle('paged',overflow);
     arrows.forEach((b,i)=>{
       b.hidden=!overflow;
       if(b.hidden)return;
       b.disabled=(i ? max-left : left) <= 2;
       const label=i?t('向右翻页','Next categories','次の分類','다음 분류'):t('向左翻页','Previous categories','前の分類','이전 분류');
       if(label!==b.title){b.title=label;b.setAttribute('aria-label',label)}
     });
   }
   let frame=0;
   const queue=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;update()})};
   const ro=new ResizeObserver(queue);
   ro.observe(rail);ro.observe(wrap.parentElement);
   new MutationObserver(queue).observe(rail,{childList:true,characterData:true,subtree:true});
   rail.addEventListener('scroll',queue,{passive:true});
   rail.addEventListener('wheel',e=>{
     if(e.ctrlKey||e.metaKey||e.shiftKey||e.deltaX||!e.deltaY||rail.scrollWidth<=rail.clientWidth)return;
     const old=rail.scrollLeft;
     rail.scrollLeft+=e.deltaY*(e.deltaMode?22:1);
     if(old!==rail.scrollLeft){e.preventDefault();e.stopPropagation()}
   },{passive:false});
   rail.addEventListener('focusin',e=>{
     if(rail.scrollWidth<=rail.clientWidth)return;
     const c=e.target.getBoundingClientRect(),r=rail.getBoundingClientRect();
     if(c.left<r.left || c.right>r.right)rail.scrollLeft+=(c.left+c.right-r.left-r.right)/2;
   });
   document.fonts?.ready.then(queue);queue();
 }
 // 史料占用原卡的阅读位置，关闭后恢复原卡和滚动位置。
 const src=document.getElementById('srcs'),close=document.getElementById('src-x'),ka=document.getElementById('ka');
 const narrow=matchMedia('(max-width:959px)');
 let label='';
 function sourceMode(){
   const use=src.open && ka?.classList.contains('in') && !ka.hidden && narrow.matches;
   if(use){
     if(!label)label=close.textContent;
     close.textContent=t('返回','Back','戻る','돌아가기');
     close.classList.add('atlas-back');
   }else if(label){
     close.textContent=label;label='';close.classList.remove('atlas-back');
   }
 }
 const mo=new MutationObserver(sourceMode);
 mo.observe(src,{attributes:true,attributeFilter:['open']});
 if(ka)mo.observe(ka,{attributes:true,attributeFilter:['class','hidden']});
 narrow.addEventListener('change',sourceMode);sourceMode();
}
if(window.KAI?.all)queueMicrotask(start);else addEventListener('mj-all',()=>queueMicrotask(start),{once:true});
})();
