/* Paul&Mark 컨설팅 통합 AI (내부용) v2
 * 화면: A 상담 시작 → B 진행(6단계) → C 교수설계 (면구AI 시안 조합, 형 "추천대로" 2026-12-15)
 * 새 기능: 강사 바꾸기(담당자 선택), 자료 퉁! 넣기(어느 화면에서나, 끌어다 놓기), AI에게 말하기, 전체 다시 만들기
 * 강사 추천 이유 로직은 paulnmark-site-preview programs-store/assets/app.js(factOf, factReasons, stRank)를 옮긴 것.
 * AI 키가 없으면 AI 결과는 만들지 않고 "AI 연결 대기 중"만 보여줌 (예시 내용 금지).
 */
(function(){
'use strict';
var C = window.PNM_CONTENT || {topics:[],fieldMap:{},modules:{}};
var INST = [];
var CLAUDE_URL = 'https://claude.ai/project/019dcdee-a348-702e-ad46-7eaeb407783e';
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
  {k:'brief',t:'01 고객 요구 분석',d:'고객이 직접 말한 문제와 AI의 해석을 나눠서 정리해요.'},
  {k:'inst',t:'02 강사 추천',d:'실제 경력 기준으로 추천하고, 담당자가 빼거나 직접 골라 넣어요.'},
  {k:'content',t:'03 기존 콘텐츠 검색',d:'폴앤마크 기본 제안서 모듈, 저서, 인사이트에서 관련 자료를 찾아요. (Google Drive 연결은 다음 단계)'},
  {k:'design',t:'04 4MAT 교수설계',d:'4MATION 방식: 핵심 개념 → 4MAT 8단계 → 커리큘럼 표.'},
  {k:'bundle',t:'05 교육 제안서 (클로드 묶음)',d:'모든 결과를 한 덩어리로 묶어 클로드 "강의 제안서 작성"에 넘겨요.'},
  {k:'lesson',t:'06 상세 강의안',d:'교수설계 8단계(시간·활동·진행 멘트)를 강사용 문서로 내려받아요.'}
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
function newProject(){return {id:uid('p'),created:new Date().toISOString(),updated:'',form:{fields:[]},memo:'',brief:null,briefErr:null,design:null,designErr:null,chosen:null,chosenEdited:false,materials:[],notes:[],stale:false,lastRun:''};}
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
function normalize(p){p.form=p.form||{fields:[]};p.form.fields=p.form.fields||[];p.materials=p.materials||[];p.notes=p.notes||[];return p;}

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
function markStale(){cur.stale=true;}
function waitBox(what){return '<div class="wait">AI 연결 대기 중<small>'+esc(what)+'은(는) AI 키를 연결하면 바로 만들어져요. 강사 선택, 자료함, 클로드 묶음은 지금도 쓸 수 있어요.</small></div>';}
function errBox(e){return '<div class="err">AI 응답을 받지 못했어요. 잠시 후 다시 만들어 주세요.'+(e&&e.detail?'<br><span class="sub">'+esc(e.detail)+'</span>':'')+'</div>';}

/* ---------- 상태 ---------- */
function stepState(k){
  var b=[];
  var aiWait=function(err){return err==='AI_KEY_MISSING';};
  if(k==='brief'){ if(RUNNING)b.push(['run','만드는 중']); else if(cur.brief)b.push(['ok','완료']); else if(aiWait(cur.briefErr))b.push(['ai','AI 연결 대기']); else if(cur.briefErr)b.push(['stale','다시 시도']); else b.push(['wait','대기']); if(cur.stale)b.push(['stale','새 자료 반영 필요']); }
  if(k==='inst'){ var n=chosenList().length; b.push(n?['ok',(cur.chosenEdited?'담당자 선택 ':'추천 ')+n+'명']:['wait','강사 미정']); }
  if(k==='content'){ b.push(['ok','기본 자료 '+contentHits().count+'건']); }
  if(k==='design'){ if(RUNNING)b.push(['run','만드는 중']); else if(cur.design)b.push(['ok','완료']); else if(aiWait(cur.designErr))b.push(['ai','AI 연결 대기']); else if(cur.designErr)b.push(['stale','다시 시도']); else b.push(['wait','대기']); if(cur.stale)b.push(['stale','새 자료 반영 필요']); }
  if(k==='bundle'){ b.push(['ok','묶음 준비됨']); if(cur.stale&&!cur.design)b.push(['wait','AI 결과 없이 묶음']); }
  if(k==='lesson'){ b.push(cur.design?['ok','내려받기 가능']:['wait','교수설계 후']); }
  return b;
}
function chipsOf(b){return b.map(function(x){return '<span class="status '+(x[0]==='ok'?'':x[0])+'">'+esc(x[1])+'</span>';}).join('');}
function doneCount(){var n=0;if(cur.brief)n++;if(chosenList().length)n++;n++;if(cur.design)n++;n++;if(cur.design)n++;return n;}
function nextTodo(){
  if(!cur.memo.trim())return ['고객 상담 원문을 붙여넣으세요','01 단계에서 메일·통화 메모를 그대로 넣으면 고객 표현을 원문 그대로 지켜요.','brief'];
  if(cur.stale&&cur.lastRun)return ['새 자료가 들어왔어요: 전체 다시 만들기를 누르세요','자료함·AI에게 말한 요청이 요구 분석부터 교수설계까지 다시 반영돼요.','brief'];
  if(cur.briefErr==='AI_KEY_MISSING'||cur.designErr==='AI_KEY_MISSING')return ['AI 연결 대기 중: 강사 고르기와 클로드 묶음은 지금 쓸 수 있어요','AI 키를 연결하면 요구 분석과 교수설계가 자동으로 만들어져요.','inst'];
  if(!cur.brief&&!cur.lastRun)return ['전체 만들기를 누르세요','요구 분석 → 교수설계 → 클로드 묶음까지 한 번에 만들어요.','brief'];
  if(cur.brief&&cur.brief.missing&&cur.brief.missing.length)return ['고객에게 확인할 질문이 '+cur.brief.missing.length+'개 있어요','답을 받으면 자료 넣기로 넣고 다시 만들기를 누르세요.','brief'];
  if(!chosenList().length)return ['강사를 골라 주세요','02 단계에서 28명 중에서 직접 넣을 수 있어요.','inst'];
  return ['클로드 묶음을 복사해 제안서를 만드세요','05 단계에서 복사 → 클로드 "강의 제안서 작성"에 붙여넣기.','bundle'];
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
     '<footer><button type="button" class="secondary" data-drop>＋ 자료 첨부'+((cur.materials||[]).length?' ('+cur.materials.length+')':'')+'</button><button type="button" class="primary" id="startA">프로젝트 시작 →</button></footer></div>'+
     '<p class="sub">고객이 쓴 문제 표현은 원문 그대로 지키고, AI 해석은 따로 표시합니다. 분야는 몰라도 비워 두셔도 돼요.</p></div>'+
     '<div class="a-side"><div><strong>01 상담 이해</strong><small>누가, 왜, 무엇을 원하는지</small></div><div><strong>02 교육 해법</strong><small>강사, 자료, 4MAT 설계</small></div><div><strong>03 제안 완성</strong><small>클로드 제안서와 상세 강의안</small></div></div></div>';
  h+='<div class="a-section"><h3>이어서 할 프로젝트</h3>';
  if(!list.length)h+='<div class="empty">아직 저장된 프로젝트가 없어요. 위에 첫 상담을 넣어 보세요.</div>';
  else h+='<div class="grid3">'+list.slice(0,6).map(function(p){p=normalize(p);var st=p.design?'교수설계 완료':(p.brief?'요구 분석 완료':(p.briefErr==='AI_KEY_MISSING'?'AI 연결 대기':'상담 접수'));if(p.stale&&p.lastRun)st='새 자료 반영 필요';
      return '<button type="button" class="card project" data-open="'+esc(p.id)+'"><span class="status">'+esc(st)+'</span><h4>'+esc(titleOf(p))+'</h4><span class="sub">'+esc([p.form.audience,p.form.duration].filter(Boolean).join(' · ')||'조건 미입력')+' · 자료 '+(p.materials||[]).length+'개 · '+esc((p.updated||'').slice(5,10).replace('-','/'))+'</span><span class="arrow">↗</span></button>';}).join('')+'</div>';
  h+='</div><div class="a-section a-out"><h3>프로젝트 안에서 자동으로 이어지는 결과</h3><div class="grid3">'+
     '<div class="card"><span class="num">01</span><h4>고객을 이해하고</h4><p>상담 원문에서 고객 표현과 AI 해석, 다시 물어볼 질문을 나눠요.</p></div>'+
     '<div class="card"><span class="num">02</span><h4>교육을 설계하고</h4><p>강사 선택 · 기존 콘텐츠 · 4MAT Why·What·How·If</p></div>'+
     '<div class="card"><span class="num">03</span><h4>문서를 완성합니다</h4><p>클로드 제안서 묶음과 같은 설계에서 나온 상세 강의안</p></div></div></div></div>';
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
  h+='<div class="b-banner"><div><b>다음 할 일: '+esc(todo[0])+'</b><span class="sub">'+esc(todo[1])+'</span></div><button type="button" class="secondary sm" data-step="'+todo[2]+'">바로 가기</button></div>';
  h+='<div class="eyebrow">6단계 중 '+dn+'단계 준비됨</div><div class="b-progress">'+STEPS6.map(function(s){var st=stepState(s.k)[0][0];return '<span class="'+(s.k===bStep?'active':(st==='ok'?'done':''))+'"></span>';}).join('')+'</div>';
  h+=STEPS6.map(function(s,i){var a=s.k===bStep;return '<div class="stepbox'+(a?' active':'')+'"><button type="button" class="step" data-step="'+s.k+'" aria-expanded="'+a+'"><span class="dot">'+(stepState(s.k)[0][0]==='ok'?'✓':(i+1))+'</span><span class="copy"><b>'+esc(s.t)+'</b><small>'+esc(s.d)+'</small></span><span class="st">'+chipsOf(stepState(s.k))+'</span></button>'+(a?'<div class="detail" id="stepDetail"></div>':'')+'</div>';}).join('');
  h+='<div class="bar" style="margin-top:14px"><button type="button" class="primary" data-runall'+(RUNNING?' disabled':'')+'>'+(RUNNING?'만드는 중…':(cur.lastRun?'전체 다시 만들기':'전체 만들기'))+'</button><button type="button" class="secondary" data-go2="C">교수설계 화면 열기 →</button></div></main>';
  h+='<aside class="b-right">'+rightPanel()+'</aside></div>';
  $('vB').innerHTML=h;
  drawDetail();
}
function rightPanel(){
  var s=STEPS6.filter(function(x){return x.k===bStep;})[0];var b=cur.brief;
  var h='<span class="eyebrow">현재 선택한 단계</span><h3>'+esc(s.t)+'</h3><p class="sub">'+esc(s.d)+'</p><div class="line"></div>';
  var said=b&&b.problemQuotes&&b.problemQuotes.length?'"'+b.problemQuotes[0]+'"':(cur.form.purpose?cur.form.purpose+' (담당자 입력)':'');
  h+='<div class="fact"><small>고객이 직접 말한 문제·목적</small><b>'+(said?esc(said):'<span class="muted">아직 없음 · 원문을 넣어 주세요</span>')+'</b></div>';
  h+='<div class="fact"><small>AI가 추론한 필요</small><b>'+(b&&b.interpretation?esc(b.interpretation):(cur.briefErr==='AI_KEY_MISSING'?'<span class="muted">AI 연결 대기 중</span>':'<span class="muted">AI 요구 분석 전</span>'))+'</b></div>';
  h+='<div class="fact"><small>검증 상태</small><b>'+(b&&b.missing&&b.missing.length?'고객 확인 필요 '+b.missing.length+'개':(b?'확인 필요 없음':'<span class="muted">분석 전</span>'))+'</b></div>';
  h+='<div class="fact"><small>자료함</small><b>'+(cur.materials||[]).length+'개</b> <button type="button" class="link" data-drop>자료 넣기 ＋</button></div>';
  h+='<div class="talk"><span class="eyebrow">AI에게 말하기</span><textarea id="talkIn" placeholder="예: AI 활용 비중을 3시간으로 늘려줘 / 박지웅 강사 실습 위주로"></textarea><button type="button" class="primary full sm" id="talkSend">보내기 (다음 다시 만들기 때 반영)</button>'+
     ((cur.notes||[]).length?'<ul class="notes">'+cur.notes.map(function(n,i){return '<li><span>'+esc(n.t)+'</span><button type="button" data-delnote="'+i+'">지우기</button></li>';}).join('')+'</ul>':'')+'</div>';
  h+='<button type="button" class="primary full" style="margin-top:14px" data-runall'+(RUNNING?' disabled':'')+'>'+(RUNNING?'만드는 중…':'전체 다시 만들기')+'</button>';
  return h;
}
var FIDS=[['client','고객사',''],['audience','대상 (직급·인원)','예: 신임 팀장 30명'],['purpose','교육 목적',''],['duration','총 시간 또는 회차','예: 8시간 / 4시간 × 2회차'],['budget','예산','모르면 비워두세요'],['region','지역','예: 서울 / 온라인'],['schedule','일정','예: 2027년 3월 중']];
function drawDetail(){
  var el=$('stepDetail');if(!el)return;var h='';
  if(bStep==='brief'){
    h+='<label class="lb" for="bMemo">고객 상담 원문 (메일·통화 메모·제안요청서)</label><textarea id="bMemo" rows="6">'+esc(cur.memo)+'</textarea>';
    h+='<div class="grid2">'+FIDS.map(function(f){return '<div><label class="lb" for="f_'+f[0]+'">'+esc(f[1])+'</label><input type="text" id="f_'+f[0]+'" data-fid="'+f[0]+'" value="'+esc(cur.form[f[0]]||'')+'" placeholder="'+esc(f[2])+'"></div>';}).join('')+
       '<div><label class="lb" for="f_term">단기 / 장기</label><select id="f_term" data-fid="term"><option value="">선택</option>'+['단기 (특강·1회)','장기 (여러 회차·프로젝트)'].map(function(o){return '<option'+(cur.form.term===o?' selected':'')+'>'+o+'</option>';}).join('')+'</select></div>'+
       '<div><label class="lb" for="f_format">진행 형태</label><select id="f_format" data-fid="format"><option value="">선택</option>'+[['특강','특강 (2시간 내외)'],['반나절','반나절 (4시간)'],['하루','하루 (7시간)'],['여러 회차','여러 회차']].map(function(o){return '<option value="'+o[0]+'"'+(cur.form.format===o[0]?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select></div></div>';
    h+='<label class="lb">분야</label><div class="chips" id="bChips">'+chipHTML()+'</div><div class="line"></div>';
    if(RUNNING)h+='<div class="loading">요구를 정리하고 있어요…</div>';
    else if(cur.brief)h+=briefHTML(cur.brief);
    else if(cur.briefErr==='AI_KEY_MISSING')h+=waitBox('요구 분석');
    else if(cur.briefErr)h+=errBox(cur.briefErrObj);
    else h+='<div class="empty">아래 <b>전체 만들기</b>를 누르면 요구 분석부터 시작해요.</div>';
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
    h+='<p class="sub">지금은 폴앤마크 사이트에 이미 있는 기본 자료만 찾아요. Google Drive의 기존 제안서·강의 자료 연결은 다음 단계예요. 자료함에 넣은 자료는 아래에 함께 보여요.</p>';
    if(!c.count)h+='<div class="empty">분야를 고르면 관련 기본 자료를 찾아요.</div>';
    if(c.mods.length)h+='<h3>기본 제안서 모듈</h3>'+c.mods.map(function(m){var M=C.modules[m],p=(C.pdf||{})[m];return '<div class="s8"><div class="h"><span>'+esc(M.title)+'</span>'+(p?'<a href="'+esc(p[1])+'" target="_blank" rel="noopener" class="sub">PDF</a>':'')+'</div><p>Why: '+esc(M.why.join(' / '))+'<br>What: '+esc(M.what.join(' / '))+'<br>How: '+esc(M.how.join(' / '))+'<br>If: '+esc(M.if.join(' / '))+'</p></div>';}).join('');
    if(c.books.length)h+='<h3>관련 저서</h3><ul class="plain">'+c.books.map(function(b){return '<li><a href="'+esc(b.h)+'" target="_blank" rel="noopener">'+esc(b.t)+'</a> <span class="sub">'+esc(b.d)+'</span></li>';}).join('')+'</ul>';
    if(c.ins.length)h+='<h3>관련 인사이트</h3><ul class="plain">'+c.ins.map(function(b){return '<li><a href="'+esc(b.h)+'" target="_blank" rel="noopener">'+esc(b.t)+'</a></li>';}).join('')+'</ul>';
    h+='<h3>자료함 ('+(cur.materials||[]).length+')</h3>'+matsHTML(true);
  }
  if(bStep==='design'){
    if(RUNNING)h+='<div class="loading">4MAT 교수설계안을 만들고 있어요…</div>';
    else if(cur.design){var d=cur.design,cc=d.concept||{};h+='<p><b>'+esc(cc.title)+'</b> · 핵심 개념 <b>'+esc(cc.word)+'</b></p><p class="sub">본질 질문: '+esc(cc.essentialQuestion)+'</p>'+curTable(d.curriculum);}
    else if(cur.designErr==='AI_KEY_MISSING')h+=waitBox('4MAT 교수설계안과 커리큘럼 표');
    else if(cur.designErr)h+=errBox(cur.designErrObj);
    else h+='<div class="empty">전체 만들기를 누르면 요구 분석 다음에 만들어져요.</div>';
    h+='<div class="bar" style="margin-top:10px"><button type="button" class="secondary sm" data-go2="C">교수설계 화면에서 자세히 보기 →</button></div>';
  }
  if(bStep==='bundle')h+=bundleHTML();
  if(bStep==='lesson'){
    if(cur.design)h+='<p class="sub">교수설계 8단계(시간·활동·진행 멘트·안내 질문)와 커리큘럼 표를 워드 파일로 내려받아요. 강사용 시간대별 진행안과 준비물 목록은 다음 단계에서 붙여요.</p><button type="button" class="primary sm" data-dldoc>워드로 저장</button>';
    else h+=waitBox('상세 강의안');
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
  h+='<main class="c-main"><div class="c-head"><div><div class="eyebrow">DESIGN STUDIO / 04</div><h1>이 교육에서 무엇이 달라져야 할까요?</h1></div><span class="pill">'+(d?(cur.stale?'새 자료 반영 필요':'설계안 초안 · 검토 전'):(cur.designErr==='AI_KEY_MISSING'?'AI 연결 대기':'설계 전'))+'</span></div>';
  h+='<div class="c-q"><div><span class="mocktag">핵심 질문</span><h2>'+(d?esc(cc.essentialQuestion):'AI 연결 대기 중 · 본질 질문은 교수설계 후 나와요')+'</h2><p>'+esc(quote)+'</p>'+(d?'<p style="margin-top:6px">핵심 개념 <b style="color:#fff">'+esc(cc.word)+'</b> · '+esc(cc.title)+'</p>':'')+'</div><button type="button" data-runall'+(RUNNING?' disabled':'')+'>'+(RUNNING?'만드는 중…':(d?'다시 만들기':'설계 만들기'))+'</button></div>';
  h+='<div class="c-body"><div><h3>4MAT 교육 여정</h3><div class="mat">'+QUAD.map(function(Q,i){
      var steps=d?(d.steps||[]).filter(function(s){return Q.steps.indexOf(s.stepName)>=0;}):[];
      var body=steps.length?steps.map(function(s){return (STEP_KO[s.stepName]||s.stepName)+': '+String(s.description||'').slice(0,60)+(String(s.description||'').length>60?'…':'');}).join(' / '):'AI 연결 대기 · 4MATION 규칙: '+Q.rule;
      return '<div class="phase'+(i===cPhase?' on':'')+'"><i>0'+(i+1)+' / '+Q.q.toUpperCase()+'</i><b>'+Q.ko+'</b><p>'+esc(body)+'</p><button type="button" class="go" data-phase="'+i+'">'+(steps.length?'활동 보기 →':'규칙 보기 →')+'</button></div>';}).join('')+'</div>';
  if(d){h+='<h3 style="margin-top:20px">커리큘럼 (원페이지 표)</h3>'+curTable(d.curriculum);if(d.learningObjectives&&d.learningObjectives.length)h+='<h3>학습 목표</h3><ul class="plain">'+d.learningObjectives.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';}
  h+='<div class="c-doc"><h3>하나의 설계에서 나오는 문서</h3>'+
     '<div class="row"><span><b>고객용 교육 제안서</b><br><span class="sub">클로드 "강의 제안서 작성"이 형 지침대로 작성</span></span><button type="button" class="secondary sm" data-cnav="B:bundle">클로드 묶음 열기</button></div>'+
     '<div class="row"><span><b>강사용 상세 강의안</b><br><span class="sub">시간·활동·진행 멘트·안내 질문</span></span>'+(d?'<button type="button" class="secondary sm" data-dldoc>워드로 저장</button>':'<span class="pill">교수설계 후</span>')+'</div>'+
     '<div class="row"><span><b>운영 담당자용 실행 가이드</b><br><span class="sub">일정·준비·체크리스트</span></span><span class="pill">다음 단계에서 추가</span></div></div></div>';
  h+='<aside class="c-right">'+phaseCard()+'<div class="card"><span class="eyebrow">선택한 강사와 근거</span>'+(chosenList().length?chosenList().map(function(x,i){return insCard(x,i+1);}).join(''):'<p class="sub">아직 강사가 없어요.</p>')+'<button type="button" class="secondary full sm" data-cnav="B:inst">강사 바꾸기</button></div>'+
     '<div class="card"><span class="eyebrow">참고 자료 ('+(cur.materials||[]).length+')</span>'+matsHTML(false)+'<button type="button" class="secondary full sm" data-drop>＋ 자료 넣기</button></div></aside></div></main></div>';
  $('vC').innerHTML=h;
}
function phaseCard(){
  var Q=QUAD[cPhase],d=cur.design,steps=d?(d.steps||[]).filter(function(s){return Q.steps.indexOf(s.stepName)>=0;}):[];
  var h='<div class="card"><span class="eyebrow">선택한 단계의 활동</span><h3 style="margin:8px 0">'+Q.q.toUpperCase()+' · '+Q.ko+'</h3>';
  if(!steps.length)return h+'<p class="sub">'+esc(Q.rule)+'</p>'+waitBox('이 단계 활동')+'</div>';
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
    '<h2>무엇이든 넣으면 다 반영돼요</h2><p class="sub">강사 수정 요청, 강사가 준 내용, 고객 메일, 파일 무엇이든요. 넣은 자료는 이 프로젝트 자료함에 쌓이고, 요구 분석부터 교수설계, 클로드 묶음까지 한 번에 다시 반영돼요.</p>'+
    '<label class="lb" for="dLabel">종류</label><select id="dLabel">'+LABELS.map(function(l){return '<option>'+l+'</option>';}).join('')+'</select>'+
    '<label class="lb" for="dWho">관련 강사 (선택)</label><select id="dWho"><option value="">없음</option>'+INST.map(function(i){return '<option>'+esc(i.name)+'</option>';}).join('')+'</select>'+
    '<label class="lb" for="dText">글 붙여넣기</label><textarea id="dText" rows="6" placeholder="메일, 카톡, 수정 요청 내용을 그대로 붙여넣으세요"></textarea>'+
    '<div class="dz" id="dz">파일을 여기로 끌어다 놓거나 <button type="button" class="link" id="dPick">파일 고르기</button><br><span class="sub">txt·md·csv는 글로 읽고, pdf·이미지는 AI가 파일째 읽어요. docx·ppt 등은 자료함에 보관하고 클로드에 직접 올리도록 묶음에 표시돼요 (파일당 8MB까지)</span><input type="file" id="dFile" multiple hidden></div>'+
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
  Promise.all(jobs).then(function(){markStale();persist(true);closeDrawer();render();toast('자료함에 넣었어요. "전체 다시 만들기"로 모든 단계에 반영돼요.');});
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
    if(t.id==='startA'){cur.memo=$('aMemo').value;if(!cur.memo.trim()&&!(cur.form.fields||[]).length&&!(cur.materials||[]).length){toast('상담 내용을 넣어 주세요');return;}persist(true);bStep='brief';location.hash='#/p/'+cur.id+'/brief';setTimeout(runAll,50);return;}
    var op=t.getAttribute('data-open');if(op){location.hash='#/p/'+op+'/brief';return;}
    var st=t.getAttribute('data-step');if(st){bStep=st;location.hash='#/p/'+cur.id+'/'+st;return;}
    var nv=t.getAttribute('data-nav');if(nv){if(nv==='home')go('A');else if(nv==='new'){cur=newProject();location.hash='#/';render();}else if(nv==='design')go('C');else{bStep=nv;location.hash='#/p/'+cur.id+'/'+nv;}return;}
    var cn=t.getAttribute('data-cnav');if(cn){if(cn==='C')return;bStep=cn.split(':')[1];location.hash='#/p/'+cur.id+'/'+bStep;return;}
    if(t.getAttribute('data-go2')==='C'){go('C');return;}
    if(t.hasAttribute('data-runall')){runAll();return;}
    if(t.hasAttribute('data-dldoc')){downloadDoc();return;}
    if(t.id==='cpy'){copyBundle();return;}
    if(t.id==='delP'){if(!confirm('이 프로젝트를 지울까요? 자료함도 함께 지워져요.'))return;(cur.materials||[]).forEach(function(m){if(m.file)fdel(m.id);});saveAll(loadAll().filter(function(x){return x.id!==cur.id;}));cur=newProject();location.hash='#/';render();return;}
    if(t.id==='talkSend'){var v=$('talkIn').value.trim();if(!v)return;cur.notes.push({t:v,at:new Date().toISOString()});markStale();persist(true);render();toast('저장했어요. 다음 "전체 다시 만들기" 때 반영돼요.');return;}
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
    if(t.id==='pick')drawPick(t.value);
  });
  document.addEventListener('change',function(e){var t=e.target;if(t.getAttribute&&t.getAttribute('data-fid')&&view==='B'){persist();var keep=bStep;render();bStep=keep;}});
  /* 어디서나 끌어다 놓기 */
  var depth=0,cover=$('dragCover');
  var hasFiles=function(e){return e.dataTransfer&&[].indexOf.call(e.dataTransfer.types||[],'Files')>=0;};
  window.addEventListener('dragenter',function(e){if(!hasFiles(e))return;e.preventDefault();depth++;cover.classList.add('on');});
  window.addEventListener('dragover',function(e){if(!hasFiles(e))return;e.preventDefault();});
  window.addEventListener('dragleave',function(e){if(!hasFiles(e))return;depth=Math.max(0,depth-1);if(!depth)cover.classList.remove('on');});
  window.addEventListener('drop',function(e){if(!hasFiles(e))return;e.preventDefault();depth=0;cover.classList.remove('on');var fl=e.dataTransfer.files;if($('dbg')){stageFiles(fl);}else openDrawer(fl);});
  window.addEventListener('hashchange',route);
}
function markStaleIfRun(){if(cur.lastRun)cur.stale=true;}

fetch('data/instructors.json').then(function(r){return r.json();}).then(function(j){INST=(j.instructors||[]);}).catch(function(){INST=[];}).then(function(){
  bind();route();
});
})();
