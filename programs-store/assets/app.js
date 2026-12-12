(function(){
'use strict';
var EMB=document.getElementById('pnm-ai-inquiry');
if(!EMB&&!document.getElementById('app'))return;
var ROOT=EMB?(window.PNM_ROOT||'https://paulnmark-dev.github.io/paulnmark-site-preview/programs-store/'):(document.documentElement.getAttribute('data-root')||'./');
var C=window.PNM_CONTENT||{};
var KB='pnm-brief-v4', KC='pnm-cart-v2', KD='pnm-draft-v2', KA='pnm-ai-v1';
var INST=[], SEB=[];
var FEE=(function(){try{return JSON.parse(decodeURIComponent(atob((window.__pf||'').split('').reverse().join(''))));}catch(e){return {};}})();
var FMTS=[['2h','특강'],['half','강의 · 반나절'],['day','강의 · 하루'],['multi','강의 · 여러 회차']];
var LFMTS=[['half','반나절'],['day','하루'],['multi','여러 회차']];
var BT=[['u100','100만원 이하',100],['100','100만원',100],['200','200만원',200],['300','300만원',300],['400','400만원',400],['o500','500만원 이상',500]];
var BH=[['h20','시간당 15~20만',20,15],['h30','시간당 25~30만',30,25],['h40','시간당 35~40만',40,35],['h50','시간당 45~50만',50,45],['o50','시간당 50만원 이상',50,50]];
var HRS={half:4,day:7,multi:4};
var FORM='https://docs.google.com/forms/d/e/1FAIpQLSeylYupkCtTnovdElWbEtZ8JVWAba9tT32OCae4rajQ3IY0eA/formResponse';
var ENT={type:998959773,org:904650004,name:702446157,tel:1514429640,email:403439676,course:284828105,kind:507129429,budget:1947281754,ppl:433132322,date:1771063445,region:2135309136,want:1553558607,rec:1368747056,msg:520967458};
var KCT='pnm-contact-v1';
function budgetOf(o){if(o.kind==='talk'){var b=BT.filter(function(x){return x[0]===o.bt;})[0];return b?{talk:true,max:b[2],label:b[1]}:null;}var h=BH.filter(function(x){return x[0]===o.bh;})[0];return h?{talk:false,max:h[2],min:h[3],label:h[1],hrs:HRS[o.lfmt||'half']||4}:null;}
function budgetText(o){var b=budgetOf(o);if(!b)return '';if(b.talk)return '특강 '+b.label;return b.label+' × '+b.hrs+'시간'+(o.lfmt==='multi'?' (회차당)':'')+' ≈ '+(b.min===b.max?(b.max*b.hrs)+'만 원 이상':(b.min*b.hrs)+'만~'+(b.max*b.hrs)+'만 원');}
function feeCheck(name,o){var fee=FEE[name];if(!fee)return null;var b=budgetOf(o);if(!b)return 'none';var v=b.talk?fee[0]:(b.hrs>=7?fee[4]:fee[3]);if(!v)return null;if(b.max>=v)return 'ok';if(b.max>=v*0.8)return 'warn';return 'no';}
function budChips(o,pre){var list=o.kind==='talk'?BT:BH,key=o.kind==='talk'?'bt':'bh';return '<div class="bchips" role="radiogroup" aria-label="예산">'+list.map(function(x){var on=o[key]===x[0];return '<button type="button" role="radio" aria-checked="'+(on?'true':'false')+'" data-'+pre+'="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</div>';}
var ORGS=[['corp','대기업'],['mid','중견·중소기업'],['public','공공·정부기관'],['univ','대학'],['school','초중고·기타']];
var MIN={'2h':120,half:240,day:420,multi:240};
var METRO=['서울','경기','인천'];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function $(s,el){return (el||document).querySelector(s);}
function $$(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s));}
function lab(list,k){for(var i=0;i<list.length;i++)if(list[i][0]===k)return list[i][1];return '';}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function won(n){if(!n)return '';var m=n/10000;return (m>=1?(Math.round(m*10)/10).toLocaleString('ko-KR')+'만 원':n.toLocaleString('ko-KR')+'원');}
function digits(s){var d=String(s||'').replace(/[^0-9]/g,'');return d?parseInt(d,10):0;}
function topicLabel(id){var l='';(C.topics||[]).forEach(function(t){if(t.id===id)l=t.label;});return l;}
function catById(id){var r=null;(C.cats||[]).forEach(function(c){if(c.id===id)r=c;});return r;}
function catOfSig(sid){var r=null;(C.cats||[]).forEach(function(c){if(c.sigs.indexOf(sid)>=0)r=c;});return r;}
var brief=load(KB,{date:'',kind:'talk',lfmt:'half',bt:'',bh:'',org:'corp',ppl:'',topic:'',chips:[],cat:'',sig:''});
function F(){return brief.kind==='talk'?'2h':(brief.lfmt||'half');}
(function(){var q=new URLSearchParams(location.search).get('topic');if(q&&C.topics&&C.topics.some(function(t){return t.id===q;})){brief.chips=[q];brief.cat=catById(q)?q:'';brief.sig='';}})();
function cart(){return load(KC,[]);}
function setCart(c){save(KC,c);count();}
function count(){var n=cart().length;$$('[data-n]').forEach(function(e){e.textContent=n;});}
var tt;function toast(m){var t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');(EMB||document.body).appendChild(t);}t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on');},2600);}
function header(){return '<div class="pv">Preview only · 강사 섭외·견적 시안 (실서비스 아님)</div><header class="hd"><div class="wrap"><a class="brand" href="'+ROOT+'">Paul<b>&amp;</b>Mark</a><nav aria-label="주요 메뉴"><a href="'+ROOT+'">강사 찾기</a><a href="'+ROOT+'quote/?mode=ai">AI에게 물어보기</a><a href="https://paulnmark.com/new-programs" target="_blank" rel="noopener">교육 프로그램</a></nav><a class="cartbtn" href="'+ROOT+'quote/">의뢰함 <span class="n" data-n>0</span></a></div></header>';}
function footer(){return '<footer class="ft"><div class="wrap">주식회사 폴앤마크 · info@paulnmark.com · 031-718-0199<br>미리보기 시안입니다. 실제 예약이나 결제가 이루어지지 않습니다.</div></footer>';}

