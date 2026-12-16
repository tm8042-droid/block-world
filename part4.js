/* 월드 오브 블록크래프트 · 4부 「어나더 월드 — D-100」
   1단계: 뼈대 — 중앙역 3D 구조 · 이동/충돌 · 3인칭 카메라 · 생존 게이지 · 4부 가방/버튼 구조 */
(function(){
'use strict';
const B=window.BW4;if(!B||window.P4)return;const THREE=B.THREE;
const SKEY='blockworld-p4';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

/* ================= 상태 ================= */
const ITEMS={};                       // 2단계부터 채워요 (생수 · 빵 · 승차권 …)
const TABS=[['food','🍞 먹을 것'],['tool','🔧 도구'],['wear','👕 옷'],['clue','📜 단서'],['skill','⭐ 능력']];
const SK=[['run','🏃 체력','달리기 · 계단 오르기'],['hand','🤏 손재주','소매치기 · 자물쇠 따기'],['talk','💬 말솜씨','대화 · 흥정 · 설득'],['work','🛠️ 노동','아르바이트'],['good','🌱 선행','쓰레기 줍기 · 이웃 돕기']];
const WEAR=[['head','머리'],['top','상의'],['bottom','하의'],['feet','신발'],['bag','가방']];
const CLOTH={run:{n:'흰 런닝',ic:'🎽',cap:0},pants:{n:'사각 팬티',ic:'🩲',cap:0}};
function fresh(){return{v:1,in:1,x:26,y:0,z:0,ry:-Math.PI/2,t:7*60,wt:60,fd:50,sl:70,money:0,items:[],hot:[null,null,null,null],zl:null,
 wear:{head:null,top:'run',bottom:'pants',feet:null,bag:null},sk:{run:0,hand:0,talk:0,work:0,good:0},star:0,stage:1,intro:0}}
let S=null;
function loadS(){try{const o=JSON.parse(localStorage.getItem(SKEY)||'null');if(o&&o.v===1)return Object.assign(fresh(),o)}catch(_){}return fresh()}
function saveS(){if(!S)return;try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(_){}}
function bagCap(){let c=2;for(const k in S.wear){const w=S.wear[k];if(w&&CLOTH[w])c+=CLOTH[w].cap||0}return c}
function hotN(){return S.wear.bag?6:4}

/* ================= 텍스처 · 재질 ================= */
function cvTex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new THREE.CanvasTexture(c);if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}t.anisotropy=2;return t}
const rnd=(i)=>{const s=Math.sin(i*127.1)*43758.5453;return s-Math.floor(s)};
const TX={
 floor:cvTex(256,256,(c,W)=>{c.fillStyle='#b9b7b2';c.fillRect(0,0,W,W);for(let i=0;i<900;i++){c.fillStyle=`rgba(${rnd(i)>.5?255:60},${rnd(i)>.5?255:60},${rnd(i)>.5?255:60},${.05+rnd(i+3)*.08})`;c.fillRect(rnd(i+1)*W,rnd(i+2)*W,2,2)}c.strokeStyle='#8e8c87';c.lineWidth=3;c.strokeRect(0,0,W,W);c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,W);c.moveTo(0,W/2);c.lineTo(W,W/2);c.stroke()},1),
 wall:cvTex(256,256,(c,W)=>{c.fillStyle='#eef1f2';c.fillRect(0,0,W,W);c.strokeStyle='#c9cfd3';c.lineWidth=2;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(0,i*32);c.lineTo(W,i*32);c.stroke();c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,W);c.stroke()}c.fillStyle='#2fa84f';c.fillRect(0,96,W,20)},1),
 ceil:cvTex(128,128,(c,W)=>{c.fillStyle='#3a3e46';c.fillRect(0,0,W,W);c.strokeStyle='#2a2d33';c.lineWidth=4;c.strokeRect(2,2,W-4,W-4)},1),
 yel:cvTex(64,64,(c,W)=>{c.fillStyle='#f3c623';c.fillRect(0,0,W,W);c.fillStyle='#d9ad12';for(let y=4;y<W;y+=12)for(let x=4;x<W;x+=12){c.beginPath();c.arc(x+2,y+2,3,0,7);c.fill()}},1),
 grav:cvTex(128,128,(c,W)=>{c.fillStyle='#3b3a38';c.fillRect(0,0,W,W);for(let i=0;i<600;i++){const g=50+rnd(i)*70|0;c.fillStyle=`rgb(${g},${g-4},${g-8})`;c.fillRect(rnd(i+5)*W,rnd(i+7)*W,3,3)}},1),
 box:cvTex(64,64,(c,W)=>{c.fillStyle='#b88a55';c.fillRect(0,0,W,W);c.fillStyle='#9a6f3f';c.fillRect(0,28,W,8);c.strokeStyle='#7a5530';c.strokeRect(1,1,W-2,W-2)},1)
};
function lam(o){const m=new THREE.MeshLambertMaterial(o);m.userData.ts=o.ts||1;delete m.ts;return m}
const M={
 floor:lam({map:TX.floor}),wall:lam({map:TX.wall}),ceil:lam({map:TX.ceil}),yel:lam({map:TX.yel}),grav:lam({map:TX.grav}),
 dark:lam({color:0x2b2e35}),steel:lam({color:0x9aa4ae}),rail:lam({color:0x7d7468}),wood:lam({color:0x9a6a38}),green:lam({color:0x2fa84f}),
 white:lam({color:0xf2f2ee}),red:lam({color:0xc8323a}),blue:lam({color:0x2d6fb7}),box:lam({map:TX.box}),
 glass:new THREE.MeshLambertMaterial({color:0xbfe6ff,transparent:true,opacity:.22,depthWrite:false}),
 light:new THREE.MeshBasicMaterial({color:0xfff6e0}),sky:new THREE.MeshBasicMaterial({color:0xcfeaff})
};
M.floor.userData.ts=1.2;M.wall.userData.ts=2;M.ceil.userData.ts=1.5;M.yel.userData.ts=.6;M.grav.userData.ts=1.5;M.box.userData.ts=.6;
function uvScale(g,w,h,d,ts){const uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*dims[f][0]/ts,uv.getY(i)*dims[f][1]/ts)}uv.needsUpdate=true}

/* ================= 역 만들기 ================= */
let scene,root,cam,amb,hemi,dl;
const SOL=[],INT=[];
function bx(x0,y0,z0,x1,y1,z1,mat,o){o=o||{};const w=x1-x0,h=y1-y0,d=z1-z0;const g=new THREE.BoxGeometry(w,h,d);if(mat.map)uvScale(g,w,h,d,mat.userData.ts||1);const m=new THREE.Mesh(g,mat);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);root.add(m);if(o.solid!==false)SOL.push({x0,x1,y0,y1,z0,z1});return m}
function cyl(x,y0,z,r,h,mat,solid){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),mat);m.position.set(x,y0+h/2,z);root.add(m);if(solid!==false)SOL.push({x0:x-r,x1:x+r,y0,y1:y0+h,z0:z-r,z1:z+r});return m}
function sign(txt,sub,x,y,z,ry,w,h,bg,fg){const H=Math.round(512*h/w);const t=cvTex(512,H,(c,W,Hh)=>{c.fillStyle=bg;c.fillRect(0,0,W,Hh);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font=`bold ${Math.round(Hh*(sub?.4:.56))}px sans-serif`;c.fillText(txt,W/2,sub?Hh*.37:Hh/2,W*.94);if(sub){c.font=`${Math.round(Hh*.22)}px sans-serif`;c.fillText(sub,W/2,Hh*.78,W*.94)}});const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=ry||0;root.add(m);return m}
function lightStrip(x0,x1,z,y){bx(x0,y-.06,z-.12,x1,y,z+.12,M.light,{solid:false})}
function interact(x,y,z,r,label,fn){INT.push({x,y,z,r,label,fn})}
function stairs(x0,x1,zStart,dir,y0,n){for(let i=0;i<n;i++){const za=zStart+dir*i*.5,zb=za+dir*.5;bx(x0,y0-1,Math.min(za,zb),x1,y0+.25*(i+1),Math.max(za,zb),i%2?M.floor:M.steel)}}

