/* 월드 오브 블록크래프트 · 4부 「어나더 월드 — D-100」
   1스테이지 「중앙역 탈출」 — 복셀 스킨 캐릭터 · 복셀 역 · NPC 퀘스트 · 아르바이트 · 소매치기 · 개찰구 · 역무실 잠입 */
(function(){
'use strict';
const B=window.BW4,BW=B;if(!B||window.P4)return;const THREE=B.THREE;
const SKEY='blockworld-p4';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const rnd=(i)=>{const s=Math.sin(i*127.1)*43758.5453;return s-Math.floor(s)};
const hex=n=>typeof n==='string'?n:'#'+(n>>>0).toString(16).padStart(6,'0');
function shd(c,k){c=hex(c);const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return`rgb(${f(r)},${f(g)},${f(b)})`}

/* ================= 아이템 · 옷 ================= */
const ITEMS={
 water:{n:'생수',ic:'💧',tab:'food',zl:1,d:'수분 +44',use(){eat('water',{wt:40},'꿀꺽꿀꺽… 시원해요!')}},
 cola:{n:'콜라',ic:'🥤',tab:'food',zl:1,d:'수분 +33 · 피로감 회복 +8',use(){eat('cola',{wt:30,sl:8},'치익— 톡 쏘는 콜라! 정신이 번쩍!')}},
 cider:{n:'사이다',ic:'🍾',tab:'food',zl:1,d:'수분 +38',use(){eat('cider',{wt:35},'캬~ 속이 뻥 뚫려요!')}},
 coffee:{n:'캔커피',ic:'☕',tab:'food',zl:1,d:'수분 +11 · 피로감 회복 +20',use(){eat('coffee',{wt:10,sl:20},'달달한 캔커피… 눈이 번쩍 떠져요!')}},
 latte:{n:'카페라떼',ic:'☕',tab:'food',zl:1,d:'수분 +22 · 피로감 회복 +30',use(){eat('latte',{wt:20,sl:30},'고소한 라떼 한 모금… 머리가 맑아져요')}},
 gimbap:{n:'김밥',ic:'🍙',tab:'food',zl:1,d:'배고픔 +44',use(){eat('gimbap',{fd:40},'꼭꼭 씹어 먹는 김밥 한 줄!')}},
 chicken:{n:'치킨 반 마리',ic:'🍗',tab:'food',zl:1,d:'배고픔 +82 · 기력 회복',use(){S.mp=100;eat('chicken',{fd:75},'바삭바삭! 이 맛에 살지!')}},
 pas:{n:'파스',ic:'🩹',tab:'food',d:'HP +40 · 쑤시는 데 붙여요',use(){if(!takeItem('pas'))return;hpmp();S.hp=Math.min(100,S.hp+40);sfx('relief');B.tip('🩹 화끈— 파스를 붙였어요 (HP +40)',1800);drawOrbs();saveS()}},
 vitB:{n:'비타민B',ic:'💊',tab:'food',d:'복용 후 7일(168시간) 동안 매시간 HP +6 — HP가 가득일 땐 쉬어요 · 중복 복용 불가',use(){vitUse('b')}},vitC:{n:'비타민C',ic:'🍊',tab:'food',d:'복용 후 7일(168시간) 동안 매시간 기력 +8 — 기력이 가득일 땐 쉬어요 · 중복 복용 불가',use(){vitUse('c')}},diet:{n:'마흔자로',ic:'💉',tab:'food',d:'다이어트약 — 7일(168시간) 동안 배고픔이 절반 속도로 줄어요 · 중복 복용 불가',use(){vitUse('d')}},
 vita:{n:'비타민 음료',ic:'🧃',tab:'food',zl:1,d:'수분 +22 · 기력 가득 · 피로감 회복 +10',use(){S.mp=100;eat('vita',{wt:20,sl:10},'상큼! 기운이 솟아요')}},
 flower:{n:'작은 꽃다발',ic:'💐',tab:'clue',d:'누군가에게 선물하면 좋아할지도?'},
 bread:{n:'빵',ic:'🍞',tab:'food',zl:1,d:'배고픔 +33 · 꼬질 할배가 찾던 그것',use(){eat('bread',{fd:30},'냠냠… 살 것 같아요!')}},
 ramen:{n:'컵라면',ic:'🍜',tab:'food',zl:1,d:'배고픔 +50 · 수분 +11',use(){eat('ramen',{fd:45,wt:10},'후루룩! 국물까지 싹!')}},
 jphoto:{n:'김정기의 낡은 사진',ic:'🖼️',tab:'clue',d:'제로 연구소 사람들과 찍은 사진 · 뒷면에 「꼬질 형님께 — 정기」 · 할배에게 전해 주자'},
 gukbap:{n:'급식소 국밥',ic:'🍲',tab:'food',zl:1,d:'배고픔 +55 · 수분 +11 · 무료 급식소의 따끈한 한 그릇',use(){eat('gukbap',{fd:50,wt:10},'후후 불어 가며 한 그릇 뚝딱!')}},
 lunch:{n:'역무원 도시락',ic:'🍱',tab:'food',zl:1,d:'배고픔 +66 · 누군가의 점심…',use(){eat('lunch',{fd:60},'맛있지만… 조금 미안해요')}},
 crumb:{n:'먹다 남은 빵',ic:'🥖',tab:'food',zl:1,d:'배고픔 +13 · 쓰레기통에서 나왔어요',use(){eat('crumb',{fd:12},'우물우물… 그래도 배는 조금 차요');if(Math.random()<.25){S.wt=Math.max(0,S.wt-10);B.tip('🤢 배가 살살 아파요… 수분 -10',2200)}}},
 ticket:{n:'지하철 승차권',ic:'🎫',tab:'clue',hot:1,d:'개찰구 앞에서 사용(B) 또는 상호작용(X) — 1회용',use(){const i=FLAPS.findIndex(f=>Math.hypot(f.position.x-pl.x,f.position.z-pl.z)<2.6&&Math.abs(pl.y-6)<2);if(S.zone!=='plaza'&&i>=0)gate(i);else B.tip('🎫 개찰구 앞에서 써야 해요',1600)}},
 pass:{n:'김정기의 정기권',ic:'🪪',tab:'clue',d:'할배의 옛 동료 이름이 적힌 정기권 · 개찰구 통과'},
 note:{n:'할배의 쪽지',ic:'📝',tab:'clue',d:'“이 사람에게 김정기의 신분증을 내주시오 — 꼬질”'},
 jug:{n:'빈 물통',ic:'🪣',tab:'tool',hand:1,d:'퀘스트 도구 · 손에 들고 분수대 옆에서 L/R — 물 담기'},jugF:{n:'물 담긴 물통',ic:'💧',tab:'tool',hand:1,d:'퀘스트 도구 · 손에 들고 텐트촌 공용 물통 옆에서 L/R — 붓기'},bag:{n:'김씨의 침낭',ic:'🛌',tab:'clue',d:'불량배에게서 되찾은 침낭'},resid:{n:'임시 거주 확인증',ic:'📄',tab:'clue',d:'불심검문 통과'},meter:{n:'제이의 측정기',ic:'📻',tab:'tool',d:'방사능 측정기'},token:{n:'Z-LAB 출입 토큰',ic:'🪙',tab:'clue',d:'분수대 바닥에서 찾은 토큰'},memo:{n:'김정기의 수첩',ic:'📓',tab:'clue',d:'「제어기는 셋으로 나뉘어 있다…」'},ctrl:{n:'제어기 부품 1/3',ic:'🧊',tab:'clue',d:'닥터 제로 핵폭탄 제어기의 부품'},pass2:{n:'공사 인부 출입증',ic:'🪖',tab:'clue',d:'지하차도 공사장 출입 · 윤 순경이 마련해 줬어요'},shift:{n:'경비 교대표',ic:'🗒️',tab:'clue',d:'공사장 야간 경비 교대 — 새벽 2시~2시 20분 공백'},blueprint:{n:'냉각 배관 설계도',ic:'🗺️',tab:'clue',d:'B-3 「심장」 냉각 밸브 4개의 위치'},pledge:{n:'비밀유지 서약서',ic:'📄',tab:'clue',d:'봉 대리가 돌린 서약서 · 발주처 「제로냉동설비 · 담당 장○○」'},sched:{n:'공정표 사진',ic:'📸',tab:'clue',d:'현장 화이트보드 · 준공 130일째 → 100일째로 앞당김'},parka:{n:'현장 방한 파카',ic:'🧥',tab:'tool',d:'곽 반장이 준 낡은 파카 · 가방에 있으면 밤 공사장 체온이 절반만 떨어져요'},hotpack:{n:'핫팩',ic:'🔥',tab:'food',zl:1,d:'밤 공사장에서 체온 +25 · 90초 동안 체온이 덜 떨어져요',use(){if(!CSN.on){B.tip('🔥 지금은 안 추워요 — 밤 공사장에서 써요',1600);return}if(!takeItem('hotpack'))return;CSN.temp=Math.min(100,CSN.temp+25);CSN.hot=90;sfx('item');B.tip('🔥 핫팩을 탁탁 흔들었다 — 따끈따끈! 체온 +25',2000);drawBar();saveS()}},odeng:{n:'어묵 꼬치',ic:'🍢',tab:'food',zl:1,d:'배고픔 +16 · 밤 공사장에서 체온 +20',use(){const c=CSN.on;eat('odeng',{fd:15},c?'후후… 뜨끈한 어묵! 체온 +20':'쫄깃쫄깃 어묵 꼬치!');if(c)CSN.temp=Math.min(100,CSN.temp+20)}},b3key:{n:'B-3 출입 카드',ic:'💳',tab:'clue',d:'B-3 제한구역(제로냉동설비) 출입 카드 — 철문 카드키 리더기에 찍어요'},radio:{n:'윤 순경의 무전기',ic:'📡',tab:'clue',d:'밤마다 윤 순경에게 공사장 상황을 보고해요'},can:{n:'빈 캔',ic:'🥫',tab:'clue',d:'고물상 30원'},paper:{n:'폐지',ic:'📰',tab:'clue',d:'고물상 20원'},
 onigiri:{n:'삼각김밥',ic:'🍙',tab:'food',zl:1,d:'배고픔 +33',use(){eat('onigiri',{fd:30},'참치마요 최고!')}},
 idcard:{n:'김정기의 신분증',ic:'🪪',tab:'clue',d:'할배의 옛 동료 · 전 역무원 김정기의 낡은 신분증 · 꼬질 할배에게 가져다주자'},
 key:{n:'역무실 열쇠',ic:'🗝️',tab:'tool',hand:1,d:'밤에 잠긴 역무실 문을 열 수 있어요'},
 tongs:{n:'쓰레기 집게',ic:'🥢',tab:'tool',hand:1,d:'손에 들고 L/R — 허리 안 굽히고 2.6m 안의 쓰레기 · 캔 · 폐지를 집어요'},
 flash:{n:'손전등',ic:'🔦',tab:'tool',hand:1,d:'손에 들고 L/R — 켜고 끄기 · 밤길과 어두운 곳을 비춰요'},
 stick:{n:'나무 막대기',ic:'🪵',tab:'tool',hand:1,cls:'sub',wp:{dmg:1,r:1.9,mp:10,dur:.45},d:'보조무기 · 왼손(L) — 가볍고 빠르게 휘둘러요 (공격 1 · 기력 10)'},
 pipe:{n:'쇠파이프',ic:'🔧',tab:'tool',hand:1,cls:'main',wp:{dmg:2,r:2.1,mp:16,dur:.55},d:'주무기 · 오른손(R) — 묵직하게 내려치기 (공격 2 · 기력 16)'},
 lumber:{n:'공사장 각목',ic:'🪵',img:1,tab:'tool',hand:1,cls:'2h',wp:{dmg:4,r:2.6,mp:30,dur:1.05},d:'양손무기 · 오른손(R) — 두 손으로 크게 내려쳐요 (공격 4 · 느림 · 기력 30) · 들면 왼손은 못 써요'},
 brief:{n:'서류가방',ic:'💼',tab:'tool',hand:1,d:'도구 · L/R 아무 손에나 — 손에 들면 주머니 +6 · 정장 · 구두와 함께면 어엿한 직장인 차림'},
 chain:{n:'쇠사슬',ic:'⛓️',tab:'tool',hand:1,cls:'main',wp:{dmg:3,r:2.7,mp:20,dur:.6},d:'주무기 · 오른손(R) — 쇠사슬 대장의 무기. 넓게 휘감아 쳐요 (공격 3 · 사거리 김 · 기력 20)'},
 ledger:{n:'후크의 비밀 장부',ic:'📒',tab:'clue',d:'「제로냉동설비 — 매달 300만 원 · 할렘 통행 보장」 · 서지안 기자에게 보여 주면?'},
 tlog:{n:'냉동트럭 운행일지',ic:'📋',tab:'clue',d:'프레스 고철장에서 나온 일지 — 「03:00 배수로 철문 출발 · 03:20 할렘 고철장 앞 정차 (운전수 하차 · 짐 싣기 약 15분) · 이후 지하차도 공사장 B-3」 — 🗺️ 지도에 정차 위치 표시'},
 pglove:{n:'스칼렛의 글러브 (오른손)',ic:'🥊',tab:'tool',hand:1,cls:'main',wp:{dmg:3,r:1.7,mp:8,dur:.34},d:'오른손(R) · THE PIT 챔피언의 증표 — 빠르고 묵직한 주먹 (공격 3 · 기력 8) · 왼손 글러브와 함께 끼면 양손 연타!'},pgloveL:{n:'스칼렛의 글러브 (왼손)',ic:'🥊',tab:'tool',hand:1,cls:'sub',wp:{dmg:3,r:1.7,mp:8,dur:.3},d:'왼손(L) · 빠른 잽 (공격 3 · 기력 8) · 오른손 글러브와 함께 끼면 양손 연타!'},
 dkey:{n:'배수로 철문 열쇠',ic:'🗝️',tab:'clue',d:'크로우에게서 얻은 열쇠 — 폐호텔 뒤 배수로 철문 → 지하차도 공사장으로 이어진다는데…'},
 bat:{n:'알루미늄 배트',ic:'🏏',tab:'tool',hand:1,cls:'main',ill:1,wp:{dmg:3,r:2.3,mp:18,dur:.6},d:'🕶️ 불법 유통 · 주무기 — 묵직한 풀스윙 (공격 3 · 기력 18) · 경찰 앞에서 들면 수배!'},
 baton:{n:'삼단봉',ic:'🦯',tab:'tool',hand:1,cls:'main',ill:1,wp:{dmg:2,r:2,mp:9,dur:.38},d:'🕶️ 불법 유통 · 주무기 — 빠른 연타 (공격 2 · 빠름 · 기력 9)'},
 knuckle:{n:'너클',ic:'🥊',tab:'tool',hand:1,cls:'main',ill:1,wp:{dmg:2,r:1.6,mp:7,dur:.36},d:'🕶️ 불법 유통 · 주먹 강화 — 아주 빠른 주먹 (공격 2 · 기력 7)'},
 taser:{n:'전기충격기',ic:'⚡',tab:'tool',hand:1,cls:'main',ill:1,wp:{dmg:1,r:1.5,mp:14,dur:.45,stun:1.6},d:'🕶️ 불법 유통 · 맞은 상대가 1.6초 감전돼 꼼짝 못 해요 (공격 1 · 기력 14)'},
 lid:{n:'쓰레기통 뚜껑',ic:'🛡️',tab:'tool',hand:1,cls:'shield',d:'방패 · 왼손(L) — 누르면 1.2초 동안 막기 (기력 6) · 막으면 피해 75% 감소'},
 umb:{n:'우산',ic:'☂️',tab:'tool',hand:1,d:'손에 들고 L/R — 펴고 접기 · 펴면 비를 맞아도 덜 지쳐요'},
 sjcard:{n:'서지안 기자의 명함',ic:'📇',tab:'clue',d:'누리미디어 사회부 · 지하차도 심층 취재 중 · 「뭐든 찾으면 연락해요」'},
 vbadge:{n:'누리미디어 방문증',ic:'🪪',tab:'clue',d:'오늘 하루 누리미디어 사옥 위층 출입 가능'},
 wallet:{n:'남의 지갑',ic:'👛',tab:'clue',d:'주인 신분증이 들어 있어요 · 분실물 센터에 맡길 수 있어요'}
};
const CLOTH={suit:{n:'정장 재킷',ic:'🤵',cap:4},slacks:{n:'정장 바지',ic:'👖',cap:2},shoes:{n:'검정 구두',ic:'👞',cap:0},brief:{n:'서류가방',ic:'💼',cap:6},run:{n:'흰 런닝',ic:'🎽',cap:0},pants:{n:'사각 팬티',ic:'🩲',cap:0},hood:{n:'낡은 후드티',ic:'🧥',cap:4},jeans:{n:'낡고 찢어진 청바지',ic:'👖',cap:2},slip:{n:'슬리퍼',ic:'🩴',cap:0},track:{n:'트레이닝복 상의',ic:'🏃',cap:2},trackp:{n:'트레이닝복 바지',ic:'👖',cap:2},dobok:{n:'도복 상의',ic:'🥋',cap:0},dobokp:{n:'도복 바지',ic:'🥋',cap:0},hawaii:{n:'하와이안 셔츠',ic:'🌺',cap:2},shorts:{n:'반바지',ic:'🩳',cap:2}};
const TABS=[['food','🍞 먹을 것'],['tool','🔧 도구'],['wear','👕 옷'],['clue','📜 단서'],['skill','⭐ 능력']];
const SK=[['run','🏃 체력','달리기 · 계단 오르기'],['hand','🤏 손재주','소매치기 · 슬쩍하기'],['talk','💬 말솜씨','대화 · 설득'],['work','🛠️ 노동','아르바이트'],['good','🌱 선행','쓰레기 줍기 · 착한 일']];
const WEAR=[['head','머리'],['top','상의'],['bottom','하의'],['feet','신발'],['bag','가방']];

function fresh(){return{v:1,in:1,x:26,y:0,z:0,ry:-Math.PI/2,t:7*60,wt:60,fd:50,sl:70,money:0,items:[],hot:[null,null,null,null],zl:null,
 wear:{head:null,top:'run',bottom:'pants',feet:null,bag:null},sk:{run:0,hand:0,talk:0,work:0,good:0},star:0,stage:1,intro:0,q:{},job:null,hotMoney:0,stl:{},warn:0,exitBy:null}}
let S=null;
function loadS(){try{const o=JSON.parse(localStorage.getItem(SKEY)||'null');if(o&&o.v===1){const f=fresh();const r=Object.assign(f,o);r.q=r.q||{};r.stl=r.stl||{};r.sk=Object.assign(fresh().sk,r.sk||{});return r}}catch(_){}return fresh()}
function saveS(){if(!S)return;try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(_){}}
function bagCap(){let c=2;for(const k in S.wear){const w=S.wear[k];if(w&&CLOTH[w])c+=CLOTH[w].cap||0}return c}
function hotN(){return S.wear.bag?6:4}
const isClue=k=>ITEMS[k]&&(ITEMS[k].tab==='clue'||ITEMS[k].tab==='tool');const hotOK=k=>ITEMS[k]&&(!isClue(k)||ITEMS[k].hot||ITEMS[k].tab==='clue');
function usedSlots(){return S.items.filter(q=>!isClue(q.k)).length}
function cnt(k){const s=S.items.find(q=>q.k===k);return s?s.n:0}
function has(k){return cnt(k)>0}
function addItem(k,n,quiet){n=n||1;const s=S.items.find(q=>q.k===k);if(s){s.n+=n}else{if(!isClue(k)&&usedSlots()>=bagCap()){B.tip(`🎒 주머니가 꽉 찼어요 (${bagCap()}칸) — 옷을 입으면 주머니가 늘어나요`,2600);return false}S.items.push({k,n})}
 if(!quiet)B.tip(`${ITEMS[k].ic} ${ITEMS[k].n} +${n}`,1600);getPop(ITEMS[k].ic,`${ITEMS[k].n}${n>1?' ×'+n:''}`,'획득!',k);sfx('item');if(hotOK(k)&&!S.hot.includes(k)){const i=S.hot.indexOf(null);if(i>=0&&i<hotN())S.hot[i]=k}drawBar();saveS();return true}
function takeItem(k,n){n=n||1;const s=S.items.find(q=>q.k===k);if(!s)return false;s.n-=n;if(s.n<=0){S.items.splice(S.items.indexOf(s),1);S.hot=S.hot.map(h=>h===k?null:h);if(S.zl===k){S.zl=null;setZL()}if(S.lq===k){S.lq=null;setZL()}const H=hands();for(const sd of['L','R'])if(H[sd]===k){H[sd]=null;setZL()}}if(S.stl&&S.stl[k])S.stl[k]=Math.min(S.stl[k],cnt(k));drawBar();return true}
const VIT={b:{k:'vitB',h:168,nm:'비타민B',fx:'매시간 HP +6'},c:{k:'vitC',h:168,nm:'비타민C',fx:'매시간 기력 +8'},d:{k:'diet',h:168,nm:'마흔자로',fx:'배고픔이 천천히 줄어요'}};
const bufOn=k=>!!(S&&S.buf&&S.buf[k]&&S.t<S.buf[k]);
function vitUse(k){const V=VIT[k];S.buf=S.buf||{};if(bufOn(k)){const left=Math.ceil((S.buf[k]-S.t)/60);B.tip(`${ITEMS[V.k].ic} ${V.nm} 효과가 아직 ${left}시간 남았어요 — 겹쳐 먹어도 효과는 늘지 않아요`,2200);return}if(!takeItem(V.k))return;S.buf[k]=S.t+V.h*60;if(k!=='d')S.buf[k+'h']=Math.floor(S.t/60);sfx('gulp');B.tip(`${ITEMS[V.k].ic} ${V.nm} 복용! ${V.h/24}일 동안 ${V.fx}`,2400);drawOrbs();saveS()}
function vitTick(){if(!S.buf)return;const hr=Math.floor(S.t/60);for(const[k,st,amt]of[['b','hp',6],['c','mp',8]]){const e=S.buf[k];if(!e)continue;const last=S.buf[k+'h']==null?hr:S.buf[k+'h'],endH=Math.floor(e/60),upto=Math.min(hr,endH);if(upto>last){const n=upto-last;S.buf[k+'h']=upto;if(S[st]<100){const v0=S[st];S[st]=Math.min(100,S[st]+amt*n);floatTxt(pl.x,pl.y+2.1,pl.z,(st==='hp'?'❤️ +':'⚡ +')+Math.round(S[st]-v0),st==='hp'?'#7dff3a':'#3affea',1);drawOrbs()}}if(S.t>=e){delete S.buf[k];delete S.buf[k+'h'];B.tip(`${ITEMS[VIT[k].k].ic} ${VIT[k].nm} 효과가 끝났어요`,1800);drawOrbs()}}if(S.buf.d&&S.t>=S.buf.d){delete S.buf.d;B.tip('💉 마흔자로 효과가 끝났어요 — 다시 배가 고파져요',1800)}}
function eat(k,fx,msg){if(!takeItem(k))return;if(fx.wt)S.wt=Math.min(100,S.wt+(fx.wt)*1.1);if(fx.fd)S.fd=Math.min(100,S.fd+(fx.fd)*1.1);if(fx.sl)S.sl=Math.min(100,S.sl+fx.sl);const dk=['water','cola','cider','coffee','latte','vita'].includes(k);startEat(ITEMS[k].ic,dk);sfx(dk?'gulp':'crunch');B.tip(`${ITEMS[k].ic} ${msg}`,1800);drawHud();saveS()}
function startEat(ic,dk){try{if(pl.eat&&pl.eat.sp)pl.eat.sp.parent&&pl.eat.sp.parent.remove(pl.eat.sp);const sp=iconTag(ic);sp.scale.set(.2,.2,1);sp.position.set(0,-.13,.06);av.userData.rig.RA.wr.add(sp);pl.eat={t:0,dur:dk?1.7:2,dk,sp};if(!dk)setTimeout(()=>sfx('crunch'),900)}catch(e){}}
function eatTick(dt,P){const e=pl.eat;if(!e)return;e.t+=dt;const q=e.t/e.dur;if(q>=1){e.sp&&e.sp.parent&&e.sp.parent.remove(e.sp);pl.eat=null;return}
 const w=Math.min(1,q*6,(1-q)*6);let bite;
 if(e.dk){P.sR=-1.35*w;P.sRz=.22*w;P.eR=-1.75*w;P.wR=.35*w;P.hx=(P.hx||0)*(1-w)-.42*w;e.sp.scale.setScalar(.2)}
 else{bite=Math.abs(Math.sin(q*Math.PI*2.4));P.sR=(-1.05-.2*bite)*w;P.sRz=.3*w;P.eR=(-1.95+.25*(1-bite))*w;P.wR=-.15*w;P.hx=(P.hx||0)*(1-w)+(.12+.05*Math.sin(e.t*16))*w;e.sp.scale.setScalar(.2*(1-q*.6))}}
function dayIdx(){return Math.floor(S.t/1440)}
function hourNow(){return Math.floor((S.t%1440)/60)}
const naked=()=>S.wear.top==='run';
const suited=()=>S.wear&&S.wear.top==='suit'&&S.wear.feet==='shoes'&&S.wear.bag==='brief';
const SETS={suit:['suit','slacks'],track:['track','trackp'],dobok:['dobok','dobokp'],hawaii:['hawaii','shorts']};
const SETFX={track:'🏃 이동 속도 +10% · 피로가 25% 천천히 쌓여요',dobok:'🥋 공격력 +20% · 받는 피해 -10%',hawaii:'🌺 수분·배고픔이 25% 천천히 줄어요'};
const setOn=k=>!!(S.wear&&S.wear.top===k);
const OWN_N={track:'🏃 트레이닝복 세트',dobok:'🥋 도복 세트',hawaii:'🌺 하와이안 셔츠 & 반바지',suit:'🤵 정장 한 벌',shoes:'👞 검정 구두',brief:'💼 서류가방',arC:'🦺 가슴 보호대',arA:'🦾 팔 보호대',arL:'🦿 다리 보호대'};
const ARM={arC:{n:'가슴 보호대',ic:'🦺',df:.2,p:7000},arA:{n:'팔 보호대',ic:'🦾',df:.08,p:4000},arL:{n:'다리 보호대',ic:'🦿',df:.1,p:4500}};
const armOn=k=>!!(S.arm&&S.arm[k]&&S.own&&S.own[k]);function armDef(){let d=setOn('dobok')?.1:0;for(const k in ARM)if(armOn(k))d+=ARM[k].df;return d}
function wearToggle(k){S.own=S.own||{};if(!S.own[k])return;const W=S.wear,C=S.casual=S.casual||{};
 if(SETS[k]){if(W.top===k){W.top=C.top||'hood';W.bottom=C.bottom||'jeans'}else{if(!SETS[W.top]){C.top=W.top;C.bottom=W.bottom}W.top=SETS[k][0];W.bottom=SETS[k][1];if(SETFX[k])setTimeout(()=>B.tip(`${OWN_N[k]} 착용 — ${SETFX[k]}`,2600),300)}}
 else if(k==='shoes'){if(W.feet==='shoes')W.feet=C.feet||'slip';else{C.feet=W.feet;W.feet='shoes'}}
 else if(k==='brief'){const H=hands();if(H.L==='brief'||H.R==='brief'){for(const s_ of['L','R'])if(H[s_]==='brief')H[s_]=null}else{const sd=!H.L&&hcls(H.R)!=='2h'?'L':!H.R?'R':'L';if(sd==='L'&&hcls(H.R)==='2h')H.R=null;H[sd]='brief'}hands();setZL()}
 else if(ARM[k]){S.arm=S.arm||{};S.arm[k]=S.arm[k]?0:1;refreshAv();drawBar();saveS();nz(.25,900,500,1,.03);B.tip(`${OWN_N[k]} — ${S.arm[k]?'착용':'벗었어요'} · 방어도 ${Math.round(armDef()*100)}%`,2000);if(bagOpen)drawBag();return}
 refreshAv();drawBar();saveS();nz(.25,1200,600,1,.03);B.tip(suited()?'🕴️ 정장 · 구두 · 서류가방 — 어엿한 직장인 차림이에요!':`👕 ${OWN_N[k]} — ${({suit:W.top==='suit',shoes:W.feet==='shoes',brief:W.bag==='brief'})[k]?(k==='brief'?'손에 들었어요':'착용'):(k==='brief'?'가방에 넣었어요':'벗었어요')}`,2200)}

/* ================= 복셀 텍스처 (16×16 도트) ================= */
function cvTex(w,h,draw,rep,px){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new THREE.CanvasTexture(c);if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}if(px){t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;t.generateMipmaps=false}else t.anisotropy=2;return t}
function dot(draw){return cvTex(16,16,(c)=>{draw((x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)});const im=c.getImageData(0,0,16,16),d=im.data;for(let i=0;i<256;i++){const k=.93+rnd(i*3.7)*.12;d[i*4]*=k;d[i*4+1]*=k;d[i*4+2]*=k}c.putImageData(im,0,0)},1,1)}
const TX={
 floor:dot(p=>{p(0,0,16,16,'#bdbab4');p(0,0,16,1,'#8f8c86');p(0,0,1,16,'#8f8c86');p(8,0,1,16,'#a19e98');p(0,8,16,1,'#a19e98');p(3,4,1,1,'#d4d1cb');p(11,12,1,1,'#d4d1cb');p(12,3,1,1,'#a8a59f')}),
 wall:dot(p=>{p(0,0,16,16,'#eef1f2');for(let i=0;i<16;i+=4){p(0,i,16,1,'#c6cdd2');p(i,0,1,16,'#c6cdd2')}}),
 ceil:dot(p=>{p(0,0,16,16,'#3a3e46');p(0,0,16,1,'#2a2d33');p(0,0,1,16,'#2a2d33');p(7,7,2,2,'#4a4f58')}),
 yel:dot(p=>{p(0,0,16,16,'#f3c623');for(let y=1;y<16;y+=4)for(let x=1;x<16;x+=4)p(x,y,2,2,'#c99d0e')}),
 grav:dot(p=>{p(0,0,16,16,'#3b3a38');for(let i=0;i<40;i++){const g=60+(rnd(i)*70|0);p(rnd(i+5)*16|0,rnd(i+7)*16|0,1,1,`rgb(${g},${g-4},${g-8})`)}}),
 box:dot(p=>{p(0,0,16,16,'#b88a55');p(0,7,16,2,'#9a6f3f');p(0,0,16,1,'#7a5530');p(0,0,1,16,'#7a5530');p(3,3,3,1,'#8a6036')}),
 wood:dot(p=>{p(0,0,16,16,'#9a6a38');p(0,3,16,1,'#7e5429');p(0,8,16,1,'#7e5429');p(0,13,16,1,'#7e5429');p(5,0,1,3,'#7e5429');p(11,4,1,4,'#7e5429')}),
 steel:dot(p=>{p(0,0,16,16,'#9aa4ae');p(0,0,16,1,'#b8c1ca');p(0,15,16,1,'#7c858f');p(2,2,1,1,'#7c858f');p(13,13,1,1,'#7c858f')}),
 dark:dot(p=>{p(0,0,16,16,'#2b2e35');p(0,0,16,1,'#3a3e46')})
};
const STDM=[];function LMAT(o){o=Object.assign({},o||{});const m=new THREE.MeshStandardMaterial(o);if(o.roughness==null)m.roughness=o.vertexColors?.8:.84;if(o.metalness==null)m.metalness=0;m.userData.lam=1;STDM.push(m);return m}
function lam(o,ts){const m=LMAT(o);m.userData.ts=ts||1;if(o&&o.map){if(o.map===TX.steel){m.metalness=.6;m.roughness=.38;m.userData.ei=1.3}else if(o.map===TX.floor){m.roughness=.3;m.userData.ei=1.3}else if(o.map===TX.wood||o.map===TX.box){m.roughness=.75}}return m}
const M={
 floor:lam({map:TX.floor},1),wall:lam({map:TX.wall},1),ceil:lam({map:TX.ceil},2),yel:lam({map:TX.yel},.5),grav:lam({map:TX.grav},1),
 dark:lam({map:TX.dark},1),steel:lam({map:TX.steel},1),rail:lam({color:0x7d7468}),wood:lam({map:TX.wood},1),green:lam({color:0x2fa84f}),
 white:lam({map:TX.wall},1),red:lam({color:0xc8323a}),blue:lam({color:0x2d6fb7}),box:lam({map:TX.box},.6),
 glass:LMAT({color:0xbfe6ff,transparent:true,opacity:.22,depthWrite:false}),
 light:new THREE.MeshBasicMaterial({color:0xfff6e0}),sky:new THREE.MeshBasicMaterial({color:0xcfeaff}),alarm:new THREE.MeshBasicMaterial({color:0x5de38a})
};
M.glass.roughness=.05;M.glass.metalness=.5;M.glass.userData.ei=1.6;
function uvScale(g,w,h,d,ts){const uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*dims[f][0]/ts,uv.getY(i)*dims[f][1]/ts)}uv.needsUpdate=true}

/* ================= 지오메트리 합치기 ================= */
const GC={};function gbox(w,h,d){const k=w+'_'+h+'_'+d;return GC[k]||(GC[k]=new THREE.BoxGeometry(w,h,d))}
const VC=LMAT({vertexColors:true});
function mergeGeos(list){let nv=0,ni=0;for(const it of list){nv+=it.geo.attributes.position.count;ni+=it.geo.index?it.geo.index.count:it.geo.attributes.position.count}
 const hasC=list[0].color!=null,pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),uv=new Float32Array(nv*2),col=hasC?new Float32Array(nv*3):null,idx=new Uint32Array(ni);
 let vo=0,io=0;const v=new THREE.Vector3(),nm=new THREE.Matrix3(),c=new THREE.Color();
 for(const it of list){const g=it.geo,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;nm.getNormalMatrix(it.matrix);if(hasC)c.set(it.color);
  for(let i=0;i<P.count;i++){const o=(vo+i)*3;v.fromBufferAttribute(P,i).applyMatrix4(it.matrix);pos[o]=v.x;pos[o+1]=v.y;pos[o+2]=v.z;v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor[o]=v.x;nor[o+1]=v.y;nor[o+2]=v.z;if(U){uv[(vo+i)*2]=U.getX(i);uv[(vo+i)*2+1]=U.getY(i)}if(hasC){col[o]=c.r;col[o+1]=c.g;col[o+2]=c.b}}
  if(g.index){for(let i=0;i<g.index.count;i++)idx[io+i]=g.index.getX(i)+vo;io+=g.index.count}else{for(let i=0;i<P.count;i++)idx[io+i]=vo+i;io+=P.count}vo+=P.count}
 const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.BufferAttribute(pos,3));out.setAttribute('normal',new THREE.BufferAttribute(nor,3));out.setAttribute('uv',new THREE.BufferAttribute(uv,2));if(hasC)out.setAttribute('color',new THREE.BufferAttribute(col,3));out.setIndex(new THREE.BufferAttribute(idx,1));return out}
function partMesh(list){return new THREE.Mesh(mergeGeos(list.map(([w,h,d,c,x,y,z])=>({geo:gbox(w,h,d),matrix:new THREE.Matrix4().makeTranslation(x,y,z),color:c}))),VC)}
/* ================= v454 실사 고도화 — PBR 재질 · 환경반사 · 실사형 차량 · 건설장비 ================= */
const RM={},CYG={},_up=new THREE.Vector3(0,1,0);
function rmat(c,r,mt,o){const k=c+'|'+r+'|'+mt+'|'+(o?JSON.stringify(o):'');if(RM[k])return RM[k];const ei=o&&o.ei;const oo=Object.assign({color:c,roughness:r,metalness:mt},o||{});delete oo.ei;const m=LMAT(oo);if(ei)m.userData.ei=ei;return RM[k]=m}
function cylG(r1,r2,h,seg,o){const k=[r1,r2,h,seg,o?o.join(','):''].join('_');if(CYG[k])return CYG[k];return CYG[k]=o?new THREE.CylinderGeometry(r1,r2,h,seg||16,1,o[0],o[1],o[2]):new THREE.CylinderGeometry(r1,r2,h,seg||16)}
function rB(p,w,h,d,m,x,y,z,rx,ry,rz){const o=new THREE.Mesh(gbox(w,h,d),m);o.position.set(x,y,z);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);p.add(o);return o}
function rC(p,r1,r2,h,m,x,y,z,rx,ry,rz,seg,op){const o=new THREE.Mesh(cylG(r1,r2,h,seg,op),m);o.position.set(x,y,z);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);p.add(o);return o}
function rW(p,r,w,m,x,y,z,seg){return rC(p,r,r,w,m,x,y,z,0,0,Math.PI/2,seg||18)}
function rRod(p,a,b,r,m,seg){const d=new THREE.Vector3().subVectors(b,a),L=d.length();const o=new THREE.Mesh(cylG(r,r,+L.toFixed(3),seg||8),m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(_up,d.normalize());p.add(o);return o}
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
/* 옆모습(u=앞뒤, v=높이) 프로파일을 폭 방향으로 밀어낸 형상 — u→z(+앞), 밀어낸 방향→x(중앙 정렬) */
function extG(s,depth,bev){const dd=Math.max(.001,depth-(bev?bev*2:0));const g=new THREE.ExtrudeGeometry(s,{depth:dd,bevelEnabled:!!bev,bevelThickness:bev||0,bevelSize:bev?bev*.75:0,bevelSegments:bev?3:0,curveSegments:10,steps:1});g.rotateY(-Math.PI/2);g.translate(dd/2,0,0);return g}
function rE(p,s,depth,m,x,y,z,bev,ry){const o=new THREE.Mesh(extG(s,depth,bev),m);o.position.set(x||0,y||0,z||0);if(ry)o.rotation.y=ry;p.add(o);return o}
function shp(pts,sp){const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);if(sp)s.splineThru(pts.slice(1).map(q=>new THREE.Vector2(q[0],q[1])));else for(let i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);s.closePath();return s}
function thick(path,t){const n=path.length,A=[],Bq=[];for(let i=0;i<n;i++){const p=path[Math.max(0,i-1)],q=path[Math.min(n-1,i+1)];let dx=q[0]-p[0],dy=q[1]-p[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const tt=Array.isArray(t)?t[i]:t;A.push([path[i][0]-dy*tt,path[i][1]+dx*tt]);Bq.push([path[i][0]+dy*tt,path[i][1]-dx*tt])}return shp(A.concat(Bq.reverse()))}
/* 차체 옆모습: 바닥선(휠 아치 컷) + 윗선 스플라인 */
function bodyShp(yb,arches,top){const s=new THREE.Shape(),last=top[top.length-1];s.moveTo(last[0],yb);for(const[cx,ay,ra]of arches){const a=Math.asin(Math.max(-1,Math.min(1,(yb-ay)/ra)));s.absarc(cx,ay,ra,Math.PI-a,a,true)}s.lineTo(top[0][0],yb);s.splineThru(top.map(q=>new THREE.Vector2(q[0],q[1])));s.closePath();return s}
/* 같은 재질끼리 합쳐 드로우콜 절감 */
function bake(g){g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),by=new Map(),rm=[];
 g.traverse(o=>{if(!o.isMesh||o.userData.keep||o===g)return;let L=by.get(o.material);if(!L)by.set(o.material,L=[]);L.push({geo:o.geometry,matrix:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)});rm.push(o)});
 for(const o of rm)o.parent.remove(o);for(const[mat,L]of by){const m=new THREE.Mesh(mergeGeos(L),mat);g.add(m)}g.traverse(o=>{o.userData.dyn=1});return g}
function bakeGeos(g){g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),by=new Map();g.traverse(o=>{if(!o.isMesh)return;const k=o.material.userData.tag;let L=by.get(k);if(!L)by.set(k,L=[]);L.push({geo:o.geometry,matrix:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)})});const out={};for(const[k,L]of by)out[k]=mergeGeos(L);return out}
function blob(p,w,d,x,z,y,op){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:SHTEX,transparent:true,depthWrite:false,opacity:op||1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.rotation.x=-Math.PI/2;m.position.set(x||0,(y||0)+.03,z||0);m.renderOrder=2;m.userData.keep=1;m.userData.dyn=1;p.add(m);return m}
function txtTex(w,h,draw){return cvTex(w,h,(c,W,H)=>draw(c,W,H))}
/* ---------- 공용 재질 ---------- */

/* ---------- v455 통유리 커튼월 빌딩 ---------- */
function cwTex(v){const N=512,C=64,R=(i)=>{const h=Math.sin(i*91.7+v*37.3+11)*43758.5453;return h-Math.floor(h)};
 const G=[['#3c5a72','#5a7a94','#cfd6dc','#26323e'],['#2e5c5c','#4a7a78','#2a2e32','#3a4246'],['#3e3a34','#5e584e','#8a7a60','#24221e']][v];
 const map=cvTex(N,N,(c)=>{for(let fy=0;fy<8;fy++)for(let fx=0;fx<8;fx++){const x=fx*C,y=fy*C,g=c.createLinearGradient(0,y,0,y+C);g.addColorStop(0,G[1]);g.addColorStop(1,G[0]);c.fillStyle=g;c.fillRect(x,y,C,C);
   if(R(fy*8+fx)<.25){c.fillStyle='rgba(255,255,255,.06)';c.fillRect(x+4,y,C/2-6,C-10)}}
  c.fillStyle=G[3];for(let fy=0;fy<8;fy++)c.fillRect(0,fy*C+C-10,N,10);c.fillStyle=G[2];for(let k=0;k<=16;k++)c.fillRect(k*C/2-(k%2?1:2),0,k%2?2:4,N);for(let fy=0;fy<8;fy++){c.fillRect(0,fy*C+C-11,N,2);c.fillRect(0,fy*C+C*.62,N,1)}},1);
 const rm=cvTex(N,N,(c)=>{c.fillStyle='#001ee6';c.fillRect(0,0,N,N);c.fillStyle='#0090a0';for(let fy=0;fy<8;fy++)c.fillRect(0,fy*C+C-10,N,10);c.fillStyle='#0060c8';for(let k=0;k<=16;k++)c.fillRect(k*C/2-(k%2?1:2),0,k%2?2:4,N)},1);
 const em=cvTex(N,N,(c)=>{c.fillStyle='#000';c.fillRect(0,0,N,N);const W=['#ffd9a0','#ffe8c0','#e8f4ff','#cfe6ff','#ffc880'];for(let fy=0;fy<8;fy++){const full=R(fy*17+3)<.2,tone=W[(R(fy*5+1)*W.length)|0];for(let fx=0;fx<8;fx++){const r=R(fy*8+fx+100);if(!full&&r>.45)continue;const x=fx*C,y=fy*C,g=c.createLinearGradient(0,y,0,y+C-10);g.addColorStop(0,full?tone:W[(r*97|0)%W.length]);g.addColorStop(1,'rgba(40,30,20,.5)');c.globalAlpha=.55+R(fy*8+fx+300)*.45;c.fillStyle=g;c.fillRect(x+2,y,C-4,C-11);c.globalAlpha=1;if(R(fy*8+fx+500)<.3){c.fillStyle='rgba(0,0,0,.55)';c.fillRect(x+C*.55,y+6,C*.3,C-20)}}}c.fillStyle='#000';for(let k=0;k<=16;k++)c.fillRect(k*C/2-1,0,2,N)},1);
 return{map,rm,em}}
function cwMat(m,v){const t=cwTex(v);m.map=t.map;m.roughnessMap=t.rm;m.metalnessMap=t.rm;m.roughness=1;m.metalness=1;m.emissive=new THREE.Color(0xffffff);m.emissiveMap=t.em;m.emissiveIntensity=0;m.color.setHex(0xffffff);m.userData.ts=28.8;m.userData.ei=1.6;m.needsUpdate=true;return m}
/* 고층 타워: 포디움 · 본체 · 셋백 · 크라운 LED · 옥상 설비 · 안테나 · 항공장애등 */
function tower(F,k,cx,cz,w,d,h,m,rr){const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2,MS=M.steel,CR=k%3?PMt.crownC:PMt.crownW;
 const pod=h>45&&rr(k,21)<.6,ph=pod?7.2:0;if(pod)F(x0-1.2,0,z0-1.2,x1+1.2,ph,z1+1.2,PMt.fac2);
 const sb=h>40?(rr(k,22)<.5?.78:.86):1,h1=h*sb;F(x0,ph,z0,x1,h1,z1,m);
 for(const[a,b]of[[x0,z0],[x1,z0],[x0,z1],[x1,z1]])F(a-.25,ph,b-.25,a+.25,h1+.4,b+.25,PMt.fin);
 let top=h1,ix0=x0,ix1=x1,iz0=z0,iz1=z1;if(sb<1){const iw=w*.72,id=d*.72;ix0=cx-iw/2;ix1=cx+iw/2;iz0=cz-id/2;iz1=cz+id/2;F(x0,h1,z0,x1,h1+.5,z1,MS);F(ix0,h1+.5,iz0,ix1,h,iz1,m);top=h}
 F(ix0-.15,top,iz0-.15,ix1+.15,top+.6,iz1+.15,MS);for(const[a,b,c,e]of[[ix0-.2,iz0-.22,ix1+.2,iz0-.12],[ix0-.2,iz1+.12,ix1+.2,iz1+.22],[ix0-.22,iz0-.2,ix0-.12,iz1+.2],[ix1+.12,iz0-.2,ix1+.22,iz1+.2]])F(a,top-.45,b,c,top-.25,e,CR);
 if(h>30){const mw=(ix1-ix0)*.4,md=(iz1-iz0)*.4;F(cx-mw/2,top+.6,cz-md/2,cx+mw/2,top+3,cz+md/2,PMt.roofM);if(rr(k,23)<.5)F(cx-mw/2+.5,top+3,cz-md/2+.5,cx+mw/2-.5,top+4.2,cz+md/2-.5,MS)}
 if(h>60&&rr(k,24)<.55){F(cx-.15,top+3,cz-.15,cx+.15,top+12,cz+.15,MS);F(cx-.3,top+12,cz-.3,cx+.3,top+12.5,cz+.3,PMt.beacon)}else if(h>35){for(const[a,b]of[[ix0+.4,iz0+.4],[ix1-.4,iz1-.4]])F(a-.25,top+.6,b-.25,a+.25,top+1.1,b+.25,PMt.beacon)}}
const CM={};function cmInit(){if(CM.glass)return;
 CM.glass=rmat(0x141c24,.04,.85,{transparent:true,opacity:.62,ei:1.8});CM.glassC=rmat(0x9fc0d0,.05,.7,{transparent:true,opacity:.35,ei:1.6,depthWrite:false});
 CM.trim=rmat(0x17181a,.55,.1);CM.tire=rmat(0x121213,.92,0);CM.rim=rmat(0xb9c0c8,.22,.95,{ei:1.6});CM.chrome=rmat(0xe8edf2,.12,1,{ei:2});CM.gmet=rmat(0x22262b,.3,.85,{ei:1.4});
 CM.head=rmat(0xffffff,.1,.2,{emissive:0xe8f2ff,emissiveIntensity:1.1});CM.tail=rmat(0xff2a2a,.15,.2,{emissive:0xff1010,emissiveIntensity:.8});CM.amber=rmat(0xffb020,.2,.2,{emissive:0xff9000,emissiveIntensity:.5});
 CM.plate=LMAT({map:txtTex(128,32,(c,W,H)=>{c.fillStyle='#f6f6f2';c.fillRect(0,0,W,H);c.strokeStyle='#222';c.lineWidth=2;c.strokeRect(2,2,W-4,H-4);c.fillStyle='#111';c.font='bold 22px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('12가 3456',W/2,H/2+1)}),roughness:.4,metalness:.3});
 CM.wht=rmat(0xf2f3f4,.45,.05);CM.navy=rmat(0x13265a,.3,.45,{ei:1.3});CM.lime=rmat(0xd8f020,.35,.1,{emissive:0x6a7a00,emissiveIntensity:.25});CM.blue=rmat(0x2d6fb7,.35,.3);CM.alu=rmat(0xc8ccd0,.35,.8,{ei:1.4});
 CM.taxi=LMAT({map:txtTex(128,48,(c,W,H)=>{c.fillStyle='#ffe9a0';c.fillRect(0,0,W,H);c.fillStyle='#1a1a1a';c.font='bold 30px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('TAXI',W/2,H/2+2)}),emissive:0xffffff,emissiveIntensity:.35,roughness:.3});
 CM.polT=new THREE.MeshBasicMaterial({map:txtTex(256,64,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle='#13265a';c.font='bold 40px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('POLICE 경찰',W/2,H/2+2)}),transparent:true});
 CM.busLed=new THREE.MeshBasicMaterial({map:txtTex(256,40,(c,W,H)=>{c.fillStyle='#0b0b0b';c.fillRect(0,0,W,H);c.fillStyle='#ff9a20';c.font='bold 26px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('지선 3412  어나더시티',W/2,H/2+1)})})}
const PAINT={};function paintM(col){return PAINT[col]||(PAINT[col]=rmat(col,.26,.55,{ei:1.5}))}

/* ---------- 실사형 차량 (현대·기아 스타일 실루엣, 로고 없음) ---------- */
const CARG={};
function carDef(tp){
 const T=(k)=>{const m=new THREE.MeshBasicMaterial();m.userData.tag=k;return m},g=new THREE.Group(),M_={};for(const k of['paint','glass','trim','tire','rim','chrome','gmet','head','tail','amber','plate','wht','navy','lime','blue','alu','taxi','polT','busLed'])M_[k]=T(k);
 const wheel=(x,z,r,wd,dual)=>{const sx=Math.sign(x)||1;rW(g,r,wd,M_.tire,x,r,z,22);rW(g,r*.7,.02,M_.rim,x+sx*(wd/2+.005),r,z,20);rW(g,r*.74,.012,M_.trim,x+sx*(wd/2-.01),r,z,20);
  for(let k=0;k<5;k++){const a=k/5*Math.PI*2;rB(g,.02,r*.6,r*.16,M_.rim,x+sx*(wd/2+.012),r+Math.cos(a)*r*.34,z+Math.sin(a)*r*.34,a,0,0)}rW(g,r*.14,.03,M_.chrome,x+sx*(wd/2+.02),r,z,12);if(dual)rW(g,r,wd,M_.tire,x-sx*(wd+.02),r,z,22)};
 if(tp==='sedan'||tp==='taxi'||tp==='police'){const w=1.9,L=4.4,yb=.24,r=.33,fa=1.36,ra=-1.42;
  rE(g,bodyShp(yb,[[ra,r,r+.08],[fa,r,r+.08]],[[2.12,.25],[2.21,.36],[2.24,.52],[2.18,.68],[1.86,.78],[1.2,.855],[.6,.9],[-.3,.935],[-1.3,.96],[-1.88,.955],[-2.13,.88],[-2.21,.62],[-2.18,.36],[-2.08,.25]]),w,M_.paint,0,0,0,.07);
  rE(g,shp([[.7,.86],[.4,1.04],[0,1.3],[-.45,1.425],[-.92,1.445],[-1.32,1.41],[-1.66,1.21],[-1.95,.94]],true),w-.34,M_.glass,0,0,0,.03);
  rE(g,shp([[-.04,1.35],[-.25,1.415],[-.45,1.452],[-.92,1.472],[-1.12,1.462],[-1.3,1.438],[-1.3,1.388],[-1.12,1.41],[-.92,1.42],[-.45,1.4],[-.25,1.365],[-.04,1.3]]),w-.3,M_.paint,0,0,0,.02);
  for(const sx of[-1,1]){const X_=sx*.952;rB(g,.012,.56,.012,M_.trim,X_,.62,.52);rB(g,.012,.56,.012,M_.trim,X_,.64,-.56);
   rB(g,.02,.03,.16,M_.chrome,sx*.96,.83,.3);rB(g,.02,.03,.16,M_.chrome,sx*.96,.86,-.82);rB(g,.03,.07,2.3,M_.trim,sx*.94,.3,-.03);rB(g,.015,.018,2.55,M_.chrome,sx*.79,.955,-.62);
   rB(g,.16,.1,.22,M_.paint,sx*1.0,1.0,.48);rB(g,.1,.03,.12,M_.trim,sx*.9,.95,.48);rB(g,.03,.03,.14,M_.amber,sx*1.07,1.0,.48);
   rB(g,.36,.085,.1,M_.head,sx*.64,.6,2.14,0,sx*.25,0);rB(g,.4,.11,.06,M_.gmet,sx*.64,.6,2.1,0,sx*.25,0);rB(g,.42,.09,.08,M_.tail,sx*.66,.79,-2.15,0,-sx*.25,0);rB(g,.12,.05,.04,M_.amber,sx*.82,.58,2.16)}
  rB(g,1.62,.032,.05,M_.head,0,.685,2.16);rB(g,1.66,.04,.05,M_.tail,0,.85,-2.15);rB(g,1.25,.24,.08,M_.gmet,0,.44,2.21);for(const y of[.36,.42,.48])rB(g,1.15,.012,.012,M_.chrome,0,y,2.255);
  rB(g,1.5,.09,.06,M_.trim,0,.29,2.2);rB(g,1.5,.12,.08,M_.trim,0,.32,-2.17);rB(g,.52,.12,.02,M_.plate,0,.46,2.265);rB(g,.52,.12,.02,M_.plate,0,.56,-2.225,0,Math.PI,0);rB(g,.12,.03,.03,M_.head,.3,.33,-2.19);
  for(const z of[fa,ra])for(const sx of[-1,1])wheel(sx*.83,z,r,.23);
  if(tp==='taxi'){rB(g,.62,.2,.28,M_.taxi,0,1.58,-.9);rB(g,.66,.04,.32,M_.trim,0,1.47,-.9);for(const sx of[-1,1])rB(g,.012,.1,2.6,M_.trim,sx*.953,.72,-.1)}
  if(tp==='police'){for(const sx of[-1,1]){rB(g,.012,.24,3.9,M_.navy,sx*.953,.45,-.05);rB(g,.013,.05,3.9,M_.lime,sx*.954,.6,-.05);const pl_=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.38),M_.polT);pl_.position.set(sx*.962,.78,-.15);pl_.rotation.y=sx*Math.PI/2;g.add(pl_)}
   rB(g,1.2,.08,.32,M_.trim,0,1.5,-.85);rB(g,.5,.04,.08,M_.chrome,0,1.49,-.68)}
  return{g,len:L,w,seat:[-.4,.33,-.35],lb:tp==='police'?[[-.27,1.6,-.85],[.27,1.6,-.85]]:null}}
 if(tp==='suv'){const w=2,L=4.7,yb=.3,r=.37,fa=1.48,ra=-1.47;
  rE(g,bodyShp(yb,[[ra,r,r+.09],[fa,r,r+.09]],[[2.28,.32],[2.35,.46],[2.37,.68],[2.3,.92],[2.02,1.03],[1.4,1.1],[.75,1.14],[-.4,1.16],[-1.5,1.18],[-2.13,1.18],[-2.33,1.05],[-2.37,.72],[-2.32,.44],[-2.24,.31]]),w,M_.paint,0,0,0,.08);
  rE(g,shp([[.82,1.1],[.45,1.38],[.05,1.64],[-.4,1.72],[-1.2,1.74],[-1.9,1.71],[-2.16,1.6],[-2.26,1.18]],true),w-.34,M_.glass,0,0,0,.03);
  rE(g,shp([[.08,1.66],[-.4,1.76],[-1.2,1.78],[-1.92,1.75],[-2.18,1.64],[-2.18,1.58],[-1.92,1.69],[-1.2,1.72],[-.4,1.7],[.08,1.6]]),w-.28,M_.paint,0,0,0,.02);
  for(const sx of[-1,1]){rB(g,.05,.05,2.3,M_.gmet,sx*.72,1.83,-.75);for(const z of[.25,-1.75])rB(g,.06,.08,.1,M_.gmet,sx*.72,1.79,z);
   rB(g,.03,.26,4.0,M_.trim,sx*.995,.42,0);for(const z of[fa,ra]){const ra_=r+.12,s=new THREE.Shape();s.absarc(0,0,ra_,0,Math.PI,false);s.absarc(0,0,ra_-.08,Math.PI,0,true);rE(g,s,.04,M_.trim,sx*1.0,r,z)}
   rB(g,.012,.6,.012,M_.trim,sx*1.002,.82,.5);rB(g,.012,.6,.012,M_.trim,sx*1.002,.84,-.7);rB(g,.02,.03,.17,M_.chrome,sx*1.01,1.02,.25);rB(g,.02,.03,.17,M_.chrome,sx*1.01,1.04,-.95);rB(g,.015,.018,2.9,M_.chrome,sx*.83,1.15,-.7);
   rB(g,.17,.12,.24,M_.paint,sx*1.07,1.2,.62);rB(g,.03,.03,.16,M_.amber,sx*1.15,1.2,.62);
   rB(g,.06,.32,.04,M_.head,sx*.78,.8,2.31,0,0,sx*.5);rB(g,.07,.26,.04,M_.head,sx*.66,.82,2.33,0,0,sx*.5);rB(g,.34,.12,.08,M_.head,sx*.66,.56,2.32,0,sx*.2,0);
   rB(g,.08,.26,.06,M_.tail,sx*.86,1.02,-2.33);rB(g,.32,.06,.06,M_.tail,sx*.7,1.12,-2.31)}
  rB(g,1.5,.48,.08,M_.gmet,0,.72,2.33);for(let k=0;k<6;k++)rB(g,1.4,.012,.012,M_.chrome,0,.53+k*.075,2.375);rB(g,1.7,.035,.05,M_.tail,0,1.12,-2.31);
  rB(g,1.7,.16,.1,M_.trim,0,.36,2.33);rB(g,1.4,.08,.06,M_.alu,0,.38,2.37);rB(g,1.6,.16,.1,M_.trim,0,.4,-2.33);rB(g,1.2,.06,.05,M_.alu,0,.38,-2.37);rB(g,.52,.12,.02,M_.plate,0,.92,2.38);rB(g,.52,.12,.02,M_.plate,0,.66,-2.375,0,Math.PI,0);
  for(const z of[fa,ra])for(const sx of[-1,1])wheel(sx*.88,z,r,.25);
  return{g,len:L,w,seat:[-.4,.45,-.45]}}
 if(tp==='van'){const w=2.1,L=5.6;
  rE(g,shp([[1.0,.52],[2.78,.52],[2.86,.95],[2.78,1.48],[1.0,1.48]]),w,M_.paint,0,0,0,.06);
  rE(g,shp([[1.05,1.46],[2.76,1.46],[2.42,2.2],[1.05,2.2]]),w-.08,M_.glass,0,0,0,.02);
  rE(g,shp([[1.0,2.18],[2.44,2.18],[2.3,2.36],[1.0,2.36]]),w,M_.paint,0,0,0,.04);rB(g,w,1.84,.06,M_.paint,0,1.44,1.0);
  for(const sx of[-1,1]){rB(g,.05,.8,.05,M_.paint,sx*(w/2-.02),1.82,1.72);rB(g,.18,.14,.08,M_.trim,sx*1.12,1.9,2.3);rB(g,.04,.32,.18,M_.trim,sx*1.18,1.85,2.3);rB(g,.32,.14,.06,M_.head,sx*.72,.86,2.86);rB(g,.1,.08,.05,M_.amber,sx*.96,.86,2.85);rB(g,.02,.03,.14,M_.chrome,sx*1.06,1.2,1.5);rB(g,.014,.9,.014,M_.trim,sx*1.052,1.0,1.95)}
  rB(g,1.3,.3,.06,M_.gmet,0,.86,2.87);for(const y of[.78,.86,.94])rB(g,1.2,.012,.012,M_.chrome,0,y,2.905);rB(g,2.0,.2,.14,M_.trim,0,.5,2.9);rB(g,.52,.12,.02,M_.plate,0,.5,2.98);
  rB(g,.9,.14,4.6,M_.trim,0,.4,.2);rB(g,2.0,.06,3.8,M_.trim,0,.6,-.95);
  rB(g,2.25,2.15,3.75,M_.wht,0,1.72,-.95);for(const sx of[-1,1]){rB(g,.02,.3,3.7,M_.blue,sx*1.13,2.2,-.95);for(const z of[.92,-2.82])for(const y of[.66,2.78])rB(g,.06,.06,.06,M_.alu,sx*1.12,y,z);rB(g,.05,2.15,.05,M_.alu,sx*1.12,1.72,.92);rB(g,.05,2.15,.05,M_.alu,sx*1.12,1.72,-2.82)}
  rB(g,2.27,.05,3.77,M_.alu,0,2.8,-.95);rB(g,2.27,.05,3.77,M_.alu,0,.65,-.95);rB(g,.015,2.05,.02,M_.trim,0,1.72,-2.835);for(const sx of[-1,1]){rB(g,.06,1.9,.04,M_.alu,sx*.3,1.72,-2.85);rB(g,.3,.1,.05,M_.tail,sx*.85,.68,-2.86)}
  wheel(.92,2.0,.36,.22);wheel(-.92,2.0,.36,.22);wheel(.86,-1.7,.36,.2,1);wheel(-.86,-1.7,.36,.2,1);
  return{g,len:L,w,seat:[-.45,.98,1.65]}}
 if(tp==='bus'){const w=2.5,L=10,r=.5;
  rE(g,bodyShp(.34,[[-3.3,r,.62],[3.3,r,.62]],[[4.95,.36],[5.02,.6],[5.06,1.4],[5.04,2.6],[4.95,2.98],[4.7,3.12],[0,3.14],[-4.7,3.12],[-4.97,2.98],[-5.03,2.6],[-5.03,.6],[-4.96,.36]]),w,M_.paint,0,0,0,.1);
  rB(g,w+.01,.22,9.6,M_.wht,0,1.36,0);
  for(const sx of[-1,1]){rB(g,.02,1.3,8.9,M_.glass,sx*(w/2+.003),2.15,-.4);for(let z=-4.6;z<=4.4;z+=1.25)rB(g,.03,1.32,.07,M_.trim,sx*(w/2+.01),2.15,z);rB(g,.12,.5,.14,M_.trim,sx*1.32,2.6,5.0);rB(g,.04,.04,.4,M_.trim,sx*1.25,2.95,4.9)}
  for(const z of[3.4,-.6])rB(g,.025,2.2,1.1,M_.glass,-(w/2+.004),1.45,z);for(const z of[3.4,-.6])rB(g,.03,2.22,.05,M_.alu,-(w/2+.015),1.45,z);
  rB(g,2.3,1.7,.03,M_.glass,0,2.05,5.06,-.06,0,0);rB(g,1.9,.26,.03,M_.busLed,0,2.98,5.0);rB(g,2.3,1.6,.03,M_.glass,0,2.15,-5.04);
  for(const sx of[-1,1]){rB(g,.36,.12,.05,M_.head,sx*.95,.72,5.05);rB(g,.3,.16,.05,M_.tail,sx*1.0,1.0,-5.05);rB(g,.12,.08,.05,M_.amber,sx*1.1,.92,5.05)}
  rB(g,2.4,.3,.12,M_.trim,0,.48,5.02);rB(g,2.4,.3,.12,M_.trim,0,.48,-5.02);rB(g,1.6,.35,2.6,M_.wht,0,3.28,.6);rB(g,1.2,.25,1.8,M_.gmet,0,3.25,-3.0);rB(g,.52,.12,.02,M_.plate,0,.62,5.09);
  for(const z of[3.3,-3.3])for(const sx of[-1,1])wheel(sx*(w/2-.17),z,r,.3,z<0);
  return{g,len:L,w,seat:[-.7,1.05,4.2]}}
 return null}
function carGeo(tp){if(CARG[tp])return CARG[tp];const d=carDef(tp);if(!d)return null;d.parts=bakeGeos(d.g);return CARG[tp]=d}
function mkVehicle(tp,col,drv){cmInit();const d=carGeo(tp)||carGeo('sedan'),g=new THREE.Group();
 for(const k in d.parts){const m=k==='paint'?paintM(tp==='police'?0xf4f5f6:col):CM[k];g.add(new THREE.Mesh(d.parts[k],m))}
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(d.w+.7,d.len+.8),new THREE.MeshBasicMaterial({map:SHTEX,transparent:true,depthWrite:false,opacity:.9,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));sh.rotation.x=-Math.PI/2;sh.position.y=.03;sh.renderOrder=2;g.add(sh);
 let lb=null;if(d.lb){lb=[new THREE.Mesh(new THREE.BoxGeometry(.46,.12,.26),new THREE.MeshBasicMaterial({color:0xff2020})),new THREE.Mesh(new THREE.BoxGeometry(.46,.12,.26),new THREE.MeshBasicMaterial({color:0x2060ff}))];lb[0].position.set(...d.lb[0]);lb[1].position.set(...d.lb[1]);g.add(lb[0],lb[1])}
 const seat=d.seat;let dm=null;if(drv){const lk=randLook();dm=partMesh([[.44,.5,.32,lk.top||0x3a5a7a,seat[0],seat[1]+.45,seat[2]],[.3,.32,.3,lk.skin||0xe0b090,seat[0],seat[1]+.86,seat[2]],[.32,.1,.32,lk.hair||0x222222,seat[0],seat[1]+1.05,seat[2]],[.12,.12,.36,lk.skin||0xe0b090,seat[0]+.18,seat[1]+.55,seat[2]+.3],[.3,.3,.04,0x222222,seat[0],seat[1]+.62,seat[2]+.55]]);g.add(dm)}
 g.traverse(o=>{o.userData.dyn=1});return{g,len:d.len,w:d.w,dm,lb,seat}}

/* ---------- 실사형 건설장비 ---------- */
const EQ={};function eqInit(){cmInit();if(EQ.y)return;EQ.y=rmat(0xf0b010,.42,.2,{ei:1.2});EQ.yw=rmat(0xd89a10,.6,.15);EQ.cw=rmat(0x3a3d42,.55,.4);EQ.st=rmat(0x5a5e64,.4,.85,{ei:1.3});EQ.rust=rmat(0x6e5440,.75,.45);
 EQ.rub=CM.tire;EQ.alu=CM.alu;EQ.chrome=CM.chrome;EQ.blk=rmat(0x1d1f22,.5,.3);EQ.gen=rmat(0x2c5e3e,.45,.25);EQ.red=rmat(0xc8282a,.4,.2);EQ.seat=rmat(0x151515,.8,0);EQ.conc=rmat(0x9a9890,.9,0);EQ.lamp=rmat(0xffffff,.1,.1,{emissive:0xfff2d0,emissiveIntensity:1.4});
 EQ.beac=rmat(0xffa010,.2,.1,{emissive:0xff8a00,emissiveIntensity:1});EQ.wbar=rmat(0x1a1a1a,.6,.1);
 EQ.panel=LMAT({map:txtTex(128,96,(c,W,H)=>{c.fillStyle='#d8dcd8';c.fillRect(0,0,W,H);c.fillStyle='#222';c.font='bold 11px sans-serif';c.fillText('DIESEL GENERATOR 100kW',6,14);for(let i=0;i<3;i++){c.fillStyle='#111';c.beginPath();c.arc(22+i*40,44,14,0,7);c.fill();c.strokeStyle='#ddd';c.lineWidth=1.5;c.beginPath();c.moveTo(22+i*40,44);c.lineTo(22+i*40+9*Math.cos(-.6-i),44+9*Math.sin(-.6-i));c.stroke()}
  c.fillStyle='#2a8a3a';c.fillRect(10,70,16,10);c.fillStyle='#c82828';c.fillRect(32,70,16,10);c.fillStyle='#ffc020';c.beginPath();c.moveTo(100,64);c.lineTo(116,90);c.lineTo(84,90);c.fill();c.fillStyle='#111';c.fillText('!',98,86)}),roughness:.4,metalness:.3});
 EQ.warn=LMAT({map:cvTex(64,16,(c,W,H)=>{for(let i=-2;i<10;i++){c.fillStyle=i%2?'#111':'#f2c020';c.beginPath();c.moveTo(i*8,0);c.lineTo(i*8+8,0);c.lineTo(i*8,H);c.lineTo(i*8-8,H);c.fill()}},1),roughness:.5})}
/* 미니 굴착기 (앞 = +z) */
function eqExcavator(par,x,y,z,ry){eqInit();const g=new THREE.Group(),E=EQ;g.position.set(x,y,z);g.rotation.y=ry||0;par.add(g);
 const trk=new THREE.Shape();trk.moveTo(-1.0,0);trk.lineTo(1.0,0);trk.absarc(1.0,.26,.26,-Math.PI/2,Math.PI/2,false);trk.lineTo(-1.0,.52);trk.absarc(-1.0,.26,.26,Math.PI/2,Math.PI*1.5,false);
 for(const sx of[-1,1]){rE(g,trk,.42,E.rub,sx*.72,0,0,.04);for(let k=-9;k<=9;k++)rB(g,.43,.03,.07,E.blk,sx*.72,.535,k*.11);for(const zz of[-1.0,1.0])rW(g,.15,.44,E.st,sx*.72,.26,zz,14);for(const zz of[-.5,0,.5])rW(g,.08,.44,E.st,sx*.72,.12,zz,10);rB(g,.1,.14,1.9,E.y,sx*.5,.38,0)}
 rB(g,.95,.28,1.5,E.cw,0,.38,0);rB(g,1.8,.38,.1,E.y,0,.32,1.36,-.15,0,0);rB(g,1.82,.06,.12,E.st,0,.12,1.41);for(const sx of[-1,1])rRod(g,V3(sx*.3,.42,.7),V3(sx*.3,.38,1.3),.05,E.y);rRod(g,V3(0,.48,.75),V3(0,.45,1.22),.045,E.chrome);
 const u=new THREE.Group();u.position.y=.52;g.add(u);rC(u,.7,.7,.1,E.blk,0,.0,0,0,0,0,24);
 rB(u,1.72,.5,1.5,E.y,0,.33,.1);rC(u,.88,.88,.62,E.cw,0,.34,-.45,0,0,0,26,[false,Math.PI/2,Math.PI]);rB(u,1.76,.06,1.52,E.blk,0,.6,.1);
 rB(u,.7,.36,.9,E.y,-.48,.75,-.35);for(let k=0;k<6;k++)rB(u,.02,.03,.7,E.blk,-.84,.68+k*.05,-.35);rC(u,.05,.05,.4,E.st,-.6,1.08,-.55);rC(u,.065,.065,.06,E.blk,-.6,1.29,-.55);
 const cx=.42,c0=-.35,c1=.72;for(const[a,b]of[[cx-.4,c0],[cx+.4,c0],[cx-.4,c1],[cx+.4,c1]])rB(u,.06,1.25,.06,E.blk,a,1.2,b);rB(u,.92,.07,1.14,E.blk,cx,1.84,(c0+c1)/2);rB(u,.8,.04,1.0,E.y,cx,1.88,(c0+c1)/2);
 rB(u,.76,1.1,.02,CM.glassC,cx,1.22,c1+.01);rB(u,.02,1.1,1.0,CM.glassC,cx+.4,1.22,(c0+c1)/2);rB(u,.02,1.1,1.0,CM.glassC,cx-.4,1.22,(c0+c1)/2);rB(u,.76,.8,.02,CM.glassC,cx,1.32,c0-.01);
 rB(u,.5,.12,.5,E.seat,cx,.82,.05);rB(u,.5,.55,.12,E.seat,cx,1.08,-.18);for(const sx of[-1,1]){rB(u,.06,.2,.06,E.blk,cx+sx*.28,.82,.3);rC(u,.03,.03,.16,E.blk,cx+sx*.28,.98,.3)}
 rB(u,.14,.07,.06,E.lamp,cx+.25,1.8,c1+.04);rB(u,.14,.07,.06,E.lamp,cx-.25,1.8,c1+.04);rC(u,.06,.07,.12,E.beac,cx,1.94,c0+.1,0,0,0,10);rB(u,.02,.02,.3,E.blk,cx+.45,1.45,c1-.1);
 rB(u,1.74,.08,.04,E.warn,0,.42,-1.33);
 const bx_=-.22,P0=V3(bx_,.62,.78);rB(u,.34,.36,.4,E.y,bx_,.55,.72);
 const bm=new THREE.Group();bm.position.copy(P0);u.add(bm);rE(bm,thick([[0,0],[.42,.72],[.8,1.12],[1.25,1.2],[1.68,.9]],[.15,.15,.14,.12,.1]),.3,E.y,0,0,0,.03);rW(bm,.09,.36,E.st,0,0,0,12);rW(bm,.07,.34,E.st,0,.9,1.68,12);
 const am=new THREE.Group();am.position.set(0,.9,1.68);bm.add(am);rE(am,thick([[-.12,.18],[0,0],[.28,-.62],[.45,-1.38]],[.08,.1,.09,.07]),.22,E.y,0,0,0,.02);rW(am,.06,.28,E.st,0,-1.38,.45,12);
 const bk=new THREE.Group();bk.position.set(0,-1.38,.45);am.add(bk);const bo=[[0,0],[.28,-.08],[.44,-.3],[.36,-.52],[.06,-.6]];rE(bk,thick(bo,.035),.58,E.st,0,0,0);for(const sx of[-1,1])rE(bk,shp(bo.concat([[0,-.1]])),.03,E.yw,sx*.29,0,0);for(let k=0;k<4;k++)rB(bk,.06,.04,.14,E.st,-.21+k*.14,-.6,.0);
 rRod(bm,V3(0,-.35,.35),V3(0,.55,.6),.07,E.y);rRod(bm,V3(0,.55,.6),V3(0,.92,.78),.04,E.chrome);rRod(bm,V3(0,1.3,.95),V3(0,1.25,1.4),.06,E.y);rRod(bm,V3(0,1.25,1.4),V3(0,1.22,1.62),.035,E.chrome);
 rRod(am,V3(0,.12,-.05),V3(0,-.6,.38),.05,E.y);rRod(am,V3(0,-.6,.38),V3(0,-1.15,.55),.03,E.chrome);
 u.rotation.y=.12;bm.rotation.x=.08;am.rotation.x=.25;bk.rotation.x=.9;
 bake(g);blob(par,2.4,3.4,x,z,y,.85);return g}
/* 지게차 (포크 = +z) */
function eqForklift(par,x,y,z,ry){eqInit();const g=new THREE.Group(),E=EQ;g.position.set(x,y,z);g.rotation.y=ry||0;par.add(g);
 const fa=.62,ra=-.72;rE(g,bodyShp(.2,[[ra,.25,.31],[fa,.32,.38]],[[.95,.22],[.98,.55],[.86,.72],[.4,.76],[-.3,.78],[-.62,.82],[-.98,1.0],[-1.14,.86],[-1.16,.4],[-1.08,.21]]),1.06,E.y,0,0,0,.05);
 rE(g,shp([[-.62,.78],[-.98,.98],[-1.18,.9],[-1.2,.35],[-.95,.3],[-.7,.5]],true),1.08,E.cw,0,0,0,.04);rB(g,.9,.04,.04,E.warn,0,.55,-1.2);
 for(const sx of[-1,1]){rW(g,.32,.26,E.rub,sx*.56,.32,fa,22);rW(g,.2,.02,E.red,sx*.7,.32,fa,16);rW(g,.25,.2,E.rub,sx*.52,.25,ra,20);rW(g,.16,.02,E.red,sx*.63,.25,ra,14)}
 for(const[a,b]of[[-.45,.48],[.45,.48],[-.45,-.75],[.45,-.75]])rRod(g,V3(a,.76,b),V3(a*.95,2.12,b+(b>0?-.06:.04)),.035,E.blk);rB(g,1.0,.06,1.35,E.blk,0,2.14,-.12);for(let k=0;k<6;k++)rB(g,.92,.03,.05,E.blk,0,2.18,-.7+k*.23);
 rB(g,.5,.1,.45,E.seat,0,.88,-.42);rB(g,.5,.5,.1,E.seat,0,1.12,-.66);rRod(g,V3(0,.78,.3),V3(0,1.2,.05),.03,E.blk);const sw=new THREE.Mesh(new THREE.TorusGeometry(.16,.022,6,18),E.blk);sw.position.set(0,1.22,.03);sw.rotation.x=-1.1;g.add(sw);
 rC(g,.2,.2,.8,E.alu,0,1.12,-.95,0,0,Math.PI/2,16);for(const sx of[-1,1])rC(g,.2,.2,.02,E.st,sx*.4,1.12,-.95,0,0,Math.PI/2,16);rC(g,.07,.08,.1,E.beac,.38,2.24,-.6,0,0,0,10);
 for(const sx of[-1,1]){rB(g,.09,2.25,.12,E.blk,sx*.36,1.25,1.0);rB(g,.07,2.05,.1,E.st,sx*.27,1.3,1.06);rB(g,.14,.08,.04,E.lamp,sx*.42,2.15,.52);rRod(g,V3(sx*.42,.7,.6),V3(sx*.36,1.0,.95),.04,E.chrome)}
 for(const yy of[.15,1.2,2.33])rB(g,.82,.07,.1,E.blk,0,yy,1.0);rB(g,.02,2.0,.02,E.st,.12,1.2,1.12);rB(g,.02,2.0,.02,E.st,-.12,1.2,1.12);
 rB(g,.84,.42,.06,E.blk,0,.42,1.14);for(const sx of[-1,1]){rB(g,.1,.5,.05,E.st,sx*.25,.36,1.19);rB(g,.1,.04,1.0,E.st,sx*.25,.1,1.7)}
 rB(g,1.0,.1,1.0,E.rust,0,.2,1.7);rB(g,.8,.5,.8,rmat(0xb89a70,.85,0),0,.5,1.7);
 bake(g);blob(par,1.7,3.0,x,z,y,.85);return g}
/* 방음형 발전기 (긴 축 = z) */
function eqGenerator(par,x,y,z,ry){eqInit();const g=new THREE.Group(),E=EQ;g.position.set(x,y,z);g.rotation.y=ry||0;par.add(g);
 const s=new THREE.Shape(),rr=.08,W=2.1,H=1.05;s.moveTo(-W/2+rr,.14);s.lineTo(W/2-rr,.14);s.quadraticCurveTo(W/2,.14,W/2,.14+rr);s.lineTo(W/2,.14+H-rr);s.quadraticCurveTo(W/2,.14+H,W/2-rr,.14+H);s.lineTo(-W/2+rr,.14+H);s.quadraticCurveTo(-W/2,.14+H,-W/2,.14+H-rr);s.lineTo(-W/2,.14+rr);s.quadraticCurveTo(-W/2,.14,-W/2+rr,.14);
 rE(g,s,1.06,E.gen,0,0,0,.04);for(const sx of[-1,1]){rB(g,.08,.14,2.2,E.st,sx*.46,.07,0);for(let k=0;k<8;k++)rB(g,.03,.035,.5,E.wbar,sx*.535,.5+k*.07,-.6);for(const zz of[-.98,.25,.98])rB(g,.03,.95,.012,E.blk,sx*.535,.66,zz);rB(g,.03,.06,.16,E.chrome,sx*.545,.66,.6)}
 rB(g,.012,.42,.56,E.panel,.537,.72,.55);rC(g,.06,.06,.5,E.st,-.2,1.42,-.6);rC(g,.075,.075,.08,E.blk,-.2,1.68,-.6);rC(g,.09,.09,.02,E.st,-.2,1.74,-.55,.4,0,0);
 for(const zz of[-.8,.8]){const t=new THREE.Mesh(new THREE.TorusGeometry(.06,.015,6,12),E.st);t.position.set(0,1.25,zz);g.add(t)}rB(g,.5,.012,.3,E.warn,0,1.23,0);
 rB(g,.3,.25,.03,E.blk,.2,.5,1.08);for(let k=0;k<3;k++)rC(g,.04,.04,.06,E.red,.1+k*.1,.45,1.1,Math.PI/2,0,0,8);rC(g,.05,.05,.04,E.blk,-.3,1.2,.3,0,0,0,10);
 bake(g);blob(par,1.8,2.8,x,z,y,.8);return g}
/* 이동식 콘크리트 믹서 */
function eqMixer(par,x,y,z,ry,sc){eqInit();const g=new THREE.Group(),E=EQ;g.position.set(x,y,z);g.rotation.y=ry||0;if(sc)g.scale.setScalar(sc);par.add(g);
 for(const sx of[-1,1]){rRod(g,V3(sx*.55,0,-.5),V3(sx*.45,.95,0),.04,E.st);rRod(g,V3(sx*.55,.0,.5),V3(sx*.45,.95,0),.04,E.st);rW(g,.26,.1,E.rub,sx*.62,.26,-.5,16);rW(g,.15,.02,E.st,sx*.68,.26,-.5,12)}
 rRod(g,V3(-.62,.26,-.5),V3(.62,.26,-.5),.03,E.st);rRod(g,V3(-.5,.5,-.25),V3(.5,.5,-.25),.03,E.st);rB(g,.35,.3,.35,E.blk,-.35,.75,-.3);rB(g,.2,.15,.25,E.st,-.35,.98,-.3);rRod(g,V3(.3,.3,.55),V3(.3,1.0,1.05),.025,E.st);rRod(g,V3(.3,1.0,1.05),V3(.2,1.0,1.1),.025,E.blk);
 const dr=new THREE.Group();dr.position.set(0,1.0,0);dr.rotation.x=.6;g.add(dr);const pts=[[.06,-.62],[.32,-.58],[.5,-.38],[.56,-.1],[.5,.18],[.38,.42],[.28,.56],[.3,.6],[.26,.62]].map(p=>new THREE.Vector2(p[0],p[1]));
 dr.add(new THREE.Mesh(new THREE.LatheGeometry(pts,24),rmat(0xe8601a,.4,.2,{side:THREE.DoubleSide})));const rg=new THREE.Mesh(new THREE.TorusGeometry(.56,.035,6,28),E.st);rg.rotation.x=Math.PI/2;rg.position.y=-.1;dr.add(rg);rC(dr,.08,.08,.2,E.st,0,-.7,0);
 bake(g);blob(par,1.6*(sc||1),1.8*(sc||1),x,z,y,.7);return g}
/* 조명탑 (트레일러형) */
function eqLightTower(par,x,y,z,ry){eqInit();const g=new THREE.Group(),E=EQ;g.position.set(x,y,z);g.rotation.y=ry||0;par.add(g);
 rB(g,.9,.55,1.6,E.y,0,.6,0);rB(g,.92,.04,1.62,E.blk,0,.89,0);for(let k=0;k<5;k++)rB(g,.02,.03,.5,E.wbar,.46,.45+k*.06,.3);rB(g,.2,.12,.9,E.st,0,.35,1.2);rRod(g,V3(0,.3,1.6),V3(0,.12,1.75),.04,E.st);
 for(const sx of[-1,1]){rW(g,.24,.14,E.rub,sx*.52,.24,-.2,16);rW(g,.14,.02,E.st,sx*.6,.24,-.2,12);rRod(g,V3(sx*.4,.5,.6),V3(sx*.9,.05,.9),.03,E.st);rB(g,.14,.03,.14,E.st,sx*.9,.03,.9);rRod(g,V3(sx*.4,.5,-.6),V3(sx*.9,.05,-.9),.03,E.st);rB(g,.14,.03,.14,E.st,sx*.9,.03,-.9)}
 rC(g,.08,.08,1.6,E.st,0,1.7,-.5,0,0,0,10);rC(g,.065,.065,1.5,E.alu,0,3.1,-.5,0,0,0,10);rC(g,.05,.05,1.2,E.alu,0,4.3,-.5,0,0,0,10);rB(g,1.5,.06,.06,E.st,0,4.9,-.5);
 for(const[a,b]of[[-.5,5.1],[.5,5.1],[-.5,4.75],[.5,4.75]]){rB(g,.42,.3,.14,E.blk,a,b,-.42,-.25,0,0);rB(g,.36,.24,.02,E.lamp,a,b,-.34,-.25,0,0)}
 bake(g);blob(par,1.4,2.2,x,z,y,.7);return g}
/* 광차 (선로 = x 축) */
function eqMineCart(par,x,y,z){eqInit();const g=new THREE.Group(),E=EQ;g.position.set(x,y,z);par.add(g);
 rE(g,shp([[-.95,.35],[.95,.35],[1.08,1.12],[-1.08,1.12]]),1.3,E.rust,0,0,0,.03,Math.PI/2);rB(g,2.24,.06,1.4,E.st,0,1.13,0);rB(g,1.9,.04,1.2,rmat(0x2a2622,.9,0),0,1.08,0);
 for(const sx of[-1,1])for(const sz of[-1,1]){rC(g,.2,.2,.08,E.st,sx*.6,.22,sz*.7,Math.PI/2,0,0,16);rC(g,.24,.24,.02,E.st,sx*.6,.22,sz*.66,Math.PI/2,0,0,16)}
 for(const sx of[-1,1])rB(g,.2,.12,.3,E.blk,sx*1.15,.42,0);bake(g);return g}
/* 외바퀴 수레 */
function eqBarrow(par,x,y,z,ry){eqInit();const g=new THREE.Group(),E=EQ;g.position.set(x,y,z);g.rotation.y=ry||0;par.add(g);
 rE(g,shp([[-.4,.42],[.35,.42],[.6,.78],[-.5,.78]]),.62,rmat(0x2a6a3a,.45,.3),0,0,0,.03);rB(g,.54,.02,.9,rmat(0x6a6a62,.9,0),0,.74,.02);
 rW(g,.17,.09,E.rub,0,.17,.55,16);for(const sx of[-1,1]){rRod(g,V3(sx*.05,.17,.55),V3(sx*.24,.45,.1),.02,E.st);rRod(g,V3(sx*.24,.45,.1),V3(sx*.28,.6,-.85),.022,E.st);rRod(g,V3(sx*.22,.42,-.2),V3(sx*.22,0,-.35),.02,E.st)}
 bake(g);return g}
/* 타워크레인 (지브 = -x) */
function eqTowerCrane(x,y,z,H){eqInit();const E=EQ,mast=new THREE.Group();mast.position.set(x,y,z);const a=.45;
 for(const[dx,dz]of[[-a,-a],[a,-a],[-a,a],[a,a]])rB(mast,.1,H,.1,E.y,dx,H/2,dz);
 for(let yy=0;yy<H-.1;yy+=1.4){const y2=Math.min(H,yy+1.4);for(const[p,q]of[[[-a,-a],[a,-a]],[[a,-a],[a,a]],[[a,a],[-a,a]],[[-a,a],[-a,-a]]]){rRod(mast,V3(p[0],yy,p[1]),V3(q[0],yy,q[1]),.025,E.y,4);rRod(mast,V3(p[0],yy,p[1]),V3(q[0],y2,q[1]),.022,E.y,4)}}
 rB(mast,1.6,.4,1.6,E.conc,0,.2,0);bake(mast);
 const g=new THREE.Group();g.position.set(x,y+H,z);rC(g,.7,.7,.4,E.blk,0,.2,0,0,0,0,20);rB(g,1.8,.15,1.8,E.y,0,.45,0);
 rB(g,1.3,1.25,1.2,E.y,1.1,1.1,-.85);rB(g,.02,.9,1.0,CM.glassC,1.76,1.2,-.85);rB(g,1.0,.9,.02,CM.glassC,1.1,1.2,-.24);
 for(const[dx,dz]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])rRod(g,V3(dx,.5,dz),V3(0,6.4,0),.05,E.y,6);rB(g,.3,.3,.3,E.y,0,6.5,0);
 const ja=-26,bz=.42;for(const sz of[-1,1])rB(g,-ja,.1,.1,E.y,ja/2,.55,sz*bz);rB(g,-ja,.1,.1,E.y,ja/2,1.75,0);
 for(let xx=0;xx>ja+.1;xx-=1.3){const x2=xx-1.3;for(const sz of[-1,1]){rRod(g,V3(xx,.55,sz*bz),V3(x2+.65,1.75,0),.02,E.y,4);rRod(g,V3(x2+.65,1.75,0),V3(x2,.55,sz*bz),.02,E.y,4)}rRod(g,V3(xx,.55,-bz),V3(x2,.55,bz),.018,E.y,4)}
 rB(g,9,.12,1.1,E.y,4.5,.55,0);for(const sz of[-1,1])rB(g,9,.04,.04,E.y,4.5,1.25,sz*.55);for(let k=0;k<4;k++)rB(g,.6,1.4,1.4,E.conc,6.4+k*.62,1.25,0);rB(g,1.6,.9,1.0,E.cw,3.2,1.05,0);
 rRod(g,V3(0,6.6,0),V3(-13,1.8,0),.03,E.st,5);rRod(g,V3(0,6.6,0),V3(8.6,1.3,0),.03,E.st,5);rB(g,.3,.12,.3,E.beac,0,6.72,0);rB(g,.2,.12,.2,E.red,ja+.2,1.85,0);
 bake(g);
 const tr=new THREE.Group();tr.position.set(-16,.3,0);g.add(tr);rB(tr,.8,.25,1.0,E.y,0,0,0);for(const sz of[-1,1])rB(tr,.06,8.2,.02,E.st,0,-4.2,sz*.12);
 const hb=new THREE.Group();hb.position.y=-8.6;tr.add(hb);rB(hb,.4,.55,.25,E.y,0,0,0);rB(hb,.12,.12,.26,E.red,0,.1,0);const hk=new THREE.Mesh(new THREE.TorusGeometry(.15,.04,6,12,Math.PI*1.4),E.st);hk.position.y=-.42;hk.rotation.z=Math.PI*.8;hb.add(hk);
 for(let k=0;k<4;k++)rC(hb,.05,.05,3,E.rust,(k-1.5)*.11,-.85,0,0,0,Math.PI/2,6);rRod(hb,V3(0,-.5,0),V3(-1.3,-.82,0),.01,E.blk,4);rRod(hb,V3(0,-.5,0),V3(1.3,-.82,0),.01,E.blk,4);bake(tr);
 g.traverse(o=>{o.userData.dyn=1});return{mast,g,tr}}

/* ---------- 환경맵 · 분위기 · 후처리 ---------- */
const ENV={},ATM={kind:null,ei:-1,lA:-1,lH:-1,wet:-1,t:0};
function envTex(kind){const sc=new THREE.Scene(),R=40,geo=new THREE.SphereGeometry(R,32,16),P=geo.attributes.position,col=new Float32Array(P.count*3),c=new THREE.Color(),t=new THREE.Color();
 const K={day:[0x4a8ed8,0xdce8f0,0x8a8272,0x4a443c],night:[0x04060e,0x1a1e2c,0x17151a,0x0a0a0c],ind:[0x2a2a2c,0x4c4a46,0x3a3630,0x1c1a18],wet:[0x1e2826,0x34403c,0x1e2422,0x101412]}[kind];
 for(let i=0;i<P.count;i++){const y=P.getY(i)/R;if(y>=0)c.setHex(K[1]).lerp(t.setHex(K[0]),Math.pow(y,.6));else c.setHex(K[2]).lerp(t.setHex(K[3]),Math.min(1,-y*2.5));col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
 geo.setAttribute('color',new THREE.BufferAttribute(col,3));sc.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));
 const L=(h,i,x,y,z,w,hh,d)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),new THREE.MeshBasicMaterial({color:new THREE.Color(h).multiplyScalar(i)}));m.position.set(x,y,z);m.lookAt(0,0,0);sc.add(m)};
 if(kind==='day'){L(0xfff2dc,8,18,26,10,6,6,6);for(let k=0;k<8;k++){const a=k*.8;L(0xffffff,1.4,Math.cos(a)*30,10+(k%3)*4,Math.sin(a)*30,9,2.5,9)}for(let k=0;k<10;k++){const a=k*.63;L(0x7a8490,1,Math.cos(a)*32,2+(k%4),Math.sin(a)*32,4,9,4)}}
 if(kind==='night'){for(let k=0;k<14;k++){const a=k*.45;L(k%4===0?0xff40a0:k%5===0?0x30d0ff:0xffc070,k%4===0||k%5===0?3:4,Math.cos(a)*28,2+(k%3)*3,Math.sin(a)*28,1.5,.8,1.5)}L(0xc8d8ff,1.2,-10,30,-12,4,4,4)}
 if(kind==='ind'||kind==='wet'){for(let k=-3;k<=3;k++)L(kind==='wet'?0xffd8a0:0xfff2dc,kind==='wet'?3:5,k*6,14,0,1.2,.3,22);L(0xffc070,2,0,4,30,6,3,1)}
 const pm=new THREE.PMREMGenerator(B.renderer);const tx=pm.fromScene(sc,.03).texture;pm.dispose();geo.dispose();return tx}
let WATN=null;function waterNorm(){if(WATN)return WATN;const N=128,h=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0;for(let o=1;o<5;o++){v+=Math.sin(x/N*Math.PI*2*o*2+Math.sin(y/N*Math.PI*2*o)*1.5)*Math.cos(y/N*Math.PI*2*o*2+Math.cos(x/N*Math.PI*2*o)*1.3)/o}h[y*N+x]=v}
 WATN=cvTex(N,N,(c)=>{const im=c.createImageData(N,N),d=im.data;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=h[y*N+(x+1)%N]-h[y*N+(x+N-1)%N],dy=h[((y+1)%N)*N+x]-h[((y+N-1)%N)*N+x],l=Math.hypot(dx,dy,1.2),i=(y*N+x)*4;d[i]=(-dx/l*.5+.5)*255;d[i+1]=(-dy/l*.5+.5)*255;d[i+2]=(1.2/l*.5+.5)*255;d[i+3]=255}c.putImageData(im,0,0)},1);return WATN}
function wetPlane(par,w,d,x,y,z,col,op){const t=waterNorm().clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(Math.max(1,w/2),Math.max(1,d/2));const m=LMAT({color:col||0x1a302e,roughness:.06,metalness:.35,transparent:true,opacity:op||.78,normalMap:t,normalScale:new THREE.Vector2(.5,.5),depthWrite:false});m.userData.ei=1.8;
 const me=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);me.rotation.x=-Math.PI/2;me.position.set(x,y,z);me.renderOrder=1;me.userData.dyn=1;par.add(me);(ATM.flows||(ATM.flows=[])).push(t);return me}
/* 공사장 · 배수로 빛줄기 · 먼지 */
function shaftTex(){return ATM.st||(ATM.st=cvTex(16,64,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.5,'rgba(255,255,255,.3)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}))}
function lightShaft(par,x,y,z,h,r,col,op){const m=new THREE.Mesh(new THREE.CylinderGeometry(r*.18,r,h,18,1,true),new THREE.MeshBasicMaterial({map:shaftTex(),color:col||0xffe0a0,transparent:true,opacity:op||.1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y-h/2,z);m.userData.keep=1;m.userData.dyn=1;par.add(m);return m}
function dustMotes(par,n,x0,x1,y0,y1,z0,z1,col,sz){const pos=new Float32Array(n*3),sp=new Float32Array(n);for(let i=0;i<n;i++){pos[i*3]=x0+Math.random()*(x1-x0);pos[i*3+1]=y0+Math.random()*(y1-y0);pos[i*3+2]=z0+Math.random()*(z1-z0);sp[i]=.05+Math.random()*.12}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));const p=new THREE.Points(g,new THREE.PointsMaterial({map:glowTex(),color:col||0xffe8c0,size:sz||.06,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending}));p.frustumCulled=false;p.userData={dyn:1,dm:{sp,y0,y1}};par.add(p);(ATM.dust||(ATM.dust=[])).push(p);return p}
function dustTick(dt){if(!ATM.dust)return;const t=performance.now()/1000;for(const p of ATM.dust){if(!(p.parent&&p.parent.visible))continue;const a=p.geometry.attributes.position,D=p.userData.dm;for(let i=0;i<a.count;i++){let y=a.getY(i)+D.sp[i]*dt*.35;if(y>D.y1)y=D.y0;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(t*.4+i)*dt*.05)}a.needsUpdate=true}}
/* 매 프레임: 구역별 환경반사 · 안개 · 색보정 · 젖은 노면 */
function atmoTick(dt){if(!B.renderer||ENV.fail)return;if(!ENV.day){try{ENV.day=envTex('day');ENV.night=envTex('night');ENV.ind=envTex('ind');ENV.wet=envTex('wet')}catch(e){console.error(e);ENV.fail=1;return}}
 const pz=S&&S.zone==='plaza',nk=pz?((PZ&&PZ.userData.nightK)||0):.2;let kind='day',ei=.5;const fx={tint:[1,1,1],vg:.3,gr:.025,fm:1,hz:0};
 if(!pz){kind='ind';ei=.55;fx.tint=[.97,1,1.03];fx.vg=.34}
 else if(CS.in){kind='ind';ei=.35;fx.tint=[1.04,.99,.9];fx.vg=.42;fx.hz=.12;scene.fog.color.setHex(0x2c2822);scene.fog.near=7;scene.fog.far=56;scene.background.copy(scene.fog.color)}
 else if(DR.in){kind='wet';ei=.65;fx.tint=[.9,1.03,1.0];fx.vg=.5;fx.hz=.2;scene.fog.color.setHex(0x121a18);scene.fog.near=4;scene.fog.far=36;scene.background.copy(scene.fog.color)}
 else{const hz=inHarlem();kind=nk>.55?'night':'day';ei=nk>.55?(hz?.85:.7):.5;fx.tint=nk>.55?(hz?[1.06,.94,1.06]:[.94,.97,1.08]):[1.03,1.0,.96];fx.vg=hz?.4:.3;if(hz&&nk>.55)fx.hz=.25}
 if(ENV[kind]&&scene.environment!==ENV[kind])scene.environment=ENV[kind];
 if(Math.abs(ei-ATM.ei)>.01||kind!==ATM.kind){ATM.ei=ei;ATM.kind=kind;for(const m of STDM)m.envMapIntensity=ei*(m.userData.ei||1)}
 if(amb.intensity!==ATM.lA){amb.intensity*=.7;ATM.lA=amb.intensity}if(hemi.intensity!==ATM.lH){hemi.intensity*=.7;ATM.lH=hemi.intensity}
 const wet=pz&&!CS.in&&!DR.in&&isRain()?1:0;if(wet!==ATM.wet){ATM.wet=wet;for(const k of['asph','pave','conc'])if(PMt[k]){const m=PMt[k];m.roughness=wet?.2:(k==='asph'?.9:.8);m.metalness=wet?.25:0;m.userData.ei=wet?2.4:1;m.envMapIntensity=ei*m.userData.ei}}
 if(ATM.flows){ATM.t+=dt;for(const t of ATM.flows){t.offset.y=-ATM.t*.22;t.offset.x=Math.sin(ATM.t*.3)*.05}}{const we=PMt.userData_we||0,on=((performance.now()/900)|0)%2;PMt.beacon.color.setHex(we>.1?(on?0xff2a1a:0x3a0808):0x5a1010)}dustTick(dt);fx.tm=(performance.now()/137)%100;window.P4FX=fx}


/* ================= 복셀 스킨 캐릭터 (64×32 도트 스킨) ================= */
const PXS=.054;
function skinBox(w,h,d,u,v){const g=new THREE.BoxGeometry(w*PXS,h*PXS,d*PXS),uv=g.attributes.uv;
 const R=[[u+d+w,v+d,d,h],[u,v+d,d,h],[u+d,v,w,d],[u+d+w,v,w,d],[u+d,v+d,w,h],[u+2*d+w,v+d,w,h]];
 for(let f=0;f<6;f++){const[x,y,W,H]=R[f],u0=x/64,u1=(x+W)/64,vt=1-y/32,vb=1-(y+H)/32;for(let k=0;k<4;k++){const i=f*4+k;let U=uv.getX(i);const V=uv.getY(i);if(f===4)U=1-U;uv.setXY(i,u0+U*(u1-u0),vb+V*(vt-vb))}}uv.needsUpdate=true;return g}
const GEO={};function sg(k,a){return GEO[k]||(GEO[k]=skinBox(...a))}
function paintSkin(o){const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');x.scale(2,2);const P=(X,Y,W,H,col)=>{x.fillStyle=hex(col);x.fillRect(X,Y,W,H)};
 const SKc=hex(o.skin),HR=hex(o.hair),TOP=hex(o.top||0xeeeeee),BOT=hex(o.bot||0x333333);
 // 머리 (0,0)
 P(0,0,32,16,SKc);P(8,0,8,8,o.hs==='bald'?shd(SKc,1.06):HR);P(16,0,8,8,shd(SKc,.9));
 const hs=o.hs||'short';
 if(hs!=='bald'){P(8,8,8,2,HR);P(0,8,8,3,HR);P(16,8,8,3,HR);P(24,8,8,hs==='long'?8:hs==='pony'?6:5,HR);
  if(hs==='long'){P(8,10,1,5,HR);P(15,10,1,5,HR);P(0,11,8,4,HR);P(16,11,8,4,HR)}
  if(hs==='messy'){P(8,10,1,1,HR);P(11,10,1,1,HR);P(14,10,1,1,HR);P(0,11,2,2,HR);P(22,11,2,2,HR)}}
 // 얼굴은 2배 해상도 패스(face2x)에서 그려요
 if(o.beard){const bc=hex(o.beard);P(8,13,8,3,bc);P(11,14,2,1,shd(bc,.6));P(0,12,8,4,bc);P(16,12,8,4,bc)}
 if(o.cap){const cc=hex(o.cap);P(8,0,8,8,cc);P(0,8,32,2,cc);if(o.capBand)P(0,10,32,1,hex(o.capBand));if(o.capBadge)P(11,8,2,2,'#ffd23a')}
 if(o.beanie){const bc=hex(o.beanie);P(8,0,8,8,bc);P(0,8,32,3,bc);P(0,10,32,1,shd(bc,.75))}

 // 몸통 (16,16) w8 h12 d4
 const st=o.topStyle||'tee';P(16,16,24,16,TOP);P(20,16,8,4,shd(TOP,1.08));
 if(st==='tank'){P(16,20,4,12,'#f4f4f0');P(20,20,8,12,'#f4f4f0');P(28,20,4,12,'#f4f4f0');P(32,20,8,12,'#f4f4f0');P(20,16,8,4,'#f4f4f0');P(20,16,2,4,SKc);P(26,16,2,4,SKc);P(20,20,2,2,SKc);P(26,20,2,2,SKc);P(23,20,2,3,SKc);P(22,20,1,1,SKc);P(25,20,1,1,SKc);P(32,20,2,2,SKc);P(38,20,2,2,SKc)}
 else if(st==='tee'){P(23,20,2,1,SKc)}
 else if(st==='hood'){for(let i=0;i<46;i++){const xx=16+Math.floor(rnd(i*5.1)*24),yy=20+Math.floor(rnd(i*7.3)*12);P(xx,yy,1,1,shd(TOP,rnd(i*2.2)>.5?1.12:.92))}P(20,16,8,4,shd(TOP,.9));P(32,20,8,4,shd(TOP,.8));P(32,20,8,1,shd(TOP,.68));P(22,20,4,1,shd(TOP,.72));P(21,26,6,4,shd(TOP,.86));P(21,26,6,1,shd(TOP,.72));P(21,26,1,4,shd(TOP,.75));P(26,26,1,4,shd(TOP,.75));P(16,31,24,1,shd(TOP,.74));P(19,23,1,1,shd(TOP,1.18));P(35,25,2,2,shd(TOP,1.15));P(30,28,1,2,shd(TOP,1.12))}
 else if(st==='shirt'){P(23,20,2,7,'#f4f4f4');P(23,21,2,6,hex(o.tie||0x7a1f2b));P(22,20,1,2,'#f4f4f4');P(25,20,1,2,'#f4f4f4');P(20,31,8,1,'#1a1a1a')}
 else if(st==='uniform'){P(22,20,4,1,hex(o.collar||0x9cc6ea));P(23,21,2,5,hex(o.collar||0x9cc6ea));P(23,21,2,4,hex(o.tie||0x2fa84f));P(26,22,2,1,'#f4f4f4');P(26,23,2,1,'#e0c060');P(16,24,24,1,hex(o.band||0x2fa84f));P(20,31,8,1,'#111');P(22,28,1,1,'#d0d0d0');P(25,28,1,1,'#d0d0d0')}
 else if(st==='guard'){P(16,26,24,1,'#f0e020');P(16,27,24,1,'#c8ccd2');P(26,21,1,3,'#111');P(26,21,1,1,'#c8323a');P(21,22,2,1,'#ffd23a');P(20,31,8,1,'#111')}
 else if(st==='apron'){const A=hex(o.apron||0xc8323a);P(21,22,6,10,A);P(21,20,1,2,A);P(26,20,1,2,A);P(32,25,8,1,A);P(16,25,4,1,A);P(28,25,4,1,A);P(22,23,2,1,'#ffffff');P(23,26,2,2,shd(A,.8))}
 else if(st==='cardigan'){P(23,20,2,12,'#f4f0e6');P(22,22,1,1,'#7a5a30');P(22,25,1,1,'#7a5a30');P(22,28,1,1,'#7a5a30');P(25,22,1,2,'#4060a0')}
 else if(st==='coat'){P(23,20,1,12,shd(TOP,.7));P(22,23,1,1,'#2a1a10');P(22,27,1,1,'#2a1a10');P(18,26,2,2,'#8a7a5a');P(34,22,3,2,'#5a6a4a');P(29,28,2,2,'#7a5a4a');P(23,20,2,1,SKc)}
 // 팔 (40,16) w4 h12 d4
 const sl=o.sleeve||(st==='tank'?'none':st==='tee'||st==='apron'?'short':'long');const SLc=hex(o.sleeveCol||(st==='apron'?0xf4f4f4:TOP));
 P(40,16,16,16,SKc);P(44,16,4,4,sl==='none'?SKc:SLc);P(48,16,4,4,shd(SKc,.9));
 if(sl==='short')P(40,20,16,4,SLc);if(sl==='long'){P(40,20,16,10,SLc);P(40,29,16,1,shd(SLc,.8));if(st==='hood'){P(40,25,16,2,shd(SLc,1.14));P(44,26,4,1,shd(SLc,1.22));P(40,28,16,2,shd(SLc,.72));P(41,23,1,1,shd(SLc,.88));P(50,21,1,2,shd(SLc,.88))}}
 if(st==='guard'&&sl==='long')P(40,26,16,1,'#f0e020');if(st==='uniform')P(40,27,16,1,hex(o.band||0x2fa84f));
 // 다리 (0,16) w4 h12 d4
 const bs=o.botStyle||'pants';P(0,16,16,16,SKc);
 if(bs==='briefs'){const BR=hex(o.brief||0xcfe0f4);P(0,20,16,4,BR);P(0,20,16,1,'#f4f4f4');P(4,16,4,4,BR);P(0,30,16,2,shd(SKc,.9));P(8,16,4,4,shd(SKc,.85))}
 else if(bs==='skirt'){P(0,20,16,5,BOT);P(4,16,4,4,BOT);P(0,30,16,2,hex(o.shoe||0x222222));P(8,16,4,4,hex(o.shoe||0x222222))}
 else{P(0,20,16,10,BOT);P(4,16,4,4,BOT);P(0,30,16,2,hex(o.shoe||0x222222));P(8,16,4,4,shd(hex(o.shoe||0x222222),.8));if(o.jeans){P(4,22,1,6,shd(BOT,1.15));P(0,26,16,1,shd(BOT,.85))}if(o.torn){P(1,24,2,2,SKc);P(9,25,3,1,SKc);P(1,23,2,1,'#e8eef6');P(9,24,3,1,'#e8eef6');P(1,26,2,1,'#e8eef6');P(6,21,1,2,SKc);P(13,22,2,1,SKc);P(0,29,16,1,shd(BOT,1.25))}}
 if(o.coatLong){P(0,20,16,4,TOP)}
 if(o.slip){P(0,31,16,1,'#3a7ad0');P(8,16,4,4,'#3a7ad0');P(5,30,2,1,'#3a7ad0')}
 const im=x.getImageData(0,0,128,64),d=im.data;for(let i=0;i<128*64;i++){const px=i%128,py=i/128|0,face=px>=16&&px<32&&py>=16&&py<32;const k=(face?.975:.95)+rnd(i*1.7+(o.sd||0))*(face?.04:.085);d[i*4]*=k;d[i*4+1]*=k;d[i*4+2]*=k}x.putImageData(im,0,0);
 x.setTransform(1,0,0,1,0,0);face2x(x,o,SKc,HR);
 return c}
// 🎨 v371: 2배 해상도 얼굴 — 플레이어는 또렷한 애니 눈, NPC는 흰자·하이라이트가 있는 눈
function face2x(x,o,SKc,HR){const Q=(X,Y,W,H,col)=>{if(typeof W==='string'){const c_=W;W=H;H=col;col=c_}x.fillStyle=typeof col==='number'?hex(col):col;x.fillRect(X,Y,W||1,H||1)};const E=hex(o.eye||'#2a1a10');
 if(o.brave){const eye=(ex,ey,m)=>{const D='#24140e',I='#3e1e10',IM='#7a3e18',IL='#c87a30',IB='#f0b050',PU='#120804',ow=m?ex-1:ex+4,iw=m?ex+4:ex-1;
   Q(ex-(m?1:0),ey,D,5,1);Q(ex,ey+1,I,4,1);Q(ex,ey+2,IM);Q(ex+1,ey+2,PU,2,2);Q(ex+3,ey+2,IM);Q(ex,ey+3,IL);Q(ex+3,ey+3,IL);Q(ex,ey+4,IB,4,1);Q(ex+1,ey+4,'#f8d080',2,1);
   Q(ex+1,ey+1,'#ffffff');Q(ex+2,ey+1,'#e8d0c0');Q(ex+2,ey+3,'#3a1c0c');Q(ow,ey+1,D);Q(ow,ey+2,'#fbf4ea');Q(ow,ey+3,'#fbf4ea');Q(iw,ey+2,'#fbf4ea');Q(iw,ey+3,'#efe4d8');Q(m?ex:ex+2,ey+5,shd(SKc,.9),2,1)};
  const BR=shd(HR,.7);Q(18,21,4,1,BR);Q(22,21,1,1,shd(HR,.85));Q(26,21,4,1,BR);Q(25,21,1,1,shd(HR,.85));eye(18,22,0);eye(26,22,1);
  Q(24,25,1,2,shd(SKc,.88));Q(23,27,1,1,shd(SKc,.9));Q(23,29,2,1,'#9a4a3a');Q(22,28,1,1,'#a8584a');Q(25,28,1,1,'#a8584a')}
 else if(o.cute){const eye=(ex,ey)=>{Q(ex,ey,'#2a1812',4,1);Q(ex,ey+1,E,4,3);Q(ex+1,ey+2,shd(E,.5),2,1);Q(ex+1,ey+1,'#ffffff');Q(ex,ey+3,shd(E,1.6),4,1);Q(ex+2,ey+3,'#fff2c8')};eye(18,22);eye(26,22);
  Q(17,27,2,1,'#f2a8a0');Q(29,27,2,1,'#f2a8a0');Q(23,28,2,1,'#8a2f3a');Q(23,29,2,1,'#e07a80')}
 else{const BR=shd(HR,.68);Q(18,21,3,1,BR);Q(27,21,3,1,BR);
  for(const[ex,wx]of[[19,18],[27,29]]){Q(ex-1,22,'#2a1812',4,1);Q(wx,23,'#fbf6ee',1,2);Q(ex,23,E,2,2);Q(ex,23,'#ffffff');Q(ex+1,24,shd(E,1.5))}
  Q(24,25,1,2,shd(SKc,.88));Q(23,28,2,1,o.mouth||'#a0564a');Q(22,28,1,1,shd(SKc,.85));Q(25,28,1,1,shd(SKc,.85))}
 if(o.glasses){const G='#26262a';Q(17,22,5,1,G);Q(26,22,5,1,G);Q(17,22,1,4,G);Q(21,22,1,4,G);Q(26,22,1,4,G);Q(30,22,1,4,G);Q(17,25,5,1,G);Q(26,25,5,1,G);Q(22,23,4,1,G);Q(18,23,1,1,'#cfe6f8');Q(27,23,1,1,'#cfe6f8')}
 if(o.blush){Q(17,27,2,1,'#f0a0a0');Q(29,27,2,1,'#f0a0a0')}}
const SHTEX=cvTex(64,64,(c)=>{const g=c.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}),SHMAT=new THREE.MeshBasicMaterial({map:SHTEX,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),SHGEO=new THREE.PlaneGeometry(.9,.9).rotateX(-Math.PI/2);
function blobSh(g){const m=new THREE.Mesh(SHGEO,SHMAT);m.position.y=.025;m.renderOrder=2;g.add(m);g.userData.sh=m}
function mkPerson(o){const g=new THREE.Group();blobSh(g);const can=paintSkin(o),tex=new THREE.CanvasTexture(can);tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;
 const mat=LMAT({map:tex});
 if(o.real){const r=mkRealRig(o,g);g.rotation.order='YXZ';Object.assign(g.userData,{rig:r,legL:r.L.hip,legR:r.R.hip,armL:r.LA.sh,armR:r.RA.sh,head:r.head,tex,can,mat,real:1});return g}
 if(o.rig){const r=mkRig(o,mat,g);g.rotation.order='YXZ';
  if(o.cap)r.head.add(partMesh([[8.6*PXS,.8*PXS,3.4*PXS,o.cap,0,6.6*PXS,5.2*PXS]]));if(o.hs==='pony')r.head.add(partMesh([[2.6*PXS,6*PXS,2.4*PXS,o.hair,0,3.4*PXS,-5*PXS]]));
  if(o.bag)r.chest.add(partMesh([[7*PXS,8*PXS,2.6*PXS,o.bag,0,1*PXS,-3.4*PXS]]));if(o.radio)r.chest.add(partMesh([[1.2*PXS,2*PXS,.8*PXS,0x111111,2.6*PXS,4*PXS,2.4*PXS]]));if(o.baton)r.pelvis.add(partMesh([[.8*PXS,6*PXS,.8*PXS,0x111111,-4.6*PXS,2*PXS,0]]));
  rigExtras(o,r);
  Object.assign(g.userData,{rig:r,legL:r.L.hip,legR:r.R.hip,armL:r.LA.sh,armR:r.RA.sh,head:r.head,tex,can,mat,phone:!!o.phone});return g}
 const legL=new THREE.Group(),legR=new THREE.Group();legL.position.set(-2*PXS,12*PXS,0);legR.position.set(2*PXS,12*PXS,0);
 for(const L of[legL,legR]){const m=new THREE.Mesh(sg('leg',[4,12,4,0,16]),mat);m.position.y=-6*PXS;L.add(m)}g.add(legL,legR);
 const body=new THREE.Mesh(sg('body',[8,12,4,16,16]),mat);body.position.y=18*PXS;g.add(body);
 const armL=new THREE.Group(),armR=new THREE.Group();armL.position.set(-6*PXS,22*PXS,0);armR.position.set(6*PXS,22*PXS,0);
 for(const A of[armL,armR]){const m=new THREE.Mesh(sg('arm',[4,12,4,40,16]),mat);m.position.y=-4*PXS;A.add(m)}g.add(armL,armR);
 const head=new THREE.Group();head.position.set(0,24*PXS,0);const hm=new THREE.Mesh(sg('head',[8,8,8,0,0]),mat);hm.position.y=4*PXS;head.add(hm);g.add(head);
 const acc=[];
 if(o.cap)head.add(partMesh([[8.6*PXS,.8*PXS,3.4*PXS,o.cap,0,6.6*PXS,5.2*PXS]]));
 if(o.hs==='pony')head.add(partMesh([[2.6*PXS,6*PXS,2.4*PXS,o.hair,0,3.4*PXS,-5*PXS]]));
 if(o.bag)body.add(partMesh([[7*PXS,8*PXS,2.6*PXS,o.bag,0,0,-3.4*PXS],[7.2*PXS,1*PXS,2.8*PXS,shd(hex(o.bag),.7),0,3*PXS,-3.4*PXS]]));
 if(o.phone){const ph=partMesh([[1.8*PXS,3*PXS,.6*PXS,0x111111,0,-11*PXS,1.6*PXS],[1.4*PXS,2.4*PXS,.1*PXS,0x88c0ff,0,-11*PXS,1.95*PXS]]);armR.add(ph)}
 if(o.radio)body.add(partMesh([[1.2*PXS,2*PXS,.8*PXS,0x111111,2.6*PXS,3*PXS,2.4*PXS]]));
 if(o.baton)body.add(partMesh([[.8*PXS,6*PXS,.8*PXS,0x111111,-4.6*PXS,-4*PXS,0]]));
 if(o.case){const c=new THREE.Group();c.position.set(10*PXS,0,-2*PXS);c.add(partMesh([[6.6*PXS,10*PXS,4*PXS,o.case,0,6.4*PXS,0],[.8*PXS,6*PXS,.8*PXS,0x333333,0,14*PXS,0],[6.8*PXS,.6*PXS,4.2*PXS,shd(hex(o.case),.7),0,8*PXS,0]]));g.add(c);g.userData.case=c}
 Object.assign(g.userData,{legL,legR,armL,armR,head,tex,can,mat,phone:!!o.phone});return g}
function repaint(g,o){const c=paintSkin(o),cv=g.userData.can;if(cv.width!==c.width){cv.width=c.width;cv.height=c.height}const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);x.drawImage(c,0,0);g.userData.tex.needsUpdate=true}
/* ===== 관절 복셀 리그 (머리·목·턱 / 가슴·배·골반 / 상완·하완·손·손가락 / 허벅지·종아리·발) ===== */
const PARTS={head:[8,8,8,0,0],body:[8,12,4,16,16],arm:[4,12,4,40,16],leg:[4,12,4,0,16]};
function rectsOf(part,y0,hs){const[pw,ph,pd,u,v]=PARTS[part],sy=v+pd+y0;return[[u+pd+pw,sy,pd,hs],[u,sy,pd,hs],y0===0?[u+pd,v,pw,pd]:[u+pd,sy,pw,1],y0+hs>=ph?[u+pd+pw,v,pw,pd]:[u+pd,sy+hs-1,pw,1],[u+pd,sy,pw,hs],[u+2*pd+pw,sy,pw,hs]]}
function uvBox(w,h,d,R){const g=new THREE.BoxGeometry(w*PXS,h*PXS,d*PXS),uv=g.attributes.uv;for(let f=0;f<6;f++){const[x,y,W,H]=R[f],u0=x/64,u1=(x+W)/64,vt=1-y/32,vb=1-(y+H)/32;for(let k=0;k<4;k++){const i=f*4+k;let U=uv.getX(i);const V=uv.getY(i);if(f===4)U=1-U;uv.setXY(i,u0+U*(u1-u0),vb+V*(vt-vb))}}uv.needsUpdate=true;return g}
function slice(key,part,y0,hs,w,h,d){return GEO['s_'+key]||(GEO['s_'+key]=uvBox(w,h,d,rectsOf(part,y0,hs)))}
/* --- 실사 비율 복셀 플레이어 (부위별 1메시로 합침) --- */
function mkRealRig(o,g){
 const SK=hex(o.skin),SKd=shd(SK,.84),SKh=shd(SK,1.07),HR=hex(o.hair),HRl=shd(HR,1.6),HRd=shd(HR,.7),FADE=shd(HR,1.9),EYE=hex(o.eye||'#3b2416');
 const hood=!!o.hoodie,TOP=hex(o.top),TOPd=shd(TOP,.8),BRF=hex(o.brief||0xcfe0f4),SLIP=!!o.slip;
 const PL=new Map(),put=(j,w,h,d,c,x,y,z,rx,rz)=>{let L=PL.get(j);if(!L)PL.set(j,L=[]);L.push([w,h,d,c,x,y,z,rx||0,rz||0])};
 const box=(j,w,h,d,c,x,y,z,op)=>{op=op||{};const lay=op.lay;
  if(!op.sharp&&Math.min(w,d)>=.06&&(h>=.06||lay)){const st=lay?Math.min(.012,Math.min(w,d)*.1):Math.min(.018,Math.min(w,d)*.16);
   if(lay){put(j,w,h,d-2*st,c,x,y,z);put(j,w-2*st,h,d,c,x,y,z);return}
   put(j,w,h-2*st,d-2*st,c,x,y,z);put(j,w-2*st,h-2*st,d,c,x,y,z);put(j,w-2*st,h,d-2*st,c,x,y,z);return}
  put(j,w,h,d,c,x,y,z,op.rx,op.rz)};
 const stack=(j,c,pr,sub)=>{sub=sub||2;for(let i=0;i<pr.length-1;i++){const a=pr[i],b=pr[i+1];for(let k=0;k<sub;k++){const t0=k/sub,t1=(k+1)/sub,tm=(t0+t1)/2,L=(u,v)=>u+(v-u)*tm,y0=a[0]+(b[0]-a[0])*t0,y1=a[0]+(b[0]-a[0])*t1;
   box(j,L(a[1],b[1]),Math.abs(y1-y0)+.002,L(a[2],b[2]),c,0,(y0+y1)/2,L(a[3]||0,b[3]||0),{lay:1})}}};
 const G=(p,x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);p.add(q);return q};
 const pelvis=G(g,0,.94,0),abd=G(pelvis,0,.06,0),ch=G(abd,0,.2,0),nk=G(ch,0,.28,0),head=G(nk,0,.08,.005);
 // 골반 · 팬티
 stack(pelvis,BRF,[[-.1,.3,.19],[-.04,.335,.2],[.04,.33,.195],[.08,.31,.185]]);box(pelvis,.336,.028,.204,'#5a8ad6',0,.065,0,{sharp:1});
 // 몸통
 stack(abd,TOP,[[0,.31,.185],[.1,.3,.18],[.2,.33,.2]]);
 if(hood){stack(ch,TOP,[[0,.33,.2],[.1,.37,.215],[.2,.4,.21],[.235,.415,.2],[.255,.405,.185],[.27,.37,.17],[.285,.31,.15],[.3,.24,.13],[.315,.16,.12]],3);
  box(abd,.315,.045,.192,TOPd,0,.015,0);box(abd,.2,.11,.02,TOPd,0,.09,.098,{sharp:1});box(abd,.18,.01,.022,shd(TOP,.6),0,.145,.1,{sharp:1});
  box(ch,.012,.13,.012,'#eeeeee',-.04,.18,.112,{sharp:1});box(ch,.012,.11,.012,'#eeeeee',.04,.19,.112,{sharp:1});
  const hb=G(ch,0,.25,-.1);g.userData.hoodJ=hb;box(hb,.3,.16,.08,TOPd,0,-.02,-.02);box(hb,.26,.12,.05,shd(TOP,.55),0,-.01,.02);box(hb,.24,.1,.06,TOP,0,-.1,-.04)}
 else{stack(ch,TOP,[[0,.33,.2],[.1,.37,.215],[.19,.39,.205]],2);stack(ch,SK,[[.19,.39,.2],[.235,.41,.195],[.255,.4,.18],[.27,.37,.17],[.285,.31,.15],[.3,.24,.13],[.315,.16,.12]],3);
  box(ch,.065,.13,.21,TOP,-.11,.22,0,{sharp:1});box(ch,.065,.13,.21,TOP,.11,.22,0,{sharp:1})}
 // 목 · 두상
 stack(nk,SK,[[-.02,.11,.11],[.05,.095,.1],[.1,.1,.105]]);
 stack(head,SK,[[-.012,.09,.11,.03],[.01,.13,.16,.022],[.04,.158,.19,.012],[.08,.178,.205,.005],[.13,.19,.212,0],[.18,.186,.208,0],[.21,.168,.192,-.002],[.235,.13,.155,-.004],[.25,.08,.1,-.004]],3);
 const F={sharp:1};
 for(const s of[-1,1]){
  box(head,.05,.012,.006,SKd,s*.047,.141,.106,F);box(head,.044,.018,.008,'#f6f3ee',s*.047,.125,.107,F);
  box(head,.019,.02,.009,EYE,s*.044,.125,.109,F);box(head,.009,.011,.01,'#120a06',s*.044,.124,.11,F);box(head,.005,.005,.011,'#ffffff',s*.04,.13,.111,F);
  box(head,.05,.006,.01,'#1a110b',s*.047,.135,.109,F);box(head,.012,.005,.01,'#1a110b',s*.072,.132,.109,{sharp:1,rz:-s*.5});box(head,.036,.004,.008,SKd,s*.047,.114,.107,F);
  box(head,.062,.015,.016,HRd,s*.05,.156,.106,{sharp:1,rz:s*.13});box(head,.02,.012,.014,HRd,s*.02,.152,.106,F);
  box(head,.02,.055,.045,SK,s*.1,.115,0,F);box(head,.01,.03,.025,SKd,s*.106,.115,0,F);
  box(head,.022,.03,.006,SKh,s*.072,.098,.104,F);box(head,.006,.05,.03,SKd,s*.088,.03,.07,F)}
 box(head,.022,.05,.02,SK,0,.103,.115,F);box(head,.01,.045,.004,SKh,0,.106,.126,F);box(head,.034,.022,.026,SK,0,.077,.12,F);
 box(head,.012,.006,.01,'#7a4a35',-.009,.065,.124,F);box(head,.012,.006,.01,'#7a4a35',.009,.065,.124,F);box(head,.006,.012,.004,SKd,0,.056,.112,F);
 box(head,.05,.008,.01,'#a8665a',0,.047,.11,F);box(head,.048,.003,.011,'#5a2e26',0,.042,.111,F);box(head,.044,.01,.012,'#bf7c6a',0,.035,.11,F);box(head,.03,.01,.006,SKd,0,.016,.104,F);
 if(o.beard){const BD=hex(o.beard);box(head,.12,.03,.03,BD,0,.012,.085,F);box(head,.07,.012,.012,BD,0,.054,.112,F);for(const s of[-1,1])box(head,.02,.06,.1,BD,s*.08,.04,.04,F)}
 // 헤어 (투블럭 + 넘긴 앞머리)
 stack(head,HR,[[.165,.206,.228,-.008],[.2,.204,.226,-.01],[.23,.19,.216,-.01],[.255,.158,.188,-.008],[.272,.11,.14,-.004]]);
 stack(head,HR,[[.04,.17,.06,-.085],[.1,.196,.07,-.087],[.17,.204,.07,-.09]]);
 for(const s of[-1,1]){box(head,.012,.07,.15,FADE,s*.1,.135,-.02,F);box(head,.012,.04,.13,HRd,s*.101,.185,-.015,F)}
 box(head,.19,.022,.04,HR,0,.198,.09,F);
 [[-.075,.215,.022,HRd],[-.05,.232,.03,HR],[-.025,.246,.036,HRl],[0,.254,.04,HR],[.025,.256,.038,HRl],[.05,.25,.034,HR],[.073,.236,.028,HRd]].forEach(([x,y,hh,c],i)=>{box(head,.026,hh+.03,.05,c,x,y,.088,{sharp:1,rz:-.28,rx:-.25});box(head,.02,.018,.04,i%2?HR:HRl,x+.012,y+hh*.5+.012,.075,{sharp:1,rz:-.45})});
 for(let i=0;i<6;i++)box(head,.012,.012,.12,i%2?HRl:HRd,-.06+i*.024,.278-Math.abs(i-2.5)*.006,0,{sharp:1,rx:-.15});
 box(head,.006,.05,.06,HRd,-.055,.235,.06,F);
 if(o.hs==='long'){stack(head,HR,[[-.08,.2,.08,-.08],[.04,.21,.08,-.085]]);for(const s of[-1,1])box(head,.03,.18,.14,HR,s*.1,.07,-.02,F)}
 if(o.hs==='pony'){box(head,.06,.06,.06,HRd,0,.16,-.125,F);stack(head,HR,[[-.12,.05,.05,-.16],[.13,.07,.07,-.14]])}
 // 팔
 const arm=s=>{const C=hood?TOP:SK,sh=G(ch,s*.225,.22,0),el=G(sh,0,-.29,0),wr=G(el,0,-.27,0);
  stack(sh,C,[[.06,.06,.08],[.04,.095,.105],[0,.112,.115],[-.04,.115,.115],[-.12,.1,.105],[-.24,.088,.092],[-.31,.084,.088]]);
  stack(el,C,[[.03,.084,.088],[-.06,.092,.095],[-.18,.078,.08],[-.27,.066,.068]]);
  if(hood){box(el,.088,.045,.09,TOPd,0,-.245,0);box(el,.04,.05,.012,shd(TOP,.65),0,-.02,-.048,F)}
  box(wr,.072,.09,.034,SK,0,-.045,0,F);for(let f=0;f<4;f++)box(wr,.016,.07,.03,SK,-.027+f*.018,-.12,0,F);box(wr,.02,.055,.025,SK,s*.04,-.06,.03,{sharp:1,rz:s*.4});
  return{sh,el,wr}};
 // 다리
 const leg=s=>{const hip=G(pelvis,s*.09,-.06,0),knee=G(hip,0,-.44,0),ank=G(knee,0,-.42,0);
  stack(hip,BRF,[[.04,.155,.165],[-.11,.15,.158]]);stack(hip,SK,[[-.11,.14,.15],[-.28,.125,.13],[-.42,.108,.115],[-.47,.105,.112]]);
  stack(knee,SK,[[.03,.112,.118],[-.04,.115,.12,-.004],[-.14,.122,.13,-.01],[-.28,.095,.1,-.004],[-.4,.078,.085],[-.44,.076,.082]]);
  box(knee,.05,.04,.03,SKd,0,-.01,.06,F);
  if(SLIP){box(ank,.12,.025,.27,'#2d6fb7',0,-.075,.05,F);box(ank,.115,.03,.06,'#f2f2f2',0,-.045,.09,F);box(ank,.09,.07,.2,SK,0,-.03,.04)}
  else{box(ank,.09,.07,.22,SK,0,-.04,.04);for(let t=0;t<4;t++)box(ank,.018,.02,.03,SK,-.03+t*.02,-.065,.155,F)}
  return{hip,knee,ank}};
 const r={pelvis,chest:abd,head,L:leg(1),R:leg(-1),LA:arm(1),RA:arm(-1),base:.94};
 for(const[j,L]of PL){const m=new THREE.Mesh(mergeGeos(L.map(([w,h,d,c,x,y,z,rx,rz])=>({geo:gbox(w,h,d),matrix:new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,0,rz)),new THREE.Vector3(1,1,1)),color:c}))),VC);m.castShadow=true;j.add(m)}
 return r}
function mkRig(o,mat,g){const Ms=geo=>new THREE.Mesh(geo,mat),sk=hex(o.skin);
 const pelvis=new THREE.Group();pelvis.position.y=12*PXS;g.add(pelvis);
 const abd=Ms(slice('abd','body',7,5,7.6,5,3.8));abd.position.y=2.5*PXS;pelvis.add(abd);
 const hipB=Ms(slice('hipb','leg',0,1,8,1.4,4.2));hipB.position.y=-.3*PXS;pelvis.add(hipB);
 const chest=new THREE.Group();chest.position.y=5*PXS;pelvis.add(chest);
 const ch=Ms(slice('chest','body',0,7,8,7,4));ch.position.y=3.5*PXS;chest.add(ch);
 const leg=sx=>{const hip=new THREE.Group();hip.position.set(sx*2*PXS,0,0);pelvis.add(hip);
  const th=Ms(slice('thigh','leg',0,6,4,6,4));th.position.y=-3*PXS;hip.add(th);
  const knee=new THREE.Group();knee.position.y=-6*PXS;hip.add(knee);
  const sh=Ms(slice('shin','leg',6,4,3.6,4.2,3.6));sh.position.y=-2*PXS;knee.add(sh);
  const ank=new THREE.Group();ank.position.y=-4*PXS;knee.add(ank);
  const ft=Ms(slice('foot','leg',10,2,4,2,6));ft.position.set(0,-1*PXS,.9*PXS);ank.add(ft);return{hip,knee,ank}};
 const arm=sx=>{const sh=new THREE.Group();sh.position.set(sx*6*PXS,6*PXS,0);chest.add(sh);
  const up=Ms(slice('uarm','arm',0,6,4,6,4));up.position.y=-2.3*PXS;sh.add(up);
  const el=new THREE.Group();el.position.y=-5.3*PXS;sh.add(el);
  const fo=Ms(slice('farm','arm',6,4,3.6,4.2,3.6));fo.position.y=-2*PXS;el.add(fo);
  const wr=new THREE.Group();wr.position.y=-4*PXS;el.add(wr);
  const hd=Ms(slice('hand','arm',10,2,3.4,2.2,3.2));hd.position.y=-1*PXS;wr.add(hd);
  if(o.fingers){const fc=shd(sk,.9),L=[];for(let i=0;i<4;i++)L.push([.62*PXS,1.3*PXS,.75*PXS,fc,(-1.2+i*.8)*PXS,-2.6*PXS,.55*PXS]);L.push([.8*PXS,1.3*PXS,.8*PXS,shd(sk,.95),-sx*1.9*PXS,-1.3*PXS,.9*PXS]);wr.add(partMesh(L))}
  return{sh,el,wr}};
 const L=leg(1),R=leg(-1),LA=arm(1),RA=arm(-1);
 const head=new THREE.Group();head.position.y=7*PXS;chest.add(head);
 head.add(partMesh([[3.4*PXS,1.4*PXS,3.2*PXS,shd(sk,.86),0,.4*PXS,-.2*PXS]]));
 const hm=Ms(slice('headT','head',0,7,8,7,8));hm.position.y=4.5*PXS;head.add(hm);
 const jaw=Ms(slice('jaw','head',7,1,7,1.1,7.2));jaw.position.set(0,.55*PXS,.3*PXS);head.add(jaw);
 return{pelvis,chest,head,L,R,LA,RA}}
function rigExtras(o,r){const P=PXS,sk=hex(o.skin),HR=hex(o.hair||'#222');
 if(o.hair3d&&o.hs!=='bald'){const L=[];const hb=(w,h,d,x,y,z,k)=>L.push([w*P,h*P,d*P,shd(HR,k||1),x*P,y*P,z*P]);const hs=o.hs||'short';
  // 두피 캡 + 둥근 돔 (아래는 어둡게, 위는 밝게 — 입체 음영)
  hb(8.8,1.2,8.8,0,8.5,0,.98);hb(8.2,.9,8.2,0,9.4,-.15,1.05);hb(6.6,.7,6.6,0,10.1,-.3,1.12);hb(4.4,.4,4.4,0,10.55,-.4,1.18);
  // 윤기 하이라이트 (위쪽 앞 대각선 띠)
  hb(4.6,.3,1,-.8,10.22,1.6,1.55);hb(2.6,.3,1,1.5,10.0,2.6,1.45);hb(1.6,.25,.9,-2.4,9.9,2.9,1.4);
  // 뒷머리: 층을 나눠 끝이 삐침
  hb(8.6,hs==='long'?7.4:4.2,1.3,0,hs==='long'?4.8:6.3,-4.45,.86);hb(7.6,1.2,1.2,0,hs==='long'?1.6:4.6,-4.6,.8);
  for(let i=0;i<5;i++)hb(1.5,1+rnd(i*7)*.8,1.1,-3.2+i*1.6,(hs==='long'?1.2:4.1)-rnd(i*2)*.4,-4.75,.78+rnd(i)*.1);
  // 옆머리 + 구레나룻
  for(const sx of[-1,1]){hb(1.2,hs==='long'?6.8:3.4,6.2,sx*4.45,hs==='long'?5.2:6.9,-.8,.9);hb(1.05,1.9,1.1,sx*4.4,5,1.9,.82);hb(1.1,1.2,1.4,sx*4.5,7.6,2.6,.95)}
  // 앞머리: 한쪽으로 쓸어 넘긴 결 (길이·깊이 다르게)
  const FR=[[-3.4,3.0,.92],[-2.1,2.4,1.02],[-.8,3.1,.96],[.5,2.5,1.08],[1.8,1.9,1.0],[3.2,1.4,.94]];
  FR.forEach(([x,len,k],i)=>{hb(1.45,len,1.25,x,8.6-len/2,4.25,k);hb(.9,.8,.7,x+.35,8.6-len+.25,4.55,k*1.12);hb(1.3,.35,.4,x-.1,8.45,4.75,k*1.3)});
  // 바보털
  hb(.6,1.4,.6,.8,11.0,.4,1.1);hb(.6,.6,.6,1.3,11.6,.8,1.18);
  if(hs==='messy')for(let i=0;i<7;i++)hb(1.1,1+rnd(i*11)*1.2,1.1,-3.3+i*1.1,10.2+rnd(i*3)*.5,-2.4+rnd(i*5)*4.4,1.05+rnd(i)*.15);
  if(hs==='pony'){hb(2.2,2.2,1.6,0,6.6,-5.2,.9);hb(1,1,1,0,6.6,-6.1,1.6);for(let i=0;i<4;i++)hb(1.9-i*.3,1.6,1.7-i*.2,0,5.2-i*1.4,-5.9-i*.25,.88+i*.04)}
  r.head.add(partMesh(L))}
 r.head.scale.setScalar(o.headS||(o.cute?1.07:1));
 if(o.hoodie){const C=hex(o.top),dk=shd(C,.74),md=shd(C,.86),lt=shd(C,1.1),W='#eeeeee';
  r.chest.add(partMesh([[7.8*P,4.4*P,3*P,md,0,6.4*P,-3.3*P],[8.2*P,1.2*P,3.4*P,dk,0,8.9*P,-3.3*P],[6.2*P,.6*P,2*P,shd(C,.5),0,9.55*P,-3*P],[6.4*P,1.6*P,1.2*P,lt,0,7.6*P,-1.7*P],[6*P,3*P,.7*P,dk,0,5.6*P,-4.85*P],[.5*P,4.2*P,.3*P,shd(C,.6),0,6.5*P,-4.85*P],[7.6*P,.5*P,.4*P,shd(C,.62),0,4.6*P,-4.75*P],
   [2.2*P,1.3*P,3.4*P,md,-2.6*P,7.25*P,.2*P],[2.2*P,1.3*P,3.4*P,md,2.6*P,7.25*P,.2*P],[3*P,.9*P,1*P,dk,0,6.9*P,1.95*P],
   [.45*P,3.2*P,.35*P,W,-1*P,5.2*P,2.15*P],[.45*P,3.2*P,.35*P,W,1*P,5.1*P,2.15*P],[.7*P,.6*P,.5*P,'#cfcfcf',-1*P,3.45*P,2.2*P],[.7*P,.6*P,.5*P,'#cfcfcf',1*P,3.35*P,2.2*P]]));
  r.pelvis.add(partMesh([[5.8*P,2.6*P,.7*P,md,0,2.2*P,2.15*P],[5.8*P,.4*P,.8*P,dk,0,3.4*P,2.2*P],[.4*P,2.2*P,.8*P,dk,-2.75*P,2.1*P,2.2*P],[.4*P,2.2*P,.8*P,dk,2.75*P,2.1*P,2.2*P],[8.3*P,1*P,4.3*P,dk,0,.4*P,0]]));
  for(const A of[r.LA,r.RA]){A.el.add(partMesh([[3.9*P,1.1*P,3.9*P,lt,0,.05*P,0],[3.9*P,1*P,3.9*P,dk,0,-3.4*P,0],[3.7*P,.35*P,3.7*P,shd(C,.66),0,-3.95*P,0]]))}}
 for(const Lg of[r.L,r.R]){Lg.knee.add(partMesh([[3.9*P,1.1*P,3.9*P,o.botStyle==='briefs'||o.torn?shd(sk,.92):shd(hex(o.bot||0x333333),1.05),0,0,.1*P]]));
  if(o.slip)Lg.ank.add(partMesh([[4.4*P,.7*P,6.6*P,'#f2f2f2',0,-2.05*P,.9*P],[4.5*P,1*P,1.8*P,'#3a7ad0',0,-1.3*P,2.2*P],[4.5*P,.4*P,1.9*P,'#2a5aa8',0,-.75*P,2.2*P]]));
  else if(o.botStyle!=='briefs')Lg.ank.add(partMesh([[4.3*P,.6*P,6.5*P,'#e8e8e8',0,-2.05*P,.9*P]]))}}
const POSE0={ab:0,py:0,pry:0,prx:0,crx:0,cry:0,hL:0,hR:0,kL:0,kR:0,aL:0,aR:0,sL:0,sR:0,sLz:0,sRz:0,eL:0,eR:0,wL:0,wR:0,hx:0,hy:0};
let FDT=1/60;const PZETA={hx:.5,hy:.5,crx:.62,cry:.6,py:.55,prx:.65,pry:.65,ab:1};
function setPose(u,P,k){const r=u.rig;if(!r)return;const c=u.cur||(u.cur=Object.assign({},POSE0)),v=u.vel||(u.vel={}),dt=Math.min(.05,Math.max(.004,FDT));
 if(k>=.999){for(const key in POSE0){c[key]=P[key]||0;v[key]=0}}
 else{const w=-Math.log(Math.max(1e-4,1-k))/dt,wn=Math.min(w*1.3,1.15/dt);for(const key in POSE0){const t=P[key]||0,z=PZETA[key]||.66;if(z>=1||wn*dt>1.1){c[key]+=(t-c[key])*k;v[key]=0;continue}const vv=(v[key]||0)+((t-c[key])*wn*wn-2*z*wn*(v[key]||0))*dt;v[key]=vv;c[key]+=vv*dt}}
 r.pelvis.position.y=(r.base||12*PXS)+c.py-(c.ab||0)*((r.base||12*PXS)-12*PXS);r.pelvis.rotation.x=c.prx;r.pelvis.rotation.y=c.pry;r.chest.rotation.x=c.crx;r.chest.rotation.y=c.cry;
 r.L.hip.rotation.x=c.hL;r.R.hip.rotation.x=c.hR;r.L.knee.rotation.x=c.kL;r.R.knee.rotation.x=c.kR;r.L.ank.rotation.x=c.aL;r.R.ank.rotation.x=c.aR;
 r.LA.sh.rotation.x=c.sL;r.RA.sh.rotation.x=c.sR;r.LA.sh.rotation.z=c.sLz;r.RA.sh.rotation.z=-c.sRz;r.LA.el.rotation.x=c.eL;r.RA.el.rotation.x=c.eR;r.LA.wr.rotation.x=c.wL;r.RA.wr.rotation.x=c.wR;r.head.rotation.x=c.hx;r.head.rotation.y=c.hy}
function runPose(p){const s=Math.sin(p),c=Math.cos(p);
 const leg=q=>{const sq=Math.sin(q),cq=Math.cos(q);return{h:-1.05*sq-.15,k:.28+1.75*Math.max(0,cq)*(.55+.45*Math.max(0,sq+.3))+.22*Math.max(0,-cq)*Math.max(0,sq),a:cq>0?-.35*cq:.45*Math.max(0,-sq)}};
 const L=leg(p),Rr=leg(p+Math.PI);
 return{py:-.05*(1-Math.abs(s)),pry:-.2*s,crx:.3+.04*Math.cos(2*p),cry:.24*s,hL:L.h,hR:Rr.h,kL:L.k,kR:Rr.k,aL:L.a,aR:Rr.a,
  sL:1.05*s,sR:-1.05*s,sLz:.1,sRz:.1,eL:-1.45-.35*Math.max(0,-s),eR:-1.45-.35*Math.max(0,s),wL:-.2,wR:-.2,hx:-.22,hy:-.14*s}}
function walkPose(ph,moving,run,t){const s=Math.sin(ph),c=Math.cos(ph);if(moving&&run)return runPose(ph);
 if(!moving)return{crx:.02*Math.sin(t*1.8),sLz:.06,sRz:.06,eL:-.14,eR:-.14,kL:.04,kR:.04,hx:.02*Math.sin(t*.7)};
 const A=run?.85:.5,K=run?1.35:.75;
 return{py:-Math.abs(s)*(run?.05:.025),crx:run?.22:.04,cry:s*(run?.16:.1),hL:-A*s,hR:A*s,kL:.08+K*Math.max(0,c),kR:.08+K*Math.max(0,-c),aL:-.3*Math.max(0,c),aR:-.3*Math.max(0,-c),
  sL:A*.85*s,sR:-A*.85*s,sLz:.08,sRz:.08,eL:-(run?1.25:.3)-.2*Math.max(0,-s),eR:-(run?1.25:.3)-.2*Math.max(0,s),hx:run?-.12:0}}
const SIT={ab:1,py:.45-12*PXS,hL:-1.5,hR:-1.5,kL:1.5,kR:1.5,aL:.05,aR:.05,crx:.06,sL:-.35,sR:-.35,sLz:.1,sRz:.1,eL:-.7,eR:-.7};
const FLOORSIT={ab:1,py:.12-12*PXS,hL:-1.45,hR:-1.45,kL:.45,kR:.45,crx:.12,sL:-.5,sR:-.5,sLz:.15,sRz:.15,eL:-.5,eR:-.5};
const SQUAT={ab:1,py:.36-12*PXS,hL:-1.75,hR:-1.6,kL:2.35,kR:2.25,aL:-.55,aR:-.5,crx:.42,prx:.08,sL:-.85,sR:-.8,sLz:.18,sRz:.18,eL:-.55,eR:-.6,wL:-.2,wR:-.2,hx:-.28};
const LIE={hL:-.12,hR:-.12,kL:.35,kR:.35,sLz:.12,sRz:.12,eL:-.15,eR:-.15,hx:-.15};

/* ================= 역 만들기 ================= */
let scene,root,cam,amb,hemi,dl;
const SOL=[],INT=[];
let CUR=null;
function bx(x0,y0,z0,x1,y1,z1,mat,o){o=o||{};const w=x1-x0,h=y1-y0,d=z1-z0;const g=new THREE.BoxGeometry(w,h,d);if(mat.map)uvScale(g,w,h,d,mat.userData.ts||1);const m=new THREE.Mesh(g,mat);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);(CUR||root).add(m);if(o.dyn)m.userData.dyn=1;let s=null;if(o.solid!==false){s={x0,x1,y0,y1,z0,z1};SOL.push(s)}m.userData.sol=s;return m}
function cyl(x,y0,z,r,h,mat,solid){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,8),mat);m.position.set(x,y0+h/2,z);(CUR||root).add(m);if(solid!==false)SOL.push({x0:x-r,x1:x+r,y0,y1:y0+h,z0:z-r,z1:z+r});return m}
function sign(txt,sub,x,y,z,ry,w,h,bg,fg){const H=Math.round(512*h/w);const t=cvTex(512,H,(c,W,Hh)=>{c.fillStyle=bg;c.fillRect(0,0,W,Hh);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font=`bold ${Math.round(Hh*(sub?.4:.56))}px sans-serif`;c.fillText(txt,W/2,sub?Hh*.37:Hh/2,W*.94);if(sub){c.font=`${Math.round(Hh*.22)}px sans-serif`;c.fillText(sub,W/2,Hh*.78,W*.94)}});const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=ry||0;(CUR||root).add(m);return m}
function drawExitView(){if(!EXV)return;const m=S?S.t%1440:600,hh=m/60,key=Math.floor(m/20);if(drawExitView.k===key)return;drawExitView.k=key;
 const sa=(hh-6)/12*Math.PI,sy=Math.sin(sa),day=Math.max(0,Math.min(1,(sy+.08)/.35)),du=Math.max(0,1-Math.abs(sy)/.3)*(sy>-.2?1:0),c=EXV.material.map.image.getContext('2d'),W=256,H=132;
 const mix=(a,b,k)=>{const p=x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)],A=p(a),B_=p(b);return`rgb(${A.map((v,i)=>Math.round(v+(B_[i]-v)*k)).join(',')})`};
 let top=mix('#060a18','#4a8fe0',day),bot=mix('#1a2340','#d8eefc',day);if(du>0){top=mix(top.replace(/rgb\((\d+),(\d+),(\d+)\)/,(_,a,b,d)=>'#'+[a,b,d].map(v=>(+v).toString(16).padStart(2,'0')).join('')),'#5a5aa0',du*.4);bot=mix(bot.replace(/rgb\((\d+),(\d+),(\d+)\)/,(_,a,b,d)=>'#'+[a,b,d].map(v=>(+v).toString(16).padStart(2,'0')).join('')),'#f2a070',du*.8)}
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,W,H);
 if(day<.4){c.fillStyle='rgba(255,255,255,'+(.9*(1-day/.4))+')';for(let i=0;i<40;i++)c.fillRect(rnd(i*7)*W|0,rnd(i*13)*60|0,1,1)}
 for(let i=0;i<12;i++){const h=40+((i*37)%60),x=i*22-6;c.fillStyle=mix(['#8fa3b8','#d9cfbf','#a8b8c8'][i%3],'#1a2030',(1-day)*.85);c.fillRect(x,H-30-h,20,h);
  for(let y=H-26-h;y<H-34;y+=8)for(let xx=x+3;xx<x+18;xx+=6){const lit=rnd(i*31+y*3+xx)<.35;c.fillStyle=day>.5?'#cfe4f6':lit?(rnd(xx+y)<.5?'#ffd890':'#fff2c8'):'#141a26';c.fillRect(xx,y,3,4)}}
 c.fillStyle='#0a2a5a';c.fillRect(98,10,60,32);c.fillStyle='#ff4040';c.font='bold 18px monospace';c.textAlign='center';c.fillText('D-'+Math.max(0,100-(S?dayIdx():0)),128,33);
 c.fillStyle=mix('#c9b8a0','#2a2a30',(1-day)*.8);c.fillRect(0,H-30,W,30);c.fillStyle=mix('#b4b6b8','#3a3a42',(1-day)*.7);c.fillRect(90,H-44,76,14);c.fillStyle=mix('#5ab8e8','#2a4a6a',(1-day)*.6);c.fillRect(96,H-42,64,8);
 for(let i=0;i<6;i++){const x=20+i*40;c.fillStyle='#333';c.fillRect(x,H-46,6,14);c.fillStyle=['#c8323a','#2d6fb7','#2fa84f'][i%3];c.fillRect(x-1,H-40,8,8)}
 if(day<.5){for(const x of[14,74,134,194,250]){c.fillStyle='#3a3a42';c.fillRect(x,H-58,2,28);const r=c.createRadialGradient(x+1,H-30,1,x+1,H-30,22);r.addColorStop(0,'rgba(255,210,140,.75)');r.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=r;c.fillRect(x-22,H-52,46,30);c.fillStyle='#fff2c8';c.fillRect(x-1,H-59,4,2)}}
 const r=c.createRadialGradient(W/2,H/2,10,W/2,H/2,W*.7);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(1,day>.4?'rgba(255,255,240,.55)':'rgba(20,30,60,.45)');c.fillStyle=r;c.fillRect(0,0,W,H);EXV.material.map.needsUpdate=true;
 if(M.sky)M.sky.color.set(day>.4?(du>.3?0xf2c8a0:0xcfeaff):mix('#1a2340','#3a4a7a',day/.4))}
function lightStrip(x0,x1,z,y){bx(x0,y-.06,z-.12,x1,y,z+.12,M.light,{solid:false})}
function interact(x,y,z,r,label,fn,o){const it=Object.assign({x,y,z,r,label,fn},o||{});INT.push(it);return it}
function stairs(x0,x1,zStart,dir,y0,n){for(let i=0;i<n;i++){const za=zStart+dir*i*.5,zb=za+dir*.5;bx(x0,y0-1,Math.min(za,zb),x1,y0+.25*(i+1),Math.max(za,zb),i%2?M.floor:M.steel)}}
let EXV=null,tDoor=null,tDoorT=0,gDoor=null,fDoor=null;const fItems={};const lids=[],FAUC=[];
let swirl=null,door=null,FLAPS=[],alarmM=[],freight=null,shutter=null;
const OFFICE={x0:8.2,x1:13.3,z0:-30.2,z1:-27.2,dx:10.75,dz:-26.9};
function build(){
 scene=new THREE.Scene();scene.background=new THREE.Color(0x15171c);scene.fog=new THREE.Fog(0x15171c,26,70);
 root=new THREE.Group();scene.add(root);
 amb=new THREE.AmbientLight(0xffffff,.62);hemi=new THREE.HemisphereLight(0xfff8ee,0x404650,.45);dl=new THREE.DirectionalLight(0xffffff,.35);dl.position.set(.4,1,.3);scene.add(amb,hemi,dl);
 cam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.05,320);cam.rotation.order='YXZ';

 /* --- 승강장 (y=0) --- */
 bx(-36,-.6,-5,36,0,4,M.floor);
 bx(-36,-.02,3,36,.01,3.6,M.yel,{solid:false});
 bx(-36,-2.2,4,36,-1.4,10,M.grav,{solid:false});
 for(const z of[5.6,7.9])bx(-36,-1.4,z,36,-1.25,z+.12,M.rail,{solid:false});
 bx(-36,-1.4,4,36,0,4.2,M.dark,{solid:false});
 hideBx(bx(-36,0,4,36,2.4,4.15,M.glass,{solid:true}));
 for(let x=-30;x<=30;x+=12)sign('중앙역  CENTRAL  ·  2',null,x+2,2.62,3.86,Math.PI,2.4,.26,'#1a1d22','#9fffb0');
 bx(-36,0,-5.2,-3.6,4.4,-5,M.wall);bx(3.6,0,-5.2,36,4.4,-5,M.wall);
 bx(-36,1.1,-4.99,-3.6,1.35,-4.98,M.green,{solid:false});bx(3.6,1.1,-4.99,36,1.35,-4.98,M.green,{solid:false});
 bx(-36.2,-1.5,-5.2,-36,4.4,10.5,M.wall);bx(36,-1.5,-5.2,36.2,4.4,10.5,M.wall);
 bx(-36,-1.5,10.3,36,4.4,10.5,M.wall,{solid:false});bx(-36,1.4,10.28,36,1.65,10.3,M.green,{solid:false});
 bx(-36,4.4,-5.2,36,4.6,10.5,M.ceil,{solid:false});
 for(let x=-32;x<=32;x+=8){lightStrip(x-2.5,x+2.5,-1.5,4.38);lightStrip(x-2.5,x+2.5,7,4.38)}
 for(const x of[-24,-12,12,24]){bx(x-.45,0,-1.2,x+.45,4.4,-.3,M.wall)}
 for(const x of[-18,-6,6,18]){hideBx(bx(x-1.4,0,-4.6,x+1.4,.45,-4.1,M.wood));hdBench(x,0,-4.38,1);interact(x,0,-4.2,1.6,'벤치에서 자기',()=>sleepAt('bench'))}
 const ads=[['생수 800원','매점에서 시원하게','#e9f4ff','#1a4f8a'],['?? 시티 녹화 캠페인','나무 한 그루 = 숨 한 번','#e8f6e8','#1e6b34'],['분실물 센터','대합실 왼쪽 끝 · 09~18시','#fff4dc','#8a5a12'],['출근길 안전 운행','어나더 시티 교통공사','#f2f2f2','#333']];
 ads.forEach((a,i)=>sign(a[0],a[1],-27+i*18,2.1,10.28,Math.PI,5,2.2,a[2],a[3]));
 sign('↑  나가는 곳  EXIT','대합실 · 개찰구',0,3.6,-4.98,0,4.4,.7,'#111','#ffd23a');
 // 박스촌
 for(let i=0;i<6;i++){const x=-34.5+(i%3)*1.4,z=-4.4+(i>2?1.1:0);bx(x,0,z,x+1.1,.6+rnd(i)*.5,z+.9,M.box)}
 bx(-31,0,-4.6,-29.2,.12,-2.4,M.box,{solid:false});
 interact(-32.6,0,-2.3,1.5,'박스촌에서 자기',()=>sleepAt('box'));
 // 화물 엘리베이터
 bx(28.4,0,-5.05,31.6,3,-4.98,M.steel,{solid:false});bx(29.95,0,-5.06,30.05,3,-4.96,M.dark,{solid:false});sign('📦 화물 엘리베이터','납품 · 관계자',30,3.4,-4.97,0,3.2,.7,'#333','#ffd23a');
 freight=new THREE.Group();root.add(freight);for(let i=0;i<5;i++){const b=new THREE.Mesh(gbox(.7,.55,.6),M.box);b.position.set(29.2+(i%3)*.75,.28+Math.floor(i/3)*.56,-4.4);b.userData.dyn=1;freight.add(b)}freight.userData.dyn=1;freight.visible=false;
 interact(30,0,-3.9,1.8,'박스 들기',()=>boxPick(),{pickup:1,dynLabel:()=>S.job&&S.job.k==='box'&&!S.job.carry&&S.job.left>0?`박스 들기 (${S.job.left}개 남음)`:null});
 // 돌아가는 포탈
 swirl=mkSwirl();swirl.position.set(34.6,1.3,-1);swirl.rotation.y=-Math.PI/2;root.add(swirl);
 interact(34.2,0,-1,2,'우물 포탈 · 원래 세계로',()=>askBack());

 /* --- 계단 --- */
 stairs(-3.5,3.5,-5,-1,0,24);
 bx(-3.7,0,-17,-3.5,9,-5,M.wall);bx(3.5,0,-17,3.7,9,-5,M.wall);
 bx(-3.5,8.6,-17,3.5,8.8,-5,M.ceil,{solid:false});for(let z=-7;z>-17;z-=4)lightStrip(-1.5,1.5,z,8.58);
 bx(-3.5,.9,-17,-3.42,1,-5,M.steel,{solid:false});bx(3.42,.9,-17,3.5,1,-5,M.steel,{solid:false});

 /* --- 대합실 (y=6) --- */
 bx(-24,5.4,-40,24,6,-17,M.floor);
 bx(-24,6,-17.2,-3.5,10.5,-17,M.wall);bx(3.5,6,-17.2,24,10.5,-17,M.wall);
 bx(-24.2,6,-40,-24,10.5,-17,M.wall);bx(24,6,-40,24.2,10.5,-28.2,M.wall);bx(24,6,-26.6,24.2,10.5,-22.2,M.wall);bx(24,8.4,-28.2,24.2,10.5,-26.6,M.wall);bx(24,6,-20.6,24.2,10.5,-17,M.wall);bx(24,8.4,-22.2,24.2,10.5,-20.6,M.wall);
 bx(-24,6,-40.2,-3.5,10.5,-40,M.wall);bx(3.5,6,-40.2,24,10.5,-40,M.wall);
 bx(-24,7.1,-17.21,-3.5,7.35,-17.2,M.green,{solid:false});bx(3.5,7.1,-17.21,24,7.35,-17.2,M.green,{solid:false});
 bx(-24,10.5,-40,24,10.7,-17,M.ceil,{solid:false});
 for(let x=-18;x<=18;x+=9)for(let z=-20;z>=-37;z-=8.5)lightStrip(x-2,x+2,z,10.48);
 for(const x of[-10,10])bx(x-.5,6,-24.5,x+.5,10.5,-23.5,M.wall);
 sign('2  승강장  Platform','↓  계단',0,9.3,-17.22,Math.PI,4.6,1,'#1d6e3a','#fff');
 // 매점
 bx(-22.5,6,-22,-16,7.1,-21,M.white);bx(-22.5,7.1,-22,-16,7.2,-21,M.wood,{solid:false});bx(-22.5,6,-24.5,-22.3,9.2,-21,M.white);bx(-16.2,6,-24.5,-16,9.2,-21,M.white);for(let k=0;k<3;k++)bx(-22.3,6.6+k*.7,-24.5,-16.2,6.66+k*.7,-24,M.wood,{solid:false});
 bx(-22.5,6,-24.6,-16,9.2,-24.5,M.dark);bx(-22.6,9.2,-24.7,-15.9,9.4,-20.8,M.red,{solid:false});
 sign('🏪 매점  MART','생수 800 · 빵 1,200 · 컵라면 1,500',-19.25,9.7,-20.78,0,6.4,1,'#c8323a','#fff');
 for(let i=0;i<5;i++)bx(-22+i*1.2,7.2,-21.8,-21.3+i*1.2,7.2+.25+rnd(i)*.2,-21.3,[M.blue,M.red,M.green,M.white,M.box][i],{solid:false});
 for(let k=0;k<3;k++)for(let i=0;i<9;i++)bx(-22.1+i*.65,6.66+k*.7,-24.45,-21.7+i*.65,6.66+k*.7+.3,-24.1,[M.blue,M.red,M.green,M.box,M.white][(i+k)%5],{solid:false});
 bx(-18.05,7.2,-21.35,-17.85,7.32,-21.15,M.steel,{solid:false});
 shutter=bx(-22.5,7.2,-21.05,-16,9.2,-20.95,M.steel,{solid:false,dyn:1});shutter.visible=false;
 interact(-17.95,6,-20.6,2,'🔔 호출벨 · 매점',()=>bell(),{deliver:1,dynLabel:()=>S.job&&S.job.k==='box'&&S.job.carry?'📦 매점에 배달하기':null});
 // 발권기
 for(const x of[-14,-11.8]){bx(x,6,-33.6,x+1.6,8,-32.9,M.blue);sign('🎫 승차권','1,400원',x+.8,7.5,-33.62,Math.PI,1.3,.6,'#0d3a73','#fff');sign('발매기 뒷면',null,x+.8,7.6,-32.88,0,1.2,.3,'#0d3a73','#cfe4ff')}
 sign('🎫 승차권 발매기는 개찰구 밖에 있어요','표 없이 타셨다면 역무원에게 정산하세요',-12.2,8.9,-30.83,0,5.2,.8,'#0d3a73','#fff');
 interact(-12.2,6,-30.3,1.8,'유리 너머 발매기',()=>B.tip('🎫 발매기는 개찰구 밖에 있어요… 안에서는 살 수 없어요! 표 없이 들어온 사람은 역무원에게 정산하거나, 다른 방법을 찾아야 해요',3600));
 interact(-12.2,6,-34.3,1.8,'승차권 발매기',()=>buyTicket(),{dynLabel:()=>S&&S.cleared?'🎫 승차권 사기 (1,400원)':null});
 // 식수대 · 자판기
 bx(9,6,-17.8,10.2,7,-17.2,M.steel);bx(9.2,7,-17.7,10,7.12,-17.3,M.white,{solid:false});sign('💧 식수대','무료',9.6,8,-17.18,Math.PI,1.4,.6,'#e9f4ff','#1a4f8a');
 faucet(9.6,7.12,-17.35,Math.PI);
 interact(9.6,6,-18,1.8,'🚰 수도꼭지',()=>tapDrink('tap',9.6,-17.5),{dynLabel:()=>tapLabel(9.6,-17.35)});
 bx(11,6,-18,12.6,8.2,-17.2,M.red);vendingArt();
 interact(11.8,6,-18.4,1.6,'자판기',()=>vend());
 // 화장실 · 경비실 · 분실물 센터
 sign('🚻 화장실',null,23.88,9,-21.4,-Math.PI/2,2,.6,'#2d6fb7','#fff');
 tDoor=bx(24.02,6,-22.15,24.18,8.4,-20.65,M.blue,{dyn:1});tDoor.userData.open=0;hingeDoor(tDoor,24.1,-22.15,'z');
 interact(23.3,6,-21.4,1.5,'화장실 문',()=>{setTDoor(!tDoor.userData.open)},{dynLabel:()=>tDoor.userData.open?'화장실 문 닫기':'🚻 화장실 문 열기'});
 interact(24.9,6,-21.4,1.3,'화장실 문',()=>{setTDoor(!tDoor.userData.open)},{dynLabel:()=>tDoor.userData.open?'화장실 문 닫기':'🚻 화장실 문 열기'});
 /* 화장실 안 */
 bx(24.2,5.4,-25,31,6,-17.6,M.floor);bx(24.2,9,-25,31,9.2,-17.6,M.ceil,{solid:false});lightStrip(26,29.5,-21.3,8.98);
 bx(24.2,6,-25.2,31,9,-25,M.wall);bx(24.2,6,-17.6,31,9,-17.4,M.wall);bx(31,6,-25,31.2,9,-17.6,M.wall);
 bx(24.2,6.9,-25.01,31,7.1,-24.99,M.blue,{solid:false});bx(24.2,6.9,-17.61,31,7.1,-17.59,M.blue,{solid:false});bx(30.99,6.9,-25,31,7.1,-17.6,M.blue,{solid:false});
 // 세면대 (북쪽 벽 z=-17.6)
 for(const x of[26.2,28.4]){bx(x-.6,6,-18.2,x+.6,6.85,-17.6,M.white);bx(x-.45,6.85,-18.1,x+.45,6.95,-17.7,M.steel,{solid:false});faucet(x,6.95,-17.72,Math.PI);
  interact(x,6,-18.7,1.1,'🚰 수도꼭지',()=>tapDrink('toilet',x,-18.05),{dynLabel:()=>tapLabel(x,-17.72)});}
 bx(25.4,7.3,-17.62,29.2,8.5,-17.6,M.glass,{solid:false});sign('거울',null,27.3,8.6,-17.62,Math.PI,.8,.2,'#cfe8ff','#3a5a7a');
 bx(29.8,7.2,-17.85,30.5,7.8,-17.6,M.white,{solid:false});sign('🌬️',null,30.15,7.5,-17.84,Math.PI,.5,.4,'#f2f2f2','#333');
 // 칸막이 화장실 (남쪽)
 for(let k=0;k<3;k++){const x0=25.2+k*1.9;bx(x0,6,-25,x0+.08,8.2,-23.2,M.steel);
  if(k<2){bx(x0+.08,6.3,-23.25,x0+1.82,8.2,-23.17,k===0?M.blue:M.steel,{solid:true});sign(k===0?'🔴 사용 중':'🟢 비어 있음',null,x0+.95,7.9,-23.15,0,.9,.22,'#222',k===0?'#ff6060':'#5de38a')}
  else{bx(x0+.6,6,-24.9,x0+1.3,6.45,-24.2,M.white);bx(x0+.6,6.45,-24.95,x0+1.3,7.2,-24.8,M.white,{solid:false});bx(x0+.65,6.45,-24.85,x0+1.25,6.5,-24.25,M.dark,{solid:false})}}
 interact(29.9,6,-23.6,1.4,'🚽 빈 칸에 숨기',()=>{if(S.star>0){S.hideT=(S.hideT||0)+4;B.tip('🚽 칸에 숨어 숨죽이는 중… (수배가 빠르게 가라앉아요)',2400)}else B.tip('🚽 깨끗한 칸이에요. 볼일은 금방 끝!',1600)});
 cyl(30.4,6,-19.2,.22,.6,M.steel);
 sign('🛡️ 경비실','관계자 외 출입금지',23.88,9,-27.4,-Math.PI/2,2.4,.8,'#333','#ffd23a');
 { const gdr=bx(24.02,6,-28.2,24.18,8.4,-26.6,M.steel,{dyn:1});gDoor=gdr;gdr.userData.open=0;gdr.material=new THREE.MeshBasicMaterial({visible:false});
   const lo=new THREE.Mesh(new THREE.BoxGeometry(.16,1.25,1.6),M.steel);lo.position.y=-1.2+.625;gdr.add(lo);
   const fr=partMesh([[.17,.1,1.6,0x6a7480,0,1.15,0],[.17,1.05,.1,0x6a7480,0,.58,-.75],[.17,1.05,.1,0x6a7480,0,.58,.75],[.17,.06,1.6,0x6a7480,0,.08,0],[.03,.24,.5,0xffd23a,-.09,-.7,0]]);gdr.add(fr);
   const gls=new THREE.Mesh(new THREE.BoxGeometry(.05,1,1.4),LMAT({color:0xbfe3ff,transparent:true,opacity:.28,depthWrite:false}));gls.position.y=.6;gdr.add(gls);
   hingeDoor(gdr,24.1,-28.2,'z'); }
 bx(24.2,5.4,-30.6,28.6,6,-25.6,M.floor);bx(24.2,9,-30.6,28.6,9.2,-25.6,M.ceil,{solid:false});lightStrip(25,28,-28.1,8.98);
 bx(24.2,6,-30.8,28.6,9,-30.6,M.wall);bx(24.2,6,-25.6,28.6,9,-25.4,M.wall);bx(28.6,6,-30.8,28.8,9,-25.4,M.wall);
 bx(27.4,6,-30.4,28.5,6.85,-26.2,M.wood);bx(24.25,6,-30.55,25.2,8.2,-29.9,M.steel);
 { const tvs=cvTex(256,96,(c,W,H)=>{for(let i=0;i<3;i++){const x=i*86+2;c.fillStyle='#0a1a10';c.fillRect(x,2,80,90);c.fillStyle='#2a5a3a';c.fillRect(x+6,40,68,40);c.fillStyle='#5de38a';c.fillRect(x+10,50+i*6,10,20);c.fillRect(x+40,44,6,30);c.font='bold 10px monospace';c.fillText('CAM'+(i+1),x+6,16);c.fillStyle='#ff4a4a';c.fillRect(x+66,8,6,6)}});
   const mon=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.9),new THREE.MeshBasicMaterial({map:tvs}));mon.position.set(28.48,7.45,-28.3);mon.rotation.y=-Math.PI/2;mon.userData.dyn=1;root.add(mon);
   bx(28.5,6.95,-29.55,28.6,7.95,-27.05,M.dark,{solid:false});
   const ch=partMesh([[.55,.08,.55,0x222222,0,.5,0],[.55,.6,.08,0x222222,0,.85,.26],[.06,.5,.06,0x555555,0,.25,0],[.5,.04,.5,0x555555,0,.02,0]]);ch.position.set(26.8,6,-28.2);ch.rotation.y=-Math.PI/2;ch.userData.dyn=1;root.add(ch);
   const cap=partMesh([[.32,.12,.3,0x1f2633,0,0,0],[.36,.03,.2,0x111111,0,-.05,.2],[.1,.06,.02,0xffd23a,0,.02,.16]]);cap.position.set(27.9,6.92,-29.9);cap.userData.dyn=1;root.add(cap);
   const mug=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.13,8),LMAT({color:0xf2f2f2}));mug.position.set(27.8,6.92,-26.7);mug.userData.dyn=1;root.add(mug); }
 sign('근무 수칙','CCTV 상시 감시',24.6,7.9,-25.61,Math.PI,.9,.5,'#f7f2e0','#333');
 interact(25.0,6,-27.4,1.2,'경비실 문',()=>{if(gDoor.userData.open)return;if((NP.gd.mode==='scold'||inGRoom())&&!dlgN){releaseJail();return}B.tip('🔒 문이 잠겨 있어요 — 경비원 얘기가 아직 안 끝났어요',1800)},{dynLabel:()=>gDoor&&gDoor.userData.open?null:'🔒 경비실 문 (잠김)'});
 interact(23.2,6,-27.4,1.8,'경비실',()=>B.tip(NP.gd.mode==='sleep'?'🛡️ 유리창 너머로… 경비원이 의자에 기대 꾸벅꾸벅 졸고 있어요. ZzZ… 문은 잠겨 있어요':'🛡️ 유리창 너머로 CCTV 모니터 3대가 보여요 — 문은 잠겨 있어요 · 관계자 외 출입금지',2400));
 bx(-24,6,-28.6,-23.9,8,-26.2,M.wood,{solid:false});bx(-24,8,-28.6,-23.9,8.8,-26.2,M.glass,{solid:false});sign('📦 분실물 센터','09~18시',-23.88,9.3,-27.4,Math.PI/2,3,.8,'#fff4dc','#8a5a12');
 interact(-23.2,6,-27.4,1.6,'분실물 센터 창구',()=>{const n=NP.lf;if(n&&n.here)talkLF(n);else B.tip('📦 분실물 센터는 09~18시에 열어요',2000)});
 // 벤치 · 쓰레기통
for(const x of[-6,2]){hideBx(bx(x,6,-22,x+4,6.45,-21.5,M.wood));hdBench(x+2,6,-21.75,0);interact(x+2,6,-21.2,1.6,'벤치에서 자기',()=>sleepAt('bench'))}

 TRASH.forEach(([x,z,ry],i)=>{const f=ry?-1:1;hdBin(bx(x-.42,6,z-.3,x+.42,6.9,z+.3,M.steel));bx(x-.43,6.55,z+f*.3-.01,x+.43,6.62,z+f*.3+.01,M.green,{solid:false});
  for(let k=0;k<3;k++)bx(x-.34+k*.24,6.88,z-.18,x-.18+k*.24,6.91,z+.18,M.dark,{solid:false});
  binLabel(x,z,ry);const lid=new THREE.Group();lid.position.set(x,6.92,z);lid.add(partMesh([[.88,.08,.64,0x9aa2aa,0,0,0],[.86,.02,.62,0xc9d0d7,0,.045,0],[.22,.06,.1,0x3a3f46,0,.07,0]]));lid.userData.dyn=1;root.add(lid);lids[i]=lid;
  interact(x,6,z,1.4,'쓰레기통 뒤지기',()=>trashCan(i),{dynLabel:()=>S.job&&S.job.k==='clean'?(S.job.hold>0?`쓰레기 버리기 (${S.job.hold}개)`:'🗑️ 쓰레기통 (주운 걸 여기 버려요)'):null})});
 // 개찰구 (z=-31)
 bx(-24,6,-31.15,-6.4,8.4,-30.85,M.glass);bx(-24,6,-31.2,-6.4,6.9,-30.8,M.steel);
 bx(6.4,6,-31.15,24,8.4,-30.85,M.glass);bx(6.4,6,-31.2,24,6.9,-30.8,M.steel);
 for(let i=0;i<5;i++){const x=-6.4+i*3.2;bx(x-.22,6,-31.9,x+.22,7.05,-30.1,M.dark);alarmM.push(bx(x-.2,7.05,-31.4,x+.2,7.1,-30.6,M.alarm,{solid:false,dyn:1}))}
 for(let i=0;i<4;i++){const x=-4.8+i*3.2;FLAPS.push(bx(x-1.38,6.55,-31.05,x+1.38,7.05,-30.95,M.glass,{dyn:1}));interact(x,6,-30.1,1.7,'개찰구',()=>gate(i),{gate:i,dynLabel:()=>has('ticket')||has('pass')?'개찰구 · 승차권 대기':pl.run?'개찰구 · 달리며 Y로 뛰어넘기!':'개찰구 (승차권 필요)'})}
 sign('개찰구  GATE','승차권을 대 주세요',0,9.6,-30.9,0,5,1,'#111','#5de38a');
 // 역무실 (들어갈 수 있는 방)
 bx(8,6,-27.2,10.25,8.6,-27,M.white);bx(11.25,6,-27.2,13.5,8.6,-27,M.white);bx(10.25,8.1,-27.2,11.25,8.6,-27,M.white,{solid:false});
 bx(8,6,-30.4,13.5,8.6,-30.2,M.white);bx(8,6,-30.2,8.2,8.6,-27.2,M.white);bx(13.3,6,-30.2,13.5,8.6,-27.2,M.white);
 bx(8,8.6,-30.4,13.5,8.7,-27,M.dark,{solid:false});bx(8.2,8.55,-30.2,13.3,8.6,-27.2,M.light,{solid:false});
 sign('🚉 역무실','STAFF ONLY',10.75,8.35,-26.98,0,2.2,.45,'#1d6e3a','#fff');
 door=bx(10.25,6,-27.15,11.25,8.1,-27.05,M.wood,{dyn:1});door.userData.open=0;hingeDoor(door,10.25,-27.1,'x');
 interact(10.75,6,-26.4,1.6,'역무실 문',()=>doorUse(),{dynLabel:()=>door.userData.open?'역무실 문 닫기':'역무실 문 열기'});
 bx(11.4,6,-30.15,13.25,6.8,-29.3,M.wood);bx(12,6.8,-30,12.9,7.5,-29.8,M.dark,{solid:false});sign('📺 CCTV',null,12.45,7.18,-29.79,0,.82,.6,'#0a2a14','#5de38a');
 interact(12.4,6,-28.8,1.3,'CCTV 보기',()=>cctv(),{inOffice:1});bx(11.5,6.8,-30.05,12,7.15,-29.55,M.dark,{solid:false});sign('회수함',null,11.75,7.05,-29.54,0,.5,.18,'#c8323a','#fff');interact(11.6,6,-28.8,1.1,'🎫 회수 승차권함',()=>recoveryBox(),{inOffice:1});bx(9.6,6,-30.15,9.7,7.6,-30.05,M.wood,{solid:false});bx(9.4,6,-30.2,9.9,6.25,-30,M.white,{solid:false});interact(9.65,6,-29.4,1.2,'🧹 대걸레 챙기기',()=>takeMop(),{inOffice:1,cond:()=>S.q.errand===dayIdx()&&S.q.mop!==dayIdx()});
 { // 냉장고 (투도어 · 아래 냉장실 문이 열림)
  const fz=bx(8.25,6,-30.15,9.3,8.2,-29.4,M.steel,{dyn:1});fz.visible=false;// 충돌용
  const W=0xf2f4f6,Wd=0xd8dde2,G=0x9aa3ad;
  const body=partMesh([[1.05,.06,.75,Wd,0,0,0],[1.05,.05,.75,W,0,2.17,0],[.05,2.2,.75,W,-.5,1.1,0],[.05,2.2,.75,W,.5,1.1,0],[1.05,2.2,.05,Wd,0,1.1,-.35],[.95,.04,.68,0xbfc8d0,0,1.48,0],
   [.95,.02,.6,0xdfe8f0,0,.98,.0],[.95,.02,.6,0xdfe8f0,0,.6,.0],[.9,1.35,.02,0xe8f6ff,0,.78,-.32],[.08,.03,.08,0x333333,-.42,.03,.33],[.08,.03,.08,0x333333,.42,.03,.33]]);
  body.position.set(8.775,6,-29.775);body.userData.dyn=1;root.add(body);
  // 냉동실 문 (고정) + 손잡이
  const fzd=partMesh([[1.03,.66,.06,W,0,1.84,.39],[.05,.36,.05,G,.42,1.84,.44],[.2,.06,.008,0x2d6fb7,-.28,2.05,.425]]);fzd.position.set(8.775,6,-29.775);fzd.userData.dyn=1;root.add(fzd);
  // 냉장실 문 (경첩 = 왼쪽)
  fDoor=bx(8.26,6.04,-29.43,9.29,7.47,-29.37,M.steel,{dyn:1,solid:false});fDoor.material=LMAT({color:W});
  fDoor.add(partMesh([[.05,.5,.05,G,.42,.15,.06],[.9,.02,.01,0xe0e4e8,0,.6,.035],[.86,1.2,.02,0xe6eaee,0,-.05,-.045],[.8,.03,.08,0xcfd6dd,0,.25,-.09],[.8,.03,.08,0xcfd6dd,0,-.25,-.09]]));
  hingeDoor(fDoor,8.26,-29.4,'x',1);fDoor.userData.open=0;fDoor.userData.openAng=-Math.PI*.6;fDoor.userData.sol={off:0};
  const lt=new THREE.Mesh(new THREE.BoxGeometry(.6,.02,.3),new THREE.MeshBasicMaterial({color:0xfff6d8}));lt.position.set(8.775,7.4,-29.9);lt.visible=false;lt.userData.dyn=1;root.add(lt);fDoor.userData.lamp=lt;
  fItems.lunch=partMesh([[.34,.12,.24,0x1a1a1a,0,.06,0],[.34,.03,.24,0xc8323a,0,.135,0],[.1,.02,.02,0xffffff,0,.15,.11]]);fItems.lunch.position.set(8.62,6.99,-29.75);
  fItems.water=partMesh([[.09,.28,.09,0xbfe3ff,0,.14,0],[.06,.04,.06,0x2d6fb7,0,.3,0],[.095,.08,.095,0xffffff,0,.14,0]]);fItems.water.position.set(9.05,6.61,-29.75);
  fItems.milk=partMesh([[.12,.22,.1,0xffffff,0,.11,0],[.12,.05,.1,0x3a8ad6,0,.245,0]]);fItems.milk.position.set(8.55,6.61,-29.8);
  for(const k in fItems){fItems[k].userData.dyn=1;root.add(fItems[k])}
  sign('❄',null,8.5,8.05,-29.33,0,.12,.12,'#ffffff','#2d6fb7');
 }
 interact(8.8,6,-28.9,1.3,'냉장고',()=>fridgeUse(),{inOffice:1,dynLabel:()=>fridgeLabel()});
 bx(12.5,6,-28.4,13.25,6.9,-27.6,M.dark);interact(12.3,6,-28,1.1,'금고',()=>B.tip('🔒 금고가 단단히 잠겨 있어요… 비밀번호 4자리. 언젠가 열 수 있을까?',2600),{inOffice:1});
 // 소화기함
 bx(13.5,6,-27.15,14.5,7.75,-26.88,M.red);
 bx(13.56,6.05,-26.88,14.44,7.7,-26.87,M.dark,{solid:false});
 sign('소화전',null,14,7.55,-26.86,0,.84,.22,'#c8323a','#ffffff');
 sign('옥내소화전',"사용법: 문을 열고 호스를 펴세요",14,7.24,-26.86,0,.84,.3,'#f2f2f2','#c8323a');
 { const hz=partMesh([[.6,.5,.02,0x5a6670,0,0,0],[.46,.08,.06,0xf2e6c8,0,.12,.02],[.46,.08,.06,0xe8d9b8,0,0,.02],[.46,.08,.06,0xf2e6c8,0,-.12,.02],[.1,.18,.08,0xb8c1ca,.24,-.06,.03]]);hz.position.set(14,6.86,-26.86);hz.userData.dyn=1;root.add(hz);
   const ex=partMesh([[.18,.42,.16,0xd8202a,0,0,0],[.08,.06,.08,0x222222,0,.24,0],[.14,.04,.04,0x222222,.05,.29,0],[.04,.22,.04,0x222222,-.11,.06,0],[.12,.12,.012,0xffffff,0,.02,.085]]);ex.position.set(14,6.3,-26.8);ex.userData.dyn=1;root.add(ex);
   const lamp=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.06,12),new THREE.MeshBasicMaterial({color:0xff2a1a}));lamp.rotation.x=Math.PI/2;lamp.position.set(13.78,7.95,-27.08);lamp.userData.dyn=1;root.add(lamp);
   const bell=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.05,12),LMAT({color:0xc8323a}));bell.rotation.x=Math.PI/2;bell.position.set(14.22,7.95,-27.08);bell.userData.dyn=1;root.add(bell);
   bx(13.6,7.82,-27.15,14.4,8.08,-27.11,M.white,{solid:false}); }
 sign('소화기',null,14,6.62,-26.86,0,.5,.13,'#c8323a','#ffffff');
 interact(14,6,-26.5,1.2,'소화기함 살피기',()=>extBox());
 // 출구 계단
 sign('↑  나가는 곳  EXIT','어나더 시티 도심',0,9.6,-39.78,0,4.6,1,'#111','#ffd23a');
 stairs(-3.5,3.5,-40,-1,6,24);
 bx(-3.7,6,-56,-3.5,16,-40,M.wall);bx(3.5,6,-56,3.7,16,-40,M.wall);
 bx(-3.5,12,-56,3.5,12.4,-52,M.floor);upViewTick.sky=bx(-3.5,12.4,-56.2,3.5,16,-56,M.sky,{solid:true,dyn:1});
 { const v=new THREE.Mesh(new THREE.PlaneGeometry(7,3.6),new THREE.MeshBasicMaterial({map:cvTex(256,132,()=>{})}));v.position.set(0,14.2,-55.97);v.userData.dyn=1;root.add(v);EXV=v; }
 bx(-3.5,15,-52,3.5,15.2,-40,M.ceil,{solid:false});
 interact(0,12,-54.6,2.2,'☀️ 지상 광장으로 나가기',()=>{if(S.cleared)enterPlaza()},{cond:()=>!!(S&&S.cleared)});
 const sun=new THREE.PointLight(0xfff2d0,1.2,22);sun.position.set(0,14,-53);scene.add(sun);
 try{stationHD()}catch(e){console.error(e)}
 buildDirt();buildDepth();mergeStatic();
}
// 🚇 v429: 지하철역 그래픽 고도화 — 실사 질감 · 스크린도어 · 스테인리스 벤치/분리수거함 · 신형 전동차 · 안내 LED · CCTV · 소화전
function hideBx(m){m.userData.dyn=1;m.visible=false;return m}
function hdCv(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
function hdNoise(c,W,H,n,a,b){for(let i=0;i<n;i++){const v=a+Math.random()*(b-a);c.fillStyle=`rgba(${v},${v},${v},${.25+Math.random()*.45})`;c.fillRect(Math.random()*W,Math.random()*H,1+Math.random()*1.6,1+Math.random()*1.6)}}
const SM={};function hdMats(){if(SM.floor)return SM;
 SM.floor=lam({map:hdCv(512,512,(c,W,H)=>{for(let ty=0;ty<2;ty++)for(let tx=0;tx<2;tx++){const v=146+Math.random()*16;c.fillStyle=`rgb(${v},${v-2},${v-5})`;c.fillRect(tx*256,ty*256,256,256)}hdNoise(c,W,H,9000,70,215);c.strokeStyle='#8e8b85';c.lineWidth=3;for(let k=0;k<=2;k++){c.beginPath();c.moveTo(k*256,0);c.lineTo(k*256,H);c.stroke();c.beginPath();c.moveTo(0,k*256);c.lineTo(W,k*256);c.stroke()}})},1);
 SM.wall=lam({map:hdCv(512,512,(c,W,H)=>{c.fillStyle='#b9c1c6';c.fillRect(0,0,W,H);const tw=W/4,th=H/8;for(let y=0;y<8;y++)for(let x=0;x<4;x++){const o=(y%2)*tw/2,X0=x*tw-o+2,Y0=y*th+2;for(const X1 of[X0,X0+W]){const g=c.createLinearGradient(0,Y0,0,Y0+th);const v=214+Math.random()*10;g.addColorStop(0,`rgb(${v},${v+2},${v+4})`);g.addColorStop(1,`rgb(${v-14},${v-12},${v-10})`);c.fillStyle=g;c.fillRect(X1,Y0,tw-4,th-4);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(X1+3,Y0+3,tw-12,3)}}})},1);
 SM.ceil=lam({map:hdCv(256,256,(c,W,H)=>{c.fillStyle='#8c939b';c.fillRect(0,0,W,H);for(let x=0;x<W;x+=32){const g=c.createLinearGradient(x,0,x+32,0);g.addColorStop(0,'#aab1b9');g.addColorStop(.5,'#c3c9cf');g.addColorStop(1,'#8f969e');c.fillStyle=g;c.fillRect(x+2,0,28,H)}c.fillStyle='#4a5058';c.fillRect(0,126,W,4)})},2);
 SM.grav=lam({map:hdCv(256,256,(c,W,H)=>{c.fillStyle='#3a3836';c.fillRect(0,0,W,H);for(let i=0;i<900;i++){const v=70+Math.random()*90,r=2+Math.random()*5,x=Math.random()*W,y=Math.random()*H;c.fillStyle=`rgb(${v},${v-4},${v-9})`;c.beginPath();c.ellipse(x,y,r,r*(.6+Math.random()*.4),Math.random()*3,0,7);c.fill();c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x-r*.6,y+r*.4,r*1.2,1.2)}})},1);
 SM.steel=lam({map:hdCv(256,256,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#c9d0d7');g.addColorStop(.5,'#aeb6be');g.addColorStop(1,'#bcc3ca');c.fillStyle=g;c.fillRect(0,0,W,H);for(let y=0;y<H;y+=2){c.fillStyle=`rgba(255,255,255,${Math.random()*.12})`;c.fillRect(0,y,W,1)}})},1);
 SM.glass=LMAT({color:0xcfefff,transparent:true,opacity:.16,depthWrite:false});
 SM.bin=LMAT({map:hdCv(256,280,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#9aa2aa');g.addColorStop(.5,'#dfe4e8');g.addColorStop(1,'#9aa2aa');c.fillStyle=g;c.fillRect(0,0,W,H);
   [['#2fa84f','일반'],['#2d6fb7','캔·병'],['#e8a020','플라스틱']].forEach(([col,t],i)=>{const x=8+i*82;c.fillStyle='#1c1f24';c.fillRect(x+6,26,62,26);c.fillStyle=col;c.fillRect(x,64,74,150);c.fillStyle='#fff';c.font='bold 17px sans-serif';c.textAlign='center';c.fillText(t,x+37,150);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x+4,68,6,140)});c.fillStyle='#6a727a';c.fillRect(0,H-18,W,18)})});
 return SM}
function hdBin(m){hdMats();m.geometry.dispose();m.geometry=new THREE.BoxGeometry(.84,.9,.6);m.material=[SM.steel,SM.steel,SM.steel,SM.steel,SM.bin,SM.bin];return m}
function hdBench(cx,y,cz,back){const L=[],st=0xc2c9d0,dk=0x3a3f46;const n=back?3:4,sw=back?.86:.9,x0=cx-n*sw/2;
 for(let i=0;i<n;i++){const x=x0+sw*(i+.5);L.push([sw-.08,.05,.46,st,x,y+.46,cz],[sw-.1,.02,.42,0xd6dce1,x,y+.49,cz]);for(let k=0;k<5;k++)L.push([sw-.16,.006,.03,0x8a9199,x,y+.497,cz-.16+k*.08]);if(back)L.push([sw-.08,.52,.05,st,x,y+.78,cz-.25],[sw-.14,.03,.06,0x8a9199,x,y+1.02,cz-.25])}
 for(let i=0;i<=n;i++){const x=x0+sw*i;L.push([.06,.22,.5,dk,x,y+.6,cz],[.08,.04,.52,dk,x,y+.72,cz])}
 for(const x of[x0+.35,x0+n*sw-.35])L.push([.1,.44,.1,dk,x,y+.22,cz],[.5,.04,.42,dk,x,y+.02,cz]);L.push([n*sw-.4,.06,.06,dk,cx,y+.36,cz]);
 const m=partMesh(L);m.userData.dyn=1;root.add(m);return m}
const PSD={o:0,lt:0};let LED=null;
function stationHD(){hdMats();const swap=new Map([[M.floor,SM.floor],[M.wall,SM.wall],[M.ceil,SM.ceil],[M.grav,SM.grav],[M.steel,SM.steel]]);for(const m of root.children)if(m.isMesh&&!Array.isArray(m.material)&&swap.has(m.material))m.material=swap.get(m.material);
 // 스크린도어 — 4m 모듈 18칸 · 열차 정차 시 양쪽으로 열림
 { const F=[],G=[],LF=[],LG=[],RF=[],RG=[],st=0xb8c0c8,dk=0x2a2e35,z=4.07;F.push([72,.06,.42,0x8a9098,0,.03,z],[72,.52,.4,dk,0,2.66,z],[72,.05,.02,0x2fa84f,0,2.43,3.86],[72,.04,.02,0x9fffb0,0,2.9,3.86]);
  for(let i=0;i<18;i++){const x0=-36+i*4;F.push([.16,2.4,.34,st,x0+.08,1.2,z],[.06,2.32,.06,0x8a9098,x0+1,1.18,z],[.06,2.32,.06,0x8a9098,x0+3,1.18,z]);
   for(const[a,b]of[[x0+.16,x0+.97],[x0+3.03,x0+3.92]]){G.push([b-a,2.18,.03,0,(a+b)/2,1.22,z]);F.push([b-a,.05,.05,st,(a+b)/2,2.33,z],[b-a,.12,.05,st,(a+b)/2,.12,z],[b-a,.04,.035,0xf2c230,(a+b)/2,1.45,z-.02])}
   for(const[cx,LL,GG,sg]of[[x0+1.5,LF,LG,-1],[x0+2.5,RF,RG,1]]){LL.push([1,.06,.07,st,cx,2.28,z],[1,.12,.07,st,cx,.1,z],[.06,2.24,.07,st,cx-.47,1.19,z],[.06,2.24,.07,st,cx+.47,1.19,z],[.9,.05,.04,0xf2c230,cx,1.45,z-.03],[.18,.18,.02,0xd83030,cx+sg*-.25,1.62,z-.04],[.12,.012,.022,0xffffff,cx+sg*-.25,1.62,z-.045]);GG.push([.9,2.1,.025,0,cx,1.2,z])}
   F.push([.5,.16,.02,0x101418,x0+2,2.62,3.85],[.34,.06,.01,0xff9a2a,x0+2,2.62,3.84])}
  const fm=partMesh(F);fm.userData.dyn=1;root.add(fm);const gm=new THREE.Mesh(mergeGeos(G.map(([w,h,d,c,x,y,zz])=>({geo:gbox(w,h,d),matrix:new THREE.Matrix4().makeTranslation(x,y,zz)}))),SM.glass);gm.userData.dyn=1;root.add(gm);
  const mk=(FF,GG)=>{const g=new THREE.Group();g.userData.dyn=1;const a=partMesh(FF);a.userData.dyn=1;g.add(a);const b=new THREE.Mesh(mergeGeos(GG.map(([w,h,d,c,x,y,zz])=>({geo:gbox(w,h,d),matrix:new THREE.Matrix4().makeTranslation(x,y,zz)}))),SM.glass);b.userData.dyn=1;g.add(b);root.add(g);return g};PSD.L=mk(LF,LG);PSD.R=mk(RF,RG)}
 // 선로 침목 · 레일 패드
 { const T=[];for(let x=-35.7;x<36;x+=.62)T.push([.26,.16,3.6,0x8d8a84,x,-1.32,6.81],[.3,.04,.24,0x2a2a2a,x,-1.22,5.66],[.3,.04,.24,0x2a2a2a,x,-1.22,7.96]);const m=partMesh(T);m.userData.dyn=1;root.add(m);
   const R_=[];for(const zz of[5.66,7.96])R_.push([72,.14,.08,0x9aa0a6,0,-1.17,zz],[72,.03,.05,0xd8dde2,0,-1.09,zz]);const r=partMesh(R_);r.userData.dyn=1;root.add(r)}
 // 기둥 스테인리스 모서리 · 역명 안내판
 { const P=[];for(const x of[-24,-12,12,24]){for(const[dx,dz]of[[-.45,-1.2],[.45,-1.2],[-.45,-.3],[.45,-.3]])P.push([.07,4.4,.07,0xc9d0d7,x+dx,2.2,dz]);P.push([.92,.12,.92,0x8a9098,x,.06,-.75],[.94,.08,.94,0x2fa84f,x,1.25,-.75])}const m=partMesh(P);m.userData.dyn=1;root.add(m);
   for(const x of[-24,-12,12,24]){for(const[ry,dz]of[[0,-.28],[Math.PI,-1.22]])sign('2  중앙역','Central  ·  ← 어나더시티 방면',x,2.35,dz,ry,.86,.62,'#1d6e3a','#ffffff')}}
 // 천장 LED 열차 안내판
 { const cv=document.createElement('canvas');cv.width=512;cv.height=96;const t=new THREE.CanvasTexture(cv);LED={cv,t,last:''};for(const x of[-14,14]){const fr=partMesh([[3.4,.7,.16,0x1a1d22,0,0,0],[.05,.5,.05,0x6a727a,-1.2,.6,0],[.05,.5,.05,0x6a727a,1.2,.6,0]]);fr.position.set(x,3.75,1.2);fr.userData.dyn=1;root.add(fr);
   for(const[ry,dz]of[[Math.PI,-.09],[0,.09]]){const pl_=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.6),new THREE.MeshBasicMaterial({map:t}));pl_.position.set(x,3.75,1.2+dz);pl_.rotation.y=ry;pl_.userData.dyn=1;root.add(pl_)}}ledDraw('2  어나더시티 순환','전역 출발')}
 // CCTV · 소화전함 · 비상전화 · 점자블록 끝 표시
 { const C=[];for(let x=-30;x<=30;x+=15)C.push([.12,.2,.12,0x2a2e35,x,4.3,-2.8],[.26,.18,.26,0x1a1d22,x,4.12,-2.8],[.08,.06,.02,0x101010,x,4.1,-2.67],[.03,.03,.01,0xff2020,x+.08,4.16,-2.66]);
   for(const x of[-30,30])C.push([.8,1.1,.22,0xc8323a,x,1.3,-4.9],[.6,.06,.02,0xffffff,x,1.7,-4.78],[.5,.5,.02,0xe8e8e8,x,1.2,-4.78],[.22,.32,.02,0xc8323a,x,1.2,-4.77]);
   for(const x of[-9,9])C.push([.36,.5,.14,0xf2c230,x,1.4,-1.21],[.2,.2,.04,0xd82020,x,1.45,-1.29],[.24,.08,.02,0x1a1a1a,x,1.25,-1.29]);
   const m=partMesh(C);m.userData.dyn=1;root.add(m);for(const x of[-30,30])sign('🧯 소화전','FIRE',x,1.72,-4.77,0,.6,.16,'#c8323a','#fff');for(const x of[-9,9])sign('비상정지','EMERGENCY',x,1.62,-1.3,Math.PI,.36,.12,'#f2c230','#111')}
}
function ledDraw(a,b){if(!LED)return;const k=a+'|'+b;if(LED.last===k)return;LED.last=k;const c=LED.cv.getContext('2d'),W=512,H=96;c.fillStyle='#050505';c.fillRect(0,0,W,H);c.fillStyle='rgba(255,154,42,.08)';for(let y=2;y<H;y+=4)for(let x=2;x<W;x+=4)c.fillRect(x,y,2,2);c.textBaseline='middle';c.font='bold 30px sans-serif';c.fillStyle='#ffb04a';c.shadowColor='#ff8a1a';c.shadowBlur=8;c.textAlign='left';c.fillText(a,16,30);c.textAlign='right';c.fillStyle=b.includes('도착')?'#ff5a3a':'#7dff6a';c.fillText(b,W-16,68);c.shadowBlur=0;LED.t.needsUpdate=true}
function ledTick(){if(!LED)return;const st=TR.st;ledDraw('2  어나더시티 순환',st==='in'?'열차가 들어옵니다':st==='stop'?'도착 · 문이 열립니다':st==='out'?'출발합니다':TR.t<25?'전역 출발':`${Math.max(1,Math.ceil(TR.t/30))}분 후 도착`)}
const TRASH=[[-8,-18.1,Math.PI],[8,-20,Math.PI],[-15,-28,0],[16,-29.5,0],[-9,-38.6,0]];
const DOORS=[];
function hingeDoor(m,hx,hz,ax,noH){const g=new THREE.Group();g.position.set(hx,0,hz);g.userData.dyn=1;root.add(g);m.position.x-=hx;m.position.z-=hz;g.add(m);
 const p=m.geometry.parameters,len=ax==='x'?p.width:p.depth,th=(ax==='x'?p.depth:p.height&&p.width)/2+.035,fe=len/2-.16;
 const parts=[];for(const sd of[-1,1]){if(ax==='x'){parts.push([.08,.26,.03,0x8a9096,fe,-.02,sd*th],[.2,.045,.06,0xd7dce0,fe-.08,.06,sd*(th+.03)],[.05,.05,.05,0xb0b6bc,fe,.06,sd*th])}
  else parts.push([.03,.26,.08,0x8a9096,sd*th,-.02,fe],[.06,.045,.2,0xd7dce0,sd*(th+.03),.06,fe-.08],[.05,.05,.05,0xb0b6bc,sd*th,.06,fe])}
 if(!noH){const h=partMesh(parts);h.position.y=7.05-m.position.y;m.add(h)}DOORS.push({g,m});m.userData.hinge=g;return g}
let NBUF=null;
function nz(dur,f0,f1,q,vol,delay,type){const ac=B.ac;if(!ac||!B.out)return;try{if(!NBUF){NBUF=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=NBUF.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const t=ac.currentTime+(delay||0),sr=ac.createBufferSource();sr.buffer=NBUF;sr.loop=true;const f=ac.createBiquadFilter();f.type=type||'bandpass';f.Q.value=q||1;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
 const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.02,dur/4));g.gain.exponentialRampToValueAtTime(.0001,t+dur);sr.connect(f);f.connect(g);g.connect(B.out());sr.start(t,Math.random()*.5);sr.stop(t+dur+.05)}catch(e){}}
function sfx(k){const T=B.tone;switch(k){
 case'item':nz(.1,2400,700,1.2,.06);T('triangle',660,990,.09,.045);T('sine',1320,1760,.1,.03,.07);T('sine',1980,2640,.14,.022,.13);T('sine',2640,3520,.12,.012,.19);break;
 case'pick':nz(.12,1500,500,.9,.07);T('sine',360,560,.08,.03);T('triangle',880,1320,.06,.015,.08);break;
 case'coin':T('square',1568,1568,.06,.022);T('square',2093,2093,.28,.026,.06);T('sine',4186,4186,.22,.01,.06);T('sine',3136,3136,.2,.008,.12);break;
 case'pay':T('square',1175,1175,.05,.02);T('square',880,880,.07,.02,.06);nz(.18,3500,2500,4,.03,.13);T('triangle',2637,2637,.18,.015,.15);break;
 case'door':nz(.42,260,170,3,.06);T('sawtooth',150,120,.34,.008);nz(.07,900,200,1,.07,.34);T('sine',110,70,.12,.03,.34);break;
 case'doorC':nz(.09,700,160,1,.09);T('sine',95,55,.16,.05);T('square',330,300,.03,.01,.05);break;
 case'water':nz(1.4,1700,1300,.6,.035);nz(1.4,520,440,.5,.025);T('sine',1200,1500,.05,.01);break;
 case'gulp':for(let i=0;i<3;i++){T('sine',240,140,.1,.05,i*.34);nz(.07,600,300,2,.03,i*.34+.03)}T('sine',520,880,.1,.02,1.05);break;
 case'crunch':for(let i=0;i<3;i++)nz(.08,2200,900,1.4,.08,i*.22);T('sine',300,500,.12,.02,.7);break;
 case'trash':nz(.28,2600,700,.6,.07);T('square',300,170,.08,.03,.06);T('sawtooth',260,620,.45,.008,.22);T('triangle',520,840,.1,.025,.62);break;
 case'ui':T('sine',900,1150,.05,.022);nz(.03,4200,4200,3,.02);break;
 case'thud':nz(.12,400,120,1,.1);T('sine',120,60,.14,.05);break;
 case'alarm':for(let i=0;i<4;i++){T('square',880,880,.12,.035,i*.26);T('square',660,660,.12,.035,i*.26+.13)}break;
 case'busted':nz(.5,5000,2500,1.5,.12);T('sawtooth',1400,700,.35,.05);T('square',220,110,.5,.05,.05);T('square',233,116,.5,.04,.05);break;
 case'whistle':T('sine',2800,2900,.18,.05);T('sine',2850,3000,.5,.05,.22);T('sine',2860,2960,.05,.03,.25);T('sine',2860,2960,.05,.03,.35);T('sine',2860,2960,.05,.03,.45);break;
 case'siren':for(let i=0;i<3;i++){T('sawtooth',620,980,.45,.022,i*.9);T('sawtooth',980,620,.45,.022,i*.9+.45)}break;
 case'heart':T('sine',72,48,.12,.11);T('sine',64,44,.14,.08,.16);break;
 case'relief':T('sine',523,523,.5,.03);T('sine',659,659,.5,.025,.08);T('sine',784,784,.7,.025,.16);nz(.6,800,300,.5,.02);break;}}
let bustT=0,slowT=0,beatT=0,bassT=0,bassI=0,chaseOn=false,sirenM=null;
function busted(e,msg,sub){slowT=.55;bustT=1.6;sfx('busted');const el=$('p4bust');el.innerHTML=`${msg}<small>${sub}</small>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');
 document.body.classList.remove('p4shake');void document.body.offsetWidth;document.body.classList.add('p4shake');setTimeout(()=>document.body.classList.remove('p4shake'),400);
 alarm(1.2);try{navigator.vibrate&&navigator.vibrate([120,60,200])}catch(_){}
 if(e&&e.g){const ic=iconTag('‼️');ic.position.y=2.45;ic.scale.set(.7,.7,1);e.g.add(ic);const sb=nameTag('“도둑이야!!”','#ff5a5a');sb.position.y=2.95;sb.scale.set(1.9,.48,1);e.g.add(sb);setTimeout(()=>{e.g.remove(ic);e.g.remove(sb)},3200)}}
function chaseFx(dt){const g=NP.gd,on=!!(g&&g.mode==='chase');
 if(on&&!chaseOn){chaseOn=true;$('p4want').classList.add('on');sfx('siren');beatT=0;bassT=0}
 if(!on&&chaseOn){chaseOn=false;$('p4loc').style.visibility='';$('p4want').classList.remove('on');$('p4vig').style.opacity=0;$('p4arw').classList.remove('on');if(sirenM)sirenM.visible=false;if(!fading)setTimeout(()=>sfx('relief'),200)}
 if(!g)return;if(!sirenM){sirenM=new THREE.Group();const a=new THREE.Mesh(new THREE.BoxGeometry(.14,.1,.14),new THREE.MeshBasicMaterial({color:0xff2020})),b=new THREE.Mesh(new THREE.BoxGeometry(.14,.1,.14),new THREE.MeshBasicMaterial({color:0x2060ff}));a.position.x=-.08;b.position.x=.08;sirenM.add(a,b);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOWTEX,color:0xff3030,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));gl.scale.set(1.2,1.2,1);sirenM.add(gl);sirenM.userData.gl=gl;sirenM.position.y=2.12;sirenM.visible=false;g.g.add(sirenM)}
 if(!on)return;
 const tt=performance.now()/1000,ph=(tt*6|0)%2;sirenM.visible=true;sirenM.children[0].visible=!ph;sirenM.children[1].visible=!!ph;sirenM.userData.gl.material.color.setHex(ph?0x3060ff:0xff2020);
 {const lw=$('p4loc'),wt=$('p4want');lw.style.visibility='hidden';wt.style.top=lw.style.top||''}$('p4want').textContent='🚨 수배 '+'★'.repeat(Math.max(1,S.star))+' — 도망쳐!';
 const dx=g.x-pl.x,dz=g.z-pl.z,d=Math.hypot(dx,dz),k=Math.max(0,Math.min(1,1-(d-1.5)/14));$('p4vig').style.opacity=(.3+k*.7).toFixed(2);
 const yaw=B.P.yaw;let a=Math.atan2(-dx,-dz)-yaw;while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;
 const aw=$('p4arw');aw.classList.add('on');const r=Math.min(innerWidth,innerHeight)*.36,sx=-Math.sin(a)*r*1.35,sy=-Math.cos(a)*r;aw.style.transform=`translate(${sx}px,${sy}px)`;aw.querySelector('i').style.transform=`rotate(${(-a-Math.PI/2)}rad)`;aw.querySelector('b').textContent=`💂 ${d.toFixed(0)}m`;aw.style.opacity=Math.abs(a)<.45?.35:1;
 beatT-=dt;if(beatT<=0){sfx('heart');beatT=.85-k*.55}
 bassT-=dt;if(bassT<=0){bassT=.17;const seq=[55,55,65,55,73,55,65,82];const f=seq[bassI++%8];B.tone('square',f*2,f*2,.12,.016);if(bassI%2===0)nz(.05,6000,6000,2,.012)}}
function faucet(x,y,z,ry,par){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.userData.dyn=1;
 g.add(partMesh([[.1,.28,.1,0xb8c1ca,0,.14,0],[.08,.08,.26,0xd0d6dc,0,.27,.12],[.06,.08,.06,0xa8b0b8,0,.22,.24],[.16,.05,.05,0xc8323a,-.09,.3,0],[.16,.05,.05,0x2d6fb7,.09,.3,0]]));
 const st=new THREE.Mesh(new THREE.CylinderGeometry(.025,.035,.3,6),new THREE.MeshBasicMaterial({color:0x9fd8ff,transparent:true,opacity:.75}));st.position.set(0,.04,.24);st.visible=false;g.add(st);
 const dr=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.01,10),new THREE.MeshBasicMaterial({color:0xcfeeff,transparent:true,opacity:.6}));dr.position.set(0,-.1,.24);dr.visible=false;g.add(dr);
 (par||root).add(g);FAUC.push({g,st,dr,x,z,t:0});return g}
function binLabel(x,z,ry){const f=ry?-1:1;sign('♻️ 분리수거','일반 · 캔 · 플라스틱',x,6.32,z+f*.311,ry,.78,.36,'#1d6e3a','#ffffff')}
function setTDoor(o){tDoor.userData.open=o;tDoor.userData.sol.off=!!o;tDoorT=0;sfx(o?'door':'doorC')}
function faucetAt(x,z){return FAUC.reduce((a,b)=>Math.hypot(b.x-x,b.z-z)<Math.hypot(a.x-x,a.z-z)?b:a)}
function tapLabel(x,z){const f=faucetAt(x,z);return f.t>0?'💧 물 마시기':'🚰 수도꼭지 틀기'}
function T_SQ(){B.tone('square',1800,1400,.04,.012)}
function tapDrink(kind,x,z){if(pl.act&&pl.act.k!=='reach')return;pl.act=null;const f=faucetAt(x,z);pl.ry=Math.atan2(x-pl.x,z-pl.z);
 if(!(f.t>0)){pl.act={k:'reach',t:0,dur:.6,touch:.3,fired:0,fn:()=>{f.t=9;T_SQ();sfx('water');B.tip('🚰 물이 콸콸 나와요 — 한 번 더 X를 눌러 물을 마셔요',2200)}};return}
 f.t=Math.max(f.t,2.4);pl.act={k:'drink',t:0,dur:1.8,touch:.4,fired:0,fn:()=>{sfx('gulp')},done:()=>{drinkT=0;drink(kind);f.t=Math.min(f.t,.6)}}}
function mergeStatic(G){G=G||root;const groups=new Map(),rm=[];G.updateMatrixWorld(true);for(const m of G.children){if(!m.isMesh||m===swirl||m.userData.dyn||Array.isArray(m.material))continue;const k=m.material.uuid;if(!groups.has(k))groups.set(k,{mat:m.material,list:[]});groups.get(k).list.push({geo:m.geometry,matrix:m.matrix.clone()});rm.push(m)}
 for(const m of rm)G.remove(m);for(const {mat,list} of groups.values())G.add(new THREE.Mesh(mergeGeos(list),mat))}
function mkSwirl(){const t=cvTex(128,128,(c,W)=>{const g=c.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'#ffffff');g.addColorStop(.3,'#b8f4ff');g.addColorStop(.7,'#8a5cff');g.addColorStop(1,'rgba(60,20,160,0)');c.fillStyle=g;c.beginPath();c.arc(64,64,62,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=5;for(let k=0;k<4;k++){c.beginPath();for(let a=0;a<5.5;a+=.1){const r=8+a*9,q=a+k*Math.PI/2;c.lineTo(64+Math.cos(q)*r,64+Math.sin(q)*r)}c.stroke()}});
 return new THREE.Mesh(new THREE.CircleGeometry(1.1,36),new THREE.MeshBasicMaterial({map:t,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,opacity:.85}))}

/* ================= 플레이어 ================= */
const PR=.3,PH=1.7;
const pl={x:0,y:0,z:0,vy:0,g:true,ry:0,run:false,dash:0,dcd:0,ph:0,moving:0,stun:0,vault:null};
let av=null,boxHeld=null;
function playerLook(){let C={};try{C=JSON.parse(localStorage.getItem('bw_cust')||'{}')}catch(_){}
 const st=C.style|0,top=S.wear.top,bot=S.wear.bottom;
 return{skin:C.skin||'#ecb890',hair:C.hair||'#16120f',eye:C.eye||'#2a1a10',hs:st===1?'long':st===2?'pony':st===3?'messy':'short',beard:(C.beard|0)>0?(C.beard===3?'#eeeeee':C.hair||'#16120f'):null,
  top:top==='suit'?0x262b36:top==='hood'?0x8a8f99:top==='track'?0x23388a:top==='dobok'?0xf6f6f2:top==='hawaii'?0xe8503a:0xf4f4f0,topStyle:top==='suit'?'uniform':top==='track'?'uniform':top==='dobok'?'shirt':top==='hawaii'?'shirt':top==='hood'?'hood':'tank',collar:top==='track'?0xffffff:top==='hawaii'?0xf8e8a0:top==='dobok'?0xf6f6f2:0xffffff,tie:top==='track'?0x23388a:top==='dobok'?0xf6f6f2:top==='hawaii'?0xe8503a:0xb02a3a,band:top==='track'?0xffffff:0x262b36,botStyle:(bot==='jeans'||bot==='slacks'||bot==='trackp'||bot==='dobokp')?'pants':bot==='shorts'?'skirt':'briefs',brief:0xcfe0f4,bot:bot==='slacks'?0x262b36:bot==='jeans'?0x4d6f9e:bot==='trackp'?0x23388a:bot==='dobokp'?0xf6f6f2:bot==='shorts'?0x3a7ac8:0x2a3a5a,jeans:bot==='jeans',torn:bot==='jeans',shoe:S.wear.feet==='shoes'?0x141414:S.wear.feet==='slip'?0x2d6fb7:(C.skin||'#ecb890'),slip:S.wear.feet==='slip',sd:7,cute:1,brave:1,hair3d:1,hoodie:top==='hood'}}
const SETTX={};
function setDeco(g){const r=g.userData.rig,P=PXS,t=S.wear&&S.wear.top;if(!r)return;const add=(par,L)=>{if(par)par.add(partMesh(L.map(a=>[a[0]*P,a[1]*P,a[2]*P,a[3],a[4]*P,a[5]*P,a[6]*P])))};
 if(t==='dobok'){const BK=LMAT({color:0x121212,roughness:.75}),WH=LMAT({color:0xf4f4ef,roughness:.92}),LP=LMAT({color:0xeceae2,roughness:.9}),SE=LMAT({color:0xb8b6ae,roughness:.9}),m=(par,w,h,d,x,y,z,mt,rz,rx)=>{if(!par)return;const o=new THREE.Mesh(gbox(w*P,h*P,d*P),mt);o.position.set(x*P,y*P,z*P);o.rotation.set(rx||0,0,rz||0);par.add(o);return o};
  let skc=0xecb890;try{skc=new THREE.Color(playerLook().skin).getHex()}catch(_){}
  /* 비스듬한 띠: (x0,y0)→(x1,y1) */const band=(par,x0,y0,x1,y1,w,d,z,mt)=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);return m(par,w,L,d,(x0+x1)/2,(y0+y1)/2,z,mt,Math.atan2(-dx,dy))};
  if(r.chest){const C=r.chest;
   /* 가슴 V 트임 — 맨살이 보이는 깊은 V */{const g_=new THREE.BufferGeometry(),v=new Float32Array([-1.9*P,7.02*P,2.07*P,1.9*P,7.02*P,2.07*P,0,2.2*P,2.07*P]);g_.setAttribute('position',new THREE.BufferAttribute(v,3));g_.computeVertexNormals();C.add(new THREE.Mesh(g_,LMAT({color:skc,roughness:.8,side:THREE.DoubleSide})))}
   /* 깃 — 오른쪽 깃이 아래, 왼쪽 깃이 위로 여며짐 (실제 도복처럼 교차) */
   band(C,-2.5,7.05,.55,1.6,1.35,.34,2.16,LP);band(C,-1.83,7.05,.95,1.85,.18,.36,2.2,SE);
   band(C,2.5,7.05,-.75,1.4,1.4,.38,2.3,LP);band(C,1.82,7.05,-1.0,1.7,.18,.4,2.34,SE);band(C,3.2,7.05,.3,1.0,.12,.4,2.31,SE);
   /* 목 뒤로 넘어가는 깃 */for(const sx of[-1,1])m(C,1.35,.36,4.3,sx*2.5,7.12,0,LP);m(C,6.3,1.1,.34,0,6.6,-2.14,LP);
   const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.3*P,.9*P),new THREE.MeshBasicMaterial({map:SETTX.flag||(SETTX.flag=cvTex(96,64,c=>{c.fillStyle='#fff';c.fillRect(0,0,96,64);c.save();c.translate(48,32);c.rotate(.59);c.fillStyle='#cd2e3a';c.beginPath();c.arc(0,0,14,Math.PI,0);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(0,0,14,0,Math.PI);c.fill();c.fillStyle='#cd2e3a';c.beginPath();c.arc(-7,0,7,0,Math.PI*2);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(7,0,7,0,Math.PI*2);c.fill();c.restore();c.fillStyle='#111';for(const[x,y,a]of[[16,12,.98],[80,52,.98],[80,12,-.98],[16,52,-.98]]){c.save();c.translate(x,y);c.rotate(a);for(let k=0;k<3;k++)c.fillRect(-8,-6+k*5,16,3);c.restore()}}))}));fl.position.set(-3.1*P,5.2*P,2.12*P);C.add(fl);
   const bt=new THREE.Mesh(new THREE.PlaneGeometry(6.4*P,2.1*P),new THREE.MeshBasicMaterial({map:SETTX.tkd||(SETTX.tkd=cvTex(256,84,c=>{c.clearRect(0,0,256,84);c.fillStyle='#111';c.font='900 62px "Noto Sans KR",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('태권도',128,46)})),transparent:true}));bt.position.set(0,4.1*P,-2.13*P);bt.rotation.y=Math.PI;C.add(bt)}
  if(r.pelvis){const Q=r.pelvis;
   /* 띠 아래로 내려온 상의 자락 (앞섶이 겹친 자리) */m(Q,8.3,2.9,4.3,0,1.25,0,WH);band(Q,.2,2.6,-1.6,1.0,.16,.3,2.18,SE);
   /* 검은 띠 — 허리 두 바퀴 + 정면 매듭 + 아래로 늘어진 두 가닥 */m(Q,8.5,1.2,4.55,0,3.3,0,BK);m(Q,8.6,.08,4.6,0,3.3,0,LMAT({color:0x2a2a2a,roughness:.7}));
   m(Q,1.4,1.25,.75,0,3.25,2.48,BK);m(Q,.5,.9,.3,0,3.2,2.9,LMAT({color:0x222222,roughness:.7}));
   band(Q,.25,2.7,.95,.15,.85,.34,2.5,BK);band(Q,-.25,2.7,-.85,.35,.85,.34,2.46,BK)}
  for(const A of[r.LA,r.RA])if(A&&A.wr)m(A.wr,4,.5,4,0,.25,0,LP);for(const L of[r.L,r.R])if(L&&L.ank)m(L.ank,4,.45,4,0,.3,0,LP)}
 if(t==='track'){for(const L of[r.L,r.R])if(L&&L.hip){const sx=L===r.L?2.05:-2.05;add(L.hip,[[.2,6,.8,0xffffff,sx,-3,0]]);add(L.knee,[[.2,4,.8,0xffffff,sx*.93,-2,0]])}if(r.chest)add(r.chest,[[.5,7,.2,0xd8d8d8,0,3.8,2.15]])}
 if(t==='hawaii'&&r.chest)add(r.chest,[[1.4,1.4,.2,0xffe060,-2.4,5.6,2.15],[1.2,1.2,.2,0xffffff,2.2,4.2,2.15],[1.4,1.4,.2,0xffe060,-1.2,1.8,2.15],[1.2,1.2,.2,0x3aa858,2.8,1.4,2.15],[1.2,1.2,.2,0xffffff,-2.8,3,-2.15],[1.4,1.4,.2,0xffe060,1.6,5,-2.15],[1.2,1.2,.2,0x3aa858,0,2.2,-2.15]])}
function armMesh(g){const r=g.userData.rig;if(!r)return;setDeco(g);if(!S.arm)return;const P=PXS;
 const MF=LMAT({color:0x1d2430,roughness:.85}),MP=LMAT({color:0x15181d,roughness:.42,metalness:.15}),MA=LMAT({color:0xe8602a,roughness:.5}),MS=LMAT({color:0x2a2f38,roughness:.7}),MC=LMAT({color:0xb8c0c8,roughness:.25,metalness:.9}),MD=LMAT({color:0x15181d,roughness:.42,metalness:.15,side:THREE.DoubleSide});
 const rr=(w,h,d,rad,bev)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;rad=Math.min(rad,w/2-.01,h/2-.01);s.moveTo(x+rad,y);s.lineTo(x+w-rad,y);s.quadraticCurveTo(x+w,y,x+w,y+rad);s.lineTo(x+w,y+h-rad);s.quadraticCurveTo(x+w,y+h,x+w-rad,y+h);s.lineTo(x+rad,y+h);s.quadraticCurveTo(x,y+h,x,y+h-rad);s.lineTo(x,y+rad);s.quadraticCurveTo(x,y,x+rad,y);const bv=bev||Math.min(d*.4,.3);const ge=new THREE.ExtrudeGeometry(s,{depth:Math.max(.01,d-bv*2),bevelEnabled:true,bevelThickness:bv,bevelSize:bv*.8,bevelSegments:3,curveSegments:6});ge.translate(0,0,-(d-bv*2)/2);ge.scale(P,P,P);return ge};
 const put=(par,ge,mt,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(ge,mt);o.position.set(x*P,y*P,z*P);o.rotation.set(rx||0,ry||0,rz||0);o.castShadow=true;par.add(o);return o};
 const bx=(par,w,h,d,x,y,z,mt,rx,ry,rz)=>put(par,gbox(w*P,h*P,d*P),mt,x/P*P,y,z,rx,ry,rz);
 const shell=(par,rad,h,mt,x,y,z,th0,thl,rx,rz)=>{const ge=new THREE.CylinderGeometry(rad*P,rad*P,h*P,18,1,true,th0,thl);return put(par,ge,mt,x,y,z,rx,0,rz)};
 if(armOn('arC')&&r.chest){const C=r.chest;
  put(C,rr(8.2,6.6,1.1,1.4,.35),MF,0,3.7,2.25);put(C,rr(6.4,4.6,.6,1.1,.22),MP,0,4.1,2.85);put(C,rr(8.2,6.6,1.1,1.4,.35),MF,0,3.7,-2.25);put(C,rr(6.4,4.8,.6,1.1,.22),MP,0,3.9,-2.85);
  for(const sx of[-1,1]){put(C,rr(1.6,1,4.9,.4,.2),MF,sx*2.55,7.15,0);bx(C,.7,6.2,4.9,sx*4.15,3.4,0,MS);bx(C,.75,.9,.5,sx*4.2,4.6,1.2,MC);bx(C,.75,.9,.5,sx*4.2,2.6,1.2,MC)}
  for(const y of[2.4,3.2])bx(C,5.4,.22,.18,0,y,3.18,MS);bx(C,6.2,.28,.16,0,5.9,3.17,MA);put(C,rr(5,1,1.2,.45,.25),MF,0,7.05,-1.6);bx(C,1.2,.5,.2,-2.1,5.1,3.2,MS)}
 if(armOn('arA'))for(const A of[r.LA,r.RA])if(A&&A.el){const sx=A===r.LA?1:-1;
  shell(A.el,2.45,3.4,MD,0,-2.3,0,-Math.PI*.15,Math.PI*1.3);for(const y of[-.9,-3.6])shell(A.el,2.5,.45,MS,0,y,0,0,Math.PI*2);
  const ec=new THREE.Mesh(new THREE.SphereGeometry(1.7*P,14,10,0,Math.PI*2,0,Math.PI/2),MP);ec.position.set(0,-.1*P,-1.2*P);ec.rotation.x=-Math.PI/2;ec.castShadow=true;A.el.add(ec);
  if(A.sh){const sp=new THREE.Mesh(new THREE.SphereGeometry(2.6*P,16,10,0,Math.PI*2,0,Math.PI/2.2),MF);sp.position.set(sx*.3*P,.2*P,0);sp.scale.set(1,.75,1.05);sp.castShadow=true;A.sh.add(sp);bx(A.sh,.35,.3,4.6,sx*1.6,1.15,0,MA)}}
 if(armOn('arL'))for(const L of[r.L,r.R])if(L&&L.knee){
  const kp=new THREE.Mesh(new THREE.SphereGeometry(2.1*P,16,12,-Math.PI/2,Math.PI,0,Math.PI),MP);kp.position.set(0,-.2*P,1.1*P);kp.scale.set(1,1.05,.75);kp.castShadow=true;L.knee.add(kp);
  put(L.knee,rr(3.4,3.2,.8,1,.25),MF,0,-2.6,2.05,-.05);bx(L.knee,2.6,.18,.12,0,-1.9,2.5,MA);for(const y of[-1.3,-3.6])shell(L.knee,2.15,.45,MS,0,y,0,0,Math.PI*2)}}
function refreshAv(){if(!av)return;const held=!!boxHeld;if(boxHeld){boxHeld.parent.remove(boxHeld);boxHeld=null}scene.remove(av);av=mkPerson(Object.assign(playerLook(),{rig:1,fingers:1,real:false,headS:.93}));try{armMesh(av)}catch(e){console.error(e)}scene.add(av);if(held)holdBox()}
function boxHit(x,z,feet,top,st){for(const b of SOL){if(b.off||x+PR<=b.x0||x-PR>=b.x1||z+PR<=b.z0||z-PR>=b.z1)continue;if(b.y1>feet+st&&b.y0<top)return true}return false}
function groundAt(x,z,feet){let g=-60;for(const b of SOL){if(b.off||x+PR<=b.x0||x-PR>=b.x1||z+PR<=b.z0||z-PR>=b.z1)continue;if(b.y1<=feet+.55&&b.y1>g)g=b.y1}return g}
function ceilAt(x,z,feet){let c=1e9;for(const b of SOL){if(b.off||x+PR<=b.x0||x-PR>=b.x1||z+PR<=b.z0||z-PR>=b.z1)continue;if(b.y0>=feet+.55&&b.y0<c)c=b.y0}return c}
function inSolid(x,y,z){for(const b of SOL)if(!b.off&&x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1&&z>b.z0&&z<b.z1)return true;return false}
const inOffice=(x,z,y)=>x>OFFICE.x0&&x<OFFICE.x1&&z>OFFICE.z0&&z<OFFICE.z1&&Math.abs((y==null?pl.y:y)-6)<1.5;

/* ================= UI ================= */
let hud,bag,bagOpen=false,bagTab='food',bagSel=null,askEl=null,prompt=null,near=null,saved={},fade=null,gauge=null;
function css(){if($('p4css'))return;const st=document.createElement('style');st.id='p4css';st.textContent=`
body.p4>*:not(#cv):not(#tip):not(#joy):not(#joyR):not(#btns):not(#dpad):not(#shL):not(#shR):not(#bPlus):not(#menu):not(.p4ui):not(script):not(style){visibility:hidden!important;pointer-events:none!important}
body.p4.touch:not(.gp) #shR #bPet{opacity:1!important}body.p4 #bPlus{visibility:visible!important;pointer-events:auto!important;display:block!important;z-index:6}body.p4 #p4hud .dd{right:calc(66px + env(safe-area-inset-right))}body.p4 #zlSock{display:none}body.p4.touch #shR #bPet{display:flex!important}body.p4 #bL,body.p4 #bPet{width:auto;min-width:84px;gap:4px;display:flex;align-items:center}body.p4 .hsk{flex:0 0 22px;width:22px;height:22px;border:2px dashed #ffffffb0;border-radius:6px;background:#0000002e;display:inline-flex;align-items:center;justify-content:center;font-size:14px;line-height:1}body.p4 .hsk.on{border:2px solid #ffd23a;background:#ffd23a33}
.p4ui{font-family:system-ui,"Noto Sans KR",sans-serif;color:#fff}
#p4hud{position:fixed;inset:0;pointer-events:none;z-index:5}
#p4hud .gs{position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(10px + env(safe-area-inset-top));display:flex;flex-direction:column;gap:5px;background:#0008;border-radius:12px;padding:8px 10px}
#p4hud .g{display:flex;align-items:center;gap:6px;font:700 12px sans-serif;color:#fff}#p4hud .g i{font-style:normal;width:18px;text-align:center;font:900 16px sans-serif}#p4hud .g em{font:800 11px sans-serif;font-style:normal;width:38px;color:#ddd}#p4hud .g u{text-decoration:none;font:800 11px sans-serif;width:26px;text-align:right;color:#eee}
#p4hud .g b{display:block;width:96px;height:9px;border-radius:6px;background:#ffffff26;overflow:hidden}#p4hud .g s{display:block;height:100%;border-radius:6px;text-decoration:none;transition:width .4s}
@media (orientation:landscape) and (max-height:600px){#p4hud .gs{top:calc(4px + env(safe-area-inset-top));gap:1px;padding:4px 8px;border-radius:9px}#p4hud .g{gap:4px;font-size:10px;line-height:13px}#p4hud .g i{width:13px;font-size:12px}#p4hud .g em{width:32px;font-size:9.5px}#p4hud .g u{width:20px;font-size:10px}#p4hud .g b{width:70px;height:6px}#p4hud .mo{font-size:11px;margin-top:0;line-height:14px}#p4hud .job{font-size:10px;line-height:13px;max-width:170px}#p4hud .job img,#p4hud .job canvas{max-height:13px}}
#p4hud .g.low b{animation:p4b .8s infinite}@keyframes p4b{50%{box-shadow:0 0 0 2px #ff4040}}
#p4hud .mo{font:800 13px sans-serif;color:#ffe27a;margin-top:2px}#p4hud .job{font:800 12px sans-serif;color:#9fe8ff;max-width:190px;white-space:pre-line}
#p4hud .dd{position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(10px + env(safe-area-inset-top));background:#000a;border:2px solid #ff4a4a;border-radius:12px;padding:6px 12px;text-align:center}
#p4hud .dd b{display:block;font:900 22px/1.1 sans-serif;color:#ff5a5a;letter-spacing:1px}#p4hud .dd span{display:flex;align-items:center;justify-content:center;gap:5px;margin-top:3px}#p4hud .dd span .ap{font:900 13px/1 monospace;color:#ffb84a;font-style:normal;text-shadow:0 0 6px #ff8a00;letter-spacing:.5px}#p4hud .dd .s7{height:30px;width:92px;filter:drop-shadow(0 0 4px #ff9a20)}#p4hud .dd .s7 .s1,#p4hud .dd .s7 .sc rect{fill:#ffb84a}#p4hud .dd .s7 .s0{fill:#ffb84a14}#p4hud .dd .s7 .sc{animation:s7b 1s steps(1) infinite}@keyframes s7b{50%{opacity:.15}}#p4hud .dd em{display:block;font-style:normal;color:#ffd23a;font-size:15px;min-height:2px;text-shadow:0 0 6px #f80}
#p4loc{position:absolute;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);background:#000a;border:2px solid #ffffff40;border-radius:999px;padding:3px 14px;font:800 13px sans-serif;white-space:nowrap;opacity:.45;transition:opacity .6s,top .3s}@media (orientation:portrait){#p4loc{top:calc(env(safe-area-inset-top) + 154px);font-size:12px}}#p4loc.new{opacity:1;border-color:#ffd23a}
#p4bar{position:absolute;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:5px;background:#000a;padding:5px;border-radius:10px;pointer-events:auto}
#p4bar div{width:46px;height:46px;border:2px solid #ffffff40;border-radius:8px;display:grid;place-items:center;font-size:24px;position:relative;background:#ffffff10}#p4bar div.on{border-color:#ffd23a;box-shadow:0 0 6px #ffd23a}#p4bar div i{position:absolute;right:-4px;bottom:-4px;min-width:18px;height:18px;line-height:18px;border-radius:9px;background:#ffd23a;color:#222;border:2px solid #222;font:900 11px sans-serif;font-style:normal;text-align:center}
#p4pr{position:absolute;left:50%;top:calc(52px + env(safe-area-inset-top));transform:translateX(-50%);background:#000b;border:2px solid #5de38a;border-radius:10px;padding:5px 13px;font:800 13px sans-serif;white-space:nowrap;opacity:0;transition:opacity .15s,top .3s;max-width:92vw;overflow:hidden;text-overflow:ellipsis}#p4pr.on{opacity:1}
#p4bag,#p4ask,#p4mg{position:fixed;inset:0;z-index:40;background:#000c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:calc(8px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))}
#p4bag[hidden],#p4ask[hidden],#p4mg[hidden],#p4fade[hidden],#p4gauge[hidden]{display:none}
#p4bag h2{margin:0;font:900 22px sans-serif}#p4bag .tabs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
#p4bag .tabs button,#p4bag .row button,#p4ask button,#p4mg button{font:800 14px sans-serif;color:#fff;background:#4a4f5a;border:2px solid #1c1c1c;border-radius:10px;padding:7px 12px}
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
#p4ask .bx{background:#20242c;border:3px solid #8a5cff;border-radius:16px;padding:18px 20px;max-width:440px;text-align:center}#p4ask h3{margin:0 0 6px;font:900 20px sans-serif}#p4ask p{margin:0 0 12px;font:600 14px/1.5 sans-serif;color:#ddd}#p4ask .bx>div{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
#p4fade{position:fixed;inset:0;z-index:50;background:#000;opacity:0;transition:opacity .6s;pointer-events:none;display:flex;align-items:center;justify-content:center;font:900 22px sans-serif;color:#fff;text-align:center;padding:20px}#p4fade.on{opacity:1;pointer-events:auto}
#p4fade.zap{background:#e8f6ff;color:#123}#p4fade.red{background:#300}
#p4gauge{position:fixed;left:50%;top:38%;transform:translateX(-50%);z-index:30;width:min(80vw,360px);background:#000c;border:2px solid #ffd23a;border-radius:12px;padding:10px 12px;text-align:center;font:800 13px sans-serif}
#p4gauge .tr{position:relative;height:22px;border-radius:8px;background:#c83232;margin-top:6px;overflow:hidden}#p4gauge .y{position:absolute;top:0;bottom:0;background:#e8c020}#p4gauge .gn{position:absolute;top:0;bottom:0;background:#2fb84f}#p4gauge .nd{position:absolute;top:-2px;bottom:-2px;width:4px;margin-left:-2px;background:#fff;box-shadow:0 0 4px #000}
#p4mg .bx{background:#20242c;border:3px solid #ffd27a;border-radius:16px;padding:14px 16px;width:min(94vw,520px);text-align:center}#p4mg h3{margin:0 0 4px;font:900 19px sans-serif}#p4mg .itm{font-size:64px;line-height:1.1;margin:8px 0 2px}#p4mg .nm{font:800 16px sans-serif;margin-bottom:10px}
#p4mg .dw{display:grid;grid-template-columns:1fr 1fr;gap:8px}#p4mg .dw button{padding:12px 8px;font-size:15px;background:#5a4630}#p4mg .st{font:700 13px sans-serif;color:#ddd;margin-top:8px}
.p4get{position:fixed;left:50%;top:46%;transform:translate(-50%,-50%);z-index:40;pointer-events:none;text-align:center;animation:p4gi .45s cubic-bezier(.2,1.6,.4,1)}
.p4get i{display:block;font:normal 64px sans-serif;font-style:normal;filter:drop-shadow(0 0 12px #ffe27a) drop-shadow(0 4px 0 #0006)}
.p4get b{display:block;margin-top:2px;font:900 20px sans-serif;color:#fff;text-shadow:2px 2px 0 #000,0 0 10px #000}.p4get small{display:block;font:900 13px sans-serif;color:#ffd23a;text-shadow:1px 1px 0 #000}
.p4get::before{content:'';position:absolute;left:50%;top:34px;width:150px;height:150px;transform:translate(-50%,-50%);background:radial-gradient(circle,#fff6b0aa 0,#ffd23a44 40%,transparent 70%);z-index:-1;animation:p4gr 1.4s linear infinite}
.p4get.out b,.p4get.out small{transition:opacity .3s;opacity:0}.p4get.out::before{opacity:0}
@keyframes p4gi{0%{transform:translate(-50%,-20%) scale(.2);opacity:0}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}@keyframes p4gr{to{transform:translate(-50%,-50%) rotate(360deg)}}
#p4bar{align-items:center}#p4bar{background:none!important;padding:0!important;gap:8px!important;align-items:stretch}#p4bar .slots{display:flex;gap:5px;background:#000a;padding:5px;border-radius:10px;width:auto;height:auto;border:0;font-size:inherit}
#p4bar .orb{position:relative;width:24px;height:auto;align-self:stretch;margin-top:5px;border-radius:5px;overflow:hidden;background:#141414;border:2px solid #0a0a0a;box-shadow:inset 2px 2px 0 #ffffff26,inset -2px -2px 0 #0008,0 2px 0 #000a;box-sizing:border-box}
#p4bar .orb::before{content:'';position:absolute;left:50%;top:-1px;width:10px;height:4px;transform:translateX(-50%);background:#0a0a0a;border-radius:0 0 2px 2px;z-index:3}
#p4bar .orb em{position:absolute;left:2px;right:2px;bottom:2px;height:100%;max-height:calc(100% - 4px);border-radius:2px;transition:height .25s steps(8)}
#p4bar .orb.hp.vb{border:1.5px solid #7dff3a;box-shadow:0 0 5px #7dff3acc,inset 2px 2px 0 #ffffff26,inset -2px -2px 0 #0008}.orb.mp.vb{border:1.5px solid #3affea;box-shadow:0 0 5px #3affeacc,inset 2px 2px 0 #ffffff26,inset -2px -2px 0 #0008}
.orb.hp em{background:repeating-linear-gradient(0deg,#0000 0 6px,#00000055 6px 7px),linear-gradient(90deg,#ff7a6a,#e02424 50%,#9a1010)}
#p4bar .orb.mp em{background:repeating-linear-gradient(0deg,#0000 0 6px,#00000055 6px 7px),linear-gradient(90deg,#7ad8ff,#2a7ae8 50%,#123a9a)}
#p4bar .orb b{position:absolute;left:0;right:0;top:4px;text-align:center;font:900 10px monospace;color:#fff;text-shadow:1px 1px 0 #000,-1px -1px 0 #000;z-index:2}#p4bar .orb u{position:absolute;left:0;right:0;bottom:3px;text-align:center;font:900 8px monospace;color:#fff;text-decoration:none;z-index:2;text-shadow:1px 1px 0 #000}
#p4bar .orb.low{animation:p4lo .8s steps(2) infinite}@keyframes p4lo{50%{border-color:#ff2020}}
.p4rg{background:radial-gradient(ellipse at 50% 30%,#3a2a6a,#120c24 75%);align-items:stretch}.p4rg .rgw{position:relative;width:100%;max-width:980px;margin:auto;display:flex;flex-direction:column;gap:10px;padding:calc(env(safe-area-inset-top) + 10px) 12px calc(env(safe-area-inset-bottom) + 12px);color:#fff;font-family:sans-serif;height:100%;box-sizing:border-box;justify-content:safe center;overflow-y:auto}
.rgtop{display:flex;gap:12px;align-items:baseline;font-weight:800}.rgtop b{font-size:18px;color:#ffd23a}.rgtop span{font-size:13px;opacity:.8}.rgtop .rgsc{margin-left:auto;font-size:18px;opacity:1}
.rglane{position:relative;height:122px;flex-shrink:0;border-radius:48px;background:linear-gradient(#2a1f45,#1a1430);border:3px solid #000;box-shadow:inset 0 0 0 3px #5a4a8a;overflow:hidden}
.rgjudge{position:absolute;left:16%;top:50%;width:104px;height:104px;transform:translate(-50%,-50%);border-radius:50%;border:5px solid #fff;box-shadow:0 0 18px #ffd23a,inset 0 0 12px #ffd23a}.rgjudge i{position:absolute;inset:10px;border-radius:50%;border:3px dashed #ffffff88;font-style:normal;font-size:40px;display:flex;align-items:flex-end;justify-content:center;opacity:.9}
.rgn{position:absolute;left:0;top:50%;width:84px;height:84px;border-radius:50%;background:var(--c);border:4px solid #fff;display:flex;align-items:center;justify-content:center;font-size:50px;box-shadow:0 3px 0 #0006;will-change:transform}
.rgn.gone{transition:.22s;opacity:0!important;scale:.3;translate:0 30px}.rgn.bounce{transition:.3s;opacity:0!important;translate:40px -60px;rotate:40deg}.rgn.miss{transition:.3s;opacity:0!important;filter:grayscale(1)}.rgn.pass{filter:grayscale(.7) brightness(.75);transition:filter .2s}
.rgfx{position:absolute;left:16%;top:6px;transform:translateX(-50%);pointer-events:none}.rgfx b{display:block;font:900 20px sans-serif;text-shadow:0 2px 0 #000;animation:rgup .5s forwards}@keyframes rgup{to{transform:translateY(-18px);opacity:0}}
.rgcombo{margin-left:auto;white-space:nowrap;flex-shrink:0;font:900 24px sans-serif;color:#ffd23a;text-shadow:0 2px 0 #000}
.rgmid{display:flex;align-items:center;gap:14px;min-height:64px}.rgchar{font-size:54px;transition:transform .05s}.rgchar.oops{filter:hue-rotate(140deg)}.rgly{display:flex;gap:12px;font:900 22px sans-serif;white-space:nowrap;overflow:hidden;flex:1}.rgly span{transition:.08s;display:inline-block;white-space:nowrap}.rgly .rgcheer{font:900 34px sans-serif;text-shadow:0 3px 0 #000}
.rgbtns{display:flex;gap:14px;justify-content:center;perspective:700px}.rgbtns button{flex:1;max-width:300px;max-height:36vh;aspect-ratio:1.12;border:none;background:none;padding:0;position:relative;touch-action:none;user-select:none;-webkit-user-select:none;transform:rotateX(14deg);transform-origin:50% 100%;-webkit-tap-highlight-color:transparent;cursor:pointer}
.rgbtns .bkw{position:absolute;inset:0;display:block;transform-origin:50% 92%;filter:drop-shadow(0 10px 0 #0007) drop-shadow(0 0 0 var(--c));transition:filter .2s}.rgbtns .bk{width:100%;height:100%;display:block;overflow:visible}
.rgbtns button kbd{position:absolute;top:4%;right:6%;font:800 11px sans-serif;background:#000a;color:#fff;border-radius:6px;padding:1px 5px;z-index:2}
.rgbtns button.hit .bkw{animation:rgsq .26s cubic-bezier(.2,1.8,.4,1)}@keyframes rgsq{0%{transform:scale(1)}30%{transform:scale(1.08,.84) translateY(6%)}65%{transform:scale(.95,1.07)}100%{transform:scale(1)}}
.rgbtns button.catch .bkw{animation:rgct .32s cubic-bezier(.2,1.8,.4,1);filter:drop-shadow(0 10px 0 #0007) drop-shadow(0 0 18px var(--c))}@keyframes rgct{0%{transform:scale(1)}25%{transform:scale(1.14,.8) translateY(8%)}60%{transform:scale(.92,1.12) translateY(-4%)}100%{transform:scale(1)}}
.rgbtns button.bad .bkw{animation:rgbad .3s}@keyframes rgbad{25%{transform:translateX(-7%) rotate(-5deg)}75%{transform:translateX(7%) rotate(5deg)}}
.bfx{position:absolute;inset:0;pointer-events:none;z-index:3}.bfx i{position:absolute;left:50%;top:38%;pointer-events:none}
.bfx .fl{width:70%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle,#fff 0,var(--k) 35%,transparent 70%);mix-blend-mode:screen;animation:rgfl .3s forwards}@keyframes rgfl{0%{opacity:.95;transform:translate(-50%,-50%) scale(.3)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.3)}}
.bfx .rg{width:40%;aspect-ratio:1;border-radius:50%;border:5px solid var(--k);transform:translate(-50%,-50%);animation:rgrg .45s ease-out forwards}.bfx .r2{border-color:#fff;animation-delay:.06s;opacity:0}@keyframes rgrg{0%{opacity:1;transform:translate(-50%,-50%) scale(.4)}100%{opacity:0;transform:translate(-50%,-50%) scale(2.3);border-width:1px}}
.bfx .sp{width:9px;height:9px;border-radius:2px;background:var(--k);box-shadow:0 0 8px var(--k);animation:rgsp .5s ease-out forwards}@keyframes rgsp{0%{transform:translate(-50%,-50%) rotate(var(--a)) translateY(0) scale(1.2)}100%{transform:translate(-50%,-50%) rotate(var(--a)) translateY(calc(-1*var(--d))) scale(.2);opacity:0}}
.bfx .em{font:normal 40px sans-serif;font-style:normal;transform:translate(-50%,-50%);animation:rgem .55s ease-in forwards}@keyframes rgem{0%{transform:translate(-50%,-150%) scale(.9);opacity:1}60%{transform:translate(-50%,-30%) scale(.7);opacity:1}100%{transform:translate(-50%,10%) scale(.4);opacity:0}}
.rgfly{position:fixed;z-index:40;font-size:46px;pointer-events:none;filter:drop-shadow(0 3px 0 #0007)}
.rgbeats{position:absolute;inset:0;pointer-events:none}.rgbeats i{position:absolute;left:0;top:14%;bottom:14%;width:3px;margin-left:-1.5px;border-radius:2px;background:#ffffff70;will-change:transform}.rgbeats i.bar{width:5px;background:#ffd23aaa;top:6%;bottom:6%}
.rgjudge{transition:none}.rgjudge i svg{filter:drop-shadow(0 2px 0 #0008)}.rgn.in{animation:rgin .25s cubic-bezier(.2,1.8,.4,1)}@keyframes rgin{0%{scale:.2}100%{scale:1}}
.rglane.shk{animation:rgshk .16s}@keyframes rgshk{30%{translate:4px -2px}60%{translate:-4px 2px}}
.rgcount.pop{color:#fff}.rgcount.go{color:#5aff8a}
.rgcount{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font:900 64px sans-serif;color:#ffd23a;text-shadow:0 4px 0 #000;pointer-events:none;text-align:center;white-space:nowrap}.rgcount small{display:block;font:800 16px sans-serif;color:#fff}
.rgeqw{position:relative;height:56px;flex-shrink:0;background:#0d0a1c;border:3px solid #000;border-radius:12px;padding:4px 44px 4px 8px;box-shadow:inset 0 0 0 2px #3a2f60}.rgeq{display:flex;align-items:flex-end;gap:3px;height:100%}.rgeq i{flex:1;border-radius:3px 3px 1px 1px;height:10%;transition:height .06s}.rg70{position:absolute;top:2px;bottom:2px;left:calc(8px + (100% - 52px)*.7);border-left:2px dashed #ffffffcc}.rg70 span{position:absolute;left:3px;top:-1px;font:800 10px sans-serif;color:#fff}.rgeqv{position:absolute;right:6px;top:50%;transform:translateY(-50%);font:900 18px sans-serif}.rgres .rghint{font-size:12px;opacity:.8}.rgly .rgj{font:900 34px Impact,'Arial Black',sans-serif;letter-spacing:1px;-webkit-text-stroke:2px #000;text-shadow:0 4px 0 #000;display:inline-block}.rgcombo span{display:inline-block;font-weight:900;-webkit-text-stroke:1.5px #000;text-shadow:0 3px 0 #000}.rgcombo small{font-size:.55em}.rgchar svg{display:block;filter:drop-shadow(0 3px 0 #0008)}@media (max-height:460px){.p4rg .rgw{gap:5px;padding-top:calc(env(safe-area-inset-top) + 4px);padding-bottom:6px}.rgeqw{height:40px}.rglane{height:92px}.rgn{width:70px;height:70px;font-size:40px}.rgjudge{width:84px;height:84px}.rgmid{min-height:44px}.rgchar{font-size:40px}.rgbtns button{max-height:30vh}.rgbtns button em{font-size:34px}.rgtop b{font-size:15px}}
.rgres{background:#1c2230;border:3px solid #000;border-radius:16px;padding:18px;text-align:center;max-width:420px;margin:auto}.rgres h3{margin:0 0 8px;font-size:22px}.rgres p{margin:6px 0}.rgres .big{font:900 24px sans-serif;color:#ffd23a}.rgres .up{color:#ff9a5a;font-weight:800}.rgres button{margin-top:10px;font:900 16px sans-serif;padding:10px 26px;border-radius:12px;border:3px solid #000;background:#ffd23a}
@media (orientation:portrait){.rglane{height:104px}.rgn{width:72px;height:72px;font-size:42px}.rgjudge{width:90px;height:90px}.rgbtns button{aspect-ratio:.95}}
#p4grab{position:fixed;left:50%;top:26%;transform:translateX(-50%);width:240px;padding:8px 10px;border-radius:12px;background:#000c;color:#fff;text-align:center;font:800 14px sans-serif;display:none;z-index:30;pointer-events:none;border:2px solid #3fd0ff}#p4grab.on{display:block;animation:p4gs .25s infinite}#p4grab i{display:block;height:12px;margin:6px 0 3px;background:#333;border-radius:6px;overflow:hidden}#p4grab em{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd23a,#ff7a20)}#p4grab small{font:600 11px sans-serif;opacity:.85}@keyframes p4gs{50%{transform:translateX(-50%) rotate(1deg)}}#p4zchase{position:fixed;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 90px 30px #ff1a1a;transition:opacity .3s}#p4zchase.on{animation:p4cp .8s infinite}@keyframes p4cp{0%,100%{opacity:.15}50%{opacity:.55}}#p4frost{position:fixed;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 120px 40px #bfefff;transition:opacity .4s}#p4frost.on{opacity:1}#bBr.guard{background:#1d4e9aee!important;color:#fff}
#p4hurt{position:fixed;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,#0000 45%,#c00000a0)}#p4hurt.on{animation:p4hu .45s}@keyframes p4hu{0%{opacity:1}100%{opacity:0}}
#p4bar.bump{animation:p4bp .35s}@keyframes p4bp{40%{transform:translateX(-50%) scale(1.08)}}
#p4eye{position:fixed;inset:0;z-index:44;pointer-events:none;display:none;overflow:hidden}#p4eye.cl,#p4eye.op{display:block}
#p4eye i{position:absolute;left:-10%;width:120%;height:56%;background:radial-gradient(ellipse at 50% 0%,#000 60%,#000 100%);box-shadow:0 0 60px 30px #000}
#p4eye i.t{top:0;border-radius:0 0 50% 50%/0 0 38% 38%;transform:translateY(-110%)}#p4eye i.b{bottom:0;border-radius:50% 50% 0 0/38% 38% 0 0;transform:translateY(110%)}
#p4eye.cl i.t{animation:p4lt 1.7s ease-in forwards}#p4eye.cl i.b{animation:p4lb 1.7s ease-in forwards}
#p4eye.op i.t{animation:p4lt 1.6s ease-out reverse forwards}#p4eye.op i.b{animation:p4lb 1.6s ease-out reverse forwards}
@keyframes p4lt{0%{transform:translateY(-110%)}22%{transform:translateY(-55%)}32%{transform:translateY(-82%)}55%{transform:translateY(-35%)}66%{transform:translateY(-52%)}100%{transform:translateY(0)}}
@keyframes p4lb{0%{transform:translateY(110%)}22%{transform:translateY(55%)}32%{transform:translateY(82%)}55%{transform:translateY(35%)}66%{transform:translateY(52%)}100%{transform:translateY(0)}}
#p4eye.cl{background:rgba(10,0,0,.28);transition:background 1s}
#p4fps{position:fixed;right:calc(8px + env(safe-area-inset-right));bottom:calc(4px + env(safe-area-inset-bottom));z-index:6;font:800 11px monospace;color:#7dff9a;background:#0008;padding:2px 6px;border-radius:6px;pointer-events:auto}#p4fps.lo{color:#ffd23a}#p4fps.bad{color:#ff6060}
body:has(#p4map) #tip{visibility:hidden}#p4map{z-index:120;background:#0b0f18;display:block;touch-action:none}#p4map canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}#p4map .mh,#p4map .mz,#p4map .mf{z-index:2}#p4map .mh{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:10px;padding:calc(8px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) 8px calc(12px + env(safe-area-inset-left));background:linear-gradient(#000d,#0000);pointer-events:none}#p4map .mh b{font:900 15px sans-serif;color:#ffd23a;text-shadow:0 1px 3px #000}#p4map .mh span{font:700 12px sans-serif;color:#cfe8ff}#p4map .mx{margin-left:auto;pointer-events:auto;width:40px;height:40px;border-radius:50%;border:2px solid #fff8;background:#000a;color:#fff;font:900 18px sans-serif}#p4map .mz{position:absolute;right:calc(12px + env(safe-area-inset-right));top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:8px}#p4map .mz button{width:42px;height:42px;border-radius:50%;border:2px solid #fff8;background:#000a;color:#fff;font:900 18px sans-serif}#p4map .mf{position:absolute;left:0;right:0;bottom:calc(8px + env(safe-area-inset-bottom));text-align:center;font:700 11px sans-serif;color:#fffa;text-shadow:0 1px 2px #000;pointer-events:none}@media (orientation:landscape) and (max-height:600px){#p4map .mh b{font-size:13px}#p4map .mz button{width:36px;height:36px}}
#p4bb{position:fixed;left:50%;top:calc(96px + env(safe-area-inset-top));transform:translateX(-50%);z-index:31;width:min(70vw,420px);pointer-events:none;text-align:center}#p4bb[hidden]{display:none}#p4bb b{display:block;font:900 15px sans-serif;color:#fff;text-shadow:0 2px 3px #000;margin-bottom:3px}#p4bb i{display:block;height:12px;border-radius:7px;background:#000b;border:2px solid #000;overflow:hidden;box-shadow:0 0 0 1px #fff6}#p4bb s{display:block;height:100%;transition:width .25s}
#p4sus{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 92px);transform:translateX(-50%);z-index:30;padding:4px 12px;border-radius:10px;background:#000b;border:2px solid #5ae38a;color:#fff;font:800 13px sans-serif;pointer-events:none;white-space:nowrap}#p4sus[hidden]{display:none}#p4frost{position:fixed;inset:0;z-index:29;pointer-events:none;opacity:0;transition:opacity .6s;background:radial-gradient(ellipse at center,transparent 45%,#bfe6ffaa 80%,#eaf6ffee 100%)}.p4mini.csj{background:#0a0c14f4!important}
.csj.cjfp{background:transparent!important;padding:0!important}
body.p4fpv .p4ui:not(.csj),body.p4fpv #p4sus{visibility:hidden!important}
.fpw{position:fixed;inset:0;overflow:hidden;touch-action:none}
.fplens{position:absolute;inset:0;background:rgba(20,70,30,.42);mix-blend-mode:multiply;pointer-events:none}
.fpmask{position:absolute;left:6%;right:6%;top:9%;bottom:17%;border-radius:26px/22px;box-shadow:0 0 0 100vmax #0b0d10,inset 0 0 60px 14px #000d;border:7px solid #20242c;outline:3px solid #383e48;pointer-events:none}
.fpmask i{position:absolute;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#9aa2ae,#3a3e46)}.fpmask i:nth-child(1){left:-22px;top:-22px}.fpmask i:nth-child(2){right:-22px;top:-22px}.fpmask i:nth-child(3){left:-22px;bottom:-22px}.fpmask i:nth-child(4){right:-22px;bottom:-22px}
.fpflash{position:absolute;inset:0;background:radial-gradient(circle at var(--x,50%) var(--y,50%),#fff 0,#e8f8ff 3%,rgba(170,225,255,.55) 12%,rgba(120,200,255,.15) 30%,transparent 55%);opacity:0;pointer-events:none;mix-blend-mode:screen}
.fpt{position:absolute;width:86px;height:86px;transform:translate(-50%,-50%);pointer-events:none}
.fpt s{position:absolute;inset:14px;border-radius:8px;background:linear-gradient(135deg,#8a929c,#4a5058);transform:rotate(var(--r));box-shadow:inset 0 0 0 2px #2a2e34}
.fpt u{position:absolute;left:8px;right:8px;top:50%;height:5px;margin-top:-2px;background:repeating-linear-gradient(90deg,#ffb040 0 6px,transparent 6px 10px);transform:rotate(var(--r));box-shadow:0 0 8px #ff9a20}
.fpt i{position:absolute;left:50%;top:50%;width:44px;height:44px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 10px #fff,inset 0 0 8px #fff8;transform:translate(-50%,-50%) scale(2.4)}
.fpt::after{content:'';position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px dashed #ffd23a;box-sizing:border-box}
.fpt.hot::after{border-style:solid;border-color:#5ae38a;box-shadow:0 0 14px #5ae38a}
.fpmk{position:absolute;width:56px;height:12px;transform:translate(-50%,-50%) rotate(var(--r));border-radius:6px;background:repeating-linear-gradient(90deg,#ffd27a 0 5px,#ff8a1f 5px 9px);box-shadow:0 0 14px #ff8a1f;animation:fpcool 4s forwards;pointer-events:none}.fpmk.g{width:44px}
@keyframes fpcool{to{background:repeating-linear-gradient(90deg,#8a8a90 0 5px,#5a5a60 5px 9px);box-shadow:none}}
.fpsp{position:absolute;width:5px;height:5px;border-radius:50%;background:#fff6c0;box-shadow:0 0 6px #ffb040;pointer-events:none}
.fpj{position:absolute;font:900 22px sans-serif;text-shadow:0 2px 0 #000,0 0 10px #000;pointer-events:none;white-space:nowrap}
.fptorch{position:absolute;right:-3vmin;bottom:-6vmin;width:64vmin;height:64vmin;transform-origin:62% 66%;transition:transform .12s;pointer-events:none;filter:drop-shadow(0 6px 10px #000a)}
.fphud{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 2%);transform:translateX(-50%);text-align:center;color:#fff;pointer-events:none}.fphud b{display:block;font:900 17px sans-serif;color:#ffd23a;text-shadow:0 2px 0 #000}.fphud .cjs{font:800 14px sans-serif}
.fphint{position:absolute;left:50%;bottom:20%;transform:translateX(-50%);background:#000b;color:#fff;font:800 15px sans-serif;padding:8px 14px;border-radius:12px;transition:opacity .6s;pointer-events:none;white-space:nowrap}.csj{flex-direction:column;color:#fff;font-family:sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}.csj .cjh{display:flex;gap:14px;align-items:baseline;margin-bottom:12px}.csj .cjh b{font:900 22px sans-serif;color:#ffd23a}.csj .cjs{font:700 15px sans-serif;opacity:.85}.csj .cjb{width:min(92vw,720px);display:flex;flex-direction:column;align-items:center;gap:12px}.cjitem{width:150px;height:110px;border-radius:16px;background:#1c2232;border:4px solid #fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:900 18px sans-serif}.cjitem em{font-style:normal;font-size:52px}.cjitem.pop{animation:cjp .18s ease-out}.cjitem.good{border-color:#5ae38a;transform:scale(.9)}.cjitem.bad{border-color:#ff5a5a;animation:cjx .25s}@keyframes cjp{from{transform:scale(.6)}}@keyframes cjx{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}.cjbar{width:min(80vw,460px);height:10px;border-radius:5px;background:#ffffff22;overflow:hidden}.cjbar s{display:block;height:100%;width:100%;background:#ffd23a}.cjzones{display:flex;gap:12px;width:100%;justify-content:center}.csj .cjzones button{flex:1;max-width:200px;min-height:84px;border-radius:14px;border:4px solid var(--c)!important;background:#161a28!important;color:#fff!important;box-shadow:0 5px 0 #000!important;padding:0!important;margin:0!important;font:900 17px sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center}.cjzones button em{font-style:normal;font-size:34px}.cjzones button:active{transform:scale(.94)}.cjweld{position:relative;width:min(56vh,300px);height:min(56vh,300px)}.cjweld i{position:absolute;left:50%;top:50%;border-radius:50%;transform:translate(-50%,-50%)}.cjweld .tg{width:44%;height:44%;border:6px solid #fff;box-shadow:0 0 18px #fff8}.cjweld .rg{width:44%;height:44%;border:6px solid #ff8a2a;box-shadow:0 0 22px #ff6a1a}.cjj{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:900 30px Impact,sans-serif;-webkit-text-stroke:1.5px #000;opacity:0}.cjj.on{animation:cjjo .45s}.cjj.perfect{color:#ffe14a}.cjj.good{color:#7dffb0}.cjj.miss{color:#b0b0c0}@keyframes cjjo{0%{opacity:1;transform:translate(-50%,-50%) scale(1.5)}100%{opacity:0;transform:translate(-50%,-90%) scale(1)}}.cjhint{margin:0;font:700 13px sans-serif;opacity:.7}.cjwall{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;width:min(92vw,640px);background:#2a2620;padding:6px;border-radius:8px;border:3px solid #000}.csj .cjwall button{aspect-ratio:1.3;border:none!important;border-radius:4px!important;background:#6a645a!important;box-shadow:none!important;margin:0!important;min-width:0!important;filter:brightness(var(--s));position:relative;padding:0}.csj .cjwall button.crk::after{content:'';position:absolute;left:30%;top:20%;width:40%;height:60%;border-left:2px solid #2a2620;transform:skewX(-18deg)}.csj .cjwall button.lk::after{content:'';position:absolute;left:40%;top:35%;width:22%;height:40%;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#4a5a62}.csj .cjwall button.ok{outline:3px solid #5ae38a}.csj .cjwall button.no{outline:3px solid #ff5a5a}.cjr{font:900 30px sans-serif;text-align:center}.cjr small{display:block;font:700 15px sans-serif;opacity:.8}.cjr.ok{color:#5ae38a}.cjr.ng{color:#ff7a5a}
#p4vn{position:fixed;inset:0;z-index:58;font-family:sans-serif;touch-action:none}#p4vn[hidden]{display:none}#p4vn .vdim{position:absolute;inset:0;background:#0006}#p4vn .vt,#p4vn .vb{position:absolute;left:0;right:0;height:min(24vh,150px);box-sizing:border-box;padding:max(8px,1.4vh) max(16px,3vw);background:#0a0c14f0;display:flex;align-items:center;gap:14px}#p4vn .vt{top:0;padding-top:max(8px,env(safe-area-inset-top));border-bottom:4px solid var(--vc)}#p4vn .vb{bottom:0;padding-bottom:max(8px,env(safe-area-inset-bottom));border-top:4px solid #3fb0ff}#p4vn.on .vt{animation:vnT .32s ease-out}#p4vn.on .vb{animation:vnB .32s ease-out}#p4dm{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(94vw,660px);z-index:45;background:#14171ef0;border:3px solid #ffd27a;border-radius:16px;padding:12px 14px;display:flex;gap:12px;align-items:flex-start}#p4dm[hidden]{display:none}
#p4dm .pt{font-size:38px;line-height:1;width:52px;height:52px;display:grid;place-items:center;background:#ffffff14;border-radius:12px;flex:none;overflow:hidden}#p4dm .pt img{width:100%;height:100%;image-rendering:pixelated}#p4dm .bd{flex:1}#p4dm b{display:block;font:900 15px sans-serif;margin-bottom:4px;color:#ffd27a}#p4dm p{margin:0;font:700 16px/1.45 sans-serif;word-break:keep-all;overflow-wrap:break-word;color:#f2f2f2;min-height:44px;white-space:pre-line}
#p4dm .ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#p4dm .ch button{font:800 15px sans-serif;color:#fff;background:#3b6fd6;border:2px solid #1c1c1c;border-radius:10px;padding:6px 10px}#p4dm .ch button.nx{background:#4a4f5a}#p4dm .ch button.off{opacity:.45}
@keyframes vnT{from{transform:translateY(-105%)}}@keyframes vnB{from{transform:translateY(105%)}}#p4vn .vin{flex:1;min-width:0;display:flex;align-items:center;gap:max(12px,2vw);transition:opacity .2s}#p4vn .dim .vin{opacity:.5}#p4vn .pop .vx p{animation:vnP .22s ease-out}@keyframes vnP{from{opacity:0;transform:translateX(-8px)}}#p4vn .vp{width:min(18vh,112px);height:min(18vh,112px);flex:none;border:4px solid var(--vc);background:#262b42;box-sizing:border-box;overflow:hidden}#p4vn .vb .vp{border-color:#3fb0ff}#p4vn .vp img{width:100%;height:100%;image-rendering:pixelated;display:block}#p4vn .vx{flex:1;min-width:0}#p4vn .vx b{display:block;font:900 15px sans-serif;color:var(--vc);margin-bottom:4px}#p4vn .vb .vx b{color:#3fb0ff}#p4vn .vx p{margin:0;font:700 16px/1.45 sans-serif;word-break:keep-all;overflow-wrap:break-word;color:#fff;text-shadow:0 2px 0 #000}#p4vn .vtap{font:700 13px sans-serif;color:#ffd23a;align-self:flex-end;font-style:normal;animation:vnK 1s steps(2) infinite}@keyframes vnK{50%{opacity:.2}}@media (prefers-reduced-motion:reduce){#p4vn.on .vt,#p4vn.on .vb,#p4vn .vtap,#p4vn .pop .vx p{animation:none}}
#p4bark{position:fixed;left:50%;bottom:calc(150px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(90vw,560px);z-index:44;pointer-events:none;background:#14171ee8;border:3px solid #ffd27a;border-radius:16px;padding:10px 12px;display:flex;gap:10px;align-items:flex-start}#p4bark[hidden]{display:none}#p4bark.on{animation:p4bk .22s ease-out}@keyframes p4bk{0%{opacity:0;transform:translate(-50%,14px)}100%{opacity:1;transform:translate(-50%,0)}}#p4bark .pt{font-size:30px;line-height:1;width:44px;height:44px;display:grid;place-items:center;background:#ffffff14;border-radius:10px;flex:none}#p4bark .bd{flex:1}#p4bark b{display:block;font:900 15px sans-serif;color:#ffd27a;margin-bottom:2px}#p4bark p{margin:0;font:700 16px/1.45 sans-serif;word-break:keep-all;overflow-wrap:break-word;color:#f2f2f2}#p4bark i{display:block;height:3px;margin-top:6px;background:#ffffff22;border-radius:2px;overflow:hidden}#p4bark s{display:block;height:100%;background:#ffd27a;text-decoration:none}@media (orientation:landscape) and (max-height:600px){#p4bark{bottom:calc(92px + env(safe-area-inset-bottom));width:min(60vw,520px)}}
#p4shout{position:fixed;left:0;right:0;top:34%;z-index:32;pointer-events:none;text-align:center;opacity:0}#p4shout small{display:inline-block;font:900 15px sans-serif;color:#fff;background:var(--sc);padding:3px 12px;border-radius:999px;border:2px solid #000;margin-bottom:6px}#p4shout b{display:block;font:900 clamp(22px,6.4vw,40px)/1.15 'Black Han Sans','Noto Sans KR',sans-serif;color:#fff;-webkit-text-stroke:2px #000;text-shadow:0 0 14px var(--sc),3px 3px 0 #000;padding:0 14px}#p4shout.on{animation:p4sh 1.9s ease-out forwards}@keyframes p4sh{0%{opacity:0;transform:scale(2.2) rotate(-4deg)}12%{opacity:1;transform:scale(.92) rotate(1deg)}18%{transform:scale(1.05) translateX(-6px)}24%{transform:scale(1) translateX(6px)}30%{transform:translateX(0)}80%{opacity:1}100%{opacity:0;transform:scale(1.04) translateY(-10px)}}
#p4eb{position:fixed;left:calc(12px + env(safe-area-inset-left));top:calc(150px + env(safe-area-inset-top));z-index:31;pointer-events:none;width:200px}#p4eb[hidden]{display:none}#p4eb b{display:block;font:900 14px sans-serif;color:#ffd23a;text-shadow:2px 2px 0 #000;font-style:italic}#p4eb i{display:block;height:10px;border:2px solid #000;background:#5a0a0a;box-shadow:0 0 0 1px #fff8}#p4eb s{display:block;height:100%;background:linear-gradient(#ffe066,#f2a23a);transition:width .2s}#p4go{position:fixed;right:calc(18px + env(safe-area-inset-right));top:40%;z-index:31;pointer-events:none;font:900 italic 42px 'Black Han Sans',sans-serif;color:#ffd23a;-webkit-text-stroke:2px #000;text-shadow:4px 4px 0 #c8323a;animation:p4goA .6s steps(2) infinite}#p4go[hidden]{display:none}#p4go b{font-size:46px;display:inline-block;transition:transform .12s}@keyframes p4goA{50%{opacity:.15}}@media (orientation:landscape) and (max-height:600px){#p4eb{top:calc(108px + env(safe-area-inset-top))}}
#p4ff{position:fixed;left:0;right:0;top:17%;z-index:46;pointer-events:none;text-align:center;opacity:0}#p4ff b{display:block;font:900 italic clamp(18px,4.2vw,36px)/1 'Black Han Sans','Impact',sans-serif;color:#fff;-webkit-text-stroke:1.2px #000;text-shadow:1px 2px 0 rgba(0,0,0,.5);letter-spacing:1px;opacity:.9}#p4ff small{display:block;margin-top:3px;font:900 italic 11px sans-serif;color:#ffd23a;text-shadow:1px 1px 0 #000}#p4ff.cd b{color:#ffe066}#p4ff.fight b{color:#ff6a3a}#p4ff.ko b{color:#ff3a3a}#p4ff.win b{color:#ffd23a}#p4ff.lose b{color:#a8bcd8}#p4ff.on{animation:p4ffA .45s cubic-bezier(.2,1.5,.4,1) forwards}@keyframes p4ffA{0%{opacity:0;transform:scale(1.5) rotate(-4deg)}60%{opacity:1;transform:scale(.96) rotate(1deg)}100%{opacity:1;transform:scale(1)}}
.p4mini{position:fixed;inset:0;z-index:48;pointer-events:auto;display:flex;align-items:center;justify-content:center;background:#0008}.p4mini .bx{background:#1c2230;border:3px solid #000;border-radius:14px;padding:14px 18px;text-align:center;color:#fff;box-shadow:0 8px 0 #0008;min-width:260px}.p4mini h3{margin:0 0 6px;font-size:17px}.p4mini .bt{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px}.p4mini button{border:2px solid #000;border-radius:10px;padding:10px 14px;font:800 16px inherit;background:#ffd23a;color:#222;cursor:pointer}.p4mini .tm{font:800 13px monospace;color:#9fd}
#p4vig{position:fixed;inset:0;z-index:4;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(160,0,0,.55) 78%,rgba(90,0,0,.9) 100%)}
#p4bust{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%) scale(.6);z-index:41;pointer-events:none;opacity:0;font:900 44px sans-serif;color:#fff;text-shadow:0 0 0 #000,3px 3px 0 #b00000,-2px -2px 0 #000,0 0 18px #ff2020;white-space:nowrap;text-align:center}
#p4bust small{display:block;font:900 18px sans-serif;color:#ffd23a;text-shadow:2px 2px 0 #000;margin-top:4px}
#p4bust.on{animation:p4bu 1.6s ease-out forwards}@keyframes p4bu{0%{opacity:0;transform:translate(-50%,-50%) scale(2.2)}12%{opacity:1;transform:translate(-50%,-50%) scale(1)}18%{transform:translate(-48%,-50%) scale(1)}24%{transform:translate(-52%,-50%) scale(1)}30%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-62%) scale(1)}}
#p4want{position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);z-index:6;pointer-events:none;display:none;background:#b00000e6;border:2px solid #ffd23a;border-radius:10px;padding:3px 14px;font:900 15px sans-serif;color:#fff;letter-spacing:1px}
#p4want.on{display:block;animation:p4wa .9s infinite}@keyframes p4wa{0%,100%{transform:translateX(-50%) rotate(0)}10%{transform:translateX(-50%) rotate(-3deg)}20%{transform:translateX(-50%) rotate(3deg)}30%{transform:translateX(-50%) rotate(0)}50%{background:#ff2a2ae6}}
#p4go{position:fixed;left:50%;top:50%;z-index:7;pointer-events:none;display:none;width:0;height:0}#p4go.on{display:block}#p4go i{position:absolute;left:-30px;top:-30px;width:60px;height:60px;font:900 54px/60px sans-serif;font-style:normal;color:#ffd23a;text-shadow:0 0 8px #000,0 0 18px #ff9a00;text-align:center}#p4go b{position:absolute;left:-60px;top:28px;width:120px;text-align:center;font:900 34px 'Black Han Sans',sans-serif;color:#ffd23a;-webkit-text-stroke:2px #000;text-shadow:0 0 12px #ff9a00;animation:p4gob .5s steps(2) infinite}@keyframes p4gob{0%{opacity:1}100%{opacity:.25}}
#p4arw{position:fixed;left:50%;top:50%;z-index:6;pointer-events:none;display:none;width:0;height:0}#p4arw.on{display:block}
#p4arw i{position:absolute;left:-16px;top:-16px;width:32px;height:32px;font:900 30px/32px sans-serif;font-style:normal;color:#ff3030;text-shadow:0 0 6px #000,0 0 12px #ff0000;text-align:center}
#p4arw b{position:absolute;left:-30px;top:16px;width:60px;text-align:center;font:900 12px sans-serif;color:#fff;text-shadow:0 0 4px #000}
body.p4shake canvas{animation:p4sk .35s}@keyframes p4sk{20%{transform:translate(6px,-4px)}40%{transform:translate(-6px,3px)}60%{transform:translate(4px,4px)}80%{transform:translate(-3px,-2px)}}
#p4alarm{position:fixed;inset:0;z-index:4;pointer-events:none;box-shadow:inset 0 0 0 0 #f00;transition:box-shadow .2s}#p4alarm.on{animation:p4al .5s infinite}@keyframes p4al{50%{box-shadow:inset 0 0 60px 20px #ff1a1a}}
`;document.head.appendChild(st)}
function mkUI(){css();
 hud=document.createElement('div');hud.id='p4hud';hud.className='p4ui';hud.innerHTML=`<div class="gs"><div class="g" id="p4gw"><i class="L" style="color:#4fb8ff">W</i><em>수분</em><b><s style="background:#4fb8ff"></s></b><u></u></div><div class="g" id="p4gf"><i class="L" style="color:#ffb34a">H</i><em>배고픔</em><b><s style="background:#ffb34a"></s></b><u></u></div><div class="g" id="p4gs"><i class="L" style="color:#b48aff">S</i><em>피로감</em><b><s style="background:#b48aff"></s></b><u></u></div><div class="mo">💰 <span id="p4mo">0</span>원</div><div class="job" id="p4job"></div></div>
 <div class="dd"><b id="p4day">D-100</b><span id="p4clk">07:00</span><em id="p4star"></em></div><div id="p4loc"></div><div id="p4pr"></div><div id="p4bar"></div><div id="p4hurt"></div><div id="p4tail" hidden style="position:absolute;left:50%;top:calc(58px + env(safe-area-inset-top));transform:translateX(-50%);background:#000b;color:#fff;font:800 13px sans-serif;padding:6px 12px;border-radius:10px;min-width:200px;text-align:center"></div><div id="p4frost"></div><div id="p4fuel" hidden style="position:absolute;left:50%;bottom:calc(74px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#000a;color:#fff;font:800 13px sans-serif;padding:5px 12px;border-radius:12px;white-space:nowrap"></div><div id="p4alarm"></div><div id="p4fps"></div><div id="p4eye"><i class="t"></i><i class="b"></i></div><div id="p4vig"></div><div id="p4bust"></div><div id="p4want"></div><div id="p4arw"><i>➤</i><b></b></div>`;document.body.appendChild(hud);{const fe=hud.querySelector('#p4fps');if(fe)fe.onclick=()=>{localStorage.setItem('bw_fps','0');fe.style.display='none'};if(localStorage.getItem('bw_fps')==='0'&&fe)fe.style.display='none'}
 prompt=$('p4pr');
 bag=document.createElement('div');bag.id='p4bag';bag.className='p4ui';bag.hidden=true;document.body.appendChild(bag);
 askEl=document.createElement('div');askEl.id='p4ask';askEl.className='p4ui';askEl.hidden=true;document.body.appendChild(askEl);
 fade=document.createElement('div');fade.id='p4fade';fade.className='p4ui';document.body.appendChild(fade);
 gauge=document.createElement('div');gauge.id='p4gauge';gauge.className='p4ui';gauge.hidden=true;gauge.innerHTML='<div id="p4gt">🤏 손을 떼는 순간 판정!</div><div class="tr"><div class="y"></div><div class="gn"></div><div class="nd"></div></div>';document.body.appendChild(gauge);
 $('p4bar').addEventListener('pointerdown',e=>{const d=e.target.closest('[data-i]');if(!d)return;e.stopPropagation();sel=+d.dataset.i;drawBar()})}
let sel=0;
const SEG7={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};
function seg7Digit(dg,ox){const w=12,h=22,t=2.6,g=.35,H=(y,x0,x1)=>`${x0},${y} ${x0+t/2},${y-t/2} ${x1-t/2},${y-t/2} ${x1},${y} ${x1-t/2},${y+t/2} ${x0+t/2},${y+t/2}`,V=(x,y0,y1)=>`${x},${y0} ${x+t/2},${y0+t/2} ${x+t/2},${y1-t/2} ${x},${y1} ${x-t/2},${y1-t/2} ${x-t/2},${y0+t/2}`;
 const P={a:H(t/2,t/2+g,w-t/2-g),g:H(h/2,t/2+g,w-t/2-g),d:H(h-t/2,t/2+g,w-t/2-g),b:V(w-t/2,t/2+g,h/2-g),c:V(w-t/2,h/2+g,h-t/2-g),f:V(t/2,t/2+g,h/2-g),e:V(t/2,h/2+g,h-t/2-g)},on=SEG7[dg]||'';
 return `<g transform="translate(${ox},0)">`+Object.keys(P).map(k=>`<polygon points="${P[k]}" class="${on.includes(k)?'s1':'s0'}"/>`).join('')+'</g>'}
function seg7Clock(hh,mm){const ap=hh<12?'AM':'PM',h12=hh%12||12,s=String(h12).padStart(2,'0')+String(mm).padStart(2,'0');
 let g='';for(let i=0;i<4;i++)g+=(i===0&&s[0]==='0')?seg7Digit(-1,i*15+(i>1?6:0)):seg7Digit(+s[i],i*15+(i>1?6:0));
 g+='<g class="sc"><rect x="31" y="5.5" width="2.8" height="2.8"/><rect x="31" y="13.7" width="2.8" height="2.8"/></g>';
 return `<i class="ap">${ap}</i><svg class="s7" viewBox="-1.5 -0.5 69 23"><g transform="skewX(-7) translate(2,0)">${g}</g></svg>`}
function getPop(ic,name,sub,k){const el=document.createElement('div');el.className='p4get';el.innerHTML=`<i>${k&&ITEMS[k]&&ITEMS[k].img?icH(k):ic}</i><b>${name}</b><small>${sub}</small>`;(hud||document.body).appendChild(el);
 setTimeout(()=>{let tgt=null;if(k){const i=S.items.findIndex(q=>q.k===k),bar=$('p4bar');const hk=S.hot?S.hot.indexOf(k):-1;const slot=bar&&bar.querySelector(`[data-i="${hk>=0?hk:Math.max(0,Math.min(i,hotN()-1))}"]`);if(slot)tgt=slot.getBoundingClientRect()}
  const ie=el.querySelector('i'),r=ie.getBoundingClientRect();if(tgt){ie.style.transition='transform .55s cubic-bezier(.5,-.3,.7,1),opacity .55s';ie.style.transform=`translate(${tgt.left+tgt.width/2-(r.left+r.width/2)}px,${tgt.top+tgt.height/2-(r.top+r.height/2)}px) scale(.45)`}
  el.classList.add('out');setTimeout(()=>{el.remove();if(tgt){const bar=$('p4bar');bar&&bar.classList.remove('bump');void(bar&&bar.offsetWidth);bar&&bar.classList.add('bump')}},600)},1100)}
function drawBar(){const b=$('p4bar');if(!b||!S)return;const n=hotN();let h='';h+='<span class="orb hp" id="p4oh"><em></em><b></b><u>HP</u></span><div class="slots">';for(let i=0;i<n;i++){const k=S.hot[i];h+=`<div data-i="${i}" class="${i===sel?'on':''}">${k&&ITEMS[k]?icH(k):''}${k&&cnt(k)>1?`<i>${cnt(k)}</i>`:''}</div>`}h+='</div><span class="orb mp" id="p4om"><em></em><b></b><u>기력</u></span>';b.innerHTML=h;drawOrbs()}
function pzLoc(){const x=pl.x-OX,z=pl.z;if(pl.y>280&&S.zone==='plaza'){const r=csRoomAt(pl.x,pl.z);return'지하차도 공사장'+(r?' · '+r.nm:'')}if(pl.y>180&&S.zone==='plaza'){const r3=b3dRoomAt(pl.x,pl.z);if(r3)return'지하차도 B-3 · '+r3.nm;if(B3.on)return'지하차도 B-3 · 「차가운 심장」';return pl.z>-40?'할렘 배수로':'할렘 배수로 · 철창 너머 B-3'}if(pl.y>80&&S.zone==='plaza'){const r=htRoomAt(pl.x,pl.z);return r?'폐호텔 · '+r.nm:'폐호텔'}if(pl.y>50&&S.zone==='plaza')return inRingXZ(pl.x,pl.z)&&pl.y>60.5?'THE PIT · 링 위':'THE PIT · 지하 격투장';if(x>58.4&&z<24.6)return x>98&&z<-7?'할렘가 · 폐호텔 앞':x>77&&x<95&&z<-7?'할렘가 · 지하 격투장':x<77&&z<-7?'할렘가 · 황금 전당포':x>79&&x<101&&z>3.5?'할렘가 · 폐차장':x<77&&z>3.5?'할렘가 · 암시장':x>103&&z>5?'할렘가 · 은신처':'할렘가';if(x>44&&x<58.4&&z<26)return'동부 신도로';if(z>50&&Math.abs(x)<40){const sp=SHOP2.find(s=>x>s.x[0]&&x<s.x[1]);if(sp)return sp.n}if(Math.abs(x)<14&&z<-34&&z>-44)return pl.y>3?'누리미디어 2층 사무실':'누리미디어 로비';if(x<-28&&Math.abs(z)<8)return'24 편의점';if(x<-33.4&&x>-40&&z>12&&z<24)return'광장 파출소';if(x<-28&&z>11&&z<26)return'파출소 앞';if(x<-26&&z<-26)return'지하차도 입구';if(x>16&&z<-37.2)return'공사장';if(z<-30&&z>-34&&x>-19.5)return'누리미디어 앞 보도';if(x>29&&z>22&&z<30)return'고물상';if(x>28)return'공원 · 텐트촌';if(z<-28)return'전광판 아래';if(z>42)return x<-16&&x>-26?'중앙역 1번 출구':'중앙로 인도';if(z>30)return Math.abs(x)<3.5?'횡단보도':'중앙로';if(Math.abs(x)<6&&Math.abs(z)<6)return'광장공원 · 분수대';if(Math.abs(x)<17&&Math.abs(z)<17)return'광장공원';if(Math.abs(x)<19.5&&Math.abs(z)<19.5)return'공원 산책로';if(Math.abs(x)<26&&Math.abs(z)<26)return'공원 순환로';return'중앙로'}
function locName(){if(inOffice(pl.x,pl.z))return'역무실';if(pl.x>24.2&&pl.y>5)return'화장실';return pl.z>-5?'승강장':pl.z>-17?'계단':pl.z>-31?'대합실':pl.z>-40?'개찰구 밖':'나가는 계단'}
function drawHud(){if(!S)return;const g=(id,v)=>{const e=$(id);e.querySelector('s').style.width=clamp(v,0,100)+'%';const u=e.querySelector('u');if(u)u.textContent=Math.round(clamp(v,0,100));e.classList.toggle('low',v<20)};g('p4gw',S.wt);g('p4gf',S.fd);g('p4gs',S.sl);$('p4mo').textContent=S.money.toLocaleString();if(lastMo!=null&&S.money!==lastMo){sfx(S.money>lastMo?'coin':'pay');const me=$('p4mo');me.style.color=S.money>lastMo?'#7dff9a':'#ff8a8a';clearTimeout(moT);moT=setTimeout(()=>me.style.color='',700)}lastMo=S.money;
 const d=Math.max(0,100-dayIdx()),m=Math.floor(S.t%1440),hh=Math.floor(m/60),mm=Math.floor(m%60);$('p4day').textContent='D-'+d;{const k=String(hh*60+mm),e=$('p4clk');if(e.dataset.k!==k){e.dataset.k=k;e.innerHTML=seg7Clock(hh,mm)}}$('p4star').textContent=S.zone==='plaza'?(wanted()?'🚨'+'⭐'.repeat(wanted()):''):'⭐'.repeat(S.star);
 const J=S.job;$('p4job').textContent=!J?'':J.k==='box'?`📦 박스 ${5-J.left-(J.carry?1:0)}/5 배달`:J.k==='clean'?(J.done>=6&&J.hold===0?'🧹 청소 완료! 박 역무원에게 보고해요':`🧹 쓰레기 ${J.done}/6 · 손에 ${J.hold}개 · ${S.t>J.until?'시간 초과(절반 지급)':Math.ceil((J.until-S.t)/60)+'시간 남음'}`):'';if(S.zone==='plaza'){const b=S.base||{},q=S.pz||{};let s=`${b.shelter?'✅':'⬜'}🛏️ ${b.income?'✅':'⬜'}💰 ${b.food?'✅':'⬜'}🍙 ${b.id?'✅':'⬜'}🪪 · 🔍${clueN()}/8`;if(q.kim0&&!b.shelter)s=`⛺ 김씨 시험 — 💧물 ${Math.min(3,q.water||0)}/3 · 🛌침낭 ${q.bagBack?'✅':has('bag')?'김씨에게!':'밤 공원 북동쪽 불량배'}\n`+s;if(J)s+=' · 🧹 역 청소 중';$('p4job').textContent=s}
 const lt=S.zone==='plaza'?'🏙️ 어나더 시티 · '+pzLoc():'🚇 어나더 시티 중앙역 · '+locName(),le=$('p4loc');if(le.textContent!==lt){le.textContent=lt;le.classList.add('new');clearTimeout(locT);locT=setTimeout(()=>le.classList.remove('new'),3000)}
 const te=document.getElementById('tip'),tv=te&&te.style.opacity==='1'&&te.textContent;const po=innerHeight>innerWidth;le.style.top=tv&&!po?`calc(${te.offsetHeight+22}px + env(safe-area-inset-top))`:''}
let locT=0,lastMo=null,moT=0;
function setLabels(on){const L={bBr:'상호작용',bPl:'사용',bSit:'앉기',bJ:'점프'};
 if(on){saved={};for(const id of['bBr','bPl','bSit','bJ','bL','bFly','bPet','dD','dU','zlTx'])if($(id))saved[id]=$(id).innerHTML;for(const id in L)if($(id))$(id).textContent=L[id];
  if($('bL'))$('bL').innerHTML='<b>L</b><span class="hsk" id="lSock"></span><span id="lTx"></span>';if($('bFly'))$('bFly').innerHTML='<b>ZR</b>달리기';if($('bPet'))$('bPet').innerHTML='<b>R</b><span class="hsk" id="rSock"></span><span id="rTx"></span>';setZL();if($('dU'))$('dU').textContent='지도'}
 else for(const id in saved)if($(id))$(id).innerHTML=saved[id]}
function runLbl(){if($('bFly')){$('bFly').innerHTML='<b>ZR</b>'+(pl.run?'달리는 중':'달리기');$('bFly').classList.toggle('on',pl.run)}}
function setZL(){if($('zlTx'))$('zlTx').textContent=S&&S.zl&&ITEMS[S.zl]?ITEMS[S.zl].n:'빠른 사용';if(!S)return;const H=hands(),lb=sd=>{const k=H[sd];return k&&ITEMS[k]?(k==='flash'?(pl.flashOn?'끄기':'켜기'):k==='umb'?(pl.umbOn?'접기':'펴기'):ITEMS[k].n):(sd==='L'&&hcls(H.R)==='2h'?'양손 사용 중':'👊 주먹')};for(const sd of['L','R']){const tx=$(sd.toLowerCase()+'Tx'),so=$(sd.toLowerCase()+'Sock');if(tx)tx.textContent=lb(sd);if(so){so.innerHTML=H[sd]?icH(H[sd]):'';so.classList.toggle('on',!!H[sd])}}}

/* --- 가방 --- */
function openBag(){bagOpen=true;bag.hidden=false;drawBag();B.tone('triangle',520,700,.08,.04)}
function closeBag(){bagOpen=false;bag.hidden=true;bagSel=null}
function drawBag(){const cap=bagCap();let pane='';
 if(bagTab==='wear'){pane=WEAR.map(([k,n])=>{const w=S.wear[k]==='brief'&&k==='bag'?null:S.wear[k];return`<div class="wr"><i>${w?CLOTH[w].ic:'·'}</i><span>${n}: ${w?CLOTH[w].n+(CLOTH[w].cap?` <small style="color:#555">(주머니 +${CLOTH[w].cap})</small>`:''):'<span style="color:#777">없음</span>'}</span></div>`}).join('')+(S.own&&Object.keys(S.own).length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 2px 0">${Object.keys(S.own).filter(k=>k!=='brief').map(k=>{const on=ARM[k]?armOn(k):{suit:S.wear.top==='suit',shoes:S.wear.feet==='shoes',brief:S.wear.bag==='brief'}[k];return`<button data-o="${k}" style="padding:7px 10px;border-radius:9px;border:0;font:800 13px sans-serif;color:#fff;background:${on?'#c8323a':'#2d6fb7'}">${OWN_N[k]} ${on?'벗기':'입기'}</button>`}).join('')}</div>${suited()?'<p style="font:700 12px sans-serif;color:#1d6b34;margin:6px 2px 0">🕴️ 직장인 위장 완료 — 누리미디어 경비가 통과시켜 줘요</p>':''}${armDef()>0?`<p style="font:800 12px sans-serif;color:#2d4f8a;margin:6px 2px 0">🛡️ 보호대 방어도 ${Math.round(armDef()*100)}% — 받는 피해가 줄어요</p>`:''}`:'')+`<p style="font:600 12px sans-serif;color:#444;margin:8px 2px 0">👕 옷을 입으면 주머니 칸이 늘어나요 — 후드티 +4 · 청바지 +2 · 에코백 +6 · 등산 배낭 +12<br>${naked()?'🚫 런닝 차림이면 매점에서 물건을 안 팔아요 — 분실물 센터를 찾아가 봐요':'✅ 이제 매점과 아르바이트를 이용할 수 있어요'}</p>`}
 else if(bagTab==='skill'){pane=SK.map(([k,n,d])=>{const v=S.sk[k]||0,lv=Math.min(5,Math.floor(v/100)),p=lv>=5?100:v%100;return`<div class="sk"><b>${n} Lv.${lv}</b><small>${d}</small><u><s style="width:${p}%"></s></u></div>`}).join('')+`<p style="font:600 12px sans-serif;color:#444;margin:8px 2px 0">⭐ 자주 하는 행동이 저절로 자라요 (최대 5레벨)</p>`}
 else{const L=S.items.filter(q=>ITEMS[q.k]&&(ITEMS[q.k].tab===bagTab||(bagTab==='clue'&&ITEMS[q.k].tab==='tool'&&false)));const pocket=bagTab==='food';
  pane=`<div class="cap">${pocket?`주머니 ${usedSlots()} / ${cap}칸 ${cap<=2?'· 맨손이라 두 손에 든 만큼만 들 수 있어요':''}`:'📌 단서 · 도구는 주머니 칸을 차지하지 않아요'}</div><div class="grid">`;
  L.forEach(q=>{const hs=hands().L===q.k?'L':hands().R===q.k?'R':'';pane+=`<div class="it${bagSel===q.k?' sel':''}" data-k="${q.k}">${icH(q.k)}${hs?`<b style="position:absolute;left:3px;top:1px;font:900 11px sans-serif;color:#ffd23a;text-shadow:0 1px 0 #000">${hs}</b>`:''}${q.n>1?`<b style="position:absolute;right:3px;bottom:0;font:800 12px sans-serif;color:#fff;text-shadow:0 1px 0 #000">${q.n}</b>`:''}</div>`});
  if(pocket){for(let i=L.length;i<Math.max(cap,4);i++)pane+=`<div class="it${i>=cap?' lk':''}">${i>=cap?'🔒':''}</div>`;for(let i=Math.max(cap,4);i<8;i++)pane+='<div class="it lk">🔒</div>'}else if(!L.length)pane+='<div style="grid-column:1/-1;font:700 13px sans-serif;color:#555;padding:10px">아직 없어요</div>';pane+='</div>';}
 const it=bagSel&&ITEMS[bagSel];
 bag.innerHTML=`<h2>🎒 가방</h2><div class="tabs">${TABS.map(([k,n])=>`<button data-t="${k}" class="${k===bagTab?'on':''}">${n}</button>`).join('')}</div><div class="pane">${pane}</div>
 <div class="info">${it?`${icH(bagSel)} <b>${it.n}</b> — ${it.d||''}`:(bagTab==='food'?'아이템을 한 번 누르면 정보, 한 번 더 누르면 하단 칸에 등록돼요 · B로 먹고 마셔요':bagTab==='tool'?'🤚R 주무기·양손무기 · ✋L 보조무기·방패 · 도구는 양쪽 — L/R 버튼으로 사용':bagTab==='clue'?'두 번 누르면 하단 칸에 등록 — 쓸 곳 가까이에서 B로 건네거나 사용해요':'')}</div>
 <div class="row">${bagTab==='food'?`<button class="zl${it&&it.zl?' ok':''}" data-a="zl">🎮 ZL 단축키 설정</button>`:''}${it&&it.hand?`${['main','2h'].includes(hcls(bagSel))?'':`<button data-a="hL" style="background:${hands().L===bagSel?'#ffd23a;color:#222':'#2d6fb7'}">✋ L 손에 들기${hcls(bagSel)==='shield'?' (방패)':hcls(bagSel)==='sub'?' (보조)':''}</button>`}${['sub','shield'].includes(hcls(bagSel))?'':`<button data-a="hR" style="background:${hands().R===bagSel?'#ffd23a;color:#222':'#2d6fb7'}">🤚 R 손에 들기${hcls(bagSel)==='2h'?' (양손)':hcls(bagSel)==='main'?' (주무기)':''}</button>`}${hands().L===bagSel||hands().R===bagSel?'<button data-a="h0">가방에 넣기</button>':''}`:''}${it&&it.use?'<button data-a="use" style="background:#2fa84f">먹기 · 마시기</button>':''}<button data-a="x">닫기</button></div>`;
 bag.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{bagTab=b.dataset.t;bagSel=null;drawBag()});bag.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{wearToggle(b.dataset.o);drawBag()});
 bag.querySelectorAll('.it[data-k]').forEach(d=>d.onclick=()=>{const k=d.dataset.k;if(bagSel===k&&hotOK(k)){S.hot[sel]=k;drawBar();closeBag();B.tip(`✅ ${ITEMS[k].n} — ${sel+1}번 칸에 등록했어요`,1800);return}bagSel=k;drawBag()});
 bag.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='x')closeBag();else if(a==='use'){const k=bagSel;ITEMS[k].use();bagSel=has(k)?k:null;drawBag()}else if(a==='zl'){if(!it){B.tip('👆 먼저 ZL에 넣을 먹을 것 · 마실 것을 한 번 눌러 골라요',2600);return}if(!it.zl){B.tip('⚠️ ZL에는 바로 먹고 마시는 것만 넣을 수 있어요',2200);return}S.zl=bagSel;setZL();closeBag();B.tip(`✅ ${it.n} — ZL 버튼에 등록했어요`,1800)}else if(a==='hL'||a==='hR'||a==='h0'){equipHand(a==='h0'?null:a[1],bagSel);drawBag()}else if(a==='lq'){if(!it){B.tip('👆 먼저 L에 넣을 먹을 것 · 마실 것을 한 번 눌러 골라요',2600);return}if(!it.zl){B.tip('⚠️ L에는 바로 먹고 마시는 것만 넣을 수 있어요',2200);return}S.lq=bagSel;setZL();saveS();closeBag();B.tip(`✅ ${it.n} — L 버튼에 등록했어요`,1800)}})}

/* --- 확인 창 · 화면 전환 --- */
function ask(title,msg,btns){askEl.hidden=false;askEl.innerHTML=`<div class="bx"><h3>${title}</h3><p>${msg}</p><div>${btns.map((b,i)=>`<button data-i="${i}" style="${i===0?'background:#2fa84f':''}">${b[0]}</button>`).join('')}</div></div>`;askEl.querySelectorAll('button').forEach(b=>b.onclick=()=>{askEl.hidden=true;const f=btns[+b.dataset.i][1];if(f)f()})}
function askBack(){ask('🌀 우물 포탈','원래 세계(주민 마을 우물)로 돌아갈까요?<br><small>4부 진행 · 가방은 그대로 저장돼요</small>',[['돌아가기',()=>{B.exit()}],['더 있을래요',null]])}
let fading=0;
// 👁️ v432: 1인칭 기절 · 눈뜨기 연출 — 눈꺼풀이 파르르 떨리며 감기고, 흐릿하게 기울어진 세상이 깜빡임 끝에 또렷해짐
const EYE={raf:0};
function eyeKF(K,t){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const a=K[i-1],b=K[i],u=(t-a[0])/(b[0]-a[0]),e=u*u*(3-2*u);return a[1]+(b[1]-a[1])*e}return K[K.length-1][1]}
function eyeSetup(){const e=$('p4eye');if(!e||e.dataset.v)return e;e.dataset.v=1;e.innerHTML='<i class="t"></i><i class="b"></i><b class="vg"></b><b class="rd"></b>';
 const lid=(el,top)=>Object.assign(el.style,{position:'absolute',left:'-15%',width:'130%',height:'62%',[top?'top':'bottom']:'0',animation:'none',boxShadow:'none',
  background:top?'linear-gradient(to bottom,#000 0%,#000 74%,rgba(8,2,2,.92) 84%,rgba(20,6,6,.55) 92%,rgba(0,0,0,0) 100%)':'linear-gradient(to top,#000 0%,#000 74%,rgba(8,2,2,.92) 84%,rgba(20,6,6,.55) 92%,rgba(0,0,0,0) 100%)',
  borderRadius:top?'0 0 50% 50%/0 0 34% 34%':'50% 50% 0 0/34% 34% 0 0',willChange:'transform'});
 lid(e.querySelector('i.t'),1);lid(e.querySelector('i.b'),0);
 Object.assign(e.querySelector('.vg').style,{position:'absolute',inset:'0',background:'radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 30%,rgba(0,0,0,.55) 68%,rgba(0,0,0,.92) 100%)',opacity:0});
 Object.assign(e.querySelector('.rd').style,{position:'absolute',inset:'0',background:'radial-gradient(ellipse at 50% 50%,rgba(120,0,0,0) 35%,rgba(90,0,0,.45) 100%)',opacity:0,mixBlendMode:'multiply'});return e}
function eyeFx(mode,cb){const e=eyeSetup();if(!e){cb&&cb();return}if(mode!=='close'&&!EYE.closed&&!EYE.closing&&e.style.display!=='block'){cb&&cb();return}cancelAnimationFrame(EYE.raf);EYE.anim=1;EYE.as=performance.now();EYE.closing=mode==='close'?1:0;if(mode!=='close')EYE.closed=0;const cv=B.renderer&&B.renderer.domElement,T=e.querySelector('i.t'),Bm=e.querySelector('i.b'),VG=e.querySelector('.vg'),RD=e.querySelector('.rd');
 e.className='';e.style.display='block';e.style.background='transparent';
 const close=mode==='close',D=close?2.35:3.3,t0=performance.now();
 // 눈꺼풀 열림 정도(1=뜸 · 0=감음) — 감길 땐 버티다 파르르, 뜰 땐 실눈 → 깜빡 → 깜빡 → 또렷
 const KO=close?[[0,1],[.45,.42],[.75,.72],[1.2,.2],[1.45,.4],[1.9,.06],[2.2,0]]:[[0,0],[.55,0],[1.0,.24],[1.18,.04],[1.7,.55],[1.86,.12],[2.5,.86],[2.75,.78],[3.2,1]];
 const KB=close?[[0,0],[.6,2],[1.4,5],[2.2,9]]:[[0,14],[1.2,10],[2.2,4],[3.2,0]];
 const KL=close?[[0,1],[.8,.85],[1.6,.6],[2.2,.35]]:[[0,1.9],[1.2,1.5],[2.4,1.12],[3.2,1]];
 const KS=close?[[0,1],[1.6,.35],[2.2,.2]]:[[0,.35],[2,.8],[3.2,1]];
 const KR=close?[[0,0],[.9,-2],[1.7,-7],[2.2,-11]]:[[0,11],[1.4,7],[2.6,1.5],[3.2,0]];
 const KZ=close?[[0,1],[2.2,1.07]]:[[0,1.08],[3.2,1]];
 if(close){try{sfx('heart')}catch(_){}setTimeout(()=>{try{sfx('heart')}catch(_){}},700);setTimeout(()=>{try{B.tone('sine',90,40,.6,.08)}catch(_){}},1500)}
 else{try{B.tone('sine',3900,3800,2.4,.01);B.tone('sine',220,240,1.2,.02,.9)}catch(_){}}
 const step=()=>{const t=EYE.fixT!=null?EYE.fixT:(performance.now()-t0)/1000,o=eyeKF(KO,t),wob=close?Math.sin(t*23)*.012*(t>.3&&t<2?1:0):Math.sin(t*19)*.01*(t>.9&&t<2.6?1:0),oo=Math.max(0,Math.min(1,o+wob));
  T.style.transform=`translateY(${-112*oo}%)`;Bm.style.transform=`translateY(${112*oo}%)`;
  const bl=eyeKF(KB,t),br=eyeKF(KL,t),sa=eyeKF(KS,t),rr=eyeKF(KR,t),zz=eyeKF(KZ,t),dbl=close?Math.max(0,t-.6)*1.2:Math.max(0,1.8-t)*1.4;
  VG.style.opacity=close?Math.min(1,t/1.6):Math.max(0,1-t/2.8);RD.style.opacity=close?Math.min(.9,t/2):0;
  if(cv){cv.style.filter=`blur(${bl.toFixed(2)}px) brightness(${br.toFixed(3)}) saturate(${sa.toFixed(3)})`+(dbl>.05?` drop-shadow(${(dbl*6).toFixed(1)}px 0 0 rgba(255,255,255,.18))`:'');cv.style.transform=`rotate(${rr.toFixed(2)}deg) scale(${zz.toFixed(3)}) translateY(${close?(t*1.2).toFixed(1):0}%)`;cv.style.transformOrigin='50% 60%'}
  if(t<D){EYE.raf=requestAnimationFrame(step);return}
  EYE.anim=0;if(close){e.style.background='#000';T.style.transform=Bm.style.transform='translateY(0)';EYE.closed=1;EYE.closing=0;EYE.ct=performance.now();cb&&cb()}
  else{EYE.closed=0;e.style.display='none';e.style.background='transparent';VG.style.opacity=0;RD.style.opacity=0;if(cv){cv.style.filter='';cv.style.transform=''}cb&&cb()}};
 EYE.raf=requestAnimationFrame(step);
 if(close)document.body.classList.add('p4blur');else document.body.classList.remove('p4blur')}
// 감은 상태로 오래 남지 않게 — 페이드가 끝났는데 눈이 감긴 채면 자동으로 뜸
setInterval(()=>{try{const ev=$('p4eye'),shown=ev&&ev.style.display==='block';if((EYE.closed||shown)&&(!EYE.anim||performance.now()-(EYE.as||0)>7000)&&!EYE.closing&&!fading&&P4.on&&!$('p4fade').classList.contains('on')&&performance.now()-(EYE.ct||0)>2600){EYE.closed=1;eyeFx('open')}}catch(_){}},1000);
function fadeDo(msg,cls,mid,hold){fading=1;fade.className='p4ui on'+(cls?' '+cls:'');fade.textContent=msg||'';setTimeout(()=>{try{mid&&mid()}catch(e){console.error(e)}setTimeout(()=>{fade.className='p4ui';fading=0;drawHud()},hold||900)},700)}
function passTime(min,sleep){S.t+=min;if(sleep)S.mp=100;const k=sleep?.45:1;const hw=setOn('hawaii')?.75:1;S.wt=Math.max(0,S.wt-min/1440*100*k*hw);S.fd=Math.max(0,S.fd-min/1440*70*k*(bufOn('d')?.5:1)*hw);if(!sleep)S.sl=Math.max(0,S.sl-min/1440*60*(setOn('track')?.75:1));S.zeroT=0}

/* ================= 사람들 ================= */
const SKINS=[0xf1c9a5,0xe8b48a,0xd9a076,0xc58b5f,0xf6d5b8,0xa8714a],HAIRS=[0x16120f,0x2b1d14,0x4a3020,0x6b4a2a,0x1d1d1d,0x8c8c8c,0xb08850],
 TOPS=[0x2b3a55,0x3d3d3d,0xe8e8e8,0x7a1f2b,0x1f5a3a,0x5a4a8a,0xc98a2b,0x9ab0c8,0x222222,0xd65a6a,0x4f86c6],BOTS=[0x1f2633,0x2d2d2d,0x4a5568,0x3a3a5a,0x6b5a45,0x1a1a1a,0x8a8f99];
function nameTag(txt,col){const t=cvTex(256,64,(c,W,H)=>{c.fillStyle='rgba(0,0,0,.62)';c.beginPath();c.roundRect?c.roundRect(4,8,W-8,H-16,16):c.rect(4,8,W-8,H-16);c.fill();c.fillStyle=col||'#fff';c.font='bold 30px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2+1,W-16)});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:true,depthWrite:false,transparent:true}));s.scale.set(1.6,.4,1);s.renderOrder=9;return s}
function iconTag(txt){const t=cvTex(64,64,(c)=>{c.font='48px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,32,36)});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.scale.set(.5,.5,1);s.renderOrder=9;return s}
const NPCS=[],EXT=[];const NP={};
const SEAT=[[-18,0,-4.35,0],[-6,0,-4.35,0],[6,0,-4.35,0],[18,0,-4.35,0],[-5,6,-21.75,0],[-3,6,-21.75,0],[3,6,-21.75,0],[5,6,-21.75,0]];
function placeY(p){const g=groundAt(p.x,p.z,p.y);if(g>-50)p.y=g}
function coreNPC(id,name,col,look,x,z,ry,talk,y0){const g=mkPerson(Object.assign(look,{rig:1}));(CUR||root).add(g);const tag=nameTag(name,col);tag.position.y=2.15;g.add(tag);
 const n={id,name,col,g,look,x,z,y:y0||0,ry,talk,tag,home:[x,z,ry],mode:'idle',t:0,ph:Math.random()*6,here:true};placeY(n);g.position.set(n.x,n.y,n.z);g.rotation.y=ry;NPCS.push(n);NP[id]=n;n.zz=iconTag('💤');n.zz.position.y=2.05;n.zz.visible=false;g.add(n.zz);return n}
function spawnCore(){
 coreNPC('gp','🧔 꼬질 할배','#ffd27a',{skin:0xdcae88,hair:0x9a9a9a,beanie:0x5b3a2a,beard:0xbdbdbd,top:0x6b5a45,topStyle:'coat',coatLong:1,bot:0x4a4038,shoe:0x3a2a1a,sd:3},-30.3,-3.2,Math.PI*.15,talkGP);
 coreNPC('st','👮 박 역무원','#8fd3ff',{skin:0xe8b48a,hair:0x1d1d1d,top:0x1d2f5a,topStyle:'uniform',collar:0x9cc6ea,tie:0x2fa84f,band:0x2fa84f,bot:0x1d2f5a,cap:0x1d2f5a,capBand:0x2fa84f,capBadge:1,shoe:0x111111,sd:5},7.6,-29.6,Math.PI,talkST,6);
 coreNPC('mn','🏪 매점 미나','#ff9db0',{skin:0xf6d5b8,hair:0x3a2416,hs:'pony',top:0xf4f4f4,topStyle:'apron',apron:0xc8323a,bot:0x2d2d2d,shoe:0xffffff,blush:1,sd:9},-19.2,-22.4,0,talkMN,6);
 const gd=coreNPC('gd','💂 강 경비','#ffe066',{skin:0xc58b5f,hair:0x111111,top:0x2e3238,topStyle:'guard',bot:0x2e3238,cap:0x111111,shoe:0x111111,radio:1,baton:1,sd:11},20,-25,-Math.PI/2,talkGD,6);
 gd.route=[[20,-25],[18,-19.5],[-12,-19.5],[-20,-27.5],[-8,-28.8],[6,-26],[20,-25]];gd.ri=0;gd.mode='patrol';gd.g.scale.setScalar(1.06);
 coreNPC('lf','📦 분실물 직원','#c8f0a0',{skin:0xf1c9a5,hair:0x4a3020,hs:'long',top:0xc9b38a,topStyle:'cardigan',bot:0x4a5568,glasses:1,shoe:0x5a4030,sd:13},-23.5,-27.4,Math.PI/2,talkLF,6)}

/* --- 핵심 NPC 행동 --- */
function guardSees(x,z,y,range){const g=NP.gd;if(!g||g.mode==='sleep'||!g.here)return false;if(Math.abs(y-g.y)>2.2)return false;const dx=x-g.x,dz=z-g.z,d=Math.hypot(dx,dz);if(d>(range||8))return false;if(d<2.2)return true;let a=Math.atan2(dx,dz)-g.ry;while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return Math.abs(a)<.62}
function stOnDuty(){const h=hourNow();return h>=6&&h<23&&h!==12}
function pzNpc(n,dt,h){n.sleep=false;n.poseP=null;const id=n.id;
 if(id==='kim'){n.sleep=h<6;n.poseP=Object.assign({},FLOORSIT,n.sleep?{hx:.55,crx:.25}:{hx:Math.sin(n.ph*.5)*.06})}
 else if(id==='gm'){n.here=h>=8&&h<18;n.poseP=Object.assign({},SIT,{hx:.1+Math.sin(n.ph*.7)*.05,sR:-.6+Math.sin(n.ph*3)*.3})}
 else if(id==='pk')n.here=h>=8&&h<22;
 else if(id==='cs'||id==='cf'||id[0]==='w'&&id.length===2){n.here=csWork();const ln=csLunch();if(n.here&&ln){n.poseP=FLOORSIT;if(n.bag)n.bag.visible=false}else if(n.here&&id==='w1'){n.poseP=null;n.bag.visible=n.ri===1;if(!n.talking){const[tx,tz]=n.route[n.ri],dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);if(d<.4){n.wt=(n.wt||0)+dt;if(n.wt>1.2){n.wt=0;n.ri=1-n.ri}}else{n.x+=dx/d*1.1*dt;n.z+=dz/d*1.1*dt;n.ry=lerpAng(n.ry,Math.atan2(dx,dz),Math.min(1,dt*5));n.walk=1}}}else if(n.here&&id==='w2'){n.poseP=Object.assign({},FLOORSIT,{sR:-1.6+Math.abs(Math.sin(n.ph*4))*1.1,eR:-.3});if(Math.sin(n.ph*4)>.95&&Math.hypot(pl.x-n.x,pl.z-n.z)<14&&!(n.tk>0)){n.tk=.3;B.tone('square',300,200,.04,.03)}if(n.tk>0)n.tk-=dt}else n.poseP=null}
 else if(id==='pc1'||id==='pc2'){n.here=picOn();n.poseP=Object.assign({},FLOORSIT,{hx:Math.sin(n.ph*(id==='pc2'?1.3:.6))*.08,sR:-.5+Math.sin(n.ph*(id==='pc2'?3:1.5))*.25});n.y=.1}
 else if(id==='dw'){n.here=((h>=6&&h<9)||(h>=17&&h<21))&&!isRain();if(n.here&&!n.talking){const[tx,tz]=n.route[n.ri],dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);if(d<.4)n.ri=(n.ri+1)%n.route.length;else{n.x+=dx/d*1.3*dt;n.z+=dz/d*1.3*dt;n.ry=lerpAng(n.ry,Math.atan2(dx,dz),Math.min(1,dt*5));n.walk=1}}}
 else if(id==='rc'||id==='of'||id==='of2')n.here=h>=7&&h<22;
 else if(id[0]==='h'&&id[1]==='r'&&id.length===3)hrNpc(n,dt,h);
 else if(id[0]==='h'&&id[1]==='x')hxNpc(n,dt,h);
 else if(id[0]==='c'&&id[1]==='w'){n.here=S.q.rush?(h!==12&&h!==0):(h>=7&&h<20&&h!==12);n.poseP=id==='cw2'?{sL:-1.1,eL:-1.3,sR:-.9,eR:-1.5,hx:.3+Math.sin(n.ph*.6)*.05}:{sR:-.15,sL:-.15,eL:-.2,eR:-.2,hx:Math.sin(n.ph*.4)*.08}}
 else if(id[0]==='c'&&id[1]==='b'){n.here=S.q.rush||(h>=7&&h<20);if(h===12||(S.q.rush&&h===0))n.poseP=Object.assign({},FLOORSIT,{hx:Math.sin(n.ph*.5)*.06});else{const sw=Math.sin(n.ph*4.2);n.poseP=id==='cb1'?{sR:-2.2+1.4*Math.max(0,sw),eR:-.4,sL:-.9,eL:-.6,crx:.25+.1*Math.max(0,sw),kL:.2,kR:.2}:id==='cb2'?{ab:1,py:-.34,hL:-1.05,hR:-.85,kL:1.75,kR:1.45,aL:-.55,aR:-.45,crx:.62,sL:-1.05,sR:-1.15+.2*sw,eL:-.35,eR:-.3,hx:.25}:{sL:-1.05,sR:-1.05,eL:-.55,eR:-.55,crx:.05+.03*sw}}}
 else if(id[0]==='c'&&id[1]==='k'){const R_=!!S.q.rush;n.here=id==='ck4'?(h>=14&&h<16):id==='ck3'?(R_?(h>=7&&h<23):(h>=7&&h<20)):(R_||(h>=7&&h<20));if(id==='ck3'&&h>=12&&h<13)n.here=false;if(id==='ck2'){n.poseP=(h===12||(R_&&h===0))?FLOORSIT:null}}
 else if(id==='sj')n.here=h>=9&&h<22;
 else if(id[0]==='o'&&id[1]==='w')n.here=h>=8&&h<20&&!(dayIdx()%7===6&&+id[2]>4);
 else if(id==='jy')n.here=h>=10||h<2;
 else if(id==='po'){n.here=!n.duel&&!(n.koT&&S.t<n.koT)&&((h>=8&&h<22)||!!poChase||wanted()>=1);if(n.here&&!poChase&&!n.talking){const[tx,tz]=n.route[n.ri],dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);if(d<.4)n.ri=(n.ri+1)%n.route.length;else{n.x+=dx/d*1.7*dt;n.z+=dz/d*1.7*dt;n.ry=lerpAng(n.ry,Math.atan2(dx,dz),Math.min(1,dt*6));n.walk=1}}if(poChase)n.walk=1}
 else if(id[0]==='b'&&id.length===2&&id!=='bm'){n.here=!bulliesGone()&&(h>=18||h<5||!!(S.pz.bk&&S.pz.bk.fight)||S.pz.bs&&S.pz.bs.boss==='on');n.sleep=h>=2&&h<5;if(n.sleep)n.poseP=Object.assign({},FLOORSIT,{hx:.55,crx:.25});bullyAI(n,dt)}}
function npcUpd(dt){const h=hourNow();
 for(const n of NPCS){n.ph+=dt;const u=n.g.userData;n.walk=0;
  if(n.id==='st'){n.here=stOnDuty();}
  if(n.id==='mn'){n.here=h>=6&&h<23;shutter.visible=!n.here;
   if(n.here&&!n.talking){n.tt=(n.tt==null?30:n.tt)-dt;if(n.turned){if(n.tt<=0){n.turned=0;n.tt=30+Math.random()*25}}else if(n.tt<=0){n.turned=1;n.tt=7}n.ry=lerpAng(n.ry,n.turned?Math.PI:0,Math.min(1,dt*6))}}
  if(n.id==='lf'){n.here=h>=9&&h<18}
  if(n.id==='gp'){n.sleep=h>=23||h<6;n.zz.visible=n.sleep}
  if(n.id==='gd')gdUpd(n,dt,h);
  if(n.pz)pzNpc(n,dt*1.3,h);if(n.fightOff){if(S.t<n.fightOff)n.here=false;else n.fightOff=0}
  n.g.visible=n.here!==false&&(!n.cull||(n.cull<0?(Math.abs(pl.x-OX)<14&&pl.z<-33.5&&pl.z>-44):Math.hypot(pl.x-n.x,pl.z-n.z)<n.cull));
  if(n.talking){const dx=pl.x-n.x,dz=pl.z-n.z;n.ry=lerpAng(n.ry,Math.atan2(dx,dz),Math.min(1,dt*8))}
  placeY(n);n.g.position.set(n.x,n.y,n.z);n.g.rotation.y=n.ry;
  let P;const k=Math.min(1,(dt||.016)*10);
  if(n.id==='gp')P=Object.assign({},FLOORSIT,n.sleep?{hx:.55,crx:.25}:{hx:Math.sin(n.ph*.6)*.06});
  else if(n.id==='gd'&&n.mode==='sleep')P=Object.assign({},SIT,{hx:.55+Math.sin(n.ph*1.2)*.06,crx:.22,sL:-.2,sR:-.2,eL:-.3,eR:-.3});
  else if(n.poseP)P=Object.assign({},n.poseP);
  else{P=walkPose(n.ph*(n.chase?11:7),n.walk,!!n.chase,n.ph);if(n.chase){P.sR=-1.3;P.eR=-.4}
   if(n.id==='mn'&&n.turned){P.sL=P.sR=-2.3+Math.sin(n.ph*4)*.2;P.eL=P.eR=-.3;P.hx=-.25}
   if(n.talking){P.sR=-.5+Math.sin(n.ph*3)*.15;P.eR=-.9}}
  setPose(u,P,k);
  n.zz.visible=n.pz?!!n.sleep:n.id==='gp'?n.sleep:n.id==='gd'?n.mode==='sleep':false;
  n.tag.visible=Math.hypot(pl.x-n.x,pl.z-n.z)<14}}
function gdUpd(n,dt,h){const sleepT=h>=0&&h<5;
 if(n.mode==='chase'){chaseStep(n,dt);return}
 if(!n.zzB){n.zzB=1;n.g.remove(n.zz);n.zz=iconTag('ZzZ… 쿨쿨');n.zz.position.y=2.1;n.zz.visible=false;n.g.add(n.zz)}if(n.mode==='sleep'){n.zz.position.y=2.0+Math.sin(performance.now()/450)*.12;if(Math.hypot(pl.x-n.x,pl.z-n.z)<9&&(gdUpd.sn=(gdUpd.sn||0)+dt)>2.6){gdUpd.sn=0;B.tone('sawtooth',90,60,.5,.025)}}
 if(sleepT&&n.mode!=='sleep'&&n.mode!=='scold'&&n.mode!=='walkout'){n.mode='sleep';n.x=26.8;n.z=-28.2;n.y=6;n.ry=-Math.PI/2}else if(!sleepT&&n.mode==='sleep')n.mode='patrol';
 if(n.mode==='patrol'&&!n.talking){const[tx,tz]=n.route[n.ri],dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);if(d<.3){n.ri=(n.ri+1)%n.route.length;n.wait=1.2+Math.random()*2}if(n.wait>0)n.wait-=dt;else{n.x+=dx/d*1.888*dt;n.z+=dz/d*1.888*dt;n.ry=lerpAng(n.ry,Math.atan2(dx,dz),Math.min(1,dt*6));n.walk=1}
  if(S.star>0&&guardSees(pl.x,pl.z,pl.y,11))startChase('거기 서!! 수배 중인 놈이 여기 있었군!');}
 if(n.mode==='scold'){n.walk=0;n.ry=lerpAng(n.ry,Math.atan2(pl.x-n.x,pl.z-n.z),Math.min(1,dt*5))}
 if(n.mode==='walkout'){const p=n.path&&n.path[0];if(!p){n.mode='return'}else{const dx=p[0]-n.x,dz=p[1]-n.z,d=Math.hypot(dx,dz);if(d<.15)n.path.shift();else{n.x+=dx/d*1.8*dt;n.z+=dz/d*1.8*dt;n.ry=Math.atan2(dx,dz);n.walk=1}}}
 if(n.mode==='return'){const[tx,tz]=n.route[n.ri],dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);if(d<.5)n.mode='patrol';else{n.x+=dx/d*2.904*dt;n.z+=dz/d*2.904*dt;n.ry=Math.atan2(dx,dz);n.walk=1}}}
let chaseLost=0;
function startChase(msg){const n=NP.gd;if(!n||n.mode==='chase')return;if(n.mode==='sleep'){n.mode='chase';B.tip('💂 강 경비: “흐억?! 뭐, 뭐야!” — 경비원이 깨어났어요!',2400)}else B.tip('💂 강 경비: “'+(msg||'거기 서!')+'”',2600);n.mode='chase';n.chase=1;chaseLost=0;sfx('whistle')}
function chaseStep(n,dt){let tx=pl.x,tz=pl.z;const lvP=pl.y<3?0:pl.y<9?1:2,lvG=n.y<3?0:n.y<9?1:2;
 if(lvP!==lvG){if(lvG===1&&lvP===0){tx=0;tz=n.z>-17.4?-4:-17.6}else if(lvG===0&&lvP===1){tx=0;tz=n.z<-4.4?-18:-4.6}else if(lvG===1&&lvP===2){tx=0;tz=n.z<-40?-44:-40.6}else if(lvG===2){tx=0;tz=n.z>-40?-36:-40.4}}
 const dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);if(d>.05){if(n.boost>0)n.boost-=dt;const sp=6.97*(n.boost>0?1.45:1);n.x+=dx/d*sp*dt;n.z+=dz/d*sp*dt;n.ry=Math.atan2(dx,dz);n.walk=1}
 const pd=Math.hypot(pl.x-n.x,pl.z-n.z);if(pd<1.05&&Math.abs(pl.y-n.y)<1.3){caught('chase');return}
 if(pd>20||inOffice(pl.x,pl.z)&&pd>6){chaseLost+=dt;if(chaseLost>9){n.mode='return';n.chase=0;B.tip('😮‍💨 후… 따돌렸다! — 💂 “헉헉… 놓쳤군. 다음엔 꼭 잡는다!”',3000)}}else chaseLost=0}
function nearNPC(){let best=null,bd=2.3;for(const n of NPCS){if(n.here===false)continue;const d=Math.hypot(n.x-pl.x,n.z-pl.z);if(d<bd&&Math.abs(n.y-pl.y)<1.8){bd=d;best=n}}return best}

/* --- 체포 · 기절 · 잠 --- */
function caught(kind){const n=NP.gd;if(fading)return;n.mode='return';n.chase=0;n.ri=0;
 const stars=Math.max(1,S.star);B.tone('sawtooth',1200,200,.4,.06);fading=1;
 if(kind!=='office'){alarm(.4);try{navigator.vibrate&&navigator.vibrate([60,40,220])}catch(_){}B.tone('sine',300,60,1.5,.05,.3)}
 eyeFx('close',()=>{fading=0;fadeDo(kind==='office'?'💂 “이놈! 여기가 어디라고!” — 뒷덜미를 잡혀 끌려나왔어요…':'⚡ 찌릿!! 기절봉에 맞아 정신을 잃었어요…','',()=>{
  const lost=[];for(const k in S.stl){const c=Math.min(S.stl[k],cnt(k));if(c>0){takeItem(k,c);lost.push(ITEMS[k].ic+ITEMS[k].n)}}S.stl={};
  if(S.hotMoney>0){const m=Math.min(S.money,S.hotMoney);S.money-=m;if(m)lost.push(`💰${m.toLocaleString()}원`);S.hotMoney=0}
  if(kind==='office'&&!lost.length&&!(S.q.offWarn>0)){S.q.offWarn=1;S.star=0;pl.x=10.75;pl.z=-25.2;pl.y=6;pl.vy=0;saveS();setTimeout(()=>B.tip('💂 강 경비: “한 번만 봐준다. 또 들어가면 그땐 경비실행이야!”',3400),300);return}
  const hrs=Math.min(18,6*stars);passTime(hrs*60);S.star=0;S.job=null;clearJobs();S.q.jailN=(S.q.jailN||0)+1;
  pl.x=25.3;pl.z=-27.4;pl.y=6;pl.vy=0;pl.ry=Math.PI/2;pl.pose=null;setGDoor(0);
  n.mode='scold';n.here=1;n.x=27.0;n.z=-26.5;n.y=6;n.ry=Math.atan2(pl.x-n.x,pl.z-n.z);if(n.g)n.g.position.set(n.x,n.y,n.z);saveS();
  jailInfo={hrs,lost,kind};
  setTimeout(()=>scoldJail(),2300)},1400);setTimeout(()=>eyeFx('open'),2100)})}
let jailInfo=null;
function setGDoor(o){if(!gDoor)return;gDoor.userData.open=o;gDoor.userData.sol.off=!!o;sfx(o?'door':'doorC')}
function scoldJail(){const n=NP.gd,G=['💂','강 경비'],J=jailInfo||{hrs:6,lost:[]},c=S.q.jailN||1;
 const why={chase:'도망은 왜 쳐!',pick:'남의 지갑에 손을 대?!',office:'관계자 구역에 들어가?!'}[J.kind]||'사고를 쳐?!';
 const L=[[...G,c>1?`또 너냐?! 벌써 ${c}번째야! `+why:'정신이 드나? 젊은 친구가 '+why],
  [...G,`${J.hrs}시간 동안 여기서 반성했으면 됐다. `+(J.lost.length?'훔친 건 전부 돌려줬다. ('+J.lost.join(' · ')+')':'이번엔 압수할 것도 없군.')],
  [...G,c>2?'다음엔 진짜 경찰에 넘긴다. 이 도시가 어떤 꼴인지 알잖아… 똑바로 살아.':'다시는 나쁜 짓 하지 마라. 배고프면 일을 해. 역무원이나 매점에 물어보면 일거리는 있다.',[['…네, 다시는 안 그럴게요',()=>releaseJail()]]]];
 say(n,L)}
function inGRoom(){return pl.y>5&&pl.y<9&&pl.x>24.3&&pl.x<28.6&&pl.z>-30.3&&pl.z<-24.7}
function releaseJail(){const n=NP.gd;if(!n||gDoor&&gDoor.userData.open)return;if(n.mode!=='scold'&&!inGRoom())return;S.sk.good+=5;setGDoor(1);B.tip('🚪 철컥 — 경비원이 경비실 문을 열어 줬어요',2200);
 setTimeout(()=>B.tip(`🛡️ 풀려났어요 — 남은 날 D-${Math.max(0,100-dayIdx())}`,2600),2300);
 if(n.mode==='scold'){n.mode='walkout';n.path=[[25.2,-27.4],[22.6,-27.4]]}saveS()}
function faint(){if(fading)return;fading=1;eyeFx('close',()=>{fading=0;fadeDo('😵 눈앞이 캄캄해져요… 털썩','',()=>{if(HT.in){htReset();HT.in=false}const hz_=inHarlem();passTime(6*60);S.wt=Math.max(S.wt,30);S.fd=Math.max(S.fd,25);S.sl=Math.max(S.sl,50);S.zeroT=0;
   if(hz_){pl.x=X(33.6);pl.z=-3.6;pl.y=0;pl.vy=0;saveS();setTimeout(()=>{const n=NP.kim;say(n,[['🧔','김씨','…정신이 드냐? 할렘 놈들이 길바닥에 쓰러진 너를 신도로 밖에 내다 버렸더라. 쓰레기 버리듯이.'],['🧔','김씨','지나가다 보고 업고 왔다. 밤새 물 먹이고 옆에서 지켜봤어.'],['🧔','김씨','거기선 쓰러지면 끝이야. 들어가기 전에 배 채우고, 물 마시고, 잠부터 챙겨. …알겠냐?'],['🙂','나','(김씨 아저씨 덕분에 살았다… 할렘에선 몸 관리가 먼저야)']])},500);return}if(S.cleared&&S.zone!=='plaza'&&pl.z<-30.6){enterPlaza(true)}if(S.zone==='plaza'){const sh=S.base&&S.base.shelter;pl.x=sh?X(33.6):X(-35.2);pl.z=sh?-3.6:18;pl.y=0;pl.vy=0;saveS();setTimeout(()=>{const n=sh?NP.kim:NP.yn;if(n)say(n,sh?[['🧔','김씨','쯧… 광장 한복판에 뻗어 있길래 끌고 왔다. 물 마셔. 몸 챙기라고 했지.']]:[['👮','윤 순경','길에 쓰러져 계셨어요! 119 부를 뻔했잖아요. 물이라도 드세요… 잘 곳은 있어요?']])},500);return}pl.x=-29.6;pl.z=-1.6;pl.y=0;pl.vy=0;saveS();
  setTimeout(()=>{const n=NP.gp;if(n)say(n,[['🧔','꼬질 할배','정신이 드나? 승강장에 쓰러져 있길래 끌고 왔지. 물이랑 빵 부스러기 좀 먹였어. 몸 좀 챙기라고, 젊은이.']])},500)},1600);setTimeout(()=>eyeFx('open'),2300)})}
function sleepAt(where){if(S.zone==='plaza'&&where==='bench'){const h=hourNow(),b=bst();if(wanted()>=3){}else if(b.fight){B.tip('😠 불량배와 싸우는 중이에요!',1200);return}const bs=S.pz.bs||{};if(bs.ban!=null&&ND()<bs.ban&&Math.abs(pl.x-OX)<26&&Math.abs(pl.z)<26){B.tip('🚫 쇠사슬 패거리한테 쫓겨났어요 — 이틀 밤은 공원 벤치에서 못 자요',2400);return}if((h>=22||h<5)&&!bAll()&&wanted()<3&&!bulliesGone()&&bs.boss!=='win'){bullyAmbush();return}}if(S.zone==='plaza'?wanted()>=2:S.star>0){B.tip(S.zone==='plaza'?'⭐ 수배 중엔 마음 놓고 잘 수 없어요!':`⭐ 역 수배 중(${S.star})이라 경비 눈치가 보여서 못 자요 — 조용히 지내면 1분쯤마다 하나씩 풀려요`,2600);return}if(S.sl>=97){B.tip('😴 피로가 하나도 없어요 — 조금 더 돌아다니다 와요',1500);return}
 if(where==='box'&&!S.q.gpBox){const n=NP.gp,f=foodForGP();say(n,[['🧔','꼬질 할배',f?`어이어이, 거긴 내 자리야! …응? 그 ${ITEMS[f].n}… 그거 나 주면 생각해 보지.`:'어이어이, 거긴 내 자리야! …빵이라도 하나 구해 오면 생각해 보지.',f?[[`${ITEMS[f].ic} ${ITEMS[f].n} 드리기`,()=>giveGP(n,f)],['할배와 이야기하기',()=>talkGP(n)],['그냥 가기',null]]:[['할배와 이야기하기',()=>talkGP(n)],['알겠어요',null]]]]);return}
 if(pl.pose==='sit')pl.pose=null;lieDown(where);fading=1;setTimeout(()=>fadeDo(where==='box'?'📦 박스 이불을 덮고 잠들었어요… zZ':'🪑 딱딱한 벤치에서 꾸벅꾸벅… zZ','',()=>{passTime(4*60,1);S.sl=Math.min(100,S.sl+70);setTimeout(()=>{if(pl.pose==='lie')standUp()},2600);
  let msg='😴 개운하게 일어났어요! 수면 +70 (4시간이 지났어요)';if(where==='bench'&&S.money>0&&Math.random()<.2){const m=Math.ceil(S.money/2);S.money-=m;msg=`😱 일어나 보니 주머니가 가벼워요… 누가 ${m.toLocaleString()}원을 훔쳐 갔어요! (박스촌이 더 안전해요)`}
  saveS();setTimeout(()=>B.tip(msg,3400),300)},1300),1100)}

/* --- 대화창 (v407: 상·하단 얼굴 대화창) --- */
let dlg=null,dlgM=null,dlgMini=0,dlgQ=[],dlgN=null,dlgLT=0,dlgLastE=null,dlgLastH=null;const FACEC={},FACE_HD={"gp":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACsklEQVR4Xs2YPYgTQRTHn5/4seRWPQ85jAliQA7Ew68iWIiChZBCgp2KxRUWFtqIxWElh5WVhaWo7SF4nYVYSMCIEsGImCbR4wo/7tZwfnAqJ2/25m5mMrvzZnYT84OwHzN57z//92azBKDPWZWWvswmf1GM1f4RpBI7lSAo7tLJUWmttx/XUhG51tZB1ak4dHNtnSU7yJOVRodt1yQxVZth11ShJIEoLqkwFRRKEbna1Y5tfsb1q1Y4CzSBC0hjEdabhMrXoE2dGkvXHEwLZ4FpOWSCXOJPc234/nMBNm9cz2ImObfB2cFe0fcCySU+c+U6M+344Cw7+kM72PFNtRpr5s78LphufmBz8PzJl63s/Pnlq6QikAVGgUm7iZNAr3gB/iyp8vaEJ/OVu5JOnMPZW9TPoeAksF6vQ+7bi9j4omAs8d/9ZchRFClYC8RkuTzA+fE7Uqh7Ny5K1+r4xBjANM7wwh6kQhbINwcMrvRcEAQsj+/72nzqOOvXZo2qjUEWqDIxdqrjnrhbdeMukN4HEf7C+urBNXbttTew43zm13JeUSCHz3s3+545eODsTTZEeRe0chADosjWwOEw9wBAoVCA8IcvZPehTo8WAKDRaABk90FraZgqzkqgDpa4yzj3oMjLyftamQfL5xLLd/otxtKKoJAh35c+ojh1vg1ODupKmz1RisybpBWsHMTmPl0qS0Ki3NHdx+/abBCE/JgR4Y+ch1OTpGrxRdmKQ6wc5EQlius1F3GRDtr8vYFEOam2gwndIjo2CYo7diQvxcoOb++I/XHm8/K9Na/1pRbjmGIgT6vNRVWk0y5WufWoAkeLI9LtZ5W3JsNIOPVgUub8dezjjZj/iPovAm0wllgsXau50ne9wiiwG2wJfrOw4kaLwigQm123A3tF3/dg3wv8B7UN3KicWaZiAAAAAElFTkSuQmCC","kim":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACEElEQVR4Xu2YsUvDQBTGnyIOJZQMpULpkKmIOHQS3KSjOJTOHZz8AzoVcXTo7ODgpNK5dBAHQXETHMShSHHKUIqGDqGUDC6Vd+3B9Zo07y5ticUfhITmvbvv3neXOwrwz4qzpjq+ZMIcquaI9D1Xqc8NamdcWNnKUFN8qdvABkgVShoNiosqTKZud0ki13XLkUkmdVOV0Ba4LBYuECsdpdoLFxgV8iqW6fb7pL6pcUGQBX4NBtDzPEglEqytKM8qxN7i2AskW9w2DADDgKtqkTlkptPs7jpOqGOdTpfFZLMZKNWao/gebQ6vTgVFCtXrqao91Y6VYyiQLRahiEF4HLdYBy2BSKFyObu/H28i5rYymruqkAU2xouDc5CbfewKen9R3mNNlM7HiyUE7UVy8/AMtuOwC58RtJLb6fdeB9J5EOEH1qPiIdi2DaZpKvXnui5YlgV3zXuWN9cDKwdF7uZ3lITJtN4/yOIQLYuxEqro5GgLPMltTujLg+d7icg5VMhzkM/DP2GxSJB1upbKKFUwrIooCld4EKoLBFEWyEXinWo3CkOonxYRLYEc/m1snPlvY3y30BHG8d3qov69IUNtz28gUwKxse39yX02teW/a/S+3SkxIrwdan77BYaySK0Ptczp4yvpNx3Ip5kw3lqfYSFakASKBwPc9JfJXCxeJLEXSLJ42baKxL6CsRf4C0o4xdNBEh46AAAAAElFTkSuQmCC","yn":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACuElEQVR4Xu2YQUhUQRjHx7QVltB1KRCVh6xllJ22Q168SCKUiCcPlSAdxcBDQSooCpWQB0HwLKgdPImgEEUXLwriKYq0lm1REQ3dXWoPlRjfvJ3tzbzZN9+899o8+Lvse/PNfPN//29m3u4ScoY3inSHlwVDJ7pjrKQzSa05S7CTMWHlV+5gh8jZWqYPiBWKehoQ51mYQGprGSUS7aCViktG7vboIEGvEzNxro/RVevN6SyuBDJRImuru7TpVmOVLeaWc24HWhHdkznqFl8EsnKCc8y9/1piGX4JEkGvwXD/D7dVkpJ6iEunPGbgiCkO1eGyaXKc/KI8anxZg/8SpYMAuPg7EPJVR8nPpNI9AL0GS4tSnMCd15P0Pr1vnn1ObCcSpGVwjutyrBqU5dSXGO0g4+NMP72sbn3EecDaGde6XnDxN8/ukxrDsLWr0BYIwOSiIBFrnJVYNUYGepO8G39AHWBEu59z+TamB7h7Mb44+nc8CG5+PIvaJOg1aBUHfI1vkp2DIxIKmNci+eIgTge0QBkN1RWOc6niGFAlBtg36s15vpQi4JDoNnMN2us7zaWB/UaNdhCbEINOLle7OPi9jOrIXEhzemTuAfXhG2Z/wvfHgHaQASJAmFXc4tQCDVtLy9rYg0B/3Q0CuHJQpL2ngxMEQJsfuBIocyLaFrWV2w/Qu5hR6B/u2gJFQDC8ZWRg3xZOaG+SQiNdg17LaEUnl+x8tAmEhDW3JzSNWpf2182z/bbvRBRpW4Mg8Hykk5swGL4sFTA81p1rf3L3KolEIvQ+FouRl0ufcrGRp9PS8ZnDz1z7r9i8zUXHY+bbq/fZBOan0et8toEwJ1ZGP3Dhm70Bx/6Ao8CL98xXVD4H8zkD5IvtxeOkshb/x1LBd7GOOKWDftM0dF1Iya9BGQV3UJczgV75A4ui7wAwCWAZAAAAAElFTkSuQmCC","jy":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACiUlEQVR4Xu2Yv0sjQRTHx/OEQzTkRCQSlSgYMM1hYaOF2AhiZSWY2kaLVKd/g1ocFl5z5aFwlYVYByxsLMRGIYLEH8GgUZcg4eSQyFuddWYys/NmdnMneB9YdnZ28t5334/MJoS8FyLN0SocYT/vxyAGWUEt0WZqyhNZrjgNQewDxgJlou6dCqcjTLFogVQYdS6KUiETC2Cji0oBiBvcuAuaLY79mc8okR90XushDoAHxjQVOsXA8Vxc9zwo+r8XUOsAbQRlJBIpb9p0bApK4PnCF85uPn/oXZuOKaJNFdomgTpp7+ohv+9LSiM2fGppJ6WLM22joCL4L/kvMCjGETzaXHF9nuxsuGd6rTtnl2a9NSb4fg/SBgGgqMOAtQPNRy5I1W/bQ0Wwe/nAPVgebl6/bGn0VED0WGT2VKAEioCggamv7jSc6Zgi3h9b/GEdfKOtjkUWNXaOHRdzub8vcGBynhe8vcZdi/ez3zJWIq1SDJzmc6RwfUfIeModi+juY0GlWLVvxtMjvn5U97H7MIDai1kV51k+lSJQb7FkkpumNQjz3WN8aejerLURZA3QF8zGyz+ugMfOJlSm4q29z+tfVutEsRjXIEQDhKnEQZR+ra5zTuh6m27WRhALK2o6k8Z+TIuVQFkkRieGPGc2kVKhbRIA8+PGBkwtagWCuGRq2Nf/euY1eizp1T3fz+UOd7UijVNcLJ5InMoFytbGYn2+okWkAuuVUhmsL1nKa1Ls/kvVFuNs+T21Kr0UvzSLES7fFmtEGqdYRFdnQUEJrFScoH6sMd5JZGxt/ayZls3ZEIrAeoJqkkikrS4ayuVbzm6oTRKNdhiJdpwro/UUVJPIsHVoypuvwSfAOQL78sSPVQAAAABJRU5ErkJggg==","sj":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACdElEQVR4XmNgGAWjYGABI6nW83EJ/CdVDzL49O0DSXaykGIZyHE8HKTowAYE/pPiSKJ9g81xChJCKC548OIdUa7/8oOB6JBkIspENABzGMxBIBqEkR2Miw0DIA/DMD43EBWC1Ila3ABfiJIVgvQEow6kFAyKEAQVXbjKV5LKQVLAncMr4MpVbCNI0YoCKHLg42vHGH6+fUSW5ehFFS5AlSgWMfTDMB9Z7NiiFjBGDlViAckhCLME5ABeOQO89iA78tq6PmLdhALICkE19ywGITEZFAwSgwFs8jYZ5DmQ5BCEgX9fUOtdJh4hFEciy2+98p7B10IZrBUUA6/u32GIKiPOwWSFIAg8fHKL4en79wwKIhxgNgjc2jkNjNHldQRewz0GchwpgOgQxJbArVUl8dpFSJ4YQJQDQe03CdMIcKvjxWlI+aaoYcHAwMCFxEYFuOT1wmrABTN6Uw0XIMqBIAByJKy0h0UjNgCKQnR5UqMVGRDtQGTw5/YPMJdFlbjmtdAfGQy/ENu4JTmTgEID5DBcjhNTVAE7ZlfpDLijYOphIQlq/6FjXN0AskIQG0B2EAi4dWdgVQdLLjgl0QBZDsSWpgyyXFCMpiTdIQOifQID9O52kuxAdABy8KVVLVhjDFSkkNLFxAZIziT0BljTIKXRiAxIMQtbaGNEMchAGQUNFEsEBBAd9A8fII2EfTvmwNX8uHQAa8By6DnAxZ08UsBsbGbBwJMHNzAcSVYuRgcghyzyCEMRjtuxCqujSQVUcSApYN60MrjyoKgKglrp7sD0B/YEHYUM6O7AmQoHESFIhFOHZjFDS5CU1UWS8YM+BAe9AwGjx9uVVRTilgAAAABJRU5ErkJggg==","sa":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACdklEQVR4XmNgGAWjYGABI6nW83EJ/CdVDzL49O0DSXaykGIZyHExBlKkaMEASy4w/CfFkUT7BpvjVGTEUBxw58krohy/5MIzokOVLAeCHAZzDKlsbADkYFyhSpQDqRG1+AA+BzLh1TkIwKBxIK7SgaRcTCsAKxmw5fBBE4K4AFVDsGd2H9yektQiggEOK6bwFU8UheDkdWvgjkB2HAig88kFZDsQn+NgAObIsqosct1HugNhlv58+wiMCYUUsjwhtdgAWWkQZFGIfwKKeWs2LkDho8tPm1ADloeFZlfbNKJClSwHmthHMJw5uAKvBcgOfnX/DoNXQg1Yj5iiCphPLCDagcjRA7II5EhkgO5gdPltC1rAyklxHAiQnUkuPrjFcPX1ewYDBQ4wGx0QkicWEBWCoJaGhGkEuKH64jQiaqNNJRkM1CRw2oVNXi+sBl5zEAOIas3AAKi+RHYgNgCKQlA6QwawaAWJS5hG4HQgtlYNUSGIDv6dfgFJH6a4Qw8ZiLzhgXAVIRR6gxUGsLUJSXYgOIRMUUPoVPUiFAc9YDgG5pu1xqF4BBaSpDT5SXYgNgByyKulJ1CkxKItsKolFZDlQKxFhZUI1nRHKSApk4AAvbudJDsQHYAcfGkVpBBGB6AihZT0hg2QXVDTC2BNg5RGIzIgxSxsoY0RxSADT126hGKJjIQQnG+9JRrMPuqzlOHNAdQWDC4g4pCAog8Gnrx4h6LFTE8Pw5Fk5WIYAFlMa0C2A2EhSWswNDMJKeBC+AaGl8bWYC3iZ4+CaYeNEBMO+DMwGKwMIMU4DDD8QxAcQmWiEJ+jhZbBSooCDwwGfQgOegcCAPAG+LMfkYEJAAAAAElFTkSuQmCC","ck1":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACs0lEQVR4Xt2YPUgcQRTHJ0HkOLiwhcghx3FcJcFCQjiC1ZEiRQgiKVJICFcFsRALCSGkDCFYWFhISCUhpEgRUoiFhQQLCcchR7A4rjhWERGxWDw4ljSGN8NsZvbe7rwZLon6g2V3Pt6b/72ZN7N7jF1ybrjou5X1LlzsznuB9XhWBlLY0ckhqq/T6fD6crmMthfyRV5vI3SIGgkQlySMirQv5IsXVJFkgSq5XC4qdrtdqj4nbjpZ/UOcIkil93I86pp916KaaVzPCFLXnWvUVK5+BF03ZRPSr2m7Sd2owUl974dprIgwDPlzJpMh21Tu3EsVOdAsthFGxSiw2Wym+6p/SW+vPKFqQTGexXKtPJp5yB0sVEb5fWRU3M9OT40C/ENxdpeKRbZaF/03vm3yu2kNGiMIDuKJIgbRhUnhEilEINbkgnhXiDCJA67+NoMRj5apj5xiF4xTnMTjN+ta09fXNa0cb195dt9FH32KIWpwyWgc+G3mDTN+wXMcrB1sp/Mhv6gYsxiAJNl6q0coPm2QoWq2YtOq9nn+fpuUJCSBUiTc40JVVIFJ9Q9eiaVByWCrLKY6BExJYePLOkk+tn9FwfE8T19KmT8vqD+VbTII87zfjmJLxVqgShAEjDV3GZucwsdLayPiJLBUKjHf98UQIA6EYCjCNRsLnARG4iRJEVTosyFiddTB4v60/hl1DRFSiZcBsLVJEIC8zajIl4entVlSHOSPshXnLFAihX6Yw48x2IwBF2ESdA0O+juE6g/7IX0CwVlh4q42dWtjDV4eH8uiU/odrWWsXcP7t4573GL+WB/naL/R95+NVZIkUQ37P6ywOhcGIvBv4rQPYqy29E/Nqr7rOGMlMHgh1iLK/JJWndp38TZZ8PWaYm9ZzzqdqlZM63tCjp/FK///4tJP8W+K7vTlgt8YngAAAABJRU5ErkJggg=="};
function npcFace(n){const id=n&&(n.id||n.name);if(!id)return null;if(FACE_HD[id])return FACE_HD[id];if(FACEC[id])return FACEC[id];const o=n.look||{};const N=40,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');
 const H=v=>typeof v==='number'?'#'+v.toString(16).padStart(6,'0'):v;const sh=(col,k)=>{const v=parseInt(H(col).slice(1),16);const r=Math.min(255,((v>>16)&255)*k|0),g=Math.min(255,((v>>8)&255)*k|0),b=Math.min(255,(v&255)*k|0);return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)};
 const R=(X,Y,W,Hh,col)=>{x.fillStyle=col;x.fillRect(X,Y,W,Hh)},P=(X,Y,col)=>R(X,Y,1,1,col);
 const seed=(o.sd||String(id).split('').reduce((a,ch)=>a+ch.charCodeAt(0),0))|0,rn=k=>{const v=Math.sin(seed*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
 const SK=H(o.skin||0xf1c9a5),SKD=sh(SK,.84),SKL=sh(SK,1.08),HR=H(o.hair==null?0x2a2a2a:o.hair),HRL=sh(HR,1.35),HRD=sh(HR,.62),TOP=H(o.top||0x888888),TOPD=sh(TOP,.78);
 const hv=parseInt(HR.slice(1),16),hl=(((hv>>16)&255)+((hv>>8)&255)+(hv&255))/3,old=hl>130&&!o.hs,fem=o.hs==='long'||o.hs==='pony'||o.blush,hs=o.hs||'short',st=o.topStyle||'tee';
 // 어깨 · 옷
 R(5,31,30,9,TOP);R(5,31,4,9,TOPD);R(31,31,4,9,TOPD);R(16,28,8,4,SKD);R(16,28,8,1,sh(SK,.72));
 if(st==='tank'){R(12,31,16,9,'#f2f2ee');R(5,31,7,9,SK);R(28,31,7,9,SK);R(15,31,10,2,SKD)}
 else if(st==='tee'){R(16,31,8,2,SKD);R(15,31,10,1,TOPD)}
 else if(st==='shirt'){R(15,31,10,9,'#f4f4f4');R(18,31,4,9,H(o.tie||0x7a1f2b));R(19,31,2,1,sh(H(o.tie||0x7a1f2b),.7));R(13,31,2,9,TOPD);R(25,31,2,9,TOPD);if(TOP==='#f0f0f0'||TOP==='#e8e2d4'){R(5,31,8,9,TOP);R(27,31,8,9,TOP)}}
 else if(st==='uniform'){const C=H(o.collar||0x9cc6ea);R(15,31,10,3,C);R(18,32,4,8,H(o.tie||C));R(13,31,2,9,TOPD);R(25,31,2,9,TOPD);R(27,34,3,1,'#e0c060')}
 else if(st==='guard'){R(15,31,10,2,TOPD);R(5,36,30,1,'#f0e020');R(5,37,30,1,'#c8ccd2');R(9,33,3,2,'#ffd23a');if(o.radio)R(28,32,2,4,'#111')}
 else if(st==='apron'){const A=H(o.apron||0xc8323a);R(5,31,30,9,'#f4f4f4');R(12,33,16,7,A);R(12,31,2,2,A);R(26,31,2,2,A);R(18,35,4,1,'#fff')}
 else if(st==='cardigan'){R(16,31,8,9,'#f4f0e6');R(15,31,1,9,TOPD);R(24,31,1,9,TOPD);P(14,34,'#7a5a30');P(14,37,'#7a5a30')}
 else if(st==='coat'){R(14,31,3,9,TOPD);R(23,31,3,9,TOPD);R(17,31,6,9,sh(TOP,.62));R(17,31,6,2,SKD)}
 else if(st==='hood'){R(10,29,20,4,sh(TOP,.88));R(13,30,14,2,TOPD);R(16,31,8,1,SKD);P(17,34,'#ddd');P(22,34,'#ddd')}
 // 긴 머리 (뒤)
 if(hs==='long'){R(9,11,22,22,HR);R(9,30,4,4,HR);R(27,30,4,4,HR);R(10,20,2,12,HRD);R(28,20,2,12,HRD)}
 if(hs==='pony'){R(28,13,5,4,HR);R(30,16,4,10,HR);R(31,18,2,8,HRD);P(29,14,'#c8323a');P(29,15,'#c8323a')}
 // 귀 · 얼굴
 R(10,17,2,4,SK);P(10,18,SKD);R(28,17,2,4,SKD);P(28,18,SK);
 R(12,10,16,17,SK);R(12,24,1,3,SKD);R(27,24,1,3,SKD);R(13,26,14,1,SKD);R(25,12,2,12,SKD);R(14,12,2,4,SKL);
 // 머리카락
 if(hs!=='bald'){
  if(hs==='messy'){R(11,6,18,7,HR);for(const[a,b]of[[12,4],[15,3],[18,4],[21,3],[24,4],[27,5],[10,6],[29,7]])R(a,b,2,3,HR);for(let k=0;k<6;k++)P(12+k*3,13,HR)}
  else{R(11,7,18,5,HR);R(12,6,16,1,HR);R(13,5,14,1,HR)}
  R(10,9,2,9,HR);R(28,9,2,9,HR);
  if(fem){R(12,12,16,2,HR);R(12,14,4,2,HR);R(13,16,2,1,HR);R(23,14,5,2,HR);R(25,16,3,1,HR)}
  else if(hs!=='messy'){R(12,12,16,1,HR);R(12,13,3,2,HR);R(25,13,3,2,HR);for(let k=0;k<4;k++)P(15+k*3,13,HR)}
  for(let k=0;k<5;k++)P(13+k*3,8,HRL);R(15,7,4,1,HRL)}
 if(o.beanie){const C=H(o.beanie);R(10,4,20,9,C);R(12,3,16,1,C);R(10,11,20,3,sh(C,.75));for(let k=0;k<6;k++)R(11+k*3,11,1,3,sh(C,.6));R(18,1,4,3,sh(C,1.2));R(14,6,1,4,sh(C,1.15))}
 if(o.cap){const C=H(o.cap);R(11,4,18,8,C);R(13,3,14,1,C);R(10,11,22,2,sh(C,.8));R(26,12,8,2,sh(C,.65));if(o.capBand)R(11,10,18,1,H(o.capBand));if(o.capBadge){R(18,6,3,3,'#ffd23a');P(19,7,'#c89a20')}R(14,5,3,1,sh(C,1.25))}
 // 눈썹 · 눈
 const BR=hs==='bald'?SKD:HRD,ey=19+(rn(1)>.7?0:0);
 if(rn(2)>.5){R(14,17,4,1,BR);R(22,17,4,1,BR)}else{R(14,17,3,1,BR);P(17,16,BR);R(23,17,3,1,BR);P(22,16,BR)}
 const EC=rn(3)>.5?'#1a120c':'#2a1a10';
 R(14,ey,4,1,EC);R(22,ey,4,1,EC);R(15,ey+1,2,2,EC);R(23,ey+1,2,2,EC);P(15,ey+1,'#fff');P(23,ey+1,'#fff');P(14,ey+1,'#f4f4f4');P(25,ey+1,'#f4f4f4');
 if(fem){P(13,ey,EC);P(26,ey,EC);P(13,ey-1,EC);P(26,ey-1,EC)}
 if(old){R(14,ey+3,3,1,SKD);R(23,ey+3,3,1,SKD);P(12,ey,SKD);P(27,ey,SKD);R(16,14,8,1,SKD)}
 if(o.glasses){const G='#1c1c22';R(13,ey-1,6,1,G);R(21,ey-1,6,1,G);R(13,ey+3,6,1,G);R(21,ey+3,6,1,G);R(13,ey-1,1,5,G);R(18,ey-1,1,5,G);R(21,ey-1,1,5,G);R(26,ey-1,1,5,G);R(19,ey,2,1,G);P(14,ey,'#cfe4ff');P(22,ey,'#cfe4ff')}
 // 코 · 입
 R(20,21,1,2,SKD);P(19,23,SKD);
 const MC=fem?'#c0505a':sh(SK,.6);if(rn(4)>.55){R(18,24,4,1,MC);P(17,23,MC);P(22,23,MC)}else{R(18,24,4,1,MC)}
 if(o.blush||fem){R(13,22,2,1,'#f0a0a0');R(25,22,2,1,'#f0a0a0')}
 if(o.beard){const C=H(o.beard);R(12,22,16,5,C);R(13,27,14,1,C);R(15,28,10,1,C);R(17,24,6,1,sh(C,.55));R(16,22,8,1,C);R(14,20,1,2,C);R(25,20,1,2,C);for(let k=0;k<5;k++)P(13+k*3,25,sh(C,1.2))}
 // 외곽선
 const im=x.getImageData(0,0,N,N),d=im.data,out=new Uint8ClampedArray(d);for(let yy=0;yy<N;yy++)for(let xx=0;xx<N;xx++){const i=(yy*N+xx)*4;if(d[i+3])continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X2=xx+dx,Y2=yy+dy;if(X2<0||Y2<0||X2>=N||Y2>=N)continue;if(d[(Y2*N+X2)*4+3]){out[i]=14;out[i+1]=10;out[i+2]=16;out[i+3]=255;break}}}
 im.data.set(out);x.putImageData(im,0,0);return FACEC[id]=c.toDataURL()}
function dlgUI(){if(dlg)return;const st=document.createElement('style');st.textContent=`#p4dlg{position:fixed;inset:0;z-index:57;font-family:sans-serif;touch-action:none}#p4dlg[hidden]{display:none}
#p4dlg .vt,#p4dlg .vb{position:absolute;left:0;right:0;box-sizing:border-box;padding:max(8px,1.4vh) max(16px,3vw);background:#0a0c14fa;display:flex;align-items:center;gap:14px;min-height:min(22vh,136px)}
#p4dlg .vt{top:0;padding-top:max(8px,env(safe-area-inset-top));border-bottom:4px solid var(--vc,#ffd27a)}#p4dlg .vb{bottom:0;padding-bottom:max(8px,env(safe-area-inset-bottom));border-top:4px solid #3fb0ff}
#p4dlg .vt[hidden],#p4dlg .vb[hidden]{display:none}#p4dlg.on .vt{animation:vnT .28s ease-out}#p4dlg.on .vb{animation:vnB .28s ease-out}
#p4dlg .vin{flex:1;min-width:0;display:flex;align-items:center;gap:max(12px,2vw);transition:opacity .2s}#p4dlg .dim .vin{opacity:.45}#p4dlg .pop .vx p{animation:vnP .22s ease-out}
#p4dlg .vp{width:min(16vh,100px);height:min(16vh,100px);flex:none;border:4px solid var(--vc,#ffd27a);background:#262b42;box-sizing:border-box;overflow:hidden;display:grid;place-items:center;font-size:min(9vh,56px);line-height:1}#p4dlg .vb .vp{border-color:#3fb0ff}#p4dlg .vp img{width:100%;height:100%;image-rendering:pixelated;display:block}
#p4dlg .vx{flex:1;min-width:0}#p4dlg .vx b{display:block;font:900 15px sans-serif;color:var(--vc,#ffd27a);margin-bottom:4px}#p4dlg .vb .vx b{color:#3fb0ff}
#p4dlg .vx p{margin:0;font:700 16px/1.45 sans-serif;word-break:keep-all;overflow-wrap:break-word;color:#fff;text-shadow:0 2px 0 #000;white-space:pre-line}#p4dlg .vx p:empty{display:none}
#p4dlg .vtap{font:700 13px sans-serif;color:#ffd23a;align-self:flex-end;font-style:normal;animation:vnK 1s steps(2) infinite;white-space:nowrap}#p4dlg .vtap[hidden]{display:none}
#p4dlg .ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#p4dlg .ch:empty{display:none}#p4dlg .ch button{font:800 15px sans-serif;color:#fff;background:#2f6fd6;border:2px solid #9fd0ff;border-radius:10px;padding:7px 12px;cursor:pointer}#p4dlg .ch button:active{transform:scale(.96)}#p4dlg .ch button.off{opacity:.45}
@keyframes vnT{from{transform:translateY(-105%)}}@keyframes vnB{from{transform:translateY(105%)}}@keyframes vnP{from{opacity:0;transform:translateX(-8px)}}@keyframes vnK{50%{opacity:.2}}
@media (prefers-reduced-motion:reduce){#p4dlg.on .vt,#p4dlg.on .vb,#p4dlg .vtap,#p4dlg .pop .vx p{animation:none}}`;document.head.appendChild(st);
 dlg=document.createElement('div');dlg.id='p4dlg';dlg.className='p4ui';dlg.hidden=true;
 dlg.innerHTML=`<div class="vt"><div class="vin"><div class="vp"></div><div class="vx"><b></b><p></p></div></div><i class="vtap">터치 ▶</i></div><div class="vb"><div class="vin"><div class="vp"></div><div class="vx"><b>나</b><p></p><div class="ch"></div></div></div><i class="vtap">터치 ▶</i></div>`;
 dlgM=document.createElement('div');dlgM.id='p4dm';dlgM.className='p4ui';dlgM.hidden=true;document.body.appendChild(dlgM);
 dlg.onpointerdown=dlg.onclick=e=>{if(e.target.closest('button'))return;e.preventDefault();e.stopPropagation();if(dlg.querySelector('.ch button'))return;if(performance.now()-dlgLT<300)return;dlgNext()};document.body.appendChild(dlg)}
function dlgTx(t){t=String(t==null?'':t).trim();const m=t.match(/^\(([^()]*)\)$/);if(m)return m[1];return t.replace(/(^|\s)\(([^()]*)\)/g,(a,p,q)=>/\d|버튼|[XRLB]로|❗/.test(q)?a:p).replace(/[ \t]{2,}/g,' ').trim()}
const VNK={'후크':'hook','프레스':'press','스칼렛':'scarlet','크로우':'crow','서리 대장':'frost','장 실장':'jang'};
function dlgFace(nm,w){const k=VNK[String(nm).replace(/^\S+\s/,'')]||VNK[nm];if(k&&VN_FACE[k])return VN_FACE[k];return w&&w.look?npcFace(w):null}
function dlgWho(nm,ic){if(dlgN){const b=dlgN.name.replace(/^\S+\s/,'');if(nm===b||nm===dlgN.name||b.endsWith(nm)||nm.endsWith(b))return dlgN}for(const n of NPCS){const b=n.name.replace(/^\S+\s/,'');if(nm&&(nm===b||nm===n.name))return n}return null}
function say(n,lines){dlgUI();if(dlgN&&dlgN!==n)dlgN.talking=0;dlgN=n;if(n)n.talking=1;dlgQ=lines.slice();dlgLastE=null;dlgLastH=null;dlgMini=lines.length<2&&!lines.some(l=>l[1]==='나');dlg.style.setProperty('--vc',(n&&n.col)||'#ffd27a');
 const was=dlg.hidden;dlgNext();if(!dlgMini&&was&&!dlg.hidden){dlg.classList.remove('on');void dlg.offsetWidth;dlg.classList.add('on')}}
function dlgEnd(){dlg.hidden=true;dlgM.hidden=true;dlg.classList.remove('on');if(dlgN)dlgN.talking=0;dlgN=null}
// 📄 v444: 대사가 창을 넘치면 어절(단어+조사) 단위로 끊어 다음 장으로 — 3줄 기준 · 가능하면 문장 끝에서
let dlgCur=null;const PG_LINES=3;let pgCv=null;
function pgSplit(tx,W,el){if(!pgCv)pgCv=document.createElement('canvas');const c=pgCv.getContext('2d'),cs=getComputedStyle(el);c.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;const w=t=>c.measureText(t).width,Wm=W*.93;
 const toks=[];for(const part of tx.split('\n')){if(toks.length)toks.push('\n');for(const t of part.split(/\s+/))if(t){if(w(t)>Wm){let cur='';for(const ch of t){if(w(cur+ch)>Wm){toks.push(cur);cur=ch}else cur+=ch}if(cur)toks.push(cur)}else toks.push(t)}}
 const lines=a=>{let n=0,cur='';for(const t of a){if(t==='\n'){n++;cur='';continue}if(!cur){cur=t;continue}if(w(cur+' '+t)>Wm){n++;cur=t}else cur+=' '+t}return n+(cur?1:0)};
 const pages=[];let pg=[];const join=a=>a.join(' ').replace(/ ?\n ?/g,'\n').trim();
 for(let i=0;i<toks.length;i++){const t=toks[i];if(lines(pg.concat(t))<=PG_LINES||!pg.length){pg.push(t);continue}
  let cut=-1;for(let j=pg.length-1;j>=Math.floor(pg.length*.5);j--)if(/[.?!…~」』"”)]$/.test(pg[j])){cut=j;break}
  if(cut>=0&&cut<pg.length-1){pages.push(join(pg.slice(0,cut+1)));pg=pg.slice(cut+1).concat(t)}else{pages.push(join(pg));pg=t==='\n'?[]:[t]}}
 if(pg.length)pages.push(join(pg));return pages.filter(Boolean)}
function dlgNext(){dlgNext0();const L=dlgCur;if(!L||L.pg||dlg.hidden)return;const tx=dlgTx(L[2]);if(!tx||tx.indexOf('<')>=0)return;
 const me=L[1]==='나',el=dlgMini?dlgM.querySelector('p'):dlg.querySelector(me?'.vb p':'.vt p');if(!el||!el.clientWidth)return;
 const pages=pgSplit(tx,el.clientWidth,el);if(pages.length<2)return;
 const P_=pages.map((t,i)=>{const o=[L[0],L[1],t];if(i===pages.length-1&&L[3])o[3]=L[3];o.pg=1;return o});
 dlgQ.unshift(...P_);dlgNext0()}
function dlgNext0(){const L=dlgQ.shift();dlgCur=L;if(!L){dlgEnd();return}dlgLT=performance.now();
 const[ic,nm,tx0,ch]=L,me=nm==='나',tx=dlgTx(tx0);
 if(dlgMini){const w=me?null:dlgWho(nm,ic),f=me?VN_FACE.hero:dlgFace(nm,w);dlg.hidden=false;dlg.style.pointerEvents='none';dlg.querySelector('.vt').hidden=dlg.querySelector('.vb').hidden=true;dlgM.hidden=false;
  dlgM.innerHTML=`<div class="pt">${f?`<img src="${f}" alt="">`:ic}</div><div class="bd"><b>${nm}</b><p>${tx}</p><div class="ch">${ch?ch.map((c,i)=>`<button data-i="${i}">${c[0]}</button>`).join(''):'<button class="nx" data-n="1">'+(dlgQ.length?'다음 ▶':'닫기')+'</button>'}</div></div>`;
  B.tone('sine',600+Math.random()*200,700,.04,.02);
  dlgM.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();if(b.dataset.n){dlgNext();return}const c=ch[+b.dataset.i];dlgQ=[];const fn=c[1];const keep=dlgN;dlgEnd();if(fn)fn(keep)});return}
 dlg.style.pointerEvents='';dlgM.hidden=true;dlg.hidden=false;
 if(me)dlgLastH=tx;else dlgLastE={ic,nm,tx,who:dlgWho(nm,ic)};
 const T=dlg.querySelector('.vt'),Bm=dlg.querySelector('.vb');
 if(dlgLastE){const E=dlgLastE,w=E.who,f=dlgFace(E.nm,w);T.hidden=false;T.style.setProperty('--vc',(w&&w.col)||(dlgN&&dlgN.col)||'#ffd27a');
  T.querySelector('.vp').innerHTML=f?`<img src="${f}" alt="">`:`<span>${E.ic||'💬'}</span>`;T.querySelector('b').textContent=E.nm;T.querySelector('p').innerHTML=E.tx}else T.hidden=true;
 const showB=me||!!ch||dlgLastH!=null;Bm.hidden=!showB;
 if(showB){Bm.querySelector('.vp').innerHTML=`<img src="${VN_FACE.hero}" alt="">`;Bm.querySelector('p').innerHTML=me?tx:(ch?'':(dlgLastH||''))}
 const C=Bm.querySelector('.ch');C.innerHTML=ch?ch.map((c,i)=>`<button data-i="${i}">${c[0]}</button>`).join(''):'';
 T.classList.toggle('dim',me);Bm.classList.toggle('dim',!me&&!ch);
 const act=me||ch?Bm:T;act.classList.remove('pop');void act.offsetWidth;act.classList.add('pop');
 T.querySelector('.vtap').hidden=!!(me||ch);Bm.querySelector('.vtap').hidden=!(me&&!ch);T.querySelector('.vtap').textContent=Bm.querySelector('.vtap').textContent=dlgQ.length?'터치 ▶':'닫기 ✕';
 B.tone('square',me?520:330+Math.random()*60,me?620:260,.06,.03);
 C.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();const c=ch[+b.dataset.i];dlgQ=[];const f=c[1];const keep=dlgN;dlgEnd();if(f)f(keep)})}
const ME=['🙂','나'];

/* --- 꼬질 할배 --- */
function foodForGP(){return has('bread')?'bread':has('lunch')?'lunch':has('crumb')?'crumb':null}
function talkGP(n){const G=['🧔','꼬질 할배'];const q=S.q;if(has('jphoto')&&!q.jphoto){q.jphoto=1;takeItem('jphoto',1);S.sk.good=(S.sk.good||0)+30;saveS();say(n,[[...G,'…이, 이건… 정기 녀석 사진 아닌가. 연구소 사람들이랑 찍은 거구먼.'],[...G,'뒷면에… 「꼬질 형님께」. 허허… 이 녀석, 끝까지 형님이라고 불러 주네.'],[...G,'고맙네, 젊은이. 정기가 마지막 날 그러더군. 「형님, 연구소 지하엔 차가운 심장이 뛰고 있어요」 …그게 무슨 뜻인지, 자네라면 알아낼지도 모르지.']]);setTimeout(()=>getPop('🤝','할배의 눈물','평판 ↑ · 김정기의 마지막 말'),400);return}
 if(n.sleep){say(n,[[...G,'드르렁… 쿨… (곤히 자고 있어요)']]);return}
 if(!q.gp0){q.gp0=1;saveS();say(n,[[...G,'어이쿠, 젊은이… 옷은 어디 두고 런닝 바람이야? 허허, 하늘에서 뚝 떨어진 얼굴이구먼.'],[...ME,'여, 여긴 어디예요? 정신을 차려 보니 승강장 바닥이었어요…'],
  [...G,'어나더 시티 중앙역이지. 요즘 전광판마다 그 미치광이 박사 얼굴뿐이야. 100일 뒤에 도시를 날려 버린다나…'],
  [...G,'잘 들어. 여기선 아무도 공짜로 안 줘. 목마르면 대합실 식수대, 졸리면 벤치… 벤치에서 자다간 털리지만.'],
  [...G,'그리고 그 꼴로는 아무것도 못 해. 분실물 센터부터 가 봐. 그 아가씨 마음씨가 좋거든. 아침 9시에 문 열어.'],
  [...G,'밖으로 나가려면 표가 있어야 해. 근데 표는 저 개찰구 밖 발매기에서 팔지. 우린 밖으로 못 나가는데 말이야. 허허, 웃기지?'],
  [...G,'정산하면 3,000원이나 들어. 다른 방법이 있긴 한데… 아이고, 배고파서 말이 안 나오네. 빵 하나만 구해 오면 알려 주지. 흐흐.']]);return}
 if(S.cleared){talkGP2(n);return}
 const f=foodForGP(),ch=[];
 if(has('idcard')&&!q.idGiven)ch.push(['🪪 김정기 씨 신분증 드리기',()=>giveID(n)]);
 if(f)ch.push([`${ITEMS[f].ic} ${ITEMS[f].n} 드리기`,()=>giveGP(n,f)]);
 ch.push(['빵은 어디서 구해요?',()=>say(n,[[...G,'매점 빵은 1,200원. 돈 없으면… 출근길 벤치에 두고 간 빵 봉지나 쓰레기통을 뒤져 봐. 매점 아가씨가 진열대 정리할 땐… 흐흐, 못 들은 걸로 해.']])]);
 ch.push(['돈은 어떻게 벌어요?',()=>say(n,[[...G,'박 역무원한테 청소 일을 달라고 해. 옷을 입었으면 매점 박스 나르기도 있고 — 그건 하루 다섯 번까지 받아 준대. 쥐꼬리만 해도 꾸준히 해.']])]);
 if(q.gpBread)ch.push(['회수함 얘기 다시 해 주세요',()=>say(n,[[...G,'역무원이 버려진 1회용 승차권을 모아서 역무실 「회수함」에 넣어 둬. 오늘 날짜에, 개표 구멍이 안 뚫린, 어른용, 멀쩡한 표를 골라야 해.'],[...G,'들어가는 법? 역무원 신임을 얻으면 심부름으로 들여보내 주기도 하고, 점심 12시엔 자리를 비우고, 밤엔… 소화기함 뒤 열쇠지. 흐흐.']])]);
 if(q.gpKey)ch.push(['열쇠 얘기 다시 해 주세요',()=>say(n,[[...G,'역무원 양반은 퇴근할 때 역무실 열쇠를 소화기함 뒤에 숨겨. 밤 11시 넘어서야 비지. …난 아무 말도 안 했다?']])]);
 ch.push(['안녕히 계세요',null]);
 const R=['저 박사도 처음엔 나무 한 그루 꺾는 것도 아파하던 사람이었는데… 아, 아무것도 아니야.','밤 12시부터 새벽 5시까진 경비 양반이 경비실 앞에서 졸아.','식수대 물은 공짜야. 목마를 땐 아끼지 말고 마셔.','출근 시간엔 사람이 많아서 정신이 없지. 지갑 잃어버리는 사람도 많고…'];
 say(n,[[...G,q.gpBread?R[Math.floor(Math.random()*R.length)]:'빵… 빵 냄새가 그립구먼…',ch]])}
function talkGP2(n){const G=['🧔','꼬질 할배'],q=S.q,ch=[];
 if(!q.gp2){q.gp2=1;saveS();say(n,[[...G,'어이쿠, 이게 누구야! 밖에 나갔다더니… 얼굴이 좀 폈구먼. 바깥 공기는 어떻던가?'],[...ME,'광장공원에 텐트촌도 있고… 다들 하루하루 버티느라 정신없어요.'],
  [...G,'그렇지. 근데 젊은이, 하나 부탁하세.'+(q.idGiven?' 정기가 사라졌을 때 그 사건 맡았던 게 광장 파출소 「윤 순경」이야. 정기 유실물이 아직 파출소에 남아 있을지도 몰라.':' 분실물 센터의 김정기 신분증 얘기, 아직 안 잊었지?')],
  [...G,'정기는 그냥 사라진 게 아니야. 제로 박사 연구소에 뭔가 있다는 걸 알았던 게지. 뭐라도 찾으면 꼭 나한테 가져와 주게.']]);return}
 if(has('memo')&&!q.gpMemo)ch.push(['📓 김정기 씨 수첩 전해 드리기',()=>{takeItem('memo');q.gpMemo=1;S.money+=1500;S.sk.talk+=40;S.sk.good+=30;saveS();
  say(n,[[...G,'……정기 글씨야. (떨리는 손으로 수첩을 넘겨요)'],[...G,'「제어기는 셋으로 나뉘어 있다. 첫 번째는 중앙역 아래, 통제된 길 끝에…」 — 통제된 길… 광장 남서쪽 「지하차도」야! 경찰이 몇 달째 막아 둔 그곳.'],
   [...G,'뒷장도 있구먼. 「통제선 옆 배전함 — 암호는 자정의 화면이 알려 준다」… 「새벽 3시, 차가운 트럭」… 정기 이 친구, 다 알고 있었어.'],
   [...G,'그리고 마지막 장… 「100일이 지나면 도시는 얼어붙는다. 누군가는 멈춰야 한다.」'],
   [...G,'젊은이. 정기가 못다 한 일, 자네가 이어 주겠나? …이건 정기 몫으로 모아 둔 돈이야. 길 떠날 채비에 보태게.'],['💰','1,500원을 받았어요','할배의 당부']]);drawHud()}]);
 const f=foodForGP();if(f)ch.push([`${ITEMS[f].ic} ${ITEMS[f].n} 드리기`,()=>{takeItem(f);S.sk.good+=20;saveS();say(n,[[...G,'허허, 밖에서 고생하면서 내 것까지 챙겼구먼. 고맙네, 우물우물…']])}]);
 ch.push(['김정기 아저씨 얘기 더 해 주세요',()=>say(n,[[...G,'정기는 이 역 역무원이었어. 밤마다 회수함 표를 몰래 우리한테 나눠 주던 착한 놈이지.'],[...G,q.gpMemo?'수첩대로라면 지하차도 끝에 첫 번째 제어기가 있어. 생존 기반부터 단단히 하고 가게. 텐트촌 김씨, 파출소 윤 순경, 그리고 단서를 모으는 「제이」라는 녀석을 찾아.':q.idGiven?'정기 사건 담당이 광장 파출소 윤 순경이야. 정기 유실물이 있는지 한번 물어봐 주게.':'분실물 센터에 정기 신분증이 있어. 그것부터 찾아 주게.']])]);
 ch.push(['바깥에서 살아남는 법',()=>say(n,[[...G,'광장공원 텐트촌 김씨를 찾아가. 물 세 통 길어다 주면 자리를 내줄 거야.'],[...G,'밤에 공원 벤치에서 자다간 불량배한테 털려. 막대기 하나라도 들고 다니게. 그리고 길 한복판에 서 있지 말고… 요즘 운전자들 성질 고약해.']])]);
 ch.push(['안녕히 계세요',null]);
 const R2=['역 밖이 더 춥지? 허허, 이 늙은이는 여기가 집이야.','윤 순경, 겉으론 깐깐해도 속은 따뜻한 사람이야.','전광판에 그 박사 얼굴 또 나왔다며? 쯧쯧…','표 없이 들어오진 않았겠지? 발매기에서 사야 해, 허허.'];
 say(n,[[...G,has('memo')&&!q.gpMemo?'자네 손에 그건… 혹시 정기 거 아닌가?':R2[Math.floor(Math.random()*R2.length)],ch]])}
function giveID(n){const G=['🧔','꼬질 할배'],q=S.q;takeItem('idcard');q.idGiven=1;q.gpKey=1;S.money+=1000;S.sk.good+=40;S.sk.talk+=30;saveS();
 say(n,[[...G,'……정기야. (신분증 사진을 한참 들여다봐요)'],[...G,'정기는 「제로 박사 연구소 점검 간다」 하고 나가서 영영 안 돌아왔어. …고맙네. 정기가 맡겨 둔 비상금이야. 자네가 쓰게.'],
  ['💰','1,000원을 받았어요','할배의 비상금'],
  [...G,'약속한 비밀이네. 역무실 열쇠는 밤 11시 넘으면 「소화기함 뒤」에 있어. 경비가 곯아떨어지는 새벽 0~5시가 기회야.'],
  [...G,'정기도 그 열쇠로 밤마다 역무실 회수함 표를 몰래 우리한테 나눠 주곤 했지… 들키지만 마.']]);drawHud()}
function giveGP(n,f){const G=['🧔','꼬질 할배'];takeItem(f);const q=S.q;S.sk.good+=20;S.sk.talk+=20;
 if(f==='crumb'&&!q.gpCrumb){q.gpCrumb=1;saveS();say(n,[[...G,'이게 뭐야, 먹던 거잖아! …흠, 그래도 고맙구먼. 우물우물.'],[...G,'옛다, 반쪽짜리 정보. 사람들이 안 쓴 1회용 승차권을 막 버리고 가거든. 그게 어디로 모이냐면… 가물가물하네. 제대로 된 빵이면 마저 알려 주지.']]);return}
 q.gpBread=1;q.gpBox=1;q.note=1;const gotNote=!has('note')&&!has('idcard')&&!q.idGot&&!q.idGiven;saveS();
 say(n,[[...G,f==='lunch'?'오오, 도시락?! 이게 얼마 만이야… (허겁지겁)':'오오… 빵이다! 고맙네, 젊은이. (우걱우걱)'],
  [...G,'약속대로 알려 주지. 사람들이 버린 1회용 승차권을 역무원이 역무실 「회수 승차권함」에 모아 둬. 그중엔 아직 안 쓴 표도 섞여 있다고!'],
  [...G,'오늘 날짜에, 개표 구멍이 안 뚫린, 어른용, 멀쩡한 표 — 이 넷을 다 갖춘 표를 골라야 해. 헷갈리면 끝장이야.'],
  [...G,'역무실? 청소를 성실히 해서 역무원 신임을 얻으면 심부름으로 들여보내 줘. 점심 12시엔 자리를 비우기도 하고… 경비한테 걸리면 끝장이야.'],
  [...G,'부탁 하나 하세. 분실물 센터에 몇 달째 주인 없는 신분증이 있어. 김정기… 이 역 역무원이던 내 옛 동료야. 어느 날 갑자기 사라졌지.'],[...G,(gotNote?'이 쪽지를 보여 주면 내줄 거야. 찾아다 주면… 나만 아는 비밀 하나 알려 주지.':'신분증 얘기는 이미 들었구먼. 찾으면 꼭 가져와.')],
  [...G,'아, 그리고 이제 박스촌에서 자도 돼. 내 옆이면 아무도 못 털어 가.']]);
 if(gotNote)setTimeout(()=>addItem('note',1),400)}

/* --- 박 역무원 --- */
function talkST(n){const G=['👮','박 역무원'];
 if(S.star>0){say(n,[[...G,'…당신, 아까 그 사람이죠?! 경비! 경비 아저씨!!']]);startChase('역무원 신고다! 거기 서!');return}
 const J=S.job,d=dayIdx(),ch=[];
 if(J&&J.k==='clean'){if(J.done>=6&&J.hold===0){finishClean(n);return}say(n,[[...G,`청소 중이시죠? 쓰레기 ${J.done}/6개 · 손에 든 건 쓰레기통에 버려 주세요. ${Math.max(0,Math.ceil((J.until-S.t)/60))}시간 안에 부탁해요.`]]);return}
 if(S.q.errand===d&&S.q.mop===d){S.q.errand=null;saveS();say(n,[[...G,'대걸레 고마워요! 그럼 오늘 청소 부탁해요.']]);setTimeout(()=>startClean(n),300);return}
 if(S.q.errand===d){say(n,[[...G,'대걸레는 역무실 안쪽 사물함 옆에 있어요. 문 열어 뒀으니 가져와 줘요.']]);return}
 if(S.q.cleanDay!==d&&!J)ch.push(['🧹 청소 아르바이트 할게요',()=>{if((S.q.cleaned||0)>=1){S.q.errand=d;saveS();say(n,[[...G,'오늘도 해 주시게요? 고마워요! 아, 대걸레가 역무실에 있는데 좀 가져다줄래요? 문은 열어 둘게요. (신임을 얻었어요!)']])}else startClean(n)}]);
 if(!has('ticket')&&!has('pass'))ch.push([`💳 정산하고 나가기 (3,000원 · 지금 ${S.money.toLocaleString()}원)`,()=>settle(n)]);
 ch.push(['승차권은 어디서 사요?',()=>say(n,[[...G,'발매기는 개찰구 밖에 있어요. 표 없이 들어오셨으면 여기서 정산하셔야 해요. 운임 1,400원에 부가운임 1,600원, 합해서 3,000원이에요.']])]);ch.push(['알겠어요',null]);
 say(n,[[...G,has('ticket')||has('pass')?'승차권 있으시네요. 개찰구에 대고 지나가세요.':'표 없이 타셨어요? 개찰구는 못 지나가요. 정산하셔야 해요.'],[...G,naked()?'그리고 손님… 옷 좀 입고 다니세요. 민원 들어와요.':S.q.cleanDay===d?'오늘 청소는 끝났어요. 고마웠어요. 내일 또 부탁해요.':'무슨 일이세요?',ch]])}
const inGateOK=p=>!Array.isArray(p)||p[1]<3||p[2]>-28.8;
let trashMesh=[];const TSPOT=[[-20,0,-2],[-10,0,1],[0,0,2.4],[10,0,-1.6],[22,0,1.5],[-28,0,1],[-12,6,-19],[6,6,-20.4],[15,6,-26],[-6,6,-27],[18,6,-19.5],[-13,6,-26.5],[0,6,-24],[-4,6,-22],[12,6,-23]];
function startClean(n){const G=['👮','박 역무원'];if(!has('tongs'))setTimeout(()=>{addItem('tongs',1,true);getPop('🥢','쓰레기 집게','역무원이 빌려줬어요');B.tip('🥢 쓰레기 집게! 가방 🔧도구에서 L·R 손에 들고, L·R 버튼으로 멀리서 집어요',3600)},900);S.job={k:'clean',done:0,hold:0,until:S.t+240,spots:[]};const amb=(S.litter||[]).filter(inGateOK).slice(0,10);S.litter=[];const pool=TSPOT.map((p,i)=>i).sort(()=>Math.random()-.5).slice(0,Math.max(0,7-amb.length));S.job.spots=[...amb,...pool];spawnTrash();saveS();
 say(n,[[...G,'오, 해 주시게요? 고마워요! 역 바닥에 반짝이는 쓰레기 6개를 주워서 쓰레기통에 버려 주세요.'],[...G,'4시간 안에 끝내면 800원 드릴게요. 적다고요? 역 예산이 빠듯해서요… 손에 들 수 있는 만큼만 들 수 있으니까, 중간중간 쓰레기통에 비우세요!']])}
function addTrashMesh(i){const ar=Array.isArray(i),[x,y,z]=ar?i:TSPOT[i];const col=[0xd0d0d0,0xf2f2f2,0xc8323a,0x2d6fb7,0x2fa84f][ar?Math.abs(Math.round(x*7+z*3))%5:i%4];const m=partMesh([[.22,.3,.22,col,0,.15,0],[.26,.04,.26,0xffffff,0,.32,0]]);m.position.set(x,y,z);m.userData.i=i;root.add(m);trashMesh.push(m);return m}
function spawnTrash(){clearTrashMesh();const L=S.job&&S.job.k==='clean'?S.job.spots:(S.litter||[]);for(const i of L)addTrashMesh(i)}
let litT=25,dirtV=-1,dirtMesh=null,sparks=[];
function litterDrop(){const J=S.job&&S.job.k==='clean'?S.job:null;
 const cands=EXT.filter(e=>(e.mode==='in'||e.mode==='out'||e.mode==='wander')&&(Math.abs(e.y-6)<.05&&e.z<-17.8&&e.z>-28.6&&Math.abs(e.x)<23&&!(e.x>7.8&&e.x<13.8&&e.z<-26.8)||Math.abs(e.y)<.05&&e.z>-4.5&&e.z<3&&Math.abs(e.x)<33));
 let e=cands[Math.floor(Math.random()*cands.length)],pos;
 if(e)pos=[+(e.x+(Math.random()-.5)*.4).toFixed(2),Math.abs(e.y-6)<.1?6:0,+(e.z+(Math.random()-.5)*.4).toFixed(2)];else if(J){const f=TSPOT[Math.floor(Math.random()*TSPOT.length)];pos=[f[0]+(Math.random()-.5),f[1],f[2]+(Math.random()-.5)]}else return;
 if(J)J.spots.push(pos);else{S.litter=S.litter||[];S.litter.push(pos)}const m=addTrashMesh(pos);if(m){m.userData.fall=1;m.position.y+=1.1}
 if(e&&Math.hypot(pl.x-e.x,pl.z-e.z)<12&&Math.abs(pl.y-e.y)<3){B.tip(J?'🚯 지나가던 행인이 쓰레기를 툭 버리고 갔어요 — 주워서 버려요!':'🚯 지나가던 행인이 쓰레기를 툭 버리고 갔어요…',2000);B.tone('triangle',420,300,.08,.02)}saveS()}
function litterTick(dt){for(const m of trashMesh)if(m.userData.fall>0){m.userData.fall-=dt*2.5;m.position.y-=dt*2.75;if(m.userData.fall<=0){m.userData.fall=0;const p=m.userData.i;if(Array.isArray(p))m.position.y=p[1]}}
 litT-=dt;if(litT<=0){const J=S.job&&S.job.k==='clean'?S.job:null;
  if(J){litT=6+Math.random()*7;if((J.done||0)+J.hold+J.spots.length<6)litterDrop()}
  else{litT=25+Math.random()*35;if(!(S.t<(S.cleanUntil||0))&&(S.litter||[]).length<6&&hourNow()>=6&&hourNow()<23)litterDrop()}}
 if(!dirtMesh)return;const tgt=S.t<(S.cleanUntil||0)?0:Math.min(.75,((S.t-(S.cleanAt!=null?S.cleanAt:-1440))/2160)+(S.litter||[]).length*.04);if(dirtV<0)dirtV=tgt;dirtV+=(tgt-dirtV)*Math.min(1,dt*.8);dirtMesh.material.opacity=dirtV*.55;dirtMesh.visible=dirtV>.02;
 for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.t-=dt;s.m.material.opacity=Math.max(0,Math.min(1,s.t));s.m.position.y+=dt*(s.up||.3);if(s.t<=0){root.remove(s.m);sparks.splice(i,1)}}}
function sparkleFloor(){B.tip('✨ 역 바닥이 반짝반짝 깨끗해졌어요! (한동안 쓰레기가 없어요)',2600);for(let i=0;i<26;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:SPARK,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));const lv=Math.random()<.65;sp.position.set((Math.random()-.5)*(lv?44:60),(lv?6:0)+.15,lv?-18-Math.random()*21:-4+Math.random()*7);sp.scale.set(.35,.35,1);root.add(sp);sparks.push({m:sp,t:1.2+Math.random()*1.6})}}
function buildDepth(){
 // 걸레받이 · 기둥 몰딩
 const BB=lam({color:0x3a3f48});
 for(const[a,b,c,d]of[[-24,-40,24,-39.85],[-24,-17.15,-3.5,-17],[3.5,-17.15,24,-17],[-24,-40,-23.85,-17],[23.85,-40,24,-17]])bx(a,6,b,c,6.18,d,BB,{solid:false});
 for(const[a,b,c,d]of[[-36,-5,-3.6,-4.85],[3.6,-5,36,-4.85]])bx(a,0,b,c,.18,d,BB,{solid:false});
 for(const x of[-10,10]){bx(x-.58,6,-24.58,x+.58,6.3,-23.42,BB,{solid:false});bx(x-.58,10.2,-24.58,x+.58,10.5,-23.42,M.steel,{solid:false})}
 for(const x of[-24,-12,12,24]){bx(x-.53,0,-1.28,x+.53,.3,-.22,BB,{solid:false});bx(x-.53,4.1,-1.28,x+.53,4.4,-.22,M.steel,{solid:false})}
 // 천장 보 · 덕트
 for(let z=-24.25;z>=-37;z-=8.5)bx(-24,10.05,z-.25,24,10.5,z+.25,M.ceil,{solid:false});
 bx(-20,10.1,-39.4,20,10.45,-38.8,M.steel,{solid:false});for(let x=-18;x<=18;x+=6)bx(x-.4,10.0,-39.45,x+.4,10.1,-38.75,M.dark,{solid:false});
 // AO(구석 그림자) + 조명 빛웅덩이 — 각 1개 메시
 const ao=cvTex(8,64,(c)=>{const g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,8,64)});
 const P=[],U=[],I=[];const q=(a,b,c,d)=>{const k=P.length/3;P.push(...a,...b,...c,...d);U.push(0,1,1,1,1,0,0,0);I.push(k,k+1,k+2,k,k+2,k+3)};
 const W=.7,H=.9;
 const floorEdge=(x0,z0,x1,z1,nx,nz,y)=>{q([x0,y,z0],[x1,y,z1],[x1+nx*W,y,z1+nz*W],[x0+nx*W,y,z0+nz*W]);q([x0,y,z0],[x1,y,z1],[x1,y+H,z1],[x0,y+H,z0])};
 const y6=6.015;floorEdge(-24,-39.99,24,-39.99,0,1,y6);floorEdge(24,-17.01,-24,-17.01,0,-1,y6);floorEdge(-23.99,-17,-23.99,-40,1,0,y6);floorEdge(23.99,-40,23.99,-17,-1,0,y6);
 floorEdge(36,-4.99,-36,-4.99,0,1,.015);
 for(const x of[-10,10])for(const[a,b,c,d,nx,nz]of[[x-.5,-24.51,x+.5,-24.51,0,-1],[x+.5,-23.49,x-.5,-23.49,0,1],[x-.51,-23.5,x-.51,-24.5,-1,0],[x+.51,-24.5,x+.51,-23.5,1,0]]){q([a,y6,b],[c,y6,d],[c+nx*.45,y6,d+nz*.45],[a+nx*.45,y6,b+nz*.45])}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
 const aoM=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:ao,transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));aoM.userData.dyn=1;aoM.renderOrder=1;root.add(aoM);
 const pl2=cvTex(64,64,(c)=>{const r=c.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(255,246,220,.32)');r.addColorStop(1,'rgba(255,246,220,0)');c.fillStyle=r;c.fillRect(0,0,64,64)});
 const P2=[],U2=[],I2=[];const pool=(x,y,z,w,d)=>{const k=P2.length/3;P2.push(x-w,y,z-d,x+w,y,z-d,x+w,y,z+d,x-w,y,z+d);U2.push(0,0,1,0,1,1,0,1);I2.push(k,k+2,k+1,k,k+3,k+2)};
 for(let x=-18;x<=18;x+=9)for(let z=-20;z>=-37;z-=8.5)pool(x,6.02,z,3.4,2.2);for(let x=-32;x<=32;x+=8){pool(x,.02,-1.5,3.4,2);pool(x,.02,2.6,3,1.3)}
 const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(P2,3));g2.setAttribute('uv',new THREE.Float32BufferAttribute(U2,2));g2.setIndex(I2);
 const lp=new THREE.Mesh(g2,new THREE.MeshBasicMaterial({map:pl2,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1}));lp.userData.dyn=1;lp.renderOrder=1;root.add(lp)}
function buildDirt(){const t=cvTex(128,128,(c,W,H)=>{for(let i=0;i<14;i++){const g=c.createRadialGradient(64+(Math.random()-.5)*60,64+(Math.random()-.5)*60,2,64,64,40+Math.random()*20);g.addColorStop(0,'rgba(60,50,40,.5)');g.addColorStop(1,'rgba(60,50,40,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}});
 const pos=[],uv=[],idx=[];const add=(x,y,z,w,d)=>{const b=pos.length/3;pos.push(x-w,y,z-d,x+w,y,z-d,x+w,y,z+d,x-w,y,z+d);uv.push(0,0,1,0,1,1,0,1);idx.push(b,b+2,b+1,b,b+3,b+2)};
 const R=()=>Math.random();for(let i=0;i<16;i++)add((R()-.5)*44,6.012,-18.5-R()*20,.8+R()*1.4,.8+R()*1.4);for(let i=0;i<8;i++)add((R()-.5)*60,.012,-3.8+R()*6.6,.8+R()*1.4,.8+R()*1.2);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);
 dirtMesh=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-2}));dirtMesh.userData.dyn=1;dirtMesh.renderOrder=1;root.add(dirtMesh)}
function pickTrash(m){const J=S.job;if(J.hold>=bagCap()){B.tip(`✋ 손이 꽉 찼어요 (${bagCap()}개) — 쓰레기통에 먼저 버려요`,2000);return}const px0=m.position.x,pz0=m.position.z;if(pl.act&&pl.act.k==='reach')pl.act=null;if(!pickupAnim(px0,pz0,()=>{if(!S.job)return;if(trashMesh.indexOf(m)<0){const alt=trashMesh.find(t=>Math.hypot(t.position.x-px0,t.position.z-pz0)<.5);if(!alt)return;m=alt}const J2=S.job;J2.hold++;J2.spots=J2.spots.filter(i=>i!==m.userData.i&&!(Array.isArray(i)&&Array.isArray(m.userData.i)&&i[0]===m.userData.i[0]&&i[2]===m.userData.i[2]));root.remove(m);trashMesh.splice(trashMesh.indexOf(m),1);B.tone('triangle',700,900,.06,.03);B.tip(`🧹 쓰레기를 주웠어요 — 손에 ${J2.hold}/${bagCap()}개`,1200);saveS()}))B.tip('🧹 잠깐만요… 하던 동작이 끝나면 다시 X',1000)}
function clearTrashMesh(){for(const m of trashMesh)root.remove(m);trashMesh=[]}
function clearJobs(){clearTrashMesh();if(boxHeld){boxHeld.parent.remove(boxHeld);boxHeld=null}freight.visible=false;dropped.forEach(m=>root.remove(m));dropped=[]}
function finishClean(n){const G=['👮','박 역무원'];const late=S.t>S.job.until;const pay=late?400:800;S.money+=pay;S.sk.work+=50;S.sk.good+=30;S.q.cleanDay=dayIdx();S.q.cleaned=(S.q.cleaned||0)+1;S.job=null;clearJobs();S.litter=[];S.cleanAt=S.t;S.cleanUntil=S.t+360;sparkleFloor();saveS();
 say(n,[[...G,late?`시간은 좀 넘었지만… 수고하셨어요. 절반인 ${pay.toLocaleString()}원이에요.`:`와, 역이 반짝반짝하네요! 약속한 ${pay.toLocaleString()}원이에요. 수고하셨어요!`]]);B.tone('triangle',523,1046,.4,.05);setTimeout(()=>B.tip(`💰 +${pay.toLocaleString()}원 · 🛠️ 노동 · 🌱 선행 능력이 자랐어요`,2600),300)}

function settle(n){const G=['👮','박 역무원'];if(S.money<3000){say(n,[[...G,`정산 금액은 3,000원이에요. 지금 ${S.money.toLocaleString()}원이시네요… 모자라요.`]]);return}
 S.money-=3000;S.exitBy=S.q.cleaned?'clean':'pay';saveS();laneT[3]=6;B.tone('sine',1320,1320,.08,.04);B.tone('sine',1760,1760,.1,.04,.1);
 say(n,[[...G,'네, 3,000원 정산됐습니다. 오른쪽 끝 개찰구 열어 드릴게요. 다음부턴 꼭 표 사서 타세요!']]);setTimeout(()=>B.tip('💳 정산 완료! 오른쪽 끝 개찰구가 6초 동안 열려요 — 어서 지나가요',2600),300)}
function askBoxST(n){const G=['👮','박 역무원'],d=dayIdx();const cl=S.q.cleaned||0;
 if(!cl){say(n,[[...G,'회수함 표를요? 처음 보는 분한테 그냥 드릴 순 없죠… 규정이 있어서요.'],[...G,'역 청소라도 한번 도와주시면 그때 생각해 볼게요. 성실한 분이면 저도 믿을 수 있으니까요.']]);return}
 S.q.askDay=d;const lv=(S.sk.talk||0),ok=lv>=80||Math.random()<.3+lv/300+cl*.1;saveS();
 if(!ok){say(n,[[...G,'회수함이요? 음… 규정상 그건 곤란해요. 정산하시든가… 내일 다시 얘기해 봐요.']]);return}
 say(n,[[...G,'…흠, 청소도 성실히 해 주셨고. 좋아요. 대신 제대로 된 표 하나만이에요. 오늘 날짜, 개표 안 된 어른용, 멀쩡한 거.'],[...G,'역무실 들어가서 직접 골라 봐요. 잘못 고르면 끝이에요!']]);S.q.legitBox=d;saveS()}
function takeMop(){pickupAnim(9.65,-30.1,()=>{S.q.mop=dayIdx();saveS();B.tip('🧹 대걸레를 챙겼어요 — 박 역무원에게 가져다줘요',2200)})}
function recoveryBox(){const d=dayIdx();if(has('ticket')){B.tip('🎫 이미 표를 하나 갖고 있어요',1600);return}if(S.q.boxTry===d){B.tip('🎫 회수함을 너무 많이 뒤졌어요… 오늘은 더 손대면 들킬 것 같아요',2400);return}
 const legit=S.q.legitBox===d;
 if(S.q.errand===d&&!legit&&S.q.mop!==d){say(null,[['🎫','회수 승차권함','버려진 1회용 승차권이 수북해요. 심부름 중인데… 어떻게 할까요?',[['🤫 몰래 한 장 골라 보기',()=>ticketPuzzle(false)],['🙋 역무원에게 부탁해 보기',()=>{S.q.askBox=1;saveS();B.tip('👮 역무원에게 가서 “회수함 표 하나만…” 하고 물어봐요',2600)}],['그냥 두기',null]]]]);return}
 if(!legit){S.q.askBox=1}ticketPuzzle(legit)}
function ticketPuzzle(legit){const d=dayIdx();const valid={age:'어른',day:'오늘',hole:false,torn:false};
 const AGES=['어른','어린이','청소년'],DAYS=['오늘','어제','3일 전'];const cards=[];
 const rnd2=()=>Math.random();for(let i=0;i<7;i++){let c;do{c={age:AGES[rnd2()*3|0],day:DAYS[rnd2()*3|0],hole:rnd2()<.45,torn:rnd2()<.2}}while(c.age==='어른'&&c.day==='오늘'&&!c.hole&&!c.torn);cards.push(c)}
 cards[0]={age:'어른',day:'오늘',hole:true,torn:false};cards[1]={age:'어른',day:'오늘',hole:false,torn:true};cards[2]={age:'어른',day:'어제',hole:false,torn:false};cards.sort(()=>Math.random()-.5);cards.splice(rnd2()*8|0,0,{...valid,ok:1});let tries=3;let el=$('p4mg');if(!el){el=document.createElement('div');el.id='p4mg';el.className='p4ui';document.body.appendChild(el)}el.hidden=false;
 const draw=(msg)=>{el.innerHTML=`<div class="bx" style="width:min(96vw,640px)"><h3>🎫 회수 승차권함</h3><div style="font:700 13px/1.5 sans-serif;color:#9fe8ff">✅ 오늘 날짜 · 개표 구멍 없음 · 어른용 · 찢어지지 않은 표 — 딱 한 장을 골라요</div><div style="font:800 13px sans-serif;color:#ffd27a;margin:4px 0">남은 기회 ${'❤️'.repeat(tries)}${msg?' · '+msg:''}</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:6px">${cards.map((c,i)=>`<button data-i="${i}" style="position:relative;padding:8px 4px;background:${c.age==='어른'?'#dfe9f7':c.age==='어린이'?'#fde3ea':'#e4f5df'};color:#223;border:2px solid #556;border-radius:8px;font:800 12px/1.4 sans-serif;${c.torn?'clip-path:polygon(0 0,100% 0,100% 70%,85% 78%,92% 100%,0 100%);':''}${c.x?'opacity:.35;':''}">🎫 1회용<br><span style="color:${c.age==='어른'?'#1a4f8a':c.age==='어린이'?'#b03060':'#2a7a3a'}">${c.age}</span><br>📅 ${c.day}${c.hole?'<span style="position:absolute;right:6px;top:6px;width:10px;height:10px;border-radius:50%;background:#20242c;box-shadow:0 0 0 2px #888"></span>':''}${c.torn?'<br><small style="color:#a33">찢어짐</small>':''}</button>`).join('')}</div>
  <div class="st">개표 구멍(●)이 뚫린 표는 이미 개찰구를 지난 표예요</div><div class="dw" style="grid-template-columns:1fr;margin-top:6px"><button data-x="1">닫기</button></div></div>`;
  el.querySelector('[data-x]').onclick=()=>{el.hidden=true};
  el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const c=cards[+b.dataset.i];if(c.x)return;
   if(c.ok){el.hidden=true;if(addItem('ticket',1,true)){if(legit){S.q.legitTicket=1;S.sk.talk+=20}else{S.stl.ticket=(S.stl.ticket||0)+1;S.sk.hand+=40;S.q.legitTicket=0}S.q.boxTry=d;saveS();B.tone('triangle',880,1320,.15,.05);B.tip(legit?'🎫 역무원이 허락한 표를 골라냈어요! 개찰구에 대고 나갈 수 있어요':'🎫 아직 쓸 수 있는 승차권을 찾았어요! (걸리면 압수돼요)',3000)}return}
   c.x=1;tries--;B.tone('square',220,160,.12,.04);const why=c.hole?'이미 개표된 표예요':c.day!=='오늘'?`${c.day} 표라 기한이 지났어요`:c.age!=='어른'?`${c.age}용 표예요`:'찢어진 표는 안 읽혀요';
   if(!legit&&Math.random()<.25&&NP.gd&&NP.gd.mode!=='sleep'&&Math.hypot(NP.gd.x-OFFICE.dx,NP.gd.z-OFFICE.dz)<14){el.hidden=true;S.q.boxTry=d;saveS();B.tip('💥 부스럭! 표 더미가 와르르… 소리가 났어요!',2000);setTimeout(()=>startChase('역무실에서 무슨 소리지?!'),700);return}
   if(tries<=0){el.hidden=true;S.q.boxTry=d;saveS();B.tip(`❌ ${why} — 오늘은 더 이상 못 찾겠어요 (내일 다시)`,2800);return}draw('❌ '+why)})};
 draw()}
/* --- 매점 미나 --- */
function bell(){const n=NP.mn;if(!n.here&&S.job&&S.job.k==='box'&&S.job.carry){deliverBox();return}if(!n.here){if(S.q.boxPay)B.tip('🏪 영업이 끝났어요 — 아침에 미나에게 말 걸면 박스 보수를 받아요',2400);else B.tip('🏪 영업이 끝났어요 — 아침 6시에 다시 열어요',2200);return}
 if(S.q.boxPay){payBox();return}
 if(S.job&&S.job.k==='box'&&S.job.carry){deliverBox();return}
 if(n.turned){n.turned=0;n.tt=30+Math.random()*20}B.tone('sine',1400,1400,.12,.04);talkMN(n)}
const BOXMAX=5,BOXPAY=200,boxCnt=()=>{const b=S.q.boxN;return b&&b.d===dayIdx()?b.n:0},boxInc=()=>{S.q.boxN={d:dayIdx(),n:boxCnt()+1};S.q.boxDay=dayIdx()};
function payBox(){const k=Math.max(1,S.q.boxPay|0);S.q.boxPay=0;S.money+=BOXPAY*k;addItem('bread',k,true);saveS();say(NP.mn,[['🏪','매점 미나',`어머, 셔터 앞에 박스가 ${k}개! 밤새 날라 주신 거예요? 고마워요~ ${(BOXPAY*k).toLocaleString()}원이랑 빵 ${k}개예요!`]])}
function talkMN(n){const G=['🏪','매점 미나'];if(!n.here){bell();return}if(S.q.boxPay){payBox();return}
 if(naked()){say(n,[[...G,'어머머! 손님, 옷부터 입고 오세요! 그런 차림으로는 아무것도 못 팔아요!'],[...G,'…박스 나르기 알바요? 옷 입고 오면 생각해 볼게요. 진짜로요!']]);return}
 const d=dayIdx(),J=S.job,ch=[];
 const buy=(k,p)=>[`${ITEMS[k].ic} ${ITEMS[k].n} ${p.toLocaleString()}원`,()=>{if(S.money<p){say(n,[[...G,`${p.toLocaleString()}원이에요~ 돈이 조금 모자라시네요.`]]);return}if(addItem(k,1,true)){S.money-=p;S.sk.talk+=5;saveS();drawBar();say(n,[[...G,`감사합니다~ ${ITEMS[k].ic} ${ITEMS[k].n} 하나 더! (지금 ${cnt(k)}개 갖고 계세요)`]])}}];
 ch.push(buy('water',800),buy('bread',1200),buy('ramen',1500));
 if(J&&J.k==='box')ch.push(['📦 박스 배달 중',()=>say(n,[[...G,'승강장 끝 화물 엘리베이터 앞 박스요! 들고 계단 올라오실 때 조심하세요~ 달리면 떨어뜨려요!']])]);
 else if(boxCnt()<BOXMAX)ch.push([`📦 박스 나르기 알바 (오늘 ${boxCnt()}/${BOXMAX})`,()=>startBox(n)]);
 ch.push(['그만',null]);
 say(n,[[...G,boxCnt()>=BOXMAX?'오늘 박스는 다 끝났어요, 고마워요! 뭐 드릴까요?':boxCnt()?`박스 ${boxCnt()}개 고마워요! 뭐 드릴까요?`:'어서 오세요! 뭐 드릴까요?',ch]])}
let dropped=[];
function startBox(n){const G=['🏪','매점 미나'];S.job={k:'box',left:1,carry:false,drop:[]};freight.visible=true;freight.children.forEach((b,i)=>b.visible=i<1);saveS();
 say(n,[[...G,boxCnt()?'또 해 주시게요? 고마워요~ 승강장 끝 「화물 엘리베이터」 앞에 박스 하나 더 있어요.':'정말요? 살았다~! 승강장 끝 「화물 엘리베이터」 앞에 납품 박스가 하나 있어요.'],[...G,'들고 와서 이 호출벨 앞에 내려놔 주세요. 박스 들고는 뛰거나 점프하면 안 돼요! 사람이랑 부딪혀도 떨어뜨리고요.'],[...G,`하나 나를 때마다 ${BOXPAY}원이랑… 유통기한 임박한 빵 하나 드릴게요! 하루 ${BOXMAX}번까지요. (오늘 ${boxCnt()}/${BOXMAX})`]])}
function boxPick(){const J=S.job;if(!J||J.k!=='box'){B.tip('📦 납품 박스예요 — 매점 미나가 나를 사람을 찾고 있대요',2200);return}if(J.carry){B.tip('📦 이미 박스를 들고 있어요',1400);return}if(J.left<=0){B.tip('📦 남은 박스가 없어요 — 떨어뜨린 박스를 찾아봐요',1800);return}
 pickupAnim(30,-4.4,()=>{if(J.carry||J.left<=0)return;J.left--;J.carry=true;freight.children.forEach((b,i)=>b.visible=i<J.left);holdBox();pl.run=false;runLbl();B.tone('triangle',200,160,.15,.05);B.tip('📦 영차! 박스를 들었어요 — 계단 위 매점까지 천천히 · X로 아무 데나 내려놓기',2600);saveS()})}
function holdBox(){if(boxHeld)return;boxHeld=new THREE.Mesh(gbox(.7,.55,.6),M.box);boxHeld.position.set(0,.12,.46);av.userData.rig.chest.add(boxHeld)}
function boxMesh(x,y,z,ry){const m=new THREE.Mesh(gbox(.7,.55,.6),M.box);m.position.set(x,y,z);m.rotation.y=ry;root.add(m);dropped.push(m);return m}
function syncDrop(){if(S.job&&S.job.k==='box')S.job.drop=dropped.map(m=>[+m.position.x.toFixed(2),+m.position.y.toFixed(2),+m.position.z.toFixed(2),+m.rotation.y.toFixed(2)])}
function placeBox(){const J=S.job;if(!J||!J.carry||pl.act)return;const fx=pl.x+Math.sin(pl.ry)*.65,fz=pl.z+Math.cos(pl.ry)*.65;if(inSolid(fx,pl.y+.3,fz)){B.tip('📦 여기엔 내려놓을 수 없어요 — 빈 바닥을 찾아요',1600);return}
 pl.act={k:'pick',t:0,dur:.8,touch:.45,fired:0,fn:()=>{if(!J.carry)return;J.carry=false;boxHeld.parent.remove(boxHeld);boxHeld=null;boxMesh(fx,pl.y+.28,fz,pl.ry);syncDrop();B.tone('triangle',160,120,.12,.04);B.tip('📦 박스를 살포시 내려놓았어요 — 나중에 X로 다시 들 수 있어요',2000);saveS()}}}
function dropBox(){const J=S.job;if(!J||!J.carry)return;J.carry=false;boxHeld.parent.remove(boxHeld);boxHeld=null;boxMesh(pl.x+Math.sin(pl.ry)*.6,pl.y+.28,pl.z+Math.cos(pl.ry)*.6,Math.random());syncDrop();saveS();
 B.tone('square',180,90,.2,.06);B.tip('💥 쿵! 박스를 떨어뜨렸어요 — X로 다시 주워요',2200)}
function deliverBox(){const J=S.job;J.carry=false;boxHeld.parent.remove(boxHeld);boxHeld=null;const done=5-J.left;B.tone('triangle',523,784,.2,.05);S.sk.work+=12;
 if(!NP.mn.here){S.job=null;freight.visible=false;S.q.boxPay=(S.q.boxPay|0)+1;boxInc();saveS();B.tip(`📦 셔터 앞에 내려놨어요! (오늘 ${boxCnt()}/${BOXMAX}) — 아침에 미나에게 말 걸면 보수를 받아요`,3000);return}
 S.money+=BOXPAY;boxInc();S.job=null;freight.visible=false;saveS();addItem('bread',1,true);const c=boxCnt();say(NP.mn,[['🏪','매점 미나',`고마워요~ 여기 ${BOXPAY}원이랑 빵이요! `+(c<BOXMAX?`또 나를 박스 있으면 말 걸어 주세요. (오늘 ${c}/${BOXMAX})`:'오늘 박스는 이걸로 끝이에요. 내일 또 부탁해요!')]]);setTimeout(()=>B.tip(`💰 +${BOXPAY}원 · 🍞 빵 +1 · 🛠️ 노동 능력이 자랐어요 (오늘 ${c}/${BOXMAX})`,2600),300)}
function stealShop(){const n=NP.mn;if(!n.turned||!n.here)return;if(guardSees(pl.x,pl.z,pl.y,9)){S.star=Math.max(S.star,1);startChase('거기! 지금 뭘 슬쩍했지?!');return}
 if(Math.random()<.22){n.turned=0;n.tt=35;n.ry=0;say(n,[['🏪','매점 미나','어머! 지금 뭐 하시는 거예요?! 경비 아저씨~!!']]);S.star=Math.max(S.star,1);setTimeout(()=>startChase('매점 도둑이다! 거기 서!'),800);return}
 if(addItem('bread',1,true)){S.stl.bread=(S.stl.bread||0)+1;S.sk.hand+=30;B.tip('🤏 진열대에서 빵을 슬쩍했어요… 심장이 쿵쾅쿵쾅! (걸리면 압수돼요)',2600);n.tt=Math.min(n.tt,1.5);saveS();
  const g=NP.gd;if(g&&g.here&&g.mode!=='sleep'&&g.mode!=='chase'){const d=Math.hypot(g.x-pl.x,g.z-pl.z),ch=Math.min(.85,.55+(d<15?.25:0));
   if(Math.random()<ch)setTimeout(()=>{if(!P4.on||g.mode==='chase')return;S.star=Math.max(S.star,1);busted(null,'‼️ 들켰다!','경비원이 매점 CCTV를 보고 달려와요!');g.boost=4;startChase('CCTV에 다 찍혔어! 빵 내놔!')},1200+Math.random()*800)}}}

/* --- 강 경비 · 분실물 직원 --- */
function talkGD(n){const G=['💂','강 경비'];
 if(n.mode==='sleep'){say(n,[[...G,'으음… 쿨… (경비원이 의자에서 졸고 있어요. 살금살금…)']]);return}
 if(S.star>0&&S.job&&S.job.k==='clean'){S.star=Math.max(0,S.star-1);say(n,[[...G,'너 아까 그 녀석… 흠, 청소하는 거 보니 반성은 하나 보군. 이번 한 번만 봐준다. 열심히 해!']]);saveS();return}
 if(S.star>0){startChase('잘됐군, 제 발로 찾아왔어!');return}
 const kind=(S.q.cleaned||0)>0;
 say(n,[[...G,naked()?'흠… 수상한 차림이군. 거기 런닝 입은 친구, 사고 치지 마쇼.':kind?'오, 청소하던 친구구먼. 성실한 사람은 내가 알아보지.':'흠, 별일 없지?'],[...G,'소매치기 · 무임승차 · 물건 훔치기 · 관계자 구역 출입… 내 눈에 걸리면 바로 경비실행이야.']])}
function talkLF(n){const G=['📦','분실물 직원'];const q=S.q,ch=[];
 if(!q.lf1){ say(n,[[...G,'분실물 센터입니다. 잃어버린 물건 찾으러 오셨어요?'],[...ME,'그게… 저는 가진 게 아예 없어서요.'],[...G,'어머, 그 차림으로…? 주인 없는 낡은 옷이 몇 벌 있긴 한데, 분류 서류가 산더미라 정리가 끝나야 드릴 수 있어요.',[['📋 정리 도와드릴게요!',()=>lostGame()],['다음에 올게요',null]]]]);return}
 if(has('note')&&!q.idGot)ch.push(['📝 할배의 쪽지 보여 주기',()=>{takeItem('note');q.idGot=1;S.sk.talk+=40;saveS();say(n,[[...G,'이 글씨는… 꼬질 할아버지네요! 김정기 씨 신분증을 내주라고요? …할아버지가 보증하시면야.'],[...G,'여기요. 예전에 여기 역무원이셨대요. 몇 달째 아무도 안 찾아가서 마음에 걸렸어요. 할아버지께 꼭 전해 주세요.']]);setTimeout(()=>addItem('idcard',1),300)}]);
 if(has('wallet'))ch.push(['👛 주운 지갑 맡기기',()=>{const c=cnt('wallet');takeItem('wallet',c);S.sk.good+=50*c;S.star=Math.max(0,S.star-1);S.stl.wallet=0;saveS();say(n,[[...G,'어머, 신분증까지 그대로네요! 주인분께 꼭 연락드릴게요. 정말 착하시다~'],[...ME,'(…양심이 조금 편해졌어요)']])}]);
 ch.push(['안녕히 계세요',null]);
 say(n,[[...G,q.idGot?'신분증은 할아버지께 잘 전해 드렸어요? 또 오세요~':'옷은 잘 맞아요? 아, 정리하다 보니 몇 달째 안 찾아간 신분증이 하나 있더라고요. 주인 이름이 김정기 씨던가…',ch]])}

/* --- 분실물 분류 미니게임 --- */
function lostGame(){const IT=[['📚','책'],['✏️','필통'],['🎧','이어폰'],['📱','휴대폰'],['🔑','열쇠'],['☂️','우산'],['🧣','목도리'],['🧤','장갑'],['🧢','모자'],['👓','안경'],['💳','카드'],['🧸','인형']];
 const OWN=[['🎒','학생 가방'],['💼','회사원 서류 가방'],['🧳','여행객 캐리어'],['👵','할머니 장바구니'],['👧','어린이 가방']];
 const SZ=[2,3,4,5,5];let round=0,done=0,miss=0,order=null,box=[],t=0,tm=null,el=$('p4mg');if(!el){el=document.createElement('div');el.id='p4mg';el.className='p4ui';document.body.appendChild(el)}el.hidden=false;
 const newOrder=()=>{const n=SZ[round],o={};const pool=IT.slice().sort(()=>Math.random()-.5);let k=0;for(let i=0;i<n;i++){const it=pool[Math.min(k,pool.length-1)];o[it[0]]=(o[it[0]]||0)+1;if(Math.random()<.65)k++}order={own:OWN[round%OWN.length],need:o};box=[];t=Math.max(10,22-round*2);draw()};
 const left=()=>{const r={};for(const k in order.need)r[k]=order.need[k]-box.filter(b=>b===k).length;return r};
 const draw=(fx)=>{const L=left();el.innerHTML=`<div class="bx" style="width:min(96vw,600px)"><h3>📦 분실물 주인 찾아 주기 <small style="font-size:13px;color:#ffd27a">${round+1}/5번째 손님</small></h3>
  <div style="display:flex;gap:10px;align-items:center;justify-content:center;background:#fff6dc;color:#3a2a10;border-radius:10px;padding:8px;margin:6px 0"><div style="font-size:34px">${order.own[0]}</div><div style="text-align:left;font:800 14px sans-serif">${order.own[1]}의 분실물 목록<br><span style="font-size:20px">${Object.keys(order.need).map(k=>`<span style="opacity:${L[k]<=0?.35:1}">${k}×${order.need[k]}${L[k]<=0?'✔':''}</span>`).join(' ')}</span></div></div>
  <div style="height:8px;border-radius:5px;background:#ffffff22;overflow:hidden"><div style="height:100%;width:${t/Math.max(10,22-round*2)*100}%;background:${t<5?'#ff5050':'#5de38a'}"></div></div>
  <div style="min-height:40px;margin:6px 0;font-size:26px;background:#5a4630;border-radius:8px;padding:4px">📦 ${box.join('')||'<span style="font:700 13px sans-serif;color:#ddd">상자가 비어 있어요</span>'}</div>
  <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px">${IT.map(([e,n])=>`<button data-e="${e}" style="padding:6px 2px;font-size:24px;background:#3a3f4a" title="${n}">${e}<br><small style="font:700 10px sans-serif">${n}</small></button>`).join('')}</div>
  <div class="st">✅ 완료 ${done} · ❌ 실수 ${miss}/3 · 5명 중 3명 이상 돌려주면 성공! ${fx||''}</div></div>`;
  el.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const e=b.dataset.e,L2=left();if(!L2[e]||L2[e]<=0){miss++;B.tone('square',220,160,.12,.04);if(miss>=3){end(false);return}draw('❌ 목록에 없는 물건이에요!');return}box.push(e);B.tone('triangle',660+box.length*60,900,.06,.03);const L3=left();if(Object.values(L3).every(v=>v<=0)){done++;B.tone('triangle',784,1175,.25,.05);next('🎉 '+order.own[1]+' 완성!')}else draw()})};
 const next=(m)=>{round++;if(round>=5){end(done>=3);return}setTimeout(()=>{if(!el.hidden)newOrder()},350);draw(m)};
 tm=setInterval(()=>{if(el.hidden){clearInterval(tm);return}t-=.25;if(t<=0){B.tone('square',300,200,.2,.04);next('⏰ 시간 초과!');return}const bar=el.querySelector('div[style*="height:8px"]>div');if(bar){bar.style.width=(t/Math.max(10,22-round*2)*100)+'%';bar.style.background=t<5?'#ff5050':'#5de38a'}},250);
 const end=(win)=>{clearInterval(tm);el.innerHTML=`<div class="bx"><h3>${win?'🎉 정리 완료!':'😅 아깝다!'}</h3><div class="itm">${win?'🧥':'📦'}</div><div class="nm">${done}/5명에게 돌려줬어요</div><div class="dw" style="grid-template-columns:1fr"><button data-r="1">${win?'옷 받기':'다시 도전'}</button>${win?'':'<button data-r="0">그만두기</button>'}</div></div>`;
  el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{el.hidden=true;if(win)lostWin();else if(b.dataset.r==='1')lostGame()})};
 newOrder()}
function lostWin(){const n=NP.lf,G=['📦','분실물 직원'];S.q.lf1=1;S.wear.top='hood';S.wear.bottom='jeans';S.wear.feet='slip';S.sk.work+=30;S.sk.good+=20;refreshAv();saveS();
 say(n,[[...G,'와, 덕분에 다 끝났어요! 약속대로 이거 드릴게요. 주인 없는 지 1년이 넘은 옷이에요.'],['🧥','낡은 후드티 · 찢어진 청바지 · 슬리퍼를 입었어요!','주머니가 6칸 늘었어요 (2→8칸) · 이제 시민들이 피하지 않고 매점도 이용할 수 있어요'],[...G,'아 참, 정리하다 보니 몇 달째 안 찾아간 신분증이 하나 있던데… 주인 이름이 김정기 씨였나? 아는 분 있으면 알려 주세요.']]);B.tone('triangle',523,1046,.4,.05)}

/* --- 역무실 · 소화기함 · 발권기 · 자판기 · 쓰레기통 --- */
let doorT=0;
function doorUse(){const h=hourNow();if(door.userData.open){setDoor(0);return}
 if((S.q.errand===dayIdx()||S.q.legitBox===dayIdx())&&!(h>=23||h<6)){setDoor(1);B.tone('triangle',300,240,.2,.04);B.tip(S.q.legitBox===dayIdx()?'👮 역무원 허락 — 회수함에서 표를 골라요':'🧹 역무원 심부름 — 역무실에 들어가도 돼요. 대걸레를 챙겨 와요',2400);return}
 const night=h>=23||h<6;if(night&&!has('key')){B.tip('🔒 역무실 문이 잠겨 있어요 (퇴근 시간)',2000);B.tone('square',300,260,.08,.03);return}
 if(!night&&stOnDuty()&&NP.st&&Math.hypot(NP.st.x-pl.x,NP.st.z-pl.z)<7){say(NP.st,[['👮','박 역무원','손님! 거긴 직원만 들어가요!']]);return}
 setDoor(1);B.tone('triangle',300,240,.2,.04);if(night)B.tip('🗝️ 열쇠로 문을 열었어요… 살금살금. CCTV로 경비원 위치를 확인할 수 있어요',2800)}
function setDoor(o){door.userData.open=o;door.userData.sol.off=!!o;doorT=0;sfx(o?'door':'doorC')}
function cctv(){const g=NP.gd;let where=g.mode==='sleep'?'경비실 앞 의자 · 💤 졸고 있음':g.mode==='chase'?'추격 중!!':(g.z>-22?'대합실 계단 쪽':g.x<-5?'대합실 서쪽 (매점 · 분실물 센터)':g.x<12?'개찰구 · 역무실 앞!!':'대합실 동쪽 (경비실 · 화장실)')+' · 순찰 중';
 B.tip(`📺 CCTV — 💂 강 경비: ${where}`,3200);B.tone('sine',900,900,.06,.02)}
function drawer(){B.tip('🗄️ 서랍엔 볼펜이랑 서류뿐이에요',1600)}
function fridgeHas(k){const d=dayIdx();return k==='lunch'?S.q.lunchDay!==d:k==='water'?S.q.fwDay!==d:false}
function fridgeSync(){for(const k of['lunch','water'])if(fItems[k])fItems[k].visible=fridgeHas(k);if(fDoor)fDoor.userData.lamp.visible=!!fDoor.userData.open}
function fridgeLabel(){if(!fDoor||!fDoor.userData.open)return'🧊 냉장고 문 열기';if(fridgeHas('lunch'))return'🍱 도시락 꺼내기';if(fridgeHas('water'))return'💧 생수 꺼내기';return'🧊 냉장고 문 닫기'}
function fridgeUse(){if(!fDoor.userData.open){fDoor.userData.open=1;fridgeSync();nz(.3,900,300,.8,.05);B.tone('sine',220,200,.6,.015,.1);B.tip('🧊 냉장고 문을 열었어요 — 차가운 바람이 훅!',1600);return}
 const k=fridgeHas('lunch')?'lunch':fridgeHas('water')?'water':null;if(!k){fDoor.userData.open=0;fridgeSync();sfx('doorC');return}
 pl.ry=Math.atan2(8.78-pl.x,-29.75-pl.z);pl.act={k:'reach',t:0,dur:.7,touch:.38,fired:0,fn:()=>{if(k==='lunch')locker();else{S.q.fwDay=dayIdx();if(addItem('water',1,true)){S.stl.water=(S.stl.water||0)+1;B.tip('💧 역무원의 생수를 꺼냈어요… (걸리면 압수돼요)',2200)}saveS()}fridgeSync()}}}
function locker(){const d=dayIdx();if(S.q.lunchDay===d){B.tip('🗄️ 사물함이 비어 있어요',1500);return}S.q.lunchDay=d;if(addItem('lunch',1,true)){S.stl.lunch=(S.stl.lunch||0)+1;B.tip('🍱 냉장고에서 역무원의 도시락을 꺼냈어요… 조금 미안해요 (걸리면 압수돼요)',2600)}else S.q.lunchDay=null;fridgeSync();saveS()}
function extBox(){if(has('key')){B.tip('🧯 빨간 소화기가 들어 있어요',1400);return}const h=hourNow(),night=h>=23||h<6;
 if(!S.q.gpKey){B.tip('🧯 빨간 소화기가 들어 있어요',1400);return}if(!night){B.tip('🧯 소화기함 뒤를 더듬어 봤지만 아무것도 없어요… (할배 말로는 밤 11시 넘어서라던데)',2600);return}
 if(guardSees(pl.x,pl.z,pl.y,9)){B.tip('💂 강 경비가 이쪽을 보고 있어요! 나중에 다시…',2000);return}addItem('key',1);B.tip('🗝️ 소화기함 뒤에서 역무실 열쇠를 찾았어요!',2400)}
function buyTicket(){if(has('ticket')||has('pass')){B.tip('🎫 이미 승차권이 있어요 — 개찰구에 대 보세요',1800);return}if(S.money<1400){B.tip(`🎫 승차권은 1,400원이에요 — 지금 가진 돈 ${S.money.toLocaleString()}원`,2600);return}S.money-=1400;S.q.boughtTicket=1;addItem('ticket',1);B.tone('triangle',880,1320,.12,.04);saveS()}
const VEND=[['water',1000],['cola',1300],['cider',1300],['coffee',1500]];
function vend(){const G=['🥤','음료 자판기'];say(null,[[...G,`시원한 음료를 골라 주세요 · 가진 돈 ${S.money.toLocaleString()}원`,[...VEND.map(([k,p])=>[`${ITEMS[k].ic} ${ITEMS[k].n} ${p.toLocaleString()}원`,()=>vendBuy(k,p)]),['그만두기',null]]]])}
function vendBuy(k,p){if(S.money<p){B.tip(`🥤 ${ITEMS[k].n} ${p.toLocaleString()}원 — 돈이 모자라요 (가진 돈 ${S.money.toLocaleString()}원)`,2000);return}if(addItem(k,1,true)){S.money-=p;sfx('thud');setTimeout(()=>sfx('thud'),380);B.tip(`${ITEMS[k].ic} 덜컹! ${ITEMS[k].n}이(가) 나왔어요 (보유 ${cnt(k)}개)`,1800);drawBar();saveS()}}
function vendingArt(){
 const can=(c,x,y,col,txt,tc,bottle)=>{if(bottle){c.fillStyle='rgba(200,230,255,.85)';c.fillRect(x+16,y+10,30,72);c.fillRect(x+22,y,18,12);c.fillStyle='#2d6fb7';c.fillRect(x+21,y-6,20,8);c.fillStyle='#fff';c.fillRect(x+16,y+38,30,18);c.fillStyle='#2d6fb7';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText(txt,x+31,y+51);return}
  c.fillStyle=col;c.fillRect(x+12,y+12,38,70);c.fillStyle='#c9cdd2';c.fillRect(x+14,y+6,34,8);c.fillRect(x+14,y+80,34,5);c.fillStyle='rgba(255,255,255,.28)';c.fillRect(x+16,y+14,6,66);
  c.save();c.translate(x+31,y+48);c.rotate(-Math.PI/2);c.fillStyle=tc;c.font='bold 15px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,0);c.restore()};
 const P={cola:['#c81e1e','콜라','#fff'],zero:['#151515','제로콜라','#ff3a3a'],cider:['#1f9d4a','사이다','#fff'],water:[0,'생수',0,1],ion:['#2d6fb7','이온','#fff'],coffee:['#6b4126','커피','#ffe2b0'],orange:['#f08a1c','오렌지','#fff'],grape:['#6a2c8a','포도','#fff']};
 const ROWS=[['cola','cola','cider','cider','water'],['zero','water','ion','ion','coffee'],['orange','grape','coffee','cola','cider'],['water','water','ion','zero','coffee']];
 const PR={cola:'1,300',zero:'품절',cider:'1,300',water:'1,000',ion:'품절',coffee:'1,500',orange:'품절',grape:'품절'};
 const t=cvTex(512,720,(c,W,H)=>{c.fillStyle='#c8323a';c.fillRect(0,0,W,H);
  c.fillStyle='#fff';c.fillRect(16,14,W-32,74);c.fillStyle='#c8323a';c.font='900 40px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('🥤 시원한 음료',W/2,44);c.font='bold 16px sans-serif';c.fillText('COLD DRINKS · 동전 · 지폐 사용 가능',W/2,74);
  const g=c.createLinearGradient(0,100,0,580);g.addColorStop(0,'#1c2a44');g.addColorStop(1,'#0c1424');c.fillStyle=g;c.fillRect(16,100,380,480);
  c.fillStyle='rgba(255,255,255,.95)';c.fillRect(16,100,380,6);
  ROWS.forEach((r,ri)=>{const y=114+ri*118;r.forEach((k,ci)=>{const x=22+ci*74,d=P[k];can(c,x,y,d[0],d[1],d[2],d[3]);
   c.fillStyle='#fff';c.fillRect(x+6,y+92,60,16);c.fillStyle=PR[k]==='품절'?'#c8323a':'#222';c.font='bold 12px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(PR[k]==='품절'?'품절':PR[k]+'원',x+36,y+100);
   c.fillStyle=PR[k]==='품절'?'#ff4040':'#5de38a';c.beginPath();c.arc(x+60,y+100,4,0,7);c.fill()});
   c.fillStyle='#8a95a3';c.fillRect(16,y+110,380,4)});
  c.fillStyle='#2a2a2a';c.fillRect(410,110,86,330);c.fillStyle='#0a0a0a';c.fillRect(420,124,66,30);c.fillStyle='#5de38a';c.font='bold 20px monospace';c.textAlign='center';c.fillText('0000',453,140);
  c.fillStyle='#bbb';c.font='bold 11px sans-serif';c.fillText('동전',453,176);c.fillStyle='#111';c.fillRect(446,186,14,34);
  c.fillStyle='#bbb';c.fillText('지폐',453,240);c.fillStyle='#111';c.fillRect(424,250,58,12);c.fillStyle='#5de38a';c.fillRect(424,266,58,3);
  c.fillStyle='#bbb';c.fillText('반환',453,300);c.fillStyle='#d0d6dc';c.fillRect(436,310,34,20);c.fillStyle='#111';c.fillRect(430,370,46,40);c.fillStyle='#bbb';c.fillText('거스름돈',453,425);
  c.fillStyle='#e9e9e9';c.fillRect(410,450,86,130);c.fillStyle='#c8323a';c.font='900 22px sans-serif';c.save();c.translate(453,515);c.rotate(-Math.PI/2);c.fillText('콜라 · 사이다',0,0);c.restore();
  c.fillStyle='#161616';c.fillRect(70,600,280,90);c.fillStyle='#2b2b2b';c.fillRect(80,610,260,60);c.fillStyle='#ddd';c.font='bold 18px sans-serif';c.textAlign='center';c.fillText('▼ 꺼내는 곳 ▼',210,644);
 });
 const front=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.1),new THREE.MeshBasicMaterial({map:t}));front.position.set(11.8,7.1,-18.01);front.rotation.y=Math.PI;front.userData.dyn=1;root.add(front);
 const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.4),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.1,depthWrite:false}));gl.position.set(11.92,7.43,-18.04);gl.rotation.y=Math.PI;gl.userData.dyn=1;root.add(gl);
 const side=(txt,col,sub)=>cvTex(320,420,(c,W,H)=>{c.fillStyle='#c8323a';c.fillRect(0,0,W,H);c.fillStyle=col;c.beginPath();c.ellipse(W/2,H*.45,W*.44,H*.3,-.25,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=10;c.beginPath();c.moveTo(20,H*.62);c.bezierCurveTo(W*.35,H*.5,W*.6,H*.82,W-20,H*.66);c.stroke();
  c.fillStyle='#fff';c.font='900 86px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H*.42);c.font='bold 26px sans-serif';c.fillText(sub,W/2,H*.88)});
 for(const[x,ry,tx]of[[10.99,-Math.PI/2,side('콜라','#8c0f14','상쾌하게 톡!')],[12.61,Math.PI/2,side('사이다','#1f9d4a','시원하게 뻥!')]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.78,1.9),new THREE.MeshBasicMaterial({map:tx}));m.position.set(x,7.1,-17.6);m.rotation.y=ry;m.userData.dyn=1;root.add(m)}
 const top=new THREE.Mesh(new THREE.BoxGeometry(1.6,.12,.8),new THREE.MeshBasicMaterial({color:0xfff6d8}));top.position.set(11.8,8.2,-17.6);top.userData.dyn=1;root.add(top)}
let drinkT=0;
function drink(kind){if(kind==='park'){if(performance.now()-drinkT<900)return;drinkT=performance.now();if(S.wt>=99){B.tip('💧 배가 출렁출렁… 더는 못 마시겠어요',1800);return}S.wt=Math.min(100,S.wt+(30)*1.1);B.tone('sine',300,500,.15,.05);B.tone('sine',420,640,.12,.04,.12);B.tip('🚰 꿀꺽꿀꺽… 시원해요! 수분 +33 (공원 음수대 · 공짜!)',2000);drawHud();saveS();return}
 if(performance.now()-drinkT<900)return;drinkT=performance.now();if(S.wt>=99){B.tip('💧 배가 출렁출렁… 더는 못 마시겠어요',1800);return}S.wt=Math.min(100,S.wt+(20)*1.1);const tired=kind==='toilet'?8:4;S.sl=Math.max(0,S.sl-tired);B.tone('sine',300,500,.15,.05);B.tone('sine',420,640,.12,.04,.12);B.tip(kind==='toilet'?`🚰 화장실 물이라 찜찜해요… 수분 +22 · 😴 피로 -${tired}`:`🚰 미지근한 수돗물… 수분 +22 · 😴 피로 -${tired} (생수는 괜찮아요)`,2200);drawHud()}
const canT={};
function trashCan(i){const J=S.job;if(J&&J.k==='clean'&&J.hold>0){if(lids[i])lids[i].userData.spin=1;sfx('trash');J.done+=J.hold;S.sk.good+=J.hold*3;B.tip(`🗑️ 쓰레기 ${J.hold}개를 버렸어요 — ${J.done}/6${J.done>=6?' · 박 역무원에게 알려요!':''}`,2200);J.hold=0;B.tone('triangle',400,600,.1,.04);saveS();return}
 if(J&&J.k==='clean'){B.tip('🧹 청소 알바 중이에요 — 바닥 쓰레기를 먼저 주운 뒤 여기 버려요',1800);return}
 if(guardSees(pl.x,pl.z,pl.y,8)){const d_=dayIdx();if(S.warnDay!==d_){S.warnDay=d_;S.warn=0}S.warn=(S.warn||0)+1;say(NP.gd,[['💂','강 경비',S.warn>=3?'(쓰레기통 앞을 막아선다) 몇 번을 말해요! 여기 뒤지지 말라니까. 저리 가쇼.':'거기! 쓰레기통 뒤지지 마쇼. 역 미관 해쳐요.'],['🙂','나','(경비가 보고 있을 땐 안 되겠다… 경비가 다른 데 볼 때 하자)']]);return}
 const k=Math.floor(S.t/60);if(canT[i]===k){B.tip('🗑️ 방금 뒤진 쓰레기통이에요 — 한 시간쯤 뒤에 다시 와 봐요',1800);return}canT[i]=k;
 const[tx,tz]=TRASH[i];pl.ry=Math.atan2(tx-pl.x,tz-pl.z);if(lids[i])lids[i].userData.spin=.45;nz(.5,1800,600,.7,.06);nz(.4,2600,900,.8,.05,.45);
 pl.act={k:'pick',t:0,dur:1.3,touch:.6,fired:0,fn:()=>{nz(.3,2200,700,.7,.05)},done:()=>{
  const r=Math.random(),pop=(ic,big)=>{const sp=iconTag(ic);sp.position.set(tx,6.95,tz);sp.scale.set(big?.9:.6,big?.9:.6,1);sp.material.depthTest=false;sp.renderOrder=12;root.add(sp);sparks.push({m:sp,t:1.8,up:1.1})};
  if(r<.28){const c=10*(1+Math.floor(Math.random()*10));S.money+=c;S.hotMoney=Math.max(0,S.hotMoney);pop('🪙',1);getPop('🪙',`동전 ${c}원`,'쓰레기통 밑에서 찾았어요!')}
  else if(r<.42){pop(ITEMS.crumb.ic,1);addItem('crumb',1)}else{pop('🥫');B.tip('🗑️ 빈 캔이랑 신문지뿐이에요…',1400);B.tone('triangle',300,220,.12,.03)}saveS()}};return}

/* --- 개찰구 --- */
let laneT=[0,0,0,0],alarmT=0;
function buyTicket(){if(!S.cleared){B.tip('🎫 이미 개찰구 밖이에요! 표가 필요했던 건 안쪽에서였는데… 허허',2400);return}
 say(null,[['🎫','승차권 발매기',`1회용 승차권 1,400원 · 가진 돈 ${S.money.toLocaleString()}원`+(has('ticket')?' (이미 표가 있어요)':''),[['💳 1,400원 내고 뽑기',()=>{if(S.money<1400){B.tip('💰 돈이 모자라요 — 광장에서 일해서 벌어 와요',1800);return}S.money-=1400;addItem('ticket',1,true);sfx('thud');B.tip('🎫 덜컥 — 승차권이 나왔어요! 개찰구에 찍고 들어가요',2200);drawBar();saveS()}],['그만두기',null]]]])}
function gate(i){if(S.cleared&&pl.z>-30.05){laneT[i]=3.5;B.tone('sine',1320,1320,.08,.04);if(S.q.tkIn&&has('ticket')){takeItem('ticket');S.q.tkIn=0;B.tone('sine',1760,1760,.1,.04,.1);B.tip('🎫 삑! 승차권을 넣고 나와요 — 다 쓴 표는 개찰구가 회수해요',2200)}else B.tip('🚪 나가는 쪽 문이 열렸어요',1400);saveS();return}
 if(S.cleared&&has('ticket')){S.q.tkIn=1;laneT[i]=3.5;B.tone('sine',1320,1320,.08,.04);B.tone('sine',1760,1760,.1,.04,.1);B.tip('🎫 삑! 개찰구 통과 — 표가 다시 나왔어요. 잘 챙겨 뒀다가 나갈 때 넣으세요',2400);saveS();return}
 if(S.cleared){B.tip('🎫 승차권이 필요해요 — 개찰구 옆 발매기에서 1,400원에 살 수 있어요',2400);B.tone('square',300,220,.12,.04);return}if(has('ticket')){const k='ticket';if(k==='ticket'){takeItem('ticket');S.exitBy=S.stl.ticket>0?'steal':S.q.legitTicket?'hint':'ticket';if(S.stl.ticket>0)S.stl.ticket--}else S.exitBy='pass';
  laneT[i]=3.5;B.tone('sine',1320,1320,.08,.04);B.tone('sine',1760,1760,.1,.04,.1);B.tip(k==='pass'?'🪪 삑! 김정기의 정기권으로 문이 열렸어요':'🎫 삑! 개찰구가 열렸어요 — 어서 지나가요',2000);saveS();return}
 B.tip('🚧 승차권이 있어야 열려요 — 발매기는 개찰구 밖이에요… 역무원에게 정산하거나, 다른 방법을 찾아봐요',3000);B.tone('square',300,220,.12,.04)}
function alarm(sec){alarmT=sec||6;$('p4alarm').classList.add('on')}
function vaultTry(){if(!pl.g||pl.vault)return false;if(Math.abs(pl.y-6)>.3)return false;if(pl.z>-28.9||pl.z<-30.6)return false;
 let lane=-1;for(let i=0;i<4;i++)if(Math.abs(pl.x-(-4.8+i*3.2))<1.2)lane=i;if(lane<0)return false;
 const fw=-Math.cos(pl.ry);if(fw<.5)return false;
 if(!(pl.run&&pl.moving)){pl.stun=1;B.tone('square',200,100,.2,.06);B.tip('💥 턱! 개찰구에 걸려 넘어졌어요!',2000);crimeGate(1);return true}
 pl.vault={t:0,x0:pl.x,z0:pl.z,x1:-4.8+lane*3.2,z1:-32.3};B.tone('triangle',300,600,.2,.05);return true}
function crimeGate(st,vault){alarm(6);B.tone('square',1000,1000,.15,.06);B.tone('square',1000,1000,.15,.06,.3);B.tone('square',1000,1000,.15,.06,.6);S.star=Math.min(5,S.star+st);if(stOnDuty())B.tip('👮 박 역무원: “거기 서요!! 무임승차예요!!”',2400);
 const g=NP.gd;if(g.mode==='sleep')B.tip('🚨 삐용삐용! 개찰구 경보에 경비원이 벌떡 깼어요!',2200);
 if(vault){// 개찰구 넘기 → 경비가 출구 통로를 막고 전력 질주
  if(g.mode==='sleep')g.mode='patrol';g.x=clamp(pl.x,-2.6,2.6);g.y=6;g.z=-35.2;g.here=1;g.ry=Math.atan2(pl.x-g.x,pl.z-g.z);g.boost=5;pl.stun=Math.max(pl.stun||0,.35);
  busted(null,'🚨 무임승차!','경비원이 출구를 막아섰어요!');sfx('whistle');B.tip('💂 강 경비: “어딜 가! 출구는 막혔다!!”',2600);startChase('무임승차다! 꼼짝 마!')}
 else setTimeout(()=>startChase('무임승차다! 거기 서!'),600);saveS()}

/* --- 출구 · 스테이지 클리어 --- */
const TITLE={hint:'🎫 할배의 단서',pay:'💳 정직한 승객',ticket:'🎫 운 좋은 승객',clean:'🧹 성실한 청소부',pass:'🪪 정기권의 주인',steal:'🌑 역무실의 그림자',jump:'🏃 전설의 개찰구 점퍼'};
function stageClear(){if(S.stage>=2&&S.cleared){return}S.stage=2;S.cleared=1;const by=S.exitBy||(S.star>0?'jump':'ticket');S.exitBy=by;const g=NP.gd;if(g.mode==='chase'){g.mode='return';g.chase=0}saveS();
 fadeDo('☀️ …눈부셔!','',()=>{B.tip('🏙️ 빌딩 숲 사이로 하늘이 보여요. 전광판마다 닥터 제로의 얼굴이…',3600);setTimeout(()=>B.tip(`📺 “보아라, 회색 숲을. 100일 뒤, 이 도시는 다시 초록으로 돌아갈 것이다…” — 남은 날 D-${Math.max(0,100-dayIdx())}`,4400),3800);
  setTimeout(()=>ask('🎉 1스테이지 클리어!',`중앙역 탈출 성공 — 칭호 <b>${TITLE[by]}</b>${S.star>0?'<br>⭐ 수배를 단 채로 지상에 나왔어요…':''}<br><br>☀️ 지상 「중앙역 앞 광장」에서 새 이야기가 시작돼요!`,[['☀️ 지상 광장으로 나가기',()=>enterPlaza()],['역으로 돌아가 더 놀기',()=>{pl.x=0;pl.z=-50;pl.y=11;pl.ry=0}],['원래 세계로',()=>B.exit()]]),8600)},1200)}

/* --- 소매치기 게이지 --- */
let pick=null;
function pickStart(e){const lv=Math.min(5,Math.floor((S.sk.hand||0)/100));const base=e.mode==='sit'?.34:e.phone?.22:.14,gw=Math.min(.5,base+lv*.03);pick={e,t:0,gw,c:.25+Math.random()*.5,sp:e.mode==='sit'?1.6:2.3,phase:'aim'};gauge.hidden=false;const tr=gauge.querySelector('.tr');tr.querySelector('.gn').style.cssText=`left:${(pick.c-gw/2)*100}%;width:${gw*100}%`;tr.querySelector('.y').style.cssText=`left:${(pick.c-gw/2-.12)*100}%;width:${(gw+.24)*100}%`;$('p4gt').textContent='🤏 손을 떼는 순간 판정! (초록 = 성공)'}
function pickTick(dt){if(!pick)return;pick.t+=dt;const p=.5+.5*Math.sin(pick.t*pick.sp*2.2);pick.p=p;gauge.querySelector('.nd').style.left=p*100+'%';
 if(pick.phase==='turn'){pick.tt-=dt;if(pick.tt<=0)pickFail()}
 if(Math.hypot(pick.e.x-pl.x,pick.e.z-pl.z)>2.4){gauge.hidden=true;pick=null;B.tip('🚶 대상이 멀어졌어요',1200)}}
function pickRelease(){if(!pick||pick.phase!=='aim')return;const d=Math.abs(pick.p-pick.c);
 if(d<=pick.gw/2){const e=pick.e;e.picked=1;const m=(e.mode==='sit'?500:800)+Math.floor(Math.random()*5)*300;S.money+=m;S.hotMoney+=m;S.sk.hand+=40;gauge.hidden=true;pick=null;B.tone('triangle',800,1200,.08,.03);B.tip(`🤏 슬쩍… ${m.toLocaleString()}원을 손에 넣었어요 (들키면 압수돼요)`,2400);if(Math.random()<.3){addItem('wallet',1,true);S.stl.wallet=(S.stl.wallet||0)+1;setTimeout(()=>B.tip('👛 지갑째 들고 왔어요… 신분증이 들어 있네요',2200),1200)}saveS();return}
 if(d<=pick.gw/2+.12){pick.phase='turn';pick.tt=.8;pick.e.ry=Math.atan2(pl.x-pick.e.x,pl.z-pick.e.z);pick.e.look=1.5;$('p4gt').textContent='😳 들킬 것 같아요! 지금 X를 한 번 더!';B.tone('sine',500,400,.1,.04);return}
 pickFail()}
function pickTurnAct(){if(!pick||pick.phase!=='turn')return false;const e=pick.e;gauge.hidden=true;pick=null;e.picked=1;S.sk.talk+=10;B.tip('🙂 “아, 실례합니다~” — 자연스럽게 지나갔어요. 휴…',2200);return true}
function pickFail(){const e=pick&&pick.e;gauge.hidden=true;pick=null;if(e){e.picked=1;e.flee=3;e.sp=3.48}busted(e,'‼️ 들켰다!','지갑 주인이 소리쳤어요 — 경비가 몰려와요!');B.tip('😱 시민: “도둑이야!! 저 사람 잡아요!!”',2600);const g=NP.gd,near=g&&g.mode!=='sleep'&&Math.hypot(g.x-pl.x,g.z-pl.z)<10&&Math.abs(g.y-pl.y)<2;S.star=Math.min(5,S.star+(near?2:1));setTimeout(()=>{sfx('whistle');startChase('삐익—! 소매치기다! 거기 서!!')},650);saveS()}

/* --- 엑스트라 시민 --- */
let seed=Date.now()%2147483646+1;const R1=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function randLook(){const r=R1,k=r();const o={skin:pick2(SKINS),hair:pick2(HAIRS),top:pick2(TOPS),bot:pick2(BOTS),shoe:pick2([0x222222,0x5a3a20,0xf2f2f2,0x333355]),hs:pick2(['short','short','long','pony','bald','short','messy']),sd:r()*99};
 if(k<.3){o.top=pick2([0x1f2633,0x2d2d2d,0x3a3f4a]);o.topStyle='shirt';o.tie=pick2([0x7a1f2b,0x2d6fb7,0x333333]);o.bot=o.top;if(r()<.5)o.bag=0x2a2a2a}
 else if(k<.5){o.topStyle='hood';o.bag=pick2([0x2d6fb7,0xc8323a,0x1f5a3a,0x5a4a8a])}else if(k<.62){o.topStyle='tee';o.case=pick2([0x9a3040,0x30508a,0x444444])}else if(k<.75){o.topStyle='coat';o.coatLong=1}else if(k<.85){o.topStyle='cardigan'}else{o.topStyle='tee';if(r()<.5){o.botStyle='skirt'}}
 if(o.hs==='bald'&&r()<.6)o.cap=pick2([0x222222,0xc8323a,0x2d6fb7]);if(r()<.35)o.phone=1;if(r()<.12)o.glasses=1;o.jeans=r()<.3;return o}
function pick2(a){return a[Math.floor(R1()*a.length)%a.length]}
const GATES=[-4.8,-1.6,1.6,4.8];
function routeIn(){const gx=GATES[Math.floor(R1()*4)],sx=(R1()-.5)*4.4;return[[(R1()-.5)*4,-55],[(R1()-.5)*4,-40.6],[gx,-33],[gx,-28.8],[sx,-17.6],[sx,-4.6],[(R1()-.5)*60,-1.5+R1()*3.5]]}
function routeOut(x0){const gx=GATES[Math.floor(R1()*4)],sx=(R1()-.5)*4.4;return[[x0,3.2],[x0*.5,1],[sx,-4.6],[sx,-17.6],[gx,-28.8],[gx,-33],[(R1()-.5)*4,-40.6],[(R1()-.5)*4,-55]]}
const outRoute=()=>[[GATES[Math.floor(R1()*4)],-28.8],[GATES[Math.floor(R1()*4)],-33],[(R1()-.5)*4,-40.6],[(R1()-.5)*4,-55]];
function addExt(path,mode,o){const look=randLook();const g=mkPerson(look);root.add(g);const e={g,path,i:0,x:path[0][0],z:path[0][1],y:0,ry:0,mode,sp:1.597+R1()*.726,ph:R1()*6,wait:0,phone:!!look.phone,...(o||{})};
 e.y=path[0][1]<-41?12:path[0][1]<-17?6:0;placeY(e);EXT.push(e);return e}
function remExt(e){root.remove(e.g);try{e.g.userData.tex.dispose();e.g.userData.mat.dispose()}catch(_){}const i=EXT.indexOf(e);if(i>=0)EXT.splice(i,1)}
function target(){const h=hourNow();return(h>=7&&h<9)||(h>=18&&h<20)?16:h>=6&&h<23?9:h>=1&&h<5?0:2}
function seatFree(i){return!EXT.some(e=>e.seat===i)&&!(breadBag&&breadBag.seat===i)}
function sitDown(e,i){const s=SEAT[i];e.seat=i;e.x=s[0];e.z=s[2];e.ry=s[3];e.mode='sit';e.until=20+R1()*60}
let spawnT=0;
function extUpd(dt){spawnT-=dt;
 if(spawnT<=0){spawnT=1.6+R1()*2.5;const n=EXT.length,t=target();
  if(n<t){const r=R1();if(r<.55)addExt(routeIn(),'in');else if(r<.75){const up=r<.65,free=(up?[4,5,6,7]:[0,1,2,3]).filter(seatFree);if(free.length){const si=free[Math.floor(R1()*free.length)],q=SEAT[si];const e=addExt(routeIn().slice(0,up?4:6).concat([[q[0],q[2]+.7]]),'toSeat');e.seatWant=si}else addExt(routeIn(),'in')}else addExt(routeIn().slice(0,4).concat([[(R1()-.4)*30,-20-R1()*9]]),'wander')}}
 for(const e of EXT.slice()){const u=e.g.userData;e.ph+=dt;let walk=0;if(e.look>0)e.look-=dt;
  if(e.mode==='sit'){e.until-=dt;if(e.until<=0){e.seat=null;e.path=e.y>3?[[e.x,e.z+.6]].concat(outRoute()):[[e.x,e.z+.8],[(R1()-.5)*50,-1.5+R1()*3]];e.i=0;e.mode=e.y>3?'out':'wait'}}
  else if(e.mode==='wait'||e.mode==='board'){if(e.mode==='board'){const[tx,tz]=e.path[e.i]||[e.x,3.4];const dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz);if(d<.25){remExt(e);continue}e.x+=dx/d*e.sp*dt;e.z+=dz/d*e.sp*dt;e.ry=Math.atan2(dx,dz);walk=1}else if(!(e.look>0))e.ry=lerpAng(e.ry,0,dt*2)}
  else if(e.wait>0)e.wait-=dt;
  else{const p=e.path[e.i];if(!p){if(e.mode==='in'){e.mode='wait'}else if(e.mode==='toSeat'&&e.seatWant!=null&&seatFree(e.seatWant)){sitDown(e,e.seatWant)}else if(e.mode==='toSeat'){if(e.y>3){e.mode='out';e.path=outRoute();e.i=0}else e.mode='wait'}else if(e.mode==='wander'){e.path=[[(R1()-.4)*30,-19-R1()*10],[(R1()-.4)*30,-19-R1()*10]];e.i=0;e.wait=1+R1()*4;e.left=(e.left||0)+1;if(e.left>3){e.mode='out';e.path=outRoute()}}else remExt(e);continue}
   const dx=p[0]-e.x,dz=p[1]-e.z,d=Math.hypot(dx,dz);if(d<.3){e.i++;if((Math.abs(p[1]+28.8)<.1||Math.abs(p[1]+33)<.1)&&Math.hypot(pl.x-e.x,pl.z-e.z)<9)B.tone('sine',1320,1320,.05,.012)}else{if(!(e.look>0)){e.x+=dx/d*e.sp*dt;e.z+=dz/d*e.sp*dt;e.ry=lerpAng(e.ry,Math.atan2(dx,dz),Math.min(1,dt*8));walk=1}}}
  if(e.mode!=='sit')placeY(e);else e.y=SEAT[e.seat][1];
  const px=pl.x-e.x,pz=pl.z-e.z,pd=Math.hypot(px,pz);if(pd<.62&&Math.abs(pl.y-e.y)<1.2&&pd>.01){const k=(.62-pd);pl.x+=px/pd*k;pl.z+=pz/pd*k;if(S.job&&S.job.carry&&walk)dropBox()}
  const far=Math.hypot(e.x-pl.x,e.z-pl.z)>42;e.g.visible=!far;if(far)continue;
  e.g.position.set(e.x,e.y,e.z);e.g.rotation.y=e.ry;
  const sw=walk?Math.sin(e.ph*e.sp*6)*.5:0;
  if(e.mode==='sit'){u.legL.rotation.x=u.legR.rotation.x=-Math.PI/2;e.g.position.y=e.y+.45-12*PXS;u.armL.rotation.x=-.4;u.armR.rotation.x=u.phone?-1.3:-.4;u.head.rotation.x=e.phone?.3:.5}
  else{u.legL.rotation.x=sw;u.legR.rotation.x=-sw;u.armL.rotation.x=-sw*.7;u.armR.rotation.x=u.phone?-1.25:u.case?0:sw*.7;u.head.rotation.x=u.phone?.35:0}}}
function pickTarget(){if(S.job&&S.job.carry)return null;for(const e of EXT){if(e.picked||e.mode==='board')continue;const dx=pl.x-e.x,dz=pl.z-e.z,d=Math.hypot(dx,dz);if(d>1.5||Math.abs(pl.y-e.y)>1)continue;const fx=Math.sin(e.ry),fz=Math.cos(e.ry);if((dx*fx+dz*fz)/d<-.15)return e}return null}

/* --- 출근길 빵 봉지 --- */
let breadBag=null;
function breadUpd(){const h=hourNow(),d=dayIdx();if(!breadBag&&h>=7&&h<9&&S.q.bagDay!==d){const free=[0,1,2,3].filter(i=>!EXT.some(e=>e.seat===i));if(free.length){const si=free[Math.floor(R1()*free.length)],s=SEAT[si];S.q.bagDay=d;const m=partMesh([[.36,.3,.22,0xe8d8b0,0,.15,0],[.36,.04,.22,0xc8323a,0,.28,0]]);m.position.set(s[0]+.6,.45,s[2]);root.add(m);breadBag={m,seat:si,x:s[0]+.6,z:s[2]}}}
 if(breadBag&&(h>=10)){root.remove(breadBag.m);breadBag=null}}
function breadBagAct(){const b=breadBag;if(!b)return;say(null,[['🥐','두고 간 빵 봉지','벤치 위에 빵 봉지가 놓여 있어요. 바쁜 출근길 누군가가 두고 간 것 같아요…',[['📣 주인 불러 주기',()=>{root.remove(b.m);breadBag=null;S.money+=500;S.sk.good+=50;saveS();say(null,[['🧑‍💼','바쁜 직장인','헉, 제 빵! 고맙습니다! 이거 받으세요, 약소하지만…'],['💰','사례금 +500원','🌱 선행 능력이 자랐어요']])}],['🍞 그냥 가지기',()=>{pickupAnim(b.x,b.z,()=>{if(breadBag!==b)return;if(addItem('bread',1)){root.remove(b.m);breadBag=null;saveS()}})}],['그냥 두기',null]]]])}

/* --- 전동차 --- */
let train=null;const TR={st:'away',t:30,x:140};
function mkTrain(){const g=new THREE.Group();const L=19.4,HB=2.5;
 const side=cvTex(1024,132,(c,W,H)=>{const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#e4e8ec');gr.addColorStop(.5,'#c9cfd6');gr.addColorStop(1,'#a9b1ba');c.fillStyle=gr;c.fillRect(0,0,W,H);
   c.strokeStyle='rgba(120,128,138,.35)';c.lineWidth=1;for(let x=0;x<W;x+=6){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}
   const ppm=W/L,D=[.13,.38,.62,.87].map(f=>f*W),dw=1.3*ppm;
   const win=(x0,x1,y0,y1)=>{c.fillStyle='#1a2430';c.fillRect(x0,y0,x1-x0,y1-y0);const g2=c.createLinearGradient(0,y0,0,y1);g2.addColorStop(0,'#f4f6ee');g2.addColorStop(1,'#c9d2c8');c.fillStyle=g2;c.fillRect(x0+3,y0+3,x1-x0-6,y1-y0-6);c.fillStyle='rgba(60,70,80,.55)';for(let x=x0+10;x<x1-6;x+=16){c.fillRect(x,y0+4,1.5,(y1-y0)*.45);c.beginPath();c.arc(x+.7,y0+4+(y1-y0)*.47,2.6,0,7);c.fill()}c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x0+3,y0+3,x1-x0-6,4)};
   let prev=10;D.forEach((dx,i)=>{const a=dx-dw/2,b=dx+dw/2;if(a-prev>30)win(prev+12,a-12,24,74);prev=b});win(prev+12,W-10,24,74);
   D.forEach(dx=>{const a=dx-dw/2;c.fillStyle='#b9c0c8';c.fillRect(a,10,dw,H-14);c.strokeStyle='#5a626c';c.lineWidth=2.5;c.strokeRect(a,10,dw,H-14);c.beginPath();c.moveTo(dx,10);c.lineTo(dx,H-4);c.stroke();win(a+6,dx-5,22,70);win(dx+5,a+dw-6,22,70);c.fillStyle='#e8a020';c.fillRect(a-3,8,dw+6,3)});
   c.fillStyle='#1f8a40';c.fillRect(0,86,W,12);c.fillStyle='#2fc85a';c.fillRect(0,86,W,3);c.fillStyle='#14361f';c.fillRect(0,99,W,3);
   c.fillStyle='#46505a';c.font='bold 11px sans-serif';c.fillText('ANOTHER CITY METRO',12,118);c.fillText('2',W-24,118)});
 const em=cvTex(1024,132,(c,W,H)=>{c.fillStyle='#000';c.fillRect(0,0,W,H);c.fillStyle='#8a8a7a';const ppm=W/L,D=[.13,.38,.62,.87].map(f=>f*W),dw=1.3*ppm;let prev=10;D.forEach(dx=>{const a=dx-dw/2;if(a-prev>30)c.fillRect(prev+15,27,a-prev-30,44);c.fillRect(a+9,25,dw/2-17,42);c.fillRect(dx+8,25,dw/2-17,42);prev=dx+dw/2});c.fillRect(prev+15,27,W-prev-28,44)});
 const front=(tail)=>cvTex(256,256,(c,W,H)=>{const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#dfe4e9');gr.addColorStop(1,'#9fa8b2');c.fillStyle=gr;c.fillRect(0,0,W,H);c.fillStyle='#10161c';c.beginPath();c.moveTo(22,28);c.lineTo(W-22,28);c.lineTo(W-30,128);c.lineTo(30,128);c.closePath();c.fill();
   c.fillStyle='rgba(120,160,200,.25)';c.beginPath();c.moveTo(30,32);c.lineTo(110,32);c.lineTo(70,124);c.lineTo(34,124);c.fill();c.fillStyle='#0a0a0a';c.fillRect(64,38,128,22);c.fillStyle='#ff9a2a';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText(tail?'회송':'어나더시티 순환',128,54);
   c.fillStyle='#1f8a40';c.fillRect(0,150,W,18);c.fillStyle='#2fc85a';c.fillRect(0,150,W,4);c.fillStyle=tail?'#ff3a3a':'#fffbe0';for(const x of[44,W-44]){c.beginPath();c.arc(x,192,13,0,7);c.fill()}c.fillStyle='#333a42';c.fillRect(96,184,64,46);c.strokeStyle='#5a626c';c.lineWidth=3;c.strokeRect(96,184,64,46)});
 const body=LMAT({map:side,emissive:0xffffff,emissiveMap:em,emissiveIntensity:.55}),endM=LMAT({color:0x9aa2ab}),roofM=LMAT({color:0xb8c0c8}),dk=LMAT({color:0x22262c}),acM=LMAT({color:0xd8dde2});
 const roofG=new THREE.CylinderGeometry(1.45,1.45,L,20,1,true,-Math.PI/2,Math.PI);
 for(let i=0;i<5;i++){const car=new THREE.Group();car.position.set(i*20,0,0);g.add(car);
  const b=new THREE.Mesh(new THREE.BoxGeometry(L,HB,2.9),[endM,endM,roofM,dk,body,body]);b.position.y=2.4;car.add(b);
  const rf=new THREE.Mesh(roofG,roofM);rf.rotation.z=Math.PI/2;rf.scale.set(.32,1,1);rf.position.y=3.65;car.add(rf);
  const ac=new THREE.Mesh(new THREE.BoxGeometry(3.4,.28,1.5),acM);ac.position.set(-4,4.05,0);car.add(ac);const ac2=ac.clone();ac2.position.x=4;car.add(ac2);
  const sk=new THREE.Mesh(new THREE.BoxGeometry(L-1.2,.42,2.5),dk);sk.position.y=.95;car.add(sk);
  for(const bx_ of[-7,7]){const bg=new THREE.Mesh(new THREE.BoxGeometry(2.6,.5,2.2),dk);bg.position.set(bx_,.62,0);car.add(bg);for(const wx of[-.75,.75])for(const wz of[-.72,.72]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.14,14),LMAT({color:0x3a3f46}));w.rotation.x=Math.PI/2;w.position.set(bx_+wx,.63,wz);car.add(w)}}
  if(i<4){const gw=new THREE.Mesh(new THREE.BoxGeometry(.7,2.5,2.3),dk);gw.position.set(L/2+.3,2.35,0);car.add(gw)}
  if(i===0||i===4){const t=i===4,fm=LMAT({map:front(t),emissive:0xffffff,emissiveMap:front(t),emissiveIntensity:.25}),fc=new THREE.Mesh(new THREE.BoxGeometry(.5,2.9,2.86),[t?fm:endM,t?endM:fm,roofM,dk,endM,endM]);fc.position.set(t?L/2+.2:-L/2-.2,2.55,0);car.add(fc)}}
 g.position.set(140,-1.3,6.75);root.add(g);return g}
function trainUpd(dt){if(!train)return;const h=hourNow();TR.t-=dt;
 if(TR.st==='away'&&TR.t<=0){if(h>=1&&h<5){TR.t=20}else{TR.st='in';TR.x=140;chime();setTimeout(()=>{if(P4.on&&pl.y<3&&S.zone!=='plaza')B.tip('🔔 열차가 들어오고 있습니다. 안전선 밖으로 한 걸음 물러서 주세요.',3000)},400)}}
 if(TR.st==='in'){TR.x+=(-40-TR.x)*Math.min(1,dt*.55);if(Math.abs(TR.x+40)<.4){TR.x=-40;TR.st='stop';TR.t=14;
   const n=target()>9?5+Math.floor(R1()*4):target()>3?2+Math.floor(R1()*3):Math.floor(R1()*2);for(let i=0;i<n;i++)addExt(routeOut(-30+R1()*60),'out');
   for(const e of EXT)if(e.mode==='wait'){e.mode='board';e.path=[[e.x,3.4]];e.i=0}}}
 if(TR.st==='stop'&&TR.t<=0){TR.st='out';TR.v=0;chime(1)}
 if(TR.st==='out'){TR.v=Math.min(16,(TR.v||0)+dt*3.2);TR.x-=TR.v*dt;if(TR.x<-160){TR.st='away';TR.t=70+R1()*40}}
 train.position.x=TR.x;train.visible=TR.st!=='away';if(PSD.L){const tg=TR.st==='stop'&&TR.t>1.2&&TR.t<13?1:0;PSD.o+=(tg-PSD.o)*Math.min(1,dt*2.4);PSD.L.position.x=-.95*PSD.o;PSD.R.position.x=.95*PSD.o;if(tg!==PSD.lt){PSD.lt=tg;if(pl.y<3&&S.zone!=='plaza'&&Math.abs(pl.z)<8)B.tone('sine',880,660,.2,.03)}}try{ledTick()}catch(_){}
 if(TR.st!=='away'&&Math.abs(pl.z)<8&&pl.y<3&&S.zone!=='plaza'){const sp=TR.st==='stop'?0:TR.st==='in'?Math.abs(-40-TR.x)*.55:TR.v;if(sp>1&&R1()<dt*6)B.tone('sawtooth',55+sp*3,45+sp*2,.25,.012)}}
function chime(dep){if(pl.y>3||S.zone==='plaza')return;[659,523,587,392].forEach((f,i)=>B.tone('sine',dep?f*.9:f,dep?f*.9:f,.35,.03,i*.3))}

/* ================= 줍기 · 조사 · 앉기 · 눕기 ================= */
function pickupAnim(x,z,onTouch,onDone){if(pl.act)return false;pl.ry=Math.atan2(x-pl.x,z-pl.z);pl.act={k:pickK?'tong':'pick',side:pickK,t:0,dur:pickK?.5:.75,touch:pickK?.28:.42,fired:0,fn:()=>{sfx('pick');onTouch&&onTouch()},done:onDone};return true}
function reachAnim(){if(!pl.act)pl.act={k:'reach',t:0,dur:.38,touch:.2,fired:1}}
function actTick(dt){const a=pl.act;if(!a)return;a.t+=dt;if(!a.fired&&a.t>=a.touch){a.fired=1;try{a.fn&&a.fn()}catch(e){console.error(e)}}if(a.t>=a.dur){pl.act=null;try{a.done&&a.done()}catch(e){console.error(e)}}}
const BENCH=[[-19.4,-16.6,0,-4.35,0],[-7.4,-4.6,0,-4.35,0],[4.6,7.4,0,-4.35,0],[16.6,19.4,0,-4.35,0],[-5.8,-2.2,6,-21.75,0],[2.2,5.8,6,-21.75,0]];
function nearBench(){let best=null,bd=1.9;for(const b of BENCH){const x=clamp(pl.x,b[0]+.3,b[1]-.3),d=Math.hypot(pl.x-x,pl.z-b[3]);if(d<bd&&Math.abs(pl.y-b[2])<1){bd=d;best={x,y:b[2],z:b[3],ry:b[4],b}}}if(best){for(const e of EXT)if(e.mode==='sit'&&Math.hypot(e.x-best.x,e.z-best.z)<.7){best.x+=best.x<e.x?-.75:.75;if(best.x<best.b[0]+.3||best.x>best.b[1]-.3)return null}}return best}
function sitToggle(){if(pl.pose==='sit'||pl.pose==='squat'){standUp();return}if(pl.pose||pl.act)return;if(S.job&&S.job.carry){placeBox();return}
 const b=nearBench();if(!b){if(!pl.g)return;pl.pose='squat';pl.poseAt={x:pl.x,y:pl.y,z:pl.z,ry:pl.ry,wx:pl.x,wy:pl.y,wz:pl.z};pl.run=false;runLbl();B.tone('triangle',260,200,.08,.03);if($('bSit'))$('bSit').textContent='일어나기';return}
 pl.pose='sit';pl.poseAt={x:b.x,y:b.y,z:b.z-.12,ry:b.ry};B.P.yaw=b.ry+.35;B.P.pitch=-.22;pl.x=b.x;pl.z=b.z+.5;pl.ry=b.ry;pl.run=false;runLbl();B.tone('triangle',300,220,.1,.03);
 if($('bSit'))$('bSit').textContent='일어나기';B.tip('🪑 벤치에 앉았어요 — A(일어나기)나 이동하면 일어나요 · X로 누워서 잘 수 있어요',2600)}
function standUp(){if(!pl.pose)return;const was=pl.pose;pl.pose=null;if(was==='sit'){pl.x=pl.poseAt.x+Math.sin(pl.poseAt.ry)*.55;pl.z=pl.poseAt.z+Math.cos(pl.poseAt.ry)*.55;pl.y=pl.poseAt.y}else{pl.x=pl.poseAt.wx;pl.z=pl.poseAt.wz;pl.y=pl.poseAt.wy}if($('bSit'))$('bSit').textContent='앉기';B.tone('triangle',220,320,.1,.03)}
function lieDown(where){if(where==='hide')pl.poseAt={x:X(112),y:.55+2*PXS,z:13.8,ry:Math.PI/2,wx:X(110),wz:10.6,wy:0};else if(where==='box')pl.poseAt={x:-30.1,y:.12+2*PXS,z:-2.6,ry:0,wx:-30.1,wz:-1.7,wy:0};
 else{const b=nearBench()||{x:pl.x,y:pl.y,z:-4.35,ry:0,b:[pl.x-1,pl.x+1]};const cx=(b.b[0]+b.b[1])/2;pl.poseAt={x:cx+.86,y:b.y+.45+2*PXS,z:b.z,ry:Math.PI/2,wx:cx,wz:b.z+.7,wy:b.y}}
 pl.pose='lie';B.P.yaw=where==='box'?Math.PI/2+.3:where==='hide'?Math.PI+.3:.3;B.P.pitch=-.45;if($('bSit'))$('bSit').textContent='앉기'}
/* --- 상호작용 대상 은은한 빛 --- */
const GLOWTEX=cvTex(64,64,(c)=>{const g=c.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,250,215,.95)');g.addColorStop(.35,'rgba(255,225,140,.45)');g.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
const SPARK=cvTex(32,32,(c)=>{c.fillStyle='#fff';c.fillRect(15,2,2,28);c.fillRect(2,15,28,2);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(13,13,6,6)});
let glows=[];
function glowAt(x,y,z,sz){const g=new THREE.Group();const a=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOWTEX,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.2}));a.scale.set(sz,sz,1);g.add(a);
 const b=new THREE.Sprite(new THREE.SpriteMaterial({map:SPARK,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));b.scale.set(.18,.18,1);g.add(b);g.position.set(x,y,z);root.add(g);return{g,a,b,ph:Math.random()*6}}
// ✨ v374: 상호작용 하이라이트 — 가까운 대상에 얇은 밝은 테두리 + 은은한 빛
let HL=null;const _hb=new THREE.Box3(),_hs=new THREE.Vector3(),_hc=new THREE.Vector3();
function hlTick(dt){if(!HL){HL=new THREE.Group();const g=new THREE.BoxGeometry(1,1,1);HL.add(new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:0xfff4b8,transparent:true,opacity:.9,depthTest:false})));
  HL.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.12,depthWrite:false,blending:THREE.AdditiveBlending})));
  const ring=new THREE.Mesh(new THREE.RingGeometry(.42,.47,40),new THREE.MeshBasicMaterial({color:0xfff4b8,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;HL.userData.ring=ring;
  const disc=new THREE.Mesh(new THREE.CircleGeometry(.42,40),new THREE.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.14,depthWrite:false,blending:THREE.AdditiveBlending}));disc.rotation.x=-Math.PI/2;HL.userData.disc=disc;
  scene.add(HL);scene.add(ring);scene.add(disc);HL.renderOrder=15;ring.renderOrder=15}
 const t=performance.now()/1000,pul=.75+.25*Math.sin(t*4),R_=HL.userData.ring,D_=HL.userData.disc;
 const show=near&&!near.npc&&!near.pick&&!near.nohl&&!DRV&&!pl.pose;HL.visible=false;R_.visible=false;D_.visible=false;if(!show)return;
 if(near.mesh&&near.mesh.parent){_hb.setFromObject(near.mesh);if(!_hb.isEmpty()){_hb.getSize(_hs);_hb.getCenter(_hc);HL.position.copy(_hc);HL.scale.set(Math.max(.2,_hs.x+.06),Math.max(.12,_hs.y+.06),Math.max(.2,_hs.z+.06));HL.rotation.set(0,0,0);HL.visible=true;HL.children[0].material.opacity=.55+.35*pul;HL.children[1].material.opacity=.07+.07*pul;return}}
 const y=(near.y||0)+.03;R_.position.set(near.x,y,near.z);D_.position.set(near.x,y-.005,near.z);const s=.95+.08*pul;R_.scale.setScalar(s);D_.scale.setScalar(s);R_.material.opacity=.5+.4*pul;D_.material.opacity=.08+.08*pul;R_.visible=true;D_.visible=true}
function glowSync(){const want=[];
 if(S.job&&S.job.k==='clean')for(const m of trashMesh)want.push([m.position.x,m.position.y+.2,m.position.z,.75,m]);
 for(const m of dropped)want.push([m.position.x,m.position.y+.1,m.position.z,1.1,m]);
 if(S.job&&S.job.k==='box'&&!S.job.carry&&S.job.left>0)want.push([30,.7,-4.3,1.5,'fr']);
 if(breadBag)want.push([breadBag.x,.62,breadBag.z,.8,'bb']);
 const h=hourNow();if(S.q.gpKey&&!has('key')&&(h>=23||h<6))want.push([14,7.1,-26.9,.8,'ext']);
 if(inOffice(pl.x,pl.z)){if(S.q.boxTry!==dayIdx()&&!has('ticket'))want.push([11.75,7.3,-29.8,.6,'dr']);if(S.q.errand===dayIdx()&&S.q.mop!==dayIdx())want.push([9.65,7,-30.1,.7,'mop']);if(fridgeHas('lunch')||fridgeHas('water'))want.push([8.8,7.1,-29.35,.7,'lk'])}
 if(S.job&&S.job.k==='clean'&&S.job.hold>0)for(const [x,z] of TRASH)want.push([x,7.05,z,.7,'tc'+x]);
 if(S.job&&S.job.k==='box'&&S.job.carry)want.push([-17.95,7.45,-21.25,.7,'bell']);
 const keyOf=w=>typeof w[4]==='string'?w[4]:w[4].uuid;const map=new Map(glows.map(q=>[q.key,q]));const next=[];
 for(const w of want){const key=keyOf(w);let q=map.get(key);if(q)map.delete(key);else{q=glowAt(w[0],w[1],w[2],w[3]);q.key=key;q.sz=w[3]}q.g.position.set(w[0],w[1],w[2]);next.push(q)}
 for(const q of map.values())root.remove(q.g);glows=next}
function glowTick(dt){const t=performance.now()/1000;for(const q of glows){const d=Math.hypot(q.g.position.x-pl.x,q.g.position.z-pl.z),nearK=d<2.6?1:0;q.ph+=dt;
 q.a.material.opacity=(nearK?.42:.22)+.05*Math.sin(t*2+q.ph);const s=q.sz*(nearK?1.12:1);q.a.scale.set(s,s,1);
 const tw=Math.max(0,Math.sin(t*1.3+q.ph*3));q.b.material.opacity=tw>.93?(tw-.93)*12*(nearK?1:.6):0;q.b.position.set(Math.sin(q.ph)*q.sz*.25,Math.cos(q.ph*1.3)*q.sz*.2,0)}}
/* ================= 입력 ================= */
function soon(m){B.tip(m,2800);B.tone('sine',440,520,.08,.03)}
function useHot(){const k=S.hot[sel];if(!k){B.tip('✋ 손에 든 게 없어요 — 가방에서 물건을 골라 하단 칸에 등록해요',2200);return}const it=ITEMS[k];if(it&&it.use)it.use();else if(it&&near&&!near.pick){act()}else if(it)B.tip(`${it.ic} ${it.n} — 쓸 곳(사람·장소) 가까이에서 B를 눌러요`,2200)}
function hands(){if(!S.hand)S.hand={L:null,R:null};const H=S.hand,c=k=>k&&ITEMS[k]?(ITEMS[k].cls||'tool'):null;if(c(H.L)==='main'||c(H.L)==='2h'){if(!H.R)H.R=H.L;H.L=null}if(c(H.R)==='sub'||c(H.R)==='shield'){if(!H.L)H.L=H.R;H.R=null}if(c(H.R)==='2h')H.L=null;
 if(S.own&&S.own.brief){if(!S.items.find(q=>q.k==='brief'))S.items.push({k:'brief',n:1});const W=S.wear;if(!S.bmig){S.bmig=1;if(W.bag==='brief'&&H.L!=='brief'&&H.R!=='brief'){if(!H.L&&c(H.R)!=='2h')H.L='brief';else if(!H.R)H.R='brief'}}const held=H.L==='brief'||H.R==='brief';if(held&&W.bag!=='brief')W.bag='brief';else if(!held&&W.bag==='brief')W.bag=null}
 return H}
const LUMB_SVG='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g transform="rotate(-42 32 32)"><rect x="25" y="2" width="14" height="60" rx="1.5" fill="#d9a865"/><rect x="25" y="2" width="5" height="60" fill="#e8bd80"/><rect x="34" y="2" width="5" height="60" fill="#b8854a"/><path d="M27 8 C30 20 28 30 31 44 M33 6 C35 18 33 34 36 56 M29 40 C30 46 29 52 30 60" stroke="#9a6a34" stroke-width="1.2" fill="none"/><ellipse cx="32" cy="27" rx="2.2" ry="3.2" fill="#8a5a28"/><rect x="25" y="2" width="14" height="4" fill="#f0d0a0"/><rect x="24" y="46" width="16" height="3" fill="#7a5a34" opacity=".55"/><circle cx="36" cy="52" r="1.4" fill="#888"/><rect x="25" y="2" width="14" height="60" rx="1.5" fill="none" stroke="#5a3a1a" stroke-width="1.6"/></g></svg>');
function icH(k){const it=ITEMS[k];if(!it)return'';return it.img?`<img src="${LUMB_SVG}" alt="" style="width:1em;height:1em;vertical-align:middle;filter:drop-shadow(0 1px 1px #0006)">`:it.ic}
function hcls(k){return k&&ITEMS[k]?(ITEMS[k].cls||'tool'):null}
function equipHand(sd,k){const H=hands(),c=hcls(k);
 if(sd){if(c==='main'||c==='2h'){if(sd==='L')B.tip(c==='2h'?'🪓 양손무기는 오른손(R)에 들어요':'🔧 주무기는 오른손(R)에 들어요',1600);sd='R'}else if(c==='sub'||c==='shield'){if(sd==='R')B.tip(c==='shield'?'🛡️ 방패는 왼손(L)에 들어요':'🪵 보조무기는 왼손(L)에 들어요',1600);sd='L'}
  if(sd==='L'&&hcls(H.R)==='2h'){B.tip(`🎒 ${ITEMS[H.R].n}은(는) 가방에 넣었어요`,1600);H.R=null}
  if(c==='2h'&&H.L){B.tip(`🪓 양손무기 — 왼손의 ${ITEMS[H.L].n}을(를) 가방에 넣었어요`,2000);H.L=null}}
 if(!sd){for(const s of['L','R'])if(H[s]===k)H[s]=null;B.tip(`🎒 ${ITEMS[k].n} — 가방에 넣었어요`,1400)}else{const o=sd==='L'?'R':'L';if(H[o]===k)H[o]=null;const prv=H[sd];if(prv&&prv!==k)B.tip(`🔄 ${ITEMS[prv].n} → ${ITEMS[k].ic} ${ITEMS[k].n} — ${sd} 손에 바꿔 들었어요`,2000);else B.tip(`${sd==='L'?'✋':'🤚'} ${ITEMS[k].ic} ${ITEMS[k].n} — ${sd} 손에 들었어요 · ${sd} 버튼으로 사용`,2000);H[sd]=k;sfx('pick')}
 if(!(H.L==='flash'||H.R==='flash'))pl.flashOn=false;if(!(H.L==='umb'||H.R==='umb'))pl.umbOn=false;hands();refreshAv&&refreshAv();drawBar();setZL();saveS()}
let pickK=null;
function useHand(sd){if(sd==='R'&&!pl.g&&pl.sqJ&&performance.now()-pl.sqJ<1600&&!pl.act&&!DRV){tatsu();return}if(pl.pose==='squat'&&!cjHeld&&!(S.job&&S.job.carry)){crouchAtk(sd);return}if(cjHeld){B.tip('🧱 양손으로 시멘트 포대를 들고 있어요 — 하역장에 먼저 내려놔요',1400);return}if(sd==='L'&&hcls(hands().R)==='2h'){B.tip('🪓 양손무기를 들고 있어요 — R로 공격해요',1200);return}const k=hands()[sd];if(!k||!has(k)){if(k){hands()[sd]=null;setZL()}if(pl.pose||pl.act&&pl.act.t<pl.act.dur*.6)return;swingWp(sd,null);return}
 if(pl.act||pl.pose)return;
 if(k==='flash'){pl.flashOn=!pl.flashOn;B.tone('square',pl.flashOn?1600:1200,pl.flashOn?1600:1200,.03,.03);setZL();return}
 if(k==='umb'){pl.umbOn=!pl.umbOn;nz(.25,pl.umbOn?900:500,300,1,.04);B.tip(pl.umbOn?'☂️ 우산을 폈어요':'🌂 우산을 접었어요',1000);setZL();return}
 if(ITEMS[k].wp){swingWp(sd,k);return}
 if(k==='lid'){hpmp();if(pl.block>0)return;pl.block=1.2;B.tone('square',500,700,.05,.03);drawOrbs();return}
 if(k==='tongs'){let best=null,bd=2.6;const fx=Math.sin(pl.ry),fz=Math.cos(pl.ry);
  const T=[];if(S.job&&S.job.k==='clean')for(const m of trashMesh)T.push([m,()=>pickTrash(m)]);if(S.zone==='plaza')for(const m of pzCanMesh)T.push([m,()=>pickCan(m)]);
  for(const[m,f]of T){const dx=m.position.x-pl.x,dz=m.position.z-pl.z,d=Math.hypot(dx,dz);if(Math.abs(m.position.y-pl.y)>1.5)continue;const sc=d-(d>.01?(dx*fx+dz*fz)/d:1)*.5;if(d<bd&&sc<bd){bd=sc;best={m,f,side:sd}}}
  if(!best){pl.act={k:'tong',side:sd,t:0,dur:.45,touch:.25,fired:0,fn:()=>B.tone('square',900,700,.03,.02)};B.tip('🥢 집게 닿는 곳에 쓰레기가 없어요',1000);return}
  pickK=sd;try{best.f()}finally{pickK=null}return}
 if(k==='jug'){if(S.zone==='plaza'&&Math.hypot(pl.x-OX,pl.z)<7.2)fillJug();else B.tip('🪣 분수대 가까이에서 L/R을 누르면 물을 담아요',1800);return}
 if(k==='jugF'){if(S.zone==='plaza'&&Math.hypot(pl.x-X(35.4),pl.z+9.5)<2.6){pl.act={k:'pick',side:sd,t:0,dur:1.1,touch:.5,fired:0,fn:()=>sfx('water'),done:()=>tankUse()}}else B.tip('💧 텐트촌 공용 물통 옆에서 L/R을 누르면 부어요',1800);return}
 if(k==='key'){B.tip('🗝️ 잠긴 역무실 문 앞에서 X(상호작용)로 열어요',1600);return}
 B.tip(`${ITEMS[k].ic} ${ITEMS[k].n}`,1200)}
/* --- ⚔️ 전투 · HP · 기력 --- */
function hpmp(){if(S.hp==null)S.hp=100;if(S.mp==null)S.mp=100}
const FIST={dmg:.85,r:1.6,mp:4,dur:.3};const CMB={tgt:null,n:0,t:0};let HSTOP=0,SHK=0;const FTX=[];
// 🥊 스트리트파이터식 공격 모션 — 예비동작 → 타격 → 정지 → 회수 (잽 · 스트레이트 · 훅 · 어퍼컷 / 무기: 내려베기 · 가로베기 · 내려찍기)
function atkK(q){return q<.2?-.35*Math.sin(q/.2*Math.PI/2):q<.42?-.35+1.35*Math.sin((q-.2)/.22*Math.PI/2):q<.6?1:(e=>1-e*e*(3-2*e))(Math.min(1,(q-.6)/.4))}
function atkPose(a,q){const sd=a.side||'R',o=sd==='L'?'R':'L',sg=sd==='R'?1:-1,k=atkK(q),kp=Math.max(0,k),st=a.st||0,P={};
 const guardO=()=>{P['s'+o]=-1.25;P['e'+o]=-1.9;P['s'+o+'z']=-.15};
 const stance=()=>{P.hL=-.32;P.kL=.35;P.hR=.18;P.kR=.4;P.py=-.04};
 if(a.k==='punch'){guardO();stance();
  if(st===0){P['s'+sd]=-1.25-.35*k;P['e'+sd]=-1.85*(1-kp);P.cry=sg*.22*k;P.crx=.12+.06*kp;P.hx=.05}
  else if(st===1){P['s'+sd]=-1.25-.4*k;P['e'+sd]=-1.85*(1-kp);P.cry=sg*.55*k;P.pry=sg*.25*k;P.crx=.16+.1*kp;P.hR=.35*kp;P.kR=.15+.25*(1-kp);P.hL=-.45*kp;P.kL=.5*kp}
  else if(st===2){P['s'+sd]=-1.35*Math.min(1,.4+kp);P['s'+sd+'z']=.95*Math.min(1,.3+kp)-(k<0?.2:0);P['e'+sd]=-1.55;P.cry=sg*(k<0?.35*k:.75*k);P.pry=sg*.2*k;P.crx=.18;P.hy=sg*.2*kp}
  else{const lo=k<0?-k/.35:0;P['s'+sd]=k<0?.35:.35-2.85*kp;P['e'+sd]=-1.6+.9*kp;P.crx=.35*lo-.22*kp;P.cry=sg*.3*kp;P.py=-.16*lo+.1*kp;P.kL=P.kR=.9*lo+.1;P.hL=-.6*lo-.15*kp;P.hR=-.4*lo+.2*kp;P.aL=P.aR=-.3*lo;P.hx=-.25*kp}
  return P}
 if(a.two){stance();const m=st%2?-1:1,E=x=>x*x*(3-2*x),mir=o=>{const r={};for(const k_ in o){let v=o[k_];if(m<0){if(k_==='cry')v=-v;if(k_==='sLz'||k_==='sRz')v=-v}r[k_]=v}if(m<0){const t_=r.sLz;r.sLz=r.sRz;r.sRz=t_}return r};
  const T=mir(LMB.T),Bt=mir(LMB.Bt),N=LMB.N,mixP=(A,Bq,e)=>{for(const k_ of new Set([...Object.keys(A),...Object.keys(Bq)]))P[k_]=(A[k_]||0)+((Bq[k_]||0)-(A[k_]||0))*e};
  if(q<.3)mixP(N,T,E(q/.3));else if(q<.5)mixP(T,Bt,E((q-.3)/.2));else if(q<.62)mixP(Bt,Bt,1);else mixP(Bt,N,E((q-.62)/.38));
  P.hL=-.32-(q>.3&&q<.62?.2:0);P.kL=.35+(q>.3&&q<.62?.25:0);P.kR=.4;return P}
 const sw=st%3;guardO();stance();
 if(sw===0){P['s'+sd]=k<0?-2.9*-k/.35:-2.9+3.4*kp;P['s'+sd+'z']=k<0?.3:.3-.6*kp;P['e'+sd]=-.25;P.cry=sg*(k<0?-.3:.45*kp);P.crx=(k<0?-.12:.3*kp)+.05}
 else if(sw===1){P['s'+sd]=-1.45;P['s'+sd+'z']=k<0?1.1:1.1-1.6*kp;P['e'+sd]=-.35;P.cry=sg*(k<0?-.5*-k/.35:-.5+1.3*kp);P.pry=P.cry*.35;P.crx=.15}
 else{P['s'+sd]=k<0?-3.0:-3.0+3.6*kp;P['e'+sd]=k<0?-.9:-.2;P.crx=k<0?-.25:.5*kp;P.py=k<0?-.12:.06*kp;P.kL=P.kR=k<0?.7:.3;P.hL=k<0?-.5:-.2;P.hx=.15*kp}
 return P}
function swingWp(sd,k){hpmp();if(PIT.cd)return;const W=k?ITEMS[k].wp:FIST;
 if(pl.act){if(pl.act.k==='punch'||pl.act.k==='swing'){if(pl.act.t<pl.act.dur*.6)return}else return}
 const two=k&&hcls(k)==='2h',now=performance.now()/1000,cmb=now-CMB.t<1.1&&CMB.n>0,du=(W.dur||.55)*(cmb?.82:1);
 const nowC=performance.now()/1000;pl.chn=nowC-(pl.chT||0)<1.05?(pl.chn||0)+1:1;pl.chT=nowC;const st=(pl.chn-1)%4;
 pl.act={k:k?'swing':'punch',two,st,side:k?sd:(st===0||st===2?'L':'R'),t:0,dur:du*(st===3?1.18:1),touch:du*(k?.58:.45),fired:0,fn:()=>{if(k==='taser')sparkFx(pl.x+Math.sin(pl.ry)*.75,pl.y+1.15,pl.z+Math.cos(pl.ry)*.75,.55);if(!a3whoosh(k))nz(two?.3:k?.18:.1,two?900:k?1400:1800,two?200:300,1,two?.07:.05);hitWp(W,k)}}}
function floatTxt(x,y,z,txt,col,big){const tx=cvTex(128,64,(c)=>{c.font=`900 ${big?44:36}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineWidth=7;c.strokeStyle='#000';c.strokeText(txt,64,34);c.fillStyle=col||'#fff';c.fillText(txt,64,34)});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthTest:false}));s.scale.set(big?1.6:1.1,big?.8:.55,1);s.position.set(x+(Math.random()-.5)*.4,y,z);s.renderOrder=20;scene.add(s);FTX.push({s,t:0,v:big?1.4:1})}
// ⚡ 전기충격기 스파크
const SPK=[];let SPKG=null;
function sparkFx(x,y,z,sc){sc=sc||1;if(!SPKG)SPKG=cvTex(64,64,(c)=>{const g=c.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(140,230,255,.85)');g.addColorStop(1,'rgba(60,120,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
 const G=new THREE.Group();G.position.set(x,y,z);const n=6,pos=new Float32Array(n*5*2*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const ln=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:0xbff4ff,transparent:true,blending:THREE.AdditiveBlending,depthTest:false}));ln.renderOrder=21;G.add(ln);
 const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:SPKG,transparent:true,blending:THREE.AdditiveBlending,depthTest:false}));gl.scale.setScalar(.9*sc);gl.renderOrder=21;G.add(gl);scene.add(G);SPK.push({G,ln,gl,geo,n,sc,t:0,life:.38*Math.max(.7,sc)})}
function sparkTick(dt){for(let i=SPK.length-1;i>=0;i--){const s_=SPK[i];s_.t+=dt;const a=s_.geo.attributes.position.array;let k=0;
  for(let b=0;b<s_.n;b++){const th=Math.random()*6.28,ph=(Math.random()-.5)*2.4,L=(.35+Math.random()*.45)*s_.sc;let px=0,py=0,pz=0;for(let j=0;j<5;j++){const f=(j+1)/5,nx=Math.cos(th)*Math.cos(ph)*L*f+(Math.random()-.5)*.12*s_.sc,ny=Math.sin(ph)*L*f+(Math.random()-.5)*.12*s_.sc,nz_=Math.sin(th)*Math.cos(ph)*L*f+(Math.random()-.5)*.12*s_.sc;a[k++]=px;a[k++]=py;a[k++]=pz;a[k++]=nx;a[k++]=ny;a[k++]=nz_;px=nx;py=ny;pz=nz_}}
  s_.geo.attributes.position.needsUpdate=true;const q=1-s_.t/s_.life;s_.ln.material.opacity=q*(Math.random()<.25?.3:1);s_.gl.material.opacity=q*(.6+Math.random()*.4);s_.gl.scale.setScalar((.7+Math.random()*.5)*s_.sc);
  if(s_.t>=s_.life){scene.remove(s_.G);s_.geo.dispose();s_.ln.material.dispose();s_.gl.material.dispose();SPK.splice(i,1)}}}
function ftxTick(dt){sparkTick(dt);for(let i=FTX.length-1;i>=0;i--){const f=FTX[i];f.t+=dt;f.s.position.y+=dt*f.v;f.s.material.opacity=Math.max(0,1-f.t/.9);if(f.t>.9){scene.remove(f.s);f.s.material.map.dispose();f.s.material.dispose();FTX.splice(i,1)}}}
function comboHud(n,fin){let e=$('p4combo');if(!e){e=document.createElement('div');e.id='p4combo';e.className='p4ui';e.style.cssText='position:fixed;right:16%;top:34%;font:900 34px sans-serif;color:#ffd23a;text-shadow:3px 3px 0 #c8323a,0 0 12px #000;pointer-events:none;z-index:30;transform:rotate(-8deg);transition:opacity .4s';document.body.appendChild(e)}
 e.innerHTML=fin?`${n} HIT<br><span style="font-size:24px;color:#fff">💥 피니시!</span>`:`${n} HIT!`;e.style.opacity=1;e.style.transform=`rotate(-8deg) scale(${1+Math.min(.6,n*.08)})`;clearTimeout(comboHud.t);comboHud.t=setTimeout(()=>{e.style.opacity=0},900)}
function impact(x,y,z,dmg,fin){HSTOP=fin?.16:.075;SHK=fin?.28:.13;pl.rec=fin?.3:.2;pl.recS=pl.act&&pl.act.side||'R';{const L_=Math.hypot(x-pl.x,z-pl.z)||1;kbPush(pl,-(x-pl.x)/L_*(fin?.22:.12),-(z-pl.z)/L_*(fin?.22:.12))}const shd=B3.on&&B3.shield&&DF&&DF.k==='jang'&&Math.hypot(x-DF.x,z-DF.z)<.8;if(!shd){floatTxt(x,y+1.9,z,'-'+dmg,fin?'#ff4040':'#ffffff',fin);floatTxt(x,y+1.2,z,fin?'💥':'✸','#ffd23a')}if(A3.wk==='taser'){sparkFx(x,y+1.15,z,fin?1.6:1.2);setTimeout(()=>sparkFx(x+(Math.random()-.5)*.3,y+.8+Math.random()*.6,z+(Math.random()-.5)*.3,.8),90)}if(!a3hit(x,y,z,A3.wk,fin)){B.tone('square',fin?110:180,fin?50:90,fin?.22:.1,fin?.09:.06);sfx('thud')}const f=$('p4hurt');if(fin&&f){f.style.background='radial-gradient(ellipse at center,#0000 50%,#ffffff60)';f.classList.remove('on');void f.offsetWidth;f.classList.add('on');setTimeout(()=>f.style.background='',450)}}
// 🤕 v411: 인체 공학적 쓰러짐 · 넉다운 모션 (무릎 꿇고 앞으로 · 비틀대다 뒤로 · 회전하며 옆으로 · 주저앉았다 뒤로 · 날아가 떨어짐 · 넘어졌다 일어나기)
const KOD=[];let LASTHIT={k:null,t:0};
const kE=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function kodPose(ty,t,side){const P={};let rx=0,rz=0,ryA=0,dy=0,back=0,land=99;const sd=side||1;
 if(ty==='kneelF'){const a=kE(t/.3),b=kE((t-.8)/.42),nb=1-b;land=1.22;
  Object.assign(P,{py:-.45*a*nb,hL:-1.15*a*nb-.1*b,hR:-1.15*a*nb-.1*b,kL:1.95*a*nb+.15*b,kR:1.95*a*nb+.15*b,aL:-.4*a*nb,aR:-.4*a*nb,crx:.3*a*nb+.15*b,hx:.5*a*nb-.35*b,sL:.25*a*nb-2.5*b,sR:.25*a*nb-2.2*b,eL:-.25-.2*b,eR:-.25,sLz:.12+.4*b,sRz:.12+.5*b});
  if(t>.3&&t<.8)P.hx+=.06*Math.sin(t*14);rx=1.5*b;back=-.25*b;dy=-.42*a*nb}
 else if(ty==='back'){const s=kE(t/.28),c=kE((t-.24)/.24),d=kE((t-.46)/.4);land=.86;
  Object.assign(P,{crx:-.45*s*(1-d)-.1*d,hx:-.35*s+.3*d,sL:-2.3*s*(1-d)-2.6*d,sR:-1.6*s*(1-d)-2.4*d,sLz:.4*s+.5*d,sRz:.3*s+.6*d,eL:-.4,eR:-.4,hR:.45*s*(1-c)-1.0*c*(1-d)-.35*d,kR:.5*s*(1-c)+1.3*c*(1-d)+.35*d,hL:-.2*s-1.0*c*(1-d)-.3*d,kL:1.3*c*(1-d)+.4*d,py:-.32*c*(1-d)});
  back=.55*s+.35*d;rx=-1.55*d;dy=-.25*c*(1-d)}
 else if(ty==='spin'){const s=kE(t/.5),c=kE((t-.42)/.42);land=.84;
  Object.assign(P,{cry:.7*s*(1-c),crx:.1,sL:-2.5*s,sR:-.7*s-1.2*c,sLz:.8*s,sRz:.3,eL:-.3,eR:-.5,hL:-.6*s,kL:.9*s,hR:.2*s,kR:.3,py:-.2*s*(1-c),hx:-.3*s});
  ryA=2.7*s*sd;rz=1.5*c*sd;back=.4*s;dy=-.2*s*(1-c)}
 else if(ty==='kneelB'){const a=kE(t/.32),b=kE((t-1)/.4),nb=1-b;land=1.4;
  Object.assign(P,{py:-.45*a*nb,hL:-1.15*a*nb-.25*b,hR:-1.15*a*nb-.25*b,kL:1.95*a*nb+.25*b,kR:1.95*a*nb+.25*b,aL:-.4*a*nb,aR:-.4*a*nb,crx:(.32+.05*Math.sin(t*5))*a*nb-.1*b,hx:.65*a*nb+.25*b,sL:.3*a*nb-2.2*b,sR:.3*a*nb-2*b,sLz:.15+.55*b,sRz:.15+.55*b,eL:-.3,eR:-.3});
  rx=-1.52*b;dy=-.42*a*nb;back=.2*b}
 else if(ty==='launch'){const u=Math.min(1,t/.55),l=kE((t-.55)/.3);land=.55;
  Object.assign(P,{sL:-2.6*(1-l)-2.4*l,sR:-2.2,sLz:.8,sRz:.7,eL:-.4,eR:-.4,hL:-.8*(1-l)-.3*l,kL:.9*(1-l)+.3*l,hR:-.3,kR:.5,crx:-.3,hx:-.4*(1-l)+.3*l});
  dy=Math.sin(u*Math.PI)*1.1;back=2.3*u+.45*l;rx=t<.55?-1.9*u:-1.57}
 else if(ty==='trip'){const a=kE(t/.22),h=t<.95?0:kE((t-.95)/.3),nh=1-h;land=.22; // 다리 걸려 넘어졌다가 일어나기
  Object.assign(P,{hL:-1.3*a*nh-1.6*h,hR:-.6*a*nh-1.5*h,kL:.5*a*nh+2.2*h,kR:.3*a*nh+2.1*h,sL:-2*a*nh-.8*h,sR:-2.4*a*nh-.8*h,sLz:.6*a*nh+.18*h,sRz:.6*a*nh+.18*h,eL:-.4,eR:-.4,crx:-.2*a*nh+.42*h,hx:.4*a*nh-.25*h,py:-.36*h*(t<1.25?1:0)});
  rx=-1.5*a*nh;back=.35*a;if(t>1.25){const g=kE((t-1.25)/.2);P.py=-.36*(1-g);P.hL=-1.6*(1-g);P.hR=-1.5*(1-g);P.kL=2.2*(1-g);P.kR=2.1*(1-g);P.crx=.42*(1-g)}}
 return{P,rx,rz,ryA,dy,back,land}}
function koDrop(g,o){if(!g)return null;o=o||{};const u=g.userData;g.rotation.order='YXZ';kodStop(g);
 let ty=o.ty;if(!ty){const rec=performance.now()-LASTHIT.t<600;ty=rec&&LASTHIT.k?LASTHIT.k:['kneelF','back','spin','kneelB','back','kneelF'][Math.random()*6|0]}
 const K={g,u,ty,t:0,x0:g.position.x,y0:g.position.y,z0:g.position.z,ry:g.rotation.y,keep:o.keep,life:o.life||3,done:o.done,landed:0,side:Math.random()<.5?1:-1,o:o.obj,dur:o.dur||0};KOD.push(K);return ty}
function koTrip(o,ty){if(!o||!o.g||o.ko)return;const g=o.g;if(KOD.some(K=>K.g===g))return;g.rotation.order='YXZ';const dur=ty==='trip'?1.5:1.6;o.flinch=Math.max(o.flinch||0,dur);o.fl0=o.flinch;o.big=false;o.wind=0;o.stk=0;if(o.warn)o.warn.visible=false;
 KOD.push({g,u:g.userData,ty:ty||'trip',t:0,x0:g.position.x,y0:g.position.y,z0:g.position.z,ry:g.rotation.y,keep:1,life:99,o,dur,landed:0,side:1})}
function kodStop(g){for(let i=KOD.length-1;i>=0;i--)if(KOD[i].g===g){const K=KOD[i];KOD.splice(i,1);g.rotation.x=0;g.rotation.z=0;if(K.u&&K.u.rig)K.u.cur=null}}
function kodTick(dt){for(let i=KOD.length-1;i>=0;i--){const K=KOD[i],g=K.g;if(!g.parent){KOD.splice(i,1);continue}K.t+=dt;
  if(K.o){if(K.o.ko&&K.ty==='trip'){K.ty='back';K.dur=0;K.keep=0}if(K.dur&&K.t>=K.dur){KOD.splice(i,1);g.rotation.x=0;g.rotation.z=0;if(K.o)K.o.flinch=0;continue}K.x0=K.o.x;K.z0=K.o.z;if(K.o.g&&K.t<.05)K.y0=g.position.y}
  const R=kodPose(K.ty,K.t,K.side),fx=Math.sin(K.ry),fz=Math.cos(K.ry);
  if(K.u.rig)setPose(K.u,R.P,Math.min(1,dt*16));else{const U=K.u;const kn=Math.max(0,-(R.P.py||0))/.45;if(U.legL){U.legL.rotation.x=kn>.05?1.35*kn:(R.P.hL||0);U.legR.rotation.x=kn>.05?1.35*kn:(R.P.hR||0)}if(U.armL){U.armL.rotation.x=R.P.sL||0;U.armR.rotation.x=R.P.sR||0;U.armL.rotation.z=-(R.P.sLz||0)*.8;U.armR.rotation.z=(R.P.sRz||0)*.8}if(U.head)U.head.rotation.x=R.P.hx||0}
  const ly=R.landed;let bounce=0;if(K.t>=R.land&&!K.landed){K.landed=1;const lx=g.position.x,lz=g.position.z;try{smokeFx(lx,K.y0+.1,lz,0x8a8070,.4);ringFx(lx,K.y0,lz,1.6,.3,0xd8c8a0)}catch(_){}B.tone('sine',90,40,.35,.12);nz(.25,900,120,.8,.06);SHK=Math.max(SHK,.18)}
  if(K.landed&&K.t-R.land<.35)bounce=Math.sin((K.t-R.land)/.35*Math.PI)*.07*(1-(K.t-R.land)/.35);
  const rx=R.rx+(R.rx>0?-bounce:R.rx<0?bounce:0);
  g.position.set(K.x0-fx*R.back,K.y0+R.dy+(K.u.rig?0:0),K.z0-fz*R.back);g.rotation.set(rx,K.ry+R.ryA,R.rz);
  if(!K.keep&&K.t>K.life){const s=Math.max(0,1-(K.t-K.life)/.5);g.position.y=K.y0-.5*(1-s);if(s<=0){KOD.splice(i,1);if(g.parent)g.parent.remove(g);K.done&&K.done()}}}}
// 🦵 앉아 약발 · 앉아 다리걸기 · 앉기→점프→R 용권선풍각
function skTargets(r,arc){const fx=Math.sin(pl.ry),fz=Math.cos(pl.ry),L=[];const add=(o,y,k)=>{const dx=o.x-pl.x,dz=o.z-pl.z,d=Math.hypot(dx,dz);if(d>r||Math.abs((y||0)-pl.y)>1.9)return;if(arc<6&&d>.35&&(dx*fx+dz*fz)/d<Math.cos(arc/2))return;L.push({o,k,d})};
 if(S.zone==='plaza'){if(DF&&!DF.ko&&!DF.thrown)add(DF,DF.g.position.y,'df');for(const g of GR)if(!g.ko)add(g,g.g.position.y,'gr');for(const s of SW)add(s,s.g?s.g.position.y:0,'sw');for(const a of AGS)if(a.st!=='ko'&&a.g.visible)add(a,0,'ag');for(const w of PW)if(w.thug&&w.beef)add(w,0,'th')}
 for(const n of NPCS)if(/^b\d$/.test(n.id)&&n.here!==false&&n.g.visible&&!bst().ko[n.id])add(n,n.y,'bl');L.sort((a,b)=>a.d-b.d);return L}
function skDmg(T,dmg,kd,fin){const o=T.o,dx=o.x-pl.x,dz=o.z-pl.z,dd=Math.hypot(dx,dz)||1,fx=dx/dd,fz=dz/dd,y=o.g&&o.g.position?o.g.position.y:(o.y||0);impact(o.x,y,o.z,dmg,!!fin);const m=kd?1.1:.3;
 const boss=T.k==='df'&&(DF.kind==='hzboss'||DF.mb||DF.kind==='b3'||DF.kind==='boss');
 if(kd)LASTHIT={k:kd==='launch'?'launch':'back',t:performance.now()};
 if(T.k==='df'){const ws=DF.wind;if(boss&&(ws>0||DF.raise>0||DF.stk>0)){floatTxt(DF.x,y+2.3,DF.z,'💢','#ffb040');dfHit(dmg);return}kbPush(DF,fx*m,fz*m);DF.hs=-(DF.hs||1);DF.kbx=fx;DF.kbz=fz;DF.flinch=kd&&boss?.7:.35;DF.fl0=DF.flinch;DF.big=false;DF.wind=0;const d=DF;dfHit(dmg);if(kd&&!boss&&DF===d&&!d.ko&&d.g.userData)koTrip(d,'trip');return}
 if(T.k==='gr'){kbPush(o,fx*m,fz*m);o.flinch=.35;o.fl0=.35;o.big=false;o.wind=0;gruntHit(o,dmg);if(kd&&GR.indexOf(o)>=0)koTrip(o,'trip');return}
 if(T.k==='sw'){kbPush(o,fx*m,fz*m);o.flinch=.35;o.fl0=.35;o.wind=0;swatHit(o,dmg);if(kd&&SW.indexOf(o)>=0)koTrip(o,'trip');return}
 if(T.k==='ag'){agentHit(o,dmg,!!kd);return}if(T.k==='th'){thugHit(o,dmg,!!kd);return}
 if(T.k==='bl'){kbPush(o,fx*m,fz*m);o.flinch=.4;o.fl0=.4;o.wind=0;bullyHit(o,dmg)}}
function crouchAtk(sd){hpmp();if(PIT.cd||pl.kneel>0)return;
 if(sd==='R'){if(pl.act&&!(pl.act.k==='ckick'&&pl.act.t>pl.act.dur*.5))return;pl.act={k:'ckick',t:0,dur:.26,touch:.09,fired:0,fn:()=>{nz(.08,2200,600,1,.04);if(Math.random()<.5)a3kiai('kick');const T=skTargets(1.75,1.6)[0];if(T){skDmg(T,1,null,false);CMB.n++;CMB.t=performance.now()/1000;if(CMB.n>=2)comboHud(CMB.n,false)}}};return}
 if(pl.act)return;if(S.mp<12){B.tip(`💨 기력 부족 — 다리걸기는 기력 12 (지금 ${Math.floor(S.mp)})`,1400);return}S.mp-=12;drawOrbs();
 a3kiai('sweep');pl.act={k:'sweep',t:0,dur:.6,touch:.24,fired:0,fn:()=>{nz(.28,700,200,1.2,.07);B.tone('triangle',200,90,.25,.05);try{dustBurst(pl.x,pl.y,pl.z,1.2)}catch(_){}ringFx(pl.x,pl.y,pl.z,2.3,.3,0xffd080);const T=skTargets(2.25,6.3);T.forEach(t=>skDmg(t,2,'trip',true));if(T.length)floatTxt(pl.x,pl.y+2.2,pl.z,'다리걸기!','#ffd23a',1)}}}
function tatsu(){if(S.mp<25){B.tip(`💨 기력 부족 — 용권선풍각은 기력 25 (지금 ${Math.floor(S.mp)})`,1600);return}S.mp-=25;drawOrbs();pl.sqJ=0;pl.vy=0;
 pl.act={k:'tatsu',t:0,dur:1.6,touch:99,fired:1,ht:.05,n:0,hitL:new Set(),air:pl.y-groundAt(pl.x,pl.z,pl.y)>.5,mx:Math.sin(pl.ry)*.6,mz:Math.cos(pl.ry)*.6};a3kiai('tatsu');B.tone('sawtooth',300,900,.3,.06);nz(.5,600,2400,1.4,.06)}
function tatsuTick(a,dt){const K_=B.keys,j_=B.joy,yw=B.P.yaw;let f_=(K_.KeyW||K_.ArrowUp?1:0)-(K_.KeyS||K_.ArrowDown?1:0)-j_.y,s_=(K_.KeyD||K_.ArrowRight?1:0)-(K_.KeyA||K_.ArrowLeft?1:0)+j_.x;const l_=Math.hypot(f_,s_);if(l_>1){f_/=l_;s_/=l_}const ix=-Math.sin(yw)*f_+Math.cos(yw)*s_,iz=-Math.cos(yw)*f_-Math.sin(yw)*s_,im=Math.hypot(ix,iz);
 if(im>.12){a.mx=(a.mx||0)+(ix/Math.max(1,im)-(a.mx||0))*Math.min(1,dt*10);a.mz=(a.mz||0)+(iz/Math.max(1,im)-(a.mz||0))*Math.min(1,dt*10)}else{a.mx=(a.mx||0)*Math.max(0,1-dt*4);a.mz=(a.mz||0)*Math.max(0,1-dt*4)}
 safeMove(pl,a.mx*5.6*dt,a.mz*5.6*dt);const gy=groundAt(pl.x,pl.z,pl.y),hh=pl.y-gy,TH=.32;pl.g=false;pl.vy=0;
 if(a.n>=5&&a.t>a.lowT+.9){pl.y=Math.max(gy,pl.y-3.5*dt)}
 else if(!a.air&&a.t<.14)pl.y+=Math.max(0,gy+TH+.12-pl.y)*Math.min(1,dt*14);
 else{const v=a.air&&hh>TH+.4?Math.min(7,2+a.t*14):0;pl.y=v?Math.max(gy+TH,pl.y-v*dt):pl.y+(gy+TH-pl.y)*Math.min(1,dt*8)}
 const low=pl.y-gy<.85;if(low&&a.lowT==null){a.lowT=a.t;a.dur=Math.min(1.9,a.t+1.05)}
 if((a.sd=(a.sd||0)-dt)<=0){a.sd=.04;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0x9fe8ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));const an=a.t*24;s.position.set(pl.x+Math.sin(pl.ry+an)*.95,pl.y+1.05,pl.z+Math.cos(pl.ry+an)*.95);s.scale.setScalar(.55);fxAdd(s,t=>{if(t>.25)return false;s.material.opacity=.8*(1-t/.25);s.scale.setScalar(.55*(1+t*2))})}
 if(low)a.ht-=dt;if(low&&a.ht<=0&&a.n<5){a.ht=.17;a.n++;const fin=a.n===5;nz(.1,2600,900,1,.05);const T=skTargets(1.95,6.3);T.forEach(t=>skDmg(t,1,fin?'launch':null,fin));if(T.length&&a.n===1)ringFx(pl.x,pl.y+.9,pl.z,2,.25,0x9fe8ff)}}

function b3PunchValve(r){if(!(B3.on&&B3.ph===2&&B3.shield))return false;const fx=Math.sin(pl.ry),fz=Math.cos(pl.ry);for(let i=0;i<B3.valves.length;i++){const v=B3.valves[i];if(v.shut)continue;const dx=X(v.x)-pl.x,dz=v.z-pl.z,d=Math.hypot(dx,dz);if(d<r&&(d<.6||(dx*fx+dz*fz)/d>.2)){b3Valve(i);return true}}return false}
function hitWp(W,k){A3.wk=k;const fx=Math.sin(pl.ry),fz=Math.cos(pl.ry);if(b3PunchValve((W.r||1.4)+.9))return;let best=null,bd=W.r+(CMB.n>0?.4:0);
 const chk=(x,y,z,o)=>{const dx=x-pl.x,dz=z-pl.z,d=Math.hypot(dx,dz);if(d>bd||Math.abs(y-pl.y)>1.6)return;if(d>.3&&(dx*fx+dz*fz)/d<.25)return;bd=d;best=o};
 for(const n of NPCS){if(n.here===false||!n.g.visible||(n.pz?S.zone!=='plaza':S.zone==='plaza'))continue;if(/^b\d$/.test(n.id)&&bst().ko[n.id])continue;chk(n.x,n.y,n.z,{n,o:n})}
 if(S.zone==='plaza'){for(const w of PW)chk(w.x,0,w.z,{w,o:w});if(DF)chk(DF.x,DF.g.position.y,DF.z,{df:1,o:DF});for(const a of AGS)if(a.st!=='ko'&&a.g.visible)chk(a.x,0,a.z,{ag:a,o:a});for(const s of SW)chk(s.x,0,s.z,{sw:s,o:s});for(const g of GR)chk(g.x,g.g.position.y,g.z,{gr:g,o:g});for(const c of HTC)if(HT.in&&!c.broken)chk(c.x,c.y,c.z,{crate:c,o:c})}else for(const e of EXT){if(e.g&&e.g.visible)chk(e.x,e.y||0,e.z,{e,o:e})}
 if(!best){carBash(W);return}
 const now=performance.now()/1000;if(CMB.tgt===best.o&&now-CMB.t<1.1)CMB.n++;else CMB.n=1;CMB.tgt=best.o;CMB.t=now;if(CMB.n%3===0){const m0=S.mp;S.mp=Math.min(100,S.mp+10);if(S.mp>m0){drawOrbs();floatTxt(pl.x,pl.y+2.4,pl.z,'⚡+10','#7fd0ff');if(m0<80&&S.mp>=80)B.tip('⚡ 기력 80! 점프 중 L+R → 공중 내려찍기',2200);else if(m0<30&&S.mp>=30)B.tip('⚡ 기력 30! 적에게 붙어서 L+R → 업어치기',2200)}}const fin=CMB.n>=4&&CMB.n%4===0,dmg=W.dmg*(fin?2:1)*(setOn('dobok')?1.2:1);
 if(bd>.9)kbPush(pl,fx*.42,fz*.42,1)
 const kb=(o,m)=>{if(fin)LASTHIT={k:Math.random()<.5?'back':'spin',t:performance.now()};else LASTHIT={k:null,t:0};kbPush(o,fx*m,fz*m);o.big=fin||!!(pl.act&&pl.act.st===3&&CMB.n>=3);o.fl0=o.big?1.1:.4;o.hs=-(o.hs||1);o.kbx=fx;o.kbz=fz;if(W.stun){o.fl0=W.stun;o.big=false;floatTxt(o.x,1.9,o.z,'⚡ 찌릿!','#ffe060');B.tone('sawtooth',1800,600,.25,.04)}};if(best.crate){crateBreak(best.crate);return}const ox=best.o.x,oz=best.o.z,oy=best.o.y!=null?best.o.y:(best.o.g&&best.o.g.position?best.o.g.position.y:0);{let mt='flesh';const g_=best.gr;if(g_){if(g_.dr)mt='metal';else if(g_.shield&&!(g_.stk>0||g_.wind>0)){const dx=pl.x-g_.x,dz=pl.z-g_.z,L_=Math.hypot(dx,dz)||1;if((Math.sin(g_.ry)*dx+Math.cos(g_.ry)*dz)/L_>.35&&dmg<3)mt='metal'}}else if(best.sw)mt='armor';A3.mat=mt}impact(ox,oy,oz,dmg,fin);if(CMB.n>=2)comboHud(CMB.n,fin);
 if(best.sw){kb(best.sw,fin?1.5:.3);best.sw.flinch=best.sw.fl0;best.sw.wind=0;swatHit(best.sw,dmg);return}
 if(best.gr){const ws=best.gr.wind;kb(best.gr,fin?1.5:.4);best.gr.flinch=best.gr.fl0;best.gr.wind=0;armorHit(best.gr,ws,fin);gruntHit(best.gr,dmg);return}
 if(best.df){const ws=DF.wind;if((DF.kind==='hzboss'||DF.mb||DF.kind==='b3')&&(ws>0||DF.raise>0||DF.stk>0)){floatTxt(DF.x,DF.g.position.y+2.3,DF.z,'💢','#ffb040');dfHit(dmg);return}kb(DF,fin?2:.5);DF.flinch=DF.fl0;DF.wind=0;armorHit(DF,ws,fin);dfHit(dmg);return}
 if(best.ag){kb(best.ag,fin?2:.5);agentHit(best.ag,dmg,fin);return}
 if(best.n){const n=best.n;if(/^b\d$/.test(n.id)){kb(n,fin?2:.5);n.flinch=n.fl0;n.wind=0;bullyHit(n,dmg);return}kb(n,.6);if(n.g){n.g.position.x=n.x;n.g.position.z=n.z}assault(n.name.replace(/^\S+\s/,''),n.id,n)}
 else if(best.w){if(best.w.thug){thugHit(best.w,dmg,fin);return}best.w.sp=(best.w.sp||1.5)*2.4;kb(best.w,.6);assault('지나가던 시민')}
 else if(best.e){const e=best.e;e.flee=3;e.sp=3.48;kb(e,.6);assault('승객')}}
function inFight(){if(S.zone!=='plaza')return false;if(SW.length||GR.length)return true;if(S.pz&&S.pz.bk&&S.pz.bk.fight)return true;if(DF)return true;for(const a of AGS)if((a.st==='chase'||a.st==='alert')&&Math.hypot(a.x-pl.x,a.z-pl.z)<10)return true;return false}
function assault(who,id,n){if(n&&n.hxHit&&n.hxHit())return;B.tip(`😖 ${who}: “아야!! 지금 뭐 하는 거예요?!”`,2000);S.sk.good=Math.max(0,(S.sk.good||0)-20);
 if(S.zone==='plaza'){if(id==='po'||id==='yn'){addWanted(1,'경찰관 폭행');policeDuel(NP[id]);return}
  if(n)setTimeout(()=>fightBack(n,who),350);if(inHarlem()){saveS();return}
  addWanted(1,'시민 폭행');if(!poChase&&!DF){busted(null,'🚨 폭행 신고!','시민을 때렸어요 — 경찰이 달려와요!');sfx('whistle');poChase={t:16}}else if(poChase)poChase.t=16}
 else{S.star=Math.min(5,(S.star||0)+2);busted(null,'🚨 폭행!',id==='gd'?'경비원을 때렸어요 — 지원 요청!':'역 안에서 폭행 — 경비가 달려와요!');startChase(id==='gd'?'이 녀석이! 순순히 잡혀!':'폭행범이다! 거기 서!')}saveS()}
const BHP=8;
function bst(){const d=Math.floor(((S.t||0)-6*60)/1440);if(!S.pz.bk||S.pz.bk.day!==d)S.pz.bk={day:d,hp:{b0:BHP,b1:BHP,b2:BHP},ko:{},fight:0};return S.pz.bk}
const bAll=()=>{const b=bst();return b.ko.b0&&b.ko.b1};
const armedNow=()=>['L','R'].some(s=>hands()[s]&&ITEMS[hands()[s]]&&ITEMS[hands()[s]].wp);
function bullyAmbush(){const b=bst();b.fight=1;b.amb=1;pl.pose=null;pl.act=null;sfx('busted');
 for(const[i,o]of[[0,[-2.2,1.2]],[1,[2.2,1.2]]]){const n=NP['b'+i];if(n&&!b.ko['b'+i]){n.x=pl.x+o[0];n.z=pl.z+o[1];n.here=true;n.atk=1.2+i*.4}}
 if(!armedNow()){say(NP.b0,[['😠','불량배','어이~ 여기 우리 구역인 거 몰라? 자릿세 내고 자야지. 맨손으로 뭘 어쩌게?',[['😣 (어쩔 수 없다…)',()=>bullyRob()],['🏃 도망친다!',()=>{B.tip('🏃 뛰어! 불량배들이 쫓아와요 — 멀리 도망치면 포기해요 (무기가 있으면 싸울 수 있어요)',3000)}]]]]);return}
 B.tip('😠 “어이, 여기 우리 구역이야. 자릿세 내고 자라~” — 불량배 둘에게 둘러싸였어요! 무기로 싸워요 (❗ 뜨면 물러서거나 방패로 막기)',3800)}
function bullyRob(){const b=bst();b.fight=0;let msg;
 if(S.money>0){const lost=Math.min(S.money,Math.max(300,Math.ceil(S.money*.3)));S.money-=lost;S.pz.robbed=(S.pz.robbed||0)+lost;msg=`가진 돈 ${lost.toLocaleString()}원을 뺏겼어요…`}
 else if(S.wear.top==='hood'){S.wear.top='run';S.pz.hoodTaken=1;refreshAv();msg='돈이 없다고… 낡은 후드티를 벗겨 갔어요! (다시 런닝 차림)'}
 else msg='털 게 없다며 몇 대 쥐어박고 갔어요…';
 S.hp=Math.max(25,S.hp);busted(null,'😵 졌다…',msg);fadeDo('😵 …정신을 차려 보니 불량배들은 사라졌어요','',()=>{passTime(60);for(let i=0;i<2;i++){const n=NP['b'+i];if(n){n.x=n.hx??n.x;n.z=n.hz??n.z}}saveS()},900)}
function bullyHit(n,dmg){const b=bst();if(b.ko[n.id])return;if(!b.fight){b.fight=1;B.tip('😠 “이게 감히?! 얘들아, 손 좀 봐 주자!” — 결투 시작!',2400);sfx('busted')}b.hp[n.id]-=dmg;n.wind=0;n.atk=Math.max(n.atk||0,.8);
 if(b.hp[n.id]<=0){b.ko[n.id]=1;S.money+=300;getPop('💫',n.name.replace(/^\S+\s/,'')+' 쓰러짐!','주머니에서 300원이 떨어졌어요');S.sk.run=(S.sk.run||0)+15;
  if(bAll()){b.fight=0;setTimeout(()=>{getPop('🏆','불량배 소탕!','오늘 밤 공원은 안전해요');B.tip('🏆 불량배 둘을 모두 쓰러뜨렸어요! 오늘 밤엔 벤치에서 편히 잘 수 있어요',3000);
   if(S.pz.hoodTaken){S.pz.hoodTaken=0;S.wear.top='hood';refreshAv();setTimeout(()=>B.tip('🧥 뺏겼던 후드티를 되찾았어요!',2400),1600)}
   if(S.pz.kim0&&!S.pz.bagBack&&!has('bag')){addItem('bag',1,true);B.tip('🛌 쓰러진 불량배 옆에서 김씨의 침낭을 되찾았어요!',3000)}saveS()},700)}}
 else B.tip(`🥊 ${n.name.replace(/^\S+\s/,'')} — 남은 체력 ${'❤'.repeat(Math.max(0,b.hp[n.id]))}${'🖤'.repeat(BHP-Math.max(0,b.hp[n.id]))}`,1000);saveS()}
function bullyAI(n,dt){const b=bst();if(n.hx==null){n.hx=n.x;n.hz=n.z}if(b.ko[n.id]){n.sleep=true;n.poseP=Object.assign({},FLOORSIT,{hx:.7,crx:.4});if(n.warn)n.warn.visible=false;return}if(!b.fight){if(n.warn)n.warn.visible=false;return}n.sleep=false;n.poseP=null;
 const idx=+n.id[1],ang=pl.ry+Math.PI+(idx-1)*1.3,tx=pl.x+Math.sin(ang)*1.15,tz=pl.z+Math.cos(ang)*1.15;
 const dx=pl.x-n.x,dz=pl.z-n.z,d=Math.hypot(dx,dz);if(d>24||S.zone!=='plaza'){b.fight=0;B.tip('😮‍💨 불량배들이 쫓기를 포기했어요',1800);return}n.ry=Math.atan2(dx,dz);
 if(!n.warn){n.warn=iconTag('❗',1);n.warn.position.y=2.5;n.g.add(n.warn)}
 n.atk=(n.atk||0)-dt;if(n.flinch>0){n.flinch-=dt;n.wind=0;n.walk=0;n.warn.visible=false;n.poseP=reactPose(n,dt);n.rxFix=1;return}if(n.rxFix&&n.g){n.g.rotation.x=0;n.g.rotation.z=0;n.rxFix=0}
 if(n.wind>0){n.wind-=dt;n.walk=0;n.warn.visible=true;n.poseP={sR:.8,eR:-1.4,sL:-1.2,eL:-1.8,crx:-.12,cry:.35,hL:-.3,kL:.3};if(n.wind<=0){n.warn.visible=false;n.poseP={sR:-1.6,eR:-.05,sL:-1.1,eL:-1.8,crx:.28,cry:-.45,pry:-.2,hL:-.45,kL:.45};n.atk=1.5+Math.random()*.9;
   if(d<1.75&&!fading)hurt(10+Math.floor(Math.random()*5),`👊 ${n.name.replace(/^\S+\s/,'')}에게 맞았어요!`,'bully');else B.tone('square',300,200,.06,.02)}return}
 n.warn.visible=false;const ex=tx-n.x,ez=tz-n.z,ed=Math.hypot(ex,ez);
 if(d>1.6&&ed>.3){const sp=3.6+(n.id==='b1'?.5:0);n.x+=ex/ed*sp*dt;n.z+=ez/ed*sp*dt;n.walk=1}else n.walk=0;
 if(d<1.7&&n.atk<=0&&!NPCS.some(o=>o!==n&&o.wind>0)){n.wind=.6}}
function hurt(v,msg,src){hpmp();if(pl.kneel>0||S.pz&&S.pz.go)return;if(v>0&&src!=='cold'){const ad=armDef();if(ad>0)v=Math.max(1,Math.round(v*(1-ad)))}if(src==='hzboss'&&DF&&DF.k&&v>0)try{hitSpark(pl.x,pl.y+1.2,pl.z,parseInt(HZB[DF.k].col.slice(1),16))}catch(_){}if(!(pl.guard||pl.block>0)&&v>=14&&!(pl.kneel>0)&&!pl.pose&&!(pl.act&&pl.act.k==='tatsu')&&!(pl.down>0)&&!DRV){pl.down=1.5;pl.downT=0;pl.act=null}if(!(pl.guard||pl.block>0)&&v>0){pl.hitT=.5;pl.hitS=-(pl.hitS||1);let ax=-Math.sin(pl.ry),az=-Math.cos(pl.ry);const so=DF&&!DF.ko&&Math.hypot(DF.x-pl.x,DF.z-pl.z)<4.5?DF:null;if(so){const L_=Math.hypot(pl.x-so.x,pl.z-so.z)||1;ax=(pl.x-so.x)/L_;az=(pl.z-so.z)/L_;pl.hitF=((-ax)*Math.sin(pl.ry)+(-az)*Math.cos(pl.ry))>0?1:-1}else pl.hitF=1;const m_=Math.min(.75,.38+v*.02);kbPush(pl,ax*m_,az*m_);SHK=Math.max(SHK||0,.12)}if(pl.guard&&!pl.block){const sh=hands().L==='lid';v=Math.max(0,Math.round(v*(sh?.1:.3)));S.mp=Math.max(0,S.mp-4);B.tone('square',700,500,.05,.05);floatTxt(pl.x,pl.y+1.9,pl.z,'🛡️ '+v,'#9fd0ff');msg=null;kbPush(pl,-Math.sin(pl.ry)*.28,-Math.cos(pl.ry)*.28);SHK=.06}else if(pl.block>0){v=Math.round(v*.25);S.mp=Math.max(0,S.mp-5);B.tone('square',900,600,.06,.05);msg='🛡️ 막았다! (피해 '+v+')'}S.hp=Math.max(0,S.hp-v);if(msg&&/🔪|칼|베기|식칼/.test(msg)||src==='blade')a3enemySlash(pl.guard||pl.block>0);if(!a3hurt(pl.guard&&!pl.block||pl.block>0,v>=15)){sfx('thud');B.tone('square',120,70,.15,.07)}const f=$('p4hurt');if(f){f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}if(msg)B.tip(msg,900);drawOrbs();
 if(S.hp<=0){if(src||DF||SW.length||GR.length||(S.zone==='plaza'&&S.pz&&S.pz.bk&&S.pz.bk.fight)){defeat(src||(DF&&DF.kind)||(SW.length?'swat':'bully'));return}S.hp=40;B.tip('💥 정신이 아득해져요…',1500);faint()}}
function drawOrbs(){if(!S)return;hpmp();const h=$('p4oh'),m=$('p4om');if(h)h.classList.toggle('vb',bufOn('b'));if(m)m.classList.toggle('vb',bufOn('c'));if(h){h.querySelector('em').style.height=S.hp+'%';h.querySelector('b').textContent=Math.round(S.hp);h.classList.toggle('low',S.hp<30)}if(m){m.querySelector('em').style.height=S.mp+'%';m.querySelector('b').textContent=Math.round(S.mp)}}
// ✨ 무기 · 주먹 궤적 트레일 (Slash / Motion Trail) — 실제 손끝·무기 끝 위치를 따라 곡선 빛이 그려지고 0.2~0.4초에 걸쳐 사라져요
const TRL={S:[],mesh:null,max:48};const TRC={pipe:0x9fe8ff,bat:0xbff4ff,baton:0x9fd0ff,board:0xffe0a0,chain:0xd0d0ff,knuckle:0xffb040,pglove:0xff5a5a,pgloveL:0xff5a5a,taser:0x6ab8ff,lid:0xd8e0ea};
function trailInit(){const n=TRL.max*4*2,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3));const idx=[];for(let i=0;i<TRL.max*4-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(idx);
 const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.frustumCulled=false;m.renderOrder=19;scene.add(m);TRL.mesh=m}
function trailTick(dt){if(!TRL.mesh)trailInit();if(pl.act&&pl.act.k==='slam'&&(TRL.sd=(TRL.sd||0)-dt)<=0){TRL.sd=.025;const g_=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffc060,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));g_.position.set(pl.x,pl.y+.9,pl.z);g_.scale.set(.9,1.8,1);fxAdd(g_,t=>{if(t>.22)return false;g_.material.opacity=.7*(1-t/.22);g_.scale.set(.9*(1-t*2),1.8+t*3,1)})}const a=pl.act,rig=av&&av.userData.rig;
 for(const p of TRL.S)p.age+=dt;while(TRL.S.length&&TRL.S[0].age>TRL.S[0].life)TRL.S.shift();
 if(a&&(a.k==='punch'||a.k==='swing')&&rig){const q=a.t/a.dur;if(q>.14&&q<.64){const sd=a.side==='L'?'L':'R',arm=sd==='L'?rig.LA:rig.RA,k=hands()[sd],hm=HANDM[sd];av.updateMatrixWorld(true);
   let L=.1;if(a.k==='swing'&&hm&&hm.geometry){if(!hm.geometry.boundingBox)hm.geometry.computeBoundingBox();L=Math.max(.15,-hm.geometry.boundingBox.min.y)}const wep=a.k==='swing'&&L>.4;
   const tip=new THREE.Vector3(0,-L,.04),inn=new THREE.Vector3(0,wep?-L*.35:.12,.04);arm.wr.localToWorld(tip);arm.wr.localToWorld(inn);
   const last=TRL.S[TRL.S.length-1],spd=last&&last.live?tip.distanceTo(last.a)/Math.max(dt,.008):6;const col=new THREE.Color(a.k==='swing'?(TRC[k]||0xffffff):(k==='knuckle'?TRC.knuckle:0xfff0c8));
   TRL.S.push({a:tip,b:inn,age:0,life:wep?.34:.22,col,pow:Math.min(1.4,.45+spd/9),live:1,id:a});if(TRL.S.length>TRL.max)TRL.S.shift()}}
 for(const p of TRL.S)if(p.id!==a)p.live=0;
 // Catmull-Rom 보간으로 부드러운 곡선 리본
 const P=TRL.mesh.geometry.attributes.position.array,C=TRL.mesh.geometry.attributes.color.array,S_=TRL.S,cr=(p0,p1,p2,p3,t)=>{const t2=t*t,t3=t2*t;return .5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t2+(-p0+3*p1-3*p2+p3)*t3)};let v=0;
 for(let i=0;i<S_.length;i++){const s0=S_[Math.max(0,i-1)],s1=S_[i],s2=S_[Math.min(S_.length-1,i+1)],s3=S_[Math.min(S_.length-1,i+2)],brk=s2.id!==s1.id;const sub=(i<S_.length-1&&!brk)?4:1;
  for(let j=0;j<sub&&v<TRL.max*4;j++){const t=j/sub;for(const w of['a','b']){const o=(v*2+(w==='a'?0:1))*3;P[o]=cr(s0[w].x,s1[w].x,s2[w].x,s3[w].x,t);P[o+1]=cr(s0[w].y,s1[w].y,s2[w].y,s3[w].y,t);P[o+2]=cr(s0[w].z,s1[w].z,s2[w].z,s3[w].z,t);
    const age=s1.age+(s2.age-s1.age)*t,f=Math.max(0,1-age/s1.life),e=f*f*s1.pow*(w==='a'?1:.15)*((brk&&j===0)||(s0.id!==s1.id&&j===0)?0:1);C[o]=s1.col.r*e;C[o+1]=s1.col.g*e;C[o+2]=s1.col.b*e}v++}}
 for(let i=v;i<TRL.max*4;i++){for(const w of[0,1]){const o=(i*2+w)*3;if(v>0){P[o]=P[((v-1)*2+w)*3];P[o+1]=P[((v-1)*2+w)*3+1];P[o+2]=P[((v-1)*2+w)*3+2]}C[o]=C[o+1]=C[o+2]=0}}
 TRL.mesh.geometry.attributes.position.needsUpdate=true;TRL.mesh.geometry.attributes.color.needsUpdate=true;TRL.mesh.visible=S_.length>1;TRL.mesh.geometry.setDrawRange(0,Math.max(0,(v-1))*6)}
// 💥 필살기 — 공중 내려찍기(L+R · 기력 80) · 업어치기(근접 L+R · 기력 30)
const LRT={},FXL=[];let SFXT=null,CRKT=null;
function lrSpecial(){if(pl.pose||fading||pl.kneel>0||pl.held||(S.job&&S.job.carry))return;if(PIT.cd)return;
 if(!pl.g){if(S.mp<80){B.tip(`💨 기력 부족 — 공중 내려찍기는 기력 80 (지금 ${Math.floor(S.mp)})`,1600);return}S.mp-=80;drawOrbs();HSTOP=0;slowT=0;pl.act={k:'slam',t:0,dur:99,touch:99,fired:1};a3kiai('slamUp');pl.dash=0;B.tone('sawtooth',300,900,.18,.05);nz(.25,800,3000,1.5,.05);B.tip('💥 공중 내려찍기!',900);return}
 const T=enemiesNear(1.9);if(!T.length){B.tip('🤼 업어치기는 적에게 바짝 붙어서 L+R',1400);return}
 if(S.mp<30){B.tip(`💨 기력 부족 — 업어치기는 기력 30 (지금 ${Math.floor(S.mp)})`,1600);return}
 const o=T[0];if(o.ko||o.thrown)return;S.mp-=30;drawOrbs();pl.act={k:'throw',t:0,dur:.9,touch:99,fired:1};a3kiai('throw');pl.ry=Math.atan2(o.x-pl.x,o.z-pl.z);
 const fx=Math.sin(pl.ry),fz=Math.cos(pl.ry),y0=o.g&&o.g.position?o.g.position.y:pl.y;o.thrown={t:0,dur:.9,sx:o.x,sz:o.z,ex:pl.x-fx*1.5,ez:pl.z-fz*1.5,px:pl.x,pz:pl.z,y0,hit:0};o.wind=0;o.stk=0;o.flinch=0;
 B.tone('square',200,320,.12,.05);B.tip('🤼 업어치기!',900)}
function enemiesNear(r){const L=[];const add=(o,y)=>{const d=Math.hypot(o.x-pl.x,o.z-pl.z);if(d<r&&Math.abs((y||0)-pl.y)<1.8)L.push([d,o])};if(DF&&!DF.ko)add(DF,DF.g.position.y);for(const g of GR)if(!g.dr)add(g,g.g.position.y);L.sort((a,b)=>a[0]-b[0]);return L.map(a=>a[1])}
function enemyDmg(o,dmg){if(o===DF){if(DF.kind==='hzboss')hzBossHit(DF,dmg);else dfHit(dmg)}else if(GR.indexOf(o)>=0)gruntHit(o,dmg)}
function throwTick(dt){const L=[];if(DF&&DF.thrown)L.push(DF);for(const g of GR)if(g.thrown)L.push(g);
 for(const o of L){const T=o.thrown;T.t+=dt;const u=Math.min(1,T.t/T.dur),g=o.g;let x,z,y,rx;
  if(u<.3){const k=u/.3;x=T.sx+(T.px-T.sx)*.55*k;z=T.sz+(T.pz-T.sz)*.55*k;y=T.y0+.9*k;rx=-.4*k}
  else if(u<.68){const k=(u-.3)/.38,a=k*Math.PI;x=T.px+(T.sx-T.px)*.45*Math.cos(a)+(T.ex-T.px)*(1-Math.cos(a))*.5;z=T.pz+(T.sz-T.pz)*.45*Math.cos(a)+(T.ez-T.pz)*(1-Math.cos(a))*.5;y=T.y0+.9+Math.sin(a)*1.7;rx=-.4-k*2.9}
  else{x=T.ex;z=T.ez;y=T.y0+.15;rx=-1.5;if(!T.hit){T.hit=1;o.x=x;o.z=z;SHK=.45;HSTOP=.1;B.tone('sine',80,30,.5,.16);nz(.35,1200,150,.8,.08);a3hit(x,T.y0,z,null,true);dustBurst(x,T.y0,z,1);ringFx(x,T.y0,z,3.2,.35,0xffd080);floatTxt(x,T.y0+1.9,z,'-5','#ff4040',1);o.big=true;o.fl0=1.1;enemyDmg(o,5)}}
  if(g){g.position.set(x,y,z);g.rotation.x=rx;g.rotation.y=pl.ry}o.x=x;o.z=z;
  if(T.t>=T.dur+.15){o.thrown=null;if(g)g.rotation.x=0;o.flinch=Math.max(o.flinch||0,1.1);o.big=true;o.fl0=1.1;o.hs=1;o.reactT=0;o.atk=Math.max(o.atk||0,.9)}}}
// ── VFX 헬퍼 ──
function fxAdd(o,upd){scene.add(o);FXL.push({o,upd,t:0})}
function fxTick(dt){for(let i=FXL.length-1;i>=0;i--){const f=FXL[i];f.t+=dt;if(f.upd(f.t,dt,f.o)===false){scene.remove(f.o);f.o.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material){if(m.material.map&&m.material.map!==SFXT&&m.material.map!==CRKT)m.material.map.dispose();m.material.dispose()}});FXL.splice(i,1)}}}
function glowTex(){return SFXT||(SFXT=cvTex(64,64,c=>{const g=c.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,230,160,.8)');g.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}))}
function ringFx(x,y,z,R_,life,col,w){const m=new THREE.Mesh(new THREE.RingGeometry(.82,1,64),new THREE.MeshBasicMaterial({color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,y+.06,z);
 fxAdd(m,(t)=>{const k=t/life;if(k>=1)return false;const e=1-Math.pow(1-k,3);m.scale.setScalar(.3+R_*e);m.material.opacity=(1-k)*(w||1)})}
function dustBurst(x,y,z,pw){const G=new THREE.Group();G.position.set(x,y,z);const P=[];const DM=new THREE.SpriteMaterial({map:glowTex(),color:0xb8a890,transparent:true,depthWrite:false});
 for(let i=0;i<Math.round(10*pw);i++){const a=Math.random()*6.28,sp=(1.5+Math.random()*2.5)*pw,sm=new THREE.Sprite(DM.clone());sm.position.set(Math.cos(a)*.3,.2,Math.sin(a)*.3);G.add(sm);P.push({o:sm,vx:Math.cos(a)*sp,vz:Math.sin(a)*sp,vy:.8+Math.random()*1.2,s:.6+Math.random()*.6})}
 const RM=[0x6a6a6a,0x8a7a6a,0x4a4a52,0x9a8a70];for(let i=0;i<Math.round(14*pw);i++){const a=Math.random()*6.28,sp=(2+Math.random()*4)*pw,b=new THREE.Mesh(new THREE.BoxGeometry(.12+Math.random()*.12,.1+Math.random()*.1,.12+Math.random()*.1),LMAT({color:RM[i%4]}));b.position.set(Math.cos(a)*.4,.15,Math.sin(a)*.4);G.add(b);P.push({o:b,vx:Math.cos(a)*sp,vz:Math.sin(a)*sp,vy:3+Math.random()*4*pw,rock:1,r:(Math.random()-.5)*12})}
 fxAdd(G,(t,dt)=>{if(t>1.4)return false;for(const p of P){if(p.rock){p.vy-=18*dt;p.o.position.x+=p.vx*dt;p.o.position.z+=p.vz*dt;p.o.position.y=Math.max(.05,p.o.position.y+p.vy*dt);if(p.o.position.y<=.05){p.vx*=.8;p.vz*=.8;p.vy=Math.abs(p.vy)*.25}p.o.rotation.x+=p.r*dt;p.o.rotation.z+=p.r*dt*.7;if(t>1)p.o.scale.setScalar(Math.max(.01,(1.4-t)/.4))}
  else{const f=Math.exp(-3*dt);p.vx*=f;p.vz*=f;p.o.position.x+=p.vx*dt;p.o.position.z+=p.vz*dt;p.o.position.y+=p.vy*dt*.4;const sc=p.s*(1+t*2.2);p.o.scale.set(sc,sc,1);p.o.material.opacity=Math.max(0,.75*(1-t/1.3))}}})}
function crackFx(x,y,z){if(!CRKT)CRKT=cvTex(256,256,c=>{c.clearRect(0,0,256,256);c.translate(128,128);c.strokeStyle='rgba(20,16,12,.95)';c.lineCap='round';for(let i=0;i<14;i++){let a=i/14*6.28+Math.random()*.3,r=8,px=0,py=0;c.lineWidth=5;c.beginPath();c.moveTo(0,0);while(r<120){r+=10+Math.random()*12;a+=(Math.random()-.5)*.5;const nx=Math.cos(a)*r,ny=Math.sin(a)*r;c.lineTo(nx,ny);px=nx;py=ny;c.lineWidth=Math.max(1,5-r/30)}c.stroke();if(Math.random()<.6){c.lineWidth=2;c.beginPath();c.moveTo(px*.6,py*.6);c.lineTo(px*.6+(Math.random()-.5)*40,py*.6+(Math.random()-.5)*40);c.stroke()}}
  const g=c.createRadialGradient(0,0,4,0,0,40);g.addColorStop(0,'rgba(10,8,6,.85)');g.addColorStop(1,'rgba(10,8,6,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,40,0,7);c.fill()});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(6.5,6.5),new THREE.MeshBasicMaterial({map:CRKT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;m.rotation.z=Math.random()*6.28;m.position.set(x,y+.035,z);
 const glow=new THREE.Mesh(new THREE.PlaneGeometry(6.5,6.5),new THREE.MeshBasicMaterial({map:CRKT,color:0xff8a30,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));glow.rotation.copy(m.rotation);glow.position.set(x,y+.045,z);
 fxAdd(m,(t)=>{if(t>2.4)return false;m.material.opacity=t<1.6?1:1-(t-1.6)/.8});fxAdd(glow,(t)=>{if(t>.7)return false;glow.material.opacity=1-t/.7})}
// 🦹 보스 필살 이펙트 헬퍼
function flashFx(x,y,z,sz,col){const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:col||0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));f.position.set(x,y,z);f.renderOrder=21;fxAdd(f,t=>{if(t>.28)return false;const k=t/.28;f.scale.setScalar(.6+sz*Math.pow(k,.45));f.material.opacity=1-k})}
function hitSpark(x,y,z,col){const G=new THREE.Group();G.position.set(x,y,z);const P=[];for(let i=0;i<10;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));sp.scale.setScalar(.25);G.add(sp);const a=Math.random()*6.28,b=(Math.random()-.3)*1.4;P.push({o:sp,v:[Math.cos(a)*4,b*3,Math.sin(a)*4]})}
 fxAdd(G,(t,dt)=>{if(t>.3)return false;for(const p of P){p.o.position.x+=p.v[0]*dt;p.o.position.y+=p.v[1]*dt;p.o.position.z+=p.v[2]*dt;p.o.material.opacity=1-t/.3}});flashFx(x,y,z,1.6,col)}
function slashArc(x,y,z,ry,r,col,vert,dir){const G=new THREE.Group();G.position.set(x,y,z);G.rotation.y=ry;const m=new THREE.Mesh(new THREE.RingGeometry(r*.5,r,40,1,-Math.PI/2-1.35,2.7),new THREE.MeshBasicMaterial({color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 if(vert){m.rotation.y=Math.PI/2;m.geometry.dispose();m.geometry=new THREE.RingGeometry(r*.5,r,40,1,-.6,2.4)}else m.rotation.x=-Math.PI/2;G.add(m);const core=m.clone();core.material=m.material.clone();core.material.color.setHex(0xffffff);core.scale.setScalar(.97);G.add(core);const d0=dir||1;
 fxAdd(G,t=>{const L=.3;if(t>L)return false;const k=t/L;if(vert)G.rotation.x=(-.9+1.6*Math.min(1,k*2.5));else G.rotation.y=ry+d0*(.7-1.4*Math.min(1,k*2.5));m.material.opacity=(1-k)*.95;core.material.opacity=(1-k)*.55;G.scale.setScalar(.85+k*.25)})}
function pillarFx(x,y,z,col){const c=new THREE.Mesh(new THREE.CylinderGeometry(.5,.9,4,20,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));c.position.set(x,y+2,z);fxAdd(c,t=>{if(t>.5)return false;const k=t/.5;c.scale.set(1+k,1+k*.4,1+k);c.position.y=y+2+k*1.2;c.material.opacity=.8*(1-k);c.rotation.y+=.2});ringFx(x,y,z,3,.4,col);flashFx(x,y+1,z,3,col)}
function smokeFx(x,y,z,col,pw){const G=new THREE.Group();G.position.set(x,y,z);const P=[];for(let i=0;i<Math.round(12*pw);i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:col,transparent:true,depthWrite:false}));const a=Math.random()*6.28,r=Math.random()*.6;sp.position.set(Math.cos(a)*r,.3+Math.random()*1.6,Math.sin(a)*r);G.add(sp);P.push({o:sp,v:[Math.cos(a)*1.4*pw,.6+Math.random(),Math.sin(a)*1.4*pw],s:.8+Math.random()*.6})}
 fxAdd(G,(t,dt)=>{if(t>1)return false;for(const p of P){p.o.position.x+=p.v[0]*dt;p.o.position.y+=p.v[1]*dt;p.o.position.z+=p.v[2]*dt;const sc=p.s*(1+t*2);p.o.scale.set(sc,sc,1);p.o.material.opacity=.85*(1-t)}})}
function coinBurst(x,y,z){const G=new THREE.Group();G.position.set(x,y,z);const P=[],cm=new THREE.MeshBasicMaterial({color:0xffd23a});for(let i=0;i<18;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.02,10),cm);c.position.y=.3;G.add(c);const a=Math.random()*6.28,sp=1.5+Math.random()*3;P.push({o:c,v:[Math.cos(a)*sp,3+Math.random()*4,Math.sin(a)*sp],r:Math.random()*20})}
 fxAdd(G,(t,dt)=>{if(t>1.2)return false;for(const p of P){p.v[1]-=16*dt;p.o.position.x+=p.v[0]*dt;p.o.position.z+=p.v[2]*dt;p.o.position.y=Math.max(.02,p.o.position.y+p.v[1]*dt);if(p.o.position.y<=.02){p.v[0]*=.7;p.v[2]*=.7;p.v[1]=Math.abs(p.v[1])*.3}p.o.rotation.x+=p.r*dt;p.o.rotation.z+=p.r*dt*.6}});flashFx(x,y+.4,z,2.5,0xffd23a);B.tone('square',1800,1400,.08,.04);B.tone('square',2200,1700,.08,.03,.06)}
function billRain(x,y,z,dur){const G=new THREE.Group();G.position.set(x,y,z);const P=[],bm=new THREE.MeshBasicMaterial({color:0x5ac86a,side:THREE.DoubleSide});for(let i=0;i<40;i++){const b=new THREE.Mesh(new THREE.PlaneGeometry(.32,.16),bm);const a=Math.random()*6.28,r=Math.random()*6;b.position.set(Math.cos(a)*r,4+Math.random()*4,Math.sin(a)*r);G.add(b);P.push({o:b,v:.8+Math.random()*1.2,w:Math.random()*6,ph:Math.random()*6})}
 fxAdd(G,(t,dt)=>{if(t>dur)return false;for(const p of P){p.o.position.y-=p.v*dt;p.o.position.x+=Math.sin(t*3+p.ph)*dt*.8;p.o.rotation.x+=p.w*dt;p.o.rotation.y+=p.w*dt*.7;if(p.o.position.y<.05)p.o.position.y=.05}})}
function projFx(x0,y0,z0,x1,y1,z1,dur,arc,mesh,onEnd){mesh.position.set(x0,y0,z0);fxAdd(mesh,(t,dt)=>{const k=Math.min(1,t/dur);mesh.position.set(x0+(x1-x0)*k,y0+(y1-y0)*k+Math.sin(k*Math.PI)*arc,z0+(z1-z0)*k);mesh.rotation.x+=dt*9;mesh.rotation.z+=dt*6;if(k>=1){if(onEnd)onEnd();return false}})}
function hookPull(d){const y0=d.g.position.y,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));const ln=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xffd23a,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(ln);
 d.pull={t:0,ln,y0};d.b.r.RA.rotation.x=-2.2;B.tip('🪝 후크가 갈고리를 던졌어요 — 방어(X)로 버텨요!',1200);B.tone('sawtooth',500,1200,.3,.04)}
function hookPullTick(d,dt,dx,dz,dd){const P=d.pull;P.t+=dt;const a=P.ln.geometry.attributes.position.array,y0=P.y0;const hx=d.x+Math.sin(d.ry)*.5,hz=d.z+Math.cos(d.ry)*.5;d.ry=Math.atan2(dx,dz);
 const k=Math.min(1,P.t/.45);a.set([hx,y0+1.6,hz,hx+(pl.x-hx)*k,y0+1.6+(pl.y+1.1-y0-1.6)*k,hz+(pl.z-hz)*k]);P.ln.geometry.attributes.position.needsUpdate=true;P.ln.material.opacity=.6+Math.sin(P.t*40)*.4;
 if(P.t>=.7&&!P.done){P.done=1;if(!pl.kneel){const L=Math.max(0,dd-1.5);if(pl.guard){hitSpark(pl.x,pl.y+1.2,pl.z,0xffd23a);B.tip('🛡️ 버텼다!',800)}else{kbPush(pl,-dx/dd*L,-dz/dd*L,1);setTimeout(()=>{hurt(9,'🪝 갈고리에 끌려와 한 방!','hzboss');slashArc(d.x,d.g.position.y+1.2,d.z,d.ry,1.5,0xffd23a,0,1)},260)}}SHK=.25;B.tone('square',300,120,.2,.06)}
 if(P.t>=1){scene.remove(P.ln);P.ln.geometry.dispose();d.pull=null;d.flinch=.4}d.g.position.set(d.x,gyAt(d.x,d.z),d.z);d.g.rotation.y=d.ry}
function pressCharge(d,fx,fz){const y0=d.g.position.y,st=new THREE.Mesh(new THREE.PlaneGeometry(1.8,12),new THREE.MeshBasicMaterial({color:0xff3a1a,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));st.rotation.x=-Math.PI/2;st.rotation.z=-Math.atan2(fx,fz)+Math.PI;
 const G=new THREE.Group();G.add(st);st.position.set(0,0,0);G.position.set(d.x+fx*6,y0+.07,d.z+fz*6);G.rotation.y=Math.atan2(fx,fz);st.rotation.set(-Math.PI/2,0,0);scene.add(G);d.charge={t:0,fx,fz,G,st,hit:0,run:0};d.ry=Math.atan2(fx,fz);B.tip('🔨 프레스가 몸을 낮췄어요 — 돌진이다! 옆으로 피해요!',1300);B.tone('sawtooth',80,160,.7,.06)}
function pressChargeTick(d,dt){const C=d.charge,y0=d.g.position.y;C.t+=dt;const r=d.b.r;
 if(C.t<.8){C.st.material.opacity=.25+Math.sin(C.t*30)*.2;r.RA.rotation.x=r.LA.rotation.x=.9;d.g.rotation.set(.35,d.ry,0);d.g.position.set(d.x,gyAt(d.x,d.z),d.z);return}
 if(!C.run){C.run=1;scene.remove(C.G);C.st.geometry.dispose();SHK=.3;B.tone('sawtooth',60,120,.9,.08)}
 const sp=15,ox=d.x,oz=d.z;safeMove(d,C.fx*sp*dt,C.fz*sp*dt);const moved=Math.hypot(d.x-ox,d.z-oz);d.g.position.set(d.x,gyAt(d.x,d.z),d.z);d.g.rotation.set(.45,d.ry,0);r.LL.rotation.x=Math.sin(C.t*30)*.9;r.RL.rotation.x=-Math.sin(C.t*30)*.9;
 if((C.dt=(C.dt||0)+dt)>.07){C.dt=0;dustBurst(d.x,y0,d.z,.35)}
 if(!C.hit&&Math.hypot(pl.x-d.x,pl.z-d.z)<1.5&&!pl.kneel){C.hit=1;hurt(14,'🔨 프레스의 몸통 돌진!!','hzboss');kbPush(pl,C.fx*2.6,C.fz*2.6,1);pl.vy=5;pl.g=false;flashFx(pl.x,pl.y+1,pl.z,3,0xff8a30);SHK=.5}
 if(C.t>1.7||moved<sp*dt*.3){if(moved<sp*dt*.3){crackFx(d.x+C.fx*.8,y0,d.z+C.fz*.8);dustBurst(d.x,y0,d.z,1);ringFx(d.x,y0,d.z,3,.35,0xff8a30);SHK=.5;B.tone('sine',70,30,.6,.14);d.stuck=1.2;d.flinch=1.2;floatTxt(d.x,y0+2.6,d.z,'💥 벽에 쾅! 지금!','#ffd23a')}else d.flinch=.6;d.g.rotation.x=0;r.LL.rotation.x=r.RL.rotation.x=0;d.charge=null}}
function scrapThrow(d){const y0=d.g.position.y,o=hzRing(d,pl.x,pl.z,1.6,1,0xff8a30);d.b.r.RA.rotation.x=d.b.r.LA.rotation.x=-2.9;B.tip('🔩 프레스가 고철 덩어리를 집어 던졌어요!',1100);
 projFx(d.x,y0+3,d.z,o.x,y0+.3,o.z,1,4,partMesh([[.9,.6,.7,0x6a5a4a,0,0,0],[.5,.4,.9,0x8a3a20,.2,.3,0],[.3,.9,.3,0x5a6a7a,-.3,.2,.2]]));
 o.fn=o=>{dustBurst(o.x,y0,o.z,.9);ringFx(o.x,y0,o.z,2.6,.35,0xff8a30);flashFx(o.x,y0+.5,o.z,2.5,0xffb070);SHK=.35;B.tone('square',140,60,.3,.08);if(Math.hypot(pl.x-o.x,pl.z-o.z)<o.r&&!pl.kneel)hurt(11,'🔩 고철 덩어리에 맞았어요!','hzboss')}}
function slamImpact(){const x=pl.x,y=pl.y,z=pl.z;A3.kt=0;a3kiai('slamHit');SHK=.75;HSTOP=.06;
 // 1. 섬광
 const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false}));fl.position.set(x,y+.6,z);fl.renderOrder=22;fxAdd(fl,(t)=>{if(t>.35)return false;const k=t/.35;fl.scale.setScalar(1+7*Math.pow(k,.4));fl.material.opacity=1-k});
 const L=new THREE.PointLight(0xffd8a0,8,18,1.4);L.position.set(x,y+1.2,z);fxAdd(L,(t)=>{if(t>.45)return false;L.intensity=8*(1-t/.45)});
 // 2. 원형 충격파 링 (3겹)
 ringFx(x,y,z,7,.5,0xffe6a0,1);ringFx(x,y,z,5,.38,0x7fe0ff,.9);ringFx(x,y,z,9,.7,0xff8a30,.6);
 // 4. 에너지 폭발 — 솟구치는 빛기둥 + 바깥으로 뻗는 에너지 줄기
 const col=new THREE.Mesh(new THREE.CylinderGeometry(.7,1.1,5,24,1,true),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));col.position.set(x,y+2.5,z);fxAdd(col,(t)=>{if(t>.4)return false;const k=t/.4;col.scale.set(1+k*1.6,1-k*.7,1+k*1.6);col.position.y=y+2.5*(1-k*.7);col.material.opacity=.55*(1-k)});
 const N=20,pos=new Float32Array(N*6),lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(pos,3));const ls=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xfff0c0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));ls.position.set(x,y+.25,z);const ang=[...Array(N)].map((_,i)=>i/N*6.28+Math.random()*.2);
 fxAdd(ls,(t)=>{if(t>.4)return false;const k=t/.4,r0=.5+k*6,r1=r0+1.2+(1-k)*1.5;for(let i=0;i<N;i++){const a=ang[i],c=Math.cos(a),s_=Math.sin(a);pos.set([c*r0,.1+Math.sin(i)*.15,s_*r0,c*r1,.05,s_*r1],i*6)}lg.attributes.position.needsUpdate=true;ls.material.opacity=1-k});
 // 3. 지면 파괴 — 균열 · 흙먼지 · 돌 파편
 crackFx(x,y,z);dustBurst(x,y,z,1.6);
 // 6. 사운드
 B.tone('sine',70,22,1.1,.22);B.tone('sawtooth',140,40,.5,.08);nz(1,2200,120,.7,.12);nz(.25,6000,2000,1,.07);try{a3hit(x,y,z,null,true)}catch(_){}
 // 5. 광역 판정 (충격파 범위 4.8m)
 const hitL=[];if(DF&&!DF.ko)hitL.push(DF);for(const g of GR)hitL.push(g);let n=0;
 for(const o of hitL){const dx=o.x-x,dz=o.z-z,d=Math.hypot(dx,dz);if(d>4.8||Math.abs((o.g&&o.g.position?o.g.position.y:0)-y)>2)continue;n++;const dmg=d<2.2?7:4;setTimeout(()=>{if(o!==DF&&GR.indexOf(o)<0)return;o.big=true;o.fl0=1.1;o.flinch=1.1;o.wind=0;o.hs=dx>=0?1:-1;o.kbx=dx/(d||1);o.kbz=dz/(d||1);kbPush(o,dx/(d||1)*1.8,dz/(d||1)*1.8);floatTxt(o.x,(o.g?o.g.position.y:0)+2,o.z,'-'+dmg,'#ff4040',1);enemyDmg(o,dmg)},d*55)}
 if(n)setTimeout(()=>floatTxt(x,y+2.8,z,n>1?`HIT x${n}`:'HIT!','#ffd23a',1),120);if(PIT.in)PIT.roar=3}
const TW={s:-.5,e:-2.2,lz:.2,rz:-.2,mx:0,my:0,mz:.45};
const LMB={i:{s:-.5,z:.3,e:-1.8,w:0},mi:[-1.4,0,.2],ms:[-.5,0,0],pi:0,ps:0,T:{sL:-2.6,sR:-2.6,sLz:-.3,sRz:.3,eL:-.4,eR:-.4,cry:-.6,crx:-.15},Bt:{sL:-.7,sR:-.7,sLz:.35,sRz:-.35,eL:-.2,eR:-.2,cry:.7,crx:.4,py:-.1},N:{sL:-1.2,sR:-1.2,sLz:-.1,sRz:.1,eL:-.6,eR:-.6}};const HANDM={L:null,R:null};
function toolMesh(k){const g=new THREE.Group();let L;
 if(k==='flash'){L=[[.07,.24,.07,0x2a2a32,0,-.18,.04],[.1,.06,.1,0x3a3a42,0,-.32,.04],[.08,.01,.08,0xfff6c8,0,-.355,.04]];if(pl.flashOn){const c=new THREE.Mesh(new THREE.ConeGeometry(1.5,6,14,1,true),new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.16,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));c.position.set(0,-3.36,.04);g.add(c)}}
 else if(k==='tongs')L=[[.05,.12,.07,0xffd23a,0,-.08,.03],[.025,1.0,.025,0x9aa3ad,-.02,-.62,.04],[.025,1.0,.025,0x9aa3ad,.02,-.62,.04],[.06,.05,.03,0x444444,0,-1.12,.04]];
 else if(k==='umb'){L=[[.03,.14,.03,0x5a3a2a,0,.05,0],[.025,.95,.025,0x222222,0,-.45,.03]];if(pl.umbOn){const c=new THREE.Mesh(new THREE.ConeGeometry(.85,.32,10),lam({color:0x2d6fb7}));c.rotation.x=Math.PI;c.position.set(0,-.95,.03);g.add(c)}else L.push([.13,.55,.13,0x2d6fb7,0,-.62,.03])}
 else if(k==='stick')L=[[.06,1.05,.06,0x7a5230,0,-.42,.04],[.04,.2,.04,0x6a4a2a,.05,-.7,.05],[.07,.12,.07,0x5a3a20,0,.08,.04]];
 else if(k==='chain')L=[[.08,.16,.08,0x2a2a32,0,.04,.04],[.06,.06,.12,0x9aa3ad,0,-.12,.04],[.06,.12,.06,0x8a96a4,0,-.24,.04],[.06,.06,.12,0x9aa3ad,0,-.36,.04],[.06,.12,.06,0x8a96a4,0,-.48,.04],[.06,.06,.12,0x9aa3ad,0,-.6,.04],[.06,.12,.06,0x8a96a4,0,-.72,.04],[.06,.06,.12,0x9aa3ad,0,-.84,.04],[.1,.1,.1,0x6a7480,0,-.96,.04]];
 else if(k==='pipe')L=[[.07,1.15,.07,0x8a96a4,0,-.45,.04],[.09,.06,.09,0x5a6470,0,-1.02,.04],[.09,.14,.09,0x2a2a32,0,.05,.04]];
 else if(k==='lumber')L=[[.12,1.7,.09,0xc8a060,0,-.7,.04],[.125,.06,.095,0x8a6a3a,0,-.2,.04],[.125,.06,.095,0x8a6a3a,0,-1.2,.04],[.02,.08,.02,0x777777,.07,-1.45,.04]];
 else if(k==='pglove'||k==='pgloveL'){const t=k==='pglove'?-1:1;L=[[.2,.11,.19,0xa8202a,0,.02,.06],[.205,.035,.195,0xf2f2f2,0,.07,.06],[.21,.045,.2,0x1a1a1e,0,-.03,.06],[.27,.21,.25,0xc8323a,0,-.15,.075],[.25,.06,.24,0xd8403e,0,-.275,.075],[.21,.035,.2,0xc8323a,0,-.315,.075],[.08,.14,.1,0xb82a32,t*.15,-.13,.12],[.07,.05,.09,0xc8323a,t*.14,-.215,.13],[.02,.17,.02,0xff8a8a,-t*.11,-.16,.2],[.13,.05,.012,0xf2f2f2,0,-.15,-.053],[.06,.02,.013,0xc8323a,0,-.15,-.06]]}
 else if(k==='bat')L=[[.08,1.02,.08,0xc8ccd2,0,-.52,.04],[.065,.26,.065,0x2a2a32,0,-.02,.04],[.09,.04,.09,0x8a8f99,0,-1.03,.04]];
 else if(k==='baton')L=[[.045,.95,.045,0x1a1a1e,0,-.48,.04],[.07,.22,.07,0x3a3a42,0,-.02,.04],[.06,.05,.06,0x5a5a62,0,-.96,.04]];
 else if(k==='knuckle')L=[[.17,.07,.11,0xc8a040,0,-.12,.08],[.04,.07,.04,0xe0c060,-.05,-.08,.12],[.04,.07,.04,0xe0c060,.05,-.08,.12]];
 else if(k==='taser')L=[[.08,.24,.07,0x2a2a32,0,-.12,.06],[.06,.05,.05,0xffd23a,0,-.26,.06],[.02,.06,.02,0x9adfff,-.02,-.3,.06],[.02,.06,.02,0x9adfff,.02,-.3,.06]];
 else if(k==='lid')L=[[.05,.62,.62,0x6a7480,-.06,-.12,.06],[.03,.5,.5,0x8a96a4,-.09,-.12,.06],[.06,.14,.04,0x3a3a42,-.12,-.12,.06]];
 else if(k==='jug'||k==='jugF'){L=[[.03,.14,.03,0x777777,-.12,-.08,.05],[.03,.14,.03,0x777777,.12,-.08,.05],[.27,.03,.03,0x777777,0,-.01,.05],[.32,.34,.32,0x2d6fb7,0,-.32,.05],[.34,.04,.34,0x1d4e9a,0,-.15,.05]];if(k==='jugF')L.push([.28,.02,.28,0x7ad0ff,0,-.16,.05])}
 else if(k==='key')L=[[.1,.1,.02,0xd8b040,0,-.12,.06],[.03,.14,.02,0xd8b040,0,-.24,.06]];
 else if(k==='brief')L=[[.09,.06,.09,0x2a1a10,0,-.08,.02],[.12,.34,.46,0x5a3420,0,-.32,.02],[.125,.03,.47,0x3a2010,0,-.15,.02],[.13,.04,.06,0xd8b040,0,-.2,.12]];
 else L=[[.08,.08,.08,0xcccccc,0,-.12,.05]];
 g.add(partMesh(L));if(k==='lumber'){g.rotation.set(TW.mx,TW.my,TW.mz)}return g}
function syncHands(){if(!av||!av.userData.rig)return;const H=hands(),r=av.userData.rig;for(const sd of['L','R']){if(HANDM[sd]&&HANDM[sd].parent)HANDM[sd].parent.remove(HANDM[sd]);HANDM[sd]=null;const k=H[sd];if(k&&has(k)){if(k==='lid'){const pv=new THREE.Group(),o=sd==='L'?1:-1;pv.position.set(0,-2.1*PXS,0);pv.add(partMesh([[.05,.58,.58,0x6a7480,o*.13,0,0],[.035,.46,.46,0x8a96a4,o*.16,0,0],[.04,.08,.08,0x9aa3ad,o*.185,0,0],[.04,.5,.06,0x3a3a42,o*.095,0,0]]));pv.userData.o=o;HANDM[sd]=pv;(sd==='L'?r.LA:r.RA).el.add(pv)}else{HANDM[sd]=toolMesh(k);(sd==='L'?r.LA:r.RA).wr.add(HANDM[sd])}}}
 if(HANDM.bc&&HANDM.bc.parent)HANDM.bc.parent.remove(HANDM.bc);HANDM.bc=null;if(false){HANDM.bc=partMesh([[.09,.06,.09,0x2a1a10,0,-.08,.02],[.12,.34,.46,0x5a3420,0,-.32,.02],[.125,.03,.47,0x3a2010,0,-.15,.02],[.13,.04,.06,0xd8b040,0,-.2,.12]]);(H.R?r.LA:r.RA).wr.add(HANDM.bc)}
 av.userData.hk=H.L+'|'+H.R+'|'+!!pl.flashOn+'|'+!!pl.umbOn+'|'+S.wear.bag}
function useLQ(){if(!S.lq||!ITEMS[S.lq]){B.tip('🎮 L은 비어 있어요 — 가방에서 먹을 것을 고르고 「L 단축키 설정」을 눌러요',2600);return}const it=ITEMS[S.lq];if(it.use)it.use()}
function useZL(){if(!S.zl||!ITEMS[S.zl]){B.tip('🎮 ZL은 비어 있어요 — 가방에서 먹을 것을 고르고 「ZL 단축키 설정」을 눌러요',2600);return}const it=ITEMS[S.zl];if(it.use)it.use()}
function act(){if(pl.act)return;if(pl.pose==='lie')return;if(pl.pose==='squat')standUp();if(S.job&&S.job.carry&&!(near&&near.deliver)){placeBox();return}if(near){if(!near.pickup)sfx('ui');if(!near.npc&&!near.pickup&&!near.pick)reachAnim();near.fn();return}B.tip('✋ 주변에 할 수 있는 게 없어요',1200)}
function dodge(){if(pl.dcd>0||!pl.g||(S.job&&S.job.carry))return;pl.dash=.28;pl.dcd=1.1;B.tone('triangle',260,140,.12,.04)}
const P4=window.P4={on:false};
P4.btn=(k,down)=>{if(!P4.on)return;if(VN){if(down&&k!=='map'&&k!=='bag')VN.next();return}if(S&&S.pz&&S.pz.go)return;if(pl.held){if(down&&k!=='bag'&&k!=='map')struggle();return}if(k==='sit'&&down&&DF&&DF.kind==='police'){surrender();return}if(DRV&&down&&(k==='act'||k==='sit')&&!(dlg&&!dlg.hidden)){exitCar();return}if(RG){if(down){const m={lq:0,zl:0,act:0,pet:1,use:1}[k];if(m!=null)RG.hit(m)}return}if(document.querySelector('.p4mini'))return;if(askEl&&!askEl.hidden)return;if($('p4mg')&&!$('p4mg').hidden)return;if(fading)return;
 if(dlg&&!dlg.hidden){if(down&&k==='act'&&!dlg.querySelector('button[data-i]')&&!(dlgM&&!dlgM.hidden&&dlgM.querySelector('button[data-i]'))&&performance.now()-dlgLT>250)dlgNext();return}
 if(k==='act'&&pick){if(!down)pickRelease();else pickTurnAct();return}
 if(k==='act'&&(inFight()||pl.guard)&&!DRV&&!(down&&near&&near.inF&&(!near.cond||near.cond()))){pl.guard=!!down&&inFight();return}
 if(k==='act'&&down&&near&&near.pick&&!(S.job&&S.job.carry)){pickStart(near.pick);return}
 if(k==='run'){if(down){if(S.pz&&S.pz.cj&&S.pz.cj.carry&&S.zone==='plaza'){B.tip('🧱 시멘트 포대를 메고는 달릴 수 없어요',1400);return}if(S.job&&S.job.carry){B.tip('📦 박스를 들고는 달릴 수 없어요',1400);return}pl.run=!pl.run;runLbl()}return}
 if(!down)return;
 if(bagOpen&&k!=='bag')return;
 if((k==='lq'||k==='pet')&&!DRV){const nw=performance.now(),o=k==='lq'?'pet':'lq';if(nw-(LRT[o]||0)<180){LRT[o]=0;LRT[k]=0;clearTimeout(LRT.pend);LRT.pend=null;lrSpecial();return}LRT[k]=nw;
   if(!pl.g&&!pl.pose&&!(pl.sqJ&&k==='pet'&&nw-pl.sqJ<1600)){clearTimeout(LRT.pend);LRT.pend=setTimeout(()=>{LRT.pend=null;if(LRT[k]===nw)useHand(k==='lq'?'L':'R')},140);return}}
 if(k==='bag')bagOpen?closeBag():openBag();else if(k==='act')act();else if(k==='use')useHot();else if(k==='zl')useZL();else if(k==='lq')useHand('L');else if(k==='dodge')dodge();
 else if(k==='sit')sitToggle();else if(k==='pet')useHand('R');
 else if(k==='map'){openMap()}else if(k==='prev'){sel=(sel+hotN()-1)%hotN();drawBar()}else if(k==='next'){sel=(sel+1)%hotN();drawBar()}
 else if(k==='craft')B.tip('🔨 4부에서는 블록 제작을 할 수 없어요 — 도시에서 구하거나 사야 해요',2400)};
P4.key=(code,down)=>{if(!P4.on)return false;if(code==='ShiftLeft'||code==='ShiftRight'){if(!(S.job&&S.job.carry)){pl.run=!!down;runLbl()}return true}
 if(code==='KeyF'){P4.btn('act',!!down);return true}
 if(!down)return false;
 if(code==='Escape'){if(dlg&&!dlg.hidden){dlgQ=[];dlgNext();return true}if(askEl&&!askEl.hidden){askEl.hidden=true;return true}if(bagOpen){closeBag();return true}return false}
 const m={KeyE:'bag',KeyI:'bag',KeyQ:'use',KeyZ:'zl',KeyV:'lq',KeyM:'map',KeyR:'pet',KeyX:'sit'}[code];if(m){P4.btn(m,true);return true}
 if(/^Digit[1-6]$/.test(code)){const i=+code.slice(5)-1;if(i<hotN()){sel=i;drawBar()}return true}return false};
/* ===================== 4부 2스테이지 · 1구역 「중앙역 앞 광장」 ===================== */
const OX=300;let poDoor=null,poCar=null,poPoster=null,pkCars=[],polCar=null,DRV=null,POL=null,DF=null,bDoor=null,sDoor=null,pCars=[],PZ=null,pzBuilt=false,PW=[],pzScreen=null,pzScreenT=0,rainP=null,truck=null,pzCans=[],pzCanMesh=[],poChase=null;
const PZT={
 grass:dot(p=>{p(0,0,16,16,'#5f9a45');for(let i=0;i<30;i++)p(rnd(i)*16|0,rnd(i+3)*16|0,1,2,rnd(i+9)<.5?'#4d8a3a':'#74b052')}),
 asph:dot(p=>{p(0,0,16,16,'#4a4d54');for(let i=0;i<24;i++)p(rnd(i+2)*16|0,rnd(i+4)*16|0,1,1,'#5a5e66')}),
 pave:dot(p=>{p(0,0,16,16,'#c9b8a0');p(0,0,16,1,'#a8967e');p(0,8,16,1,'#a8967e');p(0,0,1,8,'#a8967e');p(8,8,1,8,'#a8967e');p(4,3,2,2,'#d6c6ae')}),
 conc:dot(p=>{p(0,0,16,16,'#b4b6b8');p(0,0,16,1,'#9a9c9e');p(0,0,1,16,'#9a9c9e')}),
 brick:dot(p=>{p(0,0,16,16,'#a85a42');for(let y=0;y<16;y+=4){p(0,y,16,1,'#d8c8b8');for(let x=(y/4%2)*4;x<16;x+=8)p(x,y,1,4,'#d8c8b8')}}),
 facade:dot(p=>{p(0,0,16,16,'#8fa3b8');for(let y=2;y<16;y+=5)for(let x=2;x<16;x+=5)p(x,y,3,3,'#cfe4f6');p(0,0,16,1,'#7a8ea3')}),
 facade2:dot(p=>{p(0,0,16,16,'#d9cfbf');for(let y=2;y<16;y+=5)for(let x=2;x<16;x+=5)p(x,y,3,3,'#6f9fc8')}),
 leaf:dot(p=>{p(0,0,16,16,'#3f8f3a');for(let i=0;i<20;i++)p(rnd(i+11)*16|0,rnd(i+13)*16|0,2,2,'#5cb050')}),
 tent:dot(p=>{p(0,0,16,16,'#3a6a8a');p(0,7,16,2,'#2a5a7a')}),
 fence:dot(p=>{p(0,0,16,16,'#f0c020');for(let i=-16;i<16;i+=6)for(let k=0;k<16;k++)if(i+k>=0&&i+k<16)p(i+k,k,3,1,'#222')})
};
const PMt={grass:lam({map:PZT.grass},.5),asph:lam({map:PZT.asph},.5),pave:lam({map:PZT.pave},.6),conc:lam({map:PZT.conc},1),brick:lam({map:PZT.brick},.5),
 fac:lam({map:PZT.facade},.25),fac2:lam({map:PZT.facade2},.25),leaf:lam({map:PZT.leaf},1),trunk:M.wood,tent:lam({map:PZT.tent},1),fence:lam({map:PZT.fence},.5),
 water:LMAT({color:0x5ab8e8,transparent:true,opacity:.75}),whiteL:lam({color:0xf4f4f4}),line:lam({color:0xf2f2f2}),orange:lam({color:0xe8703a})};
{ const em=(dark)=>{const t=cvTex(64,64,(c)=>{c.fillStyle='#000';c.fillRect(0,0,64,64);const C=['#ffd890','#fff2c8','#ffe0a0','#a8d8ff','#ffc870'];for(let ty=0;ty<4;ty++)for(let tx=0;tx<4;tx++)for(let y=2;y<16;y+=5)for(let x=2;x<16;x+=5){const r=rnd(tx*31+ty*17+x*3+y*7+(dark?5:0));if(r<.2){c.fillStyle=C[(r*90|0)%C.length];c.fillRect(tx*16+x,ty*16+y,3,3)}}},1,1);t.repeat.set(.25,.25);return t};
 for(const[k,d]of[['fac',0],['fac2',1]]){const m=PMt[k];m.emissive=new THREE.Color(0xffffff);m.emissiveMap=em(d);m.emissiveIntensity=0;m.needsUpdate=true}}
{cwMat(PMt.fac,0);cwMat(PMt.fac2,1);PMt.fac3=cwMat(lam({color:0xffffff},28.8),2);PMt.fin=LMAT({color:0x2a2e34,roughness:.35,metalness:.85});PMt.roofM=LMAT({color:0x6a6e72,roughness:.7,metalness:.3});
 PMt.crownC=LMAT({color:0x223038,emissive:0x9fdcff,emissiveIntensity:0,roughness:.3});PMt.crownW=LMAT({color:0x382e22,emissive:0xffd29a,emissiveIntensity:0,roughness:.3});PMt.beacon=new THREE.MeshBasicMaterial({color:0x5a1010});
 PMt.water.roughness=.05;PMt.water.metalness=.3;PMt.water.userData.ei=1.8;PMt.asph.roughness=.9;PMt.brick.roughness=.9;PMt.conc.roughness=.85}
// 🌃 v412: 사실적인 지면 텍스처 (값 노이즈 · 고해상도 · 부드러운 필터)
function nzTex(N,paint,ts){const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N),d=im.data;
 const H=(i,j,s)=>{const h=Math.sin(((i%s+s)%s)*127.1+((j%s+s)%s)*311.7+s*17.3)*43758.5453;return h-Math.floor(h)};
 const vn=(u,v,s)=>{const i=Math.floor(u),j=Math.floor(v),fu=u-i,fv=v-j,a=H(i,j,s),b=H(i+1,j,s),c_=H(i,j+1,s),e=H(i+1,j+1,s),su=fu*fu*(3-2*fu),sv=fv*fv*(3-2*fv);return a+(b-a)*su+(c_-a)*sv+(a-b-c_+e)*su*sv};
 const fbm=(px,py,base,oct)=>{let v=0,a=.5,f=base;for(let o=0;o<oct;o++){v+=a*vn(px/N*f,py/N*f,f);a*=.5;f*=2}return v};
 for(let py=0;py<N;py++)for(let px=0;px<N;px++){const r=paint(px,py,fbm,N);const k=(py*N+px)*4;d[k]=r[0];d[k+1]=r[1];d[k+2]=r[2];d[k+3]=255}
 x.putImageData(im,0,0);if(paint.post)paint.post(x,N);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;return t}
const mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const GTX={
 grass:nzTex(512,(x,y,f)=>{const n=f(x,y,4,5),m=f(x,y,32,3),bl=Math.sin(x*1.9+f(x,y,64,2)*9)*Math.sin(y*2.3)*.5+.5;let c=mixc([62,104,44],[104,150,64],n);c=mixc(c,[48,86,36],Math.max(0,.45-m)*1.2);c=mixc(c,[128,164,78],bl*.18);if(f(x,y,8,3)>.7)c=mixc(c,[120,112,70],.35);return c}),
 asph:nzTex(512,Object.assign((x,y,f)=>{const n=f(x,y,6,4),g=f(x,y,96,2),sp=((x*7919+y*104729)%97)/97;let v=62+n*22+(g-.5)*30+(sp>.94?28:sp<.05?-16:0);const st=f(x,y,3,3);if(st>.68)v-=(st-.68)*60;return[v*.95,v*.97,v*1.04]},{post:(x,N)=>{x.strokeStyle='rgba(20,20,22,.55)';x.lineWidth=1.2;for(let k=0;k<5;k++){let px=Math.random()*N,py=Math.random()*N;x.beginPath();x.moveTo(px,py);for(let s=0;s<14;s++){px+=(Math.random()-.5)*26;py+=(Math.random()-.5)*26;x.lineTo(px,py)}x.stroke()}}})),
 pave:nzTex(256,(x,y,f)=>{const P=64,gx=x%P,gy=(y+((x/P|0)%2)*32)%P,e=Math.min(gx,gy,P-1-gx,P-1-gy),id=((x/P|0)*7+((y+((x/P|0)%2)*32)/P|0)*13)%5,n=f(x,y,8,3);let c=[[196,180,156],[186,170,148],[204,190,166],[178,164,142],[192,174,150]][id];c=mixc(c,[150,138,118],(1-n)*.35);if(e<2)c=[118,108,94];else if(e<4)c=mixc(c,[236,224,200],.25);return c}),
 conc:nzTex(256,(x,y,f)=>{const n=f(x,y,6,4),s=f(x,y,40,2),e=Math.min(x,y,255-x,255-y);let v=168+n*30+(s-.5)*14;if(e<2)v=118;else if(e<4)v+=10;return[v,v*1.005,v*1.02]}),
 brick:nzTex(256,(x,y,f)=>{const R=32,W=64,row=y/R|0,bx=(x+(row%2)*32)%W,by=y%R,id=((x+(row%2)*32)/W|0)*5+row*3,n=f(x,y,16,3);if(by<3||bx<3)return mixc([200,190,176],[160,150,140],n);let c=[[168,86,62],[152,76,56],[178,98,70],[140,70,52]][id%4];c=mixc(c,[90,50,40],(1-n)*.4);return c}),
 leaf:nzTex(256,(x,y,f)=>{const n=f(x,y,8,4),m=f(x,y,48,2);let c=mixc([40,96,40],[96,160,70],n);c=mixc(c,[28,70,30],Math.max(0,.5-m));return c})};
PZT.grass=GTX.grass;PZT.asph=GTX.asph;PZT.pave=GTX.pave;PZT.conc=GTX.conc;PZT.brick=GTX.brick;PZT.leaf=GTX.leaf;
for(const k of['fac','fac2']){for(const t of[PMt[k].map,PMt[k].emissiveMap])if(t){t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.NearestFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true}}
for(const[k,ts]of[['grass',4],['asph',5],['pave',2.4],['conc',3],['brick',2],['leaf',2.5]]){const m=PMt[k];m.map=GTX[k];m.userData.ts=ts;m.needsUpdate=true}
// 🌳 자연스러운 나무 (원통 줄기 + 울퉁불퉁 잎 덩어리)
const LEAFM=LMAT({map:GTX.leaf,vertexColors:true,flatShading:true}),BARKM=LMAT({color:0x6a4a30,vertexColors:true,flatShading:true});
function crownGeo(r,seed){const g=new THREE.IcosahedronGeometry(r,1),p=g.attributes.position,col=[];let s=seed||1;const rn=()=>{s=(s*16807)%2147483647;return s/2147483647};
 for(let i=0;i<p.count;i++){const v=new THREE.Vector3().fromBufferAttribute(p,i),k=.78+rn()*.42;v.multiplyScalar(k);v.y*=.82;p.setXYZ(i,v.x,v.y,v.z);const sh=.75+(v.y/r)*.25+rn()*.1;col.push(sh*.9,sh,sh*.85)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();return g}
const NTB={B:[],L:[]};
function natParts(wx,wz,s,y0,B,L){const th=2.4*s,q=new THREE.Quaternion(),one=new THREE.Vector3(1,1,1),M4=(x,y,z,rx,ry,rz)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),q.setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),one);
 B.push({geo:new THREE.CylinderGeometry(.13*s,.24*s,th,7),matrix:M4(wx,y0+th/2,wz),color:0xffffff});
 for(const[a,b]of[[.5,.6],[-.5,.5]])B.push({geo:new THREE.CylinderGeometry(.05*s,.09*s,1.1*s,5),matrix:M4(wx+a*.45*s,y0+th*.85,wz,0,0,-a*1.3),color:0xffffff});
 let i=0;for(const[a,b,c,r,t]of[[0,th+.7*s,0,1.35,0xe8f4dc],[.75,th+.3*s,.35,1,0xc8dcb8],[-.7,th+.4*s,-.3,1.05,0xd4e4c4],[.2,th+1.45*s,-.25,.95,0xffffff],[-.35,th+.2*s,.7,.85,0xb8ccaa]]){L.push({geo:crownGeo(r*s,((wx*13+wz*7)|0)+i*31+7),matrix:M4(wx+a*s,y0+b,wz+c*s,0,a*2,0),color:t});i++}}
function natFlush(par,B,L,sh){if(!B.length)return;const bm=new THREE.Mesh(mergeGeos(B),BARKM),lm=new THREE.Mesh(mergeGeos(L),LEAFM);for(const m of[bm,lm]){m.castShadow=!!sh;m.receiveShadow=true;m.userData.dyn=1;par.add(m)}B.length=0;L.length=0}
function natTree(wx,wz,s,y0,par,batch){if(batch){natParts(wx,wz,s,y0||0,NTB.B,NTB.L);return}const B=[],L=[];natParts(wx,wz,s,y0||0,B,L);natFlush(par||CUR||PZ||root,B,L,true)}
const X=v=>OX+v;
const PB=(x0,y0,z0,x1,y1,z1,m,o)=>bx(X(x0),y0,z0,X(x1),y1,z1,m,o);
const PS=(t,s,x,y,z,ry,w,h,bg,fg)=>sign(t,s,X(x),y,z,ry,w,h,bg,fg);
const PI_=(x,z,r,label,fn,o)=>interact(X(x),0,z,r,label,fn,Object.assign({pz:1},o||{}));
const inPZ=()=>pl.x>OX-60;
function pzCode(){if(!S.pz.code){const a=[1,2,3,4];for(let i=3;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}S.pz.code=a.join('')}return S.pz.code}
function tree(x,z,s){s=s||1;PB(x-.2,0,z-.2,x+.2,2.2*s,z+.2,M.dark,{dyn:1}).visible=false;natTree(X(x),z,s,0)}
function pbench(x,z,ry){PB(x-1.2,0,z-.25,x+1.2,.45,z+.25,M.wood);PB(x-1.2,.45,z+(ry?-.3:.2),x+1.2,1,z+(ry?-.2:.3),M.wood,{solid:false});BENCH.push([X(x-1.2),X(x+1.2),0,z+(ry?.15:-.15),ry?Math.PI:0])}
function building(x0,z0,x1,z1,h,m,top){PB(x0,0,z0,x1,h,z1,m);PB(x0-.2,h,z0-.2,x1+.2,h+.4,z1+.2,top||M.dark,{solid:false})}
/* ===================== 2-1스테이지 · 할렘가 (v371) ===================== */
// 🎨 4대악인 모델 — 블록 비율 + 2배 해상도 픽셀 스킨 (시안 그대로)
const BOSSKIT=(()=>{
/* ---------- 픽셀 텍스처 도구 ---------- */
const TR=2; // 단위 1칸당 텍스처 2픽셀 (기존 마인크래프트 스킨의 2배 해상도)
let SEED=1;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647};
const hx=c=>'#'+c.toString(16).padStart(6,'0');
function sh(c,f){let r=(c>>16)&255,g=(c>>8)&255,b=c&255;r=Math.max(0,Math.min(255,r*f));g=Math.max(0,Math.min(255,g*f));b=Math.max(0,Math.min(255,b*f));return'rgb('+(r|0)+','+(g|0)+','+(b|0)+')'}
function fab(c,Wp,Hp,base,n){n=n==null?.08:n;for(let y=0;y<Hp;y++)for(let x=0;x<Wp;x++){let f=1+(rnd()-.5)*n;if(y===0)f*=1.08;if(y===Hp-1)f*=.86;c.fillStyle=sh(base,f);c.fillRect(x,y,1,1)}}
const P=(c,x,y,col,w,h)=>{c.fillStyle=typeof col==='number'?hx(col):col;c.fillRect(x,y,w||1,h||1)};
function canTex(w,h,fn){const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(w));cv.height=Math.max(1,Math.round(h));const c=cv.getContext('2d');fn(c,cv.width,cv.height);const t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;return t}
// faces: {f,b,l,r,t,u,all}  (f=+z 앞, b=-z 뒤, l=+x 캐릭터 왼쪽, r=-x 오른쪽)
function box(par,w,h,d,x,y,z,F,o){o=o||{};const g=o.chin?new THREE.BoxGeometry(w,h,d,1,Math.round(h),1):new THREE.BoxGeometry(w,h,d);
 if(o.chin){const pa=g.attributes.position;for(let i=0;i<pa.count;i++){const vy=pa.getY(i),lv=Math.round(vy+h/2);const k=lv===0?1:lv===1?.45:lv===2?.12:0;if(k){pa.setX(i,pa.getX(i)*(1-o.chin*k/(w/2)));if(pa.getZ(i)>0)pa.setZ(i,pa.getZ(i)-o.chin*.35*k)}}g.computeVertexNormals()}const dims={l:[d,h],r:[d,h],t:[w,d],u:[w,d],f:[w,h],b:[w,h]};
 const mats=['l','r','t','u','f','b'].map(k=>{const fn=F[k]||F.all;const[a,bb]=dims[k];const t=canTex(a*TR,bb*TR,(c,Wp,Hp)=>{SEED=(o.seed||7)+k.charCodeAt(0)*31;fn(c,Wp,Hp,k)});return LMAT({map:t,transparent:!!o.alpha,alphaTest:o.alpha?.5:0})});
 const m=new THREE.Mesh(g,mats);m.position.set(x,y,z);if(o.rx)m.rotation.x=o.rx;if(o.ry)m.rotation.y=o.ry;if(o.rz)m.rotation.z=o.rz;par.add(m);return m}
const G=(p,x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);p.add(q);return q};

/* ---------- 애니 얼굴 ---------- */
function animeEye(c,x,y,iris,irisL,mirror){const D='#2a1812',hl=mirror?x+2:x+1;
 P(c,x,y,D,4,1);P(c,mirror?x-1:x+4,y,D);P(c,mirror?x-1:x+4,y+1,'#4a2a20');
 P(c,x,y+1,D);P(c,x+3,y+1,D);P(c,x+1,y+1,iris,2,1);P(c,x,y+2,iris,4,1);P(c,x,y+3,iris);P(c,x+3,y+3,iris);P(c,x+1,y+3,irisL,2,1);P(c,x,y+4,irisL,4,1);
 P(c,x+1,y+2,'#2a120c',2,1);P(c,hl,y+1,'#ffffff');P(c,hl,y+2,'#ffffff');P(c,mirror?x:x+3,y+4,'#fff4d0');P(c,x+1,y+5,'#d8a088',2,1)}
function braveEye(c,x,y,mirror){const D='#24140e',I='#3e1e10',IM='#7a3e18',IL='#c87a30',IB='#f0b050',PU='#120804',ow=mirror?x-1:x+4,iw=mirror?x+4:x-1;
 P(c,x-(mirror?1:0),y,D,5,1);
 P(c,x,y+1,I,4,1);P(c,x,y+2,IM);P(c,x+1,y+2,PU,2,2);P(c,x+3,y+2,IM);P(c,x,y+3,IL);P(c,x+3,y+3,IL);P(c,x,y+4,IB,4,1);P(c,x+1,y+4,'#f8d080',2,1);
 P(c,x+1,y+1,'#ffffff');P(c,x+2,y+1,'#e8d0c0');P(c,x+2,y+3,'#3a1c0c');
 P(c,ow,y+1,D);P(c,ow,y+2,'#fbf4ea');P(c,ow,y+3,'#fbf4ea');P(c,iw,y+2,'#fbf4ea');P(c,iw,y+3,'#efe4d8');
 P(c,mirror?x:x+2,y+5,'#e6b494',2,1)}
/* ---------- 캐릭터 공통 리그 (마인크래프트형 꼬마 비율 · 고해상도 스킨) ---------- */
function rig(par,o){o=o||{};const root=G(par,0,0,0);const S=(o.S||.075)*.72;root.scale.setScalar(S);
 const pelvis=G(root,0,12,0),torso=G(pelvis,0,0,0),neck=G(torso,0,10,0),head=G(neck,0,0,0);
 const arm=s=>{const sh_=G(torso,s*(o.sx||5.8),9.6,0);return sh_},leg=s=>G(pelvis,s*(o.hx||2.05),0,0);
 return{root,pelvis,torso,neck,head,LA:arm(1),RA:arm(-1),LL:leg(1),RL:leg(-1)}}

/* ================= 크로우 ================= */
function makeCrow(PAR){const r=rig(PAR,{S:.083,sx:7.2,hx:2.4});const SK=0xe2b892,SKD=0xc89a74,HR=0x1c1612,CT=0x24242a,CTL=0x34343c,CTD=0x18181c,VS=0x50505a;
 box(r.head,9,9,9,0,4.5,0,{
  f:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.05);P(c,0,0,HR,Wp,3);P(c,0,0,HR,2,10);P(c,16,0,HR,2,10);
   P(c,3,6,'#2a1812',5,2);P(c,10,6,'#2a1812',5,2);P(c,7,7,'#2a1812');P(c,10,7,'#2a1812');
   P(c,2,8,'#121214',14,4);P(c,3,9,'#2a2a34',4,2);P(c,11,9,'#2a2a34',4,2);P(c,4,9,'#6a7088',1,1);P(c,12,9,'#6a7088',1,1);P(c,8,9,'#121214',2,1);
   P(c,8,13,SKD,2,1);for(let i=0;i<22;i++)P(c,3+((i*7)%12),14+((i*5)%4),'#a8805e');P(c,6,15,'#6a2a22',6,1);P(c,5,16,'#9a6a50',1,1);},
  l:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.05);P(c,0,0,HR,Wp,4);P(c,Wp-6,0,HR,6,12);P(c,7,9,SKD,2,3);P(c,0,8,'#121214',4,2)},
  r:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.05);P(c,0,0,HR,Wp,4);P(c,0,0,HR,6,12);P(c,9,9,SKD,2,3);P(c,Wp-4,8,'#121214',4,2)},
  b:(c,Wp,Hp)=>fab(c,Wp,Hp,HR,.12),t:(c,Wp,Hp)=>fab(c,Wp,Hp,HR,.12),u:(c,Wp,Hp)=>fab(c,Wp,Hp,SKD,.05)},{seed:41});
 // 중절모
 box(r.head,13,1,13,0,9.4,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x1e1e24,.1);P(c,0,0,'#2c2c34',Wp,1)}},{seed:43});
 box(r.head,9.6,3.6,9.6,0,11.6,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x26262e,.1);P(c,0,Hp-3,'#4a4a56',Wp,2);P(c,0,Hp-3,'#5a5a66',Wp,1)},t:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x26262e,.1);P(c,Wp/2-1,2,'#18181e',2,Hp-4)}},{seed:47});
 box(r.head,9.8,.8,.6,0,8.2,4.75,{all:(c,Wp,Hp)=>fab(c,Wp,Hp,0x121214,.05)},{seed:49});
 // 몸통 — 코트 · 조끼 · 셔츠 · 넥타이
 box(r.torso,11,10,5.6,0,5,0,{
  f:(c,Wp,Hp)=>{const m=Wp/2|0;fab(c,Wp,Hp,CT,.1);for(let y=0;y<14;y++){const hw=Math.max(1,7-y*.45)|0;P(c,m-hw,y,VS,hw*2,1)}for(let y=0;y<5;y++)P(c,m-Math.max(1,3-y),y,'#f2f2f2',Math.max(1,(3-y))*2,1);P(c,m,1,'#121214',1,13);P(c,m-1,2,'#121214',3,1);
   for(let y=0;y<15;y++){const hw=(7-y*.45)|0;P(c,Math.max(0,m-hw-3),y,CTL,3,1);P(c,Math.min(Wp-3,m+hw),y,CTL,3,1)}P(c,0,15,'#121214',Wp,2);P(c,m-1,15,'#8a8a96',3,2);for(const y of[6,9,12])P(c,m+3,y,'#8a8a96');P(c,2,0,CTL,Wp-4,1)},
  all:(c,Wp,Hp)=>{fab(c,Wp,Hp,CT,.1);P(c,0,15,'#121214',Wp,2)},b:(c,Wp,Hp)=>{fab(c,Wp,Hp,CT,.1);P(c,0,15,'#121214',Wp,2);P(c,Wp/2|0,0,CTD,1,Hp);P(c,3,3,CTD,Wp-6,1)}},{seed:51});
 // 세운 깃
 for(const s of[-1,1])box(r.torso,2.8,2.8,4.6,s*4,10.8,-.7,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,CT,.1);P(c,0,0,CTL,Wp,1)}},{seed:53,rz:s*.25});
 // 롱코트 자락 (허리 아래 무릎까지)
 for(const s of[-1,1]){box(r.pelvis,5.4,10,6,s*2.7,-4.8,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,CT,.1);for(let y=2;y<Hp;y+=4)P(c,0,y,CTD,Wp,1);P(c,0,Hp-1,CTD,Wp,1)},f:(c,Wp,Hp)=>{fab(c,Wp,Hp,CT,.1);P(c,s>0?0:Wp-1,0,CTD,1,Hp);P(c,s>0?1:Wp-2,0,CTL,1,Hp);P(c,0,Hp-1,CTD,Wp,1);if(s<0)P(c,2,3,'#121214',4,2)}},{seed:55+s,rz:s*.07})}
 // 팔
 const arm=s=>{const A=s>0?r.LA:r.RA;box(A,4.6,2.6,5.2,0,-.2,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,CT,.1);P(c,0,0,CTL,Wp,1);P(c,0,Hp-1,CTD,Wp,1)}},{seed:58+s});box(A,4.3,10,4.3,0,-4.4,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,CT,.1);P(c,0,13,CTL,Wp,1);P(c,0,14,'#f2f2f2',Wp,1);for(let y=15;y<Hp;y++)for(let x=0;x<Wp;x++)P(c,x,y,sh(0x2a2420,1+(rnd()-.5)*.2));P(c,0,15,'#3a3028',Wp,1)},u:(c,Wp,Hp)=>fab(c,Wp,Hp,0x2a2420,.1)},{seed:59+s})};arm(1);arm(-1);
 // 다리 · 부츠
 const leg=s=>{const L=s>0?r.LL:r.RL;box(L,4.6,12,4.6,0,-6,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x1e1e24,.1);P(c,Wp/2|0,0,'#141418',1,Hp)}},{seed:61+s});
  box(L,5.2,4.6,5.6,0,-9.8,.4,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x4a3220,.16);P(c,0,0,'#6a4a30',Wp,1);P(c,0,Hp-2,'#1e140c',Wp,2);for(let y=2;y<Hp-3;y+=2)P(c,Wp/2-1|0,y,'#c8b088',2,1)}},{seed:63+s});
  box(L,5.2,2,2.2,0,-11,4.2,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x4a3220,.16);P(c,0,Hp-1,'#1e140c',Wp,1)}},{seed:65+s})};leg(1);leg(-1);
 // 가시 쇠파이프 (오른손)
 const pipe=G(r.RA,0,-9.6,0);box(pipe,1.5,26,1.5,0,9,0,{all:(c,Wp,Hp)=>{for(let y=0;y<Hp;y++)for(let x=0;x<Wp;x++)P(c,x,y,sh(0x8a9098,(x===0?1.25:x===Wp-1?.75:1)*(1+(rnd()-.5)*.12)));for(let y=0;y<Hp;y+=7)P(c,0,y,'#8a5a3a',Wp,2)}},{seed:71});
 box(pipe,2.2,2.6,2.2,0,21.8,0,{all:(c,Wp,Hp)=>fab(c,Wp,Hp,0x6a7078,.12)},{seed:73});box(pipe,2.4,1,2.4,0,-3.6,0,{all:(c,Wp,Hp)=>fab(c,Wp,Hp,0x6a7078,.12)},{seed:75});
 for(let i=0;i<6;i++){const a=i*1.05,y=16+(i%3)*2;const sp=box(pipe,.6,.6,1.6,Math.cos(a)*1.1,y,Math.sin(a)*1.1,{all:(c,Wp,Hp)=>fab(c,Wp,Hp,0xd8dce2,.05)},{seed:77+i});sp.lookAt(new THREE.Vector3(Math.cos(a)*9,y,Math.sin(a)*9).applyMatrix4(pipe.matrixWorld))}
 r.pipe=pipe;return r}


/* ================= 공용 얼굴 헬퍼 ================= */
function faceBase(c,Wp,Hp,SK){fab(c,Wp,Hp,SK,.05)}
function fab2(c,x0,y0,w,h,base){for(let y=0;y<h;y++)for(let x=0;x<w;x++)P(c,x0+x,y0+y,sh(base,1+(rnd()-.5)*.05))}
const skinFaces=(SK,SKD,HR,front,o)=>({f:front,
 l:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.05);P(c,0,0,HR,Wp,(o&&o.top)||4);P(c,Wp-((o&&o.back)||5),0,HR,(o&&o.back)||5,(o&&o.bh)||11);P(c,7,9,SKD,2,3)},
 r:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.05);P(c,0,0,HR,Wp,(o&&o.top)||4);P(c,0,0,HR,(o&&o.back)||5,(o&&o.bh)||11);P(c,9,9,SKD,2,3)},
 b:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.05);P(c,0,0,HR,Wp,(o&&o.bh)||11)},t:(c,Wp,Hp)=>fab(c,Wp,Hp,HR,.12),u:(c,Wp,Hp)=>fab(c,Wp,Hp,SKD,.05)});

/* ================= 후크 · 사채왕 ================= */
function makeHook(PAR){const r=rig(PAR);const SK=0xeec09a,SKD=0xd8a07a,HR=0x121214,SU=0x7a1a2e,SUL=0x962a40,SUD=0x5a1020,GD=0xd8b040,GDL=0xf2d870;
 box(r.head,9,9,9,0,4.5,0,skinFaces(SK,SKD,HR,(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.05);for(let x=0;x<Wp;x++){P(c,x,0,HR,1,3+(x>12?1:0));if(x%3===0)P(c,x,1,'#2a2a30')}P(c,0,0,HR,2,8);P(c,16,0,HR,2,8);
   P(c,3,5,'#2a1812',5,1);P(c,10,5,'#2a1812',5,1);P(c,2,7,GD,14,1);P(c,2,7,GD,1,4);P(c,15,7,GD,1,4);P(c,8,8,GD,2,1);P(c,3,8,'#5a3a10',5,3);P(c,10,8,'#5a3a10',5,3);P(c,3,8,'#8a6a20',2,1);P(c,10,8,'#8a6a20',2,1);P(c,2,11,GD,6,1);P(c,10,11,GD,6,1);
   P(c,8,13,SKD,2,1);P(c,5,15,'#7a2a22',8,1);P(c,6,16,'#9a5040',6,1);P(c,10,15,GDL,2,1);P(c,4,14,'#7a2a22');P(c,13,14,'#7a2a22')},{top:4,back:4,bh:9}),{seed:81});
 box(r.head,9.4,1.4,9.4,0,9.2,-.2,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,HR,.1);for(let x=0;x<Wp;x+=3)P(c,x,0,'#3a3a44')}},{seed:83});
 box(r.head,9.4,2,1,0,8,-4.6,{all:(c,Wp,Hp)=>fab(c,Wp,Hp,HR,.1)},{seed:84});
 // 정장 · 금조끼 · 금목걸이
 box(r.torso,8.4,10,4.8,0,5,0,{f:(c,Wp,Hp)=>{fab(c,Wp,Hp,SU,.1);for(let y=0;y<16;y++){const hw=Math.max(2,6-y*.25)|0;P(c,8-hw,y,GD,hw*2,1)}for(let y=0;y<16;y+=2)P(c,7,y,GDL,2,1);P(c,6,0,'#f2e6c8',4,3);P(c,7,3,'#f2e6c8',2,2);
   for(let i=0;i<9;i++)P(c,5+i,4+Math.abs(i-4)*.6|0,GDL);P(c,8,8,GDL,2,2);for(let y=0;y<16;y++){P(c,Math.max(0,8-(Math.max(2,6-y*.25)|0)-2),y,SUL,2,1);P(c,Math.min(Wp-2,8+(Math.max(2,6-y*.25)|0)),y,SUL,2,1)}P(c,13,4,'#f2f2f2',2,2);P(c,0,Hp-2,SUD,Wp,2)},
  all:(c,Wp,Hp)=>{fab(c,Wp,Hp,SU,.1);P(c,0,Hp-2,SUD,Wp,2)}},{seed:85});
 const arm=s=>{const A=s>0?r.LA:r.RA;box(A,3.6,10,3.6,0,-4.4,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,SU,.1);P(c,0,14,'#f2e6c8',Wp,1);P(c,0,13,GD,2,1);fab2(c,0,15,Wp,5,SK);P(c,1,Hp-1,SKD,Wp-2,1);if(s>0)P(c,1,16,GDL,2,2)},u:(c,Wp,Hp)=>fab(c,Wp,Hp,SK,.05)},{seed:87+s})};arm(1);arm(-1);
 const leg=s=>{const L=s>0?r.LL:r.RL;box(L,4,12,4,0,-6,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,SU,.1);P(c,Wp/2|0,0,SUD,1,Hp-3);P(c,0,Hp-3,'#141414',Wp,3);P(c,0,Hp-3,'#3a3a40',Wp,1)}},{seed:89+s});box(L,4.2,1.4,5.4,0,-11.3,.7,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x141414,.05);P(c,0,0,'#3a3a40',Wp,1)}},{seed:91+s})};leg(1);leg(-1);
 // 금 갈고리 지팡이 (왼손) · 돈다발 (오른손)
 const cane=G(r.LA,0,-9.4,0);box(cane,1.1,12,1.1,0,-5.4,.4,{all:(c,Wp,Hp)=>{for(let y=0;y<Hp;y++)for(let x=0;x<Wp;x++)P(c,x,y,sh(0xc8961e,x===0?1.25:.95))}},{seed:93});
 box(cane,1.1,1.1,4,0,.6,-1.2,{all:(c,Wp,Hp)=>fab(c,Wp,Hp,0xe0b030,.05)},{seed:94});box(cane,1.1,3,1.1,0,-.4,-3,{all:(c,Wp,Hp)=>fab(c,Wp,Hp,0xe0b030,.05)},{seed:95});
 const cash=G(r.RA,0,-9.6,1.4);box(cash,2.8,1.6,4.2,0,0,1,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x6ab85a,.06);P(c,0,0,'#4a9a3a',Wp,1);P(c,Wp/2-1|0,0,'#f2f2d8',2,Hp)},t:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x6ab85a,.06);P(c,2,2,'#3f8a38',Wp-4,Hp-4);P(c,0,Hp/2|0,'#f2f2d8',Wp,1)}},{seed:96,rx:-.3});
 return r}

/* ================= 프레스 · 폐차장 ================= */
function makePress(PAR){const r=rig(PAR,{S:.09,sx:8.6,hx:2.9});const SK=0xd49868,SKD=0xb07a50,HR=0x5a3a1a,DN=0x3f6aa8,DND=0x2f5490,MT=0x8a8f99,RU=0x9a5a32,YL=0xe8b62a;
 box(r.head,9.4,9,9,0,4.5,0,skinFaces(SK,SKD,HR,(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.06);P(c,0,0,HR,Wp,2);for(let x=0;x<Wp;x+=2)P(c,x,2,'#6a4a28');P(c,0,0,HR,1,6);P(c,Wp-1,0,HR,1,6);
   P(c,2,5,'#3a2410',6,2);P(c,11,5,'#3a2410',6,2);P(c,7,6,'#3a2410');P(c,11,6,'#3a2410');P(c,3,7,'#f2f2f2',4,2);P(c,12,7,'#f2f2f2',4,2);P(c,5,7,'#2a1a10',2,2);P(c,12,7,'#2a1a10',2,2);
   P(c,8,9,SKD,3,3);P(c,8,11,'#8a5a38',3,1);for(let y=12;y<Hp;y++)for(let x=1;x<Wp-1;x++)if((x+y)%2===0||y>14)P(c,x,y,y>14?'#6a4a28':'#8a6038');P(c,5,13,'#5a2a1a',8,1);P(c,11,13,'#f2e6c0',5,1)},{top:3,back:3,bh:4}),{seed:101});
 box(r.torso,12.4,10,6.4,0,5,0,{f:(c,Wp,Hp)=>{const m=Wp/2|0;fab(c,Wp,Hp,SK,.06);P(c,m-6,5,SKD,5,1);P(c,m+1,5,SKD,5,1);P(c,m-1,6,SKD,2,4);fab2(c,m-8,8,16,12,DN);P(c,m-9,0,DND,3,9);P(c,m+6,0,DND,3,9);P(c,m-9,7,'#c8c8c8',3,2);P(c,m+6,7,'#c8c8c8',3,2);P(c,m-4,11,DND,8,4);P(c,m-4,11,'#5a80b8',8,1);P(c,m-1,12,'#c8c8c8',2,2);P(c,0,16,'#6a4a2a',Wp,2);P(c,m-2,16,'#c8c8c8',4,2)},
  b:(c,Wp,Hp)=>{const m=Wp/2|0;fab(c,Wp,Hp,SK,.06);P(c,m-1,2,SKD,2,10);P(c,m-9,0,DND,3,14);P(c,m+6,0,DND,3,14);fab2(c,2,12,Wp-4,6,DN);P(c,0,16,'#6a4a2a',Wp,2)},all:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.06);fab2(c,0,14,Wp,6,DN);P(c,0,16,'#6a4a2a',Wp,2)}},{seed:103});
 // 노란 두건 (목)
 box(r.torso,9.4,2.2,7,0,10.2,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,YL,.12);for(let x=0;x<Wp;x+=3)P(c,x,1,'#c89a1a')}},{seed:105});box(r.torso,4.6,3.4,1,0,8.3,3.4,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,YL,.12);P(c,0,Hp-1,'#c89a1a',Wp,1)}},{seed:106});
 const arm=s=>{const A=s>0?r.LA:r.RA;box(A,5.6,10,5.6,0,-4.4,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.07);P(c,1,3,SKD,Wp-2,1);P(c,2,6,SKD,1,3)},u:(c,Wp,Hp)=>fab(c,Wp,Hp,SKD,.05)},{seed:107+s});
  box(A,6.4,4.8,6.4,0,-6.4,0,{all:(c,Wp,Hp)=>{for(let y=0;y<Hp;y++)for(let x=0;x<Wp;x++){const ru=((x*7+y*13)%11)<3;P(c,x,y,ru?sh(RU,1+(rnd()-.5)*.2):sh(MT,1+(rnd()-.5)*.14))}P(c,0,0,'#b8bec6',Wp,1);P(c,0,Hp-1,'#5a5e66',Wp,1);P(c,1,3,'#4a4e56');P(c,Wp-2,3,'#4a4e56')}},{seed:109+s});
  box(A,5.4,1.8,5.4,0,-9.6,0,{all:(c,Wp,Hp)=>fab(c,Wp,Hp,SK,.06)},{seed:111})};arm(1);arm(-1);
 const leg=s=>{const L=s>0?r.LL:r.RL;box(L,5.6,12,5.6,0,-6,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,DN,.12);P(c,0,10,'#8a8f99',Wp,3);P(c,1,11,'#6a7078',Wp-2,1)},f:(c,Wp,Hp)=>{fab(c,Wp,Hp,DN,.12);P(c,1,8,'#8a8f99',Wp-2,5);P(c,2,9,'#b8bec6',Wp-4,1);P(c,0,0,DND,Wp,1)}},{seed:113+s});
  box(L,6.2,4,6.8,0,-10,.5,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x6a4a2a,.14);P(c,0,0,'#8a6a40',Wp,1);P(c,0,Hp-2,'#2a1a0c',Wp,2);for(let y=2;y<Hp-3;y+=2)P(c,Wp/2-1|0,y,'#d8c098',2,1)}},{seed:115+s})};leg(1);leg(-1);
 // 대형 해머 (오른손)
 const hm=G(r.RA,0,-9.6,0);box(hm,1.4,15,1.4,0,-5,1.5,{all:(c,Wp,Hp)=>{for(let y=0;y<Hp;y++)for(let x=0;x<Wp;x++)P(c,x,y,sh(0x7a5a3a,(x===0?1.2:.9)*(1+(rnd()-.5)*.15)))}},{seed:117,rx:.1});
 box(hm,5,4,8,0,-12.6,2.3,{all:(c,Wp,Hp)=>{for(let y=0;y<Hp;y++)for(let x=0;x<Wp;x++){const ru=((x*5+y*9)%13)<3;P(c,x,y,ru?sh(RU,1):sh(0x9aa0a8,1+(rnd()-.5)*.14))}P(c,0,0,'#c8ccd2',Wp,1)}},{seed:119});
 return r}

/* ================= 스칼렛 · 격투장 여왕 ================= */
function makeScarlet(PAR){const r=rig(PAR,{sx:5.4,hx:1.9});const SK=0xf6d2b4,SKD=0xe2b090,HR=0xd8322a,HRL=0xf25a42,HRD=0xa82018,LJ=0x1e1e24,LJL=0x34343c,RD=0xc8323a,GD=0xd8b040;
 box(r.head,9,9,9,0,4.5,0,{f:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.04);for(let x=0;x<Wp;x++){const eyeCol=(x>=2&&x<=7)||(x>=10&&x<=15);const by=3+(!eyeCol&&x%4===1?3:x%3===0?1:0)+(x<2||x>15?8:0);for(let y=0;y<by;y++)P(c,x,y,(x+y)%4===0?HRL:HR)}
   P(c,3,6,'#a02818',4,1);P(c,11,6,'#a02818',4,1);P(c,6,7,'#a02818');P(c,11,7,'#a02818');
   animeEye(c,3,8,'#1a7a8a','#4ad8e0',0);animeEye(c,11,8,'#1a7a8a','#4ad8e0',1);P(c,2,8,'#2a1812');P(c,15,8,'#2a1812');
   P(c,2,14,'#f6a0a0',3,1);P(c,13,14,'#f6a0a0',3,1);P(c,7,15,'#c0504a',4,1);P(c,8,16,'#e08080',2,1);P(c,13,13,'#e8c0a0',2,1)},
  l:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.04);for(let y=0;y<Hp;y++)for(let x=0;x<Wp;x++)if(y<6||x>Wp-7||x<3&&y<14)P(c,x,y,(x*y)%5===0?HRL:HR);P(c,7,10,SKD,2,3);P(c,8,13,GD,1,2)},
  r:(c,Wp,Hp)=>{fab(c,Wp,Hp,SK,.04);for(let y=0;y<Hp;y++)for(let x=0;x<Wp;x++)if(y<6||x<6||x>Wp-4&&y<14)P(c,x,y,(x*y)%5===0?HRL:HR);P(c,9,10,SKD,2,3);P(c,9,13,GD,1,2)},
  b:(c,Wp,Hp)=>{fab(c,Wp,Hp,HR,.14);for(let x=0;x<Wp;x+=2)P(c,x,Hp-1,HRD)},t:(c,Wp,Hp)=>fab(c,Wp,Hp,HR,.14),u:(c,Wp,Hp)=>fab(c,Wp,Hp,SKD,.05)},{seed:121});
 // 삐죽 머리 + 높은 포니테일
 const hairT=(c,Wp,Hp)=>{fab(c,Wp,Hp,HR,.16);for(let i=0;i<Wp;i+=2)P(c,i,0,HRL)};
 for(const[x,y,z,w,h,d,rx,rz]of[[-3,10,1.5,2,3,2,.3,.4],[0,10.6,1,2,3.6,2,.2,0],[3,10,1.5,2,3,2,.3,-.4],[-2,9.8,-1.5,2.4,2.6,2.4,-.3,.3],[2,9.8,-1.5,2.4,2.6,2.4,-.3,-.3],[0,10.4,-3,3,3,3,-.5,0],[0,9,-5.4,3.4,3.4,3,-.6,0],[0,6.4,-6.8,2.8,5,2.4,-.25,0],[0,2.8,-7.6,2,4,2,-.1,0],[-4.6,7,2.2,1,4,2,0,.1],[4.6,7,2.2,1,4,2,0,-.1]])box(r.head,w,h,d,x,y,z,{all:hairT},{rx,rz,seed:123+x*3+z});
 box(r.head,3.6,1.2,1.2,0,8.4,-5.4,{all:(c,Wp,Hp)=>fab(c,Wp,Hp,0x1a1a1e,.1)},{seed:125});
 // 크롭 재킷 · 크롭톱 · 배 · 챔피언 벨트
 box(r.torso,7.6,10,4.2,0,5,0,{f:(c,Wp,Hp)=>{fab2(c,0,0,Wp,Hp,SK);P(c,5,7,SKD,6,1);P(c,7,9,SKD,1,1);P(c,0,0,LJ,4,11);P(c,11,0,LJ,4,11);P(c,4,1,'#141416',7,6);P(c,4,0,SKD,7,1);P(c,0,0,LJL,1,11);P(c,14,0,LJL,1,11);P(c,3,0,RD,1,11);P(c,11,0,RD,1,11);for(const y of[2,5,8])P(c,1,y,'#c8c8d0');P(c,12,3,'#c8c8d0',2,1);
   for(let y=14;y<Hp;y++)for(let x=0;x<Wp;x++)P(c,x,y,sh(GD,1+(rnd()-.5)*.14));P(c,5,13,'#f2d870',5,7);P(c,6,14,'#c8961e',3,5);P(c,7,15,'#f6e8a0')},
  b:(c,Wp,Hp)=>{fab(c,Wp,Hp,LJ,.1);P(c,0,10,RD,Wp,1);for(let x=2;x<Wp-2;x+=3)P(c,x,4,'#c8c8d0');for(let y=14;y<Hp;y++)for(let x=0;x<Wp;x++)P(c,x,y,sh(GD,1+(rnd()-.5)*.14));fab2(c,0,11,Wp,3,SK)},
  all:(c,Wp,Hp)=>{fab(c,Wp,Hp,LJ,.1);P(c,0,10,RD,Wp,1);fab2(c,0,11,Wp,3,SK);for(let y=14;y<Hp;y++)for(let x=0;x<Wp;x++)P(c,x,y,sh(GD,1+(rnd()-.5)*.14))}},{seed:127});
 // 어깨 스파이크
 for(const s of[-1,1])for(let i=0;i<3;i++)box(r.torso,.7,.9,.7,s*(4.6+i*.6),10.2,-.6+i*.6,{all:(c,Wp,Hp)=>fab(c,Wp,Hp,0xc8ccd2,.05)},{seed:129+i});
 const arm=s=>{const A=s>0?r.LA:r.RA;box(A,3.2,10,3.2,0,-4.4,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,LJ,.1);P(c,0,3,RD,Wp,1);P(c,0,10,LJL,Wp,1);for(let y=12;y<Hp;y++)for(let x=0;x<Wp;x++)P(c,x,y,(y%2===0)?'#ececf0':'#cfcfd8');P(c,0,Hp-1,'#b8b8c0',Wp,1)}},{seed:131+s});
  box(A,3.6,3.2,3.6,0,-8.8,0,{all:(c,Wp,Hp)=>{for(let y=0;y<Hp;y++)for(let x=0;x<Wp;x++)P(c,x,y,((y+x)%3===0)?'#d8d8e0':'#f2f2f6');P(c,0,0,'#b8b8c0',Wp,1)}},{seed:133+s})};arm(1);arm(-1);
 const leg=s=>{const L=s>0?r.LL:r.RL;box(L,3.8,12,3.8,0,-6,0,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x26262c,.12);P(c,0,4,'#3a3a42',Wp,1);P(c,0,Hp-4,'#18181c',Wp,1)},f:(c,Wp,Hp)=>{fab(c,Wp,Hp,0x26262c,.12);P(c,1,9,'#4a4a52',Wp-2,5);P(c,2,10,'#5a5a64',Wp-4,1);P(c,s>0?0:Wp-2,2,'#3a3a42',2,4)}},{seed:135+s});
  box(L,4.2,2.8,5.4,0,-10.8,.6,{all:(c,Wp,Hp)=>{fab(c,Wp,Hp,0xf2f2f2,.05);P(c,0,Hp-2,'#c8323a',Wp,2);P(c,0,0,'#1a1a1e',Wp,1);for(let x=1;x<Wp-1;x+=2)P(c,x,2,'#c8323a')}},{seed:137+s})};leg(1);leg(-1);
 return r}

 return{hook:makeHook,press:makePress,scarlet:makeScarlet,crow:makeCrow}})();
const HZ={bosses:{},fires:[],flick:[]};
const inHarlem=()=>S&&S.zone==='plaza'&&pl.x-OX>58.4&&pl.z>-44&&pl.z<24.6;
function hzS(){S.pz.hz=S.pz.hz||{rep:0};return S.pz.hz}
function hzRep(n,why){const h=hzS();h.rep=clamp((h.rep||0)+n,0,100);if(n>0)B.tip(`🕶️ 할렘 명성 +${n} (${h.rep}) — ${why}`,2200);saveS()}
function buildHarlem(npc){
 const Ld=(c)=>lam({color:c}),D=(fn)=>lam({map:dot(fn)},.5);
 const HG=D(p=>{p(0,0,16,16,'#3a3a40');for(let i=0;i<26;i++)p(rnd(i+3)*16|0,rnd(i+7)*16|0,1,1,rnd(i)<.5?'#2c2c32':'#4a4a52');p(2,5,5,1,'#26262a');p(6,6,1,4,'#26262a');p(9,12,5,1,'#26262a')});
 const BRK=D(p=>{p(0,0,16,16,'#7a3a2c');for(let y=0;y<16;y+=4){p(0,y,16,1,'#5a2a20');for(let x=(y/4%2)*4;x<16;x+=8)p(x,y,1,4,'#5a2a20')}for(let i=0;i<10;i++)p(rnd(i+21)*16|0,rnd(i+29)*16|0,2,1,'#8a4a3a')});
 const GRF=D(p=>{p(0,0,16,16,'#6a3428');for(let y=0;y<16;y+=4)p(0,y,16,1,'#4a2218');p(1,3,6,2,'#e8402a');p(2,5,4,1,'#ffd23a');p(8,8,6,3,'#2ac0e0');p(9,9,4,1,'#f2f2f2');p(3,11,4,3,'#a040e0');p(11,2,3,3,'#40e060')});
 const BOARD=Ld(0x6a4a2a),RUST=D(p=>{p(0,0,16,16,'#7a5a42');for(let i=0;i<30;i++)p(rnd(i+41)*16|0,rnd(i+43)*16|0,2,1,rnd(i)<.5?'#9a5a32':'#5a4a3a')});
 const CHN=LMAT({map:dot(p=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)if((x+y)%4===0||(x-y+16)%4===0)p(x,y,1,1,'#9aa0a8')}),transparent:true,alphaTest:.5,side:THREE.DoubleSide});
 const F=(a,y0,b,c,y1,d,m,o)=>PB(Math.min(a,c),y0,Math.min(b,d),Math.max(a,c),y1,Math.max(b,d),m,o);
 // 🛣️ 동부 신도로 (텐트촌 뒤 — 할렘가로 이어지는 길)
 F(44,0,-42,46,.13,26,PMt.conc,{solid:false});F(56,0,-42,58,.13,-7.2,PMt.conc,{solid:false});F(56,0,3.2,58,.13,26,PMt.conc,{solid:false});F(55.9,0,-7.2,58.45,.06,3.2,PMt.asph,{solid:false});F(46,0,-42,56,.05,30,PMt.asph,{solid:false});F(51.2,.05,25.4,55.8,.07,25.8,PMt.line,{solid:false});F(43.2,.02,30.4,43.6,.04,38.3,PMt.line,{solid:false});F(58.4,.02,38.7,58.8,.04,41.8,PMt.line,{solid:false});for(let x=46.6;x<55.6;x+=1.4)F(x,.02,38.42,x+.7,.035,38.58,lam({color:0xf2c230}),{solid:false});
 trafficSignals();
 F(45.9,0,-42,46.1,.2,26,M.white,{solid:false});F(55.9,0,-42,56.1,.2,-7.2,M.white,{solid:false});F(55.9,0,3.2,56.1,.2,26,M.white,{solid:false});
 for(let z=-40;z<26;z+=4)F(50.92,.05,z,51.08,.07,z+2,lam({color:0xf2c230}),{solid:false});
 for(let x=46.4;x<55.6;x+=1)F(x,.05,-3.6,x+.5,.075,-.4,PMt.line,{solid:false});
 for(const z of[-36,-24,-12,9.2,20]){F(57.2,0,z-.1,57.4,6,z+.1,M.steel,{solid:false});F(55.8,5.9,z-.1,57.4,6.05,z+.1,M.steel,{solid:false});F(55.6,5.7,z-.3,56.2,5.9,z+.3,new THREE.MeshBasicMaterial({color:0xfff2d0}),{solid:false})}
 PS('동부 신도로',"→ 할렘가 (출입 주의)",45.2,3.2,-4,Math.PI/2,2.6,.7,'#2a6a3a','#ffffff');F(44.4,0,-4.1,44.6,3,-3.9,M.steel,{solid:false});
 // 🌆 도로가 세계 밖으로 이어지는 원경 (북쪽 신도로 · 동쪽 할렘 거리)
 harlemFar(F,BRK,GRF,HG);natFlush(PZ,NTB.B,NTB.L,false);
 // 🏚️ 할렘 바닥 · 경계
 F(58,-.5,-44,121,.04,24.6,HG);
 F(120,0,-44,120.4,10,24.6,M.dark,{dyn:1}).visible=false;F(58,0,-44.4,120.4,10,-44,M.dark,{dyn:1}).visible=false;
 F(58,0,24.4,120.4,3.2,24.8,GRF);F(58,3.2,24.3,120.4,3.4,24.9,M.dark,{solid:false});
 // 철망 담장 (입구 z -7 ~ 3)
 for(const[z0,z1]of[[-42,-7],[3,24.4]]){F(58.35,0,z0,58.45,3,z1,CHN,{solid:false});F(58.3,0,z0,58.5,3,z1,M.dark,{dyn:1}).visible=false;for(let z=z0;z<=z1;z+=3)F(58.3,0,z-.06,58.5,3.2,z+.06,M.steel,{solid:false});F(58.3,3,z0,58.5,3.1,z1,M.steel,{solid:false})}
 F(58.2,0,-7.4,58.6,4.2,-7,RUST);F(58.2,0,3,58.6,4.2,3.4,RUST);F(58.2,4,-7.4,58.6,4.6,3.4,RUST,{solid:false});PS('HARLEM',"경찰 출입 금지 구역",58.1,4.9,-2,-Math.PI/2,5,1,'#1a1a1e','#ff4a3a');
 PS('NO COPS',null,58.6,1.6,-15,Math.PI/2,3,.9,'#00000000','#ff3a3a');
 // 🔥 드럼통 불
 for(const[x,z]of[[59.8,-8.4],[59.8,4.4],[88,0.4],[70,2.6]]){F(x-.4,0,z-.4,x+.4,1,z+.4,RUST);const g=new THREE.Group();g.position.set(X(x),1.05,z);PZ.add(g);g.userData.dyn=1;const fl=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.4-i*.1,.5+i*.15,.4-i*.1),new THREE.MeshBasicMaterial({color:[0xff6a1a,0xffa82a,0xffe060][i]}));m.position.y=.25+i*.12;g.add(m);fl.push(m)}HZ.fires.push(fl)}
 // 🏢 북쪽 건물들 (정면 z=-8)
 const bld=(x0,z0,x1,z1,h,m)=>{F(x0,0,z0,x1,h,z1,m);F(x0-.2,h,z0-.2,x1+.2,h+.4,z1+.2,M.dark,{solid:false})};
 const wins=(x0,x1,z,h,face)=>{const o=face>0?.06:-.06;for(let y=4;y<h-1;y+=3)for(let x=x0+1.5;x<x1-1;x+=3){const r=rnd(x*7+y*3);F(x,y,z,x+1.4,y+1.6,z+o,r<.4?BOARD:r<.7?M.dark:lam({color:0x2a3a4a}),{solid:false});if(r<.4){F(x-.1,y+.6,z,x+1.5,y+.75,z+o*2,lam({color:0x8a6a40}),{solid:false})}}};
 bld(58,-44,97,-26,14,BRK);bld(97,-44,120,-41,20,BRK);
 // 💰 황금 전당포 (후크)
 bld(61,-26,75,-8,9,BRK);F(61,0,-8.06,75,3.4,-7.94,lam({color:0x2a1a10}),{solid:false});F(66.6,0,-8.1,69.4,2.8,-7.9,lam({color:0x8a6a2a}));F(62,.8,-8.1,65.6,2.8,-7.9,M.glass,{solid:false});F(70.4,.8,-8.1,74,2.8,-7.9,M.glass,{solid:false});
 for(let x=62.2;x<65.6;x+=.4)F(x,.8,-8.15,x+.06,2.8,-8.1,M.steel,{solid:false});for(let x=70.6;x<74;x+=.4)F(x,.8,-8.15,x+.06,2.8,-8.1,M.steel,{solid:false});
 PS('💰 황금 전당포',"GOLD PAWN · 대출 즉시",68,4.3,-7.9,0,7,1.2,'#2a1a08','#f2d040');wins(61,75,-7.95,9,1);
 // 🥊 지하 격투장 (스칼렛)
 bld(78,-26,94,-8,10,GRF);F(84.4,0,-8.1,87.6,2.8,-7.9,M.dark);F(83.8,2.8,-8.2,88.2,3.2,-7.4,lam({color:0xc8323a}),{solid:false});PS('THE PIT',"지하 격투장 · 오늘 밤 경기",86,5,-7.9,0,6.4,1.3,'#14080a','#ff3a4a');wins(78,94,-7.95,10,1);
 for(let i=0;i<5;i++)F(79+i*3.4,6.6,-7.95,80.4+i*3.4,7,-7.85,new THREE.MeshBasicMaterial({color:[0xff3a4a,0xffd23a,0x3ad8ff,0xff3a4a,0x9a4aff][i]}),{solid:false});
 // 🏨 폐호텔 (크로우)
 bld(98,-41,118,-8,26,lam({map:PZT.facade2},.25));F(98,0,-8.1,118,4,-7.9,lam({color:0x2a2a30}),{solid:false});F(105.6,0,-8.2,110.4,3.4,-7.8,M.dark);F(104.8,0,-8,111.2,.4,-5.6,M.floor,{solid:false});F(105.2,.4,-8,110.8,.8,-6.6,M.floor,{solid:false});
 hotelNeon();wins(98,118,-7.95,26,1);F(98,4,-7.95,118,4.3,-7.8,M.dark,{solid:false});
 // 🛒 암시장 (남쪽 공터 · 천막 좌판)
 F(60,0,6,76,.08,20,HG,{solid:false});for(const[x,z,c]of[[63,8,0x2d6fb7],[69,8,0xc8323a],[63,14,0x3a8a4a],[69,14,0xe8a020]]){F(x-2,2.4,z-1.6,x+2,2.55,z+1.6,Ld(c),{solid:false});for(const[dx,dz]of[[-1.9,-1.5],[1.9,-1.5],[-1.9,1.5],[1.9,1.5]])F(x+dx-.06,0,z+dz-.06,x+dx+.06,2.4,z+dz+.06,M.steel,{solid:false});F(x-1.6,0,z-.5,x+1.6,.9,z+.5,BOARD);const L=[];for(let i=0;i<6;i++)L.push([.32,.26,.3,[0xc8323a,0xf2f2f2,0x2d6fb7,0xf2c230,0x3a8a4a,0x9aa3ad][(i+x)%6],x-1.3+i*.5,1.03,z]);const m=partMesh(L);m.position.x=OX;PZ.add(m)}
 PS('암시장',"뭐든 삽니다 · 뭐든 팝니다",66,3.2,5.9,Math.PI,4,.8,'#1a1a1e','#f2d040');
 // 🔩 폐차장 (프레스)
 F(80,0,4,100,.06,23.5,lam({color:0x5a4a3a}),{solid:false});F(80,0,3.9,86,3,4.1,CHN,{solid:false});F(80,0,3.8,86,3,4.2,M.dark,{dyn:1}).visible=false;F(92,0,3.9,100,3,4.1,CHN,{solid:false});F(92,0,3.8,100,3,4.2,M.dark,{dyn:1}).visible=false;
 PS('🔩 프레스 고철 · 폐차',"훔친 차? 묻지 않음",89,4.2,3.9,Math.PI,6.4,1.1,'#2a1a08','#f2a24a');F(85.9,0,3.8,86.2,4,4.2,M.steel);F(91.8,0,3.8,92.1,4,4.2,M.steel);
 for(const[x,z,h]of[[83,10,3],[83,16,4.4],[97,9,2],[97,15,3.6],[95,20,2]])for(let k=0;k<h/1.4|0;k++)F(x-2.2,k*1.4,z-1.1,x+2.2,k*1.4+1.3,z+1.1,Ld([0x8a3a2a,0x3a5a8a,0x9aa3ad,0x5a6a3a][(k+x)%4]));
 F(88,0,18,89,9,19,lam({color:0xe8a020}));F(88,9,12,89,9.6,19,lam({color:0xe8a020}),{solid:false});F(88.3,6,12.3,88.7,9,12.7,M.steel,{solid:false});F(87.6,5.2,11.6,89.4,6,13.4,M.dark,{solid:false});
 // 🛏️ 은신처 (남동쪽 판잣집)
 F(104,0,6,108.4,3.4,6.2,BOARD);F(111.4,0,6,116,3.4,6.2,BOARD);F(108.4,2.6,6,111.4,3.4,6.2,BOARD);F(108.3,0,5.9,108.5,2.6,6.3,lam({color:0x3a2a1a}));F(111.3,0,5.9,111.5,2.6,6.3,lam({color:0x3a2a1a}));PS('🛏️ 은신처',"출입문",109.9,2.95,5.85,Math.PI,2.4,.55,'#1a1a1e','#9aff9a');F(104,0,15.8,116,3.4,16,BOARD);F(115.8,0,6,116,3.4,16,BOARD);F(104,0,6,104.2,3.4,9.4,BOARD);F(104,0,12.6,104.2,3.4,16,BOARD);F(103.8,3.4,5.8,116.2,3.6,16.2,RUST,{solid:false});
 F(110,0,12.6,114,.4,15,lam({color:0x8a8a6a}),{solid:false});F(110,.4,12.6,114,.55,15,lam({color:0xc8c0a0}),{solid:false});F(106,0,7,108,1,8,BOARD);PS('은신처',null,104.1,2.6,11,-Math.PI/2,1.8,.5,'#1a1a1e','#9aff9a');
 const lamp=new THREE.PointLight(0xffb060,0,10);lamp.position.set(X(110),2.8,11);PZ.add(lamp);HZ.lamp=lamp;
 // 🗑️ 쓰레기 · 폐차 · 매트리스
 for(const[x,z]of[[62,-6],[77,2.4],[96,-5],[113,2]])F(x-.6,0,z-.5,x+.6,.7,z+.5,lam({color:0x2a2a2a}));
 { const v=mkVehicle('sedan',0x6a3a2a,0);v.g.position.set(X(73.5),0,-5.65);v.g.rotation.set(0,Math.PI/2,0);PZ.add(v.g);v.g.userData.dyn=1;SOL.push({x0:X(71.3),x1:X(75.7),y0:0,y1:1.4,z0:-6.55,z1:-4.75})}
 // 꺼질락 말락 가로등
 for(const x of[66,82,98,114]){F(x-.1,0,-6.8,x+.1,5.4,-6.6,M.steel,{solid:false});const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.2,.5),new THREE.MeshBasicMaterial({color:0xfff0c0}));m.position.set(X(x),5.4,-6.2);PZ.add(m);m.userData.dyn=1;HZ.flick.push(m)}
 // 👥 NPC — 망보는 패거리 · 암시장 상인
 const TL={skin:0xd8a27a,hair:0x111111,top:0x2a2a2a,topStyle:'hood',bot:0x2a2a3a,shoe:0x111111};
 npc('hl1','🕶️ 망보는 놈','#ff9a7a',Object.assign({},TL,{top:0x3a2a2a,cap:0x111111,sd:91}),60.6,-9.2,Math.PI/2,()=>harlemGate(true));
 npc('hl2','🕶️ 망보는 놈','#ff9a7a',Object.assign({},TL,{hair:0xd0a020,top:0x1a3a2a,sd:92}),60.6,5,Math.PI/2,()=>harlemGate(true));
 // 😠 할렘 주민 · 불량배 (돌아다니며 시비)
 const RL=(c,h,t)=>({skin:c,hair:h,top:t,topStyle:'hood',bot:0x2a2a32,shoe:0x111111});
 for(const[id,nm,lk,x,z,route]of[['hr1','😠 할렘 양아치',RL(0xd8a27a,0xd0a020,0x2a2a2a),64,-1,[[64,-1],[97,-1]]],['hr2','😠 칼자국 사내',Object.assign(RL(0xc89070,0x111111,0x3a1a1a),{beard:0x2a2a2a}),70,1.5,[[70,1.6],[70,-5.6],[92,-5.6],[92,1.6]]],
  ['hr3','😠 문신 형님',Object.assign(RL(0xe0b090,0x111111,0x1a1a1a),{topStyle:'tank',cap:0x111111}),80.4,-4.8,null],['hr4','🧓 폐지 줍는 할아버지',{skin:0xd8b090,hair:0xcccccc,top:0x6a5a4a,topStyle:'coat',bot:0x3a3a3a,shoe:0x3a2a1a,cap:0x4a4a3a},62,2.4,[[62,2.4],[78,2.4],[78,-4.6],[62,-4.6]]],
  ['hr5','🧥 노숙인 최씨',{skin:0xc89878,hair:0x5a5a5a,top:0x4a4a3a,topStyle:'coat',bot:0x3a3a32,beard:0x6a6a6a,shoe:0x2a2a2a},112.6,2.2,null],['hr6','👩 포장마차 아줌마',{skin:0xf1c9a5,hair:0x3a2a1a,hs:'pony',top:0xe8e0d0,topStyle:'apron',apron:0xc8323a,bot:0x2a2a32,shoe:0x2a2a2a},57.85,6.2,null]]){
  const n=npc(id,nm,id<'hr4'?'#ff9a7a':'#e8d8c0',Object.assign({sd:100+id.charCodeAt(2)},lk),x,z,id==='hr5'?Math.PI:id==='hr6'?-Math.PI/2:Math.PI/2,()=>talkHR(NP[id]));n.route=route?route.map(([a,b])=>[X(a),b]):null;n.ri=0}
  { // 🍢 포장마차 노상 가판대
   const L=[[1,.9,2.8,0xb8bcc4,75.4,.45,-2],[1.02,.5,2.82,0xc8323a,75.4,.3,-2],[1.3,.08,3.1,0x8a5a30,75.45,.94,-2],[.14,.5,.5,0x1a1a1a,75.4,.22,-.55],[.14,.5,.5,0x1a1a1a,75.4,.22,-3.45],
    [.72,.26,.92,0x9aa0a8,75.35,1.11,-2.7],[.64,.03,.84,0xd8a060,75.35,1.25,-2.7],[.7,.1,.7,0x2a2a2a,75.35,1.03,-1.5],[.62,.04,.62,0xe0402a,75.35,1.09,-1.5],[.28,.32,.28,0x6ab0e0,75.5,1.14,-.85],[.24,.36,.24,0x3a8a3a,75.15,1.16,-.85]];
   for(let i=0;i<6;i++){const zz=-3.05+i*.15;L.push([.025,.55,.025,0xd8c090,75.2+(i%2)*.18,1.45,zz],[.05,.16,.13,0xe8c890,75.2+(i%2)*.18,1.4,zz])}
   for(const[x,z]of[[74.0,-.5],[76.6,-.5],[74.0,-3.5],[76.6,-3.5]])L.push([.07,2.4,.07,0x8a8f99,x,1.2,z]);
   L.push([2.9,.07,3.4,0xe86a2a,75.3,2.42,-2],[.06,.45,3.4,0xc8323a,76.72,2.2,-2],[2.9,.4,.05,0xe86a2a,75.3,2.2,-.32],[2.9,.4,.05,0xe86a2a,75.3,2.2,-3.68],[.18,.18,.18,0xfff0b0,75.3,2.15,-2],[.02,.25,.02,0x222222,75.3,2.3,-2]);
   for(const z of[-3,-2,-1])L.push([.36,.42,.36,0xd8322a,77.0,.21,z],[.4,.04,.4,0xe8443a,77.0,.44,z]);
   const m=partMesh(L),sg=new THREE.Group();m.position.set(-75.3,0,2.0);sg.add(m);sg.position.set(X(57.0),0,6.2);sg.rotation.y=Math.PI;sg.userData.dyn=1;PZ.add(sg);
   PB(56.4,0,4.75,57.4,1,7.65,M.dark,{dyn:1}).visible=false;
   PZ.add(sign('🍢 포장마차','어묵 · 떡볶이',X(55.52),2.1,6.2,-Math.PI/2,2.6,.6,'#c8323a','#fff'));
   const st=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffffff,transparent:true,opacity:.35,depthWrite:false}));st.position.set(X(56.95),1.6,6.9);st.scale.set(.6,.9,1);st.userData.dyn=1;PZ.add(st);HZ.steam=st}
   interact(X(55.4),0,6.2,2.2,'🍢 포장마차 (준비 중)',()=>B.tip('🍢 「오전 9시 ~ 새벽 6시 영업」 — 아줌마는 장 보러 갔나 봐요',2200),{pz:1,cond:()=>{const n=P4.NP.hr6;return !!n&&!n.here}});
 hxBuild(npc);
 { const C=lam({color:0x2a4a3a});F(100.6,0,5,103.8,3,13,C);F(100.4,3,4.8,104,3.3,13.2,lam({color:0x1a2a22}),{solid:false});F(101,0,4.94,103.4,2.6,5.02,lam({color:0x3a2a1a}),{solid:false});F(100.8,1,4.7,103.6,1.12,5,M.steel,{solid:false});
  for(let i=0;i<4;i++)F(101.1+i*.6,1.3,4.92,101.3+i*.6,2.2,4.96,lam({color:[0xc8ccd2,0x1a1a1e,0xc8a040,0xffd23a][i]}),{solid:false});PS('⚔️ 톱니네 철물점',"뒷문 영업 · 신분증 필요 없음",102.2,3.7,4.85,Math.PI,3.4,.8,'#1a1a1e','#ff7a3a') }
 npc('tn','⚔️ 무기상 톱니','#ff9a5a',{skin:0xc89070,hair:0x2a2a2a,top:0x3a3a32,topStyle:'guard',bot:0x2a2a2a,glasses:1,beard:0x2a2a2a,cap:0x5a3a20,shoe:0x2a1a10,sd:109},102.2,3.8,Math.PI,()=>armsDealer());
 npc('bm','💼 암시장 장씨','#f2d040',{skin:0xc89070,hair:0x3a3a3a,top:0x4a3a2a,topStyle:'coat',bot:0x2a2a2a,glasses:1,beard:0x3a3a3a,shoe:0x2a1a10,sd:93},66,10.6,Math.PI,()=>blackMarket());
 // 🦹 4대악인 (각자 건물 앞 · 대결은 다음 업데이트)
 const BP={hook:[68,-6.3,0,{'LA.x':-.35,'LA.z':.12,'RA.x':-.9,'RA.z':-.2,'head.y':.15,'head.x':-.08},'💰 후크','#f2d040'],press:[89,6.4,Math.PI,{'LA.z':.18,'RA.z':-.12,'RA.x':-.15,'head.x':.08,'LL.z':.05,'RL.z':-.05},'🔨 프레스','#f2a24a'],
  scarlet:[90.2,-6.3,0,{'LA.x':-1.45,'LA.z':-.25,'RA.x':-1.2,'RA.z':.3,'torso.y':.3,'head.y':-.25,'LL.x':-.3,'RL.x':.25},'🥊 스칼렛','#ff6a5a'],crow:[108,-5.4,0,{'RA.x':-1.4,'RA.z':.1,'LA.z':.06,'head.y':-.2,'torso.y':-.08,'LL.z':.04,'RL.z':-.04},'🐦‍⬛ 크로우','#c8c8d8']};
 for(const k in BP){const[x,z,ry,pose,nm,col]=BP[k];const holder=new THREE.Group();holder.position.set(X(x),k==='crow'?.8:0,z);holder.rotation.y=ry;PZ.add(holder);holder.userData.dyn=1;blobSh(holder);
  const r=BOSSKIT[k](holder);for(const[n,v]of Object.entries(pose)){const[a,b]=n.split('.');r[a].rotation[b]=v}if(r.pipe)r.pipe.rotation.set(.35,0,.15);
  const tg=nameTag(nm,col);tg.position.y=k==='press'?2.75:2.45;holder.add(tg);HZ.bosses[k]={g:holder,r,x:X(x),z,ry0:ry,ph:Math.random()*6};
  if(k!=='crow')PI_(x,z+(ry?-1.2:1.2),2.2,nm.replace(/^\S+\s/,'')+'에게 말 걸기',()=>talkBoss(k),{nohl:1})}
 PI_(110,11,2.2,'🛏️ 은신처에서 자기',()=>hideSleep());
 buildPit();buildHotel(npc);buildDrain();buildSite();PB(98,0,-8,118,4,-7.25,M.dark,{dyn:1}).visible=false;PB(78,0,-8,94,3.2,-7.25,M.dark,{dyn:1}).visible=false;
 // 💡 할렘 가로등 (밤에 켜짐)
 {const LP=[];for(const[x,z,f]of[[62,3.6,-1],[74,3.6,-1],[98,3.6,-1],[112,3.6,-1],[68,-6.8,1],[80,-6.8,1],[100,-6.8,1],[116,-6.8,1]]){F(x-.1,0,z-.1,x+.1,5.4,z+.1,M.steel,{solid:false});F(x-.1,5.3,Math.min(z,z+f*1.2)-.06,x+.1,5.42,Math.max(z,z+f*1.2)+.06,M.steel,{solid:false});PB(x-.14,0,z-.14,x+.14,2,z+.14,M.dark,{dyn:1}).visible=false;LP.push([x,z+f*1.2])}
  const LM=new THREE.MeshBasicMaterial({color:0x6a6a58});HZ.lampM=LM;for(const[x,z]of LP){const h=new THREE.Mesh(new THREE.BoxGeometry(.6,.18,.4),LM);h.position.set(X(x),5.25,z);h.userData.dyn=1;PZ.add(h)}
  HZ.lampL=[];for(const[x,z]of[[68,-1.5],[95,-1.5],[112,-1.5]]){const l=new THREE.PointLight(0xffc880,0,24,1.35);l.position.set(X(x),5,z);PZ.add(l);HZ.lampL.push(l)}}
}
function harlemFar(F,BRK,GRF,HG){const WB=lam({color:0x6a4a2a}),rr=(i,k)=>{const h=Math.sin(i*127.1+k*311.7+91)*43758.5453;return h-Math.floor(h)},FM=[PMt.fac,PMt.fac2,BRK,PMt.fac],Y=lam({color:0xf2c230}),LH=new THREE.MeshBasicMaterial({color:0xfff6d8});
 F(46,-.5,-300,56,.05,-42,PMt.asph,{solid:false});F(44,0,-300,46,.13,-42,PMt.conc,{solid:false});F(56,0,-300,58,.13,-42,PMt.conc,{solid:false});F(45.9,0,-300,46.1,.2,-42,M.white,{solid:false});F(55.9,0,-300,56.1,.2,-42,M.white,{solid:false});
 for(let z=-44;z>-300;z-=4)F(50.92,.05,z-2,51.08,.07,z,Y,{solid:false});
 for(let z=-48;z>-300;z-=12){F(57.2,0,z-.1,57.4,6,z+.1,M.steel,{solid:false});F(55.8,5.9,z-.1,57.4,6.05,z+.1,M.steel,{solid:false});F(55.6,5.7,z-.3,56.2,5.9,z+.3,LH,{solid:false})}
 for(const[x0,x1,z0]of[[24,44,-62],[58,78,-46]]){let z=z0,i=x0;while(z>-300){const d=10+rr(i,1)*14,h=14+rr(i,2)*(z<-150?50:28),m=FM[(rr(i,3)*4)|0];F(x0,0,z-d,x1,h,z,m,{solid:false});F(x0+.6,h,z-d+.6,x1-.6,h+.6,z-.6,M.steel,{solid:false});z-=d+rr(i,4)*2;i++}}
 F(44,0,-58.2,58,8,-58,M.dark,{dyn:1}).visible=false;
 F(120,-.5,-7,300,.04,3,HG,{solid:false});F(120,0,-8.5,300,.1,-7,PMt.conc,{solid:false});F(120,0,3,300,.1,4.5,PMt.conc,{solid:false});
 for(const side of[0,1]){let x=121,i=side*50;while(x<300){const w=8+rr(i,5)*12,dep=12+rr(i,6)*16,h=8+rr(i,7)*(x>190?40:16),m=[BRK,GRF,BRK,PMt.fac2][(rr(i,8)*4)|0],z0=side?4.5:-8.5-dep,z1=side?4.5+dep:-8.5;
   F(x,0,z0,x+w,h,z1,m,{solid:false});F(x-.2,h,z0-.2,x+w+.2,h+.4,z1+.2,M.dark,{solid:false});const fz=side?z0:z1,o=side?-.06:.06;for(let y=3;y<h-1;y+=3)for(let wx=x+1;wx<x+w-1;wx+=2.6)F(wx,y,fz,wx+1.2,y+1.4,fz+o,rr(i*7+y,wx)<.5?WB:M.dark,{solid:false});x+=w+rr(i,9)*1.5;i++}}
 for(let x=126;x<300;x+=18)F(x-.1,0,-7.9,x+.1,5,-7.7,M.steel,{solid:false});
 PS('할렘 3번가 →',"출입 통제 (공사 중)",119.6,2.4,-2,-Math.PI/2,3,.8,'#1a1a1e','#f2d040');F(119.8,0,-7,120.2,1.2,3,lam({map:PZT.fence},.5))}
const BOSS_TALK={hook:['💰','후크',['흐흐… 새 얼굴이군. 할렘에선 돈이 곧 법이야. 급하면 언제든 빌려주지. 이자는… 좀 세지만.','텐트촌 김씨? 아, 그 늙은이. 빚이 아직 산더미야. 갚을 때까진 내 손님이지.','쇠사슬 그 녀석을 이겼다고? 하, 그놈은 내 수금원일 뿐이야.']],
 press:['🔨','프레스',['여긴 내 고철장이다. 구경할 거면 꺼져.','훔친 차? 가져와 봐. 값은 쳐주지. 어디서 났는지는 안 물어.','새벽마다 내 고철장 앞에 서는 하얀 냉동 트럭… 그건 내 일이 아니야. 신경 꺼.']],
 scarlet:['🥊','스칼렛',['말로 하는 놈들은 지겨워. 링 위에서 증명해.','주먹 쥐는 법은 아네? …아직 멀었어. 할렘에서 이름 좀 날리고 와.','크로우? 그 사람 얘긴 함부로 꺼내지 마.']],
 crow:['🐦‍⬛','크로우',['경찰이 못 들어오는 곳. 여긴 내 구역이다.','배수로? …누가 그런 말을 하던가. 입조심해라.','할렘은 아직 네 것이 아니다. 아래 셋부터 넘어 봐.']]};
function talkBoss(k){const[ic,nm,L]=BOSS_TALK[k],h=hzS();h.bt=h.bt||{};h.bt[k]=(h.bt[k]||0)+1;
 if(k==='scarlet'&&hzBeat(k)&&!h.sTaunt){h.sTaunt=1;h.pnew=1;saveS();say(null,[[ic,nm,'어이 챔피언. 벨트 차고 좀 느슨해졌지? 요즘 THE PIT에 대단한 신입이 둘이나 들어왔어.'],[ic,nm,'하나는 씨름판 37연승의 황소 같은 덩치, 하나는 천둥 같은 손바닥을 쓰는 영감이야. 둘 다 네 이름을 대면서 도전장을 냈더라.'],[ic,nm,'나를 이긴 게 운이 아니었다면… 독사한테 가서 도전 받아 줘. 맨 앞줄에서 구경해 줄게. 지면 내가 다시 벨트 가져간다?'],['🙂','나','구경 값은 내 승리로 치러 줄게.']]);return}
 if(k==='scarlet'&&hzBeat(k)&&h.sTaunt&&!(pitS().w.f4)){say(null,[[ic,nm,pitS().w.f3?'황소를 넘겼다고? …흥, 영감은 차원이 달라. 손바닥 한 방에 링 밖까지 날아갈걸.':'신입한테 도전장 받고 도망가는 챔피언은 없지? 독사한테 가 봐.']]);return}
 if(hzBeat(k)){say(null,[[ic,nm,HZB_AFTER[k][(h.bt[k]-1)%HZB_AFTER[k].length]]]);saveS();return}
 const why=bossReq(k),line=[ic,nm,L[(h.bt[k]-1)%L.length]];
if(k==='crow'){say(null,[[...line,[['⚔️ 크로우에게 도전한다',()=>{const b=HZ.bosses.crow;b.g.visible=true;smokeFx(b.x,90,-35.6,0x5a2a9a,1.2);hzBossStart('crow',{x:b.x,z:Math.abs(pl.z+35.6)<1.4&&Math.abs(pl.x-b.x)<1.4?(pl.z-1.9>-36.6?pl.z-1.9:Math.min(-31.2,pl.z+1.9)):-35.6,ry:0,y:90})}],['…아직은 아니야',null]]]]);saveS();return}
 if(k==='scarlet'){say(null,[line,[ic,nm,'붙고 싶으면 THE PIT 안 접수처에서 신청해. 순위전 두 판을 이기면 메인 이벤트 링에서 기다리지.']]);saveS();return}
 if(why){say(null,[line,['🕶️','할렘',`⚔️ ${nm}에게 도전하려면 — ${why}`]]);saveS();return}
 say(null,[[...line,[[`⚔️ ${nm}에게 도전한다`,()=>hzBossStart(k)],['…아직은 아니야',null]]]]);saveS()}
// 🦹 v378: 4대악인 대결 — 후크(명성 20) · 프레스(35) · 스칼렛(50 · 밤 경기) · 크로우(셋을 모두 꺾은 뒤)
const HZB={hook:{nm:'후크',ic:'💰',hp:18,sp:3.2,dmg:[10,13],cd:1.5,wt:.7,reach:2.2,need:20,col:'#f2d040'},
 press:{nm:'프레스',ic:'🔨',hp:24,sp:2.5,dmg:[14,18],cd:2.1,wt:1,reach:2.7,need:35,armor:1,col:'#f2a24a'},
 scarlet:{nm:'스칼렛',ic:'🥊',hp:20,sp:4.6,dmg:[7,9],cd:.85,wt:.32,reach:1.9,need:50,col:'#ff6a5a'},
 crow:{nm:'크로우',ic:'🐦‍⬛',hp:30,sp:3.6,dmg:[12,15],cd:1.3,wt:.6,reach:2.4,need:0,col:'#c8c8d8'}};
const HZB_INTRO={hook:[['💰','후크','흐흐… 내 장부에 네 이름 한 줄 적어 주지. 「갚을 능력 없음」.'],['🙂','나','(멀리서 ❗ 동전 주머니가 날아오면 바닥의 붉은 원 밖으로 피하자!)']],
 press:[['🔨','프레스','(해머를 질질 끌며) …고철이 하나 더 늘겠군.'],['🙂','나','(맞아도 꿈쩍 안 해… 해머를 치켜들면 붉은 원 밖으로 나가거나 점프! 바닥에 박혔을 때가 기회야)']],
 scarlet:[['🎤','장내 아나운서','레이디스 앤 젠틀맨~! 오늘 밤 THE PIT 메인 이벤트! 무패의 여왕, 스칼렛!!'],['🥊','스칼렛','말은 됐어. 3초 안에 눕혀 줄게.'],['🙂','나','(엄청 빨라… 연타가 오면 X로 막고, 공격이 끝난 틈을 노리자!)']],
 crow:[['🐦‍⬛','크로우','(책상에서 천천히 일어나 가시 박힌 쇠파이프를 어깨에 건다) …여기까지 올라왔군. 장 실장이 왜 나한테 돈을 주는지 알겠나? 아무도 이 위로 못 올라오니까.'],['🐦‍⬛','크로우','오늘 그 계약이 깨지겠군. 네가 죽거나, 내가 지거나.'],['🙂','나','(쇠파이프를 크게 치켜들면 보라색 원 밖으로! 반쯤 쓰러뜨리면 코트를 벗고 부하들이 몰려온다)']]};
const HZB_AFTER={hook:['…장부는 가져갔으면 됐잖아. 이자는 안 받으마. 이번만이다.','김씨 빚? …없던 걸로 해 두지. 네 얼굴 봐서.'],press:['인정한다. 고철장은 언제든 써라.','그 트럭? 새벽 3시에 배수로 쪽에서 나와서 3시 20분쯤 내 고철장 앞에 선다. 운전수가 짐 싣는 동안은 뒤를 잘 안 봐. …가끔 빼고.'],scarlet:['다음에 또 붙자. 이번엔 안 봐줘.','링 밖에서도 주먹 조심해. 크로우는… 나랑 차원이 달라.'],crow:['…할렘은 네 거다. 하지만 땅 밑의 그것은, 누구의 것도 아니야.','배수로 철문 너머엔 지하차도 공사장이 있다. 거기서 Z의 냄새가 나.']};
function hzBeat(k){const h=hzS();return!!(h.bw&&h.bw[k])}
function bossReq(k){const h=hzS(),rep=h.rep||0;if(k==='crow')return HT.in?null:'폐호텔 꼭대기 사무실까지 올라가야 만날 수 있어요';
 if(rep<HZB[k].need)return`할렘 명성 ${HZB[k].need} 필요 (지금 ${rep})`;
 if(h.blose&&h.blose[k]===dayIdx())return'오늘은 이미 졌어요 — 내일 다시';return null}
function bossBar(d){let el=$('p4bb');if(!el){el=document.createElement('div');el.id='p4bb';el.className='p4ui';el.innerHTML='<b></b><i><s></s></i>';document.body.appendChild(el)}
 if(!d){el.hidden=true;return}el.hidden=false;const c_=HZB[d.k]||d.bb;el.querySelector('b').textContent=`${c_.ic} ${c_.nm}`+(d.stuck>0||d.stuckT>0?' · 💥 빈틈!':d.ph2&&d.pb?' · 🔥 진심 모드':'');el.querySelector('s').style.width=Math.max(0,d.hp/d.max*100)+'%';el.querySelector('s').style.background=c_.col}
function hzRing(d,x,z,r,t,col){const g=new THREE.Group();const m1=new THREE.Mesh(new THREE.RingGeometry(r*.86,r,36),new THREE.MeshBasicMaterial({color:col||0xff3030,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false})),m2=new THREE.Mesh(new THREE.CircleGeometry(r,36),new THREE.MeshBasicMaterial({color:col||0xff3030,transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false}));
 m1.rotation.x=m2.rotation.x=-Math.PI/2;g.add(m1,m2);g.position.set(x,gyAt(x,z)+.08,z);g.userData.dyn=1;PZ.add(g);const o={g,x,z,r,t,t0:t,inner:m2};d.fx.push(o);return o}
function hzFxClear(d){if(d&&d.fx)d.fx.splice(0).forEach(o=>PZ.remove(o.g))}
// 🎬 v400: 보스 결투 시작 대화 — 화면 위(적) · 아래(나) 대화창 + 2D 도트 얼굴 → FIGHT! · 결투 중엔 대화창 없음
const VN_FACE={frost:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAC40lEQVR4Xu2YP2gTURzHf4pU0GCuSwk1w0EhyRA0m1IyxOLUIZN0klLEwUEcHMRBipRSxEGKODiUEqQ4FIeSQRSiZigSO5QKHWwgECXWkKWJRKEuld9dX3z3cu/d7702JYqfKXfvd7/3ve/v/bkXgD7nGEXfmVPWHiVOl+8/m4H9KwOYsO1GVbdvEsNDdqDI47JMKG5tvehprtW8Qg96jfmDqiN1EB9kzqGQaNTuiD3sa5WTJIG9RiXwBLXz1c06NZREOhkhxUnHYL/Q9wLJJUZu37xxKMY+evKUnCdQIFtK0kl3FmeW3sH0iJt/puLtp3j1EikGxx/Ly68OfgQK9EMUZhpD4d8agwgrowpKDBWtEq8VV6BWyDm5rYi7jjXrwetjtepukbZtQ/TyFFWbQ89LXMqtaAkS0XKQkS//Aih/8eTKxgY8104MMjoOUHwJjdFx+LOb0zESKBUjwOJK7wHODWxjkenK9jESiIxdv+91cMF7Pf9wDua5iDmUN6Uv0HgMfq6WYf3bDth3cs5vEbE9kkl1xVAwdrBSeO7kX4wBVAruLOVnK9/+ZsH74auDsYO61Isbuo84HJlALLFqyZF9+huVuJm44uuGlXBvN4VWdt+2X0hdLLd2IBYe3BNPekYCkQvxs/Bh6ys8vjahLN2txWVpuzVyHmC35bTHwoO+cdoCcSKgIygOQQGfHtzzTZ64O9u5jy/0+lUVogDQPhl2na58hBB3GPNzUVsg7x6DFyKDvRAS2m11hgETi6X1K7HRJOE7Q2dkqNoYKJbh909D4LFT9eW7WWtLxfEko6GuOD4v+dgZdMoXYR2vCtscIy1shyr4vnknO2MQA5bflrpyBJ0ZTOHziv1OjF3sLDfKSYKH9VQM552a1OQsPMt7t7PJbAba+19cKjbKNWW70SQ5SvpeoLLEeSsO+Ua3X9NDP4xMnGmc7n7OikO2uSXN93c7iG9GmSRU/Jz/P0l6Td+Pwd9tSii8KyKasQAAAABJRU5ErkJggg==',jang:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACXElEQVR4Xu2Xv0scQRTHnxr8EYKsprVYghw5EDxEBBsRCwu7QLAIQULKYGEhFv4BFmLEIqRcRIKFxdmIRQQ5tBBERUG4cIVcYY4QRRYRUVAMb9Y5ZmfH873Z4yJyH1hYZnbnfe47M7t7AFWeOTXc39f80rnj3qNyfumzarIuRrm6hhdx/OD2+oYlSRbU5Xp7B0miW1s/I9dxJNmCyWQ3ZLM7oqjtedkFyzG1OlTJWtI8/UeqgnGpJhiXJ5+g9Wvh9+YPEc756Z+SISXfjccKsSwJdn2YjEjItuzyDKx9HbWWZCeIBbF4++DnR4uq4k1N9bC3OMVOlC2IpNOrEbk8ALhX+6I935gyXgP3/RysBBG3oxO63JZirfRKRohJTP02kAVxalVewwk49UHLQS4Hu4eFUIKmfkSux4HROZIvWVAHhbx0RjTjObefCutzCwfNrZb+5cdHeWh744bqYxuC7YmhMXFO/bImP2aoA1LgjEUWpGBKLy5sQTldJtSpXZieF4ecWuwrde9DWG8SFSmiMjLxKW54AitBPYmB9/0RGZu0TJB3seRJ/y82gcLr34JHhw4+jDk71gR7k1SayBqMO4U63PH0xEOCONgrpzVSxHGcYpuj9Pv+GWxvb8CvpfB7WlL4eww9PX2ReyS+75sm5E6VtNrFOm+Hg6/mxHDwlZ1b+mgqbAV7DWJqEjVNxHFT4lBRr0l5a2xJtqAts7MzMOIfgOd5rCFCz0HKGjSlV0y1/3vQnfkSJKqtVx3TGrzwz0IbpWIJ2mItWGotUtKjYi1YKWIJPpTiY2uPwz/HzPhWokjkxAAAAABJRU5ErkJggg==',hero:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACzUlEQVR4Xu2WQWjUQBSGX0sDugcpFmXjKmwPlqLiRfRUqR56qVDqQaUHURAUUZAiUlCK9SgiRVBEQRA8iF481UsPKl4EEUTUQ70UtboilapQu4is/BNf+jLubt4kWVykH4Qk8ybz/vxvJhOijFiRa68MbFpdOd3fXcF1RsNSa1YDNTVwjJ2T1xCdpZtqkJQT24JYFPeRJU8itkWtSrhxfEfePHb5YYmuH9xAh2++/msY9NlcXBmJoQ3PfJufU+dVd8Tbc9IX019c3isCBAKtSGeBDNyR2KJlHDHcyz5aJ1WrmN0DnJiT4cwCpHhuZ2QfdlGDSqDtlBSZ5BpTBYdm0cSWWLqXJZmWuBFoHYwtMVaby5zR0vQOaol18F/z/wp8+XZxNxk5OxoajXZ5Dw4M7Yv0d8HZQU5+68a4yYP7/YeGw5zcDuRLXBg56qIrxFmgFAUBLM52jcXhfOr81fA5V9pcHwAQJZ1ipEgZL01NGZHVnokjdicB2E3ePbgSGWvLrmjJnk0ELjF2fGJ8mPJdXUYs2HrkkuqPJlGJwZpcK735/NWccdjExbWoSozdZN3OY+YXnp3sKS6jjuUezf74SWd6fcpt7KP5V5MmL67tOAPngPZ/UO2gPeBAT/BXDZF8LakX14oDKger0b2tSB+eDJrQwvTz0D0AJ+34p+/aokZxFohJXvA6iWiQymXPjNbirzdnxLAQgrY9VC4HydoWilTwiGb+LBAX1CWW/Or0zGEjV+mdc4urvlZ/Dc4OslM2j24HCyRgknqH+sJPShpU30GJ5je9Hi4LxEyVuqMpgOD7Y3ur9uwfu+ssyCZRiW1W+b7iVZJRU2DaUjLacWqVvmqJMejTaycir8yfj48d20372nw7zdy7GFm5NryqC7tP0vvSnAn7s4/NmfdkptbenOgzI7ETaWNaUs1BONNoUjvYaJYEpmXJwbQ0vYO/AQv/UGY4bWpRAAAAAElFTkSuQmCC',hook:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACpUlEQVR4Xu2Yv2sbMRTH1RJK8BCODMGYUDxkyNgphBI6eMgQQgieSukcSucSTIcOHYopIWPoHxBCJg8hU4ZMwQRPN3boYEI4iocgPJhSAi1P8rNl3Un3ns54MPmAuR+STl99pad7PiGemHOecce3VIr+cduY9AeS1SerMohbWFwook88/nlkiSQLtMVtbta8Qm9vr53lHJHPuXasr79STUCAlA/qmHWOYH3APKdCcnAaU2tDdZHtIFAur476K3JOYf4cdK0p7n0q8+fgrAkKkllS6LWQtE/F4Pddrt61+ufcOi7Ya/BX65t6Vqn8Uh1B4Nbbhrg5b070Yd7rdbuqbKVaHYml7oNBDkLnFOx69iAoBAmkdGTWQQdDYAvsyTN+P5Fu0pNtdlu2QODr91js7VZGnV1cJur8y6FOJPLKOZAFYnCgg3f3AxHHcqKvlejd8DrOLAfaxwfquPHxhKSTJBCy4OrOocqkO2faJVucjaschVEza5JAAB6I6T5OpYu8cqo4gCwQGU+jG7uOuQ8KEXtapmG/6nxbBpRllcMGDT9fWxdsB23yNm3KnukjSCA6UW/8EPvLw03OoNHaU1fN+oUaQKv5wSvCB+ldbJL1v/hoW0e2zaer9HrjBEhQkNgdgOA3+6+zTbiK2YJs2EEya1JrMGsKi8B9nj1DE2sQHrb7Ir3oq6UlpXE1Wh5prem0UCMdUxyNk4NrI2e9lw+qWXfQT4398q+cEBkUxTaVbR21NkmHn70UWoM4csB0JI8s96hMxcGkozPsyoZO+/F6GrCj2Oti/1zArzL8wGQ7bbalMhUHUVDyc7wxj0XykgObIIHgBET0+5Z+g6AwUyjcg7WHdZo19/dCH0ECkdO6dge3HBBlTi+AdUJhr0HEtRbRzSKRa/Ifh5ouaw45uSoAAAAASUVORK5CYII=',press:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACUUlEQVR4Xu2XMUgCURjHXxENDnKTSIE4RDg6hTSIgxRIOIVEgUODBUFESEFDQ1OERGM5NASFRKMERURTSNMRBSINIhQSDYdDa/G948W9V53f551K4Q/kPe/ee9//vu9737tjrEeP7tJHNe/1aB/UOVYa7wbJ5gDFGIibCnsoU75R1NkHRWQ/1pob4gB4QEoU0AIFQb+Pd522WND54JYHgaL+js5Fsgc7DUmgpnm5PqctBdIuNowG20gnmdfv5zYa9Tra1lPNHHt6c4eeA5A82A16Ap1CKjO3uzPcXiZX+NFuPmt/fy0VYyMBPxtfLfyfMkPaxQLhKSuqV9UxYhdTQYUYThERXkFgdod3I6GAWT42zfAKUltmGpTKNd5eb6d5CyEGsem9G1SY0bu4VQ84pWUPqqgPAJ6yIu63zYPdAhVieMGE0mBHpVqXfnZg8w9ACVQ5L+n8krVNRMOMDbKvVr0PVF7wZ7cAlYMA7OSjlRg3koiEuTj9ztyhVvavTqT/i/FZtrGc5ONhHmUHA2SBl3r5mygKE+FQ+0PcSdAeFGF2Qxzlqw591EEOVs6G3NDHRqfxn55cIPYzsFo1WDCocZFO+lib4Ok+sTtVoOLPXYWkyxfzeVc8OHmYkdY5jpd/PEqhXpLroGdo7GtxJ30s6BwE3mpRxnjpi5rrO+kjIQlcuo8hl20G/kSxFXiQjUiW1o+qzSyjUNdlNsWfnIOdxtaDC7mSpEfzye94wz6z5DTj+dWQhqjrHsd/X4GUgyqPD/K5LELX7MEo/O0QU1E95wafHLb3dbRc4rcAAAAASUVORK5CYII=',scarlet:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAC1ElEQVR4Xt2YP2gTURjAP0spEkQylFA6ZAhVOohIkCAiDg5ZlOJ0SIdQREScxKF0KqVjJicRESkOIqFjB+nUsQYpIhVOkVCjVAmxHLUcmqXyveuXvrt77+59L6Ep/UF5d+/v79733stdAXrgbCa7vzt9Yx9T7Cbt3oYhbiOSiYL59clxkY2prh4XliAO+uN2UaQktO3+EkIE3hOYT+XyLHMkWYJJyJI0i6pZpgc0lTQWjM5YVCgNbn3iVFrHhLzG+kHJ3e52s+t7Wg8jwX7LRUFZnaRxiAcFW3B8cky42qY6dMfSsQgxoQo1ewb7CUUhiYEKyoe6DmtB+enxmv7k9UnIZVysBftFWph7Ejy38ibmmV+qxvI8Z0r7PGlhthJUSQzPPTaS5TLMbUCg0L92UymL0ENg2m58FbOYL0xAc2aWNSRbEAesOfdCgzi1F+I+Oou6ehzYgggJESgi56GonIczqOLDzk6qq5UgcrlcCXVeLVfg/eqrUBnmEW+fzYfq46/G89zpVEGrTUJ8+vkbvLtz4pbk5Gsswzq9YC1IYntrq91rGSzHMoTq2mAtiNz8/A2uvQw2iAos+/P9HbgPrkO2eMXGz1wQF7S8qC9VnO6A8jVBeXf8MfAbLngb61aC/E2y0RYDLcMaQHE0Niju2NHCBCx3Ng/LtvAyC9iWXvXxDfp+K/ieJlRv1UaCcmdXs54Q0EFl9fmnUFp8GFQ7eBA6bkgk6VuEMBJEsDN661Wda42lYEMQhZmy9vzjYPRGLaN7NUc+zj4S6cXqE62DyazJsAWjoPDm6wWl0IXpBbZQlJ6OmaNAuQaTwsiF05cq/LEQY4cjmfBvZCZzpuuVywWfnSvn8yLtOKVE55FaXZTf+tIUaat1+M8l398Lte34f2OSxrs4ypYrDjeAxYM0jSG71WTX6ghhCVJ45TCZQm2oD1NYgoPg5Aj2El7CJswnZwYHxX/nWimvzPhNhwAAAABJRU5ErkJggg==',crow:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAACm0lEQVR4Xu2YMUsjQRSAR7EQCUuwkCASglgdIhYpxELEYhFLsRArC4srw1VXHCJWVuIPEBELK7EQEUkhYhEsLCwsLIKEECRYHMsS5ArR402cYXZ3Zve93U0U8QNBs7Nvvnnvzc7GHkbEGsi+EW/x4D47PZT7+yiDQS43kqfcEqTB3iiSvdjZMHKu6/CfMGCBlCqgBT+Kb8GkkDZJsTiVdD7OaaOOjkMSdJzwDdAJjIK6nVat3qfm4I9vevRoH5pwc350LDUZDPWHqlbSmMGo51m3MB47uhJbmXSeSm7rNbA+U4nNGfSdmapw5WCDWbn2kec2o3fkY709ZunPnhTDHnfppKSDfHpB9KsPlFj0oKVZ1vn+hieP86vev3k7vLce9OCXKTEpg5CFvn7S4RPg5d9LO5vIF1fUbFDeu+NNHnhyZZPlcgU2ay+xy/KRFGg2ax4Z05jyzhofZ5d2US+u6E0iHhUCVc6EbsxwnvZGjsogoAb2Z0uHaYx/oVGgBQW3h+vGmDC5LkNCCq5RBcmbRPSiCZ2kKji+2F4gdpOge1ANWLm+MQpiegwrx58axpkMQDamp4ry6tavndAQv7dLUppa3liCAGQQJM9PLrhAJyFnECgMD/FsTEyOBbJSe3zi19MCvUkElC/dOij9B5AF/YCwOB382KVdspAf9C7+KDw9mLR8OuLEVNtACkKgASsTmCOTsfhn2eygvDaC/A/XnL3giddQvrA7zl9+rdVydeuSLxLoXQwBhSRMpEr+WF5nhcKoZ6Ja7YGxs5/yM50cBlIPilUD6oQAF3pH/d0/Vo2BQe7iqBKrmMp9dVXmw2ZmbHTmdCV+dluyD0kZFIRlUiVuWVViCQJRkmnIAbEFwyTTkkss2A0SZbAb/AcYEygPr4QjXAAAAABJRU5ErkJggg=='};
const VN_COL={frost:'#8ad8ff',jang:'#6ad8ff',hook:'#f2d040',press:'#f2a24a',scarlet:'#ff6a5a',crow:'#c8c8d8'};
const VN_TAG={frost:'서리 대장 · 제로냉동 경비대',jang:'장 실장 · 제로냉동설비 책임자',hook:'후크 · 사채왕',press:'프레스 · 고철장 주인',scarlet:'스칼렛 · THE PIT 챔피언',crow:'크로우 · 할렘의 지배자'};
const VN_L={frost:[['e','여긴 영하 40도다. 런닝 바람으로 올 데가 아니야.'],['h','저 파란 기둥, 오늘 멈추러 왔어.'],['e','그럼 너부터 얼려 주지. 서리 부대 대장이 상대한다.']],jang:[['e','윤 순경의 개가 여기까지 기어 들어왔군.'],['h','할렘 사람들 돈으로 이딴 걸 돌렸지?'],['e','박사님의 「심장」은 멈추지 않아. Z-01이 날 지키는 한.'],['h','그럼 그 심장부터 멈춰 주지.']],hook:[['e','흐흐… 김씨 빚을 대신 갚으러 왔나? 내 이자는 하루에 열 배야.'],['h','텐트촌 사람들 빚 문서, 오늘 전부 찢어 주지.'],['e','좋아. 장부에 네 이름도 한 줄 적어 주마. 「갚을 능력 없음」.']],
 press:[['e','고철이 하나 더 늘겠군.'],['h','그 하얀 트럭, 새벽마다 어디로 가는지 알아야겠어.'],['e','궁금하면… 이 해머부터 버텨 봐라.']],
 scarlet:[['e','말 많은 놈은 딱 질색이야. 3초 안에 눕혀 줄게.'],['h','그럼 3초만 버티면 되겠네.'],['e','…재밌네. 무패 기록에 한 줄 더 보태 볼까?']],
 crow:[['e','…여기까지 올라왔군. 장 실장이 왜 나한테 돈을 주는지 아나? 아무도 이 위로 못 올라오니까.'],['h','그 계약, 오늘로 끝이야.'],['e','좋다. 네가 죽거나, 내가 지거나.']]};
const VN_HINT={frost:'💡 바닥 파란 원은 얼음 가시 · 돌진은 벽에 박히게 유도!',jang:'💡 🔧 밸브 4개를 잠가 보호막을 깨요 · 냉기 고리는 점프!',hook:'💡 동전 주머니 · 갈고리가 날아오면 붉은 원 밖으로!',press:'💡 해머를 치켜들면 원 밖으로 · 벽에 박히면 기회!',scarlet:'💡 연타는 X로 막고, 공격이 끝난 틈을 노려요',crow:'💡 쇠파이프를 크게 들면 보라색 원 밖으로!'};
let VN=null;
function vnIntro(k,done){vnClose();const L=VN_L[k];if(!L){done&&done();return}let el=$('p4vn');if(!el){el=document.createElement('div');el.id='p4vn';el.className='p4ui';document.body.appendChild(el)}
 el.style.setProperty('--vc',VN_COL[k]);el.innerHTML=`<div class="vdim"></div><div class="vt"><div class="vin"><div class="vp"><img src="${VN_FACE[k]}" alt=""></div><div class="vx"><b>${VN_TAG[k]}</b><p></p></div></div></div><div class="vb"><div class="vin"><div class="vp"><img src="${VN_FACE.hero}" alt=""></div><div class="vx"><b>나</b><p></p></div></div><i class="vtap">터치 ▶</i></div>`;
 el.hidden=false;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');
 VN={k,i:0,L,el,done,t0:performance.now(),next(){if(performance.now()-VN.t0<350)return;VN.t0=performance.now();VN.i++;if(VN.i>=L.length){const d=VN.done;VN.done=null;vnClose();ffShow('FIGHT!','fight',1100);B.tone('square',880,880,.3,.07);B.tone('sawtooth',220,440,.35,.05);nz(.4,3000,800,1,.06);SHK=.25;if(VN_HINT[k])setTimeout(()=>B.tip(VN_HINT[k],2600),1100);d&&d();return}vnDraw()}};
 el.onpointerdown=e=>{e.preventDefault();e.stopPropagation();VN&&VN.next()};vnDraw()}
function vnDraw(){if(!VN)return;const{L,i,el}=VN,cur=L[i],sub=L.slice(0,i+1),lastE=[...sub].reverse().find(l=>l[0]==='e'),lastH=[...sub].reverse().find(l=>l[0]==='h');
 el.querySelector('.vt p').textContent=lastE?lastE[1]:'…';el.querySelector('.vb p').textContent=lastH?lastH[1]:'…';
 el.querySelector('.vt').classList.toggle('dim',cur[0]!=='e');el.querySelector('.vb').classList.toggle('dim',cur[0]!=='h');
 const box=el.querySelector(cur[0]==='e'?'.vt':'.vb');box.classList.remove('pop');void box.offsetWidth;box.classList.add('pop');B.tone('square',cur[0]==='e'?330:520,cur[0]==='e'?260:620,.07,.04)}
function vnClose(){if(!VN&&!$('p4vn'))return;const el=$('p4vn');if(el){el.hidden=true;el.onpointerdown=null}const d=VN&&VN.done;VN=null;if(d)try{d()}catch(e){console.error(e)}}
function hzBossStart(k,o){if(DF||(fading&&!(o&&o.force)))return;const b=HZ.bosses[k],c=HZB[k],h=hzS();if(!b)return;
 if(!b.warn){b.warn=iconTag('❗');b.warn.position.y=k==='press'?3.1:2.8;b.warn.visible=false;b.g.add(b.warn)}const u=b.g.userData;u.armR=b.r.RA;u.armL=b.r.LA;u.legL=b.r.LL;u.legR=b.r.RL;
 b.fight=1;for(const q of['LL','RL','RA','LA'])if(b.r[q])b.r[q].rotation.x=0;b.g.rotation.x=0;const ry=o?o.ry:b.g.rotation.y,x=o?o.x:b.x+Math.sin(ry)*1.2,z=o?o.z:b.z+Math.cos(ry)*1.2;if(o){b.g.position.set(x,o.y!=null?o.y:60.7,z);b.g.rotation.y=ry}
 DF={g:b.g,b,c:null,x,z,ry,hp:c.hp,max:c.hp,atk:1.4,wind:0,ph:0,warn:b.warn,nm:c.nm,ic:c.ic,kind:'hzboss',k,sp:c.sp,dmg:c.dmg,cd:c.cd,wt:c.wt,reach:c.reach,sct:2.5,fx:[],ph2:0,smk:0};
 h.bfight=k;sfx('busted');SHK=.25;if(!(o&&o.quiet)){DF.frz=99;vnIntro(k,()=>{if(DF&&DF.k===k)DF.frz=0})}bossBar(DF);B.tone('sawtooth',90,180,.6,.06)}
function hzBossEnd(d){kodStop(d.b.g);barkHide();vnClose();hzFxClear(d);gruntsClear();const b=d.b;b.fight=0;d.warn.visible=false;b.g.visible=true;const u=b.g.userData;delete u.armR;delete u.armL;delete u.legL;delete u.legR;
 b.g.position.set(b.x,b.y0!=null?b.y0:(d.k==='crow'?.8:0),b.z);b.g.rotation.set(0,b.ry0,0);for(const p of['RA','LA','LL','RL'])if(b.r[p])b.r[p].rotation.x=0;if(d.k==='crow')crowSit(b);DF=null;bossBar(null);delete hzS().bfight}
function hzbTick(d,dt){const dx=pl.x-d.x,dz=pl.z-d.z,dd=Math.hypot(dx,dz)||.01,r=d.b.r,k=d.k;d.windSave=d.wind;if(d.stuck>0)d.stuck-=dt;bossBar(d);
 for(let i=d.fx.length-1;i>=0;i--){const o=d.fx[i];if(o.t==null)continue;o.t-=dt;o.inner.scale.setScalar(Math.max(.05,1-o.t/o.t0));o.g.children[0].material.opacity=.5+Math.sin(performance.now()/60)*.35;if(o.t<=0){PZ.remove(o.g);d.fx.splice(i,1);if(o.fn)o.fn(o)}}
 if(d.counter>0){d.counter-=dt;if(d.counter<=0&&dd<2.5&&!pl.kneel){d.ry=Math.atan2(dx,dz);const y0=d.g.position.y;slashArc(d.x+dx/dd*.4,y0+1.2,d.z+dz/dd*.4,d.ry,1.3,0xff2a2a,0,1);flashFx(pl.x,pl.y+1.2,pl.z,2.2,0xff6060);hurt(8,'🥊 스칼렛의 카운터!','hzboss');B.tip('⚡ COUNTER!',700)}}
 if(d.pull){hookPullTick(d,dt,dx,dz,dd);return dd}
 if(d.charge){pressChargeTick(d,dt);return dd}
 if(d.shout>0){d.shout-=dt;d.ry=Math.atan2(dx,dz);const q=performance.now()/70;r.RA.rotation.x=-2.5+Math.sin(q)*.2;r.LA.rotation.x=-2.5-Math.sin(q)*.2;d.g.position.set(d.x+Math.sin(q*1.7)*.03,gyAt(d.x,d.z),d.z);d.g.rotation.set(-.12,d.ry,0);if(d.shout<=0){r.RA.rotation.x=r.LA.rotation.x=0;d.g.rotation.x=0;d.atk=Math.max(d.atk,.8);const f=d.onShout;d.onShout=null;if(f)f()}return dd}
 if(d.smk>0){d.smk-=dt;if(d.smk<=0){d.b.g.visible=true;const a=pl.ry+Math.PI;d.x=pl.x+Math.sin(a)*1.6;d.z=pl.z+Math.cos(a)*1.6;smokeFx(d.x,d.g.position.y,d.z,0x7a40c0,1);d.ry=Math.atan2(pl.x-d.x,pl.z-d.z);d.wind=.38;d.atk=0;B.tip('🐦‍⬛ 뒤다!!',900);B.tone('triangle',1200,300,.2,.05)}else{d.b.g.visible=false;return dd}}
 if(d.cmb>0){d.ct=(d.ct||0)-dt;if(d.ct<=0){d.cmb--;d.ct=.3;d.ry=Math.atan2(dx,dz);d.x+=dx/dd*Math.min(dd-.9,.9);d.z+=dz/dd*Math.min(dd-.9,.9);r.RA.rotation.x=d.cmb%2?-1.7:.2;r.LA.rotation.x=d.cmb%2?.2:-1.7;B.tone('square',300,200,.05,.04);{const y0=d.g.position.y,up=d.ph2&&!d.cmb;slashArc(d.x+dx/dd*.5,y0+(up?.8:1.25),d.z+dz/dd*.5,d.ry,up?1.6:1.05,up?0xff3a1a:0xff5a5a,up?1:0,d.cmb%2?1:-1);
   if(dd<2.1&&!pl.kneel){hurt(6+(Math.random()*3|0)+(up?4:0),up?'🔥 스칼렛의 불꽃 어퍼컷!!':'🥊 스칼렛의 연타!','hzboss');if(up){pl.vy=9;pl.g=false;pillarFx(pl.x,pl.y,pl.z,0xff4a1a);SHK=.45}}}if(!d.cmb)d.flinch=.55}d.g.position.set(d.x,gyAt(d.x,d.z),d.z);d.g.rotation.y=d.ry;return dd}
 if(d.raise>0){d.raise-=dt;d.warn.visible=true;r.RA.rotation.x=r.LA.rotation.x=-2.8;d.g.rotation.y=d.ry;d.g.position.set(d.x,gyAt(d.x,d.z),d.z);return dd}
 d.sct-=dt;if(d.wind>0||d.stk>0)return fighterTick(d,dt);if(d.flinch>0&&d.sct>0)return fighterTick(d,dt);if(d.flinch>0){d.flinch=0;d.g.rotation.x=0;d.g.rotation.z=0}
 if(d.sct<=0&&!pl.kneel){
  if(k==='hook'&&d.alt&&dd>2.4&&dd<10){d.alt=0;d.sct=3.6+Math.random();hookPull(d);return dd}
  if(k==='hook'&&dd>2.6&&dd<12){d.alt=1;d.sct=(d.ph2?3:4.2)+Math.random()*1.5;d.atk=1;r.RA.rotation.x=-2.4;B.tip('💰 후크가 동전 주머니를 던졌어요 — 붉은 원 밖으로!',1200);const o=hzRing(d,pl.x,pl.z,1.5,.95),y0=d.g.position.y;projFx(d.x,y0+1.9,d.z,o.x,y0+.2,o.z,.95,3,partMesh([[.42,.42,.42,0xc8a040,0,0,0],[.2,.14,.2,0x8a6a20,0,.26,0],[.2,.2,.02,0xffe066,0,0,.22]]));o.fn=o=>{coinBurst(o.x,y0,o.z);ringFx(o.x,y0,o.z,2.4,.4,0xffd23a);if(Math.hypot(pl.x-o.x,pl.z-o.z)<o.r&&!pl.kneel){hurt(11,'💰 묵직한 동전 주머니에 맞았어요!','hzboss');pl.stun=Math.max(pl.stun||0,.3)}floatTxt(o.x,1,o.z,'💰 쨍그랑!','#ffd23a');B.tone('square',1400,900,.1,.05)};return dd}
  if(k==='press'&&dd>4&&dd<13&&((d.pc=(d.pc||0)+1)%2)){d.sct=4.6+Math.random();pressCharge(d,dx/dd,dz/dd);return dd}
  if(k==='press'&&dd>=6.5&&dd<15){d.sct=3.8+Math.random();scrapThrow(d);return dd}
  if(k==='press'&&dd<6.5){d.sct=5.5+Math.random()*1.5;d.raise=1.1;B.tip('🔨 프레스가 해머를 치켜들었어요 — 멀리 피하거나 점프!',1300);const o=hzRing(d,d.x,d.z,3.5,1.1,0xff6a20);o.fn=o=>{d.raise=0;d.warn.visible=false;SHK=.55;sfx('thud');{const y0=d.g.position.y;crackFx(o.x,y0,o.z);dustBurst(o.x,y0,o.z,1.3);ringFx(o.x,y0,o.z,5,.45,0xff8a30);ringFx(o.x,y0,o.z,3.6,.32,0xffe0a0,.8);slashArc(d.x,y0+1.6,d.z,d.ry,2.2,0xffb060,1);flashFx(o.x,y0+.4,o.z,5,0xffc080)}B.tone('sawtooth',70,40,.5,.1);r.RA.rotation.x=r.LA.rotation.x=-.4;const air=pl.y>gyAt(pl.x,pl.z)+.3;if(Math.hypot(pl.x-o.x,pl.z-o.z)<o.r&&!air&&!pl.kneel){hurt(20,'🔨 해머 내려찍기!! 땅이 갈라졌어요','hzboss');const L=Math.hypot(pl.x-o.x,pl.z-o.z)||1;pl.x+=(pl.x-o.x)/L*1.4;pl.z+=(pl.z-o.z)/L*1.4;pl.stun=Math.max(pl.stun||0,.6)}else floatTxt(pl.x,1.9,pl.z,air?'점프로 피했다!':'피했다!','#9fe8ff');d.stuck=1.5;d.flinch=1.5;floatTxt(d.x,2.6,d.z,'💥 해머가 박혔다! 지금!','#ffd23a')};return dd}
  if(k==='scarlet'&&dd<3.2){d.sct=3.2+Math.random()*1.2;d.cmb=4;d.ct=.35;d.warn.visible=true;setTimeout(()=>{if(DF===d)d.warn.visible=false},400);B.tip('🥊 스칼렛의 4연타!',800);return dd}
  if(k==='crow'&&d.ph2&&((d.cc=(d.cc||0)+1)%3===0)){d.sct=2.6;smokeFx(d.x,d.g.position.y,d.z,0x7a40c0,1.2);d.smk=.55;d.flinch=0;B.tone('sawtooth',300,80,.3,.05);return dd}
  if(k==='crow'&&dd<5.5){d.sct=(d.ph2?2.8:3.8)+Math.random()*1.2;d.raise=d.ph2?.7:.95;B.tip('🐦‍⬛ 크로우가 쇠파이프를 크게 치켜들었어요 — 보라색 원 밖으로!',1200);const fx_=dx/dd,fz_=dz/dd,o=hzRing(d,d.x+fx_*1.7,d.z+fz_*1.7,2.3,d.raise,0xa040ff);o.fn=o=>{d.raise=0;d.warn.visible=false;SHK=.45;B.tone('sawtooth',90,40,.4,.1);a3hit(o.x,d.g.position.y,o.z,'pipe',true);r.RA.rotation.x=.4;{const y0=d.g.position.y;slashArc(d.x,y0+1.3,d.z,d.ry,2.6,0xb060ff,0,1);setTimeout(()=>slashArc(d.x,y0+1.1,d.z,d.ry,2.2,0xffffff,0,1),40);crackFx(o.x,y0,o.z);ringFx(o.x,y0,o.z,3.4,.35,0xa040ff);dustBurst(o.x,y0,o.z,.8);flashFx(o.x,y0+.6,o.z,3.5,0xc080ff)}if(Math.hypot(pl.x-o.x,pl.z-o.z)<o.r&&!pl.kneel){hurt(17,'🐦‍⬛ 크로우의 쇠파이프 풀스윙!!','hzboss');pl.x+=fx_*1.6;pl.z+=fz_*1.6;pl.stun=Math.max(pl.stun||0,.6)}else floatTxt(pl.x,pl.y+1.9,pl.z,'피했다!','#9fe8ff');d.flinch=.7;d.stuck=.7};return dd}}
 return fighterTick(d,dt)}
function hzBossHit(d,dmg){if(d.ko)return;const c=HZB[d.k];{const nw=performance.now();d.hn=nw-(d.hT||0)<2000?(d.hn||0)+1:1;d.hT=nw;if(d.hn>=4&&!(d.raise>0)&&!(d.cmb>0)&&!(d.stuck>0)){d.hn=0;setTimeout(()=>{if(DF===d&&!d.ko&&!(d.raise>0)){d.flinch=0;d.wind=Math.min(d.wt||.6,.4);d.atk=0;d.g.rotation.x=0;floatTxt(d.x,d.g.position.y+2.5,d.z,'💢 반격!','#ff6a5a',1)}},60)}}
 if(d.k==='scarlet'&&!(d.stuck>0)&&!(d.cmb>0)&&Math.random()<.3){d.flinch=0;const s=Math.random()<.5?1:-1;smokeFx(d.x,d.g.position.y,d.z,0xff8a8a,.6);d.x+=Math.cos(d.ry)*1.7*s;d.z-=Math.sin(d.ry)*1.7*s;floatTxt(d.x,d.g.position.y+2.1,d.z,'💨 회피!','#9fe8ff');d.counter=.3;B.tone('triangle',800,1200,.08,.04);return}
 if(c.armor&&!(d.stuck>0)){d.flinch=Math.min(d.flinch||0,.08);if(d.windSave>0)d.wind=d.windSave;dmg=Math.max(.5,dmg*.6);floatTxt(d.x,d.g.position.y+2.4,d.z,'🛡️ 꿈쩍도 안 해','#cccccc')}
 if(d.shout>0){dmg*=.3;floatTxt(d.x,d.g.position.y+2.6,d.z,'🛡️ 방어 ↑','#9fd0ff')}if(d.stuck>0)dmg*=1.6;d.hp-=dmg;d.atk=Math.max(d.atk,.5);floatTxt(d.x,d.g.position.y+2.2,d.z,'-'+(Math.round(dmg*10)/10),'#ff8a5a');
 if(!d.ph2&&d.hp<=d.max/2){d.ph2=1;d.cmb=0;d.raise=0;d.wind=0;d.stk=0;d.warn.visible=false;if(d.k==='hook'){billRain(d.x,d.g.position.y,d.z,3.2);bossShout(d,'수금원들!! 이 녀석 털어!!',()=>spawnGrunts2('💰 후크 수금원',2))}else if(d.k==='crow'){smokeFx(d.x,d.g.position.y,d.z,0x5a2a9a,1.6);if(HT.clr)bossShout(d,'애들은 전부 뻗었군. 좋다, 나 혼자 끝내 주지.',()=>{d.sp=4.6;d.cd=.9;d.wt=.42;if(d.b.r.coat)d.b.r.coat.visible=false});else bossShout(d,'재밌군. 얘들아, 들어와!',()=>{d.sp=4.4;d.cd=.95;d.wt=.45;if(d.b.r.coat)d.b.r.coat.visible=false;spawnGrunts2('🐦‍⬛ 크로우 부하',3)})}else if(d.k==='scarlet'){pillarFx(d.x,d.g.position.y,d.z,0xff3a1a);bossShout(d,'좋아… 이제 진심이다!!',()=>{d.sp=5.2;d.cd=.65;B.tip('🔥 스칼렛이 더 빨라졌어요!',1400)})}else if(d.k==='press'){ringFx(d.x,d.g.position.y,d.z,6,.6,0xff6a20);dustBurst(d.x,d.g.position.y,d.z,1);bossShout(d,'으아아아!! 부숴 버린다!!',()=>{d.sct=Math.min(d.sct,.8)})}}
 if(d.hp<=0){if(PIT.match&&!d.ko){d.ko=1;d.frz=99;gruntsClear();koFx(true);setTimeout(()=>{if(DF===d)hzBossWin(d)},3600);return}if(!PIT.match&&!d.ko){d.ko=1;d.frz=99;d.wind=0;d.raise=0;d.stk=0;d.warn.visible=false;hzFxClear(d);gruntsClear();slowT=Math.max(slowT||0,.8);SHK=.4;ffShow('K.O.','ko',1400);B.tone('sine',90,30,.9,.16);setTimeout(()=>{if(DF===d)hzBossWin(d)},2600)}}bossBar(DF)}
// 📣 보스 외침 — 대화창 대신 화면 중앙에 크게 · 플레이어는 계속 움직이고 싸울 수 있어요 (외치는 동안 보스는 공격 안 하고 방어 ↑)
function bossShout(d,txt,after){const ms=readMs(txt);d.shoutG=!!after;d.shout=ms/1000;d.onShout=()=>{if(after){barkHide();after()}};d.flinch=0;B.tip(`${HZB[d.k].ic} ${HZB[d.k].nm}: “${txt}”`,Math.min(2600,ms));SHK=.3;B.tone('sawtooth',110,220,.35,.07);B.tone('square',220,160,.3,.04,.12)}
// 💬 자동으로 사라지는 대화창 — 닫기 버튼 없이, 게임은 멈추지 않아요 (읽을 시간만큼 떠 있다가 사라짐)
const readMs=t=>Math.max(2200,Math.min(4200,1300+t.length*85));
function barkFx(ic,nm,txt,ms){let el=$('p4bark');if(!el){el=document.createElement('div');el.id='p4bark';el.className='p4ui';document.body.appendChild(el)}
 el.innerHTML=`<div class="pt">${ic}</div><div class="bd"><b>${nm}</b><p>${txt}</p><i><s></s></i></div>`;el.hidden=false;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');const s_=el.querySelector('s');s_.style.transition='none';s_.style.width='100%';void s_.offsetWidth;s_.style.transition=`width ${ms}ms linear`;s_.style.width='0%';
 clearTimeout(barkFx.t);barkFx.t=setTimeout(barkHide,ms)}
function barkHide(){const el=$('p4bark');if(el)el.hidden=true;clearTimeout(barkFx.t)}
function shoutFx(ic,nm,txt,col){let el=$('p4shout');if(!el){el=document.createElement('div');el.id='p4shout';el.className='p4ui';document.body.appendChild(el)}
 el.innerHTML=`<small>${ic} ${nm}</small><b>“${txt}”</b>`;el.style.setProperty('--sc',col||'#ff5a3a');el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(shoutFx.t);shoutFx.t=setTimeout(()=>el.classList.remove('on'),1900)}
function spawnGrunts2(nm,n){for(let i=0;i<n;i++){const g=mkPerson({skin:0xd8a27a,hair:[0x111111,0xd0a020][i%2],top:[0x2a2a2a,0x3a1a1a][i%2],topStyle:'hood',bot:0x2a2a3a,shoe:0x111111});const tg=nameTag(nm,'#ff9a9a');tg.position.y=2.15;g.add(tg);const ww=iconTag('❗');ww.position.y=2.5;ww.visible=false;g.add(ww);PZ.add(g);
 const a=Math.random()*6.28;GR.push({g,x:pl.x+Math.cos(a)*9,z:pl.z+Math.sin(a)*9,ry:0,hp:4,atk:1.5+i,wind:0,ph:0,warn:ww,nm:nm.replace(/^\S+\s/,''),kind:'grunt',sp:3.5,dmg:[6,9],cd:1.8})}}
function hzBossWin(d){const k=d.k,h=hzS();h.bw=h.bw||{};h.bw[k]=dayIdx()+1;hzBossEnd(d);sfx('item');SHK=.35;S.sk.run=(S.sk.run||0)+40;const G=[HZB[k].ic,HZB[k].nm];let L;
 if(k==='hook'){S.money+=3000;addItem('ledger',1,true);L=[[...G,'크윽… 이, 이 장부만은…!'],['🙂','나','후크 품에서 떨어진 낡은 장부… 「제로냉동설비 — 매달 300만 원 · 할렘 통행 보장」'],[...G,'…가져가. 대신 김씨 빚은 없던 걸로 하지. 그 정도 체면은 남겨 줘.']];setTimeout(()=>{getPop('📒','후크의 비밀 장부','현금 3,000원 · 할렘 명성 +20');hzRep(20,'후크를 꺾었다')},700)}
 else if(k==='press'){S.money+=2000;addItem('tlog',1,true);L=[[...G,'쿨럭. 해머보다 단단한 놈이군.'],[...G,'그 하얀 트럭… 매일 새벽 내 고철장 앞에 서서 뭔가 차가운 걸 싣고 간다. 운행일지는 내 사무실에 있다. 가져가. 나도 그 냉기가 싫었어.'],['📋','냉동트럭 운행일지','03:00 배수로 철문 출발 · 03:20 할렘 고철장 앞 정차, 운전수 하차 후 짐 싣기 · 이후 지하차도 공사장 B-3'],['🙂','나','고철장 앞에 서 있는 동안… 뒤에 몰래 매달리면 이 트럭이 어디로 가는지 직접 볼 수 있겠어.']];setTimeout(()=>{getPop('📋','냉동트럭 운행일지','현금 2,000원 · 할렘 명성 +25');hzRep(25,'프레스를 꺾었다');if(!S.clue[7])setTimeout(()=>gotClue(7,'📋 운행일지: 「03:00 배수로 출발 → 03:20 할렘 고철장 앞 정차 → 지하차도 공사장 B-3」'),1600)},700)}
 else if(k==='scarlet'){S.money+=5000;addItem('pglove',1,true);addItem('pgloveL',1,true);L=[[...G,'하. 오랜만에 재밌었어. 이 글러브, 네가 가져.'],[...G,'크로우한테 갈 거지? 그 사람… 폐호텔 뒤 배수로를 지키고 있어. 뭔가 차가운 걸.']];setTimeout(()=>{getPop('🥊','THE PIT 챔피언!','상금 5,000원 · 스칼렛의 글러브 · 할렘 명성 +25');hzRep(25,'THE PIT 챔피언')},700)}
 else{addItem('dkey',1,true);h.rep=100;h.king=1;HT.raid=false;HT.stage=5;L=[[...G,'강하군. 오랜만에 무릎을 꿇어 본다.'],[...G,'장 실장… 제로냉동설비의 그 양복쟁이. 매달 돈을 보내면서 배수로에 아무도 들이지 말라더군. 그 계약도 오늘로 끝이다.'],[...G,'좋아. 오늘부터 할렘의 밤은 네 것이다. 이 열쇠도.'],[...G,'폐호텔 뒤 배수로 철문… 그 너머 지하차도 공사장에서 「제로냉동설비」가 뭔가를 만들고 있다. 땅 밑의 차가운 심장이라고 하더군.'],['🙂','나','지하차도 공사장… 닥터 제로의 「제어기」가 거기 있는 걸까?']];
  setTimeout(()=>{getPop('👑','할렘의 왕!','배수로 철문 열쇠 · 할렘 명성 MAX · 통행세 영구 면제');if(!S.clue[3]){addItem('token',1,true);setTimeout(()=>gotClue(3,'🪙 크로우의 코트 안쪽에서 떨어진 금속 토큰 — 「Z-LAB 출입 토큰」!'),1400)}},700)}
 saveS();if(PIT.match)pitAfterBoss(true);setTimeout(()=>say(null,L),400)}
function hzBossLose(){if(PIT.match){pitLose();return}if(HT.raid||HT.in){htReset()}const d=DF;if(!d)return;const k=d.k,h=hzS();h.blose=h.blose||{};h.blose[k]=dayIdx();hzBossEnd(d);let m='';if(S.money>0){const l=Math.min(S.money,Math.max(500,Math.ceil(S.money*.3)));S.money-=l;m=`${l.toLocaleString()}원을 빼앗기고 `}saveS();
 busted(null,`😵 ${HZB[k].nm}에게 졌다…`,m+'할렘 은신처에서 정신을 차렸어요. 내일 다시 도전할 수 있어요');fadeDo('😵 …은신처 매트리스 위에서 눈을 떴어요','',()=>{passTime(90);pl.x=X(110);pl.z=9;pl.y=0;S.hp=35;saveS()},900)}

function harlemGate(talk){const h=hzS(),d=dayIdx(),bs=S.pz.bs||{},G=['🕶️','망보는 놈'];
 if(h.toll===d||(h.rep||0)>=30||h.king){say(NP.hl1,[[...G,(h.rep||0)>=30?'(고개를 까딱하며 길을 비킨다) …들어가쇼, 형님.':'오늘 통행세는 받았어. 얌전히 다녀.']]);return}
 const ch=[['💸 통행세 500원 낸다',()=>{if(S.money<500){B.tip('💰 돈이 모자라요…',1400);say(NP.hl1,[[...G,'빈털터리잖아? 꺼져… 아니면 한판 붙든가.']]);return}S.money-=500;h.toll=d;sfx('pay');drawHud();saveS();say(NP.hl1,[[...G,'똑똑하네. 오늘은 들어가도 좋아. 밤엔 몸조심하고.']])}],
  ['😤 못 내! (한판 붙기)',()=>{hzThug(NP.hl1.x+1,NP.hl1.z,'망보는 놈',6)}]];
 if(bs.boss==='win')ch.unshift(['⛓️ 쇠사슬을 꺾은 게 나야',()=>{h.toll=d;hzRep(15,'쇠사슬을 꺾은 놈');say(NP.hl1,[[...G,'…당신이 쇠사슬을? (침을 꿀꺽) 지, 지나가쇼. 오늘은 공짜요.']])}]);
 say(NP.hl1,[[...G,talk?'뭘 봐? 여긴 할렘이다. 경찰도 못 들어오는 곳이지. 들어가려면 통행세 500원.':'어이 어이, 거기 멈춰! 처음 보는 얼굴인데… 할렘에 들어오려면 통행세 500원이다.',ch]])}
function hzThug(x,z,nm,hp,lk){if(DF)return;const g=mkPerson(lk?Object.assign({},lk,{rig:1}):{skin:0xd8a27a,hair:[0x111111,0xd0a020,0x8a2a2a][Math.random()*3|0],top:[0x2a2a2a,0x3a1a1a,0x1a2a3a][Math.random()*3|0],topStyle:'hood',bot:0x2a2a3a,shoe:0x111111});PZ.add(g);const ww=iconTag('❗');ww.position.y=2.5;ww.visible=false;g.add(ww);
 DF={g,c:null,x,z,ry:0,hp:hp||5,atk:.9,wind:0,ph:0,warn:ww,nm:nm||'할렘 양아치',kind:'thug',hz:inHarlem()?1:0};sfx('busted');B.tip(`👊 ${nm||'할렘 양아치'}: “좋아, 맛 좀 봐라!”`,1800)}
// 👊 v377: 맞은 캐릭터가 반격 — 원래 모습 그대로 싸움 상대가 되고, 끝나면 잠시 뒤 제자리로 돌아와요
const FB_L={hr4:'이 늙은이를 우습게 봤구먼!',hr5:'건드리지 말랬지!!',hr6:'국자 맛 좀 볼래?!',tn:'내 가게 앞에서 행패? 각오해라.',bm:'장사 방해하면 곱게 못 나가.'};
function fightBack(n,who){if(DF||!n||n.here===false||S.zone!=='plaza')return;const tough=/^hr[123]$|^tn$|^bm$/.test(n.id),hp=tough?6:n.id==='hr4'||n.id==='hr5'?3:4;
 n.fightOff=S.t+60;n.here=false;n.g.visible=false;hzThug(n.x,n.z,who,hp,n.look);if(!DF)return;DF.npc0=n;DF.civ=!tough;DF.atk=tough?1:.75;DF.ry=Math.atan2(pl.x-n.x,pl.z-n.z);
 B.tip(`😠 ${who}: “${FB_L[n.id]||(tough?'이 자식이 감히?!':'참는 것도 한계가 있지!')}”`,1800)}

/* ===================== v381 ===================== */
// 🥊 THE PIT 지하 격투장 — 입장 · 접수(매니저 독사) · 순위전 2판 · 메인 이벤트(스칼렛) · 관중 · 링 경계
const PIT={in:false,match:null,G:null,crowd:null,light:null};
const PIT_F=[{id:'f1',nm:'불도저',ic:'🐂',hp:9,dmg:[8,11],sp:3,cd:1.7,wt:.75,fee:500,prize:1500,rep:6,look:{skin:0xc89070,hair:0x111111,hs:'short',top:0x8a2a2a,topStyle:'tank',bot:0x2a2a3a,shoe:0x111111,beard:0x2a2a2a},line:'으하하! 신인이냐? 링 밖으로 날려 주마!'},
 {id:'f2',nm:'바이퍼',ic:'🐍',hp:11,dmg:[7,10],sp:4.3,cd:1.15,wt:.42,fee:800,prize:2500,rep:8,look:{skin:0xe0b090,hair:0x2a8a3a,top:0x1a3a1a,topStyle:'tank',bot:0x1a1a1a,shoe:0x111111},line:'쉬익… 빠른 놈이 이기는 거야. 따라올 수 있겠어?'}];
const pitS=()=>{const h=hzS();return h.pit||(h.pit={w:{},l:{},d:{}})};
const pitOpenHr=()=>true;
function inRingXZ(x,z){const lx=x-OX;return lx>81.5&&lx<90.5&&z>-26.5&&z<-17.5}
function buildPit(){const G=new THREE.Group();G.userData.dyn=1;PZ.add(G);PIT.G=G;const L=[],W=(a)=>a;
 const box=(w,h,d,c,x,y,z)=>L.push([w,h,d,c,X(x),y,z]);
 box(28,.1,24,0x26262c,86,59.95,-22);for(const[w,d,x,z]of[[28,.4,86,-34],[28,.4,86,-10],[.4,24,72,-22],[.4,24,100,-22]])box(w,9,d,0x4a2420,x,64.5,z);
 for(let y=61;y<69;y+=1.6)for(const[w,d,x,z]of[[27.6,.05,86,-33.78],[.05,23.6,72.22,-22],[.05,23.6,99.78,-22]])box(w,.08,d,0x2a1412,x,y,z);
 box(28,.3,24,0x121216,86,69,-22);for(let x=76;x<=96;x+=5)box(.4,.5,24,0x3a3a42,x,68.6,-22);
 box(9.4,.5,9.4,0x8a1a1a,86,60.25,-22);box(9,.12,9,0xd8d0c0,86,60.64,-22);box(9.6,.1,.4,0x2a2a30,86,60.05,-17.2);
 for(const[x,z,c]of[[81.6,-26.4,0xc82828],[90.4,-17.6,0x2850c8],[81.6,-17.6,0xe8e8e8],[90.4,-26.4,0xe8e8e8]])box(.3,1.7,.3,c,x,61.5,z);
 [[61.05,0x2850c8],[61.45,0xf2f2f2],[61.85,0xc82828]].forEach(([y,c])=>{box(8.8,.07,.07,c,86,y,-26.4);box(8.8,.07,.07,c,86,y,-17.6);box(.07,.07,8.8,c,81.6,y,-22);box(.07,.07,8.8,c,90.4,y,-22)});
 box(2,.35,1,0x3a3a42,86,60.17,-17);
 const tiers=[[[22,1.4,86,-32.6],[22,1.4,86,-31.2],[22,1.4,86,-29.8]],[[1.4,20,98.6,-22],[1.4,20,97.2,-22],[1.4,20,95.8,-22]],[[1.4,13,73.4,-26],[1.4,13,74.8,-26],[1.4,13,76.2,-26]]];
 for(const T of tiers)T.forEach(([w,d,x,z],i)=>{const top=61.7-i*.6;box(w,top-60,d,i%2?0x3a3a44:0x30303a,x,60+(top-60)/2,z);PB(x-w/2,60,z-d/2,x+w/2,top,z+d/2,M.dark,{dyn:1}).visible=false});
 box(3,1.1,.8,0x4a3a2a,78,60.55,-13.2);box(3.2,.08,1,0x8a6a4a,78,61.14,-13.2);box(3,.45,.6,0x6a4a2a,96,60.22,-11);box(.8,2.2,.5,0x5a6a7a,98.8,61.1,-11);box(.8,2.2,.5,0x5a6a7a,98.8,61.1,-12);
 box(3.6,2.8,.1,0x1a1a1e,86,61.4,-10.25);
 const m=partMesh(L);G.add(m);
 // 관중 (두 무리가 번갈아 들썩여요)
 const CA=[],CB=[],TOP=(i)=>61.7-i*.6,SK=[0xf1c9a5,0xd8a27a,0xc89070,0xe0b090,0x8a5a3a],TP=[0xc8323a,0x2d6fb7,0x2a2a2a,0xf2c230,0x3a8a4a,0xe8e8e8,0x6a3a8a,0xff8a3a];let k=0;
 const pp=(x,y,z)=>{const A=(k++%2)?CA:CB;A.push([.55,.68,.36,TP[(k*7)%TP.length],X(x),y+.34,z],[.4,.4,.4,SK[(k*3)%SK.length],X(x),y+.9,z],[.42,.12,.42,[0x111111,0x5a3a1a,0xd0a020][(k*5)%3],X(x),y+1.12,z])};
 tiers[0].forEach(([w,d,x,z],i)=>{for(let xx=76;xx<=96;xx+=1.15)if(Math.random()<.82)pp(xx+(Math.random()-.5)*.2,TOP(i),z)});
 tiers[1].forEach(([w,d,x,z],i)=>{for(let zz=-31;zz<=-13;zz+=1.15)if(Math.random()<.8)pp(x,TOP(i),zz)});
 tiers[2].forEach(([w,d,x,z],i)=>{for(let zz=-31.5;zz<=-20;zz+=1.15)if(Math.random()<.8)pp(x,TOP(i),zz)});
 PIT.crowd=[partMesh(CA),partMesh(CB)];PIT.crowd.forEach(c=>G.add(c));
 const LM=new THREE.MeshBasicMaterial({color:0xfff4d8});for(const[x,z]of[[83.5,-24.5],[88.5,-24.5],[83.5,-19.5],[88.5,-19.5]]){const l=new THREE.Mesh(new THREE.BoxGeometry(1.2,.2,1.2),LM);l.position.set(X(x),67.6,z);G.add(l);const c=new THREE.Mesh(new THREE.BoxGeometry(.05,1,.05),M.steel);c.position.set(X(x),68.1,z);G.add(c)}
 const pt=new THREE.PointLight(0xfff0d8,2.4,34,1.2);pt.position.set(X(86),67,-22);G.add(pt);PIT.light=pt;const p2=new THREE.PointLight(0xff6a5a,.8,30,1.5);p2.position.set(X(86),66,-31);G.add(p2);
 const ban=sign('THE PIT','지하 격투장 · 무규칙 · 무제한',X(86),66,-33.7,0,9,1.8,'#7a1414','#ffffff');G.add(ban);
 const bd=sign('🎫 경기 접수','순위전 · 메인 이벤트',X(78),62.6,-13.62,Math.PI,2.6,.7,'#1a1a1e','#ffd23a');G.add(bd);
 const ex=sign('🚪 EXIT','할렘 거리',X(86),63.2,-10.3,Math.PI,1.8,.5,'#2a6a3a','#ffffff');G.add(ex);
 G.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;o.userData.noRecv=1}});G.visible=false;
 // 바닥 · 벽 · 링 · 계단 · 접수대 충돌
 for(const b of[[72,59.5,-34,100,60,-10],[71.6,60,-34.4,72,69,-9.6],[100,60,-34.4,100.4,69,-9.6],[72,60,-34.4,100,69,-34],[72,60,-10,100,69,-9.6],[81.5,60,-26.5,90.5,60.7,-17.5],[85,60,-17.5,87,60.35,-16.5],[76.5,60,-13.6,79.5,61.1,-12.8],[94.5,60,-11.3,97.5,60.45,-10.7]])PB(...b,M.dark,{dyn:1}).visible=false;
 const pm=coreNPC('pm','🎫 매니저 독사','#ffd23a',{skin:0xd8a27a,hair:0x111111,hs:'short',top:0x2a2a2a,topStyle:'coat',bot:0x1a1a1a,shoe:0x111111,glasses:1,sd:131},X(78),-13.95,0,()=>pitDesk(),60.1);pm.pz=1;
 {const D=mkDoor2(86,-7.7,3.2,2.8,0x5a1414,0x2a2a30);PIT.door=D;interact(X(86),0,-6.5,1.8,'🥊 THE PIT 들어가기 (지하 격투장)',()=>doorGo(D,pitEnter),{pz:1,mesh:D.G})}
 interact(X(86),60,-11,1.5,'🚪 할렘 거리로 나가기',()=>pitExit(),{pz:1})}
function pitEnter(){
 fadeDo('🥊 계단을 따라 지하로… 함성이 들려와요','',()=>{pl.x=X(86);pl.y=60.1;pl.z=-11.8;pl.vy=0;pl.ry=Math.PI;B.P.yaw=0;PIT.in=true;saveS();setTimeout(()=>{if(!pitS().v){pitS().v=1;say(NP.pm,[['🎫','매니저 독사','처음 보는 얼굴이네. 여긴 THE PIT. 규칙은 하나 — 링 위에선 아무도 안 도와준다.'],['🎫','매니저 독사','순위전 두 판을 이기면 메인 이벤트, 무패의 여왕 스칼렛과 붙게 해 주지. 신청은 나한테 해.']])}},500)},900)}
function pitExit(){if(PIT.match)return;fadeDo('🚪 할렘 거리로 나왔어요','',()=>{if(PIT.door)PIT.door.open=0;pl.x=X(86);pl.y=0;pl.z=-5.6;pl.vy=0;pl.ry=0;B.P.yaw=Math.PI;PIT.in=false;saveS()},700)}
function pitDesk(){const P=pitS(),h=hzS(),G=['🎫','매니저 독사'],d=dayIdx();if(PIT.match||DF)return;
 if(!pitOpenHr()){say(NP.pm,[[...G,'경기는 밤 8시부터 새벽 3시까지야. 지금은 링 정리 중이다. 관중석에서 기다리든가.']]);return}
 const ch=[];
 for(const f of PIT_F){if(f.id==='f2'&&!P.w.f1)continue;const won=P.w[f.id],pz=won?Math.round(f.prize/2):f.prize;
  if(won&&P.d[f.id]===d){ch.push([`${f.ic} ${f.nm}전 — 오늘 경기는 끝났어요`,()=>say(NP.pm,[[...G,'재경기는 하룻밤에 한 번이다. 관중도 같은 판은 질려 해.']])]);continue}
  ch.push([`${f.ic} ${won?'재경기':'순위전'} · ${f.nm} (참가비 ${f.fee.toLocaleString()}원 · 상금 ${pz.toLocaleString()}원)`,()=>pitMatch(f)])}
 if(P.w.f2&&!hzBeat('scarlet')){const rep=h.rep||0,why=rep<50?`할렘 명성 50 필요 (지금 ${rep})`:null;
  ch.push([`👑 메인 이벤트 · 스칼렛 (상금 5,000원)${why?' — '+why:''}`,()=>why?say(NP.pm,[[...G,why.indexOf('명성')>=0?'스칼렛은 아무하고나 안 붙어. 할렘에서 이름을 더 날리고 와. (할렘 명성 50)':'오늘은 끝났어. 내일 밤에 다시 와.']]):pitMain()])}
 if(hzBeat('scarlet'))ch.unshift(['👑 챔피언 인사 받기',()=>say(NP.pm,[[...G,'챔피언님 오셨습니까! (관중석에서 함성이 터진다) …오늘도 한 판 뛰실 거면 순위전 재경기는 언제든 열어 드리죠.']])]);
  if(hzBeat('scarlet')){if(!h.pnew){h.pnew=1;saveS();say(NP.pm,[[...G,'챔피언, 스칼렛한테 얘기 들었지? 신입 둘이 네 이름을 대면서 도전장을 냈어.'],[...G,'관중들 표가 벌써 매진이야. 받아 줄 거면 말만 해.']]);return}
  for(const f of PIT_X){if(f.id==='f4'&&!P.w.f3)continue;const won=P.w[f.id],pz=won?Math.round(f.prize/2):f.prize,why=won&&P.d[f.id]===d?'오늘 경기는 끝났어요':null;
   ch.push([`${f.ic} 도전장 · ${f.nm}${won?' 재대결':''} (참가비 ${f.fee.toLocaleString()}원 · 상금 ${pz.toLocaleString()}원)${why?' — '+why:''}`,()=>why?say(NP.pm,[[...G,why.indexOf('졌')>=0?'오늘은 끝났어. 얼굴부터 추스르고 내일 밤에 와.':'재대결은 하룻밤에 한 번이다.']]):pitChallenge(f)])}}
 ch.push(['그냥 구경할게요',null]);
 say(NP.pm,[[...G,P.w.f1?'또 왔군. 오늘은 누구랑 붙을래?':'신인이지? 참가비 내고 링에 올라가. 이기면 상금, 지면… 병원비는 네 몫이다.',ch]])}
// 🎮 격투게임 연출 — 3·2·1 FIGHT! · 막타 슬로우 · K.O. · YOU WIN / YOU LOSE
function ffShow(txt,cls,ms,sub){let el=$('p4ff');if(!el){el=document.createElement('div');el.id='p4ff';el.className='p4ui';document.body.appendChild(el)}el.className='p4ui '+(cls||'');el.innerHTML=`<b>${txt}</b>${sub?`<small>${sub}</small>`:''}`;void el.offsetWidth;el.classList.add('on');clearTimeout(ffShow.t);ffShow.t=setTimeout(()=>el.classList.remove('on'),ms||900)}
function fightIntro(vs){PIT.cd=1;const beep=(f,i)=>{B.tone('square',f,f,.16,.06);B.tone('sine',f*2,f*2,.12,.02)};
 ffShow('3','cd',850,vs);beep(440);setTimeout(()=>{ffShow('2','cd',850,vs);beep(440)},1000);setTimeout(()=>{ffShow('1','cd',850,vs);beep(440)},2000);
 setTimeout(()=>{ffShow('FIGHT!','fight',1100);B.tone('square',880,880,.3,.07);B.tone('sawtooth',220,440,.35,.05);nz(.4,3000,800,1,.06);PIT.cd=0;PIT.roar=2;pitBell(1);if(DF)DF.frz=0},3000)}
function koFx(win){slowT=1.1;SHK=.4;B.tone('sine',90,30,.9,.18);nz(.8,1800,200,.8,.09);ffShow('K.O.','ko',1500);PIT.roar=4;
 setTimeout(()=>{if(win){ffShow('YOU WIN','win',2200);[523,659,784,1047].forEach((f,i)=>B.tone('square',f,f,.18,.05,i*.13));pitBell(3)}else{ffShow('YOU LOSE','lose',2200);[392,330,262,196].forEach((f,i)=>B.tone('triangle',f,f*.98,.3,.06,i*.22))}},1500)}
function pitRing(){pl.x=X(84);pl.y=60.75;pl.z=-22;pl.vy=0;pl.ry=Math.PI/2;B.P.yaw=-Math.PI/2;PIT.in=true}
function pitBell(n){for(let i=0;i<(n||1);i++){B.tone('triangle',1760,1720,1.1,.07,i*.32);B.tone('sine',3520,3500,.6,.025,i*.32)}}
function pitMatch(f){const P=pitS(),pz=P.w[f.id]?Math.round(f.prize/2):f.prize;if(S.money<f.fee){say(NP.pm,[['🎫','매니저 독사',`참가비 ${f.fee.toLocaleString()}원도 없어? 돈 벌어 와.`]]);return}
 S.money-=f.fee;P.d[f.id]=dayIdx();drawHud();saveS();
 fadeDo(`🥊 ${f.ic} ${f.nm}전 — 링 위로!`,'',()=>{pitRing();const g=mkPerson(Object.assign({},f.look,{rig:1}));const tg=nameTag(`${f.ic} ${f.nm}`,'#ff9a7a');tg.position.y=2.2;g.add(tg);const ww=iconTag('❗');ww.position.y=2.6;ww.visible=false;g.add(ww);PZ.add(g);g.position.set(X(88.2),gyAt(X(88.2),-22),-22);g.rotation.y=-Math.PI/2;
  DF={g,c:null,x:X(88.2),z:-22,ry:-Math.PI/2,hp:f.hp,max:f.hp,atk:2.2,wind:0,ph:0,warn:ww,nm:f.nm,ic:f.ic,kind:'thug',pit:f.id,pz,f,sp:f.sp,dmg:f.dmg,cd:f.cd,wt:f.wt,reach:1.9};PIT.match={k:f.id};
  DF.frz=9;fightIntro(`VS ${f.ic} ${f.nm}`);saveS()},900)}
function pitMain(){fadeDo('👑 메인 이벤트 — 조명이 링을 비춰요','',()=>{pitRing();const b=HZ.bosses.scarlet;PIT.match={k:'scarlet'};const sb=HZ.bosses.scarlet;sb.g.visible=true;hzBossStart('scarlet',{x:X(88.2),z:-22,ry:-Math.PI/2,force:1,quiet:1});if(DF)DF.frz=99;PIT.cd=1;setTimeout(()=>vnIntro('scarlet',()=>{PIT.cd=0;PIT.roar=2;pitBell(1);if(DF)DF.frz=0}),700)},900)}
// 🥊 v443: THE PIT 신규 도전자 — 황소 백두 · 천둥 영감 (특수기 AI)
function pxFace(bg,fn){const c=document.createElement('canvas');c.width=c.height=40;const x=c.getContext('2d'),p=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};p(0,0,40,40,bg);fn(p);return c.toDataURL()}
const PIT_X=[{id:'f3',vk:'bd',nm:'황소 백두',ic:'🐂',hp:26,dmg:[9,12],sp:3.6,cd:1.25,wt:.55,reach:2.1,fee:1000,prize:6000,rep:12,col:'#c88a3a',sct:[3,1.5],sc:1.25,
  look:{skin:0xc89070,hair:0x111111,hs:'short',top:0xc89070,topStyle:'tank',bot:0x2a4a8a,shoe:0xc89070,sd:241},
  win:[['🐂','황소 백두','모래판 37연승이… 끝났구먼. 허허, 시원하게 졌다!'],['🐂','황소 백두','영감님한테 가 봐라. 나는 몰라도, 그 양반한텐 아무도 못 이겼어.']]},
 {id:'f4',vk:'tg',nm:'천둥 영감',ic:'🌩️',hp:30,dmg:[8,11],sp:4.4,cd:.95,wt:.4,reach:2,fee:2000,prize:10000,rep:15,col:'#9fd8ff',sct:[2.4,1.3],sc:1,
  look:{skin:0xe0b090,hair:0xf2f2f2,hs:'short',beard:0xf2f2f2,top:0xf4f4f0,topStyle:'shirt',bot:0xf4f4f0,shoe:0xe0b090,sd:243},
  win:[['🌩️','천둥 영감','허허허… 오십 년 만에 무릎이 꺾였구먼. 좋은 주먹이다.'],['🌩️','천둥 영감','한 가지만 기억해라. 힘은 손이 아니라 땅에서 올라온다. 발을 단단히 딛고 싸워라.'],['🙂','나','(THE PIT의 진짜 전설이 인정했다!)']]}];
Object.assign(VN_COL,{bd:'#c88a3a',tg:'#9fd8ff'});Object.assign(VN_TAG,{bd:'황소 백두 · 씨름판 37연승',tg:'천둥 영감 · THE PIT의 은퇴한 전설'});
Object.assign(VN_L,{bd:[['e','네가 스칼렛을 눕혔다는 그 신입이냐? 생각보다 가볍게 생겼구먼.'],['h','덩치만 크다고 이기는 건 아니야.'],['e','모래판에선 서른일곱 명이 다 그렇게 말했지. 그리고 다 하늘을 봤다.']],
 tg:[['e','허허, 황소 녀석까지 넘겼다고? 요즘 젊은 것들 중엔 드문 주먹이구먼.'],['h','할아버지, 다치시면 곤란한데요.'],['e','걱정은 고맙다만… 천둥은 나이를 먹지 않는단다.']]});
Object.assign(VN_HINT,{bd:'💡 바닥에 붉은 길이 보이면 옆으로! 로프에 박히면 기회 · ✋ 잡기는 거리를 벌려요',tg:'💡 하늘색 원은 점프! · 손바닥이 빛나면 막거나 옆으로 · ✋ 잡기는 거리를 벌려요'});
VN_FACE.bd=pxFace('#3a2416',p=>{const sk='#c89070',sd='#a8704a';p(2,31,36,9,sk);p(2,35,36,3,'#c8323a');p(14,26,12,6,sd);p(10,9,20,19,sk);p(11,27,18,2,sk);p(9,13,2,8,sk);p(29,13,2,8,sk);p(10,6,20,5,'#111');p(9,8,2,5,'#111');p(29,8,2,5,'#111');p(12,14,7,2,'#111');p(21,14,7,2,'#111');p(13,17,4,2,'#fff');p(23,17,4,2,'#fff');p(15,17,2,2,'#222');p(23,17,2,2,'#222');p(19,18,2,4,sd);p(14,24,12,2,'#6a2a1a');p(15,24,10,1,'#fff');p(11,21,3,2,'#d88a6a');p(26,21,3,2,'#d88a6a')});
VN_FACE.tg=pxFace('#1e2638',p=>{const sk='#e0b090',sd='#c8986a',W='#f4f4f0';for(const[x,y]of[[3,5],[33,7],[5,24],[34,22]]){p(x,y,1,4,'#6ab8ff');p(x+1,y+3,1,3,'#6ab8ff')}p(3,31,34,9,W);p(17,31,6,9,'#222');p(11,9,18,17,sk);p(11,8,18,3,sk);p(17,2,6,6,W);p(17,6,6,1,'#c8a040');p(9,11,3,9,W);p(28,11,3,9,W);p(12,13,7,2,W);p(21,13,7,2,W);p(11,14,2,2,W);p(27,14,2,2,W);p(14,16,3,1,'#222');p(23,16,3,1,'#222');p(19,17,2,4,sd);p(12,21,16,2,W);p(14,23,12,9,W);p(16,32,8,4,W);p(18,36,4,2,W);p(13,11,3,1,sd);p(24,11,3,1,sd)});
function pbDeco(g,f){const u=g.userData,r=u.rig,P=PXS;if(!r)return;if(f.vk==='bd'){r.pelvis.add(partMesh([[8.8*P,1.8*P,4.8*P,0xc8323a,0,3*P,0],[1.6*P,1.6*P,4.9*P,0xc8323a,-2.2*P,1.2*P,0],[1.6*P,1.6*P,4.9*P,0xc8323a,2.2*P,1.2*P,0]]))}
 else{r.pelvis.add(partMesh([[8.6*P,1.2*P,4.6*P,0x1a1a1a,0,3.2*P,0],[1.2*P,2.6*P,.6*P,0x1a1a1a,1.6*P,1.6*P,2.4*P]]));if(r.head){r.head.add(partMesh([[2.4*P,2.2*P,2.4*P,0xf4f4f0,0,9.1*P,-.6*P],[2.5*P,.5*P,2.5*P,0xc8a040,0,8.3*P,-.6*P],[5*P,3.6*P,1*P,0xf4f4f0,0,-1.2*P,4.3*P],[3*P,1.8*P,1*P,0xf4f4f0,0,-3.4*P,4.3*P]]))}}}
function pitChallenge(f){const G=['🎫','매니저 독사'],intro=f.vk==='bd'?'황소 백두. 씨름판 37연승, 모래판에서 사람을 너무 많이 다치게 해서 쫓겨났다지. 덩치에 비해 엄청 빨라.':'천둥 영감. 이십 년 전 THE PIT을 처음 만든 전설이야. 은퇴했는데 네 소문 듣고 다시 장갑을 꼈다더군.';
 say(NP.pm,[[...G,intro],[...G,`참가비 ${f.fee.toLocaleString()}원. 도전 받아 줄 거야?`,[['🥊 도전을 받아 준다',()=>pitBoss(f)],['다음에',null]]]])}
function pitBoss(f){const P=pitS(),pz=P.w[f.id]?Math.round(f.prize/2):f.prize;if(S.money<f.fee){say(NP.pm,[['🎫','매니저 독사',`참가비 ${f.fee.toLocaleString()}원도 없어? 돈 벌어 와.`]]);return}
 S.money-=f.fee;P.d[f.id]=dayIdx();drawHud();saveS();
 fadeDo(`🎤 「도전자 ${f.ic} ${f.nm}, 입장!!」 — 관중석이 들썩여요`,'',()=>{pitRing();const g=mkPerson(Object.assign({},f.look,{rig:1}));g.scale.setScalar(f.sc||1);pbDeco(g,f);const tg=nameTag(`${f.ic} ${f.nm}`,f.col);tg.position.y=2.2;g.add(tg);const ww=iconTag('❗');ww.position.y=2.6;ww.visible=false;g.add(ww);PZ.add(g);g.position.set(X(88.2),gyAt(X(88.2),-22),-22);g.rotation.y=-Math.PI/2;
  DF={g,c:null,x:X(88.2),z:-22,ry:-Math.PI/2,hp:f.hp,max:f.hp,atk:2.2,wind:0,ph:0,warn:ww,nm:f.nm,ic:f.ic,kind:'thug',pit:f.id,pz,f,sp:f.sp,dmg:f.dmg,cd:f.cd,wt:f.wt,reach:f.reach,pb:1,fx:[],sct:2.2,bb:{ic:f.ic,nm:f.nm,col:f.col}};PIT.match={k:f.id};
  DF.frz=99;PIT.cd=1;bossBar(DF);PIT.roar=3;setTimeout(()=>vnIntro(f.vk,()=>{PIT.cd=0;PIT.roar=2;pitBell(1);if(DF)DF.frz=0}),700);saveS()},900)}
function pbClean(d){hzFxClear(d);if(d.lane){PZ.remove(d.lane);d.lane=null}if(d.aura){d.g.remove(d.aura);d.aura=null}}
const pbGnd=()=>pl.y<=gyAt(pl.x,pl.z)+.3;
function pbFace(d,k,dt){d.ry=lerpAng(d.ry,Math.atan2(pl.x-d.x,pl.z-d.z),Math.min(1,dt*k))}
function pbPlace(d,y){d.g.position.set(d.x,gyAt(d.x,d.z)+(y||0),d.z);d.g.rotation.set(d.rx||0,d.ry,0)}
const pbK=(dt,s)=>Math.min(1,dt*(s||12));
const PBM={
 palm(d,m,dt,dx,dz,dd,u){const T=d.ph2?.45:.6;
  if(m.t<T){pbFace(d,8,dt);setPose(u,{crx:.35,py:-.16,kL:.8,kR:.8,hL:-.6,hR:-.2,sR:.7,eR:-1.4,sL:.7,eL:-1.4},pbK(dt));if(!m.gl&&m.t>T*.35){m.gl=1;flashFx(d.x,d.g.position.y+1,d.z,1.4,0x9fd8ff);B.tone('sine',200,900,.3,.04)}pbPlace(d);return}
  if(m.t<T+.2){if(!m.dash){m.dash=1;m.dx=dx/dd;m.dz=dz/dd;d.warn.visible=false;B.tone('sawtooth',160,600,.18,.05)}const st=Math.min(Math.max(0,dd-1.1),13*dt);if(st>0)safeMove(d,m.dx*st,m.dz*st);setPose(u,{crx:.25,py:-.1,sR:-.6,eR:-1.2,sL:-.6,eL:-1.2,hL:-.9,kL:.6},pbK(dt,16));pbPlace(d);return}
  if(!m.hit){m.hit=1;setPose(u,{crx:.1,sR:-1.6,eR:-.05,sL:-1.6,eL:-.05,hL:-.7,kL:.3,hR:.25},1);const y0=d.g.position.y,hx=d.x+m.dx*.9,hz=d.z+m.dz*.9;ringFx(hx,y0+1,hz,2.6,.35,0x9fd8ff);flashFx(hx,y0+1.1,hz,3,0xe8f6ff);SHK=.4;B.tone('square',90,40,.35,.12);nz(.35,4000,300,1,.09);
   if(Math.hypot(pl.x-d.x,pl.z-d.z)<2.1&&!pl.kneel){hurt(d.ph2?15:13,'🌩️ 천둥 영감의 벽력장!!','thug');if(!pl.guard){kbPush(pl,m.dx*1.6,m.dz*1.6);pl.vy=5;pl.g=false}}else floatTxt(pl.x,pl.y+1.9,pl.z,'피했다!','#9fe8ff')}
  pbPlace(d);if(m.t>T+.85){d.stuckT=d.ph2?.35:.65;return false}},
 spin(d,m,dt,dx,dz,dd,u){const T=d.ph2?.45:.6;if(!m.r){m.r=hzRing(d,d.x,d.z,2.7,T,0x6ab8ff);B.tone('triangle',300,600,.2,.04)}
  if(m.t<T){setPose(u,{crx:.3,py:-.2,kL:1,kR:1,hL:-.8,hR:-.8,sL:-.6,sR:-.6,sLz:.6,sRz:.6},pbK(dt));pbPlace(d);return}
  d.ry+=dt*17;setPose(u,{hR:-1.55,kR:.08,hL:-.15,kL:.4,crx:-.15,sL:-.8,sR:-.8,sLz:1.2,sRz:1.2,eL:-.2,eR:-.2},pbK(dt,20));pbPlace(d,.25);
  if(!m.hit&&m.t>T+.1){m.hit=1;const y0=d.g.position.y;for(let i=0;i<4;i++)slashArc(d.x,y0+.9,d.z,d.ry+i*Math.PI/2,2.4,0xbfe8ff,0,1);B.tone('sawtooth',500,150,.3,.06);if(Math.hypot(pl.x-d.x,pl.z-d.z)<2.7&&pbGnd()&&!pl.kneel){const L=Math.hypot(pl.x-d.x,pl.z-d.z)||1;hurt(11,'🌀 학다리 회오리 발차기!','thug');kbPush(pl,(pl.x-d.x)/L*1.4,(pl.z-d.z)/L*1.4)}else floatTxt(pl.x,pl.y+1.9,pl.z,pbGnd()?'피했다!':'점프로 피했다!','#9fe8ff')}
  if(m.t>T+.5){d.ry=Math.atan2(pl.x-d.x,pl.z-d.z);d.stuckT=.4;return false}},
 quake(d,m,dt,dx,dz,dd,u){const T=d.ph2?.65:.85;if(!m.r){m.r=hzRing(d,d.x,d.z,3.9,T,0x9fd8ff);B.tip(`${d.ic} ${d.nm}이(가) 한 발을 높이 들어 올렸어요 — 점프하거나 원 밖으로!`,1300)}
  if(m.t<T){pbFace(d,4,dt);setPose(u,{hL:-1.9,kL:.4,sL:-2.4,sR:-2.4,eL:-.2,eR:-.2,crx:-.15,py:.05},pbK(dt,8));pbPlace(d);return}
  if(!m.hit){m.hit=1;setPose(u,{hL:-.2,kL:.9,kR:.9,py:-.25,crx:.45,sL:.3,sR:.3},1);const y0=d.g.position.y;crackFx(d.x,y0,d.z);ringFx(d.x,y0,d.z,5,.5,0x9fd8ff);ringFx(d.x,y0,d.z,3.6,.35,0xffffff,.8);dustBurst(d.x,y0,d.z,1.3);SHK=.6;B.tone('sine',60,25,.9,.2);nz(.6,1500,100,.6,.1);
   if(Math.hypot(pl.x-d.x,pl.z-d.z)<3.9&&pbGnd()&&!pl.kneel){hurt(12,'🌩️ 천둥 발구르기! 땅이 울렸어요','thug');pl.stun=Math.max(pl.stun||0,.5)}else floatTxt(pl.x,pl.y+1.9,pl.z,'피했다!','#9fe8ff')}
  pbPlace(d);if(m.t>T+.4){d.stuckT=d.ph2?.6:.95;floatTxt(d.x,d.g.position.y+2.3,d.z,'💥 빈틈!','#ffd23a');return false}},
 grab(d,m,dt,dx,dz,dd,u){const bd=d.f.vk==='bd',T=bd?.55:.45;
  if(m.t<T){pbFace(d,10,dt);if(!m.w){m.w=1;floatTxt(d.x,d.g.position.y+2.5,d.z,'✋ 잡기!','#ffb040',1);B.tone('square',700,500,.1,.05)}setPose(u,{sL:-1.5,sR:-1.5,sLz:-.4,sRz:-.4,eL:-.4,eR:-.4,crx:.3,py:-.1,kL:.4,kR:.4},pbK(dt));pbPlace(d);return}
  if(!m.go){m.go=1;m.dx=dx/dd;m.dz=dz/dd;const st=Math.min(Math.max(0,dd-.9),1.3);safeMove(d,m.dx*st,m.dz*st);const nd=Math.hypot(pl.x-d.x,pl.z-d.z);d.warn.visible=false;
   if(nd<1.9&&pbGnd()&&!pl.kneel&&!(pl.down>0)){m.c=1;m.y0=pl.y;m.px=pl.x;m.pz=pl.z;pl.stun=Math.max(pl.stun||0,1.4);B.tone('square',300,200,.15,.06);floatTxt(pl.x,pl.y+2,pl.z,'잡혔다!!','#ff6a5a',1)}else{floatTxt(d.x,d.g.position.y+2.3,d.z,'💥 헛잡았다! 지금!','#ffd23a');d.stuckT=.9;return false}}
  const q=Math.min(1,(m.t-T)/(bd?.7:.5));
  if(bd){const e=q<.6?q/.6:1;pl.x=d.x+m.dx*1.1;pl.z=d.z+m.dz*1.1;pl.y=m.y0+(q<.6?1.6*Math.sin(e*Math.PI/2):1.6*(1-(q-.6)/.4));pl.vy=0;setPose(u,{sL:-2.8,sR:-2.8,eL:-.3,eR:-.3,crx:q<.6?-.35:.6,py:q<.6?.05:-.2,kL:q<.6?.2:.9,kR:q<.6?.2:.9},pbK(dt,14))}
  else{const a=Math.PI*q;pl.x=d.x+m.dx*1.1*Math.cos(a);pl.z=d.z+m.dz*1.1*Math.cos(a);pl.y=m.y0+1.5*Math.sin(a);pl.vy=0;setPose(u,{sL:-2.6+2.4*q,sR:-2.6+2.4*q,eL:-.3,eR:-.3,crx:-.3+.9*q},pbK(dt,14))}
  pbPlace(d);if(q>=1&&!m.hit){m.hit=1;pl.y=m.y0;const y0=d.g.position.y;dustBurst(pl.x,y0,pl.z,1.1);crackFx(pl.x,y0,pl.z);SHK=.55;B.tone('sine',80,30,.6,.16);pl.stun=0;hurt(bd?18:14,d.f.tx&&d.f.tx.grab||(bd?'🐂 황소 백두의 들배지기!! 모래판에 꽂혔어요':'🌩️ 천둥 영감의 어깨 너머 던지기!'),'thug')}
  if(m.t>T+(bd?1.05:.85))return false},
 hop(d,m,dt,dx,dz,dd,u){if(!m.go){m.go=1;smokeFx(d.x,d.g.position.y,d.z,0xdfe8ff,.8);const a=Math.atan2(pl.x-d.x,pl.z-d.z)+(Math.random()<.5?.7:-.7);d.x=pl.x-Math.sin(a)*2.2;d.z=pl.z-Math.cos(a)*2.2;d.x=clamp(d.x,X(82.2),X(89.8));d.z=clamp(d.z,-25.8,-18.2);smokeFx(d.x,d.g.position.y,d.z,0xdfe8ff,.8);B.tone('triangle',1200,400,.15,.04);d.ry=Math.atan2(pl.x-d.x,pl.z-d.z)}pbPlace(d);if(m.t>.25){d.atk=Math.min(d.atk,.2);return false}},
 charge(d,m,dt,dx,dz,dd,u){const T=d.ph2?.65:.85;
  if(m.t<T){if(m.t<T*.7){pbFace(d,8,dt);m.dx=Math.sin(d.ry);m.dz=Math.cos(d.ry)}if(!d.lane){const ln=new THREE.Mesh(new THREE.PlaneGeometry(1.7,10),new THREE.MeshBasicMaterial({color:0xff3a2a,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide}));ln.rotation.x=-Math.PI/2;PZ.add(ln);d.lane=ln;B.tip(d.f.tx&&d.f.tx.lane||'🐂 황소 백두가 땅을 긁어요 — 붉은 길에서 옆으로 피해!',1300)}
   d.lane.position.set(d.x+m.dx*5,gyAt(d.x,d.z)+.09,d.z+m.dz*5);d.lane.rotation.z=-Math.atan2(m.dx,m.dz);d.lane.material.opacity=.22+.18*Math.sin(performance.now()/60);
   const s_=Math.sin(m.t*22);setPose(u,{crx:.6,py:-.22,hL:-.9+.3*s_,kL:1,hR:-.2,kR:.6,sL:-.5,sR:-.5,eL:-.6,eR:-.6,hx:-.4},pbK(dt));if(((m.t*6)|0)!==m.st){m.st=(m.t*6)|0;dustBurst(d.x-m.dx*.6,d.g.position.y,d.z-m.dz*.6,.35)}pbPlace(d);return}
  if(d.lane){PZ.remove(d.lane);d.lane=null;B.tone('sawtooth',90,200,.6,.08)}
  const sp=d.ph2?15:13,nx=d.x+m.dx*sp*dt,nz_=d.z+m.dz*sp*dt;m.dist=(m.dist||0)+sp*dt;const ph=m.t*18;setPose(u,{crx:.55,py:-.12,hL:-1+Math.sin(ph)*.7,hR:-1-Math.sin(ph)*.7,kL:.8,kR:.8,sL:-.3,sR:.4,sLz:.2,eL:-.8,eR:-1.4,hx:-.3},pbK(dt,16));
  if(!m.hit&&Math.hypot(pl.x-d.x,pl.z-d.z)<1.5&&!pl.kneel){m.hit=1;hurt(d.ph2?17:15,d.f.tx&&d.f.tx.charge||'🐂 황소 백두의 어깨 돌진!!','thug');kbPush(pl,m.dx*2.2,m.dz*2.2);SHK=.45;B.tone('sine',90,40,.4,.14)}
  if(!(d.b3d?b3dInR(nx,nz_):inRingXZ(nx,nz_))||m.dist>11){pbPlace(d);if(!m.hit){SHK=.5;sfx('thud');dustBurst(d.x,d.g.position.y,d.z,1);B.tone('triangle',200,80,.4,.08);floatTxt(d.x,d.g.position.y+2.4,d.z,'💥 로프에 박혔다! 기회!','#ffd23a',1);d.stuckT=1.6}else d.stuckT=.5;return false}
  d.x=nx;d.z=nz_;pbPlace(d)},
 slaps(d,m,dt,dx,dz,dd,u){if(!m.n){m.n=5;m.ct=.3;floatTxt(d.x,d.g.position.y+2.4,d.z,'👋 손바닥 연타!','#ffb040')}pbFace(d,10,dt);m.ct-=dt;
  if(m.ct<=0){m.ct=d.ph2?.17:.21;m.n--;const sd=m.n%2;if(dd>1.1)safeMove(d,dx/dd*.35,dz/dd*.35);const y0=d.g.position.y;slashArc(d.x+dx/dd*.6,y0+1.2,d.z+dz/dd*.6,d.ry,1.1,0xffc080,0,sd?1:-1);B.tone('square',260,160,.06,.05);if(Math.hypot(pl.x-d.x,pl.z-d.z)<2.2&&!pl.kneel)hurt(5,'👋 황소 백두의 손바닥 연타!','thug');m.sd=sd}
  setPose(u,m.sd?{sR:-1.6,eR:-.1,sL:-.4,eL:-.8,cry:-.3,crx:.15}:{sL:-1.6,eL:-.1,sR:-.4,eR:-.8,cry:.3,crx:.15},pbK(dt,20));pbPlace(d);if(m.n<=0&&m.ct<.05){d.stuckT=.5;return false}},
 splash(d,m,dt,dx,dz,dd,u){const T=1;if(!m.r){m.sx=d.x;m.sz=d.z;m.r=hzRing(d,pl.x,pl.z,2.4,T,0xff8a2a);m.tx=m.r.x;m.tz=m.r.z;B.tip('🐂 황소 백두가 뛰어올랐어요 — 원 밖으로!',1100);B.tone('sawtooth',120,400,.4,.06)}
  const q=Math.min(1,m.t/T);d.x=m.sx+(m.tx-m.sx)*q;d.z=m.sz+(m.tz-m.sz)*q;d.ry=Math.atan2(m.tx-m.sx,m.tz-m.sz);setPose(u,{sL:-2.8,sR:-2.8,crx:q<.5?-.3:.5,kL:.6,kR:.6,hL:-.6,hR:-.6},pbK(dt,8));pbPlace(d,3.2*Math.sin(q*Math.PI));
  if(q>=1&&!m.hit){m.hit=1;const y0=gyAt(d.x,d.z);crackFx(d.x,y0,d.z);dustBurst(d.x,y0,d.z,1.5);ringFx(d.x,y0,d.z,4.5,.5,0xff8a2a);SHK=.65;B.tone('sine',50,20,1,.22);if(Math.hypot(pl.x-d.x,pl.z-d.z)<2.4&&pbGnd()&&!pl.kneel)hurt(16,'🐂 황소 백두의 몸통 박치기!! 링이 흔들렸어요','thug');else floatTxt(pl.x,pl.y+1.9,pl.z,'피했다!','#9fe8ff');d.stuckT=1.1;floatTxt(d.x,y0+2.4,d.z,'💥 빈틈!','#ffd23a')}
  if(m.t>T+.1)return false}};
function pbPick(d,dd){const r=Math.random();
 if(d.f.vk==='fr'){if(dd>3.8)return r<.65?'charge':'quake';if(dd<2.2&&r<.35)return'grab';if(dd<4&&r<.5)return'quake';return null}
 if(d.f.vk==='tg'){if(dd>6.5)return'hop';if(dd<2.2&&r<.3)return'grab';if(dd<3&&r<.6)return'spin';if(dd<6&&r<.8)return'palm';if(dd<6)return'quake';return null}
 if(dd>3.6)return d.ph2&&r<.4?'splash':'charge';if(dd<2&&r<.45)return'grab';if(dd<3)return'slaps';return null}
function pbTick(d,dt){const u=d.g.userData,dx=pl.x-d.x,dz=pl.z-d.z,dd=Math.hypot(dx,dz)||.01;
 for(let i=d.fx.length-1;i>=0;i--){const o=d.fx[i];if(o.t==null)continue;o.t-=dt;o.inner.scale.setScalar(Math.max(.05,1-o.t/o.t0));o.g.children[0].material.opacity=.5+Math.sin(performance.now()/60)*.35;if(o.t<=0){PZ.remove(o.g);d.fx.splice(i,1);if(o.fn)o.fn(o)}}
 if(d.ko)return dd;bossBar(d);if(d.aura)d.aura.material.opacity=.25+.15*Math.sin(performance.now()/90);
 if(d.shoutT>0){d.shoutT-=dt;setPose(u,{sL:-2.6,sR:-2.6,eL:-.3,eR:-.3,crx:-.25,hx:-.35,py:.02},pbK(dt,10));pbFace(d,6,dt);pbPlace(d);if(d.shoutT<=0)setPose(u,{},1);return dd}
 if(d.mv){const m=d.mv;m.t+=dt;if(PBM[m.k](d,m,dt,dx,dz,dd,u)===false){if(d.mv===m){d.mv=null;d.warn.visible=false;setPose(u,{},1);d.atk=Math.max(d.atk,.5);d.sct=d.f.sct[0]*(d.ph2?.7:1)+Math.random()*d.f.sct[1]}}return dd}
 if(d.stuckT>0){d.stuckT-=dt;setPose(u,{crx:.5,hx:.45,sL:.25,sR:.25,kL:.35,kR:.35,py:-.08},pbK(dt,8));d.flinch=0;pbPlace(d);if(d.stuckT<=0)setPose(u,{},1);return dd}
 if(d.flinch>0||d.wind>0||d.stk>0)return fighterTick(d,dt);
 d.sct-=dt;if(d.sct<=0&&!pl.kneel&&!(pl.down>0)&&!fading){const k=pbPick(d,dd);if(k){d.mv={k,t:0};d.warn.visible=true;d.wind=0;d.stk=0;return dd}d.sct=.4}
 return fighterTick(d,dt)}
function pbHit(d,dmg){if(d.ko)return;const bd=d.f.vk==='bd',st=d.stuckT>0;if(st)dmg*=1.5;else if(bd){dmg*=.75;if(!d.mv)d.flinch=Math.min(d.flinch||0,.12)}if(d.mv)d.flinch=0;
 d.hp-=dmg;d.atk=Math.max(d.atk,.5);floatTxt(d.x,d.g.position.y+2.2,d.z,'-'+(Math.round(dmg*10)/10),st?'#ffd23a':'#ff8a5a');if(d.f.flee&&d.hp<=d.max*.5){b3dFlee(d);return}
 if(!d.ph2&&d.hp<=d.max/2&&d.hp>0){d.ph2=1;d.mv=null;pbClean(d);d.fx=[];d.stuckT=0;d.flinch=0;d.wind=0;d.shoutT=1.6;d.sp*=1.18;d.cd*=.8;d.wt*=.85;SHK=.35;
  if(bd){shoutFx('🐂','황소 백두','이제부터 진짜 씨름이다!!',d.f.col);dustBurst(d.x,d.g.position.y,d.z,1.4);ringFx(d.x,d.g.position.y,d.z,5,.5,0xff8a2a)}
  else{shoutFx('🌩️','천둥 영감','허허… 이제야 몸이 좀 풀리는구먼!',d.f.col);flashFx(d.x,d.g.position.y+1.2,d.z,4,0x9fd8ff);const a=new THREE.Mesh(new THREE.CylinderGeometry(.6,.9,2.2,14,1,true),new THREE.MeshBasicMaterial({color:0x9fd8ff,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));a.position.y=1.1;d.g.add(a);d.aura=a}
  B.tone('sawtooth',110,240,.4,.07);PIT.roar=3}
 bossBar(d);if(d.hp<=0){d.mv=null;setPose(d.g.userData,{},1);pitWin(d)}}
function pitWin(d){const f=d.f,P=pitS();if(d.pb){pbClean(d);bossBar(null)}d.ko=1;d.frz=99;d.g.position.y=60.85;koFx(true);P.w[f.id]=1;S.money+=d.pz;S.sk.run=(S.sk.run||0)+15;hzRep(f.rep,'THE PIT 승리');saveS();
 setTimeout(()=>floatTxt(pl.x,pl.y+2.2,pl.z,`상금 +${d.pz.toLocaleString()}원`,'#ffd23a',1),2000);
 setTimeout(()=>{if(DF===d){PZ.remove(d.g);DF=null}PIT.match=null;fadeDo('🏆 승리! 링에서 내려왔어요','',()=>{pl.x=X(86);pl.y=60.1;pl.z=-15.6;pl.ry=Math.PI;B.P.yaw=0;saveS();if(f.win&&!P.wn?.[f.id]){(P.wn=P.wn||{})[f.id]=1;saveS();setTimeout(()=>say(null,f.win),400)}if(f.id==='f2'&&!hzBeat('scarlet'))setTimeout(()=>say(NP.pm,[['🎫','매니저 독사','바이퍼까지 눕혔다고? …좋아. 메인 이벤트 자리, 비워 두지. 스칼렛한테 전해 놓을게.'+((hzS().rep||0)<50?' (할렘 명성 50이 되면 신청할 수 있어)':'')]]),400)},700)},4200)}
function pitAfterBoss(win){setTimeout(()=>{PIT.match=null;if(win){PIT.roar=4;pitBell(3)}},200)}
function pitLose(){const k=PIT.match&&PIT.match.k,P=pitS();if(DF){if(DF.kind==='hzboss'){hzBossEnd(DF)}else{if(DF.pb)pbClean(DF);PZ.remove(DF.g);DF=null}}PIT.match=null;bossBar(null);
setTimeout(()=>fadeDo('😵 …라커룸 벤치에서 정신을 차렸어요','',()=>{pl.x=X(96);pl.y=60.5;pl.z=-11.9;pl.vy=0;S.hp=40;passTime(30);saveS();B.tip('😵 졌다… 매니저 독사에게 참가비를 내면 바로 다시 도전할 수 있어요',2600)},900),1800)}
function pitTick(dt){if(S.q&&!S.q.pgL&&has('pglove')){S.q.pgL=1;if(!has('pgloveL')){addItem('pgloveL',1,true);B.tip('🥊 스칼렛의 글러브 왼손짝도 가방에 있어요 — L에 끼면 양손 연타!',2600)}saveS()}PIT.in=S.zone==='plaza'&&pl.y>50&&pl.y<80;HT.in=S.zone==='plaza'&&pl.y>80&&pl.y<180;DR.in=S.zone==='plaza'&&pl.y>180&&pl.y<280;CS.in=S.zone==='plaza'&&pl.y>280;if(CS.G)CS.G.visible=CS.in;csnTick(dt);{let e=$('p4sus');if(!e&&CS.in){e=document.createElement('div');e.id='p4sus';e.className='p4ui';document.body.appendChild(e)}if(e){e.hidden=!CS.in;if(CS.in&&CSN.on){const tp=Math.ceil(CSN.temp),a=Math.round(CSN.A*100),t=`🌡️ 체온 ${tp}%${CSN.hot>0?' 🔥':''} · 👀 경계 ${a}%${CSN.bo>0?' · ⚡ 정전 '+Math.ceil(CSN.bo)+'초':''}${CSN.dec[0]>0?' · 📣 소란 '+Math.ceil(CSN.dec[0])+'초':''}`;if(e.textContent!==t){e.textContent=t;e.style.borderColor=a>=50||tp<=25?'#ff5a5a':a>0||tp<=50?'#ffd23a':'#7ac8ff'}}else if(CS.in){const v=S.q.sus||0,t=`😒 봉 대리 의심 ${v}% · 🦺 근무 ${Math.min(3,S.q.csW||0)}/3`;if(e.textContent!==t){e.textContent=t;e.style.borderColor=v>=70?'#ff5a5a':v>=40?'#ffd23a':'#5ae38a'}}}}if(DR.G){DR.G.visible=DR.in;if(DR.in&&DR.core&&!B3.dead&&!S.q.st3clear){const q=performance.now()/1000,b=Math.pow(Math.max(0,Math.sin(q*2.6)),8);DR.core.scale.set(1+b*.08,1,1+b*.08);DR.core.material.opacity=.6+b*.35}}htTick(dt);if(PIT.G){PIT.G.visible=PIT.in;const show=PIT.in&&pitOpenHr();const t=performance.now()/1000,cheer=PIT.match?1:PIT.roar>0?1.4:.25;if(PIT.roar>0)PIT.roar-=dt;
  PIT.crowd.forEach((c,i)=>{c.visible=show;c.position.y=Math.max(0,Math.sin(t*(PIT.match?7:3)+i*Math.PI))*.12*cheer})}
 if(NP.pm)NP.pm.here=PIT.in;
 if(!PIT.in)return;
 if(PIT.match){const cl=(o)=>{o.x=clamp(o.x,X(82.1),X(89.9));o.z=clamp(o.z,-25.9,-18.1)};cl(pl);if(DF){cl(DF);DF.g.position.x=DF.x;DF.g.position.z=DF.z}for(const g of GR)cl(g);
  if(pitOpenHr()&&(pitTick.c=(pitTick.c||0)-dt)<=0){pitTick.c=.35+Math.random()*.4;crowdNoise(PIT.roar>0?.07:.035)}}
 else if(pitOpenHr()&&(pitTick.c=(pitTick.c||0)-dt)<=0){pitTick.c=.9+Math.random();crowdNoise(PIT.roar>0?.06:.014)}}
function crowdNoise(v){const ac=B.ac;if(!ac||!B.out)return;for(let i=0;i<3;i++){const f=500+Math.random()*900;a3noise(ac.currentTime+i*.08,.5+Math.random()*.4,'bandpass',f,f*1.25,2.5,v,a3pan(X(86)+(Math.random()-.5)*20,62,-26+(Math.random()-.5)*10))}}

// 🎧 3D 음향 — 리스너 = 카메라, 소리 = 실제 위치 (HRTF) · 공간별 잔향
const A3={};
function a3ir(sec){const ac=B.ac,n=Math.floor(ac.sampleRate*sec),b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}return b}
function a3bus(){if(!A3.bus){const ac=B.ac;A3.bus=ac.createGain();A3.bus.gain.value=1;A3.bus.connect(B.out());A3.rv=ac.createConvolver();A3.rv.buffer=a3ir(1.8);A3.rs=ac.createGain();A3.rs.gain.value=.1;A3.bus.connect(A3.rs);A3.rs.connect(A3.rv);A3.rv.connect(B.out())}return A3.bus}
function a3pan(x,y,z){const ac=B.ac,p=ac.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=2.2;p.maxDistance=60;p.rolloffFactor=1.15;if(p.positionX){p.positionX.value=x;p.positionY.value=y;p.positionZ.value=z}else p.setPosition(x,y,z);p.connect(a3bus());setTimeout(()=>{try{p.disconnect()}catch(_){}},3000);return p}
function a3noise(t,dur,ty,f0,f1,q,vol,dest){const ac=B.ac;if(!NBUF)nz(.01,100,100,1,.0001);if(!NBUF)return;const sr=ac.createBufferSource();sr.buffer=NBUF;const f=ac.createBiquadFilter();f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.012,dur/4));g.gain.exponentialRampToValueAtTime(.0001,t+dur);sr.connect(f);f.connect(g);g.connect(dest);sr.start(t,Math.random()*.5);sr.stop(t+dur+.05)}
function a3osc(t,ty,f0,f1,dur,vol,dest){const ac=B.ac,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.02)}
function a3listen(){const ac=B.ac;if(!ac||!B.out||ac.state!=='running')return;const L=ac.listener,p=cam.position,f=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion),u=new THREE.Vector3(0,1,0).applyQuaternion(cam.quaternion);
 if(L.positionX){const t=ac.currentTime;L.positionX.setTargetAtTime(p.x,t,.02);L.positionY.setTargetAtTime(p.y,t,.02);L.positionZ.setTargetAtTime(p.z,t,.02);L.forwardX.setTargetAtTime(f.x,t,.02);L.forwardY.setTargetAtTime(f.y,t,.02);L.forwardZ.setTargetAtTime(f.z,t,.02);L.upX.setTargetAtTime(u.x,t,.02);L.upY.setTargetAtTime(u.y,t,.02);L.upZ.setTargetAtTime(u.z,t,.02)}else{L.setPosition(p.x,p.y,p.z);L.setOrientation(f.x,f.y,f.z,u.x,u.y,u.z)}
 if(A3.rs){const sf=a3surf(pl.x,pl.z,pl.y),wet=PIT.in?.3:S.zone!=='plaza'?.24:inHarlem()?.15:sf==='tile'?.2:.07;A3.rs.gain.setTargetAtTime(wet,ac.currentTime,.4)}}
function a3surf(x,z,y){if(S.zone!=='plaza')return y>11.5||z<-40?'concrete':'tile';if(y>80)return'tile';if(y>50)return inRingXZ(x,z)&&y>60.5?'canvas':'concrete';const lx=x-OX,ax=Math.abs(lx),az=Math.abs(z);
 if(lx>58.4&&z<24.6&&z>-44)return'gravel';if(z>50||(ax<14&&z<-34&&z>-44))return'tile';if(ax<17&&az<17)return(ax<3.5||az<3.5||(ax<6&&az<6))?'paving':'grass';if(lx>30&&lx<44&&z>-26&&z<22)return'grass';
 if((z>30&&z<42)||(Math.max(ax,az)>19.5&&Math.max(ax,az)<26)||(lx>46&&lx<56))return'asphalt';return'concrete'}
function a3step(x,y,z,run,who){const ac=B.ac;if(!ac||!B.out||ac.state!=='running')return;const sf=a3surf(x,z,y),t=ac.currentTime,p=a3pan(x,y+.05,z),v=(run?1.35:1)*(who?.8:1),r=.92+Math.random()*.16;
 switch(sf){case'grass':a3noise(t,.13,'bandpass',2600*r,1400*r,.7,.05*v,p);a3noise(t+.02,.06,'highpass',5000,4000,.5,.015*v,p);break;
  case'gravel':a3noise(t,.05,'bandpass',3200*r,2200,1.6,.06*v,p);a3noise(t+.03,.05,'bandpass',2600*r,1800,1.6,.05*v,p);a3osc(t,'sine',110*r,60,.06,.03*v,p);break;
  case'tile':a3noise(t,.05,'bandpass',2300*r,1500,3,.09*v,p);a3osc(t,'sine',330*r,190,.045,.035*v,p);break;
  case'canvas':a3osc(t,'sine',95*r,50,.14,.12*v,p);a3noise(t,.1,'lowpass',500,200,.7,.05*v,p);break;
  case'asphalt':a3noise(t,.075,'bandpass',950*r,500,1,.08*v,p);a3osc(t,'sine',120*r,60,.06,.04*v,p);break;
  default:a3noise(t,.07,'bandpass',1250*r,650,1.2,.085*v,p);a3osc(t,'sine',140*r,70,.06,.045*v,p)}}
function a3hurt(blocked,big){const ac=B.ac;if(!ac||!B.out||ac.state!=='running')return false;const t=ac.currentTime,p=a3pan(pl.x,pl.y+1.2,pl.z);
 if(blocked){a3osc(t,'triangle',920,860,.32,.08,p);a3noise(t,.06,'highpass',3000,2000,.8,.08,p);a3osc(t,'sine',140,80,.08,.08,p);return true}
 a3osc(t,'sine',120,44,.2,.24*(big?1.3:1),p);a3noise(t,.12,'lowpass',1100,250,.8,.14,p);
 const vf=[190,160,215][Math.random()*3|0],o=ac.createOscillator(),g=ac.createGain(),f1=ac.createBiquadFilter(),f2=ac.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(vf,t+.02);o.frequency.exponentialRampToValueAtTime(vf*.7,t+.24);f1.type='bandpass';f1.frequency.value=720;f1.Q.value=5;f2.type='bandpass';f2.frequency.value=1180;f2.Q.value=6;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+.26);o.connect(f1);o.connect(f2);f1.connect(g);f2.connect(g);g.connect(p);o.start(t+.02);o.stop(t+.3);return true}
// 🔊 v456 효과음 3D 고도화 — 휘두름 바람소리 · 칼 베기 · 재질별 타격음 · 기합
const BLADE={knife:1,sword:1,dagger:1,katana:1,machete:1,cleaver:1,blade:1};
function wcls(k){if(!k||k==='knuckle'||k==='pglove'||k==='pgloveL')return'fist';if(k==='taser')return'taser';if(BLADE[k])return'blade';if(k==='chain')return'chain';if(k==='lumber'||k==='stick'||k==='board')return'wood';return'metal'}
/* 대역통과 노이즈 — 주파수가 올라갔다 내려오는 휘두름 곡선 (도플러 느낌) */
function a3sweep(t,dur,fA,fP,fB,q,vol,dest,pk){const ac=B.ac;if(!NBUF)nz(.01,100,100,1,.0001);if(!NBUF)return;pk=pk||.45;const sr=ac.createBufferSource();sr.buffer=NBUF;const f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=q;
 f.frequency.setValueAtTime(fA,t);f.frequency.exponentialRampToValueAtTime(fP,t+dur*pk);f.frequency.exponentialRampToValueAtTime(Math.max(40,fB),t+dur);const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol*.35,t+dur*pk*.5);g.gain.exponentialRampToValueAtTime(vol,t+dur*pk);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 sr.connect(f);f.connect(g);g.connect(dest);sr.start(t,Math.random()*.5);sr.stop(t+dur+.05)}
/* 소리가 공간을 가로지르는 패너 (휘두르는 궤적을 따라 이동) */
function a3mov(x0,y0,z0,x1,y1,z1,dur){const ac=B.ac,p=a3pan(x0,y0,z0),t=ac.currentTime;if(p.positionX){p.positionX.setValueAtTime(x0,t);p.positionX.linearRampToValueAtTime(x1,t+dur);p.positionY.setValueAtTime(y0,t);p.positionY.linearRampToValueAtTime(y1,t+dur);p.positionZ.setValueAtTime(z0,t);p.positionZ.linearRampToValueAtTime(z1,t+dur)}return p}
function a3ring(t,fs,dur,vol,dest,ty){for(let i=0;i<fs.length;i++)a3osc(t,ty||'sine',fs[i],fs[i]*.985,dur*(1-i*.18),vol/(1+i*.6),dest)}
function a3whoosh(k){const ac=B.ac;if(!ac||!B.out||ac.state!=='running')return false;const t=ac.currentTime+.01,fx=Math.sin(pl.ry),fz=Math.cos(pl.ry),A=pl.act||{},sd=A.side==='L'?-1:1,rx=Math.cos(pl.ry)*sd,rz=-Math.sin(pl.ry)*sd,c=wcls(k),fin=A.st===3,r=.9+Math.random()*.2;
 const two=k&&hcls(k)==='2h',D={fist:.17,taser:.2,metal:.3,chain:.34,wood:two?.5:.28,blade:.24}[c]*(fin?1.25:1),y=pl.y+1.25;
 const p=a3mov(pl.x+rx*.7-fx*.1,y+(two?.5:.1),pl.z+rz*.7-fz*.1,pl.x-rx*.6+fx*.9,y-(two?.4:0),pl.z-rz*.6+fz*.9,D);
 if(c==='fist'){a3sweep(t,D,700*r,2300*r,900,1.5,fin?.11:.075,p,.5);a3noise(t,.07,'highpass',3800,3000,.6,.022,p);a3sweep(t+.01,D*.8,300,700,260,1.2,.035,p,.5)}
 else if(c==='blade'){a3sweep(t,D,1400*r,5400*r,2200,4.5,.075,p,.42);a3sweep(t,D,600,1600,500,1.4,.04,p,.45);a3ring(t,[3900*r,5650*r,7300],.32,.012,p)}
 else if(c==='wood'){a3sweep(t,D,two?170:260,two?820:1100,two?230:320,two?2.6:2,two?.13:.09,p,.48);if(two){a3sweep(t+.06,D*.9,140,600,180,2,.06,p,.5);a3osc(t,'sine',72,55,D,.035,p)}}
 else if(c==='chain'){a3sweep(t,D,300,1300,380,2.2,.09,p,.45);for(let i=0;i<6;i++)a3osc(t+.03+i*.045+Math.random()*.02,'triangle',2300+Math.random()*1400,2100,.04,.02,p)}
 else{a3sweep(t,D,320*r,1500*r,420,2.4,.09,p,.46);a3osc(t+D*.35,'sine',110,70,D*.6,.025,p);if(c==='taser')for(let i=0;i<4;i++)a3noise(t+i*.04,.025,'highpass',5000,4000,1,.03,p)}
 if(fin&&c==='fist')a3kiai('fin');return true}
/* 재질별 타격음 — 무기 종류 × 맞은 대상 재질 */
function a3hit(x,y,z,k,fin,mat){const ac=B.ac;if(!ac||!B.out||ac.state!=='running')return false;mat=mat||A3.mat||'flesh';A3.mat=null;const t=ac.currentTime,p=a3pan(x,y+1.1,z),m=fin?1.5:1,c=wcls(k),r=.92+Math.random()*.16;
 if(c==='taser'){for(let i=0;i<7;i++)a3noise(t+i*.035,.03,'highpass',4500,3000,1,.06*m,p);a3osc(t,'sawtooth',1600,900,.28,.03*m,p);a3osc(t,'square',110,90,.25,.04*m,p);return true}
 if(mat==='metal'){/* 방패 · 드론 · 철판 — 쨍! 비조화 배음 */const fs=c==='fist'?[420*r,690*r]:[1180*r,1870*r,2630*r,3410*r];a3noise(t,.05,'bandpass',c==='fist'?1200:3200,c==='fist'?600:1800,1.2,.13*m,p);a3ring(t,fs,c==='fist'?.25:.85,(c==='fist'?.05:.07)*m,p,'triangle');a3osc(t,'sine',c==='fist'?180:240,90,.12,.08*m,p);if(c==='blade'){a3noise(t+.01,.18,'highpass',6000,4000,1,.05,p);a3ring(t,[4800,6900],.5,.02,p)}}
 else if(mat==='car'){/* 차체 — 둔탁한 철판 울림 */a3osc(t,'sine',95*r,45,.4,.2*m,p);a3noise(t,.35,'bandpass',620,280,3,.12*m,p);a3ring(t,[310*r,470*r,780*r],.6,.05*m,p,'triangle');a3noise(t+.02,.08,'highpass',3000,2000,.7,.04,p)}
 else if(mat==='wood'){/* 나무 상자 — 딱! 쪼개지는 소리 */a3noise(t,.12,'bandpass',950*r,380,1.6,.16*m,p);a3osc(t,'triangle',420*r,260,.09,.09*m,p);for(let i=0;i<5;i++)a3noise(t+.03+i*.028+Math.random()*.02,.03,'bandpass',2200+Math.random()*1800,1400,2,.05,p);a3osc(t,'sine',120,60,.12,.08,p)}
 else if(mat==='armor'){/* 방탄 장구 — 퍽 + 플라스틱 딱 */a3osc(t,'sine',140,55,.13,.16*m,p);a3noise(t,.05,'bandpass',1600,900,2.5,.12*m,p);a3osc(t+.005,'square',880*r,700,.04,.025*m,p)}
 else{/* 살 · 몸 */
  if(c==='blade'){a3noise(t,.14,'highpass',7000,2800,.8,.13*m,p);a3noise(t,.06,'bandpass',2600,1500,3,.08*m,p);a3osc(t,'sine',150,60,.12,.12*m,p);a3noise(t+.04,.16,'lowpass',900,300,1,.05*m,p);a3ring(t,[4400*r],.12,.01,p)}
  else if(c==='fist'){a3osc(t,'sine',160*r,48,.15,.22*m,p);a3noise(t,.09,'lowpass',1100,220,.8,.14*m,p);a3noise(t,.028,'highpass',2600,2200,.7,.08*m,p);a3noise(t+.004,.05,'bandpass',700,350,1.2,.08*m,p)}
  else if(c==='wood'){a3noise(t,.07,'bandpass',1300*r,700,2,.15*m,p);a3osc(t,'triangle',360*r,250,.08,.07*m,p);a3osc(t,'sine',150,50,.16,.2*m,p);a3noise(t,.1,'lowpass',900,200,.8,.1*m,p)}
  else if(c==='chain'){a3osc(t,'sine',150,55,.14,.18*m,p);for(let i=0;i<5;i++)a3osc(t+i*.03,'triangle',2400+Math.random()*1500,2000,.06,.03*m,p);a3noise(t,.06,'bandpass',1800,900,1.5,.1*m,p)}
  else{a3osc(t,'sine',150,50,.15,.2*m,p);a3noise(t,.07,'bandpass',1500,700,1.3,.13*m,p);a3ring(t,[1250*r,1880*r],.14,.03*m,p,'triangle')}
  if(fin){a3osc(t,'sine',70,32,.38,.22,p);a3noise(t,.32,'lowpass',700,120,.7,.1,p);a3noise(t+.01,.04,'highpass',3500,3000,.8,.06,p)}}
 if(PIT.in){PIT.roar=Math.max(PIT.roar||0,fin?1.2:.4)}return true}
/* 기합 — 성도(포먼트) 필터로 합성한 사람 목소리 */
const VF={a:[800,1200,2700],e:[520,1750,2500],i:[320,2250,3000],o:[480,820,2600],u:[340,720,2400],eo:[600,1000,2550]};
function a3vox(t,seq,dest,base){const ac=B.ac,o=ac.createOscillator(),o2=ac.createOscillator(),src=ac.createGain(),g=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain();o.type='sawtooth';o2.type='square';o2.detune.value=7;const g2=ac.createGain();g2.gain.value=.25;o.connect(src);o2.connect(g2);g2.connect(src);
 lfo.frequency.value=6.5;lg.gain.value=base*.03;lfo.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);const F=[0,1,2].map(i=>{const f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=[7,9,11][i];const fg=ac.createGain();fg.gain.value=[1,.6,.25][i];src.connect(f);f.connect(fg);fg.connect(g);return f});
 const pre=ac.createBiquadFilter();pre.type='peaking';pre.frequency.value=2800;pre.gain.value=4;g.connect(pre);pre.connect(dest);let tt=t;g.gain.setValueAtTime(.0001,t);
 for(const s of seq){const vf=VF[s.v],p0=base*(s.p0||1),p1=base*(s.p1||s.p0||1),vol=s.vol||.16;
  if(s.h)a3noise(tt,s.h,'bandpass',vf[1]*1.4,vf[1],1.2,vol*.5,dest);const t0=tt+(s.h?s.h*.6:0);
  o.frequency.setValueAtTime(p0,t0);o.frequency.exponentialRampToValueAtTime(p1,t0+s.d);o2.frequency.setValueAtTime(p0,t0);o2.frequency.exponentialRampToValueAtTime(p1,t0+s.d);
  F.forEach((f,i)=>f.frequency.setTargetAtTime(vf[i],t0,.012));g.gain.setTargetAtTime(vol,t0,.012);if(s.cut){g.gain.setTargetAtTime(.0001,t0+s.d-.02,.015)}else g.gain.setTargetAtTime(vol*.55,t0+s.d*.6,.05);tt=t0+s.d}
 g.gain.setTargetAtTime(.0001,tt,.03);[o,o2,lfo].forEach(x=>{x.start(t);x.stop(tt+.25)})}
const KIAI={fin:[{v:'a',d:.13,p0:1.15,p1:.9,h:.04,cut:1,vol:.13}],
 kick:[{v:'a',d:.11,p0:1.2,p1:1,cut:1,h:.02,vol:.12}],
 sweep:[{v:'eo',d:.08,p0:1.1,p1:1.2,vol:.11},{v:'a',d:.16,p0:1.2,p1:.95,h:.03,cut:1,vol:.15}],
 tatsu:[{v:'a',d:.09,p0:1.0,p1:1.15,h:.05,vol:.12},{v:'a',d:.42,p0:1.15,p1:1.35,vol:.15},{v:'a',d:.14,p0:1.35,p1:1.1,cut:1,vol:.13}],
 slamUp:[{v:'i',d:.1,p0:1.05,p1:1.2,vol:.12},{v:'a',d:.38,p0:1.25,p1:1.45,vol:.15}],
 slamHit:[{v:'a',d:.2,p0:1.3,p1:.95,h:.05,cut:1,vol:.17}],
 throw:[{v:'u',d:.07,p0:.95,p1:1.05,vol:.1},{v:'eo',d:.07,p0:1.05,p1:1.2,vol:.12},{v:'a',d:.22,p0:1.25,p1:1.0,cut:1,vol:.16}]};
function a3kiai(k){const ac=B.ac;if(!ac||!B.out||ac.state!=='running'||!KIAI[k])return;const now=ac.currentTime;if(A3.kt&&now-A3.kt<.25)return;A3.kt=now;const p=a3pan(pl.x,pl.y+1.55,pl.z),base=165*(.94+Math.random()*.12);a3vox(now+.005,KIAI[k],p,base)}
/* 적의 칼 공격 — 휘두름 + 베임 */
function a3enemySlash(blocked){const ac=B.ac;if(!ac||!B.out||ac.state!=='running')return;const t=ac.currentTime,fx=Math.sin(pl.ry),fz=Math.cos(pl.ry),p=a3mov(pl.x+fz*.9+fx*.6,pl.y+1.5,pl.z-fx*.9+fz*.6,pl.x-fz*.9+fx*.6,pl.y+1,pl.z+fx*.9+fz*.6,.2);
 a3sweep(t,.2,1500,5600,2200,4.5,.07,p,.4);if(blocked){a3ring(t+.16,[2100,3300,4700],.5,.05,a3pan(pl.x,pl.y+1.3,pl.z),'triangle');a3noise(t+.16,.05,'highpass',5000,3500,1,.07,p)}else{const q=a3pan(pl.x,pl.y+1.2,pl.z);a3noise(t+.15,.13,'highpass',7000,2800,.8,.12,q);a3noise(t+.15,.05,'bandpass',2600,1500,3,.07,q)}}

// 🎵 할렘 BGM — 붐뱁 힙합 비트 (88 BPM · 직접 작곡한 루프) · 리듬게임 · 격투장 · 할렘에선 기본 BGM을 꺼요
const HB={on:0,next:0,step:0,g:null};
function hbOut(){if(!HB.g){const ac=B.ac;HB.g=ac.createGain();HB.g.gain.value=0;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=9000;HB.g.connect(lp);lp.connect(B.out());HB.lp=lp}return HB.g}
const HB_CH=[[57,60,64],[53,57,60],[50,53,57],[52,56,59]],HB_BASS=[45,41,38,40],mf=n=>440*Math.pow(2,(n-69)/12);
function hbStep(t,i){const d=hbOut(),st=i%16,bar=(i>>4)%4,sw=(st%2)?.035:0,tt=t+sw;
 if([0,7,8,10].includes(st)||(bar===3&&st===13)){a3osc(tt,'sine',125,42,.3,.5,d);a3noise(tt,.03,'lowpass',800,200,.7,.12,d)}
 if(st===4||st===12){a3noise(tt,.18,'bandpass',1900,1300,.9,.26,d);a3osc(tt,'triangle',200,150,.1,.12,d);a3noise(tt,.25,'highpass',2500,2000,.5,.05,d)}
 if(st%2===0||Math.random()<.25)a3noise(tt,st===14?.22:.04,'highpass',8500,7000,.8,st===14?.05:.035+(st%4===0?.012:0),d);
 if(st===0||st===6||st===8||(st===11&&bar%2)||st===14){const n=HB_BASS[bar]+(st===14?7:st===11?5:0);a3osc(tt,'triangle',mf(n),mf(n)*.99,st===0?.42:.24,.22,d);a3osc(tt,'sine',mf(n-12),mf(n-12),st===0?.45:.25,.16,d)}
 if(st===0||st===10){for(const n of HB_CH[bar]){a3osc(tt,'triangle',mf(n+12),mf(n+12)*.998,.55,.035,d);a3osc(tt+.004,'sine',mf(n+24),mf(n+24),.4,.012,d)}}
 if(bar===1&&st===3||bar===3&&(st===2||st===3)){a3noise(tt,.12,'bandpass',1400,3200,6,.05,d)}
 if(st===8&&Math.random()<.5)a3osc(tt,'square',mf(HB_CH[bar][2]+24),mf(HB_CH[bar][2]+24),.08,.012,d);
 if(Math.random()<.18)a3noise(t+Math.random()*.15,.012,'highpass',3000,3000,.4,.02,d)}
function hbTick(){const ac=B.ac;if(!ac||!B.out||ac.state!=='running')return;let pref=true;try{pref=localStorage.getItem('bw_music')!=='0'}catch(_){}
 const want=P4.on&&pref&&!RG&&S&&S.zone==='plaza'&&(inHarlem()||PIT.in);window.P4MUTE=!!(P4.on&&(RG||inHarlem()||PIT.in));
 if(want!==!!HB.on){HB.on=want?1:0;const g=hbOut();g.gain.cancelScheduledValues(ac.currentTime);g.gain.setTargetAtTime(want?(PIT.in?.32:.42):0,ac.currentTime,want?.8:.5);if(want){HB.next=ac.currentTime+.1;HB.step=0}}
 if(HB.on&&PIT.in!==HB.pit){HB.pit=PIT.in;HB.lp.frequency.setTargetAtTime(PIT.in?2200:9000,ac.currentTime,.4)}
 if(!HB.on)return;const sp=60/88/4;while(HB.next<ac.currentTime+.25){hbStep(HB.next,HB.step++);HB.next+=sp}}
setInterval(()=>{try{hbTick()}catch(_){}},90);

// 🏨 v384: 그랜드 호텔(폐업) — 크로우의 아지트. 입구 덩치 기도 → 1층 로비 → 2층 복도 → 3층 사무실 (파이널 파이트식 웨이브 난전)
const HT={in:false,raid:false,stage:0,G:null,wave:0,go:0};const HTC=[];
const HTR=[{nm:'1층 로비',x0:100,x1:118,z0:-42,z1:-30},{nm:'2층 복도',x0:100,x1:118,z0:-26,z1:-14},{nm:'3층 사무실',x0:82,x1:96,z0:-42,z1:-30}];
function htRoomAt(x,z){const lx=x-OX;for(const r of HTR)if(lx>r.x0-.5&&lx<r.x1+.5&&z>r.z0-.5&&z<r.z1+.5)return r;return null}
const HTT={grunt:{nm:'호텔 똘마니',hp:5,dmg:[7,10],sp:3.6,cd:1.7,wt:.6,look:{skin:0xd8a27a,hair:0x111111,top:0x2a2a2a,topStyle:'hood',bot:0x2a2a3a,shoe:0x111111}},
 pipe:{nm:'쇠파이프 똘마니',hp:6,dmg:[10,13],sp:3.2,cd:2,wt:.8,reach:2.2,look:{skin:0xc89070,hair:0xd0a020,top:0x3a1a1a,topStyle:'tank',bot:0x2a2a32,shoe:0x111111},wp:'pipe'},
 knife:{nm:'칼잡이',hp:4,dmg:[8,11],sp:4.7,cd:1.05,wt:.36,look:{skin:0xe0b090,hair:0x8a2a2a,top:0x1a2a3a,topStyle:'hood',bot:0x1a1a1a,shoe:0x111111},wp:'knife'},
 big:{nm:'덩치 「바위」',hp:14,dmg:[14,18],sp:2.6,cd:2.2,wt:1,reach:2.3,sc:1.25,look:{skin:0xc89070,hair:0x111111,hs:'short',top:0x4a4a52,topStyle:'tank',bot:0x2a2a3a,shoe:0x111111,beard:0x2a2a2a}}};
const HTW={0:[['grunt','grunt','grunt'],['pipe','grunt','knife','grunt']],1:[['knife','grunt','pipe','grunt'],['big','knife','pipe','grunt','grunt']]};
function buildHotel(npc){const G=new THREE.Group();G.userData.dyn=1;PZ.add(G);HT.G=G;const L=[],bx=(w,h,d,c,x,y,z)=>L.push([w,h,d,c,X(x),y,z]);const Y=90;
 const room=(r,wall,trim)=>{const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2,w=r.x1-r.x0,d=r.z1-r.z0;bx(w,.4,d,0x18181c,cx,Y+5.2,cz);for(const[ww,dd,x,z]of[[w,.3,cx,r.z0],[w,.3,cx,r.z1],[.3,d,r.x0,cz],[.3,d,r.x1,cz]]){bx(ww,5,dd,wall,x,Y+2.5,z);bx(ww+.02,.3,dd+.02,trim,x,Y+.15,z);bx(ww+.02,.15,dd+.02,trim,x,Y+3.6,z)}
  for(const b of[[r.x0,Y-.5,r.z0,r.x1,Y,r.z1],[r.x0-.3,Y,r.z0-.3,r.x0,Y+5,r.z1+.3],[r.x1,Y,r.z0-.3,r.x1+.3,Y+5,r.z1+.3],[r.x0,Y,r.z0-.3,r.x1,Y+5,r.z0],[r.x0,Y,r.z1,r.x1,Y+5,r.z1+.3]])PB(...b,M.dark,{dyn:1}).visible=false};
 // 1층 로비 — 체크무늬 대리석 · 부서진 샹들리에 · 프런트 · 소파 · 기둥
 const A=HTR[0];room(A,0x5a3a2a,0x2a1a10);for(let x=A.x0;x<A.x1;x+=2)for(let z=A.z0;z<A.z1;z+=2)bx(2,.06,2,((x+z)/2)%2?0xd8d0c0:0x2a2a30,x+1,Y+.03,z+1);
 bx(6,1.1,1.2,0x3a2414,109,Y+.55,-40.2);bx(6.2,.1,1.4,0x8a6a3a,109,Y+1.15,-40.2);bx(3,.9,1,0x6a1a1a,103,Y+.45,-34);bx(1,.9,2.6,0x6a1a1a,101.2,Y+.45,-35);for(const x of[104,114])for(const z of[-38,-33])bx(.7,5,.7,0xb8a888,x,Y+2.5,z);
 bx(1.6,.6,1.6,0x8a7a4a,109,Y+4.4,-36);bx(.05,.8,.05,0x6a6a6a,109,Y+4.9,-36);bx(2.6,.06,2.6,0x5a4a2a,108,Y+.04,-32.5);for(let i=0;i<5;i++)bx(.4+Math.random()*.5,.1,.3+Math.random()*.4,0xc8c8d8,107+Math.random()*3,Y+.06,-37+Math.random()*2);
 bx(1.8,2.6,.2,0x2a1a10,109,Y+1.3,-30.1);
 // 2층 복도 — 붉은 카펫 · 객실 문 · 벽등
 const B2=HTR[1];room(B2,0x4a3a4a,0x1a1214);bx(18,.04,2.4,0x7a1a1a,109,Y+.02,-20);for(let x=102;x<=116;x+=3.5){bx(1.2,2.4,.12,0x5a3a20,x,Y+1.2,-25.8);bx(1.2,2.4,.12,0x5a3a20,x,Y+1.2,-14.2);bx(.3,.3,.08,0xffe0a0,x+1,Y+2.8,-25.8)}
 bx(1.8,2.6,.2,0x2a1a10,109,Y+1.3,-14.1);
 // 3층 사무실 — 원목 바닥 · 큰 책상 · 가죽 의자 · 책장 · 금고 · 창밖 야경
 const C=HTR[2];room(C,0x2a2a32,0x121216);for(let z=C.z0;z<C.z1;z+=.8)bx(14,.05,.78,(z*10|0)%2?0x6a4a2a:0x5a3a22,89,Y+.03,z+.4);bx(6,.05,4,0x3a1a1a,89,Y+.06,-35.5);
 PB(86.9,Y,-38.55,91.1,Y+1,-37.05,M.dark,{dyn:1}).visible=false;PB(88.3,Y,-40.3,89.7,Y+1.2,-39,M.dark,{dyn:1}).visible=false;for(const x_ of[83.4,94.6])PB(x_-.6,Y,-41.8,x_+.6,Y+3.6,-41.2,M.dark,{dyn:1}).visible=false;PB(94.5,Y,-32,95.5,Y+1,-31,M.dark,{dyn:1}).visible=false;
 bx(4.2,.9,1.5,0x3a2414,89,Y+.45,-37.8);bx(4.4,.1,1.7,0x5a3a20,89,Y+.95,-37.8);bx(.4,.05,.3,0x8a8a8a,90.2,Y+1.02,-37.8);bx(.6,.04,.4,0xe8e0c8,88,Y+1.02,-37.6);
 bx(1.4,.5,1.2,0x1a1a1a,89,Y+.55,-39.6);bx(1.4,1.4,.3,0x1a1a1a,89,Y+1.3,-40.15);for(const x of[83.4,94.6]){bx(1.2,3.6,.6,0x3a2414,x,Y+1.8,-41.5);for(let y=.6;y<3.4;y+=.8)bx(1,.5,.4,[0x8a2a2a,0x2a4a8a,0x6a6a2a][(y*3|0)%3],x,Y+y+.3,-41.4)}bx(1,1,1,0x4a4a52,95,Y+.5,-31.5);bx(1.8,2.6,.2,0x2a1a10,89,Y+1.3,-30.1);
 const m=partMesh(L);G.add(m);
 const win=new THREE.Mesh(new THREE.PlaneGeometry(6,2.4),new THREE.MeshBasicMaterial({map:cvTex(256,100,(c,W,H)=>{c.fillStyle='#0a1024';c.fillRect(0,0,W,H);for(let i=0;i<26;i++){const x=i*10+Math.random()*4,h=30+Math.random()*60;c.fillStyle='#141a30';c.fillRect(x,H-h,9,h);for(let y=H-h+4;y<H-4;y+=7)for(let xx=x+1;xx<x+8;xx+=3)if(Math.random()<.4){c.fillStyle=Math.random()<.5?'#ffd890':'#9fd0ff';c.fillRect(xx,y,2,3)}}c.strokeStyle='#2a2a32';c.lineWidth=4;c.strokeRect(0,0,W,H);c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.stroke()})}));win.position.set(X(89),Y+2.6,-41.82);G.add(win);
 const LM=new THREE.MeshBasicMaterial({color:0xffe8b0});for(const[x,z]of[[109,-36],[109,-20],[89,-36]]){const l=new THREE.PointLight(0xffd8a0,1.6,22,1.3);l.position.set(X(x),Y+4.2,z);G.add(l)}
 for(const[x,z]of[[89,-36.5]]){const lm=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,.3),LM);lm.position.set(X(x+1.6),Y+1.2,-37.6);G.add(lm)}
 HT.el=[htElev(G,-36,1),htElev(G,-20,2)];G.add(sign('GRAND HOTEL','LOBBY',X(109),Y+3.2,-41.8,0,4,.9,'#2a1a10','#d8b040'));G.add(sign('🐦‍⬛','CROW',X(89),Y+4.1,-41.8,0,1.4,.8,'#111111','#c8c8d8'));
 G.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;o.userData.noRecv=1}});G.visible=false;
 // 나무 상자 (부수면 음식 — 파이널 파이트!)
 for(const[x,z]of[[101.4,-41],[117,-31],[117,-25],[100.8,-15]]){const mm=partMesh([[.9,.9,.9,0x8a5a2a,0,.45,0],[.95,.08,.95,0x5a3a1a,0,.9,0],[.08,.9,.95,0x5a3a1a,0,.45,0]]);mm.position.set(X(x),Y,z);mm.userData.dyn=1;G.add(mm);const c={x:X(x),y:Y,z,m:mm,broken:false,eaten:false,food:null};HTC.push(c);
  interact(X(x),Y,z,1.4,'🍗 통닭 먹기',()=>{c.eaten=true;if(c.food){G.remove(c.food);c.food=null}S.hp=Math.min(100,S.hp+40);S.fd=Math.min(100,S.fd+(15)*1.1);sfx('gulp');floatTxt(pl.x,pl.y+2,pl.z,'HP +40','#7fff7f',1);drawHud();hpmp()},{pz:1,cond:()=>c.broken&&!c.eaten,pri:9,inF:1})}
 // 덩치 기도 · 크로우 사무실 배치
 const hb=npc('hb','🚪 덩치 기도 「곰」','#ff9a5a',{skin:0xc89070,hair:0x111111,hs:'short',top:0x1a1a1a,topStyle:'coat',bot:0x1a1a1a,shoe:0x111111,glasses:1,sd:151},105.4,-6.2,0,()=>htGate());if(hb.g)hb.g.scale.setScalar(1.22);
 const cb=HZ.bosses.crow;cb.x=X(89);cb.z=-39.4;cb.ry0=0;cb.y0=Y+.55;cb.g.position.set(cb.x,cb.y0,cb.z);cb.g.rotation.y=0;crowSit(cb);
 {const D=mkDoor2(108,-7.7,4.8,3.4,0x3a2414,0xc8a040);HT.door=D;interact(X(108),0,-6.3,2,'🏨 호텔 들어가기',()=>htDoor(),{pz:1,mesh:D.G})}
 interact(X(89),Y,-38.6,3.6,'🐦‍⬛ 크로우에게 말 걸기',()=>talkBoss('crow'),{pz:1,nohl:1,pri:3,cond:()=>!DF});
 for(const[x,z]of[[109,-30.8],[109,-14.8],[89,-30.8]])interact(X(x),Y,z,1.4,'🚪 호텔 밖으로 나가기',()=>htExit(),{pz:1,cond:()=>!GR.length&&!DF})}
// 🚪 열리는 양문 (격투장 · 호텔)
const DOORS2=[];
function mkDoor2(x,z,w,h,col,fc){const G=new THREE.Group();G.position.set(X(x),0,z);G.userData.dyn=1;PZ.add(G);
 G.add(partMesh([[w+.5,.3,.34,fc,0,h+.15,0],[.25,h,.34,fc,-w/2-.12,h/2,0],[.25,h,.34,fc,w/2+.12,h/2,0],[w+.9,.12,.9,0x3a3a42,0,.06,.45]]));const P=[];
 for(const sd of[-1,1]){const pv=new THREE.Group();pv.position.set(sd*w/2,0,.06);G.add(pv);pv.add(partMesh([[w/2-.05,h-.06,.1,col,-sd*w/4,h/2,0],[w/2-.35,h*.32,.02,0x101014,-sd*w/4,h*.68,.06],[.07,.34,.1,0xd8b040,-sd*(w/2-.2),h*.47,.09],[w/2-.2,.06,.03,0xd8b040,-sd*w/4,h*.36,.06]]));P.push({pv,sd})}
 const gl=new THREE.Mesh(new THREE.BoxGeometry(w,h-.1,.05),new THREE.MeshBasicMaterial({color:0x08080a}));gl.position.set(0,h/2,-.12);G.add(gl);const D={G,P,open:0,a:0};DOORS2.push(D);return D}
function doorGo(D,cb){if(fading||D.busy)return;D.busy=1;D.open=1;B.tone('sawtooth',90,70,.5,.03);nz(.5,600,300,2,.04);setTimeout(()=>{D.busy=0;cb()},520);setTimeout(()=>{D.open=0},4200)}
function doorTick(dt){for(const D of DOORS2){D.a+=((D.open?1.35:0)-D.a)*Math.min(1,dt*7);for(const p of D.P)p.pv.rotation.y=p.sd*D.a}}
function htDoor(){const h=hzS(),three=['hook','press','scarlet'].every(hzBeat);if(DF)return;
 if(h.king){doorGo(HT.door,()=>htEnter(0,true));return}
 if(NP.hb&&NP.hb.fightOff>S.t){doorGo(HT.door,()=>htEnter(0,false));return}
 htGate()}
// 🪜 천장까지 이어진 실제 계단 (끝까지 올라가면 다음 층으로)
function htElev(G,z,fl){const g=new THREE.Group();g.position.set(X(117.82),90,z);g.rotation.y=-Math.PI/2;G.add(g);
 g.add(partMesh([[2.7,3.3,.14,0x9a8a5a,0,1.65,-.04],[2.3,2.8,.06,0x101014,0,1.4,.0],[2.4,.12,.18,0xc8a040,0,2.86,.05],[.12,2.86,.18,0xc8a040,-1.2,1.43,.05],[.12,2.86,.18,0xc8a040,1.2,1.43,.05],[.9,.34,.1,0x1a1a1e,0,3.1,.1],[.22,.4,.08,0x2a2a2e,1.55,1.3,.06]]));
 const dm=LMAT({color:0xb8bec8,emissive:0x202428}),D=[];for(const sd of[-1,1]){const d=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.74,.06),dm);d.position.set(sd*.56,1.4,.08);g.add(d);const ln=new THREE.Mesh(new THREE.BoxGeometry(.02,2.74,.07),new THREE.MeshBasicMaterial({color:0x6a6e76}));ln.position.x=-sd*.54;d.add(ln);D.push(d)}
 const lm=new THREE.MeshBasicMaterial({color:0xff3030}),la=new THREE.Mesh(new THREE.BoxGeometry(.5,.18,.04),lm);la.position.set(0,3.1,.16);g.add(la);const bt=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,.04),lm);bt.position.set(1.55,1.3,.11);g.add(bt);
 g.add(sign(fl===1?'🛗 2F':'🛗 3F 사무실','ELEVATOR',0,3.62,.12,0,1.8,.5,'#1a1a1e','#ffd23a'));
 const E={g,D,lm,o:0,open:0,fl,z};interact(X(117),90,z,1.9,fl===1?'🛗 엘리베이터 타기 (2층)':'🛗 엘리베이터 타기 (3층 사무실)',()=>htElevGo(E),{pz:1,nohl:1,cond:()=>!DF});return E}
function htElevOK(E){return E.fl===1?(HT.stage===2||HT.stage===5):(HT.stage===4||HT.stage===5)}
function htElevGo(E){if(fading||E.busy)return;if(GR.length||HT.pend>0||!htElevOK(E)){B.tip('🔒 엘리베이터가 잠겨 있어요 — 이 층 똘마니를 다 정리해야 움직여요',1800);B.tone('square',180,140,.15,.05);return}
 E.busy=1;E.open=1;goFx(false);B.tone('sine',1320,1320,.18,.06);B.tone('sine',1050,1050,.3,.06,.2);setTimeout(()=>{nz(.6,300,120,2,.03);htFloor(E.fl);setTimeout(()=>{E.open=0;E.busy=0},700)},900)}
// 🏗️ v402: 3스테이지 지하차도 공사장 — 지상(현장사무소) · B-1 자재 야적장 · B-2 터널 공사구간 · B-3 철문
const CS={in:false,G:null,Y:300,rooms:[{k:'g',nm:'지하차도 노면 · 현장사무소',x0:0,x1:32,z0:-104,z1:-80},{k:'b1',nm:'B-1 자재 야적장',x0:40,x1:72,z0:-104,z1:-80},{k:'b2',nm:'B-2 터널 공사구간',x0:80,x1:124,z0:-98,z1:-86}]};
function csRoomAt(x,z){const lx=x-OX;for(const r of CS.rooms)if(lx>r.x0-.5&&lx<r.x1+.5&&z>r.z0-.5&&z<r.z1+.5)return r;return null}
function buildSite(){const Y=CS.Y,G=new THREE.Group();G.userData.dyn=1;G.visible=false;PZ.add(G);CS.G=G;const L=[],bx=(w,h,d,c,x,y,z)=>L.push([w,h,d,c,X(x),y,z]);const sol=(a,b,c,d,e,f)=>{PB(a,b,c,d,e,f,M.dark,{dyn:1}).visible=false};
 const room=(r,floor,wall,roof,h)=>{const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2,w=r.x1-r.x0,d=r.z1-r.z0;bx(w,.4,d,floor,cx,Y-.2,cz);if(roof!=null)bx(w,.4,d,roof,cx,Y+h+.2,cz);
  for(const[ww,dd,x,z]of[[w,.4,cx,r.z0],[w,.4,cx,r.z1],[.4,d,r.x0,cz],[.4,d,r.x1,cz]]){bx(ww,h,dd,wall,x,Y+h/2,z);bx(ww+.02,.3,dd+.02,0xe8b62a,x,Y+1.1,z);bx(ww+.02,.3,dd+.02,0x1a1a1e,x,Y+1.4,z)}
  sol(r.x0,Y-.5,r.z0,r.x1,Y,r.z1);sol(r.x0-.4,Y,r.z0-.4,r.x0,Y+h+1,r.z1+.4);sol(r.x1,Y,r.z0-.4,r.x1+.4,Y+h+1,r.z1+.4);sol(r.x0,Y,r.z0-.4,r.x1,Y+h+1,r.z0);sol(r.x0,Y,r.z1,r.x1,Y+h+1,r.z1+.4)};
 const [RG,R1,R2]=CS.rooms;
 // ── 지상: 자갈 마당 · 가설 펜스 · 현장사무소 컨테이너 ──
 room(RG,0x8a8478,0x6a6e74,null,3.2);for(let i=0;i<40;i++)bx(.3+(i%3)*.2,.04,.3,i%2?0x9a9488:0x7a7468,1+((i*7)%30),Y+.02,-103+((i*11)%22));
 bx(8,3,8,0x2d6fb7,6,Y+1.5,-99.6);bx(8.1,.2,8.1,0x1e4e86,6,Y+3.1,-99.6);bx(2.4,1,.1,0xa8c8e8,4,Y+1.8,-95.55);bx(1,2.2,.1,0x1e4e86,8.4,Y+1.1,-95.55);sol(2,Y,-103.6,10,Y+3,-95.6);
 bx(2.2,.8,1,0x6a4a2a,5.4,Y+.4,-94.4);bx(2.3,.08,1.1,0x8a6a3a,5.4,Y+.82,-94.4);bx(.5,.04,.4,0xf2f2f2,5,Y+.88,-94.4);sol(4.3,Y,-94.9,6.5,Y+.9,-93.9);
 bx(3,1.8,.12,0xf2f2f2,15,Y+1.9,-103.7);bx(3.1,.1,.14,0x8a8f99,15,Y+.95,-103.7);for(let i=0;i<4;i++)bx(.9+(i%2)*.6,.06,.02,[0x2a4ab8,0xc8323a,0x2a8a4a,0x2a2a2a][i],14+i*.5,Y+1.5+i*.3,-103.62);
 for(let i=0;i<9;i++)bx(.9,.35,.6,0xd8d0b8,23+(i%3)*1,Y+.18+((i/3)|0)*.36,-100);sol(22.4,Y,-100.4,25.6,Y+1.1,-99.6);
 for(let i=0;i<6;i++)bx(4,.12,.12,0x7a4a2a,26,Y+.1+i*.13,-95+((i%2)*.14));
 bx(1.2,2.4,1.2,0x2a8a4a,30.6,Y+1.2,-84);
 G.add(sign('⬇ B-1 자재 야적장','공사용 호이스트',X(29),Y+3.9,-100.45,0,2.6,.6,'#1a1a1e','#ffd23a'));G.add(sign('현장사무소','제로 지하차도 보수공사',X(6),Y+3.6,-95.5,0,4,.8,'#f2f2f2','#1e4e86'));G.add(sign('안전제일','SAFETY FIRST',X(20),Y+2.6,-103.75,0,3,.8,'#2a8a4a','#ffffff'));G.add(sign('🚪 정문','나가기',X(16),Y+2.8,-80.3,Math.PI,2.4,.6,'#1a1a1e','#ffffff'));
 // ── B-1: 콘크리트 기둥 · 팔레트 · 지게차 ──
 room(R1,0x6a6a6a,0x5a5e62,0x3a3e42,5);for(const x of[48,56,64])for(const z of[-98,-88]){bx(1,5,1,0x8a8a8a,x,Y+2.5,z);sol(x-.5,Y,z-.5,x+.5,Y+5,z+.5)}
 for(const[x,z,n]of[[44,-100,3],[52,-101,2],[60,-100,4],[67,-92,3],[44,-90,2]]){for(let i=0;i<n;i++){bx(2,.2,2,0x9a6a3a,x,Y+.1+i*.7,z);bx(1.8,.5,1.8,i%2?0xd8d0b8:0x8a8f99,x,Y+.45+i*.7,z)}sol(x-1,Y,z-1,x+1,Y+n*.7,z+1)}
 eqForklift(G,X(52),Y,-86.4,0);sol(51.2,Y,-87.3,52.8,Y+2.4,-84);
 G.add(sign('⬆ 노면 · 현장사무소','공사용 호이스트',X(42),Y+4.4,-83.55,Math.PI,2.6,.6,'#1a1a1e','#ffd23a'));G.add(sign('⬇ B-2 터널','공사용 호이스트',X(70),Y+4.4,-100.45,0,2.6,.6,'#1a1a1e','#ffd23a'));G.add(sign('B-1','자재 야적장',X(56),Y+4,-103.75,0,3,.8,'#e8b62a','#1a1a1e'));
 // ── B-2: 터널 리브 · 레일 · 광차 · 용접대 · B-3 철문 ──
 room(R2,0x5a564e,0x4a4640,0x2e2c28,5);for(let x=82;x<124;x+=3){bx(.4,5,.6,0x7a7468,x,Y+2.5,-97.5);bx(.4,5,.6,0x7a7468,x,Y+2.5,-86.5);bx(.4,.6,12,0x7a7468,x,Y+4.8,-92)}
 for(const z of[-91.3,-92.7])bx(42,.1,.12,0x8a8f99,102,Y+.06,z);for(let x=81;x<123;x+=1.2)bx(.3,.05,2,0x5a3a22,x,Y+.03,-92);
 eqMineCart(G,X(96),Y+.1,-92);sol(95,Y,-92.7,97,Y+1.2,-91.3);
 bx(1.6,.9,.8,0x3a3e42,108,Y+.45,-96.4);bx(.4,.6,.4,0xc8323a,107.4,Y+1.2,-96.4);bx(.06,.06,.6,0xffd23a,108.4,Y+1,-96.2);sol(107.2,Y,-96.9,108.8,Y+1,-95.9);
 bx(.2,4,6,0x8a96a4,123.7,Y+2,-92);bx(.22,.4,6.2,0xc8323a,123.6,Y+4.2,-92);bx(.24,.3,.3,0xff3030,123.5,Y+3,-90.6);for(let i=0;i<5;i++)bx(.06,.3,1.2,i%2?0xe8b62a:0x1a1a1e,123.5,Y+.5,-94.4+i*1.2);
 G.add(sign('B-3 제한구역','제로냉동설비 외 출입 금지',X(123.4),Y+3.6,-92,-Math.PI/2,4,.9,'#c8323a','#ffffff'));G.add(sign('⬆ B-1 자재 야적장','공사용 호이스트',X(81.5),Y+4.4,-89.55,Math.PI,2.6,.6,'#1a1a1e','#ffd23a'));G.add(sign('B-2','터널 공사구간',X(100),Y+4,-97.15,0,3,.8,'#e8b62a','#1a1a1e'));
 // ── v436: 실사형 공사장 — 지하차도 노면(지붕·차선·조명) · 공사용 호이스트 · 장비 ──
 {const SM_=(c,o)=>LMAT(Object.assign({color:c},o||{})),cy_=(r,h,c,x,y,z,rx,rz,seg)=>{const m_=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg||14),SM_(c));m_.position.set(X(x),y,z);m_.rotation.set(rx||0,0,rz||0);G.add(m_);return m_};
  // 노면 층: 벽 높이 올리고 콘크리트 데크 지붕 · 터널 조명 · 차선
  for(const[ww,dd,x,z]of[[32,.4,16,-104],[32,.4,16,-80],[.4,24,0,-92],[.4,24,32,-92]])bx(ww,3,dd,0x8a8c88,x,Y+4.7,z);bx(32,.5,24,0x6e706c,16,Y+6.45,-92);
  for(const z of[-98,-92,-86])for(let x=2;x<31;x+=4)bx(2.6,.08,.3,0xfff6dc,x+1,Y+6.17,z);for(let x=1;x<31;x+=2.4)bx(1.2,.02,.14,0xf2c230,x,Y+.03,-92.1),bx(1.2,.02,.14,0xf2c230,x,Y+.03,-91.8);for(const z of[-86.5,-97.5])bx(31,.02,.12,0xf2f2f2,16,Y+.03,z);
  for(let x=0.5;x<32;x+=1.6)bx(.8,.4,.06,x%3.2<1.6?0xe8b62a:0x1a1a1e,x,Y+3.4,-103.75);
  const sky=new THREE.Mesh(new THREE.PlaneGeometry(6,3.4),new THREE.MeshBasicMaterial({map:cvTex(64,64,c=>{const g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,'#dff2ff');g.addColorStop(.7,'#9fd0ff');g.addColorStop(1,'#f6f2e2');c.fillStyle=g;c.fillRect(0,0,64,64)})}));sky.position.set(X(16),Y+4.3,-80.22);sky.rotation.y=Math.PI;G.add(sky);
  // 공사용 호이스트 (케이지 · 마스트 · 철망 · 게이트 · 조작반)
  const mesh=LMAT({map:cvTex(64,64,c=>{c.clearRect(0,0,64,64);c.strokeStyle='#9aa2aa';c.lineWidth=2;for(let k=0;k<=64;k+=8){c.beginPath();c.moveTo(k,0);c.lineTo(k,64);c.stroke();c.beginPath();c.moveTo(0,k);c.lineTo(64,k);c.stroke()}},1),transparent:true,alphaTest:.3,side:THREE.DoubleSide});mesh.map.repeat.set(3,3);
  const hoist=(x,z,f,up,H)=>{const st=0x8a929a,yl=0xe8b62a,bz=z-f*1.55;
   for(const[a,b]of[[-1.25,-1.25],[1.25,-1.25],[-1.25,1.25],[1.25,1.25]])bx(.1,2.9,.1,st,x+a,Y+1.45,z+b);bx(2.6,.12,2.6,0x5a6068,x,Y+.06,z);bx(2.6,.12,2.6,st,x,Y+2.95,z);for(const b of[-1.25,1.25])bx(2.6,.08,.08,yl,x,Y+1.1,z+b);
   for(const[w,d,px,pz,ry]of[[2.5,0,x,z-f*1.25,0],[2.5,0,x-1.25,z,Math.PI/2],[2.5,0,x+1.25,z,Math.PI/2]]){const pm=new THREE.Mesh(new THREE.PlaneGeometry(w,2.7),mesh);pm.position.set(X(px),Y+1.45,pz);pm.rotation.y=ry;G.add(pm)}
   const gz=z+f*1.25;for(const yy of[.3,.75,1.2,1.65])for(let k=0;k<5;k++)bx(.5,.07,.05,k%2?yl:0x1a1a1e,x-1+k*.5,Y+yy,gz);bx(.08,1.9,.08,yl,x-1.22,Y+.95,gz);bx(.08,1.9,.08,yl,x+1.22,Y+.95,gz);
   bx(.4,.55,.25,0x2a2e36,x+1.55,Y+1.3,gz);bx(.1,.1,.04,0x3aff6a,x+1.5,Y+1.42,gz+f*.14);bx(.1,.1,.04,0xff3a3a,x+1.62,Y+1.42,gz+f*.14);bx(.08,1.05,.08,0x4a4e56,x+1.55,Y+.5,gz);
   const top=up?Y+H+.4:Y+3.2,bot=up?Y:Y-1.2;for(const[a,b]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])bx(.07,top-bot,.07,0xc8b030,x+a,(top+bot)/2,bz+b);for(let yy=bot+.3;yy<top;yy+=.55)bx(.66,.05,.66,0xc8b030,x,yy,bz);
   bx(.5,.5,.5,0x3a3e44,x,Y+3.25,bz);for(const a of[-.4,.4])bx(.03,up?H-3:1,.03,0x111111,x+a,up?Y+3+(H-3)/2:Y+3.5,z);
   if(up){bx(3.2,.06,3.4,0x050608,x,Y+H-.02,z-f*.3);bx(1.4,.06,1.4,0xffe8b0,x,Y+H-.05,bz)}
   else{for(const[w,d,px,pz]of[[3.4,.06,x,z-f*1.75],[.06,3.2,x-1.7,z-f*.15],[.06,3.2,x+1.7,z-f*.15]])bx(w,.06,d,yl,px,Y+1.05,pz),bx(w,.06,d,yl,px,Y+.55,pz);for(const[px,pz]of[[x-1.7,z-f*1.75],[x+1.7,z-f*1.75],[x-1.7,z+f*1.4],[x+1.7,z+f*1.4]])bx(.07,1.1,.07,yl,px,Y+.55,pz);bx(2.8,.02,.25,0x050608,x,Y+.02,z+f*1.38)}
   const lt=new THREE.PointLight(0xffe8b0,.7,7,1.5);lt.position.set(X(x),Y+2.7,z);G.add(lt)};
  hoist(29,-102,1,false,6.2);hoist(42,-82,-1,true,5);hoist(70,-102,1,false,5);hoist(81.5,-88,-1,true,5);
  // 노면: 미니 굴착기 · 믹서 · 철근 · 라바콘 · 물통 바리케이드 · 조명탑
  {const x=20,z=-88;eqExcavator(G,X(x),Y,z,Math.PI);sol(x-1.4,Y,z-1.1,x+1.4,Y+2.6,z+1.1)}
  eqMixer(G,X(11),Y,-85,.8);sol(10.1,Y,-85.8,11.9,Y+2.2,-84.2);
  for(let k=0;k<14;k++)bx(5,.06,.06,0x8a4a2a,26.2,Y+.08+((k/7)|0)*.08,-99.4+(k%7)*.08);
  for(let k=0;k<6;k++){const x=3+k*1.8;bx(.4,.06,.4,0x1a1a1e,x,Y+.03,-88.6);bx(.3,.35,.3,0xe86a1a,x,Y+.24,-88.6);bx(.24,.1,.24,0xf2f2f2,x,Y+.38,-88.6);bx(.14,.18,.14,0xe86a1a,x,Y+.5,-88.6)}
  for(let k=0;k<4;k++)bx(1.1,.85,.45,k%2?0xf2f2f2:0xe86a1a,14.2+k*1.15,Y+.43,-90.6),sol(13.6,Y,-90.85,18.8,Y+.9,-90.35);
  eqLightTower(G,X(3),Y,-84.5,Math.PI);
  // B-1: H빔 더미 · 케이블 릴 · 드럼통 · 비계
  for(let k=0;k<5;k++){bx(6,.08,.3,0x8a3a2a,64,Y+.1+k*.32,-85.6);bx(6,.3,.06,0x8a3a2a,64,Y+.25+k*.32,-85.6);bx(6,.08,.3,0x8a3a2a,64,Y+.38+k*.32,-85.6)}sol(61,Y,-85.9,67,Y+1.7,-85.3);
  for(const[x,z]of[[46,-95],[48.4,-95.4]]){const r_=cy_(.7,.6,0x9a6a3a,x,Y+.7,z,Math.PI/2,0,16);cy_(.4,.62,0x2a2a2a,x,Y+.7,z,Math.PI/2,0,12);sol(x-.7,Y,z-.3,x+.7,Y+1.4,z+.3)}
  for(let k=0;k<5;k++)cy_(.3,.9,[0x2d6fb7,0x2d6fb7,0xc8323a,0x2d6fb7,0x3a8a4a][k],47.4+(k%3)*.65,Y+.45,-101.5+((k/3)|0)*.65,0,0,12);sol(47,Y,-101.9,49.4,Y+.9,-100.4);
  for(let x=50;x<=58;x+=2){bx(.06,4.6,.06,0xd8d8d8,x,Y+2.3,-103.2);bx(.06,4.6,.06,0xd8d8d8,x,Y+2.3,-102.2)}for(const yy of[1.5,3,4.5]){bx(8,.06,.06,0xd8d8d8,54,Y+yy,-103.2);bx(8,.06,.06,0xd8d8d8,54,Y+yy,-102.2);bx(8,.05,.95,0x9a7a4a,54,Y+yy+.04,-102.7)}
  // B-2: 환기 덕트 · 작업등 · 발전기
  for(let x=83;x<122;x+=4){cy_(.45,3.6,0xe8c020,x+2,Y+4.25,-88.2,0,Math.PI/2,12);cy_(.47,.12,0x8a7a20,x,Y+4.25,-88.2,0,Math.PI/2,12)}
  for(let x=85;x<122;x+=6){bx(.04,.5,.04,0x111111,x,Y+4.55,-95);bx(.5,.25,.3,0x2a2a2a,x,Y+4.2,-95);bx(.4,.06,.22,0xfff2c0,x,Y+4.06,-95)}
  eqGenerator(G,X(114),Y,-88,Math.PI/2);sol(112.9,Y,-88.55,115.1,Y+1.25,-87.45);
  G.traverse(o=>{if(o.isMesh&&o.material&&o.material.userData.lam)o.userData.noRecv=1})}
 const m=partMesh(L);G.add(m);G.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;o.userData.noRecv=1}});
 for(const[x,z,c,i,d]of[[16,-92,0xfff2d8,1.2,30],[56,-92,0xffe0a0,1.5,28],[90,-92,0xffd890,1.3,22],[110,-92,0xffd890,1.3,22],[121,-92,0xff6040,.8,10]]){const l=new THREE.PointLight(c,i*.62,d,1.4);l.position.set(X(x),Y+(x<36?6:4.2),z);G.add(l)}
 for(const[x,z,c]of[[16,-92,0xfff2d8],[56,-92,0xffe0a0],[90,-92,0xffd890],[110,-92,0xffd890]]){const h=x<36?6:4.2;lightShaft(G,X(x),Y+h,z,h,x<36?3:2.4,c,.07)}for(let x=85;x<122;x+=6)lightShaft(G,X(x),Y+4.06,-95,4,1.2,0xfff0c0,.09);
 dustMotes(G,520,X(1),X(123),Y+.2,Y+5.2,-103.5,-80.5,0xffe2b0,.07);
 // ── NPC ──
 const mk=(id,nm,col,lk,x,z,ry,fn)=>{const n=coreNPC(id,nm,col,lk,X(x),z,ry,fn,Y+.05);n.pz=1;n.cull=34;return n};
 mk('ck1','🦺 곽 반장','#ffd27a',{skin:0xc89070,hair:0x5a5a5a,hs:'short',top:0xe86a1a,topStyle:'guard',bot:0x3a3e48,shoe:0x3a2a1a,cap:0xf2f2f2,beard:0x6a6a6a,sd:211},14.6,-102.4,0,()=>talkCK(NP.ck1));
 mk('ck2','🧑‍🔧 막내 태식','#9fe8ff',{skin:0xf1c9a5,hair:0x3a2a1a,top:0xe8b62a,topStyle:'tee',bot:0x2a3a6a,shoe:0x2a2a2a,cap:0xe8b62a,sd:213},24,-98.2,Math.PI*.9,()=>talkCK(NP.ck2));
 mk('ck3','💼 봉 대리','#c8c8ff',{skin:0xe8c0a0,hair:0x1a1a1a,top:0xf2f2f2,topStyle:'shirt',bot:0x2a2a32,shoe:0x111111,glasses:1,sd:215},5.4,-95.6,0,()=>talkCK(NP.ck3));
 mk('ck4','🕴️ 장 실장','#ff9a9a',{skin:0xe8c0a0,hair:0x111111,hs:'short',top:0x2a2a32,topStyle:'coat',bot:0x1a1a22,shoe:0x111111,glasses:1,sd:217},8,-93.2,Math.PI*1.2,()=>talkCK(NP.ck4));
 {const W=(id,nm,lk,x,z,ry)=>mk(id,nm,'#cfe8ff',Object.assign({sd:230+id.charCodeAt(2)*3},lk),x,z,ry,()=>talkCW(NP[id]));
  const wh={skin:0xd8a27a,hair:0x222222,top:0xe8eef4,topStyle:'coat',bot:0xc8d0d8,shoe:0x8a8f99,cap:0xe8eef4},vs={skin:0xc89070,hair:0x3a3a3a,top:0xe86a1a,topStyle:'guard',bot:0x3a3e48,shoe:0x3a2a1a,cap:0xf2f2f2};
  W('cw1','🥶 하청 직원 (제로냉동)',wh,119.6,-90.4,Math.PI/2);W('cw2','🥶 하청 직원 (제로냉동)',Object.assign({},wh,{skin:0xc89070,hair:0x111111}),120.6,-94.6,Math.PI*.8);
  W('cb1','👷 인부 박씨',vs,54,-94,0);W('cb2','👷 인부 최씨',Object.assign({},vs,{skin:0xe0b090,top:0xf2c230,beard:0x555555}),63,-88.4,Math.PI);W('cb3','👷 인부 정씨',Object.assign({},vs,{skin:0xd8a27a,hair:0x111111}),50,-99.2,Math.PI*.25)}
 // ── 이동 · 문 ──
 {const c=document.createElement('canvas');c.width=512;c.height=280;const t=new THREE.CanvasTexture(c);CS.wb={c,t};wbDraw();
  const fr=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.5,.08),LMAT({color:0x9aa2aa}));fr.position.set(X(12.2),Y+1.75,-103.82);G.add(fr);
  const bd=new THREE.Mesh(new THREE.PlaneGeometry(2.48,1.36),new THREE.MeshBasicMaterial({map:t}));bd.position.set(X(12.2),Y+1.75,-103.77);G.add(bd);
  for(const a of[-1.1,1.1]){const l=new THREE.Mesh(new THREE.BoxGeometry(.06,1,.06),LMAT({color:0x6a6e74}));l.position.set(X(12.2+a),Y+.5,-103.8);G.add(l)}
  const tr=new THREE.Mesh(new THREE.BoxGeometry(2.4,.05,.14),LMAT({color:0x8a9098}));tr.position.set(X(12.2),Y+1.02,-103.72);G.add(tr)}
 interact(X(12.2),Y,-102.9,1.3,'📋 현장 공정표 보기',()=>wbLook(),{pz:1});
 {const pm=LMAT({color:0x5a6a5a}),rm=LMAT({color:0x8a5a3a});const p1=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,1.6,12),pm);p1.position.set(X(122.9),Y+.8,-88.6);G.add(p1);
  const gr=new THREE.Mesh(new THREE.BoxGeometry(.12,.7,.7),rm);gr.position.set(X(122.75),Y+.45,-88.6);G.add(gr);for(let k=0;k<4;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(.04,.66,.05),LMAT({color:0x3a2a1a}));b.position.set(X(122.68),Y+.45,-88.84+k*.16);G.add(b)}
  const lk=new THREE.Mesh(new THREE.BoxGeometry(.08,.12,.18),LMAT({color:0xc8a040}));lk.position.set(X(122.66),Y+.72,-88.6);G.add(lk);CS.latchM=lk}
 interact(X(16),Y,-81.2,1.8,'🚪 출입문 열고 공사장 밖으로',()=>siteExit(),{pz:1});
 {const dm=LMAT({color:0x8a949c}),fm=LMAT({color:0x3a3e44}),gm=LMAT({color:0xaed6f0,transparent:true,opacity:.55}),ym=LMAT({color:0xe8b62a}),B_=(w,h,d,m,x,y,z,par)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);(par||G).add(o);return o};
  const zD=-80.12,cx=X(16);B_(3.6,.25,.3,fm,cx,Y+2.95,zD);B_(.25,3.05,.3,fm,cx-1.68,Y+1.5,zD);B_(.25,3.05,.3,fm,cx+1.68,Y+1.5,zD);B_(3.2,.04,.5,fm,cx,Y+.02,zD-.1);
  for(let k=0;k<8;k++)B_(.42,.12,.02,k%2?ym:fm,cx-1.47+k*.42,Y+3.15,zD-.16);
  CS.door=[];for(const sd of[-1,1]){const pv=new THREE.Group();pv.position.set(cx+sd*1.55,Y,zD-.05);G.add(pv);
   B_(1.5,2.8,.08,dm,-sd*.75,1.42,0,pv);B_(.9,.8,.02,gm,-sd*.75,2.05,-.05,pv);B_(.92,.04,.03,fm,-sd*.75,2.47,-.06,pv);B_(1.2,.06,.06,fm,-sd*.75,1.1,-.1,pv);B_(.06,.06,.1,fm,-sd*.25,1.1,-.07,pv);B_(1.5,.3,.02,ym,-sd*.75,.25,-.05,pv);CS.door.push([pv,sd])}
  {const tx=cvTex(512,192,c=>{c.fillStyle='#12a03c';c.fillRect(0,0,512,192);c.fillStyle='#f4fff6';c.fillRect(14,14,176,164);c.fillStyle='#12a03c';
    c.fillRect(28,30,58,132);c.fillStyle='#f4fff6';c.fillRect(36,38,42,116);c.fillStyle='#12a03c';
    c.beginPath();c.arc(124,46,14,0,7);c.fill();c.lineCap='round';c.lineJoin='round';c.strokeStyle='#12a03c';c.lineWidth=17;
    c.beginPath();c.moveTo(118,64);c.lineTo(108,112);c.stroke();c.beginPath();c.moveTo(108,112);c.lineTo(134,132);c.lineTo(132,164);c.stroke();c.beginPath();c.moveTo(108,112);c.lineTo(92,138);c.lineTo(66,140);c.stroke();
    c.beginPath();c.moveTo(118,70);c.lineTo(146,82);c.lineTo(162,104);c.stroke();c.beginPath();c.moveTo(116,72);c.lineTo(96,88);c.lineTo(88,108);c.stroke();
    c.fillStyle='#f4fff6';c.beginPath();c.moveTo(220,96);c.lineTo(262,58);c.lineTo(262,80);c.lineTo(300,80);c.lineTo(300,112);c.lineTo(262,112);c.lineTo(262,134);c.closePath();c.fill();
    c.font='bold 64px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('비상구',408,82);c.font='bold 30px sans-serif';c.fillText('EXIT',408,140)});
   const bxm=LMAT({color:0xeef0ee}),box=new THREE.Mesh(new THREE.BoxGeometry(1.5,.6,.16),bxm);box.position.set(cx,Y+3.55,zD-.1);G.add(box);
   const face=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.525),new THREE.MeshBasicMaterial({map:tx}));face.position.set(cx,Y+3.55,zD-.185);face.rotation.y=Math.PI;G.add(face);
   for(const a of[-.55,.55]){const h=new THREE.Mesh(new THREE.BoxGeometry(.04,.3,.04),bxm);h.position.set(cx+a,Y+4,zD-.1);G.add(h)}
   const gl=new THREE.PointLight(0x3aff7a,.5,4,2);gl.position.set(cx,Y+3.3,zD-.6);G.add(gl);
   const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.9),new THREE.MeshBasicMaterial({color:0x3aff7a,transparent:true,opacity:.12,depthWrite:false}));fl.position.set(cx,Y+3.55,zD-.2);fl.rotation.y=Math.PI;G.add(fl)}}
 interact(X(5.4),Y,-93.6,1.3,'🗄️ 봉 대리 책상 서랍 뒤지기',()=>csDrawer(),{pz:1,cond:()=>!has('b3key')});
 interact(X(29),Y,-100.4,1.8,'🛗 호이스트 — B-1로 내려가기',()=>siteGo('b1'),{pz:1});
 interact(X(42),Y,-83.6,1.8,'🛗 호이스트 — 노면(현장사무소)으로',()=>siteGo('g2'),{pz:1});
 interact(X(70),Y,-100.4,1.8,'🛗 호이스트 — B-2로 내려가기',()=>siteGo('b2'),{pz:1});
 interact(X(81.5),Y,-89.6,1.8,'🛗 호이스트 — B-1로 올라가기',()=>siteGo('b1b'),{pz:1});
 interact(X(122.6),Y,-92,1.8,'🔒 B-3 철문',()=>siteB3(),{pz:1})}
const CS_SP={g:[16,-82.2,Math.PI,0],g2:[29,-98.6,0,Math.PI],b1:[42,-84.4,Math.PI,0],b1b:[70,-99,0,Math.PI],b2:[83.4,-88.4,Math.PI/2,-Math.PI/2]};
function csNightTip(){const h=hourNow();if(S.q.rush&&(h>=20||h<7)&&csNightTip.d!==dayIdx()){csNightTip.d=dayIdx();setTimeout(()=>B.tip('🌙 공정률 비상 — 주야 철야 작업 중! 작업등 아래 인부들이 밤새 일하고 있어요',3000),600)}}
function siteSpawn(k){try{csNightTip()}catch(_){}const p=CS_SP[k];pl.x=X(p[0]);pl.y=CS.Y+.05;pl.z=p[1];pl.vy=0;pl.ry=p[2];B.P.yaw=p[3];CS.in=true}
function siteGo(k){const nm={b1:'⬇ B-1 자재 야적장',g2:'⬆ 노면 · 현장사무소',b2:'⬇ B-2 터널 공사구간',b1b:'⬆ B-1 자재 야적장'}[k];B.tone('square',260,200,.3,.04);nz(.6,300,120,2,.03);B.tone('sawtooth',70,90,1.2,.03,.2);fadeDo(`🛗 철컹— 우우웅… 호이스트 케이지가 ${k==='g2'||k==='b1b'?'올라가요':'내려가요'} · ${nm}`,'',()=>{siteSpawn(k);saveS()},700)}
function wbDraw(){const W=CS.wb;if(!W)return;const c=W.c.getContext('2d'),q=S.q;c.fillStyle='#f4f6f2';c.fillRect(0,0,512,280);c.fillStyle='#1e4e86';c.fillRect(0,0,512,40);c.fillStyle='#fff';c.font='bold 22px sans-serif';c.textAlign='left';c.fillText('공정표 · 제로 지하차도 보수공사',14,28);
 const rows=[['노면 포장',.7,'#2d6fb7'],['B-1 골조',.55,'#2d6fb7'],['B-2 터널',.4,'#2d6fb7'],['B-3 (하청)',null,'#888']];c.font='bold 18px sans-serif';
 rows.forEach((r,i)=>{const y=70+i*36;c.fillStyle='#222';c.fillText(r[0],14,y);c.strokeStyle='#999';c.strokeRect(140,y-16,240,20);if(r[1]!=null){c.fillStyle=r[2];c.fillRect(140,y-16,240*r[1]*(q.rush!=null?1.2:1),20)}else{c.fillStyle='#c8323a';c.fillText('???  출입 금지',150,y)}});
 c.fillStyle='#222';c.font='bold 22px sans-serif';c.fillText('준공 예정: 130일째',14,236);
 if(q.rush!=null){c.strokeStyle='#d02020';c.lineWidth=4;c.beginPath();c.moveTo(10,228);c.lineTo(232,228);c.stroke();c.fillStyle='#d02020';c.font='bold 30px sans-serif';c.fillText('→ 100일째 !!',244,240);c.font='bold 16px sans-serif';c.fillText('본사 지시 · 야간조 추가',300,268);c.fillText('일당 동결',400,80)}
 W.t.needsUpdate=true}
function wbLook(){const q=S.q;if(q.rush==null){say(null,[['📋','현장 공정표','준공 예정: 130일째. 노면 포장 · B-1 · B-2 진행 중. B-3 칸에는 「하청 · 출입 금지」만 적혀 있다.']]);return}
 if(has('sched')){say(null,[['📋','현장 공정표','「준공 130일째」에 빨간 줄. 「→ 100일째 !!」 …닥터 제로의 D-day와 같은 날이다.']]);return}
 addItem('sched',1,true);sfx('item');B.tone('square',1800,1800,.05,.05);say(null,[['📋','현장 공정표','「준공 130일째」에 빨간 줄이 그어지고, 그 옆에 「→ 100일째 !!」'],['🙂','나','(찰칵— 몰래 사진으로 남겼다. 100일째… 전광판 D-day랑 같은 날이잖아?)']]);setTimeout(()=>getPop('📸','단서 · 공정표 사진','윤 순경에게 보여 주자'),300);saveS()}
function rushBrief(){const q=S.q;if(q.rush!=null)return;q.rush=dayIdx();saveS();wbDraw();SHK=.08;B.tone('square',600,600,.15,.05);
 const L=[['💼','봉 대리','자, 전원 주목. 본사 지시예요. 준공을 130일째에서 100일째로 앞당깁니다.'],['🦺','곽 반장','한 달을 당긴다고? 사람도 장비도 그대로인데?'],['💼','봉 대리','오늘부터 야간 작업조 추가, 야간 경비도 늘립니다. 일당은… 동결이에요.'],['🧑‍🔧','막내 태식','(작게) 에이, 그런 게 어딨어요…'],['💼','봉 대리','그리고 이거. 비밀유지 서약서예요. 현장에서 본 건 가족한테도 말하면 안 돼요. 서명 안 하면 내일부터 안 나와도 되고요.']];
 if(hzS().drainSeen)L.push(['🙂','나','(배수로에서 들은 장 실장의 말… 「공사 기간을 앞당기라」, 「인부들 입단속이나 해」. 이거였구나)']);
 L.push(['🙂','나','(서약서 맨 아래… 「발주처: 제로냉동설비 · 담당 장○○」)',[['✍️ 서명한다',()=>{addItem('pledge',1,true);sfx('item');saveS();setTimeout(()=>getPop('📄','단서 · 비밀유지 서약서','발주처 제로냉동설비 · 담당 장○○'),200);setTimeout(()=>B.tip('📋 현장사무소 옆 화이트보드 공정표가 바뀌었어요 — 사진으로 남겨 두자',3200),2400)}]]]);
 say(NP.ck3,L)}
const CW_L={cw1:['B-3는 제로냉동설비 구역이에요. 볼일 없으면 돌아가요.','여기서 기웃거리면 봉 대리님한테 보고해요.','…추워 보여요? 우린 원래 이렇게 입고 일해요.'],cw2:['(서류를 넘기며) 오늘 반입분… 확인 완료.','B-3 안은 영하예요. 인부분들은 들어올 일 없어요.','점심 먹고 올 테니 아무것도 만지지 마요.'],
 cb1:['(쿵쿵 망치질) 이 앵커만 박고 쉬자…','준공을 한 달이나 당긴다니, 사람 잡겠어.','B-3 하청 놈들은 우리랑 밥도 같이 안 먹어.'],cb2:['철근 간격 맞추는 중이야. 말 시키지 마, 틀린다.','밤에 B-3 쪽에서 쿵쿵 소리 나는 거 들었어? 기계 소리 치곤 이상해.','곽 반장 말 잘 들어. 여기서 제일 오래된 사람이야.'],cb3:['자재 정리 끝나면 B-2로 넘어가.','시멘트 포대 하나에 40킬로야. 허리 조심해.','점심시간엔 다들 여기 바닥에 앉아서 도시락 먹어.']};
function talkCW(n){if(!n)return;const L=CW_L[n.id]||['…'],h=hourNow();let line=L[(n.tk=(n.tk||0)+1)%L.length];if(h===12&&n.id[1]==='b')line='(도시락을 먹으며) 밥 먹을 땐 일 얘기 안 해~';say(n,[[n.name.split(' ')[0],n.name.replace(/^\S+\s/,''),line]])}
function csLatch(){const q=S.q;if(q.latch)return;const king=hzS().king,ok=()=>{q.latch=1;saveS();sfx('door');B.tone('square',220,140,.2,.05);if(CS.latchM)CS.latchM.rotation.x=1.2;
  say(null,[['🙂','나','(철컥— 녹슨 걸쇠를 위로 젖혀 두었다. 이 관이 할렘 배수로 철창으로 이어진다)'],['🙂','나',king?'이제 밤 8시 이후엔 할렘 배수로 철창으로 B-3 앞까지 바로 들어올 수 있어.':'바깥쪽은 크로우 패거리 구역이야… 그래도 길은 열어 뒀다.']]);setTimeout(()=>getPop('🐀','할렘 뒷길 개방','밤 8시 이후 · 할렘 배수로 철창 → B-3 앞'),300)};
 if(CSN.on){ok();return}if(hourNow()===12){ok();return}
 csSus(20,'B-3 배수관을 만지작거렸다');say(NP.cw1&&NP.cw1.here?NP.cw1:null,[['🥶','하청 직원 (제로냉동)','거기서 뭐 해요? B-3 쪽은 우리 구역이에요. 저리 가요.'],['🙂','나','(하청 직원들이 지켜보고 있어. 다들 밥 먹으러 가는 점심시간(12시)을 노리자)']])}
function siteOpen(){const h=hourNow();return h>=7&&h<20}
function siteEnter(){const q_=S.q;if(q_.ban&&dayIdx()<q_.ban){say(null,[['👷','공사장 정문 경비','출입증 정지 상태야. 봉 대리가 오늘은 들이지 말래.']]);return}if(q_.susD!==dayIdx()){q_.sus=Math.max(0,(q_.sus||0)-10*(q_.susD!=null?Math.max(1,dayIdx()-q_.susD):0));q_.susD=dayIdx()}if(!siteOpen()&&(q_.rush||q_.b3pass)&&!siteEnter.ok){const go=()=>{siteEnter.ok=1;try{siteEnter()}finally{siteEnter.ok=0}};if(q_.b3pass&&!q_.st3clear){say(null,[['👷','공사장 정문 경비',q_.rush?'철야조지? 출입증이랑… B-3 임시 카드도 있네. 곽 반장 부탁이구만. 들어가.':'B-3 임시 카드 확인했다. 밤이라 추우니까 단단히 입고 들어가.',[['🦺 들어간다',go],['그만둔다',null]]]]);return}if(!q_.b3pass&&(q_.csW||0)>=3&&q_.st3&&csNightHr()&&!q_.st3clear){say(null,[['👷','공사장 정문 경비','철야조지? 출입증 찍고 들어가. 밤새 고생이다.',[['🦺 철야 근무하러 들어간다',go],['🌙 B-3 잠입 — 교대 틈을 노린다',()=>csNightGate()],['그만둔다',null]]]]);return}go();return}
 if(!siteOpen()&&!q_.rush){if(csNightHr()){csNightGate();return}say(null,[['👷','공사장 정문 경비','야간엔 인부 출입 금지야. 아침 7시에 와.']]);return}
 const q=S.q;fadeDo('🏗️ 출입증을 찍고 공사장 안으로…','',()=>{siteSpawn('g');saveS();if(!q.st3){q.st3=1;S.stage=Math.max(S.stage||0,3);saveS();setTimeout(()=>getPop('🏗️','3스테이지 · 지하차도 공사장','낮엔 임시 인부로 일하며 정보를 모으고 — 밤엔 B-3 「차가운 심장」으로!'),400);setTimeout(()=>B.tip('🦺 현장사무소 옆 화이트보드 앞 곽 반장에게 인사부터!',3200),2600)}else if((q.csW||0)>=1&&q.rush==null&&hourNow()<17)setTimeout(()=>rushBrief(),1300);else if(false){q.latchHint=1;saveS();setTimeout(()=>say(NP.ck2,[['🧑‍🔧','막내 태식','(다가와 속삭인다) 형, B-3 옆 배수관 철창 걸쇠요… 그거 밖이랑 이어진대요. 하청 아저씨들 점심 먹으러 가는 12시엔 거기 아무도 없어요.']]),1300)}},900)}
function siteExit(){const nt=CSN.on;if(nt)csnStop();if(CS.door){for(const[pv,sd]of CS.door)pv.rotation.y=-sd*1.25;setTimeout(()=>{for(const[pv]of CS.door)pv.rotation.y=0},1600)}B.tone('square',140,90,.35,.04);nz(.4,500,200,2,.03);fadeDo(nt?'🌙 펜스 틈으로 몰래 빠져나왔어요':'🚪 철컥— 출입문을 밀고 공사장 밖으로','',()=>{pl.x=X(-31);pl.y=0;pl.z=-27.4;pl.vy=0;pl.ry=0;B.P.yaw=Math.PI;CS.in=false;saveS()},700)}
function siteB3(){if((S.q.csW||0)>=3&&!S.q.b3pass&&!S.q.st3clear){S.q.b3pass=1;if(!has('b3key'))addItem('b3key',1,true);if(!has('parka'))addItem('parka',1,true);saveS();B.tip('💳 곽 반장이 맡긴 B-3 임시 출입 카드로 문을 열 수 있어요',2600)}if(CSN.on||S.q.b3pass){csB3Night();return}const h=hourNow();if(h>=7&&h<20&&S.q.b3d!==dayIdx()){S.q.b3d=dayIdx();csSus(15,'B-3 철문 앞을 기웃거렸다')}if(has('b3key')){B.tip(S.q.rush&&csNightHr()?'💳 철야 근무 중엔 하청 직원들이 드나들어서 못 써요 — 새벽 교대 틈에 정문으로 몰래 들어와야 해요':'💳 카드키 리더기… 낮엔 하청 직원들이 드나들어서 못 써요. 밤 잠입 때!',2600);return}say(null,[['🔒','B-3 철문','차가운 냉기가 문틈으로 새어 나온다. 카드키 리더기에 빨간 불. 「제로냉동설비 외 출입 금지」'],['🙂','나','(카드키가 있어야 해… 현장사무소 어딘가에 있을까?)']])}
const CK_L={ck1:['B-3? 거긴 우리 인부들도 못 들어가. 하청 놈들 구역이야.','요즘 밤마다 뭘 그렇게 들여놓는지… 우리 일당은 그대로인데 말이야.','안전모 똑바로 써. 다치면 나만 혼나.'],
 ck2:['형, 경비 아저씨들 새벽 2시에 교대하는데 20분 동안 아무도 없대요. 소문이에요, 소문~','봉 대리님 서랍은 절대 건드리지 마요. 장 실장님 끄나풀이거든요.','B-3 앞에 가면 숨이 하얗게 나와요. 한여름에도요! 이상하죠?'],
 ck3:['현장사무소 서류에는 손대지 마세요.','(안경을 올리며) …윤 순경 추천이라. 별일이네요.','점심시간엔 자리 비워요. 그렇다고 사무실 기웃거리진 말고요.'],
 ck4:['인부는 일만 하면 됩니다. 아래층엔 신경 끄시고.','(위아래로 훑어본다) …처음 보는 얼굴이군. 이름이 뭐라고?']};
function talkCK(n){if(!n)return;const G=[n.name.split(' ')[0],n.name.replace(/^\S+\s/,'')],q=S.q;
 if(n.id==='ck1'&&!q.ck1){q.ck1=1;saveS();say(n,[[...G,'(위아래로 훑어본다) 신입? 윤 순경이 보냈다는 녀석이 너냐.'],[...G,'여기선 말 적게 하고 손 많이 놀리면 된다. 근무는 오전 9시부터 오후 6시까지.'],[...G,'자재 나르기, 용접, 안전 점검… 아무 날이나 와서 세 번만 제대로 해 봐. 그럼 믿어 주지.'],['🙂','나','(B-3에 대해 알아내려면 우선 믿음부터 얻자)']]);return}
 if(false){say(n,[[...G,'형, B-3 옆 배수관 걸쇠요! 점심시간(12시)엔 하청 아저씨들 다 밥 먹으러 가요.']]);return}
 if(n.id==='ck2'&&!q.ck2){q.ck2=1;saveS();say(n,[[...G,'오! 신입이죠? 나 태식! 여기 막내예요. 이제 막내 탈출이다!'],[...G,'모르는 거 있으면 다 물어봐요. 소문이라면 내가 제일 빨라요.']]);return}
 const L=CK_L[n.id]||['…'],line=L[(n.tk=(n.tk||0)+1)%L.length];
 if(n.id==='ck1'){const w=q.csW||0;if(w>=3&&!has('parka')){addItem('parka',1,true);saveS();say(n,[[...G,'밤에 여기 엄청 춥다. 이거 입고 다녀. 내 헌 파카다.'],['🙂','나','🧥 현장 방한 파카를 받았다! (밤 공사장에서 체온이 천천히 떨어져요)']]);return}say(n,[[...G,w>=3?'요즘 일 잘한다. 계속 나와도 돼, 일당은 챙겨 줄게.':`근무 ${w}/3회. ${line}`,[[q.rush?'🦺 근무 시작 (주야 철야 — 아무 때나)':'🦺 오늘 근무 시작 (09~18시)',()=>csWorkStart(n)],['그냥 인사만',null]]]]);return}
 say(n,[[...G,line]])}
// 🦺 v403: 낮 근무 — 1회 자재 운반 · 2회 용접 박자 · 3회 안전 점검 (아무 날이나 3번) → 단서
const CS_JOB=['haul','weld','check'];
const CS_JOBN={haul:'🧱 B-1 자재 운반',weld:'🔥 B-2 용접',check:'🔦 B-2 안전 점검'};
function csSus(v,why){const q=S.q;if(v>0&&q.rush!=null&&100-dayIdx()<=30)v=Math.round(v*1.5);q.sus=Math.max(0,Math.min(100,(q.sus||0)+v));if(v>0)B.tip(`😒 봉 대리의 의심 +${v}${why?' — '+why:''} (${q.sus}%)`,2200);if(q.sus>=100){q.sus=40;q.ban=dayIdx()+1;saveS();setTimeout(()=>say(NP.ck3,[['💼','봉 대리','당신, 수상해요. 출입증 하루 정지예요. 내일 모레 다시 와요.']]),400);setTimeout(()=>siteExit(),2600)}saveS()}
function csWorkStart(n){const q=S.q,h=hourNow(),d=dayIdx(),G=['🦺','곽 반장'];
 if(q.csDay===d&&!q.rush){say(n,[[...G,'오늘 근무는 끝났잖아. 내일 와.']]);return}if(q.rush&&S.sl>=90){say(n,[[...G,'눈이 반쯤 감겼잖아. 철야도 좋지만 한숨 자고 와. 사고 난다.']]);return}
 if(!q.rush&&(h<9||h>=17)){say(n,[[...G,h<9?'근무는 9시부터다. 커피라도 한 잔 하고 와.':'벌써 해 지겠다. 오늘은 늦었어, 내일 9시에 와.']]);return}
 if(S.wt<15||S.fd<15){say(n,[[...G,'얼굴이 허옇다. 밥이랑 물부터 챙기고 와. 쓰러지면 나만 곤란해.']]);return}
 const w=q.csW||0,k=w<3?CS_JOB[w]:CS_JOB[(Math.random()*3)|0];
 const intro={haul:'오늘은 B-1 자재 정리다. 시멘트, 철근, 배관이 섞여 버렸어. 같은 자재끼리 짝 맞춰 정리해.',weld:'B-2 터널 골조 용접이다. 불꽃이 원에 딱 맞을 때 눌러. 박자 놓치면 용접 다시 해야 돼.',check:'B-2 안전 점검이다. 원본 도면이랑 현장 도면이 다른 곳 네 군데, 빠짐없이 찾아.'}[k];
 say(n,[[...G,intro,[['💪 시작!',()=>csJob(k,(sc,pass)=>csWorkEnd(k,sc,pass))],['잠깐만요',null]]]])}
function csWorkEnd(k,sc,pass){S.q.csFail=pass?0:1;const q=S.q,w=q.csW||0,first=w<3&&k===CS_JOB[w];q.csDay=dayIdx();const pay=pass?8000:4000;S.money+=pay;S.sk.work=(S.sk.work||0)+(pass?6:2);q.sus=Math.max(0,(q.sus||0)-5);
 {const h_=hourNow();passTime(q.rush&&(h_>=17||h_<9)?180:Math.max(0,(18-h_)*60))}drawHud();const G=['🦺','곽 반장'];
 if(!pass){saveS();say(NP.ck1,[[...G,q.rush?'…이걸 일이라고 했냐. 반만 쳐 준다. 철야니까 숨 돌리고 다시 해 봐.':'…이걸 일이라고 했냐. 반만 쳐 준다. 내일 다시 해.'],['🙂','나',`(일당 ${pay.toLocaleString()}원 · 근무 횟수는 그대로)`]]);return}
 if(first)q.csW=w+1;saveS();
 if(!first){say(NP.ck1,[[...G,'수고했다. 일당 받아 가.'],['🙂','나',`(일당 ${pay.toLocaleString()}원)`]]);return}
 if(q.csW===1){addItem('shift',1,true);say(NP.ck1,[[...G,'제법인데? 오늘 일당이다.'],['🧑‍🔧','막내 태식','(퇴근길에 속삭인다) 형, 경비실 벽에 붙은 거 봤어요? 야간 교대표요. 새벽 2시부터 20분은 아무도 없어요!'],['🙂','나',`(🗒️ 경비 교대표를 몰래 베껴 적었다 · 일당 ${pay.toLocaleString()}원)`]]);setTimeout(()=>getPop('🗒️','단서 · 경비 교대표','새벽 2시~2시 20분 — 경비 교대 공백'),300)}
 else if(q.csW===2){addItem('blueprint',1,true);say(NP.ck1,[[...G,'용접 깔끔하네. 손이 좋아.'],['🦺','곽 반장','(도면을 접으며) 이 냉각 배관은 B-3 하청 거라 우리랑 상관없는데… 하여튼 밸브가 네 개나 돼.'],['🙂','나',`(곽 반장이 두고 간 도면을 사진처럼 외웠다 — 🗺️ 냉각 배관 설계도 · 일당 ${pay.toLocaleString()}원)`]]);setTimeout(()=>getPop('🗺️','단서 · 냉각 배관 설계도','B-3 「심장」 냉각 밸브 4개 위치'),300)}
 else{if(!has('parka'))addItem('parka',1,true);q.b3pass=1;if(!has('b3key'))addItem('b3key',1,true);saveS();
  say(NP.ck1,[[...G,'꼼꼼하네. 이제 믿을 만하다.'],
   ['📻','무전기 (장 실장)','치직— 곽 반장! B-3 냉동 기사 하나가 저체온으로 쓰러졌어. 준공 당긴다고 하청 놈들 사흘째 못 잤거든.'],
   ['📻','무전기 (장 실장)','밸브 압력이 올라가는데 손이 없다. 입 무거운 인부 하나 내려보내. …아무것도 보지 말고, 시킨 것만 하고 올라오라고 해.'],
   [...G,'(무전기를 내려놓고 한숨) …들었지? 하청 놈들 일을 왜 우리가… 쯧.'],
   [...G,'(빨간 줄 그어진 카드를 내민다) B-3 임시 출입 카드다. 내 이름으로 올렸으니 사고 치지 마라.'],
   [...G,'그리고 이것도 가져가. 내 헌 파카다. 거긴 한여름에도 영하야.'],
   ['🧑‍🔧','막내 태식','(옆에서 속삭인다) 형… 거기 내려간 하청 아저씨들, 올라와선 아무 말도 안 해요. 조심해요.'],
   ['🙂','나','(B-3 「차가운 심장」으로 가는 길이 열렸다. 정면으로 들어간다 — 단단히 준비하고 가자)'],
   ['🙂','나',`(일당 ${pay.toLocaleString()}원 · 낮 근무 3/3 완료!)`]]);
  setTimeout(()=>getPop('💳','B-3 임시 출입 카드','B-2 터널 끝 B-3 철문 — 이제 언제든 들어갈 수 있어요 · 🧥 방한 파카'),300)}}
// 🎮 근무 미니게임 (화면 위 오버레이)
function csJob(k,done){const el=document.createElement('div');el.className='p4mini p4ui csj';document.body.appendChild(el);let over=0,sc=0,raf=0;const T0=performance.now();
 const fin=(pass,extra)=>{if(over)return;over=1;cancelAnimationFrame(raf);FPV=0;const R_=`<div class="cjr ${pass?'ok':'ng'}">${pass?'✅ 작업 완료!':'❌ 작업 실패…'}<small>점수 ${Math.round(sc*10)/10}${extra||''}</small></div>`;try{const cb=el.querySelector('.cjb');if(cb)cb.innerHTML=R_;else{el.classList.remove('cjfp');el.innerHTML=`<div class="cjh"><b>🔥 B-2 용접</b></div><div class="cjb">${R_}</div>`}}catch(_){}setTimeout(()=>{try{el.remove()}catch(_){}},2600);B.tone(pass?'triangle':'sawtooth',pass?660:220,pass?990:140,.4,.06);setTimeout(()=>{el.remove();done(sc,pass)},1500)};
 const head=(t,sub)=>`<div class="cjh"><b>${t}</b><span class="cjs">${sub}</span></div><div class="cjb"></div>`;
 if(k==='haul'){/* 🧱 자재 짝 맞추기 — 6장(3종 × 2) · 처음에 보여 주고 섞은 뒤 뒤집어 짝 찾기 */
  if(!$('cjMemCss')){const st=document.createElement('style');st.id='cjMemCss';st.textContent=`.cjmem{position:relative;width:min(92vw,600px);touch-action:none}.cjmem .mc{position:absolute;left:0;top:0;transition:transform .38s cubic-bezier(.3,.8,.3,1);cursor:pointer}
.cjmem .mci{position:relative;width:100%;height:100%}.cjmem .mc.fx .mci{animation:cjfl .3s ease}@keyframes cjfl{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.05)}}.cjmem .mc.op .mb,.cjmem .mc:not(.op) .mf{visibility:hidden}
.cjmem .mf,.cjmem .mb{position:absolute;inset:0;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 4px 0 #0008}
.cjmem .mb{background:repeating-linear-gradient(45deg,#f2c230 0 12px,#1a1a1e 12px 24px);border:4px solid #3a3e46}.cjmem .mb::after{content:'🦺';font-size:30px;background:#1a1a1ee0;border-radius:50%;padding:6px}
.cjmem .mf{background:#161a28;border:4px solid var(--c);color:#fff;font:800 17px sans-serif}.cjmem .mf em{font-style:normal;font-size:46px;line-height:1.1}
.cjmem .mc.ok .mf{border-color:#5ae38a;box-shadow:0 0 18px #5ae38a88}.cjmem .mc.ng .mf{border-color:#ff5a5a}.cjmem .mc.ok{cursor:default}`;document.head.appendChild(st)}
  const TY=[['🧱','시멘트','#c8b898'],['🔩','철근','#8a96a4'],['🔧','배관','#4a8ac8']],LIM=40;let deck=[0,0,1,1,2,2],slot=[0,1,2,3,4,5],open=[],pairs=0,miss=0,busy=1,t0=0;
  el.innerHTML=head('🧱 B-1 자재 짝 맞추기','같은 자재 카드 두 장을 찾아요 · 제한 '+LIM+'초');const b=el.querySelector('.cjb');b.innerHTML=`<div class="cjmem"></div><div class="cjbar"><s></s></div><div class="cjhint" style="font:700 15px sans-serif;opacity:.85">자재 위치를 잘 봐 두세요!</div>`;
  const W_=b.querySelector('.cjmem'),hint=b.querySelector('.cjhint'),land=innerWidth>innerHeight,C_=land?3:2,R_=land?2:3,gap=12;
  const cw=Math.min((Math.min(innerWidth*.92,600)-gap*(C_-1))/C_,land?(innerHeight*.5-gap)/R_*0.78:999),ch=cw*1.28;W_.style.width=(cw*C_+gap*(C_-1))+'px';W_.style.height=(ch*R_+gap*(R_-1))+'px';
  const pos=s_=>[(s_%C_)*(cw+gap),((s_/C_)|0)*(ch+gap)];const cards=deck.map((ty,i)=>{const d=document.createElement('div');d.className='mc op';d.style.width=cw+'px';d.style.height=ch+'px';d.style.setProperty('--c',TY[ty][2]);d.innerHTML=`<div class="mci"><div class="mb"></div><div class="mf"><em>${TY[ty][0]}</em>${TY[ty][1]}</div></div>`;W_.appendChild(d);return{d,ty,s:i,done:0}});
  const flip=(c,o)=>{c.d.classList.remove('fx');void c.d.offsetWidth;c.d.classList.add('fx');setTimeout(()=>c.d.classList.toggle('op',o),150)};const place=()=>cards.forEach(c=>{const[x,y]=pos(c.s);c.d.style.transform=`translate(${x}px,${y}px)`});place();
  const upd=()=>{el.querySelector('.cjs').textContent=`짝 ${pairs}/3 · 실수 ${miss}`};
  const swap=n=>{if(over)return;if(n<=0){busy=0;t0=performance.now();hint.textContent='카드를 두 장씩 뒤집어 같은 자재를 찾아요!';upd();loop();return}const a=(Math.random()*6)|0;let c=(Math.random()*6)|0;if(c===a)c=(a+1+((Math.random()*5)|0))%6;const A=cards.find(q=>q.s===a),Bc=cards.find(q=>q.s===c);[A.s,Bc.s]=[Bc.s,A.s];place();B.tone('triangle',300+n*40,420+n*40,.06,.03);setTimeout(()=>swap(n-1),380)};
  setTimeout(()=>{if(over)return;cards.forEach(c=>flip(c,false));hint.textContent='🔀 섞는 중…';setTimeout(()=>swap(7),500)},2600);
  cards.forEach(c=>c.d.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(busy||over||c.done||open.includes(c))return;flip(c,true);B.tone('square',700,900,.04,.03);open.push(c);
   if(open.length<2)return;const[p,q]=open;busy=1;if(p.ty===q.ty){setTimeout(()=>{p.done=q.done=1;p.d.classList.add('ok');q.d.classList.add('ok');pairs++;sc=pairs;B.tone('triangle',660+pairs*120,990+pairs*120,.14,.05);open=[];busy=0;upd();if(pairs>=3)fin(true)},260)}
   else{miss++;setTimeout(()=>{p.d.classList.add('ng');q.d.classList.add('ng');B.tone('sawtooth',180,110,.12,.04)},250);setTimeout(()=>{p.d.classList.remove('ng');q.d.classList.remove('ng');flip(p,false);flip(q,false);setTimeout(()=>{open=[];busy=0;upd()},320)},900)}}));
  const loop=()=>{if(over)return;const r=LIM-(performance.now()-t0)/1000;b.querySelector('.cjbar s').style.width=Math.max(0,r/LIM*100)+'%';if(r<=0){fin(false);return}raf=requestAnimationFrame(loop)}}
 else if(k==='weld'){el.classList.add('cjfp');let spawned=0;const TG=[],sv={x:pl.x,y:pl.y,z:pl.z,ry:pl.ry,yaw:B.P.yaw,pitch:B.P.pitch,room:CS.in};
  pl.x=X(98);pl.y=CS.Y+.05;pl.z=-95.9;pl.ry=Math.PI;B.P.yaw=0;B.P.pitch=.12;FPV=1;const by=0,bp=.12;let ty=by,tp=bp;
  el.innerHTML=`<div class="fpw"><div class="fplens"></div><div class="fptg"></div><div class="fpbead"></div><div class="fpflash"></div><div class="fpmask"><i></i><i></i><i></i><i></i></div>
   <svg class="fptorch" viewBox="0 0 300 300"><defs><linearGradient id="fpcu" x1="0" x2="1"><stop offset="0" stop-color="#8a4a1a"/><stop offset=".5" stop-color="#e8a060"/><stop offset="1" stop-color="#7a3a12"/></linearGradient><linearGradient id="fpgl" x1="0" x2="1"><stop offset="0" stop-color="#7a4a22"/><stop offset=".5" stop-color="#c8864a"/><stop offset="1" stop-color="#6a3a18"/></linearGradient></defs>
    <path d="M300 300 Q250 250 230 210" stroke="#111" stroke-width="26" fill="none"/>
    <path d="M150 150 Q170 175 205 190 L235 215 L218 238 L180 210 Q140 190 128 166Z" fill="#1a1a1e" stroke="#000" stroke-width="3"/>
    <path d="M128 166 L84 108" stroke="#4a4e56" stroke-width="16" stroke-linecap="round"/><path d="M128 166 L84 108" stroke="#7a7e86" stroke-width="5" stroke-linecap="round"/>
    <path d="M90 116 L60 76 L72 66 L102 106Z" fill="url(#fpcu)" stroke="#5a2a0a" stroke-width="2"/><ellipse cx="66" cy="71" rx="9" ry="6" transform="rotate(-37 66 71)" fill="#2a1a0a"/><path d="M64 70 L56 60" stroke="#c8c8d0" stroke-width="2.5"/>
    <circle class="fptip" cx="55" cy="58" r="9" fill="#e8f6ff" opacity="0"/>
    <path d="M168 196 Q190 176 214 190 Q236 204 240 232 Q244 262 214 276 L176 280 Q150 262 152 232Z" fill="url(#fpgl)" stroke="#4a2a10" stroke-width="3"/><path d="M168 196 Q160 180 176 172 Q196 168 206 184" fill="url(#fpgl)" stroke="#4a2a10" stroke-width="3"/><path d="M176 230 Q200 222 224 236 M172 250 Q198 244 222 256" stroke="#5a3418" stroke-width="2" fill="none"/>
    <rect x="186" y="200" width="16" height="10" rx="3" fill="#c8323a" transform="rotate(30 194 205)"/></svg>
   <div class="fphud"><b>🔥 B-2 용접 · 안면 보호대 착용</b><span class="cjs">준비…</span></div><div class="fphint">이음매가 나타나면 바깥 고리가 가운데 원에 겹칠 때 터치해 용접!</div></div>`;
  const W_=el.querySelector('.fpw'),tg=el.querySelector('.fptg'),bead=el.querySelector('.fpbead'),fl=el.querySelector('.fpflash'),torch=el.querySelector('.fptorch'),tip=el.querySelector('.fptip');
  const aim=(x,y)=>{const r=torch.getBoundingClientRect(),gx=r.left+r.width*.62,gy=r.top+r.height*.66;const a=Math.atan2(y-gy,x-gx)*180/Math.PI+135;torch.style.transform=`rotate(${clamp(a,-38,28)}deg)`;ty=by+(.5-x/innerWidth)*.22;tp=bp+(.45-y/innerHeight)*.14};
  const sparks=(x,y,n,big)=>{for(let k=0;k<n;k++){const d=document.createElement('i');d.className='fpsp';d.style.left=x+'px';d.style.top=y+'px';W_.appendChild(d);const a=Math.random()*Math.PI*2,v=60+Math.random()*(big?220:120),dx=Math.cos(a)*v,dy=Math.sin(a)*v-40;try{d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy+160}px)) scale(.3)`,opacity:0}],{duration:420+Math.random()*380,easing:'cubic-bezier(.2,.6,.6,1)'}).onfinish=()=>d.remove()}catch(_){d.remove()}}};
  const flash=(x,y,s_)=>{fl.style.setProperty('--x',x+'px');fl.style.setProperty('--y',y+'px');try{fl.animate([{opacity:s_},{opacity:0}],{duration:260})}catch(_){};tip.setAttribute('opacity','1');setTimeout(()=>tip.setAttribute('opacity','0'),160);SHK=Math.max(SHK,.04)};
  const judge=(x,y,t,c)=>{const j=document.createElement('b');j.className='fpj';j.textContent=t;j.style.color=c;j.style.left=x+'px';j.style.top=y+'px';W_.appendChild(j);try{j.animate([{transform:'translate(-50%,-50%) scale(1.5)',opacity:1},{transform:'translate(-50%,-160%) scale(1)',opacity:0}],{duration:700}).onfinish=()=>j.remove()}catch(_){j.remove()}};
  const DUR=60000,ST=performance.now()+2400;let tot=0,cmb=0,maxC=0,bi=0,beatT=ST,endT=0;const ivl=e=>60000/(90+34*Math.min(1,Math.max(0,e)/DUR));
  const upd=()=>{const e=Math.max(0,performance.now()-ST),left=Math.max(0,Math.ceil((DUR-e)/1000)),acc=tot?Math.round(sc/tot*100):100;el.querySelector('.cjs').textContent=`${Math.round(sc*10)/10}점 · 콤보 ${cmb} · 정확도 ${acc}% (60%↑) · ⏱ ${left}초`};
  const resolve=(o,v,t,c)=>{if(o.done)return;o.done=1;o.el.remove();const ix=TG.indexOf(o);if(ix>=0)TG.splice(ix,1);sc+=v;tot++;if(v>0){cmb++;maxC=Math.max(maxC,cmb);if(cmb%10===0){judge(innerWidth/2,innerHeight*.28,cmb+' COMBO!','#ffd23a');B.tone('triangle',880,1320,.12,.05)}}else cmb=0;upd();judge(o.x,o.y-30,t,c)};
  const finish=()=>{if(endT)return;endT=1;FPV=0;Object.assign(pl,{x:sv.x,y:sv.y,z:sv.z,ry:sv.ry});B.P.yaw=sv.yaw;B.P.pitch=sv.pitch;fin(tot>0&&sc/tot>=.6,` · 정확도 ${tot?Math.round(sc/tot*100):0}% · 최대 콤보 ${maxC}`)};
  const spawn=(hitAt,lead)=>{const lw=innerWidth,lh=innerHeight;let x,y,tries=0;do{x=lw*(.1+Math.random()*.8);y=lh*(.17+Math.random()*.55);tries++}while(tries<16&&TG.some(o=>Math.hypot(o.x-x,o.y-y)<130));
   const e=document.createElement('div');e.className='fpt';e.style.left=x+'px';e.style.top=y+'px';e.style.setProperty('--r',(Math.random()*180|0)+'deg');e.innerHTML='<s></s><u></u><i></i>';tg.appendChild(e);TG.push({x,y,el:e,ring:e.querySelector('i'),t0:hitAt-lead,T:lead});spawned++};
  const beat=(bt)=>{const e=bt-ST,f=e/DUR,iv=ivl(e),k=bi++;B.tone('sine',k%4===0?150:120,45,.12,k%4===0?.1:.07);setTimeout(()=>{if(!over)nz(.04,9000,7000,.8,.025)},iv/2);
   try{W_.querySelector('.fphud').animate([{transform:'translateX(-50%) scale(1.06)'},{transform:'translateX(-50%) scale(1)'}],{duration:160})}catch(_){}
   if(f<0||f>=1)return;const lead=iv*(f<.35?2.2:f<.7?1.9:1.6),maxA=1+Math.floor(f*2.6);let n=f<.3?(k%2===0?1:0):f<.6?1:f<.85?1+(k%4===3?1:0):1+(k%2);
   for(let j=0;j<n&&TG.length<maxA;j++){const off=j===0?0:(f>.6&&j===1&&k%2?iv/2:0);spawn(bt+lead+off,lead+off)}};
  [3,2,1].forEach((c,j)=>setTimeout(()=>{if(!over){judge(innerWidth/2,innerHeight*.42,String(c),'#ffffff');B.tone('square',660,660,.06,.04)}},j*700));setTimeout(()=>{if(!over)judge(innerWidth/2,innerHeight*.42,'용접 시작!','#ffd23a')},2100);
  const tap=(x,y)=>{if(over)return;aim(x,y);let best=null,bd=64;for(const o of TG){const d=Math.hypot(o.x-x,o.y-y);if(d<bd){bd=d;best=o}}
   if(!best){flash(x,y,.35);sparks(x,y,6,0);B.tone('sawtooth',2400,1800,.05,.02);return}
   const q=(performance.now()-best.t0)/best.T,s_=2.4-1.4*Math.min(1.3,Math.max(0,q)),d=Math.abs(s_-1);flash(best.x,best.y,1);nz(.25,5000,2500,1.2,.07);
   if(q>=0&&d<=.14){sparks(best.x,best.y,26,1);B.tone('square',1300,900,.1,.06);const m=document.createElement('i');m.className='fpmk';m.style.left=best.x+'px';m.style.top=best.y+'px';m.style.setProperty('--r',best.el.style.getPropertyValue('--r'));bead.appendChild(m);resolve(best,1,'PERFECT','#ffe85a')}
   else if(q>=0&&d<=.34){sparks(best.x,best.y,14,0);B.tone('square',1000,760,.08,.05);const m=document.createElement('i');m.className='fpmk g';m.style.left=best.x+'px';m.style.top=best.y+'px';m.style.setProperty('--r',best.el.style.getPropertyValue('--r'));bead.appendChild(m);resolve(best,.7,'GOOD','#9fe8ff')}
   else{sparks(best.x,best.y,5,0);B.tone('sawtooth',160,90,.15,.05);resolve(best,0,'너무 빨라!','#ff8a7a')}
   if(bead.childElementCount>60)bead.firstElementChild.remove()};
  W_.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();tap(e.clientX,e.clientY)});
  W_.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')aim(e.clientX,e.clientY)});
  const loop=()=>{if(over)return;try{const now=performance.now();let g=0;while(now>=beatT&&g++<4){beat(beatT);beatT+=ivl(beatT-ST)}
   for(const o of TG.slice()){const q=(now-o.t0)/o.T;o.ring.style.transform=`translate(-50%,-50%) scale(${q<0?2.4:Math.max(.6,2.4-1.4*q)})`;o.ring.style.opacity=q<0?.35:1;o.el.classList.toggle('hot',q>.86&&q<1.1);if(q>1.25){B.tone('sawtooth',140,90,.15,.05);resolve(o,0,'MISS','#ff6a5a')}}
   if(now>ST+DUR&&!TG.length){finish();return}if(now>ST+DUR+6000){finish();return}if(((now/250)|0)!==loop.s){loop.s=(now/250)|0;upd()}
   B.P.yaw+=(ty-B.P.yaw)*.06;B.P.pitch+=(tp-B.P.pitch)*.06}catch(err){console.error(err);finish();return}raf=requestAnimationFrame(loop)};
  aim(innerWidth*.5,innerHeight*.45);el.querySelector('.fphint').textContent='쿵— 박자에 맞춰 바깥 고리가 가운데 원에 겹칠 때 터치! 60초 동안 점점 빨라지고 많아져요';setTimeout(()=>{const h=el.querySelector('.fphint');if(h)h.style.opacity=0},4200);upd();loop()}
 else{/* 🔍 B-2 안전 점검 — 공사 도면 두 장에서 틀린 곳 4개 찾기 (세로: 위아래 · 가로: 좌우) */
  const LIM=50,NW=480,NH=320;let found=0,left=LIM,t0=performance.now(),lastW=0;el.innerHTML=head('🔍 B-2 안전 점검','원본 도면과 현장 도면에서 다른 곳 4개 찾기 · 오답 −3초');const b=el.querySelector('.cjb');
  const land=innerWidth>innerHeight;b.innerHTML=`<div class="cjsd" style="display:flex;flex-direction:${land?'row':'column'};gap:10px;align-items:center;justify-content:center;width:100%"><div style="position:relative;flex:1;max-width:${land?'48vw':'92vw'}"><canvas class="sdA"></canvas><small style="position:absolute;left:6px;top:4px;font:800 12px sans-serif;color:#cfe6ff">📄 원본 도면</small></div><div style="position:relative;flex:1;max-width:${land?'48vw':'92vw'}"><canvas class="sdB"></canvas><small style="position:absolute;left:6px;top:4px;font:800 12px sans-serif;color:#ffd23a">🦺 현장 도면</small></div></div><div class="cjbar"><s></s></div>`;
  const cvA=b.querySelector('.sdA'),cvB=b.querySelector('.sdB');for(const c of[cvA,cvB]){c.width=NW;c.height=NH;c.style.width='100%';c.style.height='auto';c.style.borderRadius='10px';c.style.boxShadow='0 4px 0 #0008';c.style.touchAction='none';c.style.maxHeight=land?'62vh':'34vh';c.style.objectFit='contain'}
  const rnd_=(()=>{let s_=(Date.now()%100000)+7;return()=>(s_=(s_*16807)%2147483647)/2147483647})();
  /* 도면 요소 — 각 항목은 그리기 함수 + 틀린 그림 변형 */
  const POOL=[
   {x:.2,y:.32,d:(c,v)=>{c.strokeStyle='#e8f4ff';c.lineWidth=2;c.strokeRect(60,70,110,85);if(!v){c.beginPath();c.arc(170,155,26,Math.PI,Math.PI*1.5);c.stroke()}},n:'문 열림 표시'},
   {x:.62,y:.2,d:(c,v)=>{c.fillStyle=v?'#ff5a5a':'#9fe8ff';c.beginPath();c.arc(298,64,9,0,7);c.fill();c.strokeStyle='#e8f4ff';c.lineWidth=2;c.beginPath();c.moveTo(250,64);c.lineTo(346,64);c.stroke()},n:'밸브 색'},
   {x:.82,y:.55,d:(c,v)=>{c.fillStyle='#e8f4ff';for(let i=0;i<(v?2:3);i++)c.fillRect(380+i*16,165,10,24)},n:'기둥 개수'},
   {x:.45,y:.72,d:(c,v)=>{c.strokeStyle='#e8f4ff';c.lineWidth=2;c.beginPath();c.moveTo(180,232);c.lineTo(260,232);if(!v)c.lineTo(260,262);c.stroke()},n:'배관 꺾임'},
   {x:.13,y:.78,d:(c,v)=>{c.fillStyle='#e8f4ff';c.font='bold 14px sans-serif';c.fillText(v?'B-3':'B-2',42,256)},n:'구역 표기'},
   {x:.56,y:.42,d:(c,v)=>{c.strokeStyle='#ffd23a';c.lineWidth=2;c.beginPath();c.moveTo(250,122);c.lineTo(290,150);c.stroke();if(v){c.beginPath();c.moveTo(262,148);c.lineTo(282,124);c.stroke()}},n:'보강재 X'},
   {x:.88,y:.18,d:(c,v)=>{c.strokeStyle='#e8f4ff';c.lineWidth=2;c.beginPath();c.arc(422,58,14,0,7);c.stroke();if(!v){c.beginPath();c.moveTo(422,44);c.lineTo(422,72);c.moveTo(408,58);c.lineTo(436,58);c.stroke()}},n:'환기구'},
   {x:.33,y:.12,d:(c,v)=>{c.fillStyle='#e8f4ff';c.font='12px sans-serif';c.fillText(v?'12,400':'12,000',140,42);c.strokeStyle='#9fc0e0';c.beginPath();c.moveTo(110,46);c.lineTo(220,46);c.stroke()},n:'치수'},
   {x:.72,y:.82,d:(c,v)=>{c.strokeStyle='#e8f4ff';c.lineWidth=2;c.strokeRect(318,240,70,40);if(v){c.beginPath();c.moveTo(318,240);c.lineTo(388,280);c.stroke()}},n:'점검구'},
   {x:.4,y:.3,d:(c,v)=>{if(!v){c.fillStyle='#ff9a3a';c.beginPath();c.moveTo(200,84);c.lineTo(212,104);c.lineTo(188,104);c.fill();c.fillStyle='#1a1a1e';c.fillRect(199,90,2,8)}},n:'경고 표지'}];
  const order=POOL.map((p,i)=>[rnd_(),i]).sort((a,b_)=>a[0]-b_[0]).map(q=>q[1]),D=new Set(order.slice(0,4)),hit=new Set();
  const draw=(c,isB)=>{const g=c.getContext('2d');g.fillStyle='#16407a';g.fillRect(0,0,NW,NH);g.strokeStyle='#ffffff18';g.lineWidth=1;for(let x=0;x<NW;x+=20){g.beginPath();g.moveTo(x,0);g.lineTo(x,NH);g.stroke()}for(let y=0;y<NH;y+=20){g.beginPath();g.moveTo(0,y);g.lineTo(NW,y);g.stroke()}
   g.strokeStyle='#e8f4ff';g.lineWidth=3;g.strokeRect(24,24,NW-48,NH-48);g.lineWidth=2;g.beginPath();g.moveTo(230,24);g.lineTo(230,200);g.moveTo(24,200);g.lineTo(456,200);g.stroke();g.fillStyle='#cfe6ff';g.font='bold 11px sans-serif';g.fillText('제로 지하차도 B-2 · 구조 도면 S-04',250,NH-32);
   POOL.forEach((p,i)=>p.d(g,isB&&D.has(i)));g.lineWidth=3;for(const i of hit){const p=POOL[i];g.strokeStyle='#5ae38a';g.beginPath();g.arc(p.x*NW,p.y*NH,26,0,7);g.stroke()}};
  const redraw=()=>{draw(cvA,0);draw(cvB,1)};redraw();
  const tap=(cv,e)=>{if(over)return;e.preventDefault();e.stopPropagation();const r=cv.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width,ny=(e.clientY-r.top)/r.height;let best=-1,bd=.085;for(const i of D){if(hit.has(i))continue;const p=POOL[i],d=Math.hypot((nx-p.x)*1.5,ny-p.y);if(d<bd){bd=d;best=i}}
   if(best>=0){hit.add(best);found++;sc=found;redraw();B.tone('triangle',880,1100+found*80,.12,.05);el.querySelector('.cjs').textContent=`${found} / 4 발견 · ${POOL[best].n}`;if(found>=4)setTimeout(()=>fin(true),350)}
   else{const n=performance.now();if(n-lastW<250)return;lastW=n;left-=3;B.tone('sawtooth',160,100,.12,.04);const g=cv.getContext('2d');g.strokeStyle='#ff5a5a';g.lineWidth=4;const x=nx*NW,y=ny*NH;g.beginPath();g.moveTo(x-10,y-10);g.lineTo(x+10,y+10);g.moveTo(x+10,y-10);g.lineTo(x-10,y+10);g.stroke();setTimeout(()=>{if(!over)redraw()},450)}};
  cvA.addEventListener('pointerdown',e=>tap(cvA,e));cvB.addEventListener('pointerdown',e=>tap(cvB,e));
  const loop=()=>{if(over)return;const r=left-(performance.now()-t0)/1000;b.querySelector('.cjbar s').style.width=Math.max(0,r/LIM*100)+'%';if(r<=0){fin(false);return}raf=requestAnimationFrame(loop)};loop()}}
// 🗄️ 봉 대리 서랍 — 점심시간(12~13시)에만 기회
function csDrawer(){const q=S.q;if(has('b3key')){B.tip(S.q.b3pass?'🗄️ B-3 출입 카드는 이미 곽 반장에게 받았어요 — 남의 서랍은 건드리지 말자':'🗄️ 서랍은 이미 뒤졌어요',1600);return}const bong=NP.ck3&&NP.ck3.here,jang=NP.ck4&&NP.ck4.here;
 if(bong||jang){csSus(50,'서랍을 뒤지다 들켰다');say(bong?NP.ck3:NP.ck4,[[bong?'💼':'🕴️',bong?'봉 대리':'장 실장','…지금 뭐 하는 거예요? 남의 서랍에 손을 대요?'],['🙂','나','(으… 봉 대리가 자리를 비울 때를 노려야 해. 태식이가 점심시간이라고 했지)']]);return}
 addItem('b3key',1,true);sfx('item');saveS();say(null,[['🗄️','봉 대리 서랍','서류 더미 아래… 빨간 줄이 그어진 카드키. 「B-3 · 제로냉동설비」'],['🙂','나','(💳 B-3 카드키를 슬쩍했다! 들키기 전에 원래대로 정리해 두자)']]);setTimeout(()=>getPop('💳','B-3 카드키','B-2 끝 B-3 철문을 열 수 있어요 (밤 잠입)'),300)}
// 🌙 v408: 4차-1 밤 잠입 — 체온 · 경비 손전등 · 순찰 드론 · B-2 레이저
const CSN={on:false,built:false,G:null,temp:100,A:0,hot:0,guards:[],drone:null,lasers:[],alarm:0,frostT:0,bo:0,dec:[0,0],how:'gate'};
function csNightOK(){const q=S.q;return q.st3&&(q.csW||0)>=3&&csNightHr()&&q.nfail!==csNk()}
function csNk(){const h=hourNow();return h<7?dayIdx()-1:dayIdx()}
function csNightHr(){const h=hourNow();return h>=20||h<7}
function csnBuild(){if(CSN.built)return;CSN.built=true;const Y=CS.Y,G=new THREE.Group();G.visible=false;PZ.add(G);CSN.G=G;
 const coneM=new THREE.MeshBasicMaterial({color:0xfff2a0,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide});
 const mkG=(route,i0,sd)=>{const g=mkPerson({skin:[0xe0b090,0xc58b5f][sd%2],hair:0x1a1a1a,top:0x2a3a5a,topStyle:'guard',bot:0x22283a,cap:0x2a3a5a,shoe:0x111111,radio:1,sd:300+sd,rig:1});G.add(g);
  const half=.52,R=7.5,cg=new THREE.CircleGeometry(R,20,-Math.PI/2-half,half*2),cone=new THREE.Mesh(cg,coneM.clone());cone.rotation.x=-Math.PI/2;cone.position.y=.04;g.add(cone);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,.28),new THREE.MeshBasicMaterial({color:0xfff6c8}));fl.position.set(-.32,1.05,.32);g.add(fl);
  const w=iconTag('❗');w.position.y=2.3;w.visible=false;g.add(w);
  const o={g,route,ri:i0,x:route[i0][0],z:route[i0][1],ry:0,ph:sd,wait:0,cone,warn:w,R,half,look:0};g.position.set(X(o.x),Y,o.z);CSN.guards.push(o)};
 mkG([[6,-85],[26,-85],[26,-99],[16,-99],[6,-99]],2,0);
 mkG([[46,-86],[66,-86],[66,-98],[46,-98]],2,1);
 mkG([[8,-90],[28,-90],[28,-94],[8,-94]],2,2);
 // 드론
 {const d=new THREE.Group(),bm=LMAT({color:0x2a2e36});d.add(new THREE.Mesh(new THREE.BoxGeometry(.7,.18,.7),bm));const rot=[];
  for(const[a,b]of[[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]]){const arm=new THREE.Mesh(new THREE.BoxGeometry(.08,.06,.08),bm);arm.position.set(a,.1,b);d.add(arm);const r=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.02,10),new THREE.MeshBasicMaterial({color:0x9aa4b0,transparent:true,opacity:.45}));r.position.set(a,.14,b);d.add(r);rot.push(r)}
  const led=new THREE.Mesh(new THREE.BoxGeometry(.14,.08,.14),new THREE.MeshBasicMaterial({color:0xff2a2a}));led.position.y=-.12;d.add(led);
  const spot=new THREE.Mesh(new THREE.CircleGeometry(2.3,24),new THREE.MeshBasicMaterial({color:0xff3a3a,transparent:true,opacity:.22,depthWrite:false}));spot.rotation.x=-Math.PI/2;spot.position.y=Y+.05;G.add(spot);
  const ring=new THREE.Mesh(new THREE.RingGeometry(2.15,2.3,28),new THREE.MeshBasicMaterial({color:0xff5050,transparent:true,opacity:.7,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=Y+.06;G.add(ring);
  const w=iconTag('❗');w.position.y=.7;w.visible=false;d.add(w);G.add(d);CSN.drone={g:d,rot,led,spot,ring,warn:w,t:0,x:56,z:-92,R:2.3}}
 // 레이저 (B-2)
 const lm=()=>new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.85});
 const L=[{x:88,k:'low',ys:[.42]},{x:95,k:'blink',ys:[.35,.9,1.45,2],on:1.8,off:1.5,ph:0},{x:102,k:'low',ys:[.42]},{x:109,k:'blink',ys:[.35,.9,1.45,2],on:1.6,off:1.3,ph:.9},{x:115,k:'sweep',ys:[.4]},{x:119.5,k:'blink',ys:[.35,.9,1.45,2],on:1.4,off:1.2,ph:1.7}];
 for(const o of L){o.m=[];for(const y of o.ys){const b=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,11.4),lm());b.position.set(X(o.x),Y+y,-92);G.add(b);o.m.push(b)}
  for(const z of[-97.75,-86.25]){const p=new THREE.Mesh(new THREE.BoxGeometry(.24,2.3,.24),LMAT({color:0x3a3e46}));p.position.set(X(o.x),Y+1.15,z);G.add(p);const e=new THREE.Mesh(new THREE.BoxGeometry(.26,.12,.26),new THREE.MeshBasicMaterial({color:0xff4040}));e.position.set(X(o.x),Y+2.36,z);G.add(e)}
  o.y=o.ys[0];o.lit=true;CSN.lasers.push(o)}
 const lt=new THREE.PointLight(0xff3030,.6,14,1.4);lt.position.set(X(104),Y+2.5,-92);G.add(lt)}
function csnStart(how){csnBuild();how=how||'gate';const q=S.q,help=q.hzHelp===csNk();Object.assign(CSN,{on:true,how,temp:how==='truck'?72:how==='drain'?58:100,A:0,hot:0,alarm:0,bo:how==='power'?120:0,dec:help?[150,60]:[0,0]});CSN.G.visible=true;CSN.guards.forEach((o,i)=>{o.ri=2;o.x=o.route[2][0];o.z=o.route[2][1];o.wait=0;o.look=0;o.g.visible=!CSN.dec[i];o.off=i>=2&&!(q.rush!=null&&dayIdx()>=q.rush+2);if(o.off)o.g.visible=false});if(CSN.guards[2]&&!CSN.guards[2].off)setTimeout(()=>B.tip('🔦 준공 앞당김으로 야간 경비가 한 명 늘었어요!',2600),5000);if(help)q.hzHelp=-1;S.q.ninT=csNk();if(!S.q.st3night)S.q.st3night=1;saveS()}
function csnStop(){CSN.on=false;CSN.bo=0;csLights(1);if(CSN.G)CSN.G.visible=false;const f=$('p4frost');if(f)f.style.opacity=0}
function csTempAdd(v,msg){if(!CSN.on)return false;CSN.temp=Math.min(100,CSN.temp+v);if(msg)B.tip(msg,1800);return true}
function csNightGate(){const q=S.q,h=hourNow(),G=['🚧','공사장 야간 경비'];if(q.st3clear){say(null,[['🚓','경찰 통제선','「수사 중 · 출입 금지」 공사장은 경찰이 지키고 있다.']]);return}
 if((q.csW||0)<3||!q.st3){say(null,[[...G,'야간엔 인부 출입 금지야. 아침 7시에 와.']]);return}
 if(q.nfail===csNk()){say(null,[[...G,'…아까 그 놈 아니야? 오늘 밤은 개미 한 마리 못 지나가.'],['🙂','나','경비가 잔뜩 예민해졌어. 오늘 밤은 접고 내일 밤에 다시 오자.']]);return}
 const gap=h===2&&(S.t%60)<20;
 if(gap){const ch=[['🌙 몰래 넘어 들어간다',()=>csNightEnter('gate')]];if(q.hzHelp!==csNk()&&((hzS().rep||0)>=50||hzS().king))ch.push(['📣 할렘 패거리에게 소란 부탁',()=>csHzHelp()]);ch.push(['아직은…',null]);say(null,[['🌙','공사장 정문','초소 불은 켜져 있는데 의자가 비어 있다. 교대 시간이다!',ch]]);return}
 const ch=[],rep=hzS().rep||0;if(q.hzHelp!==csNk()&&(rep>=50||hzS().king))ch.push(['📣 할렘 패거리에게 소란 부탁',()=>csHzHelp()]);if(h>=20||h<2)ch.push(['⏳ 새벽 2시 교대까지 기다린다',()=>{const m=S.t%1440,tgt=(m>=1200?1440:0)+120;passTime(tgt-m);drawHud();saveS();fadeDo('⏳ 펜스 그늘에 숨어 기다리는 중… 새벽 2시','',()=>csNightGate(),700)}]);ch.push(['그만둔다',null]);
 say(null,[[...G,'야간엔 출입 금지라니까. 저리 가.'],['🙂','나',has('shift')?'교대표에 따르면 새벽 2시부터 20분 동안 초소가 빈다. 그때를 노리자.':'경비가 지키고 있어. 틈을 노려야 해.',ch]])}
function csLights(k){if(!CS.G)return;if(!CS.lt){CS.lt=[];CS.G.traverse(o=>{if(o.isPointLight)CS.lt.push([o,o.intensity])})}for(const[o,i]of CS.lt)o.intensity=i*k}
const CSN_IN={gate:['🌙 펜스 그늘을 따라 공사장 안으로…','g'],power:['⚡ 퍽! 공사장 전체가 깜깜해졌다 — 지금이야!','g'],truck:['🚚 뒷범퍼에 매달려 덜컹덜컹… 얼음장 같은 철판을 붙잡고 B-2 하역장까지','b2'],drain:['🕳️ 걸쇠 풀린 철창을 지나 물 찬 배수로를 기어서…','b3d']};
CS_SP.b3d=[121,-92,Math.PI/2,-Math.PI/2];
function csNightEnter(how){how=how||'gate';const I=CSN_IN[how];fadeDo(I[0],'',()=>{siteSpawn(I[1]);csnStart(how);
 const T={power:'⚡ 정전 120초! 경비 손전등이 약해지고 드론 · 레이저가 멈췄어요',truck:'🚚 짐칸에서 빠져나왔다 — 손발이 꽁꽁… 레이저 구간만 지나면 B-3!',drain:'🕳️ 온몸이 흠뻑 젖었다 — 체온이 빨리 떨어져요! B-3 철문이 바로 앞이에요'};if(T[how])setTimeout(()=>B.tip(T[how],3200),1200);
 if(CSN.dec[0])setTimeout(()=>B.tip('📣 정문 쪽이 시끌벅적! 할렘 패거리가 경비들을 끌어냈어요',3000),how==='gate'?5600:4400);
 setTimeout(()=>getPop('🌙','밤 잠입 시작!','손전등 · 드론 · 레이저를 피해 B-2 끝 B-3 철문까지'),300);
 if(how==='gate'||how==='power')setTimeout(()=>B.tip(has('parka')?'🧥 파카 덕분에 버틸 만해요 — 체온이 0이 되면 쓰러져요':'🥶 엄청 춥다… 체온이 0이 되면 쓰러져요 (핫팩 · 어묵으로 버티기)',3200),2400)},900)}
function csHzHelp(){const q=S.q;q.hzHelp=csNk();saveS();sfx('item');say(null,[['📡','무전기 너머 할렘 패거리','형님 부탁이면 당연하죠! 오늘 밤 공사장 정문 앞에서 한바탕 시끄럽게 굴겠습니다.'],['📡','무전기 너머 할렘 패거리','경비 놈들 끌어내는 건 길어야 2~3분입니다. 그 틈에 들어가십쇼!'],['🙂','나','고마워. 오늘 밤 어느 길로 들어가든, 들어가는 순간 소란을 부탁할게.']])}
function csPowerCut(){const q=S.q;q.swDone=csNk();saveS();sfx('door');SHK=.2;csNightEnter('power')}
function csTruckIn(){csNightEnter('truck')}
function csDrainIn(){if(S.q.st3clear){B.tip('🚓 B-3는 경찰 통제 중이에요',1600);return}csNightEnter('drain')}
function csCaught(why){if(!CSN.on||CSN.caught)return;CSN.caught=1;const q=S.q;q.nfail=csNk();sfx('busted');SHK=.3;busted&&busted(null,'🚨 들켰다!',why||'경비에게 붙잡혔어요!');
 setTimeout(()=>{fadeDo('🚨 경비에게 끌려 나왔어요','',()=>{csnStop();CSN.caught=0;pl.x=X(-31);pl.y=0;pl.z=-27.4;pl.vy=0;CS.in=false;q.sus=Math.min(99,(q.sus||0)+25);saveS();
  setTimeout(()=>say(null,[['🚧','공사장 야간 경비','한 번만 더 걸리면 경찰 부른다! 썩 꺼져!'],['🙂','나','봉 대리 귀에도 들어가겠지… 오늘 밤은 접고 내일 밤 다시 오자.']]),500)},1000)},1300)}
function csCold(){if(!CSN.on||CSN.caught)return;CSN.caught=1;S.q.nfail=csNk();
 fadeDo('🥶 너무 추워서 정신을 잃었어요…','',()=>{csnStop();CSN.caught=0;pl.x=X(-31);pl.y=0;pl.z=-27.4;pl.vy=0;CS.in=false;S.hp=Math.max(10,S.hp-25);passTime(240);saveS();
  setTimeout(()=>say(null,[['🙂','나','으… 펜스 밖에서 눈을 떴다. 누가 끌어다 놓은 건가… 방한 대책부터 단단히 하자.'],['💡','힌트','🧥 곽 반장의 파카 · 🔥 편의점 핫팩 · 🍢 할렘 포장마차 어묵']]),500)},1400)}
function csB3Night(){if(!has('b3key')){say(null,[['🔒','B-3 철문','카드키 리더기에 빨간 불이 깜빡인다.'],['🙂','나','카드키가 없으면 못 열어. 봉 대리 서랍… 점심시간을 노려야 해.']]);return}
 if(S.q.st3clear){B.tip('🚓 B-3는 경찰 통제 중이에요',1600);return}if(S.q.b3open){say(null,[['🧊','B-3 철문','하얀 냉기가 새어 나오는 문틈. 쿵… 쿵… 심장 소리.',[['🧊 B-3로 들어간다',()=>b3dEnter()],['아직은…',null]]]]);return}
 S.q.b3open=1;saveS();sfx('item');B.tone('sine',1200,1600,.12,.05);
 say(null,[['💳','B-3 철문','삑— 초록불. 무거운 철문이 칙 소리를 내며 한 뼘 열린다.'],['🥶','문틈','하얀 냉기가 발목을 휘감는다. 쿵… 쿵… 거대한 심장 소리.'],['🕴️','안쪽 목소리','서리 대장, 밸브 압력 다시 확인해. 박사님 방송 전까지 1도도 오르면 안 된다.'],['🙂','나','장 실장이다… 여기가 「차가운 심장」. 숨 고르고, 단단히 준비해서 들어가자.',[['🧊 B-3로 들어간다',()=>b3dEnter()],['잠깐 준비하고…',null]]]])}
function csnSees(o){const dx=pl.x-X(o.x),dz=pl.z-o.z,d=Math.hypot(dx,dz);if(d>o.R||Math.abs(pl.y-CS.Y)>2.5)return 0;const a=Math.atan2(dx,dz),df=Math.abs(((a-o.ry+Math.PI*3)%(Math.PI*2))-Math.PI);if(df>o.half&&d>1.2)return 0;return d<3?2.6:1.5}
function csnTick(dt){if(!CSN.on)return;const h=hourNow();
 if(!CS.in){csnStop();return}
 if(h>=7&&h<20){csnStop();say(null,[['🌅','새벽','하늘이 밝아 온다. 출근하는 인부들 틈에 섞여 슬쩍 빠져나가자.']]);setTimeout(()=>siteExit(),1600);return}
 const busy=fading||(dlg&&!dlg.hidden)||CSN.caught,Y=CS.Y,t=performance.now()/1000,r=csRoomAt(pl.x,pl.z);
 // 체온
 if(!busy){let k=r?({g:.85,b1:.7,b2:1.05}[r.k]||.8):.8;if(r&&r.k==='b2'&&pl.x-OX>110)k=1.5;if(has('parka'))k*=.5;if(CSN.hot>0){CSN.hot-=dt;k*=.5}CSN.temp-=k*dt;
  if(CSN.temp<=25&&!CSN.ct){CSN.ct=1;B.tip('🥶 손발이 곱아요! 핫팩이나 어묵으로 몸을 데워요',2400)}if(CSN.temp>35)CSN.ct=0;if(CSN.temp<=0){CSN.temp=0;csCold()}}
 {let f=$('p4frost');if(!f){f=document.createElement('div');f.id='p4frost';f.className='p4ui';document.body.appendChild(f)}f.style.opacity=Math.max(0,Math.min(.85,(45-CSN.temp)/45))}
 // 정전 · 할렘 소란
 if(CSN.bo>0){CSN.bo-=dt;csLights(.12);if(CSN.bo<=0){csLights(1);B.tone('square',400,800,.3,.05);B.tip('💡 비상 전원 복구! 드론 · 레이저가 다시 켜졌어요',2400)}}
 for(let i=0;i<2;i++)if(CSN.dec[i]>0){CSN.dec[i]-=dt;if(CSN.dec[i]<=0){CSN.guards[i].g.visible=true;B.tip(i?'🔦 B-1 경비가 돌아왔어요!':'🔦 소란이 끝났다 — 정문 경비가 돌아와요!',2000)}}
 // 경비
 let see=0;
 for(const o of CSN.guards){const u=o.g.userData;o.ph+=dt;let walk=0;if(o.off||CSN.dec[CSN.guards.indexOf(o)]>0){o.warn.visible=false;continue}const bo=CSN.bo>0;o.R=bo?3.6:7.5;o.cone.scale.setScalar(bo?.48:1);
  if(o.look>0){o.look-=dt;o.ry=lerpAng(o.ry,Math.atan2(pl.x-X(o.x),pl.z-o.z),Math.min(1,dt*3))}
  else if(o.wait>0){o.wait-=dt;o.ry+=Math.sin(o.ph*1.3)*dt*.8}
  else{const[tx,tz]=o.route[o.ri],dx=tx-o.x,dz=tz-o.z,d=Math.hypot(dx,dz);if(d<.3){o.ri=(o.ri+1)%o.route.length;o.wait=1.4+Math.random()*1.6}else{o.x+=dx/d*1.55*dt;o.z+=dz/d*1.55*dt;o.ry=lerpAng(o.ry,Math.atan2(dx,dz),Math.min(1,dt*5));walk=1}}
  o.g.position.set(X(o.x),Y,o.z);o.g.rotation.y=o.ry;setPose(u,walkPose(o.ph*7,walk,false,o.ph),Math.min(1,dt*10));
  const s=busy?0:csnSees(o);o.warn.visible=s>0;o.cone.material.color.setHex(s?0xff6040:0xfff2a0);if(s){see=Math.max(see,s);if(o.look<=0)o.look=.6}}
 // 드론
{const D=CSN.drone;if(CSN.bo>0){D.g.position.y=Math.max(CS.Y+.3,D.g.position.y-dt*2);D.spot.visible=D.ring.visible=false;D.warn.visible=false;D.led.visible=false}else{D.spot.visible=D.ring.visible=true;D.t+=dt*.32;D.x=56+Math.sin(D.t)*10;D.z=-92+Math.sin(D.t*2)*5;D.g.position.set(X(D.x),Y+4.2+Math.sin(t*2)*.12,D.z);D.g.rotation.y=Math.cos(D.t)*.6;D.rot.forEach(q=>q.rotation.y+=dt*40);
  D.spot.position.x=D.ring.position.x=X(D.x);D.spot.position.z=D.ring.position.z=D.z;D.led.visible=(t*2|0)%2===0;
  const inD=!busy&&r&&r.k==='b1'&&Math.hypot(pl.x-X(D.x),pl.z-D.z)<D.R&&Math.abs(pl.y-Y)<2;D.warn.visible=inD;D.spot.material.opacity=inD?.42:.22;if(inD)see=Math.max(see,2.2)}}
 // 경계도
 if(see)CSN.A+=see*dt*.55;else CSN.A=Math.max(0,CSN.A-dt*.3);
 if(see&&!CSN.bp){CSN.bp=1;B.tone('square',880,1100,.08,.04)}if(!see)CSN.bp=0;
 if(CSN.A>=1){csCaught(r&&r.k==='b1'&&!CSN.guards.some(o=>o.warn.visible)?'드론 카메라에 찍혔어요!':'손전등에 딱 걸렸어요!');return}
 // 레이저
 const fy=pl.y-Y,lx=pl.x-OX;
for(const o of CSN.lasers){let on=CSN.bo<=0;if(!on){o.m.forEach(m=>m.visible=false);continue}if(o.k==='blink'){const T=o.on+o.off,p=((t+o.ph)%T);on=p<o.on;const warnS=!on&&p>T-.35;o.m.forEach(m=>{m.visible=on||warnS&&((t*16|0)%2===0);m.material.opacity=on?.85:.35})}
  if(o.k!=='blink')o.m.forEach(m=>m.visible=true);if(o.k==='sweep'){o.y=.4+(Math.sin(t*1.6)*.5+.5)*1.9;o.m[0].position.y=Y+o.y}
  if(busy||!on)continue;if(Math.abs(lx-o.x)<.22&&Math.abs(pl.z+92)<5.7){const ys=o.k==='sweep'?[o.y]:o.ys;if(ys.some(y=>y>fy-.05&&y<fy+1.7)){sfx('busted');for(let i=0;i<4;i++)B.tone('sawtooth',700,1200,.25,.05,i*.3);csCaught('레이저에 닿아 경보가 울렸어요!');return}}}}
// 🧊 v410: 5차 — B-3 결전 (서리 대장 → 장 실장 + 빙결 Z-01 · 냉각 밸브 4개) · 3스테이지 엔딩
const B3={built:false,on:false,ph:0,fx:[],valves:[],pulse:null,pt:3,shield:false,dead:false,figs:[]};
const B3C={frost:{nm:'서리 대장',ic:'🥶',hp:32,sp:2.9,dmg:12,reach:2.5,cd:1.5,col:'#8ad8ff',sc:1.22,look:{skin:0xd8b090,hair:0x9a9a9a,top:0xe8eef4,topStyle:'coat',bot:0xc8d0d8,shoe:0x8a8f99,beanie:0xf4f4f0,beard:0xc8d8e4}},
 jang:{nm:'장 실장',ic:'🕴️',hp:28,sp:3.7,dmg:9,reach:2.1,cd:1.1,col:'#6ad8ff',sc:1.05,look:{skin:0xe8c0a0,hair:0x111111,hs:'short',top:0x2a2a32,topStyle:'coat',bot:0x1a1a22,shoe:0x111111,glasses:1}}};
const B3V=[[95.2,-53.4],[108.8,-53.4],[95.2,-41.6],[108.8,-41.6]];
function b3Build(){if(B3.built)return;B3.built=true;const DY=DR.DY,G=DR.G;const sol=(a,b,c,d,e,f)=>{PB(a,b,c,d,e,f,M.dark,{dyn:1}).visible=false};
 sol(94,DY-.5,-54.4,110,DY,-40.2);sol(93.6,DY,-54.8,94.2,DY+6,-40);sol(109.8,DY,-54.8,110.4,DY+6,-40);sol(94,DY,-54.8,110,DY+6,-54.2);
 sol(95.1,DY,-51.8,97.7,DY+2.6,-48.2);sol(95.1,DY,-47.8,97.7,DY+2.6,-44.2);sol(106.3,DY,-51.8,108.9,DY+2.6,-48.2);sol(100.9,DY,-51.1,103.1,DY+4,-48.9);sol(99.55,DY,-52.25,100.05,DY+5,-51.75);sol(103.95,DY,-52.25,104.45,DY+5,-51.75);
 B3V.forEach(([x,z],i)=>{const g=new THREE.Group();g.position.set(X(x),DY,z);const dz_=z<-47?1:-1,sx=x<102?-1:1;
  const steel=LMAT({color:0x8e99a6,metalness:.75,roughness:.35}),iron=LMAT({color:0x4a525c,metalness:.6,roughness:.55}),frost=LMAT({color:0xe8f6ff,roughness:.9,transparent:true,opacity:.55}),brass=LMAT({color:0xc8a040,metalness:.8,roughness:.3});
  const cyl=(r,h,m,seg)=>new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg||16),m);
  {const p=cyl(.15,2.6,steel);p.position.y=1.3;g.add(p);const ins=cyl(.19,.7,frost);ins.position.y=.45;g.add(ins)}
  {const hp=cyl(.15,1.5,steel);hp.rotation.z=Math.PI/2;hp.position.set(sx*.75,2.3,0);g.add(hp);const el=new THREE.Mesh(new THREE.SphereGeometry(.17,14,10),steel);el.position.y=2.3;g.add(el)}
  for(const y of[.86,1.64]){const f=cyl(.27,.07,iron,20);f.position.y=y;g.add(f);for(let k=0;k<6;k++){const a=k/6*6.283,bt=cyl(.03,.11,brass,6);bt.position.set(Math.cos(a)*.21,y,Math.sin(a)*.21);g.add(bt)}}
  {const bd=new THREE.Mesh(new THREE.SphereGeometry(.3,18,14),iron);bd.scale.set(1,.85,1);bd.position.y=1.25;g.add(bd)}
  {const bn=cyl(.13,.3,iron);bn.rotation.x=Math.PI/2;bn.position.set(0,1.25,dz_*.36);g.add(bn);const yk=new THREE.Mesh(new THREE.BoxGeometry(.32,.08,.08),iron);yk.position.set(0,1.25,dz_*.5);g.add(yk);const st=cyl(.035,.34,steel,8);st.rotation.x=Math.PI/2;st.position.set(0,1.25,dz_*.62);g.add(st)}
  const wm=LMAT({color:0xe8323a,metalness:.35,roughness:.45,emissive:0x220000}),w=new THREE.Group();w.position.set(0,1.25,dz_*.78);
  {const rim=new THREE.Mesh(new THREE.TorusGeometry(.34,.045,10,28),wm);w.add(rim);const hub=cyl(.07,.1,wm,12);hub.rotation.x=Math.PI/2;w.add(hub);for(let k=0;k<3;k++){const sp_=new THREE.Mesh(new THREE.BoxGeometry(.66,.05,.04),wm);sp_.rotation.z=k/3*Math.PI;w.add(sp_)}for(let k=0;k<8;k++){const a=k/8*6.283,kn=new THREE.Mesh(new THREE.SphereGeometry(.055,8,6),wm);kn.position.set(Math.cos(a)*.34,Math.sin(a)*.34,0);w.add(kn)}}
  g.add(w);const sp=w;
  const gm=new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.22,depthWrite:false,blending:THREE.AdditiveBlending});const glow=new THREE.Group();
  {const r1=new THREE.Mesh(new THREE.TorusGeometry(.36,.085,10,28),gm);glow.add(r1);const r2=new THREE.Mesh(new THREE.TorusGeometry(.36,.15,10,28),gm.clone());glow.add(r2);glow.position.copy(w.position);glow.visible=false;g.add(glow)}
  {const ga=cyl(.11,.05,brass,18);ga.rotation.x=Math.PI/2;ga.position.set(sx*-.24,1.92,dz_*.12);g.add(ga);const fc=new THREE.Mesh(new THREE.CircleGeometry(.09,18),new THREE.MeshBasicMaterial({color:0xf4f4ee}));fc.position.set(sx*-.24,1.92,dz_*.146);if(dz_<0)fc.rotation.y=Math.PI;g.add(fc);const nd=new THREE.Mesh(new THREE.BoxGeometry(.012,.08,.004),new THREE.MeshBasicMaterial({color:0xc81a1a}));nd.position.set(sx*-.24,1.94,dz_*.15);nd.rotation.z=-.9;g.add(nd);const gs=cyl(.025,.18,steel,6);gs.rotation.z=Math.PI/2;gs.position.set(sx*-.12,1.92,0);g.add(gs)}
  {const tg=new THREE.Mesh(new THREE.PlaneGeometry(.34,.2),new THREE.MeshBasicMaterial({map:cvTex(128,72,c=>{c.fillStyle='#ffd23a';c.fillRect(0,0,128,72);c.fillStyle='#111';c.font='900 30px sans-serif';c.textAlign='center';c.fillText('V-0'+(i+1),64,32);c.font='800 16px sans-serif';c.fillText('냉각수 차단',64,58)})}));tg.position.set(sx*.2,.62,dz_*.2);if(dz_<0)tg.rotation.y=Math.PI;g.add(tg)}
  const fr=iconTag('🔧');fr.position.y=2.95;fr.visible=false;g.add(fr);const rg=new THREE.Mesh(new THREE.RingGeometry(.95,1.15,40),new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));rg.rotation.x=-Math.PI/2;rg.position.y=.06;rg.visible=false;g.add(rg);
  G.add(g);B3.valves[i]={g,w,wm,sp,fr,bm:glow,rg,shut:0,x,z};
  interact(X(x),DY,z,2.2,'🔧 냉각 밸브 잠그기',()=>b3Valve(i),{pz:1,inF:1,pri:4,cond:()=>B3.ph===2&&B3.shield&&!B3.valves[i].shut})});
 {const r=new THREE.Mesh(new THREE.RingGeometry(.86,1,72),new THREE.MeshBasicMaterial({color:0xbff4ff,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.set(X(102),DY+.12,-50);r.visible=false;G.add(r);B3.pulseM=r}
 interact(X(102),DY,-44.4,1.5,'⚔️ 결전 다시',()=>b3Start(),{pz:1,cond:()=>B3.on&&!DF&&!B3.dead&&B3.ph===0});
 interact(X(108.6),DY,-41.2,1.4,'🚪 B-3 철문으로 나가기',()=>b3Exit(),{pz:1,cond:()=>B3.on&&!DF})}
function b3Enter(){b3dGoOff();csnStop();B3D.on=false;gruntsClear();fadeDo('🧊 영하의 냉기 속으로… B-3 「차가운 심장」','',()=>{b3Build();(DR.figs||[]).forEach(g=>g.visible=false);pl.x=X(102);pl.y=DR.DY+.05;pl.z=-44.4;pl.vy=0;pl.ry=Math.PI;B.P.yaw=0;DR.in=true;CS.in=false;B3.on=true;B3.ph=0;saveS();setTimeout(()=>b3Start(),700)},1000)}
// 🧊 v449: B-3 던전 — 하역장 → 냉동 창고 통로 → 냉각 배관실(서리 대장 1차) → 「심장」 앞(결전)
const B3D={on:false,room:-1,wave:0,pend:0,adv:0,built:false,clr:-1,dr:{},vs:{},bolts:[],doorL:[],esc:0};
const B3R=[{nm:'B-3 하역장',x0:30,x1:46,z0:-62,z1:-48,in:[38,-49.3,Math.PI]},{nm:'냉동 창고 통로',x0:50,x1:74,z0:-60,z1:-50,in:[51.2,-55,Math.PI/2]},{nm:'냉각 배관실',x0:78,x1:92,z0:-64,z1:-48,in:[79.2,-55,Math.PI/2]}];
function b3dRoomAt(x,z){const lx=x-OX;for(const r of B3R)if(lx>r.x0-.6&&lx<r.x1+.6&&z>r.z0-.6&&z<r.z1+.6)return r;return null}
function b3dInR(x,z){const r=B3R[B3D.room];if(!r)return true;const lx=x-OX;return lx>r.x0+.6&&lx<r.x1-.6&&z>r.z0+.6&&z<r.z1-.6}
const B3T={sub:{nm:'하청 직원',ic:'🥶',hp:4,dmg:[6,9],sp:3.4,cd:1.8,wt:.6,look:{skin:0xd8a27a,hair:0x222222,top:0xe8eef4,topStyle:'coat',bot:0xc8d0d8,shoe:0x8a8f99,cap:0xe8eef4}},
 zg:{nm:'Z경비',ic:'🛡️',hp:7,dmg:[9,12],sp:3,cd:1.7,wt:.7,reach:2,shield:1,look:{skin:0xc89070,hair:0x111111,top:0x1a1e2a,topStyle:'guard',bot:0x14161e,shoe:0x0a0a0a,cap:0x1a1e2a}},
 dog:{nm:'냉동 경비견',ic:'🐺',hp:3,dmg:[5,7],sp:6,cd:1.1,wt:.35,reach:1.6,dog:1},
 drone:{nm:'냉기 드론',ic:'🛸',hp:3,drone:1}};
const B3W={0:[['sub','sub','sub','sub']],1:[['zg','sub','sub'],['drone','drone','zg','sub']],2:[['dog','dog','dog','sub']]};
const B3FR={id:'fr1',vk:'fr',nm:'서리 대장',ic:'🥶',hp:22,dmg:[9,12],sp:3.2,cd:1.3,wt:.6,reach:2.3,col:'#8ad8ff',sct:[2.6,1.4],sc:1.22,flee:1,
 tx:{lane:'🥶 서리 대장이 얼음 바닥을 긁어요 — 붉은 길에서 옆으로!',charge:'🥶 서리 대장의 얼음 미끄럼 돌진!',grab:'🥶 서리 대장의 얼음 메치기!'}};
function mkDog(){const g=new THREE.Group(),u=g.userData,c=0xd8e4ec,d=0x8a9aa8;g.add(partMesh([[.42,.42,1.1,c,0,.62,0],[.34,.34,.42,c,0,.86,.62],[.2,.16,.26,d,0,.8,.92],[.08,.14,.06,d,-.12,1.08,.56],[.08,.14,.06,d,.12,1.08,.56],[.07,.07,.5,c,0,.78,-.7],[.06,.06,.03,0x6ad8ff,-.09,.92,.84],[.06,.06,.03,0x6ad8ff,.09,.92,.84],[.44,.1,.2,0x2a3440,0,.82,.32]]));
 const leg=(x,z)=>{const p=new THREE.Group();p.position.set(x,.5,z);p.add(partMesh([[.12,.5,.12,d,0,-.25,0]]));g.add(p);return p};u.armL=leg(-.14,.38);u.armR=leg(.14,.38);u.legL=leg(-.14,-.38);u.legR=leg(.14,-.38);return g}
function mkDrone(){const g=new THREE.Group();g.add(partMesh([[.7,.16,.7,0x3a4450,0,0,0],[.36,.14,.36,0xd8e4ec,0,.12,0],[1.3,.05,.08,0x2a2e34,0,.02,0],[.08,.05,1.3,0x2a2e34,0,.02,0]]));const rot=[];for(const[x,z]of[[-.62,0],[.62,0],[0,-.62],[0,.62]]){const r=new THREE.Mesh(new THREE.BoxGeometry(.42,.02,.06),new THREE.MeshBasicMaterial({color:0x9aa2ae}));r.position.set(x,.08,z);g.add(r);rot.push(r)}
 const e=new THREE.Mesh(new THREE.SphereGeometry(.1,10,8),new THREE.MeshBasicMaterial({color:0x6ad8ff}));e.position.set(0,-.06,.34);g.add(e);g.userData.rot=rot;g.userData.eye=e;return g}
function b3dBuild(){if(B3D.built)return;B3D.built=true;const DY=DR.DY,G=DR.G,L=[],bx=(w,h,d,c,x,y,z)=>L.push([w,h,d,c,X(x),y,z]),sol=(a,b,c,d,e,f)=>{PB(a,b,c,d,e,f,M.dark,{dyn:1}).visible=false};
 B3R.forEach((r,ri)=>{const w=r.x1-r.x0,dp=r.z1-r.z0,cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2,H=5;
  bx(w,.2,dp,0x4e565e,cx,DY-.1,cz);for(let k=0;k<9;k++)bx(1+((k*37)%3),.02,.6+((k*13)%2),0xdfeaf2,r.x0+1.5+((k*53)%(w-3)),DY+.02,r.z0+1.5+((k*29)%(dp-3)));
  bx(w,.2,dp,0x22262c,cx,DY+H,cz);for(const[a,b,c_,d_]of[[w+.4,H,.4,[cx,cz-dp/2-.2]],[w+.4,H,.4,[cx,cz+dp/2+.2]],[.4,H,dp,[r.x0-.2,cz]],[.4,H,dp,[r.x1+.2,cz]]])bx(a,b,c_,0x46505a,d_[0],DY+H/2,d_[1]);
  for(let x=r.x0+2;x<r.x1;x+=4){bx(.3,H,.3,0x3a434c,x,DY+H/2,r.z0+.1);bx(.3,H,.3,0x3a434c,x,DY+H/2,r.z1-.1)}bx(w,.4,.12,0xe8b62a,cx,DY+.2,r.z0+.02);bx(w,.4,.12,0xe8b62a,cx,DY+.2,r.z1-.02);
  for(let x=r.x0+3;x<r.x1-1;x+=6){bx(1.6,.08,.3,0xdff4ff,x,DY+H-.08,cz)}
  sol(r.x0-.6,DY-.5,r.z0-.6,r.x1+.6,DY,r.z1+.6);sol(r.x0-.6,DY,r.z0-.6,r.x0,DY+H,r.z1+.6);sol(r.x1,DY,r.z0-.6,r.x1+.6,DY+H,r.z1+.6);sol(r.x0,DY,r.z0-.6,r.x1,DY+H,r.z0);sol(r.x0,DY,r.z1,r.x1,DY+H,r.z1+.6);
  for(const[x,z]of[[r.x0+w*.3,cz],[r.x0+w*.7,cz]]){const pt=new THREE.PointLight(0xbfe8ff,1.1,16,1.6);pt.position.set(X(x),DY+4.2,z);G.add(pt)}
  G.add(sign(['📦 B-3 하역장','🧊 냉동 창고 통로','🔧 냉각 배관실'][ri],'제로냉동설비 · 관계자 외 출입금지',X(cx),DY+3.9,r.z0+.25,0,3,.6,'#12202e','#9fd8ff'))});
 // 문
 const door=(x,z,ry,ri,lab,fn)=>{bx(ry?.5:2.6,3.2,ry?2.6:.5,0x2a3038,x,DY+1.6,z);bx(ry?.55:1.9,2.5,ry?1.9:.55,0x6a7480,x,DY+1.25,z);const lm=new THREE.Mesh(new THREE.BoxGeometry(.3,.18,.3),new THREE.MeshBasicMaterial({color:0xff3a3a}));lm.position.set(X(x),DY+2.95,z);G.add(lm);B3D.doorL[ri]=lm;
  interact(X(x)+(ry?(x>(B3R[ri].x0+B3R[ri].x1)/2?-.7:.7):0),DY,z+(ry?0:.7),1.5,lab,()=>{if(B3D.clr<ri||GR.length||DF){B.tip('🔒 문이 잠겨 있어요 — 이 구역의 적을 모두 쓰러뜨려요',1600);return}fn()},{pz:1,pri:5,cond:()=>B3D.on&&B3D.room===ri})};
 door(46,-55,1,0,'🚪 냉동 창고 통로로',()=>b3dGo(1));door(74,-55,1,1,'🚪 냉각 배관실로',()=>b3dGo(2));door(85,-64,0,2,'🧊 「심장」 앞으로',()=>{B3D.on=false;b3Enter()});
 bx(2.6,3.2,.5,0x2a3038,38,DY+1.6,-48);bx(1.9,2.5,.55,0x5a2a2a,38,DY+1.25,-48);interact(X(38),DY,-48.8,1.4,'🚪 공사장으로 물러나기',()=>b3dExitAsk(),{pz:1,cond:()=>B3D.on&&B3D.room===0});
 // 하역장: 트레일러 · 팔레트 · 하역대
 bx(2.6,2.8,8,0xe8eef4,32.4,DY+1.7,-56);bx(2.62,.4,8.02,0x2d6fb7,32.4,DY+2.2,-56);for(const z of[-58.6,-57.6,-54.4,-53.4])for(const x of[31.3,33.5])bx(.3,.6,.6,0x111111,x,DY+.3,z);sol(31,DY,-60.2,33.8,DY+3.2,-51.8);G.add(sign('Z 제로냉동설비','COLD CHAIN',X(33.75),DY+2,-56,Math.PI/2,3.4,.9,'#e8eef4','#2d6fb7'));
 bx(16,.9,2.8,0x5a6068,38,DY+.45,-60.6);sol(30,DY,-62,46,DY+.9,-59.2);for(const[x,z]of[[43,-56.6],[42.4,-51.2]]){bx(1.3,.15,1.3,0x9a7a4a,x,DY+.08,z);bx(1.1,1,1.1,0xc8b898,x,DY+.65,z);bx(1.1,.6,1.1,0xd8c8a8,x,DY+1.45,z);sol(x-.65,DY,z-.65,x+.65,DY+1.8,z+.65)}
 // 통로: 컨테이너 미로
 const cont=(x,z,c)=>{bx(6,2.6,2.4,c,x,DY+1.3,z);for(let k=-2.6;k<=2.6;k+=.5)bx(.08,2.5,2.42,new THREE.Color(c).multiplyScalar(.8).getHex(),x+k,DY+1.3,z);bx(6.02,.3,2.42,0xdfeaf2,x,DY+2.62,z);sol(x-3,DY,z-1.2,x+3,DY+2.8,z+1.2)};
 cont(55,-58.4,0x2d6fb7);cont(61.5,-51.6,0xc8323a);cont(68,-58.4,0x3a8a4a);bx(2.4,2.6,2.4,0x8a6a2a,72.4,DY+1.3,-51.6);sol(71.2,DY,-52.8,73.6,DY+2.6,-50.4);
 for(const[x,z,i]of[[57.4,-51,0],[71.5,-58.8,1],[90.2,-50,2]]){bx(.7,.95,.7,0xc8323a,x,DY+.48,z);bx(.72,.06,.72,0x8a1a1a,x,DY+.3,z);bx(.72,.06,.72,0x8a1a1a,x,DY+.75,z);interact(X(x),DY,z,1.3,'🛢️ 드럼통 뒤지기',()=>b3dDrum(i),{pz:1,cond:()=>B3D.on&&!B3D.dr[i]})}
 // 배관실: 배관 · 냉각 탱크 · 밸브 2개
 for(const x of[78.6,91.4])for(const y of[1,2.2,3.4]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,15.5,10),LMAT({color:y===2.2?0x6ad8ff:0x8a96a4}));p.rotation.x=Math.PI/2;p.position.set(X(x),DY+y,-56);G.add(p)}
 {const t=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,3.6,20),LMAT({color:0x9fd8ff,transparent:true,opacity:.7,emissive:0x1a4a6a}));t.position.set(X(85),DY+1.8,-55);G.add(t);sol(83.5,DY,-56.5,86.5,DY+3.6,-53.5);bx(3.4,.3,3.4,0x3a434c,85,DY+.15,-55);bx(3.4,.3,3.4,0x3a434c,85,DY+3.7,-55)}
 [[80.6,-62.9],[89.4,-62.9]].forEach(([x,z],i)=>{bx(.34,2,.34,0x8a96a4,x,DY+1,z);const w=new THREE.Mesh(new THREE.TorusGeometry(.4,.08,6,16),new THREE.MeshBasicMaterial({color:0xe8323a}));w.position.set(X(x),DY+1.4,z+.3);G.add(w);B3D['vw'+i]=w;
  interact(X(x),DY,z+.8,1.6,'🔧 냉각 밸브 잠그기',()=>b3dValve(i),{pz:1,pri:4,cond:()=>B3D.on&&B3D.room===2&&S.q.b3fr1&&!B3D.vs[i]&&!GR.length&&!DF})});
 G.add(partMesh(L))}
function b3dEnter(){if(S.q.st3clear){B.tip('🚓 B-3는 경찰 통제 중이에요',1600);return}
 if(S.q.b3cp){say(null,[['🧊','B-3','냉각 배관실까지 밸브를 잠가 둔 그대로다. 「심장」 앞으로 바로 갈까?',[['🧊 「심장」 앞으로',()=>b3Enter()],['📦 하역장부터 다시',()=>b3dStart(0)],['아직은…',null]]]]);return}b3dStart(0)}
function b3dStart(ri){csnStop();if(!DR.G)buildDrain();b3dBuild();B3D.dr={};B3D.vs={};b3dGo(ri,1)}
function b3dGo(ri,first){b3dGoOff();const r=B3R[ri];fadeDo(first?'🧊 B-3 철문 안쪽 — 영하의 하역장. 발소리가 다가온다!':`🚪 ${r.nm}`,'',()=>{gruntsClear();b3dBolts(1);B3D.on=true;B3D.calm=0;B3D.room=ri;B3D.wave=0;B3D.adv=0;B3D.pend=0;B3D.clr=ri-1;
  pl.x=X(r.in[0]);pl.y=DR.DY+.05;pl.z=r.in[1];pl.vy=0;pl.ry=r.in[2];B.P.yaw=r.in[2]+Math.PI;B.P.pitch=-.12;CS.in=false;(DR.figs||[]).forEach(g=>g.visible=false);for(let i=0;i<3;i++)if(B3D.doorL[i])B3D.doorL[i].material.color.setHex(i<ri?0x3aff6a:0xff3a3a);
  saveS();setTimeout(()=>{if(B3D.on&&B3D.room===ri){if(ri===0)b3dWorkers();else b3dWave()}},ri===0?500:1300)},900)}
function b3dWave(){if(!B3D.on)return;B3D.adv=0;const W=B3W[B3D.room][B3D.wave];if(!W)return;const tot=B3W[B3D.room].length;B.tip(`🥊 ${B3R[B3D.room].nm} · ${B3D.wave+1}/${tot} 웨이브 — ${W.length}명!`,1600);B.tone('square',220,330,.15,.05);B.tone('square',330,440,.15,.05,.16);
 B3D.pend=W.length;W.forEach((t,i)=>setTimeout(()=>{B3D.pend--;if(B3D.on)b3dSpawn(t,i)},i*420))}
function b3dSpawn(t,i){const T=B3T[t],r=B3R[B3D.room];let g;if(T.dog)g=mkDog();else if(T.drone)g=mkDrone();else{g=mkPerson(Object.assign({},T.look,{rig:1}));if(T.shield&&g.userData.armL)g.userData.armL.add(partMesh([[.1,.8,.56,0x2a3a5a,.12,-.5,.12],[.11,.14,.34,0x6ad8ff,.13,-.42,.14]]))}
 const tg=nameTag(`${T.ic} ${T.nm}`,'#9fd8ff');tg.position.y=T.dog?1.5:T.drone?.6:2.15;g.add(tg);const ww=iconTag('❗');ww.position.y=T.dog?1.9:T.drone?.95:2.5;ww.visible=false;g.add(ww);PZ.add(g);
 let x,z,k=0;do{x=r.x0+1.2+Math.random()*(r.x1-r.x0-2.4);z=r.z0+1.2+Math.random()*(r.z1-r.z0-2.4);k++}while(k<40&&(Math.hypot(X(x)-pl.x,z-pl.z)<5||inSolid(X(x),DR.DY+1,z)||(T.drone&&b3dSolidR(X(x),DR.DY+1.65,z,.9))));
 const o={g,x:X(x),z,ry:0,hp:T.hp,max:T.hp,atk:1.4+i*.5+Math.random()*.6,wind:0,ph:Math.random()*6,warn:ww,nm:T.nm,ic:T.ic,kind:'grunt',sp:T.sp,dmg:T.dmg,cd:T.cd,wt:T.wt,reach:T.reach,t,shield:T.shield,dog:T.dog,dr:T.drone};if(T.drone){o.atk=1.6+i*.7;o.y0=DR.DY}
 g.position.set(o.x,DR.DY+(T.drone?1.65:0),z);smokeFx(o.x,DR.DY,z,0xdfe8ff,.6);GR.push(o)}
/* 🚚 하역장 — 냉동차 하역 중인 직원들 · 낯선 얼굴을 수상히 여겨 다가오다가 덤벼듦 */
const B3WK=[[33.5,-57,.6],[36.5,-60,-.3],[41.5,-59,.4],[44,-54.5,-1.2]];
function b3dWorkers(){if(!B3D.on)return;B3D.adv=0;B3D.calm=1;B3D.pend=0;B.tip('🚚 하역장 — 냉동차 직원들이 짐을 내리고 있어요… 낯선 얼굴을 눈치채기 전에 마음의 준비를!',3000);
 B3WK.forEach(([x,z,ry],i)=>{b3dSpawn('sub',i);const o=GR[GR.length-1];o.x=X(x);o.z=z;o.ry=ry;o.g.position.set(o.x,DR.DY,z);o.g.rotation.y=ry;o.calm=1;o.sus=-i*.35;o.wk=i;
  const q=iconTag('❓');q.position.y=2.5;q.visible=false;o.g.add(q);o.qm=q;const bx=partMesh([[.62,.42,.5,0xc8a070,0,0,0],[.64,.06,.52,0x8a6a40,0,.12,0]]);bx.position.set(0,1.05,.5);o.g.add(bx);o.box=bx})}
function b3dWake(src){if(!B3D.calm)return;B3D.calm=0;const L=['어? 처음 보는 얼굴인데…','누구야! 여긴 관계자 외 출입금지야!','장 실장님이 말한 쥐새끼다! 잡아!'];let k=0;
 for(const o of GR){if(!o.calm)continue;o.calm=0;if(o.box){o.box.parent&&o.box.parent.remove(o.box);o.box=null}if(o.qm)o.qm.visible=false;o.atk=.9+(k*.55);o.ry=Math.atan2(pl.x-o.x,pl.z-o.z);k++}
 const s0=GR[0];if(s0)floatTxt(s0.x,DR.DY+2.6,s0.z,L[src==='hit'?2:1],'#ffd27a',1);B.tone('square',520,780,.12,.05);B.tone('square',780,520,.12,.05,.14);SHK=.12;B.tip('🥊 하역장 직원들이 덤벼들어요 — 전부 쓰러뜨리면 바로 다음 문이 열려요!',2400)}
function b3dCalm(o,dt){const u=o.g.userData,d=Math.hypot(pl.x-o.x,pl.z-o.z);o.ph=(o.ph||0)+dt;const sw=Math.sin(o.ph*2.2+o.wk);
 if(o.sus>0){o.ry=lerpAng(o.ry,Math.atan2(pl.x-o.x,pl.z-o.z),Math.min(1,dt*4));if(o.qm)o.qm.visible=true;if(d>2.2){const sp=1.1*dt;o.x+=Math.sin(o.ry)*sp;o.z+=Math.cos(o.ry)*sp}setPose(u,{sL:-1.1,sR:-1.1,eL:-.5,eR:-.5,crx:.05,hL:-.3*sw,hR:.3*sw},.15)}
 else setPose(u,{sL:-1.15+.12*sw,sR:-1.15-.12*sw,eL:-.55,eR:-.55,crx:.25+.15*Math.max(0,sw),kL:.25+.2*Math.max(0,sw),kR:.25+.2*Math.max(0,sw),py:-.08*Math.max(0,sw)},.12);
 o.sus+=dt*(d<9?(d<5?.9:.45):.12);if(o.sus>2.1||d<2.6)b3dWake('see');o.g.position.set(o.x,DR.DY,o.z);o.g.rotation.y=o.ry}
function b3dKO(g){floatTxt(g.x,(g.g.position.y||DR.DY)+1.6,g.z,'K.O.!','#ffd23a',1);setTimeout(()=>{if(!B3D.on||GR.length||B3D.adv||B3D.pend>0||DF)return;B3D.adv=1;B3D.wave++;if(B3D.wave<B3W[B3D.room].length)setTimeout(()=>b3dWave(),1200);else if(B3D.room===2&&!S.q.b3fr1)setTimeout(()=>b3dFrost(),1300);else if(B3D.room===2)B.tip('🔧 양쪽 냉각 밸브 2개를 잠가요!',2200);else b3dClear()},300)}
function b3dClear(){const ri=B3D.room;B3D.clr=ri;if(B3D.doorL[ri])B3D.doorL[ri].material.color.setHex(0x3aff6a);sfx('item');B.tone('triangle',660,990,.3,.05);hzRep&&0;
 B.tip(ri<2?`✅ ${B3R[ri].nm} 정리 완료 — 🚪 철컥! 다음 문이 열린다…`:'✅ 냉각 밸브 2개 잠금 — 체크포인트 저장! 「심장」 앞 문이 열렸어요',2600);if(ri===2){S.q.b3cp=1;saveS()}
 b3dGoSet(ri)}
/* ➡️ 파이널 파이트식 GO! — 방을 정리하면 다음 통로 쪽으로 GO 화살표 · 통로 끝(문)까지 걸어가면 다음 구역으로 */
const B3GO=[[45.2,-55,1,0],[73.2,-55,1,0],[85,-63.2,0,-1]];
function b3dGoSet(ri){const t=B3GO[ri];if(!t)return;B3D.go={ri,x:X(t[0]),z:t[1]};setTimeout(()=>{if(B3D.go&&B3D.go.ri===ri){B.tip('➡️ GO! 화살표 방향 통로 끝까지 가요',2200);B.tone('square',660,880,.12,.05);B.tone('square',880,1320,.16,.05,.14)}},900);
 let el=$('p4go');if(!el){el=document.createElement('div');el.id='p4go';el.innerHTML='<i>➤</i><b>GO!</b>';document.body.appendChild(el)}
 if(!B3D.goM){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:0xffd23a,transparent:true,opacity:.9,depthWrite:false});for(let k=0;k<3;k++){const c=new THREE.Group();for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(.9,.04,.18),m.clone());b.position.set(s*.3,0,0);b.rotation.y=s*Math.PI/4;c.add(b)}c.position.z=k*.9;g.add(c)}DR.G.add(g);B3D.goM=g}
 const g=B3D.goM;g.visible=true;g.position.set(B3D.go.x-t[2]*3.2,DR.DY+.06,B3D.go.z-t[3]*3.2);g.rotation.y=Math.atan2(t[2],t[3])}
function b3dGoOff(){B3D.go=null;const el=$('p4go');if(el)el.classList.remove('on');if(B3D.goM)B3D.goM.visible=false}
function b3dGoTick(){const G=B3D.go,el=$('p4go');if(!G||!el)return;
 if(DF||GR.length||!B3D.on){el.classList.remove('on');return}
 const dx=G.x-pl.x,dz=G.z-pl.z,d=Math.hypot(dx,dz);
 if(d<1.3){const ri=G.ri;b3dGoOff();sfx('door');if(ri<2)b3dGo(ri+1);else{B3D.on=false;b3Enter()}return}
 const yaw=B.P.yaw;let a=Math.atan2(-dx,-dz)-yaw;while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;
 el.classList.add('on');const r=Math.min(innerWidth,innerHeight)*.3,sx=-Math.sin(a)*r*1.3,sy=-Math.cos(a)*r;el.style.transform=`translate(${sx}px,${sy}px)`;el.querySelector('i').style.transform=`rotate(${(-a-Math.PI/2)}rad)`;
 const t=performance.now()/1000;if(B3D.goM)B3D.goM.children.forEach((c,k)=>c.children.forEach(b=>b.material.opacity=.25+.75*Math.max(0,Math.sin(t*6-k*1.2))))}
function b3dFrost(){if(!B3D.on||DF)return;const f=B3FR,g=mkPerson(Object.assign({},B3C.frost.look,{rig:1}));g.scale.setScalar(f.sc);const u=g.userData;if(u.armR)u.armR.add(partMesh([[.12,1.1,.12,0x9fe8ff,0,-.95,.12],[.2,.2,.2,0xe8fbff,0,-1.45,.12]]));
 const tg=nameTag(`${f.ic} ${f.nm}`,f.col);tg.position.y=2.3;g.add(tg);const ww=iconTag('❗');ww.position.y=2.75;ww.visible=false;g.add(ww);PZ.add(g);const x=X(85),z=-60.5;g.position.set(x,DR.DY,z);smokeFx(x,DR.DY,z,0xdfe8ff,1.2);
 DF={g,c:null,x,z,ry:0,hp:f.hp,max:f.hp,atk:2,wind:0,ph:0,warn:ww,nm:f.nm,ic:f.ic,kind:'thug',f,sp:f.sp,dmg:f.dmg,cd:f.cd,wt:f.wt,reach:f.reach,pb:1,b3d:1,fx:[],sct:2,bb:{ic:f.ic,nm:f.nm+' (1차)',col:f.col}};DF.frz=1.6;bossBar(DF);SHK=.3;B.tone('sawtooth',110,240,.5,.07);
 shoutFx('🥶','서리 대장','쥐새끼가 여기까지 기어들어 왔군. 밸브엔 손도 못 대게 해 주지!',f.col)}
function b3dFlee(d){d.ko=1;d.mv=null;pbClean(d);smokeFx(d.x,DR.DY,d.z,0xdfe8ff,1.4);flashFx(d.x,DR.DY+1,d.z,3,0x9fd8ff);PZ.remove(d.g);DF=null;bossBar(null);S.q.b3fr1=1;saveS();B.tone('triangle',900,200,.5,.05);
 shoutFx('🥶','서리 대장','크윽… 흥, 「심장」 앞에서 얼려 주마!',B3FR.col);setTimeout(()=>B.tip('🔧 서리 대장이 도망쳤어요 — 양쪽 냉각 밸브 2개를 잠가요!',2600),1400)}
function b3dValve(i){if(B3D.vs[i])return;B3D.vs[i]=1;const w=B3D['vw'+i];if(w){w.material.color.setHex(0x3aff6a);w.rotation.z=1.4}sfx('item');B.tone('square',300,200,.2,.05);nz(.5,800,200,1,.06);floatTxt(pl.x,pl.y+2,pl.z,`🔧 밸브 ${Object.keys(B3D.vs).length}/2`,'#9fe8ff');if(B3D.vs[0]&&B3D.vs[1])b3dClear()}
function b3dDrum(i){if(B3D.dr[i])return;B3D.dr[i]=1;S.hp=Math.min(100,(S.hp||0)+25);S.mp=Math.min(100,(S.mp||0)+20);drawHud();drawOrbs&&drawOrbs();sfx('pick');B.tip('🛢️ 드럼통 안 구급상자! HP +25 · 기력 +20',1800)}
function b3dExitAsk(){say(null,[['🙂','나','지금 나가면 이 구역은 처음부터 다시야. 물러날까?',[['🚪 공사장으로 물러난다',()=>b3dExit()],['계속 싸운다',null]]]])}
function b3dExit(){b3dGoOff();fadeDo('🚪 B-3를 빠져나와 공사장 밖으로','',()=>{gruntsClear();b3dBolts(1);if(DF&&DF.b3d){pbClean(DF);PZ.remove(DF.g);DF=null;bossBar(null)}B3D.on=false;B3D.room=-1;pl.x=X(-31);pl.y=0;pl.z=-27.4;pl.vy=0;saveS()},800)}
function b3dLose(){b3dGoOff();gruntsClear();b3dBolts(1);if(DF){if(DF.pb)pbClean(DF);PZ.remove(DF.g);DF=null;bossBar(null)}enemyBar(null);B3D.on=false;B3D.room=-1;
 setTimeout(()=>fadeDo('🥶 차가운 바닥에서 정신을 차려 보니… 공사장 밖 펜스 아래였어요','',()=>{pl.x=X(-31);pl.y=0;pl.z=-27.4;pl.vy=0;S.hp=Math.max(S.hp,60);saveS();setTimeout(()=>B.tip(S.q.b3cp?'🧊 체크포인트 저장됨 — 다시 잠입하면 「심장」 앞으로 바로 갈 수 있어요':'🧊 다시 밤에 잠입해서 B-3 철문으로 들어가요 — 드럼통 구급상자를 챙겨요',3000),600)},900),600)}
function b3dBolts(clear){for(let i=B3D.bolts.length-1;i>=0;i--){const b=B3D.bolts[i];if(clear){PZ.remove(b.m);B3D.bolts.splice(i,1)}}}
function b3dSolidR(x,y,z,r){for(const[a,b]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]])if(inSolid(x+a,y,z+b)||inSolid(x+a,y-.35,z+b))return true;return false}
function b3dUnstick(g,fy){for(let rr=.5;rr<6;rr+=.5)for(let k=0;k<12;k++){const a=k/12*6.283,x=g.x+Math.cos(a)*rr,z=g.z+Math.sin(a)*rr;if(b3dInR(x,z)&&!b3dSolidR(x,fy,z,.75)){g.x=x;g.z=z;return}}}
function b3dDrone(g,dt){const dx=pl.x-g.x,dz=pl.z-g.z,dd=Math.hypot(dx,dz)||1,u=g.g.userData;g.ph+=dt;if(g.flinch>0){g.flinch-=dt;g.g.rotation.z=Math.sin(g.ph*30)*.3}else g.g.rotation.z=0;
 const s=(dd-4.6)*.9,sx=-dz/dd*Math.sin(g.ph*.8)*1.6,sz=dx/dd*Math.sin(g.ph*.8)*1.6;let nx=g.x+(dx/dd*s+sx)*dt,nz=g.z+(dz/dd*s+sz)*dt;const fy=(g.y0||DR.DY)+1.65,ok=(x,z)=>b3dInR(x,z)&&!b3dSolidR(x,fy,z,.75);if(ok(nx,nz)){g.x=nx;g.z=nz}else if(ok(nx,g.z))g.x=nx;else if(ok(g.x,nz))g.z=nz;if(b3dSolidR(g.x,fy,g.z,.75))b3dUnstick(g,fy)
 g.g.position.set(g.x,(g.y0||DR.DY)+1.65+Math.sin(g.ph*3)*.12,g.z);g.g.rotation.y=Math.atan2(dx,dz);if(u.rot)u.rot.forEach((r,i)=>r.rotation.y+=dt*(30+i));
 if(g.flinch>0)return dd;g.atk-=dt;if(g.atk<=0&&!(g.wind>0)){g.wind=.75;g.warn.visible=true;B.tone('sine',600,1200,.4,.03)}
 if(g.wind>0){g.wind-=dt;if(u.eye)u.eye.material.color.setHex(Math.sin(g.ph*40)>0?0xff3a3a:0x6ad8ff);if(g.wind<=0){g.warn.visible=false;if(u.eye)u.eye.material.color.setHex(0x6ad8ff);g.atk=2.2+Math.random()*1.2;
   const m=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),new THREE.MeshBasicMaterial({color:0xbff4ff}));const y=g.g.position.y,ty=pl.y+1.1,L=Math.hypot(dx,dz,ty-y)||1;m.position.set(g.x,y,g.z);PZ.add(m);B3D.bolts.push({m,vx:dx/L*10,vy:(ty-y)/L*10,vz:dz/L*10,t:1.6});B.tone('square',1400,600,.12,.04)}}
 return dd}
function b3dTick(dt){if(!B3D.on)return;b3dGoTick();const r=B3R[B3D.room];if(!r)return;if(pl.y<DR.DY-5||pl.y>DR.DY+20){return}
 const cl=o=>{o.x=clamp(o.x,X(r.x0+.5),X(r.x1-.5));o.z=clamp(o.z,r.z0+.5,r.z1-.5)};cl(pl);for(const g of GR)cl(g);if(DF&&DF.b3d)cl(DF);
 for(let i=B3D.bolts.length-1;i>=0;i--){const b=B3D.bolts[i];b.t-=dt;b.m.position.x+=b.vx*dt;b.m.position.y+=b.vy*dt;b.m.position.z+=b.vz*dt;const p=b.m.position;
  if(Math.hypot(p.x-pl.x,p.z-pl.z)<.6&&p.y>pl.y&&p.y<pl.y+2&&!(pl.kneel>0)){hurt(6,'🛸 냉기 드론의 얼음탄! — 점프해서 드론을 때려요','grunt');flashFx(p.x,p.y,p.z,1,0xbff4ff);PZ.remove(b.m);B3D.bolts.splice(i,1);continue}
  if(b.t<=0||inSolid(p.x,p.y,p.z)){PZ.remove(b.m);B3D.bolts.splice(i,1)}}}
function b3Exit(){fadeDo('🚪 B-3를 빠져나와 공사장 밖으로','',()=>{b3Clear();B3.on=false;pl.x=X(-31);pl.y=0;pl.z=-27.4;pl.vy=0;DR.in=false;saveS()},800)}
function b3Clear(){for(const o of B3.fx)PZ.remove(o.g);B3.fx=[];B3.pulse=null;if(B3.pulseM)B3.pulseM.visible=false}
function b3Start(){if(DF||B3.dead)return;const k=S.q.b3f?'jang':'frost',T=B3C[k],DY=DR.DY,g=mkPerson(Object.assign({},T.look,{rig:1}));g.scale.setScalar(T.sc);const u=g.userData;
 if(u.armR)u.armR.add(partMesh(k==='frost'?[[.12,1.1,.12,0x9fe8ff,0,-.95,.12],[.2,.2,.2,0xe8fbff,0,-1.45,.12]]:[[.06,.8,.06,0x2a2a32,0,-.85,.1],[.08,.2,.08,0x6ad8ff,0,-1.2,.1]]));
 if(k==='frost'&&u.head)u.head.add(partMesh([[7.6*PXS,1.6*PXS,.6*PXS,0x2a3440,0,2.2*PXS,4.2*PXS],[3*PXS,1*PXS,.3*PXS,0x6ad8ff,-1.8*PXS,2.2*PXS,4.5*PXS],[3*PXS,1*PXS,.3*PXS,0x6ad8ff,1.8*PXS,2.2*PXS,4.5*PXS]]));
 const tg=nameTag(T.ic+' '+T.nm,'#8ad8ff');tg.position.y=2.3;g.add(tg);const ww=iconTag('❗');ww.position.y=2.75;ww.visible=false;g.add(ww);
 let sh=null;if(k==='jang'){sh=new THREE.Mesh(new THREE.SphereGeometry(1.15,18,12),new THREE.MeshBasicMaterial({color:0x6ad8ff,transparent:true,opacity:.22,depthWrite:false}));sh.position.y=1;g.add(sh)}
 PZ.add(g);const x=X(102),z=-47.8;g.position.set(x,DY,z);
 DF={g,c:null,x,z,ry:0,hp:T.hp,max:T.hp,atk:1,wind:0,ph:0,warn:ww,nm:T.nm,ic:T.ic,kind:'b3',k,T,sp:T.sp,reach:T.reach,dmg:T.dmg,cd:2.2,act:null,flinch:0,fl0:.3,stun:0,ph2:0,frz:99,shM:sh};
 B3.ph=k==='frost'?1:2;if(k==='jang'){B3.shield=true;B3.pt=3.5;B3.valves.forEach(v=>{v.shut=0;v.wm.color.setHex(0xe8323a);v.fr.visible=true;if(v.bm)v.bm.visible=v.rg.visible=true});if(DR.core){DR.core.material.color.setHex(0x6ad8ff)}}
 smokeFx(x,DY,z,0xe8fbff,1.4);flashFx(x,DY+1.2,z,3,0x9fe8ff);SHK=.25;mbBar(DF);const d=DF;vnIntro(k,()=>{if(DF===d)d.frz=0;if(k==='jang')setTimeout(()=>B.tip('🛡️ 보호막은 안 뚫려요 — 노란 빛기둥 4곳의 🔧 냉각 밸브로 가서 B(사용) 또는 펀치! 냉기 파동은 점프로!',4000),1500)})}
function b3Warn(x,z,r,t,col,fn){const g=new THREE.Group(),o=new THREE.Mesh(new THREE.RingGeometry(r*.9,r,32),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}));o.rotation.x=-Math.PI/2;g.add(o);
 const i=new THREE.Mesh(new THREE.CircleGeometry(r,32),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide}));i.rotation.x=-Math.PI/2;g.add(i);g.position.set(x,DR.DY+.07,z);PZ.add(g);B3.fx.push({g,i,t,t0:t,fn,x,z,r})}
function b3Spikes(x,z,r,dmg,msg){const DY=DR.DY,g=new THREE.Group();g.position.set(x,DY,z);const m=LMAT({color:0xbff4ff,emissive:0x3a7aa0});for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.16+Math.random()*.1,1+Math.random()*.7,5),m);const a=i/6*6.28;c.position.set(Math.cos(a)*r*.45,.5,Math.sin(a)*r*.45);c.rotation.z=Math.cos(a)*.25;c.rotation.x=-Math.sin(a)*.25;g.add(c)}
 fxAdd(g,t=>{if(t>.75)return false;g.scale.y=Math.min(1,t*9)*(t>.5?1-(t-.5)*4:1)});B.tone('triangle',1600,600,.15,.05);nz(.2,4000,1500,1,.04);
 if(Math.hypot(pl.x-x,pl.z-z)<r&&pl.y-DY<1.2)hurt(dmg,msg,'thug')}
function b3FxTick(dt){{const t=performance.now()/1000;for(const v of B3.valves){if(!v||!v.bm||!v.bm.visible)continue;const k=.5+.5*Math.sin(t*2.6+v.x);v.bm.children.forEach((m,j)=>m.material.opacity=j?.06+.08*k:.14+.14*k);v.rg.material.opacity=.1+.12*k;if(!v.shut)v.w.rotation.z=Math.sin(t*1.3+v.z)*.04}}for(let k=B3.fx.length-1;k>=0;k--){const o=B3.fx[k];o.t-=dt;o.i.scale.setScalar(Math.max(.05,1-o.t/o.t0));if(o.t<=0){PZ.remove(o.g);B3.fx.splice(k,1);if(o.fn&&DF&&DF.kind==='b3')o.fn(o)}}}
function b3CoreTick(d,dt){const DY=DR.DY;if(!B3.shield){if(B3.pulseM)B3.pulseM.visible=false;return}const P=B3.pulse;
 if(P){P.r+=dt*4.6;B3.pulseM.scale.setScalar(P.r);B3.pulseM.material.opacity=.85*(1-P.r/12);const pd=Math.hypot(pl.x-X(102),pl.z+50);if(!P.hit&&Math.abs(pd-P.r)<.5&&pl.y-DY<.45){P.hit=1;hurt(9,'❄️ Z-01 냉기 파동에 휩쓸렸어요! (점프로 넘어요)','thug')}if(P.r>12){B3.pulse=null;B3.pulseM.visible=false}}
 else{B3.pt-=dt;if(DR.core&&B3.pt<.7)DR.core.material.color.setHex(((performance.now()/80)|0)%2?0xffffff:0x6ad8ff);if(B3.pt<=0){B3.pt=d.ph2?3.4:4.6;B3.pulse={r:.9,hit:0};B3.pulseM.visible=true;B3.pulseM.scale.setScalar(.9);DR.core.material.color.setHex(0x6ad8ff);B.tone('sine',220,60,.6,.08);SHK=.12;if(!B3.pTip){B3.pTip=1;B.tip('❄️ 냉기 파동! 바닥을 타고 오는 고리는 점프로 넘어요',2400)}}}}
function b3Valve(i){const v=B3.valves[i];if(!v||v.shut||!B3.shield)return;v.shut=1;v.wm.color.setHex(0x3ae36a);v.fr.visible=false;if(v.bm)v.bm.visible=v.rg.visible=false;v.w.rotation.z+=Math.PI;sfx('door');B.tone('square',300,180,.3,.05);hitSpark(X(v.x),DR.DY+1.3,v.z,0x9fe8ff);smokeFx(X(v.x),DR.DY+1.4,v.z,0xe8fbff,.8);
 const n=B3.valves.filter(o=>o.shut).length;floatTxt(X(v.x),DR.DY+2.4,v.z,`🔧 ${n}/4`,'#3ae36a',1);
 if(n<4){B.tip(`🔧 냉각 밸브 ${n}/4 잠금 — Z-01이 흔들려요!`,1600);if(DR.core)DR.core.material.opacity=.75-n*.12;if(DF&&DF.kind==='b3'&&n===2)B.tip('🕴️ 장 실장: 「그 밸브에서 손 떼!」',1800);return}
 B3.shield=false;B3.pulse=null;if(B3.pulseM)B3.pulseM.visible=false;const d=DF;SHK=.6;slowT=Math.max(slowT||0,.7);flashFx(X(102),DR.DY+2,-50,7,0xffffff);ringFx(X(102),DR.DY,-50,9,.7,0x9fe8ff);ringFx(X(102),DR.DY,-50,6,.5,0xff5a3a);B.tone('sawtooth',80,40,1,.1);nz(1,3000,200,1,.1);
 if(DR.core){DR.core.material.color.setHex(0xff5a3a)}
 if(d&&d.kind==='b3'){d.stun=3.5;d.act=null;d.wind=0;if(d.shM)d.shM.visible=false;floatTxt(d.x,DR.DY+2.5,d.z,'💥 보호막 붕괴!','#ffd23a',1)}B.tip('💥 Z-01 과부하! 장 실장의 냉기 보호막이 깨졌다 — 지금이야!',2600)}
function b3Hit(d,dmg){if(d.ko)return;if(d.k==='jang'&&B3.shield){d.flinch=0;d.kvx=d.kvz=0;hitSpark(d.x,DR.DY+1.3,d.z,0x9fe8ff);B.tone('triangle',2000,1600,.08,.05);floatTxt(d.x,DR.DY+2.3,d.z,'❄️ 보호막!','#9fe8ff');if(!b3Hit.t||performance.now()-b3Hit.t>2500){b3Hit.t=performance.now();B.tip('🛡️ 안 통해요! 노란 빛기둥의 🔧 냉각 밸브 4개를 먼저 잠가요 (B 또는 펀치)',2200)}return}
 if(d.stun>0)dmg*=1.5;d.hp-=dmg;mbBar(d);if(d.hp<=0)b3Ko(d)}
function b3Ko(d){d.ko=1;d.frz=99;d.act=null;d.wind=0;slowT=Math.max(slowT||0,1);SHK=.45;ffShow('K.O.','ko',1500);B.tone('sine',90,30,.9,.18);flashFx(d.x,DR.DY+1,d.z,4,0xffffff);ringFx(d.x,DR.DY,d.z,4,.5,0x9fe8ff);b3Clear();
 setTimeout(()=>{if(DF!==d)return;PZ.remove(d.g);DF=null;mbBar(null);S.sk.run=(S.sk.run||0)+40;
  if(d.k==='frost'){S.q.b3f=1;B3.ph=0;saveS();say(null,[['🥶','서리 대장','크윽… 영하 40도에서 땀이 나다니… 처음이군.'],['🕴️','장 실장','쓸모없는 놈. 결국 내가 직접 나서야 하나.'],['🕴️','장 실장','Z-01, 방어 모드. …이 「심장」이 뛰는 한, 넌 나한테 손끝 하나 못 대.',[['⚔️ 장 실장과 붙는다',()=>b3Start()]]]])}
  else b3End()},2200)}
function b3Lose(){const d=DF;if(d){PZ.remove(d.g);DF=null;mbBar(null)}b3Clear();B3.shield=false;B3.ph=0;
 setTimeout(()=>fadeDo('🥶 얼어붙은 바닥에서 간신히 정신을 차렸어요','',()=>{pl.x=X(102);pl.y=DR.DY+.05;pl.z=-44.4;pl.vy=0;S.hp=Math.max(S.hp,60);saveS();setTimeout(()=>B.tip(`⚔️ 입구의 「결전 다시」로 재도전 — ${S.q.b3f?'장 실장부터':'서리 대장부터'} 시작해요`,3000),600)},900),600)}
function b3Act(d,dt,dd,dx,dz,face){const A=d.act,u=d.g.userData,DY=DR.DY;A.t+=dt;const k1=Math.min(1,dt*16),front=()=>{const fx=Math.sin(d.ry),fz=Math.cos(d.ry);return(fx*dx+fz*dz)/dd>.35};
 const end=()=>{d.act=null;d.wind=0;d.warn.visible=false;d.cd=(d.ph2?.65:1)*d.T.cd+Math.random()*.6};
 if(A.k==='swing'){if(A.t<.62){face(8);d.wind=.62-A.t;d.warn.visible=true;setPose(u,{sR:-2.9,eR:-.3,sL:-.6,crx:-.15,hR:-.2,kR:.3},k1);return}
  if(!A.hit){A.hit=1;d.wind=0;d.warn.visible=false;slashArc(d.x,DY+1.2,d.z,d.ry,2.8,0x9fe8ff,false,1);B.tone('sawtooth',300,120,.2,.06);if(dd<d.reach+.35&&front()){hitSpark(pl.x,pl.y+1.2,pl.z,0x9fe8ff);hurt(d.dmg,d.k==='frost'?'🥶 서리 대장의 얼음 곤봉!':'🕴️ 장 실장의 냉동 곤봉!','thug');SHK=.25}}
  setPose(u,{sR:.8,eR:-.1,crx:.3,hL:-.4,kL:.4},k1);if(A.t>1.05)end();return}
 if(A.k==='spike'){if(A.t<.55){face(6);d.wind=.55-A.t;setPose(u,{sR:-2.8,sL:-2.8,eR:-.2,eL:-.2,crx:-.2},k1);return}
  if(!A.go){A.go=1;d.wind=0;setPose(u,{sR:.6,sL:.6,crx:.45,kL:.5,kR:.5,py:-.1},1);SHK=.15;crackFx(d.x,DY+.05,d.z);const fx=dx/dd,fz=dz/dd;for(let i=0;i<5;i++){const r=1.6+i*1.45;b3Warn(d.x+fx*r,d.z+fz*r,.95,.75+i*.14,0x9fe8ff,o=>b3Spikes(o.x,o.z,o.r,11,'🧊 얼음 가시가 솟아올랐어요!'))}}
  if(A.t>1)end();return}
 if(A.k==='slide'){if(A.t<.55){face(10);d.wind=.55-A.t;d.warn.visible=true;setPose(u,{crx:.5,kL:.8,kR:.8,py:-.2,sR:-1,sL:-1},k1);A.fx=dx/dd;A.fz=dz/dd;return}
  d.wind=0;d.warn.visible=false;const ox=d.x,oz=d.z;safeMove(d,A.fx*13*dt,A.fz*13*dt);setPose(u,{crx:.6,sR:-1.6,sL:-1.6,hL:-.6,kL:.6},k1);if((A.st=(A.st||0)-dt)<=0){A.st=.05;smokeFx(d.x,DY,d.z,0xe8fbff,.3)}
  if(!A.hit&&dd<1.5){A.hit=1;hurt(15,'🛷 빙판 돌진에 들이받혔어요!','thug');if(!pl.guard){kbPush(pl,A.fx*2,A.fz*2);pl.vy=6;pl.g=false}SHK=.35}
  const mv=Math.hypot(d.x-ox,d.z-oz);if(mv<13*dt*.3&&A.t>.62){d.act=null;d.stun=1.6;SHK=.4;crackFx(d.x+A.fx*.8,DY+.2,d.z+A.fz*.8);ringFx(d.x,DY,d.z,3,.4,0x9fe8ff);floatTxt(d.x,DY+2.6,d.z,'💥 빈틈!','#ffd23a',1);B.tip('💥 서리 대장이 벽에 쾅! 지금이 기회!',1300);d.cd=1.2;return}
  if(A.t>1.9)end();return}
 if(A.k==='bliz'){face(4);d.wind=Math.max(0,1-A.t);setPose(u,{sR:-3,sL:-3,crx:-.3,hx:-.4},k1);if((A.n||0)<3&&A.t>.35+(A.n||0)*.45){A.n=(A.n||0)+1;b3Warn(pl.x,pl.z,1.6,1,0xbff4ff,o=>b3Spikes(o.x,o.z,o.r,13,'🌨️ 눈보라 얼음 기둥!'))}if(A.t>1.8)end();return}
 if(A.k==='combo'){if(A.t<.34){face(10);d.wind=.34-A.t;d.warn.visible=true;setPose(u,{sR:-2.2,eR:-.6,crx:-.1},k1);return}d.wind=0;d.warn.visible=false;A.n=A.n||0;
  if(A.t>=[.36,.62][A.n]&&A.n<2){A.n++;face(20);safeMove(d,dx/dd*.7,dz/dd*.7);slashArc(d.x,DY+1.1,d.z,d.ry,2.3,0x6ad8ff,false,A.n===1?1:-1);B.tone('triangle',1400,700,.1,.05);if(dd<d.reach+.4&&front()){hitSpark(pl.x,pl.y+1.2,pl.z,0x6ad8ff);hurt(d.dmg,'🕴️ 장 실장의 2연타!','thug')}}
  setPose(u,A.n===1?{sR:.7,crx:.25}:{sR:-1.2,sRz:.8,crx:.2},k1);if(A.t>.95)end();return}
 if(A.k==='dash'){face(12);if(A.t<.36){safeMove(d,dx/dd*11*dt,dz/dd*11*dt);setPose(u,{crx:.35,sR:-1,sL:.4},k1);if((A.st=(A.st||0)-dt)<=0){A.st=.05;smokeFx(d.x,DY,d.z,0x2a2a32,.3)}return}d.act={k:'combo',t:.34};return}
 if(A.k==='nade'){if(A.t<.45){face(8);d.wind=.45-A.t;setPose(u,{sL:-2.6,eL:-.4,crx:-.15},k1);return}if(!A.go){A.go=1;d.wind=0;b3Warn(pl.x,pl.z,1.8,1.05,0x6ad8ff,o=>{flashFx(o.x,DY+.6,o.z,3,0x9fe8ff);smokeFx(o.x,DY,o.z,0xe8fbff,1);b3Spikes(o.x,o.z,o.r,11,'💣 Z 냉동탄 폭발!')});B.tone('square',900,500,.12,.04)}setPose(u,{sL:.6,crx:.2},k1);if(A.t>.8)end();return}
 end()}
function b3Tick(d,dt){const DY=DR.DY,u=d.g.userData,dx=pl.x-d.x,dz=pl.z-d.z,dd=Math.hypot(dx,dz)||.01;b3FxTick(dt);if(d.k==='jang')b3CoreTick(d,dt);
 if(d.shM&&d.shM.visible){d.shM.material.opacity=.18+Math.sin(performance.now()/200)*.06}
 if(d.stun>0){d.stun-=dt;d.warn.visible=false;setPose(u,{crx:.45,hx:.5,sL:.3,sR:.3,kL:.7,kR:.7,py:-.2},Math.min(1,dt*8));d.g.position.set(d.x,DY,d.z);return}
 if(d.flinch>0){d.flinch-=dt;if(!d.act||d.wind<=0){d.act=null;d.wind=0;d.warn.visible=false;setPose(u,{crx:-.35,hx:-.3,sL:-.5,sR:-.5},Math.min(1,dt*14));d.g.position.set(d.x,DY,d.z);return}}
 const face=k=>{d.ry=Math.atan2(dx,dz);d.g.rotation.y=lerpAng(d.g.rotation.y,d.ry,Math.min(1,dt*k))};
 if(!d.ph2&&d.hp<=d.max/2){d.ph2=1;d.sp*=1.2;ringFx(d.x,DY,d.z,5,.6,0x9fe8ff);flashFx(d.x,DY+1.2,d.z,4,0xe8fbff);SHK=.35;B.tone('sawtooth',90,60,.6,.07);B.tip(d.k==='frost'?'💢 서리 대장: 「몸이 좀 데워지는군. 이제 진짜 눈보라다!」':'💢 장 실장: 「정장에 흠집을 내다니. 각오해.」',2200)}
 if(d.act){b3Act(d,dt,dd,dx,dz,face);d.g.position.set(d.x,DY,d.z);return}
 d.cd-=dt;face(6);let walk=0;if(dd>d.reach*.8){safeMove(d,dx/dd*d.sp*dt,dz/dd*d.sp*dt);walk=1}d.ph+=dt;setPose(u,walkPose(d.ph*8,walk,false,d.ph),Math.min(1,dt*10));d.g.position.set(d.x,DY,d.z);
 if(d.cd>0)return;const r=Math.random(),near=dd<d.reach+.4;let k;
 if(d.k==='frost')k=near?(r<.6?'swing':'spike'):d.ph2&&r<.35?'bliz':dd>4&&r<.65?'slide':'spike';
 else k=near?(r<.75?'combo':'nade'):r<.5?'dash':'nade';
 d.act={k,t:0}}
function b3End(){B3.dead=true;B3.ph=3;B3.shield=false;const q=S.q;q.st3clear=1;S.stage=Math.max(S.stage||0,4);if(!has('ctrl'))addItem('ctrl',1,true);if(DR.core){DR.core.material.color.setHex(0x3a4450);DR.core.material.opacity=.35}saveS();
 say(null,[['🕴️','장 실장','크윽… 박사님의 「심장」을… 멈추다니…'],['🕴️','장 실장','늦었어. 이건 세 개 중 하나일 뿐이야. 남은 둘이 이 도시를 얼려 버릴 거다…'],['🧊','Z-01 제어 코어','지지직… 냉각 정지. 코어가 분리되며 손바닥만 한 부품이 툭 떨어진다.'],['🙂','나','제어기 부품… 이걸 모으면 닥터 제로의 장치를 멈출 수 있어.'],
  ['📡','무전기 너머 윤 순경','들려요?! 공사장에서 냉기 경보가 터졌다고 해서 지원 요청했어요. 지금 내려갑니다!'],['🙂','나','(뒤에서 얼음이 갈라지는 소리… 정문 쪽은 이미 막혔어. 저 철창, 처음 엿듣던 그 철창이다!)',[['🔓 철창 걸쇠를 풀고 할렘 배수로로 탈출',()=>b3Escape()]]]])}
function b3Escape(){SHK=.3;sfx('door');B.tone('square',220,120,.3,.06);fadeDo('🔓 철컥— 엿듣던 그 철창의 걸쇠를 안쪽에서 풀었다. 할렘 배수로를 따라 밖으로…','',()=>{B3D.esc=1;b3Epilogue()},1200)}
function b3Epilogue(){const m=S.t%1440;passTime(((m<420?420:1860)-m));fadeDo('🚓 사이렌 소리… 날이 밝아 온다','',()=>{B3.on=false;if(B3D.esc){B3D.esc=0;pl.x=X(119);pl.y=0;pl.z=-37.4;pl.vy=0;pl.ry=0;B.P.yaw=Math.PI}else{pl.x=X(-29);pl.y=0;pl.z=-25.6;pl.vy=0;pl.ry=0;B.P.yaw=Math.PI}DR.in=false;drawHud();saveS();
 setTimeout(()=>say(NP.yn,[['👮','윤 순경','장 실장이랑 하청 경비들, 전부 연행했어요. …솔직히 혼자서 여기까지 해낼 줄은 몰랐어요.'],['👮','윤 순경','봉 대리는 도망쳤지만 장부랑 설계도면 충분해요. 이제 경찰도 정식으로 움직일 수 있어요.'],['🙂','나','할렘 사람들 돈으로 돌린 설비였어요. 텐트촌 사람들 빚도 꼭 밝혀 주세요.'],
  ['📺','어나더 시티 뉴스 속보','지하차도 공사장 지하에서 불법 냉동 설비가 발견됐습니다. 경찰은 제로냉동설비 관계자를 긴급 체포했습니다.'],['📺','전광판','지지직… 화면이 하얗게 얼어붙는다.'],['🧪','Dr. ZERO','…쥐새끼가 심장 하나를 멈췄다고? 훌륭해. 아주 훌륭해.'],['🧪','Dr. ZERO','하지만 남은 날짜는 그대로다. 내 연구소로 와라. 진짜 실험을 보여 주지.'],
  ['🙂','나','기다려, 닥터 제로. 다음은 네 연구소다.',[['🏁 3스테이지 클리어!',()=>b3Clear3()]]]]),700)},1200)}
function b3Clear3(){sfx('item');[523,659,784,1047].forEach((f,i)=>B.tone('square',f,f,.18,.05,i*.13));ask('🎉 3스테이지 클리어!',`「지하차도 공사장 · 차가운 심장」<br>🧊 제어기 부품 1/3 · 남은 날 D-${Math.max(0,100-dayIdx())}<br><br>4스테이지 「닥터 제로 연구시설」은 다음 업데이트에서 열려요.`,[['광장에서 계속 지내기',null]])}
// 🕳️ v401: 할렘 배수로 — 폐호텔 옆 골목 철문 → 물 찬 배수로 → 철창 너머 지하차도 공사장 B-3
const DR={in:false,G:null,core:null,DY:200};
function buildDrain(){const DY=DR.DY,G=new THREE.Group();G.userData.dyn=1;G.visible=false;PZ.add(G);DR.G=G;const L=[],bx=(w,h,d,c,x,y,z)=>L.push([w,h,d,c,X(x),y,z]);
 const sol=(a,b,c,d,e,f)=>{PB(a,b,c,d,e,f,M.dark,{dyn:1}).visible=false};
 // 골목 철문 (폐호텔 동쪽 골목 끝)
 // 🕳️ v436: 석조 아치 배수구 + 녹슨 쇠창살 (쪽문 · 자물쇠) + 안쪽 희미한 불빛 + 흘러나오는 물길 (지상 — PZ에 직접)
 {const DL=[],bx=(w,h,d,c,x,y,z)=>DL.push([w,h,d,c,X(x),y,z]),cx=119,R0=1.02,cy=1.9,zf=-40.62;
  bx(2.9,.22,.9,0x5e5a52,cx,.11,-40.75);
  for(const sx of[-1,1]){for(let k=0;k<6;k++)bx(.42,.32,.82,k%2?0x6a665e:0x76726a,cx+sx*(R0+.2),.16+k*.32,-40.8)}
  for(let k=0;k<=12;k++){const a=Math.PI*k/12,r=R0+.2;bx(.46,.34,.84,k%2?0x6a665e:0x7a766e,cx+Math.cos(a)*r,cy+Math.sin(a)*r,-40.8)}
  bx(.5,.44,.86,0x8a867c,cx,cy+R0+.22,-40.78);
  for(let x=cx-R0+.1;x<=cx+R0-.08;x+=.205){const top=cy+Math.sqrt(Math.max(0,R0*R0-(x-cx)*(x-cx)))-.05;bx(.055,top,.055,0x2e2620,x,top/2,zf)}
  for(const y of[.32,1.2,1.88])bx(2*R0-.04,.08,.05,0x5a3420,cx,y,zf+.03);bx(.07,2.1,.07,0x241c16,cx+.02,1.05,zf+.02);bx(.07,1.5,.07,0x241c16,cx+R0-.12,.75,zf+.02);bx(R0-.14,.07,.06,0x3a2a1e,cx+R0/2,1.5,zf+.03);
  bx(.36,.3,.08,0x6a5a40,cx+.28,.78,zf+.07);bx(.08,.12,.03,0x111111,cx+.28,.76,zf+.12);bx(.18,.22,.08,0x8a8270,cx+.1,1.02,zf+.1);bx(.12,.07,.1,0x4a4232,cx+.1,1.16,zf+.1);
  for(const[x,y,h]of[[cx-1.05,.6,.8],[cx+1.08,.5,.9],[cx-.5,2.9,.3],[cx+.55,2.85,.36]])bx(.06,h,.02,0x7a4a26,x,y,-40.37);
  for(const x of[cx-1.2,cx+1.2])bx(.42,.2,.84,0x3a5a2a,x,.24,-40.78);
  bx(.9,.03,3.3,0x1c3a3a,cx,.025,-39.1);wetPlane(PZ,.9,3.3,X(cx),.045,-39.1,0x16302c,.8);for(let z=-40.3;z<-37.6;z+=.45)bx(.45,.012,.07,0x6a9a98,cx+((Math.round(z*13))%3)*.08-.08,.045,z);bx(.55,.02,1,0x2f5250,cx,.04,-40.2);
  bx(1.2,.03,.85,0x2a2c30,cx,.04,-37.2);for(let i=0;i<6;i++)bx(.06,.035,.8,0x15171a,cx-.45+i*.18,.05,-37.2);
  const dm=partMesh(DL);dm.userData.dyn=1;PZ.add(dm);
  const ct=cvTex(128,192,(c,W,H)=>{c.clearRect(0,0,W,H);c.save();c.beginPath();c.moveTo(0,H);c.lineTo(0,H*.4);c.arc(W/2,H*.4,W/2,Math.PI,0);c.lineTo(W,H);c.closePath();c.clip();const g=c.createRadialGradient(W*.42,H*.55,4,W*.5,H*.55,W*.95);g.addColorStop(0,'rgba(255,170,80,.95)');g.addColorStop(.18,'rgba(190,110,50,.85)');g.addColorStop(.5,'rgba(50,30,20,1)');g.addColorStop(1,'rgba(6,6,8,1)');c.fillStyle=g;c.fillRect(0,0,W,H);
   c.fillStyle='rgba(0,0,0,.35)';for(let k=0;k<6;k++)c.fillRect(W*.15+k*W*.13,H*.3,3,H*.7);c.fillStyle='rgba(255,140,60,.9)';c.fillRect(W*.36,H*.42,4,14);c.restore()});
  const bk=new THREE.Mesh(new THREE.PlaneGeometry(2*R0+.02,cy+R0+.02),new THREE.MeshBasicMaterial({map:ct,transparent:true}));bk.position.set(X(cx),(cy+R0)/2,-40.9);bk.userData.dyn=1;PZ.add(bk)}
 // 배수로 터널 (x 99~105, z -40~-12)
 bx(6,.5,30,0x3a4038,102,DY-.25,-26);bx(2.2,.06,30,0x2a4a48,102,DY+.03,-26);for(let z=-39;z<-12;z+=2.6)bx(2.2,.03,.4,0x4a7a74,102,DY+.07,z);
 for(const x of[99,105]){bx(.4,4.4,30,0x4a4e48,x,DY+2.2,-26);for(let z=-38;z<-13;z+=3.3)bx(.42,.5+((z*7)&1)*.3,1.2,0x3a5a32,x,DY+.4,z);bx(.2,.2,30,0x7a5a3a,x+(x<102?.35:-.35),DY+3.2,-26)}
 bx(6.4,.4,30,0x343832,102,DY+4.4,-26);for(let z=-38;z<-12;z+=4)bx(6,.3,.4,0x2a2e2a,102,DY+4.1,z);bx(6,4.4,.4,0x343832,102,DY+2.2,-11.8);
 sol(98.6,DY-.5,-41,105.4,DY,-11.6);sol(98.6,DY,-41,99.2,DY+5,-11.6);sol(104.8,DY,-41,105.4,DY+5,-11.6);sol(98.6,DY,-12,105.4,DY+5,-11.6);
 // 철창 (z -40) — 안쪽 걸쇠로 잠김
 for(let x=99.4;x<104.8;x+=.42)bx(.08,4,.08,0x5a5a62,x,DY+2,-40);for(const y of[.4,2,3.6])bx(6,.1,.1,0x5a5a62,102,DY+y,-40);bx(.3,.4,.25,0x8a8f99,102,DY+1.6,-40.25);sol(98.6,DY,-40.2,105.4,DY+5,-39.9);
 // B-3 제한구역 (철창 너머)
 bx(16,.4,14,0xcfe3f0,102,DY-.2,-47.4);bx(16,6,.4,0x8aa0b4,102,DY+3,-54.4);bx(.4,6,14,0x8aa0b4,94,DY+3,-47.4);bx(.4,6,14,0x8aa0b4,110,DY+3,-47.4);bx(16,.4,14,0x6a7a8a,102,DY+6,-47.4);
 for(let i=0;i<9;i++)bx(.6+((i*5)%3)*.3,.04,.5,0xf2f8fc,95.5+i*1.7,DY+.02,-41.5-((i*3)%5));
 for(const[x,z]of[[96.4,-50],[96.4,-46],[107.6,-50]]){bx(2.6,2.6,3.6,0xe8eef4,x,DY+1.3,z);bx(2.62,.2,3.62,0xb8c8d8,x,DY+2.5,z);bx(.06,1,1,0x2a6ac8,x+(x<102?1.32:-1.32),DY+1.5,z)}
 bx(3.4,.3,3.4,0x5a6a7a,102,DY+.15,-50);bx(.5,5,.5,0x9aa8b8,99.8,DY+2.5,-52);bx(.5,5,.5,0x9aa8b8,104.2,DY+2.5,-52);
 // 🕳️ v439: 배수로 출구 — 안쪽에서 본 석조 아치 · 쇠창살 · 쪽문 (바깥 골목 배수구와 같은 모양)
 {const cx=102,R0=1.02,cy=1.9,zi=-12.25,zb=-12.12;
  for(let x=99.2;x<=104.8;x+=.6)for(let y=0;y<4.4;y+=.4){const dx=x-cx,inA=Math.abs(dx)<R0+.45&&(y<cy||Math.hypot(dx,y-cy)<R0+.45);if(!inA)bx(.58,.38,.12,((x*7+y*3)|0)%3?0x40443e:0x4a4e46,x,DY+y+.2,-12.04)}
  for(const sx of[-1,1])for(let k=0;k<6;k++)bx(.42,.32,.5,k%2?0x5e5a52:0x6a665e,cx+sx*(R0+.2),DY+.16+k*.32,zi);
  for(let k=0;k<=12;k++){const a=Math.PI*k/12,r=R0+.2;bx(.46,.34,.52,k%2?0x5e5a52:0x6e6a62,cx+Math.cos(a)*r,DY+cy+Math.sin(a)*r,zi)}
  bx(.5,.44,.54,0x7a766c,cx,DY+cy+R0+.22,zi-.01);
  for(let x=cx-R0+.1;x<=cx+R0-.08;x+=.205){const top=cy+Math.sqrt(Math.max(0,R0*R0-(x-cx)*(x-cx)))-.05;bx(.055,top,.055,0x2e2620,x,DY+top/2,zb)}
  for(const y of[.32,1.2,1.88])bx(2*R0-.04,.08,.05,0x5a3420,cx,DY+y,zb-.03);
  bx(.07,2.1,.07,0x241c16,cx-.02,DY+1.05,zb-.03);bx(.07,1.5,.07,0x241c16,cx+R0-.12,DY+.75,zb-.03);bx(R0-.14,.07,.06,0x3a2a1e,cx+R0/2,DY+1.5,zb-.04);
  bx(.36,.3,.08,0x5a4a34,cx+.28,DY+.78,zb-.08);bx(.06,.18,.1,0x8a8270,cx+.12,DY+.8,zb-.1);bx(.12,.05,.05,0x3a3a3a,cx+.46,DY+.88,zb-.1);
  for(const[x,y,h]of[[cx-1.05,.6,.8],[cx+1.08,.5,.9],[cx-.6,2.9,.4],[cx+.5,2.8,.45]])bx(.06,h,.02,0x6a4022,x,DY+y,zi-.27);
  for(const x of[cx-1.25,cx+1.25])bx(.46,.28,.54,0x2e4a24,x,DY+.2,zi);for(const[x,y]of[[cx-1.3,2.4],[cx+1.25,3.1],[cx-.2,3.3]])bx(.3,.16,.1,0x3a5a2a,x,DY+y,zi-.28);
  bx(2.1,.16,.8,0x55524a,cx,DY+.08,-12.6);bx(.9,.04,1.6,0x2a4a48,cx,DY+.17,-12.9);for(const z of[-12.4,-12.8])bx(.5,.02,.06,0x8ac8c0,cx-.1,DY+.2,z)}
 wetPlane(G,2.2,30,X(102),DY+.075,-26,0x16302c,.82);wetPlane(G,5.6,30,X(102),DY+.012,-26,0x1a221f,.32);dustMotes(G,260,X(99.3),X(104.7),DY+.2,DY+4,-40,-12.5,0x9fe0c8,.05);
 const m=partMesh(L);G.add(m);G.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false}});
 {const R0=1.02,cy=1.9,c=document.createElement('canvas');c.width=192;c.height=288;const t=new THREE.CanvasTexture(c);DR.exitTex={c,t};drainExitDraw(false);
  const bk=new THREE.Mesh(new THREE.PlaneGeometry(2*R0+.02,cy+R0+.02),new THREE.MeshBasicMaterial({map:t,transparent:true}));bk.position.set(X(102),DY+(cy+R0)/2,-12.03);bk.rotation.y=Math.PI;G.add(bk);
  const el=new THREE.PointLight(0xdfeaff,1.1,7,1.6);el.position.set(X(102),DY+1.6,-12.8);G.add(el);DR.exitL=el;
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(3,3.4),new THREE.MeshBasicMaterial({color:0xeaf2ff,transparent:true,opacity:.08,depthWrite:false}));gl.position.set(X(102),DY+1.6,-12.35);gl.rotation.y=Math.PI;G.add(gl);DR.exitG=gl}
 G.add(sign('🚪 출구','폐호텔 옆 골목',X(102),DY+3.75,-12.42,Math.PI,1.6,.4,'#1a1a1e','#f2d040'));
 const core=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,3.4,20),new THREE.MeshBasicMaterial({color:0x6ad8ff,transparent:true,opacity:.75}));core.position.set(X(102),DY+2,-50);G.add(core);DR.core=core;
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.4,.12,8,24),new THREE.MeshBasicMaterial({color:0xe8f8ff}));ring.rotation.x=Math.PI/2;ring.position.set(X(102),DY+3.8,-50);G.add(ring);
 G.add(sign('B-3','제한구역 · 제로냉동설비',X(102),DY+4.8,-54.1,0,4,1.1,'#c8323a','#ffffff'));G.add(sign('Z',null,X(96.4),DY+1.5,-48.15,0,1,1,'#e8eef4','#2a6ac8'));
 for(const[x,z,c,d]of[[102,-26,0x7affc8,14],[102,-36,0x7affc8,12],[102,-47,0x6ad8ff,26]]){const l=new THREE.PointLight(c,1.4,d,1.4);l.position.set(X(x),DY+3.6,z);G.add(l)}
 // 장 실장 · 흰 방한복 경비
 for(const[x,z,ry,lk,sc]of[[102.6,-45.2,Math.PI*.85,{skin:0xe8c0a0,hair:0x111111,hs:'short',top:0x2a2a32,topStyle:'coat',bot:0x1a1a22,shoe:0x111111,glasses:1},1.05],[100.4,-44.6,Math.PI*.2,{skin:0xd8a27a,hair:0x222222,top:0xe8eef4,topStyle:'coat',bot:0xc8d0d8,shoe:0x8a8f99,cap:0xe8eef4},1],[105,-47,-Math.PI*.4,{skin:0xc89070,hair:0x111111,top:0xe8eef4,topStyle:'coat',bot:0xc8d0d8,shoe:0x8a8f99,cap:0xe8eef4},1]]){const g=mkPerson(lk);g.scale.setScalar(sc);g.position.set(X(x),DY,z);g.rotation.y=ry;G.add(g);(DR.figs=DR.figs||[]).push(g)}
 interact(X(119),0,-39.6,1.6,'🗝️ 배수로 철문',()=>drainDoor(),{pz:1,cond:()=>!DF&&pl.y<5});PZ.add(sign('⚠ 배수로 관리구역','관계자 외 출입금지',X(119),3.5,-40.42,0,1.9,.42,'#f2c230','#1a1a1a'));
 {const pm=LMAT({color:0x5a5e64}),post=(x,z,h)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.12,h,.12),pm);m.position.set(X(x),h/2,z);PZ.add(m);const b=new THREE.Mesh(new THREE.BoxGeometry(.3,.08,.3),pm);b.position.set(X(x),.04,z);PZ.add(b)};
  for(const[x,z,t,sb,ry]of[[DSP[0][0],DSP[0][1],'⬅ 배수로','골목 안쪽 40m · 막다른 길',-Math.PI/2],[DSP[1][0],DSP[1][1],'⬆ 배수로','20m 앞 · 철문',0],[DSP[2][0],DSP[2][1],'⬆ 배수로','바로 앞',0]]){post(x,z,2.7);PZ.add(sign(t,sb,X(x)+(ry?-.08:0),2.45,z+(ry?0:.08),ry,1.5,.48,'#1d4f86','#ffffff'))}}
 interact(X(102),DY,-13.2,1.6,'🚪 철창 쪽문 열고 골목으로 나가기',()=>drainExit(),{pz:1});
 interact(X(102),DY,-39.2,1.8,'👀 철창 너머를 엿본다',()=>drainPeek(),{pz:1})}
function drainDoor(){if(!has('dkey')){say(null,[['🚪','녹슨 철문','두꺼운 자물쇠가 걸려 있다. 「관계자 외 출입 금지 — 제로냉동설비」'],['🙂','나','(폐호텔 뒤 배수로… 크로우가 지킨다던 곳이 여긴가?)']]);return}
 fadeDo('🗝️ 끼이익… 녹슨 철문 너머 배수로로 내려갔어요','',()=>{{const h=hourNow();drainExitDraw(h>=19||h<6)}pl.x=X(102);pl.y=DR.DY+.05;pl.z=-14.2;pl.vy=0;pl.ry=Math.PI;B.P.yaw=0;DR.in=true;sfx('door');saveS();setTimeout(()=>B.tip('🕳️ 발목까지 차가운 물… 저 끝에서 희미한 파란 빛이 새어 나와요',2600),600)},900)}
function drainExitDraw(night){const E=DR.exitTex;if(!E)return;const c=E.c.getContext('2d'),W=192,H=288,cy0=H*.354;c.clearRect(0,0,W,H);c.save();c.beginPath();c.moveTo(0,H);c.lineTo(0,cy0);c.arc(W/2,cy0,W/2,Math.PI,0);c.lineTo(W,H);c.closePath();c.clip();
 const vx=W*.52,vy=H*.6,sk=c.createLinearGradient(0,0,0,vy);if(night){sk.addColorStop(0,'#0a1020');sk.addColorStop(1,'#243050')}else{sk.addColorStop(0,'#fbfdff');sk.addColorStop(1,'#bcd8f2')}c.fillStyle=sk;c.fillRect(0,0,W,H);
 c.fillStyle=night?'#2a2a30':'#8a8a8e';c.beginPath();c.moveTo(0,H);c.lineTo(vx-14,vy);c.lineTo(vx+14,vy);c.lineTo(W,H);c.fill();
 c.strokeStyle=night?'#3a3a42':'#a2a2a6';c.lineWidth=1;for(let k=1;k<9;k++){const y=vy+(H-vy)*Math.pow(k/9,1.8);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
 for(const sd of[-1,1]){const x0=sd<0?0:W;c.fillStyle=night?'#3a1e18':'#8a4a36';c.beginPath();c.moveTo(x0,0);c.lineTo(vx+sd*14,vy-H*.32);c.lineTo(vx+sd*14,vy);c.lineTo(x0,H);c.fill();
  c.fillStyle=night?'rgba(255,200,120,.75)':'rgba(40,40,60,.55)';for(let k=0;k<5;k++){const f=k/5,x=x0+(vx+sd*14-x0)*f,w=(1-f)*16+2,y1=(vy-H*.32)*f,y2=H+(vy-H)*f;for(let j=0;j<3;j++)c.fillRect(x-w/2*sd*0,y1+(y2-y1)*(.12+j*.22),Math.max(2,w*.5)*(sd<0?1:-1),(y2-y1)*.1)}}
 c.fillStyle=night?'#1a1a1e':'#6a6a70';c.fillRect(vx-12,vy-H*.32,24,H*.32);
 if(night){const g=c.createRadialGradient(W*.3,H*.45,2,W*.3,H*.45,60);g.addColorStop(0,'rgba(255,210,140,.9)');g.addColorStop(1,'rgba(255,180,90,0)');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#ffe2a8';c.fillRect(W*.3-3,H*.44,6,5)}
 else{const g=c.createRadialGradient(vx,vy-20,4,vx,vy-20,W*.9);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
 c.fillStyle='rgba(0,0,0,.25)';c.fillRect(0,H*.9,W,H*.1);c.restore();E.t.needsUpdate=true;
 if(DR.exitL){DR.exitL.color.setHex(night?0xffc070:0xdfeaff);DR.exitL.intensity=night?.55:1.1}if(DR.exitG)DR.exitG.material.color.setHex(night?0xffd090:0xeaf2ff)}
function drainExit(){sfx('door');B.tone('square',180,120,.3,.04);fadeDo('🚪 끼이익… 철창 쪽문을 밀고 폐호텔 옆 골목으로 나왔어요','',()=>{pl.x=X(119);pl.y=0;pl.z=-38.6;pl.vy=0;pl.ry=0;B.P.yaw=Math.PI;DR.in=false;saveS()},700)}
const DSP=[[117.25,-4.3],[117.35,-19],[117.35,-33]];
function drainPeek(){const h=hzS();if(h.drainSeen){say(null,[['🙂','나',S.q.st3clear?'(철창이 활짝 열려 있다) B-3에서 탈출할 때 내가 연 그대로야. 안쪽은 이제 경찰 통제 구역이야.':'(철창을 흔들어 본다) 꿈쩍도 안 해. 걸쇠에 용접 자국까지… 여기로는 절대 못 들어가.'],...(S.q.st3clear?[]:[['🙂','나',has('pass2')?'B-3로 가려면 공사장 안에서 카드키로 철문을 여는 수밖에 없어.':'먼저 냉동트럭이 어디로 가는지 확인해서 윤 순경에게 알리자.']])]);return}
 h.drainSeen=1;saveS();SHK=.15;B.tone('sine',60,50,1.2,.1);
 say(null,[['🙂','나','(철창 틈으로 숨죽이고 엿본다) 하얀 서리가 낀 넓은 공간… 냉동 컨테이너, Z 로고. 그리고 쿵… 쿵… 무언가 뛰는 소리.'],['🕴️','양복 차림의 남자','새벽 3시 반입분은 확인했나?'],['🥶','흰 방한복 경비','네, 장 실장님. 「심장」 냉각 상태 양호합니다.'],['🕴️','장 실장','박사님이 공사 기간을 앞당기라신다. 경찰 쪽은 내가 막을 테니 인부들 입단속이나 해.'],['🙂','나','(장 실장… 크로우가 말한 그 양복쟁이다. 저 파란 기둥이 「차가운 심장」…?)'],['🙂','나','(조심스레 철창을 밀어 보지만) 안쪽 걸쇠로 단단히 잠겨 있어. 여기선 열 수 없어.'],['🙂','나','혼자선 무리야… 저 냉동트럭이 어디서 와서 어디로 들어가는지부터 알아내서 윤 순경에게 알리자.']]);
 setTimeout(()=>{getPop('🕳️','철창 너머 B-3 발견!','이 철창 너머가 「차가운 심장」 · 공사장 안에서 B-3로 가야 해요')},300)}
function htStairs(bx,x0,x1,zb,Y){for(let i=0;i<10;i++){const za=zb-(i+1)*.95,zc=zb-i*.95,h=(i+1)*.5;bx(x1-x0,h,zc-za,i%2?0x5a5a62:0x4a4a52,(x0+x1)/2,Y+h/2,(za+zc)/2);bx(x1-x0+.02,.06,.12,0xc8a040,(x0+x1)/2,Y+h+.03,zc-.06);PB(x0,Y,za,x1,Y+h,zc,M.dark,{dyn:1}).visible=false}
 bx(.08,1,9.6,0x8a6a3a,x0-.04,Y+3,zb-4.8);for(let i=0;i<10;i+=2)bx(.06,1,.06,0x6a4a2a,x0-.04,Y+1+i*.5,zb-i*.95-.4)}
function crowSit(b){if(hzBeat('crow')){b.g.position.y=90;return}b.g.position.y=b.y0;if(b.r.LL)b.r.LL.rotation.x=-1.45;if(b.r.RL)b.r.RL.rotation.x=-1.45;if(b.r.RA)b.r.RA.rotation.x=-.5}
function htGate(){const h=hzS(),G=['🚪','덩치 기도 「곰」'],three=['hook','press','scarlet'].every(hzBeat);if(DF)return;
 if(h.king){say(NP.hb,[[...G,'(허리를 숙이며) 형님, 사무실로 모실까요?',[['🏨 3층 사무실로 간다',()=>htEnter(2,true)],['괜찮아',null]]]]);return}
 if(three){say(NP.hb,[[...G,'…후크, 프레스, 스칼렛까지. 당신 얘기는 위에서도 다 들었소.'],[...G,'크로우 형님이 기다리십니다. 따라오쇼. 아무도 손 안 댈 거요.',[['🏨 3층 사무실로 안내받는다',()=>htEnter(2,true)],['👊 그래도 힘으로 뚫는다 (1층부터 난전)',()=>htBouncer()],['나중에',null]]]]);return}
 if((h.rep||0)<40){say(NP.hb,[[...G,'(팔짱을 끼고 내려다본다) …꺼져. 여긴 크로우 형님 건물이다. 할렘에서 이름도 없는 놈은 계단도 못 밟아.'],['🕶️','할렘','⚔️ 힘으로 뚫으려면 할렘 명성 40 이상 · 또는 후크·프레스·스칼렛을 모두 꺾으면 기도가 안내해 줘요']]);return}
 say(NP.hb,[[...G,'(손가락 관절을 꺾는다) 명성 좀 쌓았다고 크로우 형님을 만나겠다? 위층엔 우리 애들이 득실거린다. 나부터 넘어 봐.',[['👊 힘으로 뚫고 들어간다',()=>htBouncer()],['…돌아간다',null]]]])}
function htBouncer(){const n=NP.hb;if(DF||!n)return;n.fightOff=S.t+60;n.here=false;n.g.visible=false;const g=mkPerson(Object.assign({},n.look,{rig:1}));g.scale.setScalar(1.22);const tg=nameTag('🚪 덩치 기도 「곰」','#ff9a5a');tg.position.y=2.3;g.add(tg);const ww=iconTag('❗');ww.position.y=2.7;ww.visible=false;g.add(ww);PZ.add(g);
 DF={g,c:null,x:n.x,z:n.z,ry:0,hp:16,max:16,atk:1.5,wind:0,ph:0,warn:ww,nm:'덩치 기도 「곰」',ic:'🚪',kind:'thug',ht:1,sp:3,dmg:[12,16],cd:1.6,wt:.7,reach:2.3};B.tip('🚪 덩치 기도: “좋아. 뼈 몇 개는 각오해라!”',2000);enemyBar(DF);sfx('busted')}
function htBouncerWin(d){PZ.remove(d.g);DF=null;if(NP.hb)NP.hb.fightOff=S.t+240;enemyBar(null);hzRep(5,'호텔 기도를 꺾었다');B.tip('🚪 덩치 기도: “크헉… 위, 위에 애들이…”',2200);setTimeout(()=>doorGo(HT.door,()=>htEnter(0,false)),1600)}
function htEnter(fl,guided){const r=HTR[fl];fadeDo(fl===2?'🏨 계단을 올라 꼭대기 사무실로…':'🏨 그랜드 호텔 로비로 들어섰어요… 어둠 속에서 발소리가!','',()=>{pl.x=X((r.x0+r.x1)/2);pl.y=90.05;pl.z=r.z1-1.2;pl.vy=0;pl.ry=Math.PI;B.P.yaw=0;HT.in=true;goFx(false);if(guided){HT.raid=false;HT.stage=5;HT.clr=0}else{HT.raid=true;HT.clr=0;HT.stage=1;HT.wave=0;htCrates();setTimeout(()=>htWave(),1400)}saveS();
  if(fl===2&&!hzBeat('crow'))setTimeout(()=>B.tip('🐦‍⬛ 크로우: “…손님이군. 앉을 자리는 없다.”',2600),600)},900)}
function htFloor(fl){const r=HTR[fl];fadeDo(fl===2?'🛗 띵— 3층 · 꼭대기 사무실':'🛗 띵— 2층 객실 복도','',()=>{pl.x=X((r.x0+r.x1)/2);pl.y=90.05;pl.z=r.z1-1.2;pl.vy=0;pl.ry=Math.PI;B.P.yaw=0;goFx(false);if(fl===1&&HT.stage!==5){HT.stage=3;HT.wave=0;HT.adv=0;setTimeout(()=>htWave(),1200)}else if(fl===1){}else{HT.clr=1;HT.stage=5;HT.raid=false;setTimeout(()=>{if(!hzBeat('crow'))B.tip('🐦‍⬛ 크로우: “…애들을 다 눕혔다고? 들어와.”',2600)},600)}saveS()},800)}
function htExit(){if(HT.raid&&HT.stage<5){say(null,[['🙂','나','지금 나가면 다음엔 기도부터 다시 뚫어야 해… 나갈까?',[['🚪 나간다',htExitGo],['남는다',null]]]]);return}htExitGo()}
function htExitGo(){fadeDo('🚪 호텔 밖 거리로 나왔어요','',()=>{htReset();if(HT.door)HT.door.open=0;pl.x=X(108);pl.y=0;pl.z=-4.6;pl.vy=0;pl.ry=0;B.P.yaw=Math.PI;saveS()},700)}
function htReset(){if(DF&&DF.mb){PZ.remove(DF.g);DF=null;bossBar(null)}HT.raid=false;HT.stage=0;HT.wave=0;gruntsClear();goFx(false);enemyBar(null)}
function htCrates(){for(const c of HTC){c.broken=false;c.eaten=false;c.m.visible=true;if(c.food){HT.G.remove(c.food);c.food=null}}}
function roastChicken(){const g=new THREE.Group(),M_=(c,e)=>LMAT({color:c,emissive:e||0}),S_=(r,m,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);g.add(o);return o};
 const plate=new THREE.Mesh(new THREE.CylinderGeometry(.42,.36,.05,24),M_(0xf4f4f0,0x202020));plate.position.y=.03;g.add(plate);const rim=new THREE.Mesh(new THREE.TorusGeometry(.4,.025,6,24),M_(0xd8d8d0));rim.rotation.x=Math.PI/2;rim.position.y=.06;g.add(rim);
 const skin=M_(0xc8701e,0x3a1600),dark=M_(0x8a4410,0x200a00),hi=M_(0xe8a040,0x402000),bone=M_(0xf6efe0,0x303030);
 S_(.22,skin,0,.2,0,1.15,.78,.95);S_(.15,hi,.02,.3,0,1,.55,.8);S_(.06,dark,-.24,.16,0,1,.8,1);
 for(const sd of[-1,1]){S_(.1,skin,.12,.17,sd*.15,1.2,.9,.9);const lg=new THREE.Mesh(new THREE.CylinderGeometry(.04,.055,.2,8),dark);lg.position.set(.26,.24,sd*.14);lg.rotation.z=-1;lg.rotation.x=sd*.25;g.add(lg);S_(.038,bone,.35,.3,sd*.16,1,1,1);S_(.03,bone,.37,.27,sd*.13,1,1,1);S_(.08,dark,-.02,.17,sd*.2,1.3,.6,.7)}
 for(let i=0;i<3;i++)S_(.03,M_(0x3a8a2a),-.2+i*.2,.07,.3-(i%2)*.6,1.4,.5,1);S_(.04,M_(0xf0e040),.32,.08,-.24,1.4,.6,1);
 const st=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffd8a0,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));st.scale.set(.9,.9,1);st.position.y=.3;g.add(st);
 const steam=[];for(let i=0;i<3;i++){const s2=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffffff,transparent:true,opacity:0,depthWrite:false}));g.add(s2);steam.push(s2)}
 g.onBeforeRender=null;g.userData.tk=t=>{steam.forEach((s2,i)=>{const k=((t*.6+i/3)%1);s2.position.set(Math.sin(i*2+t)*.06,.4+k*.6,0);s2.scale.setScalar(.15+k*.25);s2.material.opacity=.32*Math.sin(k*Math.PI)})};
 g.rotation.y=Math.random()*6;g.scale.setScalar(1.15);return g}
function crateBreak(c){c.broken=true;c.m.visible=false;sfx('thud');B.tone('square',200,90,.12,.06);a3hit(c.x,c.y,c.z,A3.wk,false,'wood');for(let i=0;i<4;i++)floatTxt(c.x+(Math.random()-.5)*.8,c.y+.6+Math.random()*.5,c.z+(Math.random()-.5)*.8,'🪵','#c8a070');
 const f=roastChicken();f.position.set(c.x,c.y,c.z);HT.G.add(f);c.food=f;B.tip('🍗 상자 속에 통닭이! X로 먹으면 HP +40',1800)}
function htSpawn(t,i,n){const T=HTT[t],r=HTR[HT.stage<3?0:1],g=mkPerson(Object.assign({},T.look,{rig:1}));if(T.sc)g.scale.setScalar(T.sc);const tg=nameTag((t==='big'?'💪 ':'😠 ')+T.nm,'#ff9a9a');tg.position.y=2.15*(T.sc||1);g.add(tg);const ww=iconTag('❗');ww.position.y=2.5*(T.sc||1);ww.visible=false;g.add(ww);
 if(T.wp){const w=T.wp==='pipe'?partMesh([[.07,1,.07,0x8a96a4,0,-.45,.04]]):partMesh([[.04,.36,.1,0xd8d8e0,0,-.3,.06],[.06,.14,.06,0x2a2a2a,0,-.06,.06]]);const ar=g.userData.armR;if(ar){w.position.y=-.5;ar.add(w)}}
 PZ.add(g);const side=i%3,x=side===0?r.x0+1:side===1?r.x1-1:(r.x0+r.x1)/2+(Math.random()-.5)*4,z=side===2?r.z0+1:r.z0+2+Math.random()*(r.z1-r.z0-5);
 GR.push({g,x:X(x),z,ry:0,hp:T.hp,max:T.hp,atk:1.2+i*.45+Math.random()*.6,wind:0,ph:0,warn:ww,nm:T.nm,kind:'grunt',sp:T.sp,dmg:T.dmg,cd:T.cd,wt:T.wt,reach:T.reach,ht:1,t})}
function htWave(){if(!HT.raid)return;HT.adv=0;const fl=HT.stage<3?0:1,W=HTW[fl][HT.wave];if(!W)return;const tot=HTW[fl].length;B.tip(`🥊 ${HTR[fl].nm} · ${HT.wave+1}/${tot} 웨이브 — ${W.length}명!`,1600);B.tone('square',220,330,.15,.05);B.tone('square',330,440,.15,.05,.16);HT.pend=W.length;W.forEach((t,i)=>setTimeout(()=>{HT.pend--;if(HT.raid)htSpawn(t,i,W.length)},i*380))}
function htKO(g){floatTxt(g.x,g.g.position.y+1.6,g.z,'K.O.!','#ffd23a',1);S.sk.run=(S.sk.run||0)+3;setTimeout(()=>{if(!HT.raid||GR.length||HT.adv||HT.pend>0||DF)return;HT.adv=1;const fl=HT.stage<3?0:1;HT.wave++;if(HT.wave<HTW[fl].length){setTimeout(()=>htWave(),1200)}else{B.tip('⚠️ 2파 — 중간보스가 나타난다!',1600);B.tone('sawtooth',110,80,.5,.06);setTimeout(()=>{if(HT.raid&&!DF)mbSpawn(fl)},1500)}},300)}
const MB={0:{k:'porter',nm:'벨보이 대장 「짐꾼」',ic:'🧳',col:'#c8a040',hp:30,sp:2.7,dmg:[13,17],cd:1.9,wt:.85,reach:2.4,sc:1.45,money:3000,look:{skin:0xb07850,hair:0x1a1a1a,hs:'short',top:0x7a1420,topStyle:'uniform',band:0xc8a040,bot:0x2a1a12,shoe:0x111111}},
 1:{k:'waiter',nm:'룸서비스 「은쟁반」',ic:'🍽️',col:'#dfe3ea',hp:24,sp:4.3,dmg:[9,12],cd:1.1,wt:.4,reach:1.9,sc:1.05,money:4000,look:{skin:0xe0b090,hair:0x2a1a2a,top:0xf2f2f2,topStyle:'shirt',bot:0x1a1a22,shoe:0x0a0a0a}}};
function mbSpawn(fl){const T=MB[fl],r=HTR[fl],g=mkPerson(Object.assign({},T.look,{rig:1}));g.scale.setScalar(T.sc);const u=g.userData;
 if(T.k==='porter'){if(u.head)u.head.add(partMesh([[8.6*PXS,2.6*PXS,8.6*PXS,0x7a1420,0,9.2*PXS,0],[8.9*PXS,.8*PXS,8.9*PXS,0xc8a040,0,8.2*PXS,0],[2*PXS,1.2*PXS,.5*PXS,0xe8c050,0,9.4*PXS,4.5*PXS]]));if(u.armL){const c=partMesh([[.5,.38,.18,0x5a3a1a,0,-.78,.05],[.52,.06,.2,0xc8a040,0,-.7,.05],[.16,.08,.06,0x2a1a10,0,-.55,.05]]);u.armL.add(c);u.case=c}}
 else{if(u.head)u.head.add(partMesh([[3.2*PXS,1.3*PXS,.6*PXS,0xb01a2a,0,-.5*PXS,4.4*PXS]]));if(u.armL){const tr=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.03,20),LMAT({color:0xdfe3ea,emissive:0x303438}));tr.position.set(0,-.62,.18);u.armL.add(tr);u.tray=tr}if(u.armR){const k=partMesh([[.04,.36,.1,0xe8ecf2,0,-.3,.06],[.06,.14,.06,0x2a2a2a,0,-.06,.06]]);k.position.y=-.5;u.armR.add(k)}}
 const tg=nameTag(T.ic+' '+T.nm,'#ffd23a');tg.position.y=2.3;g.add(tg);const ww=iconTag('❗');ww.position.y=2.7;ww.visible=false;g.add(ww);PZ.add(g);
 const x=X((r.x0+r.x1)/2),z=r.z0+3;DF={g,c:null,x,z,ry:0,hp:T.hp,max:T.hp,atk:2.2,wind:0,ph:0,warn:ww,nm:T.nm,ic:T.ic,kind:'thug',ht:1,mb:T.k,T,fl,sp:T.sp,dmg:T.dmg,cd:T.cd,wt:T.wt,reach:T.reach,s1:2.5,s2:6,s3:4,ph2:0};g.position.set(x,90,z);
 smokeFx(x,90,z,0x3a3a42,1.4);flashFx(x,91.2,z,3,0xffd23a);ringFx(x,90,z,4,.5,0xffd23a);SHK=.3;sfx('busted');B.tip(`${T.ic} 중간보스 「${T.nm}」 등장!`,2200);mbBar(DF);
 setTimeout(()=>B.tip(T.k==='porter'?'🧳 짐꾼: “체크아웃은 내가 시켜 주지. 짐짝처럼!”':'🍽️ 은쟁반: “주문하신 칼, 나왔습니다.”',2400),1200)}
function mbBar(d){let el=$('p4bb');if(!el){el=document.createElement('div');el.id='p4bb';el.className='p4ui';el.innerHTML='<b></b><i><s></s></i>';document.body.appendChild(el)}if(!d){el.hidden=true;return}el.hidden=false;el.querySelector('b').textContent=`${d.ic} ${d.nm}`+(d.ph2?' · 💢':'');el.querySelector('s').style.width=Math.max(0,d.hp/d.max*100)+'%';el.querySelector('s').style.background=d.T.col}
function mbHit(d,dmg){if(d.ko)return;d.hp-=dmg;mbBar(d);if(d.hp>0)return;d.ko=1;d.frz=99;d.rush=null;d.stance=0;d.cast=0;koFx&&koFx(true);slowT=Math.max(slowT||0,.6);floatTxt(d.x,d.g.position.y+2,d.z,'K.O.!','#ffd23a',1);flashFx(d.x,d.g.position.y+1,d.z,4,0xffffff);ringFx(d.x,d.g.position.y,d.z,4,.5,0xffd23a);SHK=.4;
 const fl=d.fl;setTimeout(()=>{if(DF!==d)return;PZ.remove(d.g);DF=null;mbBar(null);gruntsClear();S.money+=d.T.money;floatTxt(pl.x,pl.y+2.2,pl.z,`+${d.T.money.toLocaleString()}원`,'#ffd23a',1);B.tip(d.T.k==='porter'?'🧳 짐꾼: “크윽… 짐이… 너무 무거웠나…”':'🍽️ 은쟁반: “…서비스가… 부족했군요…”',2000);setTimeout(()=>{if(HT.raid)htFloorClear(fl)},1400)},2200)}
function mbWarn(x,z,r,dur,col){const m=new THREE.Mesh(new THREE.CircleGeometry(r,32),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.25,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,90.08,z);const e=new THREE.Mesh(new THREE.RingGeometry(r*.88,r,32),m.material.clone());e.material.opacity=.85;m.add(e);fxAdd(m,t=>{if(t>dur)return false;m.material.opacity=.15+.2*Math.abs(Math.sin(t*14));e.scale.setScalar(Math.min(1,.3+t/dur))});return m}
function mbBurst(x,y,z,cols){const G=new THREE.Group();G.position.set(x,y,z);const P=[];for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(.22,.04,.16),new THREE.MeshBasicMaterial({color:cols[i%cols.length]}));G.add(c);const a=Math.random()*6.28,sp=1.5+Math.random()*3;P.push({o:c,v:[Math.cos(a)*sp,3+Math.random()*3,Math.sin(a)*sp]})}fxAdd(G,(t,dt)=>{if(t>1.2)return false;for(const p of P){p.v[1]-=14*dt;p.o.position.x+=p.v[0]*dt;p.o.position.y=Math.max(0,p.o.position.y+p.v[1]*dt);p.o.position.z+=p.v[2]*dt;p.o.rotation.x+=dt*8;p.o.rotation.z+=dt*5}})}
function mbProj(d,mesh,ang,spd,life,dmg,msg,col){const y=d.g.position.y+1.2;mesh.position.set(d.x,y,d.z);const vx=Math.sin(ang)*spd,vz=Math.cos(ang)*spd;let hit=0;const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:col,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.set(.9,.9,1);mesh.add(gl);
 fxAdd(mesh,(t,dt)=>{if(t>life||hit)return false;const ox=mesh.position.x,oz=mesh.position.z;mesh.position.x+=vx*dt;mesh.position.z+=vz*dt;mesh.rotation.y=ang;mesh.rotation.x+=dt*20;const sx=mesh.position.x-ox,sz=mesh.position.z-oz,L2=sx*sx+sz*sz||1,q=Math.max(0,Math.min(1,((pl.x-ox)*sx+(pl.z-oz)*sz)/L2));if(Math.hypot(ox+sx*q-pl.x,oz+sz*q-pl.z)<.75&&Math.abs(pl.y+1-mesh.position.y)<1.4&&!pl.kneel){hit=1;hitSpark(mesh.position.x,mesh.position.y,mesh.position.z,col);hurt(dmg,msg,'thug');return false}if(!htRoomAt(mesh.position.x,mesh.position.z))return false})}
function mbTick(d,dt){if(d.ko||fading)return false;const u=d.g.userData,dx=pl.x-d.x,dz=pl.z-d.z,dd=Math.hypot(dx,dz)||1,y0=d.g.position.y,T=d.T;
 const pose=(a,b)=>{if(u.armR){u.armR.rotation.x=a;u.armL.rotation.x=b}};const face=k=>{d.ry=Math.atan2(dx,dz);d.g.rotation.y=lerpAng(d.g.rotation.y,d.ry,Math.min(1,dt*k))};
 if(!d.ph2&&d.hp<=d.max/2){d.ph2=1;d.cast=1;d.rush=null;d.stance=0;SHK=.45;ringFx(d.x,y0,d.z,5,.6,0xff3a2a);flashFx(d.x,y0+1.2,d.z,4,0xff5a3a);B.tone('sawtooth',90,60,.6,.07);mbBar(d);
  if(T.k==='porter'){coinBurst(d.x,y0+1.3,d.z);dustBurst(d.x,y0,d.z,1.4);d.sp*=1.15;d.dmg=[16,20];B.tip('💢 짐꾼: “유니폼 단추가 터지네… 이제 진짜다! 얘들아!”',2200);setTimeout(()=>{if(DF===d&&!d.ko){htSpawn('grunt',0,2);htSpawn('grunt',1,2)}},900)}
  else{smokeFx(d.x,y0,d.z,0xdfe3ea,1.2);d.sp*=1.3;d.cd=.8;B.tip('💢 은쟁반: “특별 코스로 모시죠. 쟁반도 날아갑니다.”',2200)}}
 if(d.cast>0){d.cast-=dt;d.warn.visible=false;face(6);pose(-2.7,-2.7);d.g.position.set(d.x,gyAt(d.x,d.z),d.z);return true}
 if(d.rush){const R_=d.rush;R_.t+=dt;
  if(R_.k==='cart'){if(R_.t<.75){pose(-1.3,-1.3);d.g.rotation.x=-.12;d.g.position.set(d.x,y0,d.z);return true}if(!R_.go){R_.go=1;if(R_.st)R_.st.visible=false;B.tone('sawtooth',160,90,.4,.06)}
   const ox=d.x,oz=d.z;safeMove(d,R_.fx*14*dt,R_.fz*14*dt);d.g.rotation.x=.3;pose(-1.5,-1.5);d.g.position.set(d.x,y0,d.z);if((R_.dt_=(R_.dt_||0)-dt)<=0){R_.dt_=.06;dustBurst(d.x,y0,d.z,.5)}
   if(!R_.hit&&dd<1.6&&!pl.kneel){R_.hit=1;hurt(15,'🛒 짐수레 돌진에 들이받혔어요!','thug');if(!pl.guard){kbPush(pl,R_.fx*2.2,R_.fz*2.2);pl.vy=6;pl.g=false}SHK=.35}
   const moved=Math.hypot(d.x-ox,d.z-oz);if(moved<R_.fx*0+14*dt*.3||R_.t>1.9){d.rush=null;d.g.rotation.x=0;if(R_.cart)d.g.remove(R_.cart);if(moved<14*dt*.3){d.flinch=1.5;SHK=.4;crackFx(d.x+R_.fx*.8,y0+.2,d.z+R_.fz*.8);ringFx(d.x,y0,d.z,3,.4,0xffa030);flashFx(d.x+R_.fx,y0+1.2,d.z+R_.fz,3,0xffffff);sfx('thud');floatTxt(d.x,y0+2.6,d.z,'💥 빈틈!','#ffd23a',1);B.tip('💥 짐꾼이 벽에 쾅! 지금이 기회!',1200)}}return true}
  if(R_.k==='glide'){if(R_.t<.32){safeMove(d,R_.fx*12*dt,R_.fz*12*dt);d.g.position.set(d.x,y0,d.z);d.g.rotation.x=.25;pose(.6,-1.2);if((R_.dt_=(R_.dt_||0)-dt)<=0){R_.dt_=.05;smokeFx(d.x,y0,d.z,0xdfe3ea,.25)}return true}
   d.g.rotation.x=0;face(10);R_.n=R_.n||0;if(R_.t>=[.34,.52,.74][R_.n]){const n=++R_.n;if(n<3){pose(n===1?-1.9:.4,-1);slashArc(d.x,y0+1.1,d.z,d.ry,2.2,0xdfe8ff,false,n===1?1:-1);B.tone('triangle',1400,700,.1,.05);if(dd<2.3&&!pl.kneel){hitSpark(pl.x,pl.y+1.2,pl.z,0xdfe8ff);hurt(8,'🔪 은쟁반의 2연 베기!','thug')}}else{d.rush=null}}d.g.position.set(d.x,y0,d.z);return true}
  if(R_.k==='grab'){face(4);pose(-2.9,-2.9);d.g.position.set(d.x,y0,d.z);if(R_.t>.55&&!R_.done){R_.done=1;if(dd<2.2&&!pl.kneel){SHK=.5;crackFx(pl.x,pl.y+.05,pl.z);dustBurst(pl.x,pl.y,pl.z,1.2);ringFx(pl.x,pl.y,pl.z,3.5,.45,0xffa030);flashFx(pl.x,pl.y+.8,pl.z,3,0xffe0a0);pl.vy=7;pl.g=false;kbPush(pl,dx/dd*1.6,dz/dd*1.6);hurt(16,'🤼 짐꾼에게 들려서 바닥에 내리꽂혔어요!','thug')}else floatTxt(d.x,y0+2.4,d.z,'헛손질!','#9fe8ff')}if(R_.t>1)d.rush=null;return true}
  if(R_.k==='case'){face(8);pose(R_.t<.45?-2.9:-.8,-.4);d.g.position.set(d.x,y0,d.z);if(R_.t>.45&&!R_.thr){R_.thr=1;const tx=R_.tx,tz=R_.tz;if(u.case)u.case.visible=false;const cm=partMesh([[.6,.45,.22,0x5a3a1a,0,0,0],[.62,.07,.24,0xc8a040,0,.08,0]]);projFx(d.x,y0+2,d.z,tx,90.3,tz,.75,2.6,cm,()=>{if(u.case)u.case.visible=true;SHK=.25;dustBurst(tx,90,tz,.9);ringFx(tx,90,tz,2.4,.35,0xffa030);mbBurst(tx,90.4,tz,[0xf2f2f2,0x3a6ad8,0xd83a5a,0xf0d040]);sfx('thud');if(Math.hypot(pl.x-tx,pl.z-tz)<1.7&&pl.y<92&&!pl.kneel)hurt(12,'🧳 날아온 여행 가방에 맞았어요!','thug')})}if(R_.t>.9)d.rush=null;return true}
  if(R_.k==='fan'){face(8);pose(R_.t<.3?-2.2:.3,-.6);d.g.position.set(d.x,y0,d.z);if(R_.t>.3&&!R_.thr){R_.thr=1;B.tone('triangle',2000,1200,.12,.05);const a0=Math.atan2(dx,dz);for(const o of[-.32,0,.32]){const k=partMesh([[.05,.05,.42,0xeef2f8,0,0,0],[.07,.07,.14,0x2a2a2a,0,0,-.26]]);mbProj(d,k,a0+o,13,.9,9,'🔪 날아온 식칼에 맞았어요!',0xdfe8ff)}}if(R_.t>.6)d.rush=null;return true}
  if(R_.k==='boom'){face(6);pose(-1.4,R_.t<.3?-2.2:-.5);d.g.position.set(d.x,y0,d.z);if(R_.t>.3&&!R_.thr){R_.thr=1;if(u.tray)u.tray.visible=false;const m=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.04,20),new THREE.MeshBasicMaterial({color:0xe8ecf2}));const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xdfe8ff,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.set(1.4,1.4,1);m.add(gl);const tx=pl.x,tz=pl.z,sx=d.x,sz=d.z,yy=y0+1.2;let h1=0,h2=0;B.tone('sawtooth',600,900,.5,.03);
    fxAdd(m,(t,dt)=>{const k=t/.65;m.rotation.y+=dt*30;let x,z,ph;if(k<1){x=sx+(tx-sx)*Math.sin(k*Math.PI/2);z=sz+(tz-sz)*Math.sin(k*Math.PI/2);ph=1}else if(k<2&&DF===d){const q=k-1;x=tx+(d.x-tx)*q*q;z=tz+(d.z-tz)*q*q;ph=2}else{if(u.tray)u.tray.visible=true;return false}m.position.set(x,yy,z);if(Math.hypot(x-pl.x,z-pl.z)<.9&&!pl.kneel&&!(ph===1?h1:h2)){if(ph===1)h1=1;else h2=1;hitSpark(x,yy,z,0xdfe8ff);hurt(10,'🍽️ 부메랑 쟁반에 맞았어요!','thug')}});m.position.set(sx,yy,sz)}if(R_.t>.6)d.rush=null;return true}
  d.rush=null}
 if(d.stance>0){d.stance-=dt;face(1.1);pose(-1.6,-1.7);if(u.tray){u.tray.rotation.x=Math.PI/2;u.tray.position.set(0,-.55,.3)}d.g.position.set(d.x,y0,d.z);d.warn.visible=false;if(d.stance<=0&&u.tray){u.tray.rotation.x=0;u.tray.position.set(0,-.62,.18)}return true}
 if(d.flinch>0||d.wind>0||d.stk>0)return false;
 d.s1-=dt;d.s2-=dt;d.s3-=dt;
 if(T.k==='porter'){
  if(d.s2<=0&&dd>3){d.s2=d.ph2?5.5:7.5;const fx=dx/dd,fz=dz/dd;const st=new THREE.Mesh(new THREE.PlaneGeometry(1.8,12),new THREE.MeshBasicMaterial({color:0xff3a1a,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));st.rotation.x=-Math.PI/2;st.rotation.z=-Math.atan2(fx,fz)+Math.PI;st.position.set(d.x+fx*6,90.07,d.z+fz*6);fxAdd(st,t=>{if(t>.75||!st.visible)return false;st.material.opacity=.25+.3*Math.abs(Math.sin(t*16))});const cart=partMesh([[1.3,.1,.9,0x8a8a92,0,.5,.9],[.08,1,.08,0xc8a040,-.6,1,.5],[.08,1,.08,0xc8a040,.6,1,.5],[1.3,.08,.08,0xc8a040,0,1.5,.5],[.7,.5,.5,0x5a3a1a,0,.8,.9],[.2,.2,.2,0x222222,-.5,.1,1.2],[.2,.2,.2,0x222222,.5,.1,1.2]]);d.g.add(cart);d.ry=Math.atan2(fx,fz);d.g.rotation.y=d.ry;d.rush={k:'cart',t:0,fx,fz,st,cart};B.tip('🛒 짐꾼이 짐수레를 잡았다 — 붉은 길 밖으로!',1000);return true}
  if(d.s1<=0&&dd>3.2){d.s1=d.ph2?3:4.2;mbWarn(pl.x,pl.z,1.7,.95,0xff8a30);d.rush={k:'case',t:0,tx:pl.x,tz:pl.z};return true}
  if(d.s3<=0&&dd<1.9){d.s3=d.ph2?4:6;d.rush={k:'grab',t:0};floatTxt(d.x,y0+2.6,d.z,'잡기!','#ff6a3a');B.tone('square',140,100,.25,.06);return true}
 }else{
  if(d.s2<=0&&dd<4.5){d.s2=d.ph2?6:5;d.stance=2.2;B.tip('🍽️ 은쟁반이 쟁반을 세웠다 — 뒤로 돌아가!',1000);return true}
  if(d.s1<=0&&dd>3){d.s1=d.ph2?2.4:3.4;d.rush=(d.ph2&&(d.alt=!d.alt))?{k:'boom',t:0}:{k:'fan',t:0};return true}
  if(d.s3<=0&&dd<6&&dd>1.5){d.s3=d.ph2?2.6:3.8;d.rush={k:'glide',t:0,fx:dx/dd,fz:dz/dd};return true}
 }
 return false}
function htFloorClear(fl){HT.stage=fl?4:2;hzRep(fl?6:4,fl?'2층을 정리했다':'1층 로비를 정리했다');goFx(true,fl?[116.6,-20]:[116.6,-36]);B.tip(fl?'🛗 2층 정리 완료! 엘리베이터를 타고 3층 사무실로':'🛗 1층 정리 완료! 엘리베이터를 타고 2층으로',2400);saveS()}
function htLose(){const d=DF;if(d&&d.ht){PZ.remove(d.g);DF=null}if(NP.hb)NP.hb.fightOff=0;htReset();HT.in=false;let m='';if(S.money>0){const l=Math.min(S.money,Math.max(500,Math.ceil(S.money*.3)));S.money-=l;m=`${l.toLocaleString()}원을 빼앗기고 `}saveS();
 busted(null,'😵 호텔에서 쓰러졌다…',m+'할렘 은신처에서 정신을 차렸어요. 다시 도전하려면 기도부터 뚫어야 해요');fadeDo('😵 …은신처 매트리스 위에서 눈을 떴어요','',()=>{passTime(90);pl.x=X(110);pl.z=9;pl.y=0;pl.vy=0;S.hp=35;saveS()},900)}
function goFx(on,tg){let el=$('p4go');if(!el){el=document.createElement('div');el.id='p4go';el.className='p4ui';el.innerHTML='GO! <b>⬆</b>';document.body.appendChild(el)}el.hidden=!on;HT.goT=on?tg:null;if(on){B.tone('square',660,880,.12,.05);B.tone('square',880,1100,.12,.05,.15)}}
function enemyBar(g){let el=$('p4eb');if(!el){el=document.createElement('div');el.id='p4eb';el.className='p4ui';el.innerHTML='<b></b><i><s></s></i>';document.body.appendChild(el)}if(!g){el.hidden=true;return}
 el.hidden=false;el.querySelector('b').textContent=g.nm;el.querySelector('s').style.width=Math.max(0,g.hp/(g.max||g.hp||1)*100)+'%';clearTimeout(enemyBar.t);enemyBar.t=setTimeout(()=>{el.hidden=true},2600)}
function htTick(dt){doorTick(dt);
 {const t_=performance.now()/1000;for(const c of HTC)if(c.food&&c.food.userData.tk)c.food.userData.tk(t_)}
 if(HT.el)for(const E of HT.el){E.o+=((E.open?1:0)-E.o)*Math.min(1,dt*5);E.D[0].position.x=-.56-E.o*1.02;E.D[1].position.x=.56+E.o*1.02;const ok=htElevOK(E)&&!GR.length;E.lm.color.setHex(ok?0x40ff70:0xff3030)}
 {const el=$('p4go');if(el&&!el.hidden&&HT.goT){const dx=X(HT.goT[0])-pl.x,dz=HT.goT[1]-pl.z;let a=Math.atan2(-dx,-dz)-B.P.yaw;while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;el.querySelector('b').style.transform=`rotate(${-a}rad)`;if(Math.hypot(dx,dz)<1.6)el.hidden=true}}if(HT.in&&!HT.raid&&HT.stage===0&&!fading){pl.x=X(108);pl.y=0;pl.z=-4.6;HT.in=false;B.tip('🏨 호텔 밖으로 나왔어요 — 다시 들어가려면 문으로!',2200)}if(HT.G)HT.G.visible=HT.in;const cb=HZ.bosses&&HZ.bosses.crow;if(cb&&!cb.fight)cb.g.visible=HT.in;if(NP.hb&&!NP.hb.fightOff)NP.hb.here=!HT.in||true;
 if(!HT.in)return;const r=htRoomAt(pl.x,pl.z);if(r){const cl=o=>{o.x=clamp(o.x,X(r.x0+.5),X(r.x1-.5));o.z=clamp(o.z,r.z0+.5,r.z1-.5)};for(const g of GR)cl(g);if(DF&&(DF.kind==='hzboss'||DF.mb)){cl(DF)}}}
// 🚦 v376: 동부 신도로 교차로 신호등 — A: 중앙로 직진·좌회전(←) 14초 · 황 2초 · B: 신도로 8초 · 황 2초
const SIG={t:0,L:[]};
function sigPh(){const t=SIG.t%26;return t<14?'A':t<16?'Ay':t<24?'B':'By'}
function trafficSignals(){const on={r:0xff3a2a,y:0xffc020,a:0x3aff6a,g:0x3aff6a},arT=cvTex(32,32,(c,W,H)=>{c.fillStyle='#000';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.beginPath();c.moveTo(5,16);c.lineTo(15,7);c.lineTo(15,12);c.lineTo(27,12);c.lineTo(27,20);c.lineTo(15,20);c.lineTo(15,25);c.closePath();c.fill()});
 const head=(x,y,z,ry,grp,arrow)=>{const g=new THREE.Group();g.position.set(X(x),y,z);g.rotation.y=ry;g.userData.dyn=1;const ks=arrow?['r','y','a','g']:['r','y','g'],w=ks.length*.42+.14;
  const hb=new THREE.Mesh(new THREE.BoxGeometry(w,.5,.32),lam({color:0x1e1e22}));g.add(hb);const vis=new THREE.Mesh(new THREE.BoxGeometry(w,.08,.3),lam({color:0x1e1e22}));vis.position.set(0,.29,.12);g.add(vis);const L={grp};
  ks.forEach((k,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.32,.32,.04),new THREE.MeshBasicMaterial({color:0x2a2a2a,map:k==='a'?arT:null}));m.position.set(-w/2+.28+i*.42,0,.17);g.add(m);L[k]=m});PZ.add(g);SIG.L.push(L)};
 const pole=(x,z,ax,az,len)=>{PB(x-.13,0,z-.13,x+.13,6.2,z+.13,M.steel);const x1=x+ax*len,z1=z+az*len;PB(Math.min(x,x1)-.08,5.9,Math.min(z,z1)-.08,Math.max(x,x1)+.08,6.06,Math.max(z,z1)+.08,M.steel,{solid:false})};
 pole(58.4,43,0,-1,7.6);head(58.4,5.6,36.6,-Math.PI/2,'A',1);head(58.4,5.6,39.4,-Math.PI/2,'A',1);   // 동쪽으로 가는 차 (← 좌회전 = 신도로)
 pole(44.6,29.4,0,1,11.4);head(44.6,5.6,40.2,Math.PI/2,'A',0);                                       // 서쪽으로 가는 차
 pole(55.8,43.4,-1,0,4.6);head(53.6,5.6,43.4,Math.PI,'B',1);                                         // 신도로에서 내려오는 차
}
function sigTick(dt){SIG.t+=dt;const ph=sigPh();for(const L of SIG.L){const A=L.grp==='A',st=A?(ph==='A'?'g':ph==='Ay'?'y':'r'):(ph==='B'?'g':ph==='By'?'y':'r');
  const set=(k,v)=>{if(L[k])L[k].material.color.setHex(v?({r:0xff3a2a,y:0xffc020,a:0xffffff,g:0x3aff6a})[k]:(k==='a'?0x333333:0x2a2a2a))};set('r',st==='r');set('y',st==='y');set('g',st==='g');set('a',st==='g')}}
// 🚗 교차로 회전 차량: 동쪽행 차가 ←좌회전해 신도로(북쪽)로, 신도로에서 내려온 차는 좌회전해 동쪽행으로 합류
const bz=(a,b,c,t)=>(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;
function turnTick(c,dt){const ph=sigPh();
 if(c.mode==='L'){c.tt+=dt*Math.max(c.v,4)/(X(48.6)-c.x0+6);const t=Math.min(1,c.tt),x=bz(c.x0,X(48.6),X(48.6),t),z=bz(36.8,36.8,31.5,t),x2=bz(c.x0,X(48.6),X(48.6),Math.min(1,t+.02)),z2=bz(36.8,36.8,31.5,Math.min(1,t+.02));c.x=x;c.z=z;c.ry=Math.atan2(x2-x,z2-z)||c.ry;if(t>=1){c.mode='N';c.ry=Math.PI}}
 else if(c.mode==='N'){c.v+=(c.sp-c.v)*Math.min(1,dt);c.z-=c.v*dt;if(c.z<-62){c.mode='S';c.x=X(53.6);c.z=-62-Math.random()*40;c.ry=0;c.v=c.sp}}
 else if(c.mode==='S'){const fr=c.z+c.len/2;let stop=ph!=='B'&&fr>22.6&&fr<25.6;for(const o of pCars)if(o!==c&&o.mode==='S'){const a=o.z-c.z;if(a>0&&a<(o.len+c.len)/2+2.2)stop=true}if(Math.abs(pl.x-c.x)<1.6&&pl.z-c.z>0&&pl.z-c.z<c.len/2+4&&pl.y<1.5)stop=true;
  c.v+=((stop?0:c.sp*.8)-c.v)*Math.min(1,dt*(stop?4:1.2));c.z+=c.v*dt;if(c.z>=26.6){c.mode='R';c.tt=0}}
 else if(c.mode==='R'){c.tt+=dt*Math.max(c.v,4)/10;const t=Math.min(1,c.tt),P=t2=>[bz(X(53.6),X(53.6),X(60),t2),bz(26.6,36.8,36.8,t2)],[x,z]=P(t),[x2,z2]=P(Math.min(1,t+.02));c.x=x;c.z=z;c.ry=Math.atan2(x2-x,z2-z)||c.ry;if(t>=1){c.mode=null;c.z=36.8;c.dir=1;c.turn=0}}
 c.m.position.set(c.x,0,c.z);c.m.rotation.y=c.ry;c.m.visible=true}
// 🛹 v397: 할렘 길거리 엑스트라 — 스케이트보드 날치기 · 시비꾼 · 낙서꾼 꼬마 · 드럼통 패거리
const HX={kids:[],tags:['HRLM','ZER0','SK8','BOOM','NOPE','KING'],cols:[['#ff3a6a','#ffd23a'],['#2ae0ff','#a040ff'],['#40ff80','#ff8a2a'],['#ffffff','#ff3a3a']]};
function hxBuild(npc){const H=(sk,hr,tp,st,o)=>Object.assign({skin:sk,hair:hr,top:tp,topStyle:st,bot:0x2a2a32,shoe:0x111111},o||{});
 // 🛹 스케이트보드 날치기 2명
 [['hxs1','🛹 날치기 「바퀴」',H(0xe0b090,0x2ad0ff,0xff6a1a,'hood',{cap:0x1a1a1a}),[[60,-1.6],[118,-1.6],[118,1.8],[60,1.8]]],
  ['hxs2','🛹 날치기 「쥐돌이」',H(0xc89070,0x111111,0x40c060,'tee',{bot:0x3a3a6a}),[[116,1],[60,1],[60,-4.8],[116,-4.8]]]].forEach(([id,nm,lk,rt],i)=>{
  const n=npc(id,nm,'#ff9a5a',Object.assign({sd:170+i},lk),rt[0][0],rt[0][1],Math.PI/2,()=>{});n.route=rt.map(([a,b])=>[X(a),b]);n.ri=i;n.kind='skate';n.loot=0;n.cd=0;
  n.g.add(partMesh([[.34,.05,1.05,0x2a1a10,0,.1,0],[.36,.012,1.06,0xd83a5a,0,.128,0],[.32,.08,.1,0x9aa0a8,0,.05,.32],[.32,.08,.1,0x9aa0a8,0,.05,-.32],[.08,.08,.08,0xf2f2f2,.17,.04,.32],[.08,.08,.08,0xf2f2f2,-.17,.04,.32],[.08,.08,.08,0xf2f2f2,.17,.04,-.32],[.08,.08,.08,0xf2f2f2,-.17,.04,-.32]]));
  n.hxHit=()=>{if(n.fall>0)return true;n.fall=3.2;kbPush(n,Math.sin(pl.ry)*.8,Math.cos(pl.ry)*.8);sfx('thud');floatTxt(n.x,1.8,n.z,'꽈당!','#ffd23a',1);if(n.loot>0){S.money+=n.loot;floatTxt(pl.x,pl.y+2.2,pl.z,`+${n.loot.toLocaleString()}원`,'#7fff7f',1);B.tip(`💸 ${n.name.replace(/^\S+\s/,'')}을(를) 넘어뜨리고 털린 돈 ${n.loot.toLocaleString()}원을 되찾았어요!`,2400);n.loot=0;n.flee=0;hzRep(3,'날치기를 잡았다');drawHud()}else B.tip('🛹 “으악! 내 보드!!”',1400);return true}});
 // 😤 눈만 마주쳐도 덤비는 시비꾼 5명
 [['hxa1','😤 시비꾼 「째려봄」',H(0xd8a27a,0xd0a020,0x3a1a1a,'tank'),66,-5.4],['hxa2','😤 껌 씹는 놈',H(0xe0b090,0x8a2a2a,0x2a2a3a,'hood',{cap:0xc8323a}),95.5,2.2],
  ['hxa3','😤 체인 목걸이',H(0xc89070,0x111111,0x1a1a1a,'tee',{glasses:1}),104,-4.6],['hxa4','😤 빡빡이',H(0xd8b090,0x2a2a2a,0x4a4a52,'tank',{hs:'short',beard:0x2a2a2a}),115.6,-.6],['hxa5','😤 문신 팔뚝',H(0xb07850,0x111111,0x2a3a5a,'coat'),72,17.6]].forEach(([id,nm,lk,x,z],i)=>{
  const n=npc(id,nm,'#ff7a5a',Object.assign({sd:180+i},lk),x,z,i%2?Math.PI:0,()=>hxAggro(n,true));n.kind='aggro';n.ry0=n.ry;n.cd=0});
 // 🔥 드럼통 패거리 3명 (때리면 반격)
 [['hxf1','🚬 드럼통 패거리',H(0xd8a27a,0x111111,0x2a2a2a,'hood'),86.8,.4,Math.PI/2],['hxf2','🚬 드럼통 패거리',H(0xc89070,0x5a3a1a,0x3a2a1a,'coat',{cap:0x2a2a2a}),89.2,.4,-Math.PI/2],['hxf3','🚬 드럼통 패거리',H(0xe0b090,0xd0a020,0x1a2a3a,'tank'),88,1.6,Math.PI]].forEach(([id,nm,lk,x,z,ry],i)=>{
  const n=npc(id,nm,'#ff9a7a',Object.assign({sd:190+i},lk),x,z,ry,()=>talkHX(n));n.kind='fire';n.ry0=ry});
 // 🎨 그래피티 낙서꾼 꼬마 2명 + 벽 낙서
 [['hxk1','🎨 낙서꾼 꼬마 「깡통」',H(0xf1c9a5,0x3a2a1a,0xffd23a,'hood',{cap:0x2a6ad8}),91,-7.1,Math.PI,91,-7.93,0],['hxk2','🎨 낙서꾼 꼬마 「점박이」',H(0xe0b090,0x111111,0xff5a9a,'tee'),110,23.6,0,110,24.32,Math.PI]].forEach(([id,nm,lk,x,z,ry,wx,wz,wr],i)=>{
  const n=npc(id,nm,'#ffd27a',Object.assign({sd:200+i},lk),x,z,ry,()=>talkHX(n));n.g.scale.setScalar(.74);n.kind='kid';n.ry0=ry;
  const can=partMesh([[.09,.2,.09,0xd83a3a,0,-.62,.06],[.05,.05,.05,0xf2f2f2,0,-.5,.06]]);if(n.g.userData.armR)n.g.userData.armR.add(can);
  const cv=document.createElement('canvas');cv.width=256;cv.height=128;const tex=new THREE.CanvasTexture(cv);const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.6),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(X(wx),1.6,wz);m.rotation.y=wr;m.userData.dyn=1;PZ.add(m);
  const K={n,cv,tex,m,p:Math.random()*.6,hold:0,k:i,wx,wz,wr};HX.kids.push(K);hxTag(K);
  n.hxHit=()=>{n.flee=4;B.tip(`🎨 ${n.name.replace(/^\S+\s/,'')}: “히익! 애한테 왜 그래요!!” — 스프레이를 들고 도망쳤어요`,2000);S.sk.good=Math.max(0,(S.sk.good||0)-10);return true}})}
function hxTag(K){const c=K.cv.getContext('2d'),W=256,Hh=128,t=HX.tags[(Math.random()*HX.tags.length)|0],cc=HX.cols[(Math.random()*HX.cols.length)|0];c.clearRect(0,0,W,Hh);c.save();c.translate(W/2,Hh/2+6);c.rotate(-.08);c.font='900 72px sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=16;c.strokeStyle='#111';c.strokeText(t,0,0);c.lineWidth=7;c.strokeStyle=cc[1];c.strokeText(t,0,0);c.fillStyle=cc[0];c.fillText(t,0,0);c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<5;i++)c.fillRect(-90+i*40,-20,10,5);c.restore();
 c.fillStyle=cc[0];for(let i=0;i<14;i++){const x=20+Math.random()*216;c.fillRect(x,Hh/2+30,3,6+Math.random()*24)}K.tex.needsUpdate=true;K.col=parseInt(cc[0].slice(1),16);hxReveal(K)}
function hxReveal(K){const p=Math.max(.001,Math.min(1,K.p));K.m.scale.x=p;K.m.position.x=X(K.wx)+(K.wr?1:-1)*(1-p)*1.6;K.tex.repeat.x=p;K.tex.offset.x=0;K.tex.needsUpdate=true}
function hxAggro(n,talk){const h=hzS();if(DF||fading||n.here===false)return;if(h.king){if(talk||(n.cd||0)<=0){n.cd=20;B.tip(`${n.name.split(' ')[0]} “형님! 몰라뵀습니다!” — 고개를 푹 숙여요`,1800)}return}
 n.cd=12;const nm=n.name.replace(/^\S+\s/,''),L=['뭘 꼬나봐?! 눈깔 안 깔아?','어쭈? 지금 째려본 거냐?','여기 지나가려면 나부터 넘어야지!','오늘 기분 더러운데 잘 걸렸다.'];floatTxt(n.x,2.2,n.z,'😠!!','#ff5a3a',1);B.tip(`😤 ${nm}: “${L[(Math.random()*L.length)|0]}”`,1800);B.tone('square',200,140,.2,.06);
 setTimeout(()=>{if(DF||fading||n.here===false||!inHarlem())return;n.fightOff=S.t+120;n.here=false;n.g.visible=false;hzThug(n.x,n.z,nm,5,n.look);if(DF){DF.npc0=n;DF.atk=.55;DF.ry=Math.atan2(pl.x-n.x,pl.z-n.z)}},650)}
const HX_L={hxf1:['불 쬐러 왔냐? 자리 없어.','후크 형님 수금 날이라 다들 예민해.'],hxf2:['밤엔 THE PIT 쪽이 시끄러워. 돈 냄새가 나거든.','스케이트 타는 놈들 조심해. 눈 깜짝할 새 지갑 사라진다.'],hxf3:['…담배 있냐? 없으면 꺼져.','폐호텔 쪽은 가지 마라. 거긴 크로우 형님 구역이야.'],
 hxk1:['아저씨 뭘 봐요? 이건 예술이에요!','스프레이 한 캔에 삼천 원… 형들이 가끔 사 줘요.','경찰이요? 여긴 안 와요~'],hxk2:['쉿! 집중하는 중이에요.','제 낙서가 할렘에서 제일 멋있어요. 진짜로.','엄마가 늦게 들어오래요… 그래서 여기 있는 거예요.']};
function talkHX(n){const L=HX_L[n.id]||['…'],h=hzS();if(h.king&&n.kind==='fire'){say(n,[[n.name.split(' ')[0],n.name.replace(/^\S+\s/,''),'형님! 불 쬐고 가십쇼. 자리 비켜 드릴게요.']]);return}say(n,[[n.name.split(' ')[0],n.name.replace(/^\S+\s/,''),L[(n.tk=(n.tk||0)+1)%L.length]]])}
function hxNpc(n,dt,h){if(n.fightOff&&S.t<n.fightOff){n.here=false;return}n.here=true;n.poseP=null;n.cd=Math.max(0,(n.cd||0)-dt);const dx=pl.x-n.x,dz=pl.z-n.z,dd=Math.hypot(dx,dz);
 if(n.kind==='skate'){if(n.fall>0){n.fall-=dt;n.poseP=Object.assign({},FLOORSIT,{hx:.4});return}if(n.talking)return;
  const sp=(n.flee>0?8.5:5.2);if(n.flee>0)n.flee-=dt;const[tx,tz]=n.route[n.ri],ex=tx-n.x,ez=tz-n.z,ed=Math.hypot(ex,ez);if(ed<.6)n.ri=(n.ri+1)%n.route.length;else{const mx=ex/ed*sp*dt,mz=ez/ed*sp*dt;n.x+=mx;n.z+=mz;n.ry=lerpAng(n.ry,Math.atan2(ex,ez),Math.min(1,dt*6))}
  n.poseP=Object.assign(walkPose(0,0,false,n.ph),{hL:-.25,hR:.3,kL:.35,kR:.15,crx:.12,sL:-.5+Math.sin(n.ph*2)*.15,sR:.4,sLz:-.4,sRz:.4});
  if((n.rl=(n.rl||0)-dt)<=0&&dd<10){n.rl=.35;try{a3step(n.x,0,n.z,true,1)}catch(_){}}
  if(dd<1.5&&n.cd<=0&&!n.flee&&S.money>0&&!DRV&&!S.pz.inTent&&!hzS().king&&pl.y<2&&!fading){const take=Math.min(S.money,3000,Math.max(300,Math.ceil(S.money*.15)));S.money-=take;n.loot+=take;n.cd=25;n.flee=7;drawHud();SHK=.15;floatTxt(pl.x,pl.y+2.2,pl.z,`-${take.toLocaleString()}원`,'#ff5a5a',1);sfx('busted');B.tip(`🛹 날치기!! ${n.name.replace(/^\S+\s/,'')}에게 ${take.toLocaleString()}원을 털렸어요 — 쫓아가서 때려눕혀요!`,2600)}return}
 if(n.kind==='aggro'){if(dd<9&&!n.talking)n.ry=lerpAng(n.ry,Math.atan2(dx,dz),Math.min(1,dt*4));else n.ry=lerpAng(n.ry,n.ry0,Math.min(1,dt*2));n.poseP=Object.assign(walkPose(0,0,false,n.ph),{sL:-.25,sR:-.25,sLz:.35,sRz:-.35,eL:-1.9,eR:-1.9,crx:-.05});
  if(dd<4.2&&n.cd<=0&&!DF&&!DRV&&!S.pz.inTent&&pl.y<2&&!dlgN)hxAggro(n,false);return}
 if(n.kind==='fire'){n.poseP=Object.assign(walkPose(0,0,false,n.ph),{sL:-.9,sR:-.9,eL:-.6,eR:-.6,crx:.05+Math.sin(n.ph*.8)*.03});return}
 if(n.kind==='kid'){const K=HX.kids.find(k=>k.n===n);if(n.flee>0){n.flee-=dt;n.walk=1;const a=Math.atan2(-dx,-dz);n.x+=Math.sin(a)*3.5*dt;n.z+=Math.cos(a)*3.5*dt;n.ry=a;if(n.flee<=0){n.fightOff=S.t+40;n.x=n.home[0];n.z=n.home[1];n.ry=n.ry0}return}
  if(!n.home)n.home=[n.x,n.z];if(n.talking)return;n.ry=lerpAng(n.ry,n.ry0,Math.min(1,dt*5));const sw=Math.sin(n.ph*2.2);n.poseP=Object.assign(walkPose(0,0,false,n.ph),{sR:-2+sw*.35,eR:-.15,sRz:-.2+sw*.25,sL:-.3,crx:-.08});
  if(K){if(K.hold>0){K.hold-=dt;if(K.hold<=0){K.p=0;hxTag(K)}return}K.p+=dt/90;hxReveal(K);if(K.p>=1)K.hold=45;
   if((K.ft=(K.ft||0)-dt)<=0&&dd<22){K.ft=.12;const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:K.col,transparent:true,opacity:.7,depthWrite:false}));const hx=n.x+Math.sin(n.ry)*.35,hz=n.z+Math.cos(n.ry)*.35,wx=X(K.wx)+(Math.random()-.5)*1.4*Math.max(.3,K.p),wz=K.wz+(K.wr?-.08:.08);fxAdd(f,t=>{if(t>.35)return false;const k=t/.35;f.position.set(hx+(wx-hx)*k,1.25+(1.1+Math.random()*.9-1.25)*k,hz+(wz-hz)*k);f.scale.setScalar(.12+k*.35);f.material.opacity=.7*(1-k)});if(dd<7&&Math.random()<.25)nz(.12,3000,1500,1,.012)}}}}
function hrNpc(n,dt,h){const d=dayIdx();n.here=n.koDay!==d&&(n.id==='hr4'?h>=6&&h<20:n.id==='hr6'?(h>=9||h<6):true);if(n.id==='hr6'&&HZ.steam)HZ.steam.visible=n.here;
 if(n.id==='hr5'){n.poseP=FLOORSIT;return}if(!n.route||!n.here||n.talking)return;const[tx,tz]=n.route[n.ri],dx=tx-n.x,dz=tz-n.z,dd=Math.hypot(dx,dz);
 if(dd<.4){n.ri=(n.ri+1)%n.route.length;n.wait=1+Math.random()*3}if(n.wait>0){n.wait-=dt;return}const sp=n.id==='hr4'?.8:1.25;n.x+=dx/dd*sp*dt;n.z+=dz/dd*sp*dt;n.ry=lerpAng(n.ry,Math.atan2(dx,dz),Math.min(1,dt*5));n.walk=1}
const HR_L={hr1:['뭘 꼬나봐? 여긴 우리 구역이야.','요즘 크로우 형님이 배수로 쪽엔 얼씬도 하지 말래.'],hr2:['(칼자국을 쓰다듬으며) 주머니 사정은 괜찮나? 흐흐.','밤엔 다니지 마. 나 같은 놈들이 많거든.'],hr3:['스칼렛 누님 경기 봤어? 사람이 날아가더라.','THE PIT 앞에선 조용히 해라.'],
 hr4:['폐지 한 수레에 이천 원… 그래도 여긴 쫓아내는 사람은 없어.','하얀 트럭이 새벽마다 배수로 쪽에서 나와서 폐차장 앞에 한참 서 있더구먼. 기름 냄새가 아니라 찬 냄새가 나.'],hr5:['…(담요를 끌어올린다) 동전 있으면 좀…','경찰? 여긴 안 와. 그래서 다들 여기 사는 거야.'],hr6:['어묵 국물 한 그릇 해요. 할렘에서 제일 따뜻한 데가 여기야.','후크 그 인간이 자릿세를 두 배로 올렸어. 속 터져.']};
const HR_K={hr1:['형님! 오늘도 순찰 도십니까? 우리 구역 조용합니다!','크로우 형님 꺾은 분을 몰라보고… 예전엔 죄송했습니다!'],hr2:['(칼자국을 만지던 손을 내린다) …형님 앞에선 칼 안 꺼냅니다.','밤길 걱정 마십쇼. 형님 이름만 대면 아무도 못 건드립니다.'],hr3:['형님, THE PIT 오늘 경기 보러 오십니까? 제일 좋은 자리 비워 두겠습니다.','스칼렛 누님도 형님 얘기만 나오면 웃습니다. 진짜로요.']};
function talkHR(n){const L=HR_L[n.id]||['…'],rep=hzS().rep||0,G=[n.name.split(' ')[0],n.name.replace(/^\S+\s/,'')],t=L[(n.tk=(n.tk||0)+1)%L.length];
const king=hzS().king;
 if(n.id<'hr4'&&!king){say(n,[[...G,t,[['😤 한판 붙자',()=>{n.koDay=dayIdx();hzThug(n.x,n.z,n.name.replace(/^\S+\s/,''),6)}],['🙇 지나갈게요',null]]]]);return}
 if(n.id<'hr4'){say(n,[[...G,HR_K[n.id][(n.tk||0)%HR_K[n.id].length]]]);return}
 if(n.id==='hr6'){say(n,[[...G,t,[['🍢 어묵 국물 (700원)',()=>{if(S.money<700){B.tip('💰 돈이 모자라요…',1400);return}S.money-=700;S.fd=Math.min(100,S.fd+(25)*1.1);S.wt=Math.min(100,S.wt+(15)*1.1);sfx('gulp');drawHud();saveS();B.tip('🍢 후후… 뜨끈해요! 배고픔 +28 · 수분 +16',2000)}],['🍢 어묵 꼬치 포장 (1,000원)',()=>{if(S.money<1000){B.tip('💰 돈이 모자라요…',1400);return}if(addItem('odeng',1,true)){S.money-=1000;drawHud();saveS();B.tip('🍢 어묵 꼬치를 종이컵에 담아 왔어요 — 추운 밤에 먹으면 몸이 데워져요',2200)}}],['그냥 갈게요',null]]]]);return}
 if(n.id==='hr5'){say(n,[[...G,t,[['🪙 500원 건네기',()=>{if(S.money<500){B.tip('💰 돈이 모자라요…',1400);return}S.money-=500;S.sk.good=(S.sk.good||0)+15;hzRep(3,'노숙인에게 온정을');drawHud();saveS();say(n,[[...G,'…고맙네. 하나 알려 줄게. 호텔 뒤 배수로 철문, 밤마다 누가 드나들어.']])}],['그냥 갈게요',null]]]]);return}
 say(n,[[...G,t]])}
function armsDealer(){const G=['⚔️','무기상 톱니'],ch=[];if((hzS().rep||0)<10&&!hzS().wdOK){say(NP.tn,[[...G,'처음 보는 얼굴인데. 할렘에서 이름 좀 알려지면 다시 와. 아무한테나 안 팔아. (할렘 명성 10 필요)']]);return}hzS().wdOK=1;
 const buy=(k,p)=>[`${ITEMS[k].ic} ${ITEMS[k].n} ${p.toLocaleString()}원`,()=>{if(S.money<p){B.tip('💰 돈이 모자라요…',1400);return}if(addItem(k,1,true)){S.money-=p;sfx('pay');drawHud();saveS();say(NP.tn,[[...G,`${ITEMS[k].n}? 좋은 선택이야. 경찰 앞에선 꺼내지 마. 압수당하고 수배 붙는다.`]])}}];
 ch.push(buy('knuckle',3500),buy('baton',5000),buy('bat',6500),buy('taser',9000));for(const k in ARM)if(!(S.own&&S.own[k]))ch.push([`${ARM[k].ic} ${ARM[k].n} ${ARM[k].p.toLocaleString()}원 (방어 +${Math.round(ARM[k].df*100)}%)`,()=>{const p=ARM[k].p;if(S.money<p){B.tip('💰 돈이 모자라요…',1400);return}S.money-=p;S.own=S.own||{};S.own[k]=1;S.arm=S.arm||{};S.arm[k]=1;sfx('pay');refreshAv();drawHud();saveS();say(NP.tn,[[...G,'방탄은 아니어도 쇠파이프 한두 대는 버틴다. 바로 차 줬어. (가방 › 옷 탭에서 벗을 수 있어요)']])}]);ch.push(['그냥 둘러볼게요',null]);
 say(NP.tn,[[...G,'뒷문 장사야. 영수증은 없어. 뭘 찾지? (가진 돈 '+S.money.toLocaleString()+'원)',ch]])}
function blackMarket(){const G=['💼','암시장 장씨'],ch=[];
 const buy=(k,p)=>[`${ITEMS[k].ic} ${ITEMS[k].n} ${p.toLocaleString()}원`,()=>{if(S.money<p){B.tip('💰 돈이 모자라요…',1400);return}if(addItem(k,1,true)){S.money-=p;sfx('pay');drawHud();saveS()}}];
 ch.push(buy('onigiri',800),buy('water',500),buy('pipe',4500),buy('lid',1500));
 if(has('wallet'))ch.push(['👛 주운 지갑 넘기기 (3,000원)',()=>{const c=cnt('wallet');takeItem('wallet',c);S.money+=3000*c;S.stl.wallet=0;S.sk.good=Math.max(0,(S.sk.good||0)-20);sfx('coin');drawHud();saveS();say(null,[[...G,'(지갑을 휙 낚아챈다) 출처는 안 묻지. 받아.']])}]);
 ch.push(['그냥 둘러볼게요',null]);say(NP.bm,[[...G,'어서 와. 경찰 눈치 볼 필요 없는 가게지. 싸게 줄게. (가진 돈 '+S.money.toLocaleString()+'원)',ch]])}
function hideSleep(){if(S.sl>=97){B.tip('😴 피로가 하나도 없어요',1400);return}if(pl.pose==='sit')pl.pose=null;lieDown('hide');fading=1;setTimeout(()=>fadeDo('🕶️ 은신처 매트리스에서 숨죽이고 잠들었어요… zZ','',()=>{passTime(4*60,1);S.sl=Math.min(100,S.sl+70);let m='😴 개운하게 일어났어요! 수면 +70 · 여긴 경찰도 못 찾아와요';if(wanted()>0){S.pz.wt--;m+=` · 수배 ${S.pz.wt}단계로 내려갔어요`}setTimeout(()=>{if(pl.pose==='lie')standUp()},2600);saveS();drawHud();setTimeout(()=>B.tip(m,3400),300)},1300),1100)}
// 🏨 싸구려 모텔 네온 — 깜빡이는 「GRAND HOTEL」 · ♨ 세로 간판 · 대실/숙박 · 전구 체이스
const NEON={};function neonCv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.anisotropy=4;return{c,x:c.getContext('2d'),t}}
function neonTube(x,txt,px,py,size,col,lit,font){x.font=font||`900 ${size}px "Arial Black","Noto Sans KR",sans-serif`;if(lit){x.shadowColor=col;x.shadowBlur=size*.55;x.lineWidth=size*.16;x.strokeStyle=col;x.strokeText(txt,px,py);x.shadowBlur=size*.25;x.fillStyle=col;x.fillText(txt,px,py);x.shadowBlur=0;x.lineWidth=size*.05;x.strokeStyle='rgba(255,255,255,.9)';x.strokeText(txt,px,py)}else{x.shadowBlur=0;x.lineWidth=size*.12;x.strokeStyle='#3a2c36';x.strokeText(txt,px,py);x.fillStyle='#2a2028';x.fillText(txt,px,py)}}
function neonMain(night,tt){const N=NEON.m;if(!N)return;const x=N.x,W=1024,H=200;x.clearRect(0,0,W,H);x.fillStyle='#0d0710';x.beginPath();x.roundRect?x.roundRect(6,6,W-12,H-12,22):x.rect(6,6,W-12,H-12);x.fill();
 const bl=night;x.lineWidth=6;if(bl){x.shadowColor='#2ef2ff';x.shadowBlur=18;x.strokeStyle='#7ff8ff'}else{x.shadowBlur=0;x.strokeStyle='#2a3a40'}x.beginPath();x.roundRect?x.roundRect(18,18,W-36,H-36,16):x.rect(18,18,W-36,H-36);x.stroke();x.shadowBlur=0;
 x.textAlign='center';x.textBaseline='middle';const L='GRAND HOTEL'.split(''),fs=104;x.font=`900 ${fs}px "Arial Black",sans-serif`;const ws=L.map(c=>x.measureText(c).width+6),tw=ws.reduce((a,b)=>a+b,0);let cx=W/2-tw/2-40;
 L.forEach((c,i)=>{const w=ws[i];const broken=(i===2&&Math.sin(tt*11)+Math.sin(tt*3.7)>.6)||(i===9&&(Math.floor(tt*1.6)%5===0||Math.random()<.04));if(c!==' ')neonTube(x,c,cx+w/2,H*.47,fs,'#ff3ab0',night&&!broken);cx+=w});
 neonTube(x,'♨',W-118,H*.47,96,'#ff4a3a',night&&(Math.floor(tt*2)%2===0),'900 96px sans-serif');
 N.t.needsUpdate=true}
function neonBlade(night,tt){const N=NEON.b;if(!N)return;const x=N.x,W=256,H=900;x.clearRect(0,0,W,H);x.fillStyle='#0d0710';x.fillRect(10,10,W-20,H-20);x.textAlign='center';x.textBaseline='middle';
 const nb=26,ph=Math.floor(tt*8);for(let i=0;i<nb;i++){const t_=i/nb,per=2*(W-40)+2*(H-40),d=t_*per;let px,py;if(d<W-40){px=20+d;py=20}else if(d<W-40+H-40){px=W-20;py=20+d-(W-40)}else if(d<2*(W-40)+H-40){px=W-20-(d-(W-40+H-40));py=H-20}else{px=20;py=H-20-(d-2*(W-40)-(H-40))}
  const on=night&&((i+ph)%3!==0);x.beginPath();x.arc(px,py,7,0,7);x.fillStyle=on?'#ffe9a0':'#3a3020';if(on){x.shadowColor='#ffd060';x.shadowBlur=14}x.fill();x.shadowBlur=0}
 neonTube(x,'♨',W/2,120,120,'#ff4a3a',night,'900 120px sans-serif');'HOTEL'.split('').forEach((c,i)=>neonTube(x,c,W/2,250+i*118,108,'#ff3ab0',night&&!(i===3&&Math.sin(tt*9)>.75)));
 N.t.needsUpdate=true}
function neonSub(night,tt){const N=NEON.s;if(!N)return;const x=N.x,W=768,H=128;x.clearRect(0,0,W,H);x.fillStyle='#0d0710';x.fillRect(4,4,W-8,H-8);x.textAlign='center';x.textBaseline='middle';
 neonTube(x,'대실 · 숙박',W*.3,H/2,62,'#3affea',night,'900 62px "Noto Sans KR",sans-serif');const no=Math.floor(tt*.5)%3===0;neonTube(x,'NO',W*.66,H/2,58,'#ff4040',night&&no);neonTube(x,'VACANCY',W*.83,H/2,46,'#7dff3a',night,'900 46px "Arial Black",sans-serif');N.t.needsUpdate=true}
function hotelNeon(){const mk=(N,w,h,x,y,z,ry,ds)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:N.t,transparent:true,side:ds?THREE.DoubleSide:THREE.FrontSide}));m.position.set(X(x),y,z);m.rotation.y=ry;m.userData.dyn=1;PZ.add(m);return m};
 NEON.m=neonCv(1024,200);NEON.b=neonCv(256,900);mk(NEON.m,9,1.76,108,6.4,-7.86,0);const b=mk(NEON.b,1.25,4.4,99.4,6.6,-7.0,Math.PI/2,1);
 const br=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,1.3),lam({color:0x3a3a42}));br.position.set(X(99.4),8.6,-7.3);br.userData.dyn=1;PZ.add(br);const br2=br.clone();br2.position.y=4.6;PZ.add(br2);
 const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xff3ab0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));g.position.set(X(108),6.2,-7.2);g.scale.set(12,4,1);g.userData.dyn=1;PZ.add(g);NEON.g=g;
 const g2=g.clone();g2.material=g.material.clone();g2.position.set(X(99.4),6.6,-7.0);g2.scale.set(3.4,6,1);PZ.add(g2);NEON.g2=g2;neonMain(false,0);neonBlade(false,0)}
function neonTick(dt,night,tt){if(!NEON.m)return;const lx=pl.x-OX;if(lx<50||Math.abs(pl.z)>70||pl.y>50)return;NEON.acc=(NEON.acc||0)+dt;if(NEON.acc<.09&&NEON.night===night)return;NEON.acc=0;NEON.night=night;neonMain(night,tt);neonBlade(night,tt);NEON.g.material.opacity=night?.45+Math.sin(tt*2)*.05:0;NEON.g2.material.opacity=night?.38:0}
function harlemTick(dt){if(S.zone!=='plaza'||!PZ)return;pitTick(dt);{const lx=pl.x-OX;if(!fading&&pl.y<50&&(lx<-66||lx>124||pl.z<-66||pl.z>60)){if(DRV){DRV.x=pl.x=X(-17.4);DRV.z=pl.z=36}else{pl.x=X(-17.4);pl.z=46;pl.y=.3;pl.pose=null}pl.vy=0;saveS();B.tip('🧭 길을 잃었어요… 중앙역 출구 앞으로 돌아왔어요',2600)}}const tt=performance.now()/1000,inH=inHarlem(),h=hzS(),hr=hourNow(),night=hr>=19||hr<6;
 for(const fl of HZ.fires)fl.forEach((m,i)=>{m.scale.set(1+Math.sin(tt*9+i)*.15,1+Math.sin(tt*13+i*2)*.25,1+Math.cos(tt*8+i)*.15);m.rotation.y=tt*(1+i)});
 HZ.flick.forEach((m,i)=>{m.visible=night?(Math.sin(tt*7+i*3)>-.6||Math.random()<.3):false});try{neonTick(dt,night,tt)}catch(e){console.error(e)}if(HZ.lamp)HZ.lamp.intensity=night?1.8:0;if(HZ.lampM){HZ.lampM.color.setHex(night?0xffe0a0:0x6a6a58);HZ.lampL.forEach(l=>l.intensity=night?2.1:0)}
 for(const k in HZ.bosses){const b=HZ.bosses[k];if(b.fight)continue;b.ph+=dt;b.r.torso.position.y=Math.sin(b.ph*1.8)*.12;const d=Math.hypot(pl.x-b.x,pl.z-b.z);const want=d<7?Math.atan2(pl.x-b.x,pl.z-b.z):b.ry0;b.g.rotation.y=lerpAng(b.g.rotation.y,want,Math.min(1,dt*3))}
 if(inH!==HZ.was){HZ.was=inH;if(inH){B.tip(`🏚️ 할렘가 — 법의 테두리 밖. 경찰도 함부로 못 들어와요 (할렘 명성 ${h.rep||0})`,3000);if(!DRV&&!fading&&h.toll!==dayIdx()&&(h.rep||0)<30&&!DF)setTimeout(()=>{if(inHarlem()&&!dlgN)harlemGate(false)},400);if(DRV){B.tip('🚗 패거리들이 휘파람을 불며 길을 비켜요!',1800)}}
  else if(wanted()>=5&&!SW.length)setTimeout(()=>{if(!inHarlem()&&S.zone==='plaza')spawnSwat()},4000)}
 if(!inH){const H_=hands(),ill=[H_.L,H_.R].find(k=>k&&ITEMS[k]&&ITEMS[k].ill);const po=NP.po;if(ill&&po&&po.here&&!po.duel&&!plHidden()&&Math.hypot(pl.x-po.x,pl.z-po.z)<9&&h.illD!==dayIdx()){h.illD=dayIdx();addWanted(1,`불법 무기 소지 (${ITEMS[ill].n})`);B.tip(`🚓 순찰 경찰: “잠깐! 그 ${ITEMS[ill].n}… 불법 유통품이잖아!”`,2600)}return}
 // 🚓 경찰은 입구에서 멈춘다
 if(POL&&!POL.hz){POL.hz=1;POL.stopX=polCar.g.position.x;sfx('thud');B.tone('square',600,200,.4,.05);busted(null,'🚓 끼이익—!','순찰차가 할렘가 입구에서 급정거했어요… “젠장, 저긴 못 들어가!”');setTimeout(()=>{if(POL){polEnd();B.tip('😮‍💨 경찰차를 따돌렸어요! 할렘가 안까진 못 쫓아와요',2600)}},2600)}
 if(poChase){poChase=null;if(NP.po)NP.po.mode='';B.tip('👮 경찰이 할렘 철망 앞에서 멈춰 섰어요… “나중에 보자!”',2400)}
 if(DF&&DF.kind==='police'){dfEnd(0);B.tip('👮 경찰이 할렘 안으로는 따라오지 못해요!',2200)}
 if(SW.length){SW.splice(0).forEach(s=>PZ.remove(s.g));busted(null,'🛡️ 특공대 철수','“할렘 진입은 승인이 안 났다… 일단 물러난다!”')}
 // 수배 가라앉히기 — 안에서 1시간 숨어 지내면 1단계
 if(wanted()>0){h.hm=(h.hm||0)+dt*2.4;if(h.hm>=60){h.hm=0;S.pz.wt--;B.tip(S.pz.wt?`🕶️ 할렘에 숨어 지내는 사이 수배가 가라앉았어요 (${S.pz.wt}단계)`:'✅ 할렘에 숨어 있는 사이 수배가 풀렸어요',2600);drawHud();saveS()}}else h.hm=0;
 // 🌙 밤엔 시비 거는 양아치
 if(night&&!DRV&&!DF&&!fading&&!dlgN&&pl.y<50&&(h.rep||0)<40){HZ.mug=(HZ.mug||0)+dt;if(HZ.mug>45){HZ.mug=0;if(Math.random()<.5){const a=Math.random()*6.28;hzThug(pl.x+Math.cos(a)*6,pl.z+Math.sin(a)*6,['할렘 양아치','술 취한 건달','칼자국 사내'][Math.random()*3|0],5);B.tip('🌙 “어이, 거기. 밤길에 혼자 다니면 위험하지 않나? 주머니 좀 털어 보자!”',2800)}}}}

function buildPlaza(){if(pzBuilt)return;pzBuilt=true;S.pz=S.pz||{};PZ=new THREE.Group();scene.add(PZ);CUR=PZ;
 // 바닥: 광장 · 도로 · 공원
 for(const[a,b,c,d]of[[-60,-60,60,44],[-60,48,60,64],[-60,44,-25,48],[-19,44,60,48]])PB(a,-.5,b,c,0,d,PMt.asph);PB(-17,0,-17,17,.05,17,PMt.pave);
 for(const[a,b,c,d]of[[-44,42,44,44],[-44,48,44,50],[-44,44,-25,48],[-19,44,44,48]])PB(a,0,b,c,.12,d,PMt.conc);PB(-44,.12,41.9,44,.2,42.1,M.white,{solid:false});
 for(const[a,b,c,d]of[[-30,-30,30,-26],[-30,26,30,30],[-30,-26,-26,26],[26,-26,30,26],[-19.5,-19.5,19.5,-17],[-19.5,17,19.5,19.5],[-19.5,-17,-17,17],[17,-17,19.5,17]])PB(a,0,b,c,.12,d,PMt.conc);
 { const Y=lam({color:0xf2c230});for(let k=-22;k<22;k+=4){if(k>-5&&k<3)continue;PB(k,.01,-22.83,k+2,.02,-22.67,Y,{solid:false});PB(k,.01,22.67,k+2,.02,22.83,Y,{solid:false});PB(-22.83,.01,k,-22.67,.02,k+2,Y,{solid:false});PB(22.67,.01,k,22.83,.02,k+2,Y,{solid:false})}
  // 횡단보도 — 차가 다니는 방향과 나란한 흰 막대를 길 건너는 방향으로 차례로 (실제 도로식)
  for(const s of[-1,1]){const z0=s>0?19.9:-25.9;for(let k=0;k<6;k++){const a=z0+k*1.05;PB(-2.6,.01,a,2.6,.025,a+.5,PMt.line,{solid:false});PB(a,.01,-2.6,a+.5,.025,2.6,PMt.line,{solid:false})}}}
 // 북쪽 사옥 앞마당 · 서쪽/동쪽 보도 (도로와 인도 구분)
 for(const[a,b,c,d]of[[-19.5,-34,46,-30],[16,-37.3,46,-34],[-19.5,-46,-14,-34],[14,-46,16,-34],[30,-30,46,-26]])PB(a,0,b,c,.12,d,PMt.conc);
 for(const[a,b,c,d]of[[-46,-26,-30,30],[42,-26,46,30]])PB(a,0,b,c,.07,d,PMt.conc);
 PB(-19.6,.12,-34,-19.4,.14,-30,M.white,{solid:false});for(let x=-25.4;x<-20;x+=1)PB(x,.12,-30,x+.5,.135,-26,PMt.line,{solid:false});
 for(let z=30.5;z<41.6;z+=1)PB(-3,.01,z,3,.025,z+.5,PMt.line,{solid:false});for(let x=-42;x<42;x+=4)if(Math.abs(x)>4)PB(x,.01,38.42,x+2,.02,38.58,lam({color:0xf2c230}),{solid:false});
 PB(30,0,-26,42,.06,22,PMt.grass);roadLinks();
 // 외곽 빌딩 숲
 const BLD=[[-60,-60,-40,-40,28,PMt.fac],[-38,-60,-16,-46,22,PMt.fac2],[40,-60,44,-42,34,PMt.fac],[-60,50,-44,64,24,PMt.fac2],[44,50,60,64,22,PMt.fac],[-60,-38,-46,26,26,PMt.fac]];
 for(const[a,b,c,d,h,m]of BLD)building(a,b,c,d,h,m);
 const SHOPS=[['☕ 카페 모닝','#6b4126'],['📚 서점','#6a4a2a'],['📦 택배 영업소','#1d4e9a'],['🍜 김밥천국','#e8703a'],['🌷 꽃집','#d0508a'],['🏠 부동산','#3a6a8a'],['👕 세탁소','#2d8ab7'],['🍗 치킨집','#e8a020'],['📱 휴대폰','#c8323a'],['✂️ 미용실','#8a4ab0']];let si=0;
 const front=(x0,z0,x1,z1,face)=>{const sh=SHOPS[si++%SHOPS.length],aw=lam({color:parseInt(sh[1].slice(1),16)}),hor=face==='s'||face==='n',L=hor?x1-x0:z1-z0,c=hor?(x0+x1)/2:(z0+z1)/2;
  const fz=face==='s'?z1:face==='n'?z0:0,fx=face==='e'?x1:face==='w'?x0:0,o=(face==='s'||face==='e')?.06:-.06,ry=face==='s'?0:face==='n'?Math.PI:face==='e'?Math.PI/2:-Math.PI/2;
  const W=Math.min(L-2,10);
  if(hor){PB(c-W/2,0,fz-.02*Math.sign(o),c+W/2,3,fz+o,M.glass,{solid:false});PB(c-W/2-.1,3,fz,c+W/2+.1,3.25,fz+o*2,M.dark,{solid:false});PB(c-.7,0,fz,c+.7,2.4,fz+o*1.3,M.wood,{solid:false});PB(c+.45,1.1,fz,c+.55,1.3,fz+o*2.4,M.steel,{solid:false});
   PB(c-W/2,3.25,fz,c+W/2,3.55,fz+o*16,aw,{solid:false});PS(sh[0],null,c,4.2,fz+o*1.5,ry,Math.min(W,6),.9,sh[1],'#fff');
   for(let k=-2;k<=2;k++)if(k)PB(c+k*W/5-.05,0,fz,c+k*W/5+.05,3,fz+o*1.2,M.steel,{solid:false})}
  else{PB(fx-.02*Math.sign(o),0,c-W/2,fx+o,3,c+W/2,M.glass,{solid:false});PB(fx,3,c-W/2-.1,fx+o*2,3.25,c+W/2+.1,M.dark,{solid:false});PB(fx,0,c-.7,fx+o*1.3,2.4,c+.7,M.wood,{solid:false});
   PB(fx,3.25,c-W/2,fx+o*16,3.55,c+W/2,aw,{solid:false});PS(sh[0],null,fx+o*1.5,4.2,c,ry,Math.min(W,6),.9,sh[1],'#fff')}
  // 옥상 설비
  };
 for(const[a,b,c,d]of BLD){if(d<=-40)front(Math.max(a,-40),b,Math.min(c,40),d,'s');else if(b>=40){if(c-a>20){front(a,b,(a+c)/2,d,'n');front((a+c)/2,b,c,d,'n')}else front(Math.max(a,-40),b,Math.min(c,40),d,'n')}else if(c<=-44)front(a,Math.max(b,-36),c,Math.min(d,36),'e');else if(a>=44)front(a,Math.max(b,-36),c,Math.min(d,36),'w')}
 for(const[a,b,c,d,h]of BLD){PB(a+2,h+.4,b+2,a+5,h+2,b+4,M.steel,{solid:false});PB(c-5,h+.4,d-4,c-3,h+1.4,d-2,M.white,{solid:false})}
 // 🌆 v354: 스테이지 경계 너머 — 도로가 계속 이어지는 도시 원경 (오픈월드 느낌)
 { const F=(a,y0,b,c,y1,d,m)=>PB(Math.min(a,c),y0,Math.min(b,d),Math.max(a,c),y1,Math.max(b,d),m,{solid:false}),Y=lam({color:0xf2c230}),LH=new THREE.MeshBasicMaterial({color:0xfff6d8}),FM=[PMt.fac,PMt.fac2,PMt.fac,PMt.fac2],rr=(i,k)=>{const h=Math.sin(i*127.1+k*311.7+57)*43758.5453;return h-Math.floor(h)};
  const AW=[0xc8323a,0x2d6fb7,0x3a7a4a,0xf2a23a,0x6a3a8a,0x2a2f3a],SG=['카페','약국','분식','PC방','부동산','꽃집','안경','치킨','은행','빵집','세탁소','미용실'];let si=0;
  for(const s of[-1,1]){const L=s*44,R0=s*300;
   F(s*60,-.5,30,R0,0,42,PMt.asph);if(s>0){F(44,0,26,46,.12,30,PMt.conc);F(56,0,26,R0,.12,30,PMt.conc);F(44,-.5,26,58,.02,30,PMt.asph)}else F(L,0,26,R0,.12,30,PMt.conc);F(L,0,42,R0,.12,50,PMt.conc);F(s*60,0,50,R0,.12,52,PMt.conc);
   F(s>0?56:L,.12,29.9,R0,.2,30.1,M.white);F(L,.12,41.9,R0,.2,42.1,M.white);for(let x=42;x<300;x+=4)F(s*x,.01,38.42,s*(x+2),.02,38.58,Y);
   for(const cx of[110,190,262]){for(let z=30.5;z<41.6;z+=1)F(s*(cx-3),.01,z,s*(cx+3),.025,z+.5,PMt.line)}
   for(let x=52;x<300;x+=18)for(const[z0,z1]of[[27.2,27.4],[48.6,48.8]]){if(s>0&&x<58&&z0<40)continue;F(s*x-.08,0,z0,s*x+.08,6,z1,M.steel);const zz=z0<40?27.3:48.7,dz=z0<40?1.4:-1.4;F(s*x-.08,5.9,zz,s*x+.08,6.05,zz+dz,M.steel);F(s*x-.25,5.7,zz+dz-.3,s*x+.25,5.9,zz+dz+.3,LH)}
   for(let x=61;x<300;x+=24){for(const z of[28,47.2]){natTree(X(s*x),z,1,0,PZ,1)}}
   for(const side of[0,1]){let x=46,i=side*100+(s>0?0:500);while(x<300){const w=10+rr(i,1)*14,dep=14+rr(i,2)*16,h=(x<80?16:12)+rr(i,3)*(x>150?50:32),m=FM[(rr(i,4)*4)|0],z0=side?50:26-dep,z1=side?50+dep:26,xa=s*x,xb=s*(x+w);
     if(!(s>0&&x<122&&side===0)&&!(s<0&&x<60&&side===0)){F(xa,0,z0,xb,h,z1,m);F(xa+s*.6,h,z0+.6,xb-s*.6,h+.6,z1-.6,M.steel);{const fz=side?50:26,ad=side?-1:1;for(const xx of[xa,xb])F(xx-.25,4.4,fz-.25,xx+.25,h+.3,fz+.25,PMt.fin);F(xa,h-.45,fz+ad*.05,xb,h-.25,fz-ad*.12,i%3?PMt.crownC:PMt.crownW);if(h>34)F((xa+xb)/2-.25,h+.6,(z0+z1)/2-.25,(xa+xb)/2+.25,h+1.1,(z0+z1)/2+.25,PMt.beacon)}
      if(x<170){const fz=side?50:26,ad=side?-1:1;F(xa+s*.4,3,fz,xb-s*.4,3.5,fz+ad*1.2,lam({color:AW[(rr(i,5)*AW.length)|0]}));if(x<140&&si<16){PS(SG[si%SG.length],null,(xa+xb)/2,4.3,fz+ad*.06,side?Math.PI:0,Math.min(5,w*.6),.9,['#1d3e8a','#c8323a','#2a6a3a','#5a3a20'][si%4],'#ffffff');si++}}}
     x+=w+rr(i,6)*2;i++}}
   PB(s*58.6-.2,0,26,s*58.6+.2,12,50,M.steel,{dyn:1}).visible=false}
  // 아득한 스카이라인 — 사방으로 이어지는 빌딩숲
  let k=0;for(let gx=-176;gx<=176;gx+=22)for(let gz=-176;gz<=176;gz+=22){k++;if(Math.max(Math.abs(gx),Math.abs(gz))<96)continue;if(Math.abs(gx)>=58&&gz>12&&gz<64)continue;if(gx>50&&gz>-66&&gz<30)continue;if(gx>20&&gx<90&&gz<-40)continue;const w=12+rr(k,7)*8,d=12+rr(k,8)*8,h=30+rr(k,9)*85,ox=(rr(k,10)-.5)*6,oz=(rr(k,11)-.5)*6;tower(F,k,gx+ox,gz+oz,w,d,h,[PMt.fac,PMt.fac2,PMt.fac3][k%3],rr)}
  for(const[a,b,c,d]of[[-200,-200,200,39.5],[-200,52.5,200,200],[-200,39.5,-45.5,52.5],[-19,39.5,200,52.5]])F(a,-.6,b,c,-.55,d,PMt.asph)}
 // 🚗 주차된 차 (한 대는 키가 꽂혀 있음)
 { const T=['sedan','suv','sedan','taxi','suv','sedan','sedan'],C=[0xc8323a,0xf2f2f2,0x2a2a32,0xf2a23a,0x2d6fb7,0x9aa3ad,0x3a7a4a];let i=0;
  for(const[x,z]of[[-8,31.4],[-14,31.4],[16,31.4],[10,31.4],[-34,31.4],[30,31.4],[36,31.4]]){const tp=T[i],v=mkVehicle(tp,C[i],0);v.g.position.set(X(x),0,z);v.g.rotation.y=Math.PI/2;PZ.add(v.g);
   const pc={g:v.g,v,x:X(x),z,ry:Math.PI/2,key:i===2,i,home:[X(x),z]};pc.sol={x0:pc.x-v.len/2,x1:pc.x+v.len/2,y0:0,y1:1.5,z0:z-v.w/2,z1:z+v.w/2};SOL.push(pc.sol);pkCars.push(pc);i++}}
 // 🚕 달리는 차 — 세단 · SUV · 택시 · 탑차 · 버스 (운전자 탑승)
 { const T=['sedan','bus','taxi','suv','van','sedan','taxi','sedan','suv','bus','sedan','van','taxi','suv'],C=[0xd8d8de,0x2fa84f,0xf2a23a,0x2a2a32,0xffffff,0xc8323a,0xf2a23a,0x2d6fb7,0x9aa3ad,0x2d6fb7,0x3a3a42,0xe8e0c8,0xf2a23a,0x5a2a2a];
  for(let i=0;i<T.length;i++){const v=mkVehicle(T[i],C[i],1);PZ.add(v.g);const lane=i%2;pCars.push({m:v.g,v,len:v.len,x:X(-240+i*36),z:lane?40.2:36.8,dir:lane?-1:1,sp:T[i]==='bus'?6:7+Math.random()*3,v0:0,v:0,bt:0,arg:0})}}
 polCar=mkVehicle('police',0xffffff,1);polCar.g.visible=false;PZ.add(polCar.g);
 for(const w of[PB(-44,0,-44,16,8,-43.8,M.dark,{dyn:1}),PB(40,0,-44,44,8,-43.8,M.dark,{dyn:1}),PB(15.8,0,-60.5,16,8,-44,M.dark,{dyn:1}),PB(16,0,-60.5,40,8,-60.2,M.dark,{dyn:1}),PB(-44,0,-44,-43.8,8,26,M.dark,{dyn:1})])w.visible=false;PB(-44,0,50,-40,8,50.2,PMt.fac2);PB(40,0,50,44,8,50.2,PMt.fac);
 // 🚇 지하철 출구 — 남쪽 인도 위 (계단은 서쪽으로 내려감)
 for(let i=0;i<12;i++)PB(-19-(i+1)*.5,-4,44,-19-i*.5,-(i+1)*.25,48,M.floor);
 PB(-25.2,-.5,43.8,-25,3.2,48.2,M.dark);PB(-25.2,-4,43.8,-19,1,44,M.steel);PB(-25.2,-4,48,-19,1,48.2,M.steel);PB(-25.2,1,43.8,-19.2,3.2,43.9,M.glass);PB(-25.2,1,48.1,-19.2,3.2,48.2,M.glass);
 PB(-19.25,0,43.75,-19.05,3.2,43.95,M.steel,{solid:false});PB(-19.25,0,48.05,-19.05,3.2,48.25,M.steel,{solid:false});PB(-25.5,3.2,43.5,-18.6,3.5,48.5,M.glass,{solid:false});PB(-25.5,3.5,43.5,-18.6,3.62,48.5,lam({color:0x1d6e3a}),{solid:false});
 for(let i=0;i<3;i++)PB(-20.5-i*1.6,-.7-i*.8,45.2,-20.3-i*1.6,-.6-i*.8,46.8,M.light,{solid:false});PB(-24.8,2.9,44.4,-19.4,3.05,47.6,M.dark,{solid:false});PB(-24,2.84,45.4,-20,2.9,46.6,M.light,{solid:false});
 for(const s of[44.25,47.75]){const r=new THREE.Mesh(new THREE.BoxGeometry(6.7,.08,.08),M.steel);r.position.set(X(-22),-.6,s);r.rotation.z=-Math.atan2(3,6);r.userData.dyn=1;PZ.add(r)}
 // 🚇 v356: 계단 아래로 실제 대합실이 보이게 — 통로 · 개찰구 · 조명 (지하라 밤낮 없이 밝음)
 { const em=(c,e)=>{const m=LMAT({color:c,emissive:e});m.userData.noCast=1;m.userData.noRecv=1;return m},TW=em(0xdfe4e8,0x464a4e),TF=em(0xa9adb2,0x34373a),TD=em(0x3a4048,0x14181c),LT=new THREE.MeshBasicMaterial({color:0xf6faff}),GR=new THREE.MeshBasicMaterial({color:0x3fe07a}),RD=new THREE.MeshBasicMaterial({color:0xff4a3a}),YL=em(0xf2c230,0x8a6a10);
  const F=(a,y0,b,c,y1,d,m)=>PB(a,y0,b,c,y1,d,m,{solid:false});
  F(-33,-4,44,-25,-3,48,TF);F(-33,-3,43.6,-25,-.6,43.8,TW);F(-33,-3,48.2,-25,-.6,48.4,TW);F(-33,-.6,43.6,-25,-.5,48.4,TW);F(-33,-2.98,45.85,-25,-2.96,46.15,YL);
  for(let x=-32;x<-25;x+=2.2)F(x,-.66,45.4,x+1.2,-.62,46.6,LT);
  F(-45,-4,40,-33,-3,52,TF);F(-45.2,-3,40,-45,-.6,52,TW);F(-45,-3,39.8,-33,-.6,40,TW);F(-45,-3,52,-33,-.6,52.2,TW);F(-33.2,-3,40,-33,-.6,43.6,TW);F(-33.2,-3,48.4,-33,-.6,52,TW);F(-45,-.6,39.8,-33,-.5,52.2,TW);
  for(const z of[42,46,50])for(let x=-44;x<-34;x+=3)F(x,-.66,z-.3,x+2,-.62,z+.3,LT);
  for(const[x,z]of[[-36,42.8],[-42,49.6]])F(x-.35,-3,z-.35,x+.35,-.6,z+.35,TD);
  for(let z=41;z<=51;z+=1.6){F(-38.2,-3,z-.18,-37.8,-2,z+.18,TD);F(-38.25,-2.05,z-.08,-37.75,-2,z+.08,(z|0)%3?GR:RD)}F(-38.3,-1.4,41,-37.7,-1,51,TD);PS('🎫 개찰구  Gates','◀ 승강장 Platforms',-37.68,-1.2,46,Math.PI/2,5,.38,'#111','#ffd23a');
  for(const[z,t,c]of[[41.2,'어나더 시티 · 새 생활 시작!','#2d6fb7'],[50.8,'제로 연구소 · 더 나은 내일','#3a7a4a']]){F(-44.98,-2.3,z-1.4,-44.9,-1,z+1.4,LT);PS(t,null,-44.88,-1.65,z,Math.PI/2,2.6,1.2,c,'#ffffff')}
  F(-34.2,-3,50.9,-33.4,-1.2,51.8,em(0xc8323a,0x501010));F(-34.25,-2,51,-34.2,-1.4,51.7,LT);PS('↓ 승강장 · 개찰구','B1  Gates',-28,-.95,45.99,Math.PI/2,2.6,.45,'#111','#ffd23a');
  const hall=[];for(const[x,z,ry,lk]of[[-40,43,Math.PI/2,0],[-41.5,49,-Math.PI/2,1],[-43,45,Math.PI/2,2]]){const g=mkPerson(randLook());g.position.set(X(x),-3,z);g.rotation.y=ry;PZ.add(g);hall.push(g)}PZ.userData.hall=hall}
 PS('🚇 중앙역','CENTRAL STATION · 출구 1',-18.55,4.1,46,Math.PI/2,4.2,.8,'#1d6e3a','#fff');PS('🚇 중앙역 1번 출구',null,-21.9,4.1,48.55,0,4.4,.6,'#1d6e3a','#fff');
 PB(-16.9,0,43.1,-16.7,3.6,43.3,M.steel,{solid:false});PS('🚇','2',-16.8,3.9,43.35,0,.9,.9,'#2fa84f','#fff');
 PI_(-18.4,46,2,'🚇 중앙역으로 내려가기',()=>exitPlaza());
 // 🏬 남쪽 상가 — 들어갈 수 있는 가게 6곳 (2층 위로는 건물)
 if(!PMt.facS){PMt.facS=PMt.fac.clone();PMt.facS.userData={ts:PMt.fac.userData.ts,noCast:1};PMt.fac2S=PMt.fac2.clone();PMt.fac2S.userData={ts:PMt.fac2.userData.ts,noCast:1};PMt.facS.userData.ei=PMt.fac2S.userData.ei=1.6;STDM.push(PMt.facS,PMt.fac2S);PMt.shopGl=LMAT({color:0xe8f6ff,transparent:true,opacity:.14,depthWrite:false});PMt.shopIn=lam({color:0xffffff});PMt.shopIn.userData.noRecv=1}
 for(const[a,c,h,m0]of[[-40,-14,18,PMt.fac],[-14,14,26,PMt.fac2],[14,40,30,PMt.fac2]]){const m=m0===PMt.fac?PMt.facS:PMt.fac2S;PB(a,4.4,50,c,h,64,m);PB(a,0,57,c,4.4,64,m);PB(a+2,h+.4,52,a+5,h+2,54,M.steel,{solid:false});PB(c-5,h+.4,60,c-3,h+1.4,62,M.white,{solid:false})}
 for(const sp of SHOP2){const[a,c]=sp.x,cx=(a+c)/2,dx=sp.door,col=parseInt(sp.col.slice(1),16),aw=lam({color:col});
  const fm=lam({color:sp.floor}),wm=lam({color:sp.wall});sp.fm=fm;sp.wm=wm;fm.userData.noRecv=wm.userData.noRecv=1;PB(a,0,50,c,.06,57,fm,{solid:false});PB(a,0,50.2,a+.15,4.4,57,PMt.shopIn);PB(c-.15,0,50.2,c,4.4,57,PMt.shopIn);PB(a+.15,.06,56.85,c-.15,4.4,57,wm,{solid:false});PB(a+.15,4.3,50.2,c-.15,4.4,56.85,PMt.shopIn,{solid:false});
  PB(a,0,50,dx-.8,3.2,50.12,PMt.shopGl);PB(dx+.8,0,50,c,3.2,50.12,PMt.shopGl);PB(dx-.8,2.6,50,dx+.8,3.2,50.12,PMt.shopGl);PB(a,3.2,49.9,c,4.4,50.2,M.dark);
  for(let x=a;x<=c;x+=2.6)if(Math.abs(x-dx)>.9)PB(x-.05,0,49.96,x+.05,3.2,50.16,M.steel,{solid:false});PB(dx-.86,0,49.96,dx-.76,2.6,50.16,M.steel,{solid:false});PB(dx+.76,0,49.96,dx+.86,2.6,50.16,M.steel,{solid:false});
  PB(a+.4,3.05,48.7,c-.4,3.2,49.9,aw,{solid:false});sp.sgn=PS(sp.n,sp.sub,cx,3.8,49.86,Math.PI,Math.min(c-a-2,8),.85,sp.col,'#fff');sp.sOpen=PS('🟢 OPEN · 입구',sp.hr,dx,2.95,49.86,Math.PI,1.5,.34,'#2fa84f','#fff');sp.sClose=PS('🔴 CLOSED',sp.hr,dx,2.95,49.85,Math.PI,1.5,.34,'#8a1a1a','#fff');sp.sOpen.userData.dyn=sp.sClose.userData.dyn=1;
  { const fc=lam({color:col});PB(dx-1.02,0,49.86,dx-.8,2.78,50.22,fc,{solid:false});PB(dx+.8,0,49.86,dx+1.02,2.78,50.22,fc,{solid:false});PB(dx-1.02,2.6,49.86,dx+1.02,2.78,50.22,fc,{solid:false});PB(dx-1.1,.12,48.6,dx+1.1,.15,49.85,lam({color:0x3a2a22}),{solid:false});PB(dx-.5,.15,49,dx+.5,.16,49.5,lam({color:col}),{solid:false});
   sp.doors=[PB(dx-.8,0,50.02,dx,2.6,50.1,PMt.shopGl,{dyn:1}),PB(dx,0,50.02,dx+.8,2.6,50.1,PMt.shopGl,{dyn:1})];sp.doors.forEach((d,i)=>{d.userData.x0=d.position.x;d.userData.dir=i?1:-1;d.add(partMesh([[.07,2.6,.1,0x8a96a4,(i?-.36:.36),0,0],[.8,.07,.1,0x8a96a4,0,1.27,0],[.8,.07,.1,0x8a96a4,0,-1.27,0],[.05,.5,.06,0xd8d8d8,(i?-.28:.28),.1,-.08]]))})}
  sp.ceil=new THREE.MeshBasicMaterial({color:0xfff6e0});for(const z of[51.5,53.5,55.5])PB(a+1,4.24,z-.25,c-1,4.3,z+.25,sp.ceil,{solid:false});
  const L=sp.props(cx,a,c);if(L.length){const mm=partMesh(L);mm.material=mm.material.clone();sp.pm=mm;mm.position.set(OX,0,0);mm.userData.dyn=1;mm.userData.noRecv=1;PZ.add(mm)}
  for(const q of sp.sol||[])PB(q[0],0,q[1],q[2],q[3],q[4],M.dark,{solid:true,dyn:1}).visible=false;
  if(sp.keep){const g=mkPerson(sp.keep);g.traverse(o=>o.userData.noRecv=1);g.position.set(X(sp.kx),0,sp.kz);g.rotation.y=Math.PI;PZ.add(g);sp.kg=g;const tg=nameTag(sp.kn,'#ffe8a0');tg.position.y=2.2;g.add(tg)}
  PI_(sp.ix,sp.iz,1.7,sp.n,()=>shopMenu(sp),{dynLabel:()=>shopOpen(sp)?sp.lbl:sp.n+' (영업 끝)'})}
 // 🏙️ 남쪽 인도 거리 — 가로등 · 가로수 · 버스정류장 · 신호등 · 볼라드
 { const L=[];for(let x=-40;x<=40;x+=12){if(x>-28&&x<-14)continue;L.push([.18,5.2,.18,0x3a3a42,x,2.6,42.7],[.18,.18,1.2,0x3a3a42,x,5.2,42.2],[.5,.16,.4,0xfff2c8,x,5.08,41.7])}
  for(let x=-34;x<=34;x+=12){if(x>-28&&x<-12)continue;L.push([1.4,.5,1.4,0x8a8a8a,x,.37,43.2],[1.2,.1,1.2,0x5a3a20,x,.65,43.2],[.01,.01,.01,0x6a4a2a,x,1,43.2]);natTree(X(x),43.2,.92,.7,PZ)}
  for(let x=-12;x<=12;x+=1.6)if(Math.abs(x)>3.4)L.push([.22,.7,.22,0x3a3a42,x,.47,42.3],[.24,.08,.24,0xf2c230,x,.78,42.3]);
  L.push([6,.12,1.6,0x9aa3ad,11,3,49.1],[.12,3,.12,0x3a3a42,8.1,1.5,49.7],[.12,3,.12,0x3a3a42,13.9,1.5,49.7],[5.6,2.2,.06,0xbfe8ff,11,1.6,49.85],[3.4,.12,.5,0x8a6a4a,11,.55,49.4],[3.4,.5,.1,0x8a6a4a,11,.85,49.62]);
  for(const[x,z,f]of[[-3.6,41.8,1],[3.6,30.4,-1]])L.push([.18,3.4,.18,0x3a3a42,x,1.7,z],[.36,1,.36,0x222222,x,3.6,z],[.24,.24,.06,0xff4040,x,3.95,z-f*.2],[.24,.24,.06,0x40ff80,x,3.3,z-f*.2]);
  const m=partMesh(L);m.position.set(OX,.12,0);m.userData.dyn=1;PZ.add(m);
  for(let x=-34;x<=34;x+=12){if(x>-28&&x<-12)continue;PB(x-.7,0,42.5,x+.7,.6,43.9,M.dark,{solid:true,dyn:1}).visible=false}
  PS('🚌 중앙역 정류장','101 · 202 · 707',11,3.6,48.95,0,3.2,.7,'#1d4e9a','#fff');
  PS('🌳 중앙 광장공원 ↑','CENTRAL PARK',-5.2,2.8,42.4,Math.PI,3.2,.7,'#2f7a3a','#fff');
  const ad=cvTex(256,96,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#ff5a8a');g.addColorStop(1,'#ffb43a');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='bold 30px sans-serif';c.textAlign='center';c.fillText('🍗 어나더치킨',W/2,44);c.font='bold 20px sans-serif';c.fillText('오늘 밤 1+1 · 배달 OK',W/2,78)});
  const adm=new THREE.Mesh(new THREE.PlaneGeometry(14,5.2),new THREE.MeshBasicMaterial({map:ad}));adm.position.set(X(-27),12,49.9);adm.rotation.y=Math.PI;adm.userData.dyn=1;PZ.add(adm);PB(-34.3,9.2,49.95,-19.7,14.8,50,M.dark,{solid:false});
 }
 // 🌳 광장공원 (축소 — 둘레에 순환도로)
 { const TR=[[13,13,1],[14.6,7,.8],[7,14.6,.85]];for(const sx of[-1,1])for(const sz of[-1,1]){const r=(a,b,c,d)=>PB(Math.min(a*sx,c*sx),.05,Math.min(b*sz,d*sz),Math.max(a*sx,c*sx),.09,Math.max(b*sz,d*sz),PMt.grass,{solid:false});r(9,2.5,16.6,16.6);r(2.5,9,9,16.6)}
  const L=[];for(const sx of[-1,1])for(const sz of[-1,1]){for(const[a,b]of[[3.5,14]])L.push([b-a,.9,.6,0x2f8a3a,sx*(a+b)/2,.5,sz*16.7],[.6,.9,b-a,0x2f8a3a,sx*16.7,.5,sz*(a+b)/2]);
   for(const[x,z,h]of TR)natTree(X(sx*x),sz*z,h*1.15,0,PZ);
   for(let i=0;i<5;i++)L.push([.5,.35,.5,[0xff6aa8,0xffd23a,0xffffff,0xc85aff,0xff8a3a][(i+(sx>0?1:0)+(sz>0?2:0))%5],sx*(10.5+i*.7),.25,sz*3.6],[.5,.35,.5,[0xff6aa8,0xffd23a,0xffffff,0xc85aff,0xff8a3a][(i+3)%5],sx*3.6,.25,sz*(10.5+i*.7)]);
   L.push([.16,3.6,.16,0x3a3a42,sx*4,1.8,sz*12],[.5,.3,.5,0xfff2c8,sx*4,3.7,sz*12],[.16,3.6,.16,0x3a3a42,sx*12,1.8,sz*4],[.5,.3,.5,0xfff2c8,sx*12,3.7,sz*4],[.18,4.4,.18,0x3a3a42,sx*19,2.2,sz*19],[.5,.3,.5,0xfff2c8,sx*19,4.4,sz*19])}
  const m=partMesh(L);m.position.set(OX,0,0);m.userData.dyn=1;PZ.add(m);
  for(const sx of[-1,1])for(const sz of[-1,1]){PB(Math.min(sx*3.5,sx*14),0,sz*16.7-.3,Math.max(sx*3.5,sx*14),.95,sz*16.7+.3,M.dark,{solid:true,dyn:1}).visible=false;PB(sx*16.7-.3,0,Math.min(sz*3.5,sz*14),sx*16.7+.3,.95,Math.max(sz*3.5,sz*14),M.dark,{solid:true,dyn:1}).visible=false;
   for(const[x,z]of TR)PB(sx*x-.3,0,sz*z-.3,sx*x+.3,2,sz*z+.3,M.dark,{solid:true,dyn:1}).visible=false}
  PS('🌳 중앙 광장공원','CENTRAL PARK · 분수대',0,2.6,17.6,0,4.4,.8,'#2f7a3a','#fff');PB(-.1,0,17.4,.1,2.2,17.6,M.steel,{solid:false});
 }
 // ⛲ 분수대
 PB(-5,0,-5,5,.7,-4.4,PMt.conc);PB(-5,0,4.4,5,.7,5,PMt.conc);PB(-5,0,-4.4,-4.4,.7,4.4,PMt.conc);PB(4.4,0,-4.4,5,.7,4.4,PMt.conc);
 PB(-4.4,0,-4.4,4.4,.45,4.4,PMt.water,{solid:false});PB(-.6,0,-.6,.6,2.2,.6,PMt.conc);PB(-1.2,2.2,-1.2,1.2,2.4,1.2,PMt.conc);
 const spray=new THREE.Mesh(new THREE.CylinderGeometry(.08,.5,1.6,8,1,true),new THREE.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.5,side:THREE.DoubleSide}));spray.position.set(X(0),3.2,0);PZ.add(spray);spray.userData.dyn=1;PZ.userData.spray=spray;
 for(const[a,b]of[[0,5.6],[0,-5.6],[5.6,0],[-5.6,0]])PI_(a,b,2.2,'⛲ 분수대',()=>has('jug')?fillJug():fountainMenu(),{dynLabel:()=>has('jug')?'🪣 빈 물통에 물 담기':'⛲ 분수대 (물 · 동전)',pri:1});
 pbench(8,7,0);pbench(-8,7,0);pbench(8,-7,1);for(const[a,b]of[[-8,6.4],[8,-6.4],[36,5.4],[36,-17.4]])PI_(a,b,1.4,'🪑 벤치에서 자기',()=>{if(isRain()&&!underRoof()){B.tip('☔ 벤치가 흠뻑 젖어서 누울 수 없어요',1800);return}sleepAt('bench')});
 // 📺 전광판 빌딩 (북쪽)
 // 🏢 누리미디어 사옥 — 1층 로비 · 2층 사무실 · 위층은 전광판
 { const pm=(L,x,y,z)=>{const m=partMesh(L);m.position.set(X(x),y,z);m.userData.dyn=1;PZ.add(m);return m},MW=lam({color:0xe9e6df}),CP=lam({color:0x6e7c8e}),TL=lam({color:0x1fbf9f}),inv=(a,b,c,d,e,f)=>{PB(a,b,c,d,e,f,M.dark,{solid:true,dyn:1}).visible=false};
  PB(-14,8.6,-44,14,34,-34,PMt.fac);PB(-14.2,34,-44.2,14.2,34.4,-33.8,M.dark,{solid:false});
  PB(-14,0,-44,14,8.6,-43.7,M.white);PB(-14,0,-43.7,-13.7,8.6,-34,M.white);PB(13.7,0,-43.7,14,8.6,-34,M.white);
  PB(-13.7,0,-43.7,13.7,.06,-34.2,MW,{solid:false});PB(-13.7,4,-43.7,13.7,4.4,-34.2,CP);PB(-14,4,-34.32,14,4.4,-34,M.dark,{solid:false});
  for(const z of[-36,-39,-42])PB(-12,3.92,z-.12,12,3.98,z+.12,M.light,{solid:false}),PB(-12,8.52,z-.12,12,8.58,z+.12,M.light,{solid:false});
  // 정면 커튼월
  PB(-14,0,-34.2,-1.6,4,-34.02,M.glass);PB(1.6,0,-34.2,14,4,-34.02,M.glass);PB(-1.6,3,-34.2,1.6,4,-34.02,M.glass);PB(-14,4.4,-34.2,14,8.6,-34.02,M.glass);
  for(let x=-14;x<=14;x+=2)if(Math.abs(x)!==0)PB(x-.06,0,-34.24,x+.06,8.6,-33.98,M.steel,{solid:false});PB(-1.66,0,-34.24,-1.54,3,-33.98,M.steel,{solid:false});PB(1.54,0,-34.24,1.66,3,-33.98,M.steel,{solid:false});
  PB(-3,3.3,-34,3,3.5,-31.8,M.dark,{solid:false});PS('NURI MEDIA  누리미디어',null,0,9.6,-33.95,0,9,1.1,'#ffffff','#0f6f9c');PS('누리미디어 · 방문객은 안내데스크로',null,0,3.75,-31.78,0,3.6,.32,'#1fbf9f','#ffffff');
  bDoor=[PB(-1.55,0,-34.16,0,3,-34.06,M.glass,{dyn:1}),PB(0,0,-34.16,1.55,3,-34.06,M.glass,{dyn:1})];bDoor.forEach((d,i)=>{d.userData.x0=d.position.x;d.userData.dir=i?1:-1;d.add(partMesh([[.06,3,.12,0x8a96a4,(i?-.74:.74),0,0],[1.55,.08,.12,0x8a96a4,0,1.46,0],[1.55,.08,.12,0x8a96a4,0,-1.46,0]]))});
  // 1층 로비 — 안내데스크 · 로고월 · 스피드게이트 · 경비석 · 소파
  pm([[6,1.05,1,0xf6f8fa,0,.52,0],[6.1,.06,1.1,0x2a2a32,0,1.08,0],[6,.14,1.02,0x1fbf9f,0,.86,0],[.5,.35,.05,0x2a2a32,-1.2,1.3,-.2],[.46,.3,.02,0x5ab8e8,-1.2,1.3,-.23],[.5,.35,.05,0x2a2a32,1.2,1.3,-.2],[.46,.3,.02,0x5ab8e8,1.2,1.3,-.23],[.3,.25,.2,0x2fa84f,2.6,1.25,.2]],0,0,-39.9);inv(-3.05,0,-40.45,3.05,1.1,-39.35);
  PB(-4.5,.06,-43.7,4.5,3.8,-43.55,lam({color:0x22303e}),{solid:false});PS('누리미디어',"NURI MEDIA · 광장 전광판 송출",0,2.5,-43.52,0,6,1.3,'#22303e','#7ff0d8');
  for(const z of[-36.2,-38.4,-40.6,-42.8])pm([[.9,1,.3,0xdfe3e8,0,.5,0],[.92,.08,.32,0x1fbf9f,0,1.02,0],[.6,.04,.04,0xff5050,.5,.85,0]],-7,0,z),inv(-7.45,0,z-.15,-6.55,1,z+.15);
  pm([[2.6,.95,.8,0x3a4a5a,0,.47,0],[2.7,.05,.9,0x2a2a32,0,.97,0],[.5,.32,.05,0x2a2a32,-.5,1.18,-.2],[.46,.28,.02,0x8fd0a0,-.5,1.18,-.23],[.5,.32,.05,0x2a2a32,.5,1.18,-.2],[.46,.28,.02,0x8fd0a0,.5,1.18,-.23]],9.5,0,-36.9);inv(8.2,0,-37.3,10.8,1,-36.5);
  pm([[3,.45,1,0x3a5a7a,0,.3,0],[3,.6,.3,0x3a5a7a,0,.7,-.35],[.3,.6,1,0x3a5a7a,-1.5,.5,0],[.3,.6,1,0x3a5a7a,1.5,.5,0],[1.2,.4,.6,0x8a6a4a,0,.2,1.1]],10.5,0,-42.6);inv(9,0,-43.4,12,.75,-41.6);
  for(const[x,z]of[[-12.6,-35],[12.6,-35],[-4.8,-43]])pm([[.6,.5,.6,0x8a6a4a,0,.25,0],[.9,1,.9,0x2fa84f,0,1,0],[.6,.6,.6,0x3fc06a,0,1.7,0]],x,0,z);
  // 엘리베이터 (서쪽 벽, 1층·2층)
  for(const fy of[0,4.4]){for(const z of[-41.2,-37.8]){PB(-13.7,fy,z-1.3,-13.55,fy+2.9,z+1.3,M.steel,{solid:false});PB(-13.55,fy,z-.95,-13.5,fy+2.5,z-.01,M.steel,{solid:false});PB(-13.55,fy,z+.01,-13.5,fy+2.5,z+.95,M.steel,{solid:false});PB(-13.56,fy+2.6,z-.3,-13.5,fy+2.8,z+.3,M.dark,{solid:false})}
   PS(fy?'2F ▼':'1F ▲',null,-13.48,fy+2.7,-39.5,Math.PI/2,.9,.35,'#111','#ffd23a');PB(-13.55,fy+1.1,-39.6,-13.48,fy+1.4,-39.4,M.alarm,{solid:false})}
  // 2층 사무실 — 책상 3줄 · 회의실 · 탕비실
  const desk=(x,z,f)=>[[1.5,.05,.75,0xe8e2d4,x,4.4+.75,z],[.05,.73,.7,0x9aa3ad,x-.72,4.4+.37,z],[.05,.73,.7,0x9aa3ad,x+.72,4.4+.37,z],[1.5,.4,.04,0x9ab0c0,x,4.4+1.0,z-f*.4],
   [.6,.38,.04,0x1a1a1a,x,4.4+1.05,z-f*.2],[.54,.32,.02,0x5ab8e8,x,4.4+1.05,z-f*.175],[.06,.16,.06,0x1a1a1a,x,4.4+.86,z-f*.22],[.42,.02,.14,0x333333,x,4.4+.79,z],[.5,.08,.5,0x2a2a32,x,4.4+.48,z+f*.55],[.5,.55,.06,0x2a2a32,x,4.4+.8,z+f*.8],[.06,.42,.06,0x555555,x,4.4+.23,z+f*.55],[.14,.1,.18,0xf6f6f6,x+.5,4.4+.83,z+f*.1]];
  { const L=[];for(const z of[-41.6,-38.8,-36])for(const x of[-4.6,-3,-1.4,.2])L.push(...desk(x,z,1),...desk(x,z-1.2,-1));pm(L,0,0,0);
   for(const z of[-41.6,-38.8,-36])inv(-5.4,4.4,z-1.6,1,5.6,z+.4)}
  PB(4.5,4.4,-43.7,13.7,8.6,-43.5,M.white,{solid:false});PB(8,4.4,-40,13.7,7.4,-39.92,M.glass);PB(8,4.4,-43.7,8.08,7.4,-41.4,M.glass);PB(8,4.4,-40.6,8.08,7.4,-40,M.glass);PB(8,7.4,-43.7,13.7,7.5,-39.9,M.steel,{solid:false});
  pm([[3.6,.06,1.4,0xe8e2d4,0,.78,0],[.2,.76,.2,0x9aa3ad,0,.38,0],[1.6,.9,.06,0xf6f6f6,0,1.6,-1.6],[1.4,.04,.02,0x5ab8e8,0,1.6,-1.56]],10.9,4.4,-41.8);inv(9.1,4.4,-42.5,12.7,5.2,-41.1);PS('회의실',null,9.5,4.4+2.6,-39.88,0,1.2,.35,'#22303e','#fff');
  pm([[3,.9,.6,0xdfe3e8,0,.45,0],[3,.05,.62,0x2a2a32,0,.92,0],[.45,1.3,.45,0xf6f8fa,-1.1,.65,0],[.4,.5,.42,0x8fd0ff,-1.1,1.55,0],[.4,.35,.35,0x2a2a32,.4,1.1,0],[.3,.12,.05,0xc8323a,.9,1,-.25]],-10.5,4.4,-34.7);inv(-12,4.4,-35.05,-9,5.4,-34.35);
  PS('탕비실',null,-10.5,4.4+2.4,-34.25,Math.PI,1.2,.35,'#1fbf9f','#fff');
  PS('누리미디어 송출팀 · 홍보팀',null,0,4.4+3.4,-43.62,0,4,.45,'#22303e','#7ff0d8');
  // 📰 보도국 사회부 — 서지안 기자 자리 · 취재 화이트보드
  pm([[2.4,.05,1,0xe8e2d4,0,.75,0],[.05,.73,.9,0x9aa3ad,-1.15,.37,0],[.05,.73,.9,0x9aa3ad,1.15,.37,0],[.6,.38,.04,0x1a1a1a,-.5,1.05,-.3],[.54,.32,.02,0x5ab8e8,-.5,1.05,-.28],[.6,.38,.04,0x1a1a1a,.2,1.05,-.3],[.54,.32,.02,0xf2f2f2,.2,1.05,-.28],[.4,.3,.3,0xf6f6f6,.85,.92,.1],[.36,.06,.28,0xf2e8c8,.85,1.1,.1],[.3,.4,.3,0xf6f6f6,-1,.95,.15],[.1,.12,.1,0xc8323a,.6,.83,.25]],5.2,4.4,-42.9);inv(4,4.4,-43.45,6.4,5.2,-42.4);
  pm([[3.2,1.6,.06,0xffffff,0,1.7,0],[3.3,.06,.1,0x9aa3ad,0,.88,.03],[.4,.3,.02,0xf2e080,-1,2.1,.04],[.4,.3,.02,0xf2e080,.2,2.2,.04],[.4,.3,.02,0x9ae0f2,1,1.9,.04],[.4,.3,.02,0xf2a0a0,-.6,1.3,.04],[.4,.3,.02,0xf2e080,.8,1.3,.04],[.3,.4,.02,0x8a8a8a,-.2,1.6,.04],[1.2,.02,.02,0xc8323a,-.4,2.15,.05],[.02,.8,.02,0xc8323a,.2,1.75,.05],[1,.02,.02,0xc8323a,.5,1.6,.05],[.6,.02,.02,0xc8323a,-.3,1.45,.05]],5.2,4.4,-43.55);
  PS('보도국 · 사회부',null,5.2,4.4+3.1,-43.6,0,2,.4,'#c8323a','#fff');
  // 상호작용
  PI_(-12.4,-39.5,2.2,'🛗 엘리베이터 타기 (2층)',()=>elevUse(1));interact(X(-12.4),4.4,-39.5,2.2,'🛗 엘리베이터 타기 (1층)',()=>elevUse(0),{pz:1});
  interact(X(-11.6),4.4,-35.6,1.4,'🚰 정수기 물 마시기',()=>coolerDrink(),{pz:1});interact(X(-10.2),4.4,-35.6,1.3,'☕ 커피믹스 타 먹기',()=>mixCoffee(),{pz:1});
 }
 pzScreen=new THREE.Mesh(new THREE.PlaneGeometry(18,10),new THREE.MeshBasicMaterial({map:cvTex(512,284,()=>{})}));pzScreen.position.set(X(0),23,-33.9);PZ.add(pzScreen);pzScreen.userData.dyn=1;drawScreen();
 PI_(0,-30.5,3,'📺 전광판 지켜보기',()=>watchScreen());
 // 🏪 24시 편의점 (서쪽) — 통유리 · 자동문
 const SB=lam({color:0x13a8d8}),ST=lam({color:0x1fbf9f}),WF=lam({color:0xf6f8fa});
 PB(-40,0,-8,-28.2,.08,8,M.floor,{solid:false});PB(-40.2,0,-8.2,-39.8,4.2,8.2,M.white);
 PB(-40,0,-8.3,-28,4.2,-8.1,M.glass);PB(-40,0,8.1,-28,4.2,8.3,M.glass);
 PB(-28.2,0,-8,-28,4.2,-1.45,M.glass);PB(-28.2,0,1.45,-28,4.2,8,M.glass);PB(-28.2,3,-1.45,-28,3.3,1.45,M.steel);
 for(const z of[-8.1,-5.5,-3,-1.5,1.5,3,5.5,8.1])PB(-28.25,0,z-.06,-28.05,4.2,z+.06,M.steel,{solid:false});for(const x of[-37,-34,-31])for(const z of[-8.25,8.25])PB(x-.06,0,z-.06,x+.06,4.2,z+.06,M.steel,{solid:false});
 PB(-28.25,0,-8.3,-28.05,.25,8.3,M.dark,{solid:false});
 PB(-40.3,4.2,-8.4,-27.7,5.8,8.4,WF);PB(-27.75,4.35,-8.4,-27.65,4.75,8.4,SB,{solid:false});PB(-27.75,4.75,-8.4,-27.65,4.95,8.4,ST,{solid:false});
 PS('24시 편의점',null,-27.6,5.3,0,Math.PI/2,6,.8,'#ffffff','#0f8fc0');PS('OPEN 24',null,-27.6,5.3,-6,Math.PI/2,1.6,.5,'#13a8d8','#ffffff');
 PB(-27.9,3.3,-2.2,-26.6,3.4,2.2,SB,{solid:false});// 출입구 캐노피
 PS('삼각김밥 1+1',null,-27.98,1.8,-5,Math.PI/2,1.6,.9,'#ffd23a','#c8323a');PS('생수 · 신문',null,-27.98,1.8,5,Math.PI/2,1.6,.9,'#1fbf9f','#fff');
 sDoor=[PB(-28.18,0,-1.42,-28.08,3,0,M.glass,{dyn:1}),PB(-28.18,0,0,-28.08,3,1.42,M.glass,{dyn:1})];sDoor.forEach((d,i)=>{d.userData.z0=d.position.z;d.userData.dir=i?1:-1;d.add(partMesh([[.12,3,.06,0x8a96a4,0,0,(i?-.68:.68)],[.12,.08,1.42,0x8a96a4,0,1.46,0],[.12,.08,1.42,0x8a96a4,0,-1.46,0]]))});
 // 🧊 내부 — 워크인 음료냉장고 · 곤돌라 진열대 · 카운터
 { const pm=(L,x,y,z)=>{const m=partMesh(L);m.position.set(X(x),y,z);m.userData.dyn=1;PZ.add(m);return m},R_=(i)=>{const s=Math.sin(i*12.9898)*43758.5453;return s-Math.floor(s)};
  const DR=[0xd8262e,0x2a7ad8,0x2fb85a,0xf2c230,0xf07a20,0xe8e8e8,0x7a3ab0,0x1a1a1a,0xff6aa8,0x3fd0d8];
  // 음료냉장고 (뒷벽, 계산대 뒤쪽 제외)
  for(const[z0,z1]of[[-7.6,-2.3],[2.3,7.6]]){const L=[[.8,3.2,z1-z0,0x1e242c,0,1.6,0],[.85,.25,z1-z0+.1,0xf6f8fa,.02,3.32,0],[.82,.12,z1-z0,0xbfe8ff,.05,3.12,0]];
   for(let s=0;s<5;s++){const y=.25+s*.58;L.push([.75,.04,z1-z0-.1,0x9aa3ad,.02,y,0],[.04,.06,z1-z0-.1,0xffd23a,.4,y+.02,0]);
    for(let zz=-(z1-z0)/2+.15;zz<(z1-z0)/2-.1;zz+=.17){const i=Math.round((zz+z0+s*7)*31),c=DR[(i%DR.length+DR.length)%DR.length],h=s===0?.42:.28+R_(i)*.08;L.push([.1,h,.1,c,.25,y+.02+h/2,zz],[.1,h*.6,.1,c,-.05,y+.02+h*.3,zz],[.05,.05,.05,0xf6f6f6,.25,y+.04+h,zz])}}
   pm(L,-39.6,0,(z0+z1)/2);PB(-40,0,z0,-39.2,3.45,z1,M.dark,{solid:true,dyn:1}).visible=false;
   PB(-39.17,.1,z0,-39.13,3.05,z1,M.glass,{solid:false});const n=Math.round((z1-z0)/1.3);for(let k=0;k<=n;k++){const z=z0+k*(z1-z0)/n;PB(-39.2,.05,z-.05,-39.1,3.1,z+.05,M.steel,{solid:false});if(k<n)PB(-39.1,1.1,z+.12,-39.04,2,z+.17,M.steel,{solid:false})}
   PB(-39.2,3.05,z0,-39.1,3.15,z1,M.steel,{solid:false});PB(-39.2,0,z0,-39.1,.1,z1,M.steel,{solid:false})}
  PS('❄️ 음료 · 생수 · 맥주',null,-39.1,3.6,-5,Math.PI/2,2.6,.45,'#13a8d8','#fff');PS('❄️ 우유 · 커피',null,-39.1,3.6,5,Math.PI/2,2.2,.45,'#13a8d8','#fff');
  // 곤돌라 진열대 2줄 (입구→계산대 통로 확보)
  const gond=(z,seed)=>{const L=[[4,.12,1.1,0x9aa3ad,0,.06,0],[4,1.6,.06,0xdfe3e8,0,.86,0],[.06,1.65,1.1,0xffffff,-2,.82,0],[.06,1.65,1.1,0xffffff,2,.82,0],[4,.18,1.12,0x13a8d8,0,1.72,0]];
   for(const sd of[-1,1])for(let s=0;s<4;s++){const y=.14+s*.38;L.push([3.95,.03,.5,0xc8ced6,0,y,sd*.28],[3.95,.06,.02,0xffd23a,0,y-.02,sd*.54]);
    let x=-1.9;while(x<1.85){const i=Math.round(x*17+s*5+seed+sd*3),r=R_(i),tp=s===0?2:s===3?0:r<.4?1:r<.7?0:2,w=tp===1?.22:tp===2?.34:.16,h=tp===1?.18:tp===2?.3:.26,c=DR[(i%DR.length+DR.length)%DR.length];
     L.push([w,h,.36,c,x+w/2,y+.015+h/2,sd*.28]);if(tp===1)L.push([w*.9,.03,.3,0xffffff,x+w/2,y+.02+h,sd*.28]);x+=w+.03}}
   pm(L,-31.5,0,z);PB(-33.5,0,z-.56,-29.5,1.8,z+.56,M.dark,{solid:true,dyn:1}).visible=false};
  gond(-4.9,1);gond(4.9,9);PS('과자 · 라면',null,-29.45,2.1,-4.9,Math.PI/2,1.4,.35,'#ffd23a','#222');PS('생활용품',null,-29.45,2.1,4.9,Math.PI/2,1.4,.35,'#ffd23a','#222');
  // 유리벽 쪽 낮은 진열대(남) · 아이스크림 냉동고
  { const L=[[5,1.1,.6,0xdfe3e8,0,.55,0]];for(let s=0;s<2;s++)for(let x=-2.4;x<2.3;x+=.26){const i=Math.round(x*29+s*13);L.push([.22,.24,.4,DR[(i%DR.length+DR.length)%DR.length],x+.11,.4+s*.42,0])}pm(L,-37,0,-7.6);PB(-39.5,0,-7.9,-34.5,1.1,-7.3,M.dark,{solid:true,dyn:1}).visible=false}
  { const L=[[2.4,.85,1.1,0xf6f8fa,0,.42,0],[2.3,.06,1,0xbfe8ff,0,.88,0],[2.4,.12,1.12,0x13a8d8,0,.8,0]];for(let i=0;i<14;i++)L.push([.24,.16,.2,DR[(i*3)%DR.length],-1+(i%7)*.33,.76,i<7?-.22:.22]);pm(L,-32.6,0,-7.1);PB(-33.8,0,-7.65,-31.4,.9,-6.55,M.dark,{solid:true,dyn:1}).visible=false;PS('🍦 아이스크림',null,-32.6,1.25,-6.5,Math.PI,1.6,.35,'#ff6aa8','#fff')}
  // 커피머신 · 전자레인지 테이블(북)
  { const L=[[3.4,.9,.6,0xdfe3e8,0,.45,0],[3.4,.05,.62,0x2a2a32,0,.92,0],[.5,.35,.4,0x2a2a32,-1.1,1.12,0],[.5,.35,.4,0x2a2a32,-.5,1.12,0],[.04,.22,.3,0x111111,-1.1,1.12,-.21],[.04,.22,.3,0x111111,-.5,1.12,-.21],[.55,.75,.45,0x3a3a42,.9,1.32,0],[.3,.15,.05,0x5de38a,.9,1.5,-.23],[.12,.14,.12,0xf6f6f6,.9,1.02,-.1]];pm(L,-36.8,0,7.55);PB(-38.5,0,7.25,-35.1,.95,7.9,M.dark,{solid:true,dyn:1}).visible=false}
  // 카운터 + 담배 진열장
  { const L=[[1.1,1.05,6,0xf6f8fa,0,.52,0],[1.2,.06,6.1,0x2a2a32,0,1.08,0],[1.12,.15,6.02,0x13a8d8,0,.92,0],[.05,.2,6,0x1fbf9f,.56,.72,0],[.35,.28,.4,0x2a2a32,-.1,1.25,-1.3],[.05,.24,.34,0x5ab8e8,.08,1.3,-1.3],[.3,.12,.4,0x3a3a42,-.1,1.17,-.6],[.16,.06,.1,0x222222,.25,1.14,-.2],[.4,.4,.4,0xe8e8e8,-.1,1.31,1.6],[.36,.2,.02,0xfff2c8,.11,1.33,1.6],[.5,.18,.05,0xc8323a,.3,1.24,2.4]];pm(L,-34.5,0,0);PB(-35.05,0,-3,-33.95,1.1,3,M.dark,{solid:true,dyn:1}).visible=false}
  { const L=[[.4,2.4,3.6,0x2a2a32,0,1.6,0]];for(let r=0;r<6;r++)for(let k=0;k<12;k++)L.push([.06,.22,.24,DR[(r*5+k)%DR.length],.22,.7+r*.3,-1.55+k*.28]);pm(L,-37.2,0,0);PB(-37.4,0,-1.8,-37,2.8,1.8,M.dark,{solid:true,dyn:1}).visible=false}
 }
 PB(-31,0,6,-29.5,1,7.5,M.steel);PS('📰',null,-30.25,1.15,5.95,Math.PI,.5,.4,'#fff','#222');
 PI_(-30.2,5,1.3,'📰 신문 가판대',()=>readNews());
 // 🌳 공원 + ⛺ 텐트촌 (동쪽)
 for(const[a,b,s]of[[34,-16.5,1],[40,-14,1.1],[33,18,1],[40,12,.9],[36,-2,.8]])tree(a,b,s);
 pbench(36,6,0);pbench(36,-18,1);
 for(const[a,b]of[[38,-8],[40.5,-5],[38,-2.5]]){PB(a-1.1,0,b-1,a+1.1,1.4,b+1,PMt.tent);PB(a-.7,1.4,b-.6,a+.7,1.8,b+.6,PMt.tent,{solid:false});PB(a-.4,0,b+1,a+.4,.9,b+1.02,M.dark,{solid:false})}
 { const m=partMesh([[.9,.12,.9,0x555555,0,.06,0],[.14,.14,.8,0x5a3a20,0,.18,0],[.8,.14,.14,0x5a3a20,0,.2,0],[.9,.08,.12,0x5a3a20,0,.24,.2],[.12,.08,.9,0x5a3a20,.2,.26,0]]);m.position.set(X(33.4),0,-5.2);m.userData.dyn=1;PZ.add(m)}
 PB(34,0,-10,35,1.2,-9,M.blue);PS('공용 물통',null,34.5,1.4,-8.98,0,1,.25,'#2d6fb7','#fff');
 PI_(35.4,-9.5,1.4,'🪣 공용 물통',()=>tankUse(),{dynLabel:()=>has('jugF')?'🪣 물통 붓기 ('+(S.pz.water||0)+'/3)':'🪣 공용 물통'});
 PI_(40.5,-3.6,2.3,'⛺ 텐트',()=>tentUse(),{pri:2,dynLabel:()=>S.base&&S.base.shelter?'⛺ 내 텐트에서 자기':'⛺ 김씨네 텐트'});
 PB(31,0,-15,33.5,.8,-13.8,M.wood);cylP(32.2,.8,-14.4,.35,.5,M.steel);PS('🍲 무료 급식 11:30~13:00',null,32.25,1.6,-13.75,0,2.4,.35,'#fff4dc','#8a5a12');
 PI_(32.2,-13,1.5,'🍲 무료 급식소',()=>mealUse());
 { const st=[];for(const[x,lk]of[[31.4,{skin:0xf1c9a5,hair:0x3a2a1a,hs:'pony',top:0xffffff,topStyle:'apron',apron:0x2f8a3a,bot:0x3a3a4a,shoe:0xffffff}],[33,{skin:0xd8a27a,hair:0x6a6a6a,top:0xffffff,topStyle:'apron',apron:0x2f8a3a,bot:0x2a2a3a,cap:0xffffff,shoe:0x222222}]]){const g=mkPerson(lk);g.position.set(X(x),0,-15.5);PZ.add(g);st.push(g)}
  const tg=nameTag('🍲 급식 봉사자','#c8f0c0');tg.position.y=2.2;st[0].add(tg);PZ.userData.meal=st;
  const sm=[];for(let i=0;i<6;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false}));s.scale.set(.4,.4,1);s.userData.dyn=1;s.userData.p=i/6;PZ.add(s);sm.push(s)}PZ.userData.steam=sm}
 // 🔥 모닥불 (살아 있는 불꽃)
 { const g=new THREE.Group();g.position.set(X(33.4),.22,-5.2);const F=[];for(const[r,h,c,o]of[[.34,.8,0xff5a10,.85],[.24,.62,0xff9a20,.9],[.13,.42,0xffe060,.95]]){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,7),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.y=h/2;g.add(m);F.push(m)}
  const sp=[];for(let i=0;i<10;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({color:0xffa030,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.set(.07,.07,1);s.userData.p=i/10;s.userData.a=Math.random()*6.28;g.add(s);sp.push(s)}
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:cvTex(64,64,(c)=>{const r=c.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(255,170,60,.9)');r.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=r;c.fillRect(0,0,64,64)}),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.set(2.6,2.6,1);gl.position.y=.5;g.add(gl);
  g.traverse(o=>o.userData.dyn=1);PZ.add(g);PZ.userData.fire={F,sp,gl}}
 // ⛺ 내 텐트 표시 (거처를 얻으면)
 { const g=new THREE.Group();g.add(partMesh([[2.4,1.5,2.2,0xff8a20,0,.75,0],[1.6,.45,1.3,0xff8a20,0,1.65,0],[.9,.95,.05,0x5a2a10,0,.48,1.1],[.06,3,.06,0x8a8a8a,1.4,1.5,.9],[.7,.45,.04,0xffd23a,1.75,2.7,.9]]));g.position.set(X(40.5),0,-5);
  const tg=nameTag('🏠 내 텐트','#ffd23a');tg.position.y=2.7;g.add(tg);g.traverse(o=>o.userData.dyn=1);g.visible=false;PZ.add(g);PZ.userData.myTent=g}
 // 😠 불량배 아지트 소품
 { const m=partMesh([[.9,.6,.6,0x8a6a42,37.2,.3,15.6],[.6,.4,.3,0x2a2a2a,37.2,.8,15.6],[.18,.18,.04,0x888888,37,.8,15.44],[.18,.18,.04,0x888888,37.4,.8,15.44]]);m.position.set(OX,0,0);m.userData.dyn=1;PZ.add(m);
   PS('BAD ZONE ✕',null,37.2,1.2,15.92,Math.PI,1.6,.5,'#111','#ff4040')}
 // 🏗️ 공사장 (북동 — 북쪽 길 건너)
 PB(16,0,-43.6,16.2,2.4,-37.3,PMt.fence);PB(16,0,-37.5,26.5,2.4,-37.3,PMt.fence);PB(29.5,0,-37.5,42,2.4,-37.3,PMt.fence);for(let x=16;x<42;x+=6.5)PB(x,0,-37.6,x+.15,2.6,-37.2,M.steel,{solid:false});
 PB(26.5,2.2,-37.6,29.5,2.6,-37.2,M.dark,{solid:false});
 for(const[a,b]of[[22,-41],[34,-40.5],[38,-42]])PB(a-1,0,b-.6,a+1,.6+rnd(a)*.5,b+.6,M.steel);
 PB(24,0,-43.4,26,1,-42,M.wood);PB(24,1,-43.4,26,1.05,-42,lam({color:0x2a5a8a}),{solid:false});PS('출입금지 · 공사 중',null,22,1.6,-37.15,0,2.6,.5,'#f0c020','#111');
 { const L=[[6,2.6,2.4,0x2a3a4a,0,1.3,0],[6.05,.12,2.45,0x1a2a3a,0,2.66,0],[.06,2.2,1,0x111111,3.03,1.2,0],[.4,.4,.05,0x3fd0ff,3.05,2.1,.6]];const mm=partMesh(L);mm.position.set(X(36.5),0,-40.6);mm.userData.dyn=1;PZ.add(mm);PB(33.5,0,-41.8,39.5,2.6,-39.4,M.dark,{solid:true,dyn:1}).visible=false}
 PI_(25,-41.2,1.6,'📻 수상한 팔레트',()=>radiation());
 PI_(40.2,-40.6,1.6,'🕶️ 수상한 컨테이너',()=>agentBox(),{pickup:1});

 { const m=partMesh([[3,.12,.12,0x8a96a4,0,.07,0],[3,.12,.12,0x7a8694,0,.07,.16],[3,.12,.12,0x8a96a4,0,.19,.08],[2.6,.12,.12,0x6a7480,0,.07,.32]]);m.position.set(X(19.5),0,-40.6);m.userData.dyn=1;PZ.add(m);PZ.userData.pipeM=m;
   PI_(19.5,-40.2,1.6,'🔧 버려진 쇠파이프 줍기',()=>pickupAnim(X(19.5),-40.6,()=>{addItem('pipe',1,true);getPop('🔧','쇠파이프','가방 🔧도구에서 손에 들어요');B.tip('🔧 묵직한 쇠파이프! 손에 들고 L/R로 휘둘러요 · ⚠️ 시민이나 공무원을 때리면 경찰에 잡혀가요',3600)}),{pickup:1,cond:()=>!has('pipe')}) }
 { const m=partMesh([[2.2,.12,.12,0xc8a060,0,.07,0],[2.2,.12,.12,0xb89050,0,.07,.16],[2,.12,.12,0xc8a060,0,.19,.08]]);m.position.set(X(29),0,-39);m.userData.dyn=1;PZ.add(m);PZ.userData.lumM=m;
   PI_(29,-38.6,1.6,'🪓 각목 줍기 (양손무기)',()=>pickupAnim(X(29),-39,()=>{addItem('lumber',1,true);getPop('🪓','공사장 각목','양손무기 · 오른손(R)');B.tip('🪓 묵직한 각목! 양손무기라 오른손(R)에 들면 두 손으로 잡아요 — 느리지만 강해요',3600)}),{pickup:1,cond:()=>!has('lumber')}) }
 { const m=partMesh([[.07,1.1,.07,0x7a5230,0,.04,0],[.05,.3,.05,0x6a4a2a,.1,.04,.35]]);m.rotation.z=Math.PI/2;m.position.set(X(34.6),.05,-20.4);m.userData.dyn=1;PZ.add(m);PZ.userData.stickM=m;
   PI_(34.6,-20.4,1.6,'🪵 나뭇가지 줍기',()=>pickupAnim(X(34.6),-20.4,()=>{addItem('stick',1,true);getPop('🪵','나무 막대기','가방 🔧도구에서 손에 들어요');B.tip('🪵 튼튼한 나뭇가지! 손에 들고 L/R로 휘둘러요 · 밤의 불량배와 결투할 수 있어요',3600)}),{pickup:1,cond:()=>!has('stick')}) }
 // 🏗️ v358: 건축 중인 신축 현장 — 골조 · 비계 · 타워크레인 · 자재 · 현장사무소
 { const CO=lam({color:0xbab6ae}),CO2=lam({color:0x9e9a92}),RB=lam({color:0x8a4a2a}),YL=lam({color:0xf2c230}),NET=LMAT({color:0x2f8a4a,transparent:true,opacity:.55,side:THREE.DoubleSide}),DIRT=lam({color:0x8a6a4a}),PL=lam({color:0xc89a5a}),ST=M.steel,BAG=lam({color:0xd8d0c0});
  PB(16.2,0,-60,40,.03,-37.5,DIRT,{solid:false});PB(16,0,-60,16.2,2.4,-43.6,PMt.fence);
  PB(18,0,-60,38,.14,-46.6,CO2);for(let f=1;f<=4;f++){const y=f*3.6;PB(18,y-.3,-60,38,y,-46.6,CO)}
  for(const x of[18.35,23.3,28.3,33.3,37.65])for(const z of[-59.6,-53.1,-46.95]){PB(x-.35,0,z-.35,x+.35,18,z+.35,CO2);for(const dx of[-.2,.2])PB(x+dx-.04,18,z-.04,x+dx+.04,19.5,z+.04,RB,{solid:false})}
  PB(18,14.4,-46.85,38,15.3,-46.6,PL,{solid:false});PB(18,0,-60.2,38,3.3,-60,lam({color:0x8a8680}));
  for(let x=18;x<=38.1;x+=2.5)for(const z of[-45.9,-45.2])PB(x-.05,0,z-.05,x+.05,17,z+.05,ST,{solid:false});
  for(let y=1.8;y<17;y+=1.8)for(const z of[-45.9,-45.2])PB(18,y,z-.04,38,y+.07,z+.04,ST,{solid:false});for(let y=3.6;y<17;y+=3.6)PB(18,y-.08,-45.95,38,y,-45.15,PL,{solid:false});
  PB(18,5.4,-45.05,31,17,-45,NET,{solid:false});PS('🦺 안전제일',null,34,2.6,-45.0,0,2.4,.6,'#1d6e3a','#ffffff');
  PS('🏗️ (가칭) 어나더 시티 스카이 오피스 신축공사','시공 · 바른건설  |  공사기간 ~ 내년 봄',21.5,1.7,-37.15,0,4.4,.8,'#f2f2f2','#222');PS('⛑️ 안전모 착용',null,33,1.6,-37.15,0,2,.45,'#c8323a','#ffffff');
  // 현장사무소 컨테이너
  PB(16.4,0,-45.8,21.6,2.6,-43.9,lam({color:0x3a6a9a}));PB(16.3,2.6,-45.9,21.7,2.75,-43.8,lam({color:0x2a4a6a}),{solid:false});PB(19.4,0,-43.88,20.4,2.1,-43.84,M.dark,{solid:false});PB(17.2,1.1,-43.88,18.6,2,-43.84,M.glass,{solid:false});PS('현장사무소',null,18.9,2.35,-43.83,0,2.2,.4,'#ffffff','#2a4a6a');
  // 자재 — 시멘트 포대 · 벽돌 · 철근 · 믹서 · 외바퀴 수레
  PB(29.6,0,-43.8,31.4,.15,-42.6,PL);csPile=[];for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.8,.22,.5),BAG);m.position.set(X(30.1+(i%2)*.8),.27+(i>>1)*.23,-43.2+((i>>2)%2)*0);m.userData.dyn=1;PZ.add(m);csPile.push(m)}PS('시멘트',null,30.5,1.4,-42.55,0,1,.3,'#d8d0c0','#333');
  csDrop=[];for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.8,.22,.5),BAG);m.position.set(X(23.4+(i%2)*.85),.28+(i>>1)*.23,-48.2);m.visible=false;m.userData.dyn=1;PZ.add(m);csDrop.push(m)}PS('📦 자재 하역장',null,24,2.6,-46.65,0,2,.45,'#f2c230','#222');
  for(let i=0;i<3;i++)PB(35+i*.02,i*.5,-48+i*.02,36.6,.5+i*.5,-47,lam({color:0xb84a3a}));PB(26,0,-58.5,34,.3,-57.6,RB);
  eqMixer(PZ,X(35.6),0,-44.2,.6,.85);
  eqBarrow(PZ,X(26.2),0,-45.2,1.2);
  // 🏗️ 타워크레인 (회전)
  { const C_=eqTowerCrane(X(39.1),0,-53,34);PZ.add(C_.mast,C_.g);PZ.userData.crane={g:C_.g,tr:C_.tr}}
  // 숨은 이야기 — 수상한 흙더미 (밤에만 보임) · 고양이
  { const m=partMesh([[1.3,.25,1.1,0x6a4a2a,0,.12,0],[.5,.12,.4,0x5a3a20,.3,.3,.1]]);m.position.set(X(30.2),.14,-56.4);m.userData.dyn=1;m.visible=false;PZ.add(m);PZ.userData.digM=m}
  { const g=new THREE.Group(),c=partMesh([[.28,.22,.48,0xe8a040,0,.24,0],[.24,.22,.22,0xe8a040,0,.42,.3],[.07,.09,.05,0xe8a040,-.07,.56,.32],[.07,.09,.05,0xe8a040,.07,.56,.32],[.05,.05,.02,0x222222,-.06,.45,.42],[.05,.05,.02,0x222222,.06,.45,.42],[.06,.06,.36,0xe8a040,0,.4,-.36]]);g.add(c);const tg=nameTag('🐈 콘크리','#ffd9a0');tg.scale.multiplyScalar(.55);tg.position.y=.95;g.add(tg);g.position.set(X(21.2),2.76,-44.8);g.traverse(o=>o.userData.dyn=1);g.visible=false;PZ.add(g);PZ.userData.cat=g}
  PI_(30.5,-42.4,1.5,'🧱 시멘트 포대',()=>cjPick(),{pickup:1,dynLabel:()=>{const J=S.pz.cj;return J&&J.day===dayIdx()&&!J.carry&&J.left>0?`🧱 시멘트 포대 메기 (${J.left}포 남음)`:null},cond:()=>{const J=S.pz.cj;return!!(J&&J.day===dayIdx()&&!J.carry&&J.left>0)}});
  PI_(24,-47.4,1.9,'📦 하역장에 내려놓기',()=>cjDrop(),{cond:()=>!!(S.pz.cj&&S.pz.cj.carry)});
  PI_(30.2,-55.6,1.8,'⛏️ 수상한 흙더미 파기',()=>digSpot(),{pickup:1,cond:()=>!!(PZ.userData.digM&&PZ.userData.digM.visible)});
  PI_(21.2,-43.4,1.4,'🐈 콘크리 쓰다듬기',()=>{if(S.pz.catDay===dayIdx()){B.tip('🐈 골골골… 콘크리가 눈을 감아요',1400);return}S.pz.catDay=dayIdx();S.mp=Math.min(100,(S.mp||100)+25);drawOrbs();B.tone('sine',700,1100,.15,.04);B.tip('🐈 야옹~ 콘크리가 발에 몸을 비벼요 (기력 +25)',2000);saveS()},{cond:()=>!!(PZ.userData.cat&&PZ.userData.cat.visible)}) }
 // 🧺 피크닉 가족 · 🐕 강아지 산책 · 🚰 식수대
 { const m=partMesh([[2.6,.03,2,0xd84a4a,0,.1,0],[.66,.031,2,0xf4f4f4,-.66,.101,0],[.66,.031,2,0xf4f4f4,.66,.101,0],[2.6,.031,.5,0xf4f4f4,0,.102,0],[.5,.35,.36,0xb07a3a,.2,.27,-.2],[.56,.06,.42,0x8a5a2a,.2,.47,-.2],[.32,.05,.32,0xffffff,-.4,.13,.3],[.14,.18,.14,0xffb030,-.4,.22,.3],[.3,.05,.3,0xffffff,.5,.13,.45],[.1,.1,.1,0xd02020,.5,.2,.45],[.12,.28,.12,0x2fa84f,-.75,.26,-.35]]);m.position.set(X(-11.6),0,4.6);m.userData.dyn=1;PZ.add(m);PZ.userData.picnic=m}
 { const g=new THREE.Group(),L=[[.34,.3,.62,0xc8a060,0,.42,0],[.24,.24,.28,0xc8a060,0,.6,.4],[.12,.1,.14,0x3a2a1a,0,.56,.58],[.08,.12,.06,0x8a6a40,-.09,.76,.38],[.08,.12,.06,0x8a6a40,.09,.76,.38],[.06,.16,.06,0xc8a060,0,.58,-.36]];g.add(partMesh(L));const lg=[];for(const[x,z]of[[-.12,.22],[.12,.22],[-.12,-.22],[.12,-.22]]){const l=partMesh([[.09,.28,.09,0xb08a50,0,-.14,0]]);l.position.set(x,.3,z);g.add(l);lg.push(l)}
  const tag=nameTag('🐕 콩이','#ffe0a0');tag.scale.multiplyScalar(.6);tag.position.y=1.1;g.add(tag);const ls=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xd02020}));ls.frustumCulled=false;PZ.add(ls);
  g.traverse(o=>o.userData.dyn=1);g.visible=false;PZ.add(g);PZ.userData.dog={g,lg,ls,x:0,z:0,ph:0}}
 PB(-2.3,0,11.7,-1.7,.95,12.3,PMt.conc);PB(-2.4,.95,11.6,-1.6,1.05,12.4,M.steel,{solid:false});PS('🚰 식수대',null,-2,1.45,12.42,0,.9,.28,'#2d6fb7','#ffffff');
 faucet(X(-2),1.05,11.86,0,PZ);PI_(-2,12.05,1.95,'🚰 수도꼭지',()=>tapDrink('park',X(-2),12.1),{dynLabel:()=>tapLabel(X(-2),12.1)});
 // 🚓 광장 파출소 — 통유리 정면 · 자동문 · 내부(민원 카운터 · 유치장) · 순찰차
 { const nc=m=>{m.userData.noCast=1;return m},PW=nc(lam({color:0xeef2f8})),PBL=nc(lam({color:0x1d3e8a})),PBK=nc(lam({color:0x2a3346})),PWD=nc(lam({color:0x9a6a40})),SCR=new THREE.MeshBasicMaterial({color:0x7fc0ff}),LT=new THREE.MeshBasicMaterial({color:0xf6faff});
  PB(-40,0,12,-33.5,.08,24,M.floor,{solid:false});PB(-40.2,0,11.8,-39.8,4.2,24.2,PW);PB(-40.2,0,11.8,-33.4,4.2,12.1,PW);PB(-40.2,0,23.9,-33.4,4.2,24.2,PW);
  PB(-33.6,0,12.1,-33.4,4.2,17.1,M.glass);PB(-33.6,0,18.9,-33.4,4.2,23.9,M.glass);PB(-33.6,3,17.1,-33.4,4.2,18.9,PBL);
  for(const z of[12.1,14.6,17.1,18.9,21.4,23.9])PB(-33.66,0,z-.06,-33.34,4.2,z+.06,M.steel,{solid:false});for(const[a,b]of[[12.1,17.1],[18.9,23.9]])PB(-33.66,0,a,-33.34,.35,b,PBK,{solid:false});
  PB(-40.4,4.2,11.6,-33.1,4.7,24.4,PW);PB(-33.12,4.2,11.6,-33.02,4.7,24.4,PBL,{solid:false});PB(-40.4,4.7,11.6,-33.02,4.8,24.4,PBK,{solid:false});
  PB(-33.4,3,16.4,-31.9,3.12,19.6,PBL,{solid:false});PS('🚓 광장 파출소','POLICE · 112',-32.98,3.75,18,Math.PI/2,4.6,.85,'#1d3e8a','#ffffff');
  PB(-33.3,2.4,15.6,-33.0,3,16.1,new THREE.MeshBasicMaterial({color:0x2f7bff}),{solid:false});PS('경찰',null,-32.98,2.7,15.85,Math.PI/2,.5,.4,'#2f7bff','#ffffff');
  PB(-33.4,0,11.8,-30,.1,24.2,PMt.conc,{solid:false});for(const z of[12,16.9])PB(-33.3,.1,z-.05,-30.1,.115,z+.05,PMt.line,{solid:false});
  poDoor=[PB(-33.55,0,17.12,-33.45,3,18,M.glass,{dyn:1}),PB(-33.55,0,18,-33.45,3,18.88,M.glass,{dyn:1})];poDoor.forEach((d,i)=>{d.userData.z0=d.position.z;d.userData.dir=i?1:-1;d.add(partMesh([[.12,3,.06,0x8a96a4,0,0,(i?-.42:.42)],[.12,.08,.88,0x8a96a4,0,1.46,0],[.12,.08,.88,0x8a96a4,0,-1.46,0]]))});
  // 내부 — 민원 카운터 · 모니터 · 의자
  PB(-37,0,14.6,-36.3,1.05,21.4,PWD);PB(-37.1,1.05,14.5,-36.2,1.12,21.5,PW,{solid:false});PB(-36.32,.45,14.6,-36.26,.62,21.4,PBL,{solid:false});
  for(const z of[16,19.8]){PB(-36.98,1.12,z-.35,-36.88,1.58,z+.35,PBK,{solid:false});PB(-36.88,1.17,z-.3,-36.86,1.53,z+.3,SCR,{solid:false});PB(-36.9,1.12,z+.55,-36.6,1.16,z+.85,PW,{solid:false})}
  PB(-36.75,1.12,17.6,-36.55,1.2,17.9,PBK,{solid:false});PS('민원 접수',null,-36.25,.85,18,Math.PI/2,1.2,.3,'#1d3e8a','#ffffff');
  { const m=partMesh([[.5,.08,.5,0x2a2a32,0,.5,0],[.5,.5,.08,0x2a2a32,-.22,.8,0],[.06,.45,.06,0x555555,0,.25,0]]);m.position.set(X(-38.1),0,16);m.userData.dyn=1;PZ.add(m);const m2=m.clone();m2.position.z=19.8;PZ.add(m2)}
  // 대기 의자 · 정수기 · 화분
  PB(-35.9,0,12.2,-34,.45,12.8,PBL);PB(-35.9,.45,12.1,-34,.98,12.24,PBL,{solid:false});for(const x of[-35.3,-34.6])PB(x-.03,.45,12.24,x+.03,.6,12.8,PBK,{solid:false});
  PB(-34.3,0,23.2,-33.8,1.15,23.75,PW);PB(-34.2,1.15,23.3,-33.9,1.55,23.65,nc(lam({color:0x7fc8ff,transparent:true,opacity:.75})),{solid:false});
  PB(-34.4,0,12.3,-34,.4,12.7,PWD,{solid:false});PB(-34.45,.4,12.25,-33.95,1.1,12.75,PMt.leaf,{solid:false});
  // 뒷벽 — 서류함 · 게시판 · 문장 · 시계
  for(const z of[13.6,14.5])PB(-39.8,0,z-.42,-39.2,1.7,z+.42,M.steel);PB(-39.8,0,19.3,-39.3,1.2,20.6,PWD);
  PS('⭐ 어나더 시티 경찰',null,-39.76,3.2,17.4,Math.PI/2,2.8,.55,'#1d3e8a','#ffd23a');PS('📋 알림판','분실물 · 실종자 · 범죄예방',-39.76,2.2,15.2,Math.PI/2,1.9,1.1,'#f4f1e6','#333333');
  PS('🕒',null,-39.76,3.2,20.2,Math.PI/2,.5,.5,'#ffffff','#222222');
  poPoster=PS('🚨 수배','이 얼굴을 보면 112!',-39.76,2.1,20,Math.PI/2,1.1,1.2,'#fff3c8','#c8323a');poPoster.userData.dyn=1;poPoster.visible=false;
  // 유치장 (북서) — 쇠창살
  PB(-39.8,0,21.2,-37.4,2.9,21.3,M.steel,{dyn:1}).visible=false;PB(-37.45,0,21.2,-37.35,2.9,23.9,M.steel,{dyn:1}).visible=false;
  for(let x=-39.7;x<-37.4;x+=.24)PB(x-.025,0,21.22,x+.025,2.8,21.28,M.steel,{solid:false});for(let z=21.45;z<23.9;z+=.24)PB(-37.43,0,z-.025,-37.37,2.8,z+.025,M.steel,{solid:false});
  PB(-39.8,2.8,21.18,-37.35,2.92,21.32,M.steel,{solid:false});PB(-37.47,2.8,21.2,-37.33,2.92,23.9,M.steel,{solid:false});PB(-37.4,0,21.2,-37,1,21.45,PBK);
  PB(-39.75,0,22.3,-38.1,.45,23.8,PWD);PB(-38,0,23.4,-37.6,.42,23.8,PW,{solid:false});PS('유치장',null,-37.3,3.15,22.6,Math.PI/2,1,.3,'#2a3346','#ffffff');
  // 천장 조명
  for(const[x,z]of[[-38,15.5],[-38,20],[-35,15.5],[-35,20]])PB(x-.9,4.12,z-.4,x+.9,4.19,z+.4,LT,{solid:false});
  PI_(-34.05,22.9,1.3,'🚰 정수기 물 마시기',()=>{if(S.pz.poW&&S.t-S.pz.poW<60){BW.tip('🚰 방금 마셨어요 — 좀 이따 또 와요',1200);return}S.pz.poW=S.t;S.wt=Math.min(100,S.wt+(25)*1.1);BW.tone('sine',600,900,.15,.04);BW.tip('🚰 시원한 물 한 잔! 갈증 +25 · 윤 순경: “편하게 드세요~”',2000);saveS()});
  PI_(-39,21.9,1.4,'🔒 유치장',()=>BW.tip(wanted()?'😰 …저 안에 들어가고 싶진 않아요':'🔒 텅 빈 유치장. 차가운 쇠창살이에요',1800));
  // 🚓 순찰차 (정면 주차)
  { const v=mkVehicle('police',0xffffff,0);v.g.position.set(X(-31.7),0,14.4);PZ.add(v.g);poCar=v;SOL.push({x0:X(-31.7)-v.w/2,x1:X(-31.7)+v.w/2,y0:0,y1:1.5,z0:14.4-v.len/2,z1:14.4+v.len/2});if(v.lb)v.lb.forEach(m=>m.material=m.material.clone());
   PI_(-30.5,14.4,1.4,'🚓 순찰차',()=>{sfx('door');BW.tip(wanted()?'🚨 …수배 중에 순찰차를 건드리다니, 미쳤어요?':'🚓 윤 순경의 순찰차 — 문이 잠겨 있어요',1800)}) } }
 // 📦 고물상 (남동)
 PB(29.6,0,22.6,29.8,2,27.2,M.steel);PB(29.6,0,22.4,43.8,2,22.6,M.steel);for(const[a,b]of[[36,24.6],[40,25.4],[42.2,28.2]])PB(a-1.4,0,b-1.2,a+1.4,1.2+rnd(b)*.8,b+1.2,M.box);
 { const L=[[1.6,.9,1,0x8a96a4,0,.45,0],[1.4,.6,.9,0x6a7480,.1,1.2,0],[.6,.5,.6,0xc8323a,-.4,1.75,0],[1.2,.4,.8,0x2d6fb7,2,.2,.2],[.9,.9,.9,0x9aa3ad,-2.2,.45,.4]];const m=partMesh(L);m.position.set(X(34),0,26);m.userData.dyn=1;PZ.add(m)}
 PS('♻️ 고물상 · 캔 · 폐지 삽니다',null,31.5,2.6,29.4,0,5,.7,'#2a6a3a','#fff');PB(29.4,0,29.2,29.6,3,29.4,M.steel,{solid:false});
 // 🚧 지하차도 (북서)
 PB(-40,-.02,-40,-28,0,-28,M.dark,{solid:false});PB(-40,0,-40.2,-28,4,-40,M.dark);PB(-40,3.4,-40,-28,4,-36,PMt.conc,{solid:false});
 PS('지하차도 · 통제 중',null,-34,3.2,-35.9,0,5,.7,'#c8323a','#fff');
 for(let i=0;i<5;i++)PB(-39+i*2.4,0,-33.2,-37.8+i*2.4,1,-32.8,PMt.fence);
 PB(-26.5,0,-31,-25.7,1.4,-30.4,M.steel);PS('⚡',null,-26.1,1.1,-30.38,0,.4,.4,'#f0c020','#111');
 { const g_=coreNPC('gg','👷 공사장 정문 경비','#ffd27a',{skin:0xd8a27a,hair:0x2a2a2a,hs:'short',top:0xe8b62a,topStyle:'guard',bot:0x2a2e38,shoe:0x2a2018,cap:0xf2f2f2,sd:231},X(-31.2),-32.1,0,()=>gateMenu());g_.pz=1;
   const L=[[2.4,2.4,2,0xd8dce0,-25.6,1.2,-34.6],[2.5,.15,2.1,0x5a6068,-25.6,2.47,-34.6],[1.4,.8,.05,0x9fd0f0,-25.6,1.7,-33.58],[.9,1.9,.05,0x4a5058,-24.8,.95,-33.58],[.5,.08,.05,0xffd23a,-25.6,2.2,-33.57],
    [.8,4.7,.8,0x8a8a84,-40.2,2.35,-36],[.8,4.7,.8,0x8a8a84,-27.8,2.35,-36],[13.2,.9,.9,0x9a9a94,-34,4.25,-35.8],[12,.06,.4,0xffd23a,-34,3.82,-35.45],
    [.5,1.2,8,0x8a8a84,-40.25,.6,-32],[.5,1.2,8,0x8a8a84,-27.75,.6,-32],[.52,.12,8,0xffd23a,-40.25,1.22,-32],[.52,.12,8,0xffd23a,-27.75,1.22,-32],
    [.16,.02,3,0xf2f2f2,-34,.03,-29.6],[.16,.02,2,0xf2f2f2,-34,.03,-26.6]];
   for(let k=0;k<5;k++)L.push([12,.04,.25,0xfff2c8,-34,3.38-.04*k,-36.6-k*.85]);for(const x of[-38.6,-29.4,-36.2,-31.8])L.push([.36,.08,.36,0xe86a1a,x,.04,-30.6],[.28,.5,.28,0xe86a1a,x,.3,-30.6],[.3,.08,.3,0xf2f2f2,x,.35,-30.6]);
   const m=partMesh(L);m.position.set(OX,0,0);m.userData.dyn=1;PZ.add(m);PB(-26.85,0,-35.65,-24.35,2.4,-33.55,M.dark,{dyn:1}).visible=false;
   PS('🏗️ 제로 지하차도 보수공사','관계자 외 출입금지 · 출입증 확인',-34,1.55,-33.22,0,4.2,.6,'#1e4e86','#ffffff');PS('경비실',null,-25.6,2.75,-33.55,0,1.4,.35,'#1a1a1e','#ffd23a') }PI_(-26.1,-29.6,1.3,'⚡ 배전함',()=>switchBox());
 // 비 · 트럭
 const rg=new THREE.BufferGeometry(),rp=new Float32Array(600*3);for(let i=0;i<600;i++){rp[i*3]=(Math.random()-.5)*40;rp[i*3+1]=Math.random()*14;rp[i*3+2]=(Math.random()-.5)*40}rg.setAttribute('position',new THREE.BufferAttribute(rp,3));
 rainP=new THREE.Points(rg,new THREE.PointsMaterial({color:0xaad4ff,size:.08,transparent:true,opacity:.7}));rainP.visible=false;PZ.add(rainP);
 truck=new THREE.Group();truck.add(partMesh([[2.4,2.2,5,0xe8e8e8,0,1.5,0],[2.4,1.6,1.8,0x2a2a32,0,1.2,3.3],[2.2,.6,1.6,0x9fd0f0,0,1.9,3.5],[.6,.6,.6,0x111111,-1.1,.35,2.6],[.6,.6,.6,0x111111,1.1,.35,2.6],[.6,.6,.6,0x111111,-1.1,.35,-1.8],[.6,.6,.6,0x111111,1.1,.35,-1.8],[1.2,.8,.05,0x2a2a2a,0,2,-2.52],[2.3,.14,.32,0x5a5f68,0,.62,-2.66],[.06,1.5,.06,0x8a8f99,-.9,1.35,-2.55],[.06,1.5,.06,0x8a8f99,.9,1.35,-2.55]]));truck.visible=false;PZ.add(truck);
 // NPC
 CUR=PZ;
 const npc=(id,name,col,look,x,z,ry,talk)=>{const n=coreNPC(id,name,col,look,X(x),z,ry,talk);n.pz=1;return n};
 npc('kim','🧔 김씨','#ffb37a',{skin:0xd8a27a,hair:0x2a2a2a,beard:0x3a3a3a,top:0x4a5a3a,topStyle:'coat',bot:0x3a3a3a,shoe:0x2a2a2a,beanie:0x6a2a2a,sd:21},34.8,-5.2,-Math.PI/2,talkKim);
 npc('sa','🏪 점장 수아','#8fe3a0',{skin:0xf8dcc4,hair:0x7a4430,hs:'long',hair3d:1,cute:1,blush:1,eye:'#3a2214',top:0xfaf6f8,topStyle:'apron',apron:0x2fa84f,botStyle:'skirt',bot:0x3a3a4a,shoe:0xf4f4f4,sd:23},-35.6,0,Math.PI/2,talkSua);
 npc('gm','👵 비둘기 할머니','#e6d0ff',{skin:0xe8c0a0,hair:0xdddddd,top:0x9a6a8a,topStyle:'cardigan',bot:0x4a4a5a,glasses:1,shoe:0x5a4030,sd:25},X(8)-OX,6.85,Math.PI,talkGM);
 npc('pk','♻️ 고물상 박사장','#ffd27a',{skin:0xc58b5f,hair:0x111111,top:0x3a4a6a,topStyle:'guard',bot:0x2a2a2a,cap:0x2a4a2a,shoe:0x222222,sd:27},31.6,27.6,Math.PI*.85,talkPK);
 npc('yn','👮 윤 순경','#9ac8ff',{skin:0xe8b48a,hair:0x111111,top:0x1d3e8a,topStyle:'uniform',collar:0x9cc6ea,tie:0x111111,bot:0x1d2f5a,cap:0x1d2f5a,capBadge:1,shoe:0x111111,sd:29},-37.7,18,Math.PI/2,talkYun);
 npc('jy','🧢 제이','#c8f0a0',{skin:0xf1c9a5,hair:0x1a1a1a,top:0x2a2a3a,topStyle:'hood',bot:0x4a5568,shoe:0xffffff,sd:31},6,-30,Math.PI,talkJay);
 npc('cs','⛑️ 최 소장','#ffffff',{skin:0xe0b090,hair:0x333333,hs:'short',top:0xf2f2f2,topStyle:'uniform',collar:0xffffff,tie:0x2a4a6a,bot:0x3a3a42,shoe:0x3a2a1a,cap:0xffffff,sd:71},20,-42.9,0,talkCS);
 npc('cf','🦺 강 반장','#ffd23a',{skin:0xc89070,hair:0x111111,hs:'short',top:0xf28a20,topStyle:'tee',bot:0x3a4a6a,shoe:0x5a3a20,cap:0xf2c230,sd:72},31.4,-38.9,0,talkCF);
 npc('w1','👷 인부 박씨','#ffe0a0',{skin:0xb88060,hair:0x222222,hs:'short',top:0x6a7a4a,topStyle:'tee',bot:0x4a4a52,shoe:0x5a3a20,cap:0xf2c230,sd:73},30.5,-42,0,talkW);
 npc('w2','👷 인부 이씨','#ffe0a0',{skin:0xd0a080,hair:0x444444,hs:'short',top:0x4a5a7a,topStyle:'tee',bot:0x3a3a42,shoe:0x3a2a1a,cap:0xf2c230,sd:74},29,-48.6,Math.PI,talkW);
 npc('w3','👷 막내 동수','#ffe0a0',{skin:0xf0c8a0,hair:0x2a1a10,hs:'messy',top:0x3a8ac8,topStyle:'tee',bot:0x2d4a7a,shoe:0xf2f2f2,cap:0xf2c230,sd:75},34.4,-43.4,-Math.PI/2,talkDS);
 NP.w1.route=[[X(30.5),-42],[X(24),-46.9]];NP.w1.ri=0;{const b=partMesh([[.8,.22,.5,0xd8d0c0,0,1.25,.32]]);b.userData.dyn=1;NP.w1.g.add(b);NP.w1.bag=b}
 npc('pc1','🧺 피크닉 엄마','#ffc8d8',{skin:0xf6d5b8,hair:0x4a2a1a,hs:'long',top:0xf2d24a,topStyle:'tee',bot:0x4a6a9a,shoe:0xffffff,sd:61},-12.3,4.6,Math.PI/2,talkPic);
 npc('pc2','🧺 피크닉 아이','#ffc8d8',{skin:0xf6d5b8,hair:0x2a1a10,hs:'messy',top:0x5ab8e8,topStyle:'tee',bot:0x2d6fb7,shoe:0xf2f2f2,sd:62},-10.8,4.7,-Math.PI/2,talkPic);NP.pc2.g.scale.setScalar(.78);
 npc('dw','🐕 산책하는 아저씨','#ffe0a0',{skin:0xe0b090,hair:0x6a6a6a,hs:'short',top:0x3a7a4a,topStyle:'hood',bot:0x3a3a42,shoe:0xf2f2f2,cap:0x2a2a32,sd:63},18.2,-10,0,talkDog);
 NP.dw.route=[[X(18.2),18.2],[X(-18.2),18.2],[X(-18.2),-18.2],[X(18.2),-18.2]];NP.dw.ri=0;
 npc('po','🚓 순찰 경찰','#9ac8ff',{skin:0xd8a27a,hair:0x111111,top:0x1d3e8a,topStyle:'uniform',bot:0x1d2f5a,cap:0x1d2f5a,shoe:0x111111,sd:33},-20,20,0,()=>talkPO());
 { const a=coreNPC('lg','🛡️ 로비 경비원','#9ac8ff',{skin:0xe0b090,hair:0x222222,top:0x2a3a5a,topStyle:'guard',bot:0x22283a,cap:0x2a3a5a,shoe:0x111111,sd:41},X(9.5),-37.8,0,talkLG);a.pz=1;a.cull=30;
  const b=coreNPC('rc','💁 안내데스크 지은','#ffc8e0',{skin:0xf6d5b8,hair:0x2a1a10,hs:'long',top:0x22303e,topStyle:'uniform',collar:0xffffff,bot:0x22303e,shoe:0x111111,sd:43},X(0),-40.9,0,talkRC);b.pz=1;b.cull=30;
  const c=coreNPC('of','💻 홍보팀 한 대리','#c8e0ff',{skin:0xe8c0a0,hair:0x1a1a1a,top:0xf0f0f0,topStyle:'shirt',tie:0x2d6fb7,bot:0x3a3a4a,glasses:1,shoe:0x3a2a1a,sd:45},X(3.2),-38,-Math.PI/2,talkOF,4.4);c.pz=1;c.cull=-1;c.y=4.4;
  const d=coreNPC('of2','📞 송출팀 오 주임','#c8f0d0',{skin:0xd8a27a,hair:0x3a2a1a,top:0x5a6a7a,topStyle:'hood',bot:0x2a2a3a,shoe:0xffffff,sd:47},X(7),-35.8,Math.PI,talkOF2,4.4);d.pz=1;d.cull=-1;d.y=4.4;
  const e=coreNPC('sj','📰 서지안 기자','#ffd0a0',{skin:0xf6d5b8,hair:0x1a1210,hs:'pony',top:0xe8e2d4,topStyle:'shirt',tie:0x8a2a2a,bot:0x3a3a4a,glasses:1,shoe:0x3a2a1a,sd:49},X(5.2),-41.9,Math.PI,talkSJ,4.4);e.pz=1;e.cull=-1;e.y=4.4;
  const OW=[['ow1','💻 기획팀 김 과장',0x3a4a6a,0xf0f0f0,-4.6,-38.25,Math.PI,1],['ow2','💻 디자인팀 이 사원',0xf2b8d0,0x2a2a32,-1.4,-41.05,Math.PI,1],['ow3','💻 송출팀 정 대리',0x5a6a7a,0xf0f0f0,.2,-37.75,0,1],['ow4','💻 영업팀 박 차장',0x262b36,0xffffff,-3,-40.55,0,1],['ow5','💻 홍보팀 최 사원',0xf0f0f0,0x2d6fb7,-1.4,-35.45,Math.PI,1],['ow6','☕ 경영지원팀 윤 대리',0xe8e2d4,0x8a2a2a,-8,-36.5,0,0],['ow7','📋 편집팀 강 PD',0x2a3a5a,0xf0f0f0,2.4,-36.5,Math.PI,0]];
  for(const[id,nm,tc,cc,x,z,ry,sit]of OW){const o=coreNPC(id,nm,'#dfe8ff',{skin:[0xf1c9a5,0xe8b48a,0xf6d5b8,0xd8a27a][id.charCodeAt(2)%4],hair:[0x1a1a1a,0x3a2a1a,0x6a3a2a][id.charCodeAt(2)%3],hs:['short','long','pony','short','messy','short','long'][+id[2]-1],top:tc,topStyle:tc===0x262b36?'uniform':'shirt',collar:0xffffff,tie:cc===0xffffff?0x2a4a8a:0x6a6a6a,band:tc,bot:0x2a2a32,glasses:+id[2]%3===0?1:0,shoe:0x1a1a1a,sd:80+ +id[2]},X(x),z,ry,talkOW,4.4);o.pz=1;o.cull=-1;o.y=sit?4.5:4.4;o.sit=sit;o.ph=Math.random()*6;if(!sit){o.route=id==='ow6'?[[X(-8),-36.5],[X(-10.4),-35.4],[X(-8),-36.5],[X(-6.2),-43]]:[[X(2.4),-36.5],[X(2.4),-43],[X(6.5),-39.2]];o.ri=0}} }
 NP.po.route=[[X(-18.2),18.2],[X(18.2),18.2],[X(18.2),-18.2],[X(-18.2),-18.2]];NP.po.ri=0;
 for(let i=0;i<2;i++)npc('b'+i,['😠 불량배 A','😠 불량배 B','😠 불량배 C'][i],'#ff9a9a',{skin:0xe0b090,hair:[0xd0a020,0x111111,0x8a2a2a][i],top:[0x111111,0x8a2a2a,0x2a2a2a][i],topStyle:'tee',bot:0x2a2a3a,shoe:0x111111,sd:41+i},36+i*1.2,13+(i%2),Math.PI,talkBully);
 buildHarlem(npc);
 CUR=null;
 // 캔·폐지 자리
 PZ.userData.canSpots=[[-14,12],[-15,-6],[12,-15],[15,4],[-6,15],[10,-28],[-28,-20],[28,-6],[3,12],[-28,14],[16,28],[-10,-12],[12,45.5],[-34,45],[30,44.8],[-8,29],[-18.2,9],[18.2,-10]];
 mergeStatic(PZ);PZ.visible=false}
// 🛣️ v375: 구역 연결 도로 — 공원 순환로 ↔ 중앙로(남쪽 두 곳) · ↔ 동부 신도로(북동) · ↔ 지하차도 진입로(북서)
function roadLinks(){const A=(a,b,c,d)=>PB(a,0,b,c,.135,d,PMt.asph,{solid:false}),Y=lam({color:0xf2c230}),W=PMt.line;
 A(19.5,25.9,26,30.1);A(-26,25.9,-19.5,30.1);for(let z=26.4;z<30;z+=1.2){PB(22.67,.135,z,22.83,.145,z+.6,Y,{solid:false});PB(-22.83,.135,z,-22.67,.145,z+.6,Y,{solid:false})}
 for(let x=20;x<25.6;x+=1)PB(x,.135,28.4,x+.5,.15,29.6,W,{solid:false});for(let x=-25.5;x<-19.9;x+=1)PB(x,.135,28.4,x+.5,.15,29.6,W,{solid:false});
 A(25.9,-26,46.1,-19.5);for(let x=27;x<46;x+=3)PB(x,.135,-22.83,x+1.6,.145,-22.67,Y,{solid:false});for(let z=-25.5;z<-19.9;z+=1)PB(31,.135,z,32.2,.15,z+.5,W,{solid:false});for(let z=-25.5;z<-19.9;z+=1)PB(42.6,.135,z,43.8,.15,z+.5,W,{solid:false});
 A(-30.1,-30.2,-19.5,-25.9);for(let z=-30;z<-26;z+=1.2)PB(-22.83,.135,z,-22.67,.145,z+.6,Y,{solid:false})}
function cylP(x,y,z,r,h,m){const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,10),m);c.position.set(X(x),y+h/2,z);PZ.add(c);return c}

/* --- 존 전환 --- */
function enterPlaza(silent){if(S.pz)S.pz.inTent=0;if(S.pz&&S.pz.pursue)pursueBack();buildPlaza();S.zone='plaza';S.base=S.base||{};S.clue=S.clue||{};S.pz=S.pz||{};root.visible=false;PZ.visible=true;pl.x=X(-17.4);pl.y=.3;pl.z=46;pl.vy=0;pl.ry=Math.PI/2;B.P.yaw=-Math.PI/2;B.P.pitch=-.08;
 pzSky(true);spawnCans();saveS();drawHud();
 if(!silent&&!S.pz.intro){S.pz.intro=1;saveS();fadeDo('☀️ …눈부셔!','',()=>{setTimeout(()=>say(null,[['📺','전광판 (지직…)','D-'+Math.max(0,100-dayIdx())+'. 문명의 마지막 계절을 즐겨라. — Dr. ZERO'],['🙂','나','…저게 뭐야? 다들 웃기만 하네.'],['📋','1구역 · 중앙역 앞 광장','도시에서 버틸 「생존 기반」 4가지를 갖추자: 🛏️ 거처 · 💰 수입 · 🍙 식량 · 🪪 신분\n그리고… 광장 곳곳에 닥터 제로의 흔적이 있다. (지도 버튼으로 확인)']]),600)},900)}}
function exitLight(){try{zChaseFx(false);const t=$('p4tail');if(t)t.hidden=true}catch(_){}if(skyDome){skyDome.visible=false;stars.visible=false}dl.position.set(.4,1,.3);dl.target.position.set(0,0,0);dl.color.setHex(0xffffff);hemi.color.setHex(0xfff8ee);hemi.groundColor.setHex(0x404650);scene.background.setHex(0x15171c);scene.fog.color.setHex(0x15171c);scene.fog.near=26;scene.fog.far=70;amb.intensity=.62;hemi.intensity=.45;dl.intensity=.35;if(rainP)rainP.visible=false}
function exitPlaza(){pursueSet();S.zone='station';root.visible=true;PZ.visible=false;pl.x=0;pl.y=12.4;pl.z=-53.2;pl.vy=0;pl.ry=0;B.P.yaw=Math.PI;exitLight();saveS();B.tip('🚇 중앙역 출구 계단으로 내려왔어요',1600)}
/* --- ✨ 그래픽: 하늘 돔 · 별 · 그림자 · 야간 조명 --- */
const SUN=new THREE.Vector3(.4,1,.3).normalize();let skyDome=null,stars=null,pools=null,poolMat=null;
function mkSky(){const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{hor:{value:new THREE.Color()},zen:{value:new THREE.Color()},sd:{value:new THREE.Vector3(0,1,0)},sc:{value:new THREE.Color(1,.85,.6)},sk:{value:1},md:{value:new THREE.Vector3(0,1,0)},nk:{value:0},tm:{value:0},cl:{value:.5},rn:{value:0}},
  vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:`uniform vec3 hor;uniform vec3 zen;uniform vec3 sc;uniform vec3 sd;uniform vec3 md;uniform float sk;uniform float nk;uniform float tm;uniform float cl;uniform float rn;varying vec3 vD;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<5;i++){v+=a*vn(p);p*=2.03;a*=0.5;}return v;}
void main(){vec3 d=normalize(vD);float y=d.y;vec3 c=mix(hor,zen,smoothstep(0.0,0.55,y));c=mix(c,hor*0.8,smoothstep(0.0,-0.3,y));
 float s=max(dot(d,sd),0.0);c+=sc*(pow(s,6.0)*0.35+pow(s,300.0)*1.4)*sk;
 float gl=exp(-max(y,0.0)*7.0)*nk;c+=vec3(0.95,0.55,0.28)*gl*0.32+vec3(0.35,0.22,0.45)*exp(-max(y,0.0)*3.0)*nk*0.18;
 float mm=max(dot(d,md),0.0);vec2 mp=vec2(atan(d.x,d.z),y)*40.0;float craters=0.85+0.15*vn(mp);c+=vec3(0.95,0.96,1.0)*smoothstep(0.9993,0.99955,mm)*nk*1.2*craters+vec3(0.55,0.62,0.85)*pow(mm,60.0)*nk*0.35;
 if(y>0.0){vec2 uv=d.xz/(y+0.18)*1.6+vec2(tm*0.012,tm*0.004);float n=fbm(uv);float cov=smoothstep(0.62-cl*0.28,0.95-cl*0.2,n);vec3 cday=mix(vec3(1.0),vec3(0.72,0.76,0.82),smoothstep(0.5,1.0,n));vec3 cnt=mix(vec3(0.16,0.15,0.2),vec3(0.42,0.3,0.28),gl*1.5+0.2);vec3 cc=mix(cday*mix(vec3(1.0),hor*1.2,0.35),cnt,nk);cc=mix(cc,vec3(0.55,0.58,0.62),rn);c=mix(c,cc,cov*smoothstep(0.0,0.12,y)*(0.85-nk*0.25));}
 gl_FragColor=vec4(c,1.0);}`});
 skyDome=new THREE.Mesh(new THREE.SphereGeometry(150,48,24),m);skyDome.renderOrder=-1e5;skyDome.frustumCulled=false;scene.add(skyDome);
 const n=1800,g=new THREE.BufferGeometry(),a=new Float32Array(n*3),sz=new Float32Array(n),cc=new Float32Array(n*3),ph=new Float32Array(n);for(let i=0;i<n;i++){const u=Math.random()*Math.PI*2,v=Math.acos(.08+Math.random()*.92);a[i*3]=Math.sin(v)*Math.cos(u)*140;a[i*3+1]=Math.cos(v)*140;a[i*3+2]=Math.sin(v)*Math.sin(u)*140;const r=Math.random();sz[i]=r<.92?.8+Math.random()*1.1:2+Math.random()*1.8;const t=Math.random();cc[i*3]=t<.2?.75:1;cc[i*3+1]=t<.2?.85:t>.9?.85:1;cc[i*3+2]=t>.9?.7:1;ph[i]=Math.random()*6.28}
 g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('sz',new THREE.BufferAttribute(sz,1));g.setAttribute('cc',new THREE.BufferAttribute(cc,3));g.setAttribute('ph',new THREE.BufferAttribute(ph,1));
 const sm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:{op:{value:0},tm:{value:0}},vertexShader:'attribute float sz;attribute vec3 cc;attribute float ph;uniform float tm;varying vec3 vc;varying float tw;void main(){vc=cc;tw=0.65+0.35*sin(tm*2.2+ph*7.0);gl_PointSize=sz*(1.0+0.2*sin(tm*3.1+ph*3.0));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'uniform float op;varying vec3 vc;varying float tw;void main(){vec2 q=gl_PointCoord-0.5;float r=length(q);float a=smoothstep(0.5,0.0,r);gl_FragColor=vec4(vc,a*op*tw);}'});
 sm.opacity=0;Object.defineProperty(sm,'opacity',{get(){return sm.uniforms.op.value},set(v){if(sm.uniforms)sm.uniforms.op.value=v},configurable:true});
 stars=new THREE.Points(g,sm);stars.renderOrder=-9e4;stars.frustumCulled=false;scene.add(stars)}
function mkPools(){const P=[];for(let x=-40;x<=40;x+=12){if(x>-28&&x<-14)continue;P.push([x,40.6,3.6])}for(const sx of[-1,1])for(const sz of[-1,1])P.push([sx*4,sz*12,3],[sx*12,sz*4,3]);
 for(const sp of SHOP2)P.push([sp.door,48.6,2.6],[(sp.x[0]+sp.x[1])/2,48.8,3.4]);P.push([0,-31.4,4],[-26.6,0,3.6],[-30,18,3],[-18,46,3],[33.4,-5.2,3.4]);
 for(const[x,z]of[[62,4.8],[74,4.8],[98,4.8],[112,4.8],[68,-8],[80,-8],[100,-8],[116,-8]])P.push([x,z,5.4]);for(let i=0;i<P.length;i++)P[i][2]*=1.55;
 const pos=[],uv=[],idx=[];P.forEach(([x,z,r],i)=>{const X0=X(x);pos.push(X0-r,.15,z-r,X0+r,.15,z-r,X0+r,.15,z+r,X0-r,.15,z+r);uv.push(0,0,1,0,1,1,0,1);const b=i*4;idx.push(b,b+2,b+1,b,b+3,b+2)});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);
 poolMat=new THREE.MeshBasicMaterial({map:cvTex(128,128,(c)=>{const r=c.createRadialGradient(64,64,2,64,64,64);r.addColorStop(0,'rgba(255,226,170,.85)');r.addColorStop(.3,'rgba(255,210,140,.5)');r.addColorStop(.65,'rgba(255,196,120,.16)');r.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=r;c.fillRect(0,0,128,128)}),transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false});
 poolMat.polygonOffset=true;poolMat.polygonOffsetFactor=-4;poolMat.polygonOffsetUnits=-4;pools=new THREE.Mesh(g,poolMat);pools.renderOrder=2;pools.userData.dyn=1;PZ.add(pools);
 {const NL=PZ.userData.nl=[],LG=PZ.userData.lg=[],gt=cvTex(64,64,c=>{const r=c.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,'rgba(255,248,220,1)');r.addColorStop(.25,'rgba(255,220,150,.6)');r.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=r;c.fillRect(0,0,64,64)});
  const glow=(x,y,z,sc)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0,fog:false}));sp.position.set(X(x),y,z);sp.scale.setScalar(sc);sp.userData.dyn=1;PZ.add(sp);LG.push(sp)};
  for(let x=-40;x<=40;x+=12){if(x>-28&&x<-14)continue;glow(x,5.0,41.7,2.6)}for(const[x,z]of[[62,4.8],[74,4.8],[98,4.8],[112,4.8],[68,-8],[80,-8],[100,-8],[116,-8]])glow(x,5.2,z,2.8);
  for(const[x,y,z,i,d]of[[-4,5,41,1.7,24],[0,5.5,0,1.2,28],[34,4.5,-2,1.3,22],[80,5,-2,1.5,24],[104,5,-2,1.5,24]]){const l=new THREE.PointLight(0xffd49a,0,d,1.3);l.position.set(X(x),y,z);l.userData.i0=i;l.userData.dyn=1;PZ.add(l);NL.push(l)}}
 for(const c of [...pCars,{m:polCar&&polCar.g,len:4.4}]){if(!c.m)continue;const q=new THREE.Mesh(new THREE.PlaneGeometry(3.4,6),poolMat);q.rotation.x=-Math.PI/2;q.position.set(0,.05,(c.len||4.4)/2+3);q.userData.dyn=1;q.userData.hl=1;c.m.add(q)}}
function shadowScan(){const f=o=>{if(!o.isMesh||o.userData.sh)return;o.userData.sh=1;const m=Array.isArray(o.material)?o.material[0]:o.material;const ok=m&&!m.isMeshBasicMaterial&&!m.isShaderMaterial&&!m.transparent;o.castShadow=ok&&!(m.userData&&m.userData.noCast);o.receiveShadow=ok&&!o.userData.noRecv&&!(m.userData&&m.userData.noRecv)};PZ&&PZ.traverse(f);av&&av.traverse(f)}
function gfxTick(dt){try{kodTick(dt)}catch(e){console.error(e)}ftxTick(dt);{const xb=$('bBr'),lb=inFight()?'🛡️ 방어':'상호작용';if(xb&&P4.on&&xb.textContent!==lb){xb.textContent=lb;xb.classList.toggle('guard',lb!=='상호작용')}if(!inFight())pl.guard=false}const r=B.renderer,inPz=S&&S.zone==='plaza'&&PZ,on=!!(B.gfxOn&&inPz);
 if(skyDome){skyDome.visible=!!inPz;stars.visible=!!inPz;if(inPz){skyDome.position.copy(cam.position);stars.position.copy(cam.position)}}
 if(on&&gfxTick.on&&PZ){const nt=(PZ.userData.nightK||0)>.62;if(nt!==gfxTick.nt){gfxTick.nt=nt;dl.castShadow=!nt}}if(on!==gfxTick.on){gfxTick.on=on;gfxTick.nt=null;r.shadowMap.enabled=on;r.shadowMap.type=THREE.PCFSoftShadowMap;dl.castShadow=on;if(on){dl.shadow.mapSize.set(2048,2048);dl.shadow.radius=3;if(dl.shadow.map){dl.shadow.map.dispose();dl.shadow.map=null}const c=dl.shadow.camera;c.left=-30;c.right=30;c.top=30;c.bottom=-30;c.near=1;c.far=170;c.updateProjectionMatrix();dl.shadow.bias=-.0015;dl.shadow.normalBias=.09;if(!dl.target.parent)scene.add(dl.target);shadowScan()}else{dl.position.set(.4,1,.3);dl.target.position.set(0,0,0)}}
 if(on){if((gfxTick.s=(gfxTick.s||0)+dt)>1.5){gfxTick.s=0;shadowScan()}const tx=Math.round(pl.x/2)*2,tz=Math.round(pl.z/2)*2;dl.target.position.set(tx,0,tz);dl.position.set(tx+SUN.x*80,Math.max(8,SUN.y*80),tz+SUN.z*80)}
 else if(inPz){dl.position.set(SUN.x,Math.max(.2,SUN.y),SUN.z);dl.target.position.set(0,0,0)}}
P4._gfxOff=()=>{try{B.renderer.shadowMap.enabled=false;dl.castShadow=false;gfxTick.on=false}catch(_){}};
const _cH=new THREE.Color(),_cZ=new THREE.Color(),_cA=new THREE.Color(),_cB=new THREE.Color();
function pzSky(force){if(!skyDome)mkSky();if(!pools&&PZ)mkPools();
 const hh=(S.t%1440)/60,sa=(hh-6)/12*Math.PI,sy=Math.sin(sa),k=Math.max(0,Math.min(1,(sy+.08)/.35)),du=Math.max(0,1-Math.abs(sy)/.3),rain=isRain();
 if(sy>-.1)SUN.set(Math.cos(sa)*.85,Math.max(.12,sy),.42).normalize();else SUN.set(-Math.cos(sa)*.6,.75,-.3).normalize();
 _cH.setHex(0x1a2340).lerp(_cA.setHex(0xbfe0f6),k);_cZ.setHex(0x060a18).lerp(_cA.setHex(0x3f86dc),k);if(du>0&&sy>-.2){_cH.lerp(_cB.setHex(0xf2a070),du*.75);_cZ.lerp(_cB.setHex(0x5a5aa0),du*.35)}
 if(rain){_cH.lerp(_cA.setHex(0x8a96a4),.75);_cZ.lerp(_cA.setHex(0x6a7684),.75)}
 const U=skyDome.material.uniforms;U.hor.value.copy(_cH);U.zen.value.copy(_cZ);U.sd.value.copy(SUN);U.nk.value=1-k;U.md.value.set(-Math.cos(sa)*.55,Math.max(.25,-sy*.9+.35),-.55).normalize();U.tm.value=S.t*2.4;U.cl.value=.35+.4*(((dayIdx()*37)%10)/10);U.rn.value=rain?1:0;if(stars)stars.material.uniforms.tm.value=performance.now()/1000;U.sc.value.setHex(du>.3?0xffb070:0xfff0d0);U.sk.value=rain?0:(sy>-.1?Math.max(.25,k):.15);
 scene.background.copy(_cH);scene.fog.color.copy(_cH);scene.fog.near=nkF(k)?60:45;scene.fog.far=rain?110:(k<.35?240:170);
 amb.intensity=(.27+.13*k)*(rain?.85:1);hemi.intensity=.26+.2*k;hemi.color.copy(_cZ).lerp(_cA.setHex(k>.3?0xffffff:0x9ab4ff),k>.3?.5:.55);hemi.groundColor.setHex(k>.3?0x8a7a64:0x3a3448);
 dl.color.setHex(sy<-.1?0x9ab0ff:du>.4?0xffc890:0xfff4e2);dl.intensity=sy<-.1?(rain?.12:.24):(.12+.62*k)*(rain?.45:1);
 const nk=1-k;PZ&&(PZ.userData.nightK=nk);if(stars)stars.material.opacity=rain?0:Math.max(0,nk-.35)*1.4;
 const we=Math.max(0,Math.min(1,(nk-.35)/.4));PMt.fac.emissiveIntensity=we*1.05;PMt.fac2.emissiveIntensity=we*.95;PMt.fac3.emissiveIntensity=we*1.0;PMt.crownC.emissiveIntensity=we*2.2;PMt.crownW.emissiveIntensity=we*2;PMt.userData_we=we;if(PMt.facS){PMt.facS.emissiveIntensity=we*1.05;PMt.fac2S.emissiveIntensity=we*.95}
 if(PZ&&PZ.userData.nl){for(const l of PZ.userData.nl)l.intensity=we*l.userData.i0}if(PZ&&PZ.userData.lg){for(const g_ of PZ.userData.lg)g_.material.opacity=we*.85}
 if(poolMat){poolMat.opacity=we*.95;for(const c of pCars)c.m.children.forEach(o=>{if(o.userData.hl)o.visible=we>.05})}
 if(rainP)rainP.visible=rain}
function pzSkyOld(force){const h=(S.t%1440)/60,day=h>=6&&h<19,dusk=(h>=17&&h<19)||(h>=5&&h<7);const c=day?(dusk?0xf0b890:0x9fd0f0):0x0e1628;
 scene.background.setHex(c);scene.fog.color.setHex(c);scene.fog.near=40;scene.fog.far=130;amb.intensity=day?.42:.2;hemi.intensity=day?.42:.18;dl.intensity=day?.6:.1;
 const rain=isRain();if(rainP)rainP.visible=rain;if(rain&&day){scene.background.setHex(0x8a96a4);scene.fog.color.setHex(0x8a96a4);amb.intensity=.34;dl.intensity=.3}}
function nkF(k){return k<.35}
function isRain(){const d=dayIdx(),h=hourNow();return ((d*7+3)%10)<3&&h>=13&&h<21}

/* --- 매 프레임 --- */
function pzTick(dt){if(S.zone!=='plaza'||!PZ)return;const h=hourNow();
 if((pzTick.k=(pzTick.k||0)+dt)>(dzOn()?.12:1)){pzTick.k=0;pzSky();drawScreen()}
 if(PZ.userData.spray)PZ.userData.spray.scale.y=.9+Math.sin(performance.now()/180)*.1;
 if(rainP&&rainP.visible){const a=rainP.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*14;if(y<0)y=14;a.setY(i,y)}a.needsUpdate=true;rainP.position.set(pl.x,0,pl.z);if(!underRoof()&&!pl.umbOn)S.sl=Math.max(0,S.sl-dt*.04)}
 // 보행자
 const want=(h>=7&&h<9)||(h>=18&&h<20)?15:h>=7&&h<22?9:2;if(PW.length<want&&Math.random()<dt*.8)addWalker();
 if(!DRV&&!fading)for(const w of PW){const dx=pl.x-w.x,dz=pl.z-w.z,d=Math.hypot(dx,dz);if(d<.72&&d>.001&&Math.abs(pl.y-(w.y||0))<1.2){const k=(.72-d);if(!boxHit(pl.x+dx/d*k,pl.z+dz/d*k,pl.y,pl.y+1.6,.3)){pl.x+=dx/d*k;pl.z+=dz/d*k}w.bump=(w.bump||0)+dt}}
 for(const w of PW.slice()){if(w.thug&&thugTick(w,dt))continue;const t=w.path[w.i],dx=t[0]-w.x,dz=t[1]-w.z,d=Math.hypot(dx,dz);if(d<.4){w.i++;if(w.i>=w.path.length){PZ.remove(w.g);PW.splice(PW.indexOf(w),1);continue}}else{w.x+=dx/d*w.sp*dt*1.3;w.z+=dz/d*w.sp*dt*1.3;w.ry=Math.atan2(dx,dz)}
  w.ph+=dt*8;const u=w.g.userData;if(u.legL){const s=Math.sin(w.ph)*.6;u.legL.rotation.x=s;u.legR.rotation.x=-s;u.armL.rotation.x=-s*.7;u.armR.rotation.x=s*.7}w.g.position.set(w.x,(w.x-OX<-19&&w.x-OX>-46&&w.z>43&&w.z<49)?-Math.min(3,(OX-19-w.x)*.5):gyAt(w.x,w.z),w.z);w.g.rotation.y=w.ry}
 truckTick(dt);agentsTick(dt);bsTick(dt);b3dTick(dt);dogTick(dt);csTick(dt);lawTick(dt);swatTick(dt);snapMorning();if(NP.po&&NP.po.koT&&S.t>NP.po.koT){NP.po.koT=0}
 // 불량배 (22~05)
 const night=h>=22||h<5,bk=bst();if(night&&!bk.fight&&!bAll()&&S.pz.robDay!==bk.day&&Math.hypot(pl.x-X(37),pl.z-13.5)<4.5&&!(h>=2&&h<5)){S.pz.robDay=bk.day;B.tip('😠 “어이, 뭘 봐? 밤에 공원 벤치에서 자기만 해 봐라~” — 불량배들이 노려봐요',3200)}
 // 순찰 경찰 불심검문
 const po=NP.po;if(po&&po.here&&!poChase&&!(S.base&&S.base.id)&&!fading&&!dlgN&&Math.hypot(pl.x-po.x,pl.z-po.z)<3.2&&(S.pz.chkT||0)<S.t){S.pz.chkT=S.t+180;checkID()}
 if(poChase){poChase.t-=dt;const dx=pl.x-po.x,dz=pl.z-po.z,d=Math.hypot(dx,dz);po.x+=dx/d*7.4*dt;po.z+=dz/d*7.4*dt;po.ry=Math.atan2(dx,dz);po.walk=1;
  if(d<1.3){poChase=null;policeDuel(po)}else if(d>20||poChase.t<=0){poChase=null;po.mode='';B.tip('😮‍💨 후… 경찰을 따돌렸어요',2200)}}
 if(PZ.userData.pipeM){PZ.userData.pipeM.visible=!has('pipe');PZ.userData.stickM.visible=!has('stick');PZ.userData.lumM.visible=!has('lumber')}
 // 자동문
 if(sDoor){const near=Math.hypot(pl.x-X(-28.1),pl.z)<3.4,tg=near?1.3:0;for(const d of sDoor){const cur=(d.userData.o||0)+(tg-(d.userData.o||0))*Math.min(1,dt*6);d.userData.o=cur;d.position.z=d.userData.z0+d.userData.dir*cur;if(d.userData.sol)d.userData.sol.off=cur>.9}if(near&&!sDoor.snd){sDoor.snd=1;nz(.4,700,500,1,.03)}if(!near)sDoor.snd=0}
 if(poDoor){const near=Math.hypot(pl.x-X(-33.5),pl.z-18)<3.2,tg=near?.82:0;for(const d of poDoor){const cur=(d.userData.o||0)+(tg-(d.userData.o||0))*Math.min(1,dt*6);d.userData.o=cur;d.position.z=d.userData.z0+d.userData.dir*cur;if(d.userData.sol)d.userData.sol.off=cur>.55}if(near&&!poDoor.snd){poDoor.snd=1;nz(.4,700,500,1,.03)}if(!near)poDoor.snd=0;
  if(poPoster)poPoster.visible=wanted()>=2;if(poCar&&poCar.lb){const on=wanted()>=1,f=(performance.now()/250|0)%2;poCar.lb[0].material.color.setHex(on&&f?0xff2020:0x5a1a1a);poCar.lb[1].material.color.setHex(on&&!f?0x2060ff:0x1a2a5a)}}
 if(bDoor){const open=bizOpen(),near=Math.abs(pl.x-OX)<3&&Math.abs(pl.z+34)<3&&pl.y<2,tg=near&&open?1.3:0;for(const d of bDoor){const cur=(d.userData.o||0)+(tg-(d.userData.o||0))*Math.min(1,dt*6);d.userData.o=cur;d.position.x=d.userData.x0+d.userData.dir*cur;if(d.userData.sol)d.userData.sol.off=cur>.9}
  if(near&&!open&&pl.z>-34&&!bDoor.tp){bDoor.tp=1;B.tip('🔒 누리미디어 — 업무 시간이 끝났어요 (07~22시)',1800)}if(!near)bDoor.tp=0}
 carTick(dt);shopDoors(dt);lobbyTick(dt);officeTick(dt);harlemTick(dt);if((pzTick.il=(pzTick.il||0)+dt)>.3){pzTick.il=0;try{inLights()}catch(e){console.error(e)}}if((pzTick.sh=(pzTick.sh||0)+dt)>1){pzTick.sh=0;shopTick();const mm=S.t%1440,mo=mm>=690&&mm<780;if(PZ.userData.meal)PZ.userData.meal.forEach(g=>g.visible=mo);if(PZ.userData.myTent)PZ.userData.myTent.visible=!!(S.base&&S.base.shelter);if(PZ.userData.picnic)PZ.userData.picnic.visible=picOn();PZ.userData.mealOn=mo}
 { const tt=performance.now()/1000,f=PZ.userData.fire;if(f&&Math.abs(pl.x-X(33.4))<45){f.F.forEach((m,i)=>{m.scale.set(1+Math.sin(tt*9+i)*.12,1+Math.sin(tt*13+i*2)*.22+Math.random()*.1,1+Math.cos(tt*8+i)*.12);m.rotation.y=tt*(1+i)});f.gl.material.opacity=.75+Math.sin(tt*11)*.15;
   for(const s of f.sp){s.userData.p+=dt*.55;if(s.userData.p>1){s.userData.p=0;s.userData.a=Math.random()*6.28}const p=s.userData.p;s.position.set(Math.cos(s.userData.a)*.25*p+Math.sin(tt*3+p*9)*.08,.3+p*1.8,Math.sin(s.userData.a)*.25*p);s.material.opacity=1-p}}
  const sm=PZ.userData.steam;if(sm){const on=PZ.userData.mealOn;for(const s of sm){s.visible=!!on;if(!on)continue;s.userData.p+=dt*.35;if(s.userData.p>1)s.userData.p=0;const p=s.userData.p;s.position.set(X(32.2)+Math.sin(tt+p*6)*.15,1.4+p*1.4,-14.4);s.scale.setScalar(.3+p*.6);s.material.opacity=.4*(1-p)}}}
 // 역 입구로 걸어 내려가기
 if(!DRV&&pl.x-OX<-22.6&&pl.z>44&&pl.z<48&&pl.y<-1.6&&!fading&&!dlgN)transit(()=>exitPlaza());
}
function transit(fn){if(transit.on)return;transit.on=1;let e=document.getElementById('p4trans');if(!e){e=document.createElement('div');e.id='p4trans';e.style.cssText='position:fixed;inset:0;z-index:46;pointer-events:none;background:#000;opacity:0;transition:opacity .35s';(hud||document.body).appendChild(e)}
 e.style.opacity=1;nz(.5,500,200,1,.04);setTimeout(()=>{try{fn()}catch(err){console.error(err)}setTimeout(()=>{e.style.opacity=0;transit.on=0},120)},380)}
function underRoof(){const lx=pl.x-OX;return (Math.abs(lx)<40&&pl.z>50&&pl.z<57)||(Math.abs(lx)<14&&pl.z<-34&&pl.z>-44)||(lx<-28&&lx>-40&&Math.abs(pl.z)<8)||(lx>-3.5&&lx<3.5&&pl.z>16&&pl.z<22)||(lx<-31&&pl.z>22&&pl.z<34)||(S.pz.inTent)}
/* --- 🚶 보행 그래프 (인도 · 횡단보도 · 공원 산책로만 따라 걷기) --- */
const WN={A1:[-28,-28],A2:[0,-28],A3:[28,-28],A4:[28,0],A5:[28,28],A6:[0,28],A7:[-28,28],A8:[-28,0],I1:[-18.2,-18.2],I2:[0,-18.2],I3:[18.2,-18.2],I4:[18.2,0],I5:[18.2,18.2],I6:[0,18.2],I7:[-18.2,18.2],I8:[-18.2,0],
 P2:[0,-6.3],P4:[6.3,0],P6:[0,6.3],P8:[-6.3,0],C1:[-5.8,-5.8],C3:[5.8,-5.8],C5:[5.8,5.8],C7:[-5.8,5.8],S0:[0,43.2],SW2:[-17,43.2],SW:[-42,43.2],SE2:[17,43.2],SE:[42,43.2],SB0:[-17.6,46],SB:[-43,46.6],
 N0:[0,-31.8],NL:[0,-33.4],NW:[-18,-32],NE1:[16,-32],NE:[42,-32],PO:[-29.6,19.5],PK:[29,-8]};
const WE=[['A1','A2'],['A2','A3'],['A3','A4'],['A4','A5'],['A5','A6'],['A6','A7'],['A7','A8'],['A8','A1'],['I1','I2'],['I2','I3'],['I3','I4'],['I4','I5'],['I5','I6'],['I6','I7'],['I7','I8'],['I8','I1'],
 ['A2','I2'],['A4','I4'],['A6','I6'],['A8','I8'],['I2','P2'],['I4','P4'],['I6','P6'],['I8','P8'],['P2','C3'],['C3','P4'],['P4','C5'],['C5','P6'],['P6','C7'],['C7','P8'],['P8','C1'],['C1','P2'],
 ['A6','S0'],['S0','SW2'],['SW2','SW'],['S0','SE2'],['SE2','SE'],['SW2','SB0'],['SB0','SB'],['A2','N0'],['N0','NL'],['N0','NW'],['N0','NE1'],['NE1','NE'],['A1','NW'],['A3','NE1'],['PO','A7'],['PO','A8'],['A4','PK']];
const WG={};for(const[a,b]of WE){(WG[a]=WG[a]||[]).push(b);(WG[b]=WG[b]||[]).push(a)}
function wRoute(a,b){const D={[a]:0},Pv={},Q=[a];while(Q.length){Q.sort((p,q)=>D[p]-D[q]);const u=Q.shift();if(u===b)break;for(const v of WG[u]){const nd=D[u]+Math.hypot(WN[u][0]-WN[v][0],WN[u][1]-WN[v][1]);if(D[v]==null||nd<D[v]){D[v]=nd;Pv[v]=u;Q.push(v)}}}const r=[b];while(r[0]!==a&&Pv[r[0]])r.unshift(Pv[r[0]]);return r}
const WEND=['SW','SE','SB','NL','NE','NW'],WMID=['A1','A3','A5','A7','I1','I3','I5','I7','P2','P4','P6','P8','PO','PK','S0'];
const rp=a=>a[Math.random()*a.length|0];
function addWalker(){const h=hourNow(),rush=h>=7&&h<9?'am':h>=18&&h<20?'pm':null,com=!!rush&&Math.random()<.7,thug=!com&&!PW.some(w=>w.thug)&&!DF&&(h>=10||h<2)&&Math.random()<.14;
 let look;if(thug)look={skin:0xd8a27a,hair:0x111111,hs:'short',top:0x111111,topStyle:'tee',bot:0x2a2a3a,cap:0xc8323a,shoe:0xffffff};else if(com){look=randLook();Object.assign(look,{top:rp([0x2a2f3a,0x3a3f4a,0x1d2433,0x4a4a52,0x5a5048]),topStyle:'uniform',collar:0xffffff,tie:rp([0xc8323a,0x2d6fb7,0x2a2a32,0x3a7a4a]),bot:rp([0x22252c,0x2a2f3a,0x3a3a42]),shoe:0x111111,hs:rp(['short','short','pony','long'])})}else look=randLook();
 const g=mkPerson(look);PZ.add(g);if(thug){const tg=nameTag('😠 깡패','#ffb0b0');tg.position.y=2.15;g.add(tg)}
 if(com){const bc=partMesh([[.12,.34,.44,rp([0x3a2a1a,0x111111,0x5a3a20]),0,0,0],[.04,.08,.18,0x222222,0,.21,0]]);const ar=g.userData.armR;if(ar){bc.position.set(0,-.62,.05);ar.add(bc)}else{bc.position.set(.38,.55,0);g.add(bc)}}
 let a,b,mid=null;if(com){const homeE=['SB','SB','SW','SE'],workE=['NL','NL','NE','NW'];a=rush==='am'?rp(homeE):rp(workE);b=rush==='am'?rp(workE):rp(homeE)}else{a=rp(WEND);b=rp(WEND);if(Math.random()<.75)mid=rp(WMID);if(a===b&&!mid)mid=rp(WMID)}
 let r=mid?wRoute(a,mid).concat(wRoute(mid,b).slice(1)):wRoute(a,b);if(r.length<2)r=wRoute(a,'A6');
 const ox=(Math.random()-.5)*1,oz=(Math.random()-.5)*1,path=r.map(k=>[X(WN[k][0]+(k[0]==='S'||k[0]==='N'?0:ox)),WN[k][1]+(k==='SB'||k==='SB0'?0:oz)]);
 PW.push({g,thug,com,x:path[0][0],z:path[0][1],ry:0,ph:Math.random()*6,sp:thug?1.7:com?1.9+Math.random()*.4:1.3+Math.random()*.7,i:1,path})}

/* --- 전광판 --- */
function dzOn(){const m=S.t%1440;return m>=20&&(m%240)>=120&&(m%240)<146}
function drawDZ(c,W,H){const m=S.t%1440,k=((m%240)-120)/26,tt=performance.now()/1000;c.fillStyle='#050608';c.fillRect(0,0,W,H);
 const px=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(150+x*8,22+y*8,w*8,h*8)};
 px(1,22,24,8,'#e8e8e8');px(9,22,8,8,'#111');px(11,23,4,1,'#b01818');px(4,5,18,17,'#d8c8b0');px(3,9,1,6,'#c8b8a0');px(22,9,1,6,'#c8b8a0');
 px(4,4,18,3,'#efe2cc');px(3,7,3,5,'#bfc6cc');px(20,7,3,5,'#bfc6cc');px(2,8,2,3,'#d8dde2');px(22,8,2,3,'#d8dde2');
 const gl=Math.sin(tt*3)>.6;px(5,10,7,5,'#111');px(14,10,7,5,'#111');px(6,11,5,3,gl?'#ffffff':'#7ad0ff');px(15,11,5,3,gl?'#ffffff':'#7ad0ff');px(12,11,2,1,'#111');
 px(7,8,4,1,'#5a4a3a');px(15,8,4,1,'#5a4a3a');px(12,13,2,3,'#c0a890');
 const talk=Math.sin(tt*14)>0;px(8,17,10,talk?3:1,'#3a1010');if(talk)px(9,17,8,1,'#f2f2f2');px(7,16,1,1,'#3a1010');px(18,16,1,1,'#3a1010');
 px(10,24,6,4,'#b01818');c.fillStyle='#fff';c.font='bold 26px monospace';c.textAlign='center';c.fillText('Z',150+13*8,22+27.3*8);
 const L=[`D-${Math.max(0,100-dayIdx())}. 시간은 내 편이다.`,'어나더 시티 시민 여러분…','100일 뒤, 이 도시는 얼어붙는다.','나를 찾으려 하지 마라.'],line=L[Math.min(L.length-1,Math.floor(k*L.length))],n=Math.floor(((k*L.length)%1)*line.length*1.6);
 c.fillStyle='rgba(0,0,0,.7)';c.fillRect(0,H-50,W,50);c.fillStyle='#ff4040';c.font='bold 24px sans-serif';c.fillText(line.slice(0,n),W/2,H-17);c.fillStyle='#7ad0ff';c.font='bold 16px monospace';c.textAlign='left';c.fillText('Dr. ZERO',12,24);
 for(let i=0;i<6;i++){const y=Math.random()*H;c.drawImage(c.canvas,0,y,W,6,(Math.random()-.5)*24,y,W,6)}c.fillStyle='rgba(255,0,60,.08)';for(let y=0;y<H;y+=4)c.fillRect(0,y,W,1)}
function drawScreen(){if(!pzScreen)return;const h=hourNow(),m=S.t%1440,zt=m<20,c=pzScreen.material.map.image.getContext('2d'),W=512,H=284;
 if(!zt&&dzOn()){drawDZ(c,W,H);pzScreen.material.map.needsUpdate=true;if(!drawScreen.dz){drawScreen.dz=1;if(S.zone==='plaza'){nz(.5,1600,300,1,.05);B.tip('📺 치지직— 전광판에 닥터 제로가 나타났어요!',2600)}}return}drawScreen.dz=0;
 if(zt){c.fillStyle='#000';c.fillRect(0,0,W,H);c.fillStyle=Math.random()<.5?'#ff2a2a':'#ffffff';c.font='bold 150px monospace';c.textAlign='center';c.fillText('Z',W/2,170);c.font='bold 40px monospace';c.fillStyle='#5de38a';c.fillText(pzCode().split('').join(' - '),W/2,250);for(let i=0;i<30;i++){c.fillStyle='rgba(255,255,255,.3)';c.fillRect(Math.random()*W,Math.random()*H,Math.random()*80,2)}}
 else{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a2a5a');g.addColorStop(1,'#1a4a8a');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='bold 34px sans-serif';c.textAlign='left';c.fillText('어나더 시티 뉴스',24,52);
  c.fillStyle='#ff4040';c.font='bold 110px monospace';c.textAlign='center';c.fillText('D-'+Math.max(0,100-dayIdx()),W/2,175);
  const msgs=['시민 여러분, 장난 방송에 동요하지 마세요 — 시청','오늘 날씨: '+(isRain()?'오후 비 ☔':'맑음 ☀️'),'제로 연구소 「점검 중」 · 방문 불가','생수 · 통조림 사재기 주의'];c.fillStyle='#ffd23a';c.fillRect(0,H-56,W,56);c.fillStyle='#111';c.font='bold 26px sans-serif';c.fillText(msgs[Math.floor(S.t/30)%msgs.length],W/2,H-18)}
 pzScreen.material.map.needsUpdate=true}
function watchScreen(){if(S.t%1440<20){if(!S.clue[1]){S.pz.code=pzCode();gotClue(1,`📺 자정의 해킹 방송! 「Z」 로고와 숫자 ${pzCode().split('').join('-')} … 메모해 두자.`)}else B.tip(`📺 오늘도 Z 신호… 숫자는 ${pzCode().split('').join('-')}`,2400)}else B.tip(S.clue[1]?'📺 지금은 평범한 뉴스 화면이에요':'📺 D-day 카운트와 뉴스가 흘러가요… (제이 말로는 자정에 이상한 신호가 잡힌대)',2600)}

/* --- 단서 --- */
const CLUES={1:'자정의 해킹 방송 (Z · 숫자 코드)',2:'파란 냉각 케이블',3:'Z-LAB 출입 토큰',4:'연구원 집단 실종 기사',5:'할머니의 예언 「땅 밑의 차가운 심장」',6:'공사장의 방사능 반응',7:'새벽 3시의 냉동 트럭',8:'김정기의 수첩'};
function clueN(){return Object.keys(S.clue||{}).length}
function gotClue(i,msg){if(S.clue[i])return;S.clue[i]=1;saveS();getPop('🔍',`단서 ${clueN()}/8`,CLUES[i]);B.tip(msg,3600);sfx('item');drawHud()}
function baseN(){const b=S.base||{};return ['shelter','income','food','id'].filter(k=>b[k]).length}
function setBase(k,msg){S.base=S.base||{};if(S.base[k])return;S.base[k]=1;saveS();const ic={shelter:'🛏️',income:'💰',food:'🍙',id:'🪪'}[k];getPop(ic,'생존 기반 '+baseN()+'/4',msg);drawHud()}
function pzStatus(){const b=S.base||{},ck=k=>b[k]?'✅':'⬜';return `${ck('shelter')} 🛏️ 거처 · ${ck('income')} 💰 수입 · ${ck('food')} 🍙 식량 · ${ck('id')} 🪪 신분<br>🔍 닥터 제로 단서 ${clueN()}/8 ${S.q.jMap?'· 🗺️ 제어기 위치 확인':''}`}
// 🗺️ v377: 전체 화면 지도 — 현재 스테이지를 위에서 내려다본 실제 지도 (드래그 이동 · 핀치/버튼 확대 · 📍 내 위치)
const MAPV={};
function mapBounds(){if(S.zone==='plaza')return{x0:X(-62),x1:X(123),z0:-62,z1:54,bands:[{y:80,a:-1e9,b:1e9}]};
 // 역은 층이 겹쳐서, 구역마다 그 층 천장 바로 아래에서 내려다봐요 (승강장 · 계단 · 대합실 · 나가는 계단)
 return{x0:-34,x1:46,z0:-60,z1:12,bands:[{y:4.3,a:-6,b:1e9},{y:7,a:-16,b:-6},{y:9.6,a:-40.5,b:-16},{y:15.9,a:-1e9,b:-40.5}]}}
function mapShot(){const R=B.renderer,b=mapBounds(),w=b.x1-b.x0,h=b.z1-b.z0,ppu=Math.min(9,2600/Math.max(w,h)),W=Math.ceil(w*ppu),H=Math.ceil(h*ppu);
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d');cx.fillStyle='#10141c';cx.fillRect(0,0,W,H);
 const fg=scene.fog,bg=scene.background,sv=[amb.intensity,hemi.intensity,dl.intensity],hid=[];scene.fog=null;amb.intensity=Math.max(.75,sv[0]);hemi.intensity=Math.max(.55,sv[1]);dl.intensity=Math.max(.45,sv[2]);
 scene.traverse(o=>{if((o.isSprite||o===skyDome||o===stars)&&o.visible){o.visible=false;hid.push(o)}});if(PIT.G&&PIT.G.visible){PIT.G.visible=false;hid.push(PIT.G)}if(HT.G&&HT.G.visible){HT.G.visible=false;hid.push(HT.G)}{const cb=HZ.bosses&&HZ.bosses.crow;if(cb&&cb.g.visible&&!HT.in){cb.g.visible=false;hid.push(cb.g)}}
 const cw=R.domElement.width,ch=R.domElement.height,tw=cw/ppu,th=ch/ppu,cam=new THREE.OrthographicCamera(0,tw,0,-th,.1,120);cam.up.set(0,0,-1);
 try{for(const bd of b.bands){cam.position.set(b.x0,bd.y,b.z0);cam.lookAt(b.x0,bd.y-1,b.z0);cam.far=bd.y+40;const za=Math.max(b.z0,bd.a),zb=Math.min(b.z1,bd.b);if(zb<=za)continue;cx.save();cx.beginPath();cx.rect(0,(za-b.z0)*ppu,W,(zb-za)*ppu);cx.clip();
  for(let j=Math.floor((za-b.z0)/th);j*th<zb-b.z0;j++)for(let i=0;i*tw<w;i++){cam.left=i*tw;cam.right=(i+1)*tw;cam.top=-j*th;cam.bottom=-(j+1)*th;cam.updateProjectionMatrix();R.render(scene,cam);cx.drawImage(R.domElement,0,0,cw,ch,i*cw,j*ch,cw,ch)}cx.restore()}}catch(e){console.warn(e)}
 scene.fog=fg;scene.background=bg;[amb.intensity,hemi.intensity,dl.intensity]=sv;hid.forEach(o=>o.visible=true);
 // 지역 이름: 실제 위치 판정 함수로 격자를 훑어 구역마다 가운데에 이름 표시
 const fn=S.zone==='plaza'?pzLoc:locName,px=pl.x,pz=pl.z,acc={};for(let z=b.z0+1;z<b.z1;z+=2)for(let x=b.x0+1;x<b.x1;x+=2){pl.x=x;pl.z=z;const n=fn();if(!n)continue;const a=acc[n]||(acc[n]={x:0,z:0,n:0});a.x+=x;a.z+=z;a.n++}pl.x=px;pl.z=pz;
 const labs=Object.entries(acc).sort((p,q)=>q[1].n-p[1].n).filter(([k,a])=>a.n>=4&&!/^(중앙로|공원 순환로|할렘가)$/.test(k)).map(([k,a])=>({t:k.replace(/^할렘가 · /,''),x:a.x/a.n,z:a.z/a.n,big:a.n>120}));
 for(const L of labs)if(L.t==='공원 · 텐트촌'){L.x=X(37);L.z=-5}if(S.zone==='plaza')labs.unshift({t:'🏚️ 할렘가',x:X(90),z:-30,big:1,hz:1},{t:'중앙로',x:X(-50),z:36,road:1},{t:'중앙로',x:X(80),z:36,road:1});
 return{img:cv,b,ppu,labs}}
function openMap(){if($('p4map'))return closeMap();MAPV.d=mapShot();const el=document.createElement('div');el.id='p4map';el.className='p4ui p4mini';
 const loc=S.zone==='plaza'?pzLoc():locName(),m=Math.floor(S.t%1440);
 el.innerHTML=`<canvas></canvas><div class="mh"><b>🗺️ ${S.zone==='plaza'?'2스테이지 · 어나더 시티 (광장 · 할렘가)':'1스테이지 · 어나더 시티 중앙역'}</b><span>📍 ${loc} · ${String(m/60|0).padStart(2,'0')}:${String(m%60).padStart(2,'0')}</span><button class="mx" aria-label="닫기">✕</button></div><div class="mz"><button data-z="1.4">＋</button><button data-z="0.71">－</button><button data-z="0">📍</button></div><div class="mf">끌어서 이동 · 두 손가락/버튼으로 확대 · ✕ 또는 지도 버튼으로 닫기</div>`;
 document.body.appendChild(el);const c=el.querySelector('canvas'),V=MAPV;V.el=el;V.c=c;
 const fit=()=>{const dp=Math.min(2,devicePixelRatio||1);c.width=innerWidth*dp;c.height=innerHeight*dp;V.dp=dp};fit();
 const D=V.d,cover=Math.max(c.width/D.img.width,c.height/D.img.height),contain=Math.min(c.width/D.img.width,c.height/D.img.height);V.min=contain*.9;V.max=cover*4;V.s=cover;center();
 function center(){const p=w2s0(pl.x,pl.z);V.ox=c.width/2-p[0]*V.s;V.oy=c.height/2-p[1]*V.s;clampV()}
 V.center=center;
 const P=new Map();let pinch=0;
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){const[a,b]=[...P.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}};
 c.onpointermove=e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId),dp=V.dp;if(P.size===1){V.ox+=(e.clientX-o[0])*dp;V.oy+=(e.clientY-o[1])*dp;P.set(e.pointerId,[e.clientX,e.clientY]);clampV();return}
  P.set(e.pointerId,[e.clientX,e.clientY]);const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch>0){zoomAt(d/pinch,(a[0]+b[0])/2*dp,(a[1]+b[1])/2*dp)}pinch=d};
 c.onpointerup=c.onpointercancel=e=>{P.delete(e.pointerId);pinch=0};
 c.onwheel=e=>{e.preventDefault();zoomAt(e.deltaY<0?1.15:.87,e.clientX*V.dp,e.clientY*V.dp)};
 c.ondblclick=()=>center();
 el.querySelector('.mx').onclick=closeMap;el.querySelectorAll('.mz button').forEach(bt=>bt.onclick=()=>{const z=+bt.dataset.z;if(!z)center();else zoomAt(z,c.width/2,c.height/2)});
 V.rs=()=>{fit();clampV()};addEventListener('resize',V.rs);
 V.dirty=1;V.lt=0;const loop=t=>{if(!$('p4map'))return;if(V.dirty||t-V.lt>120){V.dirty=0;V.lt=t||0;drawMap4()}V.raf=requestAnimationFrame(loop)};loop();B.tone('triangle',520,700,.08,.04)}
function w2s0(x,z){const D=MAPV.d;return[(x-D.b.x0)*D.ppu,(z-D.b.z0)*D.ppu]}
function zoomAt(f,sx,sy){const V=MAPV,s=Math.max(V.min,Math.min(V.max,V.s*f)),k=s/V.s;V.ox=sx-(sx-V.ox)*k;V.oy=sy-(sy-V.oy)*k;V.s=s;clampV()}
function clampV(){MAPV.dirty=1;const V=MAPV,c=V.c,W=V.d.img.width*V.s,H=V.d.img.height*V.s;V.ox=W<=c.width?(c.width-W)/2:Math.min(0,Math.max(c.width-W,V.ox));V.oy=H<=c.height?(c.height-H)/2:Math.min(0,Math.max(c.height-H,V.oy))}
function drawMap4(){const V=MAPV,c=V.c,x=c.getContext('2d'),D=V.d,dp=V.dp;x.fillStyle='#0b0f18';x.fillRect(0,0,c.width,c.height);x.imageSmoothingEnabled=V.s<1.5;x.drawImage(D.img,V.ox,V.oy,D.img.width*V.s,D.img.height*V.s);
 const S2=(wx,wz)=>{const p=w2s0(wx,wz);return[V.ox+p[0]*V.s,V.oy+p[1]*V.s]};x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
 const RC=[];for(const L of D.labs){const[sx,sy]=S2(L.x,L.z);const fs=(L.hz?22:L.big?15:L.road?12:12.5)*dp*Math.min(1.5,Math.max(.85,V.s/(D.ppu>0?1:1)*.6+.4));x.font=`900 ${fs}px "Noto Sans KR",sans-serif`;const tw=x.measureText(L.t).width,r=[sx-tw/2,sy-fs*.6,sx+tw/2,sy+fs*.6];if(RC.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]))continue;RC.push(r);x.lineWidth=fs*.32;x.strokeStyle='#000c';x.strokeText(L.t,sx,sy);x.fillStyle=L.hz?'#ff8a6a':L.road?'#ffe27a':'#ffffff';x.fillText(L.t,sx,sy)}
 if(S.zone==='plaza'&&has('tlog')){const[tx,ty]=S2(X(90.6),-1.6),tt=performance.now()/1000;x.beginPath();x.arc(tx,ty,(12+Math.sin(tt*3)*3)*dp,0,7);x.fillStyle='#ffd23a44';x.fill();x.font=`${18*dp}px sans-serif`;x.fillText('🚚',tx,ty);x.font=`900 ${11*dp}px sans-serif`;x.lineWidth=4*dp;x.strokeStyle='#000';x.strokeText('03:20 냉동트럭 정차',tx,ty+18*dp);x.fillStyle='#ffd23a';x.fillText('03:20 냉동트럭 정차',tx,ty+18*dp)}
 const[px,py]=S2(pl.x,pl.z),t=performance.now()/1000,r=(10+Math.sin(t*4)*3)*dp;x.beginPath();x.arc(px,py,r*1.8,0,7);x.fillStyle='#3ab0ff33';x.fill();
 x.save();x.translate(px,py);x.rotate(Math.PI-pl.ry);x.beginPath();x.moveTo(0,-13*dp);x.lineTo(9*dp,9*dp);x.lineTo(0,4*dp);x.lineTo(-9*dp,9*dp);x.closePath();x.fillStyle='#3ab0ff';x.strokeStyle='#fff';x.lineWidth=2.5*dp;x.fill();x.stroke();x.restore();
 x.font=`900 ${12*dp}px sans-serif`;x.lineWidth=4*dp;x.strokeStyle='#000';x.strokeText('나',px,py-20*dp);x.fillStyle='#7fd0ff';x.fillText('나',px,py-20*dp);
 // 나침반
 x.save();x.translate(c.width-34*dp,c.height-70*dp);x.fillStyle='#000a';x.beginPath();x.arc(0,0,18*dp,0,7);x.fill();x.fillStyle='#ff5a5a';x.font=`900 ${13*dp}px sans-serif`;x.fillText('N',0,-6*dp);x.fillStyle='#fff';x.fillText('▲',0,8*dp);x.restore()}
function closeMap(){const el=$('p4map');if(!el)return;cancelAnimationFrame(MAPV.raf);removeEventListener('resize',MAPV.rs);el.remove();MAPV.d=null}
function pzMap(){ask('🗺️ 1구역 · 중앙역 앞 거리 · 광장공원',pzStatus()+'<br><br><small>🚇 남쪽 인도 — 중앙역 1번 출구 · 카페 · 김밥 · 약국 · 치킨 · 꽃집 · 옷가게<br>🚦 중앙로 횡단보도 건너 → 🌳 광장공원 (⛲ 분수대 · 비둘기 할머니)<br>⛺ 공원 동쪽 텐트촌(김씨) · ♻️ 그 남쪽 고물상 · 🏪 서쪽 24시 편의점 · 🚓 그 남쪽 파출소<br>📺 북쪽 누리미디어 전광판 · 🏗️ 북동 공사장 · 🚧 북서 지하차도<br>🛣️ 텐트촌 동쪽 신도로 건너 → 🏚️ 할렘가 (경찰 출입 불가 · 암시장 · 은신처 · 4대악인)</small>',[['닫기',null]])}

/* --- 분수대 --- */
function swapHeld(a,b){const H=hands(),sd=H.L===a?'L':H.R===a?'R':null;takeItem(a);addItem(b,1,true);if(sd){H[sd]=b;setZL()}else if(ITEMS[b].hand)autoHold(b)}
function autoHold(k){const H=hands();if(H.L===k||H.R===k)return;const sd=hcls(H.R)==='2h'||(H.R&&!H.L)?(hcls(H.R)==='2h'?'R':'L'):(!H.L?'L':!H.R?'R':'L');if(H[sd]&&H[sd]!==k)B.tip(`🎒 ${ITEMS[H[sd]].n}은(는) 가방에 넣었어요`,1400);if(sd==='R'&&hcls(H.R)==='2h')H.L=null;H[sd]=k;setZL();B.tip(`${sd==='L'?'✋':'🤚'} ${ITEMS[k].ic} ${ITEMS[k].n}을(를) ${sd} 손에 들었어요 — ${sd} 버튼으로 사용`,2400)}
function fillJug(){if((pl.act&&pl.act.k!=='reach')||!has('jug'))return;pl.act=null;pl.ry=Math.atan2(OX-pl.x,-pl.z);
 pl.act={k:'pick',t:0,dur:1.3,touch:.55,fired:0,fn:()=>{sfx('water');B.tone('sine',300,520,.4,.04)},done:()=>{if(!has('jug'))return;swapHeld('jug','jugF');getPop('🪣','물 담긴 물통','공원 텐트촌 공용 물통에 부어요');B.tip(`🪣 물통 가득! 텐트촌 공용 물통에 부어요 (${S.pz.water||0}/3)`,2400);saveS()}}}
function fountainMenu(){say(null,[['⛲','분수대','물이 졸졸 흘러요. 바닥엔 동전이 반짝반짝.',[['💧 물 마시기 (피로 ↑)',()=>{drink('toilet')}],['🪙 바닥 동전 살피기',()=>coinSearch()],...(has('jug')?[['🪣 물통 채우기',()=>{takeItem('jug');addItem('jugF',1,true);B.tip('🪣 물통에 물을 가득 채웠어요 — 공원 텐트촌 공용 물통에 부어요',2200)}]]:[]),['그만두기',null]]]])}
function coinSearch(){const d=dayIdx();if(S.pz.coinDay===d){B.tip('🪙 오늘은 더 건질 게 없어요',1500);return}S.pz.coinDay=d;S.pz.coinN=(S.pz.coinN||0)+1;pl.act={k:'pick',t:0,dur:1,touch:.5,fired:0,fn:()=>{
  if(!S.clue[3]&&S.pz.coinN>=2){addItem('token',1,true);gotClue(3,'🪙 동전 사이에 이상한 금속 토큰… 「Z-LAB 출입 토큰」이라고 새겨져 있어요!')}else{const c=10*(1+(Math.random()*5|0));S.money+=c;B.tip(`🪙 젖은 동전 ${c}원을 건졌어요 (조금 양심에 찔려요)`,2000)}saveS()}}}
/* --- 신문 --- */
function readNews(){if(!S.clue[4])gotClue(4,'📰 구석의 작은 기사: 「제로 연구소 연구원 12명 집단 실종… 연구소 측 “휴가 중”」');else B.tip('📰 오늘의 1면: 「D-day 장난 방송, 시민들 반응 엇갈려」',2200)}
/* --- 방사능 --- */
function radiation(){if(!has('meter')){B.tip('📦 파란 방수포가 덮인 팔레트… 뭔가 차가운 기운이 나요 (측정기가 있으면 좋을 텐데)',2600);return}if(!S.clue[6]){nz(.06,3000,3000,4,.05);for(let i=1;i<9;i++)nz(.04,3000,3000,4,.05,i*.09);gotClue(6,'📻 딱딱딱딱! 측정기가 미친 듯이 울려요 — 방수포 밑에 「Z」가 찍힌 빈 냉각 케이스!')}else B.tip('📻 여전히 딱딱… 여긴 오래 있으면 안 될 것 같아요',1800)}

/* --- 텐트촌 · 김씨 --- */
function kimHzL(){const G=['🧔','김씨'];return[[...G,'근데 쇠사슬은 꼬리일 뿐이다. 그 녀석들 뒤엔 신도로 건너 할렘가가 있어.'],[...G,'경찰도 손 못 대는 동네다. 함부로 발 들이지 마라.'],[...G,'…여기 텐트촌 사람들, 원래는 다 집 있던 사람들이야.'],[...G,'할렘의 「후크」한테 사채 몇 푼 빌렸다가 이자에 이자가 붙어서… 집이고 가게고 다 넘어갔지. 나도 그렇고.'],[...ME,'(후크… 할렘가…)'],[...G,'갈 거면 배 채우고, 물 챙기고, 잠부터 자 두고 가라. 거기선 쓰러지면 끝이다.']]}
function kimHzEnd(){S.pz.kimHz=1;saveS();setTimeout(()=>B.tip('🕶️ 새 이야기 — 신도로 건너 「할렘가」, 그리고 사채업자 「후크」',3000),400)}
function talkKim(n){const G=['🧔','김씨'],q=S.pz;S.base=S.base||{};if(hzBeat('hook')&&!q.kimHook&&wanted()<3){q.kimHook=1;S.money+=2000;addItem('ramen',2,true);drawHud();saveS();say(n,[[...G,'…소식 들었다. 후크 그놈을 눕혔다며?'],[...G,'오늘 아침에 텐트촌 사람들 빚 문서가 전부 돌아왔어. 장부에서 이름이 싹 지워졌다더라.'],[...G,'(낡은 사진 한 장을 꺼낸다) 우리 국밥집 사진이다. 언젠가… 다시 문 열 수 있을지도 모르겠구나.'],[...G,'사람들이 조금씩 모은 거다. 받아 둬. 그리고… 고맙다, 정말로.'],['🙂','나','(2,000원과 컵라면 2개를 받았다)']]);return}if(q.bs&&q.bs.boss==='win'&&!q.kimR&&wanted()<3){q.kimR=1;addItem('ramen',1,true);saveS();say(n,[[...G,'…들었다. 쇠사슬 그 녀석을 눕혔다며? 제법이구나.'],[...G,'밤마다 애들 울리던 놈들이라 다들 숨죽이고 살았지. 자, 컵라면이다. 오늘은 내가 산다.'],...kimHzL()]);kimHzEnd();return}if(q.bs&&q.bs.boss==='win'&&!q.kimHz&&wanted()<3){say(n,[[...G,'…잠깐 앉아 봐라. 할 얘기가 있다.'],...kimHzL()]);kimHzEnd();return}if(wanted()>=3){say(n,[[...G,'…사고 치고 다니는 녀석은 여기 발 못 붙인다. 경찰이 텐트촌까지 뒤지면 우리 다 쫓겨나. 조용해질 때까지 오지 마라.']]);return}
 if(S.base.shelter){say(n,[[...G,['밥은 먹고 다니냐.','비 오는 날엔 텐트 밖에 나다니지 마라.','불량배 녀석들, 너 건드리면 나한테 말해.'][dayIdx()%3]]]);return}
 if(!q.kim0){q.kim0=1;saveS();say(n,[[...G,'…처음 보는 얼굴이네. 런닝 바람으로 어딜 기웃거려.'],[...ME,'잘 곳이 없어서요… 여기 텐트촌에 자리 좀 얻을 수 있을까요?'],[...G,'여긴 공짜가 없어. 시험 두 가지다. 공용 물통을 세 번 채워 놓을 것. 그리고 밤마다 공원에서 노는 불량배 녀석들이 뺏어 간 내 침낭을 되찾아 올 것.',[['🪣 물통부터 받을게요',()=>{(addItem('jug',1,true),autoHold('jug'));B.tip('🪣 빈 물통을 받았어요 — 분수대에서 채워 와요',2200)}]]]]);return}
 const ch=[];if(has('bag'))ch.push(['🛌 침낭 돌려드리기',()=>{takeItem('bag');q.bagBack=1;saveS();kimCheck(n)}]);if(!has('jug')&&!has('jugF')&&(q.water||0)<3)ch.push(['🪣 물통 다시 받기',()=>(addItem('jug',1,true),autoHold('jug'))]);ch.push(['알겠어요',null]);
 say(n,[[...G,`물통 ${q.water||0}/3 · 침낭 ${q.bagBack?'✅':'아직'}.`+((q.water||0)>=3&&!q.bagBack?' 침낭은 저녁 6시 넘어 공원 북동쪽 불량배들한테 있다.':' 사흘 안에 해 와.'),ch]])}
function kimCheck(n){const q=S.pz;if((q.water||0)>=3&&q.bagBack){setBase('shelter','김씨네 텐트촌에 자리를 얻었어요');say(n,[['🧔','김씨','…좋아. 오늘부터 저 끝 텐트는 네 거다. 이 동네 밤은 내가 지킨다. 대신 사고 치면 바로 쫓아낸다.'],['🧔','김씨','그리고… 파출소 윤 순경한테 가 봐. 주소지가 생겼으니 임시 거주 확인증을 받을 수 있을 거다. 내가 보증 섰다고 해.']])}else say(n,[['🧔','김씨',(q.water||0)>=3?'물은 됐다. 이제 침낭이다. 불량배 녀석들은 저녁 6시부터 새벽까지 공원 북동쪽, 고물상 담벼락 앞에서 시끄럽게 논다. 돈을 쥐여 주든, 붙어 보든, 새벽 2시쯤 곯아떨어졌을 때 슬쩍하든… 네 마음대로 해.':'하나 됐고. 나머지도 마저 해 와.']])}
function tankUse(){if(!has('jugF')){B.tip(S.pz.kim0?'🪣 분수대에서 물통을 채워 와요':'🪣 텐트촌 사람들이 같이 쓰는 물통이에요',1800);return}S.pz.water=(S.pz.water||0)+1;if(S.pz.water<3)swapHeld('jugF','jug');else takeItem('jugF');sfx('water');B.tip(`🪣 콸콸 — 공용 물통 ${S.pz.water}/3`+(S.pz.water<3?' · 빈 물통 들고 분수대로!':''),1800);saveS();if(S.pz.water>=3&&S.pz.bagBack)kimCheck(NP.kim)}
function tentUse(){if(!(S.base&&S.base.shelter)){B.tip('⛺ 김씨네 텐트예요 — 김씨에게 먼저 허락을 받아야 해요',1800);return}if(fading)return;if(S.sl>=97){B.tip('😴 피로가 하나도 없어요 — 조금 더 돌아다니다 와요',1600);return}
 const h=hourNow(),night=h>=21||h<5,min=night?(((6-h+24)%24)*60-(S.t%60)||60):3*60;pl.pose=null;pl.act=null;pl.run=false;S.pz.inTent=1;pl.x=X(40.5);pl.z=-3.7;pl.ry=Math.PI;sfx('door');
 eyeFx('close',()=>fadeDo(night?'⛺ 텐트 지퍼를 닫고 침낭 속으로… 아침까지 zZ':'⛺ 텐트 안에서 낮잠… zZ','',()=>{passTime(min,1);S.sl=Math.min(100,S.sl+(night?95:60));S.hp=Math.min(100,(S.hp||100)+30);S.pz.inTent=0;pl.x=X(40.5);pl.z=-3.2;pl.ry=0;saveS();setTimeout(()=>eyeFx('open'),1600);B.tip(`😴 푹 잤어요! 피로 회복 · HP +30 (${Math.round(min/60)}시간) · 텐트에선 아무도 못 털어 가요`,2800)},1200))}
function talkBully(n){const G=['😠',n.name.replace(/^\S+\s/,'')],h=hourNow(),asleep=h>=2&&h<5;if(bst().ko[n.id]){bullyKO(n);return}
 if(S.pz.bs&&S.pz.bs.boss==='win'&&!asleep){say(n,[[...G,['형님! 오늘도 공원은 조용합니다. 하얀 마스크 놈들 오면 휘파람 불게요!','형님, 그 쇠사슬 잘 어울리세요. 크크.','쇠사슬 형님도 요즘 얌전해요. 형님 덕분이죠!'][dayIdx()%3]]]);return}
 if(wanted()>=3&&!asleep){const ch=[];if(S.pz.kim0&&!S.pz.bagBack&&!has('bag'))ch.push(['🛌 김씨 침낭 좀 줘',()=>{addItem('bag',1,true);say(n,[[...G,'형님이 달라면 드려야죠. 가져가요!']])}]);if(has('wallet'))ch.push(['👛 장물 지갑 넘기기',()=>{const c=cnt('wallet');takeItem('wallet',c);S.money+=700*c;S.pz.wt=Math.min(5,(S.pz.wt||0));saveS();say(n,[[...G,`크크, 깔끔하네. ${700*c}원. 뒤탈은 없어.`]])}]);ch.push(['수고해라',null]);say(n,[[...G,'오! 형님 오셨어요? 뉴스 봤어요, 경찰을 눕혔다며? 크크, 이제 우리 식구야. 밤에 벤치에서 자도 아무도 못 건드려요.',ch]]);return}
 if(asleep){if(!S.pz.bagBack&&!has('bag')&&S.pz.kim0)say(n,[['💤','불량배들','드르렁… (곯아떨어졌어요. 옆에 낡은 침낭이 보여요)',[['🛌 침낭 몰래 가져오기',()=>{pl.act={k:'pick',t:0,dur:.8,touch:.45,fired:0,fn:()=>{addItem('bag',1,true);B.tip('🛌 살금살금… 침낭을 되찾았어요!',2000)}}}],['그냥 가기',null]]]]);else say(n,[['💤','불량배들','드르렁…']]);return}
 const ch=[];if(S.pz.kim0&&!S.pz.bagBack&&!has('bag')){ch.push(['🛌 김씨 침낭 돌려줘요',()=>{if((S.sk.talk||0)>=80){addItem('bag',1,true);say(n,[[...G,'…쳇, 김씨 아저씨 거였어? 가져가, 가져가.']])}else say(n,[[...G,'돌려 달라고? 500원 내면 생각해 보지. 크크.',[['💰 500원 주기',()=>{if(S.money<500){B.tip('💰 돈이 모자라요',1400);return}S.money-=500;addItem('bag',1,true);saveS()}],['…싫어요',()=>B.tip('😠 “그럼 꺼져.” — 새벽 2시쯤엔 저 녀석들도 곯아떨어진대요…',2600)]]]])}])}
 if(['L','R'].some(s=>hands()[s]&&ITEMS[hands()[s]]&&ITEMS[hands()[s]].wp)&&!bst().ko[n.id])ch.push(['🥊 한판 붙자!',()=>{bst().fight=1;sfx('busted');B.tip('😠 “크크, 겁도 없네!” — 결투 시작! L/R로 휘둘러요',2400)}]);
 ch.push(['그냥 가기',null]);say(n,[[...G,'뭘 봐? 신입이냐?',ch]])}

/* --- 🚇 v356: 역 출구 계단 위로 보이는 지상 (입체 재현) --- */
let UPV=null;
function skyCol(){const m=S?S.t%1440:600,sy=Math.sin((m/60-6)/12*Math.PI),day=Math.max(0,Math.min(1,(sy+.08)/.35)),du=Math.max(0,1-Math.abs(sy)/.3)*(sy>-.2?1:0),c=new THREE.Color(0x0e1628).lerp(new THREE.Color(0x9fd0f0),day);return c.lerp(new THREE.Color(0xf0b890),du*.55)}
function buildUpView(){if(UPV)return;const G=new THREE.Group(),oc=CUR;CUR=G;root.add(G);UPV={G,cars:[],ppl:[]};const y0=12.4,
 Z=u=>-56-u,F=(x0,ya,u0,x1,yb,u1,m)=>bx(Math.min(x0,x1),y0+ya,Math.min(Z(u0),Z(u1)),Math.max(x0,x1),y0+yb,Math.max(Z(u0),Z(u1)),m,{solid:false,dyn:1}),
 asph=lam({color:0x3a3d44}),conc=lam({color:0xc9ccd0}),Y=lam({color:0xf2c230}),W=lam({color:0xf2f2f2}),hedge=lam({color:0x2f8a3a}),leaf=lam({color:0x3fa84a}),grass=lam({color:0x5aae4a}),bark=lam({color:0x6a4a2a}),stl=lam({color:0x8a96a4});
 UPV.win=new THREE.MeshBasicMaterial({color:0x9fb8c8});UPV.lamp=new THREE.MeshBasicMaterial({color:0xfff6d8});
 F(-4,-.02,-1,4,.1,90,conc);F(-16,-.1,-1,-4,0,90,asph);F(-20,-.02,-1,-16,.1,90,conc);F(-60,-.05,-1,-20,.04,90,grass);F(4,-.02,-1,40,.1,90,conc);
 F(-4.06,.1,-1,-3.94,.16,90,W);for(let u=0;u<90;u+=4)F(-7.58,0,u,-7.42,.02,u+2,Y);for(let x=-15;x<-4.5;x+=1.05)F(x,0,16.5,x+.5,.025,22.5,W);
 for(let u=1;u<90;u+=6.5){const s=(u*7|0)%4,h=6+((u*13|0)%5)*2,cl=[0xb84a3a,0x3a6a9a,0x6a8a4a,0x9a7a5a][s];F(4,0,u,10,h,u+6,lam({color:cl}));F(4.02,.3,u+.6,4.06,2.6,u+5.4,UPV.win);F(3.4,2.7,u+.3,4,3.1,u+5.7,lam({color:[0xc8323a,0x2d6fb7,0x2fa84f,0xf2a23a][(s+1)%4]}));
  if(u<60){const sg=sign(['카페','약국','분식','편의점','꽃집','빵집','PC방','안경'][(u|0)%8],null,3.96,y0+3.6,Z(u+3),-Math.PI/2,3.4,.7,['#1d3e8a','#c8323a','#2a6a3a','#5a3a20'][s],'#ffffff');sg.userData.dyn=1;G.add(sg)}}
 for(let u=0;u<90;u+=10){const h=24+((u*17|0)%5)*8;F(14,0,u,24,h,u+9,lam({color:0xa8b0bc}));F(-70,0,u,-60,h+10,u+9,lam({color:0x9aa4b0}))}F(-60,0,92,40,46,104,lam({color:0x8a96a4}));
 F(-21,0,-1,-20.4,1.1,13,hedge);F(-21,0,25,-20.4,1.1,90,hedge);for(const[x,u]of[[-25,6],[-31,14],[-24,28],[-29,40],[-33,24],[-26,52]]){F(x-.3,0,u-.3,x+.3,2.4,u+.3,bark);F(x-1.6,2.4,u-1.6,x+1.6,4.6,u+1.6,leaf);F(x-1,4.6,u-1,x+1,5.6,u+1,leaf)}
 for(let u=4;u<90;u+=14)for(const x of[-3.6,-18.4]){F(x-.08,0,u-.08,x+.08,6,u+.08,stl);F(x-.3,5.75,u-.3,x+.3,5.95,u+.3,UPV.lamp)}
 const T=['sedan','taxi','bus','suv','sedan','van'],C=[0xd8d8de,0xf2a23a,0x2fa84f,0x2a2a32,0xc8323a,0xffffff];for(let i=0;i<6;i++){const v=mkVehicle(T[i],C[i],1),away=i%2===0;v.g.position.set(away?-9.2:-5.8,y0,Z(8+i*14));v.g.rotation.y=away?Math.PI:0;G.add(v.g);UPV.cars.push({g:v.g,u:8+i*14,dir:away?1:-1,sp:6+i%3})}
 for(let i=0;i<5;i++){const g=mkPerson(randLook());const x=-2.6+(i%3)*2.4;g.position.set(x,y0+.1,Z(6+i*9));G.add(g);UPV.ppl.push({g,u:6+i*9,dir:i%2?1:-1,ph:i})}
 CUR=oc}
function upViewTick(dt){const near=S&&S.cleared&&pl.z<-40&&pl.y>5;if(near&&!UPV)buildUpView();if(UPV)UPV.G.visible=!!near;if(EXV)EXV.visible=!near;if(upViewTick.sky)upViewTick.sky.visible=!near;
 const e=near?Math.max(0,Math.min(1,(-44-pl.z)/9)):0;scene.fog.near=26+16*e;scene.fog.far=70+100*e;if(!near)return;
 const sc=skyCol();scene.fog.color.lerp(sc,e);scene.background.copy(scene.fog.color);const m=S.t%1440,day=m>=6*60&&m<19*60;UPV.win.color.setHex(day?0x9fb8c8:0xffd890);UPV.lamp.color.setHex(day?0xd8dde2:0xfff2c0);
 for(const c of UPV.cars){c.u+=c.dir*c.sp*dt;if(c.u>95)c.u=-2;if(c.u<-2)c.u=95;c.g.position.z=-56-c.u}
 for(const p of UPV.ppl){p.u+=p.dir*1.3*dt;if(p.u>80)p.dir=-1;if(p.u<3)p.dir=1;p.g.position.z=-56-p.u;p.g.rotation.y=p.dir>0?Math.PI:0;p.ph+=dt*7;const ud=p.g.userData;if(ud.legL){ud.legL.rotation.x=Math.sin(p.ph)*.5;ud.legR.rotation.x=-Math.sin(p.ph)*.5}}}
/* --- 🏗️ 공사판 — 일용직 · 현장 사람들 · 숨은 이야기 --- */
let csPile=[],csDrop=[],cjHeld=null;
function csWork(){const h=hourNow();return h>=7&&h<18&&!isRain()}
function csLunch(){const m=S.t%1440;return m>=720&&m<780}
function talkCF(n){const G=['🦺','강 반장'],J=S.pz.cj,d=dayIdx(),h=hourNow(),ch=[];
 if(J&&J.day===d&&J.done>=6&&!J.paid){J.paid=1;S.money+=5000;S.sk.work=(S.sk.work||0)+20;drawBar();saveS();getPop('💵','일당 5,000원','공사판 하루 일 끝!');say(n,[[...G,'수고했어! 처음 치곤 허리 안 나갔네? 자, 일당 5천 원.'],[...G,'내일도 아침 7시부터 오후 4시 사이에 와. 일은 매일 있어.']]);return}
 if(J&&J.day===d&&!J.paid){say(n,[[...G,J.carry?'그거 하역장(골조 1층 노란 표지판)에 내려놔!':`시멘트 ${6-J.done}포 남았어. 팔레트에서 메고 하역장까지!`]]);return}
 if(J&&J.day===d&&J.paid){say(n,[[...G,['오늘 일은 끝났어. 푹 쉬어. 내일 또 보자고.','허리 괜찮아? 파스 하나 붙이고 자.','소장님이 너 성실하다더라. 흐흐.'][d%3]]]);return}
 if(h<7||h>=16){say(n,[[...G,h<7?'아직 일 시작 전이야. 7시에 와.':'오늘 인력은 다 찼어. 내일 아침 일찍 와.']]);return}
 if(naked()){say(n,[[...G,'허허, 그 차림으론 현장 못 들어와! 옷부터 입고 와.']]);return}
 if(wanted()>=2){say(n,[[...G,'…너 경찰이 찾는 놈 아니야? 우리 현장 시끄러워지는 건 싫다. 가!']]);return}
 ch.push(['🧱 일당 일 할게요 (시멘트 6포 · 5,000원)',()=>{S.pz.cj={day:d,left:6,carry:0,done:0};saveS();say(n,[[...G,'좋아! 저기 팔레트(시멘트) 보이지? 한 포씩 메고 골조 1층 「자재 하역장」까지 날라.'],[...G,'포대 멘 채로는 못 뛰어. 허리 조심하고! 6포 다 나르면 일당 준다.']])}]);ch.push(['다음에요',null]);
 say(n,[[...G,'어이, 일 찾아? 오늘 자재 나를 손이 부족한데. 하루 일당 5천 원이다.',ch]])}
function cjHold(){if(cjHeld||!av||!av.userData.rig)return;cjHeld=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(.78,.3,.46),LMAT({color:0xd8d0c0}));cjHeld.add(m);const lb=new THREE.Mesh(new THREE.BoxGeometry(.5,.02,.3),LMAT({color:0x2d6fb7}));lb.position.y=.16;cjHeld.add(lb);for(const x of[-.4,.4]){const c=new THREE.Mesh(new THREE.BoxGeometry(.06,.22,.4),LMAT({color:0xc8c0b0}));c.position.x=x;cjHeld.add(c)}cjHeld.position.set(0,.02,.5);av.userData.rig.chest.add(cjHeld)}
function cjPick(){const J=S.pz.cj;if(!J||J.carry||J.left<=0)return;if(DRV)return;pickupAnim(X(30.5),-43.2,()=>{if(J.carry||J.left<=0)return;J.left--;J.carry=1;csPileVis();cjHold();let st=[];if(S.hand){for(const sd of['L','R'])if(S.hand[sd]){st.push(ITEMS[S.hand[sd]]?ITEMS[S.hand[sd]].n:S.hand[sd]);S.hand[sd]=null}}if(st.length)B.tip(`🎒 양손이 필요해서 ${st.join('·')}을(를) 가방에 넣었어요`,1800);pl.run=false;runLbl();B.tone('triangle',180,140,.18,.05);B.tip('🧱 영차! 시멘트 한 포 (25kg) — 골조 1층 노란 「자재 하역장」까지 · 뛸 수 없어요',2600);saveS()})}
function cjDrop(){const J=S.pz.cj;if(!J||!J.carry)return;pl.act={k:'pick',t:0,dur:.7,touch:.4,fired:0,fn:()=>{J.carry=0;J.done++;if(cjHeld){cjHeld.parent&&cjHeld.parent.remove(cjHeld);cjHeld=null}csPileVis();S.fd=Math.max(0,S.fd-3);S.sl=Math.max(0,S.sl-4);S.mp=Math.max(0,(S.mp||100)-8);drawOrbs();B.tone('triangle',150,110,.15,.05);
 B.tip(J.done>=6?'✅ 6포 다 날랐어요! 강 반장에게 가서 일당 받아요':`🧱 쿵! ${J.done}/6포 — 허리가 뻐근해요`,2200);saveS()}}}
function csPileVis(){const J=S.pz.cj,d=dayIdx(),act=J&&J.day===d,left=act?J.left:8,done=act?J.done:0;csPile.forEach((m,i)=>m.visible=i<(act?left:8));csDrop.forEach((m,i)=>m.visible=i<done)}
function talkW(n){const G=['👷',n.name.replace(/^\S+\s/,'')],L=n.id==='w1'?['어이구 허리야… 이 포대 하나가 25킬로라고.','점심엔 반장님이 짜장면 쏜대! 흐흐.','소장님 앞에선 담배 피우지 마. 큰일 나.']:['여기 다 지으면 스카이 오피스래. 우리 같은 사람은 평생 못 들어가 보겠지만.','망치질 소리가 좋아. 뭔가 만들어지는 소리잖아.','저 크레인 기사 아저씨는 화장실을 어떻게 가는지 몰라. 하루 종일 저 위야.'];say(n,[[...G,csLunch()?'지금 점심시간이야~ 밥 먹고 하자.':L[dayIdx()%3]]])}
function talkCS(n){const G=['⛑️','최 소장'];say(n,[[...G,S.pz.digDone?'…그 공구함 얘기는 들었네. 묻으라고 한 건 나였지. 괜히 일이 커질까 봐… 미안하게 됐네.':['안전모 없인 들어오면 안 돼… 뭐, 반장한테 일 받으러 왔나? 그럼 됐고.','공기(工期)가 빠듯해. 비 오면 하루가 그냥 날아가.','이 자리가 예전엔 뭐였는지 아나? …몰라도 되네.'][dayIdx()%3]]])}
function talkDS(n){const G=['👷','막내 동수'],q=S.pz;
 if(S.clue[6]&&!q.dsTold){q.dsTold=1;saveS();say(n,[[...G,'형, 형! 그 파란 방수포 뒤지던 거 봤어요. …형 뭐 찾는 사람이죠?'],[...G,'비밀인데요… 기초 공사 때 땅 파다가 녹슨 공구함이 나왔어요. 뚜껑에 「김정기」라고 쓰여 있었고요.'],[...G,'근데 소장님이 괜히 시끄러워진다고 그냥 도로 묻으래요. 골조 1층 안쪽, 철근 더미 옆이요.'],[...G,'그 뒤로 밤마다 거기서 똑, 똑… 소리가 나요. 저 무서워서 야근 안 해요. 형이 밤에 한번 가 볼래요? 우리 퇴근한 뒤에요!']]);return}
 if(q.dsTold&&!q.digDone){say(n,[[...G,'밤에… 우리 다 퇴근하면 골조 1층 안쪽 흙더미요. 똑똑 소리 나는 데! 진짜 무서워요…']]);return}
 if(q.digDone){say(n,[[...G,'콘크리 녀석, 사무소 지붕이 지 집인 줄 알아요. 반장님도 몰래 소시지 줘요. 흐흐.'],[...G,'…공구함 주인 아저씨, 꼭 찾았으면 좋겠어요.']]);return}
 say(n,[[...G,['형도 일하러 왔어요? 반장님 무서워 보여도 착해요.','저 원래 가수 지망생이었어요. 지금은… 시멘트 가수.','점심시간에 짜장면 오면 제가 먼저 줄 서요!'][dayIdx()%3]]])}
function digSpot(){const q=S.pz;if(csWork()){B.tip('👷 인부들이 보고 있어요 — 밤에 다시 와요',1600);return}if(pl.act&&pl.act.k==='reach')pl.act=null;if(pl.act)return;pickupAnim(X(30.2),-56.4,()=>{q.dig=(q.dig||0)+1;sfx('crunch');SHK=.05;
 if(q.dig===1)B.tip('⛏️ 흙을 파헤쳐요… 똑, 똑. 뭔가 안에서 소리가 나요! (1/3)',2200);
 else if(q.dig===2){B.tone('sine',900,1300,.12,.05);B.tip('⛏️ 더 파요… 똑똑똑! 소리가 점점 커져요… (2/3)',2200)}
 else{q.digDone=1;PZ.userData.digM.visible=false;PZ.userData.cat.visible=true;B.tone('sine',1100,1600,.15,.06);B.tone('sine',1400,900,.2,.05,.2);addItem('jphoto',1,true);S.money+=3000;drawBar();saveS();
  say(null,[['🐈','???','야옹!!'],['🙂','나','으악! …고, 고양이?! 공구함 틈에 끼어서 볼트를 굴리고 놀았던 거구나. 똑똑 소리의 정체가 너였어?'],['🙂','나','(녹슨 공구함 안엔 낡은 사진 한 장과 꼬깃한 지폐 3,000원… 사진 뒷면엔 「꼬질 형님께 — 정기」)'],['🐈','콘크리','야옹~ (현장사무소 지붕 위로 폴짝 뛰어올라 자리를 잡았다)']]);setTimeout(()=>getPop('🖼️','김정기의 낡은 사진','꼬질 할배에게 전해 주자 · +3,000원'),600)}},null)}
function csTick(dt){const h=hourNow(),work=csWork(),lunch=csLunch(),dm=PZ.userData.digM;if(dm)dm.visible=!!(S.pz.dsTold&&!S.pz.digDone&&!work);if(PZ.userData.cat)PZ.userData.cat.visible=!!S.pz.digDone;
 const cr=PZ.userData.crane;if(cr&&work&&!lunch){const t=performance.now()/1000;cr.g.rotation.y=Math.sin(t*.06)*1.1;cr.tr.position.x=-10-Math.sin(t*.11)*7}
 if(!csTick.v||csTick.v!==dayIdx()){csTick.v=dayIdx();csPileVis()}
 if(dm&&dm.visible&&Math.hypot(pl.x-X(30.2),pl.z+56.4)<7){csTick.k=(csTick.k||0)+dt;if(csTick.k>2.2){csTick.k=0;B.tone('square',1200,1200,.04,.03);B.tone('square',1200,1200,.04,.03,.18)}}
 if(S.pz.cj&&S.pz.cj.carry&&S.pz.cj.day!==dayIdx()){S.pz.cj.carry=0;if(cjHeld){cjHeld.parent&&cjHeld.parent.remove(cjHeld);cjHeld=null}}
 if(S.pz.cj&&S.pz.cj.carry&&!cjHeld&&av&&av.userData.rig)cjHold();
 if(S.star>0){csTick.st=(csTick.st||0)+dt;if(csTick.st>45){csTick.st=0;S.star--;B.tip(S.star?`⭐ 역 수배가 조금 가라앉았어요 (${S.star})`:'✅ 역에서 받은 수배가 풀렸어요',2000);saveS()}}}
/* --- 🚨 v368: 지상 추격이 지하철역 안까지 이어짐 --- */
let SWS=[];
function stStarTick(dt){const g=NP.gd;if(S.star>0&&!(g&&g.mode==='chase')&&!SWS.length){stStarTick.c=(stStarTick.c||0)+dt;if(stStarTick.c>70){stStarTick.c=0;S.star--;B.tip(S.star?`⭐ 역 수배가 조금 가라앉았어요 (${S.star})`:'✅ 역 수배가 풀렸어요 — 이제 편히 잘 수 있어요',2200);saveS()}}else stStarTick.c=0}
function pursueSet(){if(!S.pz)return;const sw=SW.length,po=(DF&&DF.kind==='police')||poChase||POL;if(!sw&&!po)return;S.pz.pursue={n:sw?Math.max(2,Math.min(4,sw)):1,swat:!!sw,t:2.6,lost:0};SW.splice(0).forEach(s=>PZ.remove(s.g));if(DF&&DF.kind==='police')dfEnd(0);poChase=null;if(POL)polEnd()}
function pursueTick(dt){const P=S.pz&&S.pz.pursue;if(!P||S.zone==='plaza')return;
 if(!SWS.length){P.t-=dt;if(P.t>0)return;for(let i=0;i<P.n;i++){const g=mkPerson(P.swat?{skin:0xd8a27a,hair:0x111111,top:0x1a1f2a,topStyle:'guard',bot:0x1a1f2a,cap:0x111111,shoe:0x111111}:polLook());if(P.swat)g.add(partMesh([[.12,1.1,.7,0x2a3a5a,-.45,1.1,.3],[.13,.25,.4,0xe8e8e8,-.46,1.35,.3]]));const tg=nameTag(P.swat?'🛡️ 경찰특공대':'👮 경찰','#9fd0ff');tg.position.y=2.15;g.add(tg);root.add(g);SWS.push({g,x:-1.2+i*.9,y:12.4,z:-54.6,ph:Math.random()*6})}
  sfx('siren');busted(null,P.swat?'🚨 특공대가 역 안까지!':'🚨 경찰이 따라 들어왔어요!','지하로 도망쳐도 소용없어요 — 따돌리거나 붙잡히거나!');return}
 let near=99;for(const p of SWS){let tx=pl.x,tz=pl.z;const lvP=pl.y<3?0:pl.y<9?1:2,lvG=p.y<3?0:p.y<9?1:2;
  if(lvP!==lvG){if(lvG===1&&lvP===0){tx=0;tz=p.z>-17.4?-4:-17.6}else if(lvG===0&&lvP===1){tx=0;tz=p.z<-4.4?-18:-4.6}else if(lvG===1&&lvP===2){tx=0;tz=p.z<-40?-44:-40.6}else if(lvG===2){tx=0;tz=p.z>-40?-36:-40.4}}
  const dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);if(d>.05){const sp=P.swat?6.3:6.0;p.x+=dx/d*sp*dt;p.z+=dz/d*sp*dt;p.ry=Math.atan2(dx,dz)}const gy=groundAt(p.x,p.z,p.y);if(gy>-50)p.y=gy;p.ph+=dt*11;
  const u=p.g.userData;if(u.legL){const sw=Math.sin(p.ph)*.8;u.legL.rotation.x=sw;u.legR.rotation.x=-sw;u.armL.rotation.x=-sw*.7;u.armR.rotation.x=-1.2}p.g.position.set(p.x,p.y,p.z);p.g.rotation.y=p.ry||0;
  const pd=Math.hypot(pl.x-p.x,pl.z-p.z);near=Math.min(near,pd);if(pd<1.05&&Math.abs(pl.y-p.y)<1.3&&!fading){pursueCatch();return}}
 if(near>22){P.lost+=dt;if(P.lost>12){pursueEnd();S.pz.wt=Math.max(0,(S.pz.wt||0)-1);B.tip('😮‍💨 지하 통로에서 따돌렸다! 추격대가 철수해요 (수배 −1)',3000);saveS()}}else P.lost=0}
function pursueEnd(){SWS.splice(0).forEach(p=>root.remove(p.g));if(S.pz)S.pz.pursue=null}
function pursueCatch(){const sw=S.pz.pursue&&S.pz.pursue.swat;pursueEnd();if(sw||wanted()>=5){transit(()=>{enterPlaza(true);jailSwat()});return}transit(()=>{enterPlaza(true);jail(true)})}
function pursueBack(){const P=S.pz&&S.pz.pursue;if(!P)return;const sw=P.swat;pursueEnd();setTimeout(()=>{if(S.zone!=='plaza')return;if(sw)spawnSwat();else policeDuel(null,{x:pl.x+3,z:pl.z+3})},2200)}
/* --- 🧺 피크닉 · 🐕 산책 --- */
function picOn(){const h=hourNow();return h>=10&&h<17&&!isRain()}
function talkPic(n){const mom=n.id==='pc1';say(n,mom?[['🧺','피크닉 엄마',['날씨 좋죠? 김밥 싸 왔는데… 하나 드실래요?','애가 분수대만 보면 뛰어들려고 해서 큰일이에요, 호호.','요즘 밤엔 공원이 무섭다던데… 낮엔 이렇게 평화로워요.'][dayIdx()%3],S.pz.picDay===dayIdx()?null:[['🙏 감사히 먹을게요',()=>{S.pz.picDay=dayIdx();if(addItem('onigiri',1,true)){B.tip('🍙 피크닉 김밥을 얻었어요!',1600);saveS()}}],['괜찮아요',null]]].filter(Boolean)]:[['🧒','피크닉 아이',['아저씨 옷이 왜 그래요? 런닝셔츠 입고 다녀요?','저기 전광판 아저씨 무서워요… 맨날 숫자만 세요.','강아지다! 콩이 또 왔다!'][dayIdx()%3]]])}
function talkDog(n){const G=['🐕','산책하는 아저씨'];say(n,[[...G,['우리 콩이가 사람을 좋아해요. 쓰다듬어 줄래요?','아침저녁으로 공원 한 바퀴. 이 녀석 덕에 저도 건강해졌죠.','밤에 공원 쪽은 피해서 다녀요. 수상한 사람들이 많아서…'][dayIdx()%3],[['🐶 콩이 쓰다듬기',()=>{if(S.pz.dogDay===dayIdx()){B.tip('🐕 콩이가 꼬리를 살랑살랑~',1400);return}S.pz.dogDay=dayIdx();S.hp=Math.min(100,(S.hp||100)+10);S.mp=Math.min(100,(S.mp||100)+20);drawOrbs();B.tone('sine',900,1300,.12,.04);B.tip('🐶 멍멍! 콩이가 손을 핥았어요 — 마음이 따뜻해져요 (HP +10 · 기력 +20)',2400);saveS()}],['안녕히 가세요',null]]]])}
function dogTick(dt){const D=PZ&&PZ.userData.dog,n=NP.dw;if(!D||!n)return;const on=n.here!==false&&n.g.visible;D.g.visible=on;D.ls.visible=on;if(!on)return;
 const fx=Math.sin(n.ry),fz=Math.cos(n.ry),tx=n.x+fx*1.3+Math.cos(n.ry)*.5,tz=n.z+fz*1.3-Math.sin(n.ry)*.5;if(!D.x){D.x=tx;D.z=tz}const dx=tx-D.x,dz=tz-D.z,d=Math.hypot(dx,dz);if(d>.05){const sp=Math.min(d*3,4);D.x+=dx/d*sp*dt;D.z+=dz/d*sp*dt;D.ry=Math.atan2(dx,dz)}
 D.ph+=dt*(n.walk?14:2);D.lg.forEach((l,i)=>l.rotation.x=n.walk?Math.sin(D.ph+(i%2?Math.PI:0)+(i>1?Math.PI:0))*.6:0);D.g.position.set(D.x,gyAt(D.x,D.z)+(n.walk?Math.abs(Math.sin(D.ph))*.04:0),D.z);D.g.rotation.y=D.ry||0;
 const p=D.ls.geometry.attributes.position;p.setXYZ(0,n.x+Math.cos(n.ry)*.38,n.y+.85,n.z-Math.sin(n.ry)*.38);p.setXYZ(1,D.x+Math.sin(D.ry||0)*.45,D.g.position.y+.62,D.z+Math.cos(D.ry||0)*.45);p.needsUpdate=true}
/* --- 🤝 불량배 이후 이야기 — 굴복 · 정의/의리 · 대장 「쇠사슬」 --- */
const ND=()=>Math.floor(((S.t||0)-6*60)/1440);
function BS(){return S.pz.bs||(S.pz.bs={})}
function bulliesGone(){const s=S.pz&&S.pz.bs;return!!(s&&s.gone!=null&&ND()<s.gone)}
function whistleOn(){const s=S.pz&&S.pz.bs;return!!s&&(s.ch==='free'||s.boss==='win')&&!bulliesGone()}
function bullyKO(n){const G=['😣',n.name.replace(/^\S+\s/,'')],b=bst(),s=BS(),ch=[];b.ask=b.ask||{};
 if(S.pz.kim0&&!S.pz.bagBack&&!has('bag'))ch.push(['🛌 김씨 침낭 내놔',()=>{addItem('bag',1,true);say(n,[[...G,'여, 여기요… 김씨 아저씨 거 맞아요. 그냥 주워 둔 거라니까…']])}]);
 if((S.pz.robbed||0)>0)ch.push([`💰 뜯어 간 돈 돌려줘 (${S.pz.robbed.toLocaleString()}원)`,()=>{const v=S.pz.robbed;S.pz.robbed=0;S.money+=v;drawBar();floatTxt(pl.x,1.9,pl.z,'+'+v.toLocaleString()+'원','#ffd23a');say(n,[[...G,`으윽… 여기 ${v.toLocaleString()}원. 반은 벌써 썼는데… 내 돈으로 채웠어, 됐지?`]]);saveS()}]);
 if(!b.ask.info)ch.push(['🔍 요즘 이 동네 수상한 거 없어?',()=>{b.ask.info=1;say(n,[[...G,'수, 수상한 거? 밤마다 하얀 마스크에 검은 코트… 눈에서 파란 불빛 나는 놈들이 돌아다녀. 우리도 피해 다녀.'],[...G,'그놈들 찍은 사람 뒤를 한참 밟다가, 인적 끊기는 순간 덮쳐. 사람 많은 데로 다니고… 뒤돌아서 빤히 쳐다보면 들킨 줄 알고 바로 덤비더라.'],[...G,'붙잡히면 미친 듯이 버둥거려. 손 뻗을 때 쳐내도 되고. 아, 가게나 파출소 안까진 안 쫓아오더라.']]);saveS()}]);
 if(!s.ch){ch.push(['🚓 경찰에 넘긴다',()=>bullyPolice(n)]);ch.push(['🤝 이번만 봐준다',()=>bullyFree(n)])}
 ch.push(['…꺼져',null]);
 say(n,[[...G,s.ch==='free'?'혀, 형님… 또 붙어야 돼요? 우리 휘파람 불어 주기로 했잖아요…':s.boss==='win'?'혀, 형님! 왜 때려요… 우리 식구잖아요…':'끄응… 알았어, 알았다고… 형씨 세네. 원하는 게 뭐야?',ch]])}
function bullyPolice(n){const s=BS(),b=bst();b.fight=0;fadeDo('📞 112… 윤 순경이 달려왔어요. 삐용삐용—','',()=>{s.ch='police';s.day=ND();s.gone=ND()+3;s.boss='due';s.bossN=ND()+1;S.money+=1000;S.sk.good=(S.sk.good||0)+20;if(wanted()>0)addWanted(-1,'');drawBar();saveS();
  setTimeout(()=>{getPop('🏅','시민 협조','포상금 1,000원 · 평판 ↑'+(wanted()?'':''));say(NP.yn,[['👮','윤 순경','협조 감사합니다! 이 녀석들, 공원 상습 갈취범이에요. 포상금 1,000원 나왔어요.'],['👮','윤 순경','…그런데 조심하세요. 이 녀석들 뒤에 「쇠사슬」이라는 놈이 있어요. 앙심 품고 찾아올지도 몰라요. 며칠은 밤 공원 피하세요.']])},500)},1000)}
function bullyFree(n){const s=BS(),b=bst();b.fight=0;s.ch='free';s.day=ND();s.boss='due';s.bossN=ND()+1;saveS();
 say(n,[['😣',n.name.replace(/^\S+\s/,''),'…진짜? 짭새한테 안 넘기고? …빚진 걸로 할게.'],['😣',n.name.replace(/^\S+\s/,''),'밤에 그 하얀 마스크 놈들 근처에 오면 휘파람 불어 줄게. 🎵 들리면 튀어.'],['😣',n.name.replace(/^\S+\s/,''),'근데… 「쇠사슬」 형님이 우리 눕힌 거 알면 가만 안 있을 거야. 내일 밤엔 조심해.']])}
const GR=[];
function bossLook(){return{skin:0xc89a72,hair:0x111111,hs:'short',top:0x1a1a1a,topStyle:'coat',bot:0x2a2a3a,shoe:0x111111}}
function bossStart(){const s=BS();if(DF)return;const g=mkPerson(bossLook());g.scale.setScalar(1.14);const tg=nameTag('⛓️ 쇠사슬','#ff8a5a');tg.position.y=2.2;g.add(tg);const ww=iconTag('❗');ww.position.y=2.55;ww.visible=false;g.add(ww);
 const ch=partMesh([[.07,.07,.12,0x9aa3ad,0,0,0],[.07,.12,.07,0x8a96a4,0,-.12,0],[.07,.07,.12,0x9aa3ad,0,-.24,0],[.07,.12,.07,0x8a96a4,0,-.36,0],[.07,.07,.12,0x9aa3ad,0,-.48,0],[.07,.12,.07,0x8a96a4,0,-.6,0]]);ch.userData.dyn=1;const ar=g.userData.armR;if(ar){ch.position.y=-.55;ar.add(ch)}else{ch.position.set(.4,.9,0);g.add(ch)}
 PZ.add(g);const a=pl.ry+Math.PI*.8,x=pl.x+Math.sin(a)*9,z=pl.z+Math.cos(a)*9;
 DF={g,c:null,x,z,ry:0,hp:15,max:15,atk:3.5,wind:0,ph:0,warn:ww,nm:'쇠사슬',kind:'boss',sp:3.3,dmg:[13,17],ic:'⛓️',cd:1.7,wt:.85,reach:2.7,ct:4,chain:ch};s.boss='on';sfx('busted');SHK=.2;
 if(s.ch!=='police')for(let i=0;i<2;i++){const n=NP['b'+i];if(n&&!bulliesGone()){n.x=x+(i?2.5:-2.5);n.z=z-1.5;n.here=true}}
 say(null,[['⛓️','쇠사슬',s.ch==='police'?'네가 우리 애들을 짭새한테 넘긴 놈이냐? …철컹. 오늘 네 뼈 개수를 세어 주지.':'우리 애들을 눕혀 놓고 풀어 줬다고? 건방진 자비네. …이 공원의 밤은 내 거다. 증명해 봐.'],['🙂','나','(넓게 휘두르는 쇠사슬… ❗ 뜨면 X로 막고, 몸을 낮추면 옆으로 피해야 해!)']])}
function bossTick(d,dt){const dx=pl.x-d.x,dz=pl.z-d.z,dd=Math.hypot(dx,dz),u=d.g.userData;
 if(d.chain)d.chain.rotation.z=d.wind>0?Math.sin(performance.now()/60)*1.2:Math.sin(performance.now()/400)*.25;
 if(d.flinch>0||(d.wind>0))return fighterTick(d,dt);
 if(d.rush>0){d.rush-=dt;const nx=d.x+d.rdx*11*dt,nz=d.z+d.rdz*11*dt;if(inSolid(nx,1,nz)){d.rush=0}else{d.x=nx;d.z=nz}d.ph+=dt*16;if(u.legL){const sw=Math.sin(d.ph)*.9;u.legL.rotation.x=sw;u.legR.rotation.x=-sw;u.armL.rotation.x=u.armR.rotation.x=-.4}d.g.rotation.x=.35;
  if(dd<1.3&&!d.rhit&&!(pl.kneel>0)){d.rhit=1;const gd=pl.guard;hurt(15+(Math.random()*4|0),'⛓️ 쇠사슬의 돌진 박치기!','boss');if(!gd){pl.x+=d.rdx*1.6;pl.z+=d.rdz*1.6;pl.stun=Math.max(pl.stun||0,.6)}SHK=.25}
  if(d.rush<=0){d.g.rotation.x=0;d.flinch=.8;if(!d.rhit)B.tip('💨 피했다! 숨 고르는 지금이 기회!',1200)}d.g.position.set(d.x,gyAt(d.x,d.z),d.z);d.g.rotation.y=d.ry;return dd}
 if(d.rwind>0){d.rwind-=dt;d.warn.visible=true;d.g.rotation.x=.45;d.ry=Math.atan2(dx,dz);d.g.position.set(d.x,gyAt(d.x,d.z),d.z);d.g.rotation.y=d.ry;if(d.rwind<=0){d.warn.visible=false;const L=dd||1;d.rdx=dx/L;d.rdz=dz/L;d.rush=.6;d.rhit=0;B.tone('sawtooth',120,60,.4,.08)}return dd}
 d.ct-=dt;if(d.ct<=0&&dd>3.6&&dd<13){d.ct=4.5+Math.random()*2;d.rwind=.75;B.tip('💢 쇠사슬이 몸을 낮춰요 — 돌진! 옆으로 비켜요',1300);return dd}
 return fighterTick(d,dt)}
function spawnGrunts(){say(null,[['⛓️','쇠사슬','큭… 얘들아!! 나와!']]);for(let i=0;i<2;i++){const g=mkPerson({skin:0xe0b090,hair:[0x8a2a2a,0x111111][i],top:[0x3a3a3a,0x5a2a2a][i],topStyle:'tee',bot:0x2a2a3a,shoe:0x111111});const tg=nameTag('😠 쇠사슬 패거리','#ff9a9a');tg.position.y=2.15;g.add(tg);const ww=iconTag('❗');ww.position.y=2.5;ww.visible=false;g.add(ww);PZ.add(g);
 const a=Math.random()*6.28;GR.push({g,x:pl.x+Math.cos(a)*12,z:pl.z+Math.sin(a)*12,ry:0,hp:4,atk:1.5+i,wind:0,ph:0,warn:ww,nm:'패거리',kind:'grunt',sp:3.6,dmg:[7,10],cd:1.8})}}
function reactHit(o,dmg){if(!o||!o.g)return;o.hr=Math.min(1.2,.7+(dmg||1)*.12);o.hs=-(o.hs||1);o.hf=1}
function reactTick(dt){const L=[];if(DF&&!DF.ko&&DF.kind!=='hzboss'&&DF.kind!=='b3'&&DF.kind!=='boss')L.push(DF);for(const g of GR)L.push(g);for(const o of L){const r=o.g&&o.g.userData.rig;if(!r||!(o.hr>0)){if(o.hf&&r){o.hf=0;const c=o.g.userData.cur;r.chest.rotation.x=c?c.crx:0;r.chest.rotation.y=c?c.cry:0;r.head.rotation.x=c?c.hx:0;r.head.rotation.y=c?c.hy:0}continue}
 o.hr=Math.max(0,o.hr-dt*2.6);const e=o.hr,h=e>.85?(1.2-e)/.35:e/.85,q=h*h*(3-2*h),c=o.g.userData.cur;r.chest.rotation.x=(c?c.crx:0)-.42*q;r.chest.rotation.y=(c?c.cry:0)+o.hs*.32*q;r.head.rotation.x=(c?c.hx:0)-.65*q;r.head.rotation.y=(c?c.hy:0)+o.hs*.35*q}}
function gruntHit(g,dmg){if(g.ko)return;if(g.calm||B3D.calm)b3dWake('hit');reactHit(g,dmg);if(g.shield&&!(g.stk>0||g.wind>0)){const dx=pl.x-g.x,dz=pl.z-g.z,L_=Math.hypot(dx,dz)||1;if((Math.sin(g.ry)*dx+Math.cos(g.ry)*dz)/L_>.35&&dmg<3){g.gb=(g.gb||0)+1;if(g.gb>=3){g.gb=0;g.flinch=1.2;floatTxt(g.x,g.g.position.y+2.1,g.z,'🛡️💥 가드 브레이크!','#ffd23a',1);B.tone('square',300,120,.2,.06);SHK=.15}else{dmg*=.2;floatTxt(g.x,g.g.position.y+2.1,g.z,'🛡️ 막음!','#9fd8ff');B.tone('square',900,700,.05,.04);g.flinch=0}}}
 g.hp-=dmg;g.atk=Math.max(g.atk,.9);enemyBar(g);if(g.hp<=0){g.ko=1;if(g.warn)g.warn.visible=false;GR.splice(GR.indexOf(g),1);if(g.dr){dustBurst(g.x,g.g.position.y,g.z,.6);flashFx(g.x,g.g.position.y,g.z,1.6,0x9fd8ff);B.tone('sawtooth',800,100,.35,.05);PZ.remove(g.g)}else koDrop(g.g,{life:2.4});if(B3D.on)b3dKO(g);else if(HT.raid)htKO(g);else B.tip(`💫 ${g.nm||'패거리'} 하나 쓰러짐!`,1200)}else if(!HT.raid&&!B3D.on)B.tip(`🥊 ${g.nm||'패거리'} — ${'❤'.repeat(Math.max(0,Math.ceil(g.hp)))}`,700)}
function gruntsClear(){GR.splice(0).forEach(g=>{kodStop(g.g);PZ.remove(g.g)})}
function bossHit(d,dmg){const s=BS();d.hp-=dmg;d.atk=Math.max(d.atk,.7);if(d.rwind>0&&dmg>=2){d.rwind=0;d.warn.visible=false;d.flinch=.6;floatTxt(d.x,2.2,d.z,'끊었다!','#ffd23a')}
 if(s.ch==='police'&&!d.called&&d.hp<=9){d.called=1;spawnGrunts()}
 if(d.hp<=0){bossWin();return}B.tip(`⛓️ 쇠사슬 — ${'❤'.repeat(Math.max(0,d.hp))}${'🖤'.repeat(d.max-Math.max(0,d.hp))}`,900)}
function bossWin(){const s=BS();dfEnd(1);gruntsClear();s.boss='win';s.gone=null;s.ban=null;S.money+=500;S.sk.run=(S.sk.run||0)+30;addItem('chain',1,true);sfx('item');SHK=.3;saveS();
 setTimeout(()=>{getPop('⛓️','쇠사슬 획득!','대장의 무기 · 주무기(R) · 공격 3');say(null,[['⛓️','쇠사슬','크윽… 이 공원에서 나한테 무릎 꿇린 놈은 네가 처음이다.'],['⛓️','쇠사슬','…가져가라, 그 쇠사슬. 오늘부터 이 공원의 밤은 네 거다.'],['😠','불량배들','혀, 형님!! 앞으로 형님으로 모실게요! 벤치에서 주무셔도 아무도 못 건드려요!'],['🙂','나','(밤 공원이 조용해졌다. 텐트촌 사람들도 알게 되겠지…)']])},900)}
function bossLose(){const s=BS();const d=DF;dfEnd(0);gruntsClear();let m=[];if(S.money>0){const l=Math.min(S.money,Math.max(300,Math.ceil(S.money*.5)));S.money-=l;m.push(`${l.toLocaleString()}원`)}
 const R=hands().R;if(R&&ITEMS[R]&&ITEMS[R].wp){takeItem(R,1);if(!has(R)){hands().R=null;setZL()}m.push(ITEMS[R].ic+ITEMS[R].n)}
 s.boss='due';s.bossN=ND()+2;s.ban=ND()+2;S.pz.robbed=(S.pz.robbed||0);saveS();busted(null,'😵 쇠사슬에게 졌다…',(m.length?m.join(' · ')+'을(를) 빼앗기고 ':'')+'공원에서 쫓겨났어요. 이틀 밤은 벤치 근처에 얼씬도 못 해요');
 fadeDo('😵 …공원 밖 길바닥에서 정신을 차렸어요','',()=>{passTime(60);pl.x=X(-28);pl.z=36;pl.y=0;saveS()},900)}
function bsTick(dt){const s=S.pz&&S.pz.bs;for(const g of GR)if(g.dr)b3dDrone(g,dt);else if(g.calm)b3dCalm(g,dt);else fighterTick(g,dt);if(!s||s.boss!=='due'||DF||fading||DRV||S.zone!=='plaza')return;if(dlg&&!dlg.hidden)return;
 const h=hourNow(),x=pl.x-OX,z=pl.z;if(ND()>=s.bossN&&(h>=20||h<4)&&Math.abs(x)<24&&Math.abs(z)<24&&!(s.ban!=null&&ND()<s.ban))bossStart()}
/* --- 급식소 --- */
function mealUse(){const m=S.t%1440;if(m<690||m>=780){B.tip('🍲 무료 급식은 11:30~13:00에만 해요',1800);return}if(S.pz.mealDay===dayIdx()){B.tip('🍲 오늘은 이미 받았어요 — 내일 또 와요',1600);return}S.pz.mealDay=dayIdx();
 if(!addItem('gukbap',1,true)){S.pz.mealDay=null;B.tip('🎒 가방이 꽉 찼어요 — 자리를 비우고 다시 받아요',1800);return}sfx('item');B.tip('🍲 따끈한 국밥 한 그릇을 받았어요! 가방(🍽️ 음식)에 넣었어요 — 배고플 때 꺼내 먹어요',2600);setBase('food','무료 급식소 이용법을 알았어요');saveS()}

/* --- 편의점 · 수아 --- */
// 🕘 v399: 진열 알바 하루 3교대 — 오전 06~12 · 오후 12~20 · 야간 20~02
const RG_SHIFT={m:['☀️ 오전','06~12시'],a:['🌤️ 오후','12~20시'],n:['🌙 야간','20~02시']};
function rgShift(){const h=hourNow();return h>=6&&h<12?'m':h>=12&&h<20?'a':(h>=20||h<2)?'n':null}
function rgShiftDay(){return dayIdx()-(hourNow()<6?1:0)}
let RG_CUR=null;function rgShiftDone(){const q=S.pz,d=RG_CUR?RG_CUR[1]:rgShiftDay(),k=RG_CUR?RG_CUR[0]:(rgShift()||'n');if(!q.workS||q.workS.d!==d)q.workS={d};q.workS[k]=1}
function talkSua(n){const G=['🏪','점장 수아'],h=hourNow(),d=rgShiftDay(),q=S.pz,ch=[],k=rgShift(),W=q.workS&&q.workS.d===d?q.workS:{},left=['m','a','n'].filter(x=>!W[x]).map(x=>RG_SHIFT[x][0]).join(' · ')||'없음';
 if(!k)ch.push(['🎵 진열 알바 할게요',()=>say(n,[[...G,'새벽엔 물건이 안 들어와요~ 오전 6시부터 오전 타임이에요. (오전 06~12 · 오후 12~20 · 야간 20~02)']])]);
 else if(W[k])ch.push([`🎵 진열 알바 할게요 (${RG_SHIFT[k][0]} 완료)`,()=>say(n,[[...G,`${RG_SHIFT[k][0]} 타임은 이미 끝냈어요! 다음 타임에 와 줘요~ (오늘 남은 타임: ${left})`]])]);
 else ch.push([`${RG_SHIFT[k][0]} 진열 알바 할게요 (${RG_SHIFT[k][1]} · 리듬게임${k==='n'?' · 폐기 도시락':''})`,()=>{RG_CUR=[k,d];shopGame(k==='n')}]);
 ch.push(['🛒 물건 사기',()=>shopBuy()]);ch.push(['안녕히 계세요',null]);
 say(n,[[...G,q.sua0?(h>=21||h<2?'…밤샘 근무는 지옥이야. 손 좀 빌려줄래요?':'어서 오세요~ (하품)'):'어서 오세… 어, 그 차림은 뭐예요? …알바생이 갑자기 그만둬서 죽겠는데, 혹시 일할래요?',ch]]);q.sua0=1;saveS()}
function shopBuy(){if(wanted()>=2){say(NP.sa,[['🏪','점장 수아','…미안해요. 수배 중인 사람한테는 못 팔아요. 사장님한테 혼나요.']]);return}const up=dayIdx()>=10?1.2:1,P=k=>Math.round({water:900,onigiri:1100,bread:1300,hotpack:1500}[k]*up/10)*10;say(NP.sa,[['🏪','점장 수아',up>1?'요즘 사재기 때문에 가격이 좀 올랐어요… 미안해요.':'뭐 드릴까요?',[...['water','onigiri','bread',...(S.q.st3?['hotpack']:[])].map(k=>[`${ITEMS[k].ic} ${ITEMS[k].n} ${P(k).toLocaleString()}원`,()=>{if(S.money<P(k)){B.tip('💰 돈이 모자라요',1400);return}if(addItem(k,1,true)){S.money-=P(k);drawBar();saveS()}}]),...(has('umb')?[]:[['☂️ 우산 1,500원',()=>{if(S.money<1500){B.tip('💰 돈이 모자라요',1400);return}S.money-=1500;addItem('umb',1,true);getPop('☂️','우산','가방 🔧도구에서 손에 들어요');saveS()}]]),['그만두기',null]]]])}
/* --- 누리미디어 사옥 --- */
function bizOpen(){const h=hourNow();return h>=7&&h<22}
function talkLG(n){const G=['🛡️','로비 경비원'];if(suited()){say(n,[[...G,['수고하십니다! 엘리베이터는 왼쪽 안쪽입니다.','오늘도 야근이세요? 힘내십시오!','(꾸벅) 좋은 아침입니다~'][dayIdx()%3]]]);return}if(has('vbadge')){say(n,[[...G,'방문증 확인했습니다. 엘리베이터는 왼쪽 안쪽이에요. 사무실에선 조용히 부탁드려요.']]);return}
 say(n,[[...G,(S.wear&&S.wear.top==='hood'?'어떻게 오셨어요?':'어… 어떻게 오셨어요? (위아래로 훑어본다)')+' 안내데스크에서 방문증부터 받아 오세요. 없으면 위층 못 올라가요.']])}
function talkRC(n){const G=['💁','안내데스크 지은'],d=dayIdx();
 say(n,[[...G,'안녕하세요, 누리미디어입니다. 어떤 일로 오셨어요?',[
  ['🪪 2층 홍보팀 견학 왔어요 (방문증)',()=>{if(has('vbadge')){say(n,[[...G,'이미 방문증 갖고 계세요~ 엘리베이터 타시면 돼요.']]);return}if(S.pz.badgeDay===d){say(n,[[...G,'오늘 방문증은 이미 발급됐어요. 반납하셨으면… 내일 다시 오세요.']]);return}
    S.pz.badgeDay=d;addItem('vbadge',1,true);sfx('pick');say(n,[[...G,'여기 방문증이요. 목에 걸고 다니세요! 나가실 때 반납은 안 하셔도 돼요, 하루짜리라.']]);saveS()}],
  ['📺 광장 전광판은 누가 운영해요?',()=>say(n,[[...G,'저희 송출팀이 해요! 근데 요즘 자정에 이상한 화면이 잠깐씩 뜬다고 민원이 와서… 2층 송출팀 오 주임님이 골치 아파하세요.']])],
  ['🚻 그냥 구경이요',()=>say(n,[[...G,'네~ 로비는 자유롭게 보셔도 돼요. 소파 쓰셔도 되고요.']])]]]])}
function elevUse(up){if(up&&!suited()&&!has('vbadge')){say(NP.lg,[['🛡️','로비 경비원','잠깐만요! 외부인은 위층 출입 금지입니다.']]);B.tone('square',300,220,.12,.04);return}
 B.tone('sine',1320,1320,.12,.04);B.tone('sine',990,990,.18,.04,.18);fadeDo(up?'🛗 띵— 2층입니다':'🛗 띵— 1층입니다','',()=>{pl.x=X(-12.2);pl.y=up?4.45:.06;pl.z=-39.5;pl.vy=0;pl.ry=Math.PI/2;B.P.yaw=Math.PI/2},500)}
// 🛡️ 로비 경비 — 직장인 차림(정장·구두·서류가방)이 아니면 쫓아냄
const LB={t:0,in:0,esc:0};
function inLobby(){return S.zone==='plaza'&&pl.y<2.5&&pl.x>X(-13.7)&&pl.x<X(13.7)&&pl.z<-34.35&&pl.z>-43.7}
function lobbyTick(dt){const g=NP.lg;if(!g)return;const H=[X(9.5),-37.8];
 if(!inLobby()||fading){if(LB.in){LB.in=0;LB.t=0}if(!LB.esc&&Math.hypot(g.x-H[0],g.z-H[1])>.3){const dx=H[0]-g.x,dz=H[1]-g.z,d=Math.hypot(dx,dz);g.x+=dx/d*2*dt;g.z+=dz/d*2*dt;g.ry=Math.atan2(dx,dz);g.walk=1}else if(!LB.esc)g.ry=0;return}
 if(!LB.in){LB.in=1;LB.t=0;if(suited()||has('vbadge')){B.tip(suited()?'🛡️ 경비원: “(꾸벅) 수고하십니다!” — 직장인 위장 성공!':'🛡️ 경비원: “방문증 확인했습니다.”',2000);LB.ok=1}else{LB.ok=0;B.tone('square',600,600,.12,.05);B.tip(`🛡️ 로비 경비원: “잠깐만요! ${naked()?'그 차림으로 어딜…! ':''}외부인은 출입 금지입니다!”`,2400)}}
 if(LB.ok)return;LB.t+=dt;const dx=pl.x-g.x,dz=pl.z-g.z,d=Math.hypot(dx,dz);if(d>1.1){const sp=pl.run?4.6:3.2;g.x+=dx/d*sp*dt;g.z+=dz/d*sp*dt;g.ry=Math.atan2(dx,dz);g.walk=1}
 else if(!LB.esc){LB.esc=1;const d_=dayIdx();S.pz.kick=S.pz.kickD===d_?(S.pz.kick||0)+1:1;S.pz.kickD=d_;const again=S.pz.kick>=3;
  fadeDo(again?'🛡️ “또 당신이야?! 경찰 부릅니다!”':'🛡️ 경비원에게 팔을 붙잡혀 밖으로 끌려 나왔어요…','',()=>{pl.x=X(0);pl.z=-30.6;pl.y=0;pl.ry=Math.PI;g.x=H[0];g.z=H[1];LB.esc=0;LB.in=0;
   if(again){addWanted(1,'누리미디어 무단 침입');B.tip('🚨 무단 침입 신고! 수배 +1',2400)}else B.tip(`🛡️ “외부인은 안 됩니다. 정 들어오고 싶으면… 여기 직원들처럼 하고 오시든가요.” (${S.pz.kick}/2)`,3200);saveS()},600)}}
function coolerDrink(){if(pl.act)return;pl.act={k:'drink',t:0,dur:1.6,touch:.4,fired:0,fn:()=>{sfx('gulp')},done:()=>{if(S.wt>=99){B.tip('💧 배가 출렁출렁… 더는 못 마시겠어요',1600);return}S.wt=Math.min(100,S.wt+(25)*1.1);B.tip('🚰 시원한 정수기 물! 수분 +28',1800);drawHud()}}}
function mixCoffee(){const d=dayIdx();if(S.pz.mixDay===d){B.tip('☕ 오늘은 이미 한 잔 얻어 마셨어요… 눈치 보여요',1800);return}S.pz.mixDay=d;S.sl=Math.max(0,S.sl-15);S.wt=Math.min(100,S.wt+(5)*1.1);sfx('gulp');B.tip('☕ 달달한 커피믹스… 피로 -15 · 수분 +6',2000);saveS()}
function officeTick(dt){if(S.zone!=='plaza')return;for(let i=1;i<=7;i++){const n=NP['ow'+i];if(!n||n.here===false||n.talking)continue;n.ph=(n.ph||0)+dt;
  if(n.sit){const k=Math.sin(n.ph*9),k2=Math.sin(n.ph*9+1.7),rest=Math.sin(n.ph*.4)>.75;n.poseP=Object.assign({},SIT,rest?{sL:-.3,sR:-1.5,eL:-.6,eR:-2.1,hx:-.1,crx:-.05}:{sL:-1.05+k*.04,sR:-1.05+k2*.04,eL:-.8,eR:-.8,wL:.2+k*.15,wR:.2+k2*.15,hx:.12,crx:.14,sLz:-.08,sRz:-.08})}
  else if(n.route){const[tx,tz]=n.route[n.ri],dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);if(d<.3){n.ri=(n.ri+1)%n.route.length;n.wait=2+Math.random()*3}if(n.wait>0){n.wait-=dt;n.walk=0}else{n.x+=dx/d*1.2*dt;n.z+=dz/d*1.2*dt;n.ry=lerpAng(n.ry,Math.atan2(dx,dz),Math.min(1,dt*5));n.walk=1}}}}
function talkOW(n){const L={ow1:['기획서 마감이 내일인데… 아직 표지만 만들었어요.','점심 뭐 먹지… 김밥천국? 또?'],ow2:['폰트 하나 고르는 데 세 시간째예요. 다 똑같아 보여요…','전광판 광고 시안 보실래요? 아, 보안이라 안 되겠다.'],ow3:['자정 송출 로그를 백 번은 돌려 봤어요. 우리 쪽 신호가 아니에요.','오 주임님이 요즘 잠을 못 주무세요.'],ow4:['신입이에요? 넥타이 잘 맸네. 요즘 친구들 센스 있어.','영업은 발로 뛰는 거야. 신발 밑창 보면 알지.'],ow5:['한 대리님 기분 좋을 때 결재 올려야 돼요. 오늘은 아니에요.','서 기자님이요? 맨날 야근이에요. 뭘 그렇게 파는지…'],ow6:['커피믹스 채워 놨어요~ 한 사람 하루 한 잔이에요!','복사기 또 종이 걸렸어요…'],ow7:['편집 들어가야 하는데 서 기자 원고가 또 데스크에서 막혔대요.','위에서 「지하차도」 단어 들어간 기사는 다 빼래요. 광고주 때문에…']}[n.id]||['…'];say(n,[[n.name.split(' ')[0],n.name.replace(/^\S+\s/,''),L[(dayIdx()+(n.tk=(n.tk||0)+1))%L.length]]])}
function talkSJ(n){const G=['📰','서지안 기자'],q=S.q,N=clueN();
 if(!q.sj0){q.sj0=1;saveS();say(n,[[...G,'(모니터에서 눈을 떼지 않고) …처음 뵙는 분이네요. 어느 팀이세요?'],[...ME,'사실… 기자님께 드릴 얘기가 있어서 몰래 들어왔어요.'],[...G,'몰래? (돌아보며 정장을 훑어본다) …옷은 그럴듯하네요. 좋아요, 5분만. 무슨 얘기죠?'],[...ME,'광장 전광판의 자정 신호, 지하차도, 그리고 닥터 제로요.'],[...G,'…! (목소리를 낮추며) 그 단어, 이 층에선 함부로 꺼내지 마요. 위에서 「지하차도」 들어간 기사는 전부 막고 있거든요.']]);setTimeout(()=>talkSJ(n),200);return}
 if(!q.sjInfo){if(N<3){say(n,[[...G,`단서가 ${N}개뿐이에요? 소문만으론 기사 못 써요. 지하차도나 「Z」에 관한 확실한 걸 3개 이상 가져와요.`],[...G,'힌트 하나 줄게요. 고물상 박사장, 분수대 바닥, 비둘기 할머니. 그리고 자정의 전광판. 난 그 근처에서 멈췄어요.']]);return}
  q.sjInfo=1;saveS();say(n,[[...G,`단서 ${N}개… 진짜네요. 좋아요, 나도 패를 깔게요. (화이트보드 커튼을 걷는다)`],
   [...G,'하나. 지하차도 보수 공사 하청업체 「제로냉동설비」. 서류상 주소가… 공원 동쪽 너머 「할렘가」 안이에요. 경찰도 함부로 못 들어가는 곳.'],
   [...G,'둘. 그 공사장 인부 「박현우」 씨가 사라지기 전날 밤, 나한테 제보 전화를 했어요. 「여기서 만드는 건 지하도가 아니」라는 말까지 하고… 끊겼죠.'],
   [...G,'셋. 할렘의 「4대악인」 중 누군가가 그 업체 돈을 받고 뭔가를 지키고 있어요. 공원 불량배들 뒤에도 그 패거리가 있고요.'],
   [...G,'이건 내 명함이에요. 뭐든 찾으면 연락해요. 그리고… 조심해요. 진실 가까이 간 사람들이 하나둘 사라지고 있으니까.']]);
  setTimeout(()=>{addItem('sjcard',1,true);if(!S.clue[4])gotClue(4,'📰 서지안 기자: 「연구원 집단 실종」 기사, 그거 내가 쓴 거예요. 이틀 만에 내려갔지만.')},600);return}
 if((has('ledger')||has('tlog'))&&!q.sjScoop){q.sjScoop=1;S.money+=3000;saveS();say(n,[[...G,`(장부${has('tlog')?'와 운행일지':''}를 넘겨보며) …이거, 진짜예요? 「제로냉동설비 — 매달 300만 원」… 할렘 통행료를 제로 쪽에서 내고 있었어!`],[...G,'이 정도면 데스크도 못 막아요. 오늘 밤 단독으로 터뜨릴게요. 제보비예요, 받아요. (3,000원)'],[...G,'그리고… 기사 나가면 저쪽도 움직일 거예요. 지하차도 공사장, 거기가 마지막 퍼즐이에요. 조심해요.']]);setTimeout(()=>getPop('📰','단독 보도!','제보비 3,000원 · 「제로냉동설비, 할렘에 검은돈」'),500);return}
 const R_=[S.q.memoGot||S.q.gpMemo?'김정기 씨 수첩 얘기 들었어요. 「제어기는 셋」… 박현우 씨 제보랑 딱 맞아떨어져요.':'파출소 윤 순경… 그분은 믿어도 돼요. 김정기 씨 실종 사건을 끝까지 붙잡고 있던 유일한 경찰이에요.',
  '할렘가는 지금 들어가면 안 돼요. 공원 불량배 뒤에 있는 「쇠사슬」, 그 위에 4대악인… 거긴 법이 없는 곳이에요.','데스크는 내 기사를 계속 막아요. 결정적인 증거가 있어야 해요. 사진, 장부, 영상… 뭐든.'];
 say(n,[[...G,R_[(n.tk=(n.tk||0)+1)%R_.length]]])}
function talkOF(n){const G=['💻','홍보팀 한 대리'];say(n,[[...G,['아, 견학 오신 분? 편하게 둘러보세요. 정수기 물은 마셔도 돼요.','저 전광판 광고 하나에 한 달 월급이 왔다 갔다 해요…','요즘 시청에서 "D-100"인가 하는 카운트다운을 띄우라고 해서요. 무슨 의미인지 아무도 몰라요.'][dayIdx()%3]]])}
function talkOF2(n){const G=['📞','송출팀 오 주임'];say(n,[[...G,S.clue[1]?'자정 화면 봤어요? 그거 우리 서버에서 나간 게 아니에요. 외부에서… 아주 오래된 방식으로 신호를 끼워 넣었어요.':'자정 00시~00시 12분 사이에 전광판에 이상한 화면이 떠요. 우리 송출 기록엔 없는데… 한번 직접 보면 무슨 말인지 알 거예요.']])}
/* --- 🎵 진열 비트 — 편의점 알바 리듬게임 (v367 · 바구니 · 이퀄라이저 게이지 · 연속 곡 · 32화음) --- */
let RG=null;
const RG_CAT=[{n:'음료',e:'🥤',c:'#2d8cff',it:['🥤','🧃','🍶','🧋','🥛','☕']},{n:'과자',e:'🍪',c:'#ff8a1f',it:['🍪','🍫','🥨','🍩','🍭','🍬']}];
// 저작권이 끝난 동요 · 민요 · 클래식 · 축하곡 선율만 (가사 없이 연주)  [음높이, 박]
const RG_MEL={sp:[76,0.5,80,0.5,80,0.5,80,0.5,78,0.25,76,0.25,83,1.5,83,0.25,81,0.25,80,0.5,80,0.5,80,0.5,78,0.25,76,0.25,83,1.5,83,0.25,81,0.25,80,0.5,81,0.5,83,0.5,81,0.5,80,1,75,1,71,1,0,0.5,76,0.5,80,0.5,80,0.5,80,0.5,78,0.25,76,0.25,83,1.5,83,0.25,81,0.25,80,0.5,80,0.5,80,0.5,78,0.25,76,0.25,83,1.5,83,0.25,81,0.25,80,0.5,81,0.5,83,0.5,81,0.5,80,1,75,1,71,1,0,0.5,88,0.5,87,0.5,88,0.5,87,0.5,88,0.5,87,0.5,88,1,0,1],cn:[74,1,78,1,81,1,79,1,78,1,74,1,78,1,76,1,74,1,71,1,74,1,69,1,67,1,71,1,69,1,67,1,74,0.5,78,0.5,81,0.5,78,0.5,73,0.5,76,0.5,81,0.5,76,0.5,71,0.5,74,0.5,78,0.5,74,0.5,69,0.5,73,0.5,78,0.5,73,0.5,71,0.5,74,0.5,79,0.5,74,0.5,69,0.5,74,0.5,78,0.5,74,0.5,71,0.5,74,0.5,79,0.5,74,0.5,73,0.5,76,0.5,81,0.5,76,0.5,78,1,76,1,74,1,73,1,71,1,69,1,71,1,73,1,74,1,73,1,71,1,69,1,67,1,66,1,67,1,64,1,71,1,67,1,71,1,74,1,78,1,74,1,69,1,74,1,71,1,74,1,79,1,76,1,73,1,69,1,73,1,76,1],tw:[60,1,60,1,67,1,67,1,69,1,69,1,67,2,65,1,65,1,64,1,64,1,62,1,62,1,60,2,67,1,67,1,65,1,65,1,64,1,64,1,62,2,67,1,67,1,65,1,65,1,64,1,64,1,62,2,60,1,60,1,67,1,67,1,69,1,69,1,67,2,65,1,65,1,64,1,64,1,62,1,62,1,60,2],
 nb:[67,1,64,1,64,2,65,1,62,1,62,2,60,1,62,1,64,1,65,1,67,1,67,1,67,2,67,1,64,1,64,1,64,1,65,1,62,1,62,1,62,1,60,1,64,1,67,1,67,1,64,1,64,1,64,2],
 od:[64,1,64,1,65,1,67,1,67,1,65,1,64,1,62,1,60,1,60,1,62,1,64,1,64,1.5,62,.5,62,2,64,1,64,1,65,1,67,1,67,1,65,1,64,1,62,1,60,1,60,1,62,1,64,1,62,1.5,60,.5,60,2],
 ma:[64,1,62,1,60,1,62,1,64,1,64,1,64,2,62,1,62,1,62,2,64,1,67,1,67,2,64,1,62,1,60,1,62,1,64,1,64,1,64,1,64,1,62,1,62,1,64,1,62,1,60,4],
 hb:[67,.75,67,.25,69,1,67,1,72,1,71,2,67,.75,67,.25,69,1,67,1,74,1,72,2,67,.75,67,.25,79,1,76,1,72,1,71,1,69,2,77,.75,77,.25,76,1,72,1,74,1,72,3],
 lb:[67,1.5,69,.5,67,1,65,1,64,1,65,1,67,2,62,1,64,1,65,2,64,1,65,1,67,2,67,1.5,69,.5,67,1,65,1,64,1,65,1,67,2,62,2,67,2,64,1,60,3],
 jb:[64,1,64,1,64,2,64,1,64,1,64,2,64,1,67,1,60,1.5,62,.5,64,4,65,1,65,1,65,1.5,65,.5,65,1,64,1,64,1,64,.5,64,.5,64,1,62,1,62,1,64,1,62,2,67,2,64,1,64,1,64,2,64,1,64,1,64,2,64,1,67,1,60,1.5,62,.5,64,4,65,1,65,1,65,1,65,1,65,1,64,1,64,1,64,.5,64,.5,67,1,67,1,65,1,62,1,60,4],
 fj:[60,1,62,1,64,1,60,1,60,1,62,1,64,1,60,1,64,1,65,1,67,2,64,1,65,1,67,2,67,.5,69,.5,67,.5,65,.5,64,1,60,1,67,.5,69,.5,67,.5,65,.5,64,1,60,1,60,1,55,1,60,2,60,1,55,1,60,2],
 fe:[76,.5,75,.5,76,.5,75,.5,76,.5,71,.5,74,.5,72,.5,69,1.5,60,.5,64,.5,69,.5,71,1.5,64,.5,68,.5,71,.5,72,1.5,64,.5,76,.5,75,.5,76,.5,75,.5,76,.5,71,.5,74,.5,72,.5,69,1.5,60,.5,64,.5,69,.5,71,1.5,64,.5,72,.5,71,.5,69,2],
 om:[60,1,60,1,60,1,55,1,57,1,57,1,55,2,64,1,64,1,62,1,62,1,60,3,0,1,55,1,60,1,60,1,60,1,55,1,57,1,57,1,55,2,64,1,64,1,62,1,62,1,60,3,0,1],
 nm:[72,1,67,.5,0,.5,72,1,67,.5,0,.5,72,.5,67,.5,72,.5,76,.5,79,2,77,1,74,.5,0,.5,77,1,74,.5,0,.5,77,.5,74,.5,71,.5,74,.5,67,2,72,.5,0,.5,72,1.5,76,.5,74,.5,72,.5,72,.5,71,.5,71,1.5,74,.5,72,.5,71,.5,71,.5,69,.5,69,1.5,72,.5,71,.5,69,.5,67,.5,66,.5,67,2],
 bl:[64,.5,64,.5,67,2,64,.5,64,.5,67,2,64,.5,67,.5,72,1,71,1.5,69,.5,69,1,67,1,62,.5,64,.5,65,1,62,1,62,.5,64,.5,65,2,62,.5,65,.5,71,.5,69,.5,67,1,71,1,72,3],
 tm:[71,.5,69,.5,68,.5,69,.5,72,2,74,.5,72,.5,71,.5,72,.5,76,2,77,.5,76,.5,75,.5,76,.5,83,.5,81,.5,80,.5,81,.5,83,.5,81,.5,80,.5,81,.5,84,2,81,1,84,1,83,1,81,1,79,1,81,1,83,1,81,1,79,1,81,1,83,1,81,1,79,1,78,1,76,2],
 b5:[67,.5,67,.5,67,.5,63,2,0,.5,65,.5,65,.5,65,.5,62,3,0,.5,67,.5,67,.5,67,.5,63,.5,68,.5,68,.5,68,.5,67,.5,75,.5,75,.5,75,.5,72,2,0,1],
 m40:[75,.5,74,.5,74,1,75,.5,74,.5,74,1,75,.5,74,.5,74,.5,82,1.5,82,.5,81,.5,79,.5,79,.5,77,.5,75,.5,75,.5,74,.5,72,.5,72,1.5,74,.5,72,.5,72,1,74,.5,72,.5,72,1,74,.5,72,.5,72,.5,81,1.5,81,.5,79,.5,78,.5,78,.5,76,.5,74,.5,74,.5,72,.5,70,.5,70,1.5]};
const RG_SONG=[{t:'반짝반짝 작은 별',m:'tw',g:'🌟 동요'},{t:'캐논 변주곡 — 파헬벨',m:'cn',g:'🎻 클래식',k:[2,0]},{t:'사계 「봄」 — 비발디',m:'sp',g:'🎻 클래식',k:[4,0]},{t:'환희의 송가 — 베토벤',m:'od',g:'🎻 클래식'},{t:'나비야',m:'nb',g:'🦋 동요'},{t:'아이네 클라이네 나흐트무지크 — 모차르트',m:'nm',g:'🎻 클래식'},{t:'자장가 — 브람스',m:'bl',g:'🌙 클래식'},{t:'떴다 떴다 비행기',m:'ma',g:'✈️ 동요'},{t:'엘리제를 위하여 — 베토벤',m:'fe',g:'🎹 클래식',k:[9,1]},{t:'생일 축하 노래',m:'hb',g:'🎂 축하곡'},{t:'터키 행진곡 — 모차르트',m:'tm',g:'🎹 클래식',k:[9,1]},{t:'운명 교향곡 — 베토벤',m:'b5',g:'🎻 클래식',k:[0,1]},{t:'런던 다리',m:'lb',g:'🌉 민요'},{t:'교향곡 40번 — 모차르트',m:'m40',g:'🎻 클래식',k:[7,1]},{t:'징글벨',m:'jb',g:'🔔 캐럴'},{t:'종소리 돌림노래',m:'fj',g:'🛎️ 민요'},{t:'할아버지 농장',m:'om',g:'🐮 동요'}];
const RG_JW={perfect:['PERFECT!','퍼펙트!','#ffe14a'],great:['GREAT!','그레잇!','#7dffb0'],good:['GOOD','굿!','#8fd8ff'],oops:['OOPS!','웁스!','#ff7a5a'],miss:['MISS','미스!','#b0b0c0']};
const RG_CF=[['Impact,Arial Black,sans-serif',-6],['Arial Black,sans-serif',5],['Trebuchet MS,sans-serif',-3],['Georgia,serif',7],['Courier New,monospace',-8],['Verdana,sans-serif',3]],RG_CC=['#ffd23a','#ff6ad5','#6ae8ff','#9dff6a','#ffa53a','#c89dff'];
function rgBasket(i){const c=RG_CAT[i].c,d=i?'#b0520a':'#1250a8',l=i?'#ffc27a':'#8fc4ff',id='rgb'+i;let holes='';for(let r=0;r<3;r++)for(let k=0;k<7;k++){const y=70+r*24,w0=128-r*8,x0=100-w0/2+k*(w0/7)+3;holes+=`<rect x="${x0.toFixed(1)}" y="${y}" width="${(w0/7-6).toFixed(1)}" height="15" rx="4" fill="${d}" opacity=".75"/>`}
 return `<svg class="bk" viewBox="0 0 200 178"><defs><linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="${d}"/><stop offset=".28" stop-color="${c}"/><stop offset=".55" stop-color="${l}"/><stop offset=".8" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient><radialGradient id="${id}i" cy=".2"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="${d}"/></radialGradient></defs>
 <ellipse cx="100" cy="166" rx="74" ry="9" fill="#000" opacity=".45"/>
 <path d="M30 52 Q32 10 70 8 L74 18 Q44 22 44 52Z" fill="#d8dce4" stroke="#6a707a" stroke-width="2"/><path d="M170 52 Q168 10 130 8 L126 18 Q156 22 156 52Z" fill="#b8bcc6" stroke="#6a707a" stroke-width="2"/><rect x="68" y="4" width="64" height="12" rx="6" fill="#eef0f4" stroke="#6a707a" stroke-width="2"/>
 <ellipse cx="100" cy="52" rx="84" ry="18" fill="url(#${id}i)"/>
 <g class="bkin"></g>
 <path d="M16 52 L184 52 L166 150 Q164 158 156 158 L44 158 Q36 158 34 150 Z" fill="url(#${id}g)" stroke="${d}" stroke-width="3"/>
 ${holes}
 <path d="M14 52 Q100 78 186 52 L184 62 Q100 88 16 62Z" fill="${l}" stroke="${d}" stroke-width="2.5"/>
 <rect x="44" y="112" width="112" height="40" rx="10" fill="#fff" stroke="${d}" stroke-width="3"/><text x="100" y="143" text-anchor="middle" font-size="30" font-weight="900" fill="${d}" font-family="sans-serif">${RG_CAT[i].n}</text>
 <path d="M30 70 L40 140" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/></svg>`}
function rgBag(){return `<svg viewBox="0 0 64 64" width="58" height="58"><path d="M14 22h36l-3 34H17z" fill="#f2e6cc" stroke="#7a5a2a" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 22h36l-1.5 7h-33z" fill="#e0c890"/><path d="M24 22v-5a8 8 0 0 1 16 0v5" fill="none" stroke="#7a5a2a" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="26" r="2" fill="#7a5a2a"/><circle cx="40" cy="26" r="2" fill="#7a5a2a"/><path d="M26 40h12" stroke="#c8a040" stroke-width="3" stroke-linecap="round"/></svg>`}
function suaSVG(mood){const G=['..HHHHHHHH....','.HHHHHHHHHH.HH','HHHHHHHHHHHHHH','HHSSSSSSSSHH.H','HSSSSSSSSSSH.H','HSSAASSAASSH.H','HSSABSSABSSH..','HSCSSSSSSCSH..','.SSSSMMSSSS...','..SSSSSSSS....','.GGGWWWWGGG...','GGGGGGGGGGGG..'];
 const C={H:'#6a3a2a',S:'#f6d5b8',A:'#222',B:'#fff',C:'#ffa8a8',M:mood==='oops'?'#b04040':'#e86a7a',G:'#2fa84f',W:'#f4f4f4'};let r='';
 G.forEach((row,y)=>[...row].forEach((ch,x)=>{let c=C[ch];if(!c)return;if(mood==='happy'&&(ch==='A'||ch==='B')){if(y===5)return;c='#222'}if(mood==='oops'&&(ch==='A'||ch==='B'))c=(x+y)%2?'#222':'#f6d5b8';r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${c}"/>`}));
 return `<svg viewBox="0 0 14 12" width="70" height="60" shape-rendering="crispEdges">${r}</svg>`}
function rgVow(s){const c=s.charCodeAt(0)-0xAC00;if(c<0||c>11171)return 800;const v=((c/28)|0)%21;return[820,780,900,760,560,540,600,560,480,520,560,470,440,360,380,420,430,330,400,380,2300][v]||700}
let RG_KV=null;function rgVoicePick(){try{const vs=speechSynthesis.getVoices(),ko=vs.filter(v=>/^ko/i.test(v.lang));RG_KV=ko.find(v=>/yuna|유나|sora|sunhi|female|여/i.test(v.name))||ko[0]||null}catch(_){}}
try{if(window.speechSynthesis){rgVoicePick();speechSynthesis.onvoiceschanged=rgVoicePick}}catch(_){}
function shopGame(night,retry){if(RG)return;const ac=B.ac,out=B.out&&B.out(),wN=Math.min(6,S.pz.workN||0);
 const el=document.createElement('div');el.className='p4mini p4ui p4rg';
 el.innerHTML=`<div class="rgw"><div class="rgtop"><b class="rgtt"></b><span class="rgsub"></span><span class="rgsc">0점</span></div>
 <div class="rgeqw"><div class="rgeq">${'<i></i>'.repeat(24)}</div><div class="rg70"><span>70</span></div><b class="rgeqv">50</b></div>
 <div class="rglane"><div class="rgbeats"></div><div class="rgjudge"><i>${rgBag()}</i></div><div class="rgnotes"></div><div class="rgfx"></div></div>
 <div class="rgmid"><div class="rgchar"></div><div class="rgly"></div><div class="rgcombo"></div></div>
 <div class="rgbtns">${RG_CAT.map((c,i)=>`<button data-i="${i}" style="--c:${c.c}"><span class="bkw">${rgBasket(i)}</span><kbd>${['L','R'][i]}</kbd><span class="bfx"></span></button>`).join('')}</div>
 <div class="rgcount"></div></div>`;document.body.appendChild(el);
 const $q=s=>el.querySelector(s),BE=$q('.rgbeats'),JG=$q('.rgjudge'),lane=$q('.rglane'),NE=$q('.rgnotes'),fx=$q('.rgfx'),cb=$q('.rgcombo'),ly=$q('.rgly'),ch=$q('.rgchar'),cnt=$q('.rgcount'),scE=$q('.rgsc'),EQ=[...el.querySelectorAll('.rgeq i')],eqv=$q('.rgeqv');
 try{ac.resume()}catch(_){}
 const mf=m=>440*Math.pow(2,(m-69)/12);
 let SES={k:0,clear:0,pay:0,score:0,good:0,ok:0,miss:0,maxC:0,gauge:50},cur=null,over=0;const base=night?1000:1400;
 const judge=(txt,col)=>{const s=document.createElement('b');s.textContent=txt;s.style.color=col;fx.appendChild(s);setTimeout(()=>s.remove(),500)};
 const gaugeAdd=v=>{SES.gauge=Math.max(0,Math.min(100,SES.gauge+v));eqv.textContent=Math.round(SES.gauge);eqv.style.color=SES.gauge>=70?'#5aff8a':SES.gauge>=35?'#ffd23a':'#ff5a5a';if(SES.gauge<=0&&cur&&!cur.end)endSong(false,true)};
 // 🏪 수아의 판정 콜 — 영어 단어 + 콤보 (목소리)
 ch.innerHTML=suaSVG('n');let moodT=0;const mood=m=>{ch.innerHTML=suaSVG(m);clearTimeout(moodT);moodT=setTimeout(()=>ch.innerHTML=suaSVG('n'),420)};
 const say_=t=>{try{if(window.speechSynthesis&&RG_KV){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.voice=RG_KV;u.pitch=1.9;u.rate=1.6;u.volume=1;speechSynthesis.speak(u)}}catch(_){}};
 const call=(j,combo)=>{const J=RG_JW[j];ly.innerHTML=`<span class="rgj" style="color:${J[2]}">${J[0]}</span>`;try{ly.firstChild.animate([{transform:'scale(1.8) rotate(-6deg)',opacity:.4},{transform:'scale(1)',opacity:1}],{duration:200,easing:'cubic-bezier(.2,1.6,.4,1)'})}catch(_){}
  if(combo>=2){const f=RG_CF[combo%RG_CF.length],big=combo%10===0;cb.innerHTML=`<span style="font-family:${f[0]};color:${RG_CC[combo%RG_CC.length]};transform:rotate(${f[1]}deg);font-size:${big?40:26+Math.min(10,combo/3)}px">${combo}<small>${big?' COMBO!!':' COMBO'}</small></span>`;try{cb.firstChild.animate([{transform:`scale(1.7) rotate(${-f[1]}deg)`},{transform:`scale(1) rotate(${f[1]}deg)`}],{duration:180,easing:'cubic-bezier(.2,1.8,.4,1)'})}catch(_){}}else cb.innerHTML='';
  say_(combo>=5&&combo%5===0?`${J[1]} ${combo} 콤보!`:J[1]);mood(j==='miss'||j==='oops'?'oops':'happy')};
 const cc=[0,0],cheer=c=>{const w=RG_CHEER[c][cc[c]++%RG_CHEER[c].length];ly.innerHTML=`<span class="rgcheer" style="color:${RG_CAT[c].c}">${w}</span>`;try{ly.firstChild.animate([{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:180})}catch(_){}
  let said=0;try{if(window.speechSynthesis&&RG_KV){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w.replace(/!/g,''));u.lang='ko-KR';u.voice=RG_KV;u.pitch=2;u.rate=1.7;u.volume=1;speechSynthesis.speak(u);said=1}}catch(_){}
  if(!said&&cur)[...w.replace(/!/g,'')].forEach((s,i)=>{const t=ac.currentTime+i*.09,o=ac.createOscillator(),bp=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(1100,t);o.frequency.exponentialRampToValueAtTime(880,t+.06);o.frequency.exponentialRampToValueAtTime(1150,t+.16);bp.type='bandpass';bp.frequency.value=rgVow(s)*1.6;bp.Q.value=3;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(bp);bp.connect(g);g.connect(cur.mg);o.start(t);o.stop(t+.22)})};
 function playSong(k){const SG=RG_SONG[k%RG_SONG.length],bpm=Math.min(118,78+k*5+wN*2),spb=60/bpm,gap=Math.max(.5,1.3-k*.16-wN*.06),CNT=4,W0=lane.clientWidth||600,sp0=Math.max(240,W0*.5)*(1+k*.06+wN*.04),lead=CNT+1+Math.ceil((W0*.84+60)/sp0/spb);
  $q('.rgtt').textContent=`🎵 ${k+1}곡째 · ${SG.t}${retry?' · 🔁 재도전':''}`;$q('.rgsub').textContent=`${SG.g} · ♩=${bpm}`;NE.innerHTML='';
  const M0=RG_MEL[SG.m],mel=[];let L=0;do{for(let i=0;i<M0.length;i+=2){mel.push({p:M0[i],b:L,d:M0[i+1]});L+=M0[i+1]}}while(L<64);
  const tot=lead+Math.ceil(L)+1,notes=[];let last=-99,prevC=Math.random()*2|0,run=0;
  for(const n of mel){if(!n.p||n.b-last<gap)continue;last=n.b;let c=prevC;if(k===0&&wN===0?run>=2:Math.random()<(.42+k*.05))c=1-prevC;if(c!==prevC)run=0;run++;prevC=c;const cat=RG_CAT[c];notes.push({t:(lead+n.b)*spb,c,e:cat.it[Math.random()*cat.it.length|0],done:0,p:n.p})}
  BE.innerHTML='';const BL=[];for(let b=CNT;b<tot;b++){const d=document.createElement('i');if((b-lead)%4===0)d.className='bar';BE.appendChild(d);BL.push({t:b*spb,el:d})}
  notes.forEach(n=>{const d=document.createElement('div');d.className='rgn';d.style.setProperty('--c',RG_CAT[n.c].c);d.textContent=n.e;NE.appendChild(d);n.el=d});
  const T0=ac.currentTime+.4,P0=performance.now()+400,NOW=()=>(performance.now()-P0)/1000,mg=ac.createGain();mg.gain.value=.8;mg.connect(out||ac.destination);
  const pad=ac.createBiquadFilter();pad.type='lowpass';pad.frequency.value=1400;pad.Q.value=.7;pad.connect(mg);
  const srcs=[],osc=(type,f,t,d,v,att,det,dst)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(det)o.detune.value=det;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(att||.006));g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dst||mg);o.start(t);o.stop(t+d+.03);srcs.push(o)},
   kick=t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.18);g.gain.setValueAtTime(.85,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(mg);o.start(t);o.stop(t+.22);srcs.push(o)};
  const nb=(()=>{const b=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b})();
  const noise=(t,d,v,hp)=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f);f.connect(g);g.connect(mg);s.start(t);s.stop(t+d+.02);srcs.push(s)};
  const CM={C:[48,52,55,60],F:[53,57,60,65],G:[55,59,62,67],Am:[45,48,52,57],E:[52,56,59,64],Dm:[50,53,57,62]};
  const KR=SG.k?SG.k[0]:0,KM=SG.k?SG.k[1]:0,KB=48+(KR>6?KR-12:KR),tri=(a)=>a.map(x=>KB+x);const barCh=b=>{const n=mel.find(x=>x.p&&x.b>=b*4&&x.b<b*4+4)||mel.find(x=>x.p&&x.b<=b*4);const rel=n?((n.p-KR)%12+12)%12:0;if(KM)return rel===5||rel===8?tri([5,8,12,17]):rel===2||rel===11||rel===6?tri([7,11,14,19]):tri([0,3,7,12]);return rel===5||rel===9?tri([5,9,12,17]):rel===2||rel===11?tri([7,11,14,19]):rel===7&&b%4===3?tri([7,11,14,19]):tri([0,4,7,12])};
  // 🎶 32화음 편성: 리드4 · 화음선율1 · 패드8(사인4+톱니4) · 아르페지오2 · 종1 · 베이스2 · 스트링 스웰2 · 드럼5(킥·스네어·하이햇·오픈햇·셰이커)
  for(let bt=0;bt<tot;bt++){const t=T0+bt*spb;if(bt<lead){if(bt<CNT-1){osc('square',880,t,.12,.12);osc('sine',440,t,.15,.1)}else if(bt===CNT-1){osc('square',1320,t,.22,.13);osc('sine',660,t,.3,.1);noise(t,.3,.18,3000)}else{kick(t);noise(t,.03,.07,7500);noise(t+spb*.5,.03,.05,7500);if(bt%2)noise(t,.12,.22,1400)}continue}
   const sb=bt-lead,bar=(sb/4)|0,c4=barCh(bar);
   if(sb%2===0)kick(t);else{noise(t,.14,.3,1400);osc('triangle',190,t,.08,.15)}noise(t,.03,.07,7500);noise(t+spb*.5,.03,.05,7500);if(sb%4===3)noise(t+spb*.5,.18,.05,6000);noise(t+spb*.25,.02,.025,9000);noise(t+spb*.75,.02,.025,9000);
   if(sb%4===0){c4.forEach(m=>{osc('sine',mf(m),t,spb*4,.02,.15);osc('sawtooth',mf(m),t,spb*4,.012,.25,6,pad)});osc('triangle',mf(c4[3]+24),t,spb*1.6,.03);osc('sawtooth',mf(c4[1]+12),t,spb*4,.01,spb*1.5,-8,pad);osc('sawtooth',mf(c4[2]+12),t,spb*4,.01,spb*1.5,8,pad)}
   if(sb%2===0){osc('triangle',mf(c4[0]-12),t,spb*1.9,.2);osc('sine',mf(c4[0]-24),t,spb*1.9,.15)}
   for(const h of[0,.5]){osc('sine',mf(c4[((sb*2+h*2)|0)%4]+24),t+h*spb,spb*.45,.03);osc('sine',mf(c4[((sb*2+h*2+2)|0)%4]+36),t+(h+.25)*spb,spb*.3,.012)}}
  for(const n of mel){if(!n.p||n.b+lead>=tot)continue;const t=T0+(lead+n.b)*spb,d=Math.max(.12,n.d*spb*.92);osc('square',mf(n.p+12),t,d,.045);osc('square',mf(n.p+12),t,d,.022,.006,9);osc('triangle',mf(n.p+24),t,d*.8,.035);osc('sine',mf(n.p),t,d,.03);osc('triangle',mf(n.p+8),t,d,.018)}
  const endT=(lead+L+1.2)*spb;cur={notes,mg,srcs,T0,NOW,spb,lead,endT,end:0,k,combo:0,SG,raf:0,mf};
  const loop=()=>{if(!cur||cur.end)return;const now=NOW(),W=lane.clientWidth,jx=W*.16,sp=Math.max(240,W*.5)*(1+k*.06+wN*.04);
   {const bi=Math.floor(now/spb),fr=now/spb-bi;if(now<0)cnt.textContent='';else if(bi<CNT-1){const t_=String(CNT-1-bi);if(cnt.textContent!==t_){cnt.textContent=t_;cnt.className='rgcount pop'}cnt.style.transform=`translate(-50%,-50%) scale(${1.6-Math.min(1,fr*3)*.6})`;cnt.style.opacity=1-fr*.5}else if(bi===CNT-1){if(cnt.textContent!=='START!'){cnt.textContent='START!';cnt.className='rgcount go'}cnt.style.transform=`translate(-50%,-50%) scale(${1.3+fr*.3})`;cnt.style.opacity=1-fr*.8}else if(cnt.textContent==='START!'){cnt.textContent='';cnt.style.transform='';cnt.style.opacity=1}}
   {const fr=((now/spb)%1+1)%1,pu=Math.pow(1-fr,3);JG.style.transform=`translate(-50%,-50%) scale(${1+pu*.14})`;JG.style.boxShadow=`0 0 ${10+pu*26}px #ffd23a,inset 0 0 ${8+pu*14}px #ffd23a`;for(const b of BL){const x=jx+(b.t-now)*sp;b.el.style.transform=`translateX(${x}px)`;b.el.style.opacity=x<jx-30||x>W+10?0:(x<jx+6?.25:.6)}}
   for(const n of notes){const x=jx+(n.t-now)*sp;if(n.pass){if(!n.gone_){n.el.style.transform=`translate(${x-42}px,-50%)`;if(x<-120){n.gone_=1;n.el.style.opacity=0}}continue}if(n.done)continue;if(now-n.t>.2){n.done=1;n.pass=1;SES.miss++;cur.combo=0;call('miss',0);n.el.classList.add('pass');gaugeAdd(-8);if(cur.end)return;continue}if(now<CNT*spb){n.el.style.opacity=0;continue}const gf=Math.max(0,Math.min(1,(n.t-now-4*spb)/(spb*1.5))),bob=-Math.abs(Math.sin(now/spb*Math.PI))*7*gf;if(!n.in&&x<W+40){n.in=1;n.el.classList.add('in')}n.el.style.transform=`translate(${x-42}px,calc(-50% + ${bob}px))`;n.el.style.opacity=x>W+60?0:1}
   const beat=now/spb,bp=Math.abs(Math.sin(beat*Math.PI));ch.style.transform=`translateY(${-bp*8}px) rotate(${Math.sin(beat*Math.PI)*6}deg)`;
   EQ.forEach((b,i)=>{const lvl=SES.gauge/100,wob=.55+.45*Math.abs(Math.sin(now*6+i*.7)*Math.cos(now*2.3+i*1.3)),on=i/EQ.length<lvl;b.style.height=Math.max(6,(on?(.35+.65*wob*bp+.25):.12)*100)+'%';b.style.opacity=on?1:.25;b.style.background=lvl>=.7?'linear-gradient(#b8ffcc,#2fbf5a)':lvl>=.35?'linear-gradient(#fff0a0,#f2a23a)':'linear-gradient(#ffc0c0,#e8403a)'});
   if(now>endT){endSong(SES.gauge>=70,false);return}cur.raf=requestAnimationFrame(loop)};cur.raf=requestAnimationFrame(loop)}
 function stopAudio(){if(!cur)return;try{cur.mg.gain.setTargetAtTime(0,ac.currentTime,.06);const m=cur.mg,ss=cur.srcs;setTimeout(()=>{ss.forEach(s=>{try{s.stop()}catch(_){}});m.disconnect()},300)}catch(_){}}
 function endSong(pass,dead){if(!cur||cur.end)return;cur.end=1;cancelAnimationFrame(cur.raf);stopAudio();const k=cur.k;
  if(pass){SES.clear++;const p=Math.round(base*(1+k*.2)/2/10)*10;SES.pay+=p;cnt.innerHTML=`🎉 클리어!<small>+${p.toLocaleString()}원 · 다음 곡 준비…</small>`;B.tone('triangle',880,1320,.2,.06);setTimeout(()=>{if(over)return;cnt.textContent='';cur=null;SES.gauge=Math.max(SES.gauge,55);gaugeAdd(0);playSong(k+1)},2200)}
  else{cnt.innerHTML=dead?'💥 게이지 바닥!':`😵 게이지 ${Math.round(SES.gauge)} — 70 미만`;setTimeout(()=>fin(),1500)}}
 const boom=(btn,col,big,emo)=>{const f=btn.querySelector('.bfx');const mk=(cls,st)=>{const e=document.createElement('i');e.className=cls;if(st)e.style.cssText=st;f.appendChild(e);setTimeout(()=>e.remove(),620);return e};mk('fl',`--k:${col}`);mk('rg',`--k:${col}`);if(big){mk('rg r2',`--k:${col}`);for(let i=0;i<10;i++)mk('sp',`--k:${i%2?col:'#fff'};--a:${i*36+Math.random()*20}deg;--d:${60+Math.random()*50}px`)}if(emo){const e=mk('em');e.textContent=emo}};
 const fly=(n,btn)=>{try{const a=n.el.getBoundingClientRect(),b=btn.getBoundingClientRect(),f=document.createElement('div');f.className='rgfly';f.textContent=n.e;f.style.left=a.left+a.width/2+'px';f.style.top=a.top+a.height/2+'px';el.appendChild(f);const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height*.32-(a.top+a.height/2);f.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:`translate(calc(-50% + ${dx*.5}px),calc(-50% + ${dy*.5-80}px)) scale(.9) rotate(180deg)`},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.45) rotate(360deg)`}],{duration:240,easing:'cubic-bezier(.3,.2,.6,1)'}).onfinish=()=>{f.remove();btn.classList.remove('catch');void btn.offsetWidth;btn.classList.add('catch');boom(btn,RG_CAT[n.c].c,true,n.e)}}catch(_){}};
 const hit=c=>{if(over)return;const btn=el.querySelector(`button[data-i="${c}"]`);btn.classList.remove('hit');void btn.offsetWidth;btn.classList.add('hit');boom(btn,RG_CAT[c].c,false);if(!cur||cur.end)return;const now=cur.NOW();
  try{const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime([170,210][c],t);o.frequency.exponentialRampToValueAtTime(70,t+.12);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g);g.connect(cur.mg);o.start(t);o.stop(t+.15)}catch(_){}
  const pluck=(p,v)=>{if(!p)return;try{const t=ac.currentTime,f=cur.mf(p+12);for(const[ty,m,g0]of[['triangle',1,.22*v],['sine',2,.08*v]]){const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(g0,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g);g.connect(cur.mg);o.start(t);o.stop(t+.37)}}catch(_){}};
 let best=null;for(const n of cur.notes){if(n.done)continue;const d=now-n.t;if(d<-.2)break;if(Math.abs(d)<=.2){best=n;break}}
  if(!best)return;best.done=1;const ad=Math.abs(now-best.t);
  if(best.c!==c){btn.classList.add('bad');setTimeout(()=>btn.classList.remove('bad'),300);SES.miss++;cur.combo=0;best.pass=1;best.el.classList.add('pass');call('oops',0);gaugeAdd(-7)}
  else if(ad<=.08){fly(best,btn);best.el.classList.add('gone');pluck(best.p,1);lane.classList.remove('shk');void lane.offsetWidth;if(ad<=.045)lane.classList.add('shk');SES.good++;cur.combo++;SES.score+=100+cur.combo*2;call(ad<=.045?'perfect':'great',cur.combo);if(cur.combo>3)gaugeAdd(5)}
  else{fly(best,btn);best.el.classList.add('gone');pluck(best.p,.7);SES.ok++;cur.combo++;SES.score+=50+cur.combo;call('good',cur.combo);if(cur.combo>3)gaugeAdd(3)}
  SES.maxC=Math.max(SES.maxC,cur.combo);scE.textContent=SES.score.toLocaleString()+'점'};
 RG={hit,frames:0};
 el.querySelectorAll('.rgbtns button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hit(+b.dataset.i)}));
 const kd=e=>{const m={'1':0,'j':0,'f':0,'arrowleft':0,'2':1,'k':1,'l':1,'arrowright':1}[e.key.toLowerCase()];if(m!=null){e.preventDefault();hit(m)}};addEventListener('keydown',kd);
 function fin(){if(over)return;over=1;removeEventListener('keydown',kd);RG=null;try{speechSynthesis.cancel()}catch(_){}stopAudio();
  const win=SES.clear>0,bonus=SES.clear>=5?Math.round(SES.pay*.2/10)*10:0,pay=SES.pay+bonus,N=SES.good+SES.ok+SES.miss,acc=N?Math.round((SES.good+SES.ok*.6)/N*100):0;
  $q('.rgw').innerHTML=`<div class="rgres"><h3>${win?`🎉 ${SES.clear}곡 클리어!`:'😵 진열대가 엉망…'}</h3><p>좋아 ${SES.good} · 괜찮아 ${SES.ok} · 놓침 ${SES.miss} · 최대 ${SES.maxC}콤보 · 정확도 ${acc}%</p><p class="big">${win?`💰 ${pay.toLocaleString()}원${bonus?` <small>(5곡 이상 보너스 +${bonus.toLocaleString()})</small>`:''}${night?' + 폐기 도시락':''}`:retry?'오늘 일당은 없어요':'수아: “한 번만 더 해 볼래요? 처음엔 다 그래요!”'}</p><p class="rghint">곡마다 게이지 70 이상으로 끝내면 다음 곡으로! 많이 넘길수록 일당 UP</p>${!win&&!retry?'<button class="rgre">🔁 한 번 더 도전</button> ':''}<button class="rgok">${!win&&!retry?'포기하기':'확인'}</button></div>`;
  const rb=$q('.rgre');if(rb)rb.onclick=e=>{e.stopPropagation();el.remove();shopGame(night,1)};
  S.pz.workDay=dayIdx();rgShiftDone();if(win){S.pz.workN=(S.pz.workN||0)+1;S.money+=pay;S.sk.work+=8+SES.clear*3;if(night)addItem('lunch',1,true);setBase('income','편의점 알바 자리를 얻었어요');if(night)setBase('food','폐기 도시락을 챙겨 주는 사람이 생겼어요');drawBar()}saveS();
  $q('.rgok').onclick=e=>{e.stopPropagation();el.remove();say(NP.sa,[['🏪','점장 수아',win?(SES.clear>=5?`${SES.clear}곡?! 진열의 신이에요! ${pay.toLocaleString()}원 받아요~`:night?`살았다… ${pay.toLocaleString()}원이랑 폐기 도시락이에요. 유통기한 1시간 남았어요, 쉿.`:`${SES.clear}곡이나! ${pay.toLocaleString()}원이요. 내일도 부탁해요~`):`음료 칸에 과자가 섞였잖아요! 오늘 일당은 없어요. 내일 다시 해 봐요.`]])}}
 gaugeAdd(0);playSong(0)}

/* --- 할머니 --- */
function talkGM(n){const G=['👵','비둘기 할머니'];if(S.pz.bs&&S.pz.bs.boss==='win'&&!S.pz.gmR){S.pz.gmR=1;saveS();say(n,[[...G,'밤 공원이 조용해졌다며? 비둘기들도 돌아왔어. 고마워, 젊은이.'],[...G,'…하나 더 알려 줄게. 새벽 3시, 트럭 소리가 나면 지하차도 쪽 「차가운 심장」도 같이 떨려. 둘은 이어져 있어.']]);return}const f=has('crumb')?'crumb':has('bread')?'bread':has('onigiri')?'onigiri':null;
 if(S.clue[5]){say(n,[[...G,['구구구… 비둘기들이 요즘 땅 밑으로 안 내려가.','차가운 심장… 아직 뛰고 있어. 서둘러, 젊은이.','김씨 그 양반, 무뚝뚝해도 속은 따뜻해.'][dayIdx()%3]]]);return}
 const ch=f?[[`${ITEMS[f].ic} ${ITEMS[f].n} 나눠 드리기`,()=>{takeItem(f);S.sk.good+=10;say(n,[[...G,'어머, 비둘기 밥까지 챙겨 주고… 고마워라.'],[...G,'…들어 봐. 요즘 밤마다 땅 밑에서 차가운 심장이 뛰는 소리가 나. 쿵… 쿵… 비둘기들이 지하차도 근처엔 얼씬도 안 해.']]);setTimeout(()=>gotClue(5,'👵 할머니의 예언 — 「땅 밑에서 차가운 심장이 뛰고 있어…」 지하차도?'),400)}],['그냥 가기',null]]:[['그냥 가기',null]];
 say(n,[[...G,'구구구… 젊은이, 비둘기 밥 좀 있수? 빵 부스러기라도.',ch]])}

/* --- 고물상 · 박사장 --- */
function talkPK(n){const G=['♻️','박사장'],c=cnt('can'),p=cnt('paper'),ch=[];
 if(c+p>0)ch.push([`💰 팔기 (캔 ${c} · 폐지 ${p} → ${(c*30+p*20).toLocaleString()}원)`,()=>{const v=c*30+p*20;takeItem('can',c);takeItem('paper',p);S.money+=v;S.pz.sold=(S.pz.sold||0)+c+p;if(c+p>=5){S.pz.workN=(S.pz.workN||0)+1;setBase('income','고물 줍기로 꾸준히 벌 수 있어요')}saveS();say(n,[[...G,`옛다, ${v.toLocaleString()}원. 정확하지?`]])}]);
 if((S.pz.sold||0)>=3&&!S.clue[2])ch.push(['🔵 이상한 고철 없어요?',()=>{say(n,[[...G,'이상한 거? …있지. 며칠 전 새벽에 누가 이걸 팔고 갔어. 파랗고 차가운 케이블인데, 30년 고물 인생에 처음 보는 금속이야.'],[...G,'손에 대 봐. 아직도 얼음장이지? 기분 나빠서 안 팔고 있다.']]);setTimeout(()=>gotClue(2,'🔵 파란 냉각 케이블 — 한여름에도 얼음장처럼 차가워요. 뭔가를 식히는 장치의 일부?'),500)}]);
 if(!has('lid'))ch.push(['🛡️ 튼튼한 쓰레기통 뚜껑 있어요? (300원)',()=>{if(S.money<300){say(n,[[...G,'300원. 캔 열 개.']]);return}S.money-=300;addItem('lid',1,true);getPop('🛡️','쓰레기통 뚜껑','방패 · 왼손(L)');say(n,[[...G,'방패로 쓰게? 크크… 왼손에 들고 막아. 밤 공원 녀석들 주먹은 맵다.']]);saveS()}]);
 if(!has('flash'))ch.push(['🔦 쓸만한 손전등 없어요? (500원)',()=>{if(S.money<500){say(n,[[...G,'500원은 있어야지. 캔 열일곱 개면 된다.']]);return}S.money-=500;addItem('flash',1,true);getPop('🔦','손전등','고물상 박사장');say(n,[[...G,'건전지는 새 거다. 가방 도구칸에서 손에 들고 켜. 밤엔 그게 목숨줄이야.']]);saveS()}]);
 ch.push(['안녕히 계세요',null]);say(n,[[...G,(S.pz.sold||0)?'또 왔냐. 캔은 30, 폐지는 20이다.':'캔 하나에 30원, 폐지 한 묶음에 20원. 광장 바닥에 굴러다니는 거 주워 와.',ch]])}
function spawnCans(){if(!PZ)return;for(const m of pzCanMesh)PZ.remove(m);pzCanMesh=[];const d=dayIdx();if(S.pz.canDay!==d){S.pz.canDay=d;S.pz.cans=PZ.userData.canSpots.map((p,i)=>[p[0],p[1],(i+d)%2?'can':'paper']).filter(()=>Math.random()<.75)}
 for(const c of S.pz.cans||[]){const m=c[2]==='can'?partMesh([[.14,.24,.14,0xc8323a,0,.12,0],[.15,.02,.15,0xdddddd,0,.25,0]]):partMesh([[.5,.18,.36,0xd8cfa8,0,.09,0],[.52,.02,.06,0x8a6a42,0,.12,0]]);m.position.set(X(c[0]),c[1]>42&&c[1]<50?.12:(Math.abs(c[0])<16.6&&Math.abs(c[1])<16.6&&(Math.abs(c[0])>9||Math.abs(c[1])>9)&&Math.abs(c[0])>2.5&&Math.abs(c[1])>2.5?.09:(Math.abs(c[0])<30&&Math.abs(c[1])<30&&(Math.abs(c[0])>26||Math.abs(c[1])>26||(Math.abs(c[0])>17&&Math.abs(c[0])<19.5&&Math.abs(c[1])<19.5)||(Math.abs(c[1])>17&&Math.abs(c[1])<19.5&&Math.abs(c[0])<19.5))?.12:0)),c[1]);m.userData.c=c;PZ.add(m);pzCanMesh.push(m)}}
function pickCan(m){pickupAnim(m.position.x,m.position.z,()=>{const c=m.userData.c;if(pzCanMesh.indexOf(m)<0)return;S.pz.cans=S.pz.cans.filter(q=>q!==c);PZ.remove(m);pzCanMesh.splice(pzCanMesh.indexOf(m),1);addItem(c[2],1,true);B.tip(c[2]==='can'?'🥫 빈 캔을 주웠어요 (고물상 30원)':'📰 폐지를 주웠어요 (고물상 20원)',1200);saveS()})}

/* --- 파출소 · 윤 순경 --- */
const YUN_EV={crow:['🐦‍⬛','크로우가 직접 털어놨다고요? 장 실장, 제로냉동설비, 배수로 너머 공사장… 할렘의 왕이 한 증언이면 위에서도 못 덮어요.'],ledger:['📒','「제로냉동설비가 할렘에 매달 300만 원」… 서류로는 멀쩡한 하청업체인데요?'],tlog:['📋','새벽 3시 배수로 출발, 3시 20분 고철장… 그리고 B-3. 우리 서에 지하차도 통제 지시가 내려온 시간이랑 똑같아요.'],token:['🪙','이 Z 로고… 실종자 유실물 상자에 있던 거랑 같아요!']};
function yunEvidence(n,ev){const G=['👮','윤 순경'];S.q.yunAsk=1;saveS();
 say(n,[...ev.map(k=>[...G,`${YUN_EV[k][0]} ${YUN_EV[k][1]}`]),[...G,'…증거는 모이고 있어요. 근데 이걸로 위를 움직이긴 부족해요. 서장님은 「지하차도」 소리만 나와도 입을 닫거든요.'],[...G,'그 냉동트럭이 실제로 어디로 들어가는지, 누가 직접 봐야 해요.'],has('tlog')?[...G,'운행일지에 정차 위치가 있죠? 새벽 3시 20분, 할렘 고철장 앞… 몰래 붙어서 어디로 가는지만 보고 와요. 절대 무리하지 말고요.']:[...G,'할렘 고철장 프레스가 그 트럭이랑 엮여 있다는 소문이 있어요. 거기서 단서를 찾아봐요.'],['🙂','나',has('tlog')?'(새벽 3시 20분, 고철장 앞에서 냉동트럭 뒤에 몰래 매달리자)':'(프레스를 만나서 냉동트럭 단서를 찾아오자)']])}
function yunRush(n){const G=['👮','윤 순경'];S.q.yunRush=1;saveS();const L=[];
 if(has('sched'))L.push(['🙂','나','현장 공정표예요. 준공이 130일째였는데, 갑자기 100일째로 앞당겨졌어요.'],[...G,'100일째…? (휴대폰 달력을 넘겨 본다) 광장 전광판 D-day랑 똑같은 날이에요.']);
 if(has('pledge'))L.push(['🙂','나','인부들한테 비밀유지 서약서도 돌렸어요. 발주처가…'],[...G,'「제로냉동설비 · 담당 장○○」. 장 실장이 인부들 입을 막고 있었네요. 이건 서장님 책상에 올릴 수 있는 서류예요.']);
 L.push([...G,'공사가 끝나는 날, B-3의 그 「심장」이 완성되는 거예요. 장 실장이 말한 「박사님 방송」도 그날일 거고요.'],[...G,'시간이 없어요. 공사가 당겨질수록 밤 경비도 늘어날 거예요. 들어갈 거면 서둘러요.']);
 say(n,L);setTimeout(()=>getPop('🧩','떡밥 회수','준공일 = D-day · 「차가운 심장」 완성일'),300)}
function yunReport(n){const G=['👮','윤 순경'];if(baseN()<4){say(n,[[...G,'…경찰이 검문도 없이 열어 줬다고요? 이건 정말 큰일이에요. 근데 당장 잘 곳, 먹을 것도 불안한 사람을 공사장에 보낼 순 없어요. (생존 기반 4개를 먼저 갖춰요)']]);return}
 S.q.pass2=1;S.q.ev=['scout'].concat(['ledger','tlog','token'].filter(k=>has(k)));addItem('pass2',1,true);addItem('radio',1,true);saveS();
 say(n,[[...G,'얼굴이 꽁꽁 얼었네요… 대체 어딜 다녀온 거예요?'],['🙂','나','냉동트럭 뒤에 매달려서 따라갔어요. 지하차도 바리케이드에서 경찰이 검문도 없이 길을 열어 줬고, 트럭은 공사장 B-3로 들어갔어요. 양복 입은 남자가 물건을 받았고요.'],[...G,'(문을 닫고 블라인드를 내린다) …우리 서 사람이 검문을 빼 줬다고요? 위에서 지하차도 수사를 막는 이유가 이거였어요.'],[...G,'정식으론 못 들어가요. 대신 보수 공사 인부가 모자라대요. 임시 인부로 들어가서 B-3를 직접 봐 줘요.'],[...G,'공사 인부 출입증이랑 무전기예요. 밤마다 무전으로 알려 줘요. …조심하고요.'],['🙂','나','(🪖 공사 인부 출입증 · 📡 무전기를 받았다 — 광장 북서쪽 지하차도 공사장으로!)']]);
 setTimeout(()=>getPop('🪖','공사장 임시 근무!','공사 인부 출입증 · 무전기 · 광장 북서쪽 지하차도 바리케이드로'),400)}
function talkYun(n){const G=['👮','윤 순경'],ch=[];if(wanted()>=1){say(n,[[...G,'…잠깐. 당신 수배 중이죠? 자수하는 거예요?',[['🙇 자수할게요',()=>{addWanted(0,'');jail(false)}],['🏃 아뇨! (도망)',()=>{poChase={t:18};sfx('whistle')}]]]]);return}
 if(!(S.base&&S.base.id)){ch.push(['🪪 임시 거주 확인증 받고 싶어요',()=>{if(!(S.base&&S.base.shelter)){say(n,[[...G,'주소지가 있어야 발급해 줄 수 있어요. 잘 곳은 있어요? 공원 텐트촌 김씨 아저씨가 보증해 주면 가능하긴 한데…']]);return}
  addItem('resid',1,true);setBase('id','임시 거주 확인증을 받았어요 — 불심검문 걱정 끝!');say(n,[[...G,'김씨 아저씨가 보증을 섰다고요? 그 양반이 웬일로… 좋아요, 여기 임시 거주 확인증. 이걸로 검문에서 곤란할 일은 없을 거예요.']])}])}
 if(S.q.idGiven&&!S.clue[8]&&!S.q.gpMemo&&!S.q.memoGot&&!has('memo'))ch.push(['📓 김정기 씨 유실물 있나요?',()=>{say(n,[[...G,'김정기…? 아, 그 실종된 역무원. 유실물 상자에 수첩이 하나 있긴 한데… 가족도 안 찾아가서요. 아는 분이에요?'],[...ME,'꼬질 할배의 옛 동료예요. 신분증도 제가 전해 드렸어요.'],[...G,'…그럼 할배한테 전해 줘요. 원래는 안 되지만.']]);S.q.memoGot=1;setTimeout(()=>{addItem('memo',1,true);gotClue(8,'📓 김정기의 수첩: 「제어기는 셋으로 나뉘어 있다. 첫 번째는 중앙역 아래, 통제된 길 끝에…」')},500)}]);
 {const ev=['ledger','tlog','token'].filter(k=>has(k));if(hzS().king)ev.unshift('crow');if(S.q.pass2&&!S.q.yunRush&&(has('sched')||has('pledge')))ch.push(['📋 공정표 사진 · 서약서를 보여 준다',()=>yunRush(n)]);if(!S.q.pass2&&S.q.scout)ch.push(['🚚 냉동트럭 정찰 결과를 보고한다',()=>yunReport(n)]);else if(!S.q.pass2&&ev.length)ch.push([hzS().king?'🐦‍⬛ 크로우에게 들은 이야기와 증거를 털어놓는다':'📁 할렘에서 찾은 증거를 건넨다',()=>yunEvidence(n,ev)])}
 ch.push(['안녕히 계세요',null]);say(n,[[...G,yunStory()||(S.q.gpMemo&&!S.q.yunMemo?(S.q.yunMemo=1,'수첩은 할배께 잘 전해 드렸죠? 정기 씨 사건… 저도 마음에 걸렸거든요. 고마워요.'):S.base&&S.base.id?'요즘 별일 없죠? 밤에 공원 조심하고요.':'못 보던 분이네요. 이 동네 사세요?'),ch]])}
function yunStory(){const q=S.q,h=hzS();
 if(q.st3clear)return 'B-3 사건 덕분에 서장님도 더는 수사를 못 막아요. 장 실장은 입을 꾹 닫았지만… 제어기 부품, 나머지 두 개도 찾아야죠? 무전기는 계속 켜 둬요.';
 if(q.st3){if((q.csW||0)<3)return '공사장 일은 할 만해요? 곽 반장 눈에 들어야 B-3 근처라도 가 볼 수 있을 거예요. 무리하진 말고요.';if(!has('b3key'))return '인부들 사이에선 B-3 카드키를 현장사무소 봉 대리가 서랍에 넣어 둔대요. 자리 비울 때를 노려 봐요. 들키면 끝이에요.';return '카드키까지 손에 넣었다고요? …밤에 들어갈 거면 꼭 따뜻하게 입고 가요. 새벽 2시 경비 교대 틈, 정전, 새벽 3시 트럭… 길은 있어요. 무전으로 알려 줘요.'}
 if(q.pass2)return '출입증 잘 챙겼죠? 광장 북서쪽 지하차도 공사장 정문으로 가요. 아침 7시부터 저녁 8시까지 임시 인부를 받아요.';
 if(q.scout)return '얼굴이 새파래요… 밤새 어디 있었던 거예요? 뭘 봤는지 얘기해 줘요.';
 if(q.yunAsk)return has('tlog')?'운행일지대로라면 새벽 3시 20분, 할렘 고철장 앞이에요. 트럭이 어디로 들어가는지만 보고 와요. 들키면 바로 도망치고요.':'할렘 고철장 프레스가 그 냉동트럭이랑 엮여 있대요. 거기서 단서를 찾아봐요.';
 if(h.king)return '…할렘의 크로우가 무릎을 꿇었다는 소문이 서까지 돌던데. 설마 당신이에요? 크로우가 뭔가 털어놨다면, 여기서 조용히 얘기해 줘요.';
 return null}
function talkPO(){const po=NP.po;say(po,[['🚓','순찰 경찰',S.base&&S.base.id?'수고하세요~':'…신분증 좀 볼 수 있을까요?']])}
function checkID(){const po=NP.po;if(has('resid'))return;say(po,[['🚓','순찰 경찰','잠깐만요! 불심검문입니다. 신분증 좀 보여 주시죠. …런닝 바람에 신분증도 없어요?',[['🏃 도망치기',()=>{poChase={t:12};busted(null,'🚨 거기 서!','경찰이 쫓아와요!');sfx('whistle')}],['순순히 따라가기',()=>detain('파출소로 연행됐어요')]]]])}
function detain(why,yl){if(fading)return;fading=1;if(DRV){DRV=null}eyeFx('close',()=>{fading=0;fadeDo('🚓 '+why+'…','',()=>{passTime(3*60);const lost=[];for(const k in S.stl){if(k!=='wallet')continue;const c=Math.min(S.stl[k],cnt(k));if(c>0){takeItem(k,c);lost.push(ITEMS[k].ic+ITEMS[k].n)}}S.stl={};pl.x=X(-35.2);pl.z=18;pl.y=0;pl.ry=-Math.PI/2;B.P&&(B.P.yaw=-Math.PI/2);saveS();
  setTimeout(()=>say(NP.yn,[['👮','윤 순경',yl?yl+(lost.length?' 압수: '+lost.join(' · ')+'.':''):'3시간 동안 조서 쓰느라 고생했어요. '+(lost.length?'압수: '+lost.join(' · ')+'. ':'')+'주소지 없이 다니면 계속 이래요. 텐트촌 김씨 아저씨를 찾아가 봐요 — 보증 받으면 임시 거주 확인증 내줄게요.']]),400)},1400);setTimeout(()=>eyeFx('open'),2100)})}

/* --- 제이 --- */
function talkJay(n){const G=['🧢','제이'],h=hourNow(),q=S.pz;
 if(!q.jay0){q.jay0=1;addItem('meter',1,true);saveS();say(n,[[...G,'…형(누나?)도 봤어요? 저 전광판. 다들 장난이라는데, 해킹 신호가 진짜예요. 매일 자정에 3초씩 「Z」랑 숫자가 떠요.'],[...G,'난 제이. 해커 지망생. 닥터 제로가 「제어기」를 도시 어딘가로 옮기고 있다는 소문을 쫓는 중이에요.'],[...G,'이거 빌려줄게요 — 방사능 측정기. 광장에서 수상한 거 보이면 단서 모아 와요. 5개 넘으면 내가 지도 맞춰 볼게요!']]);return}
 const N=clueN();if(N>=5&&!S.q.jMap){S.q.jMap=1;saveS();say(n,[[...G,`단서 ${N}개! …잠깐만요. (타닥타닥) 냉각 케이블, 출입 토큰, 새벽 트럭, 할머니 말…`],[...G,'다 한 곳을 가리켜요. 통제된 지하차도 너머! 거기에 「제어기 부품」 하나가 있어요. 1/3!'],[...G,'근데 거긴 경찰이 막고 있어요. 「제로냉동설비」… 서류상 주소가 공원 동쪽 너머 할렘가 안이래요. 거기서 확실한 증거를 찾아서 윤 순경한테 가져가 봐요. 그 전에 생존 기반 4개는 꼭 갖춰요, 형!']]);return}
 const hint=[!S.clue[1]&&'📺 자정(00:00~00:12)에 전광판 앞에 있어 봐요',!S.clue[2]&&'♻️ 고물상 박사장이 이상한 고철을 샀대요 — 물건 좀 팔아 줘요',!S.clue[3]&&'⛲ 분수대 바닥을 며칠 뒤져 봐요',!S.clue[4]&&'📰 편의점 신문 구석 기사!',!S.clue[5]&&'👵 비둘기 할머니한테 먹을 걸 드려 봐요',!S.clue[6]&&'🏗️ 공사장 파란 방수포에 측정기를 대 봐요',!S.clue[7]&&'🚚 새벽 3시쯤 지하차도 쪽을 지켜봐요',!S.clue[8]&&'👮 파출소 유실물 상자… 실종자 물건이 있을지도'].filter(Boolean);
 say(n,[[...G,S.q.jMap?(has('pass2')?'출입증 받았다고요?! 지하차도 공사장 정문으로 가요. 무전 잘 들고!':(S.q.scout?'냉동트럭을 직접 따라가 봤다고요?! 빨리 윤 순경한테 보고해요!':'할렘에서 냉동트럭 단서를 찾아서 윤 순경한테 가요. 트럭이 어디로 가는지만 알면 돼요!')):`단서 ${N}/8. 힌트 하나 줄게요 → ${hint[dayIdx()%Math.max(1,hint.length)]||'다 모았네요!'}`]])}

/* --- 관문 --- */
function gateReady(){return baseN()>=4&&S.q.jMap}
function gateMenu(){if(!has('pass2')){ask('👷 공사장 정문 경비','「여긴 공사 중이야. 출입증 없으면 못 들어가.」 경비가 앞을 막아서요. 「지하차도 보수 공사 중 · 관계자 외 출입 금지」<br><br><small>'+(S.q.jMap?'🪖 공사 인부 출입증이 있어야 들어갈 수 있어요 — 할렘에서 찾은 증거를 윤 순경에게 가져가 봐요':'제이에게 단서를 5개 이상 가져가 봐요')+'</small>',[['닫기',null]]);return}
 gatePass();return}
function gatePass(){const g=NP.gg,h=hourNow(),q=S.q;if(g&&g.g){g.ry=Math.atan2(pl.x-g.x,pl.z-g.z);g.g.rotation.y=g.ry}
 if(q.ban&&dayIdx()<q.ban){say(null,[['👷','공사장 정문 경비','출입증 찍어 볼게. …빨간불이네. 정지 상태야. 봉 대리가 오늘은 들이지 말래.']]);B.tone('square',300,200,.25,.05);return}
 if(!siteOpen()){siteEnter();return}
 B.tone('sine',1320,1320,.12,.05);setTimeout(()=>B.tone('sine',1760,1760,.14,.05),160);
 const first=!q.st3&&!q.ggSeen;q.ggSeen=1;saveS();
 say(null,[['👷','공사장 정문 경비',first?'출입증 이리 줘 봐. (리더기에 찍는다) 삑— 임시 인부, 제로 지하차도 보수공사… 사진이랑 얼굴도 맞고. 확인됐어.':['출입증. (리더기에 찍는다) 삑— 초록불. 오늘도 수고해.','출입증 보여 줘. …응, 확인됐어. 안전모 똑바로 쓰고.','삑— 출근 확인. 곽 반장 벌써 와 있어.'][dayIdx()%3]],
  ['👷','공사장 정문 경비',first?'현장사무소는 안쪽 노면에 있어. 곽 반장한테 인사부터 해. 자, 들어가.':'들어가.',[['🏗️ 공사장으로 들어간다',()=>gateOpenIn()],['나중에',null]]]])}
function gateOpenIn(){const g=NP.gg;if(g&&g.g){const[hx,hz,hr]=g.home;g.x=hx+1.3;g.ry=-Math.PI/2;g.g.position.x=g.x;g.g.rotation.y=g.ry;setTimeout(()=>{g.x=hx;g.z=hz;g.ry=hr;g.g.position.set(hx,g.y,hz);g.g.rotation.y=hr},2500)}B.tip('👷 경비가 옆으로 비켜서요',1200);setTimeout(()=>siteEnter(),450)}
function gateMenuOld(){if(S.q.z1done){B.tip('🚧 지하차도는 다시 통제 중이에요',1500);return}
 if(!gateReady()){ask('👷 공사장 정문 경비','「여긴 공사 중이야. 출입증 없으면 못 들어가.」 경비가 앞을 막아서요.<br><br>'+pzStatus()+'<br><br><small>'+(S.q.jMap?'생존 기반을 모두 갖추고 다시 와요':'제이에게 단서를 5개 이상 가져가 봐요')+'</small>',[['닫기',null]]);return}
 const ch=[];if(has('pass2'))ch.push(['🪖 공사 인부 출입증 보여 주기',()=>zone1End('legit')]);ch.push(['⚡ 배전함 차단기 풀기 (옆)',()=>switchBox()]);ch.push(['🚚 새벽 3시 냉동트럭을 노린다',()=>B.tip(has('tlog')?'🚚 운행일지대로라면 트럭은 새벽 3시 20분, 할렘 고철장 앞에서 짐을 싣는다. 거기서 뒤에 매달리자!':'🚚 여기선 검문 없이 그냥 통과해 버려… 트럭이 어디서 서는지부터 알아내야 해',3200)]);ch.push(['그만두기',null]);
 say(null,[['🚧','통제된 지하차도','어떻게 들어갈까?',ch]])}
function switchBox(){const q=S.q;if(!(q.st3&&(q.csW||0)>=3)){B.tip('⚡ 공사장 배전함이에요. 「비밀번호 4자리」… 지금은 건드릴 이유가 없어요',2400);return}if(!csNightHr()){B.tip('⚡ 낮엔 사람이 너무 많아요 — 밤에 다시 와요',1800);return}if(q.nfail===csNk()){B.tip('🚧 오늘 밤은 경비가 너무 예민해요. 내일 밤에!',1800);return}
 const el=document.createElement('div');el.className='p4mini p4ui';let inp='',tries=S.pz.swTry||0;el.innerHTML=`<div class="bx"><h3>⚡ 배전함 차단기</h3><p>순서대로 눌러요 (자정 방송 숫자?)</p><div class="dsp" style="font:900 30px monospace;color:#5de38a;background:#111;padding:6px;border-radius:8px">_ _ _ _</div><div class="bt">${[1,2,3,4].map(i=>`<button data-i="${i}">${i}</button>`).join('')}</div><button class="cx" style="margin-top:8px;background:#4a4f5a">그만두기</button></div>`;document.body.appendChild(el);
 el.querySelector('.cx').onclick=e=>{e.stopPropagation();el.remove()};
 el.querySelectorAll('.bt button').forEach(b=>b.onclick=e=>{e.stopPropagation();inp+=b.dataset.i;B.tone('square',600+inp.length*120,600,.05,.03);el.querySelector('.dsp').textContent=(inp+'____').slice(0,4).split('').join(' ');
  if(inp.length===4){if(inp===pzCode()){el.remove();S.pz.swTry=0;csPowerCut()}else{tries++;S.pz.swTry=tries;saveS();inp='';el.querySelector('.dsp').textContent='✖ 틀렸어요';sfx('alarm');if(tries>=3){el.remove();S.pz.swTry=0;S.q.nfail=csNk();saveS();busted(null,'🚨 경보!','차단기 오작동으로 경보가 울렸어요! 오늘 밤은 접어야 해요')}}}})}
function truckStop(){return TRK.ph==='stop'}
function truckHide(){if(!truckStop())return;const q=S.q;if(!(q.st3&&(q.csW||0)>=3)){B.tip('🚚 …지금 올라타 봤자 공사장 안 지리를 모르잖아. 공사장 일부터 익히자',2400);return}if(q.nfail===csNk()){B.tip('🚧 오늘 밤은 경비가 너무 예민해요. 내일 밤에!',1800);return}TRK.w=0;csTruckIn()}
/* --- 🚗 자동차 · 운전자 · 차량 도난 · 경찰 추격 --- */
/* mkVehicle → v454 실사형으로 교체 (상단 모듈) */
const CURSE=['🤬 “야! 길 한복판에서 뭐 해! 안 비켜?!”','🤬 “아 진짜 바빠 죽겠는데! 빵빵!!”','🤬 “눈 똑바로 뜨고 다녀, 이 #@%!”','🤬 “차도가 니 안방이야?! 비켜!!”','🤬 “아니 저 사람 뭐야, 진짜…!”'];
const SHOP2=[
 {id:'cafe',n:'☕ 카페 모닝',sub:'COFFEE · BAKERY',col:'#6b4126',x:[-40,-27],door:-30,floor:0xc8a07a,wall:0xe8d8c0,hr:'07~22',o:[7,22],kn:'☕ 바리스타',kx:-36,kz:53.6,ix:-36,iz:52.2,lbl:'☕ 카페에서 주문하기',
  keep:{skin:0xf1c9a5,hair:0x3a2a1a,hs:'pony',top:0x6b4126,topStyle:'apron',apron:0x2a2a2a,bot:0x2a2a2a,shoe:0x222222},
  menu:[['latte',3500],['coffee',1800],['bread',2200]],talk:'어서 오세요~ 오늘의 원두는 고소한 맛이에요.',
  props:(cx)=>{const L=[[6,1.05,.8,0x8a5a3a,-36+300-300,.52,52.9],[6.1,.06,.9,0x2a2a2a,-36,1.08,52.9],[.6,.5,.5,0x3a3a42,-38,1.35,53],[.3,.3,.3,0xd8d8d8,-37.4,1.25,52.8],[.5,.5,.4,0xe8e2d4,-35,1.3,52.7],[.9,.06,.6,0xf2f2f2,-34,1.12,52.8]];
   for(let i=0;i<5;i++)L.push([.18,.18,.18,[0xc8a060,0xa06030,0xf2d090][i%3],-35.8+i*.22,1.2,52.7]);L.push([5,1.6,.4,0x6b4126,-36,2.2,56.6],[5,.04,.36,0xe8d8c0,-36,1.8,56.5],[5,.04,.36,0xe8d8c0,-36,2.4,56.5]);
   for(let i=0;i<8;i++)L.push([.14,.2,.14,[0x2a2a2a,0xf2f2f2,0xc8323a][i%3],-38.3+i*.6,1.92,56.5]);
   for(const x of[-31.2,-28.6])L.push([.9,.06,.9,0x5a3a2a,x,.76,52.6],[.1,.74,.1,0x333333,x,.37,52.6],[.42,.45,.42,0x2a2a2a,x-.75,.23,52.6],[.42,.45,.42,0x2a2a2a,x+.75,.23,52.6],[.16,.14,.16,0xf6f6f6,x,.86,52.6]);return L},
  sol:[[-39,52.45,-33,1.1,53.35],[-31.7,52.1,-30.7,.8,53.1],[-29.1,52.1,-28.1,.8,53.1]]},
 {id:'kim',n:'🍜 김밥천국',sub:'김밥 · 라면 · 분식',col:'#e8703a',x:[-27,-14],door:-16.4,floor:0xd8d0c4,wall:0xfff2d8,hr:'07~23',o:[7,23],kn:'🍜 분식집 사장님',kx:-22,kz:55.6,ix:-22,iz:54.1,lbl:'🍜 분식 주문하기',
  keep:{skin:0xe8b48a,hair:0x5a5a5a,hs:'short',top:0xf2f2f2,topStyle:'apron',apron:0xe8703a,bot:0x3a3a3a,shoe:0x222222},
  menu:[['gimbap',2500],['ramen',3500]],talk:'김밥 한 줄 금방 말아 줄게! 라면은 꼬들꼬들하게?',
  props:()=>{const L=[[5,1,.7,0xf2f2f2,-22,.5,54.9],[5,.06,.8,0xe8703a,-22,1.03,54.9],[1.2,.5,.6,0x9aa3ad,-24,1.3,56.3],[.5,.3,.5,0x2a2a2a,-20.5,1.2,56.3],[8,.8,.04,0xfff2c8,-20.5,2.8,56.8]];
   for(const x of[-25.4,-22.8,-20.2,-17.6])L.push([1.4,.06,.8,0xe8e2d4,x,.74,51.9],[.1,.72,.1,0x9aa3ad,x,.37,51.9],[.35,.42,.35,0xe8703a,x-.5,.21,51.2],[.35,.42,.35,0xe8703a,x+.5,.21,51.2],[.12,.16,.12,0xc8323a,x+.4,.85,51.9]);return L},
  sol:[[-24.5,54.5,-19.5,1.05,55.3],[-26.1,51.5,-16.9,.78,52.3]]},
 {id:'ph',n:'💊 온누리약국',sub:'PHARMACY',col:'#2fa84f',x:[-14,0],door:-7,floor:0xe8eef0,wall:0xf6fbff,hr:'09~21',o:[9,21],kn:'💊 약사',kx:-7,kz:55.3,ix:-7,iz:53.8,lbl:'💊 약 사기',
  keep:{skin:0xf1c9a5,hair:0x1a1a1a,hs:'short',top:0xffffff,topStyle:'coat',bot:0x3a3a4a,glasses:1,shoe:0x222222},
  menu:[['pas',2500],['vita',1500],['vitB',3000],['vitC',3000],['diet',5000]],talk:'어디 다치셨어요? 비타민B는 체력, 비타민C는 기력을 일주일 동안 챙겨 줘요. 마흔자로는… 굶는 약이 아니라 덜 배고픈 약이에요!',
  props:()=>{const L=[[5,1.05,.7,0xffffff,-7,.52,54.6],[5,.08,.8,0x2fa84f,-7,1.09,54.6],[.5,.35,.4,0x2a2a32,-8.5,1.3,54.6]];
   for(const x of[-12.5,-1.5])for(let s=0;s<4;s++){L.push([.5,.04,5,0xdfe3e8,x,.4+s*.6,53.5]);for(let i=0;i<10;i++)L.push([.3,.3,.3,[0x2fa84f,0xffffff,0x2d6fb7,0xc8323a,0xf2c230][(i+s)%5],x,.57+s*.6,51.4+i*.45])}
   L.push([.5,2.6,5.2,0xe8eef0,-12.75,1.3,53.5],[.5,2.6,5.2,0xe8eef0,-1.25,1.3,53.5],[9,1.6,.3,0xf6fbff,-7,2.1,56.6]);for(let i=0;i<24;i++)L.push([.26,.3,.2,[0xc8323a,0x2fa84f,0x2d6fb7,0xffffff][i%4],-11+(i%12)*.72,1.7+(i/12|0)*.55,56.4]);return L},
  sol:[[-9.5,54.2,-4.5,1.1,55],[-13.2,50.8,-12.2,2.6,56.2],[-1.8,50.8,-.2,2.6,56.2]]},
 {id:'chk',n:'🍗 어나더치킨',sub:'치킨 · 콜라 · 1+1',col:'#e8a020',x:[0,14],door:4,floor:0xc89a6a,wall:0xfff0d0,hr:'15~02',o:[15,26],kn:'🍗 치킨집 사장님',kx:9,kz:55.6,ix:9,iz:54.1,lbl:'🍗 치킨 주문하기',
  keep:{skin:0xd8a27a,hair:0x1a1a1a,hs:'short',top:0xe8a020,topStyle:'apron',apron:0x8a2a1a,bot:0x2a2a2a,cap:0xc8323a,shoe:0x222222},
  menu:[['chicken',7000],['cola',1200]],talk:'오늘 밤 1+1이야! 아 그건 배달만… 하하, 반 마리라도 바삭하게 튀겨 줄게!',
  props:()=>{const L=[[5,1,.7,0xc8a07a,9,.5,54.9],[5,.06,.8,0x3a2a1a,9,1.03,54.9],[1.4,1,.8,0x9aa3ad,11,1.5,56.4],[1.2,.2,.6,0xf2c230,11,2.05,56.4],[.4,.3,.3,0xe8a020,7.6,1.2,54.8]];
   for(const x of[2,5,12.5])L.push([1.2,.06,1.2,0x8a5a3a,x,.74,52.4],[.1,.72,.1,0x333333,x,.37,52.4],[.4,.45,.4,0xc8323a,x-.7,.22,52.4],[.4,.45,.4,0xc8323a,x+.7,.22,52.4],[.4,.2,.4,0xe8a020,x,.86,52.4],[.12,.28,.12,0x2a2a2a,x+.35,.92,52.6]);return L},
  sol:[[6.5,54.5,11.5,1.05,55.3],[11.6,56,12.4,2.2,56.8],[1.4,51.8,2.6,.78,53],[4.4,51.8,5.6,.78,53],[11.9,51.8,13.1,.78,53]]},
 {id:'fl',n:'🌷 꽃집 봄',sub:'꽃다발 · 화분',col:'#d0508a',x:[14,27],door:17.5,floor:0xd8e8d0,wall:0xfff6fa,hr:'10~20',o:[10,20],kn:'🌷 꽃집 주인',kx:23.5,kz:55.3,ix:23.5,iz:53.8,lbl:'🌷 꽃 사기',
  keep:{skin:0xf6d5b8,hair:0x8a4a2a,hs:'long',top:0xf2b8d0,topStyle:'apron',apron:0x2f8a3a,bot:0x4a4a5a,shoe:0xffffff},
  menu:[['flower',3000]],talk:'선물하시게요? 받는 사람이 분명 좋아할 거예요~',
  props:()=>{const L=[[4,1,.7,0xf6f6f6,23.5,.5,54.6],[4,.06,.8,0xd0508a,23.5,1.03,54.6]];const FC=[0xff6aa8,0xffd23a,0xffffff,0xc85aff,0xff4040,0xff8a3a];
   for(let r=0;r<3;r++)for(let i=0;i<9;i++){const x=15+i*.9,z=51+r*.7,y=.35+r*.3;L.push([.4,y,.4,0x8a5a3a,x,y/2,z],[.36,.06,.36,0x5a3a20,x,y+.03,z],[.08,.4,.08,0x2f8a3a,x,y+.25,z],[.3,.25,.3,FC[(i+r)%6],x,y+.55,z])}
   for(let i=0;i<10;i++)L.push([.5,.5,.4,FC[i%6],15.5+i*1.1,1.9,56.5],[.06,.5,.06,0x2f8a3a,15.5+i*1.1,1.5,56.5]);return L},
  sol:[[21.5,54.2,25.5,1.05,55],[14.6,50.6,23,.9,52.8]]},
 {id:'cloth',n:'👔 어나더 옷가게',sub:'SUIT · SHOES · BAG',col:'#2a2f3a',x:[27,40],door:33.5,floor:0xd8d0c4,wall:0xf4efe8,hr:'10~21',o:[10,21],kn:'👔 옷가게 사장님',kx:37.5,kz:55.4,ix:37.5,iz:53.8,lbl:'👔 옷 사기 · 입어 보기',
  keep:{skin:0xf1c9a5,hair:0x2a1a10,hs:'short',top:0x3a3f4a,topStyle:'uniform',collar:0xffffff,tie:0x6a2a8a,band:0x3a3f4a,bot:0x2a2a32,glasses:1,shoe:0x141414},
  menu:[],talk:'',
  props:()=>{const L=[[3.6,1,.7,0xffffff,37.5,.5,54.6],[3.7,.06,.8,0x2a2f3a,37.5,1.03,54.6],[.5,.35,.4,0x2a2a32,36.6,1.25,54.6],[.3,.06,.3,0xd8b040,38.4,1.08,54.5]];
   L.push([5.6,.06,.06,0x9aa3ad,31.2,2.15,56.3],[.06,2.15,.06,0x9aa3ad,28.4,1.07,56.3],[.06,2.15,.06,0x9aa3ad,34,1.07,56.3]);const SC=[0x1a1f2a,0x262b36,0x3a3f4a,0x14161c,0x2a3a5a,0x4a4a52];
   for(let i=0;i<11;i++){const x=28.7+i*.5,c=SC[i%SC.length];L.push([.46,.95,.14,c,x,1.55,56.3],[.5,.06,.16,c,x,2.04,56.3],[.04,.12,.04,0x9aa3ad,x,2.12,56.3])}
   const man=(x,z,c,t)=>{L.push([.5,.06,.5,0x9aa3ad,x,.03,z],[.06,.5,.06,0x9aa3ad,x,.3,z],[.22,.8,.2,c,x-.13,.95,z],[.22,.8,.2,c,x+.13,.95,z],[.6,.75,.32,c,x,1.72,z],[.14,.4,.03,0xffffff,x,1.86,z+.165],[.07,.34,.02,t,x,1.8,z+.18],[.18,.72,.2,c,x-.38,1.68,z],[.18,.72,.2,c,x+.38,1.68,z],[.12,.14,.12,0xf0d8c0,x,2.15,z],[.32,.36,.32,0xf0d8c0,x,2.38,z])};
   man(29.2,51.3,0x262b36,0xb02a3a);man(31,51.3,0x3a3f4a,0x2d6fb7);
   for(let s_=0;s_<3;s_++){L.push([.5,.05,2.4,0xe8e2d4,39.5,.35+s_*.55,52.2]);for(let i=0;i<4;i++)L.push([.24,.12,.36,s_===1?0x4a2a1a:0x141414,39.45,.44+s_*.55,51.3+i*.6],[.24,.12,.36,s_===1?0x4a2a1a:0x141414,39.45,.44+s_*.55,51.3+i*.6+.25])}
   L.push([.5,1.8,2.5,0xf4efe8,39.75,.9,52.2],[1.4,.8,.9,0x8a6a4a,35.5,.4,51.9],[1.45,.05,.95,0x2a2f3a,35.5,.82,51.9]);for(let i=0;i<3;i++)L.push([.42,.32,.1,[0x5a3420,0x141414,0x3a2a1a][i],35+i*.48,1.02,51.9],[.12,.05,.02,0x2a1a10,35+i*.48,1.2,51.9]);
   L.push([1.5,2.4,.08,0x8a2a3a,38.9,1.2,56.6],[1.5,.08,.4,0x9aa3ad,38.9,2.45,56.4],[.06,1.9,1,0xbfe8ff,27.4,1.2,53.4]);return L},
  sol:[[35.6,54.2,39.4,1.05,55],[28.4,56.1,34.1,2.4,56.6],[28.9,51,29.5,2.6,51.6],[30.7,51,31.3,2.6,51.6],[34.75,51.4,36.25,.9,52.4],[39.2,51,40,1.9,53.4]]}];
function shopOpen(sp){const h=hourNow();return sp.o[1]>24?(h>=sp.o[0]||h<sp.o[1]-24):(h>=sp.o[0]&&h<sp.o[1])}
function clothShop(sp){const G=['👔','옷가게 사장님'],P={suit:15000,shoes:5000,brief:4000,track:9000,dobok:12000,hawaii:8000};S.own=S.own||{};
 const ch=Object.keys(P).map(k=>S.own[k]?[`${OWN_N[k]} — ${(SETS[k]?S.wear.top===k:({shoes:S.wear.feet==='shoes',brief:S.wear.bag==='brief'})[k])?(k==='brief'?'내려놓기':'벗기'):(k==='brief'?'손에 들기':'입어 보기')}${SETFX[k]?' · '+SETFX[k].replace(/^\S+\s/,''):''}`,()=>{wearToggle(k);clothShop(sp)}]:[`${OWN_N[k]} ${P[k].toLocaleString()}원${SETFX[k]?' · '+SETFX[k].replace(/^\S+\s/,''):''}`,()=>{if(S.money<P[k]){B.tip('💰 돈이 모자라요…',1400);return}S.money-=P[k];S.own[k]=1;sfx('pay');drawHud();saveS();getPop(OWN_N[k].split(' ')[0],OWN_N[k].replace(/^\S+\s/,''),'구입!');wearToggle(k);setTimeout(()=>clothShop(sp),300)}]);
 ch.push(['그냥 둘러볼게요',null]);
 say(null,[[...G,(suited()?'오~ 완벽해요! 어디 대기업 면접 보러 가는 분 같아요.':naked()?'어, 어서 오세요…? (런닝 차림을 보고 눈이 커진다) 그, 그래도 손님은 손님이죠! 정장 한 벌 맞춰 드릴까요?':'어서 오세요! 정장 · 구두 · 서류가방은 직장인 필수품이고요, 트레이닝복 · 도복 · 하와이안 셔츠는 입으면 몸이 달라져요!')+` (가진 돈 ${S.money.toLocaleString()}원)`,ch]])}
function shopMenu(sp){if(sp.id==='cloth'&&wanted()<2&&shopOpen(sp)){clothShop(sp);return}const KN_=(sp.kn||'🧑 점원'),KI_=KN_.split(' ')[0],KM_=KN_.replace(/^\S+\s/,'');if(wanted()>=2&&sp.id!=='bank'){say(null,[['😨',KM_,'다, 당신… 뉴스에 나온 그 사람이잖아요…!'],[KI_,KM_,'나가요! 당장 안 나가면 경찰 부를 거예요!'],['🙂','나',`(수배 ★${wanted()}… 이 상태론 가게에서 안 받아 줘. 할렘에 숨어 지내거나 시간이 지나 수배가 ★1 이하로 내려가면 다시 오자)`]]);if(Math.random()<.5)addWanted(0,'');return}if(!shopOpen(sp)){say(null,[['🔒',sp.n.replace(/^\S+\s/,''),`문이 잠겨 있어요. 유리문에 「영업 시간 ${sp.hr}시」 안내가 붙어 있어요.`]]);return}
 if(sp.id==='bank'){say(null,[['🏧','ATM','카드를 넣어 주세요… (삑)'],['🙂','나','…카드가 없는데요.'],['🏧','ATM',`잔액 조회 불가. 현금 ${S.money.toLocaleString()}원은 주머니 속에 안전하게 보관 중이시네요. (농담하는 ATM이에요)`]]);return}
 const G=[sp.n.split(' ')[0],sp.kn.replace(/^\S+\s/,'')];
 say(null,[[...G,sp.talk+` (가진 돈 ${S.money.toLocaleString()}원)`,[...sp.menu.map(([k,p])=>[`${ITEMS[k].ic} ${ITEMS[k].n} ${p.toLocaleString()}원`,()=>{if(S.money<p){B.tip('💰 돈이 모자라요…',1400);return}if(addItem(k,1,true)){S.money-=p;sfx('pay');drawBar();drawHud();saveS()}}]),['그냥 둘러볼게요',null]]]])}
function shopTick(){const nk=PZ&&PZ.userData.nightK||0,dark=nk>.45;for(const sp of SHOP2){const o=shopOpen(sp);if(sp.kg)sp.kg.visible=o;if(sp.sOpen){sp.sOpen.visible=o;sp.sClose.visible=!o}if(sp.ceil)sp.ceil.color.setHex(o?0xfff6e0:0x2a2a2e);if(sp.sgn)sp.sgn.material.color.setHex(o||!dark?0xffffff:0x2e2e34);const off=!o&&dark;if(sp.off!==off){sp.off=off;if(sp.fm)sp.fm.color.setHex(off?0x24242a:sp.floor);if(sp.wm)sp.wm.color.setHex(off?0x26262c:sp.wall);if(sp.pm){const ms=Array.isArray(sp.pm.material)?sp.pm.material:[sp.pm.material];ms.forEach(m=>{if(m.color)m.color.setHex(off?0x303036:0xffffff)})}}}}
// 💡 실내 천장등 — 밤에 영업 중인 가게 · 편의점 · 파출소 안을 밝힘 (가까운 곳 3곳에 실내등 배치)
const INL=[];function inLights(){if(!PZ)return;if(!INL.length){for(let i=0;i<3;i++){const l=new THREE.PointLight(0xfff2dc,0,13,1.2);l.userData.dyn=1;PZ.add(l);INL.push(l)}}
 const nk=PZ.userData.nightK||0,we=Math.max(0,Math.min(1,(nk-.25)/.35));const C=[];if(we>0&&pl.y<50){for(const sp of SHOP2)if(shopOpen(sp))C.push([X((sp.x[0]+sp.x[1])/2),53.4,1.9]);C.push([X(-34),-3,2.0],[X(-34),4,1.6],[X(-36.7),15.2,1.8],[X(-36.7),21,1.6])}
 C.forEach(c=>c.d=Math.hypot(c[0]-pl.x,c[1]-pl.z));C.sort((a,b)=>a.d-b.d);INL.forEach((l,i)=>{const c=C[i];if(c&&c.d<48){l.position.set(c[0],3.9,c[1]);l.intensity=c[2]*we}else l.intensity=0})}
function shopDoors(dt){for(const sp of SHOP2){if(!sp.doors)continue;const o=shopOpen(sp),nd=Math.hypot(pl.x-X(sp.door),pl.z-50)<3.2&&!DRV;if(nd&&pl.z>50.15)sp.exitOK=1;if(!nd||pl.z<48.9)sp.exitOK=0;const tg=(o||pl.z>50.1||sp.exitOK)&&nd?.82:0;
  for(const d of sp.doors){const c=(d.userData.o||0)+(tg-(d.userData.o||0))*Math.min(1,dt*7);d.userData.o=c;d.position.x=d.userData.x0+d.userData.dir*c;if(d.userData.sol)d.userData.sol.off=c>.6}
  if(nd&&!o&&pl.z<50&&!sp.tp){sp.tp=1;B.tip(`🔒 ${sp.n} — 문이 잠겨 있어요 · 영업시간 ${sp.hr}`,1800)}if(!nd)sp.tp=0;if(nd&&o&&!sp.snd){sp.snd=1;nz(.3,700,500,1,.03)}if(!nd)sp.snd=0}}
function carTick(dt){sigTick(dt);const ph=sigPh();
 for(const c of pCars){if(c.mode){turnTick(c,dt);continue}
  if(c.dir>0&&!c.tdec&&c.x>X(10)&&c.x<X(30)){c.tdec=1;c.turn=c.len<6&&Math.random()<.45}if(c.x<X(0)||c.x>X(70))c.tdec=0;
  const fr0=c.x+c.dir*c.len/2,red=ph!=='A'&&(c.dir>0?fr0>X(35)&&fr0<X(43.2):fr0<X(67)&&fr0>X(58.8));
  if(c.dir>0&&c.turn&&!red&&fr0>=X(43.5)&&c.x<X(46)){c.mode='L';c.tt=0;c.x0=c.x;c.v=Math.max(c.v,4);turnTick(c,dt);continue}const ahead=(pl.x-c.x)*c.dir,front=c.len/2+5,inLane=Math.abs(pl.z-c.z)<1.7&&ahead>0&&ahead<front+(DRV?3:0)&&pl.y<1.5;let blocked=inLane||c.hold||red;
  for(const o of pCars)if(o!==c&&!o.mode&&o.z===c.z){const a=(o.x-c.x)*c.dir;if(a>0&&a<(o.len+c.len)/2+2.2)blocked=true}
  if(POL&&polCar.g.visible&&Math.abs(polCar.g.position.z-c.z)<1.8){const a=(polCar.g.position.x-c.x)*c.dir;if(a>0&&a<c.len/2+5)blocked=true}
  c.v+=((blocked?0:c.sp)-c.v)*Math.min(1,dt*(blocked?4:1.2));c.x+=c.v*c.dir*dt*1.3;if(c.x>X(250))c.x=X(-250);if(c.x<X(-250))c.x=X(250);c.m.position.set(c.x,0,c.z);c.m.rotation.y=c.dir>0?Math.PI/2:-Math.PI/2;c.m.visible=Math.abs(c.x-OX)<249;
  if(inLane&&c.v<1){c.bt+=dt;if(c.bt>1&&!c.honk){c.honk=1;B.tone('square',420,420,.25,.04);B.tone('square',420,420,.25,.04,.35)}if(c.bt>2.6&&!c.cursed){c.cursed=1;c.angry=Math.max(c.angry||0,1);B.tone('square',380,380,.5,.05);B.tip(CURSE[Math.random()*CURSE.length|0]+(DRV?'':' — 비켜 주거나, 운전석으로 가서 X로 따질 수도 있어요'),3000);if(!c.bub){c.bub=iconTag('🤬');c.bub.scale.set(.9,.9,1);c.bub.position.set(0,c.len>6?3.9:2.4,0);c.m.add(c.bub)}c.bub.visible=true}}
  else if(!c.hold){c.bt=Math.max(0,c.bt-dt*.5);if(c.bt<=0){c.honk=0;c.cursed=0;c.arg=0;if(c.bub)c.bub.visible=false}}}
 carDay();{const fe=$('p4fuel');if(fe){fe.hidden=!DRV;if(DRV){const f=Math.ceil(DRV.fuel==null?100:DRV.fuel);fe.innerHTML=`⛽ <b style="display:inline-block;width:${f*.8}px;height:8px;background:${f<20?'#ff4040':'#ffd23a'};border-radius:3px;vertical-align:middle"></b> ${f}% · ${Math.abs(DRV.sp*3.6)|0}km/h`}}}
 // 키 꽂힌 차 힌트
 const kc=pkCars.find(p=>p.key);if(kc&&!DRV&&!kc.hinted&&Math.hypot(pl.x-kc.x,pl.z-kc.z)<3.2){kc.hinted=1;B.tip('🔑 어…? 저 차, 키가 꽂혀 있는 것 같은데?',2400)}
 if(DF)dfTick(dt);if(POL)polTick(dt);reactTick(dt);
 if(DRV){const v=DRV.v;DRV.g.position.set(pl.x,0,pl.z);DRV.g.rotation.y=pl.ry;if(Math.abs(DRV.sp)>2&&(carTick.e=(carTick.e||0)+dt)>.12){carTick.e=0;B.tone('sawtooth',60+Math.abs(DRV.sp)*4,55+Math.abs(DRV.sp)*4,.13,.012)}
  if(Math.abs(DRV.sp)>4){for(const n of NPCS){if(!n.pz||n.here===false||/^b\d$/.test(n.id))continue;if(Math.hypot(n.x-pl.x,n.z-pl.z)<1.9&&!n.hitCar){n.hitCar=1;setTimeout(()=>n.hitCar=0,2000);n.x+=Math.sin(pl.ry)*1.8;n.z+=Math.cos(pl.ry)*1.8;sfx('thud');B.tip(`😱 ${n.name.replace(/^\S+\s/,'')}: “으악!! 사람 살려!”`,1600);addWanted(1,'차량 사고');if(!POL)startPol('🚨 차량에 사람이 치였어요! 경찰차 출동!')}}}
  if(Math.abs(DRV.sp)>4)for(const w of PW){if(Math.hypot(w.x-pl.x,w.z-pl.z)<1.9){w.x+=Math.sin(pl.ry)*2.2;w.z+=Math.cos(pl.ry)*2.2;w.sp=(w.sp||1.5)*2.5;sfx('thud');B.tip('😱 “으악! 사람 치겠어!!”',1500);if(!w.hitW){w.hitW=1;addWanted(1,'뺑소니')}if(!POL)startPol('🚨 난폭 운전 신고! 경찰차가 출동했어요')}}}}
function carCands(cand){if(S.zone!=='plaza')return;
 if(DRV){cand.push({x:pl.x,y:pl.y,z:pl.z,r:9,pri:9,label:'🚪 차에서 내리기',pickup:1,fn:()=>exitCar()});return}
 for(const pc of pkCars){const dz=Math.cos(pc.ry),dx=Math.sin(pc.ry),sx=-dz,sz=dx;for(const sd of[1,-1]){const px=pc.x+sx*1.35*sd+dx*.3,pz=pc.z+sz*1.35*sd+dz*.3;cand.push({x:px,y:0,z:pz,r:1.5,pri:2,pickup:1,nohl:1,label:pc.key?'🔑 차 문 열고 타기':'🚗 차 문 열어 보기',fn:()=>tryCar(pc)})}}
 for(const c of pCars){if(c.v>.6||!c.cursed)continue;const sd=c.dir>0?1:-1;cand.push({x:c.x+c.dir*(c.len>6?3.6:.2),y:0,z:c.z+sd*1.35,r:1.6,pri:4,pickup:1,label:'😤 운전자에게 따지기',fn:()=>argue(c)})}}
function argue(c){c.arg++;c.bt=Math.max(c.bt,3);const L=[[`🙂 “차도에 선 건 미안한데, 말은 좀 곱게 하시죠!”`,'🤬 “뭐? 어디서 훈계야! 바쁘니까 비켜!”'],['🙂 “아저씨, 사과부터 하세요!”','🤬 “허, 이게 진짜… 내려서 한판 붙어 볼래?!”'],['🙂 “내리시든가요!”','🤬 “좋아, 내린다!!” (쾅! 차 문이 열려요)']][Math.min(2,c.arg-1)];
 B.tip(L[0],1400);setTimeout(()=>B.tip(L[1],2200),1300);if(c.arg>=3)setTimeout(()=>driverOut(c),2400)}
function driverOut(c){if(DF)return;c.hold=true;if(c.v.dm)c.v.dm.visible=false;const sd=c.dir>0?1:-1,g=mkPerson(randLook());PZ.add(g);DF={g,c,x:c.x+c.dir*.3,z:c.z+sd*1.3,ry:0,hp:4,atk:1,wind:0,ph:0,kind:'driver',nm:'운전자'};
 const w=iconTag('❗');w.position.y=2.5;w.visible=false;g.add(w);DF.warn=w;B.tip('😠 화난 운전자가 차에서 내렸어요! 무기로 맞서거나, 멀리 도망쳐요',2600);sfx('busted')}
function dfEnd(win){const d=DF;if(!d)return;if(d.ht&&NP.hb){NP.hb.fightOff=0;enemyBar(null)}if(d.kind==='hzboss'){hzBossEnd(d);return}PZ.remove(d.g);if(d.npc){d.npc.duel=0}if(d.c){if(d.c.v.dm)d.c.v.dm.visible=true;d.c.hold=false;d.c.arg=0;d.c.cursed=0;d.c.bt=0;if(d.c.bub)d.c.bub.visible=false;if(win)d.c.sp*=1.6}DF=null}
const gyAt=(x,z)=>{if(CS.in)return CS.Y;if(DR.in)return DR.DY;if(HT.in){const r=htRoomAt(x,z);if(r)return 90}if(PIT.in&&x-OX>71&&x-OX<101&&z>-35&&z<-9)return inRingXZ(x,z)?60.7:60;const lx=x-OX,ax=Math.abs(lx),az=Math.abs(z);if(z>42&&z<50&&ax<44)return .12;if(ax<30&&az<30&&(ax>26||az>26))return .12;if(ax<19.5&&az<19.5&&(ax>17||az>17))return .12;if(z<-30&&z>-34&&lx>-19.5&&lx<46)return .12;if(z<=-34&&z>-46&&((lx>-19.5&&lx<-14)||(lx>14&&lx<16)))return .12;if(z<=-34&&z>-37.3&&lx>16&&lx<46)return .12;if(z<-26&&z>=-30&&lx>=30&&lx<46)return .12;if((lx>-46&&lx<-30&&z>-26&&z<30)||(lx>42&&lx<46&&z>-26&&z<30))return .07;return 0};
// 🧱 벽 뚫림 방지 — 밀리거나 걸을 때 벽·건물 안으로 들어가지 않게 (축별로 미끄러짐)
function safeMove(o,mx,mz){const y=o.g&&o.g.position?o.g.position.y:(o.y||0),hit=(x,z)=>S.zone==='plaza'?boxHit(x,z,y+.15,y+1.5,.3):inSolid(x,y+1,z);if(!hit(o.x+mx,o.z+mz)){o.x+=mx;o.z+=mz;return}if(!hit(o.x+mx,o.z))o.x+=mx;else if(!hit(o.x,o.z+mz))o.z+=mz}
function reactT(o,dt){const T=o.fl0||.4,p=Math.max(0,Math.min(1,1-o.flinch/T)),hs=o.hs||1;
 if(o.big&&o.g&&!o.ko&&!o.thrown&&o.kind!=='hzboss'&&o.kind!=='b3'&&o.kind!=='boss'&&!o.mb){o.big=false;const T_=o.flinch;koTrip(o,'trip');o.flinch=Math.max(T_,1.5);return{rx:0,rz:0,y:0,arm:-.5,leg:0}}
 if(o.big){
  if(p<.3){const f=p/.3;if(o.kbx!=null)safeMove(o,o.kbx*3.2*dt,o.kbz*3.2*dt);return{rx:-1.45*f,rz:hs*.15*f,y:.35*Math.sin(f*Math.PI),arm:-2.4,leg:-.5}}
  if(p<.75)return{rx:-1.45,rz:hs*.15,y:0,arm:-2.8,leg:-.2};const f=(p-.75)/.25;return{rx:-1.45*(1-f),rz:hs*.15*(1-f),y:0,arm:-1.2*(1-f),leg:.6*(1-f)}}
 const h=Math.sin(Math.min(1,p*1.6)*Math.PI)*(p<.62?1:Math.max(0,1-(p-.62)/.38));if(o.kbx!=null&&p<.3){o.x+=o.kbx*1.4*dt;o.z+=o.kbz*1.4*dt}
 return{rx:-.38*h,rz:hs*.22*h,y:0,arm:-.4-.6*h,leg:.25*h}}
function reactPose(o,dt){const R_=reactT(o,dt);if(o.g){o.g.rotation.x=R_.rx;o.g.rotation.z=R_.rz}const h=Math.min(1,Math.abs(R_.rx)/.38);return o.big?{crx:-.2,sL:-2.4,sR:-2.4,eL:-.4,eR:-.4,hx:-.4,hL:-.4,kL:.6}:{crx:-.45*h,hx:-.45*h,hy:(o.hs||1)*.4*h,sL:-.5-.4*h,sR:-.5-.4*h,sLz:.4*h,sRz:.4*h,eL:-1.2*h,eR:-1.2*h,kL:.4*h,kR:.4*h}}
// 🎞️ 부드러운 전투 — 밀림은 속도로(감속하며 미끄러짐) · 맞는 순간 몸이 찌그러졌다 복원 · 적 동작은 보간해서 이어져요
const KBV=[];
// 💢 무한 경직 방지 — 연속으로 3번 맞으면 잠깐 슈퍼아머로 버티며 곧바로 반격해요
function armorHit(o,ws,fin){const t=performance.now()/1000;if(o.armT>t){o.flinch=.06;o.big=false;o.kvx=(o.kvx||0)*.25;o.kvz=(o.kvz||0)*.25;if(ws>0)o.wind=ws;return}
 o.hc=t-(o.hlt||0)<1.5?(o.hc||0)+1:1;o.hlt=t;if(o.hc>=3&&!fin){o.hc=0;o.armT=t+1.4;o.flinch=.12;o.big=false;o.atk=0;o.wind=Math.max(.32,(o.wt||.6)*.6);floatTxt(o.x,(o.g&&o.g.position?o.g.position.y:0)+2.3,o.z,'💢 반격!','#ff6a3a');B.tone('square',180,120,.12,.05)}}
function kbPush(o,mx,mz,noSq){o.kvx=(o.kvx||0)+mx*9;o.kvz=(o.kvz||0)+mz*9;if(!noSq)o.sqT=.16;if(KBV.indexOf(o)<0)KBV.push(o)}
function kbTick(dt){const f=Math.exp(-9*dt);for(let i=KBV.length-1;i>=0;i--){const o=KBV[i];if(o.kvx||o.kvz){safeMove(o,o.kvx*dt,o.kvz*dt);o.kvx*=f;o.kvz*=f;if(Math.abs(o.kvx)+Math.abs(o.kvz)<.06){o.kvx=0;o.kvz=0}}
  const g=o===pl?av:(o.g&&o.g.scale?o.g:null);if(g&&o.sqT>0){o.sqT-=dt;const b=g.userData.bs||(g.userData.bs=g.scale.x),q=Math.max(0,o.sqT)/.16,w=Math.sin(q*Math.PI);g.scale.set(b*(1+.07*w),b*(1-.09*w),b*(1+.07*w));if(o.sqT<=0)g.scale.setScalar(b)}
  if(!(o.kvx||o.kvz)&&!(o.sqT>0))KBV.splice(i,1)}}
function fighterTick(d,dt){if(d.thrown)return Math.hypot(pl.x-d.x,pl.z-d.z);const g=d.g,u=g.userData,J=[u.armR,u.armL,u.legL,u.legR],A=J.map(o=>o?o.rotation.x:0),rx=g.rotation.x,rz=g.rotation.z,ry0=g.rotation.y;
 const r=fighterTick0(d,dt),k=1-Math.exp(-(d.stk>0?36:d.flinch>0?22:15)*dt);J.forEach((o,i)=>{if(o)o.rotation.x=A[i]+(o.rotation.x-A[i])*k});
 g.rotation.x=rx+(g.rotation.x-rx)*k;g.rotation.z=rz+(g.rotation.z-rz)*k;g.rotation.y=lerpAng(ry0,g.rotation.y,1-Math.exp(-(d.stk>0?20:11)*dt));return r}
function fighterTick0(d,dt){const dx=pl.x-d.x,dz=pl.z-d.z,dd=Math.hypot(dx,dz);d.ry=Math.atan2(dx,dz);
 d.atk-=dt*(d.dd0<2.6?1.25:1);const u=d.g.userData;d.dd0=dd;if(d.flinch>0){d.flinch-=dt;d.wind=0;d.stk=0;d.warn.visible=false;const R_=reactT(d,dt);if(u.armR){u.armR.rotation.x=R_.arm;u.armL.rotation.x=R_.arm*.8;if(u.legL){u.legL.rotation.x=R_.leg;u.legR.rotation.x=-R_.leg*.5}}d.g.position.set(d.x,gyAt(d.x,d.z)+R_.y,d.z);d.g.rotation.y=d.ry;d.g.rotation.x=R_.rx;d.g.rotation.z=R_.rz;return dd}d.g.rotation.x=0;d.g.rotation.z=0;
 if(d.stk>0){d.stk-=dt;const q=1-d.stk/.24;if(u.armR){u.armR.rotation.x=-1.7;u.armL.rotation.x=-.6}d.g.rotation.x=.18*Math.sin(q*Math.PI);if(q<.5&&dd>.9)safeMove(d,dx/dd*2.2*dt,dz/dd*2.2*dt);d.g.position.set(d.x,gyAt(d.x,d.z),d.z);d.g.rotation.y=d.ry;return dd}
 if(d.wind>0){d.wind-=dt;d.warn.visible=true;if(u.armR){u.armR.rotation.x=.75+Math.sin(performance.now()/40)*.05;u.armL.rotation.x=-1.1}d.g.rotation.x=-.1;if(d.wind<=0){d.warn.visible=false;d.stk=.24;if(u.armR)u.armR.rotation.x=-1.7;d.atk=(d.cd||1.6)+Math.random()*.8;if(dd<(d.reach||1.8)&&!fading&&!pl.kneel){const r=d.dmg||[8,11];hurt(r[0]+Math.floor(Math.random()*(r[1]-r[0]+1)),`${d.ic||'👊'} ${d.nm||'운전자'}에게 맞았어요!`,d.kind||'driver');if(d.taser&&!pl.guard){pl.stun=Math.max(pl.stun||0,.7);floatTxt(pl.x,1.9,pl.z,'⚡ 찌릿!','#ffe060')}}}}
 else{d.warn.visible=false;if(dd>(d.reach?d.reach-.7:1.4)){const sp=(d.sp||3.4)*1.3,ox_=d.x,oz_=d.z;safeMove(d,dx/dd*sp*dt,dz/dd*sp*dt);{const mv=Math.hypot(d.x-ox_,d.z-oz_);if(mv<sp*dt*.25){d.blk=(d.blk||0)+dt;if(d.atk<=0&&dd<(d.reach||1.8)+.15&&!pl.kneel){d.wind=d.wt||.6;d.blk=0}else if(d.blk>.7&&dd>1.3){const h_=Math.min(dd-1.1,2.2);d.x+=dx/dd*h_;d.z+=dz/dd*h_;d.blk=0;try{smokeFx(d.x,gyAt(d.x,d.z),d.z,0x8a8a8a,.6)}catch(_){}}}else d.blk=0}const q0=Math.floor(d.ph/Math.PI);d.ph+=dt*9;if(Math.floor(d.ph/Math.PI)!==q0)try{a3step(d.x,gyAt(d.x,d.z),d.z,sp>3.6,1)}catch(_){}if(u.legL){const s=Math.sin(d.ph)*.6;u.legL.rotation.x=s;u.legR.rotation.x=-s;u.armL.rotation.x=-s*.7;u.armR.rotation.x=s*.7}}else if(d.atk<=0&&!pl.kneel)d.wind=d.wt||.6}
 d.g.position.set(d.x,gyAt(d.x,d.z),d.z);d.g.rotation.y=d.ry;return dd}
function dfTick(dt){if(DF.thrown)return;if(DF.kind==='b3'&&DF.frz<=0){b3Tick(DF,dt);return}if(DF.frz>0){DF.frz-=dt;const d=DF;if(!d.ko&&d.frz>20&&!VN&&!fading){d.nvn=(d.nvn||0)+dt;if(d.nvn>2.5){d.frz=0;d.nvn=0;if(PIT.cd&&!pl.kneel)PIT.cd=0}}else d.nvn=0;if(d.ko){if(!d.koA)d.koA=koDrop(d.g,{keep:1})||1;return}d.ry=Math.atan2(pl.x-d.x,pl.z-d.z);d.g.rotation.y=lerpAng(d.g.rotation.y,d.ry,Math.min(1,dt*8));return}if(DF.kind==='hzboss'){const d=DF,dd=hzbTick(d,dt);if(DF===d&&!d.ko&&!(d.frz>0)){const busy=d.wind>0||d.raise>0||d.stk>0||d.cmb>0||d.shout>0||d.charge||d.pull||d.smk>0;if(busy)d.idleT=0;else if(dd<3.4&&!pl.kneel&&!fading){d.idleT=(d.idleT||0)+dt;if(d.idleT>2.4){d.idleT=0;d.flinch=0;d.atk=0;d.wind=Math.min(d.wt||.6,.55);d.warn.visible=true;try{localStorage.setItem('bw_bdbg',JSON.stringify({k:d.k,t:Date.now(),sct:d.sct,atk:d.atk,fl:d.flinch,kn:pl.kneel,go:S.pz&&S.pz.go,v:'v416'}))}catch(_){}}}else d.idleT=0}if(DF===d&&!d.ko&&!d.thrown&&!(d.cmb>0)){const sx=d.x-pl.x,sz=d.z-pl.z,sd=Math.hypot(sx,sz);if(sd<.95&&Math.abs(d.g.position.y-pl.y)<1.5){const k_=(.95-sd)*Math.min(1,dt*12);if(sd>.01)safeMove(d,sx/sd*k_,sz/sd*k_);else safeMove(d,.3,0);d.g.position.x=d.x;d.g.position.z=d.z}}if(DF===d&&(dd>26||S.zone!=='plaza')){B.tip(`${HZB[d.k].ic} ${HZB[d.k].nm}: “도망이냐? …다음엔 끝까지 상대해라.”`,2400);hzBossEnd(d);saveS()}return}if(DF.mb&&mbTick(DF,dt))return;const d=DF,dd=d.kind==='boss'?bossTick(d,dt):d.pb?pbTick(d,dt):fighterTick(d,dt);if(d.kind==='boss'&&(dd>22||S.zone!=='plaza')){B.tip('⛓️ 쇠사슬: “겁쟁이… 다음 밤에 다시 보자.”',2400);const s=BS();s.boss='due';s.bossN=ND()+1;dfEnd(0);gruntsClear();saveS();return}if(!d.pit&&!d.mb&&!d.b3d&&(dd>(d.kind==='police'?24:16)||S.zone!=='plaza')){B.tip(d.kind==='police'?'🏃 경찰관을 따돌렸어요… 하지만 수배는 그대로예요':d.c?'😤 운전자: “흥, 도망가긴! 다음엔 조심해!” — 차로 돌아갔어요':'😤 깡패: “쳇, 도망가긴. 운 좋은 줄 알아!”',2200);if(d.kind==='police')addWanted(1,'경찰 도주');dfEnd(0)}}
function dfHit(dmg){const d=DF;reactHit(d,dmg);if(d.pb){pbHit(d,dmg);return}if(d.kind==='b3'){b3Hit(d,dmg);return}if(d.kind==='boss'){bossHit(d,dmg);return}if(d.kind==='hzboss'){hzBossHit(d,dmg);return}if(d.mb&&d.stance>0){const fx=Math.sin(d.g.rotation.y),fz=Math.cos(d.g.rotation.y),px=pl.x-d.x,pz=pl.z-d.z,pd=Math.hypot(px,pz)||1;if((fx*px+fz*pz)/pd>.2){d.flinch=0;d.kvx=d.kvz=0;hitSpark(d.x,d.g.position.y+1.3,d.z,0xdfe8ff);B.tone('triangle',1800,1400,.08,.05);floatTxt(d.x,d.g.position.y+2.2,d.z,'막았다!','#dfe8ff');B.tip('🍽️ 은쟁반에 막혔어요 — 옆이나 뒤로 돌아가서 쳐요!',1100);return}}d.hp-=dmg;d.atk=Math.max(d.atk,.9);
 if(d.hp<=0&&d.kind==='police'){policeKO(d);return}
 if(d.mb){mbHit(d,dmg);return}if(d.ht&&d.hp<=0){htBouncerWin(d);return}if(d.ht){enemyBar(d);return}if(d.pit&&d.hp<=0){if(!d.ko)pitWin(d);return}if(d.pit){B.tip(`${d.ic} ${d.nm} — ${'❤'.repeat(Math.max(0,Math.ceil(d.hp)))}`,800);return}
 if(d.hp<=0){B.tip(d.c?'😵 운전자: “아이고, 알았어 알았어! 내가 잘못했어요!” — 허겁지겁 차를 몰고 달아났어요':`😵 ${d.nm||'깡패'}: “크윽… 오늘은 이쯤 해 두지!” — 비틀거리며 물러났어요`,2800);S.sk.run=(S.sk.run||0)+10;if(!d.c&&!d.civ){S.money+=200;floatTxt(d.x,1.6,d.z,'+200원','#ffd23a')}if(d.hz){const h_=hzS();if(d.nm==='망보는 놈')h_.toll=dayIdx();setTimeout(()=>hzRep(d.nm==='망보는 놈'?12:8,'할렘에서 한 판 이겼다'),400)}dfEnd(1)}else B.tip(`🥊 ${d.nm||'화난 운전자'} — ${'❤'.repeat(Math.max(0,d.hp))}`,900)}
function carBash(W){if(S.zone!=='plaza')return false;const fx=Math.sin(pl.ry),fz=Math.cos(pl.ry);
 for(const c of pCars){const px=pl.x+fx*W.r*.7,pz=pl.z+fz*W.r*.7;if(Math.abs(px-c.x)<c.len/2+.3&&Math.abs(pz-c.z)<1.3){if(!a3hit(c.x,0,c.z,A3.wk,false,'car')){sfx('thud');B.tone('square',220,140,.15,.06)}B.tip('💥 쾅! 차를 내리쳤어요 — 🤬 “내 차에 뭐 하는 거야!!”',2200);c.cursed=1;c.bt=3;if(!DF)setTimeout(()=>driverOut(c),700);return true}}
 for(const pc of pkCars){if(pc===DRV)continue;const px=pl.x+fx*W.r*.7,pz=pl.z+fz*W.r*.7;if(px>pc.sol.x0-.2&&px<pc.sol.x1+.2&&pz>pc.sol.z0-.2&&pz<pc.sol.z1+.2){if(!a3hit(pc.x,0,pc.z,A3.wk,false,'car')){sfx('thud');B.tone('square',220,140,.15,.06)}B.tip('💥 쾅! 삐용삐용— 도난 경보가 울려요!',2200);if(!POL)startPol('🚨 차량 파손 신고! 경찰차가 출동했어요');return true}}return false}
function carDay(){const d=dayIdx();for(const pc of pkCars)if(pc.key&&pc.day!==d&&pc!==DRV){pc.day=d;pc.fuel=100;pc.g.visible=true;pc.sold=0;pc.ghost=0;pc.sol.off=false;pc.x=pc.home[0];pc.z=pc.home[1];pc.ry=Math.PI/2;pc.g.position.set(pc.x,0,pc.z);pc.g.rotation.y=pc.ry;const c=pc.v;pc.sol.x0=pc.x-c.len/2;pc.sol.x1=pc.x+c.len/2;pc.sol.z0=pc.z-c.w/2;pc.sol.z1=pc.z+c.w/2;pc.sol.off=false}}
function tryCar(pc){if(pc.sold&&pc.sold===dayIdx()+1){return}if(pc.ghost){pc.ghost=0}if(!pc.key){sfx('door');B.tip('🔒 잠겨 있어요… 창문 너머로 보니 키도 없네요',1800);return}
 if(pc.fuel==null)pc.fuel=100;if(pc.fuel<=0){sfx('door');B.tip('⛽ 기름이 바닥났어요… 내일이면 주인이 다시 채워 놓겠지',2000);return}
 sfx('door');B.tone('square',300,300,.06,.03);pc.taken=1;DRV=pc;pc.sp=0;pc.sol.off=true;pl.x=pc.x;pl.z=pc.z;pl.ry=pc.ry;pl.pose=null;pl.act=null;
 B.tip(`🚗 부릉— 시동! 조이스틱 운전 · ZR 가속 · X로 내리기 · ⛽ ${Math.ceil(pc.fuel)}%`,3200)}
function exitCar(){const pc=DRV;if(!pc)return;if(Math.abs(pc.sp)>2){B.tip('🛑 일단 멈춰야 내릴 수 있어요',1200);return}DRV=null;sfx('door');
 pc.x=pl.x;pc.z=pl.z;pc.ry=pl.ry;const c=Math.abs(Math.cos(pc.ry)),s=Math.abs(Math.sin(pc.ry)),hx=c*pc.v.w/2+s*pc.v.len/2,hz=s*pc.v.w/2+c*pc.v.len/2;
 pc.sol.x0=pc.x-hx;pc.sol.x1=pc.x+hx;pc.sol.z0=pc.z-hz;pc.sol.z1=pc.z+hz;
 const sx=-Math.cos(pc.ry),sz=Math.sin(pc.ry),fx=Math.sin(pc.ry),fz=Math.cos(pc.ry),W=pc.v.w/2+.6,Lh=pc.v.len/2+.7,y0=gyAt(pc.x,pc.z);let spot=null;
 const freeN=(x,z)=>{let n=0;for(let k=0;k<8;k++){const a=k*Math.PI/4;if(!boxHit(x+Math.sin(a)*1.1,z+Math.cos(a)*1.1,y0+.05,y0+1.6,.3))n++}return n};let alt=null;
 for(const[a,b]of[[sx*W,sz*W],[-sx*W,-sz*W],[sx*(W+.8),sz*(W+.8)],[-sx*(W+.8),-sz*(W+.8)],[-fx*Lh,-fz*Lh],[fx*Lh,fz*Lh]]){const x=pc.x+a,z=pc.z+b;if(!boxHit(x,z,y0+.05,y0+1.6,.3)){if(freeN(x,z)>=3){spot=[x,z];break}if(!alt)alt=[x,z]}}if(!spot)spot=alt;
 if(!spot){DRV=pc;pc.sol.off=true;B.tip('🚪 문을 열 공간이 없어요 — 조금 움직여서 내려요',1600);return}
 pc.sol.off=false;pl.x=spot[0];pl.z=spot[1];pl.y=y0;pl.vy=0;pl.act=null;B.tip('🚪 차에서 내렸어요',1200);
 const lx=pc.x-OX;if(pc.sol.x1>X(85.6)&&pc.sol.x0<X(92.4)&&pc.sol.z1>2.6&&pc.sol.z0<5.4){pc.sol.off=true;pc.ghost=1}
 if(lx>80.5&&lx<99.5&&pc.z>4.6&&pc.z<23&&hzS().bw&&hzS().bw.press&&pc.key)setTimeout(()=>{if(!DRV)pressCarDeal(pc)},450)}
// 🔨 v431: 프레스를 꺾은 뒤 — 훔친 차를 고철장 안에서 내리면 차값 흥정
function pressCarDeal(pc){const d=dayIdx(),G=['🔨','프레스'];if(pc.sold===d+1)return;const base=Math.round((2800+(pc.v.len||4)*450)/100)*100;if(pc.offerD!==d){pc.offerD=d;pc.offer=base;pc.hag=0}
 const sell=p=>{S.money+=p;pc.sold=d+1;pc.g.visible=false;pc.sol.off=true;const hadStar=S.star>0;if(hadStar)S.star=S.star-1;sfx('pay');SHK=.25;B.tone('square',90,50,.5,.08);drawHud&&drawHud();saveS();setTimeout(()=>{getPop('🔩','차 처분 완료',`+${p.toLocaleString()}원 · 프레스가 압축기로 납작하게!`);B.tip('🔩 쿵— 콰직! 차가 압축기 속으로 사라졌어요'+(hadStar?' · 수배 흔적도 줄었어요':''),2600)},300)};
 const ch=()=>[[`💰 ${pc.offer.toLocaleString()}원에 판다`,()=>{say(null,[[...G,'거래 끝. 번호판이든 뭐든 흔적도 안 남는다.']]);sell(pc.offer)}],...(pc.hag<2?[['🗣️ 값을 더 쳐 달라고 흥정한다',()=>{pc.hag++;const ok=Math.random()<(pc.hag===1?.6:.35);if(ok){pc.offer=Math.round(pc.offer*(1.15+Math.random()*.15)/100)*100;say(null,[[...G,pc.hag===1?'…쳇, 날 이긴 놈이니 봐준다. 이 정도면 됐지?':'욕심이 끝이 없군. 이게 마지막이다.',ch()]])}else{pc.offer=Math.round(pc.offer*.85/100)*100;pc.hag=2;say(null,[[...G,'까불지 마라. 기분 상했으니 값은 더 깎는다. 싫으면 끌고 나가.',ch()]])}}]]:[]),['🚗 안 판다 (차 끌고 나가기)',()=>say(null,[[...G,'맘대로 해. 마음 바뀌면 다시 끌고 와.']])]];
 say(null,[[...G,`오, 네놈이군. 흠… 굴러는 가겠어. 이 깡통, ${pc.offer.toLocaleString()}원 쳐주지. 어디서 났는지는 안 물어.`,ch()]])}
function driveStep(dt,K,j,yaw){const pc=DRV;let f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-j.y,s=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+j.x;const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}
 const dx=-Math.sin(yaw)*f+Math.cos(yaw)*s,dz=-Math.cos(yaw)*f-Math.sin(yaw)*s,mag=Math.hypot(dx,dz),hx=Math.sin(pl.ry),hz=Math.cos(pl.ry),dot=mag>.1?(dx*hx+dz*hz)/mag:0;
 const max=pc.fuel<=0?0:pl.run?24.7:16.9;let tgt=0;if(mag>.15){if(dot<-.55&&pc.sp<2)tgt=-5*mag;else{tgt=max*mag*(dot<0?.4:1);const ta=Math.atan2(dx,dz);pl.ry=lerpAng(pl.ry,ta,Math.min(1,dt*(1.2+Math.min(1,Math.abs(pc.sp)/6)*1.6)))}}
 pc.sp+=(tgt-pc.sp)*Math.min(1,dt*(Math.abs(tgt)<Math.abs(pc.sp)?2.6:1.1));
 const hx2=Math.sin(pl.ry),hz2=Math.cos(pl.ry),nx=pl.x+hx2*pc.sp*dt,nz=pl.z+hz2*pc.sp*dt,fr=Math.sign(pc.sp||1)*pc.v.len/2;
 const pit=(x,z)=>x-OX>-25.8&&x-OX<-18.4&&z>43.4&&z<48.6,hit=(x,z)=>pit(x,z)||pit(x+hx2*fr,z+hz2*fr)||boxHit(x,z,pl.y,pl.y+1.4,.3)||boxHit(x+hx2*fr,z+hz2*fr,pl.y,pl.y+1.4,.3);
 if(!hit(nx,nz)){pl.x=nx;pl.z=nz}else{if(Math.abs(pc.sp)>6){sfx('thud');B.tone('square',140,80,.2,.07);if(Math.abs(pc.sp)>11)hurt(4,'💥 쾅! 부딪혔어요')}pc.sp*=-.25}
 pc.fuel=Math.max(0,(pc.fuel==null?100:pc.fuel)-Math.abs(pc.sp)*dt*.06);if(pc.fuel<=0&&!pc.empty){pc.empty=1;B.tip('⛽ 털털털… 기름이 다 떨어졌어요! 차가 멈춰요 (X로 내리기)',2600)}if(pc.fuel<=0)pc.sp*=Math.max(0,1-dt*3);else pc.empty=0;
 pl.moving=Math.abs(pc.sp)>.5?1:0}
function startPol(msg){if(POL)return;const z=pl.z>0?38.5:-34,x=pl.x>OX?X(-43):X(43);POL={t:0,caught:0,lost:0,sp:0};polCar.g.position.set(x,0,z);polCar.g.rotation.y=x<OX?Math.PI/2:-Math.PI/2;polCar.g.visible=true;busted(null,'🚨 추격 시작!',msg);sfx('siren')}
function polTick(dt){const g=polCar.g,P_=POL;P_.t+=dt;const dx=pl.x-g.position.x,dz=pl.z-g.position.z,d=Math.hypot(dx,dz);
 const ta=Math.atan2(dx,dz);g.rotation.y=lerpAng(g.rotation.y,ta,Math.min(1,dt*2.4));const tsp=DRV?13.5:8.5;P_.sp+=(tsp-P_.sp)*Math.min(1,dt*1.2);
 if(d>2.6){g.position.x=clamp(g.position.x+Math.sin(g.rotation.y)*P_.sp*dt,X(-43),X(56.4));g.position.z=clamp(g.position.z+Math.cos(g.rotation.y)*P_.sp*dt,-43,49.4)}
 const ph=(performance.now()/180|0)%2;polCar.lb[0].visible=!!ph;polCar.lb[1].visible=!ph;if((polTick.s=(polTick.s||0)+dt)>.45){polTick.s=0;if(d<45)B.tone('sine',ph?960:720,ph?720:960,.4,.025)}
 if(d<3.3){P_.caught+=dt;if(P_.caught>1){polEnd();if(DRV){const pc=DRV;DRV=null;pc.sol.off=false;pc.x=pc.home[0];pc.z=pc.home[1];pc.ry=Math.PI/2;pc.g.position.set(pc.x,0,pc.z);pc.g.rotation.y=pc.ry;const c=pc.v;pc.sol.x0=pc.x-c.len/2;pc.sol.x1=pc.x+c.len/2;pc.sol.z0=pc.z-c.w/2;pc.sol.z1=pc.z+c.w/2;pc.taken=0}
   if((S.pz.wt||0)>=5)spawnSwat();else{const n=NP.po;policeDuel(n,{x:g.position.x,z:g.position.z})}return}}else P_.caught=Math.max(0,P_.caught-dt);
 if(d>30||(!DRV&&(pzLoc().includes('편의점')||pzLoc().includes('로비')))){P_.lost+=dt;if(P_.lost>6){B.tip('😮‍💨 경찰차를 따돌렸어요!',2400);polEnd()}}else P_.lost=0}
function polEnd(){POL=null;polCar.g.visible=false}
/* --- 🚚 새벽 3시 냉동 트럭 — 배수로 출발 → 03:20 할렘 고철장 앞 정차 → 지하차도 공사장 (뒤에 몰래 매달리기) --- */
const TRK={ph:'none'},TPATH=[[118.7,-33],[118.7,-1.6],[90.6,-1.6]],TOUT=[[61,-1.6],[53.6,-1.6],[53.6,-38]];
const nightKey=()=>Math.floor(((S.t||0)-6*60)/1440);
let trkDrv=null,trkInt=null;
function trkRear(){return{x:TRK.x-Math.sin(TRK.ry)*3.25,z:TRK.z-Math.cos(TRK.ry)*3.25}}
function trkSetup(){if(trkDrv||!PZ)return;trkDrv=mkPerson({skin:0xd8a27a,hair:0x222222,hs:'short',top:0x2a3a4a,topStyle:'coat',bot:0x22262e,shoe:0x111111,cap:0xe8e8e8,sd:177});const tg=nameTag('🚚 냉동트럭 운전수','#9fe8ff');tg.position.y=2.15;trkDrv.add(tg);trkDrv.visible=false;trkDrv.userData.dyn=1;PZ.add(trkDrv);
 trkInt=interact(0,0,0,2.6,'🧗 뒷범퍼 손잡이 잡고 매달리기',()=>trkHang(),{pz:1,pri:9,cond:()=>TRK.ph==='stop'&&!TRK.spot&&!TRK.hang});
 const hm=new THREE.Sprite(new THREE.SpriteMaterial({map:cvTex(64,64,c=>{c.fillStyle='#ffd23a';c.beginPath();c.moveTo(32,60);c.lineTo(10,30);c.lineTo(22,30);c.lineTo(22,4);c.lineTo(42,4);c.lineTo(42,30);c.lineTo(54,30);c.closePath();c.fill();c.strokeStyle='#1a1a1a';c.lineWidth=3;c.stroke()}),transparent:true,depthTest:false}));hm.scale.set(.55,.55,1);hm.visible=false;hm.renderOrder=9;PZ.add(hm);TRK.hm=hm}
function trkPush(){if(!truck||!truck.visible||TRK.hang||DRV)return;const s_=Math.sin(TRK.ry),c_=Math.cos(TRK.ry),dx=pl.x-TRK.x,dz=pl.z-TRK.z,lz=dx*s_+dz*c_,lx=dx*c_-dz*s_,r=.32,X0=-1.22-r,X1=1.22+r,Z0=-2.82-r,Z1=4.22+r;if(pl.y>2.7||lx<=X0||lx>=X1||lz<=Z0||lz>=Z1)return;
 const pen=[[lx-X0,-1,0],[X1-lx,1,0],[lz-Z0,0,-1],[Z1-lz,0,1]].sort((a,b)=>a[0]-b[0])[0];let nlx=lx,nlz=lz;if(pen[1])nlx=pen[1]<0?X0:X1;else nlz=pen[2]<0?Z0:Z1;pl.x=TRK.x+nlx*c_+nlz*s_;pl.z=TRK.z-nlx*s_+nlz*c_;
 if(TRK.ph==='drive'||TRK.ph==='out'){if(!TRK.bump||TRK.bump<performance.now()){TRK.bump=performance.now()+1500;SHK=.12;B.tone('square',140,90,.12,.05);B.tip('🚚 빵—! 트럭에 부딪혔어요. 조심!',1400);if(pen[2]>0&&TRK.ph!=='stop')hurt(4,null,'car')}}else if(!TRK.bt||TRK.bt<performance.now()){TRK.bt=performance.now()+900;B.tone('triangle',180,140,.05,.03)}}
function truckTick(dt){if(!truck)return;trkSetup();const m=S.t%1440,el=$('p4tail');
 if(TRK.ph==='none'||TRK.ph==='gone'){const nk=nightKey();if(S.pz.trkDay!==nk&&m>=180&&m<222){S.pz.trkDay=nk;const late=m>=196;Object.assign(TRK,{ph:late?'stop':'drive',i:1,x:X(late?TPATH[2][0]:TPATH[0][0]),z:late?TPATH[2][1]:TPATH[0][1],ry:late?-Math.PI/2:Math.PI,w:late?28:40,spot:0,sus:0,hang:0,sp:6,dl:0});truck.visible=true}else{truck.visible=false;if(trkDrv)trkDrv.visible=false;if(el)el.hidden=true;return}}
 if(TRK.ph==='drive'||TRK.ph==='out'){const tg=TRK.ph==='out'?TOUT[Math.min(TRK.oi||0,TOUT.length-1)]:TPATH[TRK.i],tx=X(tg[0]),tz=tg[1],dx=tx-TRK.x,dz=tz-TRK.z,d=Math.hypot(dx,dz);
  if(TRK.ph==='out'&&TRK.dl>0){TRK.dl-=dt}else if(d<.4){if(TRK.ph==='out'){TRK.oi=(TRK.oi||0)+1;if(TRK.oi>=TOUT.length){TRK.ph='gone';truck.visible=false;if(el)el.hidden=true;return}}else {TRK.i++;if(TRK.i>=TPATH.length){TRK.ph='stop';TRK.ry=-Math.PI/2}}}else{const sp=TRK.sp*(TRK.ph==='out'?Math.min(1,.25+TRK.ot*.4):1);TRK.ot=(TRK.ot||0)+dt;TRK.x+=dx/d*Math.min(d,sp*dt);TRK.z+=dz/d*Math.min(d,sp*dt);TRK.ry=lerpAng(TRK.ry,Math.atan2(dx,dz),Math.min(1,dt*4))}}
 truck.position.set(TRK.x,0,TRK.z);truck.rotation.y=TRK.ry;
 const R_=trkRear();if(trkInt){trkInt.x=R_.x;trkInt.z=R_.z;trkInt.y=0}
try{trkPush()}catch(_){}if(TRK.hm){const show=TRK.ph==='stop'&&!TRK.spot&&!TRK.hang&&Math.hypot(pl.x-R_.x,pl.z-R_.z)<14;TRK.hm.visible=show;if(show)TRK.hm.position.set(R_.x,1.9+Math.sin(performance.now()/220)*.12,R_.z)}
 if(TRK.hang){pl.x=R_.x-Math.sin(TRK.ry)*.35;pl.z=R_.z-Math.cos(TRK.ry)*.35;pl.y=.45;pl.vy=0;pl.ry=TRK.ry;pl.moving=0}
 // 정차 중 — 운전수가 고철장 문 쪽에서 짐을 싣고, 가끔 트럭 뒤를 돌아본다
 if(TRK.ph==='stop'){TRK.w-=dt;const dv=trkDrv;if(dv){dv.visible=true;TRK.lk=(TRK.lk||0)+dt;const cyc=TRK.lk%7,look=cyc>5.2;const gx=X(88.4),gz=2.7;dv.position.set(gx,0,gz);const tryy=look?Math.atan2(X(95)-gx,-1.6-gz):Math.PI*0+(Math.sin(TRK.lk*1.3)*.25);dv.rotation.y=lerpAng(dv.rotation.y,look?tryy:tryy,Math.min(1,dt*5));TRK.look=look;
   const dx=pl.x-gx,dz=pl.z-gz,dd=Math.hypot(dx,dz),fa=Math.abs(((Math.atan2(dx,dz)-dv.rotation.y+Math.PI*3)%(Math.PI*2))-Math.PI),rng=pl.pose==='squat'?4.5:8.5;
   if(!TRK.spot&&!TRK.hang&&dd<rng&&fa<.9){TRK.sus+=dt*(dd<4?2.2:1.2);if(TRK.sus>=1)trkSpotted()}else TRK.sus=Math.max(0,TRK.sus-dt*.5)}
  if(el){const near=Math.hypot(pl.x-TRK.x,pl.z-TRK.z)<26&&!TRK.spot&&!TRK.hang;el.hidden=!near;if(near){const c=TRK.sus>.6?'#ff4040':TRK.sus>.2?'#ffd23a':'#5de38a';el.innerHTML=`🚚 정차 중 · 출발까지 <b>${Math.max(0,TRK.w|0)}초</b> · 운전수 ${TRK.look?'<b style="color:#ff6a5a">👀 뒤돌아봄!</b>':'📦 짐 싣는 중'}<div style="height:6px;background:#333;border-radius:3px;margin-top:3px;overflow:hidden"><i style="display:block;height:100%;width:${Math.min(100,TRK.sus*100)}%;background:${c}"></i></div>`}}
  if(TRK.w<=0){TRK.ph='out';TRK.dl=.6;TRK.ot=0;TRK.oi=0;if(trkDrv)trkDrv.visible=false;if(el)el.hidden=true}}
 else if(trkDrv&&TRK.ph!=='stop')trkDrv.visible=false}
function trkSpotted(){TRK.spot=1;const el=$('p4tail');if(el)el.hidden=true;busted(null,'🚚 들켰다!','운전수가 소리친다 — 「거기 누구야!」');if(S.q.st3)S.q.nfail=csNk();saveS();TRK.w=Math.min(TRK.w,1.2);try{if(clueN()>=3)spawnAgents(1)}catch(_){}}
function trkHang(){if(TRK.ph!=='stop'||TRK.spot)return;const q=S.q,night=q.st3&&(q.csW||0)>=3;
 if(night&&q.nfail===csNk()){B.tip('🚧 오늘 밤은 경비가 너무 예민해요. 내일 밤에!',1800);return}
 if(!night&&q.scout){B.tip(q.pass2?(q.st3?'🚚 공사장 근무를 3번 채워 안쪽 지리를 익히면, 이 트럭으로 밤에 잠입할 수 있어요':'🚚 정찰은 끝났어. 출입증으로 공사장 정문부터!'):'🚚 정찰은 이미 했어. 윤 순경에게 보고하자!',2600);return}
 TRK.hang=1;sfx('thud');pl.pose=null;pl.act=null;B.tip('🧗 손잡이를 잡고 뒷범퍼에 발을 딛었다… 숨 죽이고!',1800);const el=$('p4tail');if(el)el.hidden=true;TRK.w=Math.min(TRK.w,2);
 setTimeout(()=>{if(night){TRK.hang=0;csNightEnter('truck');return}trkScout()},4200)}
function trkScout(){fadeDo('🚚 덜컹… 얼음장 같은 철판에 매달려 할렘을 빠져나간다','',()=>{TRK.hang=0;TRK.ph='gone';truck.visible=false;passTime(45);pl.x=X(-27.5);pl.z=-27;pl.y=0;pl.vy=0;pl.ry=Math.PI;B.P&&(B.P.yaw=0);S.q.scout=1;saveS();
  setTimeout(()=>say(null,[['🙂','나','할렘을 빠져나와 텅 빈 시내를 가로질러… 광장 북서쪽, 통제된 지하차도 바리케이드 앞에서 멈췄어.'],['👮','바리케이드 경찰','제로냉동설비? 통과. 위에서 이 차는 검문하지 말랬어.'],['🙂','나','경찰이 검문도 없이 길을 열어 줬어… 트럭은 공사장 안으로, 계속 아래로 내려간다.'],['🕴️','양복 차림 남자','오늘 물량은 전부 B-3로. 냉기 새지 않게 서둘러.'],['🙂','나','B-3 철문 틈으로 하얀 냉기가 쏟아져 나와. 차가운 상자들이 안으로 들어간다… 저 양복쟁이가 크로우가 말한 장 실장인가?'],['🙂','나','트럭이 다시 나갈 때 바리케이드 틈으로 빠져나왔다. 손이 얼어서 감각이 없어… 윤 순경에게 알려야 해!']]),500);
  setTimeout(()=>{getPop('🚚','정찰 성공!','냉동트럭은 경찰의 묵인 아래 지하차도 공사장 B-3로 · 파출소 윤 순경에게 보고하자');if(!S.clue[7])gotClue(7,'🚚 냉동트럭이 경찰의 묵인 아래 지하차도 공사장 B-3로 들어가는 걸 직접 봤다!')},900)},1100)}
/* --- 🕶️ Z 요원 (단서 3개 이상 · 밤 21~05시) --- */
const AGS=[];const AGP=[[[-28,28],[28,28],[28,-28],[-28,-28]],[[-36,45.5],[36,45.5],[36,43],[-36,43]]];
function mkAgents(){for(let i=0;i<2;i++){const g=mkPerson({skin:0xf2f2f2,hair:0x111111,hs:'short',top:0x111111,topStyle:'coat',bot:0x111111,shoe:0x111111});const v=new THREE.Mesh(new THREE.BoxGeometry(.34,.07,.06),new THREE.MeshBasicMaterial({color:0x3fd0ff}));v.position.set(0,1.63,.17);g.add(v);
  const tg=nameTag('🕶️ Z 요원','#9fe8ff');tg.position.y=2.2;g.add(tg);const w=iconTag('❗');w.position.y=2.6;w.visible=false;g.add(w);g.visible=false;PZ.add(g);AGS.push({g,w,i,x:X(AGP[i][0][0]),z:AGP[i][0][1],ry:0,wp:1,st:'off',hp:6,cd:2,lost:0,ph:0})}}
function agentsOn(){const h=hourNow();return clueN()>=3&&(h>=21||h<5)}
function spawnAgents(force){if(!AGS.length)mkAgents();for(const a of AGS){if(a.st==='ko'&&a.koN===nightKey())continue;if(a.rest===nightKey()&&!force)continue;if(a.st==='off'||force){a.hp=6;a.st=force?'chase':'patrol';if(force){const ang=Math.random()*6.28;a.x=pl.x+Math.cos(ang)*16;a.z=pl.z+Math.sin(ang)*16}a.g.visible=true}}
 if(!S.pz.zIntro&&!force){S.pz.zIntro=1;saveS();setTimeout(()=>say(null,[['📺','전광판 (지직…)','…쥐새끼 한 마리가 내 흔적을 줍고 다니는군. 내 사람들을 붙여 두었다. 밤길 조심해라. — Dr. ZERO'],['🙂','나','…누가 날 따라다닌다고?!']]),400)}}
function plHidden(){const x=pl.x-OX,z=pl.z;if(S.pz.inTent||inHarlem())return true;if(x>-40&&x<-33.6&&z>12.2&&z<23.8)return true;if(z>50.3&&Math.abs(x)<40&&pl.y<4)return true;if(x>-40&&x<-28.3&&Math.abs(z)<8)return true;if(Math.abs(x)<13.7&&z<-34.3&&z>-43.7)return true;if(x>8&&x<14&&z>48.3&&z<50)return true;return false}
function losTo(a){const sx=a.x,sz=a.z,dx=pl.x-sx,dz=pl.z-sz,d=Math.hypot(dx,dz);for(let k=1.2;k<d-.6;k+=1.2){if(inSolid(sx+dx/d*k,1.4,sz+dz/d*k))return false}return true}
function agentsTick(dt){grabTick(dt);if(S.pz.zStolen){S.clue[S.pz.zStolen]=1;S.pz.zStolen=0;saveS()}const on=agentsOn(),run=a=>a.st==='chase'||a.st==='tail';if(!on&&!AGS.some(run)){for(const a of AGS){if(a.st!=='ko'||a.koN!==nightKey()){a.st='off';a.g.visible=false}}zChaseFx(false);return}
 if(on&&(!AGS.length||AGS.some(a=>a.st==='off'&&a.rest!==nightKey())))spawnAgents(0);let chasing=false;
 for(const a of AGS){if(a.st==='off')continue;const u=a.g.userData,dx=pl.x-a.x,dz=pl.z-a.z,d=Math.hypot(dx,dz);
  if(a.st==='ko'){a.g.rotation.x=-Math.PI/2;a.g.position.set(a.x,.25,a.z);a.w.visible=false;if(a.koN!==nightKey()){a.st='off';a.g.visible=false;a.g.rotation.x=0}continue}
  if(a.flinch>0){a.flinch-=dt;if(!a.fl0)a.fl0=a.flinch;const R_=reactT(a,dt);a.g.rotation.x=R_.rx;a.g.rotation.z=R_.rz;a.g.position.set(a.x,R_.y,a.z);continue}a.g.rotation.x=0;a.g.rotation.z=0;a.fl0=0;
  const hid=plHidden()||fading,fx=Math.sin(a.ry),fz=Math.cos(a.ry),sees=!hid&&d<15&&(d<3.5||(dx*fx+dz*fz)/d>.45)&&losTo(a);let sp=0;
  if(a.st==='patrol'||a.st==='search'){const P=AGP[a.i],tg=a.st==='search'?a.last:P[a.wp],tx=a.st==='search'?tg[0]:X(tg[0]),tz=tg[1],ex=tx-a.x,ez=tz-a.z,ed=Math.hypot(ex,ez);
   if(ed<.6){if(a.st==='search'){a.st='patrol'}else a.wp=(a.wp+1)%P.length}else{sp=a.st==='search'?3:1.9;a.ry=lerpAng(a.ry,Math.atan2(ex,ez),Math.min(1,dt*5));a.x+=ex/ed*sp*dt;a.z+=ez/ed*sp*dt}
   if(!sees&&d<20&&a.wh!==nightKey()&&whistleOn()){a.wh=nightKey();const ang=Math.atan2(a.x-pl.x,a.z-pl.z),dirs=['북','북동','동','남동','남','남서','서','북서'],di=dirs[((Math.round((Math.PI-ang)/(Math.PI/4))%8)+8)%8];B.tone('sine',1800,2600,.18,.05);B.tone('sine',2600,1500,.25,.05,.2);B.tip(`🎵 휘이익— 불량배의 휘파람! Z 요원이 ${di}쪽에서 다가와요`,2600)}
   if(sees&&a.st==='search'){a.st='alert';a.at=.5;a.w.visible=true;sfx('busted')}else if(sees){a.st='tail';a.tt=16+Math.random()*14;a.look=0;a.last=[pl.x,pl.z];if(!AGS.some(o=>o!==a&&o.st==='tail')){B.tone('sine',220,200,.6,.03);B.tip('👁 등 뒤가 서늘해요… 누군가 따라오는 느낌이에요 (Z 요원이 미행 중)',3200)}}}
  else if(a.st==='tail'){const want=10,hidN=hid;if(hidN){a.lost+=dt}else{a.lost=0;a.last=[pl.x,pl.z]}a.ry=lerpAng(a.ry,Math.atan2(dx,dz),Math.min(1,dt*5));if(!hidN&&d>want+1.5){sp=Math.min(DRV?6.5:4.6,1.6+(d-want)*.6);a.x+=dx/d*sp*dt;a.z+=dz/d*sp*dt}else if(!hidN&&d<want-3){sp=1.4;a.x-=dx/d*sp*dt;a.z-=dz/d*sp*dt}
   const pf=-(Math.sin(pl.ry)*dx+Math.cos(pl.ry)*dz)/(d||1);if(!hidN&&d<12&&pf>.86){a.look+=dt;if(a.look>1.6){a.st='alert';a.at=.4;a.w.visible=true;sfx('busted');B.tip('🕶️ 눈이 마주쳤다! 미행하던 Z 요원이 덤벼들어요!',2600)}}else a.look=Math.max(0,a.look-dt*.5);
   a.tt-=dt;if(a.tt<=0&&!hidN){const crowd=(typeof PW!=='undefined'?PW:[]).filter(w=>Math.hypot(w.x-pl.x,w.z-pl.z)<9).length;if(crowd===0&&!DRV){a.st='alert';a.at=.6;a.w.visible=true;sfx('busted');B.tip('🕶️ 인적이 끊긴 틈 — 미행하던 Z 요원이 덮쳐 와요! (닥터 제로의 지시)',3000)}else a.tt=3}
   if(a.lost>8||d>34){a.st='search';a.lost=0;B.tip('😮‍💨 미행을 떨쳐 냈어요…',2200)}}
  else if(a.st==='alert'){a.at-=dt;a.ry=lerpAng(a.ry,Math.atan2(dx,dz),Math.min(1,dt*8));if(a.at<=0){a.st='chase';a.w.visible=false;a.cd=1.2}}
  else if(a.st==='chase'){chasing=true;a.ry=lerpAng(a.ry,Math.atan2(dx,dz),Math.min(1,dt*8));if(sees){a.lost=0;a.last=[pl.x,pl.z]}else a.lost+=dt;
   const hold=pl.held&&pl.held.a===a;if(d>1.1&&!(a.reach>0)&&!hold){sp=DRV?6.5:5.1;a.x+=dx/d*sp*dt;a.z+=dz/d*sp*dt}
   a.cd-=dt;if(a.cd<=0&&sees&&d<13&&d>2.2){a.cd=2.6;frostShot(a)}
   a.rc=(a.rc||0)-dt;if(a.reach>0){a.reach-=dt;a.w.visible=true;if(a.reach<=0){a.w.visible=false;if(d>1.75||hid||DRV||pl.held){floatTxt(a.x,1.8,a.z,'헛손질!','#9fe8ff');a.flinch=.55;a.rc=1.2}else if(pl.guard){a.flinch=1.4;a.rc=2;a.x-=dx/d*1.3;a.z-=dz/d*1.3;SHK=.12;B.tone('square',900,500,.08,.05);floatTxt(pl.x,1.95,pl.z,'🛡️ 쳐냄!','#9fd0ff',1);B.tip('🛡️ 손목을 쳐냈다! 지금 반격하거나 도망쳐요',1600)}else grabStart(a)}}
   else if(!hold&&d<1.35&&!DRV&&!hid&&!pl.held&&!(pl.kneel>0)&&a.rc<=0){a.reach=.6;B.tone('sine',400,900,.12,.04);if(!S.pz.zTip){S.pz.zTip=1;B.tip('❗ 요원이 손을 뻗어요 — 때리거나 X(방어)로 쳐내거나, 재빨리 피해요!',2600)}}
   if(a.lost>5||d>30){a.st='search';a.last=a.last||[a.x,a.z];a.lost=0;if(!AGS.some(o=>o!==a&&o.st==='chase'))B.tip('😮‍💨 Z 요원을 따돌렸어요…',2200)}}
  else if(a.st==='leave'){const tx=X(40),tz=-40.6,ex=tx-a.x,ez=tz-a.z,ed=Math.hypot(ex,ez);a.lv=(a.lv||0)-dt;if(ed<1||a.lv<-20){a.st='off';a.g.visible=false;a.rest=nightKey()}else{sp=4;a.x+=ex/ed*sp*dt;a.z+=ez/ed*sp*dt;a.ry=Math.atan2(ex,ez)}}
  a.ph+=dt*(sp>0?sp*2.2:0);if(u.legL){const s=Math.sin(a.ph)*.6*Math.min(1,sp/2);u.legL.rotation.x=s;u.legR.rotation.x=-s;u.armL.rotation.x=a.st==='chase'?-1.4:-s*.7;u.armR.rotation.x=a.st==='chase'?-1.4:s*.7}
  a.g.position.set(a.x,(a.z>42&&a.z<50)||(Math.abs(a.x-OX)>26&&Math.abs(a.x-OX)<30)||(Math.abs(a.z)>26&&Math.abs(a.z)<30)?.12:0,a.z);a.g.rotation.y=a.ry}
 zChaseFx(chasing)}
function zChaseFx(on){let e=$('p4zchase');if(!e){e=document.createElement('div');e.id='p4zchase';(hud||document.body).appendChild(e)}e.className=on?'on':'';if(on&&(zChaseFx.t=(zChaseFx.t||0)+1)%50===0)sfx('heart')}
function frostShot(a){const g=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0x9fe8ff,transparent:true,opacity:.9,blending:THREE.AdditiveBlending}));g.position.set(a.x,1.4,a.z);scene.add(g);B.tone('sine',1800,600,.25,.05);
 const sx=a.x,sz=a.z,tx=pl.x,tz=pl.z;let k=0;const iv=setInterval(()=>{k+=.12;g.position.set(sx+(tx-sx)*k,1.4,sz+(tz-sz)*k);if(k>=1){clearInterval(iv);scene.remove(g);if(Math.hypot(pl.x-tx,pl.z-tz)<1.4&&!plHidden()&&!pl.guard){pl.frost=2.6;hurt(5,'❄️ 냉각탄에 맞았어요! 몸이 굳어요…','agent')}else if(pl.guard)floatTxt(pl.x,1.9,pl.z,'🛡️ 막음','#9fd0ff');else floatTxt(tx,1.4,tz,'빗나감','#9fe8ff')}},30)}
function grabStart(a){pl.held={a,g:28,t:2.6};pl.act=null;pl.guard=false;pl.pose=null;SHK=.2;sfx('busted');B.tip('🕶️ 붙잡혔다! 아무 버튼이나 연타해서 뿌리쳐요!',2200);grabUI()}
function grabUI(){let e=$('p4grab');if(!e){e=document.createElement('div');e.id='p4grab';e.innerHTML='<b>🕶️ 붙잡혔다! 버튼 연타!</b><i><em></em></i><small></small>';(hud||document.body).appendChild(e)}const h=pl.held;e.className=h?'on':'';if(h){e.querySelector('em').style.width=Math.min(100,h.g)+'%';e.querySelector('small').textContent='숨이 막히기까지 '+Math.max(0,h.t).toFixed(1)+'초'}}
function struggle(){const h=pl.held;if(!h)return;h.g+=armedNow()?17:13;S.mp=Math.max(0,S.mp-1);SHK=Math.max(SHK,.05);B.tone('square',260+h.g*3,200,.05,.04);pl.ry+=(Math.random()-.5)*.5;if(h.g>=100)grabFree()}
function grabTick(dt){const h=pl.held;if(!h)return;const a=h.a,jp=!!(B.keys.Space||B.jump);if(jp&&!grabTick.j)struggle();grabTick.j=jp;if(!pl.held)return;h.t-=dt;h.g=Math.max(0,h.g-15*dt);pl.stun=Math.max(pl.stun||0,.12);pl.moving=0;pl.ry=Math.atan2(a.x-pl.x,a.z-pl.z);
 if(a.st==='ko'||a.st==='off'||S.zone!=='plaza'){pl.held=null;grabUI();return}grabUI();if(h.t<=0){pl.held=null;grabUI();agentGrab(a)}}
function grabFree(){const h=pl.held;if(!h)return;const a=h.a;pl.held=null;grabUI();pl.stun=0;const dx=a.x-pl.x,dz=a.z-pl.z,d=Math.hypot(dx,dz)||1;a.x+=dx/d*1.7;a.z+=dz/d*1.7;a.flinch=1.7;a.rc=3;S.mp=Math.max(0,S.mp-6);drawOrbs();SHK=.18;sfx('thud');floatTxt(pl.x,1.95,pl.z,'💪 뿌리침!','#ffd23a',1);B.tip('💪 뿌리쳤다! 지금 반격하거나 — 편의점·가게·파출소로 도망쳐요',2400)}
function agentGrab(a){pl.stun=1.2;SHK=.25;sfx('busted');busted(null,'🕶️ 목을 졸렸다!','Z 요원의 냉기 어린 손아귀… 숨이 막혀요!');hurt(18,null,'agent');pl.frost=Math.max(pl.frost||0,1.6);
 a.st='leave';a.lv=4;for(const o of AGS)if(o!==a&&(o.st==='chase'||o.st==='tail'))o.st='search';setTimeout(()=>B.tip('🕶️ 요원이 「Dr. ZERO의 경고다」라고 속삭이고 어둠 속으로 사라졌어요',3000),1500);saveS()}
function agentHit(a,dmg,fin){if(a.reach>0){a.reach=0;a.rc=1.5;a.w.visible=false;floatTxt(a.x,1.9,a.z,'끊었다!','#ffd23a')}if(pl.held&&pl.held.a===a){grabFree();return}a.hp-=dmg;a.flinch=fin?1:.35;if(a.st!=='chase'){a.st='chase';a.w.visible=false;a.cd=1}
 if(a.hp<=0){a.st='ko';a.koN=nightKey();B.tip('💫 Z 요원을 쓰러뜨렸어요! 오늘 밤 이 녀석은 더 못 따라와요',2800);S.sk.run=(S.sk.run||0)+20;saveS()}
 else B.tip(`🥊 Z 요원 — ${'❤'.repeat(Math.max(0,a.hp))}`,800)}
function agentBox(){B.tip('🕶️ 냉기가 새어 나오는 컨테이너… 문틈으로 「Z」 상자들이 보여요. 지금은 열 수 없어요',2600)}
/* --- 😠 길거리 깡패 (부딪히면 시비) --- */
function thugTick(w,dt){const dx=pl.x-w.x,dz=pl.z-w.z,d=Math.hypot(dx,dz);if(wanted()>=3&&!w.beef){if(d<1.2&&!w.nod){w.nod=1;B.tip('😎 깡패: “어, 형님! 수고하십니다!”',1600)}return false}
 if(!w.beef&&!w.done&&d<1.1&&!DRV&&!pl.pose&&!(pl.kneel>0)&&Math.abs(pl.y)<1.5){w.beef=1;w.bt=0;B.tone('square',260,200,.15,.05);B.tip(['😠 깡패: “어이! 어깨 쳤냐? 사과 안 해?”','😠 깡패: “뭘 꼴아봐? 눈 깔아라?”','😠 깡패: “야, 길 똑바로 보고 다녀라?”'][Math.random()*3|0]+' — 그냥 가거나, 붙어 보거나',2800);w.bub=iconTag('💢');w.bub.position.y=2.6;w.g.add(w.bub)}
 if(!w.beef)return false;w.ry=Math.atan2(dx,dz);w.g.rotation.y=w.ry;w.bt+=dt;const u=w.g.userData;if(u.legL){u.legL.rotation.x=u.legR.rotation.x=0;u.armL.rotation.x=u.armR.rotation.x=-.3}
 if(d>7){w.beef=0;w.done=1;if(w.bub)w.bub.visible=false;B.tip('😤 깡패: “쫄았냐? 크크… 꺼져라.”',1800);return false}
 if(d<3.2&&w.bt>3.5){thugFight(w,5);B.tip('😠 깡패: “안 가? 좋아, 한번 맞아 봐라!” — 싸움이 붙었어요!',2400);return true}
 return true}
function thugFight(w,hp){if(DF)return;if(PW.indexOf(w)>=0)PW.splice(PW.indexOf(w),1);if(w.bub)w.bub.visible=false;const ww=iconTag('❗');ww.position.y=2.5;ww.visible=false;w.g.add(ww);DF={g:w.g,c:null,x:w.x,z:w.z,ry:w.ry,hp,atk:.8,wind:0,ph:0,warn:ww,nm:'깡패',kind:'thug'};sfx('busted')}
function thugHit(w,dmg,fin){thugFight(w,5);if(DF){DF.hp-=dmg;DF.big=!!fin;DF.fl0=fin?1.1:.4;DF.hs=-(DF.hs||1);DF.kbx=Math.sin(pl.ry);DF.kbz=Math.cos(pl.ry);DF.flinch=DF.fl0;if(DF.hp<=0)dfHit(0);else B.tip(`🥊 깡패 — ${'❤'.repeat(DF.hp)}`,900)}}
/* --- 🚔 법 · 평판 · 수배 · 특공대 · 패배 --- */
const SW=[];
const WTX=['','⭐ 수배 1단계 — 순찰 경찰이 보면 쫓아와요','⭐⭐ 수배 2단계 — 가게에서 물건을 안 팔아요','⭐⭐⭐ 수배 3단계 — 「불량배 신세」… 착한 사람들이 등을 돌리고, 불량배들이 친구가 돼요','⭐⭐⭐⭐ 수배 4단계 — 경찰차가 상시 추격해요','⭐⭐⭐⭐⭐ 수배 5단계 — 🚨 경찰특공대 출동!'];
function wanted(){return S.pz&&S.pz.wt||0}
function addWanted(n,why){S.pz.wt=Math.max(0,Math.min(5,(S.pz.wt||0)+n));S.pz.calm=0;if(n>0){S.sk.good=Math.max(0,(S.sk.good||0)-15);B.tip(`🚨 ${why} — ${WTX[S.pz.wt]}`,3200);sfx('siren')}if(S.pz.wt>=5)setTimeout(()=>spawnSwat(),1500);drawHud();saveS()}
function lawTick(dt){const w=wanted();if(!w||inHarlem()){return}const po=NP.po;
 const chased=poChase||(DF&&DF.kind==='police')||POL||SW.length;if(!chased){S.pz.calm=(S.pz.calm||0)+dt;if(S.pz.calm>(w>=3?160:110)){S.pz.calm=0;S.pz.wt--;B.tip(S.pz.wt?`⭐ 수배가 조금 가라앉았어요 (${S.pz.wt}단계)`:'✅ 수배가 풀렸어요',2200);saveS()}}
 if(po&&po.here&&!po.duel&&!poChase&&!DF&&!fading&&!dlgN&&!plHidden()&&Math.hypot(pl.x-po.x,pl.z-po.z)<14){poChase={t:18};busted(null,'🚓 수배자 발견!','“거기 서! 너 수배 중이지!”');sfx('whistle')}
 if(w>=4&&!POL&&!plHidden()&&(lawTick.c=(lawTick.c||0)+dt)>40){lawTick.c=0;startPol('🚓 순찰차가 수배자를 발견했어요!')}}
function polLook(){return{skin:0xe8b48a,hair:0x111111,top:0x1d3e8a,topStyle:'uniform',bot:0x1d2f5a,cap:0x1d2f5a,shoe:0x111111}}
function policeDuel(n,at){if(DF){if(DF.kind!=='police'){dfEnd(0)}else return}if(poChase)poChase=null;const g=mkPerson(polLook());PZ.add(g);const ww=iconTag('❗');ww.position.y=2.5;ww.visible=false;g.add(ww);
 const x=at?at.x:n?n.x:pl.x+2,z=at?at.z:n?n.z:pl.z+2;if(n){n.duel=1;n.here=false}const nm=n&&n.id==='yn'?'윤 순경':'순찰 경찰';
 DF={g,c:null,x,z,ry:0,hp:7,atk:1.1,wind:0,ph:0,warn:ww,nm,kind:'police',npc:n,sp:4.2,dmg:[10,14],ic:'🏏',cd:1.4};sfx('whistle');
 B.tip(`🚓 ${nm}: “공무집행방해로 체포한다! 저항하지 마!” — 맞서 싸우거나, A(앉기)로 항복하면 순순히 연행돼요`,3800)}
function policeKO(d){const n=d.npc;B.tip(`💫 ${d.nm}을(를) 쓰러뜨렸어요… 도망칠 수는 있지만, 이제 당신은 진짜 수배자예요`,3200);addWanted(1,'경찰관 제압');if(n){n.koT=S.t+120}dfEnd(1);S.sk.good=Math.max(0,(S.sk.good||0)-40);saveS()}
function surrender(){if(!(DF&&DF.kind==='police'))return false;dfEnd(0);pl.kneel=1.4;pl.stun=1.4;B.tip('🙇 무릎을 꿇고 두 손을 들었어요…',1600);setTimeout(()=>jail(false),1400);return true}
function jailSwat(){S.pz.wt=0;S.pz.calm=0;POL&&polEnd();SW.splice(0).forEach(s=>PZ.remove(s.g));if(DF)dfEnd(0);poChase=null;if(NP.po)NP.po.duel=0;if(NP.yn)NP.yn.duel=0;S.star=0;
 detain('경찰특공대에 제압당해 경찰서 유치장에 3일간 구금됐어요','3일 동안 유치장 생활 하느라 고생 많았어요. 특공대랑 맞붙다니… 이번엔 풀어 주지만 다음엔 진짜 큰일 나요. 밥은 꼬박꼬박 챙겨 줬으니 몸은 괜찮을 거예요.');
 setTimeout(()=>{passTime(3*1440-180);S.wt=Math.max(S.wt,60);S.fd=Math.max(S.fd,60);S.sl=Math.max(S.sl,75);S.hp=Math.max(S.hp,70);saveS();try{drawBar()}catch(_){}},1300);setTimeout(()=>B.tip('🔓 3일 만에 풀려났어요 — 수배 기록이 지워졌어요',3200),7000)}
function jail(fought){S.pz.wt=0;S.pz.calm=0;POL&&polEnd();SW.splice(0).forEach(s=>PZ.remove(s.g));if(NP.po){NP.po.duel=0}if(NP.yn)NP.yn.duel=0;
 detain(fought?'경찰과의 몸싸움 끝에 제압당해 유치장에 갇혔어요 (하룻밤)':'순순히 연행되어 유치장에서 조사를 받았어요');if(fought)setTimeout(()=>passTime(5*60),3000)}
function spawnSwat(){if(inHarlem())return;if(SW.length||S.zone!=='plaza'||(S.pz&&S.pz.go))return;busted(null,'🚨 경찰특공대 출동!','방패와 테이저로 무장한 특공대가 포위해 와요!');sfx('siren');
 for(let i=0;i<4;i++){const a=i/4*6.28+Math.random()*.4,g=mkPerson({skin:0xd8a27a,hair:0x111111,top:0x1a1f2a,topStyle:'guard',bot:0x1a1f2a,cap:0x111111,shoe:0x111111});g.add(partMesh([[.12,1.1,.7,0x2a3a5a,-.45,1.1,.3],[.13,.25,.4,0xe8e8e8,-.46,1.35,.3]]));
  const tg=nameTag('🛡️ 경찰특공대','#9ac8ff');tg.position.y=2.2;g.add(tg);const ww=iconTag('⚡');ww.position.y=2.5;ww.visible=false;g.add(ww);PZ.add(g);
  SW.push({g,x:pl.x+Math.cos(a)*15,z:pl.z+Math.sin(a)*15,ry:0,hp:9,atk:1+i*.5,wind:0,ph:0,warn:ww,nm:'특공대원',kind:'swat',sp:4.6,dmg:[12,16],ic:'⚡',taser:1,cd:1.5,wt:.5})}}
function swatTick(dt){for(const s of SW)fighterTick(s,dt)}
function swatHit(s,dmg){s.hp-=dmg;s.atk=Math.max(s.atk,.9);if(s.hp<=0){SW.splice(SW.indexOf(s),1);koDrop(s.g,{life:2.6});B.tip(SW.length?`💫 특공대원 쓰러짐! 남은 대원 ${SW.length}명`:'💥 특공대를 모두 쓰러뜨렸어요!! …하지만 곧 더 많은 병력이 올 거예요',2600);if(!SW.length)setTimeout(()=>{if(wanted()>=5)spawnSwat()},90000)}else B.tip(`🥊 특공대원 — ${'❤'.repeat(Math.max(0,s.hp))}`,800)}
function defeat(src){if(pl.kneel>0)return;if(PIT.match){koFx(false);if(DF)DF.frz=99}pl.kneel=1.8;pl.stun=1.8;pl.kdie=1;pl.kdT=0;pl.kdL=0;pl.down=0;setTimeout(()=>{pl.kdie=0},2600);pl.guard=false;S.hp=0;SHK=.3;sfx('busted');B.tip('😵 털썩… 무릎을 꿇었어요',1600);
 setTimeout(()=>{S.hp=30;if(B3D.on){b3dLose();return}if(DF&&DF.kind==='b3'||B3.on&&B3.ph){b3Lose();return}if(PIT.match){pitLose();return}if((HT.raid||(DF&&DF.ht))&&!(DF&&DF.kind==='hzboss')){htLose();return}if(src==='swat'){jailSwat();return}
  if(src==='police'){dfEnd(0);jail(true);return}
  if(src==='bully'){bullyRob();return}
  if(src==='hzboss'||(src==='grunt'&&DF&&DF.kind==='hzboss')){hzBossLose();return}
  if(src==='boss'||src==='grunt'){bossLose();return}
  if(src==='agent'){const a=AGS.find(x=>x.st==='chase')||AGS[0];if(a)agentGrab(a);return}
  if(src==='thug'){const d=DF;dfEnd(0);let m;if(S.money>0){const l=Math.min(S.money,Math.max(200,Math.ceil(S.money*.3)));S.money-=l;m=`깡패가 ${l.toLocaleString()}원을 뜯어 갔어요…`}else if(S.wear.top==='hood'){S.wear.top='run';refreshAv();m='돈이 없다며 후드티를 벗겨 갔어요!'}else m='침을 뱉고 가 버렸어요…';busted(null,'😵 졌다…',m);saveS();return}
  if(src==='driver'){dfEnd(0);busted(null,'😵 졌다…','운전자가 씩씩대며 차로 돌아갔어요');return}
  faint()},1700)}
function gameOver(){S.pz.go=1;SW.splice(0).forEach(s=>PZ.remove(s.g));POL&&polEnd();const el=document.createElement('div');el.className='p4mini p4ui';el.style.background='#000d';
 el.innerHTML=`<div class="bx" style="text-align:center"><h3 style="color:#ff4040;font-size:26px">🚨 GAME OVER</h3><p>경찰특공대에 제압당했어요.<br>어나더 시티의 수배자로서의 삶은 여기까지…</p><p style="font-size:12px;opacity:.8">D-${Math.max(0,100-dayIdx())} · ${dayIdx()+1}일째</p><button data-a="am" style="display:block;width:100%;margin:8px 0;padding:10px;border-radius:10px;border:0;background:#2fa84f;color:#fff;font:800 15px sans-serif">🌅 오늘 아침부터 다시</button><button data-a="new" style="display:block;width:100%;padding:10px;border-radius:10px;border:0;background:#555;color:#fff;font:800 15px sans-serif">🔄 4부 처음부터</button></div>`;document.body.appendChild(el);
 el.querySelector('[data-a=am]').onclick=e=>{e.stopPropagation();el.remove();restoreMorning()};el.querySelector('[data-a=new]').onclick=e=>{e.stopPropagation();try{localStorage.removeItem(SKEY);localStorage.removeItem(SKEY+'_am')}catch(_){}location.reload()}}
function snapMorning(){const d=dayIdx();if(hourNow()>=6&&S.amDay!==d&&!S.pz?.go&&!(S.pz&&S.pz.wt>=3)){S.amDay=d;try{localStorage.setItem(SKEY+'_am',JSON.stringify(Object.assign({},S,{x:pl.x,y:pl.y,z:pl.z,ry:pl.ry})))}catch(_){}}}
function restoreMorning(){let o=null;try{o=JSON.parse(localStorage.getItem(SKEY+'_am')||'null')}catch(_){}if(!o){B.tip('저장된 아침 기록이 없어요 — 처음부터 시작해요',2400);try{localStorage.removeItem(SKEY)}catch(_){}setTimeout(()=>location.reload(),1500);return}
 o.pz=o.pz||{};o.pz.go=0;o.pz.wt=0;S=Object.assign(S,o);if(DF)dfEnd(0);DRV=null;pl.kneel=0;pl.stun=0;pl.x=o.x;pl.y=o.y;pl.z=o.z;pl.ry=o.ry||0;if(S.zone==='plaza'){enterPlaza(true)}else{exitPlaza()}refreshAv();drawBar();drawHud();setZL();saveS();B.tip('🌅 오늘 아침으로 돌아왔어요',2400)}
const Z1T={legit:'🪖 정식 인부',tech:'⚡ 차단기 해커',sneak:'🚚 그림자 승객'};
function zone1End(by){if(S.q.z1done)return;S.q.z1done=1;S.q.z1by=by;S.stage=3;saveS();
 eyeFx('close',()=>fadeDo(by==='sneak'?'🚚 덜컹덜컹… 차가운 짐칸 속으로':'🚧 통제선을 지나 어두운 지하차도 속으로…','',()=>{
  setTimeout(()=>{eyeFx('open');say(null,[['🧊','지하차도 끝','하얀 서리가 낀 금속 상자… 뚜껑에 「Z」 로고. 손을 대자 얼음장 같은 냉기가 훅.'],['🙂','나','이게… 제어기?'],['🧊','제어기 부품 1/3을 얻었어요!','차갑게 맥박치는 부품. 나머지 둘은 도시 어딘가에…'],['📺','전광판 (지직…)','흥미롭군. 런닝셔츠 차림의 쥐 한 마리가 내 장난감을 건드리다니. — Dr. ZERO']]);addItem('ctrl',1,true);
   setTimeout(()=>ask('🎉 1구역 클리어!',`「중앙역 앞 광장」 — 칭호 <b>${Z1T[by]}</b><br>🧊 제어기 부품 1/3 · 남은 날 D-${Math.max(0,100-dayIdx())}<br><br>2구역 「시장 골목」은 다음 업데이트에서 열려요.`,[['광장에서 더 지내기',()=>{pl.x=X(-30);pl.z=-26;pl.y=0}],['원래 세계로',()=>B.exit()]]),9000)},600)},1400))}

P4.PZF={fountainMenu,tankUse,talkBully,mealUse,shopGame,talkYun,talkJay,talkKim,talkPK,talkGM,watchScreen,readNews,radiation,coinSearch,gateMenu,switchBox,pzCode,spawnCans,clueN,baseN,tentUse,detain,checkID,pzMap};
let PV=null;
P4.refresh=()=>{try{if(av)refreshAv()}catch(e){}};
P4.prevRender=function(dt,x,y,w,h){try{if(!S)S=loadS();const R=B.renderer;
 if(!PV){const sc=new THREE.Scene();sc.background=new THREE.Color(0xa9d6f5);sc.add(new THREE.HemisphereLight(0xeaf2ff,0x5a5040,.95));const dl=new THREE.DirectionalLight(0xffffff,.65);dl.position.set(2,3,3);sc.add(dl);
  const fl=new THREE.Mesh(new THREE.CircleGeometry(.9,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.25}));sc.add(fl);
  const cm=new THREE.PerspectiveCamera(30,1,.1,20);cm.position.set(0,1.05,4.1);cm.lookAt(0,.88,0);PV={sc,cm,av:null,key:'',t:0}}
 const key=(localStorage.getItem('bw_cust')||'')+JSON.stringify(S.wear);
 if(key!==PV.key){PV.key=key;if(PV.av)PV.sc.remove(PV.av);PV.av=mkPerson(Object.assign(playerLook(),{rig:1,fingers:1,headS:.93}));PV.av.rotation.order='YXZ';PV.sc.add(PV.av)}
 PV.t+=dt;PV.av.rotation.y=Math.sin(PV.t*.6)*.6;setPose(PV.av.userData,walkPose(0,false,false,PV.t),1);
 PV.cm.aspect=w/h;PV.cm.updateProjectionMatrix();R.setScissorTest(true);R.setScissor(x,innerHeight-y-h,w,h);R.setViewport(x,innerHeight-y-h,w,h);R.clearDepth();R.render(PV.sc,PV.cm);R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight)}catch(e){console.error(e)}};
P4.dbg=()=>pl;P4.S=()=>S;P4.NP=NP;P4.EXT=EXT;P4.dbg2=()=>({SW:SW.map(s=>[s.x|0,s.z|0,s.hp]),fading,TRK,AGS:AGS.map(a=>[a.st,a.x|0,a.z|0,a.hp]),DF:DF&&{hp:DF.hp,nm:DF.nm},CMB:CMB.n,guard:pl.guard,PW:PW.length,thug:PW.some(w=>w.thug)});P4.T2={spawnSwat,policeDuel,addWanted,gameOver,spawnAgents,thugFight,addWalker,startTruck:()=>{S.pz.trkDay=-9;S.t=Math.floor(S.t/1440)*1440+181}};P4.TW=TW;P4.drv=()=>DRV&&{sp:DRV.sp,x:DRV.x};P4.T={enterPlaza:(s)=>enterPlaza(s),addItem:(k,n,q)=>addItem(k,n,q),setZL:()=>setZL(),equipHand:(s,k)=>equipHand(s,k),openBag:()=>openBag(),pzSky:()=>pzSky(),gotClue:(i,m)=>gotClue(i,m),setBase:(k,m)=>setBase(k,m),zone1End:b=>zone1End(b),fridgeUse:()=>fridgeUse(),litterDrop:()=>litterDrop(),releaseJail:()=>releaseJail(),bell:()=>bell(),spawnTrash:()=>spawnTrash(),giveID:n=>giveID(n),talkLF:n=>talkLF(n),stealShop:()=>stealShop(),vaultTry:()=>vaultTry(),pickFail:()=>pickFail(),setPick:(e)=>{pick={e,t:0,gw:.2,c:.5,sp:1}},tapDrink,setTDoor,trashCanF:trashCan,ticketPuzzle,settle,lostGame,askBoxST,takeMop,lostWin,giveGP,startClean,finishClean,startBox,boxPick,deliverBox,gate,stageClear,vaultTry,caught,addItem,has,talkLF,talkGP,talkMN,talkST,startChase,pickStart,pickRelease,trashCan,doorUse,drawer,say,dlgNext,get near(){return near},get dlg(){return dlg},get trash(){return trashMesh}};
P4.sc=()=>scene;P4.CSN=CSN;P4.ko={kodTick,kodPose,mk:o=>mkPerson(o),PZ:()=>PZ,hurt,koDrop,koTrip,crouchAtk,tatsu,sitToggle,KOD,useHand,defeat:s=>defeat(s)};P4.csn={b3Hit,b3Lose,b3Enter,b3Start,b3Valve,b3End,B3,drainPeek,siteB3,csHzHelp,csPowerCut,csTruckIn,csDrainIn,csLights,csnStop,csNightGate,csNightEnter,csB3Night,csCaught};P4.av=()=>av;P4.dbgT=()=>({cl:S.cleared,fading,dlgN:dlgN?(dlgN.id||1):0,zone:S.zone,tr:typeof trBusy!=="undefined"?trBusy:null});P4.shopGame=n=>shopGame(n);P4.RG=()=>RG;P4.CS={cjPick,cjDrop,digSpot,talkCF,talkDS,talkGP,mealUse,sleepAt};P4.inSolid=(x,y,z)=>inSolid(x,y,z);P4.dbgF=()=>({inF:inFight(),act:pl.act&&pl.act.k,pose:pl.pose,fading,guard:pl.guard,ask:askEl&&!askEl.hidden});P4.near=()=>near&&near.label;P4.__gc=()=>gruntsClear();P4.T4={csJob,csWorkEnd,csDrawer,siteEnter,siteGo,siteExit,CS,drainDoor,drainPeek,drainExit,yunEvidence,DR,mbHit,mbDF:()=>DF,mbSpawn,mbTick,htFloorClear,htElevGo,roastChicken,hookPull,pressCharge,scrapThrow,slashArc,lrSpecial,spawnGrunts2,trailTick,animAvX:(d)=>animAv(d),syncHands,swingWp,get TRLv(){return TRL},caught,startClean,get TM(){return trashMesh},talkST,kbPush,dfHitX:(n)=>dfHit(n),htBouncer,htDoor,gruntHit,crateBreak,HTC,HT,htGate,htEnter,htStart:()=>htStart(),get GRv(){return GR},sparkFx,hideSleep,tryCar,get DRVv(){return DRV},get NEAR(){return near},get PK(){return pkCars},faint,PIT,pitEnter,pitDesk,pitMatch,pitMain,pitExit,get PITF(){return PIT_F},inSolid,inSolid,hzBossStart,hzBossHit,hzBossLose,hzS,get HZ(){return HZ},groundAt,assault,get DFv(){return DF},openMap,closeMap,get PC(){return pCars},carTick,sigPh,SIG,inHarlem,harlemTick,hzS,startPol:m=>startPol(m),get POL(){return POL},get DF(){return DF},HZ,get av(){return av},paintSkin,get LB(){return LB},inLobby,wearToggle,clothShop,talkSJ,lobbyTick,suited,useHand,swingWp,jailSwat,defeat,hands,syncHands,spawnSwat,addItem,has,pursueSet,pursueTick,get SWS(){return SWS},gate,crimeGate,exitPlaza,enterPlaza,stStarTick};P4.T3={PW,AGS,agentHit,pl,bossStart,bullyKO,bullyPolice,bullyFree,grabStart,struggle,bsTick,GR,get DF(){return DF},get held(){return pl.held},poDoor:()=>poDoor,bossWin};
P4.busy=()=>!!document.querySelector('.p4mini')||bagOpen||(askEl&&!askEl.hidden)||(dlg&&!dlg.hidden)||($('p4mg')&&!$('p4mg').hidden)||fading;

/* ================= 진입 · 프레임 ================= */
let built=false,saveT=0,lastLbl='';
// 💾 v372: 이어하기 — 저장된 위치·구역 그대로 복원 (예전엔 광장으로 돌아오면 항상 역 출구에서 시작)
function applyZonePos(){const x=S.x,y=S.y,z=S.z,ry=S.ry;try{if(S.zone==='plaza')enterPlaza(true);else if(PZ&&PZ.visible)exitPlaza()}catch(e){console.error(e)}
 if(x!=null&&isFinite(x)){pl.x=x;pl.y=y;pl.z=z;pl.ry=ry||0;pl.vy=0;B.P.yaw=(ry||0)+Math.PI;S.x=x;S.y=y;S.z=z;S.ry=ry}saveS()}
function snapPos(){if(!S||!P4.on)return;S.x=pl.x;S.y=pl.y;S.z=pl.z;S.ry=pl.ry;saveS()}
const P4MK=SKEY+'_manual';
P4.save=function(){if(!S)S=loadS();if(P4.on){S.x=pl.x;S.y=pl.y;S.z=pl.z;S.ry=pl.ry}saveS();const at=Date.now();try{localStorage.setItem(P4MK,JSON.stringify(Object.assign({},S,{savedAt:at})))}catch(e){return null}
 const hm=Math.floor((S.t%1440)/60),mm=Math.floor(S.t%60);return`D-${Math.max(0,100-dayIdx())} · ${dayIdx()+1}일째 ${String(hm).padStart(2,'0')}:${String(mm).padStart(2,'0')}`};
P4.manualInfo=function(){try{const o=JSON.parse(localStorage.getItem(P4MK)||'null');if(!o)return null;const d=Math.floor(((o.t||0)-6*60)/1440),hm=Math.floor(((o.t||0)%1440)/60),mm=Math.floor((o.t||0)%60),dt=new Date(o.savedAt||0);
 return`D-${Math.max(0,100-d)} · ${d+1}일째 ${String(hm).padStart(2,'0')}:${String(mm).padStart(2,'0')} (${dt.getMonth()+1}/${dt.getDate()} ${String(dt.getHours()).padStart(2,'0')}:${String(dt.getMinutes()).padStart(2,'0')} 저장)`}catch(_){return null}};
P4.loadManual=function(){let o=null;try{o=JSON.parse(localStorage.getItem(P4MK)||'null')}catch(_){}if(!o)return false;delete o.savedAt;try{localStorage.setItem(SKEY,JSON.stringify(o))}catch(_){return false}
 if(P4.on&&built){S=loadS();if(DF)dfEnd(0);DRV=null;pl.kneel=0;pl.stun=0;pl.pose=null;pl.act=null;applyZonePos();refreshAv();drawBar();drawHud();setZL();B.tip('📂 저장한 곳에서 다시 시작해요',2400)}return true};
document.addEventListener('visibilitychange',()=>{if(document.hidden)snapPos()});addEventListener('pagehide',snapPos);
P4.enter=function(){S=loadS();setTimeout(()=>{applyZonePos()},50);setTimeout(()=>{try{fridgeSync()}catch(_){}},0);try{if(S.q.lf1&&S.wear.top==='hood'&&S.wear.bottom==='pants')S.wear.bottom='jeans';if(has('pass')){takeItem('pass',cnt('pass'));if(!S.q.idGiven&&!has('idcard'))addItem('idcard',1,true);S.q.idGot=1}S.litter=(S.litter||[]).filter(inGateOK);if(S.job&&S.job.k==='clean')S.job.spots=S.job.spots.map(p=>inGateOK(p)?p:Math.floor(Math.random()*TSPOT.length))}catch(_){}if(!built){build();mkUI();av=mkPerson(Object.assign(playerLook(),{rig:1,fingers:1,real:false,headS:.93}));try{armMesh(av)}catch(e){console.error(e)}scene.add(av);spawnCore();train=mkTrain();built=true}
 S.in=1;pl.x=S.x;pl.y=S.y;pl.z=S.z;pl.ry=S.ry;pl.vy=0;pl.run=false;B.P.yaw=pl.ry+Math.PI;B.P.pitch=-.12;refreshAv();
 if(!S.job)spawnTrash();if(S.job){if(S.job.k==='clean')spawnTrash();if(S.job.k==='box'){freight.visible=true;freight.children.forEach((b,i)=>b.visible=i<S.job.left);if(S.job.carry)holdBox();dropped.forEach(m=>root.remove(m));dropped=[];(S.job.drop||[]).forEach(d=>boxMesh(d[0],d[1],d[2],d[3]||0))}}
 hud.hidden=false;setLabels(true);drawBar();drawHud();P4.on=true;saveS();
 const T=(m,ms,d)=>setTimeout(()=>{if(P4.on)B.tip(m,ms)},d);
 if(!S.intro){S.intro=1;saveS();const skip=(()=>{try{return localStorage.getItem('bw_p4skip')==='1'}catch(_){return false}})();T(skip?'⚡ 눈부신 빛에 휩쓸려… 정신을 차려 보니 낯선 지하철역 바닥이에요!':'…여긴 어디지? 지하철역…? 차가운 바닥에 누워 있었어요',3600,600);T('가방도, 장비도, 펫도 없어요… 런닝이랑 팬티뿐이에요!',3600,4400);T('💡 X: 상호작용 · ZR: 달리기 · 승강장 끝 박스촌의 할아버지에게 말을 걸어 봐요',4600,8200)}
 else B.tip('🚇 어나더 시티 중앙역으로 돌아왔어요',2200)};
P4.leave=function(){if(!P4.on)return;try{P4._gfxOff()}catch(_){}if(dlg&&!dlg.hidden){dlgQ=[];dlgNext()}if(pick){gauge.hidden=true;pick=null}S.x=pl.x;S.y=pl.y;S.z=pl.z;S.ry=pl.ry;S.in=0;saveS();P4.on=false;closeBag();if(askEl)askEl.hidden=true;hud.hidden=true;setLabels(false);if($('bFly'))$('bFly').classList.remove('on')};
P4.restart=function(){const was=P4.on;if(was){if(dlg&&!dlg.hidden){dlgQ=[];dlgNext()}if(pick){gauge.hidden=true;pick=null}closeBag();if(askEl)askEl.hidden=true}try{localStorage.removeItem(SKEY)}catch(_){}
 if(!was)return;S=fresh();clearJobs();if(breadBag){root.remove(breadBag.m);breadBag=null}for(const e of EXT.slice())remExt(e);pl.pose=null;pl.act=null;pl.vault=null;setDoor(0);if(NP.gd){NP.gd.mode='patrol';NP.gd.chase=0;NP.gd.x=20;NP.gd.z=-25}
 pl.x=S.x;pl.y=S.y;pl.z=S.z;pl.ry=S.ry;pl.vy=0;B.P.yaw=pl.ry+Math.PI;B.P.pitch=-.12;refreshAv();drawBar();drawHud();setZL();saveS();B.tip('🔄 4부를 처음(D-100)부터 다시 시작해요',2600)};
P4.dday=()=>{try{const o=JSON.parse(localStorage.getItem(SKEY)||'null');return o&&o.t!=null?Math.max(0,100-Math.floor(o.t/1440)):100}catch(_){return 100}};
P4.inside=()=>{try{const o=JSON.parse(localStorage.getItem(SKEY)||'null');return!!(o&&o.in)}catch(_){return false}};

const fv=new THREE.Vector3(),_hv=new THREE.Vector3();
function update(dt){kbTick(dt);try{throwTick(dt);fxTick(dt)}catch(e){console.error(e)}
 const prevH=hourNow();const carry=S.job&&S.job.carry;if(carry&&pl.run){pl.run=false;runLbl()}
 const mul=pl.run&&pl.moving?1.6:1;S.t+=dt*2.4;
 {const hw=setOn('hawaii')?.75:1;S.wt=Math.max(0,S.wt-dt*100/600*mul*hw);S.fd=Math.max(0,S.fd-dt*70/600*mul*(bufOn('d')?.5:1)*hw);S.sl=Math.max(0,S.sl-dt*60/600*(setOn('track')?.75:1))}
 try{vitTick()}catch(e){console.error(e)}
 if(pl.run&&pl.moving)S.sk.run=(S.sk.run||0)+dt*.25;
 hpmp();if(pl.block>0)pl.block-=dt;if(pl.frost>0){pl.frost-=dt}if(pl.kneel>0)pl.kneel-=dt;{const fe=$('p4frost');if(fe)fe.classList.toggle('on',pl.frost>0)}S.hp=Math.min(100,S.hp+dt*(pl.pose==='lie'?1.5:(S.wt>15&&S.fd>15?.6:.25)));if((update.ob=(update.ob||0)+dt)>.25){update.ob=0;drawOrbs()}
 if(S.wt<=0||S.fd<=0||S.sl<=0){S.zeroT=(S.zeroT||0)+dt;if(S.zeroT>25){faint();return}}else S.zeroT=0;
 // 수배 감소
 if(S.star>0&&NP.gd&&NP.gd.mode!=='chase'){S.calm=(S.calm||0)+dt*(S.hideT>0?3:1)*(pl.x>24.2&&pl.y>5?1.5:1);if(S.hideT>0)S.hideT-=dt*.2;if(S.calm>60){S.calm=0;S.star--;B.tip(S.star?`⭐ 수배가 조금 가라앉았어요 (${S.star})`:'✅ 수배가 풀렸어요',2000)}}else S.calm=0;
 if(alarmT>0){alarmT-=dt;if(alarmT<=0)$('p4alarm').classList.remove('on')}
 for(let i=0;i<4;i++){if(laneT[i]>0){laneT[i]-=dt;FLAPS[i].visible=false;FLAPS[i].userData.sol.off=true}else{FLAPS[i].visible=true;FLAPS[i].userData.sol.off=false}}
 if(door.userData.open&&!inOffice(pl.x,pl.z)&&Math.hypot(pl.x-OFFICE.dx,pl.z-OFFICE.dz)>2.5){doorT+=dt;if(doorT>5)setDoor(0)}
 // 이동
 const K=B.keys,j=B.joy,yaw=B.P.yaw;
 actTick(dt);
 if(pl.pose==='sit'||pl.pose==='squat'){const jm=Math.hypot(B.joy.x,B.joy.y)+(B.keys.KeyW||B.keys.KeyS||B.keys.KeyA||B.keys.KeyD?1:0);if(jm>.35)standUp()}
 if(pl.pose==='squat'&&(K.Space||B.jump)&&!pl.act&&!(S.job&&S.job.carry)){standUp();pl.vy=9.4;pl.g=false;pl.sqJ=performance.now();B.tone('triangle',280,520,.1,.03)}
 if(pl.act&&pl.act.k==='tatsu')tatsuTick(pl.act,dt);
 const cAct=pl.act&&(pl.act.k==='punch'||pl.act.k==='swing'||pl.act.k==='slam')&&!pl.pose;
 if((pl.act&&!cAct)||pl.pose){pl.moving=0;pl.vy=0}
 else if(pl.vault&&(pl.gz=null,true)){const v=pl.vault;v.t+=dt/.55;const k=Math.min(1,v.t);pl.x=v.x0+(v.x1-v.x0)*k;pl.z=v.z0+(v.z1-v.z0)*k;pl.y=6+Math.sin(k*Math.PI)*1.1;pl.moving=1;if(k>=1){pl.vault=null;pl.y=6;S.exitBy='jump';crimeGate(2,1)}}
 else if(VN){pl.moving=0}
 else if(pl.down>0){pl.down-=dt;pl.moving=0;pl.vy-=16*dt;const ny_=pl.y+pl.vy*dt,g_=groundAt(pl.x,pl.z,Math.max(ny_,pl.y));if(ny_<=g_){pl.y=g_;pl.vy=0;pl.g=true}else{pl.y=ny_;pl.g=false}}
 else if(pl.stun>0){pl.stun-=dt;pl.moving=0}
 else if(DRV){driveStep(dt,K,j,yaw)}
 else{
 let f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-j.y,s=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+j.x;const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}
 let dx=-Math.sin(yaw)*f+Math.cos(yaw)*s,dz=-Math.cos(yaw)*f-Math.sin(yaw)*s;const mag=Math.hypot(dx,dz);
 let sp=(cAct?(pl.g?.3:.95):1)*(pl.run?5.6:3.2)*(S.sl<15?.75:1)*(S.fd<10?.8:1)*(carry?.8:1.452)*(pl.guard?.45:1)*(pl.frost>0?.5:1)*1.3*(setOn('track')?1.1:1);
 if(pl.dash>0){pl.dash-=dt;sp=9;if(mag<.1){dx=Math.sin(pl.ry);dz=Math.cos(pl.ry)}else{dx/=mag;dz/=mag}}else if(mag>1){dx/=mag;dz/=mag}
 if(pl.dcd>0)pl.dcd-=dt;
 pl.moving=mag>.08||pl.dash>0?1:0;
 const nx=pl.x+dx*sp*dt,nz=pl.z+dz*sp*dt,top=pl.y+PH,st=pl.g?.55:.08;
 if(!boxHit(nx,pl.z,pl.y,top,st))pl.x=nx;if(!boxHit(pl.x,nz,pl.y,top,st))pl.z=nz;
 if(pl.moving&&pl.dash<=0&&!cAct)pl.ry=lerpAng(pl.ry,Math.atan2(dx,dz),Math.min(1,dt*12));
 if((K.Space||B.jump)&&pl.g){if(carry){if(!update.jw||performance.now()-update.jw>1500){update.jw=performance.now();B.tip('📦 박스를 들고는 점프할 수 없어요',1200)}}else if(!vaultTry()){pl.vy=8.6;pl.g=false;B.tone('triangle',300,420,.08,.025)}}
 if(pl.act&&pl.act.k==='slam'){const st_=pl.act.t;if(st_<.2){pl.vy=Math.max(pl.vy-16*dt,st_<.03?Math.max(pl.vy,2.6):-1)}else pl.vy=Math.max(-26,Math.min(pl.vy,0)-(18+(st_-.2)*120)*dt)}else pl.vy-=16*dt;let ny=pl.y+pl.vy*dt;const c=ceilAt(pl.x,pl.z,pl.y);if(pl.vy>0&&ny+PH>c){ny=c-PH;pl.vy=0}
 const g=groundAt(pl.x,pl.z,Math.max(ny,pl.y));
 if(ny<=g){pl.y=g;pl.vy=0;pl.g=true;if(pl.act&&pl.act.k==='slam'){pl.act={k:'slamL',t:0,dur:.48,touch:99,fired:1};slamImpact()}}else if(pl.g&&pl.vy<=0&&pl.y-g<.6){pl.y=g;pl.vy=0}else{pl.y=ny;pl.g=false}
 if(pl.y<-20){if(S.zone==='plaza'){pl.x=X(-17.4);pl.y=.3;pl.z=46;B.tip('😵 발을 헛디뎠어요… 중앙역 출구 앞으로 돌아왔어요',2400)}else{pl.x=26;pl.y=0;pl.z=0}pl.vy=0}}
 if(S.zone!=='plaza'&&!pl.vault){const gz=-30.05;if(pl.gz!=null&&pl.y>5.6&&pl.y<9.5&&pl.x>-6.6&&pl.x<6.6&&((pl.gz>gz)!==(pl.z>gz))){let lane=0,bd=99;for(let i=0;i<4;i++){const d=Math.abs(pl.x-(-4.8+i*3.2));if(d<bd){bd=d;lane=i}}
  if(!(laneT[lane]>0)){const inward=pl.z>gz;if(inward||!S.cleared){B.tip(inward?'🚨 개찰구를 뛰어넘어 들어왔어요 — 무임승차!':'🚨 개찰구를 뛰어넘었어요!',2200);if(!S.cleared)S.exitBy='jump';crimeGate(2,inward?0:1)}}}pl.gz=pl.z}
 // 셔터 · 출구
 const h=hourNow();
 if(pl.z<-50&&pl.y>10){if(h>=1&&h<5&&!S.cleared){pl.z=-49.6;if(!update.sh||performance.now()-update.sh>3000){update.sh=performance.now();B.tip('🚪 출구 셔터가 내려져 있어요 (새벽 1~5시)',2200)}}else if(pl.z<-52.3&&!S.cleared)stageClear()}
 // 역무실 잠입 감시
 if(inOffice(pl.x,pl.z)&&(S.q.errand===dayIdx()||S.q.legitBox===dayIdx())){S.q.stCaught=1}else if(inOffice(pl.x,pl.z)){const g=NP.gd;if(g&&g.mode!=='sleep'&&g.mode!=='chase'&&Math.hypot(g.x-OFFICE.dx,g.z-OFFICE.dz)<7&&guardSees(pl.x,pl.z,pl.y,9)){caught('office');return}
  if(stOnDuty()&&NP.st&&!S.q.stCaught){S.q.stCaught=1;pl.x=10.75;pl.z=-25.8;say(NP.st,[['👮','박 역무원','손님! 거긴 직원만 들어가요! 나오세요!']]);setDoor(0)}}else S.q.stCaught=0;
 npcUpd(dt);extUpd(dt);trainUpd(dt);breadUpd();pickTick(dt);if((update.gs=(update.gs||0)+dt)>.3){update.gs=0;glowSync()}glowTick(dt);
 // 박스 들고 이동 · 떨어뜨린 박스
 // 쓰레기 줍기
 // 상호작용 찾기
 near=null;let bd=9;const fx=Math.sin(pl.ry),fz=Math.cos(pl.ry);
 const cand=INT.filter(o=>(!o.inOffice||inOffice(pl.x,pl.z))&&(!o.cond||o.cond())).map(o=>{const L=o.dynLabel?o.dynLabel():null;return L?Object.assign({},o,{label:L}):o});
 if(S.job&&S.job.k==='clean')for(const m of trashMesh)cand.push({x:m.position.x,y:m.position.y,z:m.position.z,mesh:m,r:1.8,pri:7,trash:1,label:'🧹 쓰레기 줍기',pickup:1,fn:()=>pickTrash(m)});
 carCands(cand);
 if(S.zone==='plaza')for(const m of pzCanMesh)cand.push({x:m.position.x,y:0,z:m.position.z,mesh:m,r:1.6,pri:3,trash:1,label:m.userData.c[2]==='can'?'🥫 빈 캔 줍기':'📰 폐지 줍기',pickup:1,fn:()=>pickCan(m)});
 for(const m of dropped)cand.push({x:m.position.x,y:m.position.y-.28,z:m.position.z,mesh:m,r:1.4,label:'📦 박스 들기',pickup:1,fn:()=>{if(S.job.carry)return;pickupAnim(m.position.x,m.position.z,()=>{if(dropped.indexOf(m)<0||S.job.carry)return;root.remove(m);dropped.splice(dropped.indexOf(m),1);syncDrop();S.job.carry=true;holdBox();pl.run=false;runLbl();B.tip('📦 다시 들었어요 — 조심조심 (X로 내려놓기)',1600);saveS()})}});
 if(breadBag)cand.push({x:breadBag.x,y:0,z:breadBag.z,mesh:breadBag.m,r:1.4,label:'🥐 빵 봉지 살펴보기',pickup:1,fn:breadBagAct});
 const mn=NP.mn;if(mn&&mn.here&&mn.turned&&!(S.job&&S.job.carry))cand.push({x:-19.2,y:6,z:-20.6,r:1.9,label:'🤏 진열대 빵 슬쩍하기',fn:stealShop,pri:1});
 for(const o of cand){const ddx=o.x-pl.x,ddz=o.z-pl.z,d=Math.hypot(ddx,ddz);if(d>o.r||Math.abs(o.y-pl.y)>1.6)continue;const sc=d-(d>.01?(ddx*fx+ddz*fz)/d:1)*.6-(o.pri||0)*.3;if(sc<bd){bd=sc;near=o}}
 const trashNear=(S.job&&S.job.k==='clean'&&trashMesh.some(m=>Math.hypot(m.position.x-pl.x,m.position.z-pl.z)<2.6&&Math.abs(m.position.y-pl.y)<1.6))||(S.zone==='plaza'&&pzCanMesh.some(m=>Math.hypot(m.position.x-pl.x,m.position.z-pl.z)<2.4));
 {const nn=nearNPC();if(nn&&!trashNear&&!(near&&near.trash)&&(!near||Math.hypot(nn.x-pl.x,nn.z-pl.z)<Math.hypot(near.x-pl.x,near.z-pl.z)+(nn===NP.gp?1.6:.4)))near={x:nn.x,z:nn.z,npc:1,label:'대화 — '+nn.name.replace(/^\S+\s/,''),fn:()=>nn.talk(nn)}}
 if(!pick&&!trashNear&&!(near&&near.trash)){const pt=pickTarget();if(pt&&(!near||bd>.6))near={x:pt.x,z:pt.z,label:'🤏 소매치기 (X 길게 누르기)',pick:pt,fn:()=>{}}}
 hlTick(dt);
 let lb=near?'✖ X · '+near.label:'';if(pl.pose==='squat')lb='Ⓐ A · 일어나기'+(near?'  ·  ✖ X · '+near.label:'');if(!pl.pose&&!near&&nearBench())lb='Ⓐ A · 벤치에 앉기  ·  ✖ X · 눕기';if(S.job&&S.job.carry&&!pl.pose)lb=near&&near.deliver?'✖ X · 📦 매점에 배달하기':'✖ X · 📦 박스 내려놓기';if(pl.pose==='sit')lb='Ⓐ A · 일어나기  ·  ✖ X · 누워서 자기';if(lb!==lastLbl){lastLbl=lb;prompt.textContent=lb;prompt.classList.toggle('on',!!lb)}if(lb){const lc=$('p4loc');if(lc){const r_=lc.getBoundingClientRect(),t_=Math.round((r_.height?r_.bottom:r_.top)+6)+'px';if(prompt.style.top!==t_)prompt.style.top=t_}}
 if(S.job&&S.job.k==='clean'&&S.t>S.job.until+60&&!S.job.late){S.job.late=1;B.tip('⏰ 청소 시간이 지났어요 — 박 역무원에게 가면 절반은 받을 수 있어요',2800)}
 saveT+=dt;if(saveT>5){saveT=0;S.x=pl.x;S.y=pl.y;S.z=pl.z;S.ry=pl.ry;saveS()}
}
function lerpAng(a,b,t){let d=b-a;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return a+d*t}
function animAv(dt){const u=av.userData,t=performance.now()/1000,ph0=Math.floor(pl.ph/Math.PI);pl.ph+=dt*(pl.moving?(pl.run?10.9:8.1)*(av.userData.real?.82:1):0);if(pl.moving&&!DRV&&Math.floor(pl.ph/Math.PI)!==ph0&&Math.abs((pl.vy||0))<.5){const sd=(Math.floor(pl.ph/Math.PI)%2)?1:-1;try{a3step(pl.x+Math.cos(pl.ry)*.14*sd,pl.y,pl.z-Math.sin(pl.ry)*.14*sd,pl.run)}catch(_){}}let k=Math.min(1,dt*(pl.run?18:12));let P;
 av.rotation.order='YXZ';let rx=0,ry=pl.ry,px=pl.x,py=pl.y,pz=pl.z;
 if(pl.pose==='lie'){const L=pl.poseAt;P=Object.assign({},LIE,{crx:.01*Math.sin(t*1.2)});rx=-Math.PI/2;ry=L.ry;px=L.x;py=L.y;pz=L.z;k=Math.min(1,dt*6)}
 else if(pl.kneel>0&&pl.kdie){pl.kdT=(pl.kdT||0)+dt;const R_=kodPose('kneelF',pl.kdT,1);P=R_.P;rx=R_.rx;const fx_=Math.sin(pl.ry),fz_=Math.cos(pl.ry);px=pl.x-fx_*R_.back;pz=pl.z-fz_*R_.back;py=pl.y+R_.dy;k=Math.min(1,dt*16);if(pl.kdT>=R_.land&&!pl.kdL){pl.kdL=1;try{smokeFx(pl.x,pl.y+.1,pl.z,0xb8ae98,.7)}catch(_){}B.tone('sine',90,40,.35,.12);SHK=.2}}
 else if(pl.kneel>0){P=Object.assign({},SQUAT,{crx:.75,hx:-.55,sL:-.15,sR:-.15,eL:-.1,eR:-.1,sLz:.1,sRz:.1});k=Math.min(1,dt*9)}
 else if(pl.down>0){const tt=1.5-pl.down,R_=kodPose('trip',tt,1);P=R_.P;rx=R_.rx;const fx_=Math.sin(pl.ry),fz_=Math.cos(pl.ry);px=pl.x-fx_*R_.back;pz=pl.z-fz_*R_.back;k=Math.min(1,dt*16);if(tt>=R_.land&&!pl.downL){pl.downL=1;try{smokeFx(pl.x,pl.y+.1,pl.z,0xb8ae98,.6)}catch(_){}B.tone('sine',90,40,.3,.1);SHK=Math.max(SHK,.2)}if(pl.down<=dt*1.5)pl.downL=0}
 else if(pl.pose==='squat'&&pl.act&&(pl.act.k==='ckick'||pl.act.k==='sweep')){const L=pl.poseAt,a=pl.act,q=Math.min(1,a.t/a.dur);ry=L.ry;px=L.x;py=L.y;pz=L.z;k=Math.min(1,dt*30);
  if(a.k==='ckick'){const e=q<.35?kE(q/.35):1-kE((q-.55)/.45)*(q>.55?1:0);P=Object.assign({},SQUAT,{hR:-1.6+.25*e,kR:2.25-2.15*e,aR:.35*e,crx:.42-.28*e,prx:.08-.12*e,hx:-.28+.12*e,sL:-1.2,eL:-1.9,sLz:-.1,sR:-1.05,eR:-1.85,sRz:-.1})}
  else{const e=kE(Math.min(1,q/.2))*(q>.82?1-kE((q-.82)/.18):1),sp=kE(Math.min(1,Math.max(0,(q-.12)/.6)));ry=L.ry+sp*Math.PI*2*.95;P=Object.assign({},SQUAT,{hL:-1.75+.15*e,kL:2.35-2.25*e,aL:.3*e,crx:.42+.2*e,cry:-.3*e,sR:-.55*e-.8*(1-e),eR:-.05,sRz:.45*e+.18*(1-e),wR:-.6*e,sL:-1.2,eL:-1.8,hx:-.35})}}
 else if(pl.pose==='squat'){const L=pl.poseAt;P=Object.assign({},SQUAT,{crx:.42+.02*Math.sin(t*1.6),hx:-.28+.04*Math.sin(t*.7)});ry=L.ry;px=L.x;py=L.y;pz=L.z;k=Math.min(1,dt*9)}
 else if(pl.pose==='sit'){const L=pl.poseAt;P=Object.assign({},SIT,{crx:.06+.015*Math.sin(t*1.8),hx:.03*Math.sin(t*.8)});ry=L.ry;px=L.x;py=L.y;pz=L.z;k=Math.min(1,dt*8)}
 else if(pl.act){const a=pl.act,q=Math.min(1,a.t/a.dur),s=Math.sin(q*Math.PI);
  if(a.k==='drink')P={py:-.08*s,crx:.62*s,hx:.25*s,hL:-.2*s,hR:-.2*s,kL:.4*s,kR:.4*s,sL:-1.5*s,sR:-1.5*s,sLz:-.12*s,sRz:-.12*s,eL:-1.1*s,eR:-1.1*s,wL:-.4*s,wR:-.4*s};
  else if(a.k==='punch'||a.k==='swing'){P=atkPose(a,q)}
  else if(a.k==='tatsu'){ry=pl.ry+a.t*24;P={hR:-1.55,kR:.06,aR:.35,hL:-1.15,kL:1.75,aL:-.3,crx:-.12,prx:-.1,cry:0,sL:-.35,sR:-.35,sLz:1.35,sRz:1.35,eL:-.25,eR:-.25,hx:-.1,py:.05};k=Math.min(1,dt*30)}
  else if(a.k==='slam'){const up=a.t<.2,dv=Math.min(1,Math.max(0,(a.t-.2)/.35));P=up?{sL:-2.95,sR:-2.95,eL:-.3,eR:-.3,sLz:.2,sRz:.2,crx:-.3,hx:.15,kL:1.3,kR:1.3,hL:-1,hR:-1,py:.05}:{sL:-2.95+1.75*dv,sR:-2.95+1.75*dv,eL:-.3+.15*dv,eR:-.3+.15*dv,sLz:.2-.1*dv,sRz:.2-.1*dv,crx:-.1+.65*dv,hx:-.25*dv,kL:1.2-.2*dv,kR:1.2-.2*dv,hL:-1.1,hR:-1.1};k=Math.min(1,dt*(up?16:12))}
  else if(a.k==='slamL'){const r_=Math.min(1,a.t/.06),o_=a.t>.24?Math.min(1,(a.t-.24)/.24):0,w_=(1-o_);P={py:-.38*w_*r_,crx:.75*w_*r_,hx:-.2*w_,kL:1.6*w_,kR:1.2*w_,hL:-1.35*w_,hR:-.55*w_,aL:-.4*w_,sR:-.75*w_,eR:-.05,sRz:.15*w_,sL:-.4*w_,eL:-.7*w_,sLz:.3*w_};k=Math.min(1,dt*(a.t<.06?40:12))}
  else if(a.k==='throw'){const u=q;P=u<.3?{sL:-1.4,sR:-1.4,eL:-.9,eR:-.9,crx:.25}:u<.68?{sL:-3,sR:-3,eL:-.5,eR:-.5,crx:-.35,hx:.1,kL:.25,kR:.25}:{sL:-.6,sR:-.6,eL:-.1,eR:-.1,crx:.85,hx:-.35,kL:.7,kR:.7,hL:-.6,hR:-.6};k=Math.min(1,dt*18)}
  else if(a.k==='tong'){const sd=a.side||'R';P={crx:.18*s,hx:-.05*s};P['s'+sd]=-.75*s;P['e'+sd]=-.1*s;P['w'+sd]=-.2*s}
  else if(a.k==='pick')P={py:-.34*s,hL:-1.05*s,hR:-.85*s,kL:1.75*s,kR:1.45*s,aL:-.55*s,aR:-.45*s,crx:.62*s,sL:-1.05*s,sR:-1.15*s,sLz:.12,sRz:.12,eL:-.35*s,eR:-.3*s,wL:-.3*s,wR:-.3*s,hx:.25*s};
  else P={sR:-1.25*s,eR:-.25*s,wR:-.2*s,crx:.08*s,sLz:.06,eL:-.14,hx:-.05*s};k=Math.min(1,dt*18)}
 else{P=walkPose(pl.ph,pl.moving,pl.run,t);
  if(!pl.g&&!pl.vault){P.hL=-.7;P.hR=-.25;P.kL=1.1;P.kR=.5;P.sL=-.6;P.sR=.4;P.eL=P.eR=-.6}
  if(pl.vault){P.hL=P.hR=-1.2;P.kL=P.kR=1.4;P.sL=P.sR=-1.5;P.eL=P.eR=-.2;P.crx=.4}
  if(boxHeld||cjHeld){P.sL=P.sR=-1.05;P.eL=P.eR=-.55;P.sLz=P.sRz=-.05;P.cry=0;P.crx=.05}
  if(pick){P.sR=-.75;P.eR=-.9;P.crx=.12;P.hx=.15}
  if(pl.stun>0){P.crx=-.3;P.sL=P.sR=-2.2;P.eL=P.eR=-.4}
  if(pl.guard&&!pl.act){P.sL=P.sR=-1.45;P.eL=P.eR=-1.95;P.crx=.12;if(S.hand&&S.hand.L==='lid'){P.sL=-1.25;P.eL=-1.75;P.sLz=-.55;P.sR=-1.2;P.eR=-1.9;P.hx=.08}}
  else if(S.hand&&!boxHeld&&!cjHeld&&hcls(S.hand.R)==='2h'){const W=LMB.i;P.sR=W.s+(P.sR||0)*.08;P.sRz=W.z;P.eR=W.e;P.wR=W.w;P.sL=(P.sL||0)*.8;P.eL=Math.min(P.eL||0,-.15)}
  else if(S.hand&&!boxHeld&&!cjHeld)for(const sd of['L','R']){const k=S.hand[sd];if(!k)continue;if(k==='lid'&&pl.block>0){P.sL=-1.25;P.eL=-1.75;P.sLz=-.55;P.crx=.14;P.hx=.08;P.hL=-.3;P.kL=.3;P.kR=.25;continue}if(k==='brief'){P['s'+sd]=(P['s'+sd]||0)*.4;P['e'+sd]=-.06;P['s'+sd+'z']=.08}else if(k==='umb'&&pl.umbOn){P['s'+sd]=-2.75;P['e'+sd]=-.2}else if(k==='flash'&&pl.flashOn){P['s'+sd]=-1.3;P['e'+sd]=-.1}else{P['s'+sd]=(P['s'+sd]||0)*.5-.1;P['e'+sd]=Math.min(P['e'+sd]||0,-.45)}}}
 {const H_=hands(),hk=H_.L+'|'+H_.R+'|'+!!pl.flashOn+'|'+!!pl.umbOn+'|'+S.wear.bag;if(av.userData.hk!==hk)syncHands();if(HANDM.R&&H_.R==='lumber'){const sw=pl.act&&pl.act.two&&!pl.pose,m=sw?LMB.ms:LMB.mi,kk=Math.min(1,dt*(sw?22:10)),R_=HANDM.R.rotation;R_.x+=(m[0]-R_.x)*kk;R_.y+=(m[1]-R_.y)*kk;R_.z+=(m[2]-R_.z)*kk;HANDM.R.position.y+=((sw?LMB.ps:LMB.pi)-HANDM.R.position.y)*kk}}
 if(HANDM.L&&S.hand&&S.hand.L==='lid'){const up=(pl.block>0||pl.guard)&&!pl.act;HANDM.L.rotation.y+=((up?Math.PI/2:0)-HANDM.L.rotation.y)*Math.min(1,dt*16)}
 if(pl.hitT>0&&!pl.kneel){pl.hitT-=dt;const e=.5-pl.hitT,h0=e<.07?e/.07:Math.max(0,1-(e-.07)/.43),h=h0*h0*(3-2*h0),f=pl.hitF||1,sd=pl.hitS||1;
  P.crx=(P.crx||0)*(1-h)-.5*f*h;P.hx=(P.hx||0)*(1-h)-.8*f*h;P.hy=sd*.4*h;P.cry=sd*.28*h;P.sL=(P.sL||0)*(1-h)-.35*h;P.sR=(P.sR||0)*(1-h)-.35*h;P.sLz=.45*h;P.sRz=.45*h;P.eL=-.9*h;P.eR=-.9*h;P.hL=(P.hL||0)*(1-h)-.25*f*h;P.kL=(P.kL||0)*(1-h)+.3*h;P.hR=(P.hR||0)*(1-h)+.45*f*h;P.kR=(P.kR||0)*(1-h)+.45*h;P.py=(P.py||0)-.06*h;k=Math.max(k,Math.min(1,dt*(e<.07?30:14)))}
 {const L=pl.loco||(pl.loco={vx:0,vz:0,ax:0,az:0,land:0,lastG:true,fall:0}),id=1/Math.max(dt,1e-3);const rvx=(pl.x-(L.px==null?pl.x:L.px))*id,rvz=(pl.z-(L.pz==null?pl.z:L.pz))*id;L.px=pl.x;L.pz=pl.z;
  const ok=Math.hypot(rvx,rvz)<20,sm=Math.min(1,dt*9),nvx=ok?L.vx+(rvx-L.vx)*sm:L.vx,nvz=ok?L.vz+(rvz-L.vz)*sm:L.vz;L.ax+=((nvx-L.vx)*id-L.ax)*Math.min(1,dt*7);L.az+=((nvz-L.vz)*id-L.az)*Math.min(1,dt*7);L.vx=nvx;L.vz=nvz;
  const fx=Math.sin(pl.ry),fz=Math.cos(pl.ry),fa=clamp((L.ax*fx+L.az*fz)/26,-1,1),ta=clamp((L.ax*fz-L.az*fx)/26,-1,1),free=!pl.act&&!pl.pose&&!DRV&&!pl.kneel&&!(pl.hitT>0);
  if(free&&pl.g){P.crx=(P.crx||0)+fa*.26;P.pry=(P.pry||0)+ta*.12;P.cry=(P.cry||0)-ta*.1;P.hx=(P.hx||0)-fa*.14;P.sL=(P.sL||0)-fa*.22;P.sR=(P.sR||0)-fa*.22;if(fa<-.25){P.kL=(P.kL||0)-fa*.25;P.kR=(P.kR||0)-fa*.25;P.py=(P.py||0)+fa*.05}}
  if(pl.g&&!L.lastG&&!pl.act){L.land=Math.min(1,Math.max(.3,L.fall/11))}L.lastG=pl.g;if(!pl.g)L.fall=Math.max(L.fall,-(pl.vy||0));else if(L.land<=0)L.fall=0;
  if(L.land>0){L.land=Math.max(0,L.land-dt*3.4);const q=Math.sin(Math.min(1,L.land)*Math.PI*.5);P.py=(P.py||0)-.2*q;P.kL=(P.kL||0)+.85*q;P.kR=(P.kR||0)+.85*q;P.hL=(P.hL||0)-.45*q;P.hR=(P.hR||0)-.45*q;P.aL=(P.aL||0)+.3*q;P.aR=(P.aR||0)+.3*q;P.crx=(P.crx||0)+.32*q;P.sLz=(P.sLz||0)+.25*q;P.sRz=(P.sRz||0)+.25*q;k=Math.max(k,Math.min(1,dt*24))}
  if(!pl.g&&!pl.act&&!DRV){const up=clamp((pl.vy||0)/8,-1,1);P.kL=(P.kL||0)+.35+.25*Math.max(0,up);P.kR=(P.kR||0)+.55;P.hL=(P.hL||0)-.35-.3*Math.max(0,up);P.sL=(P.sL||0)-.4*Math.max(0,-up);P.sR=(P.sR||0)-.4*Math.max(0,-up);P.sLz=(P.sLz||0)+.35*Math.max(0,-up);P.sRz=(P.sRz||0)+.35*Math.max(0,-up)}
  if(!pl.moving&&free&&pl.g){const b=Math.sin(performance.now()/1000*1.7);P.crx=(P.crx||0)+.03*b;P.py=(P.py||0)+.007*b;P.sLz=(P.sLz||0)+.025*b;P.sRz=(P.sRz||0)+.025*b;P.hx=(P.hx||0)-.02*b}
  if(pl.rec>0){pl.rec=Math.max(0,pl.rec-dt);const q=pl.rec/.25,sd=pl.recS||'R';P['e'+sd]=(P['e'+sd]||0)-.55*q;P['s'+sd]=(P['s'+sd]||0)+.35*q;P.crx=(P.crx||0)-.12*q;P.cry=(P.cry||0)+(sd==='R'?.12:-.12)*q}}
 eatTick(dt,P);setPose(u,P,k);
 if(!pl.pose&&!pl.act&&pl.run&&pl.moving&&pl.g)py+=.11*Math.abs(Math.sin(pl.ph))-.02;
 av.position.set(px,py,pz);av.rotation.set(pl.dash>0?.3:pl.stun>0?-.15:rx,ry,0)}

let FPV=0;
function camUpd(){B.P.pitch=clamp(B.P.pitch,-1.15,.85);const yaw=B.P.yaw,pit=B.P.pitch;fv.set(-Math.sin(yaw)*Math.cos(pit),Math.sin(pit),-Math.cos(yaw)*Math.cos(pit));
 let hx=pl.x,hy=pl.y+1.6,hz=pl.z;if(pl.pose){av.updateMatrixWorld(true);const hp=av.userData.rig.chest.getWorldPosition(_hv);hx=hp.x;hy=hp.y+.55;hz=hp.z}if(DRV){hy=pl.y+2.4}const dM=DRV?(DRV.v.len>5?8:6.5):3.2;let d=dM;for(let t=.3;t<=dM;t+=.1){if(inSolid(hx-fv.x*t,hy-fv.y*t+.25,hz-fv.z*t)){d=Math.max(.35,t-.25);break}}
 cam.position.set(hx-fv.x*d,hy-fv.y*d+.25,hz-fv.z*d);if(CS.in||DR.in){const r=CS.in?csRoomAt(pl.x,pl.z):null,r3=DR.in?b3dRoomAt(pl.x,pl.z):null,b=r3?[X(r3.x0+.3),X(r3.x1-.3),r3.z0+.3,r3.z1-.3,DR.DY+4.6]:r?[X(r.x0+.3),X(r.x1-.3),r.z0+.3,r.z1-.3,CS.Y+(r.k==='g'?8:4.6)]:DR.in&&pl.z>-40?[X(99.3),X(104.7),-39.7,-12.2,DR.DY+4]:DR.in?[X(94.5),X(109.5),-54,-40.6,DR.DY+5.6]:null;if(b){cam.position.x=clamp(cam.position.x,b[0],b[1]);cam.position.z=clamp(cam.position.z,b[2],b[3]);cam.position.y=clamp(cam.position.y,(CS.in?CS.Y:DR.DY)+.3,b[4])}}if(HT.in&&pl.y>80){const r=htRoomAt(pl.x,pl.z);if(r){cam.position.x=clamp(cam.position.x,X(r.x0+.25),X(r.x1-.25));cam.position.z=clamp(cam.position.z,r.z0+.25,r.z1-.25);cam.position.y=clamp(cam.position.y,90.3,94.8)}}document.body.classList.toggle('p4fpv',!!FPV);if(FPV){cam.position.set(pl.x,pl.y+1.62+Math.sin(performance.now()/700)*.006,pl.z)}if(SHK>0){SHK=Math.max(0,SHK-.016);cam.position.x+=(Math.random()-.5)*SHK*.7;cam.position.y+=(Math.random()-.5)*SHK*.7}cam.rotation.set(pit,yaw,0);av.visible=!FPV&&!DRV&&d>(pl.pose?.25:.6);
 const a=innerWidth/innerHeight;if(Math.abs(cam.aspect-a)>.001){cam.aspect=a;cam.updateProjectionMatrix()}}
let hudT=0;
let fpsN=0,fpsT=0;
P4.frame=function(dt){if(!P4.on)return;FDT=dt;try{a3listen()}catch(_){}if(HSTOP>0){HSTOP-=dt;dt*=.05}fpsN++;fpsT+=dt;if(fpsT>=1){const f=Math.round(fpsN/fpsT),e=$('p4fps');if(e&&localStorage.getItem('bw_fps')!=='0'){e.textContent=f+' FPS · '+B.renderer.info.render.calls+'DC';e.className=f<25?'bad':f<45?'lo':''}fpsN=0;fpsT=0}if(slowT>0){slowT-=dt;dt*=.12}chaseFx(dt);
 if(!B.paused&&!P4.busy())update(dt);else if(!B.paused&&dlgN){npcUpd(0)}
 for(const L of lids){if(L&&L.userData.spin>0){L.userData.spin-=dt;const k=Math.max(0,L.userData.spin);L.rotation.y+=dt*16*k;L.position.y=6.92+Math.sin((1-k)*Math.PI)*.18}else if(L){L.position.y=6.92}}
 for(const f of FAUC){if(f.t>0){f.t-=dt;f.st.visible=f.dr.visible=true;f.st.scale.y=.85+Math.random()*.3;f.dr.scale.setScalar(.8+Math.random()*.4)}else if(f.st.visible){f.st.visible=f.dr.visible=false}}
 if(tDoor&&tDoor.userData.open&&Math.hypot(pl.x-24.1,pl.z+21.4)>2.6){tDoorT+=dt;if(tDoorT>6)setTDoor(0)}
 if(S&&S.zone!=='plaza'){if(pl.z<-38)drawExitView();const m=S.t%1440,sy=Math.sin((m/60-6)/12*Math.PI),nk=1-Math.max(0,Math.min(1,(sy+.08)/.35)),k=nk*Math.max(0,Math.min(1,(-40-pl.z)/12));amb.intensity=.62*(1-.5*k);hemi.intensity=.45*(1-.5*k);scene.fog.color.setRGB(.082*(1-k)+.04*k,.09*(1-k)+.05*k,.11*(1-k)+.1*k);scene.background.copy(scene.fog.color);upViewTick(dt);pursueTick(dt);stStarTick(dt)}litterTick(dt);if(S&&S.zone!=='plaza'&&S.cleared&&pl.y>11.5&&pl.z<-54.9&&Math.abs(pl.x)<3.4&&!fading)transit(()=>{if(dlg)dlg.hidden=true;dlgN=null;enterPlaza()});if(S&&S.zone==='plaza')pzTick(dt);else if(PZ&&PZ.visible){root.visible=true;PZ.visible=false;exitLight()}
 if(fDoor&&fDoor.userData.open&&Math.hypot(pl.x-8.8,pl.z+29.2)>3){fDoor.userData.open=0;fridgeSync()}
 if(gDoor&&!gDoor.userData.open&&NP.gd&&inGRoom()&&!fading&&!dlgN&&!(dlg&&!dlg.hidden)&&NP.gd.mode!=='scold'){gDoor.stuckT=(gDoor.stuckT||0)+dt;if(gDoor.stuckT>1.5){gDoor.stuckT=0;setGDoor(1);B.tip('🚪 철컥 — 경비실 문이 열렸어요',1800)}}else if(gDoor)gDoor.stuckT=0;
 if(gDoor&&gDoor.userData.open&&NP.gd&&NP.gd.mode!=='walkout'&&NP.gd.mode!=='scold'&&pl.x<23.4&&Math.hypot(pl.x-24.1,pl.z+27.4)>2.5){setGDoor(0)}
 for(const D of DOORS){const tg=D.m.userData.open?(D.m.userData.openAng||Math.PI/2):0;D.g.rotation.y+=(tg-D.g.rotation.y)*Math.min(1,dt*8)}
 animAv(dt);try{trailTick(dt)}catch(e){}camUpd();if(swirl)swirl.rotation.z+=dt*1.5;if(alarmT>0)alarmM.forEach(m=>m.material.color.setHex((performance.now()/250|0)%2?0xff3030:0x5de38a));else alarmM[0]&&alarmM[0].material.color.setHex(0x5de38a);
 hudT+=dt;if(hudT>.25){hudT=0;drawHud()}
 if(RG&&!document.querySelector('.p4rg'))RG=null;if(RG&&RG.frames++>2)return;try{atmoTick(dt);if(!ATM.stDust&&root){ATM.stDust=dustMotes(root,260,-30,30,.3,4.2,-4.5,3.6,0xfff0d0,.05)}}catch(e){console.error(e)}gfxTick(dt);if(B.render){const pz=S&&S.zone==='plaza',nk=pz?(PZ&&PZ.userData.nightK||0):.15;B.render(scene,cam,nk,(pz?.22+.55*nk:.12)+((window.P4FX&&P4FX.hz)||0)*.5)}else B.renderer.render(scene,cam)};
})();