/* ===== tabs, contact, submit ===== */
function itabs(where){return '<div class="itabs" role="tablist" aria-label="문의 방법">'+(where==='quote'?'<button type="button" role="tab" data-mode="ai" aria-controls="p-ai"><b>AI 문의</b><span>바로 확인</span></button><button type="button" role="tab" data-mode="staff" aria-controls="p-staff"><b>담당자 문의</b><span>사람이 직접 답해드려요</span></button>':'<button type="button" role="tab" aria-selected="true"><b>AI 문의</b><span>바로 확인</span></button><a role="tab" aria-selected="false" href="'+ROOT+'quote/?mode=staff"><b>담당자 문의</b><span>사람이 직접 답해드려요</span></a>')+'</div><p class="tel">직접 통화: <a href="tel:0317180199">031-718-0199</a></p>';}
function leaveHTML(p){return '<div class="leave"><h2>이 조건으로 문의 남기기</h2><p class="note" style="margin-top:2px">연락처를 남기면 지금 조건과 AI 추천 결과가 담당자에게 바로 전달돼요. 맞는 강사가 없어도 담당자가 찾아 드립니다.</p><div class="g2"><div class="fld"><label for="L'+p+'-name">담당자 <i>*</i></label><input class="in" id="L'+p+'-name" data-c="name" autocomplete="name"></div><div class="fld"><label for="L'+p+'-tel">연락처 <i>*</i></label><input class="in" id="L'+p+'-tel" data-c="tel" type="tel" inputmode="tel" autocomplete="tel"></div></div><div class="g2"><div class="fld"><label for="L'+p+'-org">기관</label><input class="in" id="L'+p+'-org" data-c="org" autocomplete="organization"></div><div class="fld"><label for="L'+p+'-email">이메일</label><input class="in" id="L'+p+'-email" data-c="email" type="email" autocomplete="email"></div></div><p class="fyi">결과와 문의 내용은 폴앤마크 담당자에게도 전달됩니다.</p><label class="ck"><input type="checkbox" data-c="ok" id="L'+p+'-ok"><span>문의 안내를 위한 개인정보(담당자, 연락처, 기관, 이메일) 수집과 이용에 동의합니다. <i>*</i></span></label><button type="button" class="btn block" id="L'+p+'-send" style="margin-top:10px">이 조건으로 문의 남기기</button><p class="okmsg" id="L'+p+'-st" role="status"></p></div>';}
function bindLeave(p){var box=$('#leave');if(!box)return;var c=load(KCT,{});$$('[data-c]',box).forEach(function(i){var k=i.getAttribute('data-c');if(k==='ok')i.checked=!!c.ok;else i.value=c[k]||'';i.addEventListener(k==='ok'?'change':'input',function(){var cc=load(KCT,{});cc[k]=k==='ok'?i.checked:i.value;save(KCT,cc);scheduleAuto(p);});});$('#L'+p+'-send').addEventListener('click',function(){sendNow(p,true);});}
function contactOK(){var c=load(KCT,{});return !!(c.name&&String(c.name).trim()&&c.tel&&String(c.tel).replace(/\D/g,'').length>=9&&c.ok);}
var LASTREC={m:'',q:''};
function payload(p){var c=load(KCT,{});
  if(p==='m'){var sig=brief.sig&&C.sigs[brief.sig];return {type:'AI 문의 (강사 찾기)',org:c.org,name:c.name,tel:c.tel,email:c.email,course:((sig?sig.name+' / ':'')+(brief.topic||'')+(topics().length?' #'+topics().map(topicLabel).join(' #'):'')).trim(),kind:lab(FMTS,F()),budget:budgetText(brief),ppl:brief.ppl,date:brief.date,region:'',want:'',rec:LASTREC.m,msg:'기관 유형: '+lab(ORGS,brief.org)};}
  var s=ai.course&&C.sigs[ai.course];return {type:'AI 문의',org:c.org,name:c.name,tel:c.tel,email:c.email,course:(s?s.name:'')+(ai.free?(s?' / ':'')+ai.free:''),kind:ai.kind==='talk'?'특강':'강의 · '+lab(LFMTS,ai.lfmt),budget:budgetText(ai),ppl:ai.ppl,date:ai.date,region:ai.region,want:ai.want||'상관없음',rec:LASTREC.q,msg:''};}
function submitForm(p){var b=new URLSearchParams();Object.keys(ENT).forEach(function(k){if(p[k]!=null&&p[k]!=='')b.append('entry.'+ENT[k],String(p[k]));});return fetch(FORM,{method:'POST',mode:'no-cors',body:b}).then(function(){return true;},function(){return false;});}
var AUTO={t:null,n:0};
function scheduleAuto(p){clearTimeout(AUTO.t);if(!contactOK()||!$('#leave'))return;AUTO.t=setTimeout(function(){sendNow(p,false);},4000);}
function sendNow(p,manual){var st=$('#L'+p+'-st');clearTimeout(AUTO.t);if(!contactOK()){if(manual&&st)st.textContent='담당자 이름, 연락처, 개인정보 동의를 채워 주세요.';return;}
  var pl=payload(p);var key=JSON.stringify([pl.type,pl.course,pl.kind,pl.budget,pl.ppl,pl.date,pl.region,pl.want,pl.name,pl.tel,pl.org,pl.email]);var sent=load('pnm-sent',[]);
  if(sent.indexOf(key)>=0){if(st)st.innerHTML='<b>담당자에게 전달됐어요.</b> 같은 조건은 이미 보냈어요.';return;}
  if(!manual){if(AUTO.n>=3)return;AUTO.n++;}
  if(st)st.textContent='보내는 중...';
  submitForm(pl).then(function(ok){if(ok){sent.push(key);save('pnm-sent',sent.slice(-30));}if(st)st.innerHTML=ok?'<b>담당자에게 전달됐어요.</b> '+(manual?'':'(자동 전달) ')+'영업일 기준 1~2일 안에 연락드립니다.':'전송이 안 됐어요. <a href="tel:0317180199">031-718-0199</a>로 전화 주세요.';});}

/* ===== topic detection ===== */
function topicsOf(txt,chips){var out=[];(C.topics||[]).forEach(function(t){if((chips||[]).indexOf(t.id)>=0||(txt&&t.kw.test(txt)))out.push(t.id);});return out;}
function topics(){return topicsOf(brief.topic||'',brief.chips);}
function tagsForTopics(tps){var fm=C.fieldMap||{},o=[];tps.forEach(function(t){(fm[t]||[]).forEach(function(x){if(o.indexOf(x)<0)o.push(x);});});return o;}
function fieldHits(ins,tps){var tags=tagsForTopics(tps);return (ins.programs||[]).filter(function(f){return tags.indexOf(f)>=0;});}
function tagHits(ins,tags){return (ins.programs||[]).filter(function(f){return tags.indexOf(f)>=0;});}

/* ===== main-page status ===== */
function status(ins){
  var f=F(), cond=ins.conditions||{};
  if(ins.group==='특강'&&f!=='2h') return ['b-no','특강만 가능',3];
  if(brief.org==='public') return ['b-info','기관 기준 협의',2];
  var fc=feeCheck(ins.name,brief);
  if(fc===null) return ['b-info','담당자 확인',2];
  if(fc==='none') return ['b-info','예산 고르면 표시',2];
  if(fc==='ok') return ['b-ok','협의 가능',0];
  if(cond.flexible) return ['b-warn','취지가 맞으면 금액 협의',1];
  if(fc==='warn') return ['b-warn','예산 협의 필요',1];
  return ['b-no','어려움',3];
}

/* ===== signature tiles ===== */
function sigHTML(){
  var h='<section class="sig" aria-labelledby="sig-h"><div class="wrap"><div class="sig-top"><span class="sbadge">SIGNATURE</span><h1 id="sig-h">폴앤마크 시그니처 프로그램</h1><p>분야를 누르면 그 프로그램을 하는 강사를 바로 보여 드려요.</p></div><div class="tiles">';
  (C.cats||[]).forEach(function(c){
    var on=brief.cat===c.id&&!brief.sig;
    h+='<article class="tile'+(on?' on':'')+'" style="--c:'+c.color+'"><button type="button" class="tbtn" data-cat="'+c.id+'" aria-pressed="'+(on?'true':'false')+'"><span class="tname">'+esc(c.label)+'</span></button><p class="tline">'+esc(c.line)+'</p><div class="tmeta">'+(c.count?'<span>'+c.count+'개 과정</span>':'')+(C.pdf&&C.pdf[c.id]?'<a href="'+esc(C.pdf[c.id][1])+'" target="_blank" rel="noopener">제안서</a>':'')+'</div><div class="tsigs">'+c.sigs.map(function(s){var g=C.sigs[s];var son=brief.sig===s;return '<button type="button" data-sig="'+s+'" aria-pressed="'+(son?'true':'false')+'">'+esc(g.name)+'</button>';}).join('')+'</div>'+(c.note?'<p class="tnote">'+esc(c.note)+'</p>':'')+'</article>';
  });
  return h+'</div></div></section>';
}
function pickCat(id){var c=catById(id);if(!c)return;if(brief.cat===id&&!brief.sig){brief.cat='';brief.chips=[];}else{brief.cat=id;brief.sig='';brief.chips=[id];}afterPick();}
function pickSig(sid){var g=C.sigs[sid];if(!g)return;if(brief.sig===sid){brief.sig='';brief.cat='';brief.chips=[];}else{var c=catOfSig(sid);brief.sig=sid;brief.cat=c?c.id:'';brief.chips=[g.topic];}afterPick();}
function afterPick(){save(KB,brief);syncTiles();syncChips();draw();var r=$('#results');if(r&&(brief.cat||brief.sig))r.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}
function syncTiles(){$$('[data-cat]').forEach(function(b){var on=brief.cat===b.getAttribute('data-cat')&&!brief.sig;b.setAttribute('aria-pressed',on?'true':'false');b.closest('.tile').classList.toggle('on',on||(!!brief.sig&&brief.cat===b.getAttribute('data-cat')));});$$('[data-sig]').forEach(function(b){b.setAttribute('aria-pressed',brief.sig===b.getAttribute('data-sig')?'true':'false');});}

