(function(){
'use strict';
var P = window.PNM_PROGRAMS || [], I = window.PNM_INSTRUCTORS || {}, STAGE = window.PNM_STAGE;
var ROOT = document.documentElement.getAttribute('data-root') || './';
var KEY = 'pnm-quote-v1';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function $(s,el){return (el||document).querySelector(s);}
function getCart(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')||[];}catch(e){return [];}}
function setCart(c){try{localStorage.setItem(KEY,JSON.stringify(c));}catch(e){} updateCount();}
function updateCount(){var n=getCart().length;document.querySelectorAll('[data-cart-n]').forEach(function(e){e.textContent=n;});}
function imgSrc(o){if(!o)return STAGE; if(o.yt)return 'https://i.ytimg.com/vi/'+o.yt+'/maxresdefault.jpg'; return o.img==='STAGE'?STAGE:o.img;}
function imgTag(o,alt){var fb=o&&o.yt?' onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/'+o.yt+'/hqdefault.jpg\'"':'';var pos=o&&o.pos?' style="object-position:'+o.pos+'"':'';return '<img src="'+esc(imgSrc(o))+'" alt="'+esc(alt||'')+'" loading="lazy"'+fb+pos+'>';}

/* ===== pricing (approved) ===== */
var ORGS=[['corp','대기업'],['mid','중견·중소기업'],['public','공공·정부기관'],['univ','대학'],['school','초중고·기타']];
var TIMES=[['2h','2시간 특강'],['half','반나절'],['day','하루'],['multi','여러 회차']];
function estimate(org,time){
  if(time==='multi') return {v:'별도 견적',txt:true,sub:'여러 회차 과정은 일정과 구성을 확인한 뒤 견적을 드립니다.'};
  if(org==='corp'||org==='mid'){ if(time==='day') return {v:'320만~480만 원'}; return {v:'280만~420만 원'}; }
  if(org==='public'){ if(time==='2h') return {v:'70만~200만 원'}; return {v:'기관 강사수당 기준 산정',txt:true,sub:'문의해 주시면 기준에 맞춰 안내드립니다.'}; }
  if(org==='univ') return {v:'100만~500만 원',sub:'정확한 금액은 문의해 주세요.'};
  return {v:'문의',txt:true,sub:'기관 상황을 알려 주시면 안내드립니다.'};
}
var OPT_MSG='행사 전체를 의뢰하시거나 운영까지 맡기실 경우에는 별도로 문의해 주세요.';
var NOTE='부가세 별도, 진단·교재·교통비 별도. 예상 범위이며 정확한 견적은 담당자가 확인 후 보내드립니다.';
function label(list,k){for(var i=0;i<list.length;i++)if(list[i][0]===k)return list[i][1];return k;}

/* ===== header/footer ===== */
function header(active){
  return '<div class="pv">Preview only · 교육 프로그램 견적 스토어 시안 (실서비스 아님)</div>'+
  '<header class="hd"><div class="wrap"><a class="brand" href="'+ROOT+'">Paul<b>&amp;</b>Mark</a>'+
  '<nav aria-label="주요 메뉴"><a href="'+ROOT+'" class="'+(active==='list'?'on':'')+'">교육 프로그램</a><a href="https://paulnmark.com/new-instructors" target="_blank" rel="noopener">강사</a><a href="https://paulnmark.com/new-contact" target="_blank" rel="noopener">문의</a></nav>'+
  '<a class="cartbtn" href="'+ROOT+'quote/" aria-label="견적함 보기">견적함 <span class="n" data-cart-n>0</span></a></div></header>';
}
function footer(){return '<footer class="ft"><div class="wrap">주식회사 폴앤마크 · info@paulnmark.com · 031-718-0199<br>이 페이지는 미리보기 시안이며 실제 주문이나 결제가 이루어지지 않습니다.</div></footer>';}
var toastT;
function toast(html){var t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t);}t.innerHTML=html;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on');},3200);}

/* ===== list ===== */
function renderList(app){
  var h=header('list')+'<main><section class="lhero"><div class="wrap"><div class="eyebrow">교육 프로그램</div><h1>필요한 교육을 담고, 한 번에 견적 받기</h1><p>폴앤마크의 여섯 분야 대표 과정입니다. 모든 과정은 4MAT 사이클, 왜·무엇·어떻게·만약에의 순서로 설계합니다. 여러 과정을 견적함에 담아 한 번에 요청하실 수 있습니다.</p><p class="lnote">표시 금액은 대기업·중견기업 2시간 특강 기준 시작가이며, 부가세와 진단·교재·교통비는 별도입니다.</p></div></section>';
  h+='<div class="wrap"><div class="grid">';
  P.forEach(function(p){
    h+='<a class="card" href="'+ROOT+p.id+'/"><div class="ph">'+imgTag(p.cover,p.area+' 과정 대표 이미지')+'<span class="tag">'+esc(p.area)+'</span></div><div class="bd"><h2>'+esc(p.name)+'</h2><p class="one">'+esc(p.oneLine)+'</p><div class="chips">'+p.chips.map(function(c){return '<span class="chip">'+esc(c)+'</span>';}).join('')+'</div><div class="price">280만 원부터<small>부가세 별도</small></div></div></a>';
  });
  h+='</div></div></main>'+footer();
  app.innerHTML=h;
}

/* ===== calculator ===== */
function calcHTML(p,sfx){
  var o=ORGS.map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>';}).join('');
  var t=TIMES.map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>';}).join('');
  return '<div class="calc" data-calc><h3>예상 견적금액</h3>'+
  '<label for="org'+sfx+'">기관 유형</label><select id="org'+sfx+'" data-k="org">'+o+'</select>'+
  '<label for="time'+sfx+'">교육 시간</label><select id="time'+sfx+'" data-k="time">'+t+'</select>'+
  '<label for="ppl'+sfx+'">예상 인원</label><input id="ppl'+sfx+'" data-k="ppl" type="number" inputmode="numeric" min="1" step="1" placeholder="예: 30">'+
  '<label class="ck"><input type="checkbox" data-k="opt"> 행사 전체·운영 포함</label>'+
  '<div class="est" aria-live="polite"><div class="k">예상 금액</div><div class="v" data-v></div><div class="sub" data-sub></div><div class="opt-msg" data-optmsg hidden>'+OPT_MSG+'</div></div>'+
  '<p class="note">'+NOTE+'</p>'+
  '<button type="button" class="btn" data-add>견적에 담기</button>'+
  '<a class="btn ghost" style="margin-top:8px" href="'+esc(pdf(p))+'" target="_blank" rel="noopener" download>상품소개서 다운로드 (PDF)</a></div>';
}
function pdf(p){return 'https://en.paulnmark.com/assets/proposals/paulnmark-proposal-'+p.id+'.pdf';}
var state={org:'corp',time:'2h',ppl:'',opt:false};
function syncCalcs(){
  document.querySelectorAll('[data-calc]').forEach(function(c){
    c.querySelector('[data-k=org]').value=state.org; c.querySelector('[data-k=time]').value=state.time;
    var pp=c.querySelector('[data-k=ppl]'); if(pp!==document.activeElement) pp.value=state.ppl;
    c.querySelector('[data-k=opt]').checked=state.opt;
    var e=estimate(state.org,state.time), v=c.querySelector('[data-v]');
    v.textContent=e.v; v.classList.toggle('txt',!!e.txt);
    c.querySelector('[data-sub]').textContent=e.sub||'';
    c.querySelector('[data-optmsg]').hidden=!state.opt;
  });
  var mb=$('[data-mbar-v]'); if(mb) mb.textContent=estimate(state.org,state.time).v;
}
function bindCalcs(p){
  document.querySelectorAll('[data-calc]').forEach(function(c){
    c.addEventListener('input',function(ev){var k=ev.target.getAttribute('data-k');if(!k)return;state[k]=ev.target.type==='checkbox'?ev.target.checked:ev.target.value;syncCalcs();});
    c.addEventListener('change',function(ev){var k=ev.target.getAttribute('data-k');if(!k)return;state[k]=ev.target.type==='checkbox'?ev.target.checked:ev.target.value;syncCalcs();});
    c.querySelector('[data-add]').addEventListener('click',function(){addToCart(p);});
  });
  syncCalcs();
}
function addToCart(p){
  var e=estimate(state.org,state.time);
  var item={id:p.id,area:p.area,name:p.name,org:label(ORGS,state.org),time:label(TIMES,state.time),ppl:state.ppl?String(parseInt(state.ppl,10)||''):'',opt:!!state.opt,est:e.v,at:Date.now()};
  var c=getCart().filter(function(x){return x.id!==p.id;}); c.push(item); setCart(c);
  closeSheet();
  toast('견적함에 담았습니다 ('+c.length+'개)<a href="'+ROOT+'quote/">견적 받아보기</a>');
}
function openSheet(){var s=$('#sheet');if(s){s.classList.add('on');var f=s.querySelector('select');if(f)f.focus();}}
function closeSheet(){var s=$('#sheet');if(s)s.classList.remove('on');}

/* ===== product ===== */
function renderProduct(app,id){
  var p=null;P.forEach(function(x){if(x.id===id)p=x;}); if(!p){app.innerHTML=header()+'<main class="wrap"><p style="padding:40px 0">과정을 찾을 수 없습니다.</p></main>';return;}
  document.title=p.name+' | '+p.area+' 교육 프로그램 | Paul&Mark';
  var h=header('product')+'<main class="wrap"><div class="crumb"><a href="'+ROOT+'">교육 프로그램</a> / '+esc(p.area)+'</div><div class="pgrid"><div class="pmain">';
  h+='<div class="ptop"><div class="eyebrow">'+esc(p.area)+'</div><h1>'+esc(p.name)+'</h1><p class="one">'+esc(p.oneLine)+'</p><div class="chips">'+p.chips.map(function(c){return '<span class="chip">'+esc(c)+'</span>';}).join('')+'</div>'+
     '<div class="feat"><h3>이런 특징이 있는 프로그램이에요</h3><div class="tags">'+p.features.map(function(f){return '<span>'+esc(f)+'</span>';}).join('')+'</div></div></div>';
  h+='<div class="strip" aria-label="진행 사진과 영상">'+p.photos.map(function(o){
      if(o.yt) return '<a href="https://www.youtube.com/watch?v='+o.yt+'" target="_blank" rel="noopener">'+imgTag(o,o.t)+'<span class="play"><i aria-hidden="true"><svg width="10" height="12" viewBox="0 0 10 12"><path d="M0 0L10 6L0 12Z" fill="#fff"/></svg></i>'+esc(o.t)+'</span></a>';
      return '<div>'+imgTag(o,'폴앤마크 강연 무대와 객석을 가득 채운 청중')+'</div>';}).join('')+'</div>';
  h+='<section class="sec"><h2>프로그램 소개</h2>'+p.intro.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+'</section>';
  h+='<section class="sec"><h2>이런 조직 / 상황에 추천해요</h2><ul class="rec">'+p.recommend.map(function(r){return '<li><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span></li>';}).join('')+'</ul></section>';
  h+='<section class="sec"><h2>강사 소개</h2><div class="slider" tabindex="0" aria-label="강사 목록, 옆으로 넘겨 보세요">'+p.instructors.map(function(k){var s=I[k];if(!s)return '';
      return '<article class="inst"><div class="pp"><img src="'+esc(s.img)+'" alt="'+esc(s.name)+' 강사" loading="lazy"><div><b>'+esc(s.name)+'</b><small>'+esc(s.role)+'</small></div></div><div class="ib"><h4>진행분야</h4><div>'+esc(s.fields.join(' · '))+'</div>'+
        (s.career.length?'<h4>경력/이력</h4><ul>'+s.career.map(function(c){return '<li>'+esc(c)+'</li>';}).join('')+'</ul>':'')+
        (s.etc.length?'<h4>기타</h4><ul>'+s.etc.map(function(c){return '<li>'+esc(c)+'</li>';}).join('')+'</ul>':'')+'</div></article>';}).join('')+'</div><p class="hint">강사 배정은 과정 구성과 일정에 따라 달라집니다. 고객사명은 이니셜로 표기했습니다.</p></section>';
  h+='<section class="sec"><h2>선택 옵션</h2><div class="opts">'+
     '<div class="opt"><div><b>행사 전체·운영 포함</b><p>'+OPT_MSG+'</p></div><div class="pr">별도 문의</div></div>'+
     (p.diag?'<div class="opt"><div><b>사전 진단 · '+esc(p.diag)+'</b><p>진단 비용은 교육비와 별도입니다.</p></div><div class="pr">별도</div></div>':'')+
     '<div class="opt"><div><b>여러 회차 · 차수 운영</b><p>여러 회차 과정은 일정과 구성을 확인한 뒤 견적을 드립니다.</p></div><div class="pr">별도 견적</div></div></div></section>';
  h+='<section class="sec"><h2>커리큘럼</h2><p>'+esc(p.curriculumNote)+'</p><ol class="tl">'+p.curriculum.map(function(c,i){return '<li><span class="dot">'+(i+1)+'</span><div class="meta"><span>'+esc(c[0])+'</span>'+(c[1]?'<span class="st">'+esc(c[1])+'</span>':'')+'</div><h3>'+esc(c[2])+'</h3><p>'+esc(c[3])+'</p></li>';}).join('')+'</ol>'+
     '<h3 style="font-size:16px;margin:10px 0 10px">교육장에서 실제로 하는 일</h3><div class="acts">'+p.activities.map(function(a){return '<div class="act"><b>'+esc(a[0])+'</b><span>산출물: '+esc(a[1])+'</span></div>';}).join('')+'</div></section>';
  h+='<section class="sec"><h2>이 분야의 과정 '+p.courses.length+'개</h2><p>조직 상황에 맞춰 아래 과정을 골라 조합할 수 있습니다.</p><div style="overflow-x:auto"><table class="cs"><thead><tr><th>과정</th><th>대상</th><th>형식</th></tr></thead><tbody>'+p.courses.map(function(c){return '<tr><td>'+esc(c[0])+'</td><td>'+esc(c[1])+'</td><td>'+esc(c[2])+'</td></tr>';}).join('')+'</tbody></table></div></section>';
  h+='<section class="sec"><h2>출강 이력</h2><ul class="hist">'+p.history.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>'+(p.caseText?'<div class="case"><b>대표 사례</b><br>'+esc(p.caseText)+'</div>':'')+'</section>';
  if(p.videos.length) h+='<section class="sec"><h2>영상으로 보기</h2><div class="vids">'+p.videos.map(function(v){return '<div><div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/'+v[0]+'" title="'+esc(v[1])+'" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div><div class="vt">'+esc(v[1])+'</div></div>';}).join('')+'</div></section>';
  h+='<section class="sec"><h2>안내사항</h2><h3 style="font-size:15px;margin-bottom:8px">운영 형태</h3><dl class="ops">'+p.ops.map(function(o){return '<dt>'+esc(o[0])+'</dt><dd>'+esc(o[1])+'</dd>';}).join('')+'</dl><h3 style="font-size:15px;margin:18px 0 8px">담당자 안내사항</h3><ul class="nl">'+p.notice.map(function(n){return '<li>'+esc(n)+'</li>';}).join('')+'<li>이 페이지는 과정의 컨셉과 대표 활동을 소개하는 기본안입니다. 실제 제안은 조직 상황에 맞춰 설계합니다.</li></ul>'+
     '<p style="margin-top:16px"><a class="dl" href="'+esc(pdf(p))+'" target="_blank" rel="noopener" download>상품소개서 다운로드 (PDF)</a></p></section>';
  h+='</div><aside class="side" aria-label="예상 견적">'+calcHTML(p,'-d')+'</aside></div></main>'+footer();
  h+='<div class="mbar"><div class="mp"><small>예상 금액</small><b data-mbar-v></b></div><button type="button" class="btn ghost" data-open>견적 계산</button><button type="button" class="btn" data-add-m>견적에 담기</button></div>';
  h+='<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-label="예상 견적금액"><div class="bg" data-close></div><div class="pn"><div class="x"><b>'+esc(p.name)+'</b><button type="button" data-close aria-label="닫기">×</button></div>'+calcHTML(p,'-m')+'</div></div>';
  app.innerHTML=h;
  bindCalcs(p);
  $('[data-open]').addEventListener('click',openSheet);
  $('[data-add-m]').addEventListener('click',function(){addToCart(p);});
  document.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',closeSheet);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet();});
}

/* ===== quote ===== */
function renderQuote(app){
  var h=header('quote')+'<main class="wrap"><div class="crumb"><a href="'+ROOT+'">교육 프로그램</a> / 견적 받아보기</div><div class="qwrap"><section><h1 class="serif" style="font-size:28px;margin-bottom:6px">견적 받아보기</h1><p style="color:var(--ink2);margin-bottom:18px">담으신 과정을 한 번에 요청합니다. 담당자가 확인 후 정확한 견적을 보내드립니다.</p><div id="qlist"></div><p class="note">'+NOTE+'</p><p style="margin-top:14px"><a class="dl" href="'+ROOT+'">과정 더 담기</a></p></section>'+
    '<section><form class="f calc" id="qf" novalidate><h3>요청자 정보</h3>'+
    '<div><label for="q-org">기관명 <i>*</i></label><input id="q-org" name="org" required autocomplete="organization"></div>'+
    '<div><label for="q-name">담당자 <i>*</i></label><input id="q-name" name="name" required autocomplete="name"></div>'+
    '<div><label for="q-email">이메일 <i>*</i></label><input id="q-email" name="email" type="email" required autocomplete="email"></div>'+
    '<div><label for="q-tel">연락처 <i>*</i></label><input id="q-tel" name="tel" type="tel" required autocomplete="tel" inputmode="tel"></div>'+
    '<label class="ck"><input type="checkbox" id="q-agree" required> <span>견적 안내를 위한 개인정보(기관명, 담당자, 이메일, 연락처) 수집과 이용에 동의합니다. <i style="color:var(--red);font-style:normal">*</i></span></label>'+
    '<div class="err" id="qerr" role="alert"></div><button type="submit" class="btn">견적 요청 보내기</button><p class="note">지금은 미리보기 단계라, 버튼을 누르면 메일 앱이 열리고 info@paulnmark.com 으로 보낼 내용이 채워집니다.</p></form></section></div></main>'+footer();
  app.innerHTML=h; drawQ();
  $('#qf').addEventListener('submit',function(e){
    e.preventDefault(); var f=e.target, err=$('#qerr'), c=getCart();
    var v={org:f.org.value.trim(),name:f.name.value.trim(),email:f.email.value.trim(),tel:f.tel.value.trim()};
    if(!c.length){err.textContent='견적함이 비어 있습니다. 과정을 먼저 담아 주세요.';return;}
    if(!v.org||!v.name||!v.email||!v.tel){err.textContent='필수 항목을 모두 입력해 주세요.';return;}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)){err.textContent='이메일 주소를 확인해 주세요.';f.email.focus();return;}
    if(!$('#q-agree').checked){err.textContent='개인정보 수집과 이용에 동의해 주세요.';return;}
    err.textContent='';
    var body='[폴앤마크 교육 견적 요청]\n\n기관명: '+v.org+'\n담당자: '+v.name+'\n이메일: '+v.email+'\n연락처: '+v.tel+'\n\n요청 과정 ('+c.length+'개)\n'+
      c.map(function(x,i){return (i+1)+'. ['+x.area+'] '+x.name+'\n   기관 유형: '+x.org+' / 교육 시간: '+x.time+' / 예상 인원: '+(x.ppl?x.ppl+'명':'미정')+(x.opt?' / 행사 전체·운영 포함 문의':'')+'\n   예상 금액: '+x.est;}).join('\n')+
      '\n\n'+NOTE+'\n개인정보 수집·이용 동의: 예';
    location.href='mailto:info@paulnmark.com?subject='+encodeURIComponent('[견적 요청] '+v.org+' · '+c.length+'개 과정')+'&body='+encodeURIComponent(body);
  });
}
function drawQ(){
  var c=getCart(), el=$('#qlist');
  if(!c.length){el.innerHTML='<div class="empty">견적함이 비어 있습니다.<br><a href="'+ROOT+'" style="text-decoration:underline">교육 프로그램 보러 가기</a></div>';return;}
  el.innerHTML=c.map(function(x,i){return '<div class="qitem"><div><b>['+esc(x.area)+'] '+esc(x.name)+'</b><span>'+esc(x.org)+' · '+esc(x.time)+' · '+(x.ppl?esc(x.ppl)+'명':'인원 미정')+(x.opt?' · 행사 전체·운영 포함 문의':'')+'</span><span class="e">예상 '+esc(x.est)+'</span></div><button type="button" data-rm="'+i+'" aria-label="'+esc(x.name)+' 빼기">빼기</button></div>';}).join('');
  el.querySelectorAll('[data-rm]').forEach(function(b){b.addEventListener('click',function(){var cc=getCart();cc.splice(+b.getAttribute('data-rm'),1);setCart(cc);drawQ();});});
}

document.addEventListener('DOMContentLoaded',function(){
  var app=$('#app'), page=document.documentElement.getAttribute('data-page');
  if(page==='list') renderList(app); else if(page==='quote') renderQuote(app); else renderProduct(app,page);
  updateCount();
  window.addEventListener('storage',updateCount);
});
})();
