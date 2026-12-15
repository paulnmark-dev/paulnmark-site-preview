/* Paul&Mark 컨설턴트 워크스페이스 (내부용) v3
 * 화면: A 상담 시작 → B 진행(6단계) → C 교수설계 (면구AI 시안 조합, 형 "추천대로" 2026-12-15)
 * v3: 워크스페이스 = 입구·진행판, 실제 일은 재웅이(Slack). "재웅이에게 보내기"가 요청서를 복사하고 Slack을 열어요.
 *     문서 링크(구글 문서)를 붙이면 단계가 완료돼요. 강사 바꾸기, 자료 퉁! 넣기는 그대로.
 * 강사 추천 이유 로직은 paulnmark-site-preview programs-store/assets/app.js(factOf, factReasons, stRank)를 옮긴 것.
 */
(function(){
'use strict';
var C = window.PNM_CONTENT || {topics:[],fieldMap:{},modules:{}};
var INST = [];
var CLAUDE_URL = 'https://claude.ai/project/019dcdee-a348-702e-ad46-7eaeb407783e';
var SLACK_URL = 'https://app.slack.com/client/T0CJP5ETEMD/C0CRTKWUM4M';
var KINDS = ['요구 분석','강사 추천','교수설계','제안서','상세 강의안'];
var LINKS = [['proposal','제안서'],['lesson','상세 강의안'],['design','교수설계']];
var GUIDE = '붙여넣고, @재웅이형이 파란 이름으로 바뀌었는지 확인한 뒤 보내세요. 파일 자료는 같이 끌어다 넣으세요. 문서 링크는 답글로 와요.';
var FIELDS = [['AI','ai'],['기획력','plan'],['교수법','teach'],['리더십','lead'],['코칭','coach'],['조직문화','culture'],['4MAT','4mat'],['디자인씽킹','dt']];
var FIELD_MOD = {ai:'ai',plan:'plan',teach:'teach',lead:'lead',coach:'coach',culture:'culture','4mat':'teach',dt:'plan'};
var STEP_KO = {Connect:'연결하기',Attend:'주목하기',Image:'이미지화',Inform:'정보 제공',Practice:'연습하기',Extend:'확장하기',Refine:'다듬기',Perform:'실행하기'};
var QUAD = [
  {q:'Why',ko:'왜 배워야 하나',steps:['Connect','Attend'],rule:'Connect: 강사가 개념과 관련된 자기 이야기를 나눠요. Attend: 학습자가 자기 경험을 함께 분석해요.'},
  {q:'What',ko:'무엇을 이해하나',steps:['Image','Inform'],rule:'Image: 개념을 강한 이미지로 그려요. Inform: 주제에 맞는 전문 지식을 구체적으로 전해요.'},
  {q:'How',ko:'어떻게 해보나',steps:['Practice','Extend'],rule:'Practice: 배운 내용을 제대로 이해했는지 실습으로 확인해요. Extend: 내 실제 업무에 적용해 봐요.'},
  {q:'If',ko:'현장에선 어떻게',steps:['Refine','Perform'],rule:'Refine: 배운 것을 내 것으로 다듬어요. Perform: 사람들 앞에서 표현하며 숙달을 보여줘요.'}
];
var STEPS6 = [
  {k:'brief',t:'01 고객 요구 분석',d:'고객 원문과 조건을 차근차근 넣어요. 분석은 재웅이가 고객 표현과 해석을 나눠서 해요.'},
  {k:'inst',t:'02 강사 추천',d:'실제 경력 기준으로 추천하고, 담당자가 빼거나 직접 골라 넣어요.'},
  {k:'content',t:'03 기존 콘텐츠 검색',d:'재웅이가 Google Drive의 기존 제안서·강의안을 찾아 써요. 여기엔 사이트 기본 자료와 자료함이 보여요.'},
  {k:'design',t:'04 4MAT 교수설계',d:'재웅이가 4MATION 방식(핵심 개념 → 4MAT 8단계 → 커리큘럼 표)으로 설계해요.'},
  {k:'bundle',t:'05 교육 제안서',d:'재웅이가 형 제안서 지침대로 16쪽 이상 구글 문서로 만들어요. 링크가 오면 여기에 붙여요.'},
  {k:'lesson',t:'06 상세 강의안',d:'같은 설계로 강사용 상세 강의안(구글 문서)을 만들어요. 링크가 오면 여기에 붙여요.'}
];
var LABELS = ['고객 메일·자료','강사 수정 요청','강사가 준 자료','기타'];
var KEY = 'pnm4m_projects_v2';
var MAXF = 8*1024*1024;

var $ = function(id){return document.getElementById(id);};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function toast(t){var el=$('toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast';document.body.appendChild(el);}el.textContent=t;el.style.display='block';clearTimeout(el._t);el._t=setTimeout(function(){el.style.display='none';},2000);}
function kb(n){return n>1048576?(n/1048576).toFixed(1)+'MB':Math.max(1,Math.round(n/1024))+'KB';}
function uid(p){return (p||'x')+Date.now().toString(36)+Math.random().toString(36).slice(2,6);}

/* ---------- 파일 저장소 (IndexedDB: 큰 파일은 localStorage 대신 여기) ---------- */
var IDB=null;
function idb(){if(IDB)return IDB;IDB=new Promise(function(res,rej){try{var r=indexedDB.open('pnm4m_files',1);r.onupgradeneeded=function(){r.result.createObjectStore('f');};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};}catch(e){rej(e);}});return IDB;}
function fput(k,v){return idb().then(function(db){return new Promise(function(res,rej){var t=db.transaction('f','readwrite');t.objectStore('f').put(v,k);t.oncomplete=function(){res();};t.onerror=function(){rej(t.error);};});});}
function fget(k){return idb().then(function(db){return new Promise(function(res){var t=db.transaction('f','readonly');var q=t.objectStore('f').get(k);q.onsuccess=function(){res(q.result);};q.onerror=function(){res(null);};});}).catch(function(){return null;});}
function fdel(k){return idb().then(function(db){var t=db.transaction('f','readwrite');t.objectStore('f').delete(k);}).catch(function(){});}

/* ---------- 프로젝트 ---------- */
var cur=null, view='A', bStep='brief', cPhase=0, staged=[];
function newProject(){return {id:uid('p'),created:new Date().toISOString(),updated:'',form:{fields:[]},memo:'',brief:null,briefErr:null,design:null,designErr:null,chosen:null,chosenEdited:false,materials:[],notes:[],stale:false,lastRun:'',kinds:KINDS.slice(),sent:[],links:{}};}
function loadAll(){try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch(e){return [];}}
function saveAll(list){try{localStorage.setItem(KEY,JSON.stringify(list.slice(0,60)));return true;}catch(e){toast('저장 공간이 꽉 찼어요. 지난 프로젝트를 지워 주세요.');return false;}}
function isEmpty(p){return !p.memo&&!p.form.client&&!p.form.purpose&&!(p.form.fields||[]).length&&!(p.materials||[]).length&&!(p.notes||[]).length;}
function persist(force){
  if(!cur)return;
  if(!force&&isEmpty(cur))return;
  cur.updated=new Date().toISOString();
  var list=loadAll().filter(function(x){return x.id!==cur.id;});list.unshift(cur);saveAll(list);
}
function titleOf(p){var f=p.form||{};var a=f.client?f.client+' ':'';var b=f.purpose||f.audience||firstLine(p.memo)||'새 상담';return (a+b).slice(0,40);}
function firstLine(s){s=String(s||'').trim();if(!s)return '';var m=s.split(/[\n.!?]/)[0];return m.slice(0,34)+(m.length>34?'…':'');}
function openProject(id){var p=loadAll().filter(function(x){return x.id===id;})[0];if(p){cur=normalize(p);return true;}return false;}
function normalize(p){p.form=p.form||{fields:[]};p.form.fields=p.form.fields||[];p.materials=p.materials||[];p.notes=p.notes||[];p.kinds=p.kinds||KINDS.slice();p.sent=p.sent||[];p.links=p.links||{};return p;}
function pid(p){return 'PM-'+(p||cur).id.slice(-6).toUpperCase();}
function lastSent(p){p=p||cur;var s=p.sent||[];return s.length?s[s.length-1]:null;}
function hm(iso){var d=new Date(iso);if(isNaN(d))return '';var z=function(n){return (n<10?'0':'')+n;};return z(d.getMonth()+1)+'/'+z(d.getDate())+' '+z(d.getHours())+':'+z(d.getMinutes());}

/* ---------- 라우팅: #/ · #/p/<id>/<step> · #/p/<id>/design ---------- */
function go(v,opt){opt=opt||{};
  if(v==='A'){location.hash='#/';return;}
  if(!cur)cur=newProject();
  if(isEmpty(cur)){var last=loadAll()[0];if(last&&!opt.fresh){cur=normalize(last);}else if(!opt.fresh){toast('먼저 고객 상담 내용을 넣어 주세요');return;}}
  persist(true);
  if(v==='B')location.hash='#/p/'+cur.id+'/'+(opt.step||bStep);
  if(v==='C')location.hash='#/p/'+cur.id+'/design';
}
function route(){
  var h=location.hash.replace(/^#\/?/,'').split('/');
  if(h[0]==='p'&&h[1]){
    if(!cur||cur.id!==h[1]){if(!openProject(h[1])){location.hash='#/';return;}}
    if(h[2]==='design'){view='C';}else{view='B';if(h[2]&&STEPS6.some(function(s){return s.k===h[2];}))bStep=h[2];}
  } else { view='A'; if(!cur||loadAll().some(function(x){return x.id===cur.id;}))cur=newProject(); }
  render();
}

/* ---------- 강사 추천 (규칙 기반, 사이트 미리보기 로직 이식) ---------- */
var GUAR_TXT='폴앤마크가 보장하는 전임·전속 강사예요';
var RT={SAT:'관련 강의 만족도가 높아요',SKILL:'강의력이 뛰어난 강사예요',FLEX:'가격 유연성은 물론, 평균 이상의 강의력을 갖췄어요',FAME:'이 분야의 저명도와 전문성이 높아요',VALUE:'분야 저명도는 보통이지만, 강의비가 합리적이에요',HEART:'진심 어린 마음으로 강의하는 강사예요',FIELD:'현장 경험이 풍부해요',ENGAGE:'참여형 진행이 강점이에요',CUSTOM:'조직 상황에 맞춘 맞춤 설계가 강점이에요',REPEAT:'재의뢰가 많은 강사예요',ENERGY:'에너지 넘치는 진행으로 몰입도가 높아요'};
var BIGRE=/삼성|LG|SK|현대|포스코|POSCO|롯데|한화|CJ|GS|두산|KT(?![a-z])|신세계|아모레|네이버|카카오|농협|국민은행|KB|신한|하나은행|하나금융|우리은행|대한항공|LS(?![a-z])|효성|코오롱|이마트|미래에셋|메리츠|교보|한국타이어|넥센|대상그룹|대림|아워홈|종근당|S-OIL|에쓰오일|유한킴벌리|한진|기아|녹십자|GC|Yahoo|Google|Microsoft|IBM|SONY|소니|포르쉐|르노|까르띠에|GUCCI|몽클레르|푸르덴셜|대신증권|다케다/;
var PUBRE=/공사|공단|교육청|교육지원청|시청|구청|도청|군청|진흥원|정부|국회|공무원|교육부|행정안전부|고용노동부|경찰|소방|국방|육군|해군|공군|한국수력원자력|한국전력|대법원|가정법원|행정법원|지방법원|검찰|연구회|문화재단|학생문화원|청소년수련관|Wee 센터/;
var CERTRE=/Certif|Trainer|Facilitator|퍼실리테이터|Coach|지도자|지도사|상담사|인증|Practitioner|Specialist|Therapist|Teacher|전문가|MC/i;
var CERTNO=/^(Bachelor|Master of|Diploma|Almost|Numerous|Self-taught|Professional|Market-based|Ongoing)|박사|과정|수료|이수|졸업|컨설팅/;
var CTOP={'4mat':/4MAT/i,teach:/4MAT|Facilitat|퍼실리테이/i,plan:/4MAT/i,dt:/Design ?thinking|IDEO|디자인 ?씽킹/i,coach:/Coach|코칭|코치/i,lead:/Leader|리더/i,culture:/SmoothTeam|Appreciation|Apperciation|사랑의 언어|Love languages|Lovak/i,sim:/Marketplace/i,team:/레크리에이션|Recreation|SmoothTeam/i,counsel:/상담|Therapist|치료/i,act:/ACT Certified/i};
var METRO=['서울','경기','인천','온라인'];
function shortEv(s){s=String(s).replace(/^\d{4}(\s*[-~]\s*\d{4})?\.?\s*/,'');var i=s.indexOf(', ');return (i>8?s.slice(0,i):s).trim();}
function bookTitle(s){return String(s).replace(/^\d{4}\s+/,'').replace(/\s*[\[(][^\])]*[\])]\s*$/,'').trim();}
function factOf(ins){if(ins.__f)return ins.__f;var sec=function(re){return (ins.careers||[]).filter(function(s){return re.test(s.title);}).reduce(function(a,s){return a.concat(s.items||[]);},[]);};
  var certs=sec(/^주요 자격$/).filter(function(x){return CERTRE.test(x)&&!CERTNO.test(x.replace(/^\d{4}\s+/,''));});
  var books=ins.name==='이정화'?[]:sec(/^저서$/).filter(function(x){return x.length>3&&!/^외 다수$/.test(x);});
  var media=sec(/^방송이력$/).filter(function(x){return !/관련 도서|\(.*북스\)$/.test(x);});
  var lec=sec(/강의 이력|주요 경력|주요 이력|^경력$/);
  var orgs=[];sec(/강의 이력|기업|기관|청소년|주요 경력|주요 이력|^경력$/).forEach(function(l){l.split(/,\s*/).forEach(function(n){n=n.replace(/\s*외 다수$/,'').trim();if(n)orgs.push(n);});});
  var big=[];orgs.forEach(function(n){if(BIGRE.test(n)&&!PUBRE.test(n)&&big.indexOf(n)<0)big.push(n);});
  var pub=[];orgs.forEach(function(n){if(PUBRE.test(n)&&pub.indexOf(n)<0)pub.push(n);});
  var univ=sec(/^대학$/).join(', ').split(/,\s*/).filter(Boolean);lec.forEach(function(l){if(/대학교|University|대학원/.test(l)&&univ.indexOf(l)<0)univ.push(l);});
  var lec2=sec(/강의 이력/);var exec=lec2.filter(function(l){return /임원|팀장|경영진|CEO|관리자|부서장|본부장|지점장|\bExecs?\b|\bVP\b/.test(l)&&!/학생 팀장/.test(l);});
  var eng=lec2.filter(function(l){return /English|영어로 강의/.test(l);}).concat(sec(/주요 자격/).filter(function(l){return /한\/영/.test(l);}));
  ins.__f={certs:certs,books:books,media:media,big:big,pub:pub,univ:univ,exec:exec,eng:eng};return ins.__f;}
