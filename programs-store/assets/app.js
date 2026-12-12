(function(){
'use strict';
var ROOT=document.documentElement.getAttribute('data-root')||'./';
var C=window.PNM_CONTENT||{};
var KB='pnm-brief-v3', KC='pnm-cart-v2', KD='pnm-draft-v2';
var INST=[];
var FEE=(function(){try{return JSON.parse(decodeURIComponent(atob((window.__pf||'').split('').reverse().join(''))));}catch(e){return {};}})();
var FMTS=[['2h','특강'],['half','강의 · 반나절'],['day','강의 · 하루'],['multi','강의 · 여러 회차']];
var LFMTS=[['half','반나절'],['day','하루'],['multi','여러 회차']];
var BUDQ=[2000000,3000000,4000000,5000000];
var ORGS=[['corp','대기업'],['mid','중견·중소기업'],['public','공공·정부기관'],['univ','대학'],['school','초중고·기타']];
var MIN={'2h':120,half:240,day:420,multi:240,event:120};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function $(s,el){return (el||document).querySelector(s);}
function $$(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s));}
function lab(list,k){for(var i=0;i<list.length;i++)if(list[i][0]===k)return list[i][1];return '';}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function won(n){if(!n)return '';var m=n/10000;return (m>=1?(Math.round(m*10)/10).toLocaleString('ko-KR')+'만 원':n.toLocaleString('ko-KR')+'원');}
function digits(s){var d=String(s||'').replace(/[^0-9]/g,'');return d?parseInt(d,10):0;}
var brief=load(KB,{date:'',kind:'talk',lfmt:'half',budget:0,org:'corp',ppl:'',topic:'',chips:[]});
function F(){return brief.kind==='talk'?'2h':(brief.lfmt||'half');}
(function(){var q=new URLSearchParams(location.search).get('topic');if(q&&C.topics&&C.topics.some(function(t){return t.id===q;})&&brief.chips.indexOf(q)<0){brief.chips=[q];}})();
function cart(){return load(KC,[]);}
function setCart(c){save(KC,c);count();}
function count(){var n=cart().length;$$('[data-n]').forEach(function(e){e.textContent=n;});}
var tt;function toast(m){var t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t);}t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on');},2600);}
function header(){return '<div class="pv">Preview only · 강사 섭외·견적 시안 (실서비스 아님)</div><header class="hd"><div class="wrap"><a class="brand" href="'+ROOT+'">Paul<b>&amp;</b>Mark</a><nav aria-label="주요 메뉴"><a href="'+ROOT+'">강사 찾기</a><a href="https://paulnmark.com/new-programs" target="_blank" rel="noopener">교육 프로그램</a><a href="https://paulnmark.com/new-contact" target="_blank" rel="noopener">문의</a></nav><a class="cartbtn" href="'+ROOT+'quote/">견적함 <span class="n" data-n>0</span></a></div></header>';}
function footer(){return '<footer class="ft"><div class="wrap">주식회사 폴앤마크 · info@paulnmark.com · 031-718-0199<br>미리보기 시안입니다. 실제 예약이나 결제가 이루어지지 않습니다.</div></footer>';}

/* ===== topic detection ===== */
function topics(){var txt=brief.topic||'',out=[];(C.topics||[]).forEach(function(t){if(brief.chips.indexOf(t.id)>=0||(txt&&t.kw.test(txt)))out.push(t.id);});return out;}
function fieldHits(ins,tps){var fm=C.fieldMap||{},hits=[];(ins.programs||[]).forEach(function(f){tps.forEach(function(t){if((fm[t]||[]).indexOf(f)>=0&&hits.indexOf(f)<0)hits.push(f);});});return hits;}

/* ===== status ===== */
function status(ins){
  var f=F();
  if(ins.group==='특강'&&f!=='2h') return ['b-no','특강만 가능',3];
  if(f==='multi') return ['b-info','회차별 견적',2];
  if(brief.org==='public') return ['b-info','기관 기준 협의',2];
  var fee=FEE[ins.name]; if(!fee) return ['b-info','담당자 확인',2];
  if(!brief.budget) return ['b-info','예산 입력 시 표시',2];
  var v=fee[f==='2h'?0:f==='half'?1:2]*10000;
  if(brief.budget>=v) return ['b-ok','협의 가능',0];
  if(brief.budget>=v*0.8) return ['b-warn','예산 협의 필요',1];
  return ['b-no','어려움',3];
}

