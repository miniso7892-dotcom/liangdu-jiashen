/* 固定货物采用场景坐标。只在布景时建网格，保留原画纹理和原有碰撞范围。 */
window.SHI_SOLIDS=(()=>{
 const match=/^(桶垛|立桶|木桶|水桶|药桶|鲱桶|系桩|缆桩|香料袋|货包|石垛|石堆|草包堆|柴垛|柴捆|米袋|豆袋|铁弹筐|弹堆|酒坛|陶瓮|碗摞|丝箱|瓷箱|红箱|绞盘|筐_核桃|筐_红枣|筐_荸荠|筐_空|火罐筐|药箱|茶炉|酒壶|瓷瓶|食盒|炭篓)$/;
 const {sin,cos,min,max,abs,hypot,PI}=Math,T=2*PI;
 const town=new URLSearchParams(location.search).get('s');
 return (S,n,x,y,z,o,width,height)=>{
  if(!match.test(n)||o.crop||o.flat||o.hang||o.sway||o.cls&&o.cls!=='o'||S.rig&&S.rig!=='cargo')return false;
  const dock=/^(rotterdam|amsterdam)$/.test(town),jp=town==='nagasaki',west=town==='vienna',market=town==='zhengyang';
  const seed=abs(sin(x*19.17+z*8.34)*2131.65)%1,layout=Math.floor(seed*5),W=width,H=height;
  const lean=(seed-.5)*(n==='绞盘'||S.rig?0:.42),turn=(o.ry??(dock?Math.PI:0))+lean,cosine=cos(turn),sine=sin(turn);
  const Y=y+(o.dip||0)+(town==='rotterdam'&&!o.dip&&!S.rig&&y<0&&y>-.1?-y:0)-.006;
  const P=(a,b,c)=>[x+a*cosine+c*sine,Y+b,z-a*sine+c*cosine];
  const tint=(o.dim??1)*(.955+.065*seed),base={hang:1,recv:o.recv??1,cast:o.cast!==false};
  const wood=dock?'船木':west?'木':S.IM['木板']?'木板':S.IM['舱板']?'舱板':n;
  // 材质用的是原图中部没有透明边缘的部分。木纹分段取样，阴面比朝上的一面暗。
  function box(img,a,b,c,w,h,d,uv,k=1,front=null){
    let l=a-w*.5,r=a+w*.5,f=c+d*.5,t=c-d*.5,u=b+h;
    const face=(p,q,s,v,m,face=0)=>S.quad(img,p,q,s,v,face&&front||uv,{...base,dim:tint*k*m});
    face(P(l,b,f),P(r,b,f),P(r,u,f),P(l,u,f),.95,1);
    face(P(r,b,t),P(l,b,t),P(l,u,t),P(r,u,t),.8);
    face(P(l,b,t),P(l,b,f),P(l,u,f),P(l,u,t),.81);
    face(P(r,b,f),P(r,b,t),P(r,u,t),P(r,u,f),.87);
    face(P(l,u,f),P(r,u,f),P(r,u,t),P(l,u,t),1.04);
    if(S.rig||b>.1)face(P(l,b,t),P(r,b,t),P(r,b,f),P(l,b,f),.65);
  }
  // 用一组截面生成有底、有盖的曲面。axis=1 的桶横卧，轴沿进深方向。
  function spin(img,a,b,c,h,r,profile,uv,axis=0,shade=1,steps=14,ratio=1){
    const pp=[],nn=[],u=[],ff=[],cc=[],last=profile.length-1;
    for(let j=0;j<=last;j++){
      const [v,R,t]=profile[j],lo=profile[max(0,j-1)],hi=profile[min(last,j+1)];
      const dr=(hi[1]-lo[1])*r,dv=(hi[0]-lo[0])*h,len=hypot(dr,dv)||1;
      for(let i=0;i<=steps;i++){
        const w=i*T/steps,dx=sin(w),dz=cos(w),X=dx*r*R,Z=dz*r*R*ratio,B=v*h;
        pp.push(axis===1?P(a+X,b+Z,c+B):axis===2?P(a+B,b+Z,c+X):P(a+X,b+B,c+Z));
        let A=dx*dv/len,C=dz*dv/len,BY=-dr/len;
        if(axis===1)[BY,C]=[C,BY];else if(axis===2)[A,BY,C]=[BY,C,A];
        nn.push([A*cosine+C*sine,BY,-A*sine+C*cosine]);
        const f=uv[0]+(uv[2]-uv[0])*(.5+.5*dx*min(1,R)),g=uv[1]+(uv[3]-uv[1])*(t??v);
        u.push([f,g]);const k=tint*shade*(.87+.108*max(-1,min(1,-.47*A+.8*BY+.33*C))+.065*v);
        cc.push([k,k,k]);
        if(i&&j){let v=pp.length-1,q=v-1-steps;ff.push(q-1,q,v-1,v-1,q,v);}
      }
    }
    S.mesh(img,pp,u,nn,ff,cc,base);
  }
  const round=[[0,0],[0,.88],[.09,.92],[.47,1],[.89,.94],[.99,.87],[1,0,.99]];
  const tube=[[0,0],[0,1],[1,1],[1,0,.99]],bulb=[[0,0],[.1,.6],[.31,.929],[.5,1],[.73,.89],[.92,.54],[1,0]];
  const hoop=(img,a,b,c,h,r,uv,axis,k,steps=12)=>spin(img,a,b,c,h,r,tube,uv,axis,k,steps);
  const sphere=(img,a,b,c,r,uv,dim=1,seg=9)=>spin(img,a,b-r,c,r*2,r,bulb,uv,0,dim,seg);
  // 端面单独展开原画，避免桶底和货包切面沿着轴线拉成条纹。
  function cap(img,a,b,c,r,uv,axis=1,k=1,N=16){
    S.grid(img,(u,v)=>{
      const h=r*v*sin(T*u),w=r*v*cos(T*u);
      return axis?P(a+h,b+w,c):P(a+h,b,c+w);
    },N,3,(u,v)=>[uv[0]+uv[2]*v*sin(T*u),uv[1]+uv[3]*v*cos(T*u)],{...base,dim:k*tint});
  }
  const stamp=()=>{if(S.ink&&!S.rig&&y>-.6&&!o.dip)S.contact(x,z,W*.53,min(.5*W,.39*H),turn,0,Y-.018)};
  if(n==='桶垛'||n==='立桶'||n==='木桶'||n==='水桶'||n==='药桶'||n==='鲱桶'){
    const stack=n==='桶垛',powder=n==='药桶',water=n==='水桶',fish=n==='鲱桶';
    const tex=stack?'立桶':n;
    let uv=dock?[.067,.05,.465,.89]:west?[.07,.114,.35,.75]:jp?[.29,.092,.719,.847]:powder?[.366,.13,.707,.796]:water?[.2,.226,.4,.62]:[.32,.18,.66,.7];
    if(fish)uv=[.15,.067,.836,.59];
    const rim=west?[.112,.17,.31,.19]:powder?[.35,.239,.706,.271]:dock&&!fish?[.085,.245,.438,.29]:[uv[0],uv[1],uv[2],uv[1]+.05];
    const barrel=(a,b,c,h,r,axis=0)=>{
      const k=.96+.05*sin(a*49+b*12),end=axis?[.105,.886,.453,.944]:[uv[0],uv[3]-.065,uv[2],uv[3]];
      spin(tex,a,b,c,h,r,round,uv,axis,k);
      for(const i of [0.13,.815])hoop(tex,a,b+(axis?0:i*h),c+(axis?i*h:0),.055*h,.982*r,rim,axis,.79);
      hoop(tex,a,b+(axis?0:.989*h),c+(axis?.989*h:0),.019*h,.87*r,end,axis,.91);
      if(axis){
        for(const edge of [-.004,h*1.011]){
          cap('桶垛',a,b,c+edge,r*.884,[.5,.744,.156,.185],1,.988);
        }
      }else{
        const lid=dock?(fish?[.5,.758,.295,.144]:[.27,.923,.147,.029]):west?[.225,.897,.123,.038]:[.5,.652,.13,.044];
        if(!water&&(!dock||fish))cap(tex,a,b+h*(fish?1.077:1.011),c,r*(fish?.78:.84),lid,0,.92);
      }
      if(!axis&&!water&&!powder&&!jp&&!fish&&dock){
        for(let i=-2;i<=2;i++){let l=r*Math.sqrt(.7-(i*.31)**2);box(wood,a,h+b+.008,c+i*.31*r,l*2,.008,.302*r,[.1,.485,.91,.53],1.17)}
      }
      if(water&&S.IM['木板']){
        S.grid('木板',(u,v)=>{const A=PI*u,B=T*v;return P(a+(r*.86+r*.075*cos(B))*cos(A),b+h*.92+(r*1.03+r*.075*cos(B))*sin(A),c+r*.075*sin(B))},10,5,(u,v)=>[.17+.6*u,.32+.08*v],{...base,dim:.77});
      }
      if(fish)spin(tex,a,b+h,c,.095*h,r*.84,[[0,1],[.83,.78],[1,0]], [.169,.65,.833,.84],0,1.06,14);
    };
    if(stack){
      const r=min(W*.233,H*.248),l=r*2.58;
      for(const j of [-1,1])barrel(j*r*1.02,r,-l/2+.046*j,l,r,1);
      if(layout!==3)barrel(0,r*2.73,-l/2+.036,l,r,1);
      for(const j of [-1,1])box(wood,j*r*1.91,.002,0,r*.58,r*.48,l*.77,[.16,.2,.54,.5],.77);
    }else if((west||n==='立桶'||water&&!market)&&W>=.8*H){
      const r=min(W*.266,H*.31),h=water?min(H*.73,r*2.43):min(H,r*2.91);
      barrel(-r*.92,0,.14*r,h,r);
      if(layout!==1)barrel(r*1.06,0,-r*.35,h*(.72+.2*seed),r*.81);
    }else barrel(0,0,0,H*(water?.77:.97),min(W*.45,H*.425));
  }else if(n==='系桩'||n==='缆桩'){
    const r=min(W*.307,H*.224),uv=jp?[.37,.18,.56,.89]:[.233,.11,.54,.895];
    hoop(n,0,0,0,H,r,uv,0,1);
    for(let i=0;i<3;i++)hoop(n,0,H*(.58+i*.054),0,H*.05,r*1.165,jp?[.22,.59,.77,.636]:[.205,.588,.64,.627],0,1.08);
    if(dock){
      for(let i=0;i<2;i++)S.grid('细绳',(a,b)=>P(r*(.96+.66*sin(a*T)+.098*cos(b*T)),H*(.448+.151*cos(a*T)),r*(.83+.097*sin(b*T)+.14*i)),14,5,(a,b)=>[.27+.44*b,a],{...base,dim:.91});
    }
  }else if(n==='石垛'||n==='石堆'){
    const stone=dock?'方石':n,cols=2+(layout%2),rows=2+(layout>1?1:0),w=W/(cols+.17),h=min(H/rows,w*.91),d=min(.72*W,w*1.56);
    for(let j=0;j<rows;j++){
      let count=max(1,cols-(j>0?1:0)-(j===2?1:0));
      for(let i=0;i<count;i++){
        let offs=sin(i*4.6+j*12.37+seed*8),bw=w*(.962+.035*offs),bd=d*(.95-.053*j+.08*offs);
        box(stone,(i-(count-1)/2)*w+w*.064*offs,h*j,.087*d*offs,bw,h*.997,bd,dock?[.021,.49,.37,.74]:[.439,.116,.65,.289],.87+.11*offs);
      }
    }
  }else if(n==='绞盘'){
    const uv=[.06,.248,.91,.41],k=W/1.75;
    for(let j of [-1,1]){
      box(wood,j*.506*k,0,0,.153*k,.14*k,.842*k,uv,.92);
      box(wood,j*.506*k,.096*k,0,.135*k,.88*k,.15*k,uv,1.13);
      for(let z1 of [-1,1])S.pole(wood,P(j*.506*k,.1*k,z1*.344*k),P(j*.506*k,.705*k,0),.105*k,{dim:.8,rep:1});
    }
    for(let j of [-1,1])box(wood,0,.04*k,j*.304*k,1.05*k,.08*k,.082*k,uv,.79);
    hoop(wood,-.67*k,.8*k,0,1.35*k,.093*k,uv,2,.65);
    for(let j of [-1,1])hoop(wood,j*.39*k-.036*k,.8*k,0,.072*k,.262*k,uv,2,1.12);
    for(let i=-6;i<=6;i++)hoop(n,(i-.5)*.054*k,.8*k,0,.053*k,.202*k,[.345,.546,.63,.679],2,1.17);
    box(wood,.689*k,.78*k,0,.061*k,.399*k,.068*k,uv,.84);
    hoop(wood,.69*k,1.158*k,0,.187*k,.037*k,uv,2,1.1);
  }else if(n==='草包堆'||n==='柴垛'||n==='柴捆'||n==='货包'){
    const sack=n==='货包',straw=n==='草包堆',tied=n==='柴捆',crate=straw||sack;
    const uv=sack?[.203,.624,.44,.865]:straw?[.22,.112,.325,.388]:tied?[.26,.336,.72,.6]:[.102,.392,.418,.544];
    const rope=sack?[.156,.624,.189,.855]:straw?[.19,.18,.208,.344]:tied?[.302,.316,.33,.596]:[.39,.387,.44,.561];
    if(crate){
      let cols=sack?2:3,rows=S.rig||layout!==3?2:1,r=min(W/(cols*2.05),H*.257),l=r*(sack?2.62:2.83);
      for(let j=0;j<rows;j++){
        const cnt=cols-(j&&(straw||layout===1)?1:0);
        for(let i=0;i<cnt;i++){
          let a=2.02*r*(i-(cnt-1)/2),b=r*(1+j*1.819),c=-l*.5+(S.rig?0:sin(i*3+j*7+seed*13)*r*.14);
          spin(n,a,b,c,l,r,[[0,0],[0,.72],[.082,.97],[.5,1],[.91,.96],[1,.78],[1,0]],uv,1,.99);
          const end=sack?[.236,.256,.165,.161]:[.145,.255,.1,.184];
          for(const e of [-.004,l+.004])cap(n,a,b,c+e,r*.767,end,1,1.025);
          for(const v of [.249,.724])hoop(n,a,b,c+l*v,l*.042,r*1.019,rope,1,.68);
          if(!sack)box(n,a,b-r*.035,c+l*.5,r*1.47,r*.063,l+.01,rope,.75);
        }
      }
    }else{
      const layers=tied?1:2,R=min(W*.215,H/(2*layers)),r=R*.36;
      for(let j=0;j<layers;j++){
        const len=W*(.961-.042*j);
        for(let i=0;i<7;i++){
          const a=T*i/6,B=R*(.997+j*1.93)+(i===6?0:R*.653*cos(a)),Z=i===6?0:R*.653*sin(a);
          hoop(n,-len*.5+.033*sin(i*1.71),B,Z,len,r,uv,2,.86+(i%3)*.114,7);
        }
        for(const a of [-1,1])hoop(n,a*len*.222-len*.035,R*(.997+j*1.93),0,len*.07,R*1.011,rope,2,1.08,10);
      }
    }
  }else if(n==='香料袋'||n==='米袋'||n==='豆袋'){
    const mix=n==='香料袋',r=mix?W*.165:W*.426,count=mix?3:1;
    for(let i=0;i<count;i++){
      const a=(i-(count-1)/2)*2.06*r,b=i===1?r*.29:-r*.27,h=H*(mix?.55+.061*((i+layout)%3):.92);
      const uv=mix?[.098,.118,.248,.415]:[.205,.09,.775,.516],edge=mix?[.084,.438,.252,.495]:[.183,.569,.774,.656];
      spin(n,a,0,b,h,r,[[0,0],[0,.94],[.1,1.04],[.5,.893],[.87,.875],[1,.982]],uv,0,1.03,14);
      hoop(n,a,h*.884,b,h*.124,r*1.01,edge,0,1.083);
      const matter=mix?[[.077,.564,.275,.627],[.442,.567,.557,.647],[.759,.538,.922,.638]][(i+layout)%3]:[.302,.692,.721,.816];
      spin(n,a,h,b,r*.32,r*.881,[[0,1],[.656,.61],[1,0]],matter,0,1.09,15);
      if(mix){
        for(let j=0;j<21;j++){
          const q=j*2.399,s=Math.sqrt((j+.8)/21);
          sphere(n,a+sin(q)*s*r*.782,h+r*(.33-.15*s*s),b+cos(q)*s*r*.782,r*(.107+.037*sin(j*3)),matter,.966+.14*cos(j),6);
        }
        if(i===1)S.pole('新木',P(a,h+.013,b),P(a+.161,h+.42,b-.152),.061,{dim:.871,rep:1});
      }
    }
  }else if(n==='铁弹筐'||n==='弹堆'||n==='火罐筐'||n.startsWith('筐_')||n==='炭篓'){
    const bare=n==='弹堆',fire=n==='火罐筐',iron=n==='铁弹筐',r=W*.449,h=bare?0:iron?.48*H:fire?.541*H:H*.751;
    if(!bare){
      const uv=iron?[.18,.09,.801,.362]:fire?[.25,.072,.754,.377]:[.276,.123,.727,.417];
      spin(n,0,0,0,h,r,[[0,0],[0,.745],[.092,.772],[.91,.988],[1,1],[1,.88],[.58,.766],[.58,0]],uv,0,1);
      hoop(n,0,h*.898,0,h*.104,r*1.016,[uv[0],uv[3]-.08,uv[2],uv[3]],0,.84);
      if(fire)S.grid(n,(u,v)=>P(r*(.93+.046*cos(v*T))*cos(u*PI),h+r*.963*sin(u*PI),r*.048*sin(v*T)),14,5,(u,v)=>[.24+.46*u,.18+.12*v],{...base,dim:.784});
    }
    if(bare||iron||fire){
      let rad=r*.259,uv=bare?[.452,.691,.551,.82]:iron?[.43,.565,.541,.673]:[.43,.512,.54,.589];
      for(let j=0;j<(fire?1:bare?3:2);j++){
        const count=j===0?7:j===1?4:1,len=j===0?r*.626:j===1?r*.345:0;
        for(let i=0;i<count;i++){let d=i*T/count+j*.49;sphere(n,len*cos(d),h+rad*((bare?1:.299)+1.58*j),len*sin(d),rad,uv,.97,7)}
      }
      sphere(n,0,h+rad*(bare?1:fire?.55:.42),0,rad*1.27,uv,.96,8);
    }else if(n!=='筐_空'){
      spin(n,0,h,0,H*.229,r*.934,[[0,.989],[.63,.775],[1,0]],[.257,.589,.719,.768],0,1.035);
    }
  }else if(n==='瓷箱'||n==='丝箱'||n==='药箱'||n==='红箱'||n==='食盒'){
    const closed=n==='红箱'||n==='食盒',china=n==='瓷箱';
    const uv=china?[.19,.092,.332,.312]:closed?[.218,.23,.36,.594]:n==='药箱'?[.331,.164,.49,.301]:[.391,.117,.66,.24];
    const h=closed?.94*H:.47*H,c=.313*W;
    box(n,0,0,0,.958*W,h,.626*W,uv,1,china?[.035,.055,.962,.384]:closed?[.07,.078,.927,.693]:uv);
    if(!closed){
      box(n,0,h*.975,-c+.027*W,.948*W,H*.469,.073*W,uv,.833);
      for(let i=0;i<4;i++)box(n,W*(i-1.5)*.263,.024*H,0,.028*W,h,.635*W,uv,.69);
      for(let i=0;i<6;i++){
        let a=(i%3-1)*W*.287,b=(i<3?.098:-.112)*W;
        if(china){
          const plate=[.226,.471,.356,.617];
          if(i===5)spin(n,a,h,b,.394*H,.114*W,[[0,0],[0,.58],[.294,1],[.63,.91],[.749,.37],[.941,.292],[1,.45],[1,0]],plate,0,1.23);
          else for(let j=0;j<3+i%3;j++)spin(n,a,h+j*H*.037,b,.068*H,W*.117,[[0,0],[0,.5],[.83,1],[1,1],[.65,0]],plate,0,1.144,10);
        }else sphere(n,a,h+.041*W,b,W*.137,n==='药箱'?[.341,.45,.468,.538]:[.267,.389,.386,.51],1.07,10);
      }
    }
  }else if(n==='酒坛'||n==='陶瓮'||n==='酒壶'||n==='瓷瓶'||n==='茶炉'||n==='碗摞'){
    const dual=n==='酒坛'&&W>H*1.16,jar=n==='陶瓮',count=jar?3:dual?2:1;
    for(let i=0;i<count;i++){
      const r=min(W/(count*2.121),H*.427),h=H*(1-i*.091),a=(i-(count-1)/2)*r*2.06;
      const uv=dual?[.089,.16,.412,.611]:jar?[.052,.269,.289,.512]:[.353,.191,.611,.67];
      if(n==='碗摞'){for(let j=0;j<3;j++)spin(n,a,h*j*.245,0,.396*h,r,[[0,0],[0,.4],[.895,1],[1,1],[.47,0]],uv,0,1.07);continue}
      spin(n,a,0,0,h,r,[[0,0],[0,.616],[.499,1],[.68,.962],[.791,.68],[.863,.369],[1,.38],[1,0]],uv,0,1.08);
      hoop(n,a,h*.862,0,h*.117,r*.61,dual?[.088,.776,.369,.868]:jar?[.116,.669,.278,.72]:uv,0,1.1);
    }
  }else return false;
  stamp();return true;
 };
})();
/* 实景单页：只管画面、走动与声音，文字和按钮都在外面那一页（shijing.js）。
   八处共用一份。外面经 window.SHI 调用（见下面 SHI 一段）；里面有事就叫 SHIHOST.on(事, 数)，事有
   load（已取、总数）、ready、spot（第几处，-1 为自己走开）、near（第几条说明）、bad、key（按了什么）、lock（鼠标锁住没有）、
   nolock（浏览器不给锁）、aim（准星对着谁）、kan（看的是哪一条）、qu（到了哪个路口）、gen（跟着走）、dao（导览）、walk、drag、tap */