function certFor(F,keys){var hit=null;keys.some(function(k){var re=CTOP[k];if(!re)return false;var c=F.certs.filter(function(x){return re.test(x);});if(c.length){hit=c.filter(function(x){return /Master|Advanced/i.test(x);})[0]||c[0];return true;}return false;});return hit;}
function factReasons(ins,keys,kwRes){var F=factOf(ins),r=[],o=[];
  var tc=certFor(F,keys||[]);if(tc)r.push('이 분야 전문 자격을 갖췄어요 ('+shortEv(tc)+')');
  var rb=(kwRes&&kwRes.length)?F.books.filter(function(b){return kwRes.some(function(re){return re.test(b);});})[0]:null;if(rb)r.push('관련 저서가 있어요: 『'+bookTitle(rb)+'』');
  if(F.exec.length)r.push('임원·리더 대상 강의 이력이 있어요');
  if(F.big.length>=3)r.push('대기업 출강 이력이 많아요');
  if(F.media.length)r.push('세바시·방송 출연 강사예요');
  if(!tc&&F.certs.length)o.push('전문 자격 보유: '+shortEv(F.certs.filter(function(x){return /Master|Advanced/i.test(x);})[0]||F.certs[0]));
  if(!rb&&F.books.length)o.push('저서가 있어요: 『'+bookTitle(F.books[0])+'』');
  if(F.pub.length)o.push('공공기관 출강 이력이 있어요');
  if(F.univ.length)o.push('대학 강의 이력이 있어요');
  if(F.eng.length)o.push('영어 강의가 가능해요');
  var cyb=/^confirmed/.test(ins.career_years_source||'')?ins.career_years_band:'';if(cyb)o.push('강의 경력 '+cyb);
  return {main:r,other:o};}
/* 'AI'는 대소문자 무시 정규식이면 portraits, AIESEC 같은 단어에도 걸려서 엄격한 규칙으로 바꿈 */
var KW_STRICT={ai:/(^|[^A-Za-z])AI([^A-Za-z]|$)|인공지능|에이전트|생성형|챗GPT|ChatGPT|(^|[^A-Za-z])GPT|(^|[^A-Za-z])(DX|AX)([^A-Za-z]|$)|디지털 전환|자동화/};
function kwOf(t){return KW_STRICT[t.id]||t.kw;}
function topicsOf(txt,ids){var out=(ids||[]).slice();(C.topics||[]).forEach(function(t){if(out.indexOf(t.id)<0&&txt&&kwOf(t).test(txt))out.push(t.id);});return out;}
function tagsForTopics(tps){var fm=C.fieldMap||{},o=[];tps.forEach(function(t){(fm[t]||[]).forEach(function(x){if(o.indexOf(x)<0)o.push(x);});});return o;}
function careerHit(ins,kws){if(!kws.length)return '';var hit='';(ins.careers||[]).some(function(s){return /강의 이력|주요 경력|^경력$/.test(s.title)&&(s.items||[]).some(function(it){if(kws.some(function(r){return r.test(it);})){hit=it;return true;}return false;});});return hit;}
function stRank(ins){var s=ins.staff_type;return s==='전임'?0:s==='전속'?1:s==='파트너'?(ins.alumni?1:3):4;}
function recommend(){
  var fieldIds=(allFields()).map(function(f){return (FIELDS.filter(function(x){return x[0]===f;})[0]||[])[1];}).filter(Boolean);
  var txt=[cur.form.purpose,cur.form.audience,cur.memo].join(' ');
  var tps=topicsOf(txt,fieldIds);
  var tags=tagsForTopics(tps);
  var keys=tps.slice();if(/팀빌딩|레크리에이션/.test(txt))keys.push('team');if(/상담|심리/.test(txt))keys.push('counsel');if(/시뮬레이션|마켓플레이스|Marketplace/i.test(txt))keys.push('sim');
  var kws=(C.topics||[]).filter(function(t){return tps.indexOf(t.id)>=0;}).map(kwOf);
  var fmt=cur.form.format, region=cur.form.region;
  var out=INST.map(function(ins,i){
    var hit=(ins.programs||[]).filter(function(p){return tags.indexOf(p)>=0;});
    var ch=careerHit(ins,kws);
    var rel=hit.length+(ch?0.5:0);
    var cond=ins.conditions||{},chk=[];
    var fmtBad=!!(fmt&&cond.formats&&cond.formats.indexOf(fmt)<0);
    if(fmtBad)chk.push(cond.formats.join('·')+'만 진행하는 강사예요');
    if(region&&!METRO.some(function(m){return region.indexOf(m)>=0;})&&cond.regions!=='전국')chk.push('이 지역('+region+')은 출장 협의가 필요해요');
    if(cond.note_public)chk.push('"'+cond.note_public+'"');
    var w=[],st=ins.staff_type;
    if(st==='전임'||st==='전속')w.push(GUAR_TXT);
    if(ins.alumni)w.push('폴앤마크 출신 강사예요');
    (ins.reason_tags||[]).filter(function(k){return RT[k];}).slice(0,2).forEach(function(k){w.push(RT[k]);});
    var fr=factReasons(ins,keys,kws),pool=fr.main.slice();
    if(hit.length)pool.push("'"+hit.join(', ')+"' 분야 강사예요");
    if(ch)pool.push('관련 출강 이력이 있어요: '+ch);
    fr.other.forEach(function(x){pool.push(x);});
    pool.forEach(function(x){if(w.length<3&&w.indexOf(x)<0)w.push(x);});
    return {ins:ins,i:i,rel:rel,hit:hit,why:w,chk:chk,fmtBad:fmtBad};
  });
  out.sort(function(a,b){return (a.fmtBad-b.fmtBad)||(stRank(a.ins)-stRank(b.ins))||(b.rel-a.rel)||(a.i-b.i);});
  var rel=out.filter(function(x){return x.rel>0&&!x.fmtBad;});
  return {tps:tps,tags:tags,top:rel.slice(0,5),more:rel.slice(5),rest:out.filter(function(x){return rel.indexOf(x)<0;})};
}
function badges(ins){var s=ins.staff_type,h='';if(s==='전임'||s==='전속')h+='<span class="badge full">'+esc(s)+'</span>';else if(s==='파트너')h+='<span class="badge pt">파트너</span>';if(ins.alumni)h+='<span class="badge al">출신</span>';return h;}