let swirl=null;
function build(){
 scene=new THREE.Scene();scene.background=new THREE.Color(0x15171c);scene.fog=new THREE.Fog(0x15171c,26,70);
 root=new THREE.Group();scene.add(root);
 amb=new THREE.AmbientLight(0xffffff,.62);hemi=new THREE.HemisphereLight(0xfff8ee,0x404650,.45);dl=new THREE.DirectionalLight(0xffffff,.35);dl.position.set(.4,1,.3);scene.add(amb,hemi,dl);
 cam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.05,200);cam.rotation.order='YXZ';

 /* --- 승강장 (y=0) --- */
 bx(-36,-.6,-5,36,0,4,M.floor);                                   // 승강장 바닥
 bx(-36,-.02,3,36,.01,3.6,M.yel,{solid:false});                   // 점자 블록
 bx(-36,-2.2,4,36,-1.4,10,M.grav,{solid:false});                  // 선로 바닥(아래)
 for(const z of[5.6,7.9])bx(-36,-1.4,z,36,-1.25,z+.12,M.rail,{solid:false});
 bx(-36,-1.4,4,36,0,4.2,M.dark,{solid:false});
 // 스크린도어 (막혀 있어요)
 bx(-36,0,4,36,2.4,4.15,M.glass,{solid:true});
 for(let x=-36;x<=36;x+=3)bx(x-.08,0,3.95,x+.08,2.4,4.2,M.steel,{solid:false});
 bx(-36,2.4,3.9,36,2.75,4.25,M.dark,{solid:false});
 for(let x=-33;x<=33;x+=6)sign('중앙역  CENTRAL',null,x,2.58,3.88,Math.PI,2.6,.3,'#1d6e3a','#ffffff');
 // 벽 · 천장
 bx(-36,0,-5.2,-3.6,4.4,-5,M.wall);bx(3.6,0,-5.2,36,4.4,-5,M.wall);
 bx(-36.2,-1.5,-5.2,-36,4.4,10.5,M.wall);bx(36,-1.5,-5.2,36.2,4.4,10.5,M.wall);
 bx(-36,-1.5,10.3,36,4.4,10.5,M.wall,{solid:false});
 bx(-36,4.4,-5.2,36,4.6,10.5,M.ceil,{solid:false});
 for(let x=-32;x<=32;x+=8){lightStrip(x-2.5,x+2.5,-1.5,4.38);lightStrip(x-2.5,x+2.5,7,4.38)}
 // 기둥 · 벤치 · 광고판
 for(const x of[-24,-12,12,24]){bx(x-.45,0,-1.2,x+.45,4.4,-.3,M.wall)}
 for(const x of[-18,-6,6,18]){bx(x-1.4,0,-4.6,x+1.4,.45,-4.1,M.wood);bx(x-1.4,.45,-4.95,x+1.4,1,-4.85,M.wood,{solid:false});interact(x,0,-4.3,1.6,'벤치에 앉기',()=>soon('벤치에 앉아 쉬기 · 잠자기는 2단계에서 열려요'))}
 const ads=[['생수 800원','매점에서 시원하게','#e9f4ff','#1a4f8a'],['?? 시티 녹화 캠페인','나무 한 그루 = 숨 한 번','#e8f6e8','#1e6b34'],['분실물 센터','대합실 왼쪽 끝','#fff4dc','#8a5a12'],['출근길 안전 운행','어나더 시티 교통공사','#f2f2f2','#333']];
 ads.forEach((a,i)=>sign(a[0],a[1],-27+i*18,2.1,10.28,Math.PI,5,2.2,a[2],a[3]));
 sign('↑  나가는 곳  EXIT','대합실 · 개찰구',0,3.6,-4.98,0,4.4,.7,'#111','#ffd23a');
 // 계단 밑 박스촌 (꼬질 할배 자리)
 for(let i=0;i<6;i++){const x=-34.5+(i%3)*1.4,z=-4.4+(i>2?1.1:0);bx(x,0,z,x+1.1,.6+rnd(i)*.5,z+.9,M.box)}
 bx(-31,0,-4.6,-29.2,.12,-2.4,M.box,{solid:false});
 sign('📦','',-32.3,1.8,-4.97,0,.8,.8,'#3a2a1a','#fff');
 // 도착 지점 · 돌아가는 포탈
 swirl=mkSwirl();swirl.position.set(34.6,1.3,-1);swirl.rotation.y=-Math.PI/2;root.add(swirl);
 interact(34.2,0,-1,2,'우물 포탈 · 원래 세계로',()=>askBack());

 /* --- 계단 (승강장 → 대합실) --- */
 stairs(-3.5,3.5,-5,-1,0,24);
 bx(-3.7,0,-17,-3.5,9,-5,M.wall);bx(3.5,0,-17,3.7,9,-5,M.wall);
 bx(-3.5,8.6,-17,3.5,8.8,-5,M.ceil,{solid:false});for(let z=-7;z>-17;z-=4)lightStrip(-1.5,1.5,z,8.58);
 bx(-3.5,.9,-17,-3.42,1,-5,M.steel,{solid:false});bx(3.42,.9,-17,3.5,1,-5,M.steel,{solid:false});

 /* --- 대합실 (y=6) --- */
 bx(-24,5.4,-40,24,6,-17,M.floor);
 bx(-24,6,-17.2,-3.5,10.5,-17,M.wall);bx(3.5,6,-17.2,24,10.5,-17,M.wall);
 bx(-24.2,6,-40,-24,10.5,-17,M.wall);bx(24,6,-40,24.2,10.5,-17,M.wall);
 bx(-24,6,-40.2,-3.5,10.5,-40,M.wall);bx(3.5,6,-40.2,24,10.5,-40,M.wall);
 bx(-24,10.5,-40,24,10.7,-17,M.ceil,{solid:false});
 for(let x=-18;x<=18;x+=9)for(let z=-20;z>=-37;z-=8.5)lightStrip(x-2,x+2,z,10.48);
 for(const x of[-10,10])bx(x-.5,6,-24.5,x+.5,10.5,-23.5,M.wall);
 sign('2  승강장  Platform','↓  계단',0,9.3,-17.22,Math.PI,4.6,1,'#1d6e3a','#fff');
 // 매점
 bx(-22.5,6,-22,-16,7.1,-21,M.white);bx(-22.5,7.1,-22,-16,7.2,-21,M.wood,{solid:false});bx(-22.5,6,-24.5,-22.3,9.2,-21,M.white);bx(-16.2,6,-24.5,-16,9.2,-21,M.white);for(let k=0;k<3;k++)bx(-22.3,6.6+k*.7,-24.5,-16.2,6.66+k*.7,-24,M.wood,{solid:false});
 bx(-22.5,6,-24.6,-16,9.2,-24,M.dark);bx(-22.6,9.2,-24.7,-15.9,9.4,-20.8,M.red,{solid:false});
 sign('🏪 매점  MART','생수 · 빵 · 컵라면',-19.25,9.7,-20.78,0,6.4,1,'#c8323a','#fff');
 for(let i=0;i<5;i++)bx(-22+i*1.2,7.2,-21.8,-21.3+i*1.2,7.2+.25+rnd(i)*.2,-21.3,[M.blue,M.red,M.green,M.white,M.yel][i],{solid:false});for(let k=0;k<3;k++)for(let i=0;i<9;i++)bx(-22.1+i*.65,6.66+k*.7,-24.45,-21.7+i*.65,6.66+k*.7+.3,-24.1,[M.blue,M.red,M.green,M.yel,M.white][(i+k)%5],{solid:false});
 // 발권기
 for(const x of[-14,-11.8]){bx(x,6,-30.6,x+1.6,8,-29.9,M.blue);sign('🎫 승차권','1,400원',x+.8,7.5,-29.88,0,1.3,.6,'#0d3a73','#fff')}
 interact(-12.2,6,-29.4,2,'승차권 발매기',()=>{if(S.money>=1400)soon('🎫 승차권 구매는 2단계에서 열려요');else B.tip(`🎫 승차권은 1,400원이에요 — 지금 가진 돈 ${S.money.toLocaleString()}원`,2800)});
 // 식수대 · 자판기
 bx(9,6,-17.8,10.2,7,-17.2,M.steel);bx(9.2,7,-17.7,10,7.12,-17.3,M.white,{solid:false});sign('💧 식수대','무료',9.6,8,-17.18,Math.PI,1.4,.6,'#e9f4ff','#1a4f8a');
 interact(9.6,6,-18,1.8,'물 마시기',()=>drink());
 bx(11,6,-18,12.6,8.2,-17.2,M.red);sign('자판기','동전 넣는 곳',11.8,7.6,-17.98,Math.PI,1.3,.8,'#f3f3f3','#c8323a');
 interact(11.8,6,-18.4,1.6,'자판기',()=>soon('🥤 자판기는 돈이 생기면 쓸 수 있어요 (2단계)'));
 // 화장실 · 경비실 · 분실물 센터
 bx(23.9,6,-22.2,24,8.4,-20.6,M.blue,{solid:false});sign('🚻 화장실',null,23.88,9,-21.4,-Math.PI/2,2,.6,'#2d6fb7','#fff');
 interact(23.2,6,-21.4,1.8,'화장실',()=>soon('🚻 화장실 세면대 · 거울은 2단계에서 열려요'));
 bx(23.9,6,-28.2,24,8.4,-26.6,M.dark,{solid:false});sign('🛡️ 경비실','관계자 외 출입금지',23.88,9,-27.4,-Math.PI/2,2.4,.8,'#333','#ffd23a');
 interact(23.2,6,-27.4,1.8,'경비실',()=>B.tip('🛡️ 문이 잠겨 있어요 — 관계자 외 출입금지',2200));
 bx(-24,6,-28.6,-23.9,8,-26.2,M.wood,{solid:false});bx(-24,8,-28.6,-23.9,8.8,-26.2,M.glass,{solid:false});sign('📦 분실물 센터','Lost & Found',-23.88,9.3,-27.4,Math.PI/2,3,.8,'#fff4dc','#8a5a12');
 // 벤치 · 쓰레기통
 for(const x of[-6,2]){bx(x,6,-22,x+4,6.45,-21.5,M.wood);interact(x+2,6,-21.2,1.6,'벤치에 앉기',()=>soon('벤치에 앉아 쉬기 · 잠자기는 2단계에서 열려요'))}
 [[-8,-18],[8,-20],[-15,-28],[16,-29.5],[-2,-38.8]].forEach(([x,z],i)=>{cyl(x,6,z,.32,.9,M.steel);interact(x,6,z,1.4,'쓰레기통 뒤지기',()=>soon('🗑️ 쓰레기통 뒤지기 · 동전 줍기는 4단계에서 열려요'))});
 // 개찰구 (z=-31) — 승차권이 없으면 못 나가요
 bx(-24,6,-31.15,-6.4,8.4,-30.85,M.glass);bx(-24,6,-31.2,-6.4,6.9,-30.8,M.steel);
 bx(6.4,6,-31.15,24,8.4,-30.85,M.glass);bx(6.4,6,-31.2,24,6.9,-30.8,M.steel);
 for(let i=0;i<5;i++){const x=-6.4+i*3.2;bx(x-.22,6,-31.9,x+.22,7.05,-30.1,M.dark);bx(x-.2,7.05,-31.4,x+.2,7.1,-30.6,M.green,{solid:false})}
 for(let i=0;i<4;i++){const x=-4.8+i*3.2;bx(x-1.38,6.55,-31.05,x+1.38,7.05,-30.95,M.glass);interact(x,6,-30.2,1.6,'개찰구',()=>gate())}
 sign('개찰구  GATE','승차권을 대 주세요',0,9.6,-30.9,0,5,1,'#111','#5de38a');
 bx(8,6,-30.4,13.5,8.6,-27,M.white);bx(8,8.6,-30.4,13.5,8.7,-27,M.dark,{solid:false});sign('🚉 역무실',null,10.75,8.2,-26.98,0,2.4,.6,'#1d6e3a','#fff');
 // 출구 계단 (대합실 → 지상)
 sign('↑  나가는 곳  EXIT','어나더 시티 도심',0,9.6,-39.78,0,4.6,1,'#111','#ffd23a');
 stairs(-3.5,3.5,-40,-1,6,24);
 bx(-3.7,6,-56,-3.5,16,-40,M.wall);bx(3.5,6,-56,3.7,16,-40,M.wall);
 bx(-3.5,12,-56,3.5,12.4,-52,M.floor);bx(-3.5,12.4,-56.2,3.5,16,-56,M.sky,{solid:true});
 bx(-3.5,15,-52,3.5,15.2,-40,M.ceil,{solid:false});
 const sun=new THREE.PointLight(0xfff2d0,1.2,22);sun.position.set(0,14,-53);scene.add(sun);
 mergeStatic();
}
function mergeStatic(){const groups=new Map(),rm=[];root.updateMatrixWorld(true);for(const m of root.children){if(!m.isMesh||m===swirl||Array.isArray(m.material))continue;const k=m.material.uuid;if(!groups.has(k))groups.set(k,{mat:m.material,list:[]});groups.get(k).list.push({geo:m.geometry,matrix:m.matrix.clone()});rm.push(m)}
 for(const m of rm)root.remove(m);for(const {mat,list} of groups.values()){const mm=new THREE.Mesh(mergeGeos(list),mat);root.add(mm)}}