(() => {
'use strict';
const Q = new URLSearchParams(location.search), ID = Q.get('s') || 'ningyuan', H = window !== parent && parent.SHIHOST || null;
if (!H && !Q.has('dev')) { location.replace('../index.html'); return; }
const $ = id => document.getElementById(id), clamp = (v, a, b) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
const tell = (k, ...a) => { try { H?.on?.(k, ...a); } catch (e) { console.error(e); } };
/* 声音沿用外面在点击时开好的一路，免得浏览器不许自动出声 */
if (H?.ac) window.AudioContext = function () { return H.ac; };
/* 原作里引擎要用到的几样东西 */
const reduce = matchMedia('(prefers-reduced-motion:reduce)');
window.MJ = { $, clamp, ss, mix, get REDUCED() { return reduce.matches; }, hold() {}, lang: () => 'zh', sounding: () => CMP.snd, songs: { volume: () => H ? 0 : .75 }, srcList() {}, wheel: e => -(e.deltaMode === 1 ? e.deltaY * 32 : clamp(e.deltaY, -240, 240)) * (e.ctrlKey ? 3 : 1), story: { amb() {}, hush() {}, loud() {} }, asset: f => '../' + f };
window.WA = window.WA || {};
const VER = {}, CMP = window.CMP = { snd: H ? H.snd : true, v: 0, VER, errs: [], version(n, o) { VER[n] = { ...(VER[n] || {}), ...o, n }; }, hooks: [], got: new Set() };
/* 素材：SHI_F 是原名到 [文件名, 字节数] 的清单，写在各处的合并脚本开头。取不到就隔一会儿再试 */
const AV = new Promise(ok => { const i = new Image(); i.onload = () => ok(i.width === 2 && typeof createImageBitmap === 'function'); i.onerror = () => ok(false); i.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAJQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAALW1kYXQSAAoIGAA2iAhoNCAyFxlHh4Yhh5555oAAAJBAyRjbu51tkhGY'; });
const wait = t => new Promise(r => setTimeout(r, t)), HAD = {}; let need = 0, have = 0;
const failure = (kind, detail) => Object.assign(Error(detail), { kind });
const PK = {}, pull = async name => { let bad; for (let k = 0; k < 4; k++) { if (k) await wait([0, 500, 1500, 3000][k]); try { const r = await fetch(ID + '/' + name); if (!r.ok) throw Error(r.status + ' ' + name); return await r.blob(); } catch (e) { bad = e; } } CMP.lost = true; throw failure('network', bad); };
/* 小图几十张并成一包，一次取回再切开；o 里带原来的宽高，缩小存的图摊回原尺寸用 */
CMP.get = f => HAD[f] ||= (async () => { const av = await AV; CMP.got.add(f); const q = window.SHI_F?.[f]; if (!q) throw Error('缺 ' + f); const size = av ? q[3] : q[1]; need += size; tell('load', have, need); try { let b; const i = av ? 4 : 8; if (q[i] >= 0) { const p = SHI_P[q[i]][0]; b = (await (PK[p] ||= pull(p).catch(e => { delete PK[p]; throw e; }))).slice(q[i + 1], q[i + 1] + (av ? q[3] : q[1])); } else b = await pull(av ? q[2] : q[0]); /* 缩小存的 WebP 和 AVIF 共用原始裁图坐标。 */ if (q[6] && q[7]) b.wh = { resizeWidth: q[6], resizeHeight: q[7], resizeQuality: 'high' }; have += size; tell('load', have, need); return b; } catch (e) { delete HAD[f]; throw e; } })();
const js = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = () => { s.remove(); no(failure('network', '缺 ' + f)); }; document.body.append(s); });
let SP = [], S = null, at = -1, ended = false, raf = 0; const LD = {};
const eye = () => MJ.view.eye, mark = i => { if (i !== at) { at = i; tell('spot', i); } };
/* 一版人物的图取齐以后，整张的原图就不必再占内存 */
const ready = n => LD[n] ||= (async () => { CMP.lost = false; await VER[n].load?.(WA); const clean = () => { window.CARD?.loose?.(); for (const f in HAD) delete HAD[f]; for (const p in PK) delete PK[p]; }; if (VER[n].late) VER[n].late.finally(clean); else clean(); if (CMP.lost) throw failure('network', '素材没有取齐'); })().catch(e => { delete LD[n]; throw e; });
CMP.go = n => { n = +n; if (!VER[n]) return; const was = CMP.v; CAST.set = n; if (was && was !== n && CMP.at >= 0) CAST.scene?.(CMP.at); if (was !== n) { for (const k in VER) VER[k].show?.(+k === n); CMP.v = n; } CAST.set = n; };
Object.defineProperty(CMP,'quality',{get:()=>H?parent.MJ?.quality?.walk||0:0});
CMP.free = () => mark(-1);
/* 到某个停留点：画面略暗一下再换，soft 为 0 时直接换 */
/* 手机竖屏和横屏各有自己的机位：停留点上写 sj（竖）、heng（横），只写同电脑上不一样的几项；dy 是在原来的朝向上再转多少 */
const PORT = () => innerWidth < innerHeight * .8, HENG = () => innerHeight < 480 && innerWidth > innerHeight; let framing=null;
const fitTo = (v, s) => { const o = PORT() ? s.sj : HENG() ? s.heng || { pit: (v.pit || 0) - .075 } : null, r = { ...v, ...(typeof o === 'function' ? o(v) : o) }; if (r.dy) r.yaw += r.dy; delete r.dy; return r; };
const frameFor = (v, s) => {
  const fitted = fitTo(v, s);
  framing = ((ID === 'huxin' && [2,3,5].includes(SP.indexOf(s))) || (ID === 'jiashen' && s === SP[4]) || (ID === 'suzhou' && s === SP[1]))
    ? { v, s, orientation: PORT()?1:HENG()?2:0, fitted } : null;
  return fitted;
};
addEventListener('resize', () => {
  const a=framing;
  if (!a || ended || pending || !home || SP[at]!==a.s || a.orientation===(PORT()?1:HENG()?2:0) || MJ.view.led || MJ.view.way) return;
  const e=eye(), v=a.fitted;
  if (Math.abs(e.pit-v.pit)>.012 || Math.abs(Math.sin(e.yaw-v.yaw))>.028 || Math.cos(e.yaw-v.yaw)<0 || Math.abs(MJ.view.fov-v.fov)>.3) { framing=null; return; }
  const q=frameFor(a.v,a.s);
  if (ID==='suzhou') {
    if (Math.hypot(e.x-home.x,e.z-home.z)>.035) { framing=null; return; }
    MJ.view.set({x:q.x,z:q.z,pit:q.pit,yaw:q.yaw,fov:q.fov});
    home={x:q.x,z:q.z};
  } else MJ.view.set({pit:q.pit,yaw:e.yaw+(q.yaw-v.yaw),fov:q.fov});
});
let home = null; const put = i => { put0(i); const e = eye(); home = { x: e.x, z: e.z }; }, put0 = i => { const s = SP[i]; if (s.enter) { /* 这一处自己安排船、人与镜头 */ MJ.view.set(frameFor(s.enter(), s)); MJ.view.frame(0); return; } const { x, z, yaw, pit, fov } = frameFor({ x: s.x, z: s.z, yaw: s.yaw, pit: s.pit, fov: s.fov }, s); MJ.view.set({ x, z, yaw, pit, fov }); if (S.enter) { /* 每处有自己的时辰和人 */ S.enter(i); CMP.at = i; CMP.jump = true; return; }
  /* 正好有人挡在眼前，就让街上先走几秒 */ for (let k = 0; k < 240; k++) { const e = eye(); if (!CAST.list.concat(CAST.extra?.[CMP.v] || []).some(p => { const dx = p.x - x, dz = p.z - z, f = dx * Math.sin(yaw) - dz * Math.cos(yaw), l = Math.abs(dx * Math.cos(yaw) + dz * Math.sin(yaw)); return !p.off && f > -.3 && f < 3.4 && l < .7 + f * .85; })) break; CAST.step(.05, CAST.now + .05, e); } };
/* 人还在地图上赶路时，后台的活儿切成小段做，每段让出一帧，地图才不顿 */ { let tail = Promise.resolve(), spent = 0; CMP.slice = f => { if (!H?.quiet) return f(); const r = tail.then(async () => { if (spent > 5) { await new Promise(r => H?.quiet ? parent.requestAnimationFrame(() => setTimeout(r, 1)) : r()); spent = 0; } const t = performance.now(); try { return f(); } finally { spent += performance.now() - t; } }); tail = r.catch(() => {}); return r; }; }
/* 同样在路上时，图也不一拥而上地解，一次三张 */ { let n = 0; const Q = []; CMP.few = async f => { while (H?.quiet && n >= 3) await new Promise(r => Q.push(r)); n++; try { return await f(); } finally { n--; Q.shift()?.(); } }; }
Object.defineProperty(CMP, 'bare', {get: () => !!H?.bare});
CMP.lostFrame = () => {
  if (ended) return;
  ended = true; cancelAnimationFrame(raf);
  try { MJ.sfx?.view.close(); } finally { tell('bad', 'webgl'); }
};
CMP.mark = mark; CMP.at0 = () => at; CMP.tell = tell; CMP.put = i => { home = null; put(i); mark(i); };
/* 按钮可以接管正在压暗的画面。旧回调不能提前揭开下一次暗场。 */
const canvas = $('vw-cv');
let pending = null, dipTurn = 0, timer = 0;
function dark() {
  if (!pending || ended) return;
  clearTimeout(timer);
  const change = pending, my = dipTurn;
  pending = null;
  try { change(); } finally {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (my === dipTurn) canvas.classList.remove('dip');
    }));
  }
}
canvas.addEventListener('transitionend', e => {
  if (e.propertyName === 'opacity' && getComputedStyle(canvas).opacity === '0') dark();
});
function fade(f) {
  ++dipTurn;
  pending = f;
  clearTimeout(timer);
  canvas.classList.add('dip');
  // 已经全暗时直接接手。切到后台或浏览器漏发结束事件时也能收尾。
  if (getComputedStyle(canvas).opacity === '0') dark();
  else timer = setTimeout(dark, MJ.REDUCED ? 150 : 380);
}
CMP.dip = f => {
  if (ended || pending) return false;
  if (MJ.REDUCED && !S.timedStops) f(); else fade(f);
  return true;
};
CMP.spot = (i, soft = 1) => {
  if (!SP[i] || ended) return;
  home = null;
  if (!S.timedStops) at = i;
  const arrive = () => {
    put(i);
    at = i; tell('spot', i);
  };
  if (soft && (!MJ.REDUCED || S.timedStops)) return fade(arrive);
  ++dipTurn; clearTimeout(timer); pending = null; canvas.classList.remove('dip');
  arrive();
};
CMP.step = (dt, t) => { MJ.sfx.view.step(dt, t, eye()); CAST.step(Math.min(dt, .06), t, eye()); ZOU.step(Math.min(dt, .06), t, eye()); CAST.fit(VER[CMP.v]?.set?.defs); { const e = eye(), l = CMP.le ||= {}; CMP.jump = Math.hypot(e.x - l.x, e.z - l.z) > .9 || CMP.lv !== CMP.v; l.x = e.x; l.z = e.z; CMP.lv = CMP.v; } VER[CMP.v]?.update?.(dt, t, eye()); for (const f of [...CMP.hooks]) f(dt, t); GONG.step(dt); men(); };
/* 那一片装上了，那一片才用得着的人物画也取来 */ const menOn = {}; function men() { const P = S.paint?.pian; if (!P?.length) return; const c = VER[CMP.v]; for (const p of P) { const on = p.st >= 1; if (menOn[CMP.v + p.id] !== on) { menOn[CMP.v + p.id] = on; c.pian?.(p.id, on); } } }
/* 离开停留点两步以上算自己走开；坐在船上不算 */
let nearWas = -1; const nearNow = () => { const e = eye(); if (at >= 0 && home && !MJ.view.world?.ride && !MJ.view.led && Math.hypot(e.x - home.x, e.z - home.z) > 1.4) CMP.free(); if (S.timedStops) return; const n = MJ.view.said; if (at < 0 && n >= 0 && n !== nearWas) { nearWas = n; tell('near', n); } else if (at >= 0) nearWas = -1; };
let last = 0; const loop = now => { if (ended) return; raf = requestAnimationFrame(loop); const dt = clamp((now - last) / 1000, 0, .1); last = now; try { if (!CMP.pause && !H?.quiet) { /* 还没落到这一处时先不画 */ MJ.view.frame(CMP.dt ?? dt); nearNow(); } } catch (e) { if (CMP.errs.length < 9) CMP.errs.push(e.stack); console.error(e); } };
const SHI = window.SHI = { id: ID, get v() { return CMP.v; }, get at() { return at; }, get spots() { return SP.length; }, get said() { return MJ.view?.said ?? -1; },
  async go(n) { if (!VER[n]) return false; await ready(n); if (!ended) CMP.go(n); return true; }, spot: i => CMP.spot(i),
  /* 左下角有说明时画面往右让 */ side(on) { CMP.side = !!on; },
  /* 总音量由外面推，进出时慢慢起落 */ loud(k) { MJ.story.loud(k); }, sound(on) { CMP.snd = on; if (!on) MJ.sfx?.quiet(); },
  /* 外面截到的按键转进来；返回 true 表示已经用掉 */ key: (t, e) => window.CAO ? routed(t,e) : false, blur() { window.CAO?.blur(); }, /* 外面开着操作面板、去处单时，不走动也不动手 */ hush(on) { CMP.hush = !!on; if (on) window.CAO?.blur(); },
  /* 鼠标 */ lock: () => CAO.lock(), unlock: () => CAO.unlock(), set(o) { Object.assign(CAO.set, o); if (o.lock) CAO.again(); }, get canLock() { return CAO.canLock; }, get locked() { return CAO.locked; }, foot(px) { document.documentElement.style.setProperty('--foot', px + 'px'); },
  /* 做事、跟着走、导览、拍照、小图 */ act: id => GONG.act(id), follow: () => GONG.follow(), tour: () => GONG.tour(), get led() { return MJ.view.led?.k || ''; }, stop: () => GONG.stop(), photo: () => GONG.photo(), tu: () => GONG.tu(), /* 走得通的地方量完了没有；没量完就再量一小会儿 */ tuOk: () => NAV.tick(9), goto: (x, z) => GONG.goto(x, z), fly: up => GONG.fly(up), get eye() { return eye(); }, get trail() { return GONG.trail; },
  end() { if (ended) return; ended = true; cancelAnimationFrame(raf); try { MJ.sfx?.view.close(); MJ.view?.close(1); $('vw-cv').getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext(); } catch (e) { console.error(e); } } };