/* ---------- 강사 선택 (담당자) ---------- */
var REC=null;
function recAll(){REC=recommend();var m={};REC.top.concat(REC.more,REC.rest).forEach(function(x){m[x.ins.name]=x;});REC.map=m;return REC;}
function chosenList(){
  var R=REC||recAll();
  if(!cur.chosenEdited)cur.chosen=R.top.map(function(x){return x.ins.name;});
  return (cur.chosen||[]).map(function(n){return R.map[n];}).filter(Boolean);
}
function editChosen(fn){chosenList();cur.chosen=(cur.chosen||[]).slice();fn(cur.chosen);cur.chosenEdited=true;persist(true);render();}
function insCard(x,rank,ops){
  var ins=x.ins,ph=ins.photo?'<img src="'+esc(ins.photo)+'" alt="" loading="lazy">':'<span class="ph0">'+esc(ins.name.charAt(0))+'</span>';
  var v=(ins.videos||[])[0];
  return '<div class="ins">'+ph+'<div class="body"><div class="nm">'+(rank?'<span class="rk">'+rank+'</span>':'')+'<b>'+esc(ins.name)+'</b>'+badges(ins)+'<span class="sub">'+esc(ins.role||'')+'</span></div>'+
    (x.why.length?'<ul>'+x.why.slice(0,3).map(function(r){return '<li>'+esc(r)+'</li>';}).join('')+'</ul>':'')+
    (x.chk.length?'<div class="chk">확인: '+x.chk.map(esc).join(' · ')+'</div>':'')+
    (v&&v.id?'<a href="https://www.youtube.com/watch?v='+esc(v.id)+'" target="_blank" rel="noopener">영상: '+esc(v.title||'보기')+'</a>':'')+
    '</div>'+(ops||'')+'</div>';
}