function mkSwirl(){const t=cvTex(128,128,(c,W)=>{const g=c.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'#ffffff');g.addColorStop(.3,'#b8f4ff');g.addColorStop(.7,'#8a5cff');g.addColorStop(1,'rgba(60,20,160,0)');c.fillStyle=g;c.beginPath();c.arc(64,64,62,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=5;for(let k=0;k<4;k++){c.beginPath();for(let a=0;a<5.5;a+=.1){const r=8+a*9,q=a+k*Math.PI/2;c.lineTo(64+Math.cos(q)*r,64+Math.sin(q)*r)}c.stroke()}});
 const m=new THREE.Mesh(new THREE.CircleGeometry(1.1,36),new THREE.MeshBasicMaterial({map:t,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,opacity:.85}));return m}

/* ================= 플레이어 ================= */
const PR=.3,PH=1.7;
const pl={x:0,y:0,z:0,vy:0,g:true,ry:0,run:false,dash:0,dcd:0,ph:0,moving:0};
let av=null;
function custC(){const C={skin:'#ecb890',hair:'#16120f'};try{Object.assign(C,JSON.parse(localStorage.getItem('bw_cust')||'{}'))}catch(_){}return C}
function mkAvatar(){const C=custC(),g=new THREE.Group(),L=c=>new THREE.MeshLambertMaterial({color:c});const sk=L(C.skin),hr=L(C.hair),wt=L(0xf6f6f2),pn=L(0xcfe0f4),dk=L(0x1a1010);
 const box=(w,h,d,m,x,y,z,par)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);(par||g).add(b);return b};
 const legL=new THREE.Group(),legR=new THREE.Group();legL.position.set(-.13,.8,0);legR.position.set(.13,.8,0);g.add(legL,legR);
 box(.24,.8,.26,sk,0,-.4,0,legL);box(.24,.8,.26,sk,0,-.4,0,legR);
 box(.54,.3,.3,pn,0,.88,0);box(.02,.26,.31,L(0x9fb8d8),0,.88,0);         // 사각 팬티
 box(.52,.62,.28,wt,0,1.33,0);box(.34,.08,.285,sk,0,1.62,.0);             // 흰 런닝 + 목 아래 피부
 const armL=new THREE.Group(),armR=new THREE.Group();armL.position.set(-.37,1.6,0);armR.position.set(.37,1.6,0);g.add(armL,armR);
 box(.2,.68,.22,sk,0,-.34,0,armL);box(.2,.68,.22,sk,0,-.34,0,armR);
 const head=new THREE.Group();head.position.set(0,1.9,0);g.add(head);
 box(.46,.46,.46,sk,0,0,0,head);box(.48,.14,.48,hr,0,.2,0,head);box(.48,.3,.1,hr,0,.06,-.2,head);
 box(.07,.07,.02,dk,-.1,.02,.235,head);box(.07,.07,.02,dk,.1,.02,.235,head);box(.14,.03,.02,L(0xa0605a),0,-.11,.235,head);
 g.userData={legL,legR,armL,armR,head};g.scale.setScalar(.92);return g}
function boxHit(x,z,feet,top,st){for(const b of SOL){if(x+PR<=b.x0||x-PR>=b.x1||z+PR<=b.z0||z-PR>=b.z1)continue;if(b.y1>feet+st&&b.y0<top)return true}return false}
function groundAt(x,z,feet){let g=-60;for(const b of SOL){if(x+PR<=b.x0||x-PR>=b.x1||z+PR<=b.z0||z-PR>=b.z1)continue;if(b.y1<=feet+.55&&b.y1>g)g=b.y1}return g}
function ceilAt(x,z,feet){let c=1e9;for(const b of SOL){if(x+PR<=b.x0||x-PR>=b.x1||z+PR<=b.z0||z-PR>=b.z1)continue;if(b.y0>=feet+.55&&b.y0<c)c=b.y0}return c}
function inSolid(x,y,z){for(const b of SOL)if(x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1&&z>b.z0&&z<b.z1)return true;return false}

/* ================= UI ================= */
let hud,bag,bagOpen=false,bagTab='food',bagSel=null,askEl=null,prompt=null,near=null,saved={};
function css(){if($('p4css'))return;const st=document.createElement('style');st.id='p4css';st.textContent=`
body.p4>*:not(#cv):not(#tip):not(#joy):not(#joyR):not(#btns):not(#dpad):not(#shL):not(#shR):not(#bPlus):not(#menu):not(.p4ui):not(script):not(style){visibility:hidden!important;pointer-events:none!important}
body.p4 #bPet{opacity:.45}body.p4 #zlSock{display:none}
.p4ui{font-family:system-ui,"Noto Sans KR",sans-serif;color:#fff}
#p4hud{position:fixed;inset:0;pointer-events:none;z-index:5}
#p4hud .gs{position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(10px + env(safe-area-inset-top));display:flex;flex-direction:column;gap:5px;background:#0008;border-radius:12px;padding:8px 10px}
#p4hud .g{display:flex;align-items:center;gap:6px;font:700 12px sans-serif}#p4hud .g i{font-style:normal;width:18px;text-align:center}
#p4hud .g b{display:block;width:96px;height:9px;border-radius:6px;background:#ffffff26;overflow:hidden}#p4hud .g s{display:block;height:100%;border-radius:6px;text-decoration:none;transition:width .4s}
#p4hud .g.low b{animation:p4b .8s infinite}@keyframes p4b{50%{box-shadow:0 0 0 2px #ff4040}}
#p4hud .mo{font:800 13px sans-serif;color:#ffe27a;margin-top:2px}
#p4hud .dd{position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(10px + env(safe-area-inset-top));background:#000a;border:2px solid #ff4a4a;border-radius:12px;padding:6px 12px;text-align:center}
#p4hud .dd b{display:block;font:900 22px/1.1 sans-serif;color:#ff5a5a;letter-spacing:1px}#p4hud .dd span{font:700 12px sans-serif;color:#ddd}#p4hud .dd em{display:block;font-style:normal;color:#ffd23a;font-size:13px;min-height:2px}
#p4loc{position:absolute;left:50%;bottom:calc(74px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#000a;border:2px solid #ffffff40;border-radius:999px;padding:3px 14px;font:800 13px sans-serif;white-space:nowrap}
#p4bar{position:absolute;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:5px;background:#000a;padding:5px;border-radius:10px;pointer-events:auto}
#p4bar div{width:46px;height:46px;border:2px solid #ffffff40;border-radius:8px;display:grid;place-items:center;font-size:24px;position:relative;background:#ffffff10}#p4bar div.on{border-color:#ffd23a;box-shadow:0 0 6px #ffd23a}#p4bar div i{position:absolute;right:3px;bottom:1px;font:800 11px sans-serif;font-style:normal}
#p4pr{position:absolute;left:50%;top:62%;transform:translateX(-50%);background:#000c;border:2px solid #5de38a;border-radius:10px;padding:6px 14px;font:800 14px sans-serif;white-space:nowrap;opacity:0;transition:opacity .15s}
#p4pr.on{opacity:1}
#p4bag,#p4ask,#p4load{position:fixed;inset:0;z-index:40;background:#000c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:calc(8px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))}
#p4bag[hidden],#p4ask[hidden],#p4load[hidden]{display:none}
#p4bag h2{margin:0;font:900 22px sans-serif}#p4bag .tabs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
#p4bag .tabs button,#p4bag .row button,#p4ask button{font:800 14px sans-serif;color:#fff;background:#4a4f5a;border:2px solid #1c1c1c;border-radius:10px;padding:7px 12px}
#p4bag .tabs button.on{background:#f2b33a;color:#3a2400}
#p4bag .pane{width:min(94vw,620px);max-height:58vh;overflow:auto;background:#c6c6c6;border:3px solid #1c1c1c;border-radius:6px;padding:10px;color:#222}
#p4bag .cap{font:800 13px sans-serif;color:#333;margin-bottom:6px}
#p4bag .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:7px}
#p4bag .it{aspect-ratio:1;background:#8b8b8b;border:2px solid;border-color:#373737 #fff #fff #373737;display:grid;place-items:center;font-size:26px;position:relative}
#p4bag .it.lk{background:repeating-linear-gradient(45deg,#777 0 6px,#6c6c6c 6px 12px);opacity:.55;font-size:16px}#p4bag .it.sel{outline:3px solid #ffd84a}
#p4bag .wr{display:flex;align-items:center;gap:10px;padding:6px;border-bottom:1px solid #0002;font:700 14px sans-serif}#p4bag .wr i{font-style:normal;font-size:24px;width:40px;height:40px;display:grid;place-items:center;background:#8b8b8b;border-radius:6px}
#p4bag .sk{padding:6px 2px;border-bottom:1px solid #0002}#p4bag .sk b{font:800 14px sans-serif}#p4bag .sk small{color:#555;margin-left:6px}#p4bag .sk u{display:block;height:9px;border-radius:5px;background:#0002;margin-top:4px;text-decoration:none;overflow:hidden}#p4bag .sk u s{display:block;height:100%;background:#2fa84f;text-decoration:none}
#p4bag .info{min-height:20px;font:700 13px sans-serif;text-align:center;max-width:620px}
#p4bag .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#p4bag .zl{background:#2457a0!important}#p4bag .zl.ok{background:#e09a10!important;color:#3a2400!important}
#p4ask .bx{background:#20242c;border:3px solid #8a5cff;border-radius:16px;padding:18px 20px;max-width:420px;text-align:center}#p4ask h3{margin:0 0 6px;font:900 20px sans-serif}#p4ask p{margin:0 0 12px;font:600 14px/1.5 sans-serif;color:#ddd}#p4ask .bx>div{display:flex;gap:10px;justify-content:center}
#p4load{background:#05060a;transition:opacity .6s}#p4load b{font:900 22px sans-serif;color:#b8f4ff;text-shadow:0 0 12px #8a5cff}#p4load span{font:600 14px sans-serif;color:#aaa}
`;document.head.appendChild(st)}
function mkUI(){css();
 hud=document.createElement('div');hud.id='p4hud';hud.className='p4ui';hud.innerHTML=`<div class="gs"><div class="g" id="p4gw"><i>💧</i><b><s style="background:#4fb8ff"></s></b></div><div class="g" id="p4gf"><i>🍞</i><b><s style="background:#ffb34a"></s></b></div><div class="g" id="p4gs"><i>😴</i><b><s style="background:#b48aff"></s></b></div><div class="mo">💰 <span id="p4mo">0</span>원</div></div>
 <div class="dd"><b id="p4day">D-100</b><span id="p4clk">07:00</span><em id="p4star"></em></div><div id="p4loc"></div><div id="p4pr"></div><div id="p4bar"></div>`;document.body.appendChild(hud);
 prompt=$('p4pr');
 bag=document.createElement('div');bag.id='p4bag';bag.className='p4ui';bag.hidden=true;document.body.appendChild(bag);
 askEl=document.createElement('div');askEl.id='p4ask';askEl.className='p4ui';askEl.hidden=true;document.body.appendChild(askEl);
 $('p4bar').addEventListener('pointerdown',e=>{const d=e.target.closest('[data-i]');if(!d)return;e.stopPropagation();sel=+d.dataset.i;drawBar()})}