/* 立着的画片有许多没登记挡路，人能从水缸、梯子里穿过去，或者把眼睛贴上去看见糊的一片。这里给它们补上只挡观众的圆桩。
   齐膝以下的、随风摆的草、挂在头顶的不管；本处要让人走过去的门架一类，在场景里写 guo: ['图名'] */
function dang() { const P = S.paint, w = MJ.view.world, L = P?.cards; if (!L?.length || S.nodang) return; const V = MJ.view, own = w.solids.slice(), H = Math.hypot, near = (x, z, y, m) => own.some(s => { if (y + 1.6 < s.y0 || y + .35 > s.y1 || s.o || s.mv) return false; return s.r ? H(x - s.x, z - s.z) < s.r + m : H(x - clamp(x, s.x0, s.x1), z - clamp(z, s.z0, s.z1)) < m; }), guo = new Set(P.def?.guo || []); CMP.dang = [];
  for (const [img, x, y, z, x0, x1, y0, y1, ry, sw] of L) { const wd = x1 - x0; if (guo.has(img) || wd > 7 || /^(草\d*|春草|荠花|二月兰|枯草|芒草|菜畦)$/.test(img)) continue; const N = ry === undefined ? 1 : Math.max(1, Math.ceil(wd / .5)); let n = 0; for (let i = 0; i < N; i++) { const u = N === 1 ? (ry === undefined ? 0 : (x0 + x1) / 2) : x0 + .12 + (wd - .24) * i / (N - 1), X = x + (ry === undefined ? 0 : u * Math.cos(ry)), Z = z - (ry === undefined ? 0 : u * Math.sin(ry)), f = V.floor(X, Z, y + .2); if (f === null || f === undefined || Math.abs(f - y) > 1.2 && y0 + y - f < -2) continue; const lo = y + y0 - f, hi = y + y1 - f; if (lo > 1.35 || hi < (sw ? 1.25 : .6)) continue; if (near(X, Z, f, .05)) continue; const r = ry === undefined ? wd > 1.8 ? .32 : Math.max(.16, Math.min(.5, wd * .36)) + .12 : .3; /* 旁边另有墙、桩的窄处，桩子收小，不把人挤进墙里 */ const zh = near(X, Z, f, r + 1.1) ? .1 : r; w.solids.push({ x: X, z: Z, r: zh, y0: f + Math.min(0, lo) - .6, y1: f + Math.max(hi, 1.4), /* 坡上从高处走来也认得它 */ soft: true, bu: img }); n++; } if (n) CMP.dang.push([img, +x.toFixed(1), +z.toFixed(1), n]); }
  /* 竖着的墙面没登记的也补上 */ for (const [img, ax, az, bx, bz, y0, y1] of P.faces) { const l = H(bx - ax, bz - az), N = Math.ceil(l / .5); if (guo.has(img) || l < .3 || l > 60) continue; let n = 0; for (let i = 0; i <= N; i++) { const X = ax + (bx - ax) * i / N, Z = az + (bz - az) * i / N, f = V.floor(X, Z, y0 + .3); if (f === null || f === undefined || y0 - f > 1.2 || y1 - f < .7 || near(X, Z, f, .06)) continue; w.solids.push({ x: X, z: Z, r: near(X, Z, f, 1.4) ? .12 : .32, y0: Math.max(y0, f - 1), y1, soft: true, bu: img }); n++; } if (n) CMP.dang.push([img, +ax.toFixed(1), +az.toFixed(1), n]); }
  /* 补的排在前面算，真的墙最后算：两边挤着时以墙为准，不把人推进屋里 */ w.solids.sort((a, b) => (b.bu ? 1 : 0) - (a.bu ? 1 : 0)); }
