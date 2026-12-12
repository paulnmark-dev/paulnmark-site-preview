/* Paul&Mark 컨설팅 통합 AI (내부용) v1
 * 1 요구 정리(AI) · 2 교수설계안(AI, 4MATION 규칙) · 3 강사 추천(규칙, AI 아님) · 4 클로드 묶음
 * 강사 추천 이유 로직은 paulnmark-site-preview programs-store/assets/app.js(factOf, factReasons, buildWhy, stRank)를 옮긴 것.
 */
(function(){
'use strict';
var C = window.PNM_CONTENT || {topics:[],fieldMap:{},modules:{}};
var INST = [];
var CLAUDE_URL = 'https://claude.ai/project/019dcdee-a348-702e-ad46-7eaeb407783e';
var FIELDS = [['AI','ai'],['기획력','plan'],['교수법','teach'],['리더십','lead'],['코칭','coach'],['조직문화','culture'],['4MAT','4mat'],['디자인씽킹','dt']];
var FIELD_MOD = {ai:'ai',plan:'plan',teach:'teach',lead:'lead',coach:'coach',culture:'culture','4mat':'teach',dt:'plan'};
var STEP_KO = {Connect:'연결하기',Attend:'주목하기',Image:'이미지화',Inform:'정보 제공',Practice:'연습하기',Extend:'확장하기',Refine:'다듬기',Perform:'실행하기'};
var STEP_Q = {Connect:'Why',Attend:'Why',Image:'What',Inform:'What',Practice:'How',Extend:'How',Refine:'If',Perform:'If'};
var KEY = 'pnm4m_cases_v1';

var $ = function(id){return document.getElementById(id);};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function toast(t){var el=$('toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast';document.body.appendChild(el);}el.textContent=t;el.style.display='block';clearTimeout(el._t);el._t=setTimeout(function(){el.style.display='none';},1800);}

/* ---------- state & storage ---------- */
var cur = newCase();
function newCase(){return {id:'c'+Date.now(),updated:'',form:{fields:[]},memo:'',brief:null,briefErr:null,design:null,designErr:null};}
function loadAll(){try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch(e){return [];}}
function saveAll(list){try{localStorage.setItem(KEY,JSON.stringify(list.slice(0,50)));}catch(e){}}
function titleOf(c){var f=c.form||{};return (f.client||'(고객사 미입력)')+' · '+(f.purpose||((c.memo||'').slice(0,18))||'새 문의');}
function persist(){
  if(!cur.memo&&!cur.form.client&&!cur.form.purpose&&!(cur.form.fields||[]).length)return;
  cur.updated=new Date().toISOString();
  var list=loadAll().filter(function(x){return x.id!==cur.id;});list.unshift(cur);saveAll(list);fillCases();
}
function fillCases(){
  var sel=$('caseSel'),list=loadAll();
  sel.innerHTML='<option value="">새 문의</option>'+list.map(function(c){return '<option value="'+esc(c.id)+'"'+(c.id===cur.id?' selected':'')+'>'+esc(titleOf(c))+' ('+esc((c.updated||'').slice(5,10).replace('-','/'))+')</option>';}).join('');
}

/* ---------- form ---------- */
var FIDS=['client','audience','purpose','term','format','duration','budget','region','schedule'];
function readForm(){
  FIDS.forEach(function(k){cur.form[k]=$('f_'+k).value.trim();});
  cur.memo=$('memo').value;
}
function writeForm(){
  FIDS.forEach(function(k){$('f_'+k).value=cur.form[k]||'';});
  $('memo').value=cur.memo||'';
  drawChips();
}
function drawChips(){
  var on=cur.form.fields||[];
  $('fieldChips').innerHTML=FIELDS.map(function(f){return '<button type="button" class="chip'+(on.indexOf(f[0])>=0?' on':'')+'" data-f="'+esc(f[0])+'" aria-pressed="'+(on.indexOf(f[0])>=0)+'">'+esc(f[0])+'</button>';}).join('');
}

/* ---------- AI ---------- */
function callAI(task,input){
  return fetch('api/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task:task,input:input})})
    .then(function(r){
      /* 정적 미리보기 주소에는 AI 서버가 없음(404/405) → AI 연결 대기 상태로 보여줌 */
      var ct=r.headers.get('content-type')||'';
      if(!r.ok||ct.indexOf('json')<0)return {error:'AI_KEY_MISSING',offline:true};
      return r.json();
    })
    .catch(function(){return {error:'AI_KEY_MISSING',offline:true};});
}
function waitBox(what){return '<div class="wait">AI 연결 대기 중 (형 결정 후 연결)<small>'+esc(what)+'은(는) AI 키를 연결하면 바로 만들어져요. 강사 추천과 클로드 묶음은 지금도 쓸 수 있어요.</small></div>';}
function errBox(e){return '<div class="err">AI 응답을 받지 못했어요. 잠시 후 다시 시도해 주세요.'+(e&&e.detail?'<br><span class="note">'+esc(e.detail)+'</span>':'')+'</div>';}
function verbatim(quotes,memo){
  var flat=function(s){return String(s||'').replace(/\s+/g,' ').trim();};
  var m=flat(memo);
  return (quotes||[]).map(function(q){return String(q||'').trim();}).filter(function(q){return q&&(memo.indexOf(q)>=0||m.indexOf(flat(q))>=0);});
}
function modulesFor(fields){
  var ids=[];(fields||[]).forEach(function(f){var t=(FIELDS.filter(function(x){return x[0]===f;})[0]||[])[1];var m=FIELD_MOD[t];if(m&&ids.indexOf(m)<0)ids.push(m);});
  return ids.map(function(id){return C.modules[id];}).filter(Boolean);
}
function allFields(){
  var f=(cur.form.fields||[]).slice();
  ((cur.brief&&cur.brief.fields)||[]).forEach(function(x){if(f.indexOf(x)<0&&FIELDS.some(function(y){return y[0]===x;}))f.push(x);});
  return f;
}

/* ---------- 1 요구 정리 ---------- */
function drawBrief(state){
  var p=$('p_brief');
  if(state==='loading'){p.innerHTML='<div class="loading">요구를 정리하고 있어요…</div>';return;}
  if(cur.briefErr==='AI_KEY_MISSING'){p.innerHTML=waitBox('요구 정리')+formEcho();return;}
  if(cur.briefErr){p.innerHTML=errBox(cur.briefErrObj)+formEcho();return;}
  var b=cur.brief;
  if(!b){p.innerHTML='<div class="empty">왼쪽에 담당자 메일이나 메모를 붙여넣고 <b>한 번에 만들기</b>를 누르세요.</div>';return;}
  var s=b.summary||{},L=[['고객사',s.client],['대상',s.audience],['인원',s.headcount],['목적',s.purpose],['단기/장기',s.term],['시간·회차',s.duration],['예산',s.budget],['지역',s.region],['일정',s.schedule]];
  var h='<h3>요구 정리</h3><div class="kv">'+L.map(function(r){return '<div>'+esc(r[0])+'</div><div>'+(r[1]?esc(r[1]):'<span class="note">원문에 없음</span>')+'</div>';}).join('')+'</div>';
  h+='<h3>고객이 말한 문제 사항 (원문 그대로)</h3>';
  h+=b.problemQuotes.length?'<ul class="quote">'+b.problemQuotes.map(function(q){return '<li>"'+esc(q)+'"</li>';}).join('')+'</ul>':'<div class="empty">원문에서 그대로 옮길 문제 표현을 찾지 못했어요.</div>';
  if(b.dropped)h+='<p class="note">원문과 글자가 다른 문장 '+b.dropped+'개는 뺐어요 (원문 그대로만 남김).</p>';
  if(b.interpretation)h+='<h3>우리의 해석</h3><p>'+esc(b.interpretation)+'</p>';
  if(b.missing&&b.missing.length)h+='<h3>담당자에게 다시 물어볼 질문</h3><ul class="plain">'+b.missing.map(function(q){return '<li>'+esc(q)+'</li>';}).join('')+'</ul>';
  if(b.fields&&b.fields.length)h+='<p class="note">AI가 본 분야: '+esc(b.fields.join(', '))+'</p>';
  p.innerHTML=h;
}
function formEcho(){
  var f=cur.form,L=[['고객사',f.client],['대상',f.audience],['목적',f.purpose],['단기/장기',f.term],['진행 형태',f.format],['시간·회차',f.duration],['예산',f.budget],['지역',f.region],['일정',f.schedule],['분야',(f.fields||[]).join(', ')]];
  return '<h3>입력한 내용</h3><div class="kv">'+L.map(function(r){return '<div>'+esc(r[0])+'</div><div>'+(r[1]?esc(r[1]):'<span class="note">비어 있음</span>')+'</div>';}).join('')+'</div>';
}

/* ---------- 2 교수설계안 ---------- */
function drawDesign(state){
  var p=$('p_design');
  if(state==='loading'){p.innerHTML='<div class="loading">4MAT 8단계 교수설계안을 만들고 있어요… (30초 정도)</div>';return;}
  if(cur.designErr==='AI_KEY_MISSING'){p.innerHTML=waitBox('4MAT 교수설계안과 커리큘럼 표');return;}
  if(cur.designErr){p.innerHTML=errBox(cur.designErrObj);return;}
  var d=cur.design;
  if(!d){p.innerHTML='<div class="empty">요구 정리 다음에 4MATION 방식(핵심 개념 → 4MAT 8단계 → 커리큘럼 표)으로 만들어요.</div>';return;}
  var c=d.concept||{};
  var h='<div class="bar"><button type="button" class="btn sm" id="dlDoc">워드로 저장</button><span class="note">AI 초안이에요. 형과 팀이 고쳐서 쓰세요.</span></div>';
  h+='<div class="concept"><div class="note">핵심 개념</div><div class="w">'+esc(c.word)+'</div><p><b>'+esc(c.title)+'</b></p><p>'+esc(c.definition)+'</p><p>은유: '+esc(c.metaphor)+'</p><p>본질 질문: <b>'+esc(c.essentialQuestion)+'</b></p></div>';
  if(d.learningObjectives&&d.learningObjectives.length)h+='<h3>학습 목표</h3><ul class="plain">'+d.learningObjectives.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';
  h+='<h3>4MAT 8단계</h3><div class="steps">'+(d.steps||[]).map(function(s,i){return '<div class="step"><div class="h"><span><span class="qd">'+esc(STEP_Q[s.stepName]||'')+'</span>'+(i+1)+'. '+esc(s.stepName)+' '+esc(STEP_KO[s.stepName]||'')+'</span><span class="note">'+esc(s.time)+'</span></div><p>'+esc(s.description)+'</p><ul class="plain">'+(s.activities||[]).map(function(a){return '<li>'+esc(a)+'</li>';}).join('')+'</ul><div class="s">진행 멘트: "'+esc(s.sampleSentence)+'"</div><div class="q">안내 질문: '+esc(s.guidingQuestion)+'</div></div>';}).join('')+'</div>';
  h+='<h3>커리큘럼 (원페이지 표)</h3>'+curTable(d.curriculum);
  if(d.notes)h+='<p class="note">메모: '+esc(d.notes)+'</p>';
  p.innerHTML=h;
  $('dlDoc').onclick=downloadDoc;
}
function curTable(rows){
  return '<div class="tblwrap"><table class="cur"><thead><tr><th>시간·회차</th><th>핵심 주제</th><th>주요 활동</th><th>학습 포인트</th><th>기대 변화</th><th>현업 적용 포인트</th></tr></thead><tbody>'+(rows||[]).map(function(r){return '<tr><td>'+esc(r.when)+'</td><td>'+esc(r.topic)+'</td><td>'+esc(r.activities)+'</td><td>'+esc(r.learningPoint)+'</td><td>'+esc(r.expectedChange)+'</td><td>'+esc(r.application)+'</td></tr>';}).join('')+'</tbody></table></div>';
}
function downloadDoc(){
  var d=cur.design;if(!d)return;var c=d.concept||{};
  var html='<html><head><meta charset="utf-8"><style>body{font-family:"Malgun Gothic",sans-serif;font-size:11pt}h1{color:#0B1F3A;font-size:18pt}h2{color:#0B1F3A;font-size:13pt;margin-top:16pt}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:4pt;vertical-align:top;font-size:9.5pt}th{background:#0B1F3A;color:#fff}</style></head><body>';
  html+='<p>Paul&amp;Mark × 4MAT®</p><h1>'+esc(c.title||'교수설계안')+'</h1><p>'+esc(cur.form.client||'')+' · '+esc(cur.form.audience||'')+'</p>';
  html+='<h2>핵심 개념: '+esc(c.word)+'</h2><p>'+esc(c.definition)+'</p><p>은유: '+esc(c.metaphor)+'</p><p>본질 질문: '+esc(c.essentialQuestion)+'</p>';
  html+='<h2>학습 목표</h2><ul>'+(d.learningObjectives||[]).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';
  html+='<h2>4MAT 8단계</h2>'+(d.steps||[]).map(function(s,i){return '<h3>'+(i+1)+'. '+esc(s.stepName)+' ('+esc(STEP_KO[s.stepName]||'')+') · '+esc(s.time)+'</h3><p>'+esc(s.description)+'</p><ul>'+(s.activities||[]).map(function(a){return '<li>'+esc(a)+'</li>';}).join('')+'</ul><p>진행 멘트: "'+esc(s.sampleSentence)+'"</p><p>안내 질문: '+esc(s.guidingQuestion)+'</p>';}).join('');
  html+='<h2>커리큘럼</h2><table><tr><th>시간·회차</th><th>핵심 주제</th><th>주요 활동</th><th>학습 포인트</th><th>기대 변화</th><th>현업 적용 포인트</th></tr>'+(d.curriculum||[]).map(function(r){return '<tr><td>'+esc(r.when)+'</td><td>'+esc(r.topic)+'</td><td>'+esc(r.activities)+'</td><td>'+esc(r.learningPoint)+'</td><td>'+esc(r.expectedChange)+'</td><td>'+esc(r.application)+'</td></tr>';}).join('')+'</table>';
  html+='<p>Powered by 4MAT®</p></body></html>';
  var blob=new Blob(['\ufeff'+html],{type:'application/msword'});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='교수설계안_'+(cur.form.client||'초안').replace(/[\\/:*?"<>|]/g,'')+'.doc';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);
}

/* ---------- 3 강사 추천 (규칙 기반, 사이트 미리보기 로직 이식) ---------- */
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
function stRank(ins){var s=ins.staff_type;return s==='전임'?0:s==='전속'?1:s==='파트너'?(ins.alumni?2:3):4;}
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
function insCard(x,rank){
  var ins=x.ins,ph=ins.photo?'<img src="'+esc(ins.photo)+'" alt="" loading="lazy">':'<span class="ph0">'+esc(ins.name.charAt(0))+'</span>';
  var v=(ins.videos||[])[0];
  return '<div class="ins">'+ph+'<div><div class="nm">'+(rank?'<span class="rk">'+rank+'</span>':'')+'<b>'+esc(ins.name)+'</b>'+badges(ins)+'<span class="note">'+esc(ins.role||'')+'</span></div>'+
    (x.why.length?'<ul>'+x.why.slice(0,3).map(function(r){return '<li>'+esc(r)+'</li>';}).join('')+'</ul>':'')+
    (x.chk.length?'<div class="chk">확인: '+x.chk.map(esc).join(' · ')+'</div>':'')+
    (v&&v.id?'<a href="https://www.youtube.com/watch?v='+esc(v.id)+'" target="_blank" rel="noopener">영상: '+esc(v.title||'보기')+'</a>':'')+
    '</div></div>';
}
var REC=null;
function drawInst(){
  var p=$('p_inst');REC=recommend();
  var R=REC,h='';
  h+='<p class="note">순서: 전임 → 전속 → 파트너(폴앤마크 출신 먼저). 추천 이유는 형 체크와 강사 페이지 실제 경력에서만 가져와요. 강사료는 표시하지 않아요.</p>';
  if(!R.tps.length){p.innerHTML=h+'<div class="empty">분야를 고르거나 메모를 넣으면 강사를 추천해요.</div>';return;}
  h+='<p class="note">찾은 분야: '+esc(R.tps.map(function(t){var x=(C.topics||[]).filter(function(y){return y.id===t;})[0];return x?x.label:t;}).join(', '))+(R.tags.length?' · 강사 분야 태그: '+esc(R.tags.join(', ')):'')+'</p>';
  if(!R.top.length)h+='<div class="empty">이 분야 태그나 관련 출강 이력이 있는 강사를 찾지 못했어요. 담당자가 직접 강사를 정해 주세요. 아래 전체 강사 목록을 참고하세요.</div>';
  else h+='<h3>추천 강사 '+R.top.length+'명</h3>'+R.top.map(function(x,i){return insCard(x,i+1);}).join('');
  if(R.more.length)h+='<details class="more"><summary>관련 강사 더 보기 ('+R.more.length+'명)</summary>'+R.more.map(function(x){return insCard(x,0);}).join('')+'</details>';
  h+='<details class="more"><summary>나머지 전체 강사 ('+R.rest.length+'명)</summary>'+R.rest.map(function(x){return insCard(x,0);}).join('')+'</details>';
  p.innerHTML=h;
}

/* ---------- 4 클로드 묶음 ---------- */
function bundleText(){
  var f=cur.form,b=cur.brief,d=cur.design,L=[];
  L.push('[폴앤마크 제안서 요청]');
  L.push('폴앤마크 제안서 기준에 따라 글 형태 제안서 초안을 작성해줘. (PPT는 아직 만들지 마)');
  L.push('');
  L.push('■ 1. 고객이 말한 문제 사항 (원문 그대로, 토씨 하나 바꾸지 말 것)');
  if(b&&b.problemQuotes&&b.problemQuotes.length)b.problemQuotes.forEach(function(q){L.push('- "'+q+'"');});
  else L.push('- (AI 요구 정리 전) 아래 "담당자 원문 메모"에서 고객이 쓴 표현을 그대로 가져와줘.');
  L.push('');
  L.push('■ 2. 교육 조건');
  var s=(b&&b.summary)||{};
  var pick=function(a,c){return a||c||'(미정)';};
  L.push('- 고객사: '+pick(f.client,s.client));
  L.push('- 대상: '+pick(f.audience,s.audience)+(s.headcount?' / 인원: '+s.headcount:''));
  L.push('- 교육 목적: '+pick(f.purpose,s.purpose));
  L.push('- 단기/장기: '+pick(f.term,s.term)+(f.format?' / 형태: '+f.format:''));
  L.push('- 시간·회차: '+pick(f.duration,s.duration));
  L.push('- 예산: '+pick(f.budget,s.budget));
  L.push('- 지역: '+pick(f.region,s.region));
  L.push('- 일정: '+pick(f.schedule,s.schedule));
  L.push('- 분야: '+(allFields().join(', ')||'(미정)'));
  if(b&&b.interpretation){L.push('- 우리의 해석: '+b.interpretation);}
  L.push('');
  L.push('■ 3. 교수설계 (4MAT, 4MATION 방식)');
  if(d){
    var c=d.concept||{};
    L.push('- 과정명(안): '+(c.title||''));
    L.push('- 핵심 개념: '+(c.word||'')+' / 정의: '+(c.definition||'')+' / 은유: '+(c.metaphor||''));
    L.push('- 본질 질문: '+(c.essentialQuestion||''));
    (d.learningObjectives||[]).forEach(function(o,i){L.push('- 학습 목표 '+(i+1)+': '+o);});
    L.push('');
    L.push('커리큘럼 (원페이지 표로 제안서에 꼭 넣어줘)');
    L.push('| 시간·회차 | 핵심 주제 | 주요 활동 | 학습 포인트 | 기대 변화 | 현업 적용 포인트 |');
    L.push('|---|---|---|---|---|---|');
    (d.curriculum||[]).forEach(function(r){L.push('| '+[r.when,r.topic,r.activities,r.learningPoint,r.expectedChange,r.application].map(function(x){return String(x||'').replace(/\|/g,'/').replace(/\n/g,' ');}).join(' | ')+' |');});
    L.push('');
    L.push('4MAT 8단계 요약');
    (d.steps||[]).forEach(function(st,i){L.push((i+1)+'. '+st.stepName+' ('+(STEP_KO[st.stepName]||'')+', '+(st.time||'')+'): '+st.description);});
  } else {
    L.push('- (AI 교수설계 전) 폴앤마크 기본 모듈을 바탕으로 4MAT(Why·What·How·If) 흐름의 커리큘럼 표를 만들어줘.');
    modulesFor(allFields()).forEach(function(m){L.push('  · '+m.title+': Why('+m.why.join(' / ')+') · What('+m.what.join(' / ')+') · How('+m.how.join(' / ')+') · If('+m.if.join(' / ')+')');});
  }
  L.push('');
  L.push('■ 4. 추천 강사 (폴앤마크 강사 페이지 실제 경력 기준)');
  var R=REC||recommend();
  if(R.top.length)R.top.forEach(function(x,i){var ins=x.ins;L.push((i+1)+') '+ins.name+' ('+(ins.staff_type||'')+(ins.alumni?', 폴앤마크 출신':'')+')'+(ins.role?' - '+ins.role:''));x.why.slice(0,3).forEach(function(w){L.push('   · '+w);});});
  else L.push('- 담당자가 직접 강사를 정할 예정');
  if(b&&b.missing&&b.missing.length){L.push('');L.push('■ 5. 아직 확인 중인 것 (제안서에는 [확인 필요]로 표시)');b.missing.forEach(function(q){L.push('- '+q);});}
  L.push('');
  L.push('■ 담당자 원문 메모');
  L.push(cur.memo||'(없음)');
  return L.join('\n');
}
function drawBundle(){
  var p=$('p_bundle'),t=bundleText();
  p.innerHTML='<div class="bar"><button type="button" class="btn sm" id="cpy">복사</button><a class="btn sm" href="'+CLAUDE_URL+'" target="_blank" rel="noopener">클로드 "강의 제안서 작성" 열기</a></div>'+
    '<p class="note">[복사]를 누르고 클로드 "강의 제안서 작성" 프로젝트에 새 대화로 붙여넣으면, 클로드가 형 제안서 지침대로 글 초안을 써요.'+((!cur.brief||!cur.design)?' AI 결과가 아직 없으면 원문 메모와 기본 모듈을 넣어서 묶어요.':'')+'</p>'+
    '<pre class="bundle" id="bundleTxt">'+esc(t)+'</pre>';
  $('cpy').onclick=function(){var txt=bundleText();(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){toast('복사했어요. 클로드에 붙여넣으세요.');}).catch(function(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('복사했어요.');}catch(e){toast('복사 실패: 직접 선택해서 복사하세요');}ta.remove();});};
}

/* ---------- run ---------- */
function drawAll(){drawBrief();drawDesign();drawInst();drawBundle();}
function tab(name){[].forEach.call(document.querySelectorAll('.tabs button'),function(b){b.classList.toggle('on',b.getAttribute('data-tab')===name);});[].forEach.call(document.querySelectorAll('.panel'),function(p){p.classList.toggle('on',p.id==='p_'+name);});}
function runAll(){
  readForm();
  if(!cur.memo.trim()&&!cur.form.purpose&&!(cur.form.fields||[]).length){toast('메모를 붙여넣거나 목적·분야를 입력해 주세요');return;}
  var btn=$('runAll');btn.disabled=true;btn.textContent='만드는 중…';
  tab('brief');drawBrief('loading');drawDesign('loading');
  var input={form:cur.form,memo:cur.memo};
  callAI('brief',input).then(function(r){
    if(r&&r.ok){var d=r.data||{};var q=verbatim(d.problemQuotes,cur.memo);d.dropped=(d.problemQuotes||[]).length-q.length;d.problemQuotes=q;cur.brief=d;cur.briefErr=null;}
    else{cur.brief=null;cur.briefErr=(r&&r.error)||'AI_FAILED';cur.briefErrObj=r;}
    drawBrief();drawInst();
    return callAI('design',{form:cur.form,memo:cur.memo,brief:cur.brief,modules:modulesFor(allFields())});
  }).then(function(r){
    if(r&&r.ok){cur.design=r.data;cur.designErr=null;}
    else{cur.design=null;cur.designErr=(r&&r.error)||'AI_FAILED';cur.designErrObj=r;}
    drawDesign();drawBundle();persist();
  }).finally(function(){btn.disabled=false;btn.textContent='한 번에 만들기';});
}

function bind(){
  document.querySelector('.tabs').addEventListener('click',function(e){var b=e.target.closest('button[data-tab]');if(!b)return;var n=b.getAttribute('data-tab');if(n==='inst')drawInst();if(n==='bundle')drawBundle();tab(n);});
  $('fieldChips').addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;var f=b.getAttribute('data-f'),a=cur.form.fields||(cur.form.fields=[]),i=a.indexOf(f);if(i>=0)a.splice(i,1);else a.push(f);drawChips();drawInst();drawBundle();schedule();});
  var t=null;function schedule(){clearTimeout(t);t=setTimeout(function(){readForm();persist();},800);}
  ['memo'].concat(FIDS.map(function(k){return 'f_'+k;})).forEach(function(id){$(id).addEventListener('input',function(){readForm();schedule();});$(id).addEventListener('change',function(){readForm();drawInst();schedule();});});
  $('runAll').onclick=runAll;
  $('newCase').onclick=function(){cur=newCase();writeForm();fillCases();drawAll();tab('brief');};
  $('delCase').onclick=function(){if(!confirm('이 기록을 지울까요?'))return;saveAll(loadAll().filter(function(x){return x.id!==cur.id;}));cur=newCase();writeForm();fillCases();drawAll();};
  $('caseSel').onchange=function(){var id=this.value;if(!id){cur=newCase();}else{var c=loadAll().filter(function(x){return x.id===id;})[0];if(c)cur=c;}writeForm();drawAll();tab('brief');};
}

fetch('data/instructors.json').then(function(r){return r.json();}).then(function(j){INST=(j.instructors||[]);}).catch(function(){INST=[];}).then(function(){
  bind();fillCases();writeForm();drawAll();
});
})();