let sel=0;
function icOf(k){return k&&ITEMS[k]?ITEMS[k].ic:''}
function cntOf(k){const s=S.items.find(q=>q.k===k);return s?s.n:0}
function drawBar(){const b=$('p4bar');if(!b)return;const n=hotN();let h='';for(let i=0;i<n;i++){const k=S.hot[i];h+=`<div data-i="${i}" class="${i===sel?'on':''}">${icOf(k)}${k&&cntOf(k)>1?`<i>${cntOf(k)}</i>`:''}</div>`}b.innerHTML=h}
function drawHud(){const g=(id,v)=>{const e=$(id);e.querySelector('s').style.width=clamp(v,0,100)+'%';e.classList.toggle('low',v<20)};g('p4gw',S.wt);g('p4gf',S.fd);g('p4gs',S.sl);$('p4mo').textContent=S.money.toLocaleString();
 const d=Math.max(0,100-Math.floor(S.t/1440)),m=Math.floor(S.t%1440),hh=Math.floor(m/60),mm=Math.floor(m%60);$('p4day').textContent='D-'+d;$('p4clk').textContent=`${d===100?'1':101-d}일째 · ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;$('p4star').textContent='⭐'.repeat(S.star);
 $('p4loc').textContent='🚇 어나더 시티 중앙역 · '+(pl.z>-5?'승강장':pl.z>-17?'계단':pl.z>-31?'대합실':pl.z>-40?'개찰구 밖':'나가는 계단')}
function setLabels(on){const L={bBr:'상호작용',bPl:'사용',bSit:'앉기',bJ:'점프'};
 if(on){saved={};for(const id of['bBr','bPl','bSit','bJ','bL','bFly','bPet','dD','dU','zlTx'])if($(id))saved[id]=$(id).innerHTML;for(const id in L)if($(id))$(id).textContent=L[id];
  if($('bL'))$('bL').innerHTML='<b>L</b>구르기';if($('bFly'))$('bFly').innerHTML='<b>ZR</b>달리기';if($('bPet'))$('bPet').innerHTML='<b>R</b>🔒';if($('zlTx'))$('zlTx').textContent=S.zl&&ITEMS[S.zl]?ITEMS[S.zl].n:'빠른 사용';if($('dU'))$('dU').textContent='지도'}
 else for(const id in saved)if($(id))$(id).innerHTML=saved[id]}
function runLbl(){if($('bFly'))$('bFly').innerHTML='<b>ZR</b>'+(pl.run?'달리는 중':'달리기');if($('bFly'))$('bFly').classList.toggle('on',pl.run)}

/* --- 가방 --- */
function openBag(){bagOpen=true;bag.hidden=false;drawBag();B.tone('triangle',520,700,.08,.04)}
function closeBag(){bagOpen=false;bag.hidden=true;bagSel=null}
function drawBag(){const cap=bagCap();let pane='';
 if(bagTab==='wear'){pane=WEAR.map(([k,n])=>{const w=S.wear[k];return`<div class="wr"><i>${w?CLOTH[w].ic:'·'}</i><span>${n}: ${w?CLOTH[w].n:'<span style="color:#777">없음</span>'}</span></div>`}).join('')+`<p style="font:600 12px sans-serif;color:#444;margin:8px 2px 0">👕 옷을 입으면 주머니 칸이 늘어나요 — 후드티 +4 · 청바지 +2 · 에코백 +6 · 등산 배낭 +12<br>🚫 런닝·팬티 차림이면 시민들이 피하고 매점에서 물건을 안 팔아요</p>`}
 else if(bagTab==='skill'){pane=SK.map(([k,n,d])=>{const v=S.sk[k]||0,lv=Math.min(5,Math.floor(v/100)),p=lv>=5?100:v%100;return`<div class="sk"><b>${n} Lv.${lv}</b><small>${d}</small><u><s style="width:${p}%"></s></u></div>`}).join('')+`<p style="font:600 12px sans-serif;color:#444;margin:8px 2px 0">⭐ 자주 하는 행동이 저절로 자라요 (최대 5레벨)</p>`}
 else{const L=S.items.filter(q=>ITEMS[q.k]&&ITEMS[q.k].tab===bagTab);pane=`<div class="cap">주머니 ${S.items.length} / ${cap}칸 ${cap<=2?'· 맨손이라 두 손에 든 만큼만 들 수 있어요':''}</div><div class="grid">`;
  L.forEach(q=>{pane+=`<div class="it${bagSel===q.k?' sel':''}" data-k="${q.k}">${ITEMS[q.k].ic}${q.n>1?`<b style="position:absolute;right:3px;bottom:0;font:800 12px sans-serif;color:#fff;text-shadow:0 1px 0 #000">${q.n}</b>`:''}</div>`});
  for(let i=L.length;i<Math.max(cap,4);i++)pane+=`<div class="it${i>=cap?' lk':''}">${i>=cap?'🔒':''}</div>`;
  for(let i=Math.max(cap,4);i<8;i++)pane+='<div class="it lk">🔒</div>';pane+='</div>'}
 const it=bagSel&&ITEMS[bagSel];
 bag.innerHTML=`<h2>🎒 가방</h2><div class="tabs">${TABS.map(([k,n])=>`<button data-t="${k}" class="${k===bagTab?'on':''}">${n}</button>`).join('')}</div><div class="pane">${pane}</div>
 <div class="info">${it?`${it.ic} <b>${it.n}</b> — ${it.d||''}`:(bagTab==='wear'||bagTab==='skill'?'':'아이템을 한 번 누르면 정보, 한 번 더 누르면 하단 칸에 등록돼요')}</div>
 <div class="row">${bagTab!=='wear'&&bagTab!=='skill'?`<button class="zl${it&&it.zl?' ok':''}" data-a="zl">🎮 ZL 단축키 설정</button>`:''}<button data-a="x">닫기</button></div>`;
 bag.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{bagTab=b.dataset.t;bagSel=null;drawBag()});
 bag.querySelectorAll('.it[data-k]').forEach(d=>d.onclick=()=>{const k=d.dataset.k;if(bagSel===k){S.hot[sel]=k;drawBar();closeBag();B.tip(`✅ ${ITEMS[k].n} — ${sel+1}번 칸에 등록했어요`,1800);return}bagSel=k;drawBag()});
 bag.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='x')closeBag();else if(a==='zl'){if(!it){B.tip('👆 먼저 ZL에 넣을 먹을 것 · 마실 것을 한 번 눌러 골라요',2600);return}if(!it.zl){B.tip('⚠️ ZL에는 바로 먹고 마시는 것만 넣을 수 있어요',2200);return}S.zl=bagSel;setZL();closeBag();B.tip(`✅ ${it.n} — ZL 버튼에 등록했어요`,1800)}})}
function setZL(){if($('zlTx'))$('zlTx').textContent=S.zl&&ITEMS[S.zl]?ITEMS[S.zl].n:'빠른 사용'}

/* --- 확인 창 --- */
function ask(title,msg,btns){askEl.hidden=false;askEl.innerHTML=`<div class="bx"><h3>${title}</h3><p>${msg}</p><div>${btns.map((b,i)=>`<button data-i="${i}" style="${i===0?'background:#2fa84f':''}">${b[0]}</button>`).join('')}</div></div>`;askEl.querySelectorAll('button').forEach(b=>b.onclick=()=>{askEl.hidden=true;const f=btns[+b.dataset.i][1];if(f)f()})}
function askBack(){ask('🌀 우물 포탈','원래 세계(주민 마을 우물)로 돌아갈까요?<br><small>4부 진행 · 가방은 그대로 저장돼요</small>',[['돌아가기',()=>{B.exit()}],['더 있을래요',null]])}

/* ================= 행동 ================= */
function soon(m){B.tip(m,2800);B.tone('sine',440,520,.08,.03)}
let drinkT=0;
function drink(){if(performance.now()-drinkT<900)return;drinkT=performance.now();if(S.wt>=99){B.tip('💧 배가 출렁출렁… 더는 못 마시겠어요',1800);return}S.wt=Math.min(100,S.wt+20);B.tone('sine',300,500,.15,.05);B.tone('sine',420,640,.12,.04,.12);B.tip(`💧 꿀꺽꿀꺽… 수분 +20 (${Math.round(S.wt)}%)`,1600);drawHud()}
function gate(){B.tip('🚧 승차권을 대야 개찰구가 열려요 — 승차권을 구하는 방법은 여러 가지예요 (2~5단계)',3200);B.tone('square',300,220,.12,.04)}
function useHot(){const k=S.hot[sel];if(!k){B.tip('✋ 손에 든 게 없어요 — 가방에서 물건을 골라 하단 칸에 등록해요',2200);return}const it=ITEMS[k];if(it&&it.use)it.use();}
function useZL(){if(!S.zl||!ITEMS[S.zl]){B.tip('🎮 ZL은 비어 있어요 — 가방에서 먹을 것을 고르고 「ZL 단축키 설정」을 눌러요',2600);return}const it=ITEMS[S.zl];if(it.use)it.use()}
function act(){if(near){near.fn();return}B.tip('✋ 주변에 할 수 있는 게 없어요',1200)}
function dodge(){if(pl.dcd>0||!pl.g)return;pl.dash=.28;pl.dcd=1.1;B.tone('triangle',260,140,.12,.04)}


/* ================= 사람들 (3단계 앞당김: 엑스트라 시민 · 핵심 NPC · 전동차) ================= */
const GC={},MC={};
function gbox(w,h,d){const k=w+'_'+h+'_'+d;return GC[k]||(GC[k]=new THREE.BoxGeometry(w,h,d))}
function mcol(c){return MC[c]||(MC[c]=new THREE.MeshLambertMaterial({color:c}))}
const SKINS=[0xf1c9a5,0xe8b48a,0xd9a076,0xc58b5f,0xf6d5b8,0xa8714a],HAIRS=[0x16120f,0x2b1d14,0x4a3020,0x6b4a2a,0x1d1d1d,0x8c8c8c,0xb08850],
 TOPS=[0x2b3a55,0x3d3d3d,0xe8e8e8,0x7a1f2b,0x1f5a3a,0x5a4a8a,0xc98a2b,0x9ab0c8,0x222222,0xd65a6a,0x4f86c6],BOTS=[0x1f2633,0x2d2d2d,0x4a5568,0x3a3a5a,0x6b5a45,0x1a1a1a,0x8a8f99];
const pick=(a,r)=>a[Math.floor(r*a.length)%a.length];
const VC=new THREE.MeshLambertMaterial({vertexColors:true});
function mergeGeos(list){let nv=0,ni=0;for(const it of list){nv+=it.geo.attributes.position.count;ni+=it.geo.index?it.geo.index.count:it.geo.attributes.position.count}
 const hasC=list[0].color!=null,pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),uv=new Float32Array(nv*2),col=hasC?new Float32Array(nv*3):null,idx=new Uint32Array(ni);
 let vo=0,io=0;const v=new THREE.Vector3(),nm=new THREE.Matrix3(),c=new THREE.Color();
 for(const it of list){const g=it.geo,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;nm.getNormalMatrix(it.matrix);if(hasC)c.set(it.color);
  for(let i=0;i<P.count;i++){const o=(vo+i)*3;v.fromBufferAttribute(P,i).applyMatrix4(it.matrix);pos[o]=v.x;pos[o+1]=v.y;pos[o+2]=v.z;v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor[o]=v.x;nor[o+1]=v.y;nor[o+2]=v.z;if(U){uv[(vo+i)*2]=U.getX(i);uv[(vo+i)*2+1]=U.getY(i)}if(hasC){col[o]=c.r;col[o+1]=c.g;col[o+2]=c.b}}
  if(g.index){for(let i=0;i<g.index.count;i++)idx[io+i]=g.index.getX(i)+vo;io+=g.index.count}else{for(let i=0;i<P.count;i++)idx[io+i]=vo+i;io+=P.count}vo+=P.count}
 const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.BufferAttribute(pos,3));out.setAttribute('normal',new THREE.BufferAttribute(nor,3));out.setAttribute('uv',new THREE.BufferAttribute(uv,2));if(hasC)out.setAttribute('color',new THREE.BufferAttribute(col,3));out.setIndex(new THREE.BufferAttribute(idx,1));return out}
function partMesh(list){return new THREE.Mesh(mergeGeos(list.map(([w,h,d,c,x,y,z])=>({geo:gbox(w,h,d),matrix:new THREE.Matrix4().makeTranslation(x,y,z),color:c}))),VC)}
function mkPerson(o){const g=new THREE.Group(),sk=o.skin;
 const leg=[[.24,.66,.26,o.bot,0,-.33,0],[.26,.14,.32,o.shoe||0x222222,0,-.73,.03]];
 const legL=new THREE.Group(),legR=new THREE.Group();legL.position.set(-.13,.8,0);legR.position.set(.13,.8,0);legL.add(partMesh(leg));legR.add(partMesh(leg));g.add(legL,legR);
 const bd=[[.54,.22,.3,o.bot,0,.86,0],[.52,.66,.3,o.top,0,1.3,0]];if(o.coat)bd.push([.56,.36,.32,o.top,0,.86,0]);if(o.vest)bd.push([.54,.08,.31,0xf0e020,0,1.2,0]);if(o.apron)bd.push([.44,.62,.02,o.apron,0,1.12,.16]);if(o.tie)bd.push([.08,.4,.02,o.tie,0,1.36,.16]);if(o.collar)bd.push([.3,.08,.31,o.collar,0,1.6,0]);if(o.bag)bd.push([.4,.46,.16,o.bag,0,1.3,-.24]);
 g.add(partMesh(bd));
 const arm=[[.2,.5,.22,o.sleeve||o.top,0,-.25,0],[.18,.18,.2,sk,0,-.58,0]],armP=arm.concat(o.phone?[[.1,.16,.03,0x111111,0,-.66,.12]]:[]);
 const armL=new THREE.Group(),armR=new THREE.Group();armL.position.set(-.37,1.6,0);armR.position.set(.37,1.6,0);armL.add(partMesh(arm));armR.add(partMesh(armP));g.add(armL,armR);
 const hd=[[.46,.46,.46,sk,0,0,0],[.07,.07,.02,0x1a1010,-.1,.02,.235],[.07,.07,.02,0x1a1010,.1,.02,.235]],hs=o.hs||'short';
 if(hs!=='bald')hd.push([.48,.13,.48,o.hair,0,.2,0]);if(hs==='short'||hs==='long'||hs==='pony')hd.push([.48,.3,.1,o.hair,0,.06,-.2]);
 if(hs==='long')hd.push([.48,.5,.1,o.hair,0,-.1,-.22],[.08,.4,.4,o.hair,-.24,-.02,-.02],[.08,.4,.4,o.hair,.24,-.02,-.02]);if(hs==='pony')hd.push([.16,.36,.14,o.hair,0,-.06,-.3]);
 if(o.cap){hd.push([.5,.14,.5,o.cap,0,.28,0],[.5,.04,.2,o.cap,0,.22,.32]);if(o.capBand)hd.push([.51,.05,.51,o.capBand,0,.24,0])}
 if(o.beanie)hd.push([.5,.2,.5,o.beanie,0,.25,0]);if(o.beard)hd.push([.46,.18,.06,o.beard,0,-.15,.22]);if(o.glasses)hd.push([.36,.05,.02,0x222222,0,.04,.24]);
 const head=new THREE.Group();head.position.set(0,1.9,0);head.add(partMesh(hd));g.add(head);
 if(o.case){const c=new THREE.Group();c.position.set(.55,0,-.1);c.add(partMesh([[.36,.56,.22,o.case,0,.36,0],[.04,.34,.04,0x333333,0,.8,0]]));g.add(c);g.userData.case=c}
 Object.assign(g.userData,{legL,legR,armL,armR,head,phone:!!o.phone});g.scale.setScalar(o.sc||.92);return g}
function nameTag(txt,col){const t=cvTex(256,64,(c,W,H)=>{c.fillStyle='rgba(0,0,0,.62)';const w=c.measureText?0:0;c.beginPath();c.roundRect?c.roundRect(4,8,W-8,H-16,16):c.rect(4,8,W-8,H-16);c.fill();c.fillStyle=col||'#fff';c.font='bold 30px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2+1,W-16)});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.scale.set(1.6,.4,1);s.renderOrder=9;return s}
function zzzTag(){const t=cvTex(64,64,(c)=>{c.fillStyle='#fff';c.font='bold 40px sans-serif';c.fillText('z',8,52);c.font='bold 28px sans-serif';c.fillText('z',34,28)});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.scale.set(.5,.5,1);return s}

const NPCS=[];      // 핵심 NPC
const EXT=[];       // 엑스트라
const SEAT=[[-18,0,-4.35,0],[-6,0,-4.35,0],[6,0,-4.35,0],[18,0,-4.35,0],[-5,6,-21.75,0],[-3,6,-21.75,0],[3,6,-21.75,0],[5,6,-21.75,0]];
function hourNow(){return Math.floor((S.t%1440)/60)}
function placeY(p){const g=groundAt(p.x,p.z,p.y);if(g>-50)p.y=g}

function coreNPC(id,name,col,look,x,z,ry,talk,y0){const g=mkPerson(look);root.add(g);const tag=nameTag(name,col);tag.position.y=2.45/(look.sc||.92);g.add(tag);
 const n={id,name,g,x,z,y:y0||0,ry,talk,tag,home:[x,z,ry],mode:'idle',t:0,ph:Math.random()*6};placeY(n);g.position.set(n.x,n.y,n.z);g.rotation.y=ry;NPCS.push(n);return n}
function spawnCore(){
 coreNPC('gp','🧔 꼬질 할배','#ffd27a',{skin:0xdcae88,hair:0x9a9a9a,hs:'short',beanie:0x5b3a2a,beard:0xb8b8b8,top:0x6b5a45,coat:1,bot:0x4a4038,shoe:0x3a2a1a,sleeve:0x5e4f3c},-30.3,-3.2,Math.PI*.15,talkGP);
 coreNPC('st','👮 박 역무원','#8fd3ff',{skin:0xe8b48a,hair:0x1d1d1d,top:0x1d2f5a,bot:0x1d2f5a,collar:0x9cc6ea,tie:0x2fa84f,cap:0x1d2f5a,capBand:0x2fa84f,shoe:0x111111},7.6,-29.6,Math.PI,talkST,6);
 coreNPC('mn','🏪 매점 미나','#ff9db0',{skin:0xf6d5b8,hair:0x3a2416,hs:'pony',top:0xf4f4f4,apron:0xc8323a,bot:0x2d2d2d,shoe:0xffffff},-19.2,-23,0,talkMN,6);
 const gd=coreNPC('gd','💂 강 경비','#ffe066',{skin:0xc58b5f,hair:0x111111,top:0x2e3238,vest:1,bot:0x2e3238,cap:0x111111,shoe:0x111111,sc:1},20,-25,-Math.PI/2,talkGD,6);
 gd.route=[[20,-25],[18,-19.5],[-12,-19.5],[-20,-27.5],[-8,-28.8],[6,-26],[20,-25]];gd.ri=0;gd.mode='patrol';
 gd.zz=zzzTag();gd.zz.position.y=2.6;gd.zz.visible=false;gd.g.add(gd.zz);
 coreNPC('lf','📦 분실물 직원','#c8f0a0',{skin:0xf1c9a5,hair:0x4a3020,hs:'long',top:0xc9b38a,bot:0x4a5568,glasses:1,shoe:0x5a4030},-23.5,-27.4,Math.PI/2,talkLF,6);
 NPCS.find(n=>n.id==='gp').zz=(()=>{const z=zzzTag();z.position.y=2.2;z.visible=false;NPCS.find(n=>n.id==='gp').g.add(z);return z})()}

/* --- 핵심 NPC 행동 --- */
function npcUpd(dt){const h=hourNow();
 for(const n of NPCS){n.ph+=dt;const u=n.g.userData;
  if(n.id==='gd'){const sleep=h>=0&&h<5;if(sleep&&n.mode!=='sleep'){n.mode='sleep';n.x=22.6;n.z=-25.2}else if(!sleep&&n.mode==='sleep'){n.mode='patrol'}
   if(n.mode==='patrol'&&!n.talking){const [tx,tz]=n.route[n.ri];const dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);if(d<.3){n.ri=(n.ri+1)%n.route.length;n.wait=1.5+Math.random()*2}if(n.wait>0)n.wait-=dt;else{n.x+=dx/d*1.3*dt;n.z+=dz/d*1.3*dt;n.ry=lerpAng(n.ry,Math.atan2(dx,dz),Math.min(1,dt*6));n.walk=1}}
   n.zz.visible=n.mode==='sleep'}
  if(n.id==='gp'){const sl=h>=23||h<6;n.zz.visible=sl;n.sleep=sl}
  if(n.talking){const dx=pl.x-n.x,dz=pl.z-n.z;n.ry=lerpAng(n.ry,Math.atan2(dx,dz),Math.min(1,dt*8));n.walk=0}
  placeY(n);n.g.position.set(n.x,n.y,n.z);n.g.rotation.y=n.ry;
  const sw=n.walk?Math.sin(n.ph*7)*.55:0;u.legL.rotation.x=sw;u.legR.rotation.x=-sw;u.armL.rotation.x=-sw*.7;u.armR.rotation.x=sw*.7;
  if(n.id==='gp'){u.legL.rotation.x=u.legR.rotation.x=-Math.PI/2;n.g.position.y=n.y-.45+(n.sleep?0:Math.sin(n.ph*1.5)*.01);u.head.rotation.x=n.sleep?.5:0}
  if(n.id==='gd'&&n.mode==='sleep'){u.legL.rotation.x=u.legR.rotation.x=-Math.PI/2;n.g.position.y=n.y-.42;u.head.rotation.x=.45+Math.sin(n.ph*1.2)*.05}else if(n.id==='gd')u.head.rotation.x=0;
  n.walk=0;
  n.tag.visible=Math.hypot(pl.x-n.x,pl.z-n.z)<14}}
function nearNPC(){let best=null,bd=2.2;for(const n of NPCS){const d=Math.hypot(n.x-pl.x,n.z-pl.z);if(d<bd&&Math.abs(n.y-pl.y)<1.8){bd=d;best=n}}return best}

/* --- 대화창 --- */
let dlg=null,dlgQ=[],dlgN=null;
function dlgUI(){if(dlg)return;const st=document.createElement('style');st.textContent=`#p4dlg{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(94vw,640px);z-index:45;background:#14171ef0;border:3px solid #ffd27a;border-radius:16px;padding:12px 14px;display:flex;gap:12px;align-items:flex-start}#p4dlg[hidden]{display:none}
#p4dlg .pt{font-size:38px;line-height:1;width:52px;height:52px;display:grid;place-items:center;background:#ffffff14;border-radius:12px;flex:none}#p4dlg .bd{flex:1}#p4dlg b{display:block;font:900 15px sans-serif;margin-bottom:4px}#p4dlg p{margin:0;font:600 15px/1.5 sans-serif;color:#f2f2f2;min-height:44px}
#p4dlg .ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#p4dlg .ch button{font:800 13px sans-serif;color:#fff;background:#3b6fd6;border:2px solid #1c1c1c;border-radius:10px;padding:6px 10px}#p4dlg .ch button.nx{background:#4a4f5a}`;document.head.appendChild(st);
 dlg=document.createElement('div');dlg.id='p4dlg';dlg.className='p4ui';dlg.hidden=true;document.body.appendChild(dlg)}