async function main() {
  if (!window.WebGL2RenderingContext || !window.OffscreenCanvas) throw failure('webgl', '浏览器不支持实景');
  await js(ID + '/' + ID + '.js?build=52.4'); S = MJ.view.list.find(v => v.id === ID); const b0 = S.build, u0 = S.update; SP = S.spots || [];
  const v = VER[+Q.get('v')] ? +Q.get('v') : 2; GONG.data(window.SHI_G || {}); if (window.SHI_G?.up) S.up = SHI_G.up; if (window.SHI_G?.nav) S.nav = SHI_G.nav; await Promise.all([S.paint.load(), ready(v)]); if (CMP.lost) throw failure('network', '素材没有取齐');
  S.build = (w, A) => { b0(w, A); CAST.init(w, A); for (const n of Object.values(VER)) { n.build?.(w, A, CAST); n.show?.(false); } };
  S.update = (w, dt, t, o) => { u0(w, dt, t, o); CMP.step(dt, t); };
  for (const f of ['sfx.js', 'sheng.js?build=52.4']) await js(f); if (ended) return; if (await MJ.view.open(ID) === false) throw failure('webgl', '不能显示立体场景');
  dang(); MJ.sfx.view.open(ID); $('view').classList.add('bare'); CMP.go(v); CMP.spot(+(Q.get('at') || 1) - 1, 0); CAST.warm(ID === 'huxin' ? 1 : +(Q.get('t') ?? 6));
  { const wake = () => { if (CMP.snd) MJ.sfx.wake(); }; addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true); }
  last = performance.now(); MJ.view.frame(.016); if (MJ.view.gpuFailed()) throw failure('webgl', '显存不足或画面丢失'); if (ended) return; raf = requestAnimationFrame(loop); requestAnimationFrame(() => requestAnimationFrame(() => { if (ended) return; document.documentElement.classList.add('ready'); tell('ready'); })); }
