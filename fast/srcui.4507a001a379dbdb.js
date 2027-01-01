/* 风物：点名城进入的全屏画面。
   at 所在城邑（须在 data.js 或 worlddata.js 中有此名）；r 时间；g 书口所标年代；t 题；x 正文；q 原文摘句；s 文献；p 画的出处；snd 声音 [文件, 音量]。
   画面的动作写在 scenes.js；取自画中的活动部分由 _制作/抠图.py 生成，见 sprites.js */
window.STORIES = [
{id:'qinhuai',at:'南京',r:'万历至崇祯　端午',g:'十七世纪初',t:'秦淮灯船',
 x:'秦淮河两岸河房相接，家家临水搭露台，挂竹帘纱幔。端午入夜，城中男女齐聚两岸看灯船。小船篷上悬羊角灯，十余艘首尾相连，锣鼓喧天，至半夜方散。',
 q:'船如烛龙火蜃，屈曲连蜷，蟠委旋折，水火激射。',s:'张岱《陶庵梦忆》卷四',p:'明　佚名《南都繁会图》，中国国家博物馆藏',snd:[['row',.55],['village',.34],['night',.22]]},
{id:'liu',at:'南京',r:'崇祯年间',g:'一六三〇年代',t:'柳敬亭说书',
 x:'柳敬亭面黑多疤，人称柳麻子，在南京说书，一天说一回，定价一两，须提前十天约请。说到武松打虎，店中空缸空坛皆嗡嗡作响；座中有人耳语，他便住口不说。后入左良玉军中为客。',
 q:'武松到店沽酒，店内无人，謈地一吼，店中空缸空甓皆瓮瓮有声。',s:'张岱《陶庵梦忆》卷五',p:'明　佚名《南都繁会图》，中国国家博物馆藏',snd:[['market',.56],['muyu',.34]]},
{id:'huxin',at:'杭州',r:'崇祯五年十二月',g:'1633年1月',t:'湖心亭看雪',
 x:'杭州连下三天大雪，湖上人声鸟声俱绝。张岱起更后乘小舟往湖心亭，亭中已有两人铺毡对坐，童子烧酒正沸。三人同饮三大杯作别。张岱问起姓氏，那两人皆为金陵人，客居于此。',
 q:'湖上影子，惟长堤一痕，湖心亭一点，与余舟一芥，舟中人两三粒而已。',s:'张岱《陶庵梦忆》卷三',p:'明　朱端《寒江独钓图》，东京国立博物馆藏',snd:[['storm',.54],['*pingsha-luoyan',.46]]},
{id:'jinshan',at:'镇江',r:'崇祯二年八月十六日',g:'1629年10月',t:'金山夜戏',
 x:'张岱北上兖州，夜泊金山。二更时入寺，于大殿张灯，演了几出韩世忠在金山与长江作战的戏。锣鼓一响，全寺僧人皆起身观看，无人敢问来者是谁。天将明时戏罢，张岱解缆过江。',
 q:'山僧至山脚，目送久之，不知是人、是怪、是鬼。',s:'张岱《陶庵梦忆》卷一',p:'明　仇英《秋江待渡图》，台北故宫博物院藏',snd:[['row',.5],['insects',.16],['opera',.14],['bell',.30]]},
{id:'yangzhou',at:'扬州',r:'崇祯年间　清明',g:'一六三〇年代',t:'扬州清明',
 x:'清明这天，扬州男女倾城而出，自钞关、南门至平山堂，沿途三十里，车马画船相接。祭扫过后，各家席地分食祭品，道旁有货郎，也有赌博、斗鸡、放风筝和说书的。弘光元年，清军破城。',
 q:'浪子相扑，童稚纸鸢，老僧因果，瞽者说书。',s:'张岱《陶庵梦忆》卷五',p:'明　仇英款《清明上河图》',snd:[['village',.24],['market',.28]]},
{id:'suzhou',at:'苏州',r:'崇祯年间　八月半',g:'一六三〇年代',t:'虎丘中秋夜',
 x:'中秋夜，苏州士绅、眷属、戏班、船户齐聚虎丘，自生公台至剑池，铺毡设席，遍地坐满。月上时，百十处鼓吹齐作；至更定渐歇，改以丝管相和唱曲。三更过后，唯余一人登场清唱，听者不敢击节。',
 q:'三鼓，月孤气肃，人皆寂阒，不杂蚊虻。',s:'张岱《陶庵梦忆》卷五',p:'明　仇英款《清明上河图》',snd:[['insects',.22],['*xiao',.44],['row',.18]]},
{id:'huaian',at:'淮安',r:'崇祯年间',g:'一六三〇年代',t:'漕船过淮',
 x:'江南漕粮沿运河北上，过淮安入黄河，每年定额四百万石，用船一万一千余艘、官军十二万人。沿河闸坝相望，粮船过闸须挽拽而上。崇祯末年，山东、河南兵荒相继，漕运屡断，京师粮价飞涨。',
 q:'',s:'据《明史·食货志》',p:'明　仇英款《清明上河图》',snd:[['row',.50],['horse',.20],['market',.20]]},
{id:'shaoxing',at:'绍兴',r:'万历至崇祯　元宵',g:'十七世纪初',t:'绍兴灯景',
 x:'绍兴竹子、灯与蜡烛价廉，家家张灯，张不起的引以为耻。自大街至陋巷，处处搭棚悬灯。十字街木棚中悬着大灯，绘着《四书》与《千家诗》里的故事，众人围观猜谜。乡间夫妇白日进城，东穿西走，称作钻灯棚、走灯桥。',
 q:'贱，故家家可为之；贱，故家家以不能灯为耻。',s:'张岱《陶庵梦忆》卷六',p:'明　佚名《上元灯彩图》，私人藏',snd:[['night',.55],['village',.28]]},
{id:'yanzhou',at:'兖州',r:'崇祯初年　元宵',g:'约1630年',t:'鲁藩烟火',
 x:'兖州鲁王府放烟火，必先张灯，殿壁、楹柱、屏风、伞盖无处不是灯。鲁王坐于殿上，殿前搭起几层木架，燃放黄蜂出窠、撒花盖顶等各色花样。崇祯十五年冬，清军入塞破兖州，鲁王朱以派自缢。',
 q:'天下之看灯者，看灯灯外；看烟火者，看烟火烟火外。',s:'张岱《陶庵梦忆》卷二',p:'明　佚名《明宪宗元宵行乐图》，中国国家博物馆藏',snd:[['fireworks',.62],['orch',.22]]},
{id:'taian',at:'泰安州',r:'崇祯年间',g:'一六三〇年代',t:'泰安州客店',
 x:'赴泰山进香之人，距客店尚有一里来路，便望见马厩二三十间，近旁又有戏子寓所二十余处。投店先记名，每人交店钱三钱八分、山税一钱八分。待香客下山，店家设席演戏，贺其求官得官、求子得子。',
 q:'谓烧香后，求官得官，求子得子，求利得利，故曰贺也。',s:'张岱《陶庵梦忆》卷四',p:'明　仇英款《清明上河图》',snd:[['market',.40],['horse',.30],['opera',.14]]},
{id:'dengshi',at:'北京',r:'崇祯八年前后　正月',g:'约1635年',t:'东华门灯市',
 x:'正月初八至十七，东华门外二里长街白日开市，入夜观灯。各省货物、前代古董、外洋珍奇与日用器物罗列街市，人不得回首，车不能掉头。两旁楼上张毡挂帘，多为勋戚官宦所占。',
 q:'灯市者，朝逮夕，市；而夕逮朝，灯也。',s:'刘侗、于奕正《帝京景物略》卷二',p:'明　佚名《上元灯彩图》，私人藏',snd:[['market',.55],['village',.22]]},
{id:'yanan',at:'延安',r:'崇祯元年至二年',g:'1628年至1629年',t:'蓬草与树皮',
 x:'延安府一年未雨。八九月间，百姓争采山中蓬草为食；十月以后蓬草采尽，改剥树皮；至年底树皮亦尽，只得掘山中石块充饥，不出几天便腹胀而死。行人马懋才上疏陈情，其时民变已遍及陕北。',
 q:'与其坐而饥死，何不为盗而死？',s:'马懋才《备陈大饥疏》',p:'明　周臣《流民图》，克利夫兰美术馆藏',snd:[['storm',.54],['*pei-lan',.40]]},
{id:'songjiang',at:'松江',r:'崇祯十四年至十五年',g:'1641年至1642年',t:'蝗灾与粥厂',
 x:'松江大旱，蝗虫蔽天，食尽庄稼。知府方岳贡命罪人捕蝗抵罚，次年春又劝富户捐米，设厂煮粥。饥民扶老携幼而来，有人倒毙途中。白米涨至每石五两银子。',
 q:'亢旱，蜚蝗蔽天，焦禾杀稼。',s:'叶梦珠《阅世编》卷一',p:'明　周臣《流民图》，克利夫兰美术馆藏',snd:[['locust',.50],['storm',.18]]},
{id:'jingdezhen',at:'景德镇',r:'崇祯十年前后',g:'约1637年',t:'过手七十二',
 x:'景德镇制瓷，从舂土、澄泥、造坯、画青、施釉到装匣入窑，一件要过手七十二次。窑火烧十二个时辰，先在窑门烧十个时辰，再从天窗投柴烧两个时辰。瓷器装船出鄱阳湖，有的由海商贩往外洋。',
 q:'共计一坯工力，过手七十二，方克成器。',s:'宋应星《天工开物·陶埏》',p:'明　宋应星《天工开物》插图',snd:[['fire',.60],['market',.14]]},
{id:'yuegang',at:'月港',r:'万历末至崇祯年间',g:'十七世纪初',t:'月港出海',
 x:'自隆庆年间起，漳州月港准许商民出海。大船宽三丈五六尺，长十余丈，造价千余两。海上凭罗盘定向，以更数计程，一昼夜约十更，并垂绳测水深。赴吕宋的船去载生丝、瓷器，回程多载银钱。',
 q:'海门以出，洄沫粘天，奔涛接汉，无复崖涘可寻，村落可志，驿程可计也。',s:'张燮《东西洋考》卷九',p:'明　佚名《倭寇图卷》，东京大学史料编纂所藏',snd:[['ship',.75],['gull',.16]]},
{id:'dayuan',at:'台湾',r:'荷兰据台时期',g:'1624年至1662年',t:'大员商馆',
 x:'荷兰东印度公司在大员沙洲筑热兰遮城，收购鹿皮运往日本，并招福建移民种稻植蔗。万历年间陈第随军至此，记述山中鹿群成百上千，土人冬日合围，以镖猎鹿。几十年间捕猎过度，鹿群日渐稀少。',
 q:'山最宜鹿，儦儦俟俟，千百为群。',s:'陈第《东番记》',p:'荷兰　芬伯翁斯《大员港市鸟瞰图》，奥地利国家图书馆藏',snd:[['ship',.45],['gull',.34]]},
{id:'kyoto',at:'京都',r:'庆长末年',g:'约1615年',t:'洛中洛外',
 x:'天皇与公家居于京都，德川氏筑二条城镇守。四条河原搭台演歌舞伎，市中店铺相接，祇园会的山车穿街而过。西阵织工所用生丝多来自中国，由葡萄牙与中国商船运抵长崎，再转贩至此。',
 q:'',s:'',p:'日本　岩佐又兵卫《洛中洛外图屏风》（舟木本），东京国立博物馆藏',snd:[['fest',.55],['market',.20]]},
{id:'nagasaki',at:'长崎',r:'庆长至宽永年间',g:'1600年至1639年',t:'南蛮船来航',
 x:'葡萄牙商船每年自澳门载中国生丝赴长崎，换取日本白银。船长登岸，传教士列队相迎。岛原之乱后，幕府禁止葡船入港，将荷兰商馆迁至出岛；中国商船仍可往来，贸易收归幕府直辖。',
 q:'',s:'',p:'日本　狩野内膳《南蛮屏风》，神户市立博物馆藏',snd:[['ship',.50],['gull',.18],['walla',.20]]},
{id:'edo',at:'江户',r:'明历三年正月',g:'1657年3月',t:'明历大火',
 x:'江户本妙寺起火，北风大作，连烧三天，城下街市与大名宅邸大半成灰，死者数万，江户城天守亦遭焚毁。幕府开仓施粥，重划街道，多留空地以断火路。天守此后未再重建。',
 q:'',s:'',p:'日本　田代幸春《江户火事图卷》，1814年绘，江户东京博物馆藏',snd:[['fire',.60],['storm',.23],['walla',.19]]},
{id:'batavia',at:'巴达维亚',r:'荷兰东印度公司时期',g:'约1661年',t:'巴达维亚鱼市',
 x:'1619年，荷兰人毁去雅加达，筑城建港，改名巴达维亚，将东印度公司在亚洲的总部设于此地。城中福建移民甚多，开店、种蔗、造船，荷兰人设甲必丹管辖。城堡外的鱼市上，南洋各族与华人杂处。',
 q:'',s:'',p:'荷兰　贝克曼《巴达维亚城堡》，荷兰国立博物馆藏',snd:[['rain',.42],['gamelan',.36],['walla',.16]]},
{id:'amsterdam',at:'阿姆斯特丹',r:'荷兰共和国',g:'1656年',t:'水坝广场',
 x:'东印度公司总部设于阿姆斯特丹，自亚洲运来的胡椒、丝绸、瓷器就地拍卖。明清易代之际景德镇出货锐减，公司转向日本有田订瓷，代尔夫特窑场亦仿制青花。左侧脚手架内，是1648年动工的新市政厅。',
 q:'',s:'',p:'荷兰　林格尔巴赫《水坝广场》，阿姆斯特丹博物馆藏',snd:[['adam',.40],['westmkt',.34],['horse',.16]]},
{id:'london',at:'伦敦',r:'复辟王政',g:'1666年9月',t:'伦敦大火',
 x:'布丁巷一家面包房夜里起火，东风助势，连烧四天，毁民房一万三千余所，圣保罗大教堂亦遭焚毁。上一年城中刚经大疫，死者逾七万。灾后改用砖石重建，并拓宽街道。',
 q:'',s:'',p:'荷兰画派　佚名《伦敦大火》，伦敦博物馆藏',snd:[['fire',.62],['storm',.20],['walla',.13]]},
{id:'vienna',at:'维也纳',r:'神圣罗马帝国',g:'1683年9月',t:'维也纳之围',
 x:'1683年7月，奥斯曼大军围攻维也纳，掘地道、埋火药，城墙几处崩塌。9月12日，波兰王索别斯基率联军自卡伦山冲下，奥斯曼军溃走。不到一个月后，施琅率军登上台湾受降。',
 q:'',s:'',p:'马丁《维也纳之战》',snd:[['battle',.58],['horse',.12]]},
{id:'lisbon',at:'里斯本',r:'葡萄牙复国之后',g:'1662年',t:'王宫广场',
 x:'葡萄牙从1580年起由西班牙国王兼领。1640年12月，里斯本起事，拥立布拉干萨公爵为王，是为若昂四世。澳门得到消息后仍奉葡王，同马尼拉的贸易随之中断。',
 q:'',s:'',p:'荷兰　斯托普《王宫广场》，里斯本博物馆藏',snd:[['lisbon',.42],['carriage',.34],['walla',.16]]},
{id:'agra',at:'阿格拉',r:'莫卧儿帝国',g:'约1639年',t:'沙贾汗观斗象',
 x:'沙贾汗在位时莫卧儿国势鼎盛，于阿格拉城外朱木拿河畔营建泰姬陵，动用两万人，历时二十余年。他常登城楼观看斗象。1658年，其子奥朗则布夺位，将他囚于阿格拉堡，直至去世。',
 q:'',s:'',p:'莫卧儿　《帝王纪》册页，大都会艺术博物馆藏',snd:[['hindu',.60],['walla',.24]]}
];

(() => {
'use strict';
const M = window.MJ, $ = M.$, { clamp, ss, mix } = M;
const cv = $('st-cv'), g = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
let S = null, C = null, clock = 0, G0 = null, W = 1, H = 1, img = null, iw = 1, ih = 1, seenAt = 0, token = 0; const cam = { x: .5, y: .5, s: 1 }, drag = { x: 0, y: 0, z: 1, idle: 99 };
/* 有风物的城邑画重圈 */
for (const q of STORIES) { const n = M.nodes.find(n => n.name === q.at && !n.ghost), c = M.world.cities.filter(c => c.name === q.at && (n ? c.n === n : true)); q.node = n || null; for (const o of [n, ...c]) if (o) (o.tale || (o.tale = [])).push(q); if (!n && !c.length) console.warn('风物缺地名', q.at); if (!SCENES[q.id]) console.warn('风物缺画面', q.id); q.n = (n || c[0] || { label: q.at }).label; }
/* 文字框：底色加深，免与画中线条相混；约 18 秒后自动收起，手机上收成只余标题的一行，横屏收成时代与题目的窄条，点按展开或收起，鼠标移上去暂时展开 */
document.head.append(Object.assign(document.createElement('style'), { textContent: `#s-leaf{background:rgba(13,21,39,.94)!important;pointer-events:auto}
#s-bar{isolation:isolate}
#s-bar::before{content:"";position:absolute;inset:-34px 0 0;z-index:-1;pointer-events:none;background:linear-gradient(to top,rgba(9,15,29,.74) 35%,rgba(9,15,29,0))}
@container (max-width:759px) or (max-height:480px){#s-bar::before{background:linear-gradient(to top,rgba(9,15,29,.94) 72%,rgba(9,15,29,0))}#s-leaf{cursor:pointer}#s-page{min-height:0!important}#s-t{display:flex!important;justify-content:space-between;align-items:center}#s-t::after{content:"";width:9px;height:9px;margin:0 6px 6px 12px;flex:none;border:solid var(--gold);border-width:0 2px 2px 0;transform:rotate(45deg)}#story.fold #s-t::after{transform:rotate(-135deg);margin-bottom:-4px}#story.fold #s-x{display:none}}
@container (min-width:760px) and (min-height:481px){#s-leaf{cursor:pointer;transition:opacity .7s,height .7s cubic-bezier(.3,.6,.3,1)}#s-page{overflow:hidden;transition:width .7s cubic-bezier(.3,.6,.3,1)}#s-r,#s-t{white-space:nowrap}#s-x{transition:opacity .4s .4s}#story.fold #s-leaf{height:min(262px,calc(100cqh - 186px))}#story.fold #s-page{width:calc(var(--col)*3 + 2px)}#story.fold #s-x{opacity:0;transition:opacity .25s}:root.hz #s-t{white-space:normal;text-wrap:balance}:root.hz #story.fold #s-leaf{height:auto}:root.hz #story.fold #s-page{width:100%}:root.hz #story.fold #s-x{display:none}:root[data-lang=ja] #s-t{white-space:normal}:root[data-lang=ja] #s-page{transition:none}:root[data-lang=ja] #story.fold #s-page{width:max-content!important}:root[data-lang=ja] #story.fold #s-leaf{height:min(430px,calc(100cqh - 210px))}:root[data-lang=ja] #story.fold #s-x{display:none}}
@media (prefers-reduced-motion:reduce){#s-leaf,#s-page,#s-x{transition:none!important}}` }));

/* ---------- 着色器：先画底与活动部分，再合成光色，最后叠粒子 ----------
   活动部分画在 tS 上，tS 的透明度就是它们的覆盖率：水光、月光、灯影据此不画到船和人身上 */
const HEAD = `#version 300 es
precision highp float;
`, FULL = '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}';
// 底画。云、烟、水只在划定范围内流动：同一处取前后两段，交替淡入；取样处若已在范围以外，仍用原处的像素，房屋和人不会被拖进来
const F_BG = HEAD + `uniform vec2 res,img,cc; uniform float cs,time; uniform sampler2D tI,tF; out vec4 o; vec2 gx,gy;
vec3 T(vec2 u){ return textureGrad(tI,clamp(u,.0005,.9995),gx,gy).rgb; }
void main(){ vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y), uv=cc+(px-res*.5)/(cs*img); gx=vec2(1./(cs*img.x),0.); gy=vec2(0.,1./(cs*img.y)); vec4 f=texture(tF,clamp(uv,0.,1.)); vec3 c=T(uv);
  if(f.b>.02){ vec2 d=(f.rg-.5)*.12*f.b; float a=fract(time/7.+f.a), b=fract(a+.5); vec2 p=uv-d*a, q=uv-d*b; c=mix(mix(c,T(p),smoothstep(.02,.5,texture(tF,p).b)),mix(c,T(q),smoothstep(.02,.5,texture(tF,q).b)),abs(a*2.-1.)); }
  o=vec4(c,0.); }`;
const V_SP = HEAD + `uniform vec4 box; uniform vec2 res,piv,rot,mg; out vec2 lq,sp; void main(){ lq=vec2(gl_VertexID&1,gl_VertexID>>1)*(1.+2.*mg)-mg; vec2 p=(lq-piv)*box.zw; p=mat2(rot.x,rot.y,-rot.y,rot.x)*p+box.xy; sp=p; gl_Position=vec4(p/res*vec2(2.,-2.)+vec2(-1.,1.),0.,1.); }`;
/* 活动部分。fly 旗与幌子：系点至末端的连线，fw 为 (摆幅,相位,波数,末端是否也系住)，越近末端越大，外形不拉长。
   wh 车轮 (轴,半径,转角)，wv (扁度,辐条数,可见的起止角)：辐条转过一格即复原，不牵动盖在轮上的布。
   foot 脚底纵位：画中不动的人、树、屋若站得更近，走过的人整片被其遮住 */
const F_SP = HEAD + `in vec2 lq,sp; uniform vec4 src,wh,wv,fly,fw; uniform vec2 res,img,cc,pq,dep; uniform float cs,al,flip,foot; uniform sampler2D tA,tM,tO; out vec4 o;
void main(){ vec2 q=vec2(flip>0.?lq.x:1.-lq.x,lq.y), gx=dFdx(q)*src.zw, gy=dFdy(q)*src.zw;
  if(fw.x>0.){ vec2 v=(q-fly.xy)*pq, e=(fly.zw-fly.xy)*pq; float L=length(e); e/=L; float s=clamp(dot(v,e)/L,0.,1.), k=fw.w>.5?sin(s*3.1416):s*sqrt(s); q-=vec2(-e.y,e.x)*fw.x*L*k*(sin(fw.y-s*fw.z)+.38*sin(fw.y*1.62-s*fw.z*1.9+1.3))/pq; }
  if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) discard;
  vec4 c=textureGrad(tA,src.xy+q*src.zw,gx,gy);
  if(wh.z>0.){ vec2 v=(q-wh.xy)*pq; v.y/=wv.x; float r=length(v), A=atan(v.y,v.x); if(r<wh.z*pq.x&&A>wv.z&&A<wv.w){ float st=6.28318/wv.y, p=mod(wh.w,st), k=p/st, A1=A-p, A2=A1+st; float w1=(1.-k)*step(wv.z,A1), w2=k*step(A2,wv.w); if(w1+w2>.001){ vec2 a=wh.xy+vec2(cos(A1),sin(A1)*wv.x)*r/pq, b=wh.xy+vec2(cos(A2),sin(A2)*wv.x)*r/pq; c=(textureGrad(tA,src.xy+a*src.zw,gx,gy)*w1+textureGrad(tA,src.xy+b*src.zw,gx,gy)*w2)/(w1+w2); } } }
  float a=c.a*al; if(a<.004) discard; vec2 w=cc+(sp-res*.5)/(cs*img); if(w.x<0.||w.x>1.||w.y<0.||w.y>1.) discard;
  if(foot>0.){ vec4 m=texture(tM,w); a*=1.-m.g*step(foot,m.a+.003); if(dep.y>0.){ vec4 d=texture(tO,w); a*=1.-d.g*step(foot+.003,d.r>.996?9.:dep.x+d.r*(1.-dep.x)); } }
  o=vec4(c.rgb*a,a); }`;
const EDGE = `float dark(vec2 v,vec2 px,vec2 res){ return max(.44*smoothstep(res.y*.88,res.y*1.04,px.y),.40*smoothstep(res.x*.13,0.,px.x)); }`;
const F_FX = HEAD + `uniform vec2 res,img,cc,low; uniform float cs,time,open,night,wave,sharp,fDrought,fGilt,fDraw; uniform vec4 moon,fxA,fxB; uniform vec4 lamp[40]; uniform int nL; uniform sampler2D tS,tM,tI; out vec4 o;
${M.GLSL}${EDGE}
float flakes(vec2 p,float size,float r,vec2 v,float seed){ vec2 q=p/size-v*time/size; vec2 c=floor(q),f=fract(q)-.5; float h=h1(c+seed); if(h>r) return 0.; vec2 j=(vec2(h1(c+seed+3.1),h1(c+seed+7.7))-.5)*.62; j.x+=.13*sin(time*(1.+h*3.)+h*40.); float s=.035+.05*h1(c+seed+1.3); f-=j; f+=.012*sin(f.yx*90.+h*30.); return smoothstep(s,s*.25,length(f)); }
void main(){
  ivec2 ip=ivec2(gl_FragCoord.xy); vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y), uv=cc+(px-res*.5)/(cs*img), asp=vec2(img.x/img.y,1.), k=uv*asp, sw=px/res.y; float t=time;
  vec4 s4=texelFetch(tS,ip,0); vec3 col=s4.rgb; ivec2 mx=ivec2(res)-1; vec3 bl=(texelFetch(tS,clamp(ip+ivec2(1,0),ivec2(0),mx),0).rgb+texelFetch(tS,clamp(ip-ivec2(1,0),ivec2(0),mx),0).rgb+texelFetch(tS,clamp(ip+ivec2(0,1),ivec2(0),mx),0).rgb+texelFetch(tS,clamp(ip-ivec2(0,1),ivec2(0),mx),0).rgb)*.25; col=clamp(col+(col-bl)*sharp,0.,1.);
  vec4 m=texture(tM,clamp(uv,0.,1.)); float lum=dot(col,vec3(.3,.59,.11)), wm=m.r*(1.-s4.a); vec3 navy=vec3(.036,.058,.108);
  // 泥金线稿：随笔锋自右向左显出。未画出处仍是同一张纸，只隐去线条
  if(fDraw>0.){ float ink=smoothstep(.10,.42,col.r-col.b*.55); if(fDraw<1.){ float e=(1.-uv.x)+.05*(fb(k*7.)-.5)+.02*(ns(k*60.)-.5), p=fDraw*1.12-.04, v=smoothstep(p+.012,p-.02,e), gl=exp(-pow((e-p)*26.,2.)); vec3 bare=vec3(0.122,0.196,0.329)*(1.+.10*(ns(k*vec2(700.,820.))-.5)); col=mix(bare,col,v)+ink*gl*vec3(1.,.82,.46)*.7; } float s=exp(-pow((uv.x-fract(t*.03)*1.6+.3)*9.,2.)); col+=ink*s*vec3(.20,.15,.06)*smoothstep(.6,1.,fDraw); }
  // 水光：疏密不匀的细纹，随水色深浅而变，只在水面，不上船身
  if(wm>.01&&wave>0.){ float sp=ns(vec2(k.x*34.+t*.20,k.y*250.-t*.55))*.6+ns(vec2(k.x*61.-t*.28,k.y*410.+t*.40))*.4, pt=smoothstep(.40,.72,fb(vec2(k.x*3.2+t*.03,k.y*7.-t*.02))); col+=wm*wave*pt*smoothstep(.56,.80,sp)*(col*vec3(.26,.25,.22)+vec3(.035,.034,.030))*(1.-.72*smoothstep(.50,.80,lum)); }
  if(fDrought>0.){ col=mix(vec3(lum),col,.45)*vec3(1.16,.93,.62); col=mix(col,vec3(.80,.55,.25),.16+.06*fb(k*3.+t*.03)); }
  // 金地：只有极轻的明暗推移，原本就亮的地方不再提亮
  if(fGilt>0.){ float g=fGilt*smoothstep(.10,.34,col.r-col.b)*smoothstep(.35,.60,lum)*smoothstep(.90,.70,lum), s=exp(-pow((k.x*.8+k.y*.5-fract(t*.022)*3.4+.5)*1.7,2.)); col*=1.+g*(.055*s+.010*sin(t*.5+k.x*4.)); }
  if(fxA.y>0.){ float f=fb(vec2(k.x*1.3-t*.022,k.y*1.8)); col*=1.-fxA.y*.26*smoothstep(.40,.72,f); col+=col*fxA.y*.08*smoothstep(.62,.40,f); }
  // 夜色与灯火
  vec3 day=col; if(night>0.){ vec3 nt=mix(vec3(lum),col,.42)*vec3(.20,.29,.52); nt+=vec3(.010,.018,.040); col=mix(day,nt,night); }
  // 灯火只照亮灯面与近旁的人物器具，素绢与水面所受很少，不成光团；水中灯影为细碎的一道
  float warm=0., rf=0.; for(int i=0;i<nL;i++){ vec4 L=lamp[i]; vec2 d=(uv-L.xy)*asp; float q=length(d)/L.z; if(q<2.4) warm+=L.w*(.95+.05*sin(t*(1.7+fract(float(i)*.37)*2.)+float(i)*2.4))*(.92*exp(-q*q*1.15)+.12/(1.+q*q*1.6)*smoothstep(2.4,1.,q)); if(wm>.02&&night>.3&&d.y>0.&&d.y<L.z*3.2) rf+=L.w*exp(-pow(d.x/(L.z*.32),2.))*(1.-d.y/(L.z*3.2))*smoothstep(.46,.74,ns(vec2(k.x*42.,k.y*300.-t*1.8))); }
  if(warm>.003){ float dl=dot(day,vec3(.3,.59,.11)); vec3 av=textureLod(tI,clamp(uv,0.,1.),6.).rgb; vec3 sm=mix(day,textureLod(tI,clamp(uv,0.,1.),2.6+log2(max(1.,img.y/1500.))).rgb,.86*(1.-s4.a)); vec3 aw=textureLod(tI,clamp(uv,0.,1.),8.5).rgb, s1=mix(day,textureLod(tI,clamp(uv,0.,1.),1.+log2(max(1.,img.y/1500.))).rgb,.86*(1.-s4.a)); float ds=min(length(sm-av),length(sm-aw)), d1=min(length(s1-av),length(s1-aw)); for(int i=0;i<4;i++){ vec2 e=vec2(i<2?.13:0.,i<2?0.:.13)*(i%2==0?1.:-1.)/asp; vec3 b=textureLod(tI,clamp(uv+e,0.,1.),5.).rgb; ds=min(ds,length(sm-b)); d1=min(d1,length(s1-b)); } float own=max(smoothstep(.06,.24,min(ds,d1)),.55*s4.a), face=mix(.40,1.,own)*(1.-.6*wm); warm=1.-exp(-warm*.92*face); float gl0=mix(.16,1.,smoothstep(0.,.5,night)), pale=smoothstep(.42,.86,dot(sm,vec3(.3,.59,.11))); col+=day*vec3(1.,.72,.43)*warm*(.18+.98*night)*gl0; col+=vec3(1.,.76,.44)*day*pale*warm*warm*.50*night; }
  // 画中原有的火：亮处随气流向上明灭
  if(m.b>.01){ float f=m.b*smoothstep(.10,.42,day.r-day.b)*smoothstep(.22,.62,day.r), n=fb(vec2(k.x*11.+sin(t*.4)*.3,k.y*8.+t*.95)), n2=fb(vec2(k.x*26.-t*.2,k.y*17.+t*2.1)); col+=f*day*((n<.42?vec3(.80):vec3(1.,.62,.30))*(n-.42)*1.15+vec3(1.,.80,.46)*max(0.,n2-.50)*.95*smoothstep(.5,.85,day.r)); }
  if(rf>0.) col+=wm*vec3(.95,.60,.27)*rf*.20*night;
  // 月：淡白的一轮，绢纹透出，树梢云气仍在月前；水上月光细碎，不成柱
  if(moon.z>0.){ vec2 d=(uv-moon.xy)*asp; float q=length(d), nn=smoothstep(.2,.6,night), dl=dot(day,vec3(.3,.59,.11)), disc=smoothstep(moon.z*1.03,moon.z*.86,q)*smoothstep(.26,.50,dl)*(1.-s4.a); vec3 mc=vec3(.87,.85,.75)*(.50+.62*dl)*(.94+.10*fb(d*46.)); col+=col*vec3(.75,.85,1.)*(.55*exp(-q*9.)+.35*exp(-q*26.))*nn*(1.-disc); col=mix(col,mc,disc*nn*.94); if(wm>.01&&moon.w>0.&&d.y>0.){ float w=wm*exp(-pow(d.x/(.05+.16*d.y),2.)), gt=ns(vec2(k.x*46.+t*.18,k.y*430.-t*1.5))*.55+.45*ns(vec2(k.x*83.-t*.15,k.y*290.+t*.9)); col+=vec3(.70,.77,.86)*w*moon.w*.15*smoothstep(.52,.88,gt)*smoothstep(.25,.62,fb(vec2(k.x*9.,k.y*22.-t*.10)))*nn; } }
  // 日光、烟岚、尘
  if(fxB.y>0.){ float a=sw.x*.86+sw.y*.62, r=ns(vec2(a*5.+t*.03,1.))*.6+ns(vec2(a*13.-t*.05,7.))*.4; r=smoothstep(.45,.85,r)*smoothstep(1.15,.05,sw.y)*(.75+.25*sin(t*.23)); col+=col*vec3(1.,.90,.66)*r*fxB.y*.30; }
  if(fxA.x>0.){ float f=fb(vec2(k.x*2.2-t*.030,k.y*5.+t*.008)); f=smoothstep(.40,.90,f+.18*sin(k.y*7.+1.)); col=mix(col,mix(vec3(.86,.82,.72),vec3(.25,.33,.50),night),f*fxA.x*.50); }
  if(fxA.z>0.){ float f=fb(vec2(sw.x*2.-t*.22,sw.y*3.4+.2*sin(t*.2))); col=mix(col,vec3(.66,.53,.36),fxA.z*.34*smoothstep(.36,.95,f)); }
  // 雨：细短的斜丝，远密近疏，各层斜度略异
  if(fxA.w>0.){ col=mix(col,vec3(lum)*vec3(.62,.70,.78),.30*fxA.w); float s=0.; for(int i=0;i<4;i++){ float fi=float(i), z=1.+.40*fi; vec2 q=vec2(sw.x+sw.y*(.10+.022*fi),sw.y)*vec2(118.,13.)/z; float cx=floor(q.x); q.y-=t*(15.+3.*fi)/z+h1(vec2(cx,fi))*9.; vec2 c=vec2(cx,floor(q.y)),f=fract(q); float h=h1(c+fi*31.); if(h<.34){ float x=abs(f.x-.2-.6*h1(c+9.)), l=.35+.6*h1(c+4.); s+=smoothstep(.055,.0,x)*smoothstep(0.,.2,f.y)*smoothstep(l,l*.55,f.y)*(.42-.06*fi); } } col=mix(col,mix(vec3(.76,.81,.86),vec3(.36,.40,.44),smoothstep(.38,.60,lum)),clamp(s*fxA.w*.62,0.,.34)); }
  if(fxB.x>0.){ float s=flakes(sw,.022,.50,vec2(.018,.050),1.)*.6+flakes(sw,.036,.42,vec2(.030,.080),9.)*.7; col=mix(col,vec3(.90,.92,.94),clamp(s*fxB.x,0.,.8)); }
  // 四边压暗，衔接地图底色；手机上画底移到文字框后面时渐隐入底色；入场时墨色自中央化开
  vec2 vv=px/res-.5; col*=1.-.40*smoothstep(.40,.88,length(vv*vec2(1.,1.06))); col=mix(col,navy,dark(vv,px,res)); if(low.y>0.) col=mix(col,navy,smoothstep(low.x,low.y,px.y)); if(uv.y>1.||uv.y<0.) col=navy;
  if(open<1.){ float rv=length(vv*vec2(1.,.8))*1.25+.55*(fb(sw*3.2)-.5)+.16*(ns(sw*22.)-.5), op=smoothstep(rv-.10,rv+.16,open*1.5); col=mix(navy,col,op); col+=vec3(.89,.77,.50)*smoothstep(.12,.0,abs(open*1.5-rv-.02))*.10*(1.-open); }
  o=vec4(col,1.);
}`;
/* 粒子。b 为 (转角,图样,叠加 1、平铺 0、平铺且还原本色 -1,遮挡)；遮挡的整数部分：1 让开船和人，2 让开前景的树石屋宇，其上为所限的范围，小数部分为脚底纵位 */
const V_PT = HEAD + `layout(location=0) in vec4 a; layout(location=1) in vec4 b; layout(location=2) in vec4 c; uniform vec2 res; out vec2 uv; out vec4 co; out float ad; flat out float cl;
void main(){ vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1); float s=sin(b.x), k=cos(b.x); vec2 p=(q-.5)*a.zw; p=mat2(k,s,-s,k)*p+a.xy; vec2 o0=vec2(mod(b.y,8.),floor(b.y/8.))*.125, sz=vec2(.125); uv=o0+(q*.98+.01)*sz; co=c; ad=b.z; cl=b.w; gl_Position=vec4(p/res*vec2(2.,-2.)+vec2(-1.,1.),0.,1.); }`;
const F_PT = HEAD + `in vec2 uv; in vec4 co; in float ad; flat in float cl; uniform vec2 res,img,cc,dep,low; uniform float cs; uniform sampler2D tP,tS,tM,tO,tN; out vec4 o; ${EDGE}
void main(){ vec4 t=texture(tP,uv); float add=max(ad,0.); if(ad<0.) t.rgb=min(t.rgb/max(t.a,.004),1.); vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y), w=cc+(px-res*.5)/(cs*img); float a=t.a*co.a; if(a<.003) discard; int f=int(cl); float ft=fract(cl);
  if((f&1)>0) a*=1.-texelFetch(tS,ivec2(gl_FragCoord.xy),0).a;
  if((f&2)>0){ vec4 m=texture(tM,w); a*=1.-m.g*step(ft,m.a+.003); if(dep.y>0.){ vec4 d=texture(tO,w); a*=1.-d.g*step(ft+.003,d.r>.996?9.:dep.x+d.r*(1.-dep.x)); } }
  int r=f>>2; if(r>0){ if(w.x<0.||w.x>1.||w.y<0.||w.y>1.) discard; vec4 n=texture(tN,w); a*=r==1?n.r:r==2?n.g:r==3?n.b:n.a; }
  float e=dark(vec2(0.),px,res); if(low.y>0.) e=max(e,smoothstep(low.x,low.y,px.y)); o=vec4(mix(t.rgb*co.rgb,ad>.5?vec3(0.):vec3(.036,.058,.108),e)*a,a*(1.-add)*(1.-step(.999,e))); }`;
/* 窑火。自后向前逐条画：前面的火舌遮住后面的线，每条只勾外廓，线宽按像素算，粗细匀称，没有接头 */
const V_FL = HEAD + `uniform vec4 box; uniform vec2 res; void main(){ vec2 p=box.xy+vec2(gl_VertexID&1,gl_VertexID>>1)*box.zw; gl_Position=vec4(p/res*vec2(2.,-2.)+vec2(-1.,1.),0.,1.); }`;
const F_FL = HEAD + `uniform vec2 res,img,cc,foot; uniform vec4 fl; uniform float cs,time,al,lw,reg; uniform sampler2D tN; out vec4 o;
float h(float n){ return fract(sin(n*127.1+311.7)*43758.5453); }
float edge(float d,float w){ return smoothstep(w*.5+.6,w*.5-.6,abs(d)/max(.6,length(vec2(dFdx(d),dFdy(d))))); }
void main(){ vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y), w=cc+(px-res*.5)/(cs*img), p=vec2(px.x-foot.x,foot.y-px.y); float ln=0., body=0.;
  const vec3 F[5]=vec3[5](vec3(.0,.66,1.),vec3(-.50,.44,.52),vec3(.52,.40,.38),vec3(-.16,.34,.43),vec3(.30,.30,.33)); // 位置、半宽、高
  for(int i=0;i<5;i++){ float fi=float(i); if(fi>=fl.z) break; float s=fl.w+fi*3.1, k=F[i].x, hw=fl.x*F[i].y, H=fl.y*F[i].z*(.92+.08*sin(time*(1.1+.6*h(s))+fi*2.1));
    float v=p.y/H, u=clamp(v,0.,1.), c=k*fl.x*(1.-.22*u)+hw*pow(u,1.7)*(1.1*sin(u*3.4-time*1.7+s*1.7)+.35*sin(u*6.4-time*2.6+s*2.9)), a=abs(p.x-c), W=hw*2.3*pow(1.-u,1.35)*pow(u+.05,.42), d=W-a-max(0.,v-1.)*hw*4.;
    float in_=step(0.,d);
    ln=mix(ln,0.,in_); body=max(body,in_*(1.-u)); ln=max(ln,edge(d,lw*mix(1.,.62,u))); }
  float v=clamp(p.y/fl.y,0.,1.), a=max(ln,body*.16); if(reg>0.){ vec4 n=texture(tN,w); a*=reg<1.5?n.r:reg<2.5?n.g:reg<3.5?n.b:n.a; } a*=al; if(a<.003) discard;
  o=vec4(mix(vec3(.95,.60,.27),vec3(.91,.77,.49),v)*a,a); }`;
const prog = (vs, fs) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); g.attachShader(p, x); } g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p)); const U = { p }, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const u = g.getActiveUniform(p, i).name; U[u.replace('[0]', '')] = g.getUniformLocation(p, u); } return U; };
const TEX = { tI: 0, tF: 1, tM: 2, tA: 3, tQ: 4, tP: 5, tS: 6, tO: 7, tN: 8 }, tx = {};
function tex(n, mip) { const t = tx[n] || (tx[n] = g.createTexture()); g.activeTexture(g.TEXTURE0 + TEX[n]); g.bindTexture(g.TEXTURE_2D, t); for (const [k, v] of [['MIN_FILTER', mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR], ['MAG_FILTER', g.LINEAR], ['WRAP_S', g.CLAMP_TO_EDGE], ['WRAP_T', g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, g['TEXTURE_' + k], v); return t; }
const MAXP = 1600, PD = new Float32Array(MAXP * 12); let np = 0, fbo = null, vao0 = null, vaoP = null, bufP = null, qmReady = null;
function init() {
  G0 = { bg: prog(FULL, F_BG), sp: prog(V_SP, F_SP), fx: prog(FULL, F_FX), pt: prog(V_PT, F_PT), fl: prog(V_FL, F_FL) }; const set = (U, l) => { g.useProgram(U.p); for (const k of l) if (U[k]) g.uniform1i(U[k], TEX[k]); }; for (const k in G0) set(G0[k], ['tI', 'tF', 'tM', 'tO', 'tS', 'tP', 'tN']);
  tex('tP', 1); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, FXART.make()); g.generateMipmap(g.TEXTURE_2D); for (const k of ['tO', 'tN', 'tA', 'tQ']) { tex(k); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); }
  vao0 = g.createVertexArray(); vaoP = g.createVertexArray(); g.bindVertexArray(vaoP); bufP = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, bufP); g.bufferData(g.ARRAY_BUFFER, PD.byteLength, g.DYNAMIC_DRAW); for (let i = 0; i < 3; i++) { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, 4, g.FLOAT, false, 48, i * 16); g.vertexAttribDivisor(i, 1); } fbo = g.createFramebuffer();
}
const load = async src => { const im = new Image(); im.src = M.asset(src); await im.decode(); return im; };
const up = (n, im) => { const m = g.getParameter(g.MAX_TEXTURE_SIZE), k = Math.min(1, m / im.width, m / im.height); if (k < 1) { const c = document.createElement('canvas'); c.width = Math.floor(im.width * k); c.height = Math.floor(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); im = c; } tex(n, 1); /* 超出显卡贴图上限的画先缩小 */ g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); };
/* 范围：水、火、遮挡画成一张蒙版（R 水，G 遮挡，B 火，A 遮挡物的脚底纵位）；流动的方向与强弱一张；粒子所限的范围一张（至多四处）。
   水与流动只在多边形以内，自边线向内渐显，不向外溢 */
let REG = [];
function masks(q, img0) {
  const w = 1024, h = Math.max(8, Math.round(w * ih / iw)), N = w * h, one = p => typeof p[0][0] === 'number', cl = v => v <= 0 ? -.1 : v >= 1 ? 1.1 : v;
  const ras = (polys, soft, grow) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); if (soft) x.filter = `blur(${soft}px)`; x.fillStyle = x.strokeStyle = '#fff'; x.lineWidth = grow || 0; x.lineJoin = 'round'; for (const p of polys) { x.beginPath(); p.forEach(([u, v]) => x.lineTo(cl(u) * w, cl(v) * h)); x.closePath(); x.fill(); if (grow) x.stroke(); } const d = x.getImageData(0, 0, w, h).data, o = new Uint8Array(N); for (let i = 0; i < N; i++) o[i] = d[i * 4 + 3]; return o; };
  const inner = (polys, soft = 5) => { const o = ras(polys, soft); for (let i = 0; i < N; i++) o[i] = o[i] < 128 ? 0 : (o[i] - 127.5) * 2; return o; }, minus = (o, polys, soft = 1.5) => { if (polys && polys.length) { const d = ras(polys, soft); for (let i = 0; i < N; i++) o[i] = o[i] * (255 - d[i]) / 255; } return o; };
  const wa = minus(inner(q.water || [], 4), q.dry); if (q.tol !== 0 && q.water && img0) { // 水面以外的东西（树、船、人、石）颜色与水不同，自动让开；tol 放宽或收紧，0 为不用
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.filter = 'blur(2px)'; x.drawImage(img0, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, T = q.tol || 1; for (const p of q.water) { const e = ras([p], 0), L = [[], [], []]; for (let i = 0; i < N; i += 7) if (e[i] > 128) for (let k = 0; k < 3; k++) L[k].push(d[i * 4 + k]); const md = L.map(l => l.sort((a, b) => a - b)[l.length >> 1] || 0); for (let i = 0; i < N; i++) if (e[i] && wa[i]) { const a = d[i * 4] - md[0], b = d[i * 4 + 1] - md[1], c = d[i * 4 + 2] - md[2], l = (a + b + c) / 3; wa[i] *= 1 - ss(20 * T, 44 * T, Math.abs(l) * .9 + 1.5 * (Math.abs(a - l) + Math.abs(b - l) + Math.abs(c - l))); } } }
  const fi = ras(q.fire || [], 7), m = new Uint8Array(N * 4), occ = (q.occ || []).map(o => Array.isArray(o) ? { p: o, y: 1 } : o); for (let i = 0; i < N; i++) { m[i * 4] = wa[i]; m[i * 4 + 2] = fi[i]; }
  for (const o of occ) { const ps = one(o.p) ? [o.p] : o.p, a = ras(ps, 1), b = ras(ps, 0, 10), y = Math.round(clamp(o.y === undefined ? 1 : o.y, 0, 1) * 255); for (let i = 0; i < N; i++) { if (a[i] > m[i * 4 + 1]) m[i * 4 + 1] = a[i]; if (b[i] && y > m[i * 4 + 3]) m[i * 4 + 3] = y; } }
  // 流动只带动烟、云、火、水这类柔和的东西：线条细密之处（屋宇、人物、矛杆、船桅）自动定住。hold 为细密程度的界限，不写则按该范围的平常程度推定，0 为不用
  let det = null; const cnv = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; return x; }, blur = (a, k) => { const x = cnv(), y = cnv(), D = x.createImageData(w, h); for (let i = 0; i < N; i++) { D.data[i * 4] = Math.min(255, a[i]); D.data[i * 4 + 3] = 255; } x.putImageData(D, 0, 0); y.filter = `blur(${k}px)`; y.drawImage(x.canvas, 0, 0); const R = y.getImageData(0, 0, w, h).data, o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = R[i * 4]; return o; };
  const detail = () => { const x = cnv(); x.drawImage(img0, 0, 0, w, h); const R = x.getImageData(0, 0, w, h).data, l = new Float32Array(N); for (let i = 0; i < N; i++) l[i] = (R[i * 4] + R[i * 4 + 1] + R[i * 4 + 2]) / 3; const b = blur(l, 2), e = new Float32Array(N); for (let i = 0; i < N; i++) e[i] = Math.abs(l[i] - b[i]) * 10; const o = blur(e, 3); for (let i = 0; i < N; i++) o[i] /= 10; return o; };
  const firm = (e, hold) => { if (hold === 0 || !img0) return e; det = det || detail(); if (!hold) { const L = []; for (let i = 0; i < N; i += 5) if (e[i] > 128) L.push(det[i]); hold = Math.max(3.2, 1.55 * (L.sort((a, b) => a - b)[L.length >> 2] || 0)); } const k = new Float32Array(N); for (let i = 0; i < N; i++) k[i] = 255 * ss(hold, hold * 1.9, det[i]); const b = blur(k, 4); for (let i = 0; i < N; i++) e[i] *= 1 - ss(20, 105, b[i]); return e; };
  const d = new Uint8Array(N * 4); for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = 128;
  for (const f of q.flow || []) { const e = firm(minus(inner(one(f.p) ? [f.p] : f.p, 6), [...(q.still || []), ...(q.dry || [])], 2.5), f.hold), eg = (n, v) => Math.abs(v) < .002 ? null : Float32Array.from({ length: n }, (_, i) => ss(0, Math.max(.03, 1.3 * Math.abs(v)), Math.min(i, n - 1 - i) / n)), ex = eg(w, f.d[0]), ey = eg(h, f.d[1]); for (let y = 0, j = 0; y < h; y++) for (let x = 0; x < w; x++, j++) e[j] *= (ex ? ex[x] : 1) * (ey ? ey[y] : 1); /* 近画边处渐止，免得把画外拖成横纹 */ for (let y = 0, i = 0, j = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4, j++) if (e[j] > d[i + 2]) { d[i] = 127.5 + f.d[0] / .06 * 127.5; d[i + 1] = 127.5 + f.d[1] / .06 * 127.5; d[i + 2] = e[j]; d[i + 3] = 127 + 90 * Math.sin(x * .016 + 2 * Math.sin(y * .013)); } }
  REG = []; const n = new Uint8Array(N * 4), key = {}; for (const [, o] of q.pt || []) if (o.in) { const k = JSON.stringify(o.in); if (!key[k]) { if (REG.length > 3) { console.warn('限定范围最多四处', q); continue; } const r = o.in === 'water' ? wa : minus(inner(o.in === 'sky' ? q.sky || [] : one(o.in) ? [o.in] : o.in, 3), o.in === 'sky' ? q.dry : null); for (let i = 0; i < N; i++) n[i * 4 + REG.length] = r[i]; REG.push(r); key[k] = REG.length; } o.reg = key[k]; }
  REG.w = w; REG.h = h; g.pixelStorei(g.UNPACK_ALIGNMENT, 1); for (const [k, a] of [['tM', m], ['tF', d], ['tN', n]]) { tex(k); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, a); }
}
const within = (o, x, y) => { const r = REG[o.reg - 1]; return !r || x > 0 && x < 1 && y > 0 && y < 1 && r[Math.floor(y * REG.h) * REG.w + Math.floor(x * REG.w)] > 200; };
function size() { if (!S) return; W = M.VW; H = M.VH; cv.width = Math.round(W * M.DPR); cv.height = Math.round(H * M.DPR); boxes(); if (C) shots(); if (!g || !G0) return; tex('tS'); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, cv.width, cv.height, 0, g.RGBA, g.UNSIGNED_BYTE, null); g.bindFramebuffer(g.FRAMEBUFFER, fbo); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, tx.tS, 0); g.bindFramebuffer(g.FRAMEBUFFER, null); }
async function open(id) {
  const q = STORIES.find(q => q.id === id); if (!q) return; const first = !S; S = q; C = null; seenAt = 0; clock = 0; Object.assign(drag, { x: 0, y: 0, z: 1, idle: 99 }); const my = ++token; hand = peek = false; fold(false); $('story').dataset.id = id;
  $('s-place').textContent = q.n; $('s-r').textContent = q.r; $('s-t').textContent = q.t; $('s-x').textContent = q.x; $('s-g').textContent = q.g; quote(); $('s-src').textContent = q.s; $('s-src').hidden = !q.s; $('s-q').hidden = !q.q; $('s-pic').textContent = '画　' + q.p; M.view?.door($('s-in'), 'tale', q.id, 0, () => { const id = q.id; close(); return () => open(id); });
  if (first) { M.hideIntro(); M.mode?.close(); M.hold(true); $('story').hidden = false; $('city').hidden = $('tip').hidden = true; } img = null; sound(q);
  if (!M.REDUCED) $('s-page').animate([{ opacity: 0, transform: 'translateX(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.2,1)' });
  const sc = SCENES[id], own = SPRITES[id], sps = sc.sp || [], needQ = sps.some(s => s.n.startsWith('q:')), needA = sps.some(s => !s.n.startsWith('q:')); let im, at, qm, oc;
  try { [im, at, qm, oc] = await Promise.all([load('art/' + id + '.webp'), needA && own ? load('art/' + id + '-s.webp') : null, needQ && !qmReady ? load('art/qm-s.webp') : null, own && own.o ? load('art/' + id + '-o.webp') : null]); } catch (e) { if (my === token) $('s-pic').textContent = '画面加载失败。' + $('s-pic').textContent; return; } if (my !== token) return;
  iw = im.naturalWidth; ih = im.naturalHeight; if (!g) { cv.replaceWith(Object.assign(im, { id: 'st-cv', className: 'lay', style: 'object-fit:cover' })); return; }
  if (!G0) init(); C = sc; size(); up('tI', im); if (at) up('tA', at); if (oc) { tex('tO'); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, oc); } dep = oc ? [own.o[0], 1] : [0, 0]; if (qm) { up('tQ', qm); qmReady = true; } cast(sc); masks(sc, im); img = im; clock = 0; seenAt = 0; M.dirty();
  const nx = STORIES[(STORIES.indexOf(q) + 1) % STORIES.length]; setTimeout(() => { if (my === token) new Image().src = M.asset('art/' + nx.id + '.webp'); }, 2500);
}
/* ---------- 活动部分 ---------- */
const track = (l, t) => { if (!Array.isArray(l)) return l || 0; for (let i = 1; i < l.length; i++) if (t < l[i][0]) return mix(l[i - 1][1], l[i][1], ss(l[i - 1][0], l[i][0], t)); return l[l.length - 1][1]; };
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }, wrap = (v, m) => ((v % m) + m) % m, TAU = Math.PI * 2;
/* 路线：折角磨圆，各点第三项为大小倍率（远小近大） */
function route(go) {
  let p = go.map(q => [q[0], q[1], q[2] || 1]); if (p.length > 2) for (let k = 0; k < 2; k++) { const o = [p[0]]; for (let i = 1; i < p.length; i++) for (const e of i === 1 ? [.75] : i === p.length - 1 ? [.25] : [.25, .75]) o.push(p[i].map((v, j) => mix(p[i - 1][j], v, e))); o.push(p[p.length - 1]); p = o; }
  const len = [0]; for (let i = 1; i < p.length; i++) len.push(len[i - 1] + Math.hypot((p[i][0] - p[i - 1][0]) * iw, (p[i][1] - p[i - 1][1]) * ih)); return { p, len, L: len[len.length - 1] || 1 };
}
const along = (r, d) => { let k = 1; const n = r.p.length - 1; while (k < n && r.len[k] < d) k++; const f = clamp((d - r.len[k - 1]) / (r.len[k] - r.len[k - 1] || 1), 0, 1), a = r.p[k - 1], b = r.p[k]; return [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f)]; };
const pic = n => n.startsWith('q:') ? [SPRITES.qm, SPRITES.qm.s[n.slice(2)], TEX.tQ] : [SPRITES[S.id], SPRITES[S.id] && SPRITES[S.id].s[n], TEX.tA];
let crew = [], dep = [0, 0];
/* 步态：每条腿绕胯转动，着地的一段脚底钉在地上，向后退的距离恰等于身子前移的距离；抬起的一段向前迈。每组两条腿（人的左右脚，马的前后各一对）相差半步 */
function limbs(q) {
  const L = q[8]; if (!L || !L.length) return null; const legs = L.map(l => ({ a: l, hx: l[6], hy: l[7], rx: l[8] - l[6], ry: l[9] - l[7], fx: l[8], g: l[10] })), by = {}; for (const l of legs) if (l.g >= 0) (by[l.g] || (by[l.g] = [])).push(l);
  let D = 0, n = 0; for (const k in by) { const p = by[k]; if (p.length > 1) { D += Math.abs(p[0].fx - p[p.length - 1].fx); n++; } const m = p.reduce((s, l) => s + l.fx, 0) / p.length; for (const l of p) { l.cx = p.reduce((s, l) => s + l.rx, 0) / p.length; l.side = l.fx > m ? 1 : 0; l.r0 = Math.hypot(l.rx, l.ry); } } D = clamp(n ? D / n : q[3] * .3, q[3] * .12, q[3] * .55); return { legs, D, cyc: D / .6 };
}
function cast(sc) {
  crew = []; (sc.sp || []).forEach((s, i) => { const [at, q, unit] = pic(s.n); if (!q) { console.warn(S.id + ' 没有这件贴图：' + s.n); return; } const w = WALK[s.n.replace('q:', '')] || {}, o = { s, i, q, at, unit, w, z: s.s || 1, ph: s.ph === undefined ? i * 2.17 : s.ph, legs: s.go ? limbs(q) : null, f: s.f || 1 }; crew.push(o); if (!s.go) return;
    o.r = route(s.go); const e = s.go, a = e[0], b = e[e.length - 1], hw = q[2] * o.z / iw / 2, out = p => p[0] + hw < .012 || p[0] - hw > .988 || p[1] - q[3] * o.z / ih > .985 || p[1] < .01; o.dir = Math.sign(b[0] - a[0]) || 1; o.loop = !s.stay && (s.veil || (out(a) && out(b))) ? 1 : 0; o.T = s.T || o.r.L / ((s.v || w.v || .5) * q[3] * o.z); if (!o.loop && !s.stay) console.info(S.id + ' ' + s.n + ' 的起点或终点在画内，已改为到后停住。确有遮挡时写 veil:1'); });
  for (const o of crew) if (o.s.on) { const [nm, no] = o.s.on.split('#'); o.up = crew.filter(k => k.s.n === nm)[(no || 1) - 1]; if (!o.up) console.warn(S.id + ' ' + o.s.n + ' 所附的 ' + o.s.on + ' 不存在'); }
  // 同道同向者走得一样快，并按各自长短排开，不追尾
  const yAt = (r, x) => { for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i]; if ((x - a[0]) * (x - b[0]) <= 0) return mix(a[1], b[1], (x - a[0]) / (b[0] - a[0] || 1)); } return null; };
  const near = (a, b) => { if (a.s.lane !== undefined || b.s.lane !== undefined) return a.s.lane === b.s.lane; if (a.dir !== b.dir || !a.s.w !== !b.s.w) return false; let s = 0, n = 0; for (let x = .1; x < 1; x += .2) { const u = yAt(a.r, x), v = yAt(b.r, x); if (u !== null && v !== null) { s += Math.abs(u - v); n++; } } return n > 0 && s / n < .045; };
  const left = crew.filter(o => o.r && o.loop); while (left.length) { const G = [left.shift()]; for (let i = 0; i < left.length; i++) if (G.some(o => near(o, left[i]))) { G.push(left.splice(i, 1)[0]); i = -1; } for (const o of G) o.o = wrap(o.s.o || 0, 1); if (G.length < 2) continue; G.sort((a, b) => a.o - b.o);
    const T = (G.find(o => o.s.T) || {}).T || G.map(o => o.T).sort((a, b) => a - b)[G.length >> 1], W_ = o => o.q[2] * o.z / Math.max(1, Math.abs(o.r.p[o.r.p.length - 1][0] - o.r.p[0][0]) * iw), gap = .022; let req; for (;;) { req = G.map((o, i) => (W_(o) + W_(G[(i + 1) % G.length])) / 2 + gap); if (req.reduce((a, b) => a + b, 0) <= 1 || G.length < 2) break; const x = G.pop(); console.warn(S.id + ' 一条道上排不下，略去 ' + x.s.n); x.hide = 1; }
    const have = G.map((o, i) => wrap(G[(i + 1) % G.length].o - o.o, 1) || 1), slack = have.map((h, i) => Math.max(0, h - req[i])), sum = slack.reduce((a, b) => a + b, 0) || 1, free = 1 - req.reduce((a, b) => a + b, 0); let u = G[0].o; G.forEach((o, i) => { o.T = T; o.o = u; u += req[i] + slack[i] / sum * free; }); }
}
const lampA = new Float32Array(160); let nl = 0; const addLamp = (x, y, r, w) => { if (nl < 40 && w > .01 && X(x) + r * 2.5 * ih * K > 0 && X(x) - r * 2.5 * ih * K < PW && Yy(y) + r * 3.3 * ih * K > 0 && Yy(y) - r * 3.3 * ih * K < PH) lampA.set([x, y, r, w], nl++ * 4); };
let K = 1, PW = 1, PH = 1, night0 = 0; const X = u => PW / 2 + (u - cam.x) * iw * K, Yy = v => PH / 2 + (v - cam.y) * ih * K, extra = [];
const NO4 = [0, 0, 0, 0];
/* 贴一片：src 为图集中的位置，(X0,Y0) 为支点在屏上的位置，pv 支点占本片的比例 */
function quad(U, o, src, X0, Y0, w, h, px, py, rot, fly) { const f = o.f; g.uniform4f(U.box, X0, Y0, w * K, h * K); g.uniform2f(U.piv, px, py); g.uniform1f(U.flip, f); g.uniform4f(U.src, src[0] / o.at.w, src[1] / o.at.h, src[2] / o.at.w, src[3] / o.at.h); g.uniform2f(U.rot, Math.cos(rot), Math.sin(rot)); g.uniform2f(U.pq, w, h); if (fly) { const e = fly.e, L = Math.hypot((e[2] - e[0]) * w, (e[3] - e[1]) * h) * fly.a * 1.45; g.uniform2f(U.mg, L / w, L / h); g.uniform4f(U.fly, e[0], e[1], e[2], e[3]); g.uniform4f(U.fw, fly.a, fly.t, fly.k, fly.pin); } else { g.uniform2f(U.mg, 0, 0); g.uniform4f(U.fw, 0, 0, 0, 0); } g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }
function place(o, t) { // 此刻的位置
  const { s, q } = o; o.d = 0; o.u = -1; o.k = 1; if (!o.r) { o.x = q[4] + q[6] / 2; o.y = q[5] + q[7]; return; }
  let e; if (o.loop) { e = o.u = wrap(o.o + t / o.T, 1); o.al = s.veil ? clamp(Math.min(o.u, 1 - o.u) * o.T / .7, 0, 1) : 1; } else { o.u = clamp((s.o || 0) + Math.max(0, t - (s.wait || 0)) / o.T, 0, 1); const a = .16, n = 1 - a / 2, u = o.u; e = u < 1 - a ? u / n : (n - (1 - u) * (1 - u) / (2 * a)) / n; o.al = 1; }
  o.d = e * o.r.L; [o.x, o.y, o.k] = along(o.r, o.d);
}
function pose(o, t) { // 位置与倾侧。附在别件上的（on）随母体移动
  const { s, q } = o, z = o.z * o.k, h = q[3] * z, ph = o.ph, L = o.legs, move = o.move = o.u >= 0 && (o.loop || o.u < 1), still = o.still = o.u < 0 || o.loop ? 0 : ss(.90, 1, o.u); let { x, y } = o, rot = 0;
  if (o.up) { const p = o.up, dx = ((q[4] + q[6] / 2) - (p.q[4] + p.q[6] / 2)) * iw * p.z * p.k * p.f, dy = ((q[5] + q[7]) - (p.q[5] + p.q[7])) * ih * p.z * p.k, c = Math.cos(p.rot), n = Math.sin(p.rot); x = p.x + (dx * c - dy * n) / iw; y = p.y + (dx * n + dy * c) / ih; rot = p.rot; }
  if (o.u >= 0 && !L) { if (s.w) { y += Math.sin(t * TAU / s.w + ph) * (s.st || 0) / ih; rot += Math.sin(t * TAU / s.w * .8 + ph) * .008 * (s.tilt === undefined ? 1 : s.tilt) * (1 - still); } else if (move) { const c = o.d / (h * .24) + ph, m = (1 - still); y -= Math.abs(Math.sin(c)) * (s.st === undefined ? h * .009 : s.st) * m / ih; rot += Math.sin(c) * .0035 * m; } }
  if (s.mv) { x += Math.sin(t * TAU / s.mv[2] + ph) * s.mv[0]; y += Math.sin(t * TAU / s.mv[2] * 1.31 + ph * 1.7) * s.mv[1]; } if (s.sw) rot += Math.sin(t * TAU / s.sw[1] + ph) * (.78 + .22 * Math.sin(t * .37 + ph)) * s.sw[0] * Math.PI / 180;
  o.y0 = Math.max(.002, o.y); o.x = x; o.y = y; o.rot = rot; o.foot = s.y !== undefined ? s.y : o.up ? o.up.foot : o.u >= 0 || s.deep ? o.y0 : 0;
}
function draw(U, o, t) {
  const { s, q, w: wk, f, x, y, rot, foot, still, move, ph } = o, z = o.z * o.k, w = q[2] * z, h = q[3] * z, L = o.legs, pv = s.pv || [.5, 1], a = o.al === undefined ? 1 : o.al; let bob = 0; const X0 = X(x) + (pv[0] - .5) * w * K, Y0 = Yy(y) + (pv[1] - 1) * h * K; if (X0 < -w * K * 1.3 || X0 > PW + w * K * 1.3 || Y0 < -h * K * 1.3 || Y0 > PH + h * K * 1.6 || a < .01) return;
  g.uniform1i(U.tA, o.unit); g.uniform1f(U.al, a); g.uniform1f(U.foot, foot); g.uniform4f(U.wh, ...NO4);
  if (L) { const fwd = o.dir * f, p = o.r && !o.loop ? (o.d - o.r.L) / (L.cyc * z) : o.d / (L.cyc * z) + ph; bob = .012 * h * (.5 - .5 * Math.cos(2 * TAU * p)) * (1 - still);
    for (const l of L.legs) { const src = l.a, lw = src[2] * z, lh = src[3] * z; let tx = l.rx * z, ty = l.ry * z, rr = 0, ex = 0, ey = 0; const hx = l.hx * z, hy = l.hy * z;
      if (l.g >= 0) { const v = wrap(p + l.g * .27 + (l.side === (fwd > 0 ? 1 : 0) ? 0 : .5), 1), A = L.D / 2; let up = 0, gx; if (v < .6) gx = l.cx + fwd * (A - 2 * A * v / .6); else { const e = (v - .6) / .4, m = e * e * (3 - 2 * e); gx = l.cx + fwd * (-A + 2 * A * m); up = Math.sin(Math.PI * e) * .05 * q[3]; } gx = mix(gx, l.rx, still) * z; const gy = l.ry * z + bob - up * z * (1 - still), th = Math.atan2(gx, gy) - Math.atan2(tx, ty), n = Math.hypot(gx, gy), e = n - l.r0 * z; rr = -th; ex = gx / n * e; ey = gy / n * e; }
      quad(U, o, src, X(x) + f * (hx - w / 2 + ex) * K, Yy(y) + (hy - h + ey - bob) * K, lw, lh, f > 0 ? (hx - src[4] * z) / lw : 1 - (hx - src[4] * z) / lw, (hy - src[5] * z) / lh, rr * f, null); } }
  if (wk.wh && o.r) { const v = wk.wh, r = v[4] || 1, a0 = v[5] === undefined ? -3.15 : v[5] * Math.PI / 180, a1 = v[6] === undefined ? 3.15 : v[6] * Math.PI / 180; g.uniform4f(U.wh, v[0], v[1], v[2], o.dir * f * o.d / (v[2] * w)); g.uniform4f(U.wv, r, v[3] > 3 ? v[3] : 12, a0, a1); }
  quad(U, o, q, X0, Y0 - bob * K, w, h, pv[0], pv[1], rot, s.fly ? { e: s.fly, a: s.fly[4] || .03, t: t * TAU / (s.fly[5] || 4) + ph, k: (s.fly[6] === undefined ? .7 : s.fly[6]) * TAU, pin: s.fly[7] || 0 } : null);
  const at = (dx, dy) => { const c = Math.cos(rot), n = Math.sin(rot), u = dx * iw * o.k * f, v = dy * ih * o.k; return [x + (u * c - v * n) / iw, y + (u * n + v * c) / ih]; };
  for (const l of s.lamp || []) { const [u, v] = at(l[0], l[1]); addLamp(u, v, l[2] * o.k, l[3] * a); } for (const l of s.lan || []) { const [u, v] = at(l[0], l[1]); extra.push(['lantern', u, v, l[2] * o.k, a, foot]); addLamp(u, v, l[2] * o.k * 1.5, .9 * a); } if (s.wake && move) extra.push(['wake', x, y, w, a, foot, o.dir, s.wake === 1 ? {} : s.wake, ph, h]);
}
function sprites(t) {
  const U = G0.sp; g.useProgram(U.p); g.uniform2f(U.res, PW, PH); g.uniform2f(U.img, iw, ih); g.uniform2f(U.cc, cam.x, cam.y); g.uniform1f(U.cs, K); g.uniform2f(U.dep, ...dep); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  for (const o of crew) place(o, t); for (const o of crew) if (!o.up) pose(o, t); for (const o of crew) if (o.up) pose(o, t); const list = crew.filter(o => !o.up && !o.hide); if (list.some(o => o.r)) list.sort((a, b) => a.y - b.y || a.i - b.i);
  for (const o of list) { for (const k of crew) if (k.up === o && k.s.under) draw(U, k, t); draw(U, o, t); for (const k of crew) if (k.up === o && !k.s.under) draw(U, k, t); }
  g.disable(g.BLEND);
}
/* ---------- 粒子：位置全由时间算出，可任意跳转。CL 为当前一类粒子的遮挡方式 ---------- */
const cellId = n => { const c = FXART.cell[n]; return c[1] / 16 + c[0] / 128; }; let CL = 0;
const put = (c, x, y, w, h, rot, r, gg, b, a, add = 0, foot = 0) => { const m = Math.max(Math.abs(w), h); if (np >= MAXP || a < .006 || x < -m || x > PW + m || y < -m || y > PH + m) return; PD.set([x, y, w, h, rot, c, add, CL + Math.min(.995, foot), r, gg, b, a], np++ * 12); };
const line = (x0, y0, x1, y1, th, r, gg, b, a, add = 0, foot = 0) => put(cellId('line'), (x0 + x1) / 2, (y0 + y1) / 2, Math.hypot(x1 - x0, y1 - y0) * 1.10 + th, th * 128 / 14, Math.atan2(y1 - y0, x1 - x0), r, gg, b, a, add, foot);
const dim = o => o && o.lit ? 1 : 1 - .62 * night0, rgb = (c, d = 1) => c.map(v => v / 255 * d);
/* 飘落之物随画面一同推移，近处移得稍多，不贴在屏上 */
const drift = (i, t, z, vx, vy, sway) => { const cx = (cam.x - .5) * iw * K / PW, cy = (cam.y - .5) * ih * K / PH, k = .8 + .35 * z; return [wrap(hash(i + 2) + t * vx + Math.sin(t * .8 + i * 1.3) * sway - cx * k, 1.2) - .1, wrap(hash(i + 3) + t * vy + Math.sin(t * .5 + i) * .010 - cy * k, 1.2) - .1]; };
function fall(o, t, id, col, a, sz) { const d = dim(o); for (let i = 0; i < o.n; i++) { const z = .35 + .65 * hash(i + 1), sp = .030 + .030 * z, [x, y] = drift(i, t, z, sp * .8, sp, .016), s = sz * PH * (.55 + .75 * z), f = .28 + .72 * Math.abs(Math.sin(t * (1 + hash(i + 5)) + i * 2)), c = .82 + .36 * hash(i + 11); put(id(i), x * PW, y * PH, s, s * f, Math.sin(t * (.5 + .5 * hash(i)) + i) * 1.4 + i * 2.4, Math.min(1, col[0] * c) * d, Math.min(1, col[1] * c) * d, Math.min(1, col[2] * c) * d, a); } }
const spl = (p, u) => { const n = p.length - 1, f = clamp(u, 0, .99999) * n, j = Math.min(n - 1, Math.floor(f)), q = f - j, P = m => p[clamp(m, 0, n)]; return [0, 1].map(m => { const a = P(j - 1)[m], b = P(j)[m], c = P(j + 1)[m], d = P(j + 2)[m]; return .5 * (2 * b + (c - a) * q + (2 * a - 5 * b + 4 * c - d) * q * q + (3 * b - a - 3 * c + d) * q * q * q); }); };
/* 花筒一起一落 */
const pulse = (o, t) => { const T = o.T || 11, u = wrap(t + (o.o || 0), T) / T; return ss(.04, .16, u) * (1 - ss(.62, .82, u)); };
const LIT = { fountain(o, t) { addLamp(o.at[0], o.at[1] - o.r * .3, o.r * 1.1 * (o.lr || 1), (o.lamp === undefined ? .8 : o.lamp) * pulse(o, t) * (.93 + .07 * Math.sin(t * 13) * Math.sin(t * 7.3))); }, blaze(o) { if (o.lamp !== 0) for (const [x, y, r] of o.at) addLamp(x, y - r * .4, r * .9, (o.lamp || .5)); } };
const EMIT = {
  smoke(o, t, k) { // 炊烟：自 at 起，沿 d（每六秒的位移）成一缕，愈远愈宽愈淡。r 末端的半径
    const col = rgb(o.c || [222, 214, 200], dim(o)), L = o.life || 12;
    if (o.screen) { for (let i = 0; i < o.n; i++) { const u = wrap(t / (L * 1.6) + i / o.n + hash(k + i) * .1, 1), r = o.r * PH * (.8 + u), [x, y] = drift(i, 0, .6, 0, 0, 0); put(cellId('mist' + i % 2), (wrap(x + u * .5, 1.5) - .25) * PW, (.35 + y * .6) * PH, r * 3.2, r, Math.sin(i) * .2, ...col, o.a * Math.sin(u * Math.PI)); } return; }
    const R = o.r * ih; let dx = o.d[0] * L / 6 * iw, dy = o.d[1] * L / 6 * ih, D = Math.hypot(dx, dy) || 1; if (D < R * 3.2) { dx *= R * 3.2 / D; dy *= R * 3.2 / D; D = R * 3.2; } const n = clamp(Math.ceil(D / (R * .26)), o.n || 8, 44), px = -dy / D, py = dx / D, al = o.a * Math.min(1, n * R * .26 / D * 1.1);
    for (let i = 0; i < n; i++) { const u = wrap(t / L + (i + .5 * hash(k + i * 3)) / n, 1), m = R * u * (.55 * Math.sin(u * 6.5 - t * .42 + k) + .30 * Math.sin(u * 13 - t * .7 + k * 2) + (hash(i + k) - .5) * .5), x = o.at[0] + (dx * Math.pow(u, 1.25) + px * m) / iw, y = o.at[1] + (dy * Math.pow(u, .88) + py * m) / ih, r = R * (.16 + .95 * Math.pow(u, .8)) * K * 2; put(cellId('smoke' + i % 4), X(x), Yy(y), r * 1.5, r * .95, Math.atan2(dy, dx) + (hash(i * 5 + k) - .5) * .9 + Math.sin(t * .2 + i) * .15, ...col, Math.min(.92, al * 4.6) * Math.min(1, u * 12) * Math.pow(1 - u, 1.25), -1); } },
  ember(o, t) { const A = o.a; for (let i = 0; i < o.n; i++) { const L = 5 + 5 * hash(i), c = t / L + hash(i + 9), u = c - Math.floor(c), m = Math.floor(c) * 3.7, w = Math.sin(t * (1 + hash(i + 5)) + i) * .012 * u, s = (.9 + 1.3 * hash(i + 6) ** 3) * M.DPR, a = Math.sin(u * Math.PI) * (.55 + .45 * Math.sin(t * 7 + i * 3)) * .85, x = X(A[0] + (A[2] - A[0]) * hash(i + 2 + m) + (o.d === undefined ? 1 : o.d) * u * u * .10 + w), y = Yy(A[3] - (A[3] - A[1]) * u * (1 + .4 * hash(i + 4))); put(cellId('dot'), x, y, s * 3.4, s * 2, -1.2 + hash(i) * .8, 1, .58 - .25 * u, .20 - .12 * u, a, 1); } },
  fountain(o, t, k) { // 花筒：火星自筒口喷起，受重力落下，由白转金、由金转红
    const p = pulse(o, t), R = o.r * ih * K; if (p > .01) for (let i = 0; i < o.n; i++) { const L = .75 + .65 * hash(i * 3 + k), c = t / L + hash(i + 7), n = Math.floor(c), u = c - n; if (hash(i + n * 3.7) > .25 + .75 * p) continue; const an = (hash(i * 5 + n * 1.9) - .5) * (.62 + .3 * hash(i)), v = (.72 + .5 * hash(i + n * 7.1)) * (.55 + .45 * p), vx = Math.sin(an) * v, vy = -Math.cos(an) * v, T = u * L, x = X(o.at[0]) + vx * T * R * 1.25, y = Yy(o.at[1]) + (vy * T * 1.7 + 1.02 * T * T) * R, dy = vy * 1.7 + 2.04 * T, l = Math.hypot(vx * 1.25, dy) * R * .030 + 2 * M.DPR, h = 1 - u; put(cellId('spark'), x, y, l * 2, Math.max(9 * M.DPR, l * .5), Math.atan2(dy, vx * 1.25), 1, mix(.34, .93, h * h), mix(.10, .74, h * h * h), Math.min(1, h * 2.4) * (.55 + .45 * hash(i + n)), 1); }
    EMIT.smoke({ at: [o.at[0], o.at[1] - o.r * .45], d: [.05, -.09], n: 10, life: 7, r: .05, a: .035 * (.25 + .75 * p), c: [226, 212, 190], lit: 1 }, t, k); },
  cracker(o, t, k) { // 爆竹：引线吐火，一声炸开，白烟斜散，暗红的纸屑落地，数秒内淡去
    o.at.forEach(([x, y], i) => { const T = (o.T || 28) + 6 * hash(i + k), u = wrap(t + hash(i * 3 + k) * T, T), R = o.r * ih * K, cx = X(x), cy = Yy(y); if (u > T - 2.2) for (let j = 0; j < 6; j++) { const c = t * 3.4 + hash(j + i), n = Math.floor(c), e = c - n, an = -1.57 + (hash(j * 3 + n) - .5) * 2.4; put(cellId('spark'), cx + Math.cos(an) * e * R * .22, cy + (Math.sin(an) * e + e * e * .7) * R * .22, 6 * M.DPR, 5 * M.DPR, an, 1, .72, .34, (1 - e) * .9, 1); }
      if (u < .16) for (let j = 0; j < 11; j++) { const an = j * .571 + hash(j) * .4, e = u / .16, r = R * (.12 + .5 * e * (.6 + .6 * hash(j + 3))); put(cellId('spark'), cx + Math.cos(an) * r, cy + Math.sin(an) * r * .8, R * .30, 7 * M.DPR, Math.atan2(Math.sin(an) * .8, Math.cos(an)), 1, .84, .55, (1 - e) * .95, 1); }
      if (u < 4.2) { const e = u / 4.2, q = Math.sqrt(e); for (let j = 0; j < 7; j++) { const r = R * (.30 + 1.25 * q) * (.75 + .5 * hash(j + i)); put(cellId('smoke' + j % 4), cx + ((j - 3) * .20 * q + e * 1.1) * R, cy - R * (.10 + 1.25 * q * (.5 + .5 * hash(j + 4))), r * 1.5, r, -.5 + j * .5, .93, .88, .78, (o.a || .17) * Math.pow(1 - e, 1.4) * Math.min(1, u * 9), -1); } }
      for (let j = 0; j < 20; j++) { const an = hash(j * 5 + i) * TAU, v = .08 + 1.2 * hash(j + i * 3), T2 = .5 + .6 * hash(j), e = Math.min(1, u / T2), s = (1.8 + 2 * hash(j + 8)) * M.DPR, end = 4.5 + 3.5 * hash(j + 13); if (u < end) put(cellId('scrap'), cx + Math.cos(an) * v * e * R, cy + (Math.sin(an) * v * .42 * e - (1 - e) * e * 2.0 * v + .06) * R, s * 1.7, s * 1.2, an + e * (3 + 4 * hash(j + 2)), .58, .13 + .07 * hash(j), .10, .85 * (1 - ss(end - 3, end, u)), -1); } }); },
  birds(o, t, k, white) { // 沿 p 所经各点飞过，头朝飞行方向，疏密参差
    const st = o.r * 3.4, Lp = Math.max(.3, Math.abs(o.p[o.p.length - 1][0] - o.p[0][0])), pos = (u, i) => { const q = spl(o.p, u), side = i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0; return [q[0] + Math.sin(t * .5 + i) * .003, q[1] + (side * .5 + (hash(i * 3 + k) - .5) * .5) * st * iw / ih * .55 + Math.sin(t * .7 + i * 1.9) * .003]; };
    for (let i = 0; i < o.n; i++) { const back = (.8 * i + .4 * (hash(i + k) - .5) * (i ? 1 : 0)) * st / Lp, u = wrap(t / o.T + .12 - back, 1.35); if (u >= 1) continue; const a = pos(u, i), b = pos(Math.min(1, u + .006), i), dx = (b[0] - a[0]) * iw, dy = (b[1] - a[1]) * ih, s = o.r * iw * K * (.82 + .36 * hash(i + 20)) * 2.6, m = dx < 0 ? -1 : 1, rate = white ? 1.5 : 2.6, c = t * rate * (.9 + .2 * hash(i + 4)) + hash(i) * 7, gl = Math.sin(t * .45 + i * 2.2) > (white ? .15 : .55), j = Math.floor(wrap(c, 1) * 10), F = gl ? 2 : [0, 1, 2, 3, 4, 5, 4, 3, 2, 1][j], d = dim(o), q = o.c ? rgb(o.c, d) : [d, d, d]; put(cellId((white ? 'gull' : 'bird') + F), X(a[0]), Yy(a[1]) - (gl ? 0 : Math.cos(c * TAU) * s * .03), s * m, s, clamp(Math.atan2(dy, Math.abs(dx)), -.6, .6) * m, ...q, o.a || .92); } },
  gulls(o, t, k) { EMIT.birds(o, t, k, 1); },
  petal(o, t) { fall(o, t, i => cellId('petal' + i % 2), o.c ? rgb(o.c) : [1, 1, 1], o.a || .85, o.r || .009); },
  leaf(o, t) { const w = o.kind === 'willow'; fall(o, t, i => cellId('leaf' + (w ? 2 + i % 2 : i % 2)), rgb(o.c || (w ? [132, 140, 78] : [156, 74, 44])), o.a || .85, o.r || .011); },
  snow(o, t) { const gust = Math.sin(t * .31) * .5 + Math.sin(t * .13 + 1) * .5, d = 1 - .25 * night0; for (let i = 0; i < o.n; i++) { const z = Math.pow(hash(i + 1), 2.2), sp = .040 + .10 * z, [x, y] = drift(i, t, z, sp * .45, sp, .010), r = (2.2 + 6.4 * z) * M.DPR * (.8 + .4 * hash(i + 6)); put(cellId('flake' + i % 2), (x + gust * .05 * z) * PW, y * PH, r * 1.5, r * 1.4, i + t * .3 * (i % 2 ? 1 : -1), .93 * d, .95 * d, .97 * d, .72 + .2 * z); } },
  straw(o, t) { for (let i = 0; i < o.n; i++) { const v = .05 + .09 * hash(i), [x, y0] = drift(i, 0, .5, 0, 0, 0), xx = wrap(x + t * v, 1.3) - .15, y = .34 + .62 * hash(i + 3) - Math.abs(Math.sin(t * (.9 + hash(i + 4)) + i)) * .05, s = (9 + 15 * hash(i + 5)) * M.DPR, r = t * (1 + 2 * hash(i + 6)) + i; line(xx * PW - Math.cos(r) * s / 2, y * PH - Math.sin(r) * s / 2, xx * PW + Math.cos(r) * s / 2, y * PH + Math.sin(r) * s / 2, 1.1 * M.DPR, .36, .28, .16, .75); } },
  locust(o, t) { // 飞蝗成阵：六条斜带前后掠过，带内密而带间疏，远小近大，朝各自的去向；近处的大虫只从上下两缘过，不扑人面
    const N = 6; for (let i = 0; i < o.n; i++) { const b = i % N, T = 9 + 4 * hash(b + 3), z = Math.pow(hash(i + 1), 3), g1 = (hash(i + 2) + hash(i + 22) + hash(i + 42)) / 1.5 - 1, g2 = (hash(i + 7) + hash(i + 27) + hash(i + 47)) / 1.5 - 1, big = z > .55, u = wrap(t / T * (1 + .25 * z) + b / N + hash(b + 9) + g1 * .20, 1.0), y0 = .08 + .84 * ((b * .382 + .1) % 1); let y = y0 + (u - .5) * .22 + g2 * .16 + Math.sin(t * (1.3 + hash(i + 4)) + i) * .010; if (big) y = i % 2 ? .02 + .13 * hash(i + 5) : .86 + .12 * hash(i + 5); const x = 1.25 - u * 1.5, r = (9 + 34 * z) * M.DPR, an = Math.atan2(.22 * PH, 1.5 * PW) + (hash(i + 14) - .5) * .7 + .10 * Math.sin(t * 3 + i), cy = Math.floor(t * 24 + i * 1.7) % 2; put(cellId('locust' + ((i * 7) % 3 === 0 ? 2 + cy : cy)), x * PW, y * PH, -r, r, -an, 1, 1, 1, .96); } },
  float(o, t) { // 河灯：只在所限水面以内起落，船过时在船后
    for (let i = 0; i < o.n; i++) { const life = 30 + 16 * hash(i + 4), c = t / life + hash(i), n = Math.floor(c), u = c - n; let x = -1, y = 0; if (o.reg) { for (let j = 0; j < 24; j++) { const q = hash(i * 13 + n * 5.3 + j * 1.7), r = hash(i * 7 + n * 3.1 + j * 2.9), A = o.a || [0, 0, 1, 1], a = A[0] + (A[2] - A[0]) * q, b = A[1] + (A[3] - A[1]) * r; if ([0, .25, .5, .75, 1].every(e => within(o, a + o.v[0] * life * e, b + o.v[1] * life * e) && within(o, a + o.v[0] * life * e + .005, b + o.v[1] * life * e + .007))) { x = a; y = b; break; } } if (x < 0) continue; } else { const A = o.a; x = A[0] + (A[2] - A[0]) * hash(i + 1); y = A[1] + (A[3] - A[1]) * hash(i + 2); }
      x += o.v[0] * u * life; y += o.v[1] * u * life + Math.sin(t * .9 + i) * .0008; const a = ss(0, .10, u) * (1 - ss(.90, 1, u)), s = (o.r || .0062) * iw * K * (.8 + .4 * hash(i + 6)), f = .93 + .07 * Math.sin(t * 3 + i * 3); for (let j = 0; j < 3; j++) put(cellId('spark'), X(x) + Math.sin(t * 1.6 + i + j * 2) * s * .06, Yy(y) + s * (.42 + j * .20), s * (.62 - j * .14), s * .26, 0, .95, .58, .26, (.28 - j * .08) * a * f, 1); put(cellId('float'), X(x), Yy(y), s, s, Math.sin(t * .8 + i) * .07, 1, .95, .9, a); } },
  kite(o, t) { const p = o.k * 3, a = X(o.at[0] + Math.sin(t * .42 + p) * .012 + Math.sin(t * 1.1 + p) * .003), b = Yy(o.at[1] + Math.sin(t * .57 + p * 1.3) * .013), s = o.r * iw * K * 1.6, c = X(o.to[0]), d = Yy(o.to[1]), n = 40, D = Math.hypot(c - a, d - b); let q = null; for (let i = 0; i <= n; i++) { const u = i / n, x = mix(a, c, u), y = mix(b, d, u) + Math.sin(u * Math.PI) * .09 * D; if (q) line(q[0], q[1], x, y, Math.max(.8 * M.DPR, .55 * K), .22, .18, .14, .42); q = [x, y]; } put(cellId(o.c), a, b, s, s, Math.sin(t * .9 + p) * .12, 1, 1, 1, 1); },
  cannon(o, t, k) { // 炮口短焰，烟先沿射向喷出，再随风飘散。at 每项 [横,纵,射向横,射向纵]；flame 炮口焰的大小，0 为只出烟
    const c = rgb(o.c || [186, 176, 170], dim(o)), wind = o.d || [-.020, -.022]; o.at.forEach(([x, y, dx = -.6, dy = -.5], i) => { const T = (o.T || 6) + 5 * hash(i + k), u = wrap(t / T + hash(i + 3), 1) * T, s = (o.r || .040) * ih * K, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, an = Math.atan2(uy, ux); const fl = o.flame === undefined ? 1 : o.flame; if (fl && u < .22) { const f = 1 - u / .22; put(cellId('spark'), X(x) + ux * s * .35 * fl, Yy(y) + uy * s * .35 * fl, s * .95 * fl, s * 1.5 * fl, an, 1, .74, .40, .9 * f, 1); } if (u < T * .9) for (let j = 0; j < 8; j++) { const v = u - j * .035; if (v < 0) continue; const e = v / (T * .9), go = (1 - Math.exp(-v * 3.2)) * (.5 + j * .16), r = s * (.30 + 1.7 * Math.sqrt(e)) * (.8 + .4 * hash(j + i)); put(cellId('smoke' + (i + j) % 4), X(x + wind[0] * v / 6) + ux * s * go * 1.5 + (hash(j * 3 + i) - .5) * r * .5, Yy(y + wind[1] * v / 6) + uy * s * go * 1.5 + (hash(j * 5 + i) - .5) * r * .4, r * 1.45, r, an + (hash(j) - .5) + e, ...c, (o.a || .22) * Math.pow(1 - e, 1.5) * Math.min(1, v * 12), -1); } }); },
  // 以下两种由活动部分带出：船头船舱的小灯笼，船侧的水痕
  lantern(x, y, r, a, foot) { const s = r * ih * K * 2.4; CL = 2; put(cellId('lantern'), X(x), Yy(y), s, s, 0, 1, .97, .9, a, 0, foot); },
  wake(x, y, w, a, foot, dir, o, ph, h) { const c = rgb(o.c || [66, 58, 42], dim()), t = clock + 3, al = o.a || .30; CL = 3; for (let j = 0; j < 9; j++) { const u = wrap(t / 3.6 + j / 9, 1), sd = j % 3 - 1, L = w * (.10 + .16 * u) * K, X1 = X(x) - dir * w * (.30 + .62 * u) * K, Y1 = Yy(y) - h * .015 * K + sd * h * (.018 + .055 * u) * K; for (const q of [0, 1]) line(X1 - L * (q ? 0 : .5), Y1 + (q ? 0 : 1.2 * M.DPR), X1 + L * (q ? .5 : 0), Y1 + (q ? 1.2 * M.DPR : 0), Math.max(.8 * M.DPR, .7 * K), ...c, al * Math.sin(Math.PI * Math.min(1, u * 1.15)) * a, 0, foot); } }
};
/* 窑火：泥金线描的火舌，一笔到顶，底宽上尖。at 每项 [火底中点横,纵,高,底宽]，n 火舌条数（至多 5），w 线宽（原画像素）；配合 in 限在窑门以内 */
function blaze(o, t, op) {
  const U = base(G0.fl); g.uniform1f(U.reg, o.reg || 0); g.uniform1f(U.al, (o.a || .95) * op); g.uniform1f(U.lw, Math.max(1.1 * M.DPR, (o.w || 3) * K)); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  o.at.forEach(([x, y, h, w = h * .3], i) => { const Hh = h * ih * K, B = w * iw * K / 2; g.uniform4f(U.box, X(x) - B * 2, Yy(y) - Hh * 1.1, B * 4, Hh * 1.12); g.uniform4f(U.fl, B, Hh, Math.min(5, o.n || 5), i * 5.3 + 1); g.uniform2f(U.foot, X(x), Yy(y)); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }); g.disable(g.BLEND);
}
/* ---------- 镜头 ----------
   v 为横幅的停留点，vm 为竖幅的；每点 [横,纵,倍率, 停几秒, 移到下一点用几秒]，走到末点再原路返回。
   文字显出时：横幅把主体略向左让，手机把主体提到文字框以上 */
let stops = null, LF = null, LT = null, lean = 0, hand = false, peek = false, beat = 0; const tall = () => W < H * .8, folded = () => $('story').classList.contains('fold');
function shots() { const q = C, up = tall(), src = up && q.vm || q.v, mv = src.length > 2 ? q.slow ? 22 : 14 : q.slow ? 54 : 36; stops = src.map(p => ({ x: p[0], y: p[1], z: up && !q.vm ? Math.max(p[2], 1.5) : p[2], hold: p[3] === undefined ? 5 : p[3], go: p[4] || mv })); let t = 0; const L = [...stops, ...stops.slice(1, -1).reverse()], n = L.length; stops.way = L.map((p, i) => { const nx = L[(i + 1) % n], k = i < stops.length - 1 ? p.go : nx.go, r = { a: p, b: nx, t, h: p.hold, m: n > 1 ? k : 1 }; t += r.h + r.m; return r; }); stops.all = t; }
function viewAt(t) { t = stops.way.length > 1 ? wrap(t, stops.all) : 0; let r = stops.way[0]; for (const o of stops.way) if (t >= o.t) r = o; const u = ss(0, 1, (t - r.t - r.h) / r.m); return [mix(r.a.x, r.b.x, u), mix(r.a.y, r.b.y, u), Math.exp(mix(Math.log(r.a.z), Math.log(r.b.z), u))]; }
new ResizeObserver(() => { const h = $('s-bar').offsetHeight; if (h) { $('story').style.setProperty('--sbar', h + 'px'); if (S && !peek) boxes(); } }).observe($('s-bar'));
function boxes() { const r = $('s-leaf').getBoundingClientRect(); LT = r.width ? { l: r.left - M.SX, t: r.top - M.SY, h: r.height } : null; }
function fold(v) { if (folded() !== v) { $('story').classList.toggle('fold', v); if (!peek) boxes(); } }
$('s-leaf').addEventListener('click', () => { if (!S) return; hand = true; if (peek) { peek = false; boxes(); } else fold(!folded()); });
/* 鼠标移到窄条上暂时展开，移开即收回；其间镜头不动 */
$('s-leaf').addEventListener('pointerenter', e => { if (S && W >= 760 && e.pointerType === 'mouse' && folded()) { peek = true; fold(false); } });
$('s-leaf').addEventListener('pointerleave', () => { if (peek) { fold(true); peek = false; } });
$('s-leaf').addEventListener('transitionend', e => { if (S && !peek && e.propertyName !== 'opacity') boxes(); });
let lo = [0, 0], now = 0; const base = U => { g.useProgram(U.p); g.uniform2f(U.res, PW, PH); g.uniform2f(U.img, iw, ih); g.uniform2f(U.cc, cam.x, cam.y); g.uniform1f(U.cs, K); if (U.time) g.uniform1f(U.time, now); if (U.low) g.uniform2f(U.low, ...lo); return U; };
function frame(dt) {
  if (!S || !img || !g) return; clock += M.REDUCED ? 0 : dt; seenAt += dt; drag.idle += dt; const q = C, pad = q.pad || [0, 0, 0, 0], jump = !dt; if (jump || !(beat++ % 45)) { if (!peek) { if (!hand) fold(Math.max(clock, seenAt) > (M.showing ? 13.5 : 18)); boxes(); } } if (!LF || !LT || jump) LF = LT; else { const k = 1 - Math.exp(-dt * 2.2); for (const n in LT) LF[n] += (LT[n] - LF[n]) * k; }
  const fit = Math.max(W / iw / (1 - pad[0] - pad[2]), H / ih / (1 - pad[1] - pad[3])), text = LF && !$('story').classList.contains('bare') ? 1 : 0; lean = jump ? text : lean + (text - lean) * (1 - Math.exp(-dt * 3.2)); if (lean < .002) lean = 0;
  if (drag.idle > 9 && !drag.on) { const k = 1 - Math.exp(-dt * .8); drag.x *= 1 - k; drag.y *= 1 - k; drag.z += (1 - drag.z) * k; }
  const [vx, vy, vz] = viewAt(M.REDUCED ? stops.all / 2 : clock), z = Math.max(fit, fit * vz * drag.z), hx = W / 2 / z / iw, hy = H / 2 / z / ih; let sx = 0, sy = 0, low = 0;
  if (LF && lean) { if (W >= 760) sx = lean * (W - LF.l) / 2 * Math.min(1, LF.h / H * 1.3) / z / iw; else { sy = lean * (H - LF.t) / 2 / z / ih; low = lean * Math.max(0, H - LF.t - 70) / z / ih; } }
  const lim = (v, a, b) => a > b ? (a + b) / 2 : clamp(v, a, b), bx = lim(vx + sx, pad[0] + hx, 1 - pad[2] - hx), by = lim(vy + sy, pad[1] + hy, 1 - pad[3] - hy + low); cam.x = lim(vx + sx + drag.x, pad[0] + hx, 1 - pad[2] - hx); cam.y = lim(vy + sy + drag.y, pad[1] + hy, 1 - pad[3] - hy + low); if (drag.x || drag.y) { const ax = cam.x - bx, ay = cam.y - by; drag.x = Math.abs(drag.x) > Math.abs(ax) ? ax : drag.x; drag.y = Math.abs(drag.y) > Math.abs(ay) ? ay : drag.y; } cam.s = z;
  PW = cv.width; PH = cv.height; K = z * M.DPR; const t = (M.REDUCED ? 30 : clock) + 3, ts = q.loop ? (t - 3) % q.loop : t - 3, f = q.fx || {}, op = M.REDUCED ? 1 : ss(0, 1, seenAt / 2.2); night0 = track(q.night, ts); nl = np = extra.length = 0;
  const yb = Yy(1 - pad[3]); lo = low > 0 && yb < PH + 2 ? [yb - .16 * PH, yb - 2] : [0, 0]; now = t;
  g.bindVertexArray(vao0); g.viewport(0, 0, PW, PH); g.bindFramebuffer(g.FRAMEBUFFER, fbo); base(G0.bg); g.drawArrays(g.TRIANGLES, 0, 3);
  if (crew.length) sprites(t); for (const l of q.lamp || []) addLamp(l[0], l[1], l[2], l[3] * (l[4] !== undefined ? ss(l[4], l[4] + 1.6, ts) * (1 - ss(l[5], l[5] + 1.6, ts)) : 1));
  const pts = q.draw && !M.REDUCED && clock < 9 ? [] : q.pt || []; for (const [n, o] of pts) if (LIT[n]) LIT[n](o, t);
  g.bindFramebuffer(g.FRAMEBUFFER, null); const U = base(G0.fx), mo = q.moon || NO4; g.uniform1f(U.open, op); g.uniform1f(U.night, night0); g.uniform1f(U.wave, q.wave === undefined ? 1 : q.wave); g.uniform1f(U.sharp, q.sharp === undefined ? .5 : q.sharp); g.uniform1f(U.fDrought, q.drought || 0); g.uniform1f(U.fGilt, q.gilt || 0); g.uniform1f(U.fDraw, q.draw ? (M.REDUCED ? 1 : clamp((clock + 1.2) / 14, .02, 1)) : 0); g.uniform4f(U.moon, mo[0], mo[1], mo[2], mo[3] === undefined ? 1 : mo[3]);
  g.uniform4f(U.fxA, f.mist || 0, f.cloud || 0, f.dust || 0, (f.rain || 0) * (q.rainAt ? track(q.rainAt, ts) : 1)); g.uniform4f(U.fxB, f.snow || 0, f.ray || 0, 0, 0); g.uniform4fv(U.lamp, lampA); g.uniform1i(U.nL, nl); g.drawArrays(g.TRIANGLES, 0, 3);
  for (const [n, ...a] of extra) EMIT[n](...a); pts.forEach(([n, o], i) => { CL = (o.under === undefined ? (UNDER[n] || 0) : o.under ? 1 : 0) | (o.behind ? 2 : 0) | (o.reg || 0) << 2; if (EMIT[n]) EMIT[n](o, t, i * 17.3 + 1); else blaze(o, t, op); });
  if (np) { if (op < 1) for (let i = 0; i < np; i++) PD[i * 12 + 11] *= op * op; const V = base(G0.pt); g.uniform2f(V.dep, ...dep); g.bindVertexArray(vaoP); g.bindBuffer(g.ARRAY_BUFFER, bufP); g.bufferSubData(g.ARRAY_BUFFER, 0, PD, 0, np * 12); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, np); g.disable(g.BLEND); }
}
const UNDER = { float: 1 };
/* 声音：主曲淡出，换成此处的环境音；* 开头的取自配乐，只作铺垫 */
let ac = null, out = null, level = M.songs.volume() / .75, live = [], turn = 0; const cache = {}, path = f => 'audio/' + (f === '*xiao' ? 'amb/xiao.ogg' : f[0] === '*' ? f.slice(1) + '.mp3' : 'amb/' + f + '.ogg');
async function play(list) {
  hush(); if (!list || !M.sounding()) return; const my = turn; try { if (!ac) { ac = new AudioContext(); out = ac.createGain(); out.gain.value = level; out.connect(ac.destination); } if (ac.state === 'suspended') await ac.resume(); } catch (e) { return; }
  for (const [f, v] of list) { if (f[0] === '*' && M.film?.show && !M.film.mus) continue; /* 放映时关了配乐的，曲子不放，只放声响 */ const p = path(f); try { const buf = cache[p] || await ac.decodeAudioData(await (await fetch(M.asset(p))).arrayBuffer()); delete cache[p]; cache[p] = buf; { const k = Object.keys(cache); while (k.length > 6) delete cache[k.shift()]; } /* 解开的声音一段就有十几兆，只留最近用过的六段 */ if (my !== turn) return; const s = ac.createBufferSource(), n = ac.createGain(); s.buffer = buf; s.loop = true; n.gain.value = 0; n.gain.setTargetAtTime(v, ac.currentTime + .1, 1.1); s.connect(n).connect(out); s.start(0, f[0] === '*' ? 0 : Math.random() * buf.duration * .5); live.push([s, n]); }
    catch (e) { if (my !== turn) return; const el = new Audio(M.asset(p)); el.loop = true; el.volume = Math.min(1, v * level); el.play().catch(() => {}); live.push([el]); } }
}
/* 切到别的标签页时停住，回来再接着 */
document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend().catch(() => {}); else ac.resume().catch(() => {}); for (const [s, n] of live) if (!n) document.hidden ? s.pause() : s.play().catch(() => {}); });
const sound = q => play(q.snd);
function hush() { turn++; for (const [s, n] of live) { if (n) { n.gain.cancelScheduledValues(ac.currentTime); n.gain.setTargetAtTime(0, ac.currentTime, .45); setTimeout(() => { try { s.stop(); } catch (e) { /* 已停 */ } }, 2400); } else s.pause(); } live = []; }
/* 离开时把整幅画的贴图让出来；下次打开本来就要重新取图、重新上传 */
function lighten() { REG = []; C = null; if (!g || !G0) return; for (const k of ['tI', 'tA', 'tO', 'tM', 'tF', 'tN', 'tS']) if (tx[k]) { g.deleteTexture(tx[k]); delete tx[k]; } for (const k of ['tO', 'tN', 'tA']) { tex(k); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); } cv.width = cv.height = 1; }
function close() { if (!S) return; S = null; token++; img = null; hush(); $('story').hidden = true; lighten(); $('story').classList.remove('bare'); $('city').hidden = true; M.hold(false); }
const step = d => open(STORIES[(STORIES.indexOf(S) + d + STORIES.length) % STORIES.length].id);
$('s-close').onclick = close; $('s-next').onclick = () => step(1); $('s-prev').onclick = () => step(-1); $('s-bare').onclick = () => $('story').classList.toggle('bare');
$('s-more').onclick = e => { e.stopPropagation(); if (!$('city').hidden) { $('city').hidden = true; return; } const c = M.world.cities.find(c => S.node ? c.n === S.node : c.name === S.at); if (c) M.world.history(c, W / 2 - 160, H - 230); };
/* 拖动看画，滚轮放大 */
const pt = new Map(); let pin = 0;
cv.addEventListener('pointerdown', e => { $('story').classList.remove('bare'); pt.set(e.pointerId, [e.clientX, e.clientY]); cv.setPointerCapture(e.pointerId); drag.on = true; });
cv.addEventListener('pointermove', e => { const p = pt.get(e.pointerId); if (!p || !cam.s) return; if (pt.size === 1) { drag.x -= (e.clientX - p[0]) / cam.s / iw; drag.y -= (e.clientY - p[1]) / cam.s / ih; } pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size > 1) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) drag.z = clamp(drag.z * d / pin, .5, 5); pin = d; } drag.idle = 0; });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { pt.delete(e.pointerId); pin = 0; drag.on = false; drag.idle = 0; });
cv.addEventListener('wheel', e => { e.preventDefault(); const z0 = drag.z; drag.z = clamp(drag.z * Math.exp(M.wheel(e) * .0012), .5, 5); if (cam.s) { const k = (1 - z0 / drag.z) / cam.s; drag.x += (e.clientX - M.SX - W / 2) * k / iw; drag.y += (e.clientY - M.SY - H / 2) * k / ih; } drag.idle = 0; }, { passive: false });
/* 引文：译本里先照录汉字原文，再附译文 */
function quote() { const q = S && S.q, box = $('s-q'); if (!q) { box.textContent = ''; return; } if (M.lang() === 'zh') { box.textContent = `“${q}”`; return; } const a = document.createElement('span'), b = document.createElement('span'); a.dataset.raw = ''; a.className = 'orig'; a.lang = 'zh-Hant'; a.textContent = M.han(`「${q}」`); b.textContent = `“${q}”`; box.replaceChildren(a, b); }
M.story = { retext: quote, open, close, frame, size, next: () => step(1), prev: () => step(-1), bare: () => $('story').classList.toggle('bare'), refresh: () => S && sound(S), amb: play, hush, loud: k => { level = k; if (out) out.gain.setTargetAtTime(k, ac.currentTime, .1); }, live: () => live.length, get on() { return !!S; }, get ready() { return !!img; }, at(t) { clock = t; seenAt = 9; frame(0); } };
})();

;
/* 出处：中国大事之一，后金建国至松锦之战 */
SOURCE({
  'e:jin': [
    { b:'《清史稿》卷一《太祖本纪》', q:'天命元年丙辰春正月壬申朔，上卽位，建元天命，定國號曰金。', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'称汗、改元与国号。正月初一壬申，合公历1616年2月17日。' },
  ],
  'e:fushun': [
    { b:'《清史稿》卷一《太祖本纪》', q:'上伐明，以七大恨告天，祭堂子而行。……上帥右四旗兵趨撫順。明撫順游擊李永芳降', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'七大恨告天与李永芳出降。' },
    { b:'《明史》卷二十一《神宗本纪二》', q:'夏四月甲辰，大清兵克撫順城，千總王命印死之。……九月壬辰，遼師乏餉，有司請發各省稅銀，不報。辛亥，加天下田賦。', u:'https://zh.wikisource.org/wiki/明史/卷21', n:'抚顺失守在四月十五日甲辰，合公历1618年5月9日；同年九月因辽事加派田赋。' },
    { b:'《明史》卷二百五十九《杨镐传》', q:'既至，申明紀律，征四方兵，圖大舉。', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'杨镐经略辽东，调各地兵马出关。' },
  ],
  'e:sarhu': [
    { b:'《明史》卷二百五十九《杨镐传》', q:'兵分四道：總兵官馬林出開原攻北，杜松出撫順攻西，李如柏從鴉鶻關出趨清河攻南，東南則以劉綎出寬奠，由涼馬佃搗後，而以朝鮮兵助之。', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'四路明军的主将与进兵路线。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'凡四日而破三路明兵。其北路李如柏之軍，爲楊鎬急檄引還', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'三月初一破杜松，初二破马林，初四破刘𬘩，朝鲜军次日出降，前后五日；李如柏奉命撤回。初一甲申合公历1619年4月14日。' },
    { b:'《明史》卷二十一《神宗本纪二》', q:'三月甲申，杜松遇大清兵於吉林崖，戰死。乙酉，馬林兵敗於飛芬山，兵備僉事潘宗顏戰死。庚寅，劉綎兵深入阿布達里岡，戰死。', u:'https://zh.wikisource.org/wiki/明史/卷21', n:'三路先后战败的次序。刘𬘩战死之日，《明史》作初七日庚寅，《清史稿》作初四日丁亥，本图取《清史稿》之说。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'上率兵攻開原，克之，斬馬林等……上攻鐵嶺，克之。……八月己巳，征葉赫。……葉赫亡。', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'同年六月取开原，七月取铁岭，八月灭叶赫。' },
  ],
  'e:liaoshen': [
    { b:'《明史》卷二十二《熹宗本纪》', q:'三月乙卯，大清兵取瀋陽，總兵官尤世功、賀世賢戰死。……壬戌，大清兵取遼陽，經略袁應泰等死之。', u:'https://zh.wikisource.org/wiki/明史/卷22', n:'两城失守的日期，首尾八日，合公历1621年5月4日与11日。' },
    { b:'《明史》卷二百五十九《袁应泰传》', q:'太息謂銓曰：「公無守城責，宜急去，吾死於此。」遂佩劍印自縊死。', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'袁应泰自尽。《清史稿》作自焚，本图只写自尽。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'命皇子德格類徇遼以南，所至迎降……三月庚午，遷都瀋陽，凡五遷乃定都焉，是曰盛京。', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'辽阳以南各城归降；天命十年由辽阳移都沈阳。' },
  ],
  'e:shean': [
    { b:'《明史》卷二十二《熹宗本纪》', q:'乙卯，永寧宣撫使奢崇明反，殺巡撫徐可求，據重慶，分兵陷合江、納溪、瀘州。……乙酉，奢崇明圍成都，布政使朱燮元固守。', u:'https://zh.wikisource.org/wiki/明史/卷22', n:'起兵在天启元年九月十七日乙卯，合公历1621年10月31日；十月进围成都。' },
    { b:'《明史》卷二百四十九《李橒传》', q:'賊遂分兵陷安順平壩，效良亦西陷沾益，而邦彥自統水西軍及羅鬼、苗仲數萬，東渡陸廣河，直趨貴陽', u:'https://zh.wikisource.org/wiki/明史/卷249', n:'天启二年二月安邦彦起兵，经陆广河进攻贵阳。' },
    { b:'《明史》卷二百四十九《李橒传》', q:'十二月七日，抵貴陽城下，圍始解。……城中戶十萬，圍困三百日，僅存者千餘人。', u:'https://zh.wikisource.org/wiki/明史/卷249', n:'贵阳被围的日数与解围日期。' },
    { b:'《明史》卷二百四十九《朱燮元传》', q:'位大恐，三年春，遣使乞降。……位請如約，率四十八目出降。燮元受之，貴州亦靖。', u:'https://zh.wikisource.org/wiki/明史/卷249', n:'奢崇明、安邦彦于崇祯二年八月败死，三年春安位投降，战事结束。' },
  ],
  'e:guangning': [
    { b:'《明史》卷二百五十九《熊廷弼传》附王化贞', q:'當是時，中外舉知經、撫不和，必誤疆事，章日上。……遂棄廣寧，踉蹌走，與廷弼遇大淩河。', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'经略与巡抚不和，王化贞弃广宁出走。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'丙辰，克西平堡。……巡撫王化貞遁，游擊孫得功以城降。庚申，上入廣寧，降其城堡四十……乃移軍北攻義州，克之', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'广宁不战而降，庚申合公历1622年3月5日；其后又取义州。' },
    { b:'《明史》卷二百五十九《熊廷弼传》附王化贞', q:'乃以己所將五千人授化貞為殿，盡焚積聚。二十六日，偕初命護潰民入關。', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'关外军民退入山海关。' },
  ],
  'e:ningyuan': [
    { b:'《明史》卷二百五十九《袁崇焕传》', q:'六年正月舉大軍西渡遼河，二十三日抵寧遠。……崇煥令閩卒羅立，發西洋巨砲，傷城外軍。明日，再攻，復被卻，圍遂解', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'守城经过与西洋大炮。二十三日丁卯合公历1626年2月19日。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'城上放西洋炮，頗傷士卒，乃罷攻。……庚戌，至愛雞堡，上崩，入宮發喪。', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'后金一方的记载，以及努尔哈赤于当年八月去世。' },
  ],
  'e:chongzhen': [
    { b:'《明史》卷二十三《庄烈帝本纪一》', q:'光宗第五子也，萬曆三十八年十二月生。……丁巳，即皇帝位。大赦天下，以明年為崇禎元年。……十一月甲子，安置魏忠賢於鳳陽。……己巳，魏忠賢縊死。', u:'https://zh.wikisource.org/wiki/明史/卷23', n:'即位在八月二十四日丁巳，合公历1627年10月2日。据生年推算，即位时满十六周岁，虚岁十八。' },
    { b:'《明史》卷二十二《熹宗本纪》', q:'乙卯，崩於乾清宮，年二十三。遺詔以皇第五弟信王由檢嗣皇帝位。', u:'https://zh.wikisource.org/wiki/明史/卷22', n:'天启帝去世与遗诏传位。' },
  ],
  'e:shaanbei': [
    { b:'《明史》卷三百九《李自成传》', q:'崇禎元年，陝西大饑，延綏缺餉，固原兵劫州庫。白水賊王二，府谷賊王嘉胤，宜川賊王左掛、飛山虎、大紅狼等，一時並起。有安塞馬賊高迎祥者，自成舅也，與饑民王大樑聚眾應之。', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'起事的年份、起因，以及王嘉胤、高迎祥的起事地点。' },
    { b:'《明史》卷三百九《张献忠传》', q:'崇禎三年，陝西賊大起，王嘉胤據府穀，陷河曲。獻忠以米脂十八寨應之，自稱八大王。', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'张献忠随后加入。' },
  ],
  'e:jisi': [
    { b:'《明史》卷二百五十九《袁崇焕传》', q:'我大清兵數十萬分道入龍井關、大安口。崇煥聞，即督大壽、可剛等入衛。……十二月朔再召對，遂縛下詔獄。……三年八月，遂磔崇煥于市', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'入边地点，袁崇焕入援、下狱与次年被杀。' },
    { b:'《清史稿》卷二《太宗本纪一》', q:'辛未，次喀喇沁之青城。……乙亥，次老河，命濟爾哈朗、岳託率右翼兵攻大安口，阿巴泰、阿濟格率左翼兵攻龍井關。', u:'https://zh.wikisource.org/wiki/清史稿/卷2', n:'后金取道蒙古喀喇沁部入边，兵分两翼。' },
    { b:'《明史》卷二十三《庄烈帝本纪一》', q:'甲申，大清兵入遵化……辛丑，大清兵薄德勝門。……三年春正月甲申，大清兵克永平……壬辰，大清兵東歸，永平、遷安、遵化相繼復。', u:'https://zh.wikisource.org/wiki/明史/卷23', n:'十一月初三日取遵化，二十日抵北京城下；永平失于次年正月，五月收复。' },
  ],
  'e:dengzhou': [
    { b:'《明史》卷二百四十八《徐从治传》', q:'十月晦，有德及九成子千總應元統千餘人以行，經月抵吳橋，縣人罷市，眾無所得食。……遂與應元謀，劫有德，相與為亂', u:'https://zh.wikisource.org/wiki/明史/卷248', n:'援辽途中在吴桥哗变，事在崇祯四年。' },
    { b:'《明史》卷二十三《庄烈帝本纪一》', q:'五年春正月辛丑，孔有德陷登州……壬子，孔有德及其黨耿仲明等航海降於我大清。……秋七月甲辰，大清兵取旅順，總兵官黃龍死之。', u:'https://zh.wikisource.org/wiki/明史/卷23', n:'登州失陷日合公历1632年2月22日；降后金与旅顺失守都在次年，即崇祯六年。' },
    { b:'《清史稿》卷二百三十四《孔有德传》', q:'有德等舟數百，載將士、槍砲、輜重及其孥畢登，三貝勒為設宴', u:'https://zh.wikisource.org/wiki/清史稿/卷234', n:'携枪炮渡海，在鸭绿江口登岸。' },
  ],
  'e:mianchi': [
    { b:'《明史》卷三百九《李自成传》', q:'會天寒河冰合，賊突從毛家寨策馬徑渡。河南諸軍無扼河者，賊遂連陷澠池、伊陽、盧氏三縣。', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'乘黄河封冻南渡。' },
    { b:'《明史》卷二十三《庄烈帝本纪一》', q:'壬子，賊渡河。乙卯，陷澠池。　　十二月，連陷伊陽、盧氏，分犯南陽、汝寧，遂逼湖廣。', u:'https://zh.wikisource.org/wiki/明史/卷23', n:'渡河在崇祯六年十一月二十四日壬子，合公历1633年12月24日。' },
    { b:'《明史》卷三百九《李自成传》', q:'又分掠南陽、汝寧，入棗陽、當陽，逼湖廣。……犯歸、巴、夷陵等處，破夔州，攻廣元，逼四川', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'渡河后转战河南、湖广、四川。' },
  ],
  'e:fengyang': [
    { b:'《明史》卷二十三《庄烈帝本纪一》', q:'辛酉，張獻忠陷潁州。丙寅，陷鳳陽，焚皇陵樓殿，留守朱國相等戰死。……甲午，以皇陵失守，逮總督漕運尚書楊一鵬下獄，尋棄市。', u:'https://zh.wikisource.org/wiki/明史/卷23', n:'经颍州破凤阳，丙寅合公历1635年3月3日；杨一鹏处死。' },
    { b:'《明史》卷三百九《李自成传》', q:'乘勝陷鳳陽，焚皇陵，留守署正硃國相等皆戰死。事聞，帝素服哭，遣官告廟。', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'皇陵被焚，崇祯帝素服痛哭，遣官告庙。' },
  ],
  'e:daqing': [
    { b:'《清史稿》卷三《太宗本纪二》', q:'崇德元年夏四月乙酉，祭告天地，行受尊號禮，定有天下之號曰大清，改元崇德', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'称帝、改元与国号。四月十一日乙酉，合公历1636年5月15日。' },
    { b:'《清史稿》卷二《太宗本纪一》', q:'遂抵額爾克孔果爾額哲所居，其母率額哲迎降。……時岳託以疾留歸化城……外籓蒙古十六國四十九貝勒及孔有德、耿仲明、尚可喜俱以請上尊號至盛京。', u:'https://zh.wikisource.org/wiki/清史稿/卷2', n:'上年察哈尔额哲归降，后金军驻归化城；次年漠南蒙古诸部同来劝进。' },
  ],
  'e:joseon': [
    { b:'《清史稿》卷三《太宗本纪二》', q:'己丑，多鐸等進圍朝鮮國都。朝鮮國王李倧遁南漢山城。……庚午，朝鮮國王李倧率其子𣳫及群臣朝服出降於漢江東岸三田渡，獻明所給敕印。', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'被围四十余日后出降，庚午合公历1637年2月24日；交出明朝敕印，与明断绝。' },
    { b:'《清史稿》卷三《太宗本纪二》', q:'庚辰，渡鎮江至義州。壬午，上至郭山城。……癸未，至定州。定州亦降。乙酉，至安州', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'皇太极的行军路线。' },
    { b:'《清史稿》卷三《太宗本纪二》', q:'辛巳，阿濟格師克皮島，斬明總兵沈世魁、金日觀。', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'同年四月攻下皮岛。' },
  ],
  'e:jinan': [
    { b:'《清史稿》卷三《太宗本纪二》', q:'冬十月丁酉，岳託師自牆子嶺入，遇明兵。明總兵官吳國俊敗走。戊戌，多爾袞軍入青山關。', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'两路入边的地点。入边时间此处作十月，《明史》庄烈帝本纪作九月二十二日辛巳，本图取《明史》之说，写作上年秋。' },
    { b:'《明史》卷二百六十一《卢象升传》', q:'十二月十一日，進師至鉅鹿賈莊。……奮身鬥，後騎皆進，手擊殺數十人，身中四矢三刃，遂仆。', u:'https://zh.wikisource.org/wiki/明史/卷261', n:'卢象升战死于巨鹿贾庄。' },
    { b:'《明史》卷二十四《庄烈帝本纪二》', q:'庚申，大清兵入濟南，德王由樞被執，布政使張秉文等死之。……大清兵北歸。　　三月丙寅，出青山口。', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'济南失陷在正月初二日庚申，合公历1639年2月4日；清军三月出塞。' },
  ],
  'e:luoyang': [
    { b:'《明史》卷三百九《李自成传》', q:'河南大旱，斛谷萬錢，饑民從自成者數萬。……十四年正月攻河南，有營卒勾賊，城遂陷，福王常洵遇害。', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'饥民归附的人数与洛阳失陷。' },
    { b:'《明史》卷二十四《庄烈帝本纪二》', q:'丙申，李自成陷河南，福王常洵遇害……庚戌，張獻忠陷襄陽，襄王翊銘、貴陽王常法並遇害……三月丙子朔，楊嗣昌自四川還，至荊州卒。', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'洛阳陷于正月，合公历1641年3月1日；襄阳陷于二月，合3月15日；杨嗣昌死于三月初一日。' },
    { b:'《明史》卷三百九《张献忠传》', q:'獻忠果東出，令汝才拒鄖撫袁繼鹹兵，自率輕騎，一日夜馳三百里，殺督師使者于道，取軍符，紿陷襄陽城。', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'张献忠自四川开县东出，奔袭襄阳。' },
  ],
  'e:songjin': [
    { b:'《清史稿》卷三《太宗本纪二》', q:'上以明洪承疇、巡撫邱民仰等援錦州兵號十三萬，壁松山……見我斷其餉道，必無固志……明吳三桂等六總兵果潛師先奔，昏黑中為我伏兵所截，大潰。', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'援军兵数、粮道被断与夜间溃败，事在崇祯十四年八月。' },
    { b:'《明史》卷二十四《庄烈帝本纪二》', q:'丙申，洪承疇會八鎮兵於寧遠。……戊午，大清兵克松山，洪承疇降……己卯，祖大壽以錦州降於大清。', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'八镇会兵；松山陷于崇祯十五年二月，锦州降于三月己卯日，合公历1642年4月8日。' },
    { b:'《清史稿》卷三《太宗本纪二》', q:'濟爾哈朗、多爾袞、豪格等奏克塔山。甲子，奏克杏山。毀松山、杏山、塔山三城。', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'塔山、杏山于四月相继失守，关外只剩宁远一带。' },
  ],
});

;
/* 出处：中国大事 开封水灌至李定国两捷（1642—1652） */
SOURCE({
  'e:kaifeng': [
    { b:'《明史》卷二十四《庄烈帝本纪二》', q:'九月壬午，賊決河灌開封。癸未，城圮，士民溺死者數十萬人。', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'黄河水灌开封的日期与死者人数。壬午、癸未为九月十五、十六日，合公历10月8日、9日。' },
    { b:'《明史》卷三百九《李自成传》', q:'開封食盡……名衡等議決硃家寨口河灌賊，賊亦決馬家口河欲灌城。秋九月癸未，天大雨，二口並決', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'城中粮尽，守军与李自成军各决一口，两处同时溃入城中。本纪只说李自成决河，本图只写黄河决口。' },
    { b:'《明史》卷二十四《庄烈帝本纪二》', q:'己巳，李自成陷襄陽，據之……賊分兵下德安、彝陵，荊門，遂陷荊州。', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'当年十二月李自成占襄阳、荆州，湖广北部归其所有。' }
  ],
  'e:wuchang': [
    { b:'《明史》卷二十四《庄烈帝本纪二》', q:'壬戌，張獻忠陷武昌，沈楚王華奎於江……八月壬戌朔，左良玉復武昌、漢陽。丙寅，張獻忠陷岳州。丙戌，陷長沙。庚寅，陷衡州。', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'五月攻破武昌，八月转入湖南的日期与次序；武昌随即由左良玉收复。' },
    { b:'《明史》卷三百九《张献忠传》', q:'獻忠遂僭號，改武昌曰天授府，江夏曰上江縣。據楚王第，鑄西王之寶', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'张献忠在武昌称王设官。' },
    { b:'《明史》卷二十四《庄烈帝本纪二》', q:'十二月，大清兵趨曹、濮，山東州縣相繼下……夏四月丁卯，周延儒自請督師，許之。辛卯，大清兵北歸', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'清军上年冬入塞、攻掠山东，本年四月北归。' }
  ],
  'e:tongguan': [
    { b:'《明史》卷二百六十二《孙传庭传》', q:'不得已還軍迎糧，留陳永福為後拒……賊獲督師坐纛，乘勝破潼關，大敗官軍。傳庭與監軍副使喬遷高躍馬大呼而歿於陣', u:'https://zh.wikisource.org/wiki/明史/卷262', n:'孙传庭先在郏县一带得胜，因缺粮回军而溃败，潼关失守时战死。' },
    { b:'《明史》卷二十四《庄烈帝本纪二》', q:'丙寅，李自成陷潼關，督師尚書孫傳庭死之……壬申，李自成陷西安……丁巳，李自成陷榆林', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'潼关、西安在十月初六、十二日失守，榆林在十一月二十七日失守，合公历11月至次年1月。' },
    { b:'《明史》卷三百九《李自成传》', q:'乘勝取寧夏，屠慶陽，執韓王亶脊。移攻蘭州……進陷西寧，於是肅州、山丹、永昌、鎮番、莊浪皆降，陝西地悉歸自成。', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'宁夏、甘肃各镇先后被攻下的经过。' }
  ],
  'e:dashun': [
    { b:'《明史》卷三百九《李自成传》', q:'十七年正月庚寅朔，自成稱王于西安，僭國號曰大順，改元永昌', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'大顺建国的日期、国号与年号，正月初一日合公历1644年2月8日。' },
    { b:'《明史》卷二十四《庄烈帝本纪二》', q:'丁丑，賊別將陷固關，犯畿南……甲申，賊至彰德，趙王常㳛降……李自成陷寧武，周遇吉力戰死之。', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'李自成主力与别部分道东进，周遇吉在宁武力战而死。大同、宣府在三月初相继归降。' }
  ],
  'e:beijing': [
    { b:'《明史》卷二十四《庄烈帝本纪二》', q:'丁未，昧爽，內城陷。帝崩於萬歲山，王承恩從死。', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'三月十九日内城失守，崇祯帝死于万岁山，即煤山。' },
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'三月甲辰，入關，戊申，次豐潤。而自成已以乙巳破明都', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'吴三桂奉诏率宁远兵民入关，行到丰润时北京已失。破城日期本图依《明史》作丁未，即十九日。' }
  ],
  'e:shanhai': [
    { b:'《清史稿》卷四《世祖本纪一》', q:'敗賊將唐通於一片石。己卯，師至山海關，三桂開關出迎，大軍入關……賊兵大潰，追奔四十餘里，自成遁還燕京。', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'一片石之战在四月二十一日，关前大战在二十二日己卯，合公历5月27日。' },
    { b:'《明史》卷三百九《李自成传》', q:'二十九日丙戌僭帝號于武英殿……詰旦，挾太子、二王西走……五月二日，我大清兵入京師', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'李自成即位、次日西撤的日期，以及清军入京的日期，五月初二日合公历6月6日。' }
  ],
  'e:hongguang': [
    { b:'徐鼒《小腆纪年附考》卷六', q:'壬寅（十五日），明福王即皇帝位於南京。', u:'https://zh.wikisource.org/wiki/小腆紀年/卷06', n:'福王即位的日期，合公历1644年6月19日。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'以史可法為大學士，駐揚州督師，總兵劉澤清、劉良佐、黃得功、高傑分守江北……遣其臣左懋第、馬紹愉、陳洪範齎白金十餘萬兩、黃金千兩、幣萬匹求成。', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'史可法督师扬州、江北四镇的分守，以及弘光朝遣使北上议和。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'遣巴哈納、石廷柱率師定山東……遣固山額真葉臣率師定山西……冬十月乙卯朔，上親詣南郊告祭天地，即皇帝位', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'清军进取山东、山西，以及顺治帝十月初一日在北京即位。' },
    { b:'《明史》卷三百九《李自成传》', q:'自成歸西安，復遣賊陷漢中，降總兵趙光遠，進略保寧。', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'李自成退回西安以后，大顺军取汉中，进到保宁。' }
  ],
  'e:daxi': [
    { b:'《明史》卷三百九《张献忠传》', q:'獻忠遂僭號大西國王，改元大順，冬十一月庚寅，即偽位，以蜀王府為宮，名成都曰西京。', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'大西建国的国号、年号与都城。' },
    { b:'徐鼒《小腆纪年附考》卷八', q:'庚子（十六日），獻賊僭稱帝於成都', u:'https://zh.wikisource.org/wiki/小腆紀年/卷08', n:'此书依《绥寇纪略》定为十一月十六日，合公历12月14日，本图取此说。《明史》作庚寅，早十日，同在公历12月。' }
  ],
  'e:shaanxi': [
    { b:'《清史稿》卷四《世祖本纪一》', q:'大軍圍潼關，賊築重壕，堅壁以守……自成遁走西安……壬寅，多鐸師至西安，自成奔商州。', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治二年正月清军破潼关、入西安，李自成经商州南走。' },
    { b:'《清史稿》卷二百三十四《尚可喜传》', q:'命從英親王阿濟格西討自成，出邊自榆林趨綏德，二年二月，師次米脂。', u:'https://zh.wikisource.org/wiki/清史稿/卷234', n:'阿济格一路由边外经榆林南下陕北。' },
    { b:'徐鼒《小腆纪年附考》卷十', q:'居武昌五十日……趋通山之九宫山。鄉兵遇之，亂刃交加死', u:'https://zh.wikisource.org/wiki/小腆紀年/卷10', n:'李自成退至武昌，死于通山九宫山。此书系在五月，本图从之；《明史》作九月，清军奏报在闰六月。' }
  ],
  'e:yangzhou': [
    { b:'《清史稿》卷四《世祖本纪一》', q:'庚午，豫親王多鐸師至揚州，諭故明閣部史可法、翰林學士衛胤文等降……丁丑，拜尹圖、圖賴、阿山等克揚州，故明閣部史可法不屈，殺之。', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'扬州被围与失守的日期，四月丁丑为二十五日，合公历5月20日。' },
    { b:'《明史》卷二百七十三《左良玉传》', q:'澍與諸將日以清君側為請……良玉反意乃決，傳檄討馬士英……朝命黃得功渡江防剿。', u:'https://zh.wikisource.org/wiki/明史/卷273', n:'左良玉以清君侧为名东下，南京抽调江北的黄得功防堵。' },
    { b:'王秀楚《扬州十日记》', q:'天漸暮，大兵殺人聲已徹門外……烈日蒸燻，屍氣薰人', u:'https://zh.wikisource.org/wiki/揚州十日記', n:'作者身在城中，记城破当日清军开始屠杀，到五月初四日仍满城尸臭。' }
  ],
  'e:nanjing': [
    { b:'徐鼒《小腆纪年附考》卷十', q:'辛卯（初十日），明福王出奔太平。……丙申（十五日），我大清豫亲王多铎入南京，明勳戚文武降', u:'https://zh.wikisource.org/wiki/小腆紀年/卷10', n:'弘光帝出奔与南京出降的日期，五月十五日合公历6月8日。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'豫親王多鐸遣軍追故明福王朱由崧於蕪湖……總兵官田雄、馬得功執福王及其妃來獻', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'弘光帝在芜湖被俘。' },
    { b:'《明史》卷二百七十三《左良玉传》', q:'嘔血數升，是夜死。時順治二年四月也……夢庚遂偕澍以眾降於九江。', u:'https://zh.wikisource.org/wiki/明史/卷273', n:'左良玉死于九江，其子左梦庚率部降清。' }
  ],
  'e:jiangyin': [
    { b:'《江阴城守纪》', q:'閏六月初一日，江陰倡義守城。……二十一日，江陰城陷。……是役也，守城八十一日', u:'https://zh.wikisource.org/wiki/江陰城守紀', n:'江阴守城的起止与天数，闰六月初一日至八月二十一日，合公历7月23日至10月10日。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'始諭直省限旬日薙髮如律令……丙寅，申薙髮之令。', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治二年六月严令剃发。' },
    { b:'朱子素《嘉定屠城纪略》', q:'乃開門入，下令屠城……清兵入鎮，居人尚未起，肆行屠戮，流血沒踝；乘勝屠外岡鎮。……力勸成棟再屠其城。', u:'https://zh.wikisource.org/wiki/嘉定屠城紀略', n:'七月初四日嘉定城被屠，二十六日屠葛隆、外冈二镇，二十七日再屠县城，前后三次。' },
    { b:'徐鼒《小腆纪年附考》卷十', q:'丁未（二十七日），明唐王即皇帝位於福州……戊申（二十八日），明魯王監國於绍興', u:'https://zh.wikisource.org/wiki/小腆紀年/卷10', n:'隆武、鲁监国两政权在闰六月先后建立。' }
  ],
  'e:longwu': [
    { b:'《明史》卷一百十八《诸王传三》', q:'芝龍假言海寇至，徹兵回安平鎮，航海去。守關將士皆隨之，仙霞嶺空無一人……大兵奄至，從官奔散，與妃曾氏俱被執。', u:'https://zh.wikisource.org/wiki/明史/卷118', n:'郑芝龙撤守仙霞岭，隆武帝八月在汀州被俘。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'故明唐王朱聿釗走汀州，阿濟格尼堪等追斬之，遂定汀州、漳州、泉州、興化，進克福州', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'隆武帝在汀州遇害，福建各府随后归清。《明史》说他被俘后死于福州。' },
    { b:'《明史》卷一百十八《诸王传三》', q:'六月，大兵克紹興，魯王以海遁入海，閩中大震。', u:'https://zh.wikisource.org/wiki/明史/卷118', n:'清军渡钱塘江取绍兴，鲁王出海。' }
  ],
  'e:xichong': [
    { b:'《清史稿》卷四《世祖本纪一》', q:'己巳，豪格師至南部，時張獻忠列寨西充，鰲拜等兼程進擊，大破之，斬獻忠於陣', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'张献忠死于西充，顺治三年十一月二十七日，合公历1647年1月2日。' },
    { b:'《明史》卷二百七十九《樊一蘅传》', q:'大清兵奄至，射殺獻忠，賊降及敗死者二三十萬。可望等率殘卒南奔，驟至重慶……賊陷遵義，入貴州。', u:'https://zh.wikisource.org/wiki/明史/卷279', n:'张献忠中箭而死，余部经重庆、遵义进入贵州。' },
    { b:'《行在阳秋》', q:'十八日庚申，上即皇帝位於肇慶……十五日，清陷廣州。', u:'https://zh.wikisource.org/wiki/行在陽秋', n:'永历帝十一月十八日即位，广州十二月十五日失守，合公历1646年12月24日与1647年1月20日。' }
  ],
  'e:fanzheng': [
    { b:'《行在阳秋》', q:'清江西提督金聲桓以南昌內附。聲桓與總兵王得仁以南昌等九郡之地來歸……清廣東提督李成棟以肇慶內附。', u:'https://zh.wikisource.org/wiki/行在陽秋', n:'永历二年江西、广东先后反正。' },
    { b:'王夫之《永历实录》卷一《大行皇帝纪》', q:'五月，何騰蛟復全州。堵胤錫帥馬進忠之兵復常德……遂復武岡、寶慶……騰蛟復永州。十二月，何騰蛟復衡州。', u:'https://zh.wikisource.org/wiki/永曆實錄', n:'湖南州县在永历二年内陆续收复。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'癸巳，姜瓖以大同叛，總督耿焞走陽和。', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'大同姜瓖在顺治五年十二月初三日起兵，合公历1649年1月。' }
  ],
  'e:guangzhou': [
    { b:'《清史稿》卷二百三十四《尚可喜传》', q:'二月，師薄廣州……圍合十閱月……城圮，師畢登，克廣州', u:'https://zh.wikisource.org/wiki/清史稿/卷234', n:'尚可喜围广州前后十个月。' },
    { b:'《行在阳秋》', q:'初二日，清陷廣州，屠之……初六日，孔有德破桂林。', u:'https://zh.wikisource.org/wiki/行在陽秋', n:'广州、桂林在永历四年十一月初二、初六日失守，合公历11月24日、28日。桂林一说初五日。' },
    { b:'《清史稿》卷二百三十四《孔有德传》', q:'遂拔桂林，明桂王走南寧，留守大學士瞿式耜死之', u:'https://zh.wikisource.org/wiki/清史稿/卷234', n:'瞿式耜殉难，永历帝退往南宁。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'譚泰、何洛會復南昌，金聲桓投水死……克湘潭，獲何騰蛟，不屈，殺之……偽總兵楊震威斬姜瓖及其弟琳來獻。', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治六年南昌、湘潭、大同先后失陷。' }
  ],
  'e:lidingguo': [
    { b:'《清史稿》卷二百二十四《李定国传》', q:'可望令定國與馮雙禮將八萬人自黎平出靖州……再進，陷寶慶，遂破武岡，與雙禮兵合……有德遣兵逆戰驛湖，敗績，陷全州。', u:'https://zh.wikisource.org/wiki/清史稿/卷224', n:'李定国由黎平出靖州，经武冈、全州进攻桂林。' },
    { b:'王夫之《永历实录》卷十四《李定国列传》', q:'王允成開門納兵入。有德自焚死', u:'https://zh.wikisource.org/wiki/永曆實錄', n:'桂林城破，孔有德自焚。《清史稿》本传说他自缢，家属死于火中，本图取自焚一说。' },
    { b:'《清史稿》卷二百十六《尼堪传》', q:'敵設伏林內，中途伏發……陷淖中，矢盡，拔刀戰，力竭，歿於陣。', u:'https://zh.wikisource.org/wiki/清史稿/卷216', n:'敬谨亲王尼堪在衡州中伏阵亡。' },
    { b:'《行在阳秋》', q:'初四日，安西王李定國、平東王孫可望、復桂林……二十三日，清再陷衡州。', u:'https://zh.wikisource.org/wiki/行在陽秋', n:'桂林在七月初四日攻克，衡州之战在十一月二十三日，合公历1652年8月7日、12月23日。' }
  ],
});

;
/* 出处：明清史事第三十六至五十一件（永历入滇至台湾归清） */
SOURCE({
  'e:yongli': [
    { b:'《明季南略》卷十七', q:'丙申三月，定國乘勝入安龍迎駕，徑赴雲南……丁酉八月，可望以白文選為總統、馬寶為先鋒，統兵十五萬入雲南', u:'https://zh.wikisource.org/wiki/明季南略/卷17', n:'李定国入安龙迎永历帝赴云南，在丙申年（1656年）三月；孙可望起兵相攻，在次年八月。' },
    { b:'《清史稿》卷二百二十四《李定国传》', q:'師進攻南寧，定國戰復敗，將道安隆入雲南……定國至，文選與共奉王自安南入雲南', u:'https://zh.wikisource.org/wiki/清史稿/卷224', n:'李定国自广西南宁经安隆（安龙）入滇。原文“安南”当为“安隆”之误。' },
    { b:'《清史稿》卷五《世祖本纪二》', q:'壬戌，明桂王將孫可望來降……甲戌，封孫可望為義王', u:'https://zh.wikisource.org/wiki/清史稿/卷5', n:'孙可望降清在顺治十四年（1657年）十一月，十二月受封。' },
  ],
  'e:yunnan': [
    { b:'《清史稿》卷五《世祖本纪二》', q:'多尼自貴陽入，渡盤江至松嶺衛……三桂自遵義至七星關，不得進，乃由水西間道趨烏撒。趙布泰自都勻至盤江之羅顏渡', u:'https://zh.wikisource.org/wiki/清史稿/卷5', n:'顺治十六年（1659年）正月三路清军入滇的路线。赵布泰一路先由广西到贵州南部，再从都匀西进，图中按此改绘。' },
    { b:'《明季南略》卷十七', q:'設柵數重其間：竇名望初伏、高文貴二伏、王璽三伏……而降官盧桂生來泄其計，則前驅已入二伏', u:'https://zh.wikisource.org/wiki/明季南略/卷17', n:'磨盘山设伏，因卢桂生告密而未能全胜。' },
    { b:'《行在阳秋》卷下', q:'閏月十八日，駕幸騰越州，二十日遂行……二十八日，駕入緬關，緬人來迎', u:'https://zh.wikisource.org/wiki/行在陽秋', n:'永历帝经腾越进入缅甸的日期，用的是明历闰正月，相当于清历二月、公历1659年3月。' },
  ],
  'e:changjiang': [
    { b:'杨英《先王实录》', q:'十四日，舟至焦山塔，近在鎮江、瓜州地方', u:'https://zh.wikisource.org/wiki/先王實錄', n:'永历十三年（1659年）六月十四日，郑军舟师抵达镇江、瓜洲江面。作者杨英是随军的户都事。' },
    { b:'杨英《先王实录》', q:'現攻下鎮江、太平、寧國等府', u:'https://zh.wikisource.org/wiki/先王實錄', n:'七月十一日截获的清方告急文书，列出郑军已得的府县，沿江归附甚多。' },
    { b:'《清史稿》卷二百二十四《郑成功传》', q:'取瓜洲，攻鎮江，使煌言前驅，溯江上……廬、鳳、寧、徽、池、太諸府縣多與通款', u:'https://zh.wikisource.org/wiki/清史稿/卷224', n:'破瓜洲、取镇江，张煌言先行上溯，沿江府县多来通款。' },
    { b:'《清史稿》卷二百二十四《郑成功传》', q:'襲破新軍，諸軍皆奔潰，遂大敗，生得輝猶數萬，棄瓜洲、鎮江，出海', u:'https://zh.wikisource.org/wiki/清史稿/卷224', n:'南京城下被清军袭破，弃镇江退回海上。' },
  ],
  'e:taiwan': [
    { b:'杨英《先王实录》', q:'二十三午，天時霽靜，自料羅放洋。　　二十四日，各船俱齊到澎湖', u:'https://zh.wikisource.org/wiki/先王實錄', n:'永历十五年（1661年）三月自金门料罗湾出发，次日到澎湖。《海上见闻录》记在二月二十二日，与四月初一登陆不能衔接，本图取随军户都事杨英所记。' },
    { b:'杨英《先王实录》', q:'四月初一日黎明，藩坐駕船即至臺灣外沙線……午後，大䑸船齊進鹿耳門', u:'https://zh.wikisource.org/wiki/先王實錄', n:'四月初一日（公历4月29日）进入鹿耳门登陆。' },
    { b:'阮旻锡《海上见闻录》卷二', q:'十二月，守台灣城夷長揆一等乞以城歸賜姓，而搬其輜重貨物下船，率餘夷五百餘人駕甲板船遠去', u:'https://zh.wikisource.org/wiki/海上見聞錄/卷2', n:'荷兰人在当年十二月（公历1662年2月）交城撤走，自四月起围城约九个月。' },
  ],
  'e:end': [
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'緬甸遂執由榔及其母、妻等送軍前……四月，三桂執由榔及其子，以弓弦絞殺之', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'缅甸交出永历帝在顺治十八年十二月（1662年1月），次年四月遇害。' },
    { b:'《行在阳秋》卷下', q:'十六年壬寅春正月十三日，駕還滇都……以弓弦絞於市。時，太子年十二', u:'https://zh.wikisource.org/wiki/行在陽秋', n:'永历帝被押回昆明的日期与遇害情形。' },
    { b:'《清史稿》卷二百二十四《郑成功传》《李定国传》', q:'數日遽卒，年三十九……康熙元年，聞王凶問，號慟祈死……乙丑，定國卒', u:'https://zh.wikisource.org/wiki/清史稿/卷224', n:'郑成功在当年五月、李定国在当年六月去世。' },
  ],
  'e:kuidong': [
    { b:'《清史稿》卷六《圣祖本纪一》', q:'命穆里瑪為靖西將軍，圖海為定西將軍，率禁旅會四川、湖廣、陝西總督討鄖陽逋賊李來亨、郝搖旗等', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙二年（1663年）八月调四川、湖广、陕西三省兵会剿。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'己卯，穆里瑪、圖海疏報進剿鄖陽茅麓山李來亨、郝搖旗，俱自焚，賊平', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙三年八月奏报茅麓山平定，李来亨自焚。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'冬十月壬寅，耿繼茂、施琅會荷蘭師船剿海寇，克廈門，取浯嶼、金門二島', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'厦门、金门失于康熙二年十月，即上年。' },
    { b:'《清史稿》卷二百三十四《耿继茂传》', q:'三年三月，繼茂復與率泰及海澄公黃梧合軍，自八尺門出海克銅山，錦以數十舟走台灣', u:'https://zh.wikisource.org/wiki/清史稿/卷234', n:'郑经（清方文书写作郑锦）在康熙三年三月失去铜山，退往台湾。' },
  ],
  'e:aobai': [
    { b:'《清史稿》卷六《圣祖本纪一》', q:'戊申，詔逮輔臣鰲拜交廷鞫……是日，鰲拜入見，即令侍衛等掊而縶之', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙八年五月戊申，即公历1669年6月14日，拘捕鳌拜。' },
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'籓屬將吏士卒糜俸餉鉅萬，各省輸稅不足，徵諸江南，歲二千餘萬', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'吴三桂藩下军费之巨。' },
    { b:'《清史稿》卷二百三十四《耿继茂传》', q:'十年正月，疏陳疾劇，乞以長子精忠代治籓政，上允其請。五月，卒', u:'https://zh.wikisource.org/wiki/清史稿/卷234', n:'耿继茂死于康熙十年，鳌拜被拘时镇守福建的仍是他，其后才由长子耿精忠承袭。' },
  ],
  'e:sanfan': [
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'先三日丙戌，邀巡撫硃國治脅之叛，不從，榜殺之……自號周王天下都招討兵馬大元帥。蓄髮，易衣冠', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'康熙十二年十一月丙戌，即公历1673年12月28日，吴三桂起兵。' },
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'寶兵至，巡撫曹申吉、總兵王永清皆降……三桂兵陷清浪衛', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'贵州随即归附，前锋向湖南推进。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'吳三桂陷辰州……庚辰，吳三桂陷沅州', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'十二月攻入湖南辰州，次年正月取沅州，图中易手依此。' },
  ],
  'e:xiangying': [
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'楊寶廕陷常德，夏國相陷澧州，張國柱陷衡州，吳應麒陷岳州', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'康熙十三年（1674年）初吴军取湖南各府的将领。攻岳州的是吴应麒，图中据此标注。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'總兵吳之茂以四川叛……孫延齡以廣西叛……庚辰，耿精忠反', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'四川在正月、广西在二月、福建在三月先后起兵响应。' },
    { b:'《清史稿》卷四百七十四《耿精忠传》', q:'移師攻溫州，總兵祖弘勳以城降……精忠與其將周列、王飛石、桑明等陷廣信、建昌、饒州……將軍賚塔師次衢州', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'耿军取得温州、广信、建昌等府。衢州始终由清军驻守，图中不作易手。' },
    { b:'阮旻锡《海上见闻录》卷二', q:'五月，世藩至思明州……芳度遂降世藩……進忠求救於海上', u:'https://zh.wikisource.org/wiki/海上見聞錄/卷2', n:'郑经五月到厦门，六月得泉州，漳州黄芳度、潮州刘进忠先后归附。黄芳度次年又拒命，郑军十月破漳州。' },
  ],
  'e:fuchen': [
    { b:'《清史稿》卷四百七十四《吴三桂传》附王辅臣', q:'次寧羌，脅眾擊殺莫洛，反，三桂授以大將軍，固原、定邊、臨洮、蘭州、同州諸將吏悉附……輔臣保平涼', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'王辅臣在宁羌倒戈，退守平凉，陇右各处响应。' },
    { b:'《清实录·圣祖仁皇帝实录》卷五十', q:'是月初四日、提督王輔臣兵叛于寧羌州。劫經略營', u:'https://zh.wikisource.org/wiki/清實錄/聖祖仁皇帝實錄/卷50', n:'兵变在康熙十三年十二月初四日，即公历1674年12月30日。' },
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'三桂皆不能用，屯松滋，與勒爾錦夾江而軍，相持，皆不敢渡江決戰', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'吴三桂屯兵江南岸，不肯渡江北上。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'康親王傑書遣兵復處州……王輔臣陷蘭州……額楚復廣信……甲申，克蘭州……叛將馬雄糾吳三桂兵犯高州，連陷廉州', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙十四年（1675年）兰州二月失守、六月收复，处州、广信也在当年收复，高州、廉州则在十一月（公历1676年1月）失守。' },
  ],
  'e:nizhuan': [
    { b:'《清史稿》卷六《圣祖本纪一》', q:'尚之信劫其父以降賊……六月壬子朔，王輔臣降，圖海以聞', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'尚之信附吴与王辅臣归降，都在康熙十五年（1676年）。本纪把尚之信事记在四月，《海上见闻录》与尚可喜传记在二月，本图取后者。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'耿精忠遣子顯祚獻偽印乞降，傑書入福州，疏聞……浙江官兵復溫、處二府', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'当年十月耿精忠投降，清军进入福州，温州也告收复。' },
    { b:'《清史稿》卷二百三十四《尚可喜传》', q:'二月，之信發兵圍可喜第，叛', u:'https://zh.wikisource.org/wiki/清史稿/卷234', n:'尚之信起兵在二月，即“年初”。' },
    { b:'阮旻锡《海上见闻录》卷二', q:'令其讓惠州於海上……吳淑兵至，麟與謀攻城，下之', u:'https://zh.wikisource.org/wiki/海上見聞錄/卷2', n:'惠州、汀州在这一年归郑经所有，图中依此改绘。' },
  ],
  'e:chengdi': [
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'遂以三月朔稱帝​​，改元昭武，以衡州為定天府', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'康熙十七年三月初一日，即公历1678年3月23日，在衡州称帝。本纪附记在七月，本图取本传。' },
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'召其孫世璠於雲南，未至，乙酉，三桂死……奔三桂之喪，至貴陽，其下擁稱帝，改號洪化', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'吴三桂死于八月乙酉（十七日）；吴世璠自云南奔丧，到贵阳即位。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'五月己卯，尚之信降，命復其爵，隨大軍討賊', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'尚之信降清在康熙十六年五月，即上年。' },
  ],
  'e:xiangshu': [
    { b:'《清史稿》卷六《圣祖本纪一》', q:'貝勒察尼督水師圍岳州，賊將吳應麒遁，復岳州……甲子，岳樂復長沙', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'岳州、长沙都在康熙十八年（1679年）正月收复。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'趙良棟復龍安府，進至綿竹，偽巡撫張文等迎降，遂入成都……吳丹復重慶……復沅州、靖州', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'次年正月取成都，随后收复重庆。湖南西部的沅州、靖州到这年春夏才收复，所以正文写“大半归清”。' },
    { b:'《清史稿》卷二百二十四《郑锦传》', q:'興祚復與喇哈達等逐錦兵至潯尾，遂克?門、金門，錦還臺灣', u:'https://zh.wikisource.org/wiki/清史稿/卷224', n:'康熙十九年郑经弃守厦门，退回台湾。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'彰泰、穆占敗吳世璠於鎮遠……貝子彰泰進復平越，遂入貴陽', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'镇远在康熙十九年十月、贵阳在十一月收复，图中易手依此。' },
  ],
  'e:kunming': [
    { b:'《清史稿》卷六《圣祖本纪一》', q:'王師於十月二十八日入雲南城，吳世璠自殺，傳首，吳三桂析骸', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙二十年十月二十八日，即公历1681年12月7日，昆明城破。' },
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'九月，進與彰泰、賚塔諸軍合。時圍城已數月未下', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'赵良栋自四川赶到，与彰泰、赖塔两路会师，长围已有数月。' },
    { b:'《清实录·圣祖仁皇帝实录》卷九十八', q:'吳世璠窘迫自刎、逆黨咸服厥辜', u:'https://zh.wikisource.org/wiki/清實錄/聖祖仁皇帝實錄/卷98', n:'朝廷宣告吴世璠自尽、战事结束的谕旨。' },
  ],
  'e:penghu': [
    { b:'施琅《靖海纪事》上卷', q:'於六月十四日辰時，由銅山開駕進發。十五日申時到貓嶼花嶼', u:'https://zh.wikisource.org/wiki/靖海紀事/上卷', n:'主帅奏报的出兵日期与路线。' },
    { b:'施琅《靖海纪事》上卷', q:'賊被我師用火桶、火礶焚毀大炮船十八隻，擊沉大炮船八隻，焚毀大鳥船三十六隻', u:'https://zh.wikisource.org/wiki/靖海紀事/上卷', n:'六月二十二日（公历7月16日）决战，郑军主力舰船大半焚沉。' },
    { b:'《清史稿》卷二百六十《施琅传》', q:'臣已簡水師精兵二萬、戰船三百……遂取澎湖，國軒遁歸台灣', u:'https://zh.wikisource.org/wiki/清史稿/卷260', n:'兵力两万，战后刘国轩逃回台湾。' },
  ],
  'e:guitai': [
    { b:'《清史稿》卷二百六十《施琅传》', q:'八月，瑯統兵入鹿耳門，至台灣。克塽率屬薙發，迎於水次，繳延平王金印', u:'https://zh.wikisource.org/wiki/清史稿/卷260', n:'康熙二十二年八月施琅登岸受降，郑克塽剃发。' },
    { b:'《清史稿》卷七《圣祖本纪二》', q:'夏四月己酉，設台灣府縣官，隸福建行省', u:'https://zh.wikisource.org/wiki/清史稿/卷7', n:'次年四月设台湾府。' },
    { b:'阮旻锡《海上见闻录》卷二', q:'府曰台灣府，附郭為台灣縣，南路為鳳山縣，北路為諸羅縣', u:'https://zh.wikisource.org/wiki/海上見聞錄/卷2', n:'台湾府下设三县，都在西部平原。' },
  ],
});

;
/* 出处：1571 至 1615 年、1684 至 1689 年新增的大事 */
SOURCE({
  'e:anda': [
    { b:'《明史》卷十九《穆宗本纪》', q:'己丑，封俺答為順義王……三鎮貢市成', u:'https://zh.wikisource.org/wiki/明史/卷19', n:'隆庆五年三月己丑封王，即公历1571年4月21日；当年九月三镇互市办成。' },
    { b:'《明史》卷三百二十七《鞑靼传》', q:'市場，陝西三邊有原立場堡，大同應於左衞北威遠堡邊外，宣府應於萬全右衞、張家口邊外，山西應於水泉營邊外', u:'https://zh.wikisource.org/wiki/明史/卷327', n:'市场设在大同、宣府、山西边外，交易的货物有马匹、缎绸、布匹等。' },
    { b:'《明史》卷三百二十七《鞑靼传》', q:'自是，約束諸部無入犯，歲來貢市，西塞以寧。而東部土蠻數擁眾寇遼塞', u:'https://zh.wikisource.org/wiki/明史/卷327', n:'西边罢兵，辽东边外土蛮仍来攻。' },
  ],
  'e:juzheng': [
    { b:'《明史》卷二十《神宗本纪一》', q:'萬曆元年，詔赦天下……庚午，罷高拱', u:'https://zh.wikisource.org/wiki/明史/卷20', n:'隆庆六年五月穆宗去世，六月太子即位并罢高拱，次年改元万历。' },
    { b:'《明史》卷二百一十三《张居正传》', q:'又為考成法以責吏治……居正令以大小緩急為限，誤者抵罪。自是，一切不敢飾非，政體為肅', u:'https://zh.wikisource.org/wiki/明史/卷213', n:'考成法的内容与效果。' },
    { b:'《明史》卷二百三十八《李成梁传》', q:'成梁獻議移建孤山堡于張其哈剌佃，險山堡於寬佃……可拓地七八百里，益收耕牧之利', u:'https://zh.wikisource.org/wiki/明史/卷238', n:'万历初年宽甸一带筑堡，图中宽甸此时归明。' },
  ],
  'e:yitiaobian': [
    { b:'《明史》卷七十八《食货志二》', q:'總括一州縣之賦役，量地計丁，丁糧畢輸於官。一歲之役，官為僉募……悉並為一條，皆計畝徵銀，折辦於官，故謂之一條鞭', u:'https://zh.wikisource.org/wiki/明史/卷78', n:'一条鞭法的内容。' },
    { b:'《明史》卷七十八《食货志二》', q:'嘉靖間，數行數止，至萬曆九年乃盡行之', u:'https://zh.wikisource.org/wiki/明史/卷78', n:'通行全国在万历九年。' },
    { b:'《明史》卷七十七《食货志一》', q:'天下田畝通行丈量', u:'https://zh.wikisource.org/wiki/明史/卷77', n:'万历六年起依张居正之议清丈全国田亩。' },
  ],
  'e:nuerhaci': [
    { b:'《清史稿》卷一《太祖本纪》', q:'尼堪外蘭者，誘阿太開城，明兵入殲之，二祖皆及於難', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'古勒城破，觉昌安、塔克世遇难。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'太祖既歸，有甲十三……癸未夏五月，太祖起兵討尼堪外蘭……太祖兵克圖倫城', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'以十三副甲起兵，攻克图伦城。' },
    { b:'《明史》卷二百三十八《李成梁传》', q:'成梁從撫順出塞百餘里，火攻古勒塞，射死阿台', u:'https://zh.wikisource.org/wiki/明史/卷238', n:'李成梁自抚顺出边攻破古勒。' },
  ],
  'e:jimo': [
    { b:'《明史》卷二十《神宗本纪一》', q:'太監馮保謫奉御，籍其家……夏四月乙卯，籍張居正家', u:'https://zh.wikisource.org/wiki/明史/卷20', n:'冯保被逐在万历十年十二月，抄没张家在十二年四月乙卯，即公历1584年5月18日。' },
    { b:'《明史》卷二百一十三《张居正传》', q:'居正諸所引用者，斥削殆盡……其長子禮部主事敬修不勝刑……尋自縊死', u:'https://zh.wikisource.org/wiki/明史/卷213', n:'张居正所用之人被罢斥，长子自尽。' },
    { b:'《明史》卷二百一十三《张居正传》', q:'俱發戍煙瘴地', u:'https://zh.wikisource.org/wiki/明史/卷213', n:'家属被发配边地。' },
  ],
  'e:jianzhou': [
    { b:'《清史稿》卷一《太祖本纪》', q:'丁亥春正月，城虎闌哈達南岡，始建宮室，布教令於部中', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'万历十五年筑佛阿拉城。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'董鄂部何和禮俱率所部來歸……秋九月，取完顏部王甲城……冬十月，明以太祖爲建州衛都督僉事', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'董鄂、完颜二部归附，万历十七年十月受明官职。' },
  ],
  'e:ningxia': [
    { b:'《明史》卷二十《神宗本纪一》', q:'寧夏致仕副總兵哱拜殺巡撫都御史黨馨、副使石繼芳，據城反……九月壬申，寧夏賊平', u:'https://zh.wikisource.org/wiki/明史/卷20', n:'起事与平定。九月壬申即公历1592年10月20日。' },
    { b:'《明史》卷二百二十八《魏学曾传》', q:'拜遂嗾軍鋒劉東旸、許朝作亂……決黃河大壩水灌之', u:'https://zh.wikisource.org/wiki/明史/卷228', n:'刘东旸起兵，官军决水灌城。' },
    { b:'《明史》卷二百二十八《魏学曾传》', q:'拜倉皇縊，闔室自焚死', u:'https://zh.wikisource.org/wiki/明史/卷228', n:'哱拜的结局。' },
    { b:'《明史》卷二百三十八《李如松传》', q:'套寇以萬餘騎至張亮堡。如松力戰，手斬士卒畏縮者，寇竟敗去', u:'https://zh.wikisource.org/wiki/明史/卷238', n:'李如松击退河套蒙古援兵。' },
  ],
  'e:renchen': [
    { b:'《明史》卷三百二十《朝鲜传》', q:'秀吉遂分渠帥行長、清正等率舟師逼釜山鎮……昖棄王城，令次子琿攝國事，奔平壤。已，復走義州，願內屬', u:'https://zh.wikisource.org/wiki/明史/卷320', n:'日军自釜山登陆，朝鲜国王经平壤逃到义州。' },
    { b:'《明史》卷二十《神宗本纪一》', q:'倭犯朝鮮，陷王京，朝鮮王李昖奔義州求救……與倭戰於平壤', u:'https://zh.wikisource.org/wiki/明史/卷20', n:'日军攻陷汉城，七月已在平壤。' },
    { b:'中文维基百科“李舜臣”', q:'李舜臣带领朝鮮龟船舰队在玉浦、唐项浦、泗川、闲山岛', u:'https://zh.wikipedia.org/wiki/李舜臣', n:'朝鲜水军在南海连胜。' },
  ],
  'e:pingrang': [
    { b:'《明史》卷三百二十《朝鲜传》', q:'行長渡大同江，遁還龍山。所失黃海、平安、京畿、江原四道並復', u:'https://zh.wikisource.org/wiki/明史/卷320', n:'攻克平壤，四道收复。' },
    { b:'《明史》卷二百三十八《李如松传》', q:'將輕騎趨碧蹄館。距王京三十里，猝遇倭，圍數重……官軍乃退駐開城', u:'https://zh.wikisource.org/wiki/明史/卷238', n:'碧蹄馆之战在正月二十七日，即公历1593年2月27日。' },
    { b:'《明史》卷二百三十八《李如松传》', q:'四月十八日，倭棄王京遁……倭乃結營釜山', u:'https://zh.wikisource.org/wiki/明史/卷238', n:'日军弃汉城，退守釜山。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'癸巳夏六月……冬十月，遣兵征朱舍里路，執其路長舒楞格，遣額亦都等攻訥殷路', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'当年冬努尔哈赤取长白山诸路，图中建州东部依此改绘。' },
  ],
  'e:kuangshui': [
    { b:'《明史》卷三百零五《陈增传》', q:'朝鮮用兵，首尾八年……而二十四年，乾清、坤寧兩宮災……營建乏資，計臣束手，礦稅由此大興矣', u:'https://zh.wikisource.org/wiki/明史/卷305', n:'矿税的起因。' },
    { b:'《明史》卷二十《神宗本纪一》', q:'始命中官榷稅通州。是後，各省皆設稅使。羣臣屢諫不聽', u:'https://zh.wikisource.org/wiki/明史/卷20', n:'十月起派税使，遍及各省。' },
    { b:'《明史》卷二十一《神宗本纪二》', q:'是月，楊應龍叛，掠合江、綦江……臨清民變，焚稅使馬堂署', u:'https://zh.wikisource.org/wiki/明史/卷21', n:'临清民变在万历二十七年。杨应龙反在二十五年七月，图中遵义此时脱离明朝。' },
    { b:'《明史纪事本末》卷六十五《矿税之弊》', q:'武昌民變，逐陳奉……太監孫隆採稅浙、直，駐蘇州，激變市人', u:'https://zh.wikisource.org/wiki/明史紀事本末/卷65', n:'武昌、苏州民变都在万历二十九年。' },
  ],
  'e:luliang': [
    { b:'《明史》卷三百二十《朝鲜传》', q:'麻貴發兵守稷山……時倭屯蔚山……東路則清正，據蔚山。西路則行長……中路則石曼子，據泗州', u:'https://zh.wikisource.org/wiki/明史/卷320', n:'丁酉年日军再入朝鲜，后退守蔚山、泗川、顺天。' },
    { b:'《明史》卷二百四十七《陈璘传》', q:'會平秀吉死，賊將遁，璘急遣子龍偕朝鮮將李舜臣邀之。子龍戰沒……官軍焚其舟', u:'https://zh.wikisource.org/wiki/明史/卷247', n:'露梁之战与邓子龙战死。' },
    { b:'中文维基百科“李舜臣”', q:'十一月十九日（西曆十二月十六日）', u:'https://zh.wikipedia.org/wiki/李舜臣', n:'露梁之战的日期，李舜臣当日阵亡。' },
  ],
  'e:bozhou': [
    { b:'《明史》卷二百二十八《李化龙传》', q:'帝聞綦江破，大怒……綎先入婁山關，直抵海龍囤……應龍窘，與二妾俱縊', u:'https://zh.wikisource.org/wiki/明史/卷228', n:'杨应龙破綦江，官军八路会攻，杨应龙自缢。' },
    { b:'《明史》卷二百二十八《李化龙传》', q:'自出師至滅賊，凡百有十四日……二十九世，八百餘年，至應龍而絕，以其地置遵義、平越二府', u:'https://zh.wikisource.org/wiki/明史/卷228', n:'战事历时与改设二府。' },
  ],
  'e:limadou': [
    { b:'《明史》卷三百二十六《意大里亚传》', q:'利瑪竇始泛海九萬里，抵廣州之香山澳，其教遂沾染中土。至二十九年入京師……且其所貢《天主》及《天主母圖》', u:'https://zh.wikisource.org/wiki/明史/卷326', n:'利玛窦由澳门进入内地，入京进献天主像、圣母像。' },
    { b:'《明史》卷三百二十六《意大里亚传》', q:'為《萬國全圖》，言天下有五大洲……帝嘉其遠來，假館授粲，給賜優厚。公卿以下重其人，咸與晉接', u:'https://zh.wikisource.org/wiki/明史/卷326', n:'留居北京与《万国全图》。' },
    { b:'《明史》卷二十一《神宗本纪二》', q:'大西洋利瑪竇進方物', u:'https://zh.wikisource.org/wiki/明史/卷21', n:'本纪系在万历二十八年末。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'太祖乃以吳爾古岱歸，收其部衆，哈達亡', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'1601年哈达亡，图中哈达一带此时归建州。' },
  ],
  'e:suzhou': [
    { b:'《明史》卷三百零五《陈增传》', q:'蘇、杭織造太監兼管稅務孫隆激民變，遍焚諸劄委稅官家，隆急走杭州以免', u:'https://zh.wikisource.org/wiki/明史/卷305', n:'孙隆的职务与民变经过。' },
    { b:'《明史》卷二十一《神宗本纪二》', q:'蘇州民變，殺織造中官孫隆參隨數人', u:'https://zh.wikisource.org/wiki/明史/卷21', n:'事在万历二十九年五月。' },
    { b:'《明史纪事本末》卷六十五《矿税之弊》', q:'激變市人，殺其參隨黃建節等數人。撫、按詰亂民，有葛成獨引服，不及其餘，下獄論死', u:'https://zh.wikisource.org/wiki/明史紀事本末/卷65', n:'黄建节被杀，葛成一人认罪。该书系在六月。' },
  ],
  'e:donglin': [
    { b:'《明史》卷二百三十一《顾宪成传》', q:'邑故有東林書院……憲成與弟允成倡修之……偕同誌高攀龍、錢一本、薛敷教、史孟麟、於孔兼輩講學其中', u:'https://zh.wikisource.org/wiki/明史/卷231', n:'修复书院与聚众讲学。' },
    { b:'《明史》卷二百三十一《顾宪成传》', q:'往往諷議朝政，裁量人物。朝士慕其風者，多遙相應和', u:'https://zh.wikisource.org/wiki/明史/卷231', n:'议论朝政，朝士应和。' },
    { b:'《明史》卷二百三十一《顾宪成传》', q:'忤魏忠賢者，率指目為東林，抨擊無虛日。借魏忠賢毒焰，一網盡去之。殺戮禁錮，善類為一空', u:'https://zh.wikisource.org/wiki/明史/卷231', n:'后来的党祸。' },
  ],
  'e:liuqiu': [
    { b:'《明史》卷二十一《神宗本纪二》', q:'日本入琉球，執其國王尚寧', u:'https://zh.wikisource.org/wiki/明史/卷21', n:'事在万历三十七年。' },
    { b:'《明史》卷三百二十三《琉球传》', q:'日本果以勁兵三千入其國，擄其王……已而其王釋歸，復遣使修貢', u:'https://zh.wikisource.org/wiki/明史/卷323', n:'兵力三千，国王获释后仍入贡。' },
    { b:'中文维基百科“庆长琉球之役”', q:'迅速佔領了奄美大島……樺山久高率薩摩軍進入首里城', u:'https://zh.wikipedia.org/wiki/慶長琉球之役', n:'先取奄美，再入首里。1611年萨摩颁布《掟十五条》，约束琉球的内政与贸易。' },
  ],
  'e:wula': [
    { b:'《清史稿》卷一《太祖本纪》', q:'凡九部之兵三萬來犯……敵大潰', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'万历二十一年古勒山之战。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'收其部衆，哈達亡……親征，克之，遂滅輝發……布占泰以兵三萬來迎……單騎奔葉赫，遂滅烏拉……葉赫告急於明', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'哈达、辉发、乌拉先后被灭，叶赫向明朝求援。' },
    { b:'《清史稿》卷一《太祖本纪》', q:'瓦爾喀斐悠城長穆特黑來……求內附……招渥集部那木都魯諸路路長來歸', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'瓦尔喀、宁古塔一带在1607年以后陆续归附，图中随乌拉一并改绘。' },
  ],
  'e:taiwanfu': [
    { b:'《清史稿》卷二百六十《施琅传》', q:'台灣設總兵一、水師副將一、陸營參將二、兵八千；澎湖設水師副將一、兵二千……台灣雖在外島，關四省要害，斷不可棄', u:'https://zh.wikisource.org/wiki/清史稿/卷260', n:'施琅力争保留台湾，台湾、澎湖驻兵一万。' },
    { b:'《清史稿》卷七《圣祖本纪二》', q:'夏四月己酉，設台灣府縣官，隸福建行省……丁巳，弛海禁', u:'https://zh.wikisource.org/wiki/清史稿/卷7', n:'设府在四月，开海禁在十月。' },
    { b:'阮旻锡《海上见闻录》卷二', q:'府曰台灣府，附郭為台灣縣，南路為鳳山縣，北路為諸羅縣', u:'https://zh.wikisource.org/wiki/海上見聞錄/卷2', n:'台湾府辖三县。' },
  ],
  'e:haiguan': [
    { b:'《清史稿》卷一百二十五《食货志六》', q:'是時始開江、浙、閩、廣海禁，於雲山、寧波、漳州、澳門設四海關，關設監督', u:'https://zh.wikisource.org/wiki/清史稿/卷125', n:'江、浙、闽、广四海关。' },
    { b:'《清史稿》卷一百二十五《食货志六》', q:'免外國貢船稅，減洋船丈抽例十之三……時海禁初開，沿海漁船', u:'https://zh.wikisource.org/wiki/清史稿/卷125', n:'减免外国船税在康熙二十四年，沿海渔船重新出海。' },
  ],
  'e:yakesa': [
    { b:'《清史稿》卷七《圣祖本纪二》', q:'林興珠率藤牌兵迎擊於江中，破之，沈其船，頭人額里克舍乞降', u:'https://zh.wikisource.org/wiki/清史稿/卷7', n:'攻克雅克萨。额里克舍即托尔布津。' },
    { b:'《清史稿》卷二百八十《郎坦传》', q:'羅剎酋額里克舍請降，郎坦宣詔宥其罪，引眾徙去，毀木城。是冬羅剎復來，踞雅克薩築城', u:'https://zh.wikisource.org/wiki/清史稿/卷280', n:'毁城后俄人返回重筑。' },
    { b:'英文维基百科“Siege of Albazin”', q:'The Russians led by Tolbuzin returned to Albazin to reap the crops', u:'https://en.wikipedia.org/wiki/Siege_of_Albazin', n:'托尔布津带人返回。' },
  ],
  'e:yakesa2': [
    { b:'《清史稿》卷二百八十《萨布素传》', q:'薩布素令於城三面掘壕築壘為長圍，對江駐水師……截尼布楚援兵', u:'https://zh.wikisource.org/wiki/清史稿/卷280', n:'围城的布置。' },
    { b:'英文维基百科“Siege of Albazin”', q:'the Qing killed Tolbuzin……Only 70 of the original defenders remained alive……died to starvation and disease soon after', u:'https://en.wikipedia.org/wiki/Siege_of_Albazin', n:'托尔布津战死，守军大半病亡。' },
    { b:'《清史稿》卷七《圣祖本纪二》', q:'鄂羅斯察漢汗使來請解雅克薩之圍。許之', u:'https://zh.wikisource.org/wiki/清史稿/卷7', n:'俄国遣使请求解围，次年七月萨布素退兵。' },
  ],
  'e:gaerdan': [
    { b:'《清史稿》卷七《圣祖本纪二》', q:'阿喇尼奏噶爾丹侵厄爾德尼招，哲卜尊丹巴、土謝圖汗遁……是時喀爾喀為噶爾丹攻破，徙近邊內', u:'https://zh.wikisource.org/wiki/清史稿/卷7', n:'康熙二十七年六月庚申，即公历1688年7月16日奏报。' },
    { b:'《清史稿》卷五百二十一《藩部传四》', q:'厄魯特噶爾丹掠喀爾喀，察琿多爾濟拒弗勝……詔附牧蘇尼特諸部界，發歸化城倉米贍之', u:'https://zh.wikisource.org/wiki/清史稿/卷521', n:'土谢图汗败后南下，清廷安置赈济。' },
  ],
  'e:nibuchu': [
    { b:'《清史稿》卷一百五十三《邦交志一》', q:'循烏倫穆河相近格爾必齊河上游之石大興安嶺以至於海……循流入黑龍江之額爾古訥河為界', u:'https://zh.wikisource.org/wiki/清史稿/卷153', n:'两国界线。' },
    { b:'中文维基百科“尼布楚条约”', q:'1689年9月7日（康熙二十八年七月二十四日）……俄軍撤出雅克薩，拆毀雅克薩城', u:'https://zh.wikipedia.org/wiki/尼布楚條約', n:'签约日期与雅克萨的处置，签约人为索额图、戈洛文等。' },
    { b:'中文维基百科“尼布楚条约”', q:'边界在尼布楚（位于俄方边界内）附近……两国人持有往来文票（护照）者，允许其边境贸易', u:'https://zh.wikipedia.org/wiki/尼布楚條約', n:'尼布楚在俄国一侧，两国商民持照贸易。' },
  ],
});

;
/* 出处：战役甲（萨尔浒、宁远、松锦、山海关） */
SOURCE({
  'b:sarhu': [
    { p:1, b:'《明史》卷二百五十九《杨镐传》', q:'兵分四道：總兵官馬林出開原攻北，杜松出撫順攻西，李如柏從鴉鶻關出趨清河攻南，東南則以劉綎出寬奠，由涼馬佃搗後，而以朝鮮兵助之。號大兵四十七萬，期三月二日會二道關並進。', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'四路的主将、出兵方向与会师日期。四十七万是虚张的数目，《满洲实录》记为二十万，本图取约十万。' },
    { p:2, b:'《明史》卷二百三十九《杜松传》', q:'二十九日夜，出撫順關，日馳百餘里，抵渾河。半渡，河流急，不能盡渡。松醉趣之，將士多溺河中。', u:'https://zh.wikisource.org/wiki/明史/卷239', n:'杜松出抚顺关后抢渡浑河。' },
    { p:2, b:'《满洲实录》卷五', q:'杜松兵圍而攻之山上騎兵率眾人夫一戰折明兵約百人正攻守之際諸王俱至見明兵二萬攻吉林山又一枝兵立於薩爾滸山上', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷五', n:'明军分为两部：两万人攻吉林崖，另一部在萨尔浒山扎营。' },
    { p:[2, 3], b:'《明史》卷二百三十九《杜松传》', q:'時車營五百尚阻渾河，而松已敗。', u:'https://zh.wikisource.org/wiki/明史/卷239', n:'车营没有过河，所以图上把炮车留在浑河北岸。' },
    { p:3, b:'《满洲实录》卷五', q:'六固山兵進攻薩爾滸山敵兵布陣發炮接戰我兵仰射衝殺直破其營不移時敵眾屍覆成堆其助吉林山之兵自山而下正衝擊之際右二白旗固山渡河前進夾攻之', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷五', n:'后金先破萨尔浒大营，再渡河与吉林崖守军夹击。可知萨尔浒山与吉林崖隔河相望。《明史·杜松传》把破营记在两天以后，本图从《满洲实录》，记在三月初一傍晚。' },
    { p:4, b:'《满洲实录》卷五', q:'繞營鑿壕三道壕外列大炮炮手皆步立大炮之外又密布騎兵一層前列槍炮其餘眾兵皆下馬於三層壕內布陣此營西相距三里又一營兵立於斐芬山', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷五', n:'马林的营垒布置。斐芬山在尚间崖以西三里。' },
    { p:4, b:'《清史稿》卷一《太祖本纪》', q:'馬林斂軍入壕，外列火器，護以騎兵，別將潘宗顏屯飛芬山相犄角。', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'马林、潘宗颜分营相守。此事系于乙酉日，即三月初二，两营同日被攻破。' },
    { p:5, b:'《明史》卷二百五十九《杨镐传》', q:'綎已深入三百里，至深河，大清兵擊之而不動。已，乃張松旗幟，被其衣甲，紿綎。既入營，營中大亂，綎力戰死。', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'后金扮作杜松部混入刘𬘩营中。' },
    { p:5, b:'《满洲实录》卷五', q:'吾當領兵上山向下擊之大王曰此言最善吾行於山之西汝令右翼兵登山向下衝擊', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷五', n:'皇太极自阿布达里冈上往下冲，代善由冈西夹攻。' },
    { p:5, b:'《明史》卷二百四十七《刘𬘩传》', q:'朝鮮都元帥姜弘立、副元帥金景瑞懼，率眾降，一琦投崖死。', u:'https://zh.wikisource.org/wiki/明史/卷247', n:'朝鲜军投降。' },
    { p:6, b:'《满洲实录》卷五', q:'經略楊鎬駐瀋陽聞三路兵敗大驚即撤李如柏賀世賢之兵', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷五', n:'杨镐坐镇沈阳，急令李如柏撤回。' },
    { p:6, b:'《清史稿》卷一《太祖本纪》', q:'凡四日而破三路明兵。', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'自三月初一至初四连破三路，朝鲜军次日出降，合为五日。' },
  ],
  'b:ningyuan': [
    { p:1, b:'《明史》卷二百五十九《袁崇焕传》', q:'我寧前道也，官此當死此，我必不去。', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'高第要撤去宁远、前屯二城，袁崇焕不从。' },
    { p:1, b:'《明史》卷二百五十九《袁崇焕传》', q:'乃盡焚城外民居，攜守具入城，清野以待。', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'焚去城外房舍，坚壁清野。' },
    { p:2, b:'《满洲实录》卷八', q:'二十三日大兵至寧遠城越五里橫截山海大路安營縱所俘漢人入寧遠告曰吾以二十萬兵攻此城破之必矣', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷八', n:'到达日期、扎营地点与招降。二十万是号称的数目，袁崇焕当时即指为虚数。' },
    { p:3, b:'《满洲实录》卷八', q:'二十四日以戰車覆城下進攻時天寒土凍鑿城已穿而不墮軍士奮力攻打', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷八', n:'正月二十四日用战车抵城，凿城不塌。' },
    { p:[3, 4], b:'《明史》卷二百七十一《满桂传》', q:'始攻西南城隅，發西洋紅夷炮，傷攻者甚眾。明日轉攻南城，用火器拒卻之，圍解。', u:'https://zh.wikisource.org/wiki/明史/卷271', n:'头一日攻西南城角，次日转攻南城。图上两日的攻城地点据此。《明季北略》引《颂天胪笔》作先攻东门。' },
    { p:3, b:'《明季北略》卷二引《颂天胪笔》', q:'城內架西洋大炮十一門，從城上擊，周而不停。', u:'https://zh.wikisource.org/wiki/明季北略/卷02', n:'城上大炮的数目。' },
    { p:4, b:'《满洲实录》卷八', q:'次日復攻之又不能克乃收兵二日攻城共折游擊二員備御二員兵五百', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷八', n:'攻城共两日。这里的折损是后金自记，数目偏小。' },
    { p:5, b:'《满洲实录》卷八', q:'二十六日聞明國關外之兵所需糧草俱屯於覺華島離寧遠南十六里遂命武訥格率八固山蒙古又益兵八百往取之', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷八', n:'取岛的日期、主将，以及岛与城的距离。图上觉华岛在城东南偏南的海中，方位按今地经纬度画出。' },
    { p:5, b:'《满洲实录》卷八', q:'又有二營兵立於島山之上遂沖入亦盡殺之焚其船二千餘及糧草千餘堆乃還大營', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷八', n:'岛上守军与船只、粮草的损失。' },
    { p:5, b:'《明史》卷二百五十九《袁崇焕传》', q:'我大清初解圍，分兵數萬略覺華島，殺參將金冠等及軍民數萬。', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'死难人数的另一说，连同百姓计为数万。' },
    { p:6, b:'《满洲实录》卷八', q:'二十七日　帝還至右屯衛将糧草盡焚之', u:'https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷八', n:'后金退兵的日期。' },
  ],
  'b:songjin': [
    { p:1, b:'《清史稿》卷三《太宗本纪二》', q:'我軍環錦州而營，深溝高壘，絕明兵出入，城中大懼。', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'清军环锦州掘壕筑垒，此事系于崇德六年三月。' },
    { p:2, b:'《明史》卷二百七十二《曹变蛟传》', q:'凡八大將，兵十三萬，馬四萬，並駐寧遠。……承疇主持重，而朝議以兵多餉艱，職方郎張若麒趣戰。', u:'https://zh.wikisource.org/wiki/明史/卷272', n:'八镇兵数，洪承畴持重而朝廷催战。' },
    { p:2, b:'《清史稿》卷二百三十七《洪承畴传》', q:'步兵分屯乳峰山至松山道中為七營，馬兵分屯松山東、西、北三方', u:'https://zh.wikisource.org/wiki/清史稿/卷237', n:'明军列营的位置，乳峰山在松山城北。' },
    { p:3, b:'《清太宗实录》卷五十七', q:'上率大軍先至松山｡繼於松山杏山之間。自烏欣河南山。至海｡橫截大路｡綿亙駐營｡', u:'https://zh.wikisource.org/wiki/清實錄/太宗文皇帝實錄/卷之五十七', n:'八月十九日清军由山至海横截大路，隔断松山与杏山。' },
    { p:3, b:'《清太宗实录》卷五十七', q:'是日浚壕｡斷絕松山杏山路', u:'https://zh.wikisource.org/wiki/清實錄/太宗文皇帝實錄/卷之五十七', n:'掘壕在八月二十日，即清军驻营的次日。' },
    { p:4, b:'《清太宗实录》卷五十七', q:'追擊至塔山而還｡獲其筆架山積粟十二堆｡留兵護守｡', u:'https://zh.wikisource.org/wiki/清實錄/太宗文皇帝實錄/卷之五十七', n:'八月二十日阿济格等追到塔山，取得笔架山存粮十二堆。' },
    { p:5, b:'《清太宗实录》卷五十七', q:'是夜初更時｡明總兵吳三桂。王樸。唐通。馬科。白廣恩。李輔明等｡率馬步兵｡由前鋒汛地。沿海潜遁｡', u:'https://zh.wikisource.org/wiki/清實錄/太宗文皇帝實錄/卷之五十七', n:'八月二十一日夜六镇总兵沿海边逃走。' },
    { p:5, b:'《明史》卷二百七十二《曹变蛟传》', q:'樸先夜遁。通、科、三桂、廣恩、輔明相繼走。自杏山迤南沿海，東至塔山，為大清兵邀擊，溺海死者無算。變蛟、廷臣聞敗，馳至松山，與承疇固守。三桂、樸奔據杏山。', u:'https://zh.wikisource.org/wiki/明史/卷272', n:'八总兵逃散的次序与去向。同传记前后丧失士卒五万三千七百余人。' },
    { p:6, b:'《明史》卷二百七十二《曹变蛟传》', q:'守半年，至明年二月，副將夏成德為內應，松山遂破。', u:'https://zh.wikisource.org/wiki/明史/卷272', n:'松山失陷。' },
    { p:6, b:'《明史》卷二百七十二《曹变蛟传》', q:'三月，大壽遂以錦州降。杏山、塔山連失，京師大震。', u:'https://zh.wikisource.org/wiki/明史/卷272', n:'锦州出降与两城失守。《清史稿·太宗本纪》记四月先克塔山，后克杏山，本图从之。' },
  ],
  'b:shanhai': [
    { p:1, b:'《明史》卷三百九《李自成传》', q:'自成怒，親部賊十餘萬，執吳襄於軍，東攻山海關，以別將從一片石越關外。', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'李自成亲征，并派兵由一片石绕出关外。别将即唐通，见《清史稿·吴三桂传》。' },
    { p:2, b:'《清世祖实录》卷四', q:'贼随围山海关是晚即败贼总兵唐通马步兵数百人于一片石斩百余人贼兵遂遁。', u:'https://zh.wikisource.org/wiki/清實錄/世祖章皇帝實錄/卷四', n:'四月二十一日晚在一片石击退唐通。此处记所遇之敌为数百人，图上的一万余人是唐通全部的约数。' },
    { p:2, b:'《明季北略》卷二十', q:'駐營於歡喜嶺，高張旗幟，休息士卒，遣使往三桂營覘之。', u:'https://zh.wikisource.org/wiki/明季北略/卷20', n:'清军驻在欢喜岭观望。' },
    { p:3, b:'《明季北略》卷二十', q:'三桂知大清兵已在關外，遂突圍出外城，馳入，大清壁中，見九王，稱臣，遂稽其首', u:'https://zh.wikisource.org/wiki/明季北略/卷20', n:'吴三桂突围出城，到清营见多尔衮。' },
    { p:3, b:'《清史稿》卷四百七十四《吴三桂传》', q:'三桂率部將謁王，王令其兵以白布系肩為識，前驅入關。', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'吴军系白布为记，先行入关。' },
    { p:[3, 4], b:'《清世祖实录》卷四', q:'三桂开门迎降我军遂从南水门北水门关中门入。望见贼渠领众自北山横亘至海列阵。', u:'https://zh.wikisource.org/wiki/清實錄/世祖章皇帝實錄/卷四', n:'清军入关所经各门与大顺军的长阵。' },
    { p:4, b:'《清世祖实录》卷四', q:'我兵可向海对贼阵尾鳞次布列。吴三桂兵分列右翼之末', u:'https://zh.wikisource.org/wiki/清實錄/世祖章皇帝實錄/卷四', n:'清军靠海一侧，吴军在右翼，即北侧。' },
    { p:[4, 5], b:'《清史稿》卷四百七十四《吴三桂传》', q:'陣定，三桂先與自成兵戰，力斗數十合。及午，大風塵起，咫尺莫能辨，師噪風止。武英郡王阿濟格、豫郡王多鐸以二萬騎自三桂陣右突入，騰躍摧陷。', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'吴军先战，午时大风，风止后清军骑兵突入。突入处一说在吴军阵右，本图从《实录》，画在靠海的阵尾一侧。' },
    { p:5, b:'《明季北略》卷二十', q:'雖劉宗敏勇冠三軍，亦中流矢，負重傷而回。', u:'https://zh.wikisource.org/wiki/明季北略/卷20', n:'刘宗敏中箭受伤。' },
    { p:6, b:'《清史稿》卷二百十八《多尔衮传》', q:'師無不一當百，追奔四十里，自成潰遁。', u:'https://zh.wikisource.org/wiki/清史稿/卷218', n:'清军追击四十里。' },
    { p:6, b:'《明史》卷三百九《李自成传》', q:'二十九日丙戌僭帝號于武英殿', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'李自成回京后即位，次日清晨西走。' },
    { p:6, b:'《明史》卷三百九《李自成传》', q:'五月二日，我大清兵入京師', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'清军进入北京的日期。' },
  ],
});

;
/* 出处：扬州、衡州、磨盘山、南京四场战役 */
SOURCE({
  'b:yangzhou': [
    { p:1, b:'应廷吉《青磷屑》', q:'北哨陡至……诸君执三眼枪逐之……遇胡、韩二将兵，斩首七级', u:'https://zh.wikisource.org/wiki/青磷屑', n:'四月十七日城外的接战。应廷吉当时在军中，所记为亲历。' },
    { p:1, b:'徐鼒《小腆纪年》卷十', q:'可法一日夜冒雨奔回揚州', u:'https://zh.wikisource.org/wiki/小腆紀年/卷10', n:'四月十四日清军渡淮，史可法由泗州退保扬州。' },
    { p:2, b:'《明史》卷二百七十四《史可法传》', q:'可法檄各鎮兵，無一至者。二十日，大清兵大至，屯班竹園', u:'https://zh.wikisource.org/wiki/明史/卷274', n:'清军大队到达的日期与屯驻处。' },
    { p:2, b:'徐鼒《小腆纪年》卷十', q:'劉肇基請乘北兵未集，背城一戰。可法謂：『锐氣不可輕試……遇春曰：『公忠義聞華夏而不見信於朝，死何益也』！可法趣矢射之', u:'https://zh.wikisource.org/wiki/小腆紀年/卷10', n:'史可法不许出战，并拒绝多铎遣降将李遇春招降。' },
    { p:[2, 3], b:'史可法四月二十一日遗书', q:'北兵於十八日圍揚城，至今尚未攻打，然人心已去，收拾不來', u:'https://zh.wikisource.org/wiki/史可法遺書', n:'围城始于四月十八日，文中引语出于此书。' },
    { p:3, b:'应廷吉《青磷屑》', q:'甘肃镇李栖凤、监军道高岐凤帅所部兵四千人至……遂于二鼓拔营而出', u:'https://zh.wikisource.org/wiki/青磷屑', n:'李、高二人二十一日入援，二十二日夜离去。《明史》记在二十一日出降，本图取应廷吉的亲历记载。' },
    { p:4, b:'应廷吉《青磷屑》', q:'二十四日，北兵试炮，飞至郡堂，弹重十斤四两；满城惶怖……炮落雉堞二堵', u:'https://zh.wikisource.org/wiki/青磷屑', n:'试炮的日期、弹重与落点。' },
    { p:5, b:'《明史》卷二百七十四《史可法传》', q:'舊城西門險要，可法自守之……大清兵薄城下，砲擊城西北隅，城遂破', u:'https://zh.wikisource.org/wiki/明史/卷274', n:'史可法的防地与破城处。' },
    { p:[5, 6], b:'徐鼒《小腆纪年》卷十', q:'分守北門，发炮伤北兵甚眾。城破，率所部四百人巷戰，格殺數百人', u:'https://zh.wikisource.org/wiki/小腆紀年/卷10', n:'刘肇基守北门及巷战阵亡。' },
    { p:6, b:'《明史》卷二百七十四《史可法传》', q:'可法自刎不殊，一參將擁可法出小東門，遂被執。可法大呼曰：「我史督師也。」遂殺之', u:'https://zh.wikisource.org/wiki/明史/卷274', n:'史可法被俘遇害。《小腆纪年》另记多铎在新城楼上劝降，史可法不从。' },
    { p:6, b:'王秀楚《扬州十日记》', q:'中擁一人則督鎮也。蓋奔東城，外兵逼城，不能出……天漸暮，大兵殺人聲已徹門外', u:'https://zh.wikisource.org/wiki/揚州十日記', n:'作者身在城中，亲见史可法出奔与当日傍晚的屠杀。' },
  ],
  'b:lidingguo': [
    { p:1, b:'王夫之《永历实录》卷十四《李定国列传》', q:'王允成開門納兵入。有德自焚死', u:'https://zh.wikisource.org/wiki/永曆實錄', n:'攻克桂林。王夫之是衡阳人，当时在湖南，记衡州一战最详。' },
    { p:1, b:'王夫之《永历实录》卷十四《李定国列传》', q:'進忠、雙鯉退伏白杲市，須敵過衡山，乃繞出敵後反躡之……密令雙鯉徑退寶慶', u:'https://zh.wikisource.org/wiki/永曆實錄', n:'李定国原定的夹击办法，以及孙可望暗中调走冯双礼，马进忠随之西去。' },
    { p:1, b:'徐鼒《小腆纪年》卷十八', q:'十一月辛巳（十三日），明李定國復取衡州……丁亥（十九日），我大清兵至湘潭，明馬進忠赴寶慶', u:'https://zh.wikisource.org/wiki/小腆紀年/卷18', n:'收复衡州与清军抵湘潭的日期。' },
    { p:2, b:'《钦定宗室王公功绩表传》卷七《敬谨庄亲王尼堪传》', q:'是夜兼程趨衡州詰旦大兵方列陣定國兵四萬餘猝至', u:'https://zh.wikisource.org/wiki/欽定宗室王公功績表傳_(四庫全書本)/卷07', n:'清军清晨到达，李定国兵四万余迎战。' },
    { p:[2, 4], b:'徐鼒《小腆纪年》卷十八', q:'辛卯（二十三日），我大清兵復取衡州……王師遇李定國於衡州城下，大戰竟日', u:'https://zh.wikisource.org/wiki/小腆紀年/卷18', n:'交战日期。《永历实录》记自己丑日暮战至庚寅晨，即二十一、二十二日，本图取二十三日。' },
    { p:[3, 4], b:'《清史稿》卷二百十六《尼堪传》', q:'逐北二十餘里，獲象四、馬八百有奇。敵設伏林內，中途伏發，師欲退', u:'https://zh.wikisource.org/wiki/清史稿/卷216', n:'追击的里数、所获与林中伏兵。' },
    { p:4, b:'《清史稿》卷二百十六《尼堪传》', q:'尼堪督諸將縱橫衝擊，陷淖中，矢盡，拔刀戰，力竭，歿於陣', u:'https://zh.wikisource.org/wiki/清史稿/卷216', n:'尼堪战死的经过，本图取此说。' },
    { p:4, b:'王夫之《永历实录》卷十四《李定国列传》', q:'率鐵騎二十餘，登蒸水旁小山，覘定國軍……伏兵從山後竹條中出，揮刃擊之', u:'https://zh.wikisource.org/wiki/永曆實錄', n:'另一说：尼堪登蒸水旁小山窥探明军，被山后伏兵砍杀。同书卷一记战地为黄沙湾。' },
    { p:5, b:'王夫之《永历实录》卷十四《李定国列传》', q:'定國方待進忠、雙鯉，不至……言二將已走湘鄉，定國大驚，遂收兵走邵陽，敵亦不敢追', u:'https://zh.wikisource.org/wiki/永曆實錄', n:'李定国收兵的缘由与去向，邵阳即宝庆府治。' },
    { p:5, b:'徐鼒《小腆纪年》卷十八', q:'章皇帝以贝勒屯齊代领其軍……定國桂林、衡州之敗，兩蹶名王，天下震动', u:'https://zh.wikisource.org/wiki/小腆紀年/卷18', n:'屯齐接统清军；后半为该书所引黄宗羲的评语。' },
  ],
  'b:yunnan': [
    { p:1, b:'邓凯《求野录》', q:'遂渡潞江……諸將他趨者皆會，勝兵萬人，因設三伏以待之', u:'https://zh.wikisource.org/wiki/求野錄', n:'李定国收拢的兵力。潞江即怒江。' },
    { p:1, b:'徐鼒《小腆纪年》卷十九', q:'過江二十里有磨盤山，鳥道窔箐，屈曲僅通一騎……泰安伯竇民望爲初伏、廣昌侯高文貴爲二伏、總兵王璽爲三伏，每伏兵二千', u:'https://zh.wikisource.org/wiki/小腆紀年/卷19', n:'三伏的主将、兵力与位置。窦民望亦作名望；王玺，《求野录》作王国。' },
    { p:1, b:'《嘉庆重修一统志》腾越厅山川', q:'一名磨盤山又名崑崙岡……東臨潞江西臨龍川江', u:'https://zh.wikisource.org/wiki/嘉慶重修一統志_(四部叢刊本)/卷四百九十三至四百九十八', n:'磨盘山即高黎贡山，在怒江以西、腾越以东。' },
    { p:[1, 4], b:'徐鼒《小腆纪年》卷十九', q:'辛巳（二十日），明李定國兵渡潞江，大理寺卿盧桂生叛降於我大清。明日，戰於永昌之磨盤山', u:'https://zh.wikisource.org/wiki/小腆紀年/卷19', n:'渡江与交战的日期，月份为明历闰正月。' },
    { p:2, b:'徐鼒《小腆纪年》卷十九', q:'無一夫守拒。謂定國遠竄，不復慮，隊伍散亂上山者已萬有二千人', u:'https://zh.wikisource.org/wiki/小腆紀年/卷19', n:'清军轻进入山。' },
    { p:3, b:'徐鼒《小腆纪年》卷十九', q:'忽明大理寺卿盧桂生來降，洩其計……時前驅已入二伏，急傳令舍騎而步；以礟發其伏', u:'https://zh.wikisource.org/wiki/小腆紀年/卷19', n:'卢桂生告密，清军下马搜伏。其官职，《行在阳秋》作光禄寺少卿。' },
    { p:4, b:'徐鼒《小腆纪年》卷十九', q:'民望不得已，舉礟出戰，三伏亦發礟趨下救之；自卯迄午，短兵相接，僵屍如堵牆', u:'https://zh.wikisource.org/wiki/小腆紀年/卷19', n:'伏兵提前出战。同条又记窦民望、王玺战死。' },
    { p:4, b:'《钦定盛京通志》卷八十五《沙哩布传》', q:'定國踞磨盤山拒戰沙哩布前驅遇伏力戰殁于陣', u:'https://zh.wikisource.org/wiki/欽定盛京通志_(四庫全書本)/卷085', n:'清军都统沙里布阵亡。' },
    { p:5, b:'邓凯《求野录》', q:'將士失望，半夜散去。定國當日坐山顛上，聞信炮失序，大驚曰：「兵敗矣！」遂先走', u:'https://zh.wikisource.org/wiki/求野錄', n:'李定国先行西撤，余部入夜散去。' },
    { p:5, b:'徐鼒《小腆纪年》卷十九', q:'喪精卒數千……王師亦懲是役之罹不測，不復窮追矣', u:'https://zh.wikisource.org/wiki/小腆紀年/卷19', n:'清军的损失与停止追击。' },
  ],
  'b:changjiang': [
    { p:1, b:'杨英《先王实录》', q:'時水師進斷滾江龍，揚帆兩岸對擊……遂克瓜州……初七日，藩駕至觀音門', u:'https://zh.wikisource.org/wiki/先王實錄', n:'杨英是郑军户官，随军北伐，逐日记事。' },
    { p:2, b:'杨英《先王实录》', q:'官兵就鳳儀門登岸，下營獅子山一帶', u:'https://zh.wikisource.org/wiki/先王實錄', n:'七月初十日登岸的命令。凤仪门即仪凤门。' },
    { p:2, b:'杨英《先王实录》', q:'前鋒鎮、中衝鎮札獅子山堵禦鳳儀門……後面第二大橋頭山上屯札……右提督、宣毅後吳豪札漢西門教場', u:'https://zh.wikisource.org/wiki/先王實錄', n:'七月十二日各部的扎营处。前锋镇为余新，中提督为甘辉，右提督为马信。' },
    { p:2, b:'《清史稿》卷二百四十三《喀喀木传》', q:'成功兵大至，連營八十有三，舟蔽江', u:'https://zh.wikisource.org/wiki/清史稿/卷243', n:'郑军营数。' },
    { p:3, b:'徐鼒《小腆纪年》卷十九', q:'我朝有例，守城過三十日，罪不及妻孥；乞寬三十日之限', u:'https://zh.wikisource.org/wiki/小腆紀年/卷19', n:'清方的缓兵之计。' },
    { p:3, b:'吴伟业《梁宫保壮猷纪》', q:'十五日遲旦過句容……是夕漏下三十刻，抵江寧……制府命開正陽門以進師', u:'https://zh.wikisource.org/wiki/梁宮保壯猷紀', n:'梁化凤入城的日期与城门。' },
    { p:4, b:'彭孙贻《靖海志》卷三', q:'中央神策门，自明初塞之，近三百年，凿之出兵', u:'https://zh.wikisource.org/wiki/靖海志', n:'清军凿通神策门。《清史稿·梁化凤传》记他先率五百骑夜出此门。' },
    { p:4, b:'《清史稿》卷二百四十三《喀喀木传》', q:'化鳳出儀鳳門，效忠出鍾阜門，夾擊，破成功兵，獲其將餘新等', u:'https://zh.wikisource.org/wiki/清史稿/卷243', n:'两路出城的主将与城门。' },
    { p:4, b:'吴伟业《梁宫保壮猷纪》', q:'遂以二十三日獨將所屬三千人……則裨將常春等身先壯士以登民屋，用強弓注矢下射', u:'https://zh.wikisource.org/wiki/梁宮保壯猷紀', n:'登屋放箭的是梁化凤的部将常春等人。两日接战的日期从本篇，作二十三、二十四日。《先王实录》作二十二、二十三日。' },
    { p:5, b:'吴伟业《梁宫保壮猷纪》', q:'以五鼓開神策門……循山後抄出……走而束苣以燒其船', u:'https://zh.wikisource.org/wiki/梁宮保壯猷紀', n:'清军攻白土山，抄出山后，并分兵焚船。' },
    { p:5, b:'阮旻锡《海上见闻录》卷一', q:'張英陣亡，甘輝被捉。林勝、陳魁在山下戰敗，全軍俱歿……大罵不屈，遂被殺', u:'https://zh.wikisource.org/wiki/海上見聞錄/卷1', n:'郑军诸将阵亡与甘辉被俘遇害。' },
    { p:6, b:'杨英《先王实录》', q:'二十八日，派程班師駕出長江……藩見城堅難攻，傳令班回……初七日，藩駕回至思明州', u:'https://zh.wikisource.org/wiki/先王實錄', n:'撤军、攻崇明不克与九月初七日回到厦门。' },
  ],
});

;
/* 出处：热兰遮城、澎湖、四日海战、原城四场 */
SOURCE({
  'b:taiwan': [
    { p:1, b:"《海上见闻录》卷二", q:"四月初一日天明，賜姓至台灣外沙線，各船絡繹俱至鹿耳門線外。此港甚淺，沙壇重迭，大船從無出入，故夷人不甚防備。是日水漲丈餘，賜姓下小船，由鹿耳門登岸", u:"https://zh.wikisource.org/wiki/海上見聞錄/卷2", n:"进鹿耳门的日期、港道淤浅、荷军不设防和当日涨潮，都据此书。荷兰方面记郑军登岸为公历4月30日。" },
    { p:1, b:"坎贝尔《荷据下的福尔摩沙》（William Campbell, Formosa under the Dutch, 1903）所收《被忽视的福尔摩沙》", q:"suddenly sailed between the little North islands through the Lakjemuyse Canal, which is situated about one mile from Castle Zeelandia", u:"https://archive.org/stream/cu31924023514403/cu31924023514403_djvu.txt", n:"荷兰方面记郑军船队由鹿耳门水道进入台江，再在赤嵌一带登岸。" },
    { b:"坎贝尔《荷据下的福尔摩沙》（William Campbell, Formosa under the Dutch, 1903）地理篇", q:"Eastward from this lies the town of Tayouan, which was built and so named by the Hollanders", u:"https://archive.org/stream/cu31924023514403/cu31924023514403_djvu.txt", n:"大员市镇在热兰遮城和乌特勒支碉堡以东。同段又说，热兰遮城筑在沙洲北部的沙丘上，另一边隔水是北线尾。" },
    { p:2, b:"《海上见闻录》卷二", q:"初三日，陳澤扎營北線尾。守台灣城夷長揆一見官兵來齊，遣頭目拔鬼仔率鳥銃兵數百前來衝擊。陳澤迎戰，一鼓殲之，拔鬼仔戰死，餘夷退走", u:"https://zh.wikisource.org/wiki/海上見聞錄/卷2", n:"北线尾一战的日期和两军主将。拔鬼仔即贝德尔。" },
    { p:2, b:"坎贝尔《荷据下的福尔摩沙》（William Campbell, Formosa under the Dutch, 1903）所收《被忽视的福尔摩沙》", q:"five or six of the bravest junks attacked the Hector from all sides", u:"https://archive.org/stream/cu31924023514403/cu31924023514403_djvu.txt", n:"五六艘郑军战船围攻“赫克托”号，该舰火药爆炸沉没。同书又记贝德尔带二百四十人出战，他本人和一百一十八名士兵阵亡。" },
    { p:3, b:"《海上见闻录》卷二", q:"初四日，赤嵌城夷長貓雞實叮以城孤救之，賜姓遣楊朝棟招諭之，遂率夷人三百餘民出降", u:"https://zh.wikisource.org/wiki/海上見聞錄/卷2", n:"普罗民遮城出降的日期和人数取此说。此书把守将之名写作猫鸡实叮，各书写法不同。" },
    { p:3, b:"坎贝尔《荷据下的福尔摩沙》（William Campbell, Formosa under the Dutch, 1903）所收《被忽视的福尔摩沙》", q:"the refugees there were in want of water, as the well of the Fort had either collapsed, or been closed up by the enemy", u:"https://archive.org/stream/cu31924023514403/cu31924023514403_djvu.txt", n:"普罗民遮城缺水的情形，出自守城人员向热兰遮城的报告。" },
    { p:4, b:"坎贝尔《荷据下的福尔摩沙》（William Campbell, Formosa under the Dutch, 1903）所收大员议事录，1661年9月15日", q:"were ordered to sail towards the enemy's junks and, if possible, capture, burn and destroy them", u:"https://archive.org/stream/cu31924023514403/cu31924023514403_djvu.txt", n:"援军出战在大员市镇以北、以东的台江水面。9月16日即八月二十三日，荷军有两艘大船毁失，三艘小艇被夺。" },
    { p:4, b:"《海上见闻录》卷二", q:"八月，紅夷率甲板船來犯。賜姓令陳澤同戎旗左右協水師擊敗之，獲甲板船二隻、小艇三隻", u:"https://zh.wikisource.org/wiki/海上見聞錄/卷2", n:"台江海战郑军取胜。此书又记援军七月到达，围城期间郑军分汛屯垦。" },
    { p:5, b:"坎贝尔《荷据下的福尔摩沙》（William Campbell, Formosa under the Dutch, 1903）所收《被忽视的福尔摩沙》", q:"erecting three batteries, one at the south side and the other two at the east side of Ronduyt Uytrecht", u:"https://archive.org/stream/cu31924023514403/cu31924023514403_djvu.txt", n:"三座炮台的方位，南面一座，东面两座，共架炮二十八门。1662年1月25日轰毁碉堡，即十二月初六日。" },
    { p:6, b:"《海上见闻录》卷二", q:"十二月，守台灣城夷長揆一等乞以城歸賜姓，而搬其輜重貨物下船，率餘夷五百餘人駕甲板船遠去", u:"https://zh.wikisource.org/wiki/海上見聞錄/卷2", n:"荷兰人出城离台和余下的人数。" },
    { p:6, b:"坎贝尔《荷据下的福尔摩沙》（William Campbell, Formosa under the Dutch, 1903）所收荷兰对台贸易史", q:"on i February 1662 the fortress was surrendered to him by Mr. Coyett and the Council", u:"https://archive.org/stream/cu31924023514403/cu31924023514403_djvu.txt", n:"献城条约订于1662年2月1日，即十二月十三日。原书扫描文字把“1”误作“i”，照录。" },
  ],
  'b:penghu': [
    { p:1, b:"施琅《靖海纪事》上卷《飞报大捷疏》", q:"於六月十四日辰時，由銅山開駕進發。十五日申時到貓嶼花嶼……時值天晚，將船隻灣泊八罩水垵澳", u:"https://zh.wikisource.org/wiki/靖海紀事/上卷", n:"出师和到澎湖的时日、停泊的地方，出自施琅本人的奏报。" },
    { p:1, b:"江日昇《台湾外纪》卷二十七", q:"炮臺處處謹守，彼何處灣泊？當此六月時候，一旦風起，則彼何所容身", u:"https://zh.wikisource.org/wiki/臺灣外紀/卷27", n:"邱辉请求趁清军刚到、停泊未定时出击，刘国轩没有答应，只等清军遇风自溃。" },
    { b:"施琅《靖海纪事》上卷《飞报大捷疏》", q:"將娘媽宮嶼頭上下添築炮城二座，風櫃尾炮城一座，四角山炮城一座，雞籠山炮城一座，東西時內一列炮台四座", u:"https://zh.wikisource.org/wiki/靖海紀事/上卷", n:"郑军的炮台分布。同疏又记两军兵力和船数，郑军二万余众、大小船二百余号。" },
    { b:"胡建伟《澎湖纪略》卷二", q:"西南：四角仔嶼（嶼乃大山嶼水口，形家以爲印浮水面，宜筑文塔于其上云。凡來往媽宫船隻，俱從此進出。距廳治水程十里）、雞籠嶼（距廳治水程一十五里）", u:"https://zh.wikisource.org/wiki/澎湖紀略/卷之二", n:"四角屿、鸡笼屿在娘妈宫西南，正当港口。同篇又记虎井、桶盘在南，牛心湾与西屿在西，吼门在西北，本图各岛方位据此。" },
    { p:2, b:"施琅《靖海纪事》上卷《飞报大捷疏》", q:"時值南潮正發，前鋒數船被流逼近炮城。賊艘複合，齊出包圍。臣恐數船侵入難出，自將坐駕船直衝入賊䑸殺退", u:"https://zh.wikisource.org/wiki/靖海紀事/上卷", n:"前锋被潮水带入重围，施琅入救，右眼被铳所伤，傍晚退泊西屿头外洋。" },
    { p:3, b:"施琅《靖海纪事》上卷《飞报大捷疏》", q:"十八日，進取虎井、桶盤嶼。十九日，臣坐小趕繒船往澎湖內外塹、時內，細觀形勢。二十、二十一兩日，故用老弱驕兵之計", u:"https://zh.wikisource.org/wiki/靖海紀事/上卷", n:"再战以前各日的行动。《台湾外纪》把察看地形记在十八、十九两日，此处取施琅奏报。" },
    { p:4, b:"施琅《靖海纪事》上卷《飞报大捷疏》", q:"從東畔嵵內直入雞籠嶼、四角山為奇兵夾攻……從西畔㟻內直入牛心灣，作疑兵牽制。將大鳥船五十六隻居中，分為八股", u:"https://zh.wikisource.org/wiki/靖海紀事/上卷", n:"三路分兵的船数、路线和用意。东路是夹攻的奇兵，西路是牵制的疑兵。" },
    { p:5, b:"《海上见闻录》卷二", q:"巳刻，南風大發，波濤洶湧，諸船揚帆而進。風利舟快，瞬息飛騰，據其上流，乘勢奮擊", u:"https://zh.wikisource.org/wiki/海上見聞錄/卷2", n:"近午南风大起，清军转居上风。此书把决战写作二十三日，与施琅奏报的二十二日差一天，日期取奏报。" },
    { p:5, b:"江日昇《台湾外纪》卷二十八", q:"正逢劉國軒坐風之上，督邱煇、陳起明、江勝……等船，環圍攻擊", u:"https://zh.wikisource.org/wiki/臺灣外紀/卷28", n:"开战时郑军占上风，围攻林贤的战船。下文又记清军用五船合围一船。" },
    { p:6, b:"施琅《靖海纪事》上卷《飞报大捷疏》", q:"自辰至申，我師奮不顧身，抵死戮力擊殺……焚殺、自焚、跳水溺死賊伙約計一萬二千有奇", u:"https://zh.wikisource.org/wiki/靖海紀事/上卷", n:"交战的时辰与郑军死亡人数。沉毁一百五十九艘是把疏中焚毁、击沉、自焚各数相加所得。" },
    { p:6, b:"施琅《靖海纪事》上卷《飞报大捷疏》", q:"脫出，北向吼門遁走。訊知劉國軒乘小快船，亦從吼門而逃。時值黃昏，難以迫殺", u:"https://zh.wikisource.org/wiki/靖海紀事/上卷", n:"刘国轩由吼门走脱。疏中所列脱出的大小船合计三十一艘，岛上投降的士兵为四千八百五十三名。" },
  ],
  'b:fourdays': [
    { p:1, b:"佩皮斯《日记》（Diary of Samuel Pepys）1666年6月4日（英国旧历，下同）", q:"found the Dutch fleete at anchor on Friday half seas over, between Dunkirke and Ostend……They about ninety, and we less than sixty", u:"https://www.gutenberg.org/cache/epub/4165/pg4165.txt", n:"参战水手的口述，说明袭击停泊荷舰的地点和两军船数。旧历6月1日星期五即新历6月11日，本图一律用新历。" },
    { p:1, b:"克洛斯《皇家海军史》第二卷（W. Laird Clowes, The Royal Navy, vol. II, 1898）", q:"ran down upon Tromp, whose ships, cutting their cables, made sail on the same tack, and stood across towards the French coast", u:"https://archive.org/stream/royalnavyhistory02clowuoft/royalnavyhistory02clowuoft_djvu.txt", n:"蒙克先攻特龙普，荷舰砍断锚缆，两军驶向佛兰德海岸。" },
    { p:2, b:"克洛斯《皇家海军史》第二卷（W. Laird Clowes, The Royal Navy, vol. II, 1898）", q:"Badly disabled, the Swiftsure was boarded simultaneously from several quarters", u:"https://archive.org/stream/royalnavyhistory02clowuoft/royalnavyhistory02clowuoft_djvu.txt", n:"伯克利的敏捷号被围，登船俘获，伯克利中弹身亡。同书又记埃弗森当日阵亡。" },
    { p:3, b:"克洛斯《皇家海军史》第二卷（W. Laird Clowes, The Royal Navy, vol. II, 1898）", q:"English force was for a time concentrated upon Tromp, who, by his own act, was separated from his friends, and who suffered severely", u:"https://archive.org/stream/royalnavyhistory02clowuoft/royalnavyhistory02clowuoft_djvu.txt", n:"次日特龙普脱离本队被围攻，德鲁伊特回头救援。" },
    { p:[3, 4], b:"Frank L. Fox, The Four Days’ Battle of 1666（据英文维基百科 Four Days’ Battle 条转引）", u:"https://en.wikipedia.org/wiki/Four_Days'_Battle", n:"次日英军约四十八艘，特龙普被隔在下风。傍晚追往奥斯坦德的十二艘荷舰归队，蒙克以十五艘大舰横列断后。" },
    { p:5, b:"佩皮斯《日记》（Diary of Samuel Pepys）1666年6月7日", q:"The Prince upon the Galloper, where both the Royall Charles and Royall Katharine had come twice aground, but got off", u:"https://www.gutenberg.org/cache/epub/4165/pg4165.txt", n:"皇家亲王号搁浅在加洛珀沙洲，另两艘搁浅后脱身。" },
    { p:5, b:"克洛斯《皇家海军史》第二卷（W. Laird Clowes, The Royal Navy, vol. II, 1898）", q:"received the surrender, and was very desirous of carrying the prize to Holland, but, at De Ruijter's orders, she was burnt", u:"https://archive.org/stream/royalnavyhistory02clowuoft/royalnavyhistory02clowuoft_djvu.txt", n:"特龙普受降，想把船带回，德鲁伊特下令烧毁。" },
    { p:5, b:"佩皮斯《日记》（Diary of Samuel Pepys）1666年6月4日", q:"by and by spied the Prince's fleete coming, upon which De Ruyter called a little council (being in chase at this time of us)", u:"https://www.gutenberg.org/cache/epub/4165/pg4165.txt", n:"英军西退途中望见鲁珀特亲王的舰队，两军随后会合。" },
    { p:[6, 7], b:"Frank L. Fox, The Four Days’ Battle of 1666（据英文维基百科 Four Days’ Battle 条转引）", u:"https://en.wikipedia.org/wiki/Four_Days'_Battle", n:"第四日会合后的英军有五十二艘。鲁珀特突破荷军前队，特龙普冲乱特德曼一队，午后德鲁伊特升红旗反攻。双方损失也据此条，英军约二十艘，荷军四艘。" },
    { p:6, b:"克洛斯《皇家海军史》第二卷（W. Laird Clowes, The Royal Navy, vol. II, 1898）", q:"On the morning of June 4th, the wind blew once more from the south-west, and was very fresh", u:"https://archive.org/stream/royalnavyhistory02clowuoft/royalnavyhistory02clowuoft_djvu.txt", n:"第四日即新历6月14日的风向。此书所记双方损失与上一条不同，荷军作六七艘。" },
  ],
  'b:hara': [
    { b:"默多克《日本史》第二卷（James Murdoch, A History of Japan, 1542—1651, 1903）", q:"on three sides it faced the open sea, which here broke against perpendicular cliffs……landward, in front of the plateau, was a large swamp", u:"https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt", n:"原城三面临海，崖壁陡立，向陆的一面是低湿地。" },
    { p:1, b:"默多克《日本史》第二卷（James Murdoch, A History of Japan, 1542—1651, 1903）", q:"resolved to withdraw all his men from the island and to unite them in the defence of the ruined and deserted castle of Hara", u:"https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt", n:"天草的一揆军渡海，与岛原的会合，入守废城。益田即天草四郎。" },
    { p:[1, 2], b:"神田千里《岛原之乱》、服部英雄诸文（据日文维基百科“島原の乱”条转引）", u:"https://ja.wikipedia.org/wiki/島原の乱", n:"守城约三万七千人，十二月十日、二十日两次攻城。诸藩兵力与各将姓名也据此条。" },
    { p:3, b:"默多克《日本史》第二卷（James Murdoch, A History of Japan, 1542—1651, 1903）", q:"Itakura himself was shot dead when trying to rally the assailants", u:"https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt", n:"日本旧历元旦即1638年2月14日总攻，板仓重昌中弹身亡。攻方伤亡此书作五千人左右，本图取四千人之说。" },
    { p:4, b:"库克巴克尔书信，载 A. J. C. Geerts, “The Arima Rebellion and the Conduct of Koeckebacker”，《日本亚洲学会会刊》第十一卷（1883）", q:"on the 12th March, when we were busily engaged……at our battery, we received……information that we could depart with our ship for Hirado", u:"https://archive.org/stream/in.ernet.dli.2015.70897/2015.70897.Transactions-The-Asiatic-Society-Of-Japan-Vol11-1882-83_djvu.txt", n:"商馆长本人记述，3月12日正在炮位上时接到通知，可以开船回平户。" },
    { p:4, b:"库克巴克尔书信，载 A. J. C. Geerts, “The Arima Rebellion and the Conduct of Koeckebacker”，《日本亚洲学会会刊》第十一卷（1883）", q:"we saw clearly that we could not do anything important with our guns, as the houses are merely made of straw and matting", u:"https://archive.org/stream/in.ernet.dli.2015.70897/2015.70897.Transactions-The-Asiatic-Society-Of-Japan-Vol11-1882-83_djvu.txt", n:"荷兰人自认炮击收效很小。整理者统计，自2月24日至3月12日共发炮四百二十六发。" },
    { p:5, b:"默多克《日本史》第二卷（James Murdoch, A History of Japan, 1542—1651, 1903）", q:"a sortie of 3,000 men was arranged for the night of April 4th-5th, 1638", u:"https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt", n:"夜袭锅岛、黑田、寺泽三营的日期和人数。" },
    { p:6, b:"默多克《日本史》第二卷（James Murdoch, A History of Japan, 1542—1651, 1903）", q:"Hosokawa's troops, who were stationed next to the sea, also made a sudden dash", u:"https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt", n:"锅岛军先攻，细川军随后由临海一侧攻入。此书把总攻的月份误印作二月，日期据日文维基所引诸书，为4月11日。" },
    { p:[6, 7], b:"《原城发掘》等（据日文维基百科“原城”条转引）", u:"https://ja.wikipedia.org/wiki/原城", n:"总攻在宽永十五年二月二十七至二十八日，即公历4月11日至12日，城破后守者几乎全部被杀。战后幕府拆毁石垣。" },
    { p:7, b:"《岛原记》（据日文维基百科“島原の乱”条转引）", u:"https://ja.wikipedia.org/wiki/島原の乱", n:"幕府军死一千一百三十人，伤六千九百六十人，合计八千余人。别书所记更多。" },
  ],
});

;
/* 出处：白山、布赖滕费尔德、吕岑三战。欧洲各战按公历书写；瑞典、英国人的原书用旧历，早十日 */
SOURCE({
  'b:baishan': [
    { p:1, b:'安哈尔特侯爵克里斯蒂安战报（Bericht Fürst Christians zu Anhalt，1621年1月1日），收入 Anton Gindely 编 Die Berichte über die Schlacht auf dem Weissen Berge bei Prag（1877）第34件', q:'nous arrivasmes a la Montagne blanche (qu\'on appelle) devant la ville de Prague……le parc à la main droicte, le panchant à la gauche', u:'https://archive.org/stream/dieberichteber00gind/dieberichteber00gind_djvu.txt', n:'波希米亚军统帅自述：半夜一时到达白山，右手是星宫园林，左手是坡，敌军只能从正面进攻。图上的阵地与左右两翼照此安排。' },
    { p:1, b:'马克西米利安·冯·列支敦士登致其弟书（1620年11月9日），收入 Gindely 编 Die Berichte（1877）第1件', q:'das Geschütz zur Rechten und Linken in zween aufgeworffenen Redutti', u:'https://archive.org/stream/dieberichteber00gind/dieberichteber00gind_djvu.txt', n:'皇帝军代行指挥的将领战后次日所写：对方正在筑垒，把火炮架在左右两座土堡里。' },
    { p:2, b:'《布拉格白山大战前后简报》（Kurzer Bericht meines Behalts，波希米亚军中佚名者），收入 Gindely 编 Die Berichte（1877）第44件', q:'sich des Feindes im wenigsten nicht vorsehen. Da ist er gegen Morgen mit Polen und Franzosen', u:'https://archive.org/stream/dieberichteber00gind/dieberichteber00gind_djvu.txt', n:'匈牙利骑兵在白山附近的村中歇宿，毫无防备，天将亮时遭波兰骑兵与瓦隆骑兵（原文作法国人）袭击。' },
    { p:2, b:'Jaroslav Čechura, Zimní král（2004），第287—291页（据捷克文维基百科 Bitva na Bílé hoře 条转引）', u:'https://cs.wikipedia.org/wiki/Bitva_na_Bílé_hoře', n:'夜袭者为戈谢上校所部瓦隆骑兵等八百至一千人，营地在鲁济涅，夺马至少一千匹。' },
    { p:3, b:'《布拉格攻取记》（Relation von Einnehmung der Stadt Prag，1620年11月14日，呈皇帝），收入 Gindely 编 Die Berichte（1877）第43件', q:'den andern Berg gegen dem Weißen Berge über mit Gewalt baldt eingenommen', u:'https://archive.org/stream/dieberichteber00gind/dieberichteber00gind_djvu.txt', n:'蒂利率前队先到，占住白山对面的高地，等候落在后面的皇帝军，然后商议是否开战。' },
    { p:[4,5], b:'马克西米利安·冯·列支敦士登致其弟书（1620年11月9日），收入 Gindely 编 Die Berichte（1877）第1件', q:'Unsern Angriff hat der Feindt so tapfer empfangen, daß er unser Reiterei zurückgetrieben……der Preyner gefangen worden', u:'https://archive.org/stream/dieberichteber00gind/dieberichteber00gind_djvu.txt', n:'皇帝军骑兵首次进攻被击退，团长布罗伊纳（原文作 Preyner）被俘。' },
    { p:4, b:'安哈尔特侯爵克里斯蒂安战报（1621年1月1日），Gindely 编 Die Berichte（1877）第34件', q:'estans encore bien à trois ou 400 pas de l\'Infanterie du Comte de la Tour, les nôtres tirèrent sans ordre ni valeur', u:'https://archive.org/stream/dieberichteber00gind/dieberichteber00gind_djvu.txt', n:'敌军离图尔恩的步兵还有三四百步，左翼步兵便胡乱放铳，随即逃跑。' },
    { p:5, b:'安哈尔特侯爵克里斯蒂安战报（1621年1月1日），Gindely 编 Die Berichte（1877）第34件', q:'Mon Fils alla à la charge avec sa Cavallerie, se mêla et repoussa l\'Ennemy jusques au lieu ou il avoit son canon', u:'https://archive.org/stream/dieberichteber00gind/dieberichteber00gind_djvu.txt', n:'其子率骑兵把对方赶回炮位，后来受伤被俘。同一战报说匈牙利骑兵始终没有参战，图上让他们留在后方，随后溃退。' },
    { p:6, b:'安哈尔特侯爵克里斯蒂安战报（1621年1月1日），Gindely 编 Die Berichte（1877）第34件', q:'Le Regiment de Moravie, commandé par le Comte Schlick……firent bravement et se tiendront jusques au dernier effort', u:'https://archive.org/stream/dieberichteber00gind/dieberichteber00gind_djvu.txt', n:'施利克伯爵的摩拉维亚团坚持到最后。' },
    { p:6, b:'《布拉格攻取记》（Relation von Einnehmung der Stadt Prag，1620年11月14日，呈皇帝），收入 Gindely 编 Die Berichte（1877）第43件', q:'in Stern Thiergartten, dahin sie sich retirirt gehabt, befunden worden……auf unsere Seite ergeben', u:'https://archive.org/stream/dieberichteber00gind/dieberichteber00gind_djvu.txt', n:'战后在星宫园林中找到十六队步兵，这些人随即谈判投降。安哈尔特战报的附记说，约一千八百人被围在园中，没有参加主战。' },
    { p:7, b:'安哈尔特侯爵克里斯蒂安战报（1621年1月1日），Gindely 编 Die Berichte（1877）第34件', q:'j\'allois jusqu\'à la nouvelle porte, ou je trouvois V. M. à la sortie des gens de pied', u:'https://archive.org/stream/dieberichteber00gind/dieberichteber00gind_djvu.txt', n:'安哈尔特退到城门，在那里遇见国王。国王次日上午离开布拉格，前往布雷斯劳，见同书第44件。' },
    { b:'Peter H. Wilson, Europe’s Tragedy: A History of the Thirty Years War（2009），第304、306页（据英文维基百科 Battle of White Mountain 条转引）', u:'https://en.wikipedia.org/wiki/Battle_of_White_Mountain', n:'皇帝军与同盟军约两万三千人，炮十二门；波希米亚军约两万一千人，炮十门。安哈尔特战报所附名册中，本方骑兵一万（含匈牙利骑兵五千）、步兵一万一千，与此相合。' },
  ],
  'b:breitenfeld': [
    { p:1, b:'福布斯少校家书（A letter sent from Sarjeant Major Forbes，1631年9月）', q:'The Kings Armie marched on the right hand of the Battle, and the Dukes on the left', u:'https://raw.githubusercontent.com/textcreationpartnership/A01023/master/A01023.xml', n:'参战者战后三日写给父亲的信。原文头衔 Sergeant Major 在当时即少校。瑞典军在右，萨克森军在左。两军面朝南，所以图上瑞典军在西，萨克森军在东。所据为早期英文书籍全文转录本。' },
    { p:1, b:'席勒《三十年战争史》，A. J. W. Morrison 英译', q:'having to pass the Lober near Podelwitz, in Tilly’s front', u:'https://www.gutenberg.org/cache/epub/6775/pg6775-images.html', n:'两军在波德尔维茨附近渡过洛伯溪，再列阵。书中又说霍恩领左翼，国王领右翼，正对帕彭海姆。' },
    { p:1, b:'Luca Cristini, La battaglia di Breitenfeld (1631)（2017），第100页（据英文维基百科 Battle of Breitenfeld (1631) 条转引）', u:'https://en.wikipedia.org/wiki/Battle_of_Breitenfeld_(1631)', n:'瑞典军两万二千八百，萨克森军一万七千余，火炮六十六门；蒂利部三万一千余，火炮二十七门。当时人所报人数差异很大。' },
    { p:2, b:'罗伯特·门罗《远征记》（Monro His Expedition，1637）', q:'which thundering continued alike on both sides for two houres and an halfe……stood firme like a wall', u:'https://raw.githubusercontent.com/textcreationpartnership/A07628/master/A07628.xml', n:'作者是瑞典军中的苏格兰军官，记正午起双方炮击两个半小时。席勒作两小时，本图取约两小时。' },
    { p:3, b:'罗伯特·门罗《远征记》（1637）', q:'at a neere distance our Musketiers meeting them with a Salve……and then charged through them with swords', u:'https://raw.githubusercontent.com/textcreationpartnership/A07628/master/A07628.xml', n:'骑兵队之间夹有火枪手，先齐射，骑兵再放手铳、持剑反冲。' },
    { p:3, b:'席勒《三十年战争史》，A. J. W. Morrison 英译', q:'Seven times did Pappenheim renew the attack, and seven times was he repulsed', u:'https://www.gutenberg.org/cache/epub/6775/pg6775-images.html', n:'帕彭海姆七次冲击瑞典军右翼，七次被击退。' },
    { p:4, b:'席勒《三十年战争史》，A. J. W. Morrison 英译', q:'he filed off towards the right, and fell upon the Saxons……The Elector himself retired to Eilenburg', u:'https://www.gutenberg.org/cache/epub/6775/pg6775-images.html', n:'蒂利向右斜进，击溃萨克森军，选帝侯退往艾伦堡。' },
    { p:5, b:'罗伯特·门罗《远征记》（1637）', q:'gave direction to Colonell Hepburne, to cause the Briggads on his right and left wing to wheele, and then to charge the enemy', u:'https://raw.githubusercontent.com/textcreationpartnership/A07628/master/A07628.xml', n:'国王亲自命赫本率第二线各旅转向迎敌，作者即在其中。' },
    { p:6, b:'席勒《三十年战争史》，A. J. W. Morrison 英译', q:'he attacked the heights on which the enemy’s artillery was planted……he turned upon the enemy the full fire of their own cannon', u:'https://www.gutenberg.org/cache/epub/6775/pg6775-images.html', n:'国王率右翼与中军左转，夺取高地上的火炮，转过来轰击方阵。' },
    { p:7, b:'席勒《三十年战争史》，A. J. W. Morrison 英译', q:'gained a small thicket……maintained their resistance till night, when their number was reduced to six hundred men', u:'https://www.gutenberg.org/cache/epub/6775/pg6775-images.html', n:'四个老团退到小树林，抵抗到入夜，只剩六百人。' },
    { p:7, b:'福布斯少校家书（1631年9月）', q:'Generall Tilly was shott and hurt three times', u:'https://raw.githubusercontent.com/textcreationpartnership/A01023/master/A01023.xml', n:'蒂利中弹三处。席勒记他逃往哈雷，火炮全部丢失。' },
    { p:7, b:'Peter H. Wilson, Europe’s Tragedy（2009），第475页；Carl Curths, Die Schlacht bei Breitenfeld（1814），第35页（据英文维基百科 Battle of Breitenfeld (1631) 条转引）', u:'https://en.wikipedia.org/wiki/Battle_of_Breitenfeld_(1631)', n:'蒂利部阵亡七八千人，被俘约六千人。' },
  ],
  'b:lutzen': [
    { p:1, b:'E. G. Geijer《瑞典史》（The History of the Swedes，J. H. Turner 英译，1845），第280页', q:'to deepen the ditches on both sides of the high-road from Leipsic to Lutzen', u:'https://runeberg.org/histswed/0306.html', n:'皇帝军连夜加深莱比锡大道两侧的路沟。同页说华伦斯坦列在大道以北，右翼靠着吕岑镇与风车。' },
    { p:1, b:'《瑞典情报》第三部（The Swedish Intelligencer, The Third Part，1633）', q:'neere unto the Towne of Lutzen……were there 3. or 4 Wind-mills……the Mill-hills served as naturall Batteries', u:'https://raw.githubusercontent.com/textcreationpartnership/A13233/master/A13233.xml', n:'风车在大道另一侧、靠近吕岑镇，磨坊所在的小丘用作炮位。所据为早期英文书籍全文转录本。' },
    { p:2, b:'《瑞典情报》第三部（1633）', q:'called the Flossgraben, cut traverse to him: so that he was faine to edge about to the Right, with his whole Army; to passe by it', u:'https://raw.githubusercontent.com/textcreationpartnership/A13233/master/A13233.xml', n:'弗洛斯渠横在前面，瑞典军先向右绕过去，再向左移回敌军正面。' },
    { p:2, b:'席勒《三十年战争史》，A. J. W. Morrison 英译', q:'About eleven the fog began to disperse……Lutzen was seen in flames, having been set on fire by command of the duke', u:'https://www.gutenberg.org/cache/epub/6775/pg6775-images.html', n:'将近十一时雾散，吕岑镇由华伦斯坦下令放火。《瑞典情报》另说九时雾散，火是伯恩哈德所放。各书只说镇上起火，没有说风车起火。' },
    { p:3, b:'席勒《三十年战争史》，A. J. W. Morrison 英译', q:'the enemy’s musketeers abandoned their posts, the trenches were passed, the battery carried and turned against the enemy', u:'https://www.gutenberg.org/cache/epub/6775/pg6775-images.html', n:'中央步兵越过路沟，夺下炮位。同书说这一炮位有七门炮。' },
    { p:4, b:'Peter H. Wilson, Europe’s Tragedy（2009），第509页；André Schürger, The Archaeology of the Battle of Lützen（2015），第262页（据英文维基百科 Battle of Lützen (1632) 条转引）', u:'https://en.wikipedia.org/wiki/Battle_of_Lützen_(1632)', n:'帕彭海姆约在正午率两千三百骑兵赶到，随即冲锋，把瑞典步兵逼回大道以南。' },
    { p:4, b:'《瑞典情报》第三部（1633）', q:'He put himselfe into the Imperiall Left Wing……he was strucke with a bullet of a Falconet', u:'https://raw.githubusercontent.com/textcreationpartnership/A13233/master/A13233.xml', n:'帕彭海姆到左翼，对着瑞典军右翼，整队时中弹。此书把他到达的时间放在国王阵亡以后，本图取正午一说。' },
    { p:5, b:'瑞典使臣萨尔维乌斯致国务会议书，E. G. Geijer《瑞典史》（Turner 英译，1845）第282页引', q:'towards one in the afternoon, his majesty having placed himself at the head of Stenbock……with the enemy during the thick fog', u:'https://runeberg.org/histswed/0308.html', n:'午后将近一时，国王率斯滕博克团，在浓雾中遇敌中弹。《瑞典情报》作十一时以后。' },
    { p:[5,6], b:'《瑞典情报》第三部（1633）', q:'did Major Kniphausen keep his 2 Brigades and Oems his Reserve, together un-engaged', u:'https://raw.githubusercontent.com/textcreationpartnership/A13233/master/A13233.xml', n:'克尼普豪森始终保住一支完整的预备队，溃退的前队得以重整。' },
    { p:6, b:'席勒《三十年战争史》，A. J. W. Morrison 英译', q:'gave to the bereaved Swedes a noble leader in his own person……The artillery at the windmills……was captured and turned against the enemy', u:'https://www.gutenberg.org/cache/epub/6775/pg6775-images.html', n:'伯恩哈德接过指挥，风车旁的火炮被夺，转过来轰击皇帝军，中央的七门炮也再次夺回。此书把这些事写在帕彭海姆到达以前，本图依英文维基百科同战条目，放在下午四时前后。' },
    { p:7, b:'西班牙人记吕岑之战（里斯本，1633年2月），《瑞典情报》第三部所附英译', q:'our Army after three houres in the night, began to march towards Leipsich……to cary off their Ordnance, left it there in the field', u:'https://raw.githubusercontent.com/textcreationpartnership/A13233/master/A13233.xml', n:'皇帝军一方的记述：帕彭海姆的步兵新到，仍决定夜里退往莱比锡，火炮因缺马留在战场。《瑞典情报》说辎重已连夜运走，所以图中只写丢下火炮。' },
    { b:'Peter H. Wilson, Europe’s Tragedy（2009），第507、510页；André Schürger（2015），第63、356页（据英文维基百科 Battle of Lützen (1632) 条转引）', u:'https://en.wikipedia.org/wiki/Battle_of_Lützen_(1632)', n:'瑞典军约一万九千人，华伦斯坦起初一万三千至一万五千人，双方伤亡各五六千人。《瑞典情报》作瑞典军一万七八千人。' },
  ],
});

;
/* 出处：罗克鲁瓦、纳斯比、维也纳三场战役 */
SOURCE({
  'b:rocroi': [
    { b:'Alberto Raúl Esteban Ribas, The Battle of Rocroi 1643；Fernando González de León, The Road to Rocroi（据英文维基百科 Battle of Rocroi 条转引）', u:'https://en.wikipedia.org/wiki/Battle_of_Rocroi', n:'法军约二万三千人，西班牙军二万三千至二万六千人。西班牙步兵约七千人，退回者军官三百九十人、兵士一千三百八十六人。贝塞记法军二万二千人，图上总兵力取此数。他又记法军死约两千，西班牙军死八千余人，与此不同。' },
    { p:1, b:'贝塞《罗克鲁瓦与弗里堡战役记》（Henri de Bessé, Relation des campagnes de Rocroi et de Fribourg，1826年重印本）', q:'il l’attendit dans la plaine, et ne fit pas le moindre effort pour disputer le passage du défilé', u:'https://archive.org/stream/bub_gb_kiFMQaK5CGcC/bub_gb_kiFMQaK5CGcC_djvu.txt', n:'梅洛放法军穿过隘路，在平地上列阵等候。' },
    { p:[1,3], b:'贝塞《罗克鲁瓦与弗里堡战役记》', q:'Il y avoit un grand marais sur la gauche……entre les deux batailles on voyoit un enfoncement en forme de vallon', u:'https://archive.org/stream/bub_gb_kiFMQaK5CGcC/bub_gb_kiFMQaK5CGcC_djvu.txt', n:'战场形势。法军左侧是沼泽，右侧是树林，两军各据一处高地，中间是洼地。西班牙军左翼前方的小树林伸入洼地，设有伏兵。' },
    { p:2, b:'贝塞《罗克鲁瓦与弗里堡战役记》', q:'voulut essayer de jeter un grand secours dans la place, et fit passer le marais à toute sa cavalerie', u:'https://archive.org/stream/bub_gb_kiFMQaK5CGcC/bub_gb_kiFMQaK5CGcC_djvu.txt', n:'拉费尔泰率左翼骑兵越过沼泽，想接济要塞，被昂吉安召回，会战因此推迟到次日。' },
    { p:3, b:'贝塞《罗克鲁瓦与弗里堡战役记》', q:'commanda à Gassion de mener la première ligne autour du bois sur la droite', u:'https://archive.org/stream/bub_gb_kiFMQaK5CGcC/bub_gb_kiFMQaK5CGcC_djvu.txt', n:'昂吉安肃清林中的一千名火枪手以后，自己从树林左边正面进攻，加西翁从右边绕到侧面。' },
    { p:4, b:'奥马尔公爵《孔代的第一次战役》之二（duc d’Aumale, La Première campagne de Condé，《两世界评论》1883年）', q:'La Ferté combat avec vaillance ; atteint d’un coup de pistolet, percé de deux coups d’épée, il reste aux mains de l’ennemi', u:'https://fr.wikisource.org/wiki/La_Première_campagne_de_Condé/02', n:'拉费尔泰受伤被俘，统领左翼的洛皮塔尔随后断臂，西罗的预备队稳住阵脚。拉费尔泰当天又被法军救回。' },
    { p:4, b:'梅洛致国王书，引自卡诺瓦斯《腓力四世朝研究》（Antonio Cánovas del Castillo, Estudios del reinado de Felipe IV）', q:'El cuerpo derecho donde yo asistía venció', u:'https://archive.org/stream/estudios-del-reinado-de-felipe-iv/Estudios%20del%20reinado%20de%20Felipe%20IV_djvu.txt', n:'梅洛本人在右翼。右翼骑兵由伊森堡统领，他随后赶到，两人合力击溃法军左翼。' },
    { p:5, b:'贝塞《罗克鲁瓦与弗里堡战役记》', q:'marche par derrière les bataillons espagnols contre leur cavalerie', u:'https://archive.org/stream/bub_gb_kiFMQaK5CGcC/bub_gb_kiFMQaK5CGcC_djvu.txt', n:'昂吉安冲散瓦隆与德意志步兵以后，从西班牙方阵背后转攻其右翼骑兵。' },
    { p:5, b:'奥马尔公爵《孔代的第一次战役》之二', q:'Entre cinq et six heures du matin, notre gauche était battue, notre canon pris', u:'https://fr.wikisource.org/wiki/La_Première_campagne_de_Condé/02', n:'这一转折发生在清晨五六时之间。同书又记梅洛先避入意大利方阵，后来退进西班牙方阵。' },
    { p:6, b:'贝塞《罗克鲁瓦与弗里堡战役记》', q:'il les chargea par trois fois sans les pouvoir rompre', u:'https://archive.org/stream/bub_gb_kiFMQaK5CGcC/bub_gb_kiFMQaK5CGcC_djvu.txt', n:'西班牙方阵三次打退法军。此书又记丰坦等法军到五十步内才下令开火，战后被发现死在轿旁。梅洛一方的记载说他在首次冲锋时阵亡，本图放在三次冲锋期间。' },
    { p:6, b:'奥马尔公爵《孔代的第一次战役》之二', q:'le duc d’Anguien fait abattre à coups de canon un des angles de la forteresse vivante', u:'https://fr.wikisource.org/wiki/La_Première_campagne_de_Condé/02', n:'三次冲锋受挫以后，法军推上夺回的火炮轰击方阵一角。同时使用缴获的西班牙火炮，是塔克（Spencer C. Tucker）《改变历史的战役》的说法，见英文维基百科同战条目。' },
    { p:7, b:'贝塞《罗克鲁瓦与弗里堡战役记》', q:'crurent que le prince vouloit recommencer une autre attaque. Dans cette erreur, ils firent une décharge sur lui', u:'https://archive.org/stream/bub_gb_kiFMQaK5CGcC/bub_gb_kiFMQaK5CGcC_djvu.txt', n:'昂吉安上前受降时遭到误射，法军随即四面攻入。' },
  ],
  'b:naseby': [
    { b:'Stephen Ede-Borrett 论奥基龙骑兵团文；Peter Young and Richard Holmes, The English Civil War（据英文维基百科 Battle of Naseby 条转引）', u:'https://en.wikipedia.org/wiki/Battle_of_Naseby', n:'议会军骑兵六千、步兵七千、龙骑兵六百七十六人，王党骑兵四千一百、步兵三千三百人。该条又记奥基的龙骑兵后来上马，从西侧冲击王党步兵。' },
    { p:1, b:'斯普里格《英格兰再兴》（Joshua Sprigge, Anglia Rediviva，1647年，1854年重印本）', q:'possessing the ledge of a hill, running from east to west', u:'https://archive.org/stream/angliaredivivaen00spri/angliaredivivaen00spri_djvu.txt', n:'议会军在纳斯比村西北的岭上列阵。此书日期用英国旧历，为6月14日，合公历6月24日，本图各段均用公历。' },
    { p:[1,3], b:'斯普里格《英格兰再兴》', q:'to prevent the enemy from annoying the left flank of the army', u:'https://archive.org/stream/angliaredivivaen00spri/angliaredivivaen00spri_djvu.txt', n:'克伦威尔派龙骑兵沿左侧树篱布防，掩护左翼。' },
    { p:2, b:'克拉伦登《英国叛乱与内战史》第九卷（Clarendon, The History of the Rebellion，1888年版第四册）', q:'For the foot on either side hardly saw each other until they were within carabine-shot, and so only gave one volley', u:'https://archive.org/stream/historyofrebel04clar/historyofrebel04clar_djvu.txt', n:'两军步兵只放一轮枪，便以剑和枪托近战。此书说鲁珀特最先冲锋，斯普里格说哪一翼先动难以断定，本图采步兵先上坡的说法。' },
    { p:2, b:'莱顿与赫伯特致议会书，载拉什沃思《历史文献汇编》第四部（John Rushworth, Historical Collections，1701年）', q:'Maj. Gen. Skippon (who is shot in the Side, but not dangerous)', u:'https://archive.org/stream/bim_eighteenth-century_historical-collections-t_rushworth-john_1701_1/bim_eighteenth-century_historical-collections-t_rushworth-john_1701_1_djvu.txt', n:'斯基庞侧身中弹，此信写于作战当天。' },
    { p:3, b:'斯普里格《英格兰再兴》', q:'himself run through the thigh with a pike, and into the face with an halbert', u:'https://archive.org/stream/angliaredivivaen00spri/angliaredivivaen00spri_djvu.txt', n:'艾尔顿转去援助步兵，坐骑被击倒，腿和脸受伤，被王党俘获，后来脱身。' },
    { p:4, b:'斯普里格《英格兰再兴》', q:'offering them quarter, which being well defended with the firelocks', u:'https://archive.org/stream/angliaredivivaen00spri/angliaredivivaen00spri_djvu.txt', n:'鲁珀特几乎追到纳斯比村，招降辎重队，被护兵开枪打退。' },
    { p:4, b:'斯普里格《英格兰再兴》', q:'by reason of the unevenness of the ground, and a cony-warren', u:'https://archive.org/stream/angliaredivivaen00spri/angliaredivivaen00spri_djvu.txt', n:'荆豆丛和兔穴在议会军右翼的前进路上，受阻的是克伦威尔的骑兵。克拉伦登记兰代尔的骑兵须仰坡进攻，人数也少于对方。' },
    { p:5, b:'克拉伦登《英国叛乱与内战史》第九卷', q:'on a sudden laid his hand on the bridle of the King’s horse', u:'https://archive.org/stream/historyofrebel04clar/historyofrebel04clar_djvu.txt', n:'国王正要率卫队迎击追赶左翼的敌骑，被卡恩沃思伯爵拦住，事在左翼溃败之时。' },
    { p:6, b:'斯普里格《英格兰再兴》', q:'until such time as the general called up his own regiment of foot', u:'https://archive.org/stream/angliaredivivaen00spri/angliaredivivaen00spri_djvu.txt', n:'骑兵四面冲击，仍攻不破最后一队王党步兵，费尔法克斯调来本团步兵合攻才得手。' },
    { p:7, b:'克拉伦登《英国叛乱与内战史》第九卷', q:'they could never be brought to rally themselves again in order, or to charge the enemy', u:'https://archive.org/stream/historyofrebel04clar/historyofrebel04clar_djvu.txt', n:'鲁珀特的骑兵返回战场以后不肯再次冲锋。' },
    { p:7, b:'克伦威尔致下院议长伦索尔书，载卡莱尔编《克伦威尔书信与讲演集》第二十九号', q:'even to the sight of Leicester, whither the King fled', u:'https://archive.org/stream/lettersspeecheso01cromuoft/lettersspeecheso01cromuoft_djvu.txt', n:'作战当天所写，记死伤与被俘约五千人，缴获全部火炮，一直追到望见莱斯特。斯普里格记被俘兵士四千五百人。' },
  ],
  'b:vienna': [
    { b:'Kahraman Şakul, II. Viyana Kuşatması；Richard Overy, A History of War in 100 Battles（据英文维基百科 Battle of Vienna 条转引）', u:'https://en.wikipedia.org/wiki/Battle_of_Vienna', n:'奥斯曼军约十二万人，援军约六万五千至七八万人，守城正规军一万五千、志愿者八千七百人。该条又记晚六时左右一万八千骑兵总冲锋，三千翼骑兵居前。莫尔登记援军编制总数为八万五千四百人。' },
    { p:1, b:'莫尔登《1683年的维也纳》（Henry Elliot Malden, Vienna 1683，1883年）', q:'On the 14th, the Turkish army took up its position, encamping in a semicircle', u:'https://www.gutenberg.org/cache/epub/56023/pg56023.txt', n:'奥斯曼军7月14日围城，城外郊区在13日烧毁。此书又记大维齐尔的营帐设在圣乌尔里希，正对城堡棱堡。' },
    { p:2, b:'瓦尔卡伦《维也纳围城日记》（John Peter a Valcaren, A Relation or Diary of the Siege of Vienna，1684年）', q:'in advancing their Works and Trenches towards the Court and Lebel Bastions, and the Ravelin which lies between them', u:'https://archive.org/stream/bim_early-english-books-1641-1700_a-relation-or-diary-of-t_valcaren-johann-peter-v_1684/bim_early-english-books-1641-1700_a-relation-or-diary-of-t_valcaren-johann-peter-v_1684_djvu.txt', n:'壕堑指向城堡棱堡、勒布尔棱堡和两者之间的三角外堡。' },
    { p:2, b:'伦纳《1683年的维也纳》（Victor von Renner, Wien im Jahre 1683，1883年）', u:'https://archive.org/stream/wienimjahre1683g00renn/wienimjahre1683g00renn_djvu.txt', n:'7月23日城堡棱堡前的木栅被炸开。自此到9月10日，奥斯曼军炸响地雷近五十处，守军出城袭击三十余次。' },
    { p:3, b:'瓦尔卡伦《维也纳围城日记》', q:'a Mine under the remaining part of the Raveline, which utterly destroyed it', u:'https://archive.org/stream/bim_early-english-books-1641-1700_a-relation-or-diary-of-t_valcaren-johann-peter-v_1684/bim_early-english-books-1641-1700_a-relation-or-diary-of-t_valcaren-johann-peter-v_1684_djvu.txt', n:'8月29日上午九、十时之间的大爆炸，此后守军只据有外堡中间一小段工事，9月3日奉命放弃。' },
    { p:4, b:'瓦尔卡伦《维也纳围城日记》', q:'at least thirty foot of the Bastion thrown down', u:'https://archive.org/stream/bim_early-english-books-1641-1700_a-relation-or-diary-of-t_valcaren-johann-peter-v_1684/bim_early-english-books-1641-1700_a-relation-or-diary-of-t_valcaren-johann-peter-v_1684_djvu.txt', n:'9月4日城堡棱堡塌下至少三十尺，激战一个半小时，守军用粗木和沙袋堵口。伦纳书作五寻，约合九米半，两说相符，本图写约九米。' },
    { p:4, b:'瓦尔卡伦《维也纳围城日记》', q:'leaving a gap of thirty six foot broad', u:'https://archive.org/stream/bim_early-english-books-1641-1700_a-relation-or-diary-of-t_valcaren-johann-peter-v_1684/bim_early-english-books-1641-1700_a-relation-or-diary-of-t_valcaren-johann-peter-v_1684_djvu.txt', n:'9月6日勒布尔棱堡的缺口宽三十六尺，约合十一米。8日该处又被炸。' },
    { p:5, b:'莫尔登《1683年的维也纳》', q:'with the Electors of Bavaria and Saxony, the centre; the Duke of Lorraine and Louis of Baden……were on the left', u:'https://www.gutenberg.org/cache/epub/56023/pg56023.txt', n:'三路次序。洛林公爵在左，诸邦军居中，波兰军在右。五个萨克森营曾向左支援洛林公爵。' },
    { p:5, b:'莫尔登《1683年的维也纳》', q:'Osman was driven through Nussdorf and through Heiligenstadt, upon the fortified defiles of Döbling', u:'https://www.gutenberg.org/cache/epub/56023/pg56023.txt', n:'左翼沿河一侧先接战，到中午攻过努斯多夫和海利根施塔特。' },
    { p:6, b:'莫尔登《1683年的维也纳》', q:'the Polish cavalry in gorgeous arms came flashing from the woods and defiles near Dornbach', u:'https://www.gutenberg.org/cache/epub/56023/pg56023.txt', n:'波兰骑兵午后从多恩巴赫一带的山林中出来，在奥斯曼军左侧展开。' },
    { p:7, b:'莫尔登《1683年的维也纳》', q:'the garrison sallying forth joined the relieving army in the slaughter of the Janissaries', u:'https://www.gutenberg.org/cache/epub/56023/pg56023.txt', n:'晚七时巴登侯爵路易与守军会合，合攻壕堑里的近卫军。' },
    { p:7, b:'索别斯基致王后书，1683年9月13日夜，引自博伊-热伦斯基《玛丽辛卡·索别斯卡》（Tadeusz Boy-Żeleński, Marysieńka Sobieska）', q:'Działa wszystkie, obóz wszystek, dostatki nieoszacowane dostały się w nasze ręce', u:'https://pl.wikisource.org/wiki/Marysieńka_Sobieska/Poczta_wiedeńska', n:'波兰国王在大维齐尔的营帐里写信，说火炮、营地和无数财物尽归联军。同信记卡拉·穆斯塔法已经逃走。' },
  ],
});

;
/* 出处：长篠、碧蹄馆、关原三场 */
SOURCE({
  'b:nagashino': [
    { p:1, b:"维基百科“長篠の戦い”条（日文）", q:"1万5000人の武田の大軍に対して、長篠城の守備隊は500人の寡兵であったが、200丁の鉄砲や大鉄砲を有しており", u:"https://ja.wikipedia.org/wiki/長篠の戦い", n:"武田军与守城人数。同条又记城中粮仓被烧，鸟居强右卫门夜里出城到冈崎求援。" },
    { p:1, b:"维基百科“長篠の戦い”条（日文）", q:"しかし兵糧蔵の焼失により食糧を失い、数日以内に落城必至の状況に追い詰められた", u:"https://ja.wikipedia.org/wiki/長篠の戦い", n:"武田军连日攻城，城中失去粮仓。" },
    { p:2, b:"太田牛一《信长公记》卷八", q:"志多羅之郷は一段地形くぼき所候敵かたへ不見様に段……に御人数三万計被立置", u:"https://ja.wikisource.org/wiki/信長公記", n:"织田信长借低洼地形隐蔽三万人。" },
    { p:2, b:"太田牛一《信长公记》卷八", q:"家康滝川陣取の前に馬防の為柵を付させられ", u:"https://ja.wikisource.org/wiki/信長公記", n:"德川、泷川两队阵前立木栅防马。" },
    { p:3, b:"太田牛一《信长公记》卷八", q:"都合四千計にて五月廿日戊刻のりもと川を打越南之深山を廻り長篠の上鳶の巣山へ", u:"https://ja.wikisource.org/wiki/信長公記", n:"酒井忠次一路的人数、出发日期和路线。天正三年五月二十日为1575年6月28日。" },
    { p:3, b:"维基百科“長篠の戦い”条（日文）", q:"長篠城の牽制に3,000ほどを置き、残り12,000を設楽原に向けた", u:"https://ja.wikipedia.org/wiki/長篠の戦い", n:"武田胜赖分兵的数目。图中野战各队的人数按总数均分。" },
    { p:4, b:"太田牛一《信长公记》卷八", q:"数百挺の鉄砲を噇トツトはなち懸責衆を追払長篠の城へ入", u:"https://ja.wikisource.org/wiki/信長公記", n:"酒井军袭破围城的营寨，进入长篠城。" },
    { p:5, b:"太田牛一《信长公记》卷八", q:"三番に西上野小幡一党赤武者にて入替懸り来", u:"https://ja.wikisource.org/wiki/信長公記", n:"小幡一队着红甲第三个上阵。同段记一番山县昌景、二番武田信廉先后被火枪打退，织田军不放一队出栅。" },
    { p:6, b:"太田牛一《信长公记》卷八", q:"馬場美濃守　推太皷にてかゝり来人数を備右同断に勢衆うたれ引退", u:"https://ja.wikisource.org/wiki/信長公記", n:"马场信春第五个上阵，同样败退。第四个上阵的是武田信丰。" },
    { p:7, b:"太田牛一《信长公记》卷八", q:"鳳来寺さして噇と致廃軍", u:"https://ja.wikisource.org/wiki/信長公記", n:"武田军溃退的方向。" },
    { p:7, b:"太田牛一《信长公记》卷八", q:"中にも馬場美濃守手前の働無比類此外宗徒の侍雑兵一万計討死", u:"https://ja.wikisource.org/wiki/信長公記", n:"马场信春奋战，武田军死者约一万人。" }
  ],
  'b:pingrang': [
    { p:1, b:"《朝鲜宣祖修正实录》卷二十六", q:"査大受與我將高彦伯，領兵數百，先行偵探，至京城西，遇賊於碧蹄驛南礪石峴，斬百餘級", u:"https://zh.wikisource.org/wiki/朝鮮王朝實錄/宣祖修正實錄/二十六年", n:"前哨接战的地点与斩获。图中查大受所部三千人，据日文维基百科。" },
    { p:2, b:"维基百科“碧蹄館の戦い”条（日文）", q:"左側面から敵後詰の高彦伯の朝鮮軍数百を奇襲し撃退した", u:"https://ja.wikipedia.org/wiki/碧蹄館の戦い", n:"立花宗茂所部先击退高彦伯。" },
    { p:2, b:"维基百科“碧蹄館の戦い”条（日文）", q:"しかし惟道は李如梅の毒矢を受け、帰陣して間もなく戦死", u:"https://ja.wikipedia.org/wiki/碧蹄館の戦い", n:"十时惟道中箭而死。" },
    { p:3, b:"《朝鲜宣祖修正实录》卷二十六", q:"提督聞之大喜，獨與親丁騎兵千餘馳赴之，令大軍繼發。賊先伏大兵於峴後，只數百人據峴示弱", u:"https://zh.wikisource.org/wiki/朝鮮王朝實錄/宣祖修正實錄/二十六年", n:"李如松只带千余骑先行，日军在岭后设伏。" },
    { p:4, b:"《朝鲜宣祖修正实录》卷二十六", q:"賊自峴而下，兵未交，賊兵猝起於後，結陣山上，幾萬餘。天兵短劍、騎馬，無火器，路險泥深，不能馳騁", u:"https://zh.wikisource.org/wiki/朝鮮王朝實錄/宣祖修正實錄/二十六年", n:"伏兵突起，明军骑兵陷在泥里。" },
    { p:4, b:"维基百科“碧蹄館の戦い”条（日文）", q:"粟屋景雄隊3千兵が次々繰り出される新手を支えきれずに後退", u:"https://ja.wikipedia.org/wiki/碧蹄館の戦い", n:"粟屋景雄先退，井上景贞从侧后攻上。同条记立花、吉川在左，毛利元康在右。" },
    { p:5, b:"《明史》卷二百三十八《李如松传》", q:"一金甲倭搏如松急，指揮李有聲殊死救，被殺。如柏、寧等奮前夾擊，如梅射金甲倭墜馬", u:"https://zh.wikisource.org/wiki/明史/卷238", n:"李如松遇险与得救。救他的人《明史》作李有声，《朝鲜宣祖修正实录》作李有升，此处从实录。" },
    { p:5, b:"维基百科“碧蹄館の戦い”条（日文）", q:"落馬した李如松は小早川の部将井上景貞の手勢に迫られた", u:"https://ja.wikipedia.org/wiki/碧蹄館の戦い", n:"李如松坠马。" },
    { p:6, b:"《明史》卷二百三十八《李如松传》", q:"楊元兵亦至，斫重圍入，倭乃退，官軍喪失甚多", u:"https://zh.wikisource.org/wiki/明史/卷238", n:"杨元率援兵破围。同传又记官军退驻开城。" },
    { p:6, b:"《朝鲜宣祖修正实录》卷二十六", q:"提督使査大受殿後，奪路而出，大軍繼至，賊望見還走。提督暮還坡州", u:"https://zh.wikisource.org/wiki/朝鮮王朝實錄/宣祖修正實錄/二十六年", n:"查大受断后，李如松当晚回到坡州。" }
  ],
  'b:sekigahara': [
    { p:1, b:"维基百科“关原之战”条（中文）", q:"早上七時大霧瀰漫，加上毛毛雨不斷，兩軍大概對峙了一個小時", u:"https://zh.wikipedia.org/wiki/關原之戰", n:"战前的天气与对峙。各队人数据日文维基百科“関ヶ原の戦い”条的列队表。" },
    { p:2, b:"维基百科“関ヶ原の戦い”条（日文）", q:"朝霧の立ち込める中、午前8時頃には散発的な戦闘が展開されて", u:"https://ja.wikipedia.org/wiki/関ヶ原の戦い", n:"开战的时刻。" },
    { p:3, b:"维基百科“关原之战”条（中文）", q:"福島隊甚至被迫後退了五百公尺左右", u:"https://zh.wikipedia.org/wiki/關原之戰", n:"宇喜多队逼退福岛队。同段记岛左近中弹，石田三成用三门大筒还击。" },
    { p:3, b:"维基百科“关原之战”条（中文）", q:"为了保全毛利领地而早已答应家康的吉川广家，在山脚阻挡了毛利秀元的进军", u:"https://zh.wikipedia.org/wiki/關原之戰", n:"石田三成点狼烟催战，南宫山的毛利军没有出动。" },
    { p:4, b:"维基百科“関ヶ原の戦い”条（日文）", q:"戦いの半ば小早川秀秋・脇坂安治・朽木元綱・小川祐忠が寝返り", u:"https://ja.wikipedia.org/wiki/関ヶ原の戦い", n:"小早川秀秋和胁坂安治等人倒戈。" },
    { p:4, b:"维基百科“关原之战”条（中文）", q:"大谷吉继在残存兵士的掩护之下，于战场上切腹自尽身亡", u:"https://zh.wikipedia.org/wiki/關原之戰", n:"大谷吉继自尽。" },
    { p:5, b:"维基百科“关原之战”条（中文）", q:"石田三成在伊吹山被田中吉政队所捕", u:"https://zh.wikipedia.org/wiki/關原之戰", n:"石田三成败走的方向。" },
    { p:6, b:"维基百科“島津の退き口”条（日文）", q:"柏木源藤が井伊直政を銃撃して落馬し直政が負傷している", u:"https://ja.wikipedia.org/wiki/島津の退き口", n:"岛津军断后时击伤井伊直政。" },
    { p:6, b:"维基百科“関ヶ原の戦い”条（日文）", q:"10月1日、安国寺恵瓊・小西行長・石田三成の3名が京都・六条河原にて斬首された", u:"https://ja.wikipedia.org/wiki/関ヶ原の戦い", n:"石田三成等人被斩。庆长五年十月一日为1600年11月6日。" }
  ]
});

;
/* 出处：勒班陀海战、无敌舰队、露梁海战三场 */
SOURCE({
  'b:lepanto': [
    { p:1, b:"维基百科“Battle of Lepanto”条（英文）", q:"206 galleys and six galleasses", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"联合舰队的船数。同一条目列出左队五十三艘、中队六十二艘、右队五十三艘、后备三十八艘，兵力栏的数目据此。" },
    { p:1, b:"维基百科“Battle of Lepanto”条（英文）", q:"The Ottoman fleet consisted of 211 galleys and 63 galliots", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"奥斯曼舰队的船数，合计二百七十四艘。" },
    { p:2, b:"维基百科“Battle of Lepanto”条（英文）", q:"Four galeasses stationed in front of the Christian battle line opened fire at close quarters", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"四艘加莱赛战船在阵前开炮，打乱奥斯曼的队列。六艘中有两艘没有赶到位置，所以图上只画四艘。" },
    { p:2, b:"维基百科“Battle of Lepanto”条（英文）", q:"around noon, shortly before contact, the wind shifted to favour the Christians", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"接战前风向转为对联军有利。图上海面的风随之改变。" },
    { p:3, b:"维基百科“Battle of Lepanto”条（英文）", q:"Sirocco, knowing the depth of the waters, managed to still insert galleys between Barbarigo's line and the coast", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"西罗科贴着北岸绕到联军左队内侧。" },
    { p:3, b:"维基百科“Battle of Lepanto”条（英文）", q:"Barbarigo was killed by an arrow to the eye, but the timely arrival of Bazán with the reserve fleet balanced the situation", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"巴尔巴里戈中箭身亡，巴桑率后备船赶到。同段又记西罗科被杀，获救的桨手拿起武器参战。" },
    { p:4, b:"维基百科“Battle of Lepanto”条（英文）", q:"Ali Pasha's galley drove into the Real as far as the fourth rowing bench", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"两军旗舰相撞。" },
    { p:4, b:"维基百科“Battle of Lepanto”条（英文）", q:"The banner of the Holy League was hoisted on the captured ship, breaking the morale of the Turkish galleys nearby", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"阿里帕夏战死，旗舰被夺，中军溃败。前文记科隆纳靠上来助战。" },
    { p:5, b:"维基百科“Battle of Lepanto”条（英文）", q:"When Doria had opened a wide gap with the Christian centre, Uluç Ali swung around and fell on Colonna's southern flank", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"多里亚南移后露出缺口，乌卢奇·阿里乘机转攻中军南侧。多里亚战后解释说，他是为了防备被包抄。" },
    { p:5, b:"维基百科“Battle of Lepanto”条（英文）", q:"Ali attacked a group of some fifteen galleys around the flagship of the Knights of Malta", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"乌卢奇·阿里围攻骑士团旗舰一带的船，后被巴桑的后备船挡住。" },
    { p:6, b:"维基百科“Battle of Lepanto”条（英文）", q:"the Christians had captured 117 galleys and sunk or destroyed some 83 other", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"俘获和沉毁的船数。同段记联军死亡约七千五百人。" },
    { p:6, b:"维基百科“Battle of Lepanto”条（英文）", q:"15,000 Christian slaves freed", u:"https://en.wikipedia.org/wiki/Battle_of_Lepanto", n:"获救奴隶的人数。" }
  ],
  'b:gravelines': [
    { p:1, b:"维基百科“Spanish Armada”条（英文）", q:"On 7 August, the armada anchored off Calais in a tightly packed defensive crescent formation", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"舰队泊在加来外海的日期。文中日期用公历，当时英国用旧历，早十天。" },
    { p:1, b:"维基百科“Spanish Armada”条（英文）", q:"Their arrival gave Howard a total of 140 ships", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"西摩率船赶到后，英军共有一百四十艘。各队的船数未见分列，兵力栏不写。同一条目记荷兰快船三十艘。" },
    { p:2, b:"维基百科“Spanish Armada”条（英文）", q:"the English set these fireships alight and cast them downwind among the closely anchored vessels of the armada", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"八月七日至八日夜间放火船。同段记火船共八艘。" },
    { p:2, b:"维基百科“Spanish Armada”条（英文）", q:"Three were intercepted by pataches and towed away", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"哨船拖开三艘火船。" },
    { p:2, b:"维基百科“Spanish Armada”条（英文）", q:"cut their anchor cables and scattered in confusion. No Spanish ships were burnt", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"西班牙船砍断锚缆四散，没有一艘被焚。" },
    { p:3, b:"维基百科“Spanish Armada”条（英文）", q:"had been holed below the waterline, was forced to run aground at Calais to avoid sinking", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"圣洛伦索号受损后在加来搁浅。同段记霍华德派小艇登船，蒙卡达中弹身亡。" },
    { p:3, b:"维基百科“Spanish Armada”条（英文）", q:"they opened fire to ward off the English", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"加来的法军开炮赶走英军。" },
    { p:4, b:"维基百科“Spanish Armada”条（英文）", q:"it was possible to close in to within 100 yards", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"英军逼到百码以内开炮。图上两军的距离按画面需要安排。" },
    { p:5, b:"维基百科“Spanish Armada”条（英文）", q:"After eight hours, the English ships began to run out of ammunition", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"炮战的时长与英军弹尽。同段记英军在下午四时前后退开。" },
    { p:5, b:"维基百科“Spanish Armada”条（英文）", q:"the severely crippled galleon San Mateo ran aground in between Sluis and Ostend", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"圣马特奥号次日搁浅。同段记圣费利佩号漂到瓦尔赫伦岛搁浅，后归尤斯丁的荷兰船队。" },
    { p:6, b:"维基百科“Spanish Armada”条（英文）", q:"The wind then changed to the south, enabling the fleet to sail north", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"风向转南，舰队脱离泽兰浅滩北上。" },
    { p:6, b:"维基百科“Spanish Armada”条（英文）", q:"On 12 August, Howard called a halt to the pursuit at about the latitude of the Firth of Forth", u:"https://en.wikipedia.org/wiki/Spanish_Armada", n:"英军追到福斯湾一带停止。" }
  ],
  'b:luliang': [
    { p:1, b:"《明史》卷二百四十七《陈璘传》", q:"會平秀吉死，賊將遁，璘急遣子龍偕朝鮮將李舜臣邀之", u:"https://zh.wikisource.org/wiki/明史/卷247", n:"丰臣秀吉死后日军撤退，陈璘同朝鲜水师截击。同卷记陈璘所统有一万三千余人、战舰数百艘，兵力栏把邓子龙所率千人分开计算。" },
    { p:1, b:"维基百科“Battle of Noryang”条（英文）", q:"boarded 500 ships and began to mass east of the Noryang Strait in an attempt to break the allied blockade", u:"https://en.wikipedia.org/wiki/Battle_of_Noryang", n:"日军援兵的船数和西来的目的。日军各部人数未见分列，兵力栏不写。同一条目记李舜臣部八千人。" },
    { p:2, b:"维基百科“Battle of Noryang”条（英文）", q:"The battle began around 2:00 am on 16 December", u:"https://en.wikipedia.org/wiki/Battle_of_Noryang", n:"开战时刻。公历12月16日即十一月十九日，凌晨二时为丑时。" },
    { p:2, b:"维基百科“Battle of Noryang”条（英文）", q:"Joseon ships were able to throw burning wood onto the decks of Japanese ships", u:"https://en.wikipedia.org/wiki/Battle_of_Noryang", n:"朝鲜战船把燃烧的木柴投到日船甲板上。龟船在此战有没有出场，未见记载，图上只画板屋船。" },
    { p:2, b:"《明史》卷二百四十七《陈璘传》", q:"倭無鬥誌，官軍焚其舟", u:"https://zh.wikisource.org/wiki/明史/卷247", n:"明军用火焚烧敌船。" },
    { p:3, b:"维基百科“Battle of Noryang”条（英文）", q:"Several parties boarded Chen's flagship……Chen's son was injured parrying a sword thrust directed at his father", u:"https://en.wikipedia.org/wiki/Battle_of_Noryang", n:"日军登上陈璘旗舰，陈璘之子挡刀受伤。" },
    { p:3, b:"维基百科“露梁海战”条（中文）", q:"使陈璘得以利用该空隙脱离包围", u:"https://zh.wikipedia.org/wiki/露梁海战", n:"李舜臣攻打一艘日军大船，射中船上一名将领，日军分兵去救，陈璘脱围。" },
    { p:4, b:"《明史》卷二百四十七《邓子龙传》", q:"子龍素慷慨，年逾七十，意氣彌厲，欲得首功，急攜壯士二百人躍上朝鮮舟，直前奮擊", u:"https://zh.wikisource.org/wiki/明史/卷247", n:"邓子龙的年纪、所带人数和跳上朝鲜战船的经过。" },
    { p:4, b:"《明史》卷二百四十七《邓子龙传》", q:"他舟誤擲火器入子龍舟，舟中火，賊乘之，子龍戰死", u:"https://zh.wikisource.org/wiki/明史/卷247", n:"邓子龙座船被友船误烧，他本人战死。" },
    { p:5, b:"维基百科“露梁海战”条（中文）", q:"进入浅水区而搁浅", u:"https://zh.wikipedia.org/wiki/露梁海战", n:"桦山久高的一队船误入观音浦搁浅。" },
    { p:6, b:"维基百科“Battle of Noryang”条（英文）", q:"Do not announce my death", u:"https://en.wikipedia.org/wiki/Battle_of_Noryang", n:"李舜臣左胁中弹后的遗言。同段记侄子李莞穿上他的盔甲，继续击鼓。" },
    { p:6, b:"维基百科“노량 해전”条（韩文）", q:"50여 척 도주", u:"https://ko.wikipedia.org/wiki/노량_해전", n:"日军逃出五十余艘。各书所记损失不一，日文条目作二百至四百五十艘沉没。" },
    { p:6, b:"《明史》卷二百四十七《刘𬘩传》", q:"行長遂棄順天，乘小艘遁", u:"https://zh.wikisource.org/wiki/明史/卷247", n:"小西行长放弃顺天，乘船逃走。" }
  ]
});

;
/* 出处：海龙囤、雅克萨两场 */
SOURCE({
  'b:bozhou': [
    { p:1, b:"《明史》卷三百十二", q:"遂以二月十二月誓師，分八路進。每路約三萬人，官兵三之，土司七之", u:"https://zh.wikisource.org/wiki/明史/卷312", n:"八路进兵和各路兵数据此。原文“二月十二月”为“二月十二日”之误。" },
    { p:1, b:"《明史》卷三百十二", q:"四月朔，師屯白石，應龍率諸苗決死戰。綎親勒騎沖中堅，分兩翼夾擊，敗之。追奔至養馬城", u:"https://zh.wikisource.org/wiki/明史/卷312", n:"白石口决战的日期和经过。同段记刘𬘩从小路攀藤毁栅，先夺娄山关。" },
    { p:2, b:"《明史》卷二百四十七《马孔英传》", q:"奪賊養馬城，直抵海龍第二關下", u:"https://zh.wikisource.org/wiki/明史/卷247", n:"马孔英攻下养马城。同传记石砫马千乘、酉阳冉御龙所领土司兵在这一路。" },
    { p:2, b:"《万历重庆府志》", q:"破龍鳳、海門、鐵柱等關，龍爪、海雲等囤", u:"https://zh.wikisource.org/wiki/萬曆重慶府志", n:"官军会师时攻下的各关和各囤。" },
    { p:2, b:"维基百科“海龙屯”条（中文）", u:"https://zh.wikipedia.org/wiki/海龙屯", n:"囤前自外而内有铁柱关、飞虎关、飞龙关、朝天关等，囤后有后关、西关、万安关和土城、月城，养马城在囤东三公里外。画面上的城关位置据此示意。" },
    { p:3, b:"《明史》卷三百十二", q:"賊詭令婦人於囤上拜表痛哭云：「田氏且降。」復訴為應龍仰藥死報廣，廣輕信按兵。已，覘賊詐，益厲兵攻，燒二關，奪賊樵汲路", u:"https://zh.wikisource.org/wiki/明史/卷312", n:"诈降和吴广烧第二关。" },
    { p:4, b:"《明史纪事本末》卷六十四", q:"五月十八日，始築長圍，更番迭攻", u:"https://zh.wikisource.org/wiki/明史紀事本末/卷64", n:"筑长围的日期。" },
    { p:4, b:"《明史》卷三百十二", q:"化龍念賊前囤險不能越，令馬孔英率兵並力攻其後。天苦雨，將士馳泥淖中苦戰", u:"https://zh.wikisource.org/wiki/明史/卷312", n:"改攻囤后和雨中苦战。" },
    { p:5, b:"《明史纪事本末》卷六十四", q:"六月四日，天忽開朗。五日，劉綎身先士卒，進克土城", u:"https://zh.wikisource.org/wiki/明史紀事本末/卷64", n:"雨停和攻破土城的日期。同段记杨应龙当夜散金招募死士，无人应募。" },
    { p:5, b:"《明史》卷二百二十八《李化龙传》", q:"六月，綎破土、月二城，應龍窘，與二妾俱縊", u:"https://zh.wikisource.org/wiki/明史/卷228", n:"刘𬘩所破为土城和月城。" },
    { p:6, b:"《明史》卷二百四十七《陈璘传》", q:"璘夜四更銜枚上，賊鼾睡，斬其守關者，樹白幟，鳴炮，賊大驚潰散，應龍自焚。廣軍亦至，賊盡平", u:"https://zh.wikisource.org/wiki/明史/卷247", n:"六月初六陈璘夜登海龙囤，吴广随后赶到。" },
    { p:6, b:"《明史》卷三百十二", q:"計出師至滅賊，百十有四日，八路共斬級二萬餘，生獲朝棟等百餘人", u:"https://zh.wikisource.org/wiki/明史/卷312", n:"用兵日数和杨朝栋被俘。" }
  ],
  'b:yakesa': [
    { p:1, b:"《清实录·圣祖仁皇帝实录》卷一百二十", q:"五月二十二日、抵雅克薩城下", u:"https://zh.wikisource.org/wiki/清實錄/聖祖仁皇帝實錄/卷120", n:"彭春到达雅克萨的日期。" },
    { p:1, b:"《清史稿》卷二百八十《朋春传》", q:"師薄雅克薩城，遣人諭降，不從", u:"https://zh.wikisource.org/wiki/清史稿/卷280", n:"劝降不成。彭春在此书中写作朋春。" },
    { p:1, b:"维基百科“Осада Албазина (1685)”条（俄文）", u:"https://ru.wikipedia.org/wiki/Осада_Албазина_(1685)", n:"清军约三千人、守军四百五十人据此条。" },
    { p:1, b:"维基百科“Албазинский острог”条（俄文）", q:"представлял собой деревянную крепость", u:"https://ru.wikipedia.org/wiki/Албазинский_острог", n:"雅克萨原为木城。城墙、塔楼和城门的画法据此条示意。" },
    { p:2, b:"《清史稿》卷七《圣祖本纪二》", q:"羅剎來援，林興珠率藤牌兵迎擊於江中，破之，沈其船", u:"https://zh.wikisource.org/wiki/清史稿/卷7", n:"林兴珠在江中截击。" },
    { p:2, b:"维基百科“Осада Албазина (1685)”条（俄文）", q:"к нему подходили плоты со спешившими укрыться за крепостными стенами 40 жителями деревень с верховий Амура", u:"https://ru.wikipedia.org/wiki/Осада_Албазина_(1685)", n:"俄国方面记来者是上游村庄的四十名居民，乘木筏前来，想进城躲避，结果被清军俘获。" },
    { p:2, b:"《清实录·圣祖仁皇帝实录》卷一百二十", q:"於是二十三日、分水陸兵為兩路列營。二十四日夜、將神威將軍等火器、移置於前", u:"https://zh.wikisource.org/wiki/清實錄/聖祖仁皇帝實錄/卷120", n:"列营和移炮的日期。所移火炮，《清史稿》写作红衣炮。" },
    { p:3, b:"《清史稿》卷二百八十《朋春传》", q:"積薪城下，示將焚焉。羅剎頭目額里克舍詣軍前乞降，乃宥其罪，釋還俘虜，額里克舍引六百餘人徙去，毀木城", u:"https://zh.wikisource.org/wiki/清史稿/卷280", n:"堆柴、出降和毁城。额里克舍即托尔布津，出城的六百余人包括居民。" },
    { p:3, b:"维基百科“Осада Албазина (1685)”条（俄文）", q:"сгорели хлебные амбары и церковь с колокольней", u:"https://ru.wikipedia.org/wiki/Осада_Албазина_(1685)", n:"粮仓、教堂和钟楼被炮火烧毁。" },
    { p:4, b:"维基百科“Осада Албазина (1686)”条（俄文）", u:"https://ru.wikipedia.org/wiki/Осада_Албазина_(1686)", n:"重建的土城、城中兵数和炮数，以及贝顿领兵出城拦阻清军登岸，都据此条。" },
    { p:4, b:"《清史稿》卷二百八十《萨布素传》", q:"率寧古塔兵二千人往攻", u:"https://zh.wikisource.org/wiki/清史稿/卷280", n:"萨布素所带兵数。" },
    { p:5, b:"《清史稿》卷二百八十《萨布素传》", q:"城西瀕江，薩布素令於城三面掘壕築壘為長圍，對江駐水師，未冰時泊舟東西岸，截尼布楚援兵", u:"https://zh.wikisource.org/wiki/清史稿/卷280", n:"长围和水师的布置。" },
    { p:5, b:"维基百科“Осада Албазина (1686)”条（俄文）", q:"когда влетевшее ядро оторвало ему ногу; через четыре дня воевода скончался", u:"https://ru.wikipedia.org/wiki/Осада_Албазина_(1686)", n:"托尔布津在塔楼上中炮，四天后死去。同条记清军随后夜攻，被守军打退。" },
    { p:6, b:"维基百科“Осада Албазина (1686)”条（俄文）", q:"К декабрю в Албазине оставалось в живых всего 150 казаков", u:"https://ru.wikipedia.org/wiki/Осада_Албазина_(1686)", n:"到公历十二月城中只剩一百五十人。同条记坏血病流行。" },
    { p:6, b:"《清史稿》卷七《圣祖本纪二》", q:"遣醫官往治雅克薩軍士疾，羅剎原就醫者並醫之", u:"https://zh.wikisource.org/wiki/清史稿/卷7", n:"康熙二十六年正月派医官。同卷记俄国使者前一年来请解围，康熙帝答应。" }
  ]
});

;
/* 出处：海外大事，西欧中欧四十九件 */
SOURCE({
  'w:掷出窗外': [
    { b:"席勒《三十年战争史》（Friedrich Schiller, The Thirty Years War）第一卷，英译本", q:"Martinitz and Slawata were seized, dragged to a window, and precipitated from a height of eighty feet, into the castle trench.", u:"https://www.gutenberg.org/cache/epub/6775/pg6775.txt", n:"两名大臣即马丁尼茨与斯拉瓦塔，随后秘书法布里丘斯也被扔下。" },
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第二章", q:"on the morning of May 23, the 'beginning and cause,' as a contemporary calls it, 'of all the coming evil,'", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"事在1618年5月23日。" },
  ],
  'w:白山之战': [
    { b:"席勒《三十年战争史》（Friedrich Schiller, The Thirty Years War）第一卷，英译本", q:"while of the Imperialists and soldiers of the League only a few hundred were killed. In less than an hour this decisive action was over.", u:"https://www.gutenberg.org/cache/epub/6775/pg6775.txt", n:"波希米亚军溃败，战斗不足一小时。英文维基百科同战条目记为一小时，本图写作约一小时。" },
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第三章", q:"On the morning of November 8 the Imperialists were close upon Prague. The enemy was posted on the White Hill", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"日期为1620年11月8日，战场在布拉格城外的白山。" },
  ],
  'w:海德堡陷落': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第四章", q:"Heidelberg surrendered on September 16. On November 8 Vere found Mannheim no longer tenable.", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"海德堡在1622年9月失守，曼海姆在同年11月失守。" },
    { b:"J. V. Polišenský, War and Society in Europe, 1618–1648（据英文维基百科 Siege of Heidelberg (1622) 条转引）", u:"https://en.wikipedia.org/wiki/Siege_of_Heidelberg_(1622)", n:"9月16日攻破城区，三日后城堡守军投降，围城至19日结束。" },
  ],
  'w:布雷达之降': [
    { b:"《大英百科全书》第十一版（1911年）“斯皮诺拉”条", q:"the capture of Breda after a long siege (Aug. 28, 1624–June 5, 1625)", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Spinola,_Ambrose", n:"围城起于1624年8月28日，终于1625年6月5日，共九个多月。" },
    { b:"《大英百科全书》第十一版（1911年）“布雷达”条", q:"is the subject of the famous picture by Velasquez……In 1637 Breda was recaptured by Frederick Henry of Orange", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Breda", n:"委拉斯开兹以此作画，荷兰在1637年收复此城。同条概称围城十个月，本图按起止日期写作九个多月。" },
  ],
  'w:德绍桥之战': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第五章", q:"On April 25 Mansfeld appeared. In vain he dashed his troops against the entrenchments……Wallenstein ordered a charge.", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"1626年4月25日，曼斯费尔德进攻桥头工事失败，被华伦斯坦反击打垮。" },
    { b:"席勒《三十年战争史》（Friedrich Schiller, The Thirty Years War）第二卷，英译本", q:"he was obliged to yield to superior numbers, and to abandon his post with the loss of 3,000 killed.", u:"https://www.gutenberg.org/cache/epub/6775/pg6775.txt", n:"曼斯费尔德一方阵亡约三千人。" },
  ],
  'w:卢特之战': [
    { b:"席勒《三十年战争史》（Friedrich Schiller, The Thirty Years War）第二卷，英译本", q:"The Danes lost sixty standards, and their whole artillery, baggage, and ammunition.", u:"https://www.gutenberg.org/cache/epub/6775/pg6775.txt", n:"丹麦王折返时被蒂利追上，火炮辎重尽失。" },
    { b:"Peter H. Wilson, Europe’s Tragedy: A History of the Thirty Years War（据英文维基百科 Battle of Lutter 条转引）", u:"https://en.wikipedia.org/wiki/Battle_of_Lutter", n:"战事在1626年8月27日，丹麦后来订《吕贝克和约》退出战争。" },
  ],
  'w:拉罗谢尔陷落': [
    { b:"《大英百科全书》第十一版（1911年）“拉罗谢尔”条", q:"the people of La Rochelle were obliged to capitulate after a year’s siege (October 1628)", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/La_Rochelle", n:"围城一年有余，1628年10月开城。同条记黎塞留筑堤切断海路。" },
    { b:"Geoffrey Parker, The Thirty Years’ War（据英文维基百科 Siege of La Rochelle 条转引）", u:"https://en.wikipedia.org/wiki/Siege_of_La_Rochelle", n:"10月28日投降，条中记城中人口由两万七千人减到五千人。" },
  ],
  'w:瑞典参战': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）卷首目次", q:"July 4. Landing of Gustavus Adolphus in Germany", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"古斯塔夫二世于1630年7月初登陆波美拉尼亚。" },
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第八章", q:"His troops were drawn up three deep, and were capable of manoeuvering with a precision which might be looked for in vain", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"瑞典步兵以三列横队作战，机动胜过对方的密集方阵。" },
  ],
  'w:曼托瓦陷落': [
    { b:"Peter H. Wilson, Europe’s Tragedy: A History of the Thirty Years War（据英文维基百科 War of the Mantuan Succession 条转引）", u:"https://en.wikipedia.org/wiki/War_of_the_Mantuan_Succession", n:"1630年7月18日城破被掠，鼠疫流行；1631年6月《凯拉斯科条约》确认讷韦尔公爵继位。" },
    { b:"《大英百科全书》第十一版（1911年）“曼托瓦”条", q:"It was stormed and sacked by the Austrians in 1630, and never quite recovered.", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Mantua", n:"皇帝军破城劫掠，此城从此衰落。" },
  ],
  'w:马格德堡屠城': [
    { b:"席勒《三十年战争史》（Friedrich Schiller, The Thirty Years War）第二卷，英译本", q:"In less than twelve hours, this strong, populous, and flourishing city, one of the finest in Germany, was reduced to ashes", u:"https://www.gutenberg.org/cache/epub/6775/pg6775.txt", n:"城破之后全城焚毁。" },
    { b:"Tryntje Helfferich, The Thirty Years War: A Documentary History（据英文维基百科 Sack of Magdeburg 条转引）", u:"https://en.wikipedia.org/wiki/Sack_of_Magdeburg", n:"条中摘有当时市政官员奥托·冯·居里克的记述，并记两万五千居民只有约五千人幸存。" },
  ],
  'w:布赖滕费尔德之战': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第八章", q:"On the morning of September 17 Swede and Saxon were drawn up……Before long the mocking Saxons were flying in headlong rout.", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"1631年9月17日开战，萨克森军先溃。" },
    { b:"Peter H. Wilson, Europe’s Tragedy: A History of the Thirty Years War（据英文维基百科 Battle of Breitenfeld (1631) 条转引）", u:"https://en.wikipedia.org/wiki/Battle_of_Breitenfeld_(1631)", n:"蒂利军三万余人，战死七八千，当场被俘六千，次日溃兵又有三千人投降。" },
  ],
  'w:古斯塔夫阵亡': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第八章", q:"Early on the morning of November 16 the Swedish king was in front of Wallenstein's position at Lützen.", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"华伦斯坦分兵，瑞典军于1632年11月16日进攻吕岑。" },
    { b:"席勒《三十年战争史》（Friedrich Schiller, The Thirty Years War）第三卷，英译本", q:"The soldier fired, and the king's left arm was shattered.", u:"https://www.gutenberg.org/cache/epub/6775/pg6775.txt", n:"国王在骑兵冲锋中先中枪，随后阵亡。" },
  ],
  'w:伽利略受审': [
    { b:"宗教裁判所判决书与伽利略悔过书，见 Karl von Gebler, Galileo Galilei and the Roman Curia 第十九章英译", q:"recited it word for word at Rome, in the Convent of Minerva, this twenty-second day of June, 1633.", u:"https://en.wikisource.org/wiki/Galileo_Galilei_and_the_Roman_Curia/Chapter_19", n:"1633年6月22日，伽利略在罗马宣读悔过书，放弃日心说。" },
  ],
  'w:华伦斯坦遇刺': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第九章", q:"The fortress was in the hands of two Scotch officers, Leslie and Gordon.", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"埃格尔由苏格兰军官把守，他们与爱尔兰人巴特勒合谋，1634年2月25日杀死华伦斯坦。" },
    { b:"席勒《三十年战争史》（Friedrich Schiller, The Thirty Years War）第四卷，英译本", q:"absolving the soldiers from all obedience to him.", u:"https://www.gutenberg.org/cache/epub/6775/pg6775.txt", n:"皇帝解除军队对华伦斯坦的服从。" },
  ],
  'w:讷德林根之战': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第九章", q:"On September 6 the attack was made. By the end of the day Horn was a prisoner, and Bernhard was in full retreat", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"1634年9月6日瑞典军惨败，霍恩被俘。" },
    { b:"《大英百科全书》第十一版（1911年）“三十年战争”条", q:"when the Spanish Cardinal Infante joined them with 15,000 men on his way from Italy to the Netherlands, they were invincible.", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Thirty_Years%27_War", n:"西班牙军自意大利北上，与皇帝军会合。" },
  ],
  'w:布拉格和约': [
    { b:"《大英百科全书》第十一版（1911年）“三十年战争”条", q:"wherein all that was Protestant in 1627 was to remain so", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Thirty_Years%27_War", n:"和约订于1635年5月30日，教产以1627年为准，归还教产敕令不再执行。同条记法国于同月先向西班牙宣战。" },
    { b:"席勒《三十年战争史》（Friedrich Schiller, The Thirty Years War）第五卷，英译本", q:"Lusatia was ceded to the Elector of Saxony as a fief of Bohemia", u:"https://www.gutenberg.org/cache/epub/6775/pg6775.txt", n:"萨克森选侯取得卢萨蒂亚。" },
  ],
  'w:维特施托克之战': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第十章", q:"a victory gained on October 4, at Wittstock, by the Swedish general, Baner, the ablest of the successors of Gustavus", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"1636年10月4日巴内尔获胜。" },
    { b:"Steve Murdoch 等, The Battle of Wittstock 1636: Conflicting Reports on a Swedish Victory in Germany（据英文维基百科 Battle of Wittstock 条转引）", u:"https://en.wikipedia.org/wiki/Battle_of_Wittstock", n:"瑞典军渡过多瑟河，绕行敌军侧翼。" },
  ],
  'w:两部书': [
    { b:"《大英百科全书》第十一版（1911年）“笛卡尔”条", q:"The work appeared anonymously at Leiden (published by Jean Maire) in 1637", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Descartes,_René", n:"《方法谈》1637年在莱顿出版。" },
    { b:"宋应星《天工开物》自序", q:"崇禎丁丑孟夏月，奉新宋應星書於", u:"https://zh.wikisource.org/wiki/天工開物/自序", n:"自序写于崇祯十年四月，即1637年，书在同年刊行。" },
  ],
  'w:加泰罗尼亚起事': [
    { b:"J. H. Elliott, The Revolt of the Catalans: A Study in the Decline of Spain (1598–1640)（据英文维基百科 Reapers' War 条转引）", u:"https://en.wikipedia.org/wiki/Reapers%27_War", n:"1640年6月7日起事，总督被杀；1641年1月奉路易十三为巴塞罗那伯爵，26日在蒙特惠奇获胜。" },
    { b:"《大英百科全书》第十一版（1911年）“巴塞罗那”条", q:"In 1640 Barcelona was the centre of the Catalonian rebellion……In 1652 it returned to its allegiance", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Barcelona_(Spanish_city)", n:"巴塞罗那转受法国保护，1652年复归西班牙。" },
  ],
  'w:葡萄牙复国': [
    { b:"《大英百科全书》第十一版（1911年）“葡萄牙”条", q:"on the 1st of December 1640 various strategic points were seized, the few partisans of Spain who attempted resistance were overpowered", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Portugal", n:"1640年12月1日里斯本起事，同月布拉干萨公爵加冕为若昂四世。" },
  ],
  'w:爱尔兰起事': [
    { b:"《约翰·伊夫林日记》（The Diary of John Evelyn）1641年10月", q:"unfortunate for the Irish Rebellion, which broke out on the 23d", u:"https://www.gutenberg.org/cache/epub/41218/pg41218.txt", n:"当时人记起事在1641年10月23日，用英国旧历。" },
    { b:"Nicholas Canny, Making Ireland British 1580–1650（据英文维基百科 Irish Rebellion of 1641 条转引）", u:"https://en.wikipedia.org/wiki/Irish_Rebellion_of_1641", n:"次年天主教徒在基尔肯尼结盟，控制全岛约三分之二。" },
  ],
  'w:英国内战': [
    { b:"《大英百科全书》第十一版（1911年）“大叛乱”条", q:"the raising of King Charles I.’s standard at Nottingham on the 22nd of August 1642", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Great_Rebellion", n:"查理一世于1642年8月22日（英国旧历）竖起王旗。" },
    { b:"Tonio Andrade, How Taiwan Became Chinese（据英文维基百科 Spanish Formosa 条转引）", u:"https://en.wikipedia.org/wiki/Spanish_Formosa", n:"1642年8月荷兰军攻鸡笼，西班牙守军投降。" },
  ],
  'w:路易十四即位': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第十章", q:"Lewis XIII. died on the 14th of May, 1643.……His son and successor, Lewis XIV., was a mere child.", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"1643年5月14日路易十三去世，路易十四继位。" },
    { b:"《清史稿》卷四《世祖本纪一》", q:"丁亥，上即皇帝位於篤恭殿。詔以明年為順治元年", u:"https://zh.wikisource.org/wiki/清史稿/卷4", n:"崇德八年八月二十六日，即1643年10月8日，顺治帝在盛京即位。" },
  ],
  'w:罗克鲁瓦之战': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第十章", q:"The Spaniards……were besieging Rocroy. The command of the French forces was held by the duke of Enghien", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"西班牙军围攻罗克鲁瓦，昂吉安公爵来援。同书记此战在1643年5月19日。" },
    { b:"Spencer C. Tucker, A Global Chronology of Conflict（据英文维基百科 Battle of Rocroi 条转引）", u:"https://en.wikipedia.org/wiki/Battle_of_Rocroi", n:"昂吉安公爵时年二十一岁，法国骑兵绕到敌后，合围西班牙步兵。" },
  ],
  'w:马斯顿荒原': [
    { b:"克伦威尔致沃尔顿信（1644年7月5日），见卡莱尔编《克伦威尔书信演说集》第二十一函", q:"beat all the Prince’s horse. God made them as stubble to our swords.", u:"https://en.wikisource.org/wiki/The_Works_of_Thomas_Carlyle/Volume_6/Letter_21", n:"克伦威尔自述所率骑兵击溃鲁珀特亲王的骑兵。" },
    { b:"《大英百科全书》第十一版（1911年）“大叛乱”条", q:"the Royalists moved out towards Marston Moor (q.v.) on the morning of July 2, 1644.", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Great_Rebellion", n:"战事在1644年7月2日（英国旧历）。" },
  ],
  'w:弗赖堡之战': [
    { b:"加德纳《三十年战争》（S. R. Gardiner, The Thirty Years’ War, 1618–1648）第十章", q:"For three days Enghien led his men to the butchery. At last Mercy, unable to provide food any longer for his troops, effected his retreat.", u:"https://www.gutenberg.org/cache/epub/40082/pg40082.txt", n:"法军连番强攻，伤亡惨重，梅西因缺粮撤退。" },
    { b:"Peter H. Wilson, Europe’s Tragedy: A History of the Thirty Years War（据英文维基百科 Battle of Freiburg 条转引）", u:"https://en.wikipedia.org/wiki/Battle_of_Freiburg", n:"弗赖堡在1644年7月28日失守，法军在8月3日和5日两次强攻。" },
  ],
  'w:纳斯比之战': [
    { b:"克伦威尔致议长伦索尔信（1645年6月14日），见卡莱尔编《克伦威尔书信演说集》第二十九函", q:"at last routed his Army; killed and took about 5,000……We took also about 200 carriages, all he had; and all his guns", u:"https://en.wikisource.org/wiki/The_Works_of_Thomas_Carlyle/Volume_6/Letter_29", n:"当日战报，毙俘约五千，国王的火炮全部被缴。" },
    { b:"卡莱尔编《克伦威尔书信演说集》第二十九函按语", q:"The King’s Carriage was also taken, with a Cabinet and many Royal Autographs in it", u:"https://en.wikisource.org/wiki/The_Works_of_Thomas_Carlyle/Volume_6/Letter_29", n:"国王的密信一并被缴，随后刊印。" },
  ],
  'w:那不勒斯起义': [
    { b:"《大英百科全书》第十一版（1911年）“马萨涅洛”条", q:"The immediate occasion of the latter rising was a new tax on fruit……The outbreak began on the 7th of July 1647", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Masaniello", n:"水果税引发民变，1647年7月7日起事。" },
    { b:"《大英百科全书》第十一版（1911年）“那不勒斯王国”条", q:"the new popular leader, Gennaro Annese, now sought assistance from the French, and invited the duke of Guise to come to Naples.", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Naples,_Kingdom_of", n:"马萨涅洛死后，新首领安内塞请来吉斯公爵。" },
  ],
  'w:普雷斯顿之战': [
    { b:"克伦威尔致议长伦索尔信（1648年8月20日），见卡莱尔编《克伦威尔书信演说集》第六十四函", q:"in all, about Eight-thousand Six-hundred……about two-thousand of the Enemy slain; betwixt eight and nine thousand prisoners", u:"https://en.wikisource.org/wiki/The_Works_of_Thomas_Carlyle/Volume_6/Letter_64", n:"克伦威尔自报兵力八千六百，并称对方两万一千，本图写作约九千人。" },
  ],
  'w:投石党之乱': [
    { b:"《雷斯枢机主教回忆录》（Memoirs of Cardinal de Retz）英译本", q:"On the 26th of August, 1648, the worthy Broussel……In less than two hours there were erected above two hundred barricades", u:"https://www.gutenberg.org/cache/epub/3846/pg3846.txt", n:"作者亲历其事，记高等法院法官布鲁塞尔被捕后，巴黎市民筑起街垒。" },
    { b:"《大英百科全书》第十一版（1911年）“投石党”条", q:"Mazarin returned unopposed in February 1653. The Fronde as a civil war was now over.", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Fronde,_The", n:"内乱到1653年平息，此后王权转强。" },
  ],
  'w:威斯特伐利亚和约': [
    { b:"《明斯特条约》（神圣罗马帝国与法国，1648年10月24日）英译本第六十四条", q:"so establish'd and confirm'd in their antient Rights, Prerogatives, Libertys, Privileges, free exercise of Territorial Right", u:"https://avalon.law.yale.edu/17th_century/westphal.asp", n:"条约确认帝国诸侯的权利与领地主权，订立日期见约末。" },
    { b:"Derek Croxton, Westphalia: The Last Christian Peace（据英文维基百科 Peace of Westphalia 条转引）", u:"https://en.wikipedia.org/wiki/Peace_of_Westphalia", n:"荷兰与西班牙的和约签于1648年1月30日，与10月的和约不是同一件。" },
  ],
  'w:处死国王': [
    { b:"《约翰·伊夫林日记》（The Diary of John Evelyn）1649年1月", q:"The villany of the rebels proceeding now so far as to try, condemn, and murder our excellent King on the 30th of this month", u:"https://www.gutenberg.org/cache/epub/41218/pg41218.txt", n:"当时人记国王受审、定罪，1649年1月30日（英国旧历）被处死。" },
  ],
  'w:克伦威尔征爱尔兰': [
    { b:"克伦威尔致议长伦索尔信（1649年9月17日，都柏林）", q:"I forbade them to spare any that were in arms in the Town: and, I think, that night they put to the sword about 2,000 men", u:"https://en.wikisource.org/wiki/Cromwell_letter_to_William_Lenthall", n:"克伦威尔自述攻破德罗赫达后下令不留持械之人。" },
    { b:"《约翰·伊夫林日记》（The Diary of John Evelyn）1649年10月15日", q:"Came news of Drogheda being taken by the rebels, and all put to the sword", u:"https://www.gutenberg.org/cache/epub/41218/pg41218.txt", n:"消息传到巴黎，伊夫林记为全城被杀。" },
  ],
  'w:伍斯特之战': [
    { b:"《大英百科全书》第十一版（1911年）“大叛乱”条", q:"On the 3rd of September, the anniversary of Dunbar, the programme was carried out exactly.", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Great_Rebellion", n:"1651年9月3日（英国旧历）合围伍斯特，正是邓巴之战一周年。" },
    { b:"《约翰·伊夫林日记》（The Diary of John Evelyn）1651年10月29日", q:"his Majesty's miraculous escape after the fight at Worcester", u:"https://www.gutenberg.org/cache/epub/41218/pg41218.txt", n:"查理二世战败脱身的消息传到巴黎。" },
  ],
  'w:沙丘之战': [
    { b:"《大英百科全书》第十一版（1911年）“法国历史部分”条", q:"A victory in the Dunes by Turenne……the conquest of the Flemish seaboard, were the results (June 1658)", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/France/History", n:"蒂雷纳在1658年6月获胜。" },
    { b:"C. H. Firth, The Last Years of the Protectorate（据英文维基百科 Battle of the Dunes (1658) 条转引）", u:"https://en.wikipedia.org/wiki/Battle_of_the_Dunes_(1658)", n:"战事在6月14日，敦刻尔克归英国，1662年卖给法国。" },
  ],
  'w:比利牛斯条约': [
    { b:"《大英百科全书》第十一版（1911年）“法国历史部分”条", q:"as a chief condition of the peace of the Pyrenees (November 1659). Roussillon and Artois", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/France/History", n:"约定联姻，割让鲁西永与阿图瓦。" },
    { b:"Peter Sahlins, Boundaries: The Making of France and Spain in the Pyrenees（据英文维基百科 Treaty of the Pyrenees 条转引）", u:"https://en.wikipedia.org/wiki/Treaty_of_the_Pyrenees", n:"1659年11月7日签于界河比达索阿河中的费桑岛，由马萨林与路易斯·德阿罗议定。" },
  ],
  'w:王政复辟': [
    { b:"《约翰·伊夫林日记》（The Diary of John Evelyn）1660年5月29日", q:"This day, his Majesty, Charles II. came to London, after a sad and long exile", u:"https://www.gutenberg.org/cache/epub/41218/pg41218.txt", n:"伊夫林目睹查理二世入城，日期用英国旧历。" },
  ],
  'w:皇家学会': [
    { b:"皇家学会会议录首篇备忘（1660年11月28日），见《大英百科全书》第十一版（1911年）“皇家学会”条", q:"mett together at Gresham Colledge to heare Mr Wren’s lecture……something was offered about a designe of founding a Colledge", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Royal_Society,_The", n:"备忘列有到会十二人，日期为1660年11月28日（英国旧历）。同条记1662年7月得特许状。" },
  ],
  'w:圣哥达之战': [
    { b:"《大英百科全书》第十一版（1911年）“蒙特库科利”条", q:"at St Gotthard Abbey, on the Raab, he defeated the Turks so completely that they made a truce for twenty years (Aug. 1, 1664).", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Montecucculi,_Raimondo,_Count_of", n:"1664年8月1日，蒙特库科利在拉布河畔取胜。" },
    { b:"Géza Perjés, The Battle of Szentgotthárd (1664)（据英文维基百科 Battle of Saint Gotthard (1664) 条转引）", u:"https://en.wikipedia.org/wiki/Battle_of_Saint_Gotthard_(1664)", n:"皇帝军、德意志诸侯军与法军合力作战，8月10日订《沃什瓦尔和约》，距此战九天。" },
  ],
  'w:维拉维索萨之战': [
    { b:"《范肖夫人回忆录》（Memoirs of Lady Fanshawe）1665年6月，马德里", q:"the news of the total rout of the King of Spain's army, commanded by the Marquis of Caracena, by the Portuguese.", u:"https://www.gutenberg.org/cache/epub/6064/pg6064.txt", n:"作者是英国驻西班牙大使之妻，当时在马德里听到战报。" },
    { b:"John Childs, The Army of Charles II（据英文维基百科 Battle of Montes Claros 条转引）", u:"https://en.wikipedia.org/wiki/Battle_of_Montes_Claros", n:"葡军中有英国兵约两千人；1668年西班牙承认葡萄牙独立。" },
  ],
  'w:四日海战': [
    { b:"《约翰·伊夫林日记》（The Diary of John Evelyn）1666年6月，希尔内斯", q:"more than half that gallant bulwark of the kingdom miserably shattered, hardly a vessel entire……we lost besides nine or ten more", u:"https://www.gutenberg.org/cache/epub/42081/pg42081.txt", n:"伊夫林亲见残破的英国舰队，记“亲王号”之外又失九艘或十艘。" },
    { b:"Frank L. Fox, The Four Days’ Battle of 1666（据英文维基百科 Four Days' Battle 条转引）", u:"https://en.wikipedia.org/wiki/Four_Days%27_Battle", n:"条中记英军共损失约二十艘，本图取此数，比伊夫林所记为多。" },
  ],
  'w:伦敦大火': [
    { b:"《约翰·伊夫林日记》（The Diary of John Evelyn）1666年9月3日", q:"we beheld that dismal spectacle, the whole city in dreadful flames near the waterside", u:"https://www.gutenberg.org/cache/epub/42081/pg42081.txt", n:"伊夫林在泰晤士河南岸目睹大火，日期用英国旧历。" },
    { b:"《约翰·伊夫林日记》（The Diary of John Evelyn）1665年7月16日", q:"There died of the plague in London this week 1,100; and in the week following, above 2,000.", u:"https://www.gutenberg.org/cache/epub/42081/pg42081.txt", n:"前一年伦敦大疫。" },
  ],
  'w:奇袭梅德韦河': [
    { b:"《佩皮斯日记》（Diary of Samuel Pepys）1667年6月12日", q:"the Dutch have broke the chaine and burned our ships, and particularly \"The Royal Charles,\"", u:"https://www.gutenberg.org/cache/epub/4184/pg4184.txt", n:"海军部官员佩皮斯当日记铁链被冲断、战舰被焚，日期用英国旧历。" },
    { b:"《佩皮斯日记》（Diary of Samuel Pepys）1667年6月13日", q:"hear the sad newes confirmed of the Royall Charles being taken by them", u:"https://www.gutenberg.org/cache/epub/4184/pg4184.txt", n:"次日证实皇家查理号是被荷兰人夺走。" },
  ],
  'w:灾难之年': [
    { b:"《大英百科全书》第十一版（1911年）“英荷战争”条", q:"the dykes were cut and the sluices opened, and Amsterdam was covered by a wide inundation, against which the invader was powerless.", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Dutch_Wars", n:"荷兰人决堤放水，挡住法军。" },
    { b:"Jonathan Israel, The Dutch Republic: Its Rise, Greatness, and Fall 1477–1806（据英文维基百科 Rampjaar 条转引）", u:"https://en.wikipedia.org/wiki/Rampjaar", n:"1672年法国、英国、明斯特与科隆同时来攻，6月放水。" },
  ],
  'w:费尔贝林之战': [
    { b:"《大英百科全书》第十一版（1911年）“费尔贝林”条", q:"the scene of the famous victory gained, on the 18th of June 1675, by the great elector", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Fehrbellin", n:"6月18日为旧历，新历为6月28日。" },
    { b:"Christopher Clark, Iron Kingdom: The Rise and Downfall of Prussia, 1600–1947（据英文维基百科 Battle of Fehrbellin 条转引）", u:"https://en.wikipedia.org/wiki/Battle_of_Fehrbellin", n:"选侯自弗兰肯急行军回师，战后攻入瑞属波美拉尼亚。" },
  ],
  'w:奈梅亨和约': [
    { b:"J. H. W. Verzijl, International Law in Historical Perspective（据英文维基百科 Treaties of Nijmegen 条转引）", u:"https://en.wikipedia.org/wiki/Treaties_of_Nijmegen", n:"法荷和约签于1678年8月10日，法西和约签于9月17日，与皇帝的和约签于1679年2月5日，所割各城见条中。" },
    { b:"《大英百科全书》第十一版（1911年）“法国历史部分”条", q:"culminated at Nijmwegen in fresh acquisitions (1678). Spain had to cede to Louis XIV., Franche Comté", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/France/History", n:"西班牙割让弗朗什孔泰。" },
  ],
  'w:斯特拉斯堡归法': [
    { b:"《大英百科全书》第十一版（1911年）“斯特拉斯堡”条", q:"In 1681, during a time of peace, it was suddenly seized by Louis XIV.", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Strassburg", n:"1681年法军在和平时期突然占领此城。" },
    { b:"John A. Lynn, The Wars of Louis XIV, 1667–1714（据英文维基百科 Louis XIV 条转引）", u:"https://en.wikipedia.org/wiki/Louis_XIV", n:"路易十四设归并法庭，1681年并吞斯特拉斯堡及其他领地。" },
  ],
  'w:迁居凡尔赛': [
    { b:"《大英百科全书》第十一版（1911年）“凡尔赛”条", q:"Louis XIII. often hunted in the woods of Versailles, and built a small pavilion……In 1682 Louis XIV. took up his residence in the chateau.", u:"https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Versailles", n:"原为路易十三的猎庄，1661年起扩建，1682年路易十四迁入。" },
    { b:"Colin Jones, Versailles（据英文维基百科 Palace of Versailles 条转引）", u:"https://en.wikipedia.org/wiki/Palace_of_Versailles", n:"宫廷与政府迁入在1682年5月6日。" },
  ],
  'w:维也纳解围': [
    { b:"索别斯基致王后信（1683年9月13日），当年伦敦刊英译本", q:"Raise the Siege of Vienna, and Leave us Masters of the Field; But also of all their Cannon, and Tents", u:"https://en.wikisource.org/wiki/A_Letter_From_the_King_of_Poland_to_His_Queen._In_Which_is_Incerted_Many_Particulars_Relating_to_the_Victories_Obtained_Against_the_Turks._With_a_Prayer_of_the_Turks_against_the_Christians", n:"波兰国王在战后次日写信报捷。" },
    { b:"《清史稿》卷七《圣祖本纪二》", q:"施琅疏報師入台灣，鄭克塽率其屬劉國軒等迎降，台灣平。", u:"https://zh.wikisource.org/wiki/清史稿/卷7", n:"康熙二十二年八月郑克塽出降，与维也纳解围相隔不到一个月。" },
  ],
});

;
/* 出处：海外大事——东欧北欧、奥斯曼与波斯、中亚与西伯利亚、美洲 */
(() => {
const EB = t => 'https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/' + t.replace(/ /g, '_'), RUS = t => 'https://ru.wikisource.org/wiki/' + t.replace(/ /g, '_'), EN = t => 'https://en.wikipedia.org/wiki/' + t.replace(/ /g, '_'), TCP = a => `https://raw.githubusercontent.com/textcreationpartnership/${a}/master/${a}.xml`, PG = n => `https://www.gutenberg.org/cache/epub/${n}/pg${n}-images.html`;
const eb = t => `《大英百科全书》第十一版（1911）“${t}”条`, bro = t => `《布罗克豪斯与叶夫龙百科词典》“${t}”条`;
const RYC = '里科特《土耳其帝国史，1623—1677》（Paul Rycaut, The History of the Turkish Empire，1680）', COS = '《哥萨克人与哥萨克对波兰战争史》英译本（A Discourse of the Original, Countrey … of the Cossacks，1672）', SUE = '《罗斯基勒条约前后瑞典丹麦战事纪略》（A Narrative of the Principal Actions … betwixt Sueden and Denmark，1677）', BRA = '布拉德福德《普利茅斯垦殖记》（William Bradford, History of Plimoth Plantation）', JES = '帕克曼《十七世纪北美的耶稣会士》（Francis Parkman, The Jesuits in North America in the Seventeenth Century）', LAS = '帕克曼《拉萨尔与大西部的发现》（Francis Parkman, La Salle and the Discovery of the Great West）';
SOURCE({
/* —— 东欧北欧 */
'w:斯托尔博沃和约': [
  { b: bro('Столбовский договор'), q: 'Швеция возвращала Москве Новгород с его областью, но оставляла за собою Ивангород, Яму, Копорье, Орешек, Корелу', u: RUS('ЭСБЕ/Столбовский договор'), n: '瑞典交还诺夫哥罗德，得到英格里亚与凯克斯霍尔姆；同条又说俄国从此与波罗的海隔绝。' },
  { b: 'Ulf Sundberg, Svenska freder och stillestånd 1249–1814（据英文维基百科 Treaty of Stolbovo 条转引）', u: EN('Treaty of Stolbovo'), n: '签约在公历 1617 年 3 月 9 日，瑞典承认米哈伊尔·罗曼诺夫为沙皇。' }],
'w:波军攻莫斯科': [
  { b: '《军事百科全书》（瑟京版，1911—1915）“Деулинское перемирие”条', q: 'После неудач. попытки королевича Владислава вместе с гетм. Сагайдачным взять Москву', u: RUS('ВЭ/ВТ/Деулинское перемирие'), n: '瓦迪斯瓦夫王子与萨海达奇内合攻莫斯科不成，转而议和。' },
  { b: bro('Деулинское перемирие'), q: 'заключено 1 дек. 1618 г. в с. Деулине……отданы города: Смоленск, Дорогобуж, Рославль, Чернигов', u: RUS('ЭСБЕ/Деулинское перемирие'), n: '停战的日期（旧历 12 月 1 日，合公历 11 日）与割让的城市。' }],
'w:切乔拉之败': [
  { b: eb('Zolkiewski, Stanislaus'), q: 'he turned upon the pursuers and was slain after a desperate resistance (6th of October 1620)', u: EB('Zolkiewski, Stanislaus'), n: '茹尔凯夫斯基在撤退途中战死的日期与情形。' },
  { b: 'M. Hrushevsky, The History of the Ukrainian Cossacks, Vol. 1（据英文维基百科 Battle of Cecora (1620) 条转引）', u: EN('Battle of Cecora (1620)'), n: '战事起于 9 月中旬，10 月初全军溃散，科涅茨波尔斯基被俘。' }],
'w:里加陷落': [
  { b: eb('Gustavus II. Adolphus'), q: 'Riga was invested on the 13th of August and surrendered on the 15th of September', u: EB('Gustavus II. Adolphus'), n: '围城与开城的日期，所用为旧历，开城合公历 9 月 25 日。' },
  { b: 'Michael Fredholm von Essen, The Lion from the North（据英文维基百科 Siege of Riga (1621) 条转引）', u: EN('Siege of Riga (1621)'), n: '瑞典军共一万七千八百余人；拉齐维乌的援军被击退。' }],
'w:霍京固守': [
  { b: eb('Chodkiewicz, Jan Karol'), q: 'Here for a whole month the Polish hero held the sultan at bay……the aged grand hetman died of exhaustion in the fortress', u: EB('Chodkiewicz, Jan Karol'), n: '霍德凯维奇守霍京一个月，围城将解时病死营中。' },
  { b: 'M. Hrushevsky, The History of the Ukrainian Cossacks, Vol. 1（据英文维基百科 Battle of Khotyn (1621) 条转引）', u: EN('Battle of Khotyn (1621)'), n: '哥萨克与波兰军同守；战事自 9 月 2 日至 10 月 9 日，双方议和，奥斯曼军退去。' }],
'w:阿尔特马克停战': [
  { b: eb('Gustavus II. Adolphus'), q: 'the conclusion of the six years’ truce of Altmark, which was very advantageous to Sweden', u: EB('Gustavus II. Adolphus'), n: '停战以六年为期，此后古斯塔夫转向德意志。' },
  { b: 'Ulf Sundberg, Svenska freder och stillestånd 1249–1814（据英文维基百科 Truce of Altmark 条转引）', u: EN('Truce of Altmark'), n: '签约在公历 9 月 26 日；瑞典保有里加与道加瓦河以北，并在普鲁士各港收税。' }],
'w:谢因投降': [
  { b: bro('Шеин, Михаил Борисович'), q: 'Ш. был принужден заключить капитуляцию, оставил королю весь свой лагерь, где было 123 орудия', u: RUS('ЭСБЕ/Шеин, Михаил Борисович'), n: '谢因订约投降，留下全部营寨与火炮。' },
  { b: 'Mirosław Nagielski, Diariusz kampanii smoleńskiej Władysława IV 1633–1634（据英文维基百科 Smolensk War 条转引）', u: EN('Smolensk War'), n: '2 月 25 日订降约，3 月 1 日俄军出营；六月订立波利亚诺夫卡和约。' }],
'w:亚速围城': [
  { b: RYC, q: 'despairing to gain the Town……at length they were forced to raise the Siege', u: TCP('A57996'), n: '1641 年奥斯曼军强攻不下，粮尽撤围。' },
  { b: RYC, q: 'resolved to abandon their City……and demolished their Walls, and ruined their Houses', u: TCP('A57996'), n: '沙皇不肯出兵相助，哥萨克毁城撤走，奥斯曼次年收回亚速。' }],
'w:布罗姆瑟布鲁和约': [
  { b: eb('Denmark'), q: 'Denmark surrendered the islands of Oesel and Gotland and the provinces of Jemteland and Herjedal……and Halland for thirty years', u: EB('Denmark'), n: '割让的各地。该条把日期写作 2 月 8 日，本图不取。' },
  { b: 'Peter Englund, Ofredsår（据英文维基百科 Treaty of Brömsebro (1645) 条转引）', u: EN('Treaty of Brömsebro (1645)'), n: '二月开议，8 月 13 日签约，瑞典免缴松德海峡通行税。' }],
'w:赫梅利尼茨基起事': [
  { b: eb('Chmielnicki, Bogdan'), q: 'he annihilated, on the 19th of May, a detached Polish army corps……and on the 26th routed the main Polish army', u: EB('Chmielnicki, Bogdan'), n: '黄水、科尔松两战的先后与日期。黄水之战另有 5 月 16 日结束一说，都在五月。' },
  { b: 'Orest Subtelny, Ukraine: A History（据英文维基百科 Khmelnytsky Uprising 条转引）', u: EN('Khmelnytsky Uprising'), n: '起事遍及乌克兰，哥萨克由此建立酋长国。' }],
'w:别列斯捷奇科': [
  { b: COS, q: 'disturbed and frighted him so much, that he thought not farther of any thing but retreating', u: TCP('A32797'), n: '波兰军一炮打中鞑靼可汗身边的将官，可汗随即撤走。' },
  { b: bro('Берестечко'), q: 'польский король Ян Казимир одержал победу над войском Хмельницкого и прибывшими ему на помощь татарами', u: RUS('ЭСБЕ/Берестечко'), n: '1651 年波兰国王战胜哥萨克与鞑靼联军。' }],
'w:哥萨克归俄': [
  { b: eb('Chmielnicki, Bogdan'), q: 'Chmielnicki took the oath of allegiance to the tsar', u: EB('Chmielnicki, Bogdan'), n: '赫梅利尼茨基向沙皇宣誓归附。该条把日期写作 2 月 19 日，本图取会盟宣誓的 1 月。' },
  { b: 'Serhii Plokhy, The Gates of Europe: A History of Ukraine（据英文维基百科 Pereiaslav Agreement 条转引）', u: EN('Pereiaslav Agreement'), n: '佩列亚斯拉夫会盟在 1654 年 1 月，俄国与波兰随后开战。' }],
'w:瑞典军入波兰': [
  { b: eb('Charles X. (King of Sweden)'), q: 'the Swedes entered Warsaw without opposition and occupied the whole of Great Poland. The Polish king, John Casimir, fled to Silesia', u: EB('Charles X. (King of Sweden)'), n: '大波兰贵族先降，华沙不战而下，国王逃往西里西亚。' },
  { b: 'Robert I. Frost, After the Deluge: Poland-Lithuania and the Second Northern War, 1655–1660（据英文维基百科 Deluge (history) 条转引）', u: EN('Deluge (history)'), n: '瑞典军 9 月 8 日入华沙，10 月取克拉科夫，波兰人称为“大洪水”。' }],
'w:光明山守城': [
  { b: eb('Charles X. (King of Sweden)'), q: 'the fortress-monastery of Czenstochowa, but the place was heroically defended……compelled to retire with great loss', u: EB('Charles X. (King of Sweden)'), n: '瑞典军围攻修道院不下而退，波兰人心由此振起。该条说围城七十天。' },
  { b: 'Zwycięstwa Oręża Polskiego: Obrona Jasnej Góry，波兰《共和国报》2006 年 5 月 6 日（据英文维基百科 Siege of Jasna Góra 条转引）', u: EN('Siege of Jasna Góra'), n: '围城自 11 月 18 日至 12 月 27 日，共四十天，本图取此说。' }],
'w:踏冰过海峡': [
  { b: SUE, q: 'marching over the ice into Funen, with horse, foot', u: TCP('A50498'), n: '严寒封冻，瑞典国王率马步炮兵踏冰渡过小贝尔特海峡。' },
  { b: eb('Charles X. (King of Sweden)'), q: 'the more circuitous route from Svendborg, by the islands of Langeland, Laaland and Falster', u: EB('Charles X. (King of Sweden)'), n: '再经朗厄兰、洛兰等岛渡过大贝尔特海峡。该条记 1 月 30 日出发，为旧历，合公历 2 月 9 日。' }],
'w:哥本哈根守城': [
  { b: SUE, q: 'the Suede was repulsed with great slaughter, the rest of his men disordered, the Engins broken, and the whole Enterprise confounded', u: TCP('A50498'), n: '1659 年 2 月瑞典军夜攻哥本哈根失败。' },
  { b: SUE, q: 'the much expected Dutch Fleet began to appear, consisting of thirty eight men of War', u: TCP('A50498'), n: '1658 年 10 月荷兰舰队载援兵与粮食到达。' }],
'w:大瓦代伊陷落': [
  { b: RYC, q: 'recovered Varadin; where after 18. Days distemper', u: TCP('A57996'), n: '拉科齐战败负伤，退回大瓦代伊，十八天后去世。' },
  { b: RYC, q: 'on the 17th. of August, and on the 20th. the Garison marched freely out', u: TCP('A57996'), n: '守军订约交城的日期，所用为旧历，订约合公历 8 月 27 日。' }],
'w:尼康去职': [
  { b: eb('Nikon'), q: 'On the 12th of December the council pronounced Nikon guilty……confirmed all his reforms and anathematized all who should refuse', u: EB('Nikon'), n: '1666 年教会大会罢免尼康，同时确认新礼。旧历 12 月 12 日合公历 22 日。' }],
'w:安德鲁索沃停战': [
  { b: '《军事百科全书》（瑟京版，1911—1915）“Андрусовское перемирие”条', q: 'было заключено 30 янв. 1667 г.……кроме Киева, уступленного Москве на два года……Перемирие было заключено на 13 лет и 6 мес.', u: RUS('ВЭ/ВТ/Андрусовское перемирие'), n: '签约日期（合公历 2 月 9 日）、停战年限与基辅暂交两年。' }],
'w:霍京大捷': [
  { b: RYC, q: 'the Poles became Masters of the strong Fortress of Chotin', u: TCP('A57996'), n: '波兰军大胜之后取得霍京；同处记奥斯曼军死者约二万五千人。' },
  { b: eb('John III. Sobieski'), q: 'his brilliant victory over an immense Turkish host at Khotin (Nov. 10, 1673)', u: EB('John III. Sobieski'), n: '会战日期，另有 11 月 11 日一说；次年索别斯基当选国王。' }],
'w:隆德之战': [
  { b: eb('Charles XI.'), q: 'on the 4th of December, on the tableland of Helgonabäck, near Lund, the young Swedish monarch defeated Christian V. of Denmark', u: EB('Charles XI.'), n: '会战日期（合公历 12 月 14 日）与胜负；同条说参战者死伤过半。' }],
'w:奇吉林陷落': [
  { b: bro('Чигиринские походы'), q: '9-го к Чигирину подошла армия визиря Кара-Мустафы……Ночью, по приказанию Ромодановского, была зажжена и уцелевшая часть Чигирина', u: RUS('ЭСБЕ/Чигиринские походы'), n: '围城自旧历 7 月 9 日起，8 月 11 日夜守军焚城撤出，合公历 8 月 21 日。' }],
'w:彼得即位': [
  { b: bro('Петр I Алексеевич Великий'), q: '27 апреля толпа……выкрикнула царем П., обойдя его старшего брата Иоанна', u: RUS('ЭСБЕ/Петр I Алексеевич Великий'), n: '费奥多尔死后彼得先被立为沙皇，旧历 4 月 27 日合公历 5 月 7 日；同条记他生于旧历 1672 年 5 月 30 日，当时将满十岁。' },
  { b: '《清史稿》卷一百五十三《邦交志一》', q: '據雅克薩、尼布楚二地，樹木城居之，侵擾諸部……毀其城，兵退而羅刹復城之', u: 'https://zh.wikisource.org/wiki/清史稿/卷153', n: '俄国人占据雅克萨，城毁之后又重新筑城。该书系于崇德四年，本图所说的重占在康熙初年。' }],
'w:特克伊据上匈牙利': [
  { b: eb('Thököly, Imre'), q: 'who recognized him as prince of Upper Hungary……In the course of the same year Thököly captured fortress after fortress', u: EB('Thököly, Imre'), n: '1682 年苏丹承认特克伊为上匈牙利君主，他当年连取各城。' }],

/* —— 奥斯曼与波斯 */
'w:霍尔木兹之战': [
  { b: eb('Hormuz'), q: 'the Portuguese, after a gallant defence of ten weeks, surrendered', u: EB('Hormuz'), n: '英国船助波斯围攻，葡萄牙人守十周后投降。该条记投降在 5 月 1 日。' },
  { b: 'Nielsen, The Fall of Ormuz（据英文维基百科 Anglo-Persian capture of Hormuz 条转引）', u: EN('Anglo-Persian capture of Hormuz'), n: '守军 4 月 22 日哗变，次日交城，领兵的是伊玛目库利汗。这里用的是英国旧历，交城合公历 5 月 3 日。' }],
'w:奥斯曼二世被弑': [
  { b: '诺尔斯《土耳其史》里科特续编本（Knolles & Rycaut, The Turkish History，1687）', q: 'sent him away Prisoner to the seven Towers, under good Guard', u: TCP('A47555'), n: '近卫军废黜奥斯曼二世，押往七塔堡，穆斯塔法复位；同处接记新任大维齐尔在狱中把他绞死。' },
  { b: 'Baki Tezcan, The Second Ottoman Empire（据英文维基百科 Osman II 条转引）', u: EN('Osman II'), n: '奥斯曼二世生于 1604 年 11 月，1622 年 5 月 20 日死，时年十七岁。' }],
'w:阿拔斯取巴格达': [
  { b: RYC, q: 'the Persian King conquered the City and Province of Bagdat or Babylon', u: TCP('A57996'), n: '巴格达守将叛离苏丹之时，波斯国王攻取该城与全省；同书接记奥斯曼军来攻不克。' },
  { b: 'David Blow, Shah Abbas: The Ruthless King Who Became an Iranian Legend（据英文维基百科 Capture of Baghdad (1624) 条转引）', u: EN('Capture of Baghdad (1624)'), n: '城破在 1624 年 1 月 14 日。里科特书前后所记年份不一，本图取此说。' }],
'w:国王广场建成': [
  { b: 'Stephen P. Blake, Half the World: The Social Architecture of Safavid Isfahan, 1590–1722（据英文维基百科 Naqsh-e Jahan Square 条转引）', u: EN('Naqsh-e Jahan Square'), n: '广场营建于 1598 至 1629 年，四周为清真寺、阿里卡普宫与大巴扎。' }],
'w:埃王驱逐耶稣会士': [
  { b: eb('Abyssinia'), q: 'the accession of his son Fasilidas in 1633, they were all sent out of the country', u: EB('Abyssinia'), n: '法西利达斯即位后把耶稣会士全部驱逐。苏塞尼奥斯退位，本图取 1632 年之说。' }],
'w:禁烟禁咖啡馆': [
  { b: RYC, q: 'he not only ruined the Taverns and Tabaco-shops, but forbid Coffee-houses, and other idle places of concourse', u: TCP('A57996'), n: '穆拉德四世关闭烟铺与咖啡馆，因为那里常有人议论谋乱。' },
  { b: RYC, q: 'by any person whatsoever he forbid upon pain of death', u: TCP('A57996'), n: '吸烟者处死。' }],
'w:穆拉德取埃里温': [
  { b: RYC, q: 'at the end of nine days the City was surrendred to the Sultan', u: TCP('A57996'), n: '埃里温开城归降。里科特记围城九日，下一条所记为十余日，本图取后者。' },
  { b: 'Erhan Afyoncu, A Short History of the Ottoman Empire（据英文维基百科 Siege of Erivan (1635) 条转引）', u: EN('Siege of Erivan (1635)'), n: '7 月 26 日至 8 月 8 日围城，随后攻入大不里士，毁城而还。' }],
'w:奥斯曼退出也门': [
  { b: 'R. B. Serjeant & R. Lewcock, Ṣan‘ā’: An Arabian Islamic City（据英文维基百科 Al-Mu’ayyad Muhammad 条转引）', u: EN("Al-Mu'ayyad Muhammad"), n: '1629 年伊玛目得萨那，1635 年奥斯曼军再败后交出扎比德与穆哈。' },
  { b: 'Gábor Ágoston & Bruce Masters, Encyclopedia of the Ottoman Empire（据英文维基百科 Yemen Eyalet 条转引）', u: EN('Yemen Eyalet'), n: '到 1636 年奥斯曼人全部退出也门。' }],
'w:巴格达易手': [
  { b: RYC, q: 'entred the Town by force of Arms……when the Royal Standard of the Turks was planted in this City', u: TCP('A57996'), n: '1638 年 12 月奥斯曼军攻入巴格达。里科特记为 22 日，另一说为 25 日。' },
  { b: eb('Murad'), q: 'the capture of Bagdad (1638) and the conclusion of an honourable peace (May 7, 1639)', u: EB('Murad'), n: '穆拉德四世亲征取巴格达，次年议和。' }],
'w:祖哈布条约': [
  { b: 'Selçuk Akşin Somel, Historical Dictionary of the Ottoman Empire（据英文维基百科 Treaty of Zuhab 条转引）', u: EN('Treaty of Zuhab'), n: '1639 年 5 月 17 日订约，结束 1623 年以来的战争，划定两国边界。' },
  { b: eb('Murad'), q: 'the conclusion of an honourable peace (May 7, 1639)', u: EB('Murad'), n: '旧历 5 月 7 日合公历 17 日。' }],
'w:克里特战争': [
  { b: eb('Crete'), q: 'in that year they landed with an army of 50,000 men, and speedily reduced the important city of Canea', u: EB('Crete'), n: '1645 年奥斯曼军登陆克里特，先取干尼亚。' },
  { b: 'Kenneth M. Setton, Venice, Austria, and the Turks in the Seventeenth Century（据英文维基百科 Cretan War (1645–1669) 条转引）', u: EN('Cretan War (1645–1669)'), n: '舰队到达克里特在 1645 年 6 月 23 日。' }],
'w:易卜拉欣被废': [
  { b: RYC, q: 'whether that according to their Law, Sultan Ibrahim as a Fool, and a Tyrant……ought not to be deposed', u: TCP('A57996'), n: '1648 年 8 月近卫军与教长合谋废黜易卜拉欣，教长答称应废。' }],
'w:马斯喀特易手': [
  { b: 'Frederick Charles Danvers, The Portuguese in India, Vol. 2（据英文维基百科 Siege of Muscat (1650) 条转引）', u: EN('Siege of Muscat (1650)'), n: '1650 年 1 月苏尔坦·本·赛义夫取马斯喀特，葡萄牙残部投降。' }],
'w:科普鲁律掌权': [
  { b: RYC, q: 'he being a Person of eighty years of Age, and of long experience in Affairs……and this was that famous Kuperlee', u: TCP('A57996'), n: '科普鲁律出任大维齐尔时年约八十。' },
  { b: eb('Kuprili'), q: 'He accepted office only on condition of being allowed a free hand', u: EB('Kuprili'), n: '1656 年受命，以专断之权为就任的条件。' }],
'w:萨巴泰·泽维改宗': [
  { b: RYC, q: 'the Stake was ready at the Gate of the Seraglio to impale him……that he was contented to turn Turk', u: TCP('A57996'), n: '苏丹令他在处死与改宗之间选择，他当场改宗。里科特与此事同时，曾任英国驻士麦那领事。' }],
'w:干地亚投降': [
  { b: RYC, q: 'on the 27th of September the City was consigned; all the Inhibitants departed thence', u: TCP('A57996'), n: '1669 年 9 月 27 日威尼斯守军交城，居民尽数离去。' },
  { b: eb('Crete'), q: 'This was the longest siege on record, having been protracted for more than twenty years', u: EB('Crete'), n: '围城起于 1648 年，前后二十余年。' }],

/* —— 中亚与西伯利亚 */
'w:土尔扈特西迁': [
  { b: '《清史稿》卷五百二十三《藩部六》', q: '和鄂爾勒克惡之，挈族走俄羅斯，牧額濟勒河，俄羅斯因稱為己屬', u: 'https://zh.wikisource.org/wiki/清史稿/卷523', n: '和鄂尔勒克率部西迁，游牧于伏尔加河（额济勒河）。' },
  { b: bro('Калмыки'), q: 'В XVII веке они двинулись на север, и в 1630 г. авангард их достиг берегов Волги', u: RUS('ЭСБЕ/Калмыки'), n: '前部到达伏尔加河的年份。' }],
'w:俄国人到勒拿河': [
  { b: bro('Якутск'), q: 'первоначально был основан в 1632 г.……под предводительством сотника Петра Бекетова', u: RUS('ЭСБЕ/Якутск'), n: '1632 年别克托夫率哥萨克建雅库茨克城寨。' }],
"w:俄人抵达贝加尔湖西岸":[{"b":"俄罗斯地理学会所引伊万诺夫报告","u":"https://rgo.ru/activity/redaction/news/374-goda-nazad-otkryli-baykal/","n":"报告载1643年7月抵达湖岸。该文还列有1636年的编年史记载。"},{"b":"伊尔库茨克市历史博物馆，伊万诺夫一行的路线","u":"https://irkmuseum.ru/archives/11235","n":"由上勒拿河一带抵达奥尔洪岛对岸，越岭路线为示意。"}],
"w:俄队侵入精奇里江":[{"b":"黑龙江省人民政府《达斡尔族》","u":"https://hlj.gov.cn/hlj/c108504/202503/c00_31820375.shtml","n":"1643年俄队侵入精奇里江流域，达斡尔人抵抗。"},{"b":"格·费·米勒《黑龙江沿岸地区史》，1757年7月，第7至9页","u":"https://www.vostlit.info/Texts/rus16/Miller_11/text3.htm","n":"自雅库茨克出发，沿阿尔丹河、乌丘尔河等河谷行进，冬季翻山。行进线为示意。"}],
"w:波雅尔科夫沿黑龙江东下":[{"b":"格·费·米勒《黑龙江沿岸地区史》，1757年7月，第9至13页","u":"https://www.vostlit.info/Texts/rus16/Miller_11/text3.htm","n":"沿结雅河南下、黑龙江沿岸村落和返程。"},{"b":"《太平洋北部百科》波雅尔科夫条","u":"https://npacific.ru/np/library/encicl/16/0013.htm","n":"1644年沿结雅河及黑龙江顺流而下，在河口一带越冬。河段依底图示意。"}],
'w:看见太平洋': [
  { b: 'James Gibson, Russian Occupance of the Far East, 1639–1750（据英文维基百科 Ivan Moskvitin 条转引）', u: EN('Ivan Moskvitin'), n: '1639 年莫斯克温一行三十余人到达鄂霍次克海，为俄国人首次到太平洋。' }],
'w:蒙古卫拉特法典': [
  { b: bro('Калмыки'), q: 'в 1640 г. Хо-урлюк ездил в Чжунгарию на сейм князей', u: RUS('ЭСБЕ/Калмыки'), n: '1640 年各部首领会盟，远在西边的和鄂尔勒克也前去赴会。' },
  { b: '《清史稿》卷二《太宗本纪一》', q: '蒙古十六國四十九貝勒以三體表文詣闕請上尊號', u: 'https://zh.wikisource.org/wiki/清史稿/卷2', n: '1636 年漠南蒙古十六部已归附清朝。' }],
'w:奥尔布拉克之战': [
  { b: 'Audrey Burton, The Bukharans: A Dynastic, Diplomatic and Commercial History 1550–1702（据英文维基百科 Battle of Orbulaq 条转引）', u: EN('Battle of Orbulaq'), n: '1643 年扬吉尔汗掘壕用火枪据守，布哈拉的雅兰图什率援军到达，准噶尔军败退。' }],
'w:绕过亚洲东端': [
  { b: bro('Дежнев, Семен'), q: 'Она вышла в море в числе 90 чел., на шести кочах……в начале сентября вступили в Берингов пролив', u: RUS('ЭСБЕ/Дежнев, Семен'), n: '1648 年杰日尼奥夫一行乘六船出海，九月绕过亚洲东端。' },
  { b: bro('Дежнев, Семен'), q: 'на среднем течении р. Анадырь, было устроено зимовье, назв. потом Анадырским острогом', u: RUS('ЭСБЕ/Дежнев, Семен'), n: '次年余众在阿纳德尔河中游筑过冬的寨子。' }],
'w:拉辛起事': [
  { b: bro('Разин, Степан Тимофеевич'), q: 'В первых числах сентября Р. дошел до Симбирска……1-го октября между Барятинским и Р. произошло первое сражение', u: RUS('ЭСБЕ/Разин, Степан Тимофеевич'), n: '拉辛围辛比尔斯克，十月初被巴里亚京斯基击败。' },
  { b: bro('Разин, Степан Тимофеевич'), q: 'он был публично казнен 6-го июня 1671 года', u: RUS('ЭСБЕ/Разин, Степан Тимофеевич'), n: '在莫斯科处死的日期，为旧历。' }],

/* —— 美洲 */
'w:首批黑人到弗吉尼亚': [
  { b: '约翰·史密斯《弗吉尼亚通史》（John Smith, The Generall Historie of Virginia，1624）', q: 'About the last of August came in a dutch man of warre that sold us twenty Negars', u: PG(56347), n: '1619 年 8 月底到船并卖出二十人。当时人称为荷兰船，实为持荷兰执照的英国私掠船白狮号。' },
  { b: 'Martha W. McCartney, Documentary History of Jamestown Island（据英文维基百科 First Africans in Virginia 条转引）', u: EN('First Africans in Virginia'), n: '这批人是白狮号从葡萄牙奴隶船上劫来的安哥拉人。' }],
'w:五月花号': [
  { b: BRA, q: 'they fell with that land which is called Cape Cod; the which being made & certainly knowne to be it, they were not a litle joyfull', u: PG(24950), n: '五月花号到达科德角。书中记为旧历 11 月 11 日，合公历 21 日。' },
  { b: 'Nathaniel Philbrick, Mayflower: A Story of Courage, Community, and War（据英文维基百科 Mayflower 条转引）', u: EN('Mayflower'), n: '乘客一百零二人。' }],
'w:波瓦坦人袭击移民': [
  { b: '沃特豪斯《弗吉尼亚殖民地情形报告》（Edward Waterhouse, A Declaration of the State of the Colony and Affaires in Virginia，1622）', q: 'that fatall Friday morning, there fell vnder the bloudy and barbarous hands……three hundred forty seuen men, women, and children', u: TCP('A14803'), n: '死者三百四十七人。事在英国旧历 1622 年 3 月 22 日。' }],
'w:截获珍宝船队': [
  { b: eb('Heyn, Pieter Pieterzoon'), q: 'In the month of September of that year he made himself famous……by the capture of the fleet which was bringing the bullion', u: EB('Heyn, Pieter Pieterzoon'), n: '1628 年 9 月海恩截获西班牙运银船队。' },
  { b: 'George Edmundson, History of Holland；The Cambridge Modern History, Vol. 4（据英文维基百科 Battle in the Bay of Matanzas 条转引）', u: EN('Battle in the Bay of Matanzas'), n: '白银十七万七千余磅，约合八万公斤，全部货物值一千一百五十余万荷兰盾。' }],
'w:荷兰人取伯南布哥': [
  { b: '瓦尔登堡致荷兰联省议会书（Two Memorable Relations，1630，英译）', q: 'Which resolution was accordingly put in execution upon the 15 day of February last', u: TCP('A14914'), n: '陆军统将自述 1630 年 2 月 15 日进攻伯南布哥，随后取奥林达。' },
  { b: 'Robert M. Levine 等编 The Brazil Reader: History, Culture, Politics（据英文维基百科 Siege of Recife (1630) 条转引）', u: EN('Siege of Recife (1630)'), n: '伯南布哥产糖最富；2 月 16 日奥林达陷落，3 月 3 日累西腓陷落。' }],
'w:哈佛学院': [
  { b: eb('Harvard University'), q: 'In 1636 the General Court of the colony voted £400 towards “a schoale or colledge,”', u: EB('Harvard University'), n: '马萨诸塞议会拨款四百镑兴学。' },
  { b: 'Samuel Eliot Morison, The Founding of Harvard College（据英文维基百科 History of Harvard University 条转引）', u: EN('History of Harvard University'), n: '1639 年以捐出遗产与藏书的约翰·哈佛命名。' }],
'w:佩科特战争': [
  { b: BRA, q: 'It was conceived they thus destroyed about 400. at this time. It was a fearfull sight to see them thus frying in ye fyer', u: PG(24950), n: '英军焚寨，寨中约四百人丧生；他书所记有多至七百人的。' }],
'w:姆博罗雷之战': [
  { b: 'Félix Luna, Conflictos y armonías en la historia argentina（据西班牙文维基百科 Batalla de Mbororé 条转引）', u: 'https://es.wikipedia.org/wiki/Batalla_de_Mbororé', n: '1641 年 3 月 11 日，瓜拉尼人击溃乘独木舟而来的圣保罗旗手队。' }],
'w:瓜拉拉皮斯之战': [
  { b: 'Charles R. Boxer, The Dutch in Brazil, 1624–1654（据英文维基百科 Second Battle of Guararapes 条转引）', u: EN('Second Battle of Guararapes'), n: '1649 年 2 月 19 日葡属巴西军第二次在瓜拉拉皮斯大败荷军。' }],
'w:易洛魁攻灭休伦': [
  { b: JES, q: 'a thousand Iroquois, chiefly Senecas and Mohawks, had taken the war-path……in the middle of March they entered the heart of the Huron country', u: PG(6933), n: '出兵人数与部落，以及 1649 年 3 月突入休伦地区。' },
  { b: JES, q: 'Brébeuf was led apart, and bound to a stake', u: PG(6933), n: '3 月 16 日布雷伯夫被俘，随即处死。' }],
'w:波托西改币': [
  { b: 'Kris Lane, Corrupción y dominación colonial: El gran fraude a la Casa de la Moneda de Potosí en 1649（据英文维基百科 Great Potosí Mint Fraud of 1649 条转引）', u: EN('Great Potosí Mint Fraud of 1649'), n: '国王派员彻查，主犯处死；1652 年 1 月总督下令旧币折价回炉，3 月起铸新币。' }],
'w:英国取牙买加': [
  { b: eb('Jamaica'), q: 'an expedition under Admirals Penn and Venables succeeded in capturing and holding Jamaica in 1655', u: EB('Jamaica'), n: '克伦威尔派佩恩与维纳布尔斯取牙买加。该条说西班牙人 1658 年撤尽，本图取 1660 年之说。' },
  { b: 'N. A. M. Rodger, The Command of the Ocean（据英文维基百科 Invasion of Jamaica 条转引）', u: EN('Invasion of Jamaica'), n: '1655 年 4 月先攻圣多明各受挫，5 月转取牙买加。' }],
'w:纽约': [
  { b: '登顿《纽约简述》（Daniel Denton, A Brief Description of New-York，1670）', q: 'of the Honourable Coll. Nicholls sent thither Deputy to His Highness', u: TCP('A35692'), n: '尼科尔斯奉约克公爵之命接管其地。' },
  { b: 'G. C. Lee & F. N. Thorpe, The History of North America, Vol. 4（据英文维基百科 Conquest of New Netherland 条转引）', u: EN('Conquest of New Netherland'), n: '1664 年英国舰队兵临新阿姆斯特丹，荷兰人订约交出，改名纽约。' }],
'w:摩根取巴拿马': [
  { b: '埃斯克默兰《巴拿马的海盗》（A. O. Exquemelin, The Pirates of Panama，英译本）', q: 'the fire increased so, that before night the greatest part of the city was in a flame', u: PG(26690), n: '摩根入城当日全城起火；同书记他率一千二百人自查格雷斯堡出发。' }],
'w:菲利普王之战': [
  { b: '英克里斯·马瑟《新英格兰印第安人之乱述略》（Increase Mather, A Relation of the Troubles which have hapned in New-England，1677）', q: 'after the Fort fight, Decemb. 19. 1675', u: TCP('N00179'), n: '攻纳拉干西特寨的日期，所用为英国旧历。' },
  { b: '哈伯德《新英格兰与印第安人战事记》（William Hubbard, A Narrative of the Troubles with the Indians in New-England，1677）', q: 'With Philip at this time fell five of his trustiest Followers……This was done August 12. 1676', u: TCP('N00171'), n: '菲利普王战死的日期。' }],
'w:培根起事': [
  { b: '斯塔纳德《培根起事始末》（Mary Newton Stanard, The Story of Bacon’s Rebellion，1907）', q: 'all that remained of Jamestown was a memory, a heap of ashes, and a smoke-stained church tower', u: PG(36410), n: '起事者焚毁詹姆斯敦；同书记培根于 1676 年 10 月病死。' }],
'w:帕尔马雷斯议和': [
  { b: 'R. K. Kent, Palmares: An African State in Brazil（据英文维基百科 Ganga Zumba 条转引）', u: EN('Ganga Zumba'), n: '1678 年甘加·宗巴接受伯南布哥总督的和约。' },
  { b: 'Stuart Schwartz, Slaves, Peasants and Rebels（据英文维基百科 Palmares (quilombo) 条转引）', u: EN('Palmares (quilombo)'), n: '余部继续抵抗，到 1694 年才被攻灭。' }],
'w:普韦布洛起义': [
  { b: eb('New Mexico'), q: 'Over 400 Spaniards were massacred, and the remnant, after enduring a siege in Santa Fé, fled southward', u: EB('New Mexico'), n: '死者人数、圣菲被围与余众南撤；同条记西班牙人 1692 年重返。' },
  { b: 'Charles Wilson Hackett, Revolt of the Pueblo Indians of New Mexico and Otermín’s Attempted Reconquest（据英文维基百科 Pueblo Revolt 条转引）', u: EN('Pueblo Revolt'), n: '1680 年 8 月起事，死者中有方济各会传教士二十一人。' }],
'w:拉萨尔到墨西哥湾': [
  { b: LAS, q: 'Louis Le Grand, Roy De France Et De Navarre, Règne; Le Neuvième Avril, 1682', u: PG(40143), n: '拉萨尔在河口立柱所刻的文字，日期为 1682 年 4 月 9 日。' },
  { b: LAS, q: 'in the name of his Majesty and of his successors to the crown, possession of this country of Louisiana', u: PG(40143), n: '占领文告宣布其地归法国，称路易斯安那。' }],
});
})();

;
/* 出处：海外大事中日本朝鲜、南亚、东南亚、非洲、中国各条 */
SOURCE({
  'w:福岛正则改易': [
    { b:'《大日本野史》卷一百八十三《福岛正则传》', q:'六月有罪國除削籍先是正則請修築城壁……正則忤命。大增築櫓壁', u:'https://zh.wikisource.org/wiki/大日本野史/卷一百八十三', n:'元和五年（1619）六月，福岛正则因违命修城被除封。同传载其原领安艺、备后四十九万八千二百石，改封地在信浓川中岛与越后鱼沼。' },
  ],
  'w:元和大殉教': [
    { b:'默多克《日本史》第二卷（James Murdoch, A History of Japan, 1903）', q:'thirty Christians were beheaded, and twenty-five others, among them nine foreign priests, literally roasted to death', u:'https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt', n:'1622年9月10日斩首三十人，火刑二十五人，合计五十五人。' },
  ],
  'w:仁祖反正': [
    { b:'《朝鲜王朝实录·仁祖实录》元年三月十三日', q:'上擧義兵，奉王大妃復位，以大妃命，卽位于慶運宮，廢光海君，放于江華', u:'https://zh.wikisource.org/wiki/朝鮮王朝實錄/仁祖實錄/元年', n:'三月十三日即公历1623年4月12日，仁祖起兵即位，光海君被废。' },
  ],
  'w:参觐交代': [
    { b:'默多克《日本史》第二卷（James Murdoch, A History of Japan, 1903）', q:'feudatories were to come to Yedo in the fourth month of every year alternately. In accordance with that law, in July, 1635', u:'https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt', n:'大名每年四月轮流到江户，1635年起施行。' },
  ],
  'w:岛原之乱': [
    { b:'默多克《日本史》第二卷（James Murdoch, A History of Japan, 1903）', q:'December 12th, 1637, broke out that Shimabara rebellion which was to be the occasion of the cessation of all communication', u:'https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt', n:'起事日期，以及此后断绝葡萄牙人贸易。' },
    { b:'默多克《日本史》第二卷（James Murdoch, A History of Japan, 1903）', q:'The massacre of April 12th, 1638, practically extirpated Christianity in Japan for more than two centuries', u:'https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt', n:'1638年4月12日原城陷落，起事者被杀。' },
  ],
  'w:锁国令': [
    { b:'默多克《日本史》第二卷（James Murdoch, A History of Japan, 1903）', q:'when Almeyda with two vessels arrived in 1639, he was allowed to do no trade, ordered to sail with the first fair wind', u:'https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt', n:'1639年葡萄牙船被遣回，并带回禁止来航的命令。' },
  ],
  'w:荷兰商馆迁出岛': [
    { b:'肯普弗《日本志》第二卷（Engelbert Kaempfer, The History of Japan, 1906年重印本）', q:'in the year 1641, soon after the total expulsion of the Portuguese, orders were sent us to quit our old factory at Firando', u:'https://archive.org/stream/historyofjapanto02kaem/historyofjapanto02kaem_djvu.txt', n:'肯普弗曾任出岛商馆医师，所记为1641年奉命由平户迁出。下文说明该岛原为葡萄牙人而筑。' },
  ],
  'w:庆安之变': [
    { b:'默多克《日本史》第三卷（James Murdoch, A History of Japan, 1926）', q:'A great Ronin conspiracy had been in train for years, and the night of the following tenth, if windy', u:'https://archive.org/stream/historyofjapan03murd/historyofjapan03murd_djvu.txt', n:'浪人密谋多年，已约定起事的夜晚，举事前三天左右泄露。首领为由比正雪与丸桥忠弥。' },
    { b:'日文维基百科“慶安の変”条（所列参考书有石川恒太郎《日本浪人史》，1980年）', u:'https://ja.wikipedia.org/wiki/慶安の変', n:'七月二十六日（公历1651年9月10日）由比正雪在骏府被围自尽。' },
  ],
  'w:明历大火': [
    { b:'默多克《日本史》第三卷（James Murdoch, A History of Japan, 1926）', q:'In the great fire of 1657, when as many as 1,200 streets of the mercantile quarter of Yedo were swept by the flames', u:'https://archive.org/stream/historyofjapan03murd/historyofjapan03murd_djvu.txt', n:'1657年大火焚毁商民街町一千二百条。下文记旗本宅七百所、大名宅邸五百余所同时烧毁。' },
    { b:'日文维基百科“明暦の大火”条（所列参考书有《東京市史稿》市街篇第七）', u:'https://ja.wikipedia.org/wiki/明暦の大火', n:'1657年3月2日至4日连烧三日，江户城天守焚毁，此后未再重建。' },
  ],
  'w:沙牟奢允之战': [
    { b:'默多克《日本史》第三卷（James Murdoch, A History of Japan, 1926）', q:'in 1669, there was a sudden explosion. The Ainu organized themselves for a great effort, rose in desperate revolt', u:'https://archive.org/stream/historyofjapan03murd/historyofjapan03murd_djvu.txt', n:'1669年阿伊努各部联合起事。此书记移民被杀七百人，本图取三百余人之说。' },
    { b:'日文维基百科“シャクシャインの戦い”条（所列参考书有平山裕人《アイヌ史の世界へ》，2009年）', u:'https://ja.wikipedia.org/wiki/シャクシャインの戦い', n:'宽文九年六月四日起事，合公历1669年7月1日。东西虾夷地和人被杀三百五十六人，十月二十三日（公历11月16日）沙牟奢允在议和酒宴上被杀。' },
  ],
  'w:伊达骚动': [
    { b:'默多克《日本史》第三卷（James Murdoch, A History of Japan, 1926）', q:'In 1671, some internal disorders in the powerful Sendai fief attracted the attention of the Bakufu', u:'https://archive.org/stream/historyofjapan03murd/historyofjapan03murd_djvu.txt', n:'1671年仙台藩内争交幕府审理，酒井忠清令在自己宅中复审。' },
    { b:'日文维基百科“伊達騒動”条（所列参考书有大槻文彦《伊達騒動実録》，1909年）', u:'https://ja.wikipedia.org/wiki/伊達騒動', n:'宽文十一年三月二十七日（1671年5月6日）在酒井忠清宅审问时，原田宗辅斩杀伊达宗重，自己也被杀，藩主年幼免究。' },
  ],
  'w:西回航路': [
    { b:'默多克《日本史》第三卷（James Murdoch, A History of Japan, 1926）', q:'The transport of the annual tax-product of Dewa and Echigo was a much more serious undertaking', u:'https://archive.org/stream/historyofjapan03murd/historyofjapan03murd_djvu.txt', n:'河村瑞贤受幕府委托经办北方年贡米海运，船经下关到大坂。此书记装船港口为新潟，本图取酒田。' },
  ],
  'w:越后骚动': [
    { b:'默多克《日本史》第三卷（James Murdoch, A History of Japan, 1926）', q:'Next day Oguri was commanded to disembowel himself, his partisans were banished to various islands', u:'https://archive.org/stream/historyofjapan03murd/historyofjapan03murd_djvu.txt', n:'将军德川纲吉亲自复审，次日命小栗切腹。下文记松平光长领地被没收。' },
  ],
  'w:沙贾汗即位': [
    { b:'埃利奥特、道森编译《印度史家所述印度史》第七卷（Elliot & Dowson, The History of India, as Told by Its Own Historians）所收《帝王本纪》（Badshah-nama）', q:'Shah Jahan ascended the throne at Agra on the 18th Jumada-s sani, 1037 a.h. (6th Feb. 1628)', u:'https://archive.org/stream/in.ernet.dli.2015.501804/2015.501804.The-History_djvu.txt', n:'即位的地点与年月。旁注所用为旧历日期，按公历在二月中旬。' },
  ],
  'w:泰姬陵动工': [
    { b:'《彼得·芒迪游记》第二卷（The Travels of Peter Mundy, vol. II）', q:'This Kinge is now buildinge a Sepulchre for his late deceased Queene Tage Moholl', u:'https://archive.org/stream/thetravelsofpetermundyineuropeandasia16081667vol2/The%20travels%20of%20Peter%20Mundy%20in%20Europe%20and%20Asia%20%201608-1667%20VOL%202_djvu.txt', n:'芒迪1632年在阿格拉亲见陵墓正在兴建。' },
    { b:'塔韦尼耶《印度游记》（Tavernier, Travels in India）', q:'this great work, on which twenty-two years have been spent, during which twenty thousand men worked incessantly', u:'https://archive.org/stream/travelsinindia00tave/travelsinindia00tave_djvu.txt', n:'塔韦尼耶亲见工程，记前后历时二十二年。' },
  ],
  'w:胡格利之役': [
    { b:'埃利奥特、道森编译《印度史家所述印度史》第七卷（Elliot & Dowson, The History of India, as Told by Its Own Historians）所收哈菲汗《选粹》（Muntakhabu-l Lubab）', q:'subdued their fortress after a siege of three months', u:'https://archive.org/stream/in.ernet.dli.2015.501804/2015.501804.The-History_djvu.txt', n:'卡西姆汗水陆并进，围攻三个月破城。' },
    { b:'坎波斯《葡萄牙人在孟加拉史》（J. J. A. Campos, History of the Portuguese in Bengal, 1919）', q:'The Mughals captured four thousand Christian prisoners and sent them to Agra', u:'https://archive.org/stream/india.history.resource.93116/93116_djvu.txt', n:'被俘人数。' },
  ],
  'w:讷格尔亡国': [
    { b:'贾杜纳特·沙卡尔《奥朗则布史》（Jadunath Sarkar, History of Aurangzib）第一卷', q:'The pretence of a Nizam Shahi kingdom should be ended and all its territories divided between the Emperor and the Bijapur king', u:'https://archive.org/stream/history-of-aurangzib-vol-i/History%20Of%20Aurangzib%20VolI_djvu.txt', n:'1636年和约规定瓜分艾哈迈德讷格尔。' },
    { b:'贾杜纳特·沙卡尔《奥朗则布史》（Jadunath Sarkar, History of Aurangzib）第一卷', q:'he promised an annual tribute, coined gold and silver pieces at his capital in the name of Shah Jahan', u:'https://archive.org/stream/history-of-aurangzib-vol-i/History%20Of%20Aurangzib%20VolI_djvu.txt', n:'戈尔康达称臣并每年纳贡。同书载比贾布尔只一次缴付二十拉克卢比，不纳岁贡。' },
  ],
  'w:马德拉斯建堡': [
    { b:'洛夫《旧马德拉斯遗事》第一卷（H. D. Love, Vestiges of Old Madras, 1913）', q:'three miles north of San Thom^, and obtained from the Naik a grant of territory and privileges, and licence to build a fort', u:'https://archive.org/stream/in.ernet.dli.2015.33659/2015.33659.Vestiges-Of-Old-Madras--Vol-1_djvu.txt', n:'1639年弗朗西斯·戴取得土地与建堡许可。同书载次年三月一日动工。' },
  ],
  'w:坎大哈易手': [
    { b:'埃利奥特、道森编译《印度史家所述印度史》第七卷（Elliot & Dowson, The History of India, as Told by Its Own Historians）所收伊纳亚特汗《沙贾汗本纪》（Shah Jahan-nama）', q:'with intent to rescue the kingdom of Kandahar, had proceeded towards the confines of Khurasan', u:'https://archive.org/stream/in.ernet.dli.2015.501804/2015.501804.The-History_djvu.txt', n:'阿拔斯二世出兵。下文说明他趁冬季大雪阻断援军时进攻。' },
    { b:'塔韦尼耶《印度游记》克鲁克注（Tavernier, Travels in India, ed. W. Crooke, 1925）', q:'Kandahar surrendered to the Persians in 1649, and was three times besieged ineffectually by the Mughals in 1649, 1652, 1653', u:'https://archive.org/stream/travelsinindia00tave/travelsinindia00tave_djvu.txt', n:'1649年城降，此后莫卧儿三次围攻不克。' },
  ],
  'w:科伦坡陷落': [
    { b:'丹弗斯《葡萄牙人在印度》第二卷（F. C. Danvers, The Portuguese in India, 1894）', q:'on the 12th May, 1656, the Portuguese evacuated the town, which was then taken possession of by the Dutch', u:'https://archive.org/stream/portugueseinindi02fred/portugueseinindi02fred_djvu.txt', n:'葡军撤出、荷军入城的日期。' },
    { b:'巴尔道斯《锡兰志》（Baldaeus, A True and Exact Description of … Ceylon，1703年英译本）', q:'in the Dutch Camp before Columbo, the 12th of May 1656', u:'https://archive.org/stream/trueexactdescrip00bald/trueexactdescrip00bald_djvu.txt', n:'降约签订的日期，签字双方姓名俱列。' },
  ],
  'w:奥朗则布夺位': [
    { b:'贾杜纳特·沙卡尔《奥朗则布史》（Jadunath Sarkar, History of Aurangzib）第二卷', q:'he sat on the throne at the appointed hour in the garden of Shalamar outside the city of Delhi, and assumed the title of Alamgir', u:'https://archive.org/stream/history-of-aurangzib-vol-ii/History%20Of%20Aurangzib%20VolII_djvu.txt', n:'即位地点在德里城外园中。上文记日期为旧历七月二十一日，合公历七月三十一日。' },
  ],
  'w:刺阿夫扎尔汗': [
    { b:'贾杜纳特·沙卡尔《希瓦吉及其时代》（Jadunath Sarkar, Shivaji and His Times, 1920）', q:'passed his left arm round the Khan\'s waist and tore his bowels open with a blow of the steel claws', u:'https://archive.org/stream/shivajihistimes00sarkrich/shivajihistimes00sarkrich_djvu.txt', n:'会面时刺杀的经过。所引当时记载称阿夫扎尔汗所部为一万人。' },
    { b:'英文维基百科 Battle of Pratapgad 条', u:'https://en.wikipedia.org/wiki/Battle_of_Pratapgad', n:'日期为1659年11月10日，本哈拉堡于11月28日攻下。沙卡尔此书系于九月，本图取十一月。' },
  ],
  'w:咒水之难': [
    { b:'《小腆纪年》卷二十', q:'乃行。日向午，緬人以兵圍行帐，呼諸臣出。諸臣仓卒無寸兵可持……出則縛而骈殺之', u:'https://zh.wikisource.org/wiki/小腆紀年/卷20', n:'顺治十八年七月，缅人以饮咒水为名诱杀从官。考异列有六月十九日、七月十九日两说，本图取七月十九日，即公历8月13日。' },
    { b:'《也是录》', q:'且知諸臣之飲咒水，俱為所殺；而黔國公沐天波及王升、魏豹', u:'https://zh.wikisource.org/wiki/也是錄', n:'随从所记被杀诸臣。' },
  ],
  'w:洗劫苏拉特': [
    { b:'贾杜纳特·沙卡尔《希瓦吉及其时代》（Jadunath Sarkar, Shivaji and His Times, 1920）', q:'From 6th to 10th January he looted the city of Surat', u:'https://archive.org/stream/shivajihistimes00sarkrich/shivajihistimes00sarkrich_djvu.txt', n:'抢掠的起止日期。' },
    { b:'贝尼埃《莫卧儿帝国游记》（François Bernier, Travels in the Mogul Empire）', q:'The house of the ambassadors did not escape the general conflagration', u:'https://archive.org/stream/travelsinmogulem00bernuoft/travelsinmogulem00bernuoft_djvu.txt', n:'当时人所记，苏拉特被抢掠并焚烧。' },
  ],
  'w:莫卧儿取吉大港': [
    { b:'贾杜纳特·沙卡尔《奥朗则布史》（Jadunath Sarkar, History of Aurangzib）第三卷', q:'gained possession of it on the 2nd day of the siege', u:'https://archive.org/stream/in.ernet.dli.2015.62677/2015.62677.The-History-Of-Aurangzib-Voliii-Second-Edition_djvu.txt', n:'书中译引《阿拉姆吉尔本纪》，旧历一月二十四日水战得胜，次日围城，二十六日取城。' },
    { b:'贝尼埃《莫卧儿帝国游记》（François Bernier, Travels in the Mogul Empire）', q:'accompanied the Indian army from Sondiva to Chatigon', u:'https://archive.org/stream/travelsinmogulem00bernuoft/travelsinmogulem00bernuoft_djvu.txt', n:'先取桑德维普，再进兵吉大港。' },
  ],
  'w:希瓦吉脱身': [
    { b:'贾杜纳特·沙卡尔《希瓦吉及其时代》（Jadunath Sarkar, Shivaji and His Times, 1920）', q:'while Shiva and his son crouched down in two baskets, which were safely sent out through the line of unsuspecting guards', u:'https://archive.org/stream/shivajihistimes00sarkrich/shivajihistimes00sarkrich_djvu.txt', n:'藏身筐中逃出，此书系于1666年8月19日。同书载此前签约交出二十三座城堡，1670年重新开战。' },
  ],
  'w:孟买归公司': [
    { b:'马拉巴里《孟买的形成》（P. B. M. Malabari, Bombay in the Making, 1910）', q:'the Crown, considering the island of Bombay an unprofitable and troublesome possession, transferred it to the East India Company', u:'https://archive.org/stream/bombayinmakingb00mala/bombayinmakingb00mala_djvu.txt', n:'1668年移交公司，下文载明每年租金十镑。' },
  ],
  'w:萨赖加特之战': [
    { b:'盖特《阿萨姆史》（E. A. Gait, A History of Assam, 1906）', q:'in March 1671, Ram Singh had become so weakened by repeated losses that he retreated', u:'https://archive.org/stream/historyofassam00gait/historyofassam00gait_djvu.txt', n:'1671年3月拉姆·辛格退兵。上文记阿洪姆主将率船来援，击败莫卧儿水师。' },
  ],
  'w:希瓦吉加冕': [
    { b:'贾杜纳特·沙卡尔《希瓦吉及其时代》（Jadunath Sarkar, Shivaji and His Times, 1920）', q:'Next day (6th June, 1674) came the coronation itself', u:'https://archive.org/stream/shivajihistimes00sarkrich/shivajihistimes00sarkrich_djvu.txt', n:'加冕日期。' },
  ],
  'w:锡克祖师殉教': [
    { b:'麦考利夫《锡克教》第四卷（M. A. Macauliffe, The Sikh Religion, 1909）', q:'The execution of Guru Teg Bahadur occurred on the afternoon of Thursday the fifth day of the light half of the month of Maghar', u:'https://archive.org/stream/dli.csl.4809/4809_djvu.txt', n:'处死的月日，属超日王历1732年，合公历1675年11月。' },
  ],
  'w:希瓦吉南征': [
    { b:'贾杜纳特·沙卡尔《希瓦吉及其时代》（Jadunath Sarkar, Shivaji and His Times, 1920）', q:'The army that followed Shivaji into the Karnatak is estimated by H. Gary in a letter dated 16th Jan. 1678, as 20,000 horse and 40,000 foot', u:'https://archive.org/stream/shivajihistimes00sarkrich/shivajihistimes00sarkrich_djvu.txt', n:'当时英国商馆人员书信所记兵力。后出各书有骑兵二万五千、三万、四万等说，本图取这封信的数字。' },
    { b:'贾杜纳特·沙卡尔《希瓦吉及其时代》（Jadunath Sarkar, Shivaji and His Times, 1920）', q:'Early in August 1678, the fort of Vellore surrendered to Shivaji\'s forces after a siege of 14 months', u:'https://archive.org/stream/shivajihistimes00sarkrich/shivajihistimes00sarkrich_djvu.txt', n:'韦洛尔在次年八月才降。同书记金吉于1677年5月底开城。' },
  ],
  'w:复征人头税': [
    { b:'贾杜纳特·沙卡尔《奥朗则布史》（Jadunath Sarkar, History of Aurangzib）第三卷', q:'the jaziya was reimposed on the “unbelievers” in all parts of the empire from 2nd April, 1679', u:'https://archive.org/stream/in.ernet.dli.2015.62677/2015.62677.The-History-Of-Aurangzib-Voliii-Second-Edition_djvu.txt', n:'恢复征收的日期。' },
  ],
  'w:巴达维亚': [
    { b:'克劳弗德《印度群岛史》第二卷（John Crawfurd, History of the Indian Archipelago, 1820）', q:'On the 29th May 1619, the Dutch appeared in strength at Jacatra, and landing a military force, assaulted the town, and carried it', u:'https://archive.org/stream/historyofindiana02crawuoft/historyofindiana02crawuoft_djvu.txt', n:'荷兰人攻取雅加达的日期。' },
  ],
  'w:安汶案': [
    { b:'《安汶英人受害实录》（A True Relation of the … Proceedings against the English at Amboyna，1665年重印本）', q:'carried unto the place of Execution, together with nine……and a Portugal', u:'https://archive.org/stream/truerelationofun00east/truerelationofun00east_djvu.txt', n:'英国东印度公司刊布的记述，与英国人同赴刑场的有九名日本人和一名葡萄牙人。' },
  ],
  'w:郑阮开战': [
    { b:'《大越史记全书》本纪卷十八', q:'清都王翊扶聖駕親征，按兵至日麗海門，賊負固相拒，大軍數戰不利，乃整旅而還', u:'https://zh.wikisource.org/wiki/大越史記全書/本紀卷之十八', n:'丁卯年（1627）二月，郑氏首次南征，在日丽海口失利而还。' },
  ],
  'w:围攻巴达维亚': [
    { b:'德容格编《荷兰在东印度势力之兴起》（J. K. J. de Jonge, De opkomst van het Nederlandsch gezag in Oost-Indië, 1870）', q:'Op den 22 Augustus 1628 kwamen 59 goraps en ander vaartuig met 900 koppen bemand ter reede van Batavia', u:'https://archive.org/stream/deopkomstvanhet07devegoog/deopkomstvanhet07devegoog_djvu.txt', n:'编者据荷兰东印度公司档案所述，1628年8月马打兰船队先到，陆军随后抵达城外。' },
  ],
  'w:马尼拉屠杀华人': [
    { b:'布莱尔、罗伯逊编译《菲律宾群岛》第二十九卷（Blair & Robertson, The Philippine Islands）所收《华人起事记》', q:'they make the number of deaths approximate twenty-two thousand to twenty-four thousand--including therein those who died in the provinces', u:'https://www.gutenberg.org/cache/epub/38748/pg38748-images.html', n:'西班牙方面当时的记述，华人死者二万二千至二万四千人。' },
  ],
  'w:马六甲易主': [
    { b:'丹弗斯《葡萄牙人在印度》第二卷（F. C. Danvers, The Portuguese in India, 1894）', q:'he accordingly ordered a general assault to be given on the 14th January, 1641', u:'https://archive.org/stream/portugueseinindi02fred/portugueseinindi02fred_djvu.txt', n:'总攻与城破的日期。上文记围攻自1640年8月起，历时五个月。' },
  ],
  'w:塔斯曼到新西兰': [
    { b:'沃克《塔斯曼的生平与航海》（J. B. Walker, Abel Janszoon Tasman: His Life and Voyages, 1896）', q:'killed three of the crew, and mortally wounded a fourth man. Tasman gave this bay the name of Moordenaars', u:'https://archive.org/stream/abeljanszoontas00tasmgoog/abeljanszoontas00tasmgoog_djvu.txt', n:'据塔斯曼航海日志，与毛利人冲突后死四人。' },
  ],
  'w:马尼拉湾海战': [
    { b:'布莱尔、罗伯逊编译《菲律宾群岛》第三十五卷（Blair & Robertson, The Philippine Islands）所收法约尔《菲律宾纪事》', q:'Although it seemed an act of temerity for two ships to oppose so many', u:'https://www.gutenberg.org/cache/epub/45101/pg45101-images.html', n:'马尼拉只以“化身”“玫瑰”两艘大帆船应战。' },
    { b:'英文维基百科 Battles of La Naval de Manila 条', u:'https://en.wikipedia.org/wiki/Battles_of_La_Naval_de_Manila', n:'1646年3月15日至10月4日五次交锋的日期。' },
  ],
  'w:望加锡战争': [
    { b:'克劳弗德《印度群岛史》第二卷（John Crawfurd, History of the Indian Archipelago, 1820）', q:'The Dutch and their allies take from the Macassars their last fort, Sambaopo, and the war ends', u:'https://archive.org/stream/historyofindiana02crawuoft/historyofindiana02crawuoft_djvu.txt', n:'1669年末座城堡陷落，战争结束。上文记1667年荷兰与波尼联军迫订邦加亚条约，次年条约破裂。' },
  ],
  'w:郑阮罢兵': [
    { b:'《大南实录前编》卷五', q:'時憲連日攻壘，有鎰悉力固守，銳氣十倍；時憲不能克', u:'https://zh.wikisource.org/wiki/大南寔錄/大南寔錄前編/卷05', n:'壬子年（1672）黎时宪攻镇宁垒，阮有镒坚守不下，郑军撤退。' },
    { b:'《大越史记全书》本纪卷十九', q:'王以順廣地濕，又値隆冬寒凍，士卒難久留，遂奏知于帝還師', u:'https://zh.wikisource.org/wiki/大越史記全書/本紀卷之十九', n:'北方史书所记，郑柞于当年十二月班师。' },
  ],
  'w:杜鲁诺佐约起事': [
    { b:'克劳弗德《印度群岛史》第二卷（John Crawfurd, History of the Indian Archipelago, 1820）', q:'The sultan of Mataram flies, with his family, from his capital, and dies on his way to Tagal', u:'https://archive.org/stream/historyofindiana02crawuoft/historyofindiana02crawuoft_djvu.txt', n:'都城失陷，国王出逃途中死去。下文记新王向荷兰人求援。此书把这几件事系在1676年，本图取1677年。' },
  ],
  'w:明将南投': [
    { b:'《大南实录前编》卷五', q:'故明龍門總兵楊彥迪、副將黃進，高雷廉總兵陳上川、副將陳安平，率兵三千餘人、戰船五十餘艘', u:'https://zh.wikisource.org/wiki/大南寔錄/大南寔錄前編/卷05', n:'己未年（1679）正月来投的将领、人数与船数。' },
  ],
  'w:暹罗遣使法国': [
    { b:'塔沙尔《暹罗行纪》（Guy Tachard, Voyage de Siam, 1686）', q:'le Soleil d’Orient……avoir fait naufrage', u:'https://archive.org/stream/voyagedesiamdesp00tach/voyagedesiamdesp00tach_djvu.txt', n:'首批使臣乘公司船“东方太阳号”赴法，途中遇难。两名暹罗官员其后到法国探问消息。' },
  ],
  'w:荷兰人入万丹': [
    { b:'克劳弗德《印度群岛史》第二卷（John Crawfurd, History of the Indian Archipelago, 1820）', q:'The ex-king of Bantam is taken captive, and imprisoned for life', u:'https://archive.org/stream/historyofindiana02crawuoft/historyofindiana02crawuoft_djvu.txt', n:'1683年阿庚被俘。上下文记荷兰人介入万丹父子之争，并由此独占胡椒贸易。' },
  ],
  'w:恩津加女王败葡军': [
    { b:'雷文斯坦编《安德鲁·巴特尔奇历记》附安哥拉史略（E. G. Ravenstein ed., The Strange Adventures of Andrew Battell, 1901）', q:'Masanganu itself was threatened by the combined forces of Queen Nzinga, Kongo, and the Dutch', u:'https://www.gutenberg.org/cache/epub/41282/pg41282-images.html', n:'1647年葡军战败，马桑加诺受到恩津加、刚果、荷兰联军威胁。下文记次年葡萄牙收复罗安达。' },
  ],
  'w:好望角补给站': [
    { b:'《范里贝克日志》，见穆迪编《记录》（D. Moodie ed., The Record, 1838）', q:'early in the morning of the 6th April, we were about to steer for Table Bay', u:'https://archive.org/stream/recordorseriesof00mood/recordorseriesof00mood_djvu.txt', n:'范里贝克船队1652年4月6日抵桌湾。' },
  ],
  'w:姆布维拉之战': [
    { b:'雷文斯坦编《安德鲁·巴特尔奇历记》附刚果史略（E. G. Ravenstein ed., The Strange Adventures of Andrew Battell, 1901）', q:'the King left the ranks, desirous of a personal encounter with Lopez de Sequeira; but he was shot down, his head was cut off', u:'https://www.gutenberg.org/cache/epub/41282/pg41282-images.html', n:'国王安东尼奥一世阵亡的经过。此书系于1666年1月1日，本图取1665年10月29日之说。' },
    { b:'英文维基百科 Battle of Mbwila 条', u:'https://en.wikipedia.org/wiki/Battle_of_Mbwila', n:'交战日期为1665年10月29日。' },
  ],
  'w:伊斯梅尔即位': [
    { b:'谢尼埃《摩洛哥帝国现状》第二卷（L. de Chénier, The Present State of the Empire of Morocco，1788年英译本）', q:'into an alley of orange trees……and died three days after, on the twenty', u:'https://archive.org/stream/presentstateofem02chen/presentstateofem02chen_djvu.txt', n:'拉希德骑马狂奔时撞破头颅，三日后去世，其弟伊斯梅尔继位。此书记去世在3月27日，本图取4月9日之说。' },
  ],
  'w:荷兰人攻澳门': [
    { b:'徐萨斯《历史上的澳门》（C. A. Montalto de Jesus, Historic Macao, 1902）', q:'The fleet reached the roadstead of Macao on the 22nd June 1622, in all seventeen sail', u:'https://archive.org/stream/historicmacao00jesugoog/historicmacao00jesugoog_djvu.txt', n:'荷兰舰队到达的日期与船数。下文记6月24日登陆，被守军击退。' },
  ],
  'w:荷兰人到大员': [
    { b:'《明史》卷三百二十五《和兰传》', q:'寇勢窘，兩遣使求緩兵，容運米入舟即退去。諸將以窮寇莫追，許之，遂揚帆去……而其據台灣者猶自若也', u:'https://zh.wikisource.org/wiki/明史/卷325', n:'天启四年（1624）明军攻澎湖，荷兰人撤走，转据台湾。' },
  ],
  'w:西班牙人占鸡笼': [
    { b:'布莱尔、罗伯逊编译《菲律宾群岛》第二十二卷（Blair & Robertson, The Philippine Islands）所收1626年报告', q:'For that purpose he sent, in this year of 1626, two galleys with many small boats, infantry, and all that was necessary for the settlement', u:'https://www.gutenberg.org/cache/epub/16297/pg16297-images.html', n:'1626年马尼拉总督派船占据台湾北部港口。' },
    { b:'甘为霖《荷兰统治下的台湾》（Wm. Campbell, Formosa under the Dutch, 1903）', q:'moved them in 1626 to seize Kelang in the northern part of the island, where they built a fortress', u:'https://archive.org/stream/cu31924023514403/cu31924023514403_djvu.txt', n:'荷兰方面当时的记载，所占港口即鸡笼。' },
  ],
  'w:固始汗入藏': [
    { b:'《清史稿》卷五百二十五《藩部八·西藏》', q:'謂其虐部眾、毀黃教，乞師於顧實汗翦滅之……皆崇德年事也……使至盛京，太宗躬率王大臣迓於懷遠門', u:'https://zh.wikisource.org/wiki/清史稿/卷525', n:'固始汗灭藏巴汗，并与达赖、班禅遣使到盛京。' },
  ],
  'w:中俄初次交战': [
    { b:'《东北边防辑要》', q:'至順治九年我駐防甯古塔章京海色率所部擊之戰於烏扎拉村', u:'https://zh.wikisource.org/wiki/東北邊防輯要', n:'交战年份、清军将领与地点。' },
    { b:'拉文斯坦《俄国人在黑龙江》（E. G. Ravenstein, The Russians on the Amur, 1861）', q:'the Manchu made their appearance before the fort of the Russians', u:'https://archive.org/stream/russiansonamuri00rave/russiansonamuri00rave_djvu.txt', n:'俄国旧历1652年3月24日，合公历4月3日，清军拂晓攻寨，未能攻克而退。' },
  ],
  'w:朝鲜鸟枪手北征': [
    { b:'《朝鲜王朝实录·孝宗实录》九年三月初三日', q:'大國將發兵伐羅禪，饋餉甚難。本國亦當助兵', u:'https://zh.wikisource.org/wiki/朝鮮王朝實錄/孝宗實錄/九年', n:'1658年清廷遣使要求朝鲜出兵助战。罗禅即俄罗斯。' },
    { b:'《清史稿》卷二百四十三《沙尔虎达传》', q:'十五年七月，俄羅斯寇邊，沙爾虎達擊之走，多所俘馘', u:'https://zh.wikisource.org/wiki/清史稿/卷243', n:'顺治十五年（1658）沙尔虎达击败哥萨克。' },
    { b:'戈尔德《俄国在太平洋的扩张》（F. A. Golder, Russian Expansion on the Pacific, 1914）', q:'took place on the Amur, below the mouth of the Sungari, on June 30, 1658', u:'https://archive.org/stream/russianexpansion00goldrich/russianexpansion00goldrich_djvu.txt', n:'交战地点在松花江口以下。俄国旧历6月30日合公历7月10日，战后斯捷潘诺夫与部下二百七十人不见下落，此书说各家对其结局记载不一，本图取阵亡之说。' },
  ],
  'w:荷兰人撤出台湾': [
    { b:'甘为霖《荷兰统治下的台湾》（Wm. Campbell, Formosa under the Dutch, 1903）', q:'After occupying Kelung in a tentative sort of way for about five years, the Dutch finally withdrew from Formosa', u:'https://archive.org/stream/cu31924023514403/cu31924023514403_djvu.txt', n:'荷兰人于1664年重占鸡笼，数年后撤离。' },
  ],
  'w:宽文印知': [
    { b:'日文维基百科“寛文印知”条（所列参考书有国书刊行会编《寛文印知集》、国立史料馆编《寛文朱印留》）', u:'https://ja.wikipedia.org/wiki/寛文印知', n:'宽文四年四月五日（1664年4月30日）统一颁发领地文书，收录二百一十九家大名的领地与石高。次年起颁给公家、寺社。' },
  ],
  'w:天和大火': [
    { b:'日文维基百科“天和の大火”条（所列参考书有黑木乔《お七火事の謎を解く》，2001年）', u:'https://ja.wikipedia.org/wiki/天和の大火', n:'天和二年十二月二十八日（1683年1月25日）正午由驹込大圆寺起火，次日清晨止，死者多至三千五百余人。条中兼记阿七避难与纵火事。' },
  ],
  'w:噶尔丹南下': [
    { b:'萧《东突厥斯坦和卓史》伊莱亚斯导言（R. B. Shaw, The History of the Khojas of Eastern Turkistan, ed. N. Elias, 1897）', q:'Galdan seized the occasion, subdued the western cities', u:'https://archive.org/stream/dli.pahar.1428/1897%20History%20of%20Khojas%20of%20Eastern%20Turkistan%20by%20Shaw%20from%20JASBv66pt1%20Extra%20s_djvu.txt', n:'噶尔丹出兵征服天山南路，扶立阿帕克和卓并收取贡赋。此书系于1678年。' },
    { b:'阿德尔主编《中亚文明史》第五卷（据英文维基百科 Dzungar conquest of Altishahr 条转引）', u:'https://en.wikipedia.org/wiki/Dzungar_conquest_of_Altishahr', n:'各家所记出兵年份在1678至1683年之间，多数学者取1680年，本图从之。' },
  ],
});

;
/* 出处：1571 至 1615 年、1684 至 1689 年新增的海外大事 */
{
const EN = (t, q, n) => ({ b: `英文维基百科 ${t} 条`, q, u: 'https://en.wikipedia.org/wiki/' + t.replace(/ /g, '_'), n });
const ZH = (t, q, n) => ({ b: `中文维基百科“${t}”条`, q, u: 'https://zh.wikipedia.org/wiki/' + t, n });
const JA = (t, q, n) => ({ b: `日文维基百科“${t}”条`, q, u: 'https://ja.wikipedia.org/wiki/' + t, n });
const MS = (k, c, q, n) => ({ b: `《明史》卷${c}`, q, u: `https://zh.wikisource.org/wiki/明史/卷${k}`, n });
SOURCE({
  'w:勒班陀海战': [
    EN('Battle of Lepanto', 'took place on 7 October 1571 when a fleet of the Holy League, a coalition of Catholic states', '日期、参战各方、统帅，奥斯曼损失的战船与半年内重建船队。'),
  ],
  'w:达赖喇嘛名号': [
    ZH('第三世达赖喇嘛', '在青海湖东部的仰华寺会见俺答汗，向其宣传格鲁派教义', '1578年会见与赠号，追认前两世。'),
    MS('331', '三百三十一', '時有僧鎖南堅錯者，能知已往未來事，稱活佛，順義王俺答亦崇信之。', '俺答汗崇信索南嘉措。'),
  ],
  'w:西葡合并': [
    EN('Battle of Alcântara (1580)', 'took place on 25 August 1580, near the brook of Alcântara, in the vicinity of Lisbon', '阿尔瓦公爵击败安东尼奥，进占里斯本。'),
    EN('1580 Portuguese succession crisis', 'the kingdom and its overseas territories should remain separate from Spain and keep their own laws and Cortes', '1581年托马尔议会承认腓力二世，葡萄牙及其海外领地保留本国法律。'),
  ],
  'w:叶尔马克东征': [
    EN('Yermak Timofeyevich', 'in 1582 Yermak set out with an army of 840 to attack the Khanate of Sibir', '出征人数，攻占都城在俄历1582年10月26日，合公历11月5日，1585年遇袭溺死。'),
  ],
  'w:关原之战': [
    JA('関ヶ原の戦い', '慶長5年9月15日（1600年10月21日）に、美濃国不破郡関ヶ原', '日期、地点，小早川秀秋倒戈。'),
    JA('関ヶ原の戦い', '安国寺恵瓊・小西行長・石田三成の3名が京都・六条河原にて斬首された', '石田三成在京都被斩。'),
  ],
  'w:荷兰东印度公司': [
    EN('Dutch East India Company', 'Established on 20 March 1602 by the States General of the Netherlands amalgamating existing companies', '成立日期，合并各公司，二十一年专营权。'),
    EN('Dutch East India Company', 'including the ability to wage war, imprison and execute convicts, negotiate treaties, strike its own coins, and establish colonies', '公司的各项权力。'),
  ],
  'w:吕宋华人之难': [
    MS('323', '三百二十三', '酋乃下令錄華人姓名，分三百人為一院，入即殲之。事稍露，華人群走菜園。', '登记华人、分院与图谋加害。'),
    MS('323', '三百二十三', '伏發，眾大敗，先後死者二萬五千人。', '死者人数，其后明廷移文责问，商人又往。'),
    EN('Sangley Rebellion (1603)', undefined, '事在1603年10月。'),
  ],
  'w:拉达克议和': [
    EN('Treaty of Tingmosgang', 'was a tripartite peace agreement signed in 1684 between the Kingdom of Ladakh and the Ganden Phodrang of Tibet', '订约年份，划定边界，拉达克按年进献。'),
    ZH('桑结嘉措', '桑结嘉措依照五世达赖的遗愿，向外界隐瞒了其死讯长达十五年之久', '五世达赖1682年圆寂，第巴秘不发丧。'),
  ],
  'w:南特敕令废除': [
    EN('Edict of Fontainebleau', 'The Edict of Fontainebleau (18 October 1685, published 22 October 1685)', '日期，拆毁教堂、关闭学校、禁止出境，新教徒外逃。'),
  ],
  'w:光荣革命': [
    EN('Glorious Revolution', 'William landed with an army in Devon on 5 November 1688', '旧历11月5日，合公历11月15日，詹姆斯二世逃往法国，次年威廉与玛丽即位，《权利法案》通过。'),
  ],
});
}

;
/* 出处：1571 至 1615 年、1684 至 1689 年新增的大事 */
{
const M2 = (q, n) => ({ b: '默多克《日本史》第二卷（James Murdoch, A History of Japan, 1903）', q, u: 'https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt', n });
SOURCE({
  'w:火烧比叡山': [
    M2('Next year (1571) the cowled warriors of Hiyei-san paid dearly for thus aiding and abetting the Vice-Shogun\'s enemies', '上年延历寺僧兵收容朝仓、浅井两家军队，1571年信长报复。'),
  ],
  'w:长篠之战': [
    M2('Nobunaga, accompanied by Hideyoshi, appeared on the scene in time to relieve Nagashino, the key to the province', '1575年武田胜赖攻入三河，信长应家康之请来援，解长篠之围。'),
    M2('had to make a precipitate retreat after losing the flower of his troops and many of his veteran captains', '武田军伤亡惨重，宿将多人战死。'),
  ],
  'w:天正遣欧使节': [
    M2('the envoys left Nagasaki in Feburary 1582, and reached Goa in September 1583, where Valegnani remained behind', '四名少年随范礼安由长崎启航的年月。'),
    M2('the whole party ultimately reached Nagasaki in July 1590, after an absence of eight years and a half', '回到长崎的年月。'),
  ],
  'w:本能寺之变': [
    M2('when Nobunaga with a slender train of about a hundred men', '信长只带百余人入京，住进本能寺。'),
    M2('The enemy is in the Honnoji', '明智光秀由龟山出兵，中途折向京都围攻本能寺，信长受伤后自尽。'),
    M2('the fateful morning of June 21st, 1582', '事变的日期。'),
  ],
  'w:秀吉平定九州': [
    M2('On February 22nd, 1587, the Kegent arrived at Kokura in Buzen with a force of 130,000 men of all arms', '秀吉渡海到达小仓的兵力。'),
    M2('Yoshihisa set out for the Begent\'s headquarters, and there for the first time he stood face to face with Hideyoshi', '岛津义久到秀吉军前降服。'),
    M2('On the following day, July 25th, 1587, the following Edict, of which a copy duly sealed was sent to Coelho, was published and posted up in Hakata', '驱逐传教士令在博多公布。'),
  ],
  'w:秀吉统一日本': [
    M2('at last in August Ujimasa sent his eldest son Ujinao to deliver the castle to Iyeyasu', '1590年8月小田原开城，北条氏政随后奉命自尽。'),
    M2('The overthrow of Hojo had brought with it the surrender of the whole of Northern Japan to Hideyoshi', '奥羽诸家归附。'),
  ],
  'w:江户开幕': [
    M2('the title of Shogun, after being in abeyance for six years, was now formally bestowed upon Iyeyasu in 1603', '德川家康受任征夷大将军的年份。'),
  ],
  'w:禁教令': [
    M2('On January 27th, 1614, Iyeyasu issued a proclamation ordering the', '禁教文告颁布的日期。'),
    M2('January 27th, 1614, appeared (under Hidetada\'s name) the long Decree', '文告以将军秀忠的名义颁布。'),
  ],
  'w:大坂之阵': [
    M2('The great battle of June 3rd, 1615, began at noon', '城南决战的日期。'),
    M2('On the morning of June 4th Hideyori, in his fire-proof refuge, not receiving any favourable reply from Iyeyasu', '次日秀赖自尽，淀殿由家臣刺死。'),
  ],
  'w:生类怜悯令': [
    { b: '默多克《日本史》第三卷（James Murdoch, A History of Japan, 1926）', q: 'It was in 1687 that the first of the decrees denouncing pains and penalties against the taking of animal life was issued', u: 'https://archive.org/stream/historyofjapan03murd/historyofjapan03murd_djvu.txt', n: '法令始颁于1687年，此后逐年重申，由犬推及马、鸟、鱼，江户的犬逐一登记。' },
  ],
  'w:长崎唐人屋敷': [
    { b: '肯普弗《日本志》第二卷（Engelbert Kaempfer, The History of Japan, 1906年重印本）', q: 'several rows of small houses were built to receive the Chinese, every row cover’d with one common roof, and the whole surrounded with ditches, pallisadoes, and strong well-guarded double gates', u: 'https://archive.org/stream/historyofjapanto02kaem/historyofjapanto02kaem_djvu.txt', n: '幕府限定中国船的贸易额，1688年拨药园之地造屋，四周设壕沟、栅栏，中国商人移入居住。' },
  ],
});
}

;
/* 出处：1571 至 1615 年、1684 至 1689 年新增的大事 */
SOURCE({
  'w:科隆战争': [
    { b:'维基百科“科隆战争”条（英文）', q:'A faction in the Cathedral Chapter elected another archbishop, Ernst of Bavaria.', u:'https://en.wikipedia.org/wiki/Cologne_War', n:'大主教格布哈德1582年底改信新教，1583年成婚，教士会另选恩斯特；最后恩斯特取胜，格布哈德被逐。' },
    { b:'维基百科“戈德斯贝格之围”条（英文）', q:'was the first major siege of the Cologne War (1583–1589)', u:'https://en.wikipedia.org/wiki/Siege_of_Godesberg_(1583)', n:'围城自1583年11月18日至12月17日，城墙被地道火药炸开。' },
  ],
  'w:锡萨克之战': [
    { b:'维基百科“锡萨克之战”条（英文）', q:'The bulk of the army, with most of its commanders, ended up either slaughtered or drowned in the river.', u:'https://en.wikipedia.org/wiki/Battle_of_Sisak', n:'1593年6月22日之战，哈桑帕夏第三次来攻，埃尔德迪与奥尔斯佩格来援，哈桑帕夏战死。' },
    { b:'维基百科“日特瓦托罗克和约”条（英文）', q:'ended the 13-year Long Turkish War between the Ottoman Empire and the Habsburg monarchy', u:'https://en.wikipedia.org/wiki/Peace_of_Zsitvatorok', n:'战争前后十三年。' },
  ],
  'w:凯赖斯特什之战': [
    { b:'维基百科“凯赖斯特什之战”条（英文）', q:'The Ottoman horse groomers, cooks, tent makers, and camel minders retaliated against the plunderers with whatever arms they could find', u:'https://en.wikipedia.org/wiki/Battle_of_Keresztes', n:'1596年10月之战。苏丹亲征，先取埃格尔；对方攻到苏丹帐前，因抢掠而散乱，终被击退。' },
  ],
  'w:米哈伊兼领三公国': [
    { b:'维基百科“谢林伯尔之战”条（英文）', q:'With Emperor Rudolph\'s assent, he launched an attack on Transylvania.', u:'https://en.wikipedia.org/wiki/Battle_of_Șelimbăr', n:'1599年10月之战，瓦拉几亚军分两路入境，巴托里·安德拉什战败。' },
    { b:'维基百科“勇敢的米哈伊”条（英文）', q:'Michael kept the control of all three provinces for less than a year', u:'https://en.wikipedia.org/wiki/Michael_the_Brave', n:'1600年兼领三公国，不到一年即被贵族与皇帝军逐出。' },
  ],
  'w:日特瓦托罗克和约': [
    { b:'维基百科“日特瓦托罗克和约”条（英文）', q:'The peace was signed for a term of 20 years', u:'https://en.wikipedia.org/wiki/Peace_of_Zsitvatorok', n:'1606年11月11日订约，停战二十年，一次付给二十万弗罗林代替年贡，苏丹改用对等称号。' },
    { b:'维基百科“十三年战争”条（英文）', q:'the Ottomans won the fortresses of Eger, and Kanizsa', u:'https://en.wikipedia.org/wiki/Long_Turkish_War', n:'埃格尔、考尼饶归奥斯曼。' },
  ],
  'w:多瑙沃特被占': [
    { b:'维基百科“多瑙沃特”条（英文）', q:'maintained its position in spite of the encroachments of Bavaria till 1607', u:'https://en.wikipedia.org/wiki/Donauwörth', n:'1606年天主教徒游行受阻，引起骚乱；1607年失去自由市地位。' },
    { b:'维基百科“十字架与旗帜之斗”条（德文）', q:'am 17. Dezember besetzten die bayerischen Truppen den Ort', u:'https://de.wikipedia.org/wiki/Kreuz-_und_Fahnengefecht', n:'1606、1607年两次阻拦游行，皇帝宣布逐出法外，巴伐利亚公爵派兵占城，据为己有。' },
    { b:'维基百科“普法尔茨选侯国”条（德文）', q:'1608 wurde nach der Besetzung der mehrheitlich evangelischen freien Reichsstadt Donauwörth durch das katholische Bayern die Protestantische Union unter führender Beteiligung der Kurpfalz gegründet.', u:'https://de.wikipedia.org/wiki/Kurpfalz', n:'1608年新教诸侯结盟。' },
  ],
  'w:于利希继承之争': [
    { b:'维基百科“于利希继承战争”条（英文）', q:'On 1 September, the garrison surrendered in return for free passage into Upper Alsace.', u:'https://en.wikipedia.org/wiki/War_of_the_Jülich_Succession', n:'1609年两家共管，利奥波德大公占据于利希；次年荷兰、法国出兵，守军开城；1614年11月12日克桑滕条约分治。' },
  ],
  'w:布达克复': [
    { b:'维基百科“布达围城战”条（英文）', q:'ending nearly 150 years of Ottoman sovereignty over the former Hungarian capital', u:'https://en.wikipedia.org/wiki/Siege_of_Buda_(1686)', n:'1686年6月18日开始围城，大维齐尔来援不果，阿卜迪帕夏战死，9月城破后屠杀。' },
  ],
  'w:第二次莫哈奇之战': [
    { b:'维基百科“第二次莫哈奇之战”条（英文）', q:'The Ottoman army suffered huge losses, with an estimated 10,000 dead, as well as the loss of most of its artillery', u:'https://en.wikipedia.org/wiki/Battle_of_Mohács_(1687)', n:'1687年8月12日之战的经过，军中哗变，苏丹被废，匈牙利议会承认世袭。' },
  ],
  'w:攻取贝尔格莱德': [
    { b:'维基百科“贝尔格莱德围城战”条（英文）', q:'Maximilian\'s forces lost 4,000 men in the assault, while the Turks lost some 5,000.', u:'https://en.wikipedia.org/wiki/Siege_of_Belgrade_(1688)', n:'1688年9月6日攻入，渡萨瓦河与炮轰近一个月，双方死伤数。' },
    { b:'维基百科“九年战争”条（英文）', q:'under the nominal command of the Dauphin', u:'https://en.wikipedia.org/wiki/Nine_Years\'_War', n:'1688年9月27日法军围攻菲利普斯堡。' },
  ],
  'w:法军焚普法尔茨': [
    { b:'维基百科“九年战争”条（英文）', q:'on 8 March Montclar levelled Mannheim', u:'https://en.wikipedia.org/wiki/Nine_Years\'_War', n:'1688年秋法军所取各城，1689年3月2日火烧海德堡、8日毁曼海姆，5月31日至6月初焚沃尔姆斯、施派尔，前后二十余城。' },
    { b:'维基百科“普法尔茨继承战争”条（德文）', q:'Anlass für die französische Politik war der Anspruch auf das Erbe der Liselotte von der Pfalz', u:'https://de.wikipedia.org/wiki/Pfälzischer_Erbfolgekrieg', n:'路易十四为弟媳争产。' },
    { b:'维基百科“海德堡宫”条（德文）', q:'Beim Ausrücken aus der Stadt am 2. März 1689 steckten die Franzosen das Schloss und auch die Stadt an vielen Ecken zugleich in Brand.', u:'https://de.wikipedia.org/wiki/Heidelberger_Schloss', n:'法军撤出时在宫殿和城中纵火。' },
  ],
});

;
/* 出处：1571 至 1615 年、1684 至 1689 年新增的大事 */
SOURCE({
  'w:海上乞丐取布里尔': [
    { b:"《大英百科全书》第十一版第19卷“Netherlands”条（英文）", q:"months of the capture of Brill, Amsterdam was the only town in Holland in the hands of the Spaniards.", u:"https://archive.org/stream/encyclopaediabri19chisrich/encyclopaediabri19chisrich_djvu.txt", n:"布里尔失守以后荷兰省各城的归向。" },
    { b:"《大英百科全书》第十一版第28卷“William the Silent”条（英文）", q:"The refusal of Queen Elizabeth in 1572", u:"https://archive.org/stream/encyclopaediabri28chisrich/encyclopaediabri28chisrich_djvu.txt", n:"海上乞丐被英国拒于港外，4月1日突袭布里尔，又取弗利辛恩，荷兰、泽兰、乌得勒支、弗里斯兰相继响应。" },
    { b:"维基百科“布里尔之役”条（英文）", q:"After they were expelled from England by Elizabeth I", u:"https://en.wikipedia.org/wiki/Capture_of_Brielle", n:"被逐出英国港口。" },
  ],
  'w:圣巴托罗缪之夜': [
    { b:"维基百科“圣巴托罗缪大屠杀”条（英文）", q:"The massacre began in the night of 23–24 August 1572, the eve of the Feast of Saint Bartholomew, two days after the attempted assassination of Admiral", u:"https://en.wikipedia.org/wiki/St._Bartholomew's_Day_massacre", n:"起止、婚礼、刺杀科利尼未成与外省仿效。" },
    { b:"《大英百科全书》第十一版第10卷“France”条（英文）", q:"Catherine and the Guises resolved together to put them all to death.", u:"https://archive.org/stream/encyclopaediabri10chisrich/encyclopaediabri10chisrich_djvu.txt", n:"太后卡特琳与吉斯家合谋。" },
  ],
  'w:誓绝法案': [
    { b:"《大英百科全书》第十一版第13卷“Holland”条（英文）", q:"declared that Philip had forfeited his sovereignty over them", u:"https://archive.org/stream/encyclopaediabrit13chisrich/encyclopaediabrit13chisrich_djvu.txt", n:"1579年乌得勒支同盟，1581年7月在海牙宣布不再奉腓力为君。" },
  ],
  'w:安特卫普陷落': [
    { b:"《大英百科全书》第十一版第10卷“Farnese, Alexander”条（英文）", q:"Antwerp was compelled by famine to capitulate", u:"https://archive.org/stream/encyclopaediabri10chisrich/encyclopaediabri10chisrich_djvu.txt", n:"收复各城、架桥断绝水路、粮尽投降与新教徒限期离城。" },
  ],
  'w:无敌舰队': [
    { b:"《大英百科全书》第十一版第2卷“Armada”条（英文）", q:"Its nominal strength was 132 vessels, of 59,190 tons", u:"https://archive.org/stream/encyclopaediabri02chisrich/encyclopaediabri02chisrich_djvu.txt", n:"舰队规模、火船、格拉沃利讷之战、绕道返航与损失。" },
  ],
  'w:南特敕令': [
    { b:"《大英百科全书》第十一版第19卷“Nantes, Edict of”条（英文）", q:"gave religious liberty to his Protestant subjects, the Huguenots", u:"https://archive.org/stream/encyclopaediabri19chisrich/encyclopaediabri19chisrich_djvu.txt", n:"签署日期、信仰自由、礼拜地点与设防城市。" },
    { b:"《大英百科全书》第十一版第13卷“Henry IV. (France)”条（英文）", q:"conversion of Henry IV. to Catholicism in July 1593", u:"https://archive.org/stream/encyclopaediabrit13chisrich/encyclopaediabrit13chisrich_djvu.txt", n:"亨利四世改信与同盟归降。" },
  ],
  'w:伦敦东印度公司': [
    { b:"《大英百科全书》第十一版第8卷“East India Company”条（英文）", q:"porated it by royal charter, dated December 31, 1600", u:"https://archive.org/stream/encyclopaediabrit08chisrich/encyclopaediabrit08chisrich_djvu.txt", n:"特许状日期、专营范围与十五年之期。" },
    { b:"《大英百科全书》第十一版第16卷“Lancaster, Sir James”条（英文）", q:"a factory established at Bantam", u:"https://archive.org/stream/encyclopaediabri16chisrich/encyclopaediabri16chisrich_djvu.txt", n:"首次航行到苏门答腊和爪哇。" },
  ],
  'w:英苏共主': [
    { b:"维基百科“王冠联合”条（英文）", q:"Elizabeth died in the early hours of 24 March. Within eight hours, James was proclaimed king in London", u:"https://en.wikipedia.org/wiki/Union_of_the_Crowns", n:"女王去世与詹姆斯继位。" },
    { b:"《大英百科全书》第十一版第9卷“Elizabeth (Queen of England)”条（英文）", q:"the last of her race, on the 24th of March 1603", u:"https://archive.org/stream/encyclopaediabrit09chisrich/encyclopaediabrit09chisrich_djvu.txt", n:"去世日期，都铎家至此而绝。" },
  ],
  'w:十二年停战': [
    { b:"《大英百科全书》第十一版第13卷“Holland”条（英文）", q:"a truce for twelve years was agreed upon", u:"https://archive.org/stream/encyclopaediabrit13chisrich/encyclopaediabrit13chisrich_djvu.txt", n:"停战条件与荷兰的海外贸易。" },
    { b:"《大英百科全书》第十一版第17卷“Maurice of Nassau”条（英文）", q:"twelve years' truce on the 9th of April 1609", u:"https://archive.org/stream/encyclopaediabri17chisrich/encyclopaediabri17chisrich_djvu.txt", n:"订约日期。" },
  ],
  'w:亨利四世遇刺': [
    { b:"《大英百科全书》第十一版第13卷“Henry IV. (France)”条（英文）", q:"But he was assassinated by Ravaillac", u:"https://archive.org/stream/encyclopaediabrit13chisrich/encyclopaediabrit13chisrich_djvu.txt", n:"备战与遇刺。" },
    { b:"维基百科“亨利四世遇刺”条（英文）", q:"assassination of Henry IV of France on May 14, 1610, in Paris", u:"https://en.wikipedia.org/wiki/Assassination_of_Henry_IV_of_France", n:"遇刺日期与地点。" },
  ],
  'w:法军取卢森堡': [
    { b:"《大英百科全书》第十一版第28卷“William III. (England)”条（英文）", q:"Louis invaded Spanish Flanders and took Luxemburg (1684).", u:"https://archive.org/stream/encyclopaediabri28chisrich/encyclopaediabri28chisrich_djvu.txt", n:"1684年攻取卢森堡，停战后法国保有所得。" },
    { b:"维基百科“卢森堡之围”条（英文）", q:"Vauban was in command of the siege of Luxembourg", u:"https://en.wikipedia.org/wiki/Siege_of_Luxembourg_(1684)", n:"克雷基领军，沃邦主持攻城，围城起止。" },
    { b:"维基百科“雷根斯堡停战”条（英文）", q:"The final agreements allowed Louis to retain Strasbourg, Luxembourg", u:"https://en.wikipedia.org/wiki/Truce_of_Ratisbon", n:"停战条件。" },
  ],
  'w:伦敦德里解围': [
    { b:"《大英百科全书》第十一版第16卷“Londonderry”条（英文）", q:"ships broke through the obstruction across the harbour and brought relief", u:"https://archive.org/stream/encyclopaediabri16chisrich/encyclopaediabri16chisrich_djvu.txt", n:"围城起止、粮尽与援船入港。" },
    { b:"《大英百科全书》第十一版第14卷“Ireland”条（英文）", q:"In March 1689 James reached Ireland with some French troops", u:"https://archive.org/stream/encyclopaediabri14chisrich/encyclopaediabri14chisrich_djvu.txt", n:"詹姆斯二世从法国来到爱尔兰。" },
  ],
});

;
/* 出处：1571 至 1615 年、1684 至 1689 年新增的大事 */
{
const BN = (q, n) => ({ b: '贝恩《斯拉夫欧洲》（R. Nisbet Bain, Slavonic Europe, 1908）', q, u: 'https://archive.org/stream/cu31924028566580/cu31924028566580_djvu.txt', n });
const BS = (q, n) => ({ b: '贝恩《斯堪的纳维亚》（R. Nisbet Bain, Scandinavia, 1905）', q, u: 'https://archive.org/stream/scandinaviapolit00bainuoft/scandinaviapolit00bainuoft_djvu.txt', n });
SOURCE({
  'w:鞑靼焚莫斯科': [
    BN('burnt the whole city, except the Kremlin', '1571年5月鞑靼军焚城，只有克里姆林宫城幸存。'),
    { b: '英文维基百科“Fire of Moscow (1571)”条', u: 'https://en.wikipedia.org/wiki/Fire_of_Moscow_(1571)', n: '焚城经过，1572年鞑靼军再来，在莫洛季战败。' },
  ],
  'w:利沃尼亚战争结束': [
    BN('Ivan surrendered the whole of Livonia, with Polock and Wielicz, to Bathory', '1582年1月15日停战，俄国让出利沃尼亚与波洛茨克，收回大卢基等地。'),
    BS('the capture of Narva', '1581年9月瑞典军攻取纳尔瓦。'),
    { b: '英文维基百科“Livonian War”条', u: 'https://en.wikipedia.org/wiki/Livonian_War', n: '1583年俄国与瑞典停战，瑞典保有所占各城。' },
  ],
  'w:斯通厄布鲁之战': [
    BS('was defeated by the duke at Stangebro, September 25', '书中为旧历，合公历1598年10月5日。西吉斯蒙德由卡尔马进军，战败后订约，返回波兰。'),
  ],
  'w:俄国大饥荒': [
    BN('Corn was collected from all parts of Russia and sold at Moscow at half price', '连年歉收，戈东诺夫半价售粮，招饥民修造石屋。'),
    { b: '英文维基百科“History of Moscow”条', u: 'https://en.wikipedia.org/wiki/History_of_Moscow', n: '1601年至1603年饥荒中莫斯科的死亡人数。' },
  ],
  'w:伪德米特里入京': [
    BN('made his triumphal entry into Moscow on June 20, 1605', '书中为旧历，合公历6月30日。次年5月伪德米特里在兵变中被杀。'),
  ],
  'w:基尔霍姆之战': [
    BN('The victory of Kirkholm (Sept. 27, 1605) was a sensational event', '霍德凯维奇以少数骑兵击溃瑞典军，战后军队因欠饷哗变。'),
  ],
  'w:波兰军入莫斯科': [
    BN('he induced them to admit the Poles into the Kreml', '1610年波兰军进驻克里姆林宫。次年6月攻下斯摩棱斯克。'),
    { b: '英文维基百科“Polish–Russian War (1609–1618)”条', u: 'https://en.wikipedia.org/wiki/' + encodeURI('Polish–Russian_War_(1609–1618)'), n: '1610年7月4日克卢希诺之战与舒伊斯基被废。' },
  ],
  'w:罗曼诺夫即位': [
    BN('Michael was thereupon elected Tsar (Feb. 21, 1613)', '书中为旧历，合公历3月3日。此前米宁、波扎尔斯基的民军迫使波兰守军投降。'),
  ],
  'w:俄波永久和约': [
    BN('by the terms of which Kiev was surrendered to Moscovy in exchange for 146,000 rubles', '基辅归俄国，付款十四万六千卢布，俄国加入对奥斯曼的战争。'),
    { b: '《世界政治家年表》“波兰”页（World Statesmen，英文）', u: 'https://www.worldstatesmen.org/Poland.htm', n: '和约签订的公历日期为1686年5月6日。' },
  ],
  'w:克里米亚远征': [
    BN('it was not till the middle of May that he encountered the Khan near Perekop', '1689年第二次远征。同书并记1687年第一次远征与萨莫伊洛维奇被废。'),
    { b: '《乌克兰百科全书》“克里米亚”条（英文）', u: 'http://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CC%5CR%5CCrimea.htm', n: '哥萨克军参加1687年与1689年的两次远征。' },
  ],
});
}

;
/* 出处：1571 至 1615 年、1684 至 1689 年新增的大事 */
SOURCE({
  'w:法马古斯塔陷落': [
    { b:'维基百科“法马古斯塔之围”条（英文）', q:'Famagusta was captured by the Ottomans in August 1571 after a siege that lasted nearly a year.', u:'https://en.wikipedia.org/wiki/Siege_of_Famagusta', n:'围城近一年，1571年8月陷落。' },
    { b:'维基百科“法马古斯塔之围”条（英文）', q:'tied naked to a column, and flayed alive', u:'https://en.wikipedia.org/wiki/Siege_of_Famagusta', n:'布拉加丁出降后被剥皮处死。' } ],
  'w:奥斯曼取突尼斯': [
    { b:'维基百科“1574年突尼斯之战”条（英文）', q:'John of Austria re-conquered Tunis in October 1573', u:'https://en.wikipedia.org/wiki/Conquest_of_Tunis_(1574)', n:'唐胡安上年夺下突尼斯。' },
    { b:'维基百科“1574年突尼斯之战”条（英文）', q:'The last Christian troops in a small fort opposite Tunis surrendered on 13 September 1574.', u:'https://en.wikipedia.org/wiki/Conquest_of_Tunis_(1574)', n:'1574年9月全取其地。' },
    { b:'维基百科“1574年突尼斯之战”条（英文）', q:'putting an end to the Hafsid dynasty and the Spanish presence in Tunis', u:'https://en.wikipedia.org/wiki/Conquest_of_Tunis_(1574)', n:'哈夫斯王朝灭亡。' } ],
  'w:三王之战': [
    { b:'维基百科“阿尔卡萨基维尔之战”条（英文）', q:'the army in total numbered about 23,000 men', u:'https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir', n:'葡萄牙军的人数。' },
    { b:'维基百科“阿尔卡萨基维尔之战”条（英文）', q:'Because of the deaths of Sebastian, Abu Abdallah, and Abd Al-Malik, the battle became known in Morocco as the Battle of the Three Kings.', u:'https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir', n:'三位君主都死于此役，战名由此而来。' } ],
  'w:奥斯曼取大不里士': [
    { b:'维基百科“1578至1590年奥斯曼波斯战争”条（英文）', q:'In 1585, an Ottoman force under Osman Pasha had managed to capture Tabriz, which would remain under Ottoman rule for the next two decades.', u:'https://en.wikipedia.org/wiki/Ottoman%E2%80%93Safavid_War_(1578%E2%80%931590)', n:'1585年攻占大不里士，此后占据近二十年。' },
    { b:'维基百科“1590年伊斯坦布尔和约”条（英文）', q:'It was signed on 21 March 1590', u:'https://en.wikipedia.org/wiki/Treaty_of_Constantinople_(1590)', n:'1590年议和，割让的各省见该条。' } ],
  'w:阿拔斯收复赫拉特': [
    { b:'维基百科“阿拔斯大帝”条（英文）', q:'Abbas managed to lure the Uzbek army out of the town by feigning a retreat. A bloody battle ensued on 9 August 1598', u:'https://en.wikipedia.org/wiki/Abbas_the_Great', n:'佯退诱敌，1598年8月9日决战。' },
    { b:'维基百科“阿拔斯大帝”条（英文）', q:'After defeating the Uzbeks, he moved his capital from Qazvin to Isfahan.', u:'https://en.wikipedia.org/wiki/Abbas_the_Great', n:'战后由加兹温迁都伊斯法罕。' } ],
  'w:阿拔斯取大不里士': [
    { b:'维基百科“1603至1612年奥斯曼波斯战争”条（英文）', q:'The Safavid army was able to capture Tabriz on 21 October 1603.', u:'https://en.wikipedia.org/wiki/Ottoman%E2%80%93Safavid_war_(1603%E2%80%931612)', n:'1603年10月21日收复大不里士，战争经过与埃里温之围见该条。' } ],
  'w:平定杰拉里之乱': [
    { b:'维基百科“穆拉德帕夏”条（英文）', q:'which defeated Ali Janbulad, a leader of the Celali revolts against the Ottomans in Aleppo, in 1607 near Lake Amik.', u:'https://en.wikipedia.org/wiki/Kuyucu_Murad_Pasha', n:'1607年在阿勒颇附近击败占布拉特·阿里。' },
    { b:'维基百科“杰拉里起事”条（英文）', q:'Another famine occurred from 1607 to 1608', u:'https://en.wikipedia.org/wiki/Celali_rebellions', n:'连年饥荒。' },
    { b:'维基百科“杰拉里起事”条（英文）', q:'The situation was later described as the Great Flight', u:'https://en.wikipedia.org/wiki/Celali_rebellions', n:'农民弃地逃散。' } ],
  'w:帕特农神庙被炸': [
    { b:'维基百科“摩里亚战争”条（英文）', q:"when, on the evening of 26 September 1687, a mortar shell hit the building, the resulting explosion killed 300 people and led to the complete destruction of the temple's roof and most of the walls", u:'https://en.wikipedia.org/wiki/Morean_War', n:'1687年9月26日傍晚中弹，死三百人，屋顶和大半墙壁炸毁。' },
    { b:'维基百科“帕特农神庙”条（英文）', q:'On 26 September 1687 a Venetian mortar round, fired from the Hill of Philopappos, blew up the magazine.', u:'https://en.wikipedia.org/wiki/Parthenon', n:'威尼斯炮弹引爆存在神庙里的火药。' } ],
  'w:穆罕默德四世被废': [
    { b:'维基百科“穆罕默德四世”条（英文）', q:'on 8 November 1687, it was decided to depose Sultan Mehmed IV and to enthrone his brother Suleiman II as the new Sultan', u:'https://en.wikipedia.org/wiki/Mehmed_IV', n:'1687年11月8日废立。' },
    { b:'维基百科“穆罕默德四世”条（英文）', q:'There was a mutiny among the Ottoman troops.', u:'https://en.wikipedia.org/wiki/Mehmed_IV', n:'莫哈奇战败以后军队哗变。' } ],
});

;
/* 出处：南亚与东南亚 1571—1615、1684—1689 年大事 */
SOURCE({
  "w:西班牙人据马尼拉": [{ b: "莫尔加《菲律宾群岛纪事》（A. de Morga，1609年，英译本1907年）", q: "He founded the city of Sanctisimo Nombre de Jesus in the provinces of Pintados, and then the city of Manila in the island of Luzon.", u: "https://www.gutenberg.org/cache/epub/7001/pg7001.txt", n: "黎牙实比先建宿务城，后建马尼拉城；同书注释记他1571年到马尼拉。" }, { b: "英文维基百科 Miguel López de Legazpi 条", q: "in which silver mined from Mexico and Potosí was exchanged for Chinese silk, porcelain", u: "https://en.wikipedia.org/wiki/Miguel_López_de_Legazpi", n: "由班乃北上占有马尼拉，大帆船以美洲白银换取中国丝绸、瓷器。" }],
  "w:阿克巴取古吉拉特": [{ b: "史密斯《莫卧儿大帝阿克巴》（V. A. Smith, Akbar the Great Mogul，英文，1917年）", q: "found himself in the outskirts of Ahmadabad, distant nearly six hundred miles by the road used", u: "https://archive.org/stream/akbargreatmogul100smit/akbargreatmogul100smit_djvu.txt", n: "九天驰援的路程，途经阿杰梅尔、贾洛尔、帕坦，全军约三千人，敌军约二万。" }],
  "w:德那地逐葡萄牙人": [{ b: "丹弗斯《葡萄牙人在印度》卷二（F. C. Danvers, The Portuguese in India，英文，1894年）", q: "the Portuguese dominion in the island of Ternate came to a dishonourable end", u: "https://archive.org/stream/portugueseinindi02fred/portugueseinindi02fred_djvu.txt", n: "守军求降献堡，苏丹待之宽厚。" }],
  "w:拉杰马哈尔之战": [{ b: "史密斯《莫卧儿大帝阿克巴》（V. A. Smith, Akbar the Great Mogul，英文，1917年）", q: "Daud, whose horse had been bogged, was brought in a prisoner.", u: "https://archive.org/stream/akbargreatmogul100smit/akbargreatmogul100smit_djvu.txt", n: "1576年7月12日（旧历）交战，达乌德被擒处死，孟加拉王国灭亡。" }],
  "w:暹罗脱离缅甸": [{ b: "伍德《暹罗史》（W. A. R. Wood, A History of Siam，英文，1924年）", q: "openly declared to them that he renounced, on behalf of his father, Siam's allegiance to Burma", u: "https://archive.org/stream/historyofsiam035038mbp/historyofsiam035038mbp_djvu.txt", n: "1584年5月纳黎萱在边境宣布脱离缅甸，及缅王设谋加害的经过。" }],
  "w:黎郑收复升龙": [{ b: "《大越史记全书》本纪卷十七", q: "長驅至昇龍城南門，駐兵于沙草津", u: "https://zh.wikisource.org/wiki/大越史記全書/本紀卷之十七", n: "光兴十五年十一月十四日郑松进抵升龙城南，莫茂洽当夜出走，后来在凤眼县寺中被擒。" }],
  "w:洛韦陷落": [{ b: "伍德《暹罗史》（W. A. R. Wood, A History of Siam，英文，1924年）", q: "it was not until the month of July 1594 that Lowek was taken by assault", u: "https://archive.org/stream/historyofsiam035038mbp/historyofsiam035038mbp_djvu.txt", n: "1594年7月暹罗军攻破洛韦，国王萨塔北逃，暹罗留兵驻守、迁走俘虏。" }],
  "w:丹图雷之战": [{ b: "皮里斯《锡兰与葡萄牙人》（P. E. Pieris, Ceylon and the Portuguese，英文，1920年）", q: "This victory, won on the 6th of October 1594, was a magnificent achievement.", u: "https://archive.org/stream/ceylonportuguese00pier/ceylonportuguese00pier_djvu.txt", n: "德·索萨率军护送公主入山，在丹图雷沼泽被围歼，日期为1594年10月6日。" }],
  "w:勃固陷落": [{ b: "伍德《暹罗史》（W. A. R. Wood, A History of Siam，英文，1924年）", q: "was given over to the Arakanese, who looted it for several days, and finally burnt it to ashes", u: "https://archive.org/stream/historyofsiam035038mbp/historyofsiam035038mbp_djvu.txt", n: "东吁王带走莽应里，若开人焚掠勃固，纳黎萱随后赶到。" }],
  "w:阿西尔格尔开城": [{ b: "史密斯《莫卧儿大帝阿克巴》（V. A. Smith, Akbar the Great Mogul，英文，1917年）", q: "a capitulation was arranged which took effect on January 17, 1601", u: "https://archive.org/stream/akbargreatmogul100smit/akbargreatmogul100smit_djvu.txt", n: "阿克巴以金银买通守将，1601年1月17日（旧历）开城，围攻约十个半月。" }],
  "w:荷兰人取安汶": [{ b: "莫尔加《菲律宾群岛纪事》（A. de Morga，1609年，英译本1907年）", q: "the Dutch, who had seized the island and fortress of Amboino", u: "https://www.gutenberg.org/cache/epub/7001/pg7001.txt", n: "荷兰人夺取安汶岛与城堡，又从蒂多雷逐走葡萄牙人。" }],
  "w:阿那毕隆取沙廉": [{ b: "伍德《暹罗史》（W. A. R. Wood, A History of Siam，英文，1924年）", q: "They admitted the Burmese army by night, in April 1613.", u: "https://archive.org/stream/historyofsiam035038mbp/historyofsiam035038mbp_djvu.txt", n: "1613年4月沙廉人夜间开门，德·布里托被处死。" }],
  "w:比贾布尔亡国": [{ b: "莱恩-普尔《奥朗则布与莫卧儿帝国的衰落》（S. Lane-Poole, Aurangzib，英文，1893年）", q: "the besieged were starved out", u: "https://archive.org/stream/aurangzibdecayof00lane/aurangzibdecayof00lane_djvu.txt", n: "围城一年多，守军断粮投降，都城从此荒废。" }],
  "w:英国人离胡格利": [{ b: "《印度帝国地名志》卷十三“Hooghly Town”条（英文，1908年）", q: "In October, 1686, three English soldiers were set upon and beaten in the Hooghly bazar", u: "https://archive.org/stream/imperialgazettee13greauoft/imperialgazettee13greauoft_djvu.txt", n: "1686年10月冲突的起因、英国人攻占炮台后退往苏塔纳提。" }],
  "w:戈尔康达亡国": [{ b: "莱恩-普尔《奥朗则布与莫卧儿帝国的衰落》（S. Lane-Poole, Aurangzib，英文，1893年）", q: "money and promises at last won the day", u: "https://archive.org/stream/aurangzibdecayof00lane/aurangzibdecayof00lane_djvu.txt", n: "1687年1月起围攻，地道、强攻都告失败，阿卜杜拉汗受贿开门。" }],
  "w:暹罗政变": [{ b: "伍德《暹罗史》（W. A. R. Wood, A History of Siam，英文，1924年）", q: "King Narai died, and P'ra P'etraja was at once proclaimed King", u: "https://archive.org/stream/historyofsiam035038mbp/historyofsiam035038mbp_djvu.txt", n: "华尔康6月5日被处死，那莱7月11日去世，帕碧罗阇即位，法军9月底订约撤走。" }],
  "w:桑巴吉被杀": [{ b: "莱恩-普尔《奥朗则布与莫卧儿帝国的衰落》（S. Lane-Poole, Aurangzib，英文，1893年）", q: "Sambhaji was captured by some enterprising Mughals at a moment of careless self-indulgence", u: "https://archive.org/stream/aurangzibdecayof00lane/aurangzibdecayof00lane_djvu.txt", n: "1689年桑巴吉被擒处死，其弟南奔金吉。" }]
});

;
/* 出处：1571 至 1615 年、1684 至 1689 年新增的大事 */
SOURCE({
  'w:图帕克·阿马鲁被杀': [
    { b:'维基百科“新印加国”条（英文）', u:'https://en.wikipedia.org/wiki/Neo-Inca_State', n:'1537年曼科·印加在比尔卡班巴立国，1572年4月14日总督托莱多宣战，6月1日交战，24日入城。' },
    { b:'维基百科“图帕克·阿马鲁”条（英文）', u:'https://en.wikipedia.org/wiki/T%C3%BApac_Amaru', n:'图帕克·阿马鲁在雨林中被追获，押回库斯科，1572年9月24日被斩首。' },
  ],
  'w:葡萄牙人建罗安达': [
    { b:'维基百科“罗安达”条（英文）', u:'https://en.wikipedia.org/wiki/Luanda', n:'1576年1月25日建城，随行移民一百户、士兵四百人。' },
    { b:'维基百科“保罗·迪亚士·德·诺瓦伊斯”条（英文）', u:'https://en.wikipedia.org/wiki/Paulo_Dias_de_Novais', n:'1575年2月到达，后来沿宽扎河深入内地，同恩东戈买卖奴隶。' },
  ],
  'w:新西班牙大疫': [
    { b:'维基百科“科科利兹特利疫病”条（英文）', u:'https://en.wikipedia.org/wiki/Cocoliztli_epidemics', n:'1576至1580年前后的疫情，症状有高烧和口鼻流血，约二百万人死亡。' },
  ],
  'w:罗阿诺克移民失踪': [
    { b:'约翰·史密斯《弗吉尼亚通史》第一卷（John Smith, The General Historie of Virginia, 1624）', q:'one of the chiefe Posts carved in fayre capitall Letters CROATAN, without any signe of distresse', u:'https://www.gutenberg.org/cache/epub/56347/pg56347.txt', n:'书中收入怀特1590年重到罗阿诺克的自述：房屋已拆，柱上刻字，移民不见。' },
  ],
  'w:桑海灭亡': [
    { b:'维基百科“通迪比之战”条（英文）', u:'https://en.wikipedia.org/wiki/Battle_of_Tondibi', n:'1590年10月朱达尔出兵，次年3月13日击败桑海军，随后占领加奥、廷巴克图。' },
    { b:'维基百科“桑海帝国”条（英文）', u:'https://en.wikipedia.org/wiki/Songhai_Empire', n:'桑海亡国，余部在登迪另立君主。' },
  ],
  'w:库拉拉瓦之战': [
    { b:'维基百科“七城之毁”条（英文）', u:'https://en.wikipedia.org/wiki/Destruction_of_the_Seven_Cities', n:'1598年12月23日，佩兰塔罗率三百人伏击，杀死总督洛约拉；1599至1604年河南七城陆续被毁或弃守。' },
    { b:'维基百科“库拉拉瓦之战”条（英文）', u:'https://en.wikipedia.org/wiki/Battle_of_Curalaba', n:'战后各部起兵，双方以比奥比奥河为界。' },
  ],
  'w:于埃纳普蒂纳火山': [
    { b:'维基百科“于埃纳普蒂纳火山”条（英文）', u:'https://en.wikipedia.org/wiki/Huaynaputina', n:'1600年2月19日喷发，延续到三月，十一至十七座村庄被埋；1601至1603年俄国饥荒，约二百万人死亡。' },
  ],
  'w:英国人建詹姆斯敦': [
    { b:'《弗吉尼亚百科》“早期詹姆斯敦”条（英文）', u:'https://encyclopediavirginia.org/entries/jamestown-settlement-early/', n:'1606年12月三船一百零四人出发，1607年5月13日选定建寨之地，九月底死去一半，1609年冬被围，寨中二百四十人只活下六十人。' },
  ],
  'w:尚普兰建魁北克': [
    { b:'帕克曼《法兰西在北美的先驱》（Francis Parkman, Pioneers of France in the New World）', q:'At the middle of May, only eight men of the twenty-eight were alive, and of these half were suffering from disease.', u:'https://www.gutenberg.org/cache/epub/3721/pg3721.txt', n:'1608年建魁北克，二十八人过冬，坏血病后剩八人；次年尚普兰随印第安盟友南下，用火枪击毙易洛魁首领。' },
  ],
  'w:哈得孙遭弃': [
    { b:'詹维尔《亨利·哈得孙》（Thomas A. Janvier, Henry Hudson, 1909）', q:'turne the Master and all the sicke men into the shallop, and let them shift for themselves', u:'https://www.gutenberg.org/cache/epub/13442/pg13442.txt', n:'书中录水手普里基特的记述：1611年6月21日夜船员密谋，次日把哈得孙父子等九人赶上小艇。' },
  ],
  'w:拉萨尔遇害': [
    { b:'帕克曼《拉萨尔与大西部的发现》（Francis Parkman, La Salle and the Discovery of the Great West）', q:'pierced through the brain, La Salle dropped dead', u:'https://www.gutenberg.org/cache/epub/40143/pg40143.txt', n:'拉萨尔误入得克萨斯海岸，北去求援途中被部下杜奥等人伏击枪杀；圣路易堡后来被土著攻毁。' },
  ],
  'w:易洛魁人袭拉欣': [
    { b:'帕克曼《弗龙特纳克伯爵与新法兰西》（Francis Parkman, Count Frontenac and New France）', q:'Concealed by the tempest and the darkness, fifteen hundred warriors landed at La Chine', u:'https://www.gutenberg.org/cache/epub/6875/pg6875.txt', n:'1687年德农维尔焚毁塞内卡人村寨；1689年8月4日夜拉欣遭袭，约二百人被杀，一百二十余人被掳。' },
  ],
});

;
/* 出处：中国与日本、朝鲜的疆域，城邑归属 */
SOURCE({
  'm:cn': [
    { b:'《明史》卷四十《地理志一》', q:'東起遼海，西至嘉峪，南至瓊、崖，北抵雲、朔，東西萬餘里，南北萬里', u:'https://zh.wikisource.org/wiki/明史/卷40', n:'明朝后期疆域的四至。哈密、河套已弃，西北止于嘉峪关，北边止于大同、朔州一线，图中河套与嘉峪关以西不作明朝颜色。' },
    { b:'《明史》卷二百五十九《袁崇焕传》', q:'乃撤錦州、右屯、大、小淩河及松山、杏山、塔山守具，盡驅屯兵入關', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'辽西各城在天启五年（1625年）冬撤守。锦州、松山先在天启二年失去，五年复守，冬天又弃，本图在宁远之战时只留宁远一城。' },
    { b:'《清史稿》卷二《太宗本纪一》', q:'兩翼兵來會。是日，大軍馳七百里，西至黃河木訥漢山，東至宣府，自歸化城南至明邊境，所在察哈爾部民悉俘之', u:'https://zh.wikisource.org/wiki/清史稿/卷2', n:'天聪六年（1632年）后金兵已到归化城与黄河边。察哈尔、归化城一带在天聪九年额哲投降后改作后金颜色。' },
    { b:'《清史稿》卷五百二十《藩部三》', q:'天聰九年，大軍收林丹汗子額哲於黃河西托里圖地，未至，額璘臣私要額哲盟', u:'https://zh.wikisource.org/wiki/清史稿/卷520', n:'察哈尔与鄂尔多斯在天聪九年（1635年）归附后金，河套自此改色。' },
    { b:'《清史稿》卷三《太宗本纪二》', q:'自東北海濱以訖西北，其間使犬、使鹿產狐產貂之地，暨厄魯特部、斡難河源，皆我臣服，蒙古、朝鮮盡入版圖', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'皇太极崇德七年（1642年）致明书。图中黑龙江中下游和东海各部自这一年画归清朝。' },
    { b:'《明史》卷三百零九《流贼传·李自成》', q:'使高一功、馮雄守襄陽，任繼光守荊州，藺養成、牛萬才守夷陵……於是河南、湖廣、江北諸賊莫不聽命', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'李自成攻下湖广北部后分兵驻守各城，时在崇祯十五年末至十六年（1643年），图中襄阳、荆州、承天、夷陵因此画归李自成。' },
    { b:'《清史稿》卷五《世祖本纪二》', q:'官軍復沅靖，進取貴陽、平越、鎮遠等府，南丹、那地、獨山等州，撫寧土司俱降', u:'https://zh.wikisource.org/wiki/清史稿/卷5', n:'贵州在顺治十五年（1658年）先归清朝，次年清军才进入云南。' },
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'提督鄭蛟麟，總兵譚弘、吳之茂反四川，巡撫羅森、降將軍孫延齡以有德舊部反廣西，精忠反福建', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'康熙十三年（1674年）春，四川、广西、福建相继脱离清朝，图中画作三藩颜色。' },
    { b:'《清史稿》卷五百二十五《藩部八·西藏》', q:'以青海地廣，令子孫遊牧，而喀木、康輸其賦。衛地則第巴奉達賴居之，藏地則藏巴汗居之', u:'https://zh.wikisource.org/wiki/清史稿/卷525', n:'固始汗先据青海与康区，后来才取代藏巴汗。青海自1637年起归和硕特部，卫藏仍标西藏。' },
    { b:'《明史》卷三百三十《西域二》', q:'切盡弟火落赤及俺答庶兄子永邵卜遂留居青海不去', u:'https://zh.wikisource.org/wiki/明史/卷330', n:'万历以后青海为西迁的蒙古部落所据，不在明朝辖下。和硕特部到来以前，图中标为甘青诸部。' },
    { b:'《钦定外藩蒙古回部王公表传》卷一百八《额贝都拉列传》', q:'額貝都拉，哈密回部人，初號達爾漢伯克，𨽻凖噶爾', u:'https://zh.wikisource.org/wiki/欽定外藩蒙古回部王公表傳/卷之一百八', n:'哈密在康熙中叶以前已隶准噶尔。图中天山南路在1679至1680年间改归准噶尔。' },
  ],
  'm:jp': [
    { b:'《清史稿》卷五百二十六《属国一·朝鲜》', q:'中國與朝鮮既以鴨綠江為界，而土門江自長白山東邊流出東南入海，土門江西南屬朝鮮，東北屬中國，亦以江為界', u:'https://zh.wikisource.org/wiki/清史稿/卷526', n:'康熙五十年上谕，追述中国与朝鲜向来的国界。本图朝鲜北界即沿鸭绿江、图们江描画。' },
    { b:'《明史》卷三百二十《外国一·朝鲜》', q:'時毛文龍以總兵鎮皮島，招集逃民為兵，而仰給於朝鮮', u:'https://zh.wikisource.org/wiki/明史/卷320', n:'皮岛是朝鲜近海的岛，天启年间才有明军驻守，图中在1622年以前标为朝鲜。' },
    { b:'《德川实纪·常宪院殿御实纪》卷三，天和元年二月二十五日', q:'堀田備中守正俊五万石益封あり。上野安中より下野の古河に轉じ', u:'https://ja.wikisource.org/wiki/常憲院殿御実紀/卷三', n:'1681年4月古河由土井家改归堀田家；同日土井家移往志摩鸟羽，阿部家移往丹后宫津。' },
    { b:'《德川实纪·常宪院殿御实纪》卷四，天和元年七月', q:'松平下總守忠弘。下野國宇都宮より陸奧國白川にうつり。本多下野守忠平壹萬石くはへられて。白川より宇都宮に轉ず', u:'https://ja.wikisource.org/wiki/常憲院殿御実紀/卷四', n:'1681年9月宇都宫与白河两藩对调藩主。同卷又记越后高田收公、上野沼田真田家除封。' },
    { b:'《德川实纪·常宪院殿御实纪》卷五，天和二年二月', q:'本多中務大輔忠國封を轉じて。陸奧國福島より播磨國姫路にうつされ', u:'https://ja.wikisource.org/wiki/常憲院殿御実紀/卷五', n:'1682年3月姬路由松平直矩改归本多忠国，福岛随之收归幕府。同卷又记松平直明由大野移明石。' },
    { b:'村山和夫《高田藩》（现代书馆，2008年；据日文维基百科“高田藩”条转引）', u:'https://ja.wikipedia.org/wiki/高田藩', n:'越后高田先后属松平忠辉、酒井家、松平忠昌、松平光长，至1681年归幕府。' },
  ],
  'c:沈阳': [
    { b:'《清史稿》卷一《太祖本纪》', q:'乙卯，入瀋陽。復敗其援軍總兵陳策等於渾河', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'天命六年（1621年）三月后金攻取沈阳。' },
  ],
  'c:辽阳': [
    { b:'《清史稿》卷一《太祖本纪》', q:'袁應泰自焚死，御史張銓被執，不屈死。癸亥，入遼陽', u:'https://zh.wikisource.org/wiki/清史稿/卷1', n:'天命六年三月辽阳失守，在沈阳之后八日。' },
  ],
  'c:锦州': [
    { b:'《明史》卷二百五十九《袁崇焕传》', q:'遣將分據錦州、松山、杏山、右屯及大、小淩河，繕城郭居之', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'天启五年（1625年）夏明军重占锦州，同年冬撤守，次年冬再议恢复。' },
    { b:'《清史稿》卷三《太宗本纪二》', q:'克錦州，祖大壽以所部七千餘人出降', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'崇德七年（1642年）三月锦州归清。' },
  ],
  'c:旅顺': [
    { b:'《明史》卷二十三《庄烈帝纪一》', q:'大清兵取旅順，總兵官黃龍死之', u:'https://zh.wikisource.org/wiki/明史/卷23', n:'崇祯六年（1633年）七月旅顺失守。' },
  ],
  'c:皮岛': [
    { b:'《清史稿》卷三《太宗本纪二》', q:'阿濟格師克皮島，斬明總兵沈世魁、金日觀', u:'https://zh.wikisource.org/wiki/清史稿/卷3', n:'崇德二年（1637年）四月清军攻取皮岛。清军随后撤回，此后本图复归朝鲜。' },
  ],
  'c:北京': [
    { b:'《明史》卷二十四《庄烈帝纪二》', q:'丁未，昧爽，內城陷。帝崩於萬歲山', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'崇祯十七年三月十九日北京归大顺。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'五月戊子朔，以捷書宣示朝鮮、蒙古。己丑，大軍抵燕京，故明文武諸臣士庶郊迎五里外', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治元年五月初二日清军入北京，大顺据有北京约四十天。' },
  ],
  'c:西安': [
    { b:'《明史》卷三百零九《流贼传·李自成》', q:'進攻西安，守將王根子開東門納賊', u:'https://zh.wikisource.org/wiki/明史/卷309', n:'崇祯十六年（1643年）十月西安归李自成。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'多鐸師至西安，自成奔商州', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治二年正月西安归清。' },
  ],
  'c:大同': [
    { b:'《清史稿》卷四《世祖本纪一》', q:'癸巳，姜瓖以大同叛，總督耿焞走陽和', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治五年十二月初三日姜瓖反清，已在公历1649年1月。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'大同賊被圍久，飢死殆盡，偽總兵楊震威斬姜瓖及其弟', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治六年（1649年）八月大同复归清朝。' },
  ],
  'c:开封': [
    { b:'《明史》卷二百七十七《陈潜夫传》', q:'啟隆聞風遁去。遂渡河而北，大破賊將陳德於柳園', u:'https://zh.wikisource.org/wiki/明史/卷277', n:'崇祯十七年五月陈潜夫逐走大顺所设官员，开封归南明。' },
    { b:'《清史稿》卷四《世祖本纪一》', q:'由南陽合軍歸德，所過迎降，河南悉平', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治二年（1645年）三月河南归清。' },
  ],
  'c:荆州': [
    { b:'《明史》卷二十四《庄烈帝纪二》', q:'李自成陷襄陽，據之。左良玉奔承天，尋走武昌。賊分兵下德安、彝陵，荊門，遂陷荊州', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'崇祯十五年十二月（1643年初）荆州归李自成。' },
    { b:'《明史》卷二百七十三《左良玉传》', q:'時李自成敗於關門，良玉得以其間稍復楚西境之荊州、德安、承天', u:'https://zh.wikisource.org/wiki/明史/卷273', n:'1644年左良玉收复荆州、承天，次年归清。' },
  ],
  'c:武昌': [
    { b:'《明史》卷二十四《庄烈帝纪二》', q:'張獻忠陷武昌，沈楚王華奎於江……左良玉復武昌、漢陽', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'崇祯十六年五月张献忠取武昌，八月左良玉收复，张献忠据城不足三个月。' },
  ],
  'c:长沙': [
    { b:'《明史》卷二十四《庄烈帝纪二》', q:'丙戌，陷長沙。庚寅，陷衡州……左良玉復長沙', u:'https://zh.wikisource.org/wiki/明史/卷24', n:'崇祯十六年八月至十二月，张献忠短暂据有长沙。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'甲寅，吳三桂陷長沙，副將黃正卿叛應之，旁陷衡州……甲子，岳樂復長沙', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙十三年（1674年）长沙归吴三桂，十八年（1679年）归清。' },
  ],
  'c:岳州': [
    { b:'《清史稿》卷六《圣祖本纪一》', q:'甲寅，貝勒察尼督水師圍岳州，賊將吳應麒遁，復岳州', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙十八年正月（1679年2月）岳州归清，湖南各府相继收复。' },
  ],
  'c:衡州': [
    { b:'《明史》卷二百八十《何腾蛟传》', q:'監軍御史余鯤起、職方主事李甲春取寶慶，諸將亦取衡州，馬進忠取常德，所失地多復', u:'https://zh.wikisource.org/wiki/明史/卷280', n:'1648年冬衡州复归南明。' },
    { b:'《清史稿》卷五《世祖本纪二》', q:'追至衡山，擊敗之，又敗之于衡州。尼堪薨于軍', u:'https://zh.wikisource.org/wiki/清史稿/卷5', n:'顺治九年（1652年）十一月清军与李定国战于衡州，李定国随后南退，衡州仍归清朝。' },
  ],
  'c:南京': [
    { b:'《清史稿》卷四《世祖本纪一》', q:'多鐸師至南京，故明福王朱由崧及大學士馬士英遁走太平，忻城伯趙之龍、大學士王鐸、禮部尚書錢謙益', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治二年五月十五日南京归清。' },
  ],
  'c:南昌': [
    { b:'《清史稿》卷四《世祖本纪一》', q:'二月甲戌，金聲桓及王得仁以南昌叛……譚泰、何洛會復南昌，金聲桓投水死，王得仁伏誅', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治五年（1648年）春南昌反清，六年正月（1649年3月）城破。' },
  ],
  'c:吉安': [
    { b:'《明史》卷二百七十八《杨廷麟传》', q:'九月，大兵屯泰和，副將徐必達戰敗，廷麟、同升乘虛復吉安、臨江', u:'https://zh.wikisource.org/wiki/明史/卷278', n:'吉安1645年夏归清，秋天由杨廷麟收复，次年春再失。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'吳三桂將高大傑陷吉安', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙十五年（1676年）吉安归吴三桂，次年春收复。' },
  ],
  'c:成都': [
    { b:'《明史》卷二百七十九《樊一蘅传》', q:'時張獻忠已據全蜀，惟遵義未陷', u:'https://zh.wikisource.org/wiki/明史/卷279', n:'1644年张献忠据有四川，只有遵义仍归明朝。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'趙良棟復龍安府，進至綿竹，偽巡撫張文等迎降，遂入成都', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙十九年正月（1680年2月）成都归清。' },
  ],
  'c:重庆': [
    { b:'《明史》卷二百四十九《朱燮元传》', q:'賊遂據重慶，播州遺孽及諸亡命奸人蜂起應之', u:'https://zh.wikisource.org/wiki/明史/卷249', n:'天启元年（1621年）奢崇明据重庆，次年收复。' },
    { b:'《明史》卷二百七十九《樊一蘅传》', q:'會巡撫馬乾復重慶，松潘副將朱化龍、同知詹天顏擊斬賊將王運行，復龍安、茂州', u:'https://zh.wikisource.org/wiki/明史/卷279', n:'张献忠取重庆不久，明军即行收复。' },
    { b:'《清史稿》卷五《世祖本纪二》', q:'官軍敗賊於合州，克重慶', u:'https://zh.wikisource.org/wiki/清史稿/卷5', n:'顺治十五年（1658年）四月重庆归清。' },
  ],
  'c:贵阳': [
    { b:'王夫之《永历实录》卷一', q:'可望攻陷貴陽，已而棄貴去，攻犯雲南', u:'https://zh.wikisource.org/wiki/永曆實錄', n:'永历元年（1647年）孙可望过贵阳入云南，贵阳复归明朝，三年后才再取贵阳。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'甲子，貝子彰泰進復平越，遂入貴陽。逆渠吳世璠及吳應麒等夜遁', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'贵阳归清，本纪系于康熙十九年十一月，即公历1680年12月。' },
  ],
  'c:昆明': [
    { b:'《清史稿》卷五《世祖本纪二》', q:'庚子，多尼克雲南，以捷聞', u:'https://zh.wikisource.org/wiki/清史稿/卷5', n:'顺治十六年正月（1659年）昆明归清。' },
    { b:'《清史稿》卷四百七十四《吴三桂传》', q:'線緎等謀執世璠及郭壯圖以降，世璠與壯圖皆自殺', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'康熙二十年十月昆明城破，云南复归清朝。' },
  ],
  'c:桂林': [
    { b:'《清史稿》卷五《世祖本纪二》', q:'孔有德克桂林，斬故明靖江王及文武官四百七十三人……故明將孫可望陷桂林，定南王孔有德死之', u:'https://zh.wikisource.org/wiki/清史稿/卷5', n:'桂林1650年归清，1652年七月由李定国收复。原书把李定国之师记作孙可望。' },
    { b:'《清史稿》卷二百三十四《孔有德传（附全节）》', q:'十年正月，復平樂。馬雄守梧州，而與國安共擊破明將陳經猷、王應龍，遂克桂林', u:'https://zh.wikisource.org/wiki/清史稿/卷234', n:'顺治十年（1653年）桂林再归清朝。' },
  ],
  'c:南宁': [
    { b:'《清史稿》卷五《世祖本纪二》', q:'戊午，孔有德克廣西南寧、慶遠、思恩……廣西南寧、太平、思恩諸府平', u:'https://zh.wikisource.org/wiki/清史稿/卷5', n:'顺治八年十二月南宁初归清朝，次年李定国收复广西，至顺治十六年（1659年）五月才平定。' },
  ],
  'c:广州': [
    { b:'《清史稿》卷四《世祖本纪一》', q:'佟養甲、李成棟率師討之，斬聿鐭及周王肅……廣州平……乙丑，尚可喜復廣州，餘眾降', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'广州1647年初归清，1648年李成栋反正，1650年十一月初二日再归清朝。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'尚之信劫其父以降賊', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙十五年（1676年）广州归附吴三桂，次年尚之信降清。' },
  ],
  'c:高州': [
    { b:'佚名《行在阳秋》', q:'安西王李定國帥兵入高州，張月來歸', u:'https://zh.wikisource.org/wiki/行在陽秋', n:'1654年李定国取高州，并进兵雷州、廉州。' },
    { b:'《清史稿》卷二百二十四《李定国传》', q:'可喜等撫定高、雷、廉三府及廣西橫州', u:'https://zh.wikisource.org/wiki/清史稿/卷224', n:'顺治十二年（1655年）高州、雷州、廉州归清。' },
  ],
  'c:福州': [
    { b:'《清史稿》卷四《世祖本纪一》', q:'遂定汀州、漳州、泉州、興化，進克福州，悉降其眾。福建平', u:'https://zh.wikisource.org/wiki/清史稿/卷4', n:'顺治三年（1646年）福州归清。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'耿精忠遣子顯祚獻偽印乞降，傑書入福州', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙十五年十月（1676年11月）福州由耿精忠交还清朝。' },
  ],
  'c:漳州': [
    { b:'《清史稿》卷五《世祖本纪二》', q:'乙亥，鄭成功陷漳州，圍泉州', u:'https://zh.wikisource.org/wiki/清史稿/卷5', n:'顺治十一年十二月（1655年1月）郑成功取漳州。' },
    { b:'《清史稿》卷六《圣祖本纪一》', q:'康親王傑書敗鄭錦於興、泉，賊棄漳州遁，復海澄', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙十六年（1677年）二月郑经弃漳州。' },
  ],
  'c:厦门': [
    { b:'《清史稿》卷六《圣祖本纪一》', q:'耿繼茂、施琅會荷蘭師船剿海寇，克廈門，取浯嶼、金門二島，鄭錦遁於台灣', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙二年十月（1663年11月）厦门归清。郑经1674年重据厦门，至1680年春弃守。' },
  ],
  'c:舟山': [
    { b:'《清史稿》卷五《世祖本纪二》', q:'陳錦、金礪克舟山，故明魯王遁走……鄭成功將陷舟山，副將把成功降於賊……遂復舟山', u:'https://zh.wikisource.org/wiki/清史稿/卷5', n:'舟山1651年秋归清，1655年冬由郑军收复，1656年秋再归清朝。' },
  ],
  'c:兰州': [
    { b:'《清史稿》卷六《圣祖本纪一》', q:'王輔臣陷蘭州……甲申，克蘭州', u:'https://zh.wikisource.org/wiki/清史稿/卷6', n:'康熙十四年（1675年）二月兰州归王辅臣，六月清军收复。' },
  ],
  'c:衢州': [
    { b:'《清史稿》卷四百七十四《耿精忠传》', q:'浙江總督李之芳聞亂，出駐衢州，遣副將王廷梅等四出禦戰', u:'https://zh.wikisource.org/wiki/清史稿/卷474', n:'三藩之乱中衢州始终由清军据守，本图不作耿精忠辖地。' },
  ],
  'c:澎湖': [
    { b:'《明史》卷三百二十五《外国六·和兰》', q:'已而互市不成，番人怨，復築城彭湖，掠漁舟六百餘艘……彭湖之警以息，而其據台灣者猶自若也', u:'https://zh.wikisource.org/wiki/明史/卷325', n:'天启二年至四年（1622至1624年）荷兰人占据澎湖，明军迫其离开。' },
    { b:'《清史稿》卷七《圣祖本纪二》', q:'閏六月戊午，施琅克澎湖', u:'https://zh.wikisource.org/wiki/清史稿/卷7', n:'康熙二十二年（1683年）澎湖归清。' },
  ],
  'c:台湾': [
    { b:'阮旻锡《海上见闻录》卷二', q:'其地在東南海中，延亙數千里，土番雜處。天啟年間，歐羅巴紅夷占居之，於港口築城', u:'https://zh.wikisource.org/wiki/海上見聞錄/卷2', n:'荷兰人只在海口筑城，岛上多为原住民所居。图中内山与东部始终不作荷兰、郑氏或清朝颜色。' },
    { b:'《清史稿》卷七《圣祖本纪二》', q:'施琅疏報師入台灣，鄭克塽率其屬劉國軒等迎降，台灣平', u:'https://zh.wikisource.org/wiki/清史稿/卷7', n:'康熙二十二年八月台湾归清。' },
  ],
  'c:宁远': [
    { b:'《明史》卷二百五十九《袁崇焕传》', q:'我寧前道也，官此當死此，我必不去', u:'https://zh.wikisource.org/wiki/明史/卷259', n:'天启五年冬关外各城撤守，只有宁远由袁崇焕留守。' },
  ],
});

;
/* 出处：海外疆域与城邑归属 */
SOURCE({
  'm:eu': [
    { b:'《明斯特和约》（神圣罗马帝国与法国，1648年10月24日）英译本第七十一条', q:'Right of Sovereignty……upon the Bishopricks of Metz, Toul, and Verdun……shall for the future appertain to the Crown of France', u:'https://avalon.law.yale.edu/17th_century/westphal.asp', n:'梅斯、图勒、凡尔登三主教区割归法国。法国自1552年起已实际占有三城，本图因此自始即画作法国，此约使占有得到帝国承认。' },
    { b:'《明斯特和约》（神圣罗马帝国与法国，1648年10月24日）英译本第七十四条', q:'the City of Brisac, the Landgraveship of Upper and Lower Alsatia, Suntgau, and the Provincial Lordship of ten Imperial Citys', u:'https://avalon.law.yale.edu/17th_century/westphal.asp', n:'皇帝与奥地利家把布赖萨赫、阿尔萨斯伯爵领、松德高和十座帝国城市的监护权让与法国。十城仍留在帝国之内，本图到1673年法军进占以后才改画。' },
    { b:'《奥斯纳布吕克和约》（神圣罗马帝国与瑞典，1648年10月24日）法译本第十条', q:'la ville et le port de Wismar, avec le fort de Walfisch', u:'https://mjp.univ-perp.fr/traites/1648osnabruck3.htm', n:'维斯马割与瑞典。同条并把西波美拉尼亚、吕根岛、斯德丁、不来梅大主教区和费尔登主教区割与瑞典，第十一条以哈尔伯施塔特、明登补偿勃兰登堡。' },
    { b:'《明斯特和约》（西班牙与荷兰共和国，1648年1月30日）法文本第三条', q:'Ville & Marquisat de Berges sur Zoom, Ville & Baronnie de Breda, Ville de Mastricht & ressort d\'icelle', u:'https://mjp.univ-perp.fr/traites/1648pb.htm', n:'西班牙承认斯海尔托亨博斯、贝亨奥普佐姆、布雷达、马斯特里赫特、格拉弗、许尔斯特等地归荷兰，荷兰与西属尼德兰的疆界由此而定。' },
    { b:'《比利牛斯条约》（法国与西班牙，1659年11月7日）第四十二条', q:'villes, places et chasteaux, bourgs, villages et lieux qui composent lesdits Comtez et viguerie de Roussillon et de Conflans', u:'https://mjp.univ-perp.fr/traites/1659pyrenees2.htm', n:'鲁西永、孔夫朗归法国，加泰罗尼亚归西班牙，两国以比利牛斯山为界。第三十五至三十九条另割阿图瓦、格拉沃利讷、蒂永维尔、蒙梅迪、阿韦讷等地。' },
    { b:'《亚琛和约》（法国与西班牙，1668年5月2日）第三条', q:'Douay, le fort de Scarpe compris, Tournay, Oudenarde, Lille, Armentieres, Courtray, Bergues & Furnes', u:'https://mjp.univ-perp.fr/traites/1668aix.htm', n:'遗产战争中法军在佛兰德所占各城归法国，弗朗什孔泰交还西班牙。' },
    { b:'《奈梅亨和约》（法国与西班牙，1678年9月17日）第十一、十二条', q:'Cambray, Aire, Saint Omer, Ypres, Warvik, et Warneton, Poperinghen, Bailleul, Cassel, Bavay, et Maubeuge', u:'https://mjp.univ-perp.fr/traites/1678nimegue.htm', n:'康布雷、圣奥梅尔、伊普尔等城与弗朗什孔泰归法国；沙勒罗瓦、阿特、奥德纳尔德、科特赖克交还西班牙。' },
    { b:'《比利牛斯条约》（法国与西班牙，1659年11月7日）第六十条', q:'au mesme estat qu\'elles estoient avant le changement qui y arriva au mois de Decembre', u:'https://mjp.univ-perp.fr/traites/1659pyrenees2.htm', n:'条约所说的变动，指1640年12月葡萄牙脱离西班牙自立。本图从该月起把葡萄牙单独设色。' },
  ],
  'm:ne': [
    { b:'《布罗克豪斯与叶夫龙百科辞典》“斯托尔博沃条约”条（Энциклопедический словарь Брокгауза и Ефрона, Столбовский договор）', q:'оставляла за собою Ивангород, Яму, Копорье, Орешек, Корелу (Кексгольм) и Ижору (Ингрию)', u:'https://ru.wikisource.org/wiki/ЭСБЕ/Столбовский_договор', n:'1617年瑞典交还诺夫哥罗德，保留伊万哥罗德、科波里耶、诺特堡、凯克斯霍尔姆与英格里亚。' },
    { b:'《布罗克豪斯与叶夫龙百科辞典》“德乌利诺停战”条（Энциклопедический словарь Брокгауза и Ефрона, Деулинское перемирие）', q:'Смоленск, Дорогобуж, Рославль, Чернигов, Стародуб, Новгород-Северский, Трубчевск, Себеж, Серпейск, Невель', u:'https://ru.wikisource.org/wiki/ЭСБЕ/Деулинское_перемирие', n:'1618年12月停战，俄国让出斯摩棱斯克、切尔尼戈夫等城。本图自1619年1月起改属波兰立陶宛。' },
    { b:'《罗斯基勒和约》（丹麦与瑞典，1658年2月26日）第五、六条', q:'provincierne Hallandh……Skåne, Blekinge, Bornholm……Bahus slått och lähn sampt Trunfhiems gårdh och lähn', u:'https://da.wikisource.org/wiki/Freden_i_Roskilde', n:'丹麦把哈兰、斯科讷、布莱金厄、博恩霍尔姆、布胡斯和特隆赫姆割与瑞典。原件署旧历，合新历3月8日。博恩霍尔姆与特隆赫姆当年末又回到丹麦手中。' },
    { b:'《布罗克豪斯与叶夫龙百科辞典》“卡尔迪斯和约”条（Энциклопедический словарь Брокгауза и Ефрона, Кардисский мир）', q:'Россия возвратила Швеции все завоеванные в Ливонии города: Кокенгаузен, Дерпт, Мариенбург', u:'https://ru.wikisource.org/wiki/ЭСБЕ/Кардисский_мир', n:'1661年6月21日（新历7月1日）俄国把科肯豪森、多尔帕特等城交还瑞典。' },
    { b:'《俄国人名辞典》“阿列克谢·米哈伊洛维奇”条（Русский биографический словарь, Алексей Михайлович）', q:'Польша получила Витебск, Полоцк, Динабург и всю Ливонию, а также правобережную Украйну; Киев на два года оставался за Россией', u:'https://ru.wikisource.org/wiki/РБС/ВТ/Алексей_Михайлович', n:'安德鲁索沃停战（1667年）的分界：维捷布斯克、波洛茨克、迪纳堡和右岸乌克兰归波兰，基辅由俄国暂管两年。俄国到期没有交还，所以本图把基辅画作俄国占领。' },
    { b:'《大英百科全书》第十一版（1911年）“科普鲁律”条（Encyclopædia Britannica, 11th ed., Kuprili）', q:'the treaty of Zurawno (October 16, 1676), retaining Kaminiec, Podolia and the greater part of the Ukraine', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Kuprili', n:'奥斯曼1672年据布查奇和约取得卡缅涅茨与波多利亚，1676年茹拉夫诺和约仍予保留。' },
    { b:'Brian L. Davies, Warfare, State and Society on the Black Sea Steppe, 1500–1700（据英文维基百科 Treaty of Buchach 条转引）', u:'https://en.wikipedia.org/wiki/Treaty_of_Buchach', n:'1672年布查奇和约：波多利亚割归奥斯曼，布拉茨拉夫与基辅省南部归多罗申科的哥萨克酋长国，和约未经波兰议会批准。' },
  ],
  'm:me': [
    { b:'《大英百科全书》第十一版（1911年）“穆拉德”条（Encyclopædia Britannica, 11th ed., Murad）', q:'the Persian war which led to the capture of Bagdad (1638) and the conclusion of an honourable peace (May 7, 1639)', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Murad', n:'穆拉德四世1638年收复巴格达，次年与波斯议和，两河流域此后属奥斯曼。' },
    { b:'Selçuk Akşin Somel, Historical Dictionary of the Ottoman Empire（据英文维基百科 Treaty of Zuhab 条转引）', u:'https://en.wikipedia.org/wiki/Treaty_of_Zuhab', n:'1639年5月17日祖哈布条约：东亚美尼亚、东格鲁吉亚、希尔万留在波斯，西格鲁吉亚与两河流域归奥斯曼。' },
    { b:'《大英百科全书》第十一版（1911年）“克里特”条（Encyclopædia Britannica, 11th ed., Crete）', q:'Venice was allowed to retain possession of Grabusa, Suda and Spinalonga on the north', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crete', n:'1669年9月干地亚投降，全岛归奥斯曼，威尼斯只保留格拉布萨、苏达、斯皮纳隆加三处小岛要塞。' },
    { b:'《大英百科全书》第十一版（1911年）“也门”条（Encyclopædia Britannica, 11th ed., Yemen）', q:'the expulsion of the Turks in 1630 till its reconquest in 1871', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Yemen', n:'奥斯曼势力退出也门高原，由伊玛目统治。该书概记为1630年，本图画萨那1629年归也门，穆哈等红海沿岸各城1636年归也门。' },
    { b:'《大英百科全书》第十一版（1911年）“马斯喀特”条（Encyclopædia Britannica, 11th ed., Muscat）', q:'In 1650 the Portuguese were finally expelled from Oman', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Muscat', n:'1650年葡萄牙人退出马斯喀特，阿曼沿海归伊玛目。' },
    { b:'《大英百科全书》第十一版（1911年）“拉科齐”条（Encyclopædia Britannica, 11th ed., Rákóczy）', q:'Nearly the whole of imperial Hungary was soon in his hands', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Rákóczy', n:'1644年拉科齐·久尔吉一世起兵，占据上匈牙利，次年在林茨议和。本图自1644年起画作占领，和约订立后改属特兰西瓦尼亚。' },
  ],
  'm:ca': [
    { b:'《布罗克豪斯与叶夫龙百科辞典》“叶尼塞斯克”条（Энциклопедический словарь Брокгауза и Ефрона, Енисейск）', q:'основан в 1618 г. боярским сыном Албычевым и стрелецким сотником Черкасом Рукиным', u:'https://ru.wikisource.org/wiki/ЭСБЕ/Енисейск', n:'俄国人进到叶尼塞河中游。此书记作1618年，指派人前往之年；本图用木寨建成的1619年。' },
    { b:'《布罗克豪斯与叶夫龙百科辞典》“克拉斯诺亚尔斯克”条（Энциклопедический словарь Брокгауза и Ефрона, Красноярск）', q:'енисейским воеводой Дубенским в 1628 г., в виде небольшого укрепления (острога)', u:'https://ru.wikisource.org/wiki/ЭСБЕ/Красноярск', n:'克拉斯诺亚尔斯克1628年筑寨，俄国人在叶尼塞河上游立足。' },
    { b:'《布罗克豪斯与叶夫龙百科辞典》“雅库茨克”条（Энциклопедический словарь Брокгауза и Ефрона, Якутск）', q:'основан в 1632 г. в 15 вер. ниже нынешнего города горстью казаков, под предводительством сотника Петра Бекетова', u:'https://ru.wikisource.org/wiki/ЭСБЕ/Якутск', n:'别克托夫1632年在勒拿河筑雅库特寨，俄国人由此东进。' },
    { b:'《布罗克豪斯与叶夫龙百科辞典》“鄂霍次克”条（Энциклопедический словарь Брокгауза и Ефрона, Охотск）', q:'покорил здешних тунгусов и в 3 верстах от устья поставил зимовье; в 1649 г.', u:'https://ru.wikisource.org/wiki/ЭСБЕ/Охотск', n:'谢尔科夫尼科夫1647年到鄂霍塔河口建过冬营地，1649年改筑木寨。本图自1647年起画归俄国。' },
    { b:'《布罗克豪斯与叶夫龙百科辞典》“托木斯克”条（Энциклопедический словарь Брокгауза и Ефрона, Томск）', q:'основан в 1604 г., казацким головою Писемским и боярским сыном Тырковым', u:'https://ru.wikisource.org/wiki/ЭСБЕ/Томск', n:'托木斯克建于1604年，本图开始时鄂毕河上游已属俄国。' },
  ],
  'm:in': [
    { b:'罗伯特·诺克斯《锡兰岛史述》（Robert Knox, An Historical Relation of the Island Ceylon, 1681）第一部第一章', q:'I begin with the Sea-Coasts. Of all which the Hollander is Master: On the North end the chief places are Jafnipatan, and the Iland of Manaur', u:'https://www.gutenberg.org/cache/epub/14346/pg14346.txt', n:'作者1660至1679年被扣留在康提，记锡兰沿海都在荷兰人手中，康提国王据有内地。' },
    { b:'《大英百科全书》第十一版（1911年）“阿萨姆”条（Encyclopædia Britannica, 11th ed., Assam）', q:'His general, Mir Jumla, defeated the rajah, who fled to the mountains, and most of the chiefs made their submission to the conqueror', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Assam', n:'米尔·朱木拉攻入阿洪姆都城加尔冈，雨季中兵疫损失惨重，随后议和退兵。本图画作1662年3月占领，1663年1月撤出。' },
    { b:'《大英百科全书》第十一版（1911年）“沙贾汗”条（Encyclopædia Britannica, 11th ed., Shah Jahan）', q:'the destruction of the kingdom of Ahmadnagar (1636)', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Shah_Jahan', n:'1636年艾哈迈德讷格尔亡，北半归莫卧儿，南半归比贾布尔。' },
    { b:'《大英百科全书》第十一版（1911年）“希瓦吉”条（Encyclopædia Britannica, 11th ed., Sivaji）', q:'Sivaji won for the Mahrattas practical supremacy in western India', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Sivaji', n:'希瓦吉先后与比贾布尔、莫卧儿相争，在西高止山一带立国。' },
    { b:'《大英百科全书》第十一版（1911年）“孟买”条（Encyclopædia Britannica, 11th ed., Bombay City）', q:'was not actually occupied by the British until 1665', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Bombay_City', n:'孟买1661年作为葡萄牙公主的嫁妆许给英国，1665年才交割，1668年由英王转交东印度公司。本图用1665年。' },
  ],
  'm:se': [
    { b:'《大越史记全书》本纪卷十八', q:'襲擊左鎭屬將茂郡公范必全于布政州，破之，必全以州降賊', u:'https://zh.wikisource.org/wiki/大越史記全書/本紀卷之十八', n:'乙未年（1655）四月阮福濒的军队越界取布政州，继而进占石河等处。此书尊黎、郑，称阮氏为贼。阮军1660年退回，两家仍以灵江为界。' },
    { b:'《明史》卷三百二十三《美洛居传》', q:'令各罷兵，分國中萬老高山為界，山以北屬紅毛番，南屬佛郎機', u:'https://zh.wikisource.org/wiki/明史/卷323', n:'德那地岛北部属荷兰人，南部属西班牙人（佛郎机），香料群岛由两国分据。西班牙人1663年撤走。' },
    { b:'《大英百科全书》第十一版（1911年）“马六甲”条（Encyclopædia Britannica, 11th ed., Malacca）', q:'finally fell to a joint attack of the Dutch and the Achinese in 1641', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Malacca', n:'马六甲1641年由葡萄牙转归荷兰。原书说亚齐人参加围攻，实际出兵相助的是柔佛。' },
    { b:'David Ormrod, Gijs Rommelse, War, Trade and the State: Anglo-Dutch Conflict, 1652–89（据英文维基百科 Treaty of Bongaya 条转引）', u:'https://en.wikipedia.org/wiki/Treaty_of_Bongaya', n:'1667年11月18日邦加亚条约：戈瓦交出望加锡的要塞，属地转归荷兰东印度公司，除荷兰人以外的欧洲人不得居留。' },
    { b:'《明斯特和约》（西班牙与荷兰共和国，1648年1月30日）法文本第五条', q:'Commerce & Pays es Indes Orientales & Occidentales, comme aussi au Bresil', u:'https://mjp.univ-perp.fr/traites/1648pb.htm', n:'西班牙与荷兰约定，双方在东西印度各自保有现有的城寨与属地。' },
  ],
  'm:af': [
    { b:'《大英百科全书》第十一版（1911年）“安哥拉”条（Encyclopædia Britannica, 11th ed., Angola）', q:'undisputed save between 1640 and 1648, during which time the Dutch attempted to expel the Portuguese and held possession of the ports', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Angola', n:'荷兰人占据罗安达、本格拉，1648年葡萄牙人收复。本图用1641年8月至1648年8月。' },
    { b:'《大英百科全书》第十一版（1911年）“开普殖民地”条（Encyclopædia Britannica, 11th ed., Cape Colony）', q:'until 1652, when a small garrison under Jan van Riebeek were sent there by the Dutch East India Company', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Cape_Colony', n:'荷兰东印度公司1652年在桌湾设补给站。1671年起才向当地人购地，早期辖地很小。' },
    { b:'《大英百科全书》第十一版（1911年）“丹吉尔”条（Encyclopædia Britannica, 11th ed., Tangier）', q:'In 1662 as part of the dowry of Catherine of Braganza on her marriage to Charles II., it came into the possession of the English', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tangier', n:'丹吉尔1662年由葡萄牙转归英国，1684年放弃。' },
    { b:'《大英百科全书》第十一版（1911年）“圣赫勒拿”条（Encyclopædia Britannica, 11th ed., St Helena）', q:'In 1673 the Dutch succeeded in obtaining possession, but were ejected after a few months\' occupation', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/St_Helena', n:'圣赫勒拿由英国东印度公司据有，1673年一度落入荷兰人之手。' },
  ],
  'm:am': [
    { b:'《大英百科全书》第十一版（1911年）“伯南布哥”条（Encyclopædia Britannica, 11th ed., Pernambuco）', q:'In 1630 Pernambuco was occupied by the Dutch and continued under their rule until 1654', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Pernambuco', n:'荷属巴西起于1630年，止于1654年1月累西腓投降。' },
    { b:'《大英百科全书》第十一版（1911年）“牙买加”条（Encyclopædia Britannica, 11th ed., Jamaica）', q:'succeeded in capturing and holding Jamaica in 1655', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Jamaica', n:'英军1655年取牙买加，1670年马德里条约由西班牙承认。' },
    { b:'《大英百科全书》第十一版（1911年）“圭亚那”条（Encyclopædia Britannica, 11th ed., Guiana）', q:'formally ceded to the Netherlands in 1667 by the peace of Breda, Great Britain taking possession of New York', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Guiana', n:'布雷达和约以苏里南归荷兰，纽约归英国。' },
    { b:'约克公爵让与伯克利、卡特里特的文书（The Duke of York\'s Release to John Lord Berkeley, and Sir George Carteret, 1664）', q:'bounded on the east part by the main sea, and part by Hudson\'s river, and hath upon the west Delaware bay or river', u:'https://avalon.law.yale.edu/17th_century/nj01.asp', n:'新泽西的四至，东至哈得孙河与大海，西至特拉华河。' },
    { b:'《宾夕法尼亚特许状》（1681年）', q:'bounded on the East by Delaware River, from twelve miles distance Northwards of New Castle Towne unto the three and fortieth degree', u:'https://avalon.law.yale.edu/17th_century/pa01.asp', n:'宾夕法尼亚的四至，东以特拉华河为界。' },
    { b:'《马里兰特许状》（1632年）', q:'that Part of the Bay of Delaware on the North, which lieth under the Fortieth Degree of North Latitude', u:'https://avalon.law.yale.edu/17th_century/ma01.asp', n:'马里兰的北界至北纬四十度，南界自切萨皮克湾的沃特金斯角东至大海。' },
    { b:'《卡罗来纳特许状》（1663年）', q:'so southerly as far as the river St. Matthias, which bordereth upon the coast of Florida', u:'https://avalon.law.yale.edu/17th_century/nc01.asp', n:'卡罗来纳与西属佛罗里达相接，两国在此各有主张。' },
  ],
  'c:梅斯': [
    { b:'《明斯特和约》（神圣罗马帝国与法国，1648年10月24日）英译本第七十一条', q:'Right of Sovereignty……upon the Bishopricks of Metz, Toul, and Verdun……shall for the future appertain to the Crown of France', u:'https://avalon.law.yale.edu/17th_century/westphal.asp', n:'梅斯随三主教区割归法国，此前法国已占有近百年。' },
  ],
  'c:凡尔登': [
    { b:'《明斯特和约》（神圣罗马帝国与法国，1648年10月24日）英译本第七十一条', q:'Right of Sovereignty……upon the Bishopricks of Metz, Toul, and Verdun……shall for the future appertain to the Crown of France', u:'https://avalon.law.yale.edu/17th_century/westphal.asp', n:'凡尔登随三主教区割归法国，此前法国已占有近百年。' },
  ],
  'c:布赖萨赫': [
    { b:'《明斯特和约》（神圣罗马帝国与法国，1648年10月24日）英译本第七十四条', q:'the City of Brisac, the Landgraveship of Upper and Lower Alsatia, Suntgau, and the Provincial Lordship of ten Imperial Citys', u:'https://avalon.law.yale.edu/17th_century/westphal.asp', n:'1638年12月为萨克森—魏玛的伯恩哈德攻取，随后转入法国之手，1648年正式割让。' },
  ],
  'c:科尔马': [
    { b:'《明斯特和约》（神圣罗马帝国与法国，1648年10月24日）英译本第七十四条', q:'the City of Brisac, the Landgraveship of Upper and Lower Alsatia, Suntgau, and the Provincial Lordship of ten Imperial Citys', u:'https://avalon.law.yale.edu/17th_century/westphal.asp', n:'约中只把十城的监护权让与法国，科尔马列在其中。法国1673年撤其城防，至奈梅亨和约后实有其地。' },
  ],
  'c:斯特拉斯堡': [
    { b:'《大英百科全书》第十一版（1911年）“斯特拉斯堡”条（Encyclopædia Britannica, 11th ed., Strassburg）', q:'In 1681, during a time of peace, it was suddenly seized by Louis XIV.', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Strassburg', n:'1681年9月归法国，1697年由赖斯韦克和约承认。' },
  ],
  'c:贝桑松': [
    { b:'《大英百科全书》第十一版（1911年）“贝桑松”条（Encyclopædia Britannica, 11th ed., Besançon）', q:'it remained formally a portion of the Empire until its cession', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Besançon', n:'贝桑松原是帝国自由市，不属弗朗什孔泰。此书把割让系在1648年，实为其后以弗兰肯塔尔交换。' },
    { b:'Claude Fohlen, Histoire de Besançon（据法文维基百科 Histoire de Besançon 条转引）', u:'https://fr.wikipedia.org/wiki/Histoire_de_Besançon', n:'交换之议起于1651年，1664年贝桑松人才接受，改归西班牙。本图用1664年。' },
    { b:'《奈梅亨和约》（法国与西班牙，1678年9月17日）第十二条', q:'lesdites Villes et Places de Valenciennes, Bouchain', u:'https://mjp.univ-perp.fr/traites/1678nimegue.htm', n:'同条前文把弗朗什孔泰连同贝桑松城及其辖区割与法国。' },
  ],
  'c:里尔': [
    { b:'《大英百科全书》第十一版（1911年）“里尔”条（Encyclopædia Britannica, 11th ed., Lille）', q:'besieged Lille in 1667. He forced it to capitulate, but preserved all its laws, customs, privileges and liberties', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Lille', n:'1667年8月里尔投降，次年亚琛和约割归法国。' },
  ],
  'c:康布雷': [
    { b:'《奈梅亨和约》（法国与西班牙，1678年9月17日）第十二条', q:'Cambray, Aire, Saint Omer, Ypres, Warvik, et Warneton', u:'https://mjp.univ-perp.fr/traites/1678nimegue.htm', n:'1677年4月法军攻取康布雷，次年割归法国。' },
  ],
  'c:沙勒罗瓦': [
    { b:'《奈梅亨和约》（法国与西班牙，1678年9月17日）第四条', q:'la Place et Forteresse de Charleroy, la Ville de Binche, la Ville et Forteresse d\'Ath, Oudenarde et Courtray', u:'https://mjp.univ-perp.fr/traites/1678nimegue.htm', n:'1668年割与法国的沙勒罗瓦等城，至此交还西班牙。' },
  ],
  'c:阿拉斯': [
    { b:'《比利牛斯条约》（法国与西班牙，1659年11月7日）第四十一条', q:'Lesdites places d\'Arras, Hesdin, Bapaume, Betune, et les villes de Lilers, Lens', u:'https://mjp.univ-perp.fr/traites/1659pyrenees.htm', n:'1640年法军攻取阿拉斯，1659年正式割归法国。' },
  ],
  'c:佩皮尼昂': [
    { b:'《比利牛斯条约》（法国与西班牙，1659年11月7日）第四十二条', q:'villes, places et chasteaux, bourgs, villages et lieux qui composent lesdits Comtez et viguerie de Roussillon et de Conflans', u:'https://mjp.univ-perp.fr/traites/1659pyrenees2.htm', n:'1642年9月佩皮尼昂投降法军，1659年随鲁西永割归法国。' },
  ],
  'c:布雷达': [
    { b:'《明斯特和约》（西班牙与荷兰共和国，1648年1月30日）法文本第三条', q:'Ville & Baronnie de Breda', u:'https://mjp.univ-perp.fr/traites/1648pb.htm', n:'1625年为西班牙攻取，1637年荷兰收复，1648年由西班牙承认。' },
  ],
  'c:维斯马': [
    { b:'《奥斯纳布吕克和约》（神圣罗马帝国与瑞典，1648年10月24日）法译本第十条', q:'la ville et le port de Wismar, avec le fort de Walfisch', u:'https://mjp.univ-perp.fr/traites/1648osnabruck3.htm', n:'维斯马由梅克伦堡割与瑞典，作为帝国的封地。' },
  ],
  'c:奥珀伦': [
    { b:'Daniel Stone, The Polish–Lithuanian State, 1386–1795（据英文维基百科 Duchy of Opole and Racibórz 条转引）', u:'https://en.wikipedia.org/wiki/Duchy_of_Opole_and_Racibórz', n:'1645至1666年，公国抵押与波兰瓦萨家，仍是波希米亚王冠的封地，故本图只改藩邦名目，不改国别。' },
  ],
  'c:科希策': [
    { b:'《大英百科全书》第十一版（1911年）“拉科齐”条（Encyclopædia Britannica, 11th ed., Rákóczy）', q:'was compelled to conclude……with Rákóczy the peace of Linz', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Rákóczy', n:'1644年拉科齐·久尔吉一世占据上匈牙利，林茨和约后终身领有七县，1648年他死后五县归还，科希策在内。此书和约日期作9月16日，订约实在12月16日。' },
  ],
  'c:马尔默': [
    { b:'《罗斯基勒和约》（1658年2月26日）第五条', q:'provincierne Hallandh……Skåne, Blekinge, Bornholm', u:'https://da.wikisource.org/wiki/Freden_i_Roskilde', n:'斯科讷割与瑞典，马尔默在内。' },
  ],
  'c:特隆赫姆': [
    { b:'《罗斯基勒和约》（1658年2月26日）第六条', q:'Bahus slått och lähn sampt Trunfhiems gårdh och lähn', u:'https://da.wikisource.org/wiki/Freden_i_Roskilde', n:'特隆赫姆割与瑞典，约定5月1日交割；当年12月挪威军收复。' },
  ],
  'c:斯摩棱斯克': [
    { b:'《布罗克豪斯与叶夫龙百科辞典》“德乌利诺停战”条（Энциклопедический словарь Брокгауза и Ефрона, Деулинское перемирие）', q:'отданы города: Смоленск, Дорогобуж, Рославль, Чернигов, Стародуб', u:'https://ru.wikisource.org/wiki/ЭСБЕ/Деулинское_перемирие', n:'波军1611年攻取斯摩棱斯克，1618年停战时由俄国让出；1654年俄军收复，1667年波兰承认。' },
  ],
  'c:基辅': [
    { b:'科斯托马罗夫《俄国历史人物传》“沙皇阿列克谢·米哈伊洛维奇”（Н. И. Костомаров, Русская история в жизнеописаниях её главнейших деятелей）', q:'Днепр назначен был границею между русскими и польскими владениями; Киев оставлен за Россиею только на два года', u:'https://ru.wikisource.org/wiki/Русская_история_в_жизнеописаниях_её_главнейших_деятелей_(Костомаров)/Царь_Алексей_Михайлович', n:'基辅按约只由俄国暂管两年，此后一直未还，1686年波兰才正式放弃。' },
  ],
  'c:雅库茨克': [
    { b:'《布罗克豪斯与叶夫龙百科辞典》“雅库茨克”条（Энциклопедический словарь Брокгауза и Ефрона, Якутск）', q:'основан в 1632 г.', u:'https://ru.wikisource.org/wiki/ЭСБЕ/Якутск', n:'1632年建寨，约十年后迁到今址。' },
  ],
  'c:干地亚': [
    { b:'《大英百科全书》第十一版（1911年）“克里特”条（Encyclopædia Britannica, 11th ed., Crete）', q:'the city was at length compelled to surrender (September 1669)', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crete', n:'干地亚被围二十余年，1669年9月投降奥斯曼。' },
  ],
  'c:巴格达': [
    { b:'《大英百科全书》第十一版（1911年）“穆拉德”条（Encyclopædia Britannica, 11th ed., Murad）', q:'led to the capture of Bagdad (1638)', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Murad', n:'巴格达1624年初为波斯所取，1638年12月奥斯曼收复。' },
  ],
  'c:科伦坡': [
    { b:'《大英百科全书》第十一版（1911年）“科伦坡”条（Encyclopædia Britannica, 11th ed., Colombo）', q:'On its capture by the Dutch in 1656 it was a flourishing colony', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Colombo', n:'科伦坡1656年由葡萄牙转归荷兰。' },
  ],
  'c:马六甲': [
    { b:'《大英百科全书》第十一版（1911年）“马六甲”条（Encyclopædia Britannica, 11th ed., Malacca）', q:'finally fell to a joint attack of the Dutch and the Achinese in 1641', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Malacca', n:'1641年1月荷兰人攻取马六甲，柔佛出兵相助。原书误作亚齐。' },
  ],
  'c:布政': [
    { b:'《大越史记全书》本纪卷十八', q:'襲擊左鎭屬將茂郡公范必全于布政州，破之，必全以州降賊', u:'https://zh.wikisource.org/wiki/大越史記全書/本紀卷之十八', n:'1655年四月布政州为阮氏所取，1660年末复归郑氏。' },
  ],
  'c:皇家港': [
    { b:'《大英百科全书》第十一版（1911年）“牙买加”条（Encyclopædia Britannica, 11th ed., Jamaica）', q:'By the Treaty of Madrid, 1670, the British title to the island was recognized', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Jamaica', n:'英军1655年取牙买加，在湾口筑城，后名皇家港。' },
  ],
  'c:费城': [
    { b:'《宾夕法尼亚特许状》（1681年）', q:'bounded on the East by Delaware River, from twelve miles distance Northwards of New Castle Towne unto the three and fortieth degree', u:'https://avalon.law.yale.edu/17th_century/pa01.asp', n:'特拉华河西岸先后属瑞典、荷兰、英国，1681年3月授与威廉·佩恩，次年建费城。' },
  ],
  'c:开普敦': [
    { b:'《大英百科全书》第十一版（1911年）“开普殖民地”条（Encyclopædia Britannica, 11th ed., Cape Colony）', q:'Riebeek landed at Table Bay and founded Cape Town', u:'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Cape_Colony', n:'范里贝克1652年4月登陆桌湾。' },
  ],
});

;
SOURCE({"w:福州称帝，绍兴监国":[{"u":"https://www.dpm.org.cn/court/event/159831.html","b":"故宫博物院，隆武政权"},{"u":"https://www.dpm.org.cn/court/event/158891.html","b":"故宫博物院，鲁王监国"}],"w:广州、肇庆两廷并立":[{"u":"https://www.dpm.org.cn/court/event/160184.html","b":"故宫博物院，绍武政权"},{"u":"https://www.yuexiu.gov.cn/zjyx/yxgk/whhs/content/post_3560740.html","b":"广州越秀区，绍武君臣冢"}],"w:广州失守，绍武朝廷覆亡":[{"u":"https://www.dpm.org.cn/court/event/160184.html","b":"故宫博物院，绍武政权"},{"u":"https://www.yuexiu.gov.cn/zjyx/yxgk/whhs/content/post_3560740.html","b":"广州越秀区，绍武君臣冢"}],"w:孙延龄据桂林":[{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7474","b":"《清史稿》卷四七四，吴三桂等传"},{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B76","b":"《清史稿》卷六，圣祖本纪一"}],"w:耿精忠起兵":[{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7474","b":"《清史稿》卷四七四，吴三桂等传"},{"u":"https://www.dpm.org.cn/lemmas/242721.html","b":"故宫博物院，耿精忠"}],"w:郑经进据泉州":[{"u":"https://www.his.ntnu.edu.tw/publish01/downloadfile.php?issue_id=43&paper_id=272&periodicalsPage=5#page=15","b":"《三藩之乱期间郑经在东南沿海的军事活动》"},{"u":"https://ws.th.gov.tw/002/TH/tjpdf20241015/var/www/html/new_site/05publish/03publishquery/02journal/tj/401054406.pdf#page=22","b":"台湾文献，郑军各镇攻同安、泉州"}],"w:马雄在柳州响应":[{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B76","b":"《清史稿》卷六，圣祖本纪一"},{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7474","b":"《清史稿》卷四七四，吴三桂等传"}],"w:郑军攻下漳州":[{"u":"https://www.his.ntnu.edu.tw/publish01/downloadfile.php?issue_id=43&paper_id=272&periodicalsPage=5#page=15","b":"《三藩之乱期间郑经在东南沿海的军事活动》"},{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B76","b":"《清史稿》卷六，圣祖本纪一"}],"w:尚之信夺取广州兵权":[{"u":"https://www.dpm.org.cn/explode/others/208646.html","b":"故宫博物院《尚可喜在广州的日子》"},{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7474","b":"《清史稿》卷四七四，吴三桂等传"}],"w:王辅臣在平凉降清":[{"u":"https://zh.wikisource.org/zh-hant/%E5%BA%B7%E7%86%99%E6%9C%9D%E5%AF%A6%E9%8C%84/%E5%8D%B7%E4%B9%8B60","b":"《清圣祖实录》卷六十，平凉战报"},{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B76","b":"《清史稿》卷六，圣祖本纪一"}],"w:耿精忠降清":[{"u":"https://www.dpm.org.cn/lemmas/242721.html","b":"故宫博物院，耿精忠"},{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7474","b":"《清史稿》卷四七四，吴三桂等传"}],"w:吴世琮进据桂林":[{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B76","b":"《清史稿》卷六，圣祖本纪一"},{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7474","b":"《清史稿》卷四七四，吴三桂等传"}],"w:尚之信归清":[{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7474","b":"《清史稿》卷四七四，吴三桂等传"},{"u":"https://www.dpm.org.cn/explode/others/208646.html","b":"故宫博物院《尚可喜在广州的日子》"}],"w:刘国轩攻取海澄":[{"u":"https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/%E4%B8%AD%E5%9B%BD%E6%B5%B7%E6%B4%8B%E6%88%98%E7%95%A5%E7%A0%94%E7%A9%B6%E6%96%87%E9%9B%86.pdf#page=145","b":"《中国海洋战略研究文集》刘国轩攻海澄"},{"u":"https://www.his.ntnu.edu.tw/publish01/downloadfile.php?issue_id=43&paper_id=272&periodicalsPage=5#page=15","b":"《三藩之乱期间郑经在东南沿海的军事活动》"}],"w:吴世璠继位":[{"u":"https://zh.wikisource.org/zh-hans/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B7474","b":"《清史稿》卷四七四，吴三桂等传"},{"u":"https://www.dpm.org.cn/Uploads/pdf/4214/T00072_00.pdf#page=1","b":"故宫博物院刊文，洪化元年纪年实物"}],"w:郑经退回台湾":[{"u":"https://tm.ncl.edu.tw/article?lang=chn&u=016_002_0000009430","b":"台湾记忆，郑经传"},{"u":"https://www.his.ntnu.edu.tw/publish01/downloadfile.php?issue_id=43&paper_id=272&periodicalsPage=5#page=15","b":"《三藩之乱期间郑经在东南沿海的军事活动》"}],"w:先行部众到两河之间":[{"u":"https://journals.rudn.ru/world-history/article/view/47900","b":"基季诺夫，卫拉特诸部西迁的先后"}],"w:土尔扈特离开塔尔巴哈台":[{"u":"https://iqh.ruc.edu.cn/old/qdbjmzyj/bj_ztyj/bbbj/1ea0475b90e34112988a9ce8b16a49a5.htm","b":"中国人民大学清史研究所，土尔扈特西迁"},{"u":"https://xjtc.gov.cn/upload/history/main/_local/3/16/f6/43babfd0d8b670084f7e4967d52_0e886a88_bfa963.pdf#page=32","b":"塔城地区《塔城地区特色文化系列丛书》"}],"w:和鄂尔勒克到伏尔加河":[{"u":"https://journals.rudn.ru/world-history/article/view/47900","b":"基季诺夫，卫拉特诸部西迁的先后"},{"u":"https://old.bigenc.ru/domestic_history/text/4697541","b":"《俄罗斯大百科全书》〈和鄂尔勒克〉"}],"w:克里米亚汗致书诺盖人":[{"u":"https://crimeanreview.ru/kio2022-n1-akhmadullin/","b":"《克里米亚历史评论》刊贾尼别克汗致诺盖人书"}],"w:施特拉尔松德解围":[{"u":"https://cms.stralsund.de/shared/Nachrichtenportal/Archiv/2020/07/Wallensteintage-einmal-anders-am-24.-und-25.-Juli-2020-in-Stralsund.html","b":"施特拉尔松德市，1628年解围"}],"w:瑞典军攻取马林山堡":[{"u":"https://www.schloesser.bayern.de/deutsch/schloss/Objekte/wu_fest.htm","b":"巴伐利亚宫殿管理局，马林山堡"}],"w:瑞典军筑古斯塔夫堡":[{"u":"https://www.gigu.de/service-rathaus/stadtinformationen/stadtgeschichte/","b":"金斯海姆－古斯塔夫斯堡市，建堡沿革"},{"u":"https://www.mainz.de/medien/internet/downloads/Findbuch-Ginsheim-Gustavsburg-VOA-7.pdf#page=4","b":"美因茨市档案馆，古斯塔夫堡沿革"}],"w:古斯塔夫进入慕尼黑":[{"u":"https://mstatistik.muenchen.de/archivierung_historische_berichte/MuenchenerStatistik/1971/ms71s101.pdf#page=18","b":"慕尼黑市历史年表"}],"w:纽伦堡城外的旧堡之战":[{"u":"https://museum.zirndorf.de/das-museum/der-erlebnisweg-wallensteins-lager","b":"齐恩多夫市博物馆，华伦斯坦大营"}],"w:伯恩哈德取雷根斯堡":[{"u":"https://www.regensburg.de/fm/RBG_INTER1S_VM.a.253.de/r_upload/jahrbuch-2005.pdf#page=19","b":"雷根斯堡市历史年表"}],"w:皇帝军收复雷根斯堡":[{"u":"https://www.regensburg.de/fm/RBG_INTER1S_VM.a.253.de/r_upload/jahrbuch-2005.pdf#page=19","b":"雷根斯堡市历史年表"}],"w:莱茵河东岸的法军出降":[{"u":"https://www.ehrenbreitstein.de/dahl/geschichte/bis-1899/","b":"埃伦布赖特施泰因地方史年表"},{"u":"https://www.statistik.rlp.de/fileadmin/dokumente/monatshefte/2011/Maerz/03-2011-212.pdf#page=7","b":"莱茵兰－普法尔茨州，科布伦茨年表"}],"w:第二次布赖滕费尔德之战":[{"u":"https://www.rpv-westsachsen.de/wp-content/uploads/regionalplan/Grundlagenteil_FB_Teil2.pdf#page=186","b":"西萨克森地区规划协会，历史战场"},{"u":"https://research.uni-leipzig.de/agintern/UNIGESCH/ug125d.pdf#page=1","b":"莱比锡大学校史，1642年围城及撤军"}],"w:莱比锡开城":[{"u":"https://research.uni-leipzig.de/agintern/UNIGESCH/ug125d.pdf#page=1","b":"莱比锡大学校史，1642年围城及撤军"}],"w:布尔诺守城":[{"u":"https://cosedeje.brno.cz/w/brno-uctilo-pamatku-obrancu","b":"布尔诺市，1645年守城纪念"}],"w:瑞典军夜袭布拉格城堡":[{"u":"https://web30.hradceskysternberk.cz/vypis.html?lang=en&rok=1648","b":"捷克施滕贝格城堡，1648年布拉格战事"},{"u":"https://sammlungen.ub.uni-frankfurt.de/freytag/download/pdf/4361407#page=1","b":"法兰克福大学图书馆藏布拉格围城图"}],"w:纽伦堡议定撤军":[{"u":"https://museen.nuernberg.de/fembohaus/dauerausstellung/zeitreise-durch-die-geschichte-nuernbergs/das-friedensmahl-von-1649/","b":"纽伦堡市博物馆，和会与和平宴"}],"w:瑞典军撤出布拉格城堡":[{"u":"https://www.mo.gov.cz/assets/files/7549/01.pdf#page=24","b":"捷克国防部，瑞典驻军撤出城堡和小城"}],"w:瑞典军撤出莱比锡":[{"u":"https://research.uni-leipzig.de/agintern/UNIGESCH/ug125d.pdf#page=1","b":"莱比锡大学校史，1642年围城及撤军"}],"w:荷兰人在德那地筑堡":[{"u":"https://wonderful.ternatekota.go.id/destinasi/fort-oranje-ternate","b":"德那地市，奥兰治堡"}],"w:内拉岛筑拿骚堡":[{"u":"https://www.atlasofmutualheritage.nl/page/4197/banda-neira","b":"荷兰海外遗产地图集，内拉岛和拿骚堡"}],"w:英国商人进驻伦岛":[{"u":"https://www.atlasofmutualheritage.nl/page/4236/run?map=satellite","b":"荷兰海外遗产地图集，伦岛"}],"w:荷兰东印度公司攻占大班达岛":[{"u":"https://www.atlasofmutualheritage.nl/page/5043/banda-lontor","b":"荷兰海外遗产地图集，大班达岛"}],"w:西班牙人撤出德那地":[{"u":"https://www.atlasofmutualheritage.nl/page/5798/castela","b":"荷兰海外遗产地图集，加马拉马旧堡"}],"w:英国人重返伦岛":[{"u":"https://ignca.gov.in/Asi_data/4524.pdf#page=61","b":"英荷往来史料，1665年接收伦岛"},{"u":"https://www.atlasofmutualheritage.nl/page/4236/run?map=satellite","b":"荷兰海外遗产地图集，伦岛"}],"w:布雷达和约与伦岛":[{"u":"https://www.atlasofmutualheritage.nl/page/4236/run?map=satellite","b":"荷兰海外遗产地图集，伦岛"},{"u":"https://ignca.gov.in/Asi_data/4524.pdf#page=61","b":"英荷往来史料，1665年接收伦岛"}],"w:松巴奥普陷落":[{"u":"https://brill.com/display/book/9789004287228/BP000008.pdf#page=1","b":"布里尔出版社，松巴奥普失陷"},{"u":"https://www.oxis.org/downloads/bulbek-and-caldwell-2020.pdf#page=28","b":"布尔贝克、考德威尔，南苏拉威西城堡"}],"w:曼达尔与荷兰东印度公司订约":[{"u":"https://brill.com/display/book/9789004287228/BP000012.pdf#page=11","b":"布里尔出版社，1674年曼达尔条约"},{"u":"https://repositori.kemendikdasmen.go.id/14597/1/pangadereng%20vol%204%20no%201%202018.pdf#page=27","b":"《Pangadereng》曼达尔地方史研究"}],"w:土尔扈特西迁":[{"u":"https://journals.rudn.ru/world-history/article/view/47900","b":"基季诺夫，卫拉特诸部西迁的先后"},{"u":"https://iqh.ruc.edu.cn/old/qdbjmzyj/bj_ztyj/bbbj/1ea0475b90e34112988a9ce8b16a49a5.htm","b":"中国人民大学清史研究所，土尔扈特西迁"}],"w:马六甲易主":[{"u":"https://www.rmp.gov.my/content/sekilas-sejarah-polis-sewaktu-zaman-pemerintahan-portugis-dan-belanda","b":"马来西亚皇家警察，马六甲城陷日期"},{"u":"https://ipim.jmm.gov.my/sites/default/files/file1p1m/Buku%20Teks%20Sejarah%20Tingkatan%202.pdf#page=112","b":"马来西亚历史教科书，柔佛与荷兰合攻马六甲"}],"w:望加锡战争":[{"u":"https://repositori.kemendikdasmen.go.id/16944/1/Buletin%20Somba%20Opu%20Vol%2020%20No%2024%20November%202017.pdf#page=76","b":"印度尼西亚文化部门，邦加亚条约与望加锡港堡"},{"u":"https://www.atlasofmutualheritage.nl/page/7006/rotterdam-fort-makassar","b":"荷兰海外遗产地图集，鹿特丹堡"}],"w:威斯特伐利亚和约":[{"u":"https://friedensstadt.osnabrueck.de/de/westfaelischer-frieden-1/350-und-375-jahre-westfaelischer-frieden/","b":"奥斯纳布吕克市，威斯特伐利亚和约"},{"u":"https://museen.nuernberg.de/fembohaus/dauerausstellung/zeitreise-durch-die-geschichte-nuernbergs/das-friedensmahl-von-1649/","b":"纽伦堡市博物馆，和会与和平宴"}],"e:chengdi":[{"u":"https://hbpj.zfc.edu.cn/2013/1011/c2152a29510/page.htm","b":"浙江金融职业学院货币博览馆，昭武通宝"},{"u":"https://www.dpm.org.cn/Uploads/pdf/4214/T00072_00.pdf#page=1","b":"故宫博物院刊文，洪化元年纪年实物"}],"e:xiangying":[{"u":"https://www.dpm.org.cn/explode/others/208646.html","b":"故宫博物院《尚可喜在广州的日子》"},{"u":"https://www.dpm.org.cn/lemmas/242721.html","b":"故宫博物院，耿精忠"}],"e:fuchen":[{"u":"https://zh.wikisource.org/zh-hant/%E5%BA%B7%E7%86%99%E6%9C%9D%E5%AF%A6%E9%8C%84/%E5%8D%B7%E4%B9%8B60","b":"《清圣祖实录》卷六十，平凉战报"}],"e:sanfan":[{"u":"https://www.dpm.org.cn/ancient/mingqing/163983.html","b":"故宫博物院藏《平定三逆方略》"}],"e:xiangshu":[{"u":"https://www.his.ntnu.edu.tw/publish01/downloadfile.php?issue_id=43&paper_id=272&periodicalsPage=5#page=15","b":"《三藩之乱期间郑经在东南沿海的军事活动》"}]});
SOURCE({"w:金声桓、王得仁举兵":[{"b":"顾诚《南明史》，金声桓、王得仁领导的江西反正","u":"https://m.dushu.com/showbook/101170/1041636.html"},{"b":"徐鼒《小腆纪年》卷十五，永历二年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷15"},{"b":"《江西通志》武事五","u":"https://www.shidianguji.com/zh/book/HY0227/chapter/1kbm2e3ts18aa"}],"w:王得仁取九江":[{"b":"顾诚《南明史》，金声桓、王得仁领导的江西反正","u":"https://m.dushu.com/showbook/101170/1041636.html"},{"b":"《江西通志》武事五","u":"https://www.shidianguji.com/zh/book/HY0227/chapter/1kbm2e3ts18aa"}],"w:金声桓南攻赣州":[{"b":"顾诚《南明史》，金声桓、王得仁领导的江西反正","u":"https://m.dushu.com/showbook/101170/1041636.html"},{"b":"徐鼒《小腆纪年》卷十五，永历二年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷15"},{"b":"《江西通志》武事五","u":"https://www.shidianguji.com/zh/book/HY0227/chapter/1kbm2e3ts18aa"}],"w:李成栋在广州易帜":[{"b":"顾诚《南明史》，李成栋以广东全省反正","u":"https://m.dushu.com/showbook/101170/1041637.html"},{"b":"王夫之《永历实录》","u":"https://zh.wikisource.org/zh-hans/永曆實錄"},{"b":"徐鼒《小腆纪年》卷十五，永历二年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷15"}],"w:堵胤锡部收复常德":[{"b":"顾诚《南明史》，明军收复常德、宝庆","u":"https://m.dushu.com/showbook/101170/1041643.html"},{"b":"顾诚《南明史》，忠贞营等部湖南之役","u":"https://m.dushu.com/showbook/101170/1041644.html"}],"w:清军重取饶州、九江":[{"b":"《清史稿》卷四，世祖本纪一","u":"https://zh.wikisource.org/zh-hans/清史稿/卷4"},{"b":"顾诚《南明史》，金声桓、王得仁领导的江西反正","u":"https://m.dushu.com/showbook/101170/1041636.html"},{"b":"徐鼒《小腆纪年》卷十五，永历二年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷15"}],"w:南昌被围":[{"b":"顾诚《南明史》，金声桓、王得仁领导的江西反正","u":"https://m.dushu.com/showbook/101170/1041636.html"},{"b":"徐鼒《小腆纪年》卷十五，永历二年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷15"},{"b":"《南昌府志》兵事","u":"https://www.shidianguji.com/book/HY0365/chapter/1kgovr0iye617"}],"w:永历帝重返肇庆":[{"b":"顾诚《南明史》，李成栋以广东全省反正","u":"https://m.dushu.com/showbook/101170/1041637.html"},{"b":"徐鼒《小腆纪年》卷十五，永历二年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷15"}],"w:李成栋越岭援赣":[{"b":"顾诚《南明史》，李成栋的进攻赣州和败亡","u":"https://m.dushu.com/showbook/101170/1041638.html"},{"b":"徐鼒《小腆纪年》卷十五，永历二年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷15"},{"b":"《清史稿》卷四，世祖本纪一","u":"https://zh.wikisource.org/zh-hans/清史稿/卷4"}],"w:忠贞营进围长沙":[{"b":"顾诚《南明史》，忠贞营等部湖南之役","u":"https://m.dushu.com/showbook/101170/1041644.html"},{"b":"顾诚《南明史》，济尔哈朗进军湖南与何腾蛟被俘杀","u":"https://m.dushu.com/showbook/101170/1041645.html"}],"w:姜瓖在大同起兵":[{"b":"山西大同大学，姜瓖大同反正","u":"https://lswhyc.sxdtdx.edu.cn/news-show-179.html"},{"b":"《清史稿》卷四，世祖本纪一","u":"https://zh.wikisource.org/zh-hans/清史稿/卷4"},{"b":"顾诚《南明史》，姜瓖等人领导的山西反清运动","u":"https://m.dushu.com/showbook/101170/1041640.html"}],"w:朔州、宁武响应":[{"b":"顾诚《南明史》，姜瓖等人领导的山西反清运动","u":"https://m.dushu.com/showbook/101170/1041640.html"},{"b":"《清史稿》卷二四三，梁化凤传","u":"https://zh.wikisource.org/zh-hans/清史稿/卷243"},{"b":"《清史稿》卷四，世祖本纪一","u":"https://zh.wikisource.org/zh-hans/清史稿/卷4"}],"w:南昌城破":[{"b":"顾诚《南明史》，金声桓、王得仁领导的江西反正","u":"https://m.dushu.com/showbook/101170/1041636.html"},{"b":"徐鼒《小腆纪年》卷十六，永历三年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷16"},{"b":"《南昌府志》兵事","u":"https://www.shidianguji.com/book/HY0365/chapter/1kgovr0iye617"}],"w:忠贞营转入郴州":[{"b":"顾诚《南明史》，忠贞营等部湖南之役","u":"https://m.dushu.com/showbook/101170/1041644.html"},{"b":"顾诚《南明史》，济尔哈朗进军湖南与何腾蛟被俘杀","u":"https://m.dushu.com/showbook/101170/1041645.html"},{"b":"王夫之《永历实录》","u":"https://zh.wikisource.org/zh-hans/永曆實錄"}],"w:何腾蛟在湘潭被俘":[{"b":"顾诚《南明史》，济尔哈朗进军湖南与何腾蛟被俘杀","u":"https://m.dushu.com/showbook/101170/1041645.html"},{"b":"徐鼒《小腆纪年》卷十六，永历三年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷16"}],"w:清军攻取浑源":[{"b":"顾诚《南明史》，姜瓖等人领导的山西反清运动","u":"https://m.dushu.com/showbook/101170/1041640.html"},{"b":"《清史稿》卷四，世祖本纪一","u":"https://zh.wikisource.org/zh-hans/清史稿/卷4"}],"w:李成栋兵败信丰":[{"b":"顾诚《南明史》，李成栋的进攻赣州和败亡","u":"https://m.dushu.com/showbook/101170/1041638.html"},{"b":"徐鼒《小腆纪年》卷十六，永历三年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷16"},{"b":"《江西通志》武事五","u":"https://www.shidianguji.com/zh/book/HY0227/chapter/1kbm2e3ts18aa"}],"w:姜建勋据汾州":[{"b":"顾诚《南明史》，姜瓖等人领导的山西反清运动","u":"https://m.dushu.com/showbook/101170/1041640.html"},{"b":"《清史稿》卷四，世祖本纪一","u":"https://zh.wikisource.org/zh-hans/清史稿/卷4"}],"w:大同失守":[{"b":"山西大同大学，姜瓖大同反正","u":"https://lswhyc.sxdtdx.edu.cn/news-show-179.html"},{"b":"顾诚《南明史》，姜瓖等人领导的山西反清运动","u":"https://m.dushu.com/showbook/101170/1041640.html"},{"b":"《清史稿》卷四，世祖本纪一","u":"https://zh.wikisource.org/zh-hans/清史稿/卷4"}],"w:汾州北关被攻破":[{"b":"顾诚《南明史》，姜瓖等人领导的山西反清运动","u":"https://m.dushu.com/showbook/101170/1041640.html"},{"b":"《清史稿》卷四，世祖本纪一","u":"https://zh.wikisource.org/zh-hans/清史稿/卷4"}],"w:清军越梅岭入粤":[{"b":"顾诚《南明史》，尚可喜、耿继茂攻占广州","u":"https://m.dushu.com/showbook/101170/1041652.html"},{"b":"徐鼒《小腆纪年》卷十七，永历四、五年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷17"}],"w:永历帝移驻梧州":[{"b":"顾诚《南明史》，尚可喜、耿继茂攻占广州","u":"https://m.dushu.com/showbook/101170/1041652.html"},{"b":"徐鼒《小腆纪年》卷十七，永历四、五年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷17"},{"b":"王夫之《永历实录》","u":"https://zh.wikisource.org/zh-hans/永曆實錄"}],"w:杜永和守广州":[{"b":"顾诚《南明史》，尚可喜、耿继茂攻占广州","u":"https://m.dushu.com/showbook/101170/1041652.html"},{"b":"徐鼒《小腆纪年》卷十七，永历四、五年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷17"}],"w:广州陷落，杜永和出海":[{"b":"顾诚《南明史》，尚可喜、耿继茂攻占广州","u":"https://m.dushu.com/showbook/101170/1041652.html"},{"b":"徐鼒《小腆纪年》卷十七，永历四、五年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷17"},{"b":"王夫之《永历实录》","u":"https://zh.wikisource.org/zh-hans/永曆實錄"}],"w:孔有德入桂林":[{"b":"顾诚《南明史》，孔有德占领桂林与瞿式耜死难","u":"https://m.dushu.com/showbook/101170/1041651.html"},{"b":"徐鼒《小腆纪年》卷十七，永历四、五年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷17"}],"w:朝廷沿浔江西走":[{"b":"顾诚《南明史》，永历朝廷的播迁","u":"https://m.dushu.com/showbook/101170/1041653.html"},{"b":"徐鼒《小腆纪年》卷十七，永历四、五年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷17"},{"b":"顾诚《南明史》，永历帝的进入安龙","u":"https://m.dushu.com/showbook/101170/1041658.html"}],"w:永历帝驻安龙":[{"b":"徐鼒《小腆纪年》卷十八，安龙至昆明","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷18"},{"b":"顾诚《南明史》，永历帝的进入安龙","u":"https://m.dushu.com/showbook/101170/1041658.html"},{"b":"故宫博物院，孙可望","u":"https://www.dpm.org.cn/lemmas/242002.html"}],"w:安龙密诏案":[{"b":"顾诚《南明史》，密诏李定国救驾和十八先生案","u":"https://m.dushu.com/showbook/101170/1041681.html"},{"b":"王夫之《永历实录》","u":"https://zh.wikisource.org/zh-hans/永曆實錄"},{"b":"徐鼒《小腆纪年》卷十八，安龙至昆明","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷18"}],"w:李定国突破田州":[{"b":"顾诚《南明史》，李定国奉迎永历帝入昆明","u":"https://m.dushu.com/showbook/101170/1041682.html"},{"b":"徐鼒《小腆纪年》卷十八，安龙至昆明","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷18"}],"w:白文选留驾待李定国":[{"b":"徐鼒《小腆纪年》卷十八，安龙至昆明","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷18"},{"b":"顾诚《南明史》，李定国奉迎永历帝入昆明","u":"https://m.dushu.com/showbook/101170/1041682.html"},{"b":"计六奇《明季南略》卷十七","u":"https://zh.wikisource.org/zh-hans/明季南略/卷17"}],"w:清军乘隙进入南宁":[{"b":"顾诚《南明史》，李定国奉迎永历帝入昆明","u":"https://m.dushu.com/showbook/101170/1041682.html"}],"w:永历帝暂驻曲靖":[{"b":"顾诚《南明史》，李定国奉迎永历帝入昆明","u":"https://m.dushu.com/showbook/101170/1041682.html"},{"b":"徐鼒《小腆纪年》卷十八，安龙至昆明","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷18"}],"w:晋王、蜀王受封":[{"b":"徐鼒《小腆纪年》卷十八，安龙至昆明","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷18"},{"b":"顾诚《南明史》，李定国奉迎永历帝入昆明","u":"https://m.dushu.com/showbook/101170/1041682.html"},{"b":"故宫博物院，李定国","u":"https://www.dpm.org.cn/lemmas/242409.html"},{"b":"故宫博物院，孙可望","u":"https://www.dpm.org.cn/lemmas/242002.html"}],"w:孙可望誓师西进":[{"b":"顾诚《南明史》，孙可望内犯和兵败降清","u":"https://m.dushu.com/showbook/101170/1041684.html"},{"b":"徐鼒《小腆纪年》卷十九，交水之战及其后","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷19"},{"b":"曲靖市，交水与滇黔驿路","u":"https://www.qj.gov.cn/html/2020/bmdt2_0526/80862.html"}],"w:两军相持于交水":[{"b":"顾诚《南明史》，孙可望内犯和兵败降清","u":"https://m.dushu.com/showbook/101170/1041684.html"},{"b":"徐鼒《小腆纪年》卷十九，交水之战及其后","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷19"},{"b":"杨陆荣《三藩纪事本末》卷三","u":"https://zh.wikisource.org/zh-hans/三藩紀事本末/卷三"},{"b":"曲靖市，交水与滇黔驿路","u":"https://www.qj.gov.cn/html/2020/bmdt2_0526/80862.html"}],"w:交水之战":[{"b":"顾诚《南明史》，孙可望内犯和兵败降清","u":"https://m.dushu.com/showbook/101170/1041684.html"},{"b":"徐鼒《小腆纪年》卷十九，交水之战及其后","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷19"},{"b":"故宫博物院，孙可望","u":"https://www.dpm.org.cn/lemmas/242002.html"}],"w:李定国回援昆明":[{"b":"顾诚《南明史》，孙可望内犯和兵败降清","u":"https://m.dushu.com/showbook/101170/1041684.html"},{"b":"徐鼒《小腆纪年》卷十九，交水之战及其后","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷19"},{"b":"杨陆荣《三藩纪事本末》卷三","u":"https://zh.wikisource.org/zh-hans/三藩紀事本末/卷三"}],"w:孙可望弃贵阳东走":[{"b":"顾诚《南明史》，孙可望内犯和兵败降清","u":"https://m.dushu.com/showbook/101170/1041684.html"},{"b":"徐鼒《小腆纪年》卷十九，交水之战及其后","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷19"}],"w:孙可望至宝庆降清":[{"b":"顾诚《南明史》，孙可望内犯和兵败降清","u":"https://m.dushu.com/showbook/101170/1041684.html"},{"b":"《清史稿》卷五，世祖本纪二","u":"https://zh.wikisource.org/zh-hans/清史稿/卷5"},{"b":"故宫博物院，孙可望","u":"https://www.dpm.org.cn/lemmas/242002.html"}],"w:清军进入贵阳":[{"b":"顾诚《南明史》，清军三路进攻贵州、云南","u":"https://m.dushu.com/showbook/101170/1041686.html"},{"b":"徐鼒《小腆纪年》卷十九，交水之战及其后","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷19"},{"b":"《清史稿》卷五，世祖本纪二","u":"https://zh.wikisource.org/zh-hans/清史稿/卷5"}],"e:fanzheng":[{"b":"顾诚《南明史》，金声桓、王得仁领导的江西反正","u":"https://m.dushu.com/showbook/101170/1041636.html"},{"b":"顾诚《南明史》，李成栋以广东全省反正","u":"https://m.dushu.com/showbook/101170/1041637.html"},{"b":"徐鼒《小腆纪年》卷十五，永历二年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷15"}],"e:guangzhou":[{"b":"徐鼒《小腆纪年》卷十七，永历四、五年","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷17"},{"b":"顾诚《南明史》，孔有德占领桂林与瞿式耜死难","u":"https://m.dushu.com/showbook/101170/1041651.html"},{"b":"顾诚《南明史》，尚可喜、耿继茂攻占广州","u":"https://m.dushu.com/showbook/101170/1041652.html"}],"e:yongli":[{"b":"顾诚《南明史》，李定国奉迎永历帝入昆明","u":"https://m.dushu.com/showbook/101170/1041682.html"},{"b":"徐鼒《小腆纪年》卷十八，安龙至昆明","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷18"},{"b":"顾诚《南明史》，孙可望内犯和兵败降清","u":"https://m.dushu.com/showbook/101170/1041684.html"},{"b":"徐鼒《小腆纪年》卷十九，交水之战及其后","u":"https://zh.wikisource.org/zh-hans/小腆紀年/卷19"}]});
SOURCE({"w:建州五部":[{"b":"《清实录》太祖高皇帝实录卷一","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷01"},{"b":"《中国民族史》，满族的形成","u":"https://szzy.7lue.cn/read/5635ed7e662cffd3f7946e6453f91d82/be4365cb8beda191f0f00323b08b4e8a.md"},{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"}],"w:李成梁破古勒":[{"b":"《清实录》太祖高皇帝实录卷一","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷01"},{"b":"故宫博物院，海西女真","u":"https://www.dpm.org.cn/lemmas/244887.html"},{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"}],"w:阿台败亡":[{"b":"《清实录》太祖高皇帝实录卷一","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷01"},{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"}],"w:努尔哈赤攻图伦":[{"b":"《清实录》太祖高皇帝实录卷一","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷01"},{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"}],"w:雪中退师":[{"b":"《清实录》太祖高皇帝实录卷一","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷01"},{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"},{"b":"中国人民大学清史研究所，栋鄂部与冬古河","u":"https://iqh.ruc.edu.cn/old/qdbjmzyj/bj_ztyj/dbbj/4507dbb890f94b98a5a9daeea152549c.htm"}],"w:浑河五城之战":[{"b":"《清实录》太祖高皇帝实录卷一","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷01"},{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"}],"w:浑河诸寨归并":[{"b":"《清实录》太祖高皇帝实录卷二","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷02"},{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"}],"w:营建佛阿拉":[{"b":"《清实录》太祖高皇帝实录卷二","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷02"},{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"},{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"}],"w:哲陈山寨失守":[{"b":"《清实录》太祖高皇帝实录卷二","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷02"},{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"},{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"}],"w:何和礼率众来归":[{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"},{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"}],"w:攻取王甲城":[{"b":"《清实录》太祖高皇帝实录卷二","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷02"},{"b":"中国吉林网，完颜部与浑江流域","u":"https://culture.cnjiwang.com/ccws/202009/3216954.html"},{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"}],"w:进取鸭绿江路":[{"b":"《清实录》太祖高皇帝实录卷二","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷02"},{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"}],"w:九部联军败于古勒山":[{"b":"《清实录》太祖高皇帝实录卷二","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷02"},{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"},{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"}],"w:建州攻朱舍里":[{"b":"《清实录》太祖高皇帝实录卷二","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷02"},{"b":"民族史词条，长白山部","u":"https://www.gxdq.com/minzu/3896pp/"}],"w:讷殷山寨陷落":[{"b":"《清实录》太祖高皇帝实录卷二","u":"https://zh.wikisource.org/zh-hans/清實錄/太祖高皇帝實錄_(康熙本)/卷02"},{"b":"长白山管委会，长白山讷殷古城","u":"https://cnq.changbaishan.gov.cn/lvyfu/cnjg/201704/t20170417_69985.html"},{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"}],"w:迁回赫图阿拉":[{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"},{"b":"辽宁省人民政府，赫图阿拉城","u":"https://www.ln.gov.cn/web/sqgk/whly/ajjq/fs/2025101410113585595/index.shtml"}],"w:布占泰出奔叶赫":[{"b":"故宫博物院，海西女真","u":"https://www.dpm.org.cn/lemmas/244887.html"},{"b":"郑天挺，努尔哈赤的兴起与后金政权的建立","u":"https://www.aisixiang.com/data/184975.html"},{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"}],"w:赫图阿拉建国":[{"b":"故宫博物院，清太祖努尔哈赤","u":"https://www.dpm.org.cn/court/lineage/226250.html"},{"b":"辽宁省人民政府，赫图阿拉城","u":"https://www.ln.gov.cn/web/sqgk/whly/ajjq/fs/2025101410113585595/index.shtml"},{"b":"《清史稿》卷一，太祖本纪","u":"https://zh.wikisource.org/zh-hans/清史稿/卷1"}]});
/* 史料出处面板：地图上列书叶所写的一件、小卡所写的一件与那一地区疆域所据的书，战场里按段列出 */
(() => {
let was = null; // 打开面板前战场是否在播放
const M = window.MJ, $ = M.$, box = $('srcs'), BACK = new Map(); { const a = [...(window.HANZI.r || '')]; for (let i = 0; i < a.length; i += 2) BACK.set(a[i], a[i + 1]); }
const raw = s => document.documentElement.lang !== 'zh-CN' ? s : [...s].map(c => BACK.get(c) || c).join(''), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
function item(q) {
  const li = el('li'), h = el('p', 'bk', q.b); li.append(h);
  if (q.q) { const p = el('blockquote', '', raw(q.q)); if (M.lang() !== 'zh' || [...q.q].some(c => BACK.has(c))) p.dataset.raw = ''; else p.textContent = q.q; if (!/[\u4e00-\u9fff]/.test(q.q)) p.className = 'west'; li.append(p); }
  const n = el('p', 'nt'); n.append(q.n || ''); if (q.u) { const a = el('a', '', q.q ? '查看原文' : '查看来源'); a.href = q.u; a.target = '_blank'; a.rel = 'noopener noreferrer'; n.append('　', a); } li.append(n); return li;
}
const part = (t, l) => { if (!l || !l.length) return null; const s = el('section'), o = el('ol'); s.append(el('h3', '', t)); o.append(...l.map(item)); s.append(o); return s; };
const ofDeed = q => part(q.t, SRC[q.c ? 'e:' + q.id : 'w:' + q.t]), ZN = Object.fromEntries(window.ZONES), battleOf = id => M.battle.list.find(b => b.id === id);
let returnTo;
function open(list, title) { returnTo=document.activeElement; const l = list.filter(Boolean); $('src-h').textContent = title; $('src-l').replaceChildren(...(l.length ? l : [el('p', 'nt', '这条记录暂无可注明的出处。')])); const bt = M.battle.cur() && !$('battle').hidden; was = bt ? M.battle.playing : null; if (bt) { if (was) M.battle.toggle(); } else M.hold(true); box.showModal(); box.scrollTop = 0; }
function ofBattle(b, first) { const l = SRC['b:' + b.id] || [], on = q => q.p === undefined ? [] : [].concat(q.p), out = [part('整场战役', l.filter(q => q.p === undefined))]; b.phases.forEach((ph, i) => out.push(part(ph.t, l.filter(q => on(q).includes(i + 1))))); if (first !== undefined) { const c = out.splice(first + 1, 1); out.unshift(...c); } return out; }
$('srcbtn').onclick = () => { const { leaf: q, card: o } = M.now(), b = battleOf(q.b); open([ofDeed(q), b && part('战役：' + b.name, SRC['b:' + b.id]), o && ofDeed(o), part(ZN[q.rg] + '疆域', SRC['m:' + q.rg])], '史料出处'); };
$('b-src').onclick = () => { const c = M.battle.cur(); if (c) open(ofBattle(c.b, c.i), c.b.name + '　史料出处'); };
$('src-x').onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); }; box.addEventListener('close', () => {
  if (!box.open && returnTo?.isConnected && returnTo.getClientRects().length &&
    !document.querySelector('dialog[open]')) returnTo.focus({preventScroll:true});
  returnTo=null;
  if (was === null) M.hold(false); else if (was && M.battle.cur() && !M.battle.playing) M.battle.toggle(); was = null; });
M.srcOfCity = (name, extra) => {
 const l = SRC['c:' + name]; if (!l) return null;
 const used = new Set(l.map(q=>q.u).filter(Boolean));
 const more = extra?.filter(q=>!q.u || !used.has(q.u));
 return () => open([part(name+'归属',l),part(name,more)],'史料出处');
};
M.srcOfNews = w => open([ofDeed(w)], '史料出处');
M.srcList = (t, l) => open([part(t, l)], '史料出处'); M.srcOpen = () => box.open;
})();


;
/* 段号从一开始，原文照录，释文另译。 */
(() => {
  const ms='https://zh.wikisource.org/wiki/明史/卷';
  const source={
    w:['《明史》卷二百二十八《魏学曾传》',ms+'228'],
    l:['《明史》卷二百三十八《李成梁传》附李如松',ms+'238'],
    k:['《朝鲜宣祖修正实录》卷二十六','https://zh.wikisource.org/wiki/朝鮮王朝實錄/宣祖修正實錄/二十六年'],
    p:['维基百科“平壤之战”（中文）','https://zh.wikipedia.org/wiki/平壤之戰_(1593年)']
  };
  const cite=(p,key,q,n)=>({p,b:source[key][0],u:source[key][1],q,n});
  SRC['b:ningxia']=[
    cite(1,'w','賊於東西二門各出驍騎三千搏戰','守军出城迎战，王通率部追击。'),
    cite(2,'l','用布囊三萬，實以土，踐之登','李如松到宁夏后攻城的办法。'),
    cite(3,'w','決黃河大壩水灌之，水抵城下','七月决水，八月城墙坍塌。'),
    cite(4,'w','如松、貴等擊敗之，追奔至賀蘭山','著力兔、宰僧再度来援。'),
    cite(5,'l','佯擊北關誘賊，而潛以銳師襲南關','北关佯攻与南关登城。'),
    cite(5,'w','秉忠先登，國楨大呼，諸將畢登','牛秉忠率先登城。'),
    cite(6,'w','如松率兵圍拜家。拜倉皇縊，闔室自焚死。','哱承恩开门投降，哱拜自缢。')];
  SRC['b:pyongyang']=[
    cite(1,'k','又據牧丹峯，乘高放銃','初六日，明军进抵平壤。'),
    cite(1,'p','','明军入朝兵力。'),
    cite(2,'k','惟忠按兵不動，齊發火箭','日军夜袭吴惟忠营。'),
    cite(3,'k','三營俱出兵攻普通門，賊開門迎戰','初七日在普通门外接战。'),
    cite(4,'k','攻七星門，用大砲撞碎門板','初八日，三营一同进兵。'),
    cite(5,'k','李如栢由含毬門，楊元由普通門','各将攻入的城门和日军退守之地。'),
    cite(6,'k','夜半，行長率餘衆，乘氷過江進去','小西行长乘夜渡江。')];
  SRC['w:克复平壤']=[cite(1,'k','提督住平壤八日','平壤收复后，明军遣前锋南下。')];
})();

;
;Object.assign(SRC,{"b:liaoshen":[{"p":1,"b":"《明史》卷二七一《童仲揆传》","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7271","q":"兩人馳救，次渾河","n":"驰援沈阳"},{"p":2,"b":"《明史》卷二七一《童仲揆传》","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7271","q":"邦屏結陣未就，大清兵來攻，卻復前者三","n":"桥北接战"},{"p":3,"b":"《明史》卷二七一《童仲揆传》","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7271","q":"他將走入浙兵營，被圍數匝","n":"川兵退过桥"},{"p":4,"b":"《明史》卷二七一《童仲揆传》","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7271","q":"及圍急始前，一戰即敗走","n":"援军败走"},{"p":5,"b":"《明史》卷二七一《童仲揆传》","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7271","q":"營中用火器，多殺傷","n":"浙营齐发火器"},{"p":6,"b":"《明史》卷二七一《童仲揆传》","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7271","q":"火藥盡，短兵接，遂大潰","n":"火药尽"}],"b:jiangyin":[{"p":1,"b":"《江阴城守纪》","u":"https://zh.wikisource.org/wiki/%E6%B1%9F%E9%99%B0%E5%9F%8E%E5%AE%88%E7%B4%80","q":"獨與家丁王進忠等四十人入守","n":"阎应元入城"},{"p":2,"b":"《江阴城守纪》","u":"https://zh.wikisource.org/wiki/%E6%B1%9F%E9%99%B0%E5%9F%8E%E5%AE%88%E7%B4%80","q":"是夜，應元擇勇士千人出南門劫營","n":"夜出南门"},{"p":3,"b":"《江阴城守纪》","u":"https://zh.wikisource.org/wiki/%E6%B1%9F%E9%99%B0%E5%9F%8E%E5%AE%88%E7%B4%80","q":"又以空棺實土，障其垂壞者","n":"城南炮声"},{"p":4,"b":"《江阴城守纪》","u":"https://zh.wikisource.org/wiki/%E6%B1%9F%E9%99%B0%E5%9F%8E%E5%AE%88%E7%B4%80","q":"用長槍刺其首，始墮城下","n":"重甲攀城"},{"p":5,"b":"《江阴城守纪》","u":"https://zh.wikisource.org/wiki/%E6%B1%9F%E9%99%B0%E5%9F%8E%E5%AE%88%E7%B4%80","q":"移至東北角。大雨如注","n":"移炮花家坝"},{"p":6,"b":"《江阴城守纪》","u":"https://zh.wikisource.org/wiki/%E6%B1%9F%E9%99%B0%E5%9F%8E%E5%AE%88%E7%B4%80","q":"清兵已潛渡城河，從煙霧中蜂擁突上","n":"烟中渡濠"}],"b:kasr":[{"p":1,"b":"Battle of Alcácer Quibir","u":"https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir","q":"encircle his army","n":"列阵如弓"},{"p":2,"b":"Battle of Alcácer Quibir","u":"https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir","q":"killed by a cannonball","n":"炮击中军"},{"p":3,"b":"Battle of Alcácer Quibir","u":"https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir","q":"began to encircle","n":"骑兵绕阵"},{"p":4,"b":"Battle of Alcácer Quibir","u":"https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir","q":"began to give way","n":"两翼先溃"},{"p":5,"b":"Battle of Alcácer Quibir","u":"https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir","q":"drowned in the river","n":"军阵合围"},{"p":6,"b":"Battle of Alcácer Quibir","u":"https://en.wikipedia.org/wiki/Battle_of_Alc%C3%A1cer_Quibir","q":"his brother Ahmad al-Mansur","n":"一日失三王"}],"b:tennoji":[{"p":1,"b":"大坂の陣","u":"https://ja.wikipedia.org/wiki/%E5%A4%A7%E5%9D%82%E3%81%AE%E9%99%A3","q":"天王寺口は真田信繁","n":"城南两路"},{"p":2,"b":"大坂の陣","u":"https://ja.wikipedia.org/wiki/%E5%A4%A7%E5%9D%82%E3%81%AE%E9%99%A3","q":"真田隊・毛利隊","n":"毛利队先动"},{"p":3,"b":"大坂の陣","u":"https://ja.wikipedia.org/wiki/%E5%A4%A7%E5%9D%82%E3%81%AE%E9%99%A3","q":"家康・秀忠本陣に迫った","n":"直迫家康"},{"p":4,"b":"大坂の陣","u":"https://ja.wikipedia.org/wiki/%E5%A4%A7%E5%9D%82%E3%81%AE%E9%99%A3","q":"大野治房隊などの突撃","n":"冈山口突进"},{"p":5,"b":"大坂の陣","u":"https://ja.wikipedia.org/wiki/%E5%A4%A7%E5%9D%82%E3%81%AE%E9%99%A3","q":"越前勢が一番乗り","n":"越前兵反击"},{"p":6,"b":"大坂の陣","u":"https://ja.wikipedia.org/wiki/%E5%A4%A7%E5%9D%82%E3%81%AE%E9%99%A3","q":"大台所に火を付けさせる","n":"本丸起火"},{"p":6,"b":"James Murdoch, A History of Japan, II","u":"https://archive.org/stream/historyofjapan02murd/historyofjapan02murd_djvu.txt","n":"大坂夏之阵"}],"b:breda":[{"p":1,"b":"Beleg van Breda (1624–1625)","u":"https://nl.wikipedia.org/wiki/Beleg_van_Breda_(1624-1625)","q":"een contravallatielinie","n":"分营筑垒"},{"p":2,"b":"Beleg van Breda (1624–1625)","u":"https://nl.wikipedia.org/wiki/Beleg_van_Breda_(1624-1625)","q":"de waterstand","n":"水涨援退"},{"p":3,"b":"Beleg van Breda (1624–1625)","u":"https://nl.wikipedia.org/wiki/Beleg_van_Breda_(1624-1625)","q":"gebruik van handgranaten","n":"堤上破垒"},{"p":4,"b":"Beleg van Breda (1624–1625)","u":"https://nl.wikipedia.org/wiki/Beleg_van_Breda_(1624-1625)","q":"verdedigd door piekeniers","n":"长矛守住土垒"},{"p":5,"b":"Beleg van Breda (1624–1625)","u":"https://nl.wikipedia.org/wiki/Beleg_van_Breda_(1624-1625)","q":"de capitulatievoorwaarden","n":"城中议降"},{"p":6,"b":"Beleg van Breda (1624–1625)","u":"https://nl.wikipedia.org/wiki/Beleg_van_Breda_(1624-1625)","q":"met wapperende vaandels","n":"旗鼓出城"}],"b:guara":[{"p":1,"b":"Segunda Batalha dos Guararapes","u":"https://pt.wikipedia.org/wiki/Segunda_Batalha_dos_Guararapes","q":"saiu do Recife","n":"荷军占山"},{"p":2,"b":"Segunda Batalha dos Guararapes","u":"https://pt.wikipedia.org/wiki/Segunda_Batalha_dos_Guararapes","q":"um engenho ali perto","n":"退就糖坊"},{"p":3,"b":"Segunda Batalha dos Guararapes","u":"https://pt.wikipedia.org/wiki/Segunda_Batalha_dos_Guararapes","q":"castigado pelo sol","n":"烈日下山"},{"p":4,"b":"Segunda Batalha dos Guararapes","u":"https://pt.wikipedia.org/wiki/Segunda_Batalha_dos_Guararapes","q":"pelo alagado","n":"湿地难行"},{"p":5,"b":"Segunda Batalha dos Guararapes","u":"https://pt.wikipedia.org/wiki/Segunda_Batalha_dos_Guararapes","q":"ganho o boqueirão","n":"拔剑夺炮"},{"p":6,"b":"Segunda Batalha dos Guararapes","u":"https://pt.wikipedia.org/wiki/Segunda_Batalha_dos_Guararapes","q":"fuga para Recife","n":"败走累西腓"}],"b:samugarh":[{"p":1,"b":"Battle of Samugarh","u":"https://en.wikipedia.org/wiki/Battle_of_Samugarh","q":"cannonade","n":"两军对炮"},{"p":2,"b":"Battle of Samugarh","u":"https://en.wikipedia.org/wiki/Battle_of_Samugarh","q":"Rustam died fighting","n":"左翼冲炮阵"},{"p":3,"b":"Jadunath Sarkar, A Short History of Aurangzib","u":"https://cse.iitk.ac.in/users/amit/books/sarkar-1960-short-history-of.html","q":"three wounds","n":"黄衣骑兵"},{"p":4,"b":"Jadunath Sarkar, A Short History of Aurangzib","u":"https://cse.iitk.ac.in/users/amit/books/sarkar-1960-short-history-of.html","q":"came in to support","n":"援骑回击"},{"p":5,"b":"Jadunath Sarkar, A Short History of Aurangzib","u":"https://cse.iitk.ac.in/users/amit/books/sarkar-1960-short-history-of.html","q":"his hawda empty","n":"空象舆"},{"p":6,"b":"Jadunath Sarkar, A Short History of Aurangzib","u":"https://cse.iitk.ac.in/users/amit/books/sarkar-1960-short-history-of.html","q":"to Agra","n":"退往阿格拉"},{"p":6,"b":"Jadunath Sarkar, History of Aurangzib, II","u":"https://archive.org/stream/history-of-aurangzib-vol-ii/History%20Of%20Aurangzib%20VolII_djvu.txt","n":"萨穆加尔之战"}],"w:萨穆加尔之战":[{"p":1,"b":"Jadunath Sarkar, A Short History of Aurangzib","u":"https://cse.iitk.ac.in/users/amit/books/sarkar-1960-short-history-of.html","n":"萨穆加尔之战"}]});


;
;Object.assign(SRC,{"b:macau":[{"p":1,"b":"Battle of Macau","u":"https://en.wikipedia.org/wiki/Battle_of_Macau","q":"distract the defenders","n":"三舰佯攻"},{"p":2,"b":"澳门文化局《文化杂志》1996年夏秋季刊","u":"https://www.icm.gov.mo/rc/viewer/10027/454","q":"卡西利亞海灘登陸","n":"北滩登陆"},{"p":3,"b":"澳门文化局《文化杂志》1996年夏秋季刊","u":"https://www.icm.gov.mo/rc/viewer/10027/454","q":"兩個後備連","n":"留兵护船"},{"p":4,"b":"澳门文化局《文化杂志》1996年夏秋季刊","u":"https://www.icm.gov.mo/rc/viewer/10027/454","q":"一個火藥桶","n":"炮中火药桶"},{"p":5,"b":"澳门文化局《文化杂志》1996年夏秋季刊","u":"https://www.icm.gov.mo/rc/viewer/10027/454","q":"率領手下緊緊追趕","n":"山下反击"},{"p":6,"b":"澳门文化局《文化杂志》1996年夏秋季刊","u":"https://www.icm.gov.mo/rc/viewer/10027/454","q":"倉惶向船上逃去","n":"争舟退海"},{"p":6,"b":"《1622年荷兰人袭击澳门》","u":"https://www.icm.gov.mo/rc/viewer/pdfViewerParts/10075/2986","n":"澳门之战"}],"b:daling":[{"p":1,"b":"《明史》卷二百五十《孙承宗传》","u":"https://zh.wikisource.org/wiki/明史/卷250","q":"工甫竣，我大清兵大至，圍數周。","n":"大凌河之战"},{"p":1,"b":"《清史稿》卷2","u":"https://zh.wikisource.org/wiki/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B72","q":"當掘壕築壘困之","n":"八旗合围"},{"p":2,"b":"《清史稿》卷2","u":"https://zh.wikisource.org/wiki/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B72","q":"城內砲矢俱發","n":"开门诱战"},{"p":3,"b":"《清史稿》卷2","u":"https://zh.wikisource.org/wiki/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B72","q":"會大霧，覿面不相識","n":"雾里交兵"},{"p":4,"b":"《清史稿》卷2","u":"https://zh.wikisource.org/wiki/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B72","q":"明援兵趨大凌河","n":"援军列营"},{"p":5,"b":"《清史稿》卷2","u":"https://zh.wikisource.org/wiki/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B72","q":"天忽雨，反風","n":"风雨倒转"},{"p":6,"b":"《清史稿》卷2","u":"https://zh.wikisource.org/wiki/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B72","q":"大凌河舉城降","n":"城中无援"},{"p":6,"b":"Battle of Dalinghe","u":"https://en.wikipedia.org/wiki/Battle_of_Dalinghe","n":"大凌河之战"}],"w:大凌河之战":[{"p":1,"b":"《明史》卷二百五十《孙承宗传》","u":"https://zh.wikisource.org/wiki/明史/卷250","q":"工甫竣，我大清兵大至，圍數周。","n":"大凌河之战"},{"p":1,"b":"《清史稿》卷2","u":"https://zh.wikisource.org/wiki/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B72","n":"大凌河之战"}],"b:julu":[{"p":1,"b":"《明史》卷261","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7261","q":"遣廷麟往乞援，不應","n":"贾庄求援"},{"p":2,"b":"《明史》卷261","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7261","q":"師至蒿水橋","n":"蒿水桥列阵"},{"p":3,"b":"《明史》卷261","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7261","q":"夜半，觱篥聲四起","n":"夜半笳声"},{"p":4,"b":"《明史》卷261","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7261","q":"旦日，騎數萬環之三匝","n":"天明合围"},{"p":5,"b":"《明史》卷261","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7261","q":"自辰迄未，炮盡矢窮","n":"炮尽矢穷"},{"p":6,"b":"《明史》卷261","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7261","q":"大威、國柱潰圍乃得脫","n":"两翼突围"}],"w:巨鹿之战":[{"p":1,"b":"《明史》卷261","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7261","n":"巨鹿之战"}],"b:jiaxian":[{"p":1,"b":"《明史》卷309","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7309","q":"至寶豐，再拔其城","n":"进兵郏县"},{"p":2,"b":"《明史》卷262","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7262","q":"斫賊坐纛","n":"斫倒大旗"},{"p":3,"b":"《明史》卷262","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7262","q":"久雨道濘，糧車不能前","n":"七日雨"},{"p":4,"b":"《明史》卷309","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7309","q":"令永福守營","n":"分路迎粮"},{"p":5,"b":"《明史》卷262","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7262","q":"前軍既移，後軍亂","n":"后队争发"},{"p":6,"b":"《明史》卷262","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7262","q":"車傾塞道","n":"车倾塞道"},{"p":6,"b":"《明史》卷24","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B724","n":"郏县之战"}],"w:郏县之战":[{"p":1,"b":"《明史》卷309","u":"https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7309","n":"郏县之战"}],"b:haengju":[{"p":1,"b":"Battle of Haengju","u":"https://en.wikipedia.org/wiki/Battle_of_Haengju","q":"cliff over the Han River","n":"背水立栅"},{"p":2,"b":"Battle of Haengju","u":"https://en.wikipedia.org/wiki/Battle_of_Haengju","q":"took turns attacking","n":"轮番登山"},{"p":3,"b":"Battle of Haengju","u":"https://en.wikipedia.org/wiki/Battle_of_Haengju","q":"reach the inner wall","n":"逼近内栅"},{"p":4,"b":"Battle of Haengju","u":"https://en.wikipedia.org/wiki/Battle_of_Haengju","q":"burned a hole","n":"木栅起火"},{"p":5,"b":"Battle of Haengju","u":"https://en.wikipedia.org/wiki/Battle_of_Haengju","q":"supply ships","n":"江上送箭"},{"p":6,"b":"Battle of Haengju","u":"https://en.wikipedia.org/wiki/Battle_of_Haengju","q":"until dusk","n":"日暮撤兵"},{"p":6,"b":"Wikipedia (ko), Haengju","u":"https://ko.wikipedia.org/wiki/%ED%96%89%EC%A3%BC%EB%8C%80%EC%B2%A9","n":"幸州之战"}],"w:幸州之战":[{"p":1,"b":"Battle of Haengju","u":"https://en.wikipedia.org/wiki/Battle_of_Haengju","n":"幸州之战"}],"b:haldi":[{"p":1,"b":"Battle of Haldighati","u":"https://en.wikipedia.org/wiki/Battle_of_Haldighati","q":"Hakim Khan Sur","n":"骑兵出谷"},{"p":2,"b":"Battle of Haldighati","u":"https://en.wikipedia.org/wiki/Battle_of_Haldighati","q":"forced to retreat","n":"前阵动摇"},{"p":3,"b":"Battle of Haldighati","u":"https://en.wikipedia.org/wiki/Battle_of_Haldighati","q":"reserves were able to hold","n":"后队接阵"},{"p":4,"b":"Battle of Haldighati","u":"https://en.wikipedia.org/wiki/Battle_of_Haldighati","q":"Mewari war elephants","n":"战象冲阵"},{"p":5,"b":"Battle of Haldighati","u":"https://en.wikipedia.org/wiki/Battle_of_Haldighati","q":"beating the kettle-drums","n":"阵后鼓声"},{"p":6,"b":"Battle of Haldighati","u":"https://en.wikipedia.org/wiki/Battle_of_Haldighati","q":"royal emblems","n":"王徽易主"}],"w:哈尔迪加蒂之战":[{"p":1,"b":"Battle of Haldighati","u":"https://en.wikipedia.org/wiki/Battle_of_Haldighati","n":"哈尔迪加蒂之战"}],"b:batavia":[{"p":1,"b":"Siege of Batavia","u":"https://en.wikipedia.org/wiki/Siege_of_Batavia","q":"to trade","n":"港外请市"},{"p":2,"b":"Siege of Batavia","u":"https://en.wikipedia.org/wiki/Siege_of_Batavia","q":"unload their troops","n":"北岸炮声"},{"p":3,"b":"Siege of Batavia","u":"https://en.wikipedia.org/wiki/Siege_of_Batavia","q":"southern flank","n":"南路来兵"},{"p":4,"b":"Siege of Batavia","u":"https://en.wikipedia.org/wiki/Siege_of_Batavia","q":"Fort Hollandia","n":"东南角堡"},{"p":5,"b":"Siege of Batavia","u":"https://en.wikipedia.org/wiki/Siege_of_Batavia","q":"dam the Ciliwung","n":"断路遏水"},{"p":6,"b":"Siege of Batavia","u":"https://en.wikipedia.org/wiki/Siege_of_Batavia","q":"running out of supplies","n":"营中无粮"},{"p":6,"b":"Penyerbuan ke Batavia","u":"https://id.wikipedia.org/wiki/Penyerbuan_ke_Batavia","n":"巴达维亚之围"}],"b:kircholm":[{"p":1,"b":"Battle of Kircholm","u":"https://en.wikipedia.org/wiki/Battle_of_Kircholm","q":"light cavalry","n":"轻骑试阵"},{"p":2,"b":"Battle of Kircholm","u":"https://en.wikipedia.org/wiki/Battle_of_Kircholm","q":"pretending to withdraw","n":"佯退"},{"p":3,"b":"Battle of Kircholm","u":"https://en.wikipedia.org/wiki/Battle_of_Kircholm","q":"Swedish right flank","n":"右翼先乱"},{"p":4,"b":"Battle of Kircholm","u":"https://en.wikipedia.org/wiki/Battle_of_Kircholm","q":"under Sapieha charged","n":"河岸夹击"},{"p":5,"b":"Battle of Kircholm","u":"https://en.wikipedia.org/wiki/Battle_of_Kircholm","q":"sent in his reserve","n":"后备骑兵"},{"p":6,"b":"Battle of Kircholm","u":"https://en.wikipedia.org/wiki/Battle_of_Kircholm","q":"exposing the infantry","n":"中军孤立"},{"p":6,"b":"Bitwa pod Kircholmem","u":"https://pl.wikipedia.org/wiki/Bitwa_pod_Kircholmem","n":"基尔霍姆之战"}],"b:marston":[{"p":1,"b":"Battle of Marston Moor","u":"https://en.wikipedia.org/wiki/Battle_of_Marston_Moor","q":"broke ranks","n":"雨后开战"},{"p":2,"b":"Battle of Marston Moor","u":"https://en.wikipedia.org/wiki/Battle_of_Marston_Moor","q":"defeated Byron","n":"左翼越沟"},{"p":3,"b":"Battle of Marston Moor","u":"https://en.wikipedia.org/wiki/Battle_of_Marston_Moor","q":"whins and ditches","n":"右翼受阻"},{"p":4,"b":"Battle of Marston Moor","u":"https://en.wikipedia.org/wiki/Battle_of_Marston_Moor","q":"Goring launched a counter-charge","n":"戈林反冲"},{"p":5,"b":"Battle of Marston Moor","u":"https://en.wikipedia.org/wiki/Battle_of_Marston_Moor","q":"horsemen had rallied","n":"骑兵回身"},{"p":6,"b":"Battle of Marston Moor","u":"https://en.wikipedia.org/wiki/Battle_of_Marston_Moor","q":"gathered for a last stand","n":"白衣军余阵"},{"p":6,"b":"Battlefields Trust, Marston Moor","u":"https://www.battlefieldstrust.com/resource-centre/civil-war/battleview.asp?BattleFieldId=24","n":"马斯顿荒原之战"}],"b:curalaba":[{"p":1,"b":"Batalla de Curalaba","u":"https://es.wikipedia.org/wiki/Batalla_de_Curalaba","q":"La Imperial y Angol","n":"向安戈尔去"},{"p":2,"b":"Batalla de Curalaba","u":"https://es.wikipedia.org/wiki/Batalla_de_Curalaba","q":"junto al río Lumaco","n":"河边宿营"},{"p":3,"b":"Batalla de Curalaba","u":"https://es.wikipedia.org/wiki/Batalla_de_Curalaba","q":"dividió en tres cuadrillas","n":"三队潜行"},{"p":4,"b":"Batalla de Curalaba","u":"https://es.wikipedia.org/wiki/Batalla_de_Curalaba","q":"primeros momentos del alba","n":"黎明突入"},{"p":5,"b":"Batalla de Curalaba","u":"https://es.wikipedia.org/wiki/Batalla_de_Curalaba","q":"vestir su armadura","n":"总督战死"},{"p":6,"b":"Batalla de Curalaba","u":"https://es.wikipedia.org/wiki/Batalla_de_Curalaba","q":"barranco cercano","n":"山路溃散"},{"p":6,"b":"Battle of Curalaba","u":"https://en.wikipedia.org/wiki/Battle_of_Curalaba","n":"库拉拉瓦之战"}],"b:mbwila":[{"p":1,"b":"Battle of Mbwila","u":"https://en.wikipedia.org/wiki/Battle_of_Mbwila","q":"diamond-shaped formation","n":"谷中列阵"},{"p":2,"b":"Battle of Mbwila","u":"https://en.wikipedia.org/wiki/Battle_of_Mbwila","q":"archers swept","n":"两翼对射"},{"p":3,"b":"Battle of Mbwila","u":"https://en.wikipedia.org/wiki/Battle_of_Mbwila","q":"heavy infantry","n":"持盾进逼"},{"p":4,"b":"Battle of Mbwila","u":"https://en.wikipedia.org/wiki/Battle_of_Mbwila","q":"unable to break","n":"菱阵未破"},{"p":5,"b":"Battle of Mbwila","u":"https://en.wikipedia.org/wiki/Battle_of_Mbwila","q":"killed in the final attempt","n":"国王倒旗"},{"p":6,"b":"Battle of Mbwila","u":"https://en.wikipedia.org/wiki/Battle_of_Mbwila","q":"rearguard action","n":"本戈断后"},{"p":6,"b":"Batalha de Ambuíla","u":"https://pt.wikipedia.org/wiki/Batalha_de_Ambu%C3%ADla","n":"姆布维拉之战"}]});


;Object.assign(window.SRC,{"e:wlbt":[{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1690年9月，乌兰布通之战。"},{"b":"《清史稿》卷七《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷7","n":"1690年9月，乌兰布通之战。"}],"e:dlne":[{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1691年5月，多伦会盟。"},{"b":"《清史稿》卷七《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷7","n":"1691年5月，多伦会盟。"}],"e:qiqi":[{"b":"齐齐哈尔市人民政府《齐齐哈尔概况》","u":"https://ljjgdj.gov.cn/system/202607/131222.html","n":"1691年，嫩江东岸筑城。"}],"e:rongjiao":[{"b":"英文维基百科《Chinese Rites controversy》","u":"https://en.wikipedia.org/wiki/Chinese_Rites_controversy","n":"1692年3月，颁布容教令。"}],"e:xyuan":[{"b":"《清史稿》卷七《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷7","n":"1695年，筹办西征。"}],"e:zmd":[{"b":"《国朝柔远记》卷三","u":"https://www.shidianguji.com/zh/book/CADAL02017715/chapter/1l39821og0co4","n":"1696年6月，昭莫多之战。"},{"b":"《清圣祖实录》卷一百九十，昭莫多碑文","u":"https://ctext.org/wiki.pl?chapter=604084&if=gb","n":"1696年6月，昭莫多之战。"},{"b":"台北故宫博物院《铜版纪功》大事年表","u":"https://theme.npm.edu.tw/etching/year.html","n":"1696年6月，昭莫多之战。"},{"b":"《清史稿》卷七《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷7","n":"1696年6月，昭莫多之战。"}],"e:hamie":[{"b":"北京师范大学史学理论与史学史研究中心，哈密与吐鲁番的治理","u":"https://bnuhh.bnu.edu.cn/lsyj/85214a81a72141d9ab01f3a1f6e738fa.html","n":"1696年，哈密遣使归附。"}],"e:hami":[{"b":"北京师范大学史学理论与史学史研究中心，哈密与吐鲁番的治理","u":"https://bnuhh.bnu.edu.cn/lsyj/85214a81a72141d9ab01f3a1f6e738fa.html","n":"1697年，哈密献俘。"},{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1697年，哈密献俘。"},{"b":"《清史稿》卷七《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷7","n":"1697年，哈密献俘。"}],"e:gedan":[{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1697年4月，噶尔丹败亡。"},{"b":"《清史稿》卷七《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷7","n":"1697年4月，噶尔丹败亡。"}],"e:alasha":[{"b":"阿拉善和硕特旗的设置和和罗理受封资料","u":"https://wwj.beijing.gov.cn/bjww/362760/362770/543430639/index.html","n":"1697年，阿拉善置旗。"}],"e:tsang":[{"b":"陈庆英等《围绕认定六世达赖喇嘛的斗争》","u":"https://www.tibetology.ac.cn/2022-07/24/content_42046465.htm","n":"1697年，仓央嘉措坐床。"},{"b":"故宫博物院《达赖喇嘛源流图——仓央嘉措唐卡》","u":"https://www.dpm.org.cn/collection/religion/231071.html","n":"1697年，仓央嘉措坐床。"}],"e:hamiflag":[{"b":"北京师范大学史学理论与史学史研究中心，哈密与吐鲁番的治理","u":"https://bnuhh.bnu.edu.cn/lsyj/85214a81a72141d9ab01f3a1f6e738fa.html","n":"1698年，哈密编旗。"}],"e:nanxun3":[{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1699年，三次南巡。"},{"b":"《清史稿》卷七《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷7","n":"1699年，三次南巡。"}],"e:qiqifu":[{"b":"齐齐哈尔市人民政府《齐齐哈尔概况》","u":"https://ljjgdj.gov.cn/system/202607/131222.html","n":"1699年，黑龙江将军移驻。"}],"e:xilu":[{"b":"雅安党史方志网，明正土司与西炉战事","u":"https://www.yadsfz.org.cn/news/dsfz_0702/2023914/6474.html","n":"1700年，西炉之役。"},{"b":"邹立波《清代前期经略西藏与川藏道上的将军信仰》","u":"https://www.tibetology.ac.cn/2024-07/05/content_42853549.htm","n":"1700年，西炉之役。"},{"b":"《清史稿》卷七《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷7","n":"1700年，西炉之役。"}],"e:dajian":[{"b":"邹立波《清代前期经略西藏与川藏道上的将军信仰》","u":"https://www.tibetology.ac.cn/2024-07/05/content_42853549.htm","n":"1701年，打箭炉设关。"},{"b":"《清史稿》卷七《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷7","n":"1701年，打箭炉设关。"}],"e:nanxun4":[{"b":"故宫博物院，康熙南巡与黄淮河工","u":"https://www.dpm.org.cn/Uploads/pdf/1558/T00073_00.pdf#page=1","n":"1703年，四次南巡。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1703年，四次南巡。"}],"e:rehe":[{"b":"英文维基百科《Chengde Mountain Resort》","u":"https://en.wikipedia.org/wiki/Chengde_Mountain_Resort","n":"1703年，营建热河行宫。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1703年，营建热河行宫。"}],"e:nanxun5":[{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1705年，五次南巡。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1705年，五次南巡。"}],"e:zangchange":[{"b":"张云主编《西藏历史55讲》第34讲","u":"https://www.tibetology.ac.cn/2023-12/30/content_42657345.htm","n":"1705年，拉藏汗掌政。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1705年，拉藏汗掌政。"}],"e:luding":[{"b":"泸定县人民政府《泸定县历史沿革》","u":"https://www.luding.gov.cn/gzldx/c101730/202212/2d580b6e4e384ced8def99906a80f80a.shtml","n":"1706年，泸定桥成。"}],"e:nanxun6":[{"b":"故宫博物院《康熙皇帝》年表","u":"https://www.dpm.org.cn/court/lineage/226256.html?hl=%E5%BA%B7%E7%86%99+%E5%83%8F","n":"1707年，六次南巡。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1707年，六次南巡。"}],"e:celiang":[{"b":"故宫博物院《皇舆全图》资料","u":"https://www.dpm.org.cn/Uploads/pdf/1956/T00032_00.pdf#page=1","n":"1708年，测绘长城。"}],"e:yinfeng":[{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1708年9月，初废皇太子。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1708年9月，初废皇太子。"}],"e:fuli":[{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1709年4月，复立胤礽。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1709年4月，复立胤礽。"}],"e:shanzhuang":[{"b":"英文维基百科《Chengde Mountain Resort》","u":"https://en.wikipedia.org/wiki/Chengde_Mountain_Resort","n":"1711年，避暑山庄题名。"}],"e:dingyin":[{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1712年，滋生人丁永不加赋。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1712年，滋生人丁永不加赋。"}],"e:tulichen":[{"b":"故宫博物院《图理琛》","u":"https://www.dpm.org.cn/lemmas/239615.html","n":"1712年，图理琛出使。"}],"e:erfei":[{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1712年，再废皇太子。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1712年，再废皇太子。"}],"e:panchen":[{"b":"故宫博物院《清人绘六世班禅唐卡》","u":"https://www.dpm.org.cn/explode/others/252251.html","n":"1713年，册封班禅额尔德尼。"}],"e:ayuqi":[{"b":"故宫博物院《图理琛》","u":"https://www.dpm.org.cn/lemmas/239615.html","n":"1714年7月，使团会见阿玉奇。"}],"e:hamibao":[{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1715年，准噶尔兵临哈密。"}],"e:kangxizi":[{"b":"英文维基百科《Kangxi Dictionary》","u":"https://en.wikipedia.org/wiki/Kangxi_Dictionary","n":"1716年，《康熙字典》成书。"}],"e:nanyang":[{"b":"故宫博物院《清圣祖玄烨》","u":"https://www.dpm.org.cn/court/lineage/226256.html","n":"1717年，禁船往南洋。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1717年，禁船往南洋。"}],"e:urum":[{"b":"《清史稿》卷二百八十《阿喇纳传》","u":"https://ctext.org/wiki.pl?chapter=428137&if=gb&remap=gb","n":"1717年，清军进至乌鲁木齐。"}],"e:ruzang":[{"b":"中华文史网，1720年南北两路清军入藏及延信奏报","u":"https://www.qinghistory.cn/c/363/363199.shtml","n":"1717年12月，准噶尔袭取拉萨。"},{"b":"台北故宫博物院《铜版纪功》大事年表","u":"https://theme.npm.edu.tw/etching/year.html","n":"1717年12月，准噶尔袭取拉萨。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1717年12月，准噶尔袭取拉萨。"}],"e:huangyu":[{"b":"故宫博物院《皇舆全图》资料","u":"https://www.dpm.org.cn/Uploads/pdf/1956/T00032_00.pdf#page=1","n":"1718年，《皇舆全览图》绘成。"}],"e:kalawu":[{"b":"中华文史网，1720年南北两路清军入藏及延信奏报","u":"https://www.qinghistory.cn/c/363/363199.shtml","n":"1718年，喀喇乌苏之战。"},{"b":"台北故宫博物院《铜版纪功》大事年表","u":"https://theme.npm.edu.tw/etching/year.html","n":"1718年，喀喇乌苏之战。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1718年，喀喇乌苏之战。"}],"e:xining":[{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1719年，西宁集兵。"}],"e:ryukyu":[{"b":"琉球大学《中山传信录》卷六馆藏解题","u":"https://shimuchi.lib.u-ryukyu.ac.jp/collection/iha/ih01806","n":"1719年，册封琉球国王。"},{"b":"冲绳县，徐葆光册封琉球与《中山传信录》","u":"https://www.pref.okinawa.jp/bunkakoryu/bunkageijutsu/1009556/1009629/1018649/1009644.html","n":"1719年，册封琉球国王。"}],"e:litang":[{"b":"中华文史网，1720年南北两路清军入藏及延信奏报","u":"https://www.qinghistory.cn/c/363/363199.shtml","n":"1719年，川军进驻里塘。"}],"e:kham":[{"b":"中国国家博物馆《抚远大将军西征图卷》","u":"https://www.chnmuseum.cn/zp/zpml/ysp/202012/t20201217_248570.shtml","n":"1720年，岳钟琪进取洛隆宗。"},{"b":"中华文史网，1720年南北两路清军入藏及延信奏报","u":"https://www.qinghistory.cn/c/363/363199.shtml","n":"1720年，岳钟琪进取洛隆宗。"}],"e:turfan":[{"b":"《清史稿》卷二百八十《阿喇纳传》","u":"https://ctext.org/wiki.pl?chapter=428137&if=gb&remap=gb","n":"1720年，清军进抵辟展。"}],"e:lhasa":[{"b":"中国国家博物馆《抚远大将军西征图卷》","u":"https://www.chnmuseum.cn/zp/zpml/ysp/202012/t20201217_248570.shtml","n":"1720年9月24日，清军入拉萨。"},{"b":"中华文史网，1720年南北两路清军入藏及延信奏报","u":"https://www.qinghistory.cn/c/363/363199.shtml","n":"1720年9月24日，清军入拉萨。"},{"b":"台北故宫博物院《铜版纪功》大事年表","u":"https://theme.npm.edu.tw/etching/year.html","n":"1720年9月24日，清军入拉萨。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1720年9月24日，清军入拉萨。"}],"e:sit":[{"b":"中华文史网，1720年南北两路清军入藏及延信奏报","u":"https://www.qinghistory.cn/c/363/363199.shtml","n":"1720年10月，格桑嘉措坐床。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1720年10月，格桑嘉措坐床。"}],"e:garrison":[{"b":"《清史研究》清代西藏地方行政体制沿革","u":"https://qsyj.ruc.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=1530","n":"1721年，清廷命将驻藏。"},{"b":"张云主编《西藏历史55讲》第23讲","u":"https://www.tibetology.ac.cn/2023-07/02/content_42430531.htm","n":"1721年，清廷命将驻藏。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1721年，清廷命将驻藏。"}],"e:zhuyigui":[{"b":"台湾文献馆，澎湖驻军与鹿耳门之役","u":"https://ws.th.gov.tw/002/TH/tjpdf20241015/var/www/html/new_site/05publish/03publishquery/02journal/tj/401061408.pdf#page=7","n":"1721年5月，朱一贵起事。"},{"b":"英文维基百科《Zhu Yigui》","u":"https://en.wikipedia.org/wiki/Zhu_Yigui","n":"1721年5月，朱一贵起事。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1721年5月，朱一贵起事。"}],"e:tuliu":[{"b":"《清史稿》卷二百八十《阿喇纳传》","u":"https://ctext.org/wiki.pl?chapter=428137&if=en","n":"1721年，清军留驻吐鲁番。"},{"b":"北京师范大学史学理论与史学史研究中心，哈密与吐鲁番的治理","u":"https://bnuhh.bnu.edu.cn/lsyj/85214a81a72141d9ab01f3a1f6e738fa.html","n":"1721年，清军留驻吐鲁番。"}],"e:luer":[{"b":"台湾文献馆，澎湖驻军与鹿耳门之役","u":"https://ws.th.gov.tw/002/TH/tjpdf20241015/var/www/html/new_site/05publish/03publishquery/02journal/tj/401061408.pdf#page=7","n":"1721年7月，鹿耳门登陆。"},{"b":"英文维基百科《Zhu Yigui》","u":"https://en.wikipedia.org/wiki/Zhu_Yigui","n":"1721年7月，鹿耳门登陆。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1721年7月，鹿耳门登陆。"}],"e:alt":[{"b":"苏发祥、马妍，清代西藏治理制度沿革","u":"https://www.tibetology.ac.cn/2022-08/31/content_42090933.htm","n":"1721年7月，噶伦分理藏务。"},{"b":"张云主编《西藏历史55讲》第23讲","u":"https://www.tibetology.ac.cn/2023-07/02/content_42430531.htm","n":"1721年7月，噶伦分理藏务。"}],"e:kangxizhong":[{"b":"故宫博物院《雍正即位之谜》","u":"https://www.dpm.org.cn/court/event/167470.html","n":"1722年12月，康熙帝去世。"},{"b":"《清史稿》卷八《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷8","n":"1722年12月，康熙帝去世。"}],"w:博因河之战":[{"b":"英国国家陆军博物馆《博因河之战》","u":"https://www.nam.ac.uk/explore/battle-boyne","n":"1690年7月，博因河之战。"}],"w:利默里克订约":[{"b":"英文维基百科《Treaty of Limerick》","u":"https://en.wikipedia.org/wiki/Treaty_of_Limerick","n":"1691年10月，利默里克订约。"}],"w:拉乌格海战":[{"b":"英文维基百科《Battles of Barfleur and La Hougue》","u":"https://en.wikipedia.org/wiki/Battles_of_Barfleur_and_La_Hougue","n":"1692年6月，拉乌格海战。"}],"w:兰登之战":[{"b":"英文维基百科《Battle of Landen》","u":"https://en.wikipedia.org/wiki/Battle_of_Landen","n":"1693年7月，兰登之战。"}],"w:英格兰银行开业":[{"b":"英格兰银行《银行史》","u":"https://www.bankofengland.co.uk/about/history","n":"1694年7月，英格兰银行开业。"}],"w:布鲁塞尔遭炮击":[{"b":"英文维基百科《Bombardment of Brussels》","u":"https://en.wikipedia.org/wiki/Bombardment_of_Brussels","n":"1695年8月，布鲁塞尔遭炮击。"}],"w:俄军初围亚速":[{"b":"英文维基百科《Azov campaigns (1695–1696)》","u":"https://en.wikipedia.org/wiki/Azov_campaigns_(1695–1696)","n":"1695年，俄军初围亚速。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1695年，俄军初围亚速。"}],"w:俄军攻取亚速":[{"b":"英文维基百科《Azov campaigns (1695–1696)》","u":"https://en.wikipedia.org/wiki/Azov_campaigns_(1695–1696)","n":"1696年7月，俄军攻取亚速。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1696年7月，俄军攻取亚速。"}],"w:彼得随使团西行":[{"b":"英文维基百科《Grand Embassy of Peter the Great》","u":"https://en.wikipedia.org/wiki/Grand_Embassy_of_Peter_the_Great","n":"1697年3月，彼得随使团西行。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1697年3月，彼得随使团西行。"}],"w:赖斯韦克和约":[{"b":"英文维基百科《Peace of Ryswick》","u":"https://en.wikipedia.org/wiki/Peace_of_Ryswick","n":"1697年9月，赖斯韦克和约。"}],"w:彼得返回莫斯科":[{"b":"英文维基百科《Streltsy uprising》","u":"https://en.wikipedia.org/wiki/Streltsy_uprising","n":"1698年，彼得返回莫斯科。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1698年，彼得返回莫斯科。"}],"w:丹麦退出战事":[{"b":"英文维基百科《Peace of Travendal》","u":"https://en.wikipedia.org/wiki/Peace_of_Travendal","n":"1700年8月，丹麦退出战事。"}],"w:西班牙王位易姓":[{"b":"英国国家陆军博物馆《西班牙王位继承战争》","u":"https://www.nam.ac.uk/explore/spanish-succession","n":"1700年11月，西班牙王位易姓。"}],"w:纳尔瓦之战":[{"b":"英文维基百科《Battle of Narva (1700)》","u":"https://en.wikipedia.org/wiki/Battle_of_Narva_(1700)","n":"1700年11月，纳尔瓦之战。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1700年11月，纳尔瓦之战。"},{"b":"瑞典王室《查理十二世》","u":"https://www.kungligaslotten.se/english/list-of-swedish-monarchs/karl-xii.html","n":"1700年11月，纳尔瓦之战。"}],"w:普鲁士国王加冕":[{"b":"英文维基百科《Frederick I of Prussia》","u":"https://en.wikipedia.org/wiki/Frederick_I_of_Prussia","n":"1701年1月，普鲁士国王加冕。"}],"w:海牙同盟":[{"b":"英文维基百科《Grand Alliance (League of Augsburg)》","u":"https://en.wikipedia.org/wiki/Grand_Alliance_(League_of_Augsburg)","n":"1701年9月，海牙同盟。"},{"b":"英国国家陆军博物馆《西班牙王位继承战争》","u":"https://www.nam.ac.uk/explore/spanish-succession","n":"1701年9月，海牙同盟。"}],"w:安妮继承王位":[{"b":"英国王室《安妮》","u":"https://www.royal.uk/queen-anne","n":"1702年3月，安妮继承王位。"}],"w:诺特堡失守":[{"b":"英文维基百科《Siege of Nöteborg (1702)》","u":"https://en.wikipedia.org/wiki/Siege_of_Nöteborg_(1702)","n":"1702年10月，诺特堡失守。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1702年10月，诺特堡失守。"}],"w:维戈湾海战":[{"b":"英文维基百科《Battle of Vigo Bay》","u":"https://en.wikipedia.org/wiki/Battle_of_Vigo_Bay","n":"1702年10月，维戈湾海战。"}],"w:营建圣彼得堡":[{"b":"英文维基百科《Saint Petersburg》","u":"https://en.wikipedia.org/wiki/Saint_Petersburg","n":"1703年5月，营建圣彼得堡。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1703年5月，营建圣彼得堡。"}],"w:拉科齐起兵":[{"b":"匈牙利国家档案馆，拉科齐战争","u":"https://mnl.gov.hu/mnl/bazml/virtualis_kiallitas/a_rakoczi_szabadsagharc_es_zemplen_varmegye?theme=mnlvakbarat","n":"1703年6月，拉科齐起兵。"}],"w:牛顿刊行《光学》":[{"b":"英文维基百科《Opticks》","u":"https://en.wikipedia.org/wiki/Opticks","n":"1704年，牛顿刊行《光学》。"}],"w:英荷舰队占直布罗陀":[{"b":"英文维基百科《Capture of Gibraltar》","u":"https://en.wikipedia.org/wiki/Capture_of_Gibraltar","n":"1704年8月，英荷舰队占直布罗陀。"},{"b":"英国国家陆军博物馆《西班牙王位继承战争》","u":"https://www.nam.ac.uk/explore/spanish-succession","n":"1704年8月，英荷舰队占直布罗陀。"}],"w:俄军再取纳尔瓦":[{"b":"英文维基百科《Siege of Narva (1704)》","u":"https://en.wikipedia.org/wiki/Siege_of_Narva_(1704)","n":"1704年8月，俄军再取纳尔瓦。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1704年8月，俄军再取纳尔瓦。"}],"w:布伦海姆之战":[{"b":"英国国家陆军博物馆《布伦海姆之战》","u":"https://www.nam.ac.uk/explore/battle-blenheim","n":"1704年8月，布伦海姆之战。"}],"w:塞切尼会议":[{"b":"匈牙利国家档案馆，拉科齐战争","u":"https://mnl.gov.hu/mnl/bazml/virtualis_kiallitas/a_rakoczi_szabadsagharc_es_zemplen_varmegye?theme=mnlvakbarat","n":"1705年9月，塞切尼会议。"}],"w:巴塞罗那降于联军":[{"b":"英文维基百科《Siege of Barcelona (1705)》","u":"https://en.wikipedia.org/wiki/Siege_of_Barcelona_(1705)","n":"1705年10月，巴塞罗那降于联军。"}],"w:拉米伊之战":[{"b":"英文维基百科《Battle of Ramillies》","u":"https://en.wikipedia.org/wiki/Battle_of_Ramillies","n":"1706年5月，拉米伊之战。"}],"w:联军初入马德里":[{"b":"西班牙国防部《英国与西班牙王位继承战争》","u":"https://publicaciones.defensa.gob.es/media/downloadable/files/links/t/h/the_british_presence_in_the_spanish_military.pdf#page=127","n":"1706年6月，联军初入马德里。"}],"w:都灵解围":[{"b":"英文维基百科《Siege of Turin》","u":"https://en.wikipedia.org/wiki/Siege_of_Turin","n":"1706年9月，都灵解围。"}],"w:奥古斯特放弃波兰王位":[{"b":"英文维基百科《Treaty of Altranstädt (1706)》","u":"https://en.wikipedia.org/wiki/Treaty_of_Altranstädt_(1706)","n":"1706年9月，奥古斯特放弃波兰王位。"}],"w:阿尔曼萨之战":[{"b":"加泰罗尼亚历史博物馆，王位继承战争年表","u":"https://1714.mhcat.cat/eng/cronologia.html","n":"1707年4月，阿尔曼萨之战。"}],"w:英格兰与苏格兰合并":[{"b":"英国议会《1707年联合法案》","u":"https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/act-of-union-1707/index/","n":"1707年5月，英格兰与苏格兰合并。"}],"w:奥军进入那不勒斯":[{"b":"英文维基百科《Kingdom of Naples》","u":"https://en.wikipedia.org/wiki/Kingdom_of_Naples","n":"1707年7月，奥军进入那不勒斯。"}],"w:莱里达失守":[{"b":"加泰罗尼亚历史博物馆，王位继承战争年表","u":"https://1714.mhcat.cat/eng/cronologia.html","n":"1707年11月，莱里达失守。"}],"w:托尔托萨陷落":[{"b":"加泰罗尼亚文化遗产局，加泰罗尼亚战事次序","u":"https://patrimoni.gencat.cat/es/monumentos/content/download/650/file/Gu%C3%ADa%20visita%20castellano#page=11","n":"1708年7月，托尔托萨陷落。"}],"w:特伦钦之战":[{"b":"匈牙利国家档案馆，拉科齐战争","u":"https://mnl.gov.hu/mnl/bazml/virtualis_kiallitas/a_rakoczi_szabadsagharc_es_zemplen_varmegye?theme=mnlvakbarat","n":"1708年8月，特伦钦之战。"}],"w:英军夺取梅诺卡":[{"b":"英文维基百科《Capture of Minorca (1708)》","u":"https://en.wikipedia.org/wiki/Capture_of_Minorca_(1708)","n":"1708年9月，英军夺取梅诺卡。"}],"w:列斯纳亚之战":[{"b":"英文维基百科《Battle of Lesnaya》","u":"https://en.wikipedia.org/wiki/Battle_of_Lesnaya","n":"1708年10月，列斯纳亚之战。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1708年10月，列斯纳亚之战。"}],"w:左岸哥萨克另立首领":[{"b":"《乌克兰百科全书》斯科罗帕茨基条","u":"https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CS%5CK%5CSkoropadskyIvan.htm","n":"1708年11月，左岸哥萨克另立首领。"}],"w:波尔塔瓦之战":[{"b":"英文维基百科《Battle of Poltava》","u":"https://en.wikipedia.org/wiki/Battle_of_Poltava","n":"1709年7月，波尔塔瓦之战。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1709年7月，波尔塔瓦之战。"},{"b":"瑞典王室《查理十二世》","u":"https://www.kungligaslotten.se/english/list-of-swedish-monarchs/karl-xii.html","n":"1709年7月，波尔塔瓦之战。"}],"w:马尔普拉凯之战":[{"b":"英文维基百科《Battle of Malplaquet》","u":"https://en.wikipedia.org/wiki/Battle_of_Malplaquet","n":"1709年9月，马尔普拉凯之战。"}],"w:里加向俄军投降":[{"b":"英文维基百科《Capitulation of Estonia and Livonia》","u":"https://en.wikipedia.org/wiki/Capitulation_of_Estonia_and_Livonia","n":"1710年7月，里加向俄军投降。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1710年7月，里加向俄军投降。"}],"w:查理大公进入马德里":[{"b":"加泰罗尼亚历史博物馆，王位继承战争年表","u":"https://1714.mhcat.cat/eng/cronologia.html","n":"1710年9月，查理大公进入马德里。"}],"w:赫罗纳交城":[{"b":"加泰罗尼亚历史博物馆，王位继承战争年表","u":"https://1714.mhcat.cat/eng/cronologia.html","n":"1711年1月，赫罗纳交城。"}],"w:萨特马尔和约":[{"b":"匈牙利国家档案馆，萨特马尔和约","u":"https://mnl.gov.hu/a_het_dokumentuma/a_szatmari_beke.html?theme=mnlvakbarat","n":"1711年4月，萨特马尔和约。"}],"w:普鲁特河议和":[{"b":"英文维基百科《Treaty of the Pruth》","u":"https://en.wikipedia.org/wiki/Treaty_of_the_Pruth","n":"1711年7月，普鲁特河议和。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1711年7月，普鲁特河议和。"}],"w:查理六世当选皇帝":[{"b":"英文维基百科《Charles VI, Holy Roman Emperor》","u":"https://en.wikipedia.org/wiki/Charles_VI,_Holy_Roman_Emperor","n":"1711年10月，查理六世当选皇帝。"}],"w:乌得勒支和约":[{"b":"《英法乌得勒支和约》第十至十三条","u":"https://en.wikisource.org/wiki/Peace_and_Friendship_Treaty_of_Utrecht_between_France_and_Great_Britain","n":"1713年4月，乌得勒支和约。"},{"b":"英国国家陆军博物馆《西班牙王位继承战争》","u":"https://www.nam.ac.uk/explore/spanish-succession","n":"1713年4月，乌得勒支和约。"}],"w:塔拉戈纳易手":[{"b":"加泰罗尼亚文化遗产局，加泰罗尼亚战事次序","u":"https://patrimoni.gencat.cat/es/monumentos/content/download/650/file/Gu%C3%ADa%20visita%20castellano#page=11","n":"1713年7月，塔拉戈纳易手。"}],"w:俄军进入奥布":[{"b":"英文维基百科《Greater Wrath》","u":"https://en.wikipedia.org/wiki/Greater_Wrath","n":"1713年8月，俄军进入奥布。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1713年8月，俄军进入奥布。"}],"w:拉施塔特和约":[{"b":"英文维基百科《Treaty of Rastatt》","u":"https://en.wikipedia.org/wiki/Treaty_of_Rastatt","n":"1714年3月，拉施塔特和约。"},{"b":"英国国家陆军博物馆《西班牙王位继承战争》","u":"https://www.nam.ac.uk/explore/spanish-succession","n":"1714年3月，拉施塔特和约。"}],"w:汉诺威选帝侯继承英位":[{"b":"英文维基百科《George I of Great Britain》","u":"https://en.wikipedia.org/wiki/George_I_of_Great_Britain","n":"1714年8月，汉诺威选帝侯继承英位。"}],"w:汉科角海战":[{"b":"英文维基百科《Battle of Gangut》","u":"https://en.wikipedia.org/wiki/Battle_of_Gangut","n":"1714年8月，汉科角海战。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1714年8月，汉科角海战。"}],"w:巴塞罗那陷落":[{"b":"英文维基百科《Siege of Barcelona (1713–1714)》","u":"https://en.wikipedia.org/wiki/Siege_of_Barcelona_(1713–1714)","n":"1714年9月，巴塞罗那陷落。"},{"b":"英国国家陆军博物馆《西班牙王位继承战争》","u":"https://www.nam.ac.uk/explore/spanish-succession","n":"1714年9月，巴塞罗那陷落。"}],"w:路易十四去世":[{"b":"英文维基百科《Louis XIV》","u":"https://en.wikipedia.org/wiki/Louis_XIV","n":"1715年9月，路易十四去世。"}],"w:斯图亚特党起兵":[{"b":"英文维基百科《Jacobite rising of 1715》","u":"https://en.wikipedia.org/wiki/Jacobite_rising_of_1715","n":"1715年11月，斯图亚特党起兵。"}],"w:西班牙出兵撒丁":[{"b":"英文维基百科《Spanish conquest of Sardinia》","u":"https://en.wikipedia.org/wiki/Spanish_conquest_of_Sardinia","n":"1717年8月，西班牙出兵撒丁。"}],"w:帕萨罗角海战":[{"b":"英文维基百科《Battle of Cape Passaro》","u":"https://en.wikipedia.org/wiki/Battle_of_Cape_Passaro","n":"1718年8月，帕萨罗角海战。"}],"w:查理十二世战死":[{"b":"英文维基百科《Siege of Fredriksten》","u":"https://en.wikipedia.org/wiki/Siege_of_Fredriksten","n":"1718年12月，查理十二世战死。"},{"b":"瑞典王室《查理十二世》","u":"https://www.kungligaslotten.se/english/list-of-swedish-monarchs/karl-xii.html","n":"1718年12月，查理十二世战死。"}],"w:斯德哥尔摩和约":[{"b":"英文维基百科《Treaties of Stockholm (Great Northern War)》","u":"https://en.wikipedia.org/wiki/Treaties_of_Stockholm_(Great_Northern_War)","n":"1720年，斯德哥尔摩和约。"}],"w:西西里与撒丁易主":[{"b":"英文维基百科《Treaty of The Hague (1720)》","u":"https://en.wikipedia.org/wiki/Treaty_of_The_Hague_(1720)","n":"1720年2月，西西里与撒丁易主。"}],"w:马赛鼠疫":[{"b":"法国罗讷河口省档案馆，1720年马赛港卫生登记簿","u":"https://www.archives13.fr/n/documents-a-dechiffrer/n%3A292","n":"1720年5月，马赛鼠疫。"}],"w:南海公司股价暴跌":[{"b":"英文维基百科《South Sea Company》","u":"https://en.wikipedia.org/wiki/South_Sea_Company","n":"1720年9月，南海公司股价暴跌。"}],"w:尼斯塔德和约":[{"b":"英文维基百科《Treaty of Nystad》","u":"https://en.wikipedia.org/wiki/Treaty_of_Nystad","n":"1721年9月，尼斯塔德和约。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1721年9月，尼斯塔德和约。"}],"w:彼得称帝":[{"b":"英文维基百科《Peter the Great》","u":"https://en.wikipedia.org/wiki/Peter_the_Great","n":"1721年11月，彼得称帝。"},{"b":"《彼得大帝时期的俄国》年表","u":"https://assets.cambridge.org/97805218/15291/frontmatter/9780521815291_frontmatter.pdf#page=20","n":"1721年11月，彼得称帝。"}],"w:法国宫廷重返凡尔赛":[{"b":"凡尔赛宫，1722年6月15日宫廷迁返","u":"https://en.chateauversailles.fr/discover/history/key-dates/court-returns-versailles-1722","n":"1722年6月，法国宫廷重返凡尔赛。"},{"b":"英文维基百科《Palace of Versailles》","u":"https://en.wikipedia.org/wiki/Palace_of_Versailles","n":"1722年6月，法国宫廷重返凡尔赛。"}],"w:左岸盖特曼去世":[{"b":"《乌克兰百科全书》斯科罗帕茨基条","u":"https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CS%5CK%5CSkoropadskyIvan.htm","n":"1722年7月，左岸盖特曼去世。"}],"w:英商重返胡格利河":[{"b":"英文维基百科《History of Kolkata》","u":"https://en.wikipedia.org/wiki/History_of_Kolkata","n":"1690年8月，英商重返胡格利河。"}],"w:奥斯曼军复取贝尔格莱德":[{"b":"贝尔格莱德城史年表","u":"https://www.mi.sanu.ac.rs/muzej.beograd/d/srp/sad/hron_2.htm","n":"1690年10月，奥斯曼军复取贝尔格莱德。"}],"w:阮军攻入占城":[{"b":"英文维基百科《Panduranga (Champa)》","u":"https://en.wikipedia.org/wiki/Panduranga_(Champa)","n":"1693年，阮军攻入占城。"}],"w:荷军占本地治里":[{"b":"本地治里政府《地方志》近代卷","u":"https://statistics.py.gov.in/sites/default/files/ii-iii-the-modern-period.pdf#page=5","n":"1693年9月，荷军占本地治里。"}],"w:甲戌换局":[{"b":"英文维基百科《Queen Inhyeon》","u":"https://en.wikipedia.org/wiki/Queen_Inhyeon","n":"1694年，甲戌换局。"}],"w:穆斯塔法二世即位":[{"b":"英文维基百科《Mustafa II》","u":"https://en.wikipedia.org/wiki/Mustafa_II","n":"1695年2月，穆斯塔法二世即位。"}],"w:幕府改铸金银":[{"b":"日本银行《骏河小判座与日本银行》","u":"https://www3.boj.or.jp/shizuoka/01gaiyou/img/kobanshiryou.pdf#page=10","n":"1695年，幕府改铸金银。"}],"w:安龙福再赴日本":[{"b":"韩国国史编纂委员会《肃宗实录》肃宗二十二年八月","u":"https://sillok.history.go.kr/id/ksa_12208029_003","n":"1696年，安龙福再赴日本。"}],"w:哥萨克进入堪察加":[{"b":"英文维基百科《Vladimir Atlasov》","u":"https://en.wikipedia.org/wiki/Vladimir_Atlasov","n":"1697年，哥萨克进入堪察加。"}],"w:森塔之战":[{"b":"哈布斯堡王朝史《奥地利与奥斯曼的战争》","u":"https://www.habsburger.net/en/chapter/turkenpoldl-and-austrian-heroic-age","n":"1697年9月，森塔之战。"}],"w:金吉城破":[{"b":"英文维基百科《Siege of Jinji》","u":"https://en.wikipedia.org/wiki/Siege_of_Jinji","n":"1698年1月，金吉城破。"}],"w:阮氏设嘉定府":[{"b":"英文维基百科《Nguyễn Hữu Cảnh》","u":"https://en.wikipedia.org/wiki/Nguyễn_Hữu_Cảnh","n":"1698年，阮氏设嘉定府。"}],"w:阿洪姆营建朗布尔":[{"b":"印度考古局，朗布尔城宫殿","u":"https://asiguwahaticircle.gov.in/","n":"1698年，阿洪姆营建朗布尔。"}],"w:卡洛维茨和约":[{"b":"哈布斯堡王朝史《奥地利与奥斯曼的战争》","u":"https://www.habsburger.net/en/chapter/turkenpoldl-and-austrian-heroic-age","n":"1699年1月，卡洛维茨和约。"}],"w:卡尔萨成立":[{"b":"英文维基百科《Khalsa》","u":"https://en.wikipedia.org/wiki/Khalsa","n":"1699年4月，卡尔萨成立。"}],"w:柔佛苏丹遇弑":[{"b":"柔佛王室《柔佛苏丹国史》","u":"https://kemahkotaan.johor.gov.my/pengenalan/sejarah-kesultanan-johor/?lang=en","n":"1699年8月，柔佛苏丹遇弑。"}],"w:奥朗则布攻取萨塔拉":[{"b":"马哈拉施特拉邦《桑利地方志》马拉塔时期","u":"https://www.gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/SANGLI/his_maratha%20period.html","n":"1700年4月，奥朗则布攻取萨塔拉。"}],"w:君士坦丁堡和约":[{"b":"英文维基百科《Treaty of Constantinople (1700)》","u":"https://en.wikipedia.org/wiki/Treaty_of_Constantinople_(1700)","n":"1700年7月，君士坦丁堡和约。"}],"w:赤穗藩主获罪":[{"b":"英文维基百科《Forty-seven rōnin》","u":"https://en.wikipedia.org/wiki/Forty-seven_rōnin","n":"1701年4月，赤穗藩主获罪。"}],"w:赤穗旧臣夜袭吉良宅":[{"b":"东京泉岳寺《境内案内》","u":"https://www.sengakuji.or.jp/worship/","n":"1703年1月，赤穗旧臣夜袭吉良宅。"},{"b":"英文维基百科《Forty-seven rōnin》","u":"https://en.wikipedia.org/wiki/Forty-seven_rōnin","n":"1703年1月，赤穗旧臣夜袭吉良宅。"}],"w:埃迪尔内事变":[{"b":"英文维基百科《Edirne event》","u":"https://en.wikipedia.org/wiki/Edirne_event","n":"1703年8月，埃迪尔内事变。"}],"w:元禄地震":[{"b":"英文维基百科《1703 Genroku earthquake》","u":"https://en.wikipedia.org/wiki/1703_Genroku_earthquake","n":"1703年12月，元禄地震。"}],"w:巴什基尔人起事":[{"b":"英文维基百科《Bashkir rebellion of 1704–1711》","u":"https://en.wikipedia.org/wiki/Bashkir_rebellion_of_1704–1711","n":"1704年，巴什基尔人起事。"}],"w:爪哇王位之争":[{"b":"英文维基百科《First Javanese War of Succession》","u":"https://en.wikipedia.org/wiki/First_Javanese_War_of_Succession","n":"1704年，爪哇王位之争。"}],"w:阿斯特拉罕兵变":[{"b":"英文维基百科《Astrakhan revolt》","u":"https://en.wikipedia.org/wiki/Astrakhan_revolt","n":"1705年，阿斯特拉罕兵变。"}],"w:马打兰与荷商订约":[{"b":"英文维基百科《Pakubuwono I》","u":"https://en.wikipedia.org/wiki/Pakubuwono_I","n":"1705年10月，马打兰与荷商订约。"}],"w:奥朗则布去世":[{"b":"英文维基百科《Aurangzeb》","u":"https://en.wikipedia.org/wiki/Aurangzeb","n":"1707年3月，奥朗则布去世。"}],"w:贾焦之战":[{"b":"英文维基百科《Battle of Jajau》","u":"https://en.wikipedia.org/wiki/Battle_of_Jajau","n":"1707年6月，贾焦之战。"}],"w:南掌分立":[{"b":"英文维基百科《Lan Xang》","u":"https://en.wikipedia.org/wiki/Lan_Xang","n":"1707年，南掌分立。"}],"w:凯德之战":[{"b":"马哈拉施特拉邦《桑利地方志》马拉塔时期","u":"https://www.gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/SANGLI/his_maratha%20period.html","n":"1707年10月，凯德之战。"}],"w:富士山宝永喷发":[{"b":"英文维基百科《Hōei eruption》","u":"https://en.wikipedia.org/wiki/Hōei_eruption","n":"1707年12月，富士山宝永喷发。"}],"w:沙胡在萨塔拉加冕":[{"b":"英文维基百科《Shahu I》","u":"https://en.wikipedia.org/wiki/Shahu_I","n":"1708年1月，沙胡在萨塔拉加冕。"}],"w:莫卧儿诸王争位告终":[{"b":"巴哈杜尔沙一世传","u":"https://en.wikipedia.org/wiki/Bahadur_Shah_I","n":"1709年1月，莫卧儿诸王争位告终。"}],"w:德川家宣继任将军":[{"b":"英文维基百科《Tokugawa Ienobu》","u":"https://en.wikipedia.org/wiki/Tokugawa_Ienobu","n":"1709年，德川家宣继任将军。"}],"w:坎大哈起兵":[{"b":"《伊朗百科全书》萨法维王朝","u":"https://www.iranicaonline.org/articles/safavids/?generate_pdf=1#page=31","n":"1709年4月，坎大哈起兵。"},{"b":"《伊朗百科全书》吉尔扎伊人条","u":"https://www.iranicaonline.org/articles/gilzi/","n":"1709年4月，坎大哈起兵。"}],"w:沙鲁克在费尔干纳立足":[{"b":"英文维基百科《Khanate of Kokand》","u":"https://en.wikipedia.org/wiki/Khanate_of_Kokand","n":"1709年，沙鲁克在费尔干纳立足。"}],"w:锡克军攻取锡尔欣德":[{"b":"英文维基百科《Battle of Chappar Chiri》","u":"https://en.wikipedia.org/wiki/Battle_of_Chappar_Chiri","n":"1710年5月，锡克军攻取锡尔欣德。"}],"w:哈萨克诸部会集":[{"b":"英文维基百科《Kazakh–Dzungar Wars》","u":"https://en.wikipedia.org/wiki/Kazakh–Dzungar_Wars","n":"1710年，哈萨克诸部会集。"}],"w:巴哈杜尔沙去世":[{"b":"巴哈杜尔沙一世传","u":"https://en.wikipedia.org/wiki/Bahadur_Shah_I","n":"1712年2月，巴哈杜尔沙去世。"}],"w:长白山立碑":[{"b":"《清史研究》穆克登查边与长白山立碑","u":"https://qsyj.ruc.edu.cn/EN/article/downloadArticleFile.do?attachType=PDF&id=232#page=1","n":"1712年，长白山立碑。"},{"b":"英文维基百科《Mount Paektu》","u":"https://en.wikipedia.org/wiki/Mount_Paektu","n":"1712年，长白山立碑。"}],"w:法鲁克锡亚夺位":[{"b":"英文维基百科《Farrukhsiyar》","u":"https://en.wikipedia.org/wiki/Farrukhsiyar","n":"1713年1月，法鲁克锡亚夺位。"}],"w:占巴塞立国":[{"b":"英文维基百科《Kingdom of Champasak》","u":"https://en.wikipedia.org/wiki/Kingdom_of_Champasak","n":"1713年，占巴塞立国。"}],"w:长崎限定来船":[{"b":"长崎市《海外贸易港长崎》","u":"https://www.city.nagasaki.lg.jp/uploaded/attachment/4723.pdf#page=10","n":"1715年，长崎限定来船。"}],"w:奥斯曼军重占摩里亚":[{"b":"英文维基百科《Ottoman–Venetian War (1714–1718)》","u":"https://en.wikipedia.org/wiki/Ottoman–Venetian_War_(1714–1718)","n":"1715年，奥斯曼军重占摩里亚。"}],"w:鄂木斯克筑堡":[{"b":"英文维基百科《Omsk》","u":"https://en.wikipedia.org/wiki/Omsk","n":"1716年，鄂木斯克筑堡。"}],"w:班达·辛格遇害":[{"b":"英文维基百科《Banda Singh Bahadur》","u":"https://en.wikipedia.org/wiki/Banda_Singh_Bahadur","n":"1716年6月，班达·辛格遇害。"}],"w:彼得瓦拉丁之战":[{"b":"英文维基百科《Battle of Petrovaradin》","u":"https://en.wikipedia.org/wiki/Battle_of_Petrovaradin","n":"1716年8月，彼得瓦拉丁之战。"}],"w:德川吉宗入继":[{"b":"英文维基百科《Tokugawa Yoshimune》","u":"https://en.wikipedia.org/wiki/Tokugawa_Yoshimune","n":"1716年，德川吉宗入继。"}],"w:赫拉特脱离波斯":[{"b":"《伊朗百科全书》赫拉特史","u":"https://www.iranicaonline.org/articles/herat-iii/?generate_pdf=1#page=12","n":"1716年，赫拉特脱离波斯。"}],"w:英商取得孟加拉敕书":[{"b":"英文维基百科《Farrukhsiyar》","u":"https://en.wikipedia.org/wiki/Farrukhsiyar","n":"1717年，英商取得孟加拉敕书。"}],"w:阿曼军攻占巴林":[{"b":"《伊朗百科全书》萨法维王朝","u":"https://www.iranicaonline.org/articles/safavids/?generate_pdf=1#page=31","n":"1717年，阿曼军攻占巴林。"},{"b":"卡塔尔数字图书馆，巴林历史档案","u":"https://www.qdl.qa/download/pdf/81055_vdc_100000000833.0x000030_en.pdf#page=5","n":"1717年，阿曼军攻占巴林。"}],"w:欧根攻克贝尔格莱德":[{"b":"英文维基百科《Siege of Belgrade (1717)》","u":"https://en.wikipedia.org/wiki/Siege_of_Belgrade_(1717)","n":"1717年8月，欧根攻克贝尔格莱德。"}],"w:俄军远征希瓦失利":[{"b":"《伊朗百科全书》花剌子模条","u":"https://www.iranicaonline.org/articles/chorasmia-ii/?generate_pdf=1#page=3","n":"1717年，俄军远征希瓦失利。"}],"w:拉惹格吉攻占柔佛":[{"b":"英文维基百科《Raja Kecil》","u":"https://en.wikipedia.org/wiki/Raja_Kecil","n":"1718年，拉惹格吉攻占柔佛。"}],"w:帕萨罗维茨和约":[{"b":"英文维基百科《Treaty of Passarowitz》","u":"https://en.wikipedia.org/wiki/Treaty_of_Passarowitz","n":"1718年7月，帕萨罗维茨和约。"}],"w:七厅堡初建":[{"b":"英文维基百科《Semey》","u":"https://en.wikipedia.org/wiki/Semey","n":"1718年，七厅堡初建。"}],"w:马拉塔军进入德里":[{"b":"英文维基百科《Balaji Vishwanath》","u":"https://en.wikipedia.org/wiki/Balaji_Vishwanath","n":"1719年，马拉塔军进入德里。"}],"w:爪哇再争王位":[{"b":"英文维基百科《Second Javanese War of Succession》","u":"https://en.wikipedia.org/wiki/Second_Javanese_War_of_Succession","n":"1719年，爪哇再争王位。"}],"w:西班牙人重筑三宝颜堡":[{"b":"菲律宾国家历史委员会《皮拉尔堡》","u":"https://philhistoricsites.nhcp.gov.ph/registry_database/fort-pilar/","n":"1719年，西班牙人重筑三宝颜堡。"},{"b":"三宝颜市政府，城市沿革","u":"https://zamboangacity.gov.ph/wp-content/uploads/2026/04/Zamboanga-City_CDP-2016-2021.pdf#page=7","n":"1719年，西班牙人重筑三宝颜堡。"}],"w:巴吉·拉奥出任佩什瓦":[{"b":"英文维基百科《Bajirao I》","u":"https://en.wikipedia.org/wiki/Bajirao_I","n":"1720年4月，巴吉·拉奥出任佩什瓦。"}],"w:皮拉尔堡之围":[{"b":"菲律宾国家历史委员会《皮拉尔堡》","u":"https://philhistoricsites.nhcp.gov.ph/registry_database/fort-pilar/","n":"1720年，皮拉尔堡之围。"}],"w:朝鲜景宗即位":[{"b":"英文维基百科《Gyeongjong of Joseon》","u":"https://en.wikipedia.org/wiki/Gyeongjong_of_Joseon","n":"1720年7月，朝鲜景宗即位。"}],"w:俄军抵达阿尔泰山麓":[{"b":"英文维基百科《Oskemen》","u":"https://en.wikipedia.org/wiki/Oskemen","n":"1720年，俄军抵达阿尔泰山麓。"}],"w:沙马基遭劫":[{"b":"《伊朗百科全书》萨法维王朝","u":"https://www.iranicaonline.org/articles/safavids/?generate_pdf=1#page=31","n":"1721年8月，沙马基遭劫。"}],"w:古尔纳巴德之战":[{"b":"英文维基百科《Battle of Gulnabad》","u":"https://en.wikipedia.org/wiki/Battle_of_Gulnabad","n":"1722年3月，古尔纳巴德之战。"}],"w:幕府颁行上米之制":[{"b":"《参勤交代制度的意义》","u":"https://www.jstage.jst.go.jp/article/tja1948/52/3/52_3_211/_pdf#page=3","n":"1722年，幕府颁行上米之制。"}],"w:俄军占领杰尔宾特":[{"b":"英文维基百科《Russo-Persian War (1722–1723)》","u":"https://en.wikipedia.org/wiki/Russo-Persian_War_(1722–1723)","n":"1722年，俄军占领杰尔宾特。"}],"w:布吉斯人扶立柔佛新王":[{"b":"柔佛王室《柔佛苏丹国史》","u":"https://kemahkotaan.johor.gov.my/pengenalan/sejarah-kesultanan-johor/?lang=en","n":"1722年，布吉斯人扶立柔佛新王。"}],"w:伊斯法罕陷落":[{"b":"《伊朗百科全书》萨法维王朝","u":"https://www.iranicaonline.org/articles/safavids/?generate_pdf=1#page=31","n":"1722年10月，伊斯法罕陷落。"},{"b":"《伊朗百科全书》吉尔扎伊人条","u":"https://www.iranicaonline.org/articles/gilzi/","n":"1722年10月，伊斯法罕陷落。"}],"w:塔赫玛斯普在加兹温即位":[{"b":"《伊斯兰百科全书》塔赫玛斯普二世条","u":"https://isamveri.org/pdfdkm/19/DKM190147.pdf#page=2","n":"1722年11月，塔赫玛斯普在加兹温即位。"}],"w:魁北克守城":[{"b":"英文维基百科《Battle of Quebec (1690)》","u":"https://en.wikipedia.org/wiki/Battle_of_Quebec_(1690)","n":"1690年10月，魁北克守城。"}],"w:普利茅斯并入马萨诸塞":[{"b":"马萨诸塞州政府，省宪章与1692年政制","u":"https://www.mass.gov/doc/special-commission-relative-to-the-seal-and-motto-of-the-commonwealth-of-massachusetts-final-report/download#page=34","n":"1692年5月，普利茅斯并入马萨诸塞。"}],"w:皇家港地震":[{"b":"英文维基百科《1692 Jamaica earthquake》","u":"https://en.wikipedia.org/wiki/1692_Jamaica_earthquake","n":"1692年6月，皇家港地震。"}],"w:西班牙军重占圣菲":[{"b":"英文维基百科《Diego de Vargas》","u":"https://en.wikipedia.org/wiki/Diego_de_Vargas","n":"1693年12月，西班牙军重占圣菲。"}],"w:罗兹韦逐走葡萄牙商人":[{"b":"英文维基百科《Rozvi Empire》","u":"https://en.wikipedia.org/wiki/Rozvi_Empire","n":"1694年，罗兹韦逐走葡萄牙商人。"}],"w:法军夺取约克堡":[{"b":"加拿大公园局《约克工厂国家历史遗址》","u":"https://parks.canada.ca/lhn-nhs/mb/yorkfactory/culture/histoire-history","n":"1694年10月，法军夺取约克堡。"}],"w:法军重建弗龙特纳克堡":[{"b":"加拿大历史博物馆，弗龙特纳克堡档案说明","u":"https://www.historymuseum.ca/geos/fort-frontenac-papers-e.pdf#page=1","n":"1695年，法军重建弗龙特纳克堡。"}],"w:宗比遇害":[{"b":"英文维基百科《Zumbi》","u":"https://en.wikipedia.org/wiki/Zumbi","n":"1695年11月，宗比遇害。"}],"w:耶稣堡被围":[{"b":"联合国教科文组织《蒙巴萨耶稣堡申遗档案》","u":"https://whc.unesco.org/uploads/nominations/1295rev.pdf#page=213","n":"1696年3月，耶稣堡被围。"}],"w:普韦布洛人再度起兵":[{"b":"美国国家公园管理局，新墨西哥史迹档案","u":"https://www.nps.gov/elca/learn/historyculture/upload/National-Register-of-Historic-Places-Multiple-Properties-508.pdf#page=29","n":"1696年6月，普韦布洛人再度起兵。"},{"b":"美国国家公园管理局，内陆皇家道路考古报告","u":"https://www.nps.gov/elca/learn/historyculture/upload/ELCA-Archival-Study-12-2020.pdf#page=13","n":"1696年6月，普韦布洛人再度起兵。"}],"w:英军收回约克堡":[{"b":"加拿大公园局《约克工厂国家历史遗址》","u":"https://parks.canada.ca/lhn-nhs/mb/yorkfactory/culture/histoire-history","n":"1696年，英军收回约克堡。"}],"w:荷船抵达罗特尼斯岛":[{"b":"西澳大利亚博物馆，荷兰东印度公司航行录","u":"https://collections.museum.wa.gov.au/themes/hanekamp/timelines/voc-encounters.html","n":"1696年12月，荷船抵达罗特尼斯岛。"}],"w:弗拉明探查天鹅河":[{"b":"弗里曼特尔市，弗拉明航行记","u":"https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Additional-information-Ordinary-Meeting-of-Council-27-April-2022.pdf#page=45","n":"1697年1月，弗拉明探查天鹅河。"}],"w:哈托赫岛更换锡盘":[{"b":"西澳大利亚博物馆，弗拉明的锡盘","u":"https://museum.wa.gov.au/research/collections/maritime-archaeology/maritime-archaeology/de-vlamingh-plate/index.html","n":"1697年2月，哈托赫岛更换锡盘。"}],"w:伊察玛雅都城陷落":[{"b":"英文维基百科《Spanish conquest of Petén》","u":"https://en.wikipedia.org/wiki/Spanish_conquest_of_Petén","n":"1697年3月，伊察玛雅都城陷落。"}],"w:哈得孙湾海战":[{"b":"加拿大公园局《约克工厂国家历史遗址》","u":"https://parks.canada.ca/lhn-nhs/mb/yorkfactory/culture/histoire-history","n":"1697年9月，哈得孙湾海战。"},{"b":"英文维基百科《Battle of Hudson's Bay》","u":"https://en.wikipedia.org/wiki/Battle_of_Hudson's_Bay","n":"1697年9月，哈得孙湾海战。"}],"w:苏格兰人在达连登陆":[{"b":"英文维基百科《Darien scheme》","u":"https://en.wikipedia.org/wiki/Darien_scheme","n":"1698年11月，苏格兰人在达连登陆。"}],"w:蒙巴萨易手":[{"b":"联合国教科文组织《蒙巴萨耶稣堡申遗档案》","u":"https://whc.unesco.org/uploads/nominations/1295rev.pdf#page=213","n":"1698年12月，蒙巴萨易手。"}],"w:法国人在比洛克西筑堡":[{"b":"美国国家公园管理局《欧洲人初至路易斯安那》","u":"https://www.nps.gov/jela/learn/historyculture/early-europeans-in-louisiana.htm","n":"1699年，法国人在比洛克西筑堡。"}],"w:丹皮尔驶入鲨鱼湾":[{"b":"西澳大利亚博物馆《罗巴克号》","u":"https://museum.wa.gov.au/research/research-areas/maritime-archaeology/treasures-from-the-deep/dampier/roebuck/index.html","n":"1699年8月，丹皮尔驶入鲨鱼湾。"}],"w:丹皮尔驶过新不列颠海峡":[{"b":"西澳大利亚博物馆《罗巴克号》","u":"https://museum.wa.gov.au/research/research-areas/maritime-archaeology/treasures-from-the-deep/dampier/roebuck/index.html","n":"1700年，丹皮尔驶过新不列颠海峡。"}],"w:罗巴克号沉没":[{"b":"西澳大利亚博物馆，丹皮尔考察记","u":"https://museum.wa.gov.au/research/research-areas/maritime-archaeology/treasures-from-the-deep/dampier/index/index.html","n":"1701年2月，罗巴克号沉没。"}],"w:阿散蒂击败登基拉":[{"b":"约翰·伊利夫《非洲人》","u":"https://my.aui.ma/ICS/icsfs/ILLIFE.Africans_The_History_of_a_Continent_African.pdf?target=336f6a34-9534-40d9-b67a-338ccc57746a#page=165","n":"1701年，阿散蒂击败登基拉。"},{"b":"英文维基百科《Battle of Feyiase》","u":"https://en.wikipedia.org/wiki/Battle_of_Feyiase","n":"1701年，阿散蒂击败登基拉。"}],"w:底特律筑堡":[{"b":"英文维基百科《Fort Pontchartrain du Détroit》","u":"https://en.wikipedia.org/wiki/Fort_Pontchartrain_du_Détroit","n":"1701年7月，底特律筑堡。"}],"w:蒙特利尔大和约":[{"b":"加拿大历史博物馆《蒙特利尔大和约》","u":"https://www.historymuseum.ca/digital-on-demand/history-hall-article-the-great-peace-of-montreal-treaty","n":"1701年8月，蒙特利尔大和约。"}],"w:宾夕法尼亚颁行特权宪章":[{"b":"美国国会图书馆《宾夕法尼亚特权宪章》","u":"https://tile.loc.gov/storage-services/public/gdcmassbookdig/pennsframeofgove00penn/pennsframeofgove00penn.pdf#page=14","n":"1701年10月，宾夕法尼亚颁行特权宪章。"}],"w:英军围攻圣奥古斯丁":[{"b":"英文维基百科《Siege of St. Augustine (1702)》","u":"https://en.wikipedia.org/wiki/Siege_of_St._Augustine_(1702)","n":"1702年，英军围攻圣奥古斯丁。"}],"w:迪尔菲尔德遇袭":[{"b":"英文维基百科《Raid on Deerfield》","u":"https://en.wikipedia.org/wiki/Raid_on_Deerfield","n":"1704年，迪尔菲尔德遇袭。"}],"w:西班牙军攻占萨克拉门托":[{"b":"联合国教科文组织《萨克拉门托殖民地历史街区》","u":"https://whc.unesco.org/document/154171#page=2","n":"1705年，西班牙军攻占萨克拉门托。"}],"w:侯赛因在突尼斯掌权":[{"b":"英文维基百科《Al-Husayn I ibn Ali》","u":"https://en.wikipedia.org/wiki/Al-Husayn_I_ibn_Ali","n":"1705年7月，侯赛因在突尼斯掌权。"}],"w:阿尔伯克基建镇":[{"b":"英文维基百科《Albuquerque, New Mexico》","u":"https://en.wikipedia.org/wiki/Albuquerque,_New_Mexico","n":"1706年，阿尔伯克基建镇。"}],"w:金帕维塔遇害":[{"b":"英文维基百科《Kimpa Vita》","u":"https://en.wikipedia.org/wiki/Kimpa_Vita","n":"1706年7月，金帕维塔遇害。"}],"w:伊亚苏一世遇害":[{"b":"英文维基百科《Iyasu I》","u":"https://en.wikipedia.org/wiki/Iyasu_I","n":"1706年10月，伊亚苏一世遇害。"}],"w:阿尔及尔军攻取奥兰":[{"b":"英文维基百科《Spanish conquest of Oran (1732)》","u":"https://en.wikipedia.org/wiki/Spanish_conquest_of_Oran_(1732)","n":"1708年，阿尔及尔军攻取奥兰。"}],"w:刚果国王重入旧都":[{"b":"约翰·桑顿《刚果的圣安东尼》第九章","u":"https://www.cambridge.org/core/books/abs/kongolese-saint-anthony/war-for-peace/783017F4CBC46E7393CC2C876139F8BC","n":"1709年2月，刚果国王重入旧都。"}],"w:荷兰人撤离毛里求斯":[{"b":"毛里求斯国家档案馆《毛里求斯简史》","u":"https://nationalarchives.govmu.org/nationalarchives/?page_id=1390","n":"1710年，荷兰人撤离毛里求斯。"}],"w:英军攻取罗亚尔港":[{"b":"英文维基百科《Siege of Port Royal (1710)》","u":"https://en.wikipedia.org/wiki/Siege_of_Port_Royal_(1710)","n":"1710年10月，英军攻取罗亚尔港。"}],"w:卡拉曼利家族掌权":[{"b":"英文维基百科《Karamanli dynasty》","u":"https://en.wikipedia.org/wiki/Karamanli_dynasty","n":"1711年，卡拉曼利家族掌权。"}],"w:法舰攻入里约热内卢":[{"b":"英文维基百科《Battle of Rio de Janeiro》","u":"https://en.wikipedia.org/wiki/Battle_of_Rio_de_Janeiro","n":"1711年9月，法舰攻入里约热内卢。"}],"w:阿卡迪亚割让英国":[{"b":"《英法乌得勒支和约》第十至十三条","u":"https://en.wikisource.org/wiki/Peace_and_Friendship_Treaty_of_Utrecht_between_France_and_Great_Britain","n":"1713年4月，阿卡迪亚割让英国。"}],"w:天花传入开普":[{"b":"英文维基百科《History of Cape Town》","u":"https://en.wikipedia.org/wiki/History_of_Cape_Town","n":"1713年，天花传入开普。"}],"w:法国人移至路易堡":[{"b":"加拿大公园局《路易堡要塞的历史》","u":"https://parks.canada.ca/lhn-nhs/ns/louisbourg/decouvrir-discover/histoire-history","n":"1713年，法国人移至路易堡。"}],"w:英方接收约克堡":[{"b":"马尼托巴省档案馆，1714年詹姆斯·奈特日记","u":"https://www.gov.mb.ca/chc/archives/hbca/spotlight/knights_tale.html","n":"1714年9月，英方接收约克堡。"}],"w:亚马西人起兵":[{"b":"英文维基百科《Yamasee War》","u":"https://en.wikipedia.org/wiki/Yamasee_War","n":"1715年4月，亚马西人起兵。"}],"w:法国接收毛里求斯":[{"b":"毛里求斯国家档案馆《毛里求斯简史》","u":"https://nationalarchives.govmu.org/nationalarchives/?page_id=1390","n":"1715年9月，法国接收毛里求斯。"}],"w:葡萄牙人重建萨克拉门托":[{"b":"巴西外交部，拉普拉塔河流域外交史料","u":"https://funag.gov.br/biblioteca-nova/pdf/mostraPdf/1/196/relacoes_internacionais_do_brasil%3A_antologia_comentada_de_artigos_da_revista_do_ihgb_1841-2004#page=127","n":"1716年11月，葡萄牙人重建萨克拉门托。"}],"w:圣安东尼奥设站":[{"b":"英文维基百科《San Antonio》","u":"https://en.wikipedia.org/wiki/San_Antonio","n":"1718年5月，圣安东尼奥设站。"}],"w:新奥尔良开埠":[{"b":"美国国家公园管理局《欧洲人初至路易斯安那》","u":"https://www.nps.gov/jela/learn/historyculture/early-europeans-in-louisiana.htm","n":"1718年，新奥尔良开埠。"}],"w:黑胡子战死":[{"b":"《北卡罗来纳百科全书》海盗条","u":"https://www.ncpedia.org/pirates","n":"1718年11月，黑胡子战死。"}],"w:路易堡兴筑城垣":[{"b":"加拿大公园局《路易堡要塞的历史》","u":"https://parks.canada.ca/lhn-nhs/ns/louisbourg/decouvrir-discover/histoire-history","n":"1719年，路易堡兴筑城垣。"}],"w:里卡镇矿工起事":[{"b":"欧鲁普雷图市文化遗产资料，1720年里卡镇事件","u":"https://www.ouropreto.mg.gov.br/turismo/arquivos/dossies/Dossi%C3%AA%20de%20Tombamento_Conjunto%20Ferrovi%C3%A1rio%20de%20Miguel%20Burnier_atualizado%202023.pdf#page=14","n":"1720年，里卡镇矿工起事。"}],"w:塞古势力兴起":[{"b":"英文维基百科《Bamana Empire》","u":"https://en.wikipedia.org/wiki/Bamana_Empire","n":"1720年，塞古势力兴起。"}],"w:几内亚湾的海盗船队":[{"b":"英文维基百科《Bartholomew Roberts》","u":"https://en.wikipedia.org/wiki/Bartholomew_Roberts","n":"1721年，几内亚湾的海盗船队。"}],"w:荷兰船队寻访南方大陆":[{"b":"英文维基百科《Jacob Roggeveen》","u":"https://en.wikipedia.org/wiki/Jacob_Roggeveen","n":"1721年8月，荷兰船队寻访南方大陆。"}],"w:法国移民抵达法兰西岛":[{"b":"毛里求斯国家公园和保护局《移民到来与岛屿开发》","u":"https://npcs.govmu.org/Documents/Useful%20Documents/RAYS%20OF%20HOPE.pdf#page=8","n":"1721年，法国移民抵达法兰西岛。"}],"w:洛佩斯角海战":[{"b":"英文维基百科《Battle of Cape Lopez》","u":"https://en.wikipedia.org/wiki/Battle_of_Cape_Lopez","n":"1722年2月，洛佩斯角海战。"}],"w:荷兰船队抵达拉帕努伊":[{"b":"英文维基百科《Jacob Roggeveen》","u":"https://en.wikipedia.org/wiki/Jacob_Roggeveen","n":"1722年4月，荷兰船队抵达拉帕努伊。"}],"w:荷船在塔卡波托触礁":[{"b":"澳大利亚国立大学出版社，荷兰船队横渡太平洋的记述","u":"https://press.anu.edu.au/downloads/press/n4467/pdf/book.pdf#page=42","n":"1722年5月，荷船在塔卡波托触礁。"}],"w:罗赫芬船队抵达萨摩亚":[{"b":"英文维基百科《Jacob Roggeveen》","u":"https://en.wikipedia.org/wiki/Jacob_Roggeveen","n":"1722年6月，罗赫芬船队抵达萨摩亚。"}],"b:blenheim22":[{"b":"英国国家陆军博物馆《布伦海姆之战》","u":"https://www.nam.ac.uk/explore/battle-blenheim","n":"1704年8月，布伦海姆之战。"}],"b:zmd":[{"b":"《国朝柔远记》卷三","u":"https://www.shidianguji.com/zh/book/CADAL02017715/chapter/1l39821og0co4","n":"1696年6月，昭莫多之战。"},{"b":"《清圣祖实录》卷一百九十，昭莫多碑文","u":"https://ctext.org/wiki.pl?chapter=604084&if=gb","n":"1696年6月，昭莫多之战。"},{"b":"台北故宫博物院《铜版纪功》大事年表","u":"https://theme.npm.edu.tw/etching/year.html","n":"1696年6月，昭莫多之战。"},{"b":"《清史稿》卷七《圣祖本纪》","u":"https://zh.wikisource.org/wiki/清史稿/卷7","n":"1696年6月，昭莫多之战。"}]});

;
;Object.assign(SRC,{"b:gule":[{"p":1,"b":"China Jilin Net, Yehe","u":"https://culture.cnjiwang.com/ccws/201905/2885113.html","n":"古勒山之战"},{"p":1,"b":"Wikipedia — Gure Mountain","u":"https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%8B%92%E5%B1%B1%E4%B9%8B%E6%88%98","q":"","n":"九部来攻"},{"p":2,"b":"Wikipedia — Gure Mountain","u":"https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%8B%92%E5%B1%B1%E4%B9%8B%E6%88%98","q":"","n":"依山设伏"},{"p":3,"b":"Wikipedia — Gure Mountain","u":"https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%8B%92%E5%B1%B1%E4%B9%8B%E6%88%98","q":"","n":"百骑诱敌"},{"p":4,"b":"Wikipedia — Gure Mountain","u":"https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%8B%92%E5%B1%B1%E4%B9%8B%E6%88%98","q":"","n":"背水仰攻"},{"p":5,"b":"Wikipedia — Gure Mountain","u":"https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%8B%92%E5%B1%B1%E4%B9%8B%E6%88%98","q":"","n":"布寨落马"},{"p":6,"b":"Wikipedia — Gure Mountain","u":"https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%8B%92%E5%B1%B1%E4%B9%8B%E6%88%98","q":"","n":"九部溃退"}],"b:liaoluo":[{"p":1,"b":"Wikipedia — Liaoluo Bay","u":"https://en.wikipedia.org/wiki/Battle_of_Liaoluo_Bay","q":"","n":"金门泊舰"},{"p":2,"b":"Wikipedia — Liaoluo Bay","u":"https://en.wikipedia.org/wiki/Battle_of_Liaoluo_Bay","q":"","n":"大船作火舟"},{"p":3,"b":"Wikipedia — Liaoluo Bay","u":"https://en.wikipedia.org/wiki/Battle_of_Liaoluo_Bay","q":"","n":"顺风压近"},{"p":4,"b":"Wikipedia — Liaoluo Bay","u":"https://en.wikipedia.org/wiki/Battle_of_Liaoluo_Bay","q":"","n":"钩住敌舰"},{"p":5,"b":"Wikipedia — Liaoluo Bay","u":"https://en.wikipedia.org/wiki/Battle_of_Liaoluo_Bay","q":"","n":"围攻孤舰"},{"p":6,"b":"Wikipedia — Liaoluo Bay","u":"https://en.wikipedia.org/wiki/Battle_of_Liaoluo_Bay","q":"","n":"抢风出湾"}],"w:料罗湾海战":[{"p":1,"b":"Wikipedia — Liaoluo Bay","u":"https://en.wikipedia.org/wiki/Battle_of_Liaoluo_Bay","q":"","n":"金门泊舰"}],"b:beijing":[{"p":1,"b":"Wikipedia — Beijing in 1644","u":"https://zh.wikipedia.org/wiki/%E5%8C%97%E4%BA%AC%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"兵临西城"},{"p":2,"b":"Wikipedia — Beijing in 1644","u":"https://zh.wikipedia.org/wiki/%E5%8C%97%E4%BA%AC%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"炮打阜成门"},{"p":3,"b":"Wikipedia — Beijing in 1644","u":"https://zh.wikipedia.org/wiki/%E5%8C%97%E4%BA%AC%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"外城失守"},{"p":4,"b":"Wikipedia — Beijing in 1644","u":"https://zh.wikipedia.org/wiki/%E5%8C%97%E4%BA%AC%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"宫中议守"},{"p":5,"b":"Wikipedia — Beijing in 1644","u":"https://zh.wikipedia.org/wiki/%E5%8C%97%E4%BA%AC%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"内城门开"},{"p":6,"b":"Wikipedia — Beijing in 1644","u":"https://zh.wikipedia.org/wiki/%E5%8C%97%E4%BA%AC%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"煤山天明"}],"b:tongguan45":[{"p":1,"b":"Gu Cheng, Nanming shi, ch. 4","u":"https://szzy.7lue.cn/read/95097aa97c11b8afe16b2ba505ec7584/a770e6c2d1512ee63aaada03113b26a4.md","n":"潼关之战"},{"p":1,"b":"Wikipedia — Tong Pass","u":"https://zh.wikipedia.org/wiki/%E6%BD%BC%E5%85%B3%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"河山夹道"},{"p":2,"b":"Wikipedia — Tong Pass","u":"https://zh.wikipedia.org/wiki/%E6%BD%BC%E5%85%B3%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"出关迎敌"},{"p":3,"b":"Wikipedia — Tong Pass","u":"https://zh.wikipedia.org/wiki/%E6%BD%BC%E5%85%B3%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"夜袭清营"},{"p":4,"b":"Wikipedia — Tong Pass","u":"https://zh.wikipedia.org/wiki/%E6%BD%BC%E5%85%B3%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"红衣炮至"},{"p":5,"b":"Wikipedia — Tong Pass","u":"https://zh.wikipedia.org/wiki/%E6%BD%BC%E5%85%B3%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"关前破垒"},{"p":6,"b":"Wikipedia — Tong Pass","u":"https://zh.wikipedia.org/wiki/%E6%BD%BC%E5%85%B3%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"西撤关中"}],"w:潼关之战":[{"p":1,"b":"Wikipedia — Tong Pass","u":"https://zh.wikipedia.org/wiki/%E6%BD%BC%E5%85%B3%E4%B9%8B%E6%88%98_(1644%E5%B9%B4)","q":"","n":"河山夹道"}],"b:xinhui":[{"p":1,"b":"Gu Cheng, Nanming shi, ch. 25","u":"https://www.99csw.com/book/11078/399356.htm","n":"新会之战"},{"p":1,"b":"Wikipedia — Siege of Xinhui","u":"https://zh.wikipedia.org/wiki/%E6%96%B0%E4%BC%9A%E4%B9%8B%E6%88%98","q":"","n":"东下广东"},{"p":2,"b":"Wikipedia — Siege of Xinhui","u":"https://zh.wikipedia.org/wiki/%E6%96%B0%E4%BC%9A%E4%B9%8B%E6%88%98","q":"","n":"合围城垣"},{"p":3,"b":"Wikipedia — Siege of Xinhui","u":"https://zh.wikipedia.org/wiki/%E6%96%B0%E4%BC%9A%E4%B9%8B%E6%88%98","q":"","n":"久攻不下"},{"p":4,"b":"Wikipedia — Siege of Xinhui","u":"https://zh.wikipedia.org/wiki/%E6%96%B0%E4%BC%9A%E4%B9%8B%E6%88%98","q":"","n":"城中粮绝"},{"p":5,"b":"Wikipedia — Siege of Xinhui","u":"https://zh.wikipedia.org/wiki/%E6%96%B0%E4%BC%9A%E4%B9%8B%E6%88%98","q":"","n":"援兵抵城"},{"p":6,"b":"Wikipedia — Siege of Xinhui","u":"https://zh.wikipedia.org/wiki/%E6%96%B0%E4%BC%9A%E4%B9%8B%E6%88%98","q":"","n":"撤向广西"}],"w:新会之战":[{"p":1,"b":"Wikipedia — Siege of Xinhui","u":"https://zh.wikipedia.org/wiki/%E6%96%B0%E4%BC%9A%E4%B9%8B%E6%88%98","q":"","n":"东下广东"}],"b:wlbt":[{"p":1,"b":"Qing shi, Tong Guogang","u":"https://www.shidianguji.com/book/QS1961GFYJY/chapter/1lwjqibbxblte","n":"乌兰布通之战"},{"p":1,"b":"Wikipedia — Ulan Butung","u":"https://zh.wikipedia.org/wiki/%E4%B9%8C%E5%85%B0%E5%B8%83%E9%80%9A%E4%B9%8B%E6%88%98","q":"","n":"隔河列阵"},{"p":2,"b":"Wikipedia — Ulan Butung","u":"https://zh.wikipedia.org/wiki/%E4%B9%8C%E5%85%B0%E5%B8%83%E9%80%9A%E4%B9%8B%E6%88%98","q":"","n":"驼背为垒"},{"p":3,"b":"Wikipedia — Ulan Butung","u":"https://zh.wikipedia.org/wiki/%E4%B9%8C%E5%85%B0%E5%B8%83%E9%80%9A%E4%B9%8B%E6%88%98","q":"","n":"两岸炮火"},{"p":4,"b":"Wikipedia — Ulan Butung","u":"https://zh.wikipedia.org/wiki/%E4%B9%8C%E5%85%B0%E5%B8%83%E9%80%9A%E4%B9%8B%E6%88%98","q":"","n":"绕湖突进"},{"p":5,"b":"Wikipedia — Ulan Butung","u":"https://zh.wikipedia.org/wiki/%E4%B9%8C%E5%85%B0%E5%B8%83%E9%80%9A%E4%B9%8B%E6%88%98","q":"","n":"驼阵动摇"},{"p":6,"b":"Wikipedia — Ulan Butung","u":"https://zh.wikipedia.org/wiki/%E4%B9%8C%E5%85%B0%E5%B8%83%E9%80%9A%E4%B9%8B%E6%88%98","q":"","n":"乘夜北去"}],"b:jinju":[{"p":1,"b":"Wikipedia — First siege of Jinju","u":"https://en.wikipedia.org/wiki/Siege_of_Jinju_(1592)","q":"","n":"南江为险"},{"p":2,"b":"Wikipedia — First siege of Jinju","u":"https://en.wikipedia.org/wiki/Siege_of_Jinju_(1592)","q":"","n":"城头齐发"},{"p":3,"b":"Wikipedia — First siege of Jinju","u":"https://en.wikipedia.org/wiki/Siege_of_Jinju_(1592)","q":"","n":"梯抵城下"},{"p":4,"b":"Wikipedia — First siege of Jinju","u":"https://en.wikipedia.org/wiki/Siege_of_Jinju_(1592)","q":"","n":"主将中弹"},{"p":5,"b":"Wikipedia — First siege of Jinju","u":"https://en.wikipedia.org/wiki/Siege_of_Jinju_(1592)","q":"","n":"城外号角"},{"p":6,"b":"Wikipedia — First siege of Jinju","u":"https://en.wikipedia.org/wiki/Siege_of_Jinju_(1592)","q":"","n":"撤围北退"}],"w:晋州守城战":[{"p":1,"b":"Wikipedia — First siege of Jinju","u":"https://en.wikipedia.org/wiki/Siege_of_Jinju_(1592)","q":"","n":"南江为险"}],"b:hormuz":[{"p":1,"b":"Wikipedia — Capture of Hormuz","u":"https://en.wikipedia.org/wiki/Capture_of_Ormuz_(1622)","q":"","n":"海峡锁钥"},{"p":2,"b":"Wikipedia — Capture of Hormuz","u":"https://en.wikipedia.org/wiki/Capture_of_Ormuz_(1622)","q":"","n":"英船运兵"},{"p":3,"b":"Wikipedia — Capture of Hormuz","u":"https://en.wikipedia.org/wiki/Capture_of_Ormuz_(1622)","q":"","n":"退入石堡"},{"p":4,"b":"Wikipedia — Capture of Hormuz","u":"https://en.wikipedia.org/wiki/Capture_of_Ormuz_(1622)","q":"","n":"封锁锚地"},{"p":5,"b":"Wikipedia — Capture of Hormuz","u":"https://en.wikipedia.org/wiki/Capture_of_Ormuz_(1622)","q":"","n":"围困两月"},{"p":6,"b":"Wikipedia — Capture of Hormuz","u":"https://en.wikipedia.org/wiki/Capture_of_Ormuz_(1622)","q":"","n":"交出要塞"}],"b:mborore":[{"p":1,"b":"Boletín del Centro Naval 844","u":"https://centronaval.org.ar/boletin/BCN844/844-GIANOLA-OTAMENDI-MBORORE.pdf#page=6","n":"姆博罗雷之战"},{"p":1,"b":"Wikipedia — Mbororé","u":"https://en.wikipedia.org/wiki/Battle_of_Mboror%C3%A9","q":"","n":"林间来舟"},{"p":2,"b":"Wikipedia — Mbororé","u":"https://en.wikipedia.org/wiki/Battle_of_Mboror%C3%A9","q":"","n":"下游集结"},{"p":3,"b":"Wikipedia — Mbororé","u":"https://en.wikipedia.org/wiki/Battle_of_Mboror%C3%A9","q":"","n":"河弯接战"},{"p":4,"b":"Wikipedia — Mbororé","u":"https://en.wikipedia.org/wiki/Battle_of_Mboror%C3%A9","q":"","n":"舟中开火"},{"p":5,"b":"Wikipedia — Mbororé","u":"https://en.wikipedia.org/wiki/Battle_of_Mboror%C3%A9","q":"","n":"弃舟上岸"},{"p":6,"b":"Wikipedia — Mbororé","u":"https://en.wikipedia.org/wiki/Battle_of_Mboror%C3%A9","q":"","n":"退路尽失"}],"b:kombi":[{"p":1,"b":"Wikipedia — Kombi","u":"https://en.wikipedia.org/wiki/Battle_of_Kombi","q":"","n":"营地北望"},{"p":2,"b":"Wikipedia — Kombi","u":"https://en.wikipedia.org/wiki/Battle_of_Kombi","q":"","n":"女王进兵"},{"p":3,"b":"Wikipedia — Kombi","u":"https://en.wikipedia.org/wiki/Battle_of_Kombi","q":"","n":"盟军会合"},{"p":4,"b":"Wikipedia — Kombi","u":"https://en.wikipedia.org/wiki/Battle_of_Kombi","q":"","n":"突入营地"},{"p":5,"b":"Wikipedia — Kombi","u":"https://en.wikipedia.org/wiki/Battle_of_Kombi","q":"","n":"主将战死"},{"p":6,"b":"Wikipedia — Kombi","u":"https://en.wikipedia.org/wiki/Battle_of_Kombi","q":"","n":"诸部离散"}],"b:dunes":[{"p":1,"b":"Wikipedia — Battle of the Dunes","u":"https://en.wikipedia.org/wiki/Battle_of_the_Dunes_(1658)","q":"","n":"解围军至"},{"p":2,"b":"Wikipedia — Battle of the Dunes","u":"https://en.wikipedia.org/wiki/Battle_of_the_Dunes_(1658)","q":"","n":"背城列阵"},{"p":3,"b":"Wikipedia — Battle of the Dunes","u":"https://en.wikipedia.org/wiki/Battle_of_the_Dunes_(1658)","q":"","n":"仰攻高丘"},{"p":4,"b":"Wikipedia — Battle of the Dunes","u":"https://en.wikipedia.org/wiki/Battle_of_the_Dunes_(1658)","q":"","n":"退潮开路"},{"p":5,"b":"Wikipedia — Battle of the Dunes","u":"https://en.wikipedia.org/wiki/Battle_of_the_Dunes_(1658)","q":"","n":"孔代反击"},{"p":6,"b":"Wikipedia — Battle of the Dunes","u":"https://en.wikipedia.org/wiki/Battle_of_the_Dunes_(1658)","q":"","n":"沙丘易手"}],"b:saraighat":[{"p":1,"b":"Wikipedia — Saraighat","u":"https://en.wikipedia.org/wiki/Battle_of_Saraighat","q":"","n":"江峡设防"},{"p":2,"b":"Wikipedia — Saraighat","u":"https://en.wikipedia.org/wiki/Battle_of_Saraighat","q":"","n":"大船溯江"},{"p":3,"b":"Wikipedia — Saraighat","u":"https://en.wikipedia.org/wiki/Battle_of_Saraighat","q":"","n":"小舟后退"},{"p":4,"b":"Wikipedia — Saraighat","u":"https://en.wikipedia.org/wiki/Battle_of_Saraighat","q":"","n":"病中登舟"},{"p":5,"b":"Wikipedia — Saraighat","u":"https://en.wikipedia.org/wiki/Battle_of_Saraighat","q":"","n":"两面夹击"},{"p":6,"b":"Wikipedia — Saraighat","u":"https://en.wikipedia.org/wiki/Battle_of_Saraighat","q":"","n":"顺流败走"}],"b:quebec":[{"p":1,"b":"Répertoire du patrimoine culturel du Québec","u":"https://www.patrimoine-culturel.gouv.qc.ca/detail.do?id=24570&methode=consulter&type=pge","n":"魁北克守城战"},{"p":1,"b":"Wikipedia — Siege of Québec","u":"https://en.wikipedia.org/wiki/Battle_of_Quebec_(1690)","q":"","n":"舰队抵城"},{"p":2,"b":"Wikipedia — Siege of Québec","u":"https://en.wikipedia.org/wiki/Battle_of_Quebec_(1690)","q":"","n":"炮口答复"},{"p":3,"b":"Wikipedia — Siege of Québec","u":"https://en.wikipedia.org/wiki/Battle_of_Quebec_(1690)","q":"","n":"东岸登陆"},{"p":4,"b":"Wikipedia — Siege of Québec","u":"https://en.wikipedia.org/wiki/Battle_of_Quebec_(1690)","q":"","n":"河面炮战"},{"p":5,"b":"Wikipedia — Siege of Québec","u":"https://en.wikipedia.org/wiki/Battle_of_Quebec_(1690)","q":"","n":"隔河难进"},{"p":6,"b":"Wikipedia — Siege of Québec","u":"https://en.wikipedia.org/wiki/Battle_of_Quebec_(1690)","q":"","n":"弃炮登船"}],"b:poltava":[{"p":1,"b":"Artillery Museum, Military Engineers","u":"https://museum-artillery.ru/en/main-exposition/the-history-of-the-engineers-up-to-1917.html","n":"波尔塔瓦之战"},{"p":1,"b":"Wikipedia — Poltava","u":"https://en.wikipedia.org/wiki/Battle_of_Poltava","q":"","n":"林隙筑垒"},{"p":2,"b":"Wikipedia — Poltava","u":"https://en.wikipedia.org/wiki/Battle_of_Poltava","q":"","n":"黎明突击"},{"p":3,"b":"Wikipedia — Poltava","u":"https://en.wikipedia.org/wiki/Battle_of_Poltava","q":"","n":"堡前分兵"},{"p":4,"b":"Wikipedia — Poltava","u":"https://en.wikipedia.org/wiki/Battle_of_Poltava","q":"","n":"俄军出营"},{"p":5,"b":"Wikipedia — Poltava","u":"https://en.wikipedia.org/wiki/Battle_of_Poltava","q":"","n":"右翼独进"},{"p":6,"b":"Wikipedia — Poltava","u":"https://en.wikipedia.org/wiki/Battle_of_Poltava","q":"","n":"骑兵卷后"}]});