function say(n,lines){dlgUI();dlgN=n;if(n)n.talking=1;dlgQ=lines.slice();dlgNext()}
function dlgNext(){const L=dlgQ.shift();if(!L){dlg.hidden=true;if(dlgN)dlgN.talking=0;dlgN=null;return}
 const [ic,nm,tx,ch]=L;dlg.hidden=false;dlg.innerHTML=`<div class="pt">${ic}</div><div class="bd"><b>${nm}</b><p>${tx}</p><div class="ch">${ch?ch.map((c,i)=>`<button data-i="${i}">${c[0]}</button>`).join(''):'<button class="nx" data-n="1">'+(dlgQ.length?'다음 ▶':'닫기')+'</button>'}</div></div>`;
 B.tone('sine',600+Math.random()*200,700,.04,.02);
 dlg.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();if(b.dataset.n){dlgNext();return}const c=ch[+b.dataset.i];dlgQ=[];if(c[1])c[1]();else dlgNext()})}

const ME=['🙂','나'];
const naked=()=>S.wear.top==='run'&&S.wear.bottom==='pants';
function talkGP(n){const G=['🧔','꼬질 할배'];S.q=S.q||{};
 if(n.sleep){say(n,[[...G,'드르렁… 쿨… (곤히 자고 있어요. 깨우지 말아요)']]);return}
 if(!S.q.gp0){S.q.gp0=1;saveS();say(n,[[...G,'어이쿠, 젊은이… 옷은 어디 두고 런닝 바람이야? 허허, 하늘에서 뚝 떨어진 얼굴이구먼.'],
  [...ME,'여, 여긴 어디예요? 정신을 차려 보니 승강장 바닥이었어요…'],
  [...G,'어나더 시티 중앙역이지. 요즘 전광판마다 그 미치광이 박사 얼굴뿐이야. 100일 뒤에 도시를 날려 버린다나…'],
  [...G,'잘 들어. 여기선 아무도 공짜로 안 줘. 목마르면 대합실 식수대, 배고프면… 쓰레기통도 뒤져 보고.'],
  [...G,'졸리면 여기 박스촌에서 자. 벤치에서 자다간 다 털려.'],
  [...G,'밖으로 나가려면 표가 있어야 해. 박 역무원 그 양반, 표 없으면 개미 한 마리도 안 보내 주지.',[['빵 좀 있으세요?',()=>say(n,[[...G,'나도 사흘째 굶는 중이야. …빵 하나만 구해다 주면 좋은 거 하나 알려 주지. 표에 관한 거야. 흐흐.']])],['고마워요, 할아버지',()=>say(n,[[...G,'고맙긴. 몸조심해. 저 경비 양반 눈에 띄지 말고.']])]]]]);return}
 const R=['배가 고프구먼… 빵 하나면 소원이 없겠어.','저 박사도 처음엔 나무 한 그루 꺾는 것도 아파하던 사람이었는데… 아, 아무것도 아니야.','밤에는 경비 양반이 경비실에서 졸아. 흐흐, 다들 아는 사실이지.','식수대 물은 공짜야. 목마를 땐 아끼지 말고 마셔.','출근 시간엔 사람이 많아서 정신이 없지. 그럴 때 지갑 잃어버리는 사람도 많고…'];
 say(n,[[...G,R[Math.floor(Math.random()*R.length)]]])}