/* 焦点在这一页里时：走动、看、跟着走自己用掉，其余原样交给外面 */
// 书页上看得见的 E 与鼠标点击走同一条路。锁定视角后交还原来的准星。
function routed(t,e){
  if(t==='keydown'&&!e.repeat&&e.key==='F2'&&H&&!CMP.hush){tell('key','F2','F2');return true;}
  if(t==='keydown' && !e.ctrlKey && !e.metaKey && !e.altKey && CAO.code(e)==='KeyE' && !e.repeat && !CMP.hush && !ended && H?.pageKey?.(window))return true;
  return CAO.key(t,e)
}
for (const t of ['keydown', 'keyup']) addEventListener(t, e => { if (!window.CAO) return; if (!(CMP.hush && t === 'keydown') && routed(t,e)) { e.preventDefault(); return; } if (t === 'keyup' || e.ctrlKey || e.altKey || e.metaKey || e.repeat) return; if (/^(F\d+|Control|Alt|Meta)/.test(e.key)) return; tell('key', e.key, CAO.code(e)); if (e.key !== 'Tab') e.preventDefault(); }, true);
main().catch(e => {
  CMP.errs.push(String(e?.stack || e)); console.error(e);
  if (ended) return;
  const device = MJ.view?.gpuFailed?.() || /out of memory|allocation failed/i.test(e?.message);
  tell('bad', e?.kind || (device ? 'webgl' : CMP.lost ? 'network' : 'other'));
});
})();