/* ===== main ===== */
function renderMain(app){
  var h=header()+'<main><section class="hero"><div class="wrap"><div class="eyebrow">강사 찾기</div><h1>세 가지만 넣으면, 맞는 강사가 바로 보여요</h1><p>폴앤마크는 프로그램을 하는 강사를 소개합니다. 강사별 섭외 가능성, 영상, 경력을 한 번에 보세요.</p></div></section>';
  h+='<div class="wrap layout"><form class="panel" id="bf" novalidate>';
  h+='<div class="q1"><label class="qn" for="f-topic"><span>1</span>교육 프로그램 / 주제</label><input class="in big" id="f-topic" name="topic" autocomplete="off" placeholder="예: 신임 팀장 리더십"><div class="tchips" aria-label="주제 빠른 선택">'+(C.topics||[]).map(function(t){return '<button type="button" data-chip="'+t.id+'" aria-pressed="false">'+t.label+'</button>';}).join('')+'</div></div>';
  h+='<div class="q1"><span class="qn" id="l-kind"><span>2</span>종류</span><div class="kind" role="radiogroup" aria-labelledby="l-kind"><label><input type="radio" name="kind" value="talk"><span><b>특강</b><small>2시간 내외</small></span></label><label><input type="radio" name="kind" value="lecture"><span><b>강의 (워크숍)</b><small>반나절 이상</small></span></label></div><div class="lf" id="lf"><span class="sr" id="l-lf">강의 길이</span><div class="seg s3" role="radiogroup" aria-labelledby="l-lf">'+LFMTS.map(function(x){return '<label><input type="radio" name="lfmt" value="'+x[0]+'"><span>'+x[1]+'</span></label>';}).join('')+'</div></div></div>';
  h+='<div class="q1"><label class="qn" for="f-budget"><span>3</span>예산 (원)</label><input class="in big" id="f-budget" name="budget" inputmode="numeric" autocomplete="off" placeholder="예: 4,000,000"><small class="bh" id="budget-h">강사료 기준, 부가세 별도</small><div class="tchips" aria-label="예산 빠른 입력">'+BUDQ.map(function(b){return '<button type="button" data-bud="'+b+'" aria-pressed="false">'+(b/10000)+'만</button>';}).join('')+'</div></div>';
  h+='<details class="more" id="more"><summary>더 정확하게 <small>날짜 · 인원 · 기관 유형 (선택)</small></summary>';
  h+='<div class="fld"><label for="f-date">희망 날짜</label><input class="in" type="date" id="f-date" name="date"></div>';
  h+='<div class="fld"><label for="f-ppl">인원</label><input class="in" id="f-ppl" name="ppl" type="number" min="1" inputmode="numeric" placeholder="예: 40"></div>';
  h+='<div class="fld"><label for="f-org">기관 유형</label><select class="in" id="f-org" name="org">'+ORGS.map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>';}).join('')+'</select></div></details>';
  h+='<div class="go"><a class="btn block" href="#results" id="gobtn">강사 <span id="gocount"></span> 보기</a></div><p class="note">입력하면 결과가 바로 바뀝니다. 예상 범위이며 정확한 견적은 담당자가 확인 후 보내드립니다. 부가세, 진단·교재·교통비 별도.</p></form>';
  h+='<section id="results" aria-live="polite"></section></div></main>'+footer();
  h+='<div class="mbar"><div class="mp">견적함 <b data-n>0</b>명</div><a class="btn ghost sm" href="#results">결과 보기</a><a class="btn sm" href="'+ROOT+'quote/">견적 받아보기</a></div>';
  app.innerHTML=h;
  var f=$('#bf');
  f.date.value=brief.date||''; f.org.value=brief.org; f.ppl.value=brief.ppl||''; f.topic.value=brief.topic||'';
  f.budget.value=brief.budget?brief.budget.toLocaleString('ko-KR'):'';
  if(brief.date||brief.ppl||brief.org!=='corp') $('#more').open=true;
  syncForm(); syncChips(); budgetHint();
  f.addEventListener('input',onForm); f.addEventListener('change',onForm);
  $$('[data-chip]').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-chip'),i=brief.chips.indexOf(id);if(i>=0)brief.chips.splice(i,1);else brief.chips.push(id);save(KB,brief);syncChips();draw();});});
  $$('[data-bud]').forEach(function(b){b.addEventListener('click',function(){brief.budget=+b.getAttribute('data-bud');f.budget.value=brief.budget.toLocaleString('ko-KR');save(KB,brief);budgetHint();syncChips();draw();});});
  draw();
}
function syncForm(){var f=$('#bf');$$('input[name=kind]',f).forEach(function(r){r.checked=r.value===brief.kind;});$$('input[name=lfmt]',f).forEach(function(r){r.checked=r.value===brief.lfmt;});$('#lf').hidden=brief.kind!=='lecture';}
function syncChips(){$$('[data-chip]').forEach(function(b){b.setAttribute('aria-pressed',brief.chips.indexOf(b.getAttribute('data-chip'))>=0?'true':'false');});$$('[data-bud]').forEach(function(b){b.setAttribute('aria-pressed',+b.getAttribute('data-bud')===brief.budget?'true':'false');});}
function budgetHint(){var e=$('#budget-h');if(e)e.textContent=brief.budget?('= '+won(brief.budget)+' · 강사료 기준, 부가세 별도'):'강사료 기준, 부가세 별도';}
function onForm(ev){
  var f=$('#bf'),t=ev.target;
  if(t.name==='budget'){var n=digits(t.value);brief.budget=n;var pos=t.value.length-t.selectionStart;t.value=n?n.toLocaleString('ko-KR'):'';try{var p=Math.max(0,t.value.length-pos);t.setSelectionRange(p,p);}catch(e){} budgetHint(); syncChips();}
  brief.date=f.date.value; brief.org=f.org.value; brief.ppl=f.ppl.value; brief.topic=f.topic.value;
  var k=$('input[name=kind]:checked',f); if(k)brief.kind=k.value;
  var l=$('input[name=lfmt]:checked',f); if(l)brief.lfmt=l.value;
  syncForm(); save(KB,brief); draw();
}
function ytThumb(id){return 'https://i.ytimg.com/vi/'+id+'/mqdefault.jpg';}
var PLAY='<span class="pl" aria-hidden="true"><svg width="14" height="16" viewBox="0 0 14 16"><path d="M0 0L14 8L0 16Z" fill="#fff"/></svg></span>';
function careerHTML(ins){
  if(!ins.careers||!ins.careers.length) return '<div class="car"><p class="preview" style="color:var(--mute)">경력 정보는 담당자가 보내드립니다.</p></div>';
  var main=null;ins.careers.forEach(function(s){if(!main&&s.title==='강의 이력')main=s;}); if(!main)main=ins.careers[0];
  var pv=main.items.slice(0,3);
  return '<div class="car"><h4>'+esc(main.title)+'</h4><ul class="preview">'+pv.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul><details><summary>경력 전체 보기</summary>'+ins.careers.map(function(s){return '<h4>'+esc(s.title)+'</h4><ul>'+s.items.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';}).join('')+'</details></div>';
}
function cardHTML(ins,tps){
  var st=status(ins), hits=fieldHits(ins,tps), inCart=cart().filter(function(c){return c.name===ins.name;})[0];
  var h='<article class="ic" data-name="'+esc(ins.name)+'"><div class="top"><div class="ph'+(ins.photo?'':' empty')+'">'+(ins.photo?'<img src="'+esc(ins.photo)+'" alt="'+esc(ins.name)+' 강사" loading="lazy">':esc(ins.name.charAt(0)))+'</div><div class="who"><b>'+esc(ins.name)+'</b>'+(ins.role?'<span class="r">'+esc(ins.role)+'</span>':'')+(ins.tagline?'<span class="t">'+esc(ins.tagline)+'</span>':'')+'<span class="badge '+st[0]+'">'+st[1]+'</span></div></div>';
  if(ins.programs&&ins.programs.length) h+='<div class="ftags">'+ins.programs.map(function(p){return '<span class="'+(hits.indexOf(p)>=0?'hit':'')+'">'+esc(p)+'</span>';}).join('')+'</div>';
  if(ins.videos&&ins.videos.length) h+='<div class="vids">'+ins.videos.map(function(v){return '<div class="vbox"><button type="button" data-yt="'+esc(v.id)+'" aria-label="영상 재생: '+esc(v.title)+'"><img src="'+ytThumb(v.id)+'" alt="" loading="lazy">'+PLAY+'</button><div class="vt">'+esc(v.title)+'</div></div>';}).join('')+'</div>';
  h+=careerHTML(ins);
  h+='<div class="acts"><button type="button" class="btn sm" data-add aria-pressed="'+(inCart?'true':'false')+'">'+(inCart?'견적함에 담김':'견적에 담기')+'</button><button type="button" class="btn ghost sm" data-vid aria-pressed="'+(inCart&&inCart.video?'true':'false')+'">'+(inCart&&inCart.video?'영상 요청됨':'이 강사 영상 받아보기')+'</button>'+(ins.source?'<span class="src">경력 출처: paulnmark.com 강사 페이지</span>':'')+'</div></article>';
  return h;
}
function curriculum(tps){
  var AL={'4mat':'teach'}; var tp=null; tps.forEach(function(t){var k=AL[t]||t; if(!tp&&C.modules&&C.modules[k])tp=k;}); var m=tp&&C.modules[tp];
  if(!m) return '<div class="cur"><span class="lab">AI 초안, 담당자가 확정</span><h3>커리큘럼 초안</h3><p class="tot">주제 / 고민을 입력하거나 주제를 고르면, 기본 제안서의 모듈로 초안을 만들어 드려요.</p></div>';
  var tot=MIN[F()]||120, w={why:.15,what:.25,how:.45,'if':.15}, mins={};
  ['why','what','if'].forEach(function(k){mins[k]=Math.max(5,Math.round(tot*w[k]/5)*5);}); mins.how=tot-mins.why-mins.what-mins['if'];
  var names={why:['왜','WHY'],what:['무엇','WHAT'],how:['어떻게','HOW'],'if':['만약','IF']};
  var fl=lab(FMTS,F()), unit=F()==='multi'?'회차당 4시간 기준':'총 '+(tot>=60?(tot/60)+'시간':tot+'분');
  var h='<div class="cur"><span class="lab">AI 초안, 담당자가 확정</span><h3>'+esc(m.title)+' · '+esc(fl)+'</h3><p class="tot">'+unit+' · 4MAT 흐름 (왜 → 무엇 → 어떻게 → 만약)</p>';
  ['why','what','how','if'].forEach(function(k){h+='<div class="blk"><div><div class="st">'+names[k][1]+'</div><div class="mn">'+mins[k]+'분</div></div><div><b>'+names[k][0]+'</b><ul>'+m[k].map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div></div>';});
  if(tps.length>1) h+='<p class="src">함께 고른 주제: '+tps.slice(1).map(function(t){return lab((C.topics||[]).map(function(x){return [x.id,x.label];}),t);}).join(', ')+'. 담당자가 모듈을 섞어 다시 설계합니다.</p>';
  h+='<p class="src">모듈 이름: 폴앤마크 기본 제안서. 시간 배분과 쉬는 시간은 담당자가 조정합니다.</p><label class="ck"><input type="checkbox" id="draftck"'+(load(KD,false)?' checked':'')+'> 이 초안도 견적 요청에 함께 보내기</label></div>';
  return h;
}
function related(tps){
  var out=[], seenV={};
  var pids=[];tps.forEach(function(t){(t==='4mat'?['teach','plan']:[t]).forEach(function(k){if(pids.indexOf(k)<0)pids.push(k);});});pids.forEach(function(t){var p=C.pdf&&C.pdf[t];if(p)out.push('<a class="rc" href="'+esc(p[1])+'" target="_blank" rel="noopener"><span class="k">제안서</span><div><b>'+esc(p[0])+'</b><span>PDF 다운로드</span></div></a>');});
  (C.insights||[]).forEach(function(i){if(i.topics.some(function(t){return tps.indexOf(t)>=0;})||(i.orgs||[]).indexOf(brief.org)>=0)out.push('<a class="rc" href="'+esc(i.h)+'" target="_blank" rel="noopener"><span class="k">인사이트</span><div><b>'+esc(i.t)+'</b><span>'+esc(i.d)+'</span></div></a>');});
  (C.books||[]).forEach(function(b){if(b.topics.some(function(t){return tps.indexOf(t)>=0;})||(b.orgs||[]).indexOf(brief.org)>=0)out.push('<a class="rc" href="'+esc(b.h)+'" target="_blank" rel="noopener"><img src="'+esc(b.img)+'" alt="" loading="lazy"><div><b>'+esc(b.t)+'</b><span>'+esc(b.d)+'</span></div></a>');});
  var vc=0; INST.forEach(function(ins){if(!ins.group||vc>=4)return; if(!fieldHits(ins,tps).length)return; (ins.videos||[]).slice(0,1).forEach(function(v){if(seenV[v.id]||vc>=4)return;seenV[v.id]=1;vc++;out.push('<a class="rc" href="https://www.youtube.com/watch?v='+esc(v.id)+'" target="_blank" rel="noopener"><img class="yt" src="'+ytThumb(v.id)+'" alt="" loading="lazy"><div><b>'+esc(v.title)+'</b><span>영상 · '+esc(ins.name)+'</span></div></a>');});});
  if(!out.length) return '<div class="empty">주제를 고르면 관련 제안서, 인사이트, 책, 영상을 함께 보여 드려요.</div>';
  return '<div class="rel">'+out.join('')+'</div>';
}
function draw(){
  var el=$('#results'); if(!el) return;
  var tps=topics();
  var sum=[lab(FMTS,F()),lab(ORGS,brief.org)]; if(brief.budget)sum.push('예산 '+won(brief.budget)); if(brief.ppl)sum.push(brief.ppl+'명'); if(brief.date)sum.push(brief.date);
  tps.forEach(function(t){(C.topics||[]).forEach(function(x){if(x.id===t)sum.push('#'+x.label);});});
  var prog=INST.filter(function(i){return i.group==='프로그램';}), talk=INST.filter(function(i){return i.group==='특강';});
  function sorter(a,b){var ha=fieldHits(a,tps).length,hb=fieldHits(b,tps).length;if(ha!==hb)return hb-ha;return status(a)[2]-status(b)[2];}
  prog=prog.map(function(x,i){x._i=i;return x;}).sort(function(a,b){return sorter(a,b)||a._i-b._i;});
  talk=talk.map(function(x,i){x._i=i;return x;}).sort(function(a,b){return sorter(a,b)||a._i-b._i;});
  var h='<div class="sec-h" style="margin-top:0"><h2>추천 강사</h2><p>프로그램 강사 '+prog.length+'명 · 특강 강사 '+talk.length+'명</p></div><div class="sum">'+sum.map(function(s){return '<span>'+esc(s)+'</span>';}).join('')+'</div>';
  h+='<div class="notice">날짜는 담당자가 강사 일정 확인 후 회신드립니다. 지금 보이는 상태는 예산과 일정 기준의 섭외 가능성입니다.</div>';
  if(brief.org==='public'&&(F()==='2h'||F()==='half'||F()==='day')) h+='<div class="notice">공공·정부기관은 기관 강사수당 기준으로 협의합니다. 2시간 특강은 보통 70만~200만 원 범위입니다.</div>';
  if(F()==='multi') h+='<div class="notice">여러 회차는 회차 구성에 따라 담당자가 따로 견적을 드립니다.</div>';
  h+='<div class="legend"><span class="badge b-ok">협의 가능</span><span class="badge b-warn">예산 협의 필요</span><span class="badge b-no">어려움</span></div>';
  h+='<div class="sec-h"><h2>프로그램 강사</h2><p>교육 프로그램과 특강 모두 진행</p></div><div class="cards">'+prog.map(function(i){return cardHTML(i,tps);}).join('')+'</div>';
  if(brief.kind==='lecture') h+='<details class="tgrp"><summary>특강 강사 '+talk.length+'명도 보기 <small>특강만 진행</small></summary><div class="cards">'+talk.map(function(i){return cardHTML(i,tps);}).join('')+'</div></details>';
  else h+='<div class="sec-h"><h2>특강 강사</h2><p>특강만 진행</p></div><div class="cards">'+talk.map(function(i){return cardHTML(i,tps);}).join('')+'</div>';
  h+='<div class="sec-h"><h2>커리큘럼 초안</h2><p>주제와 일정 기준</p></div>'+curriculum(tps);
  h+='<div class="sec-h"><h2>함께 보면 좋은 자료</h2><p>폴앤마크 사이트 콘텐츠</p></div>'+related(tps);
  el.innerHTML=h; bindCards(); count(); var gc=$('#gocount'); if(gc) gc.textContent=(brief.kind==='lecture'?prog.length:prog.length+talk.length)+'명';
  var dc=$('#draftck'); if(dc) dc.addEventListener('change',function(){save(KD,dc.checked);});
}
function bindCards(){
  $$('[data-yt]').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-yt');var d=document.createElement('div');d.className='fr';d.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0" title="'+esc(b.getAttribute('aria-label'))+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';b.replaceWith(d);});});
  $$('.ic').forEach(function(card){
    var name=card.getAttribute('data-name');
    var a=$('[data-add]',card), v=$('[data-vid]',card);
    a.addEventListener('click',function(){var c=cart(),i=-1;c.forEach(function(x,j){if(x.name===name)i=j;});if(i>=0){c.splice(i,1);toast(name+' 강사를 견적함에서 뺐어요');}else{c.push({name:name,video:false});toast(name+' 강사를 견적함에 담았어요');}setCart(c);refresh(card,name);});
    v.addEventListener('click',function(){var c=cart(),it=null;c.forEach(function(x){if(x.name===name)it=x;});if(!it){it={name:name,video:true};c.push(it);}else it.video=!it.video;setCart(c);toast(it.video?name+' 강사 영상을 견적 요청에 함께 보내 드려요':'영상 요청을 취소했어요');refresh(card,name);});
  });
}
function refresh(card,name){var it=cart().filter(function(x){return x.name===name;})[0];var a=$('[data-add]',card),v=$('[data-vid]',card);a.setAttribute('aria-pressed',it?'true':'false');a.textContent=it?'견적함에 담김':'견적에 담기';v.setAttribute('aria-pressed',it&&it.video?'true':'false');v.textContent=it&&it.video?'영상 요청됨':'이 강사 영상 받아보기';}

/* ===== quote ===== */
function renderQuote(app){
  var h=header()+'<main class="wrap"><div class="qwrap"><section><div class="eyebrow" style="margin-top:6px">견적 받아보기</div><h1 style="font-family:var(--serif);font-size:28px;margin:4px 0 12px">담은 강사로 견적 요청</h1><div id="ctx"></div><div id="ql"></div><p style="margin-top:10px"><a class="btn ghost sm" href="'+ROOT+'#results">강사 더 보기</a></p><p class="note">부가세 별도, 진단·교재·교통비 별도. 예상 범위이며 정확한 견적은 담당자가 확인 후 보내드립니다.</p></section>';
  h+='<section><form class="panel f" id="qf" novalidate><h2>요청자 정보</h2>'+
  '<div class="fld"><label for="q-org">기관명 <i>*</i></label><input class="in" id="q-org" name="org" autocomplete="organization" required></div>'+
  '<div class="fld"><label for="q-name">담당자 <i>*</i></label><input class="in" id="q-name" name="name" autocomplete="name" required></div>'+
  '<div class="fld"><label for="q-email">이메일 <i>*</i></label><input class="in" id="q-email" name="email" type="email" autocomplete="email" required></div>'+
  '<div class="fld"><label for="q-tel">연락처 <i>*</i></label><input class="in" id="q-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" required></div>'+
  '<label class="ck"><input type="checkbox" id="q-ok" required><span>견적 안내를 위한 개인정보(기관명, 담당자, 이메일, 연락처) 수집과 이용에 동의합니다. <i style="color:var(--red);font-style:normal">*</i></span></label>'+
  '<div class="err" id="qerr" role="alert"></div><button class="btn block" type="submit" style="margin-top:6px">견적 요청 보내기</button><p class="note">미리보기 단계라 버튼을 누르면 메일 앱이 열리고, info@paulnmark.com 으로 보낼 내용이 채워집니다.</p></form></section></div></main>'+footer();
  app.innerHTML=h; drawQ();
  $('#qf').addEventListener('submit',function(e){
    e.preventDefault();var f=e.target,err=$('#qerr'),c=cart();
    var v={org:f.org.value.trim(),name:f.name.value.trim(),email:f.email.value.trim(),tel:f.tel.value.trim()};
    if(!c.length){err.textContent='견적함이 비어 있습니다. 강사를 먼저 담아 주세요.';return;}
    if(!v.org||!v.name||!v.email||!v.tel){err.textContent='필수 항목을 모두 입력해 주세요.';return;}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)){err.textContent='이메일 주소를 확인해 주세요.';return;}
    if(!$('#q-ok').checked){err.textContent='개인정보 수집과 이용에 동의해 주세요.';return;}
    err.textContent='';
    var tps=topics().map(function(t){var l='';(C.topics||[]).forEach(function(x){if(x.id===t)l=x.label;});return l;});
    var body='[폴앤마크 강사 섭외·견적 요청]\n\n기관명: '+v.org+'\n담당자: '+v.name+'\n이메일: '+v.email+'\n연락처: '+v.tel+'\n\n[교육 조건]\n희망 날짜: '+(brief.date||'미정')+'\n일정: '+lab(FMTS,F())+'\n예산: '+(brief.budget?won(brief.budget)+' ('+brief.budget.toLocaleString('ko-KR')+'원)':'미정')+'\n기관 유형: '+lab(ORGS,brief.org)+'\n인원: '+(brief.ppl?brief.ppl+'명':'미정')+'\n주제/고민: '+(brief.topic||'-')+(tps.length?'\n주제 분류: '+tps.join(', '):'')+
      '\n\n[요청 강사 '+c.length+'명]\n'+c.map(function(x,i){return (i+1)+'. '+x.name+(x.video?' (강사 영상 받아보기 요청)':'');}).join('\n')+
      (load(KD,false)?'\n\n[AI 커리큘럼 초안 함께 검토 요청]':'')+'\n\n부가세 별도, 진단·교재·교통비 별도. 예상 범위이며 정확한 견적은 담당자가 확인 후 보내드립니다.\n개인정보 수집·이용 동의: 예';
    location.href='mailto:info@paulnmark.com?subject='+encodeURIComponent('[강사 섭외 요청] '+v.org+' · '+c.length+'명')+'&body='+encodeURIComponent(body);
  });
}
function drawQ(){
  var cx=$('#ctx'); cx.innerHTML='<dl class="ctx"><dt>희망 날짜</dt><dd>'+esc(brief.date||'미정')+' <span style="color:var(--mute);font-size:12.5px">(강사 일정 확인 후 회신)</span></dd><dt>일정</dt><dd>'+esc(lab(FMTS,F()))+'</dd><dt>예산</dt><dd>'+esc(brief.budget?won(brief.budget):'미정')+'</dd><dt>기관 유형</dt><dd>'+esc(lab(ORGS,brief.org))+'</dd><dt>인원</dt><dd>'+esc(brief.ppl?brief.ppl+'명':'미정')+'</dd><dt>주제</dt><dd>'+esc(brief.topic||'-')+'</dd></dl>';
  var c=cart(), el=$('#ql');
  if(!c.length){el.innerHTML='<div class="empty">견적함이 비어 있습니다.<br><a href="'+ROOT+'" style="text-decoration:underline">강사 찾으러 가기</a></div>';return;}
  el.innerHTML=c.map(function(x,i){var ins=INST.filter(function(s){return s.name===x.name;})[0]||{};return '<div class="qi"><div class="l">'+(ins.photo?'<img src="'+esc(ins.photo)+'" alt="">':'<span class="ph0"></span>')+'<div><b>'+esc(x.name)+'</b><span>'+esc(ins.role||'')+'</span><label class="ck" style="margin-top:4px;font-size:13px"><input type="checkbox" data-v="'+i+'"'+(x.video?' checked':'')+'> 강사 영상 받아보기</label></div></div><button type="button" data-rm="'+i+'" aria-label="'+esc(x.name)+' 빼기">빼기</button></div>';}).join('');
  $$('[data-rm]',el).forEach(function(b){b.addEventListener('click',function(){var cc=cart();cc.splice(+b.getAttribute('data-rm'),1);setCart(cc);drawQ();});});
  $$('[data-v]',el).forEach(function(b){b.addEventListener('change',function(){var cc=cart();cc[+b.getAttribute('data-v')].video=b.checked;setCart(cc);});});
}

document.addEventListener('DOMContentLoaded',function(){
  var app=$('#app'), page=document.documentElement.getAttribute('data-page');
  var src=window.PNM_INST_INLINE?Promise.resolve(window.PNM_INST_INLINE):fetch(ROOT+'data/instructors.json',{cache:'no-cache'}).then(function(r){return r.json();});
  src.then(function(d){INST=(d.instructors||[]);}).catch(function(){INST=[];}).then(function(){
    if(page==='quote')renderQuote(app);else renderMain(app); count();
  });
  window.addEventListener('storage',count);
});
})();