function talkST(n){const G=['👮','박 역무원'];
 say(n,[[...G,'승차권 보여 주세요. …없어요? 표가 없으면 개찰구는 못 지나갑니다.'],[...G,naked()?'그리고 손님… 옷은 좀 입고 다니세요. 민원 들어와요.':'규칙은 규칙이에요.',[['돈이 하나도 없어요',()=>say(n,[[...G,'흠… 딱하네요. 역 청소라도 하면 일당은 드릴 수 있는데, 지금은 청소 도구를 정리하는 중이에요. 이따 다시 와 보세요. (아르바이트는 4단계에서 열려요)']])],['알겠어요',null]]]])}
function talkMN(n){const G=['🏪','매점 미나'];
 if(naked()){say(n,[[...G,'어머머! 손님, 옷부터 입고 오세요! 그런 차림으로는 아무것도 못 팔아요!'],[...G,'…박스 나르기 알바요? 옷 입고 오면 생각해 볼게요. 진짜로요!']]);return}
 say(n,[[...G,'어서 오세요! 생수 800원, 빵 1,200원, 컵라면 1,500원이에요. (구매는 4단계에서 열려요)']])}
function talkGD(n){const G=['💂','강 경비'];
 if(n.mode==='sleep'){say(n,[[...G,'으음… 쿨… (경비원이 의자에서 졸고 있어요)']]);return}
 say(n,[[...G,naked()?'흠… 수상한 차림이군. 거기 런닝 입은 친구, 사고 치지 마쇼.':'흠, 별일 없지?'],[...G,'소매치기 · 무임승차 · 물건 훔치기… 내 눈에 걸리면 바로 경비실행이야. 내가 지켜보고 있으니까.']])}
function talkLF(n){const G=['📦','분실물 직원'];
 say(n,[[...G,'분실물 센터입니다. 잃어버린 물건 찾으러 오셨어요?'],[...ME,'그게… 저는 가진 게 아예 없어서요.'],[...G,'어머, 그 차림으로…? 주인 없는 낡은 옷이 몇 벌 있긴 한데, 서류 정리가 끝나야 드릴 수 있어요. (옷 퀘스트는 4단계에서 열려요)']])}