/* ===== main ===== */
function renderMain(app){
  var h=header()+'<main>'+sigHTML();
  h+='<div class="wrap layout"><form class="panel" id="bf" novalidate>'+itabs('ai')+'<p class="ph2">조건을 넣으면 맞는 강사가 바로 보여요</p>';
  h+='<div class="q1"><label class="qn" for="f-topic"><span>1</span>교육 프로그램 / 주제</label><input class="in big" id="f-topic" name="topic" autocomplete="off" placeholder="예: 신임 팀장 리더십"><div class="tchips" aria-label="주제 빠른 선택">'+(C.topics||[]).map(function(t){return '<button type="button" data-chip="'+t.id+'" aria-pressed="false">'+t.label+'</button>';}).join('')+'</div></div>';
  h+='<div class="q1"><span class="qn" id="l-kind"><span>2</span>종류</span><div class="kind" role="radiogroup" aria-labelledby="l-kind"><label><input type="radio" name="kind" value="talk"><span><b>특강</b><small>2시간 내외</small></span></label><label><input type="radio" name="kind" value="lecture"><span><b>강의 (워크숍)</b><small>반나절 이상</small></span></label></div><div class="lf" id="lf"><span class="sr" id="l-lf">강의 길이</span><div class="seg s3" role="radiogroup" aria-labelledby="l-lf">'+LFMTS.map(function(x){return '<label><input type="radio" name="lfmt" value="'+x[0]+'"><span>'+x[1]+'</span></label>';}).join('')+'</div></div></div>';
  h+='<div class="q1"><span class="qn" id="l-bud"><span>3</span>예산</span><div id="budwrap"></div><small class="bh" id="budget-h"></small></div>';
  h+='<details class="more" id="more"><summary>더 정확하게 <small>날짜 · 인원 · 기관 유형 (선택)</small></summary>';
  h+='<div class="fld"><label for="f-date">희망 날짜</label><input class="in" type="date" id="f-date" name="date"></div>';
  h+='<div class="fld"><label for="f-ppl">인원</label><input class="in" id="f-ppl" name="ppl" type="number" min="1" inputmode="numeric" placeholder="예: 40"></div>';
  h+='<div class="fld"><label for="f-org">기관 유형</label><select class="in" id="f-org" name="org">'+ORGS.map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>';}).join('')+'</select></div></details>';
  h+='<div class="go"><a class="btn block" href="#results" id="gobtn">강사 <span id="gocount"></span> 보기</a><a class="btn ghost block" href="'+ROOT+'quote/?mode=ai" style="margin-top:8px">AI에게 바로 물어보기</a></div><p class="note">입력하면 결과가 바로 바뀝니다. 예상 범위이며 정확한 견적은 담당자가 확인 후 보내드립니다. 부가세, 진단·교재·교통비 별도.</p></form>';
  h+='<div class="rcol"><section id="leave">'+leaveHTML('m')+'</section><section id="results" aria-live="polite"></section></div></div></main>'+footer();
  h+='<div class="mbar"><div class="mp">의뢰함 <b data-n>0</b>명</div><a class="btn ghost sm" href="#leave">문의 남기기</a><a class="btn sm" href="'+ROOT+'quote/?mode=staff">담당자 문의</a></div>';
  app.innerHTML=h;
  var f=$('#bf');
  f.date.value=brief.date||''; f.org.value=brief.org; f.ppl.value=brief.ppl||''; f.topic.value=brief.topic||'';
  if(brief.date||brief.ppl||brief.org!=='corp') $('#more').open=true;
  syncForm(); syncChips(); budgetHint(); syncTiles();
  f.addEventListener('input',onForm); f.addEventListener('change',onForm);
  $$('[data-cat]').forEach(function(b){b.addEventListener('click',function(){pickCat(b.getAttribute('data-cat'));});});
  $$('[data-sig]').forEach(function(b){b.addEventListener('click',function(){pickSig(b.getAttribute('data-sig'));});});
  $$('[data-chip]').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-chip'),i=brief.chips.indexOf(id);if(i>=0)brief.chips.splice(i,1);else brief.chips.push(id);brief.cat='';brief.sig='';save(KB,brief);syncChips();syncTiles();draw();});});
  bindLeave('m');
  draw();
}
function renderBud(){var w=$('#budwrap');if(!w)return;w.innerHTML=budChips(brief,'bud');$$('[data-bud]',w).forEach(function(b){b.addEventListener('click',function(){var k=brief.kind==='talk'?'bt':'bh';var v=b.getAttribute('data-bud');brief[k]=brief[k]===v?'':v;save(KB,brief);renderBud();budgetHint();draw();});});}
function syncForm(){var f=$('#bf');renderBud();$$('input[name=kind]',f).forEach(function(r){r.checked=r.value===brief.kind;});$$('input[name=lfmt]',f).forEach(function(r){r.checked=r.value===brief.lfmt;});$('#lf').hidden=brief.kind!=='lecture';}
function syncChips(){$$('[data-chip]').forEach(function(b){b.setAttribute('aria-pressed',brief.chips.indexOf(b.getAttribute('data-chip'))>=0?'true':'false');});}
function budgetHint(){var e=$('#budget-h');if(e)e.textContent=(budgetText(brief)?budgetText(brief)+' · ':'')+(brief.kind==='talk'?'특강 강사료 기준':'강의는 시간당 강사료 기준')+', 부가세 별도';}
function onForm(ev){
  var f=$('#bf'),t=ev.target;
  brief.date=f.date.value; brief.org=f.org.value; brief.ppl=f.ppl.value; brief.topic=f.topic.value;
  var k=$('input[name=kind]:checked',f); if(k)brief.kind=k.value;
  var l=$('input[name=lfmt]:checked',f); if(l)brief.lfmt=l.value;
  syncForm(); budgetHint(); save(KB,brief); draw();
}
function ytThumb(id){return 'https://i.ytimg.com/vi/'+id+'/mqdefault.jpg';}
var PLAY='<span class="pl" aria-hidden="true"><svg width="14" height="16" viewBox="0 0 14 16"><path d="M0 0L14 8L0 16Z" fill="#fff"/></svg></span>';
function vbox(v){return '<div class="vbox"><button type="button" data-yt="'+esc(v.id)+'" aria-label="영상 재생: '+esc(v.title)+'"><img src="'+ytThumb(v.id)+'" alt="" loading="lazy">'+PLAY+'</button><div class="vt">'+esc(v.title)+'</div></div>';}
function careerHTML(ins){
  var mv=(ins.videos||[]).slice(1), mvh=mv.length?'<h4>영상 더 보기</h4><div class="vids in">'+mv.map(vbox).join('')+'</div>':'', sm='자세히 보기'+(mv.length?' (영상 '+mv.length+'개 더)':'');
  if(!ins.careers||!ins.careers.length) return '<div class="car"><p class="preview" style="color:var(--mute)">경력 정보는 담당자가 보내드립니다.</p>'+(mv.length?'<details><summary>'+sm+'</summary>'+mvh+'</details>':'')+'</div>';
  var main=null;ins.careers.forEach(function(s){if(!main&&s.title==='강의 이력')main=s;}); if(!main)main=ins.careers[0];
  var pv=main.items.slice(0,3);
  return '<div class="car"><h4>'+esc(main.title)+'</h4><ul class="preview">'+pv.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul><details><summary>'+sm+'</summary>'+mvh+'<h4 class="cth">경력 전체</h4>'+ins.careers.map(function(s){return '<h4>'+esc(s.title)+'</h4><ul>'+s.items.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';}).join('')+'</details></div>';
}
function cardHTML(ins,hits){
  var st=status(ins), inCart=cart().filter(function(c){return c.name===ins.name;})[0], np=(ins.conditions||{}).note_public;
  var h='<article class="ic" data-name="'+esc(ins.name)+'"><div class="top"><div class="ph'+(ins.photo?'':' empty')+'">'+(ins.photo?'<img src="'+esc(ins.photo)+'" alt="'+esc(ins.name)+' 강사" loading="lazy">':esc(ins.name.charAt(0)))+'</div><div class="who"><b>'+esc(ins.name)+'</b>'+(ins.role?'<span class="r">'+esc(ins.role)+'</span>':'')+(ins.tagline?'<span class="t">'+esc(ins.tagline)+'</span>':'')+'<span class="badge '+st[0]+'">'+st[1]+'</span>'+(np?'<span class="np">"'+esc(np)+'"</span>':'')+'</div></div>';
  if(ins.programs&&ins.programs.length) h+='<div class="ftags">'+ins.programs.map(function(p){return '<span class="'+(hits.indexOf(p)>=0?'hit':'')+'">'+esc(p)+'</span>';}).join('')+'</div>';
  if(ins.videos&&ins.videos.length) h+='<div class="vids one">'+vbox(ins.videos[0])+'</div>';
  h+=careerHTML(ins);
  h+='<div class="acts"><button type="button" class="btn sm" data-add aria-pressed="'+(inCart?'true':'false')+'">'+(inCart?'의뢰함에 담김':'의뢰함에 담기')+'</button><button type="button" class="btn ghost sm" data-vid aria-pressed="'+(inCart&&inCart.video?'true':'false')+'">'+(inCart&&inCart.video?'영상 요청됨':'이 강사 영상 받아보기')+'</button>'+(ins.source?'<span class="src">경력 출처: paulnmark.com 강사 페이지</span>':'')+'</div></article>';
  return h;
}
function curriculum(tps){
  var AL={'4mat':'teach'}; var tp=null; tps.forEach(function(t){var k=AL[t]||t; if(!tp&&C.modules&&C.modules[k])tp=k;}); var m=tp&&C.modules[tp];
  if(!m) return '<div class="cur"><span class="lab">AI 초안, 담당자가 확정</span><h3>커리큘럼 초안</h3><p class="tot">'+(tps.length?'이 주제는 기본 제안서 모듈이 없어 담당자가 직접 설계해 드려요.':'주제를 고르면 기본 제안서의 모듈로 초안을 만들어 드려요.')+'</p></div>';
  var tot=MIN[F()]||120, w={why:.15,what:.25,how:.45,'if':.15}, mins={};
  ['why','what','if'].forEach(function(k){mins[k]=Math.max(5,Math.round(tot*w[k]/5)*5);}); mins.how=tot-mins.why-mins.what-mins['if'];
  var names={why:['왜','WHY'],what:['무엇','WHAT'],how:['어떻게','HOW'],'if':['만약','IF']};
  var unit=F()==='multi'?'회차당 4시간 기준':'총 '+(tot/60)+'시간';
  var h='<div class="cur"><span class="lab">AI 초안, 담당자가 확정</span><h3>'+esc(m.title)+' · '+esc(lab(FMTS,F()))+'</h3><p class="tot">'+unit+' · 4MAT 흐름 (왜 → 무엇 → 어떻게 → 만약)</p>';
  ['why','what','how','if'].forEach(function(k){h+='<div class="blk"><div><div class="st">'+names[k][1]+'</div><div class="mn">'+mins[k]+'분</div></div><div><b>'+names[k][0]+'</b><ul>'+m[k].map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div></div>';});
  h+='<p class="src">모듈 이름: 폴앤마크 기본 제안서. 시간 배분과 쉬는 시간은 담당자가 조정합니다.</p><label class="ck"><input type="checkbox" id="draftck"'+(load(KD,false)?' checked':'')+'> 이 초안도 의뢰에 함께 보내기</label></div>';
  return h;
}
function related(tps){
  var out=[], seenV={}, pids=[];
  tps.forEach(function(t){(t==='4mat'?['teach','plan']:[t]).forEach(function(k){if(pids.indexOf(k)<0)pids.push(k);});});
  pids.forEach(function(t){var p=C.pdf&&C.pdf[t];if(p)out.push('<a class="rc" href="'+esc(p[1])+'" target="_blank" rel="noopener"><span class="k">제안서</span><div><b>'+esc(p[0])+'</b><span>PDF 다운로드</span></div></a>');});
  (C.insights||[]).forEach(function(i){if(i.topics.some(function(t){return tps.indexOf(t)>=0;})||(i.orgs||[]).indexOf(brief.org)>=0)out.push('<a class="rc" href="'+esc(i.h)+'" target="_blank" rel="noopener"><span class="k">인사이트</span><div><b>'+esc(i.t)+'</b><span>'+esc(i.d)+'</span></div></a>');});
  (C.books||[]).forEach(function(b){if(b.topics.some(function(t){return tps.indexOf(t)>=0;})||(b.orgs||[]).indexOf(brief.org)>=0)out.push('<a class="rc" href="'+esc(b.h)+'" target="_blank" rel="noopener"><img src="'+esc(b.img)+'" alt="" loading="lazy"><div><b>'+esc(b.t)+'</b><span>'+esc(b.d)+'</span></div></a>');});
  var vc=0; INST.forEach(function(ins){if(vc>=4)return; if(!fieldHits(ins,tps).length)return; (ins.videos||[]).slice(0,1).forEach(function(v){if(seenV[v.id]||vc>=4)return;seenV[v.id]=1;vc++;out.push('<a class="rc" href="https://www.youtube.com/watch?v='+esc(v.id)+'" target="_blank" rel="noopener"><img class="yt" src="'+ytThumb(v.id)+'" alt="" loading="lazy"><div><b>'+esc(v.title)+'</b><span>영상 · '+esc(ins.name)+'</span></div></a>');});});
  if(!out.length) return '<div class="empty">주제를 고르면 관련 제안서, 인사이트, 책, 영상을 함께 보여 드려요.</div>';
  return '<div class="rel">'+out.join('')+'</div>';
}
function draw(){
  var el=$('#results'); if(!el) return;
  var tps=topics(), sig=brief.sig&&C.sigs[brief.sig], cat=!sig&&brief.cat&&catById(brief.cat);
  var ftags=sig?sig.tags:cat?tagsForTopics([cat.id]):null;
  var sum=[lab(FMTS,F()),lab(ORGS,brief.org)]; if(budgetText(brief))sum.push(budgetText(brief)); if(brief.ppl)sum.push(brief.ppl+'명'); if(brief.date)sum.push(brief.date);
  tps.forEach(function(t){sum.push('#'+topicLabel(t));});
  var pool=INST.slice(); if(brief.kind==='lecture') pool=pool.filter(function(i){return i.group==='프로그램';});
  var talkOnly=brief.kind==='lecture'?INST.filter(function(i){return i.group==='특강';}):[];
  function hitsOf(i){return ftags?tagHits(i,ftags):fieldHits(i,tps);}
  function sorter(a,b){var ha=hitsOf(a).length,hb=hitsOf(b).length;if(ha!==hb)return hb-ha;var s=status(a)[2]-status(b)[2];if(s)return s;if(a.group!==b.group)return a.group==='프로그램'?-1:1;return a._i-b._i;}
  INST.forEach(function(x,i){x._i=i;});
  pool.sort(sorter);
  var shown=pool, rest=[];
  if(ftags){shown=pool.filter(function(i){return hitsOf(i).length;});rest=pool.filter(function(i){return !hitsOf(i).length;});}
  var h='';
  if(sig||cat){
    var cc=sig?catOfSig(brief.sig):cat;
    h+='<div class="fbar" style="--c:'+(cc?cc.color:'#B82020')+'"><span class="sbadge">SIGNATURE</span><b>'+esc(sig?sig.name:cat.label)+'</b><p>'+esc(sig?sig.line:cat.line)+'</p><button type="button" class="btn ghost sm" id="clearf">전체 강사 보기</button></div>';
  }
  h+='<div class="sec-h" style="margin-top:'+(sig||cat?'18px':'0')+'"><h2>'+(ftags?'이 프로그램을 하는 강사':'추천 강사')+'</h2><p>'+(ftags?shown.length+'명':'강사 '+(pool.length+talkOnly.length)+'명')+'</p></div><div class="sum">'+sum.map(function(s){return '<span>'+esc(s)+'</span>';}).join('')+'</div>';
  h+='<div class="notice">날짜는 담당자가 강사 일정 확인 후 회신드립니다. 지금 보이는 상태는 예산과 일정 기준의 섭외 가능성입니다.</div>';
  if(brief.org==='public'&&F()!=='multi') h+='<div class="notice">공공·정부기관은 기관 강사수당 기준으로 협의합니다. 2시간 특강은 보통 70만~200만 원 범위입니다.</div>';
  if(F()==='multi') h+='<div class="notice">여러 회차는 회차 구성에 따라 담당자가 따로 견적을 드립니다.</div>';
  if(ftags&&!shown.length) h+='<div class="rec"><b>담당자가 강사를 추천해 드립니다</b><p>이 프로그램은 강사 페이지에 분야 태그로 표시된 강사가 아직 없어요. 담당자가 맞는 강사를 골라 연락드립니다.</p><a class="btn sm" href="'+ROOT+'quote/?mode=staff">담당자에게 의뢰하기</a></div>';
  else h+='<div class="legend"><span class="badge b-ok">협의 가능</span><span class="badge b-warn">예산 협의 필요</span><span class="badge b-no">어려움</span></div><div class="cards">'+shown.map(function(i){return cardHTML(i,hitsOf(i));}).join('')+'</div>';
  if(rest.length) h+='<details class="tgrp"'+(shown.length?'':' open')+'><summary>'+(shown.length?'다른 강사 '+rest.length+'명도 보기':'전체 강사 '+rest.length+'명')+'</summary><div class="cards">'+rest.map(function(i){return cardHTML(i,[]);}).join('')+'</div></details>';
  if(talkOnly.length) h+='<details class="tgrp"><summary>특강 강사 '+talkOnly.length+'명도 보기 <small>특강만 진행</small></summary><div class="cards">'+talkOnly.map(function(i){return cardHTML(i,hitsOf(i));}).join('')+'</div></details>';
  h+='<div class="sec-h"><h2>커리큘럼 초안</h2><p>주제와 일정 기준</p></div>'+curriculum(tps);
  h+='<div class="sec-h"><h2>함께 보면 좋은 자료</h2><p>폴앤마크 사이트 콘텐츠</p></div>'+related(tps);
  el.innerHTML=h; bindCards(); count();
  var gc=$('#gocount'); if(gc) gc.textContent=(ftags?shown.length:pool.length)+'명';
  LASTREC.m=(ftags&&!shown.length?'분야 태그 강사 없음, 담당자 추천 필요\n':'')+(shown.length?shown:pool).slice(0,10).map(function(i){return i.name+': '+status(i)[1];}).join('\n'); scheduleAuto('m');
  var cf=$('#clearf'); if(cf) cf.addEventListener('click',function(){brief.cat='';brief.sig='';save(KB,brief);syncTiles();draw();});
  var dc=$('#draftck'); if(dc) dc.addEventListener('change',function(){save(KD,dc.checked);});
}
function bindCards(root){
  $$('[data-yt]',root).forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-yt');var d=document.createElement('div');d.className='fr';d.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0" title="'+esc(b.getAttribute('aria-label'))+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';b.replaceWith(d);});});
  $$('.ic',root).forEach(function(card){
    var name=card.getAttribute('data-name');
    var a=$('[data-add]',card), v=$('[data-vid]',card);
    if(a) a.addEventListener('click',function(){var c=cart(),i=-1;c.forEach(function(x,j){if(x.name===name)i=j;});if(i>=0){c.splice(i,1);toast(name+' 강사를 의뢰함에서 뺐어요');}else{c.push({name:name,video:false});toast(name+' 강사를 의뢰함에 담았어요');}setCart(c);refresh(card,name);});
    if(v) v.addEventListener('click',function(){var c=cart(),it=null;c.forEach(function(x){if(x.name===name)it=x;});if(!it){it={name:name,video:true};c.push(it);}else it.video=!it.video;setCart(c);toast(it.video?name+' 강사 영상을 의뢰 메일에 함께 보내 드려요':'영상 요청을 취소했어요');refresh(card,name);});
  });
}
function refresh(card,name){var it=cart().filter(function(x){return x.name===name;})[0];var a=$('[data-add]',card),v=$('[data-vid]',card);if(a){a.setAttribute('aria-pressed',it?'true':'false');a.textContent=it?'의뢰함에 담김':'의뢰함에 담기';}if(v){v.setAttribute('aria-pressed',it&&it.video?'true':'false');v.textContent=it&&it.video?'영상 요청됨':'이 강사 영상 받아보기';}}

/* ===== AI 의뢰 ===== */
var ai=load(KA,null)||{want:'',course:'',free:'',ppl:'',date:'',bt:'',bh:'',region:'',kind:'talk',lfmt:'half'};
(function(){ if(!load(KA,null)){ ai.bt=brief.bt||'';ai.bh=brief.bh||''; ai.ppl=brief.ppl||''; ai.date=brief.date||''; ai.kind=brief.kind||'talk'; ai.lfmt=brief.lfmt||'half'; ai.course=brief.sig||''; ai.free=brief.topic||''; } })();
function aiF(){return ai.kind==='talk'?'2h':(ai.lfmt||'half');}
var LV={'가능':['b-ok',0],'협의 가능':['b-warn',1],'담당자 확인':['b-info',2],'섭외 확인 필요':['b-info',3],'불가':['b-no',4]};
function aiTags(){var sig=ai.course&&C.sigs[ai.course];var tps=topicsOf((ai.free||'')+' '+(sig?sig.name:''),sig?[sig.topic]:[]);var tags=tagsForTopics(tps);if(sig)sig.tags.forEach(function(t){if(tags.indexOf(t)<0)tags.push(t);});return {tags:tags,tps:tps};}
function aiStatus(ins){
  var f=aiF(), cond=ins.conditions||{}, rs=[], lv;
  var fmtName=f==='2h'?'특강':lab(LFMTS,f);
  if(cond.formats&&cond.formats.indexOf(fmtName)<0) return {lv:'불가',rs:['특강만 진행하는 강사예요']};
  var fc=feeCheck(ins.name,ai), tk=ai.kind==='talk';
  if(cond.flexible){lv='협의 가능';rs.push('취지가 맞으면 금액 협의');}
  else if(fc===null){lv='담당자 확인';rs.push('섭외 조건 확인 중');}
  else if(fc==='none'){lv='협의 가능';rs.push('예산을 고르면 가능 여부를 바로 볼 수 있어요');}
  else if(fc==='ok'){lv='가능';rs.push(tk?'예산이 이 강사의 특강 조건에 맞아요':'시간당 예산이 이 강사의 조건에 맞아요');}
  else if(fc==='warn'){lv='협의 가능';rs.push(tk?'예산이 이 강사의 기본 조건보다 조금 낮아요. 협의해 볼 수 있어요':'시간당 예산이 이 강사의 조건보다 조금 낮아요. 협의해 볼 수 있어요');}
  else{lv='불가';rs.push(tk?'예산이 이 강사의 최소 조건보다 낮아요':'시간당 예산이 이 강사의 최소 조건보다 낮아요');}
  if(f==='multi') rs.push('여러 회차는 회차별로 견적을 드려요');
  if(ai.region&&ai.region!=='온라인'){
    if(cond.regions==='전국'){ if(cond.note_public) rs.push('"'+cond.note_public+'"'); }
    else if(METRO.indexOf(ai.region)<0){rs.push('이 지역('+ai.region+')은 출장 협의가 필요해요');if(lv==='가능')lv='협의 가능';}
  } else if(cond.note_public) rs.push('"'+cond.note_public+'"');
  rs.push(ai.date?'날짜('+ai.date+')는 강사 일정 확인 필요':'날짜는 강사 일정 확인 필요');
  return {lv:lv,rs:rs};
}
function aiRank(){
  var T=aiTags(), f=aiF(), out=[], wantObj=null;
  INST.forEach(function(ins,i){var hit=tagHits(ins,T.tags);var s=aiStatus(ins);var rs=s.rs.slice();if(hit.length)rs.unshift("'"+hit.join(', ')+"' 분야 강사예요 (강사 페이지 분야 태그)");out.push({type:'pm',ins:ins,name:ins.name,rel:hit.length,lv:s.lv,rs:rs,i:i});});
  out.sort(function(a,b){if(!!b.rel!==!!a.rel)return b.rel?1:-1;var d=LV[a.lv][1]-LV[b.lv][1];if(d)return d;if(b.rel!==a.rel)return b.rel-a.rel;return a.i-b.i;});
  var seb=[];
  SEB.forEach(function(s,i){var txt=s.talk;var rel=topicsOf(txt,[]).filter(function(t){return T.tps.indexOf(t)>=0;}).length;var sig=ai.course&&C.sigs[ai.course];if(sig&&txt.indexOf(sig.name.replace(/\s/g,'').slice(0,2))>=0)rel++;seb.push({type:'seb',s:s,name:s.name,rel:rel,lv:f==='2h'?'섭외 확인 필요':'불가',rs:f==='2h'?['세바시 연사 섭외는 폴앤마크가 세바시와 확인 후 회신','세바시 강연: '+s.talk]:['세바시 연사는 특강만 추천해요'],i:i});});
  seb.sort(function(a,b){return (b.rel-a.rel)||(a.i-b.i);});
  if(ai.want){out.concat(seb).forEach(function(x){if(x.name===ai.want)wantObj=x;});}
  var top=[];
  if(wantObj){var w=Object.assign({},wantObj);w.rs=['희망하신 강사예요'].concat(w.rs);top.push(w);}
  function add(x){if(top.length>=3)return;if(top.some(function(t){return t.name===x.name;}))return;top.push(x);}
  out.forEach(function(x){if(x.rel&&x.lv!=='불가')add(x);});
  if(f==='2h') seb.forEach(function(x){if(x.rel)add(x);});
  out.forEach(function(x){if(!x.rel&&x.lv==='가능'){var y=Object.assign({},x);y.rs=['이 과정 분야 태그는 없지만 조건이 맞는 폴앤마크 강사예요'].concat(x.rs);add(y);}});
  var others=out.filter(function(x){return !top.some(function(t){return t.name===x.name;});});
  var sebMore=f==='2h'?seb.filter(function(x){return !top.some(function(t){return t.name===x.name;});}):[];
  return {top:top,others:others,seb:sebMore,tags:T.tags};
}
function personRow(x,rank){
  var b=LV[x.lv]||['b-info',2];
  var ph=x.type==='pm'?(x.ins.photo?'<img src="'+esc(x.ins.photo)+'" alt="" loading="lazy">':'<span class="ph0"></span>'):'<img src="'+ytThumb(x.s.video)+'" alt="" loading="lazy" class="sebimg">';
  var role=x.type==='pm'?(x.ins.role||''):(x.s.role||'');
  var h='<article class="rk'+(rank?' r'+rank:'')+'">'+(rank?'<span class="rkn">'+rank+'순위</span>':'')+'<div class="rkt">'+ph+'<div><b>'+esc(x.name)+'</b><span class="pool">'+(x.type==='pm'?'폴앤마크 강사':'세바시 특강 연사')+(role?' · '+esc(role):'')+'</span><span class="badge '+b[0]+'">'+esc(x.lv)+'</span></div></div><ul class="why">'+x.rs.map(function(r){return '<li>'+esc(r)+'</li>';}).join('')+'</ul>';
  if(x.type==='pm') h+='<div class="rka"><button type="button" class="btn sm" data-addn="'+esc(x.name)+'">의뢰함에 담기</button></div>';
  else h+='<div class="rka"><a class="btn ghost sm" href="https://www.youtube.com/watch?v='+esc(x.s.video)+'" target="_blank" rel="noopener">세바시 강연 보기</a><button type="button" class="btn sm" data-addn="'+esc(x.name)+'" data-seb="1">의뢰함에 담기</button></div>';
  return h+'</article>';
}
function aiFormHTML(){
  var sigOpts=Object.keys(C.sigs||{}).map(function(k){return '<option value="'+k+'">'+esc(C.sigs[k].name)+'</option>';}).join('');
  return '<form class="panel aif" id="af" novalidate><h2>AI 문의</h2><p class="note" style="margin-top:2px">입력하면 바로 1·2·3순위 강사와 이유를 보여 드려요. 강사료 금액은 보여 드리지 않습니다.</p>'+
  '<div class="fld"><label for="a-course">원하는 교육과정</label><select class="in" id="a-course" name="course"><option value="">직접 입력</option>'+sigOpts+'</select><input class="in" id="a-free" name="free" style="margin-top:8px" autocomplete="off" placeholder="직접 입력하거나 고민을 적어 주세요"></div>'+
  '<div class="fld"><span class="lb" id="a-lk">종류</span><div class="kind" role="radiogroup" aria-labelledby="a-lk"><label><input type="radio" name="akind" value="talk"><span><b>특강</b><small>2시간 내외</small></span></label><label><input type="radio" name="akind" value="lecture"><span><b>강의 (워크숍)</b><small>반나절 이상</small></span></label></div><div class="lf" id="a-lf"><div class="seg s3" role="radiogroup" aria-label="강의 길이">'+LFMTS.map(function(x){return '<label><input type="radio" name="alfmt" value="'+x[0]+'"><span>'+x[1]+'</span></label>';}).join('')+'</div></div></div>'+
  '<div class="fld"><span class="lb">비용 (예산)</span><div id="a-bud"></div><small id="a-bh"></small></div>'+
  '<details class="more" id="a-more"><summary>더 정확하게 <small>희망 강사 · 인원 · 일시 · 지역 (선택)</small></summary>'+
  '<div class="fld"><label for="a-want">희망 강사</label><div class="combo"><input class="in" id="a-want" role="combobox" aria-expanded="false" aria-controls="a-list" aria-autocomplete="list" autocomplete="off" placeholder="상관없음 (이름으로 검색)"><button type="button" class="clr" id="a-clr" aria-label="희망 강사 지우기">상관없음</button><ul id="a-list" role="listbox" hidden></ul></div></div>'+
  '<div class="g2"><div class="fld"><label for="a-ppl">인원</label><input class="in" id="a-ppl" name="ppl" type="number" min="1" inputmode="numeric" placeholder="예: 40"></div><div class="fld"><label for="a-date">일시</label><input class="in" id="a-date" name="date" type="date"></div></div>'+
  '<div class="fld"><label for="a-region">강의장 위치 (시·도)</label><select class="in" id="a-region" name="region"><option value="">선택</option>'+(C.regions||[]).map(function(r){return '<option>'+r+'</option>';}).join('')+'</select></div></details></form>';
}
function drawAI(){
  var el=$('#airesult'); if(!el) return;
  var R=aiRank(), sig=ai.course&&C.sigs[ai.course];
  var q=[(sig?sig.name:(ai.free||'과정 미정')), ai.kind==='talk'?'특강':'강의 · '+lab(LFMTS,ai.lfmt)];
  if(ai.ppl)q.push(ai.ppl+'명'); if(ai.date)q.push(ai.date); if(budgetText(ai))q.push(budgetText(ai)); if(ai.region)q.push(ai.region); q.push('희망 강사: '+(ai.want||'상관없음'));
  var h='<div class="aires-h"><span class="lab">AI 추천 초안, 담당자가 확정</span><h2>추천 강사</h2><div class="sum">'+q.map(function(s){return '<span>'+esc(s)+'</span>';}).join('')+'</div></div>';
  if(!R.top.length) h+='<div class="rec"><b>담당자가 강사를 추천해 드립니다</b><p>지금 조건에 맞는 강사를 바로 고르기 어려워요. 담당자에게 의뢰하시면 맞는 강사를 찾아 연락드립니다.</p></div>';
  h+=R.top.map(function(x,i){return personRow(x,i+1);}).join('');
  if(R.top.length&&R.top.length<3) h+='<p class="note">조건에 맞는 강사가 적어요. 담당자에게 의뢰하시면 조건을 조정해 더 찾아 드려요.</p>';
  if(ai.kind==='talk'&&R.top.some(function(x){return x.type==='seb';})) h+='<p class="note">특강은 폴앤마크 강사를 먼저 추천하고, 그다음 세바시 연사를 보여 드려요. 세바시 연사 섭외는 폴앤마크가 세바시와 확인 후 회신합니다.</p>';
  h+='<button type="button" class="btn block" id="toStaff" style="margin-top:12px">이 추천으로 담당자 문의하기</button>';
  h+='<details class="tgrp"><summary>다른 폴앤마크 강사 '+R.others.length+'명 상태 보기</summary><div class="rkl">'+R.others.map(function(x){return personRow(x,0);}).join('')+'</div></details>';
  if(R.seb.length) h+='<details class="tgrp"><summary>세바시 특강 연사 '+R.seb.length+'명 보기 <small>섭외 확인 필요</small></summary><p class="note">세바시 연사 섭외는 폴앤마크가 세바시와 확인 후 회신합니다. 출처: 세바시 유튜브 채널 강연 제목.</p><div class="rkl">'+R.seb.map(function(x){return personRow(x,0);}).join('')+'</div></details>';
  el.innerHTML=h;
  LASTREC.q=R.top.length?R.top.map(function(x,i){return (i+1)+'순위 '+x.name+' ('+x.lv+'): '+x.rs.join(' / ');}).join('\n'):'맞는 강사 없음, 담당자 추천 필요'; scheduleAuto('q');
  $$('[data-addn]',el).forEach(function(b){b.addEventListener('click',function(){var n=b.getAttribute('data-addn'),c=cart();if(!c.some(function(x){return x.name===n;})){c.push({name:n,video:false,seb:!!b.getAttribute('data-seb')});setCart(c);}b.textContent='의뢰함에 담김';b.setAttribute('aria-pressed','true');toast(n+' 님을 의뢰함에 담았어요');});});
  $('#toStaff').addEventListener('click',function(){var c=cart();R.top.forEach(function(x){if(!c.some(function(y){return y.name===x.name;}))c.push({name:x.name,video:false,seb:x.type==='seb'});});setCart(c);save('pnm-ai-last',{q:q.join(' · '),top:R.top.map(function(x,i){return (i+1)+'순위 '+x.name+' ('+x.lv+'): '+x.rs.join(' / ');})});setMode('staff');drawQ();var m=$('#q-msg');if(m&&!m.value)m.value='AI 추천 결과로 문의합니다.\n'+q.join(' · ');if(EMB)EMB.scrollIntoView({block:'start'});else window.scrollTo(0,0);});
}
function bindAI(){
  var f=$('#af');
  f.course.value=ai.course||''; f.free.value=ai.free||''; f.ppl.value=ai.ppl||''; f.date.value=ai.date||''; f.region.value=ai.region||'';
  $('#a-want').value=ai.want||'';
  function sync(){$$('input[name=akind]',f).forEach(function(r){r.checked=r.value===ai.kind;});$$('input[name=alfmt]',f).forEach(function(r){r.checked=r.value===ai.lfmt;});$('#a-lf').hidden=ai.kind!=='lecture';var bw=$('#a-bud');bw.innerHTML=budChips(ai,'abud');$$('[data-abud]',bw).forEach(function(b){b.addEventListener('click',function(){var k=ai.kind==='talk'?'bt':'bh',v=b.getAttribute('data-abud');ai[k]=ai[k]===v?'':v;save(KA,ai);sync();drawAI();});});$('#a-bh').textContent=(budgetText(ai)?budgetText(ai)+' · ':'')+(ai.kind==='talk'?'특강 강사료 기준':'강의는 시간당 강사료 기준')+', 부가세 별도';$('#a-clr').hidden=!ai.want;}
  sync();
  function upd(ev){var t=ev.target;if(t.id==='a-want')return;
    ai.course=f.course.value;ai.free=f.free.value;ai.ppl=f.ppl.value;ai.date=f.date.value;ai.region=f.region.value;
    var k=$('input[name=akind]:checked',f);if(k)ai.kind=k.value;var l=$('input[name=alfmt]:checked',f);if(l)ai.lfmt=l.value;
    save(KA,ai);sync();drawAI();}
  f.addEventListener('input',upd);f.addEventListener('change',upd);
  // combobox
  var inp=$('#a-want'), list=$('#a-list'), act=-1;
  function opts(){var v=inp.value.trim();var all=INST.map(function(i){return {n:i.name,p:'폴앤마크 강사',r:i.role||''};}).concat(SEB.map(function(s){return {n:s.name,p:'세바시 연사',r:s.role||''};}));return all.filter(function(o){return !v||o.n.indexOf(v)>=0||o.r.indexOf(v)>=0;}).slice(0,12);}
  function show(){var o=opts();act=-1;list.innerHTML='<li role="option" data-v="" aria-selected="false"><b>상관없음</b></li>'+o.map(function(x){return '<li role="option" data-v="'+esc(x.n)+'" aria-selected="false"><b>'+esc(x.n)+'</b><span>'+esc(x.p)+(x.r?' · '+esc(x.r):'')+'</span></li>';}).join('');list.hidden=false;inp.setAttribute('aria-expanded','true');$$('li',list).forEach(function(li){li.addEventListener('mousedown',function(e){e.preventDefault();choose(li.getAttribute('data-v'));});});}
  function hide(){list.hidden=true;inp.setAttribute('aria-expanded','false');}
  function choose(v){ai.want=v;inp.value=v;save(KA,ai);hide();sync();drawAI();}
  inp.addEventListener('focus',show);inp.addEventListener('input',show);inp.addEventListener('blur',function(){setTimeout(hide,120);var v=inp.value.trim();var ok=INST.some(function(i){return i.name===v;})||SEB.some(function(s){return s.name===v;});if(!ok&&v!==ai.want){inp.value=ai.want||'';}});
  inp.addEventListener('keydown',function(e){var li=$$('li',list);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(list.hidden)show();li=$$('li',list);act=(act+(e.key==='ArrowDown'?1:-1)+li.length)%li.length;li.forEach(function(x,i){x.setAttribute('aria-selected',i===act?'true':'false');});}else if(e.key==='Enter'){e.preventDefault();if(act>=0&&li[act])choose(li[act].getAttribute('data-v'));}else if(e.key==='Escape'){hide();}});
  $('#a-clr').addEventListener('click',function(){choose('');});
  drawAI();
}

/* ===== quote / inquiry ===== */
function goHostForm(){var t=null,s=document.querySelector('._input_form_submit');if(s)t=s.closest('form');
  if(!t)t=document.querySelector('#contact-form')||document.querySelector('.inquiry');
  if(!t){var fs=Array.prototype.slice.call(document.querySelectorAll('form'));t=fs.filter(function(f){return !EMB||!EMB.contains(f);})[0]||null;}
  var y=t?t.getBoundingClientRect().top+window.pageYOffset-110:document.documentElement.scrollHeight;
  window.scrollTo(0,Math.max(0,y));
  if(t){var f=t.querySelector('input,textarea');if(f)setTimeout(function(){try{f.focus({preventScroll:true});}catch(e){}},600);}}
var mode='ai';
function setMode(m){mode=m;$$('[data-mode]').forEach(function(b){b.setAttribute('aria-selected',b.getAttribute('data-mode')===m?'true':'false');});$('#p-ai').hidden=m!=='ai';$('#p-staff').hidden=m!=='staff';if(!EMB){try{history.replaceState(null,'','?mode='+m);}catch(e){}}}
function renderQuote(app){
  var m0=EMB?(EMB.getAttribute('data-mode')||'ai'):new URLSearchParams(location.search).get('mode'); mode=m0==='staff'?'staff':(m0==='ai'?'ai':(cart().length?'staff':'ai'));
  var h=(EMB?'<div class="emb">':header()+'<main class="wrap"><div class="qhead"><div class="eyebrow">문의</div><h1>어떻게 문의할까요?</h1></div>')+itabs('quote')+'';
  h+='<section id="p-ai" role="tabpanel" class="aiw"><div class="lcol">'+aiFormHTML()+'<section id="leave">'+leaveHTML('q')+'</section></div><div class="rcol"><div id="airesult" aria-live="polite"></div></div></section>';
  if(EMB){h+='<section id="p-staff" role="tabpanel" hidden><div class="panel staffx"><h2>담당자 문의</h2><p>사람이 직접 답해드려요. 아래 문의 양식을 작성해 주세요.</p><p class="tel">직접 통화: <a href="tel:0317180199">031-718-0199</a></p><button type="button" class="btn" id="toForm">문의 양식으로 가기</button></div></section></div>';}
  else {
  h+='<section id="p-staff" role="tabpanel" hidden><div class="qwrap"><div><h2 class="h2s">의뢰함</h2><div id="ctx"></div><div id="ql"></div><p style="margin-top:10px"><a class="btn ghost sm" href="'+ROOT+'#results">강사 더 보기</a></p><p class="note">부가세 별도, 진단·교재·교통비 별도. 예상 범위이며 정확한 견적은 담당자가 확인 후 보내드립니다.</p></div>';
  h+='<form class="panel f" id="qf" novalidate><h2>담당자 문의</h2><p class="note" style="margin-top:0">사람이 직접 읽고 답해드려요.</p>'+
  '<div class="fld"><label for="q-org">기관 <i>*</i></label><input class="in" id="q-org" name="org" autocomplete="organization" required></div>'+
  '<div class="fld"><label for="q-name">담당자 <i>*</i></label><input class="in" id="q-name" name="name" autocomplete="name" required></div>'+
  '<div class="fld"><label for="q-tel">연락처 <i>*</i></label><input class="in" id="q-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" required></div>'+
  '<div class="fld"><label for="q-email">이메일 <i>*</i></label><input class="in" id="q-email" name="email" type="email" autocomplete="email" required></div>'+
  '<div class="fld"><label for="q-msg">내용</label><textarea class="in" id="q-msg" name="msg" placeholder="교육 목적, 대상, 원하는 강사 등을 자유롭게 적어 주세요"></textarea></div>'+
  '<label class="ck"><input type="checkbox" id="q-ok" required><span>의뢰 안내를 위한 개인정보(기관, 담당자, 연락처, 이메일) 수집과 이용에 동의합니다. <i style="color:var(--red);font-style:normal">*</i></span></label>'+
  '<div class="err" id="qerr" role="alert"></div><button class="btn block" type="submit" style="margin-top:6px">담당자에게 보내기</button><p class="okmsg" id="qok" role="status"></p></form></div></section></main>'+footer();}
  app.innerHTML=h;
  $$('[data-mode]').forEach(function(b){b.addEventListener('click',function(){setMode(b.getAttribute('data-mode'));});});
  setMode(mode); bindAI(); bindLeave('q'); drawQ();
  var tf=$('#toForm'); if(tf) tf.addEventListener('click',goHostForm);
  if($('#qf')) $('#qf').addEventListener('submit',function(e){
    e.preventDefault();var f=e.target,err=$('#qerr'),c=cart();
    var v={org:f.org.value.trim(),name:f.name.value.trim(),email:f.email.value.trim(),tel:f.tel.value.trim(),msg:f.msg.value.trim()};
    if(!v.org||!v.name||!v.email||!v.tel){err.textContent='필수 항목을 모두 입력해 주세요.';return;}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)){err.textContent='이메일 주소를 확인해 주세요.';return;}
    if(!$('#q-ok').checked){err.textContent='개인정보 수집과 이용에 동의해 주세요.';return;}
    err.textContent='';
    var last=load('pnm-ai-last',null), sig=brief.sig&&C.sigs[brief.sig];
    var p={type:'담당자 문의',org:v.org,name:v.name,tel:v.tel,email:v.email,course:((sig?sig.name+' / ':'')+(brief.topic||'')+(topics().length?' #'+topics().map(topicLabel).join(' #'):'')).trim(),kind:lab(FMTS,F()),budget:budgetText(brief),ppl:brief.ppl,date:brief.date,region:'',want:c.map(function(x){return x.name+(x.seb?' (세바시)':'')+(x.video?' (영상 요청)':'');}).join(', '),rec:last?last.q+'\n'+last.top.join('\n'):'',msg:v.msg+(load(KD,false)?'\n[AI 커리큘럼 초안 함께 검토 요청]':'')};
    var btn=f.querySelector('button[type=submit]');btn.disabled=true;
    submitForm(p).then(function(ok){btn.disabled=false;$('#qok').innerHTML=ok?'<b>담당자에게 전달됐어요.</b> 영업일 기준 1~2일 안에 연락드립니다.':'전송이 안 됐어요. <a href="tel:0317180199">031-718-0199</a>로 전화 주세요.';});
  });
}
function drawQ(){
  var cx=$('#ctx'); if(!cx) return;
  cx.innerHTML='<dl class="ctx"><dt>희망 날짜</dt><dd>'+esc(brief.date||'미정')+' <span style="color:var(--mute);font-size:12.5px">(강사 일정 확인 후 회신)</span></dd><dt>일정</dt><dd>'+esc(lab(FMTS,F()))+'</dd><dt>예산</dt><dd>'+esc(budgetText(brief)||'미정')+'</dd><dt>인원</dt><dd>'+esc(brief.ppl?brief.ppl+'명':'미정')+'</dd><dt>주제</dt><dd>'+esc(brief.topic||(brief.sig&&C.sigs[brief.sig]?C.sigs[brief.sig].name:'-'))+'</dd></dl>';
  var c=cart(), el=$('#ql');
  if(!c.length){el.innerHTML='<div class="empty">의뢰함이 비어 있어도 의뢰할 수 있어요. 담당자가 맞는 강사를 추천해 드립니다.<br><a href="'+ROOT+'" style="text-decoration:underline">강사 찾으러 가기</a></div>';return;}
  el.innerHTML=c.map(function(x,i){var ins=INST.filter(function(s){return s.name===x.name;})[0]||{};var sb=SEB.filter(function(s){return s.name===x.name;})[0];return '<div class="qi"><div class="l">'+(ins.photo?'<img src="'+esc(ins.photo)+'" alt="">':sb?'<img src="'+ytThumb(sb.video)+'" alt="">':'<span class="ph0"></span>')+'<div><b>'+esc(x.name)+'</b><span>'+esc(ins.role||(sb?'세바시 연사 · 섭외 확인 필요':''))+'</span>'+(sb?'':'<label class="ck" style="margin-top:4px;font-size:13px"><input type="checkbox" data-v="'+i+'"'+(x.video?' checked':'')+'> 강사 영상 받아보기</label>')+'</div></div><button type="button" data-rm="'+i+'" aria-label="'+esc(x.name)+' 빼기">빼기</button></div>';}).join('');
  $$('[data-rm]',el).forEach(function(b){b.addEventListener('click',function(){var cc=cart();cc.splice(+b.getAttribute('data-rm'),1);setCart(cc);drawQ();});});
  $$('[data-v]',el).forEach(function(b){b.addEventListener('change',function(){var cc=cart();cc[+b.getAttribute('data-v')].video=b.checked;setCart(cc);});});
}

function boot(){
  var app=EMB||$('#app'), page=EMB?'quote':document.documentElement.getAttribute('data-page'); if(EMB)EMB.classList.add('pnm-w');
  var j=function(u,inl){return inl?Promise.resolve(inl):fetch(ROOT+u,{cache:'no-cache'}).then(function(r){return r.json();});};
  Promise.all([
    j('data/instructors.json',window.PNM_INST_INLINE).then(function(d){INST=d.instructors||[];}).catch(function(){INST=[];}),
    (page==='quote'?j('data/sebasi.json',window.PNM_SEB_INLINE).then(function(d){SEB=d.speakers||[];}).catch(function(){SEB=[];}):Promise.resolve())
  ]).then(function(){ if(page==='quote')renderQuote(app);else renderMain(app); count(); });
  window.addEventListener('storage',count);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