/* ---------- AI ---------- */
function callAI(task,input){
  return fetch('api/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task:task,input:input})})
    .then(function(r){var ct=r.headers.get('content-type')||'';if(!r.ok||ct.indexOf('json')<0)return {error:'AI_KEY_MISSING',offline:true};return r.json();})
    .catch(function(){return {error:'AI_KEY_MISSING',offline:true};});
}
function verbatim(quotes,memo){var flat=function(s){return String(s||'').replace(/\s+/g,' ').trim();};var m=flat(memo);return (quotes||[]).map(function(q){return String(q||'').trim();}).filter(function(q){return q&&(memo.indexOf(q)>=0||m.indexOf(flat(q))>=0);});}
function fieldIdsOf(list){return (list||[]).map(function(f){return (FIELDS.filter(function(x){return x[0]===f;})[0]||[])[1];}).filter(Boolean);}
function modulesFor(fields){var ids=[];fieldIdsOf(fields).forEach(function(t){var m=FIELD_MOD[t];if(m&&ids.indexOf(m)<0)ids.push(m);});return ids.map(function(id){return C.modules[id];}).filter(Boolean);}
function allFields(){var f=(cur.form.fields||[]).slice();((cur.brief&&cur.brief.fields)||[]).forEach(function(x){if(f.indexOf(x)<0&&FIELDS.some(function(y){return y[0]===x;}))f.push(x);});return f;}
function matsForAI(){
  var texts=(cur.materials||[]).filter(function(m){return m.text;}).map(function(m){return {label:m.label,who:m.who||'',name:m.name||'',text:String(m.text).slice(0,20000)};});
  var fl=(cur.materials||[]).filter(function(m){return m.file;});
  var budget=3.5*1024*1024, out=[], skipped=[];
  return fl.reduce(function(p,m){return p.then(function(){if(m.size*1.37>budget){skipped.push(m.name);return;}return fget(m.id).then(function(d){if(!d){skipped.push(m.name);return;}budget-=d.length;out.push({label:m.label,who:m.who||'',name:m.name,mime:m.mime,data:String(d).replace(/^data:[^,]*,/,'')});});});},Promise.resolve()).then(function(){return {texts:texts,files:out,skipped:skipped};});
}
function aiInput(extra){
  return matsForAI().then(function(M){
    var ch=chosenList().map(function(x){return {name:x.ins.name,staff:x.ins.staff_type||'',alumni:!!x.ins.alumni,role:x.ins.role||'',why:x.why.slice(0,3)};});
    return Object.assign({form:cur.form,memo:cur.memo,materials:M.texts,files:M.files,skippedFiles:M.skipped,notes:(cur.notes||[]).map(function(n){return n.t;}),chosen:ch},extra||{});
  });
}
var RUNNING=false;
function runAll(){
  if(RUNNING)return;
  if(!cur.memo.trim()&&!cur.form.purpose&&!(cur.form.fields||[]).length&&!(cur.materials||[]).length){toast('상담 내용이나 목적·분야를 먼저 넣어 주세요');return;}
  RUNNING=true;persist(true);render();
  aiInput().then(function(inp){return callAI('brief',inp);}).then(function(r){
    if(r&&r.ok){var d=r.data||{};var q=verbatim(d.problemQuotes,cur.memo);d.dropped=(d.problemQuotes||[]).length-q.length;d.problemQuotes=q;cur.brief=d;cur.briefErr=null;}
    else{cur.briefErr=(r&&r.error)||'AI_FAILED';cur.briefErrObj=r;if(cur.briefErr!=='AI_KEY_MISSING')cur.brief=cur.brief||null;}
    REC=null;render();
    return aiInput({brief:cur.brief,modules:modulesFor(allFields())}).then(function(inp){return callAI('design',inp);});
  }).then(function(r){
    if(r&&r.ok){cur.design=r.data;cur.designErr=null;}
    else{cur.designErr=(r&&r.error)||'AI_FAILED';cur.designErrObj=r;}
    if(!(cur.briefErr==='AI_KEY_MISSING'||cur.designErr==='AI_KEY_MISSING'))cur.stale=false;
    cur.lastRun=new Date().toISOString();
  }).finally(function(){RUNNING=false;persist(true);render();
    if(cur.briefErr==='AI_KEY_MISSING')toast('AI 연결 대기 중이에요. 자료는 저장됐고 클로드 묶음에는 바로 들어갔어요.');});
}
function markStale(){if((cur.sent||[]).length)cur.stale=true;}
function waitBox(what){var s=lastSent();return '<div class="wait">'+(s?'재웅이가 Slack에서 진행 중':'재웅이에게 보내면 시작돼요')+'<small>'+esc(what)+'은(는) "재웅이에게 보내기" 뒤 재웅이가 구글 문서로 만들어 Slack 답글로 보내요.'+(s?' (보낸 시각 '+esc(hm(s.at))+')':'')+'</small></div>';}

/* ---------- 재웅이에게 보내기 (요청서) ---------- */
function reqTitle(){var f=cur.form;return f.purpose||f.audience||firstLine(cur.memo)||'새 상담';}
function reqText(type){
  var fix=type==='fix',f=cur.form,L=[],s=lastSent(),since=fix&&s?s.at:'';
  L.push('@재웅이형 ['+(fix?'수정 요청':'컨설팅 요청')+'] '+pid()+' '+(f.client||'고객사 미정')+' '+reqTitle());
  L.push('');
  L.push('1) 요청 종류: '+(fix?'수정 · 아래 7)의 문서를 고쳐 주세요 (대상: ':'')+((cur.kinds&&cur.kinds.length?cur.kinds:KINDS).join(' / '))+(fix?')':''));
  L.push('');
  L.push('2) 고객 원문 (그대로):');
  if(fix&&s&&s.memo===cur.memo)L.push('(처음 요청서와 같음)');else L.push(cur.memo||'(없음)');
  L.push('');
  L.push('3) 조건');
  var pk=function(v){return v||'(미정)';};
  [['고객사',f.client],['담당자',f.contact],['대상·인원',f.audience],['목적',f.purpose],['단기/장기',f.term],['형태',f.format],['총 시간·회차',f.duration],['예산',f.budget],['지역',f.region],['일정',f.schedule],['분야',(f.fields||[]).join(', ')]].forEach(function(r){L.push('- '+r[0]+': '+pk(r[1]));});
  L.push('');
  L.push('4) 담당자가 고른 강사');
  if(cur.chosenEdited){var ch=chosenList();if(ch.length)ch.forEach(function(x,i){var ins=x.ins;L.push((i+1)+') '+ins.name+' ('+[ins.staff_type,ins.alumni?'폴앤마크 출신':''].filter(Boolean).join(', ')+')'+(ins.role?' - '+ins.role:''));x.why.slice(0,3).forEach(function(w){L.push('   · '+w);});});else L.push('재웅이가 추천');}
  else L.push('재웅이가 추천');
  L.push('');
  var M=(cur.materials||[]).filter(function(m){return !since||(m.at||'')>since;}),old=(cur.materials||[]).length-M.length;
  L.push('5) 참고 자료'+(fix&&old?' (새로 넣은 것만, 이전에 보낸 '+old+'개는 생략)':''));
  if(!M.length)L.push('(없음)');
  M.forEach(function(m,i){var head=(i+1)+') ['+m.label+']'+(m.who?' 강사 '+m.who:'')+(m.name?' · '+m.name:'');
    if(m.file)L.push(head+' ('+kb(m.size)+') → 파일은 이 글에 같이 첨부해 주세요');
    else{L.push(head);L.push(String(m.text||''));}});
  L.push('');
  var N=(cur.notes||[]).filter(function(n){return !since||(n.at||'')>since;});
  L.push('6) 요청 사항');
  if(!N.length)L.push('(없음)');N.forEach(function(n){L.push('- '+n.t);});
  L.push('');
  L.push('7) 이미 만든 문서 링크');
  var any=false;LINKS.forEach(function(l){if(cur.links[l[0]]){any=true;L.push('- '+l[1]+': '+cur.links[l[0]]);}});
  if(!any)L.push('(없음, 새로 만들어 주세요)');
  return L.join('\n');
}
function copyText(txt){
  var ok=false,ta=document.createElement('textarea');ta.value=txt;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.top='-1000px';document.body.appendChild(ta);ta.select();
  try{ok=document.execCommand('copy');}catch(e){ok=false;}ta.remove();
  if(!ok&&navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toast('복사됐어요');}).catch(function(){toast('자동 복사가 안 돼요. 아래 글을 직접 복사해 주세요');});}
  return ok;
}
function sendReq(type){
  if(!cur.memo.trim()&&!(cur.materials||[]).length&&!(cur.notes||[]).length){toast('고객 원문이나 자료를 먼저 넣어 주세요');return;}
  if(type==='req'&&(!cur.kinds||!cur.kinds.length)){toast('요청 종류를 하나 이상 골라 주세요');return;}
  var txt=reqText(type);
  var ok=copyText(txt);
  var w=null;try{w=window.open(SLACK_URL,'_blank','noopener');}catch(e){}
  cur.sent.push({type:type,at:new Date().toISOString(),memo:cur.memo});cur.stale=false;persist(true);render();
  showGuide(txt,ok);
  if(ok)toast('복사됐어요');
}
function showGuide(txt,ok){
  $('drawerHost').innerHTML='<div class="drawer-bg" id="dbg"><div class="drawer guide" role="dialog" aria-label="재웅이에게 보내기"><div class="bar" style="justify-content:space-between"><span class="eyebrow">재웅이에게 보내기 · '+esc(pid())+'</span><button type="button" class="secondary sm" id="gClose">닫기</button></div>'+
    '<h2>'+(ok?'요청서가 복사됐어요':'아래 요청서를 복사해 주세요')+'</h2><ol class="steps"><li>Slack #강사추천시스템ai교수설계4mation통합 채널이 새 탭에 열렸어요. (안 열렸으면 <a href="'+SLACK_URL+'" target="_blank" rel="noopener">여기</a>)</li><li>'+esc(GUIDE)+'</li><li>문서 링크가 오면 05·06 단계의 "문서 링크 붙이기"에 넣어 주세요.</li></ol>'+
    '<label class="lb" for="reqTxt">요청서</label><textarea id="reqTxt" rows="14" readonly>'+esc(txt)+'</textarea><div class="bar" style="margin-top:10px"><button type="button" class="primary sm" id="gCopy">다시 복사</button><a class="secondary sm" href="'+SLACK_URL+'" target="_blank" rel="noopener">Slack 열기</a></div></div></div>';
  $('dbg').onclick=function(e){if(e.target.id==='dbg')closeDrawer();};
}
function setLink(k){
  var el=$('lk_'+k);if(!el)return;var v=el.value.trim();
  if(!/^https:\/\/docs\.google\.com\//.test(v)){toast('구글 문서 링크(https://docs.google.com/…)만 붙일 수 있어요');return;}
  cur.links[k]=v;persist(true);render();toast('붙였어요. 이 단계는 완료로 표시돼요.');
}
function linkBox(k,label){
  var v=cur.links[k];
  if(v)return '<div class="linkbox done"><span class="status">완료</span> <a class="primary sm" href="'+esc(v)+'" target="_blank" rel="noopener">'+esc(label)+' 열기 ↗</a> <button type="button" class="link" data-unlink="'+k+'">링크 바꾸기</button></div>';
  return '<div class="linkbox"><label class="lb" for="lk_'+k+'">'+esc(label)+' 문서 링크 붙이기 (Slack 답글로 온 구글 문서 링크)</label><div class="bar"><input type="url" id="lk_'+k+'" placeholder="https://docs.google.com/document/d/…"><button type="button" class="secondary sm" data-link="'+k+'">붙이기</button></div></div>';
}
function docBtns(p){p=p||cur;return LINKS.filter(function(l){return p.links&&p.links[l[0]];}).map(function(l){return '<a class="secondary sm" href="'+esc(p.links[l[0]])+'" target="_blank" rel="noopener">'+l[1]+' ↗</a>';}).join(' ');}
function kindsHTML(){return '<div class="kinds"><span class="lb" style="margin:0 6px 0 0">요청 종류</span>'+KINDS.map(function(k){var on=(cur.kinds||[]).indexOf(k)>=0;return '<label><input type="checkbox" data-kind="'+esc(k)+'"'+(on?' checked':'')+'> '+esc(k)+'</label>';}).join('')+'</div>';}
function sendBtn(cls){var s=lastSent();return s?'<button type="button" class="'+(cls||'primary')+'" data-send="fix">수정 요청 보내기</button>':'<button type="button" class="'+(cls||'primary')+'" data-send="req">재웅이에게 보내기 →</button>';}
function projStatus(p){p=normalize(p);var L=p.links||{};if(p.stale&&p.sent.length)return '수정 요청 필요';if(L.proposal&&L.lesson)return '문서 완료';if(L.proposal)return '제안서 도착';if(L.lesson||L.design)return '문서 일부 도착';if(p.sent.length)return '재웅이가 진행 중';return '상담 접수';}
function errBox(e){return '<div class="err">AI 응답을 받지 못했어요. 잠시 후 다시 만들어 주세요.'+(e&&e.detail?'<br><span class="sub">'+esc(e.detail)+'</span>':'')+'</div>';}

/* ---------- 상태 ---------- */
function stepState(k){
  var b=[],s=lastSent(),L=cur.links||{};
  var prog=function(key){if(L[key])return ['ok','완료'];if(s)return ['run','재웅이가 Slack에서 진행'];return ['wait','준비'];};
  if(k==='brief'){ if(s)b.push(['ok','재웅이에게 보냄 '+hm(s.at)]); else b.push(cur.memo.trim()?['wait','준비']:['wait','원문 필요']); if(cur.stale)b.push(['stale','새 자료 · 수정 요청 필요']); }
  if(k==='inst'){ var n=chosenList().length; b.push(cur.chosenEdited?['ok','담당자 선택 '+n+'명']:(n?['wait','화면 추천 '+n+'명 · 재웅이가 추천']:['wait','재웅이가 추천'])); }
  if(k==='content'){ b.push(s?['run','재웅이가 Drive 검색']:['wait','기본 자료 '+contentHits().count+'건']); }
  if(k==='design'){ b.push(prog('design')); }
  if(k==='bundle'){ b.push(prog('proposal')); }
  if(k==='lesson'){ b.push(prog('lesson')); }
  return b;
}
function chipsOf(b){return b.map(function(x){return '<span class="status '+(x[0]==='ok'?'':x[0])+'">'+esc(x[1])+'</span>';}).join('');}
function doneCount(){return STEPS6.filter(function(s){return stepState(s.k)[0][0]==='ok';}).length;}
function nextTodo(){
  var s=lastSent(),L=cur.links||{};
  if(!cur.memo.trim()&&!s)return ['고객 상담 원문을 붙여넣으세요','01 단계에서 메일·통화 메모를 그대로 넣으면 고객 표현을 원문 그대로 지켜요.','brief'];
  if(!s)return ['조건을 채우고 "재웅이에게 보내기"를 누르세요','요청서가 복사되고 Slack이 열려요. 붙여넣고 보내면 재웅이가 제안서·강의안을 구글 문서로 만들어요.','send'];
  if(cur.stale)return ['새 자료·요청이 있어요: "수정 요청 보내기"를 누르세요','새로 넣은 자료와 요청 사항만 담아서 같은 문서를 고치도록 보내요.','send'];
  if(!L.proposal||!L.lesson)return ['재웅이가 Slack에서 진행 중이에요','문서 링크가 Slack 답글로 오면 05·06 단계의 "문서 링크 붙이기"에 넣어 주세요.',!L.proposal?'bundle':'lesson'];
  return ['문서가 다 왔어요: 검토 후 담당자 승인','고칠 게 있으면 요청 사항에 적거나 자료를 넣고 "수정 요청 보내기"를 누르세요. 고객 발송은 사람이 해요.','bundle'];
}

/* ---------- 03 콘텐츠 (사이트 기본 자료만) ---------- */
function contentHits(){
  var ids=fieldIdsOf(allFields());var R=REC||recAll();(R.tps||[]).forEach(function(t){if(ids.indexOf(t)<0)ids.push(t);});
  var mods=[];ids.forEach(function(t){var m=FIELD_MOD[t]||t;if(C.modules[m]&&mods.indexOf(m)<0)mods.push(m);});
  var books=(C.books||[]).filter(function(b){return (b.topics||[]).some(function(t){return ids.indexOf(t)>=0;});});
  var ins=(C.insights||[]).filter(function(b){return (b.topics||[]).some(function(t){return ids.indexOf(t)>=0;});});
  var pdf=mods.map(function(m){return (C.pdf||{})[m];}).filter(Boolean);
  return {mods:mods,books:books,ins:ins,pdf:pdf,count:mods.length+books.length+ins.length+pdf.length};
}

/* ---------- 화면 A ---------- */
function drawA(){
  var list=loadAll();
  var h='<div class="a-wrap"><div class="lead"><span class="eyebrow">A / 상담을 받는 순간부터</span><h1>고객의 이야기가 교육 제안이 되는 곳</h1><p>복잡한 메뉴보다, 지금 받은 문의 하나에서 시작합니다.</p></div>';
  h+='<div class="a-hero"><div><h2>어떤 교육을 고민하고 있나요?</h2><div class="entry"><textarea id="aMemo" aria-label="고객 상담 내용" placeholder="고객 메일, 통화 메모, 제안요청서를 그대로 붙여넣으세요.">'+esc(cur.memo)+'</textarea>'+
     '<div class="chips" id="aChips" style="margin:8px 4px">'+chipHTML()+'</div>'+
     '<footer><button type="button" class="secondary" data-drop>＋ 자료 첨부'+((cur.materials||[]).length?' ('+cur.materials.length+')':'')+'</button><span class="bar"><button type="button" class="secondary" id="sendA">바로 보내기</button><button type="button" class="primary" id="startA">프로젝트 시작 →</button></span></footer></div>'+
     '<p class="sub">프로젝트 시작 → 조건·강사·자료를 차근차근 채우고 "재웅이에게 보내기". 재웅이가 Slack에서 제안서와 강의안을 구글 문서로 만들어요.</p></div>'+
     '<div class="a-side"><div><strong>01 상담 이해</strong><small>원문과 조건을 차근차근</small></div><div><strong>02 재웅이에게 보내기</strong><small>요청서 복사 → Slack에 붙여넣기</small></div><div><strong>03 문서 받기</strong><small>제안서·상세 강의안 링크를 붙이면 완료</small></div></div></div>';
  h+='<div class="a-section"><h3>이어서 할 프로젝트</h3>';
  if(!list.length)h+='<div class="empty">아직 저장된 프로젝트가 없어요. 위에 첫 상담을 넣어 보세요.</div>';
  else h+='<div class="grid3">'+list.slice(0,6).map(function(p){p=normalize(p);var st=projStatus(p);
      return '<div class="card project"><span class="status">'+esc(st)+'</span><button type="button" class="ptitle" data-open="'+esc(p.id)+'"><h4>'+esc(titleOf(p))+'</h4><span class="sub">'+esc(pid(p))+' · '+esc([p.form.audience,p.form.duration].filter(Boolean).join(' · ')||'조건 미입력')+' · 자료 '+(p.materials||[]).length+'개 · '+esc((p.updated||'').slice(5,10).replace('-','/'))+'</span><span class="arrow">↗</span></button>'+(docBtns(p)?'<div class="docbtns">'+docBtns(p)+'</div>':'')+'</div>';}).join('')+'</div>';
  h+='</div><div class="a-section a-out"><h3>프로젝트 안에서 자동으로 이어지는 결과</h3><div class="grid3">'+
     '<div class="card"><span class="num">01</span><h4>고객을 이해하고</h4><p>재웅이가 원문의 고객 표현과 해석, 다시 물어볼 질문을 나눠요.</p></div>'+
     '<div class="card"><span class="num">02</span><h4>교육을 설계하고</h4><p>고른 강사 · Drive 기존 제안서·강의안 · 4MAT Why·What·How·If</p></div>'+
     '<div class="card"><span class="num">03</span><h4>문서를 완성합니다</h4><p>16쪽 이상 제안서와 같은 설계에서 나온 상세 강의안 (구글 문서)</p></div></div></div></div>';
  $('vA').innerHTML=h;
}
function chipHTML(){var on=cur.form.fields||[];return FIELDS.map(function(f){var o=on.indexOf(f[0])>=0;return '<button type="button" class="chip'+(o?' on':'')+'" data-f="'+esc(f[0])+'" aria-pressed="'+o+'">'+esc(f[0])+'</button>';}).join('');}

/* ---------- 화면 B ---------- */
function drawB(){
  var todo=nextTodo(),dn=doneCount();
  var h='<div class="b-layout"><aside class="side"><div class="ws">PAUL &amp; MARK / 업무 공간</div><nav>'+
    '<button type="button" data-nav="home">▦　내 프로젝트</button><button type="button" data-nav="new">＋　새 상담</button>'+
    '<button type="button" data-nav="inst"'+(bStep==='inst'?' class="on"':'')+'>◇　강사 선택</button><button type="button" data-nav="design">◎　교수설계</button>'+
    '<button type="button" data-nav="bundle"'+(bStep==='bundle'?' class="on"':'')+'>▤　제안서 묶음</button><button type="button" data-drop>⇪　자료함 ('+(cur.materials||[]).length+')</button></nav>'+
    '<div class="bottom">전략교육팀 · 내부 전용<br>이 브라우저에 저장돼요</div></aside>';
  h+='<main class="b-main"><div class="b-head"><div><div class="eyebrow">PROJECT / '+esc(cur.id.slice(-6).toUpperCase())+'</div><h1>'+esc(titleOf(cur))+'</h1><span class="sub">'+esc([cur.form.audience,cur.form.duration,cur.form.region].filter(Boolean).join(' · ')||'조건은 01 단계에서 넣어요')+'</span></div>'+
    '<div class="bar"><button type="button" class="secondary sm" data-drop>＋ 자료 넣기</button><button type="button" class="secondary sm" id="delP">삭제</button></div></div>';
  h+='<div class="b-banner"><div><b>다음 할 일: '+esc(todo[0])+'</b><span class="sub">'+esc(todo[1])+'</span></div>'+(todo[2]==='send'?sendBtn('primary sm'):'<button type="button" class="secondary sm" data-step="'+todo[2]+'">바로 가기</button>')+'</div>';
  h+='<div class="eyebrow">6단계 중 '+dn+'단계 준비됨</div><div class="b-progress">'+STEPS6.map(function(s){var st=stepState(s.k)[0][0];return '<span class="'+(s.k===bStep?'active':(st==='ok'?'done':''))+'"></span>';}).join('')+'</div>';
  h+=STEPS6.map(function(s,i){var a=s.k===bStep;return '<div class="stepbox'+(a?' active':'')+'"><button type="button" class="step" data-step="'+s.k+'" aria-expanded="'+a+'"><span class="dot">'+(stepState(s.k)[0][0]==='ok'?'✓':(i+1))+'</span><span class="copy"><b>'+esc(s.t)+'</b><small>'+esc(s.d)+'</small></span><span class="st">'+chipsOf(stepState(s.k))+'</span></button>'+(a?'<div class="detail" id="stepDetail"></div>':'')+'</div>';}).join('');
  h+='<div class="sendbox">'+kindsHTML()+'<div class="bar" style="margin-top:10px">'+sendBtn('primary')+'<button type="button" class="secondary" data-go2="C">교수설계 화면 열기 →</button>'+(docBtns()?docBtns():'')+'</div><p class="sub" style="margin-top:8px">'+esc(GUIDE)+'</p>'+
     '<details class="preview"><summary>요청서 미리보기</summary><pre class="bundle" id="reqPrev">'+esc(reqText(lastSent()?'fix':'req'))+'</pre></details></div></main>';
  h+='<aside class="b-right">'+rightPanel()+'</aside></div>';
  $('vB').innerHTML=h;
  drawDetail();
}
function rightPanel(){
  var s=STEPS6.filter(function(x){return x.k===bStep;})[0];var b=cur.brief;
  var h='<span class="eyebrow">현재 선택한 단계</span><h3>'+esc(s.t)+'</h3><p class="sub">'+esc(s.d)+'</p><div class="line"></div>';
  var said=cur.form.purpose?cur.form.purpose+' (담당자 입력)':(cur.memo?'"'+firstLine(cur.memo)+'"':'');
  var sl=lastSent();
  h+='<div class="fact"><small>고객이 직접 말한 문제·목적</small><b>'+(said?esc(said):'<span class="muted">아직 없음 · 원문을 넣어 주세요</span>')+'</b></div>';
  h+='<div class="fact"><small>재웅이 분석 (해석·추론)</small><b>'+(sl?'<span class="muted">재웅이가 고객 표현과 해석을 나눠 문서에 담아요</span>':'<span class="muted">보내기 전</span>')+'</b></div>';
  h+='<div class="fact"><small>진행 상태</small><b>'+esc(projStatus(cur))+(sl?' · 마지막 보냄 '+esc(hm(sl.at)):'')+'</b></div>';
  h+='<div class="fact"><small>자료함</small><b>'+(cur.materials||[]).length+'개</b> <button type="button" class="link" data-drop>자료 넣기 ＋</button></div>';
  h+='<div class="talk"><span class="eyebrow">재웅이에게 말하기 (요청 사항)</span><textarea id="talkIn" placeholder="예: AI 활용 비중을 3시간으로 늘려줘 / 박지웅 강사 실습 위주로"></textarea><button type="button" class="secondary full sm" id="talkSend">요청 사항에 추가 (다음 보내기에 포함)</button>'+
     ((cur.notes||[]).length?'<ul class="notes">'+cur.notes.map(function(n,i){return '<li><span>'+esc(n.t)+'</span><button type="button" data-delnote="'+i+'">지우기</button></li>';}).join('')+'</ul>':'')+'</div>';
  h+='<div style="margin-top:14px">'+sendBtn('primary full')+'</div>';
  return h;
}
var FIDS=[['client','고객사',''],['contact','담당자','예: 인사팀 김OO 매니저'],['audience','대상 (직급·인원)','예: 신임 팀장 30명'],['purpose','교육 목적',''],['duration','총 시간 또는 회차','예: 8시간 / 4시간 × 2회차'],['budget','예산','모르면 비워두세요'],['region','지역','예: 서울 / 온라인'],['schedule','일정','예: 2027년 3월 중']];
function drawDetail(){
  var el=$('stepDetail');if(!el)return;var h='';
  if(bStep==='brief'){
    h+='<label class="lb" for="bMemo">고객 상담 원문 (메일·통화 메모·제안요청서)</label><textarea id="bMemo" rows="6">'+esc(cur.memo)+'</textarea>';
    h+='<div class="grid2">'+FIDS.map(function(f){return '<div><label class="lb" for="f_'+f[0]+'">'+esc(f[1])+'</label><input type="text" id="f_'+f[0]+'" data-fid="'+f[0]+'" value="'+esc(cur.form[f[0]]||'')+'" placeholder="'+esc(f[2])+'"></div>';}).join('')+
       '<div><label class="lb" for="f_term">단기 / 장기</label><select id="f_term" data-fid="term"><option value="">선택</option>'+['단기 (특강·1회)','장기 (여러 회차·프로젝트)'].map(function(o){return '<option'+(cur.form.term===o?' selected':'')+'>'+o+'</option>';}).join('')+'</select></div>'+
       '<div><label class="lb" for="f_format">진행 형태</label><select id="f_format" data-fid="format"><option value="">선택</option>'+[['특강','특강 (2시간 내외)'],['반나절','반나절 (4시간)'],['하루','하루 (7시간)'],['여러 회차','여러 회차']].map(function(o){return '<option value="'+o[0]+'"'+(cur.form.format===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></div></div>';
    h+='<label class="lb">분야</label><div class="chips" id="bChips">'+chipHTML()+'</div><div class="line"></div>';
    h+=kindsHTML()+'<div class="bar" style="margin-top:10px">'+sendBtn('primary sm')+'</div><p class="sub" style="margin-top:6px">요구 분석(고객 표현 vs 해석, 다시 물어볼 질문)은 재웅이가 문서 맨 앞에 담아요.</p>';
  }
  if(bStep==='inst'){
    var ch=chosenList(),R=REC;
    h+='<p class="sub">순서: 전임 → 전속·폴앤마크 출신 → 파트너. 추천 이유는 강사 페이지 실제 경력에서만 가져와요. 강사료는 표시하지 않아요.'+(cur.chosenEdited?' <b>담당자가 직접 고른 목록이에요.</b> <button type="button" class="link" id="resetCh">추천대로 되돌리기</button>':'')+'</p>';
    if(!ch.length)h+='<div class="empty">'+(R.tps.length?'이 분야 태그나 관련 출강 이력이 있는 강사를 못 찾았어요.':'분야를 고르거나 원문을 넣으면 추천해요.')+' 아래에서 직접 골라 넣어 주세요.</div>';
    h+=ch.map(function(x,i){return insCard(x,i+1,'<div class="ops"><button type="button" class="secondary sm" data-up="'+i+'"'+(i?'':' disabled')+'>↑</button><button type="button" class="secondary sm" data-dn="'+i+'"'+(i<ch.length-1?'':' disabled')+'>↓</button><button type="button" class="secondary sm" data-rm="'+esc(x.ins.name)+'">빼기</button></div>');}).join('');
    h+='<div class="picker"><label class="lb" for="pick">강사 직접 넣기 (28명 중 검색)</label><input type="text" id="pick" placeholder="이름·분야로 찾기 (예: 코칭, 박)"><div class="plist" id="plist"></div></div>';
  }
  if(bStep==='content'){
    var c=contentHits();
    h+='<p class="sub">Google Drive의 기존 제안서·강의안은 재웅이가 직접 찾아 읽고, 문서에 참고한 파일명을 적어요. 여기엔 폴앤마크 사이트 기본 자료와 자료함이 보여요.</p>';
    if(!c.count)h+='<div class="empty">분야를 고르면 관련 기본 자료를 찾아요.</div>';
    if(c.mods.length)h+='<h3>기본 제안서 모듈</h3>'+c.mods.map(function(m){var M=C.modules[m],p=(C.pdf||{})[m];return '<div class="s8"><div class="h"><span>'+esc(M.title)+'</span>'+(p?'<a href="'+esc(p[1])+'" target="_blank" rel="noopener" class="sub">PDF</a>':'')+'</div><p>Why: '+esc(M.why.join(' / '))+'<br>What: '+esc(M.what.join(' / '))+'<br>How: '+esc(M.how.join(' / '))+'<br>If: '+esc(M.if.join(' / '))+'</p></div>';}).join('');
    if(c.books.length)h+='<h3>관련 저서</h3><ul class="plain">'+c.books.map(function(b){return '<li><a href="'+esc(b.h)+'" target="_blank" rel="noopener">'+esc(b.t)+'</a> <span class="sub">'+esc(b.d)+'</span></li>';}).join('')+'</ul>';
    if(c.ins.length)h+='<h3>관련 인사이트</h3><ul class="plain">'+c.ins.map(function(b){return '<li><a href="'+esc(b.h)+'" target="_blank" rel="noopener">'+esc(b.t)+'</a></li>';}).join('')+'</ul>';
    h+='<h3>자료함 ('+(cur.materials||[]).length+')</h3>'+matsHTML(true);
  }
  if(bStep==='design'){
    if(!cur.links.design)h+=waitBox('4MAT 교수설계(핵심 개념, 8단계, 커리큘럼 표)');
    h+='<p class="sub" style="margin-top:8px">교수설계는 보통 제안서 문서 안(교수설계 방법론·커리큘럼)에 들어가요. 따로 설계 문서가 오면 여기에 붙여요.</p>'+linkBox('design','교수설계');
    h+='<div class="bar" style="margin-top:10px"><button type="button" class="secondary sm" data-go2="C">교수설계 화면에서 자세히 보기 →</button></div>';
  }
  if(bStep==='bundle'){
    if(!cur.links.proposal)h+=waitBox('교육 제안서(16쪽 이상)');
    h+=linkBox('proposal','제안서');
    h+='<details class="preview" style="margin-top:14px"><summary>클로드로 직접 쓰기 (선택)</summary>'+bundleHTML()+'</details>';
  }
  if(bStep==='lesson'){
    if(!cur.links.lesson)h+=waitBox('상세 강의안(분 단위 진행안, 멘트, 준비물)');
    h+=linkBox('lesson','상세 강의안');
  }
  el.innerHTML=h;
  if(bStep==='inst')drawPick('');
}
function briefHTML(b){
  var s=b.summary||{},L=[['고객사',s.client],['대상',s.audience],['인원',s.headcount],['목적',s.purpose],['단기/장기',s.term],['시간·회차',s.duration],['예산',s.budget],['지역',s.region],['일정',s.schedule]];
  var h='<h3>요구 정리</h3><div class="kv">'+L.map(function(r){return '<div>'+esc(r[0])+'</div><div>'+(r[1]?esc(r[1]):'<span class="muted">원문에 없음</span>')+'</div>';}).join('')+'</div>';
  h+='<h3>고객이 말한 문제 사항 (원문 그대로)</h3>'+((b.problemQuotes||[]).length?'<ul class="quote">'+b.problemQuotes.map(function(q){return '<li>"'+esc(q)+'"</li>';}).join('')+'</ul>':'<div class="empty">원문에서 그대로 옮길 문제 표현을 찾지 못했어요.</div>');
  if(b.dropped)h+='<p class="sub">원문과 글자가 다른 문장 '+b.dropped+'개는 뺐어요.</p>';
  if(b.interpretation)h+='<h3>AI의 해석 (추론)</h3><p>'+esc(b.interpretation)+'</p>';
  if(b.missing&&b.missing.length)h+='<h3>담당자에게 다시 물어볼 질문</h3><ul class="plain">'+b.missing.map(function(q){return '<li>'+esc(q)+'</li>';}).join('')+'</ul>';
  return h;
}
function curTable(rows){return '<div class="tblwrap"><table class="cur"><thead><tr><th>시간·회차</th><th>핵심 주제</th><th>주요 활동</th><th>학습 포인트</th><th>기대 변화</th><th>현업 적용 포인트</th></tr></thead><tbody>'+(rows||[]).map(function(r){return '<tr><td>'+esc(r.when)+'</td><td>'+esc(r.topic)+'</td><td>'+esc(r.activities)+'</td><td>'+esc(r.learningPoint)+'</td><td>'+esc(r.expectedChange)+'</td><td>'+esc(r.application)+'</td></tr>';}).join('')+'</tbody></table></div>';}
function drawPick(q){
  var el=$('plist');if(!el)return;var R=REC||recAll();var chosen=cur.chosen||[];q=String(q||'').trim();
  var all=R.top.concat(R.more,R.rest).filter(function(x){return chosen.indexOf(x.ins.name)<0;});
  if(q)all=all.filter(function(x){var ins=x.ins;return (ins.name+' '+(ins.role||'')+' '+(ins.programs||[]).join(' ')+' '+(ins.staff_type||'')).indexOf(q)>=0;});
  el.innerHTML=all.length?all.map(function(x){return '<button type="button" data-add="'+esc(x.ins.name)+'"><span><b>'+esc(x.ins.name)+'</b> '+badges(x.ins)+' <span class="sub">'+esc((x.ins.programs||[]).slice(0,3).join(', '))+'</span></span><span class="sub">넣기 ＋</span></button>';}).join(''):'<div class="sub" style="padding:10px">찾는 강사가 없어요.</div>';
}

/* ---------- 화면 C ---------- */
function drawC(){
  var d=cur.design,cc=(d&&d.concept)||{},b=cur.brief;
  var quote=b&&b.problemQuotes&&b.problemQuotes[0]?'고객 원문: "'+b.problemQuotes[0]+'"':(cur.memo?'담당자 원문: "'+firstLine(cur.memo)+'"':'원문이 아직 없어요');
  var side=[['개요','B:brief'],['고객 요구','B:brief'],['추천 강사','B:inst'],['교수설계','C'],['제안서 묶음','B:bundle'],['상세 강의안','B:lesson']];
  var h='<div class="c-layout"><aside class="c-side"><div class="eyebrow" style="margin:0 12px 18px">'+esc(titleOf(cur))+'</div>'+side.map(function(s){return '<button type="button" '+(s[1]==='C'?'class="on" ':'')+'data-cnav="'+s[1]+'">'+s[0]+'</button>';}).join('')+'<button type="button" data-drop>자료함 ('+(cur.materials||[]).length+')</button></aside>';
  var sl=lastSent(),Lk=cur.links||{};
  h+='<main class="c-main"><div class="c-head"><div><div class="eyebrow">DESIGN STUDIO / 04</div><h1>이 교육에서 무엇이 달라져야 할까요?</h1></div><span class="pill">'+esc(Lk.design||Lk.proposal?'설계 문서 있음 · 검토 전':(sl?'재웅이가 Slack에서 진행':'보내기 전'))+'</span></div>';
  h+='<div class="c-q"><div><span class="mocktag">핵심 질문</span><h2>'+(d?esc(cc.essentialQuestion):'본질 질문은 재웅이가 4MATION 설계 문서에 담아 보내요')+'</h2><p>'+esc(quote)+'</p></div>'+(sl?'<button type="button" data-send="fix">수정 요청 보내기</button>':'<button type="button" data-send="req">재웅이에게 보내기</button>')+'</div>';
  h+='<div class="c-body"><div><h3>4MAT 교육 여정</h3><div class="mat">'+QUAD.map(function(Q,i){
      var steps=d?(d.steps||[]).filter(function(s){return Q.steps.indexOf(s.stepName)>=0;}):[];
      var body=steps.length?steps.map(function(s){return (STEP_KO[s.stepName]||s.stepName)+': '+String(s.description||'').slice(0,60)+(String(s.description||'').length>60?'…':'');}).join(' / '):'4MATION 규칙: '+Q.rule;
      return '<div class="phase'+(i===cPhase?' on':'')+'"><i>0'+(i+1)+' / '+Q.q.toUpperCase()+'</i><b>'+Q.ko+'</b><p>'+esc(body)+'</p><button type="button" class="go" data-phase="'+i+'">'+(steps.length?'활동 보기 →':'규칙 보기 →')+'</button></div>';}).join('')+'</div>';
  if(d){h+='<h3 style="margin-top:20px">커리큘럼 (원페이지 표)</h3>'+curTable(d.curriculum);if(d.learningObjectives&&d.learningObjectives.length)h+='<h3>학습 목표</h3><ul class="plain">'+d.learningObjectives.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';}
  h+='<div class="c-doc"><h3>하나의 설계에서 나오는 문서</h3>'+
     LINKS.map(function(l){var sub={proposal:'16쪽 이상 · 형 제안서 지침 · 고객 검토용',lesson:'분 단위 진행안·멘트·활동·준비물·운영 체크리스트',design:'핵심 개념·4MAT 8단계·커리큘럼 표 (보통 제안서 안에 포함)'}[l[0]];
       return '<div class="row"><span><b>'+(l[0]==='proposal'?'고객용 교육 제안서':(l[0]==='lesson'?'강사용 상세 강의안':'교수설계'))+'</b><br><span class="sub">'+sub+'</span></span>'+(Lk[l[0]]?'<a class="secondary sm" href="'+esc(Lk[l[0]])+'" target="_blank" rel="noopener">'+l[1]+' 열기 ↗</a>':'<button type="button" class="secondary sm" data-cnav="B:'+(l[0]==='proposal'?'bundle':l[0])+'">'+(sl?'링크 붙이기':'준비')+'</button>')+'</div>';}).join('')+'</div></div>';
  h+='<aside class="c-right">'+phaseCard()+'<div class="card"><span class="eyebrow">선택한 강사와 근거</span>'+(chosenList().length?chosenList().map(function(x,i){return insCard(x,i+1);}).join(''):'<p class="sub">아직 강사가 없어요.</p>')+'<button type="button" class="secondary full sm" data-cnav="B:inst">강사 바꾸기</button></div>'+
     '<div class="card"><span class="eyebrow">참고 자료 ('+(cur.materials||[]).length+')</span>'+matsHTML(false)+'<button type="button" class="secondary full sm" data-drop>＋ 자료 넣기</button></div></aside></div></main></div>';
  $('vC').innerHTML=h;
}
function phaseCard(){
  var Q=QUAD[cPhase],d=cur.design,steps=d?(d.steps||[]).filter(function(s){return Q.steps.indexOf(s.stepName)>=0;}):[];
  var h='<div class="card"><span class="eyebrow">선택한 단계의 활동</span><h3 style="margin:8px 0">'+Q.q.toUpperCase()+' · '+Q.ko+'</h3>';
  if(!steps.length)return h+'<p class="sub">'+esc(Q.rule)+'</p><p class="sub">실제 활동은 재웅이가 고객 상황과 Drive 기존 강의 자료로 설계해 문서에 담아요.</p></div>';
  return h+steps.map(function(s){return '<div class="s8"><div class="h"><span>'+esc(s.stepName)+' '+esc(STEP_KO[s.stepName]||'')+'</span><span class="sub">'+esc(s.time)+'</span></div><p>'+esc(s.description)+'</p><ul class="plain">'+(s.activities||[]).map(function(a){return '<li>'+esc(a)+'</li>';}).join('')+'</ul><p class="sub">진행 멘트: "'+esc(s.sampleSentence)+'"<br>안내 질문: '+esc(s.guidingQuestion)+'</p></div>';}).join('')+'</div>';
}

/* ---------- 자료함 ---------- */
function matsHTML(withDel){
  var M=cur.materials||[];if(!M.length)return '<p class="sub">아직 자료가 없어요. 어느 화면에서나 "자료 넣기"나 끌어다 놓기로 넣을 수 있어요.</p>';
  return '<ul class="mats">'+M.map(function(m){return '<li><span class="t"><span class="status">'+esc(m.label)+'</span> '+(m.who?'<b>'+esc(m.who)+'</b> · ':'')+(m.file?'📎 '+esc(m.name)+' <span class="sub">'+kb(m.size)+'</span>':(m.name?'📄 '+esc(m.name)+' · ':'')+(m.text?'<span class="sub">'+esc(String(m.text).slice(0,90))+(String(m.text).length>90?'…':'')+'</span>':''))+'</span>'+(withDel?'<button type="button" data-delmat="'+esc(m.id)+'">지우기</button>':'')+'</li>';}).join('')+'</ul>';
}
function openDrawer(files){
  if(!cur)cur=newProject();
  if(files&&files.length)stageFiles(files);
  var host=$('drawerHost');
  host.innerHTML='<div class="drawer-bg" id="dbg"><div class="drawer" role="dialog" aria-label="자료 넣기"><div class="bar" style="justify-content:space-between"><span class="eyebrow">자료 퉁! 넣기 · '+esc(titleOf(cur))+'</span><button type="button" class="secondary sm" id="dClose">닫기</button></div>'+
    '<h2>무엇이든 넣으면 다 반영돼요</h2><p class="sub">강사 수정 요청, 강사가 준 내용, 고객 메일, 파일 무엇이든요. 넣은 자료는 이 프로젝트 자료함에 쌓이고, 다음 "재웅이에게 보내기"(이미 보냈으면 "수정 요청 보내기")에 같이 들어가서 문서 전체에 반영돼요.</p>'+
    '<label class="lb" for="dLabel">종류</label><select id="dLabel">'+LABELS.map(function(l){return '<option>'+l+'</option>';}).join('')+'</select>'+
    '<label class="lb" for="dWho">관련 강사 (선택)</label><select id="dWho"><option value="">없음</option>'+INST.map(function(i){return '<option>'+esc(i.name)+'</option>';}).join('')+'</select>'+
    '<label class="lb" for="dText">글 붙여넣기</label><textarea id="dText" rows="6" placeholder="메일, 카톡, 수정 요청 내용을 그대로 붙여넣으세요"></textarea>'+
    '<div class="dz" id="dz">파일을 여기로 끌어다 놓거나 <button type="button" class="link" id="dPick">파일 고르기</button><br><span class="sub">txt·md·csv는 글로 읽어 요청서에 그대로 넣어요. pdf·docx·ppt·이미지·녹음은 요청서에 파일 이름이 들어가니, Slack에 보낼 때 파일을 같이 끌어다 넣어 주세요 (파일당 8MB까지)</span><input type="file" id="dFile" multiple hidden></div>'+
    '<ul class="staged" id="staged"></ul>'+
    '<button type="button" class="primary full" id="dAdd" style="margin-top:12px">자료함에 넣기</button>'+
    '<h3>이 프로젝트 자료함 ('+(cur.materials||[]).length+')</h3><div id="dMats">'+matsHTML(true)+'</div></div></div>';
  drawStaged();
  $('dClose').onclick=closeDrawer;$('dbg').onclick=function(e){if(e.target.id==='dbg')closeDrawer();};
  $('dPick').onclick=function(){$('dFile').click();};
  $('dFile').onchange=function(){stageFiles(this.files);this.value='';};
  var dz=$('dz');dz.ondragover=function(e){e.preventDefault();dz.classList.add('over');};dz.ondragleave=function(){dz.classList.remove('over');};
  $('dAdd').onclick=addMaterials;
  $('dText').focus();
}
function closeDrawer(){$('drawerHost').innerHTML='';staged=[];}
function stageFiles(fl){[].forEach.call(fl||[],function(f){if(f.size>MAXF){toast(f.name+': 8MB가 넘어서 못 넣어요');return;}staged.push(f);});drawStaged();}
function drawStaged(){var el=$('staged');if(!el)return;el.innerHTML=staged.map(function(f,i){return '<li><span>📎 '+esc(f.name)+' <span class="sub">'+kb(f.size)+'</span></span><button type="button" data-unstage="'+i+'">빼기</button></li>';}).join('');}
function isTextFile(f){return /\.(txt|md|csv|tsv|json)$/i.test(f.name)||/^text\//.test(f.type);}
function readFile(f,asText){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(r.result);};r.onerror=function(){rej(r.error);};if(asText)r.readAsText(f);else r.readAsDataURL(f);});}
function addMaterials(){
  var label=$('dLabel').value,who=$('dWho').value,text=$('dText').value.trim(),files=staged.slice();
  if(!text&&!files.length){toast('글을 붙여넣거나 파일을 넣어 주세요');return;}
  var at=new Date().toISOString(),jobs=[];
  if(text)cur.materials.push({id:uid('m'),label:label,who:who,text:text,at:at});
  files.forEach(function(f){
    if(isTextFile(f))jobs.push(readFile(f,true).then(function(t){cur.materials.push({id:uid('m'),label:label,who:who,name:f.name,text:t,size:f.size,at:at});}));
    else{var id=uid('m');jobs.push(readFile(f,false).then(function(d){return fput(id,d);}).then(function(){cur.materials.push({id:id,label:label,who:who,name:f.name,file:true,mime:f.type||'application/octet-stream',size:f.size,at:at});}).catch(function(){toast(f.name+': 저장하지 못했어요');}));}
  });
  Promise.all(jobs).then(function(){markStale();persist(true);closeDrawer();render();toast(lastSent()?'자료함에 넣었어요. "수정 요청 보내기"로 재웅이에게 전달돼요.':'자료함에 넣었어요. "재웅이에게 보내기"에 같이 들어가요.');});
}
function delMaterial(id){var m=(cur.materials||[]).filter(function(x){return x.id===id;})[0];if(!m)return;if(m.file)fdel(id);cur.materials=cur.materials.filter(function(x){return x.id!==id;});markStale();persist(true);render();if($('dMats'))$('dMats').innerHTML=matsHTML(true);}

/* ---------- 05 클로드 묶음 ---------- */
function bundleText(){
  var f=cur.form,b=cur.brief,d=cur.design,L=[];
  L.push('[폴앤마크 제안서 요청]');
  L.push('폴앤마크 제안서 기준에 따라 글 형태 제안서 초안을 작성해줘. (PPT는 아직 만들지 마)');
  L.push('');
  L.push('■ 1. 고객이 말한 문제 사항 (원문 그대로, 토씨 하나 바꾸지 말 것)');
  if(b&&b.problemQuotes&&b.problemQuotes.length)b.problemQuotes.forEach(function(q){L.push('- "'+q+'"');});
  else L.push('- (AI 요구 정리 전) 맨 아래 "고객 상담 원문"에서 고객이 쓴 표현을 그대로 가져와줘.');
  L.push('');
  L.push('■ 2. 교육 조건');
  var s=(b&&b.summary)||{},pick=function(a,c){return a||c||'(미정)';};
  L.push('- 고객사: '+pick(f.client,s.client));
  L.push('- 대상: '+pick(f.audience,s.audience)+(s.headcount?' / 인원: '+s.headcount:''));
  L.push('- 교육 목적: '+pick(f.purpose,s.purpose));
  L.push('- 단기/장기: '+pick(f.term,s.term)+(f.format?' / 형태: '+f.format:''));
  L.push('- 시간·회차: '+pick(f.duration,s.duration));
  L.push('- 예산: '+pick(f.budget,s.budget));
  L.push('- 지역: '+pick(f.region,s.region));
  L.push('- 일정: '+pick(f.schedule,s.schedule));
  L.push('- 분야: '+(allFields().join(', ')||'(미정)'));
  if(b&&b.interpretation)L.push('- 우리의 해석: '+b.interpretation);
  L.push('');
  L.push('■ 3. 교수설계 (4MAT, 4MATION 방식)');
  if(d){
    var c=d.concept||{};
    L.push('- 과정명(안): '+(c.title||''));
    L.push('- 핵심 개념: '+(c.word||'')+' / 정의: '+(c.definition||'')+' / 은유: '+(c.metaphor||''));
    L.push('- 본질 질문: '+(c.essentialQuestion||''));
    (d.learningObjectives||[]).forEach(function(o,i){L.push('- 학습 목표 '+(i+1)+': '+o);});
    L.push('');L.push('커리큘럼 (원페이지 표로 제안서에 꼭 넣어줘)');
    L.push('| 시간·회차 | 핵심 주제 | 주요 활동 | 학습 포인트 | 기대 변화 | 현업 적용 포인트 |');L.push('|---|---|---|---|---|---|');
    (d.curriculum||[]).forEach(function(r){L.push('| '+[r.when,r.topic,r.activities,r.learningPoint,r.expectedChange,r.application].map(function(x){return String(x||'').replace(/\|/g,'/').replace(/\n/g,' ');}).join(' | ')+' |');});
    L.push('');L.push('4MAT 8단계 요약');
    (d.steps||[]).forEach(function(st,i){L.push((i+1)+'. '+st.stepName+' ('+(STEP_KO[st.stepName]||'')+', '+(st.time||'')+'): '+st.description);});
  } else {
    L.push('- (AI 교수설계 전) 폴앤마크 기본 모듈을 바탕으로 4MAT(Why·What·How·If) 흐름의 커리큘럼 표를 만들어줘.');
    modulesFor(allFields()).forEach(function(m){L.push('  · '+m.title+': Why('+m.why.join(' / ')+') · What('+m.what.join(' / ')+') · How('+m.how.join(' / ')+') · If('+m.if.join(' / ')+')');});
  }
  L.push('');
  L.push('■ 4. 강사 ('+(cur.chosenEdited?'담당자가 고른 강사':'추천 강사')+', 폴앤마크 강사 페이지 실제 경력 기준)');
  var ch=chosenList();
  if(ch.length)ch.forEach(function(x,i){var ins=x.ins;L.push((i+1)+') '+ins.name+' ('+(ins.staff_type||'')+(ins.alumni?', 폴앤마크 출신':'')+')'+(ins.role?' - '+ins.role:''));x.why.slice(0,3).forEach(function(w){L.push('   · '+w);});});
  else L.push('- 담당자가 직접 강사를 정할 예정');
  var M=cur.materials||[];
  if(M.length){
    L.push('');L.push('■ 5. 참고 자료 (자료함 '+M.length+'개, 제안서에 반영해줘. 강사 수정 요청은 꼭 지켜줘)');
    M.forEach(function(m,i){
      var head=(i+1)+') ['+m.label+'] '+[m.who?'강사 '+m.who:'',m.name||''].filter(Boolean).join(' · ');
      if(m.file)L.push(head+' → 파일 첨부 필요 (이 파일을 클로드 대화에 함께 올려줘)');
      else{L.push(head);L.push(String(m.text||'').split('\n').map(function(x){return '   '+x;}).join('\n'));}
    });
  }
  if((cur.notes||[]).length){L.push('');L.push('■ 6. 담당자가 AI에게 요청한 것');cur.notes.forEach(function(n){L.push('- '+n.t);});}
  if(b&&b.missing&&b.missing.length){L.push('');L.push('■ 7. 아직 확인 중인 것 (제안서에는 [확인 필요]로 표시)');b.missing.forEach(function(q){L.push('- '+q);});}
  L.push('');L.push('■ 고객 상담 원문');L.push(cur.memo||'(없음)');
  return L.join('\n');
}
function bundleHTML(){
  var files=(cur.materials||[]).filter(function(m){return m.file;});
  return '<div class="bar"><button type="button" class="primary sm" id="cpy">복사</button><a class="secondary sm" href="'+CLAUDE_URL+'" target="_blank" rel="noopener">클로드 "강의 제안서 작성" 열기</a></div>'+
    '<p class="sub">[복사] → 클로드 "강의 제안서 작성" 프로젝트에 새 대화로 붙여넣으면 형 제안서 지침대로 글 초안을 써요.'+(files.length?' <b>파일 '+files.length+'개('+esc(files.map(function(f){return f.name;}).join(', '))+')는 클로드 대화에 직접 올려 주세요.</b>':'')+(!cur.design?' AI 결과가 아직 없으면 원문과 기본 모듈로 묶어요.':'')+'</p>'+
    '<pre class="bundle" id="bundleTxt">'+esc(bundleText())+'</pre>';
}
function copyBundle(){var txt=bundleText();(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){toast('복사했어요. 클로드에 붙여넣으세요.');}).catch(function(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('복사했어요.');}catch(e){toast('복사 실패: 직접 선택해서 복사하세요');}ta.remove();});}
function downloadDoc(){
  var d=cur.design;if(!d)return;var c=d.concept||{};
  var html='<html><head><meta charset="utf-8"><style>body{font-family:"Malgun Gothic",sans-serif;font-size:11pt}h1{color:#203d31;font-size:18pt}h2{color:#203d31;font-size:13pt;margin-top:16pt}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:4pt;vertical-align:top;font-size:9.5pt}th{background:#203d31;color:#fff}</style></head><body>';
  html+='<p>Paul&amp;Mark × 4MAT®</p><h1>'+esc(c.title||'상세 강의안')+'</h1><p>'+esc(cur.form.client||'')+' · '+esc(cur.form.audience||'')+'</p>';
  html+='<h2>강사: '+esc(chosenList().map(function(x){return x.ins.name;}).join(', ')||'미정')+'</h2>';
  html+='<h2>핵심 개념: '+esc(c.word)+'</h2><p>'+esc(c.definition)+'</p><p>은유: '+esc(c.metaphor)+'</p><p>본질 질문: '+esc(c.essentialQuestion)+'</p>';
  html+='<h2>학습 목표</h2><ul>'+(d.learningObjectives||[]).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';
  html+='<h2>4MAT 8단계 진행안</h2>'+(d.steps||[]).map(function(s,i){return '<h3>'+(i+1)+'. '+esc(s.stepName)+' ('+esc(STEP_KO[s.stepName]||'')+') · '+esc(s.time)+'</h3><p>'+esc(s.description)+'</p><ul>'+(s.activities||[]).map(function(a){return '<li>'+esc(a)+'</li>';}).join('')+'</ul><p>진행 멘트: "'+esc(s.sampleSentence)+'"</p><p>안내 질문: '+esc(s.guidingQuestion)+'</p>';}).join('');
  html+='<h2>커리큘럼</h2><table><tr><th>시간·회차</th><th>핵심 주제</th><th>주요 활동</th><th>학습 포인트</th><th>기대 변화</th><th>현업 적용 포인트</th></tr>'+(d.curriculum||[]).map(function(r){return '<tr><td>'+esc(r.when)+'</td><td>'+esc(r.topic)+'</td><td>'+esc(r.activities)+'</td><td>'+esc(r.learningPoint)+'</td><td>'+esc(r.expectedChange)+'</td><td>'+esc(r.application)+'</td></tr>';}).join('')+'</table><p>Powered by 4MAT®</p></body></html>';
  var blob=new Blob(['\ufeff'+html],{type:'application/msword'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='상세강의안_'+(cur.form.client||'초안').replace(/[\\/:*?"<>|]/g,'')+'.doc';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);
}

/* ---------- 그리기·이벤트 ---------- */
function render(){
  REC=null;recAll();
  [].forEach.call(document.querySelectorAll('.switch button'),function(b){b.classList.toggle('on',b.getAttribute('data-go')===view);});
  ['A','B','C'].forEach(function(v){$('v'+v).classList.toggle('on',v===view);});
  if(view==='A')drawA();if(view==='B')drawB();if(view==='C')drawC();
}
var tmr=null;function saveSoon(){clearTimeout(tmr);tmr=setTimeout(function(){persist();},700);}
function toggleField(f){var a=cur.form.fields||(cur.form.fields=[]),i=a.indexOf(f);if(i>=0)a.splice(i,1);else a.push(f);}
function bind(){
  document.addEventListener('click',function(e){
    var t=e.target.closest('button,a');if(!t)return;
    if(t.id==='goHome'){go('A');return;}
    var g=t.getAttribute('data-go');if(g){go(g);return;}
    if(t.hasAttribute('data-drop')){openDrawer();return;}
    if(t.id==='openDrop'){openDrawer();return;}
    if(t.hasAttribute('data-f')){toggleField(t.getAttribute('data-f'));persist();t.classList.toggle('on');t.setAttribute('aria-pressed',t.classList.contains('on'));if(view!=='A'){markStaleIfRun();render();}return;}
    if(t.id==='startA'){cur.memo=$('aMemo').value;if(!cur.memo.trim()&&!(cur.form.fields||[]).length&&!(cur.materials||[]).length){toast('상담 내용을 넣어 주세요');return;}persist(true);bStep='brief';location.hash='#/p/'+cur.id+'/brief';toast('조건·강사·자료를 채우고 "재웅이에게 보내기"를 누르세요');return;}
    if(t.id==='sendA'){cur.memo=$('aMemo').value;if(!cur.memo.trim()&&!(cur.materials||[]).length){toast('상담 내용을 넣어 주세요');return;}persist(true);bStep='brief';location.hash='#/p/'+cur.id+'/brief';sendReq('req');return;}
    var sd=t.getAttribute('data-send');if(sd){sendReq(sd);return;}
    if(t.id==='gClose'){closeDrawer();return;}
    if(t.id==='gCopy'){var rt=$('reqTxt');if(rt){rt.removeAttribute('readonly');rt.select();var okc=false;try{okc=document.execCommand('copy');}catch(e2){}rt.setAttribute('readonly','');toast(okc?'복사됐어요':'직접 선택해서 복사해 주세요');}return;}
    var lk=t.getAttribute('data-link');if(lk){setLink(lk);return;}
    var ul=t.getAttribute('data-unlink');if(ul){delete cur.links[ul];persist(true);render();return;}
    var op=t.getAttribute('data-open');if(op){location.hash='#/p/'+op+'/brief';return;}
    var st=t.getAttribute('data-step');if(st){bStep=st;location.hash='#/p/'+cur.id+'/'+st;return;}
    var nv=t.getAttribute('data-nav');if(nv){if(nv==='home')go('A');else if(nv==='new'){cur=newProject();location.hash='#/';render();}else if(nv==='design')go('C');else{bStep=nv;location.hash='#/p/'+cur.id+'/'+nv;}return;}
    var cn=t.getAttribute('data-cnav');if(cn){if(cn==='C')return;bStep=cn.split(':')[1];location.hash='#/p/'+cur.id+'/'+bStep;return;}
    if(t.getAttribute('data-go2')==='C'){go('C');return;}
    if(t.hasAttribute('data-runall')){runAll();return;}
    if(t.hasAttribute('data-dldoc')){downloadDoc();return;}
    if(t.id==='cpy'){copyBundle();return;}
    if(t.id==='delP'){if(!confirm('이 프로젝트를 지울까요? 자료함도 함께 지워져요.'))return;(cur.materials||[]).forEach(function(m){if(m.file)fdel(m.id);});saveAll(loadAll().filter(function(x){return x.id!==cur.id;}));cur=newProject();location.hash='#/';render();return;}
    if(t.id==='talkSend'){var v=$('talkIn').value.trim();if(!v)return;cur.notes.push({t:v,at:new Date().toISOString()});markStale();persist(true);render();toast(lastSent()?'저장했어요. "수정 요청 보내기"에 들어가요.':'저장했어요. "재웅이에게 보내기"에 들어가요.');return;}
    var dn2=t.getAttribute('data-delnote');if(dn2!=null){cur.notes.splice(+dn2,1);persist(true);render();return;}
    var dm=t.getAttribute('data-delmat');if(dm){delMaterial(dm);return;}
    var us=t.getAttribute('data-unstage');if(us!=null){staged.splice(+us,1);drawStaged();return;}
    var ph=t.getAttribute('data-phase');if(ph!=null){cPhase=+ph;drawC();return;}
    if(t.id==='resetCh'){cur.chosenEdited=false;cur.chosen=null;persist(true);render();return;}
    var ad=t.getAttribute('data-add');if(ad){editChosen(function(a){if(a.indexOf(ad)<0)a.push(ad);});toast(ad+' 강사를 넣었어요');return;}
    var rm=t.getAttribute('data-rm');if(rm){editChosen(function(a){var i=a.indexOf(rm);if(i>=0)a.splice(i,1);});return;}
    var up=t.getAttribute('data-up');if(up!=null){editChosen(function(a){var i=+up;if(i>0){var x=a[i];a[i]=a[i-1];a[i-1]=x;}});return;}
    var dw=t.getAttribute('data-dn');if(dw!=null){editChosen(function(a){var i=+dw;if(i<a.length-1){var x=a[i];a[i]=a[i+1];a[i+1]=x;}});return;}
  });
  document.addEventListener('input',function(e){
    var t=e.target;
    if(t.id==='aMemo'){cur.memo=t.value;saveSoon();}
    if(t.id==='bMemo'){cur.memo=t.value;markStaleIfRun();saveSoon();}
    if(t.getAttribute&&t.getAttribute('data-fid')){cur.form[t.getAttribute('data-fid')]=t.value.trim();markStaleIfRun();saveSoon();}
    if((t.id==='bMemo'||(t.getAttribute&&t.getAttribute('data-fid')))&&$('reqPrev'))$('reqPrev').textContent=reqText(lastSent()?'fix':'req');
    if(t.id==='pick')drawPick(t.value);
  });
  document.addEventListener('change',function(e){var t=e.target;
    if(t.getAttribute&&t.getAttribute('data-kind')){var k=t.getAttribute('data-kind'),a=cur.kinds||(cur.kinds=[]),i=a.indexOf(k);if(t.checked&&i<0)a.push(k);if(!t.checked&&i>=0)a.splice(i,1);cur.kinds=KINDS.filter(function(x){return a.indexOf(x)>=0;});persist(true);[].forEach.call(document.querySelectorAll('[data-kind="'+k+'"]'),function(x){x.checked=t.checked;});var rp=$('reqPrev');if(rp)rp.textContent=reqText(lastSent()?'fix':'req');return;}
    if(t.getAttribute&&t.getAttribute('data-fid')&&view==='B'){persist();var keep=bStep;render();bStep=keep;}});
  /* 어디서나 끌어다 놓기 */
  var depth=0,cover=$('dragCover');
  var hasFiles=function(e){return e.dataTransfer&&[].indexOf.call(e.dataTransfer.types||[],'Files')>=0;};
  window.addEventListener('dragenter',function(e){if(!hasFiles(e))return;e.preventDefault();depth++;cover.classList.add('on');});
  window.addEventListener('dragover',function(e){if(!hasFiles(e))return;e.preventDefault();});
  window.addEventListener('dragleave',function(e){if(!hasFiles(e))return;depth=Math.max(0,depth-1);if(!depth)cover.classList.remove('on');});
  window.addEventListener('drop',function(e){if(!hasFiles(e))return;e.preventDefault();depth=0;cover.classList.remove('on');var fl=e.dataTransfer.files;if($('dbg')){stageFiles(fl);}else openDrawer(fl);});
  window.addEventListener('hashchange',route);
}
function markStaleIfRun(){if((cur.sent||[]).length)cur.stale=true;}

fetch('data/instructors.json').then(function(r){return r.json();}).then(function(j){INST=(j.instructors||[]);}).catch(function(){INST=[];}).then(function(){
  bind();route();
});
})();