/* --- 엑스트라 시민 --- */
let seed=1;const R1=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function randLook(){const r=R1,k=r();const o={skin:pick(SKINS,r()),hair:pick(HAIRS,r()),top:pick(TOPS,r()),bot:pick(BOTS,r()),shoe:pick([0x222222,0x5a3a20,0xffffff,0x333355],r()),hs:pick(['short','short','long','pony','bald','short'],r())};
 if(k<.3){o.top=pick([0x1f2633,0x2d2d2d,0x3a3f4a],r());o.collar=0xffffff;o.tie=pick([0x7a1f2b,0x2d6fb7,0x333333],r());o.bot=o.top;o.bag=r()<.5?0x2a2a2a:0}else if(k<.5){o.bag=pick([0x2d6fb7,0xc8323a,0x1f5a3a,0x5a4a8a],r())}else if(k<.62){o.case=pick([0x9a3040,0x30508a,0x444444],r())}else if(k<.75){o.coat=1}
 if(o.hs==='bald'&&r()<.6)o.cap=pick([0x222222,0xc8323a,0x2d6fb7],r());if(r()<.35)o.phone=1;o.sc=.86+r()*.12;return o}
const GATES=[-4.8,-1.6,1.6,4.8];
function routeIn(){const gx=GATES[Math.floor(R1()*4)],sx=(R1()-.5)*4.4;return[[(R1()-.5)*4,-55],[(R1()-.5)*4,-40.6],[gx,-33],[gx,-28.8],[sx,-17.6],[sx,-4.6],[(R1()-.5)*60,-1.5+R1()*3.5]]}
function routeOut(x0){const gx=GATES[Math.floor(R1()*4)],sx=(R1()-.5)*4.4;return[[x0,3.2],[x0*.5,1],[sx,-4.6],[sx,-17.6],[gx,-28.8],[gx,-33],[(R1()-.5)*4,-40.6],[(R1()-.5)*4,-55]]}
function addExt(path,mode,o){const g=mkPerson(randLook());root.add(g);const e={g,path,i:0,x:path[0][0],z:path[0][1],y:0,ry:0,mode,sp:1.1+R1()*.5,ph:R1()*6,wait:0,...(o||{})};
 if(e.y0!=null)e.y=e.y0;else{e.y=path[0][1]<-41?12:path[0][1]<-17?6:0}placeY(e);EXT.push(e);return e}
function remExt(e){root.remove(e.g);const i=EXT.indexOf(e);if(i>=0)EXT.splice(i,1)}
function target(){const h=hourNow();return(h>=7&&h<9)||(h>=18&&h<20)?16:h>=6&&h<23?9:2}
function seatFree(i){return!EXT.some(e=>e.seat===i)}
function sitDown(e,i){const s=SEAT[i];e.seat=i;e.x=s[0];e.z=s[2];e.ry=s[3];e.mode='sit';e.until=20+R1()*60}
let spawnT=0;
function extUpd(dt){spawnT-=dt;
 if(spawnT<=0){spawnT=1.6+R1()*2.5;const n=EXT.length,t=target();
  if(n<t){const r=R1();if(r<.55)addExt(routeIn(),'in');else if(r<.75){const up=r<.65,free=(up?[4,5,6,7]:[0,1,2,3]).filter(seatFree);if(free.length){const si=free[Math.floor(R1()*free.length)],q=SEAT[si];const e=addExt(routeIn().slice(0,up?4:6).concat([[q[0],q[2]+.7]]),'toSeat');e.seatWant=si}else addExt(routeIn(),'in')}else addExt(routeIn().slice(0,4).concat([[(R1()-.4)*30,-20-R1()*9]]),'wander')}}
 for(const e of EXT.slice()){const u=e.g.userData;e.ph+=dt;let walk=0;
  if(e.mode==='sit'){e.until-=dt;if(e.until<=0){e.seat=null;const sx=(R1()-.5)*4.4;e.path=e.y>3?[[e.x,e.z+.6],[GATES[Math.floor(R1()*4)],-28.8],[GATES[Math.floor(R1()*4)],-33],[(R1()-.5)*4,-40.6],[(R1()-.5)*4,-55]]:[[e.x,e.z+.8],[(R1()-.5)*50,-1.5+R1()*3]];e.i=0;e.mode=e.y>3?'out':'wait'}}
  else if(e.mode==='wait'||e.mode==='board'){if(e.mode==='board'){const [tx,tz]=e.path[e.i]||[e.x,3.4];const dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz);if(d<.25){remExt(e);continue}e.x+=dx/d*e.sp*dt;e.z+=dz/d*e.sp*dt;e.ry=Math.atan2(dx,dz);walk=1}else{e.ry=lerpAng(e.ry,0,dt*2)}}
  else if(e.wait>0)e.wait-=dt;
  else{const p=e.path[e.i];if(!p){if(e.mode==='in'){e.mode='wait'}else if(e.mode==='toSeat'&&e.seatWant!=null&&seatFree(e.seatWant)){sitDown(e,e.seatWant)}else if(e.mode==='toSeat'){e.mode=e.y>3?'wander':'wait';e.path=[];}else if(e.mode==='wander'){e.path=[[(R1()-.4)*30,-19-R1()*10],[(R1()-.4)*30,-19-R1()*10]];e.i=0;e.wait=1+R1()*4;e.left=(e.left||0)+1;if(e.left>3){e.mode='out';e.path=[[GATES[Math.floor(R1()*4)],-28.8],[GATES[Math.floor(R1()*4)],-33],[(R1()-.5)*4,-40.6],[(R1()-.5)*4,-55]]}}else remExt(e);continue}
   const dx=p[0]-e.x,dz=p[1]-e.z,d=Math.hypot(dx,dz);if(d<.3){e.i++;if(Math.abs(p[1]+28.8)<.1||Math.abs(p[1]+33)<.1){if(Math.hypot(pl.x-e.x,pl.z-e.z)<9)B.tone('sine',1320,1320,.05,.015)}}else{e.x+=dx/d*e.sp*dt;e.z+=dz/d*e.sp*dt;e.ry=lerpAng(e.ry,Math.atan2(dx,dz),Math.min(1,dt*8));walk=1}}
  if(e.mode!=='sit')placeY(e);else e.y=SEAT[e.seat][1];
  // 플레이어 비켜 가기
  const px=pl.x-e.x,pz=pl.z-e.z,pd=Math.hypot(px,pz);if(pd<.62&&Math.abs(pl.y-e.y)<1.2&&pd>.01){const k=(.62-pd);pl.x+=px/pd*k;pl.z+=pz/pd*k}
  const far=Math.hypot(e.x-pl.x,e.z-pl.z)>42;e.g.visible=!far;if(far)continue;
  e.g.position.set(e.x,e.y,e.z);e.g.rotation.y=e.ry;
  const sw=walk?Math.sin(e.ph*e.sp*6)*.5:0;
  if(e.mode==='sit'){u.legL.rotation.x=u.legR.rotation.x=-Math.PI/2;e.g.position.y=e.y+.45-.74*(e.g.scale.x/.92);u.armL.rotation.x=-.4;u.armR.rotation.x=u.phone?-1.3:-.4;u.head.rotation.x=.25}
  else{u.legL.rotation.x=sw;u.legR.rotation.x=-sw;u.armL.rotation.x=-sw*.7;const hasPh=u.phone;u.armR.rotation.x=hasPh?-1.25:sw*.7;u.head.rotation.x=hasPh?.35:0;if(u.case){u.armR.rotation.x=0;u.case.rotation.x=0}}}}

/* --- 전동차 --- */
let train=null;const TR={st:'away',t:30,x:140};
function mkTrain(){const g=new THREE.Group();const win=cvTex(256,128,(c,W,H)=>{c.fillStyle='#d9dee3';c.fillRect(0,0,W,H);c.fillStyle='#2fa84f';c.fillRect(0,H*.72,W,H*.1);c.fillStyle='#24384f';for(let i=0;i<3;i++)c.fillRect(14+i*82,H*.18,64,H*.38);c.fillStyle='#9aa4ae';c.fillRect(W*.44,H*.12,W*.12,H*.78)});
 const body=new THREE.MeshLambertMaterial({map:win,emissive:0x777777,emissiveMap:win}),end=new THREE.MeshLambertMaterial({color:0xc9cfd5,emissive:0x444444});
 for(let i=0;i<5;i++){const car=new THREE.Mesh(new THREE.BoxGeometry(19.4,3.1,2.9),[end,end,mcol(0xb9c0c7),mcol(0x333333),body,body]);car.position.set(i*20,1.55,0);g.add(car)}
 g.position.set(140,-1.3,6.75);root.add(g);return g}
function trainUpd(dt){if(!train)return;TR.t-=dt;
 if(TR.st==='away'&&TR.t<=0){TR.st='in';TR.x=140;chime();setTimeout(()=>{if(P4.on)B.tip('🔔 열차가 들어오고 있습니다. 안전선 밖으로 한 걸음 물러서 주세요.',3000)},400)}
 if(TR.st==='in'){TR.x+=(-40-TR.x)*Math.min(1,dt*.55);if(Math.abs(TR.x+40)<.4){TR.x=-40;TR.st='stop';TR.t=14;
   const n=target()>9?5+Math.floor(R1()*4):target()>3?2+Math.floor(R1()*3):Math.floor(R1()*2);for(let i=0;i<n;i++)addExt(routeOut(-30+R1()*60),'out');
   for(const e of EXT)if(e.mode==='wait'){e.mode='board';e.path=[[e.x,3.4]];e.i=0}}}
 if(TR.st==='stop'&&TR.t<=0){TR.st='out';TR.v=0;chime(1)}
 if(TR.st==='out'){TR.v=Math.min(16,(TR.v||0)+dt*3.2);TR.x-=TR.v*dt;if(TR.x<-160){TR.st='away';TR.t=70+R1()*40}}
 train.position.x=TR.x;train.visible=TR.st!=='away';
 if(TR.st!=='away'&&Math.abs(pl.z)<8&&pl.y<3){const sp=TR.st==='stop'?0:TR.st==='in'?Math.abs(-40-TR.x)*.55:TR.v;if(sp>1&&R1()<dt*6)B.tone('sawtooth',55+sp*3,45+sp*2,.25,.012)}}
function chime(dep){if(Math.abs(pl.z)>20&&pl.y>3)return;[659,523,587,392].forEach((f,i)=>B.tone('sine',dep?f*.9:f,dep?f*.9:f,.35,.03,i*.3))}

/* ================= 입력 · 프레임 ================= */
const P4=window.P4={on:false};
P4.btn=(k,down)=>{if(!P4.on)return;if(askEl&&!askEl.hidden)return;if(dlg&&!dlg.hidden){if(down&&k==='act'&&!dlg.querySelector('button[data-i]'))dlgNext();return}if(bagOpen&&k!=='bag')return;
 if(k==='run'){if(down){pl.run=!pl.run;runLbl()}return}
 if(!down)return;
 if(k==='bag')bagOpen?closeBag():openBag();else if(k==='act')act();else if(k==='use')useHot();else if(k==='zl')useZL();else if(k==='dodge')dodge();
 else if(k==='sit')soon('🪑 벤치 근처에서 X로 앉을 수 있어요 (2단계)');else if(k==='pet')B.tip('🔒 R(펫)은 도시에서 동물 친구를 사귀면 열려요 — 원래 세계의 펫은 우물 너머에서 기다리고 있어요',3200);
 else if(k==='map')B.tip('🗺️ 지도는 휴대폰을 구하면 볼 수 있어요',2000);else if(k==='prev'){sel=(sel+hotN()-1)%hotN();drawBar()}else if(k==='next'){sel=(sel+1)%hotN();drawBar()}
 else if(k==='craft')B.tip('🔨 4부에서는 블록 제작을 할 수 없어요 — 도시에서 구하거나 사야 해요',2400)};
P4.key=(code,down)=>{if(!P4.on)return false;if(code==='ShiftLeft'||code==='ShiftRight'){pl.run=!!down;runLbl();return true}if(!down)return false;
 if(code==='Escape'){if(dlg&&!dlg.hidden){dlgQ=[];dlgNext();return true}if(askEl&&!askEl.hidden){askEl.hidden=true;return true}if(bagOpen){closeBag();return true}return false}
 const m={KeyE:'bag',KeyI:'bag',KeyF:'act',KeyQ:'use',KeyZ:'zl',KeyC:'dodge',KeyM:'map',KeyR:'pet',KeyX:'sit'}[code];if(m){P4.btn(m,true);return true}
 if(/^Digit[1-6]$/.test(code)){const i=+code.slice(5)-1;if(i<hotN()){sel=i;drawBar()}return true}return false};
P4.dbg=()=>pl;P4.S=()=>S;
P4.busy=()=>bagOpen||(askEl&&!askEl.hidden)||(dlg&&!dlg.hidden);

let built=false,saveT=0,lastLbl='';
P4.enter=function(){if(!built){build();mkUI();av=mkAvatar();scene.add(av);spawnCore();train=mkTrain();built=true}
 S=loadS();S.in=1;pl.x=S.x;pl.y=S.y;pl.z=S.z;pl.ry=S.ry;pl.vy=0;pl.run=false;B.P.yaw=pl.ry+Math.PI;B.P.pitch=-.12;
 hud.hidden=false;setLabels(true);setZL();drawBar();drawHud();P4.on=true;saveS();
 const T=(m,ms,d)=>setTimeout(()=>{if(P4.on)B.tip(m,ms)},d);if(!S.intro){S.intro=1;saveS();setTimeout(()=>P4.on&&B.tip('…여긴 어디지? 지하철역…? 차가운 바닥에 누워 있었어요',3600),600);T('가방도, 장비도, 펫도 없어요… 런닝이랑 팬티뿐이에요!',3600,4400);T('💡 X: 상호작용 · ZR: 달리기 · 가방에서 4부 전용 가방과 능력을 볼 수 있어요',4600,8200);T('🚇 계단 위 대합실의 개찰구로 나가려면 승차권이 필요해요',4000,13000)}
 else B.tip('🚇 어나더 시티 중앙역으로 돌아왔어요',2200)};
P4.leave=function(){if(!P4.on)return;if(dlg&&!dlg.hidden){dlgQ=[];dlgNext()}S.x=pl.x;S.y=pl.y;S.z=pl.z;S.ry=pl.ry;S.in=0;saveS();P4.on=false;closeBag();if(askEl)askEl.hidden=true;hud.hidden=true;setLabels(false);if($('bFly'))$('bFly').classList.remove('on')};
P4.inside=()=>{try{const o=JSON.parse(localStorage.getItem(SKEY)||'null');return!!(o&&o.in)}catch(_){return false}};

const fv=new THREE.Vector3();
function update(dt){
 // 시간 · 생존
 const mul=pl.run&&pl.moving?1.6:1;S.t+=dt*1.2;                 // 실제 1초 = 게임 1.2분 (하루 20분)
 S.wt=Math.max(0,S.wt-dt*100/1200*mul);S.fd=Math.max(0,S.fd-dt*70/1200*mul);S.sl=Math.max(0,S.sl-dt*60/1200);
 if(pl.run&&pl.moving)S.sk.run=(S.sk.run||0)+dt*.25;
 // 이동
 const K=B.keys,j=B.joy,yaw=B.P.yaw;let f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-j.y,s=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+j.x;const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}
 let dx=-Math.sin(yaw)*f+Math.cos(yaw)*s,dz=-Math.cos(yaw)*f-Math.sin(yaw)*s;const mag=Math.hypot(dx,dz);
 let sp=(pl.run?5.6:3.2)*(S.sl<15?.75:1)*(S.fd<10?.8:1);
 if(pl.dash>0){pl.dash-=dt;sp=9;if(mag<.1){dx=Math.sin(pl.ry);dz=Math.cos(pl.ry)}else{dx/=mag;dz/=mag}}else if(mag>1){dx/=mag;dz/=mag}
 if(pl.dcd>0)pl.dcd-=dt;
 pl.moving=mag>.08||pl.dash>0?1:0;
 const nx=pl.x+dx*sp*dt,nz=pl.z+dz*sp*dt,top=pl.y+PH;
 const st=pl.g?.55:.08;if(!boxHit(nx,pl.z,pl.y,top,st))pl.x=nx;if(!boxHit(pl.x,nz,pl.y,top,st))pl.z=nz;
 if(pl.moving&&pl.dash<=0)pl.ry=lerpAng(pl.ry,Math.atan2(dx,dz),Math.min(1,dt*12));
 // 점프 · 중력
 if((K.Space||B.jump)&&pl.g){pl.vy=5.2;pl.g=false;B.tone('triangle',300,420,.08,.025)}
 pl.vy-=16*dt;let ny=pl.y+pl.vy*dt;const c=ceilAt(pl.x,pl.z,pl.y);if(pl.vy>0&&ny+PH>c){ny=c-PH;pl.vy=0}
 const g=groundAt(pl.x,pl.z,Math.max(ny,pl.y));
 if(ny<=g){pl.y=g;pl.vy=0;pl.g=true}else if(pl.g&&pl.vy<=0&&pl.y-g<.6){pl.y=g;pl.vy=0}else{pl.y=ny;pl.g=false}
 if(pl.y<-20){pl.x=26;pl.y=0;pl.z=0;pl.vy=0}
 // 출구 (지금은 개찰구가 막고 있어요)
 if(pl.z<-53&&pl.y>11)B.tip('☀️ 지상 도심은 2스테이지에서 열려요!',2000);
 // 상호작용 찾기
 npcUpd(dt);extUpd(dt);trainUpd(dt);
 near=null;let bd=9;const fx=Math.sin(pl.ry),fz=Math.cos(pl.ry);for(const o of INT){const ddx=o.x-pl.x,ddz=o.z-pl.z,d=Math.hypot(ddx,ddz);if(d>o.r||Math.abs(o.y-pl.y)>1.6)continue;const sc=d-(d>.01?(ddx*fx+ddz*fz)/d:1)*.6;if(sc<bd){bd=sc;near=o}}
 {const nn=nearNPC();if(nn&&(!near||Math.hypot(nn.x-pl.x,nn.z-pl.z)<Math.hypot(near.x-pl.x,near.z-pl.z)+.4))near={x:nn.x,z:nn.z,label:'대화 — '+nn.name.replace(/^\S+\s/,''),fn:()=>nn.talk(nn)}}
 const lb=near?'✖ X · '+near.label:'';if(lb!==lastLbl){lastLbl=lb;prompt.textContent=lb;prompt.classList.toggle('on',!!lb)}
 // 경고
 if(S.wt<1||S.fd<1){if(!update.w||performance.now()-update.w>9000){update.w=performance.now();B.tip(S.wt<1?'💧 목이 너무 말라요! 대합실 식수대에서 물을 마셔요':'🍞 배가 너무 고파요… 먹을 것을 구해야 해요',3000)}}
 saveT+=dt;if(saveT>5){saveT=0;S.x=pl.x;S.y=pl.y;S.z=pl.z;S.ry=pl.ry;saveS()}
}
function lerpAng(a,b,t){let d=b-a;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return a+d*t}
function animAv(dt){const u=av.userData;pl.ph+=dt*(pl.moving?(pl.run?11:7):0);const sw=pl.moving?Math.sin(pl.ph)*(pl.run?.9:.6):0,k=Math.min(1,dt*10);
 u.legL.rotation.x+=(sw-u.legL.rotation.x)*k;u.legR.rotation.x+=(-sw-u.legR.rotation.x)*k;u.armL.rotation.x+=(-sw*.8-u.armL.rotation.x)*k;u.armR.rotation.x+=(sw*.8-u.armR.rotation.x)*k;
 av.position.set(pl.x,pl.y+(pl.moving&&pl.g?Math.abs(Math.sin(pl.ph))*.05:0),pl.z);av.rotation.y=pl.ry;av.rotation.x=pl.dash>0?.35:0}
function camUpd(){B.P.pitch=clamp(B.P.pitch,-1.15,.85);const yaw=B.P.yaw,pit=B.P.pitch;fv.set(-Math.sin(yaw)*Math.cos(pit),Math.sin(pit),-Math.cos(yaw)*Math.cos(pit));
 const hx=pl.x,hy=pl.y+1.6,hz=pl.z;let d=3.2;for(let t=.3;t<=3.2;t+=.1){if(inSolid(hx-fv.x*t,hy-fv.y*t+.25,hz-fv.z*t)){d=Math.max(.35,t-.25);break}}
 cam.position.set(hx-fv.x*d,hy-fv.y*d+.25,hz-fv.z*d);cam.rotation.set(pit,yaw,0);av.visible=d>.6;
 const a=innerWidth/innerHeight;if(Math.abs(cam.aspect-a)>.001){cam.aspect=a;cam.updateProjectionMatrix()}}
let hudT=0;
P4.frame=function(dt){if(!P4.on)return;
 if(!B.paused&&!P4.busy())update(dt);
 animAv(dt);camUpd();if(swirl){swirl.rotation.z+=dt*1.5}
 hudT+=dt;if(hudT>.25){hudT=0;drawHud()}
 B.renderer.render(scene,cam)};
})();
