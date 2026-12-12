/* Paul&Mark AI 문의 위젯 로더 v22 (미리보기) */
(function(){var s=document.currentScript;if(!s)return;var base=s.src.replace(/embed\/widget\.js.*$/,'');window.PNM_ROOT=base;var v='?v=22';
var requestedMode=new URLSearchParams(location.search).get('mode');if(!window.PNM_PENDING_MODE&&requestedMode==='staff')window.PNM_PENDING_MODE='staff';
var list=['data/content.js','assets/fit.js','assets/app.js'];
/* load in parallel, execute in order */
list.forEach(function(u){var t=document.createElement('script');t.src=base+u+v;t.async=false;document.head.appendChild(t);});
function gf(E){var t=null,sel=E.getAttribute('data-general-form');if(sel){try{t=document.querySelector(sel);}catch(e){}if(t&&(t.contains(E)||E.contains(t)))t=null;}
  if(!t){var w=[].slice.call(document.querySelectorAll('[data-widget-type="form"]')).filter(function(x){return !E.contains(x);})[0];if(w){var d=w.closest('[doz_type="widget"]');t=d&&!d.contains(E)?d:w;}}
  if(t&&t.getAttribute('data-pnm-disp')===null)t.setAttribute('data-pnm-disp',t.style.display||'');return t;}
function hdr(E){var b=0;[0.1,0.5,0.9].forEach(function(fx){(document.elementsFromPoint?document.elementsFromPoint(innerWidth*fx,4):[]).forEach(function(e){for(var n=e;n&&n!==document.body;n=n.parentElement){if(E.contains(n))break;var p=getComputedStyle(n).position;if(p==='fixed'||p==='sticky'){var r=n.getBoundingClientRect();if(r.top<=8&&r.height<innerHeight*0.5)b=Math.max(b,r.bottom);}}});});return b;}
function early(){var E=document.getElementById('pnm-ai-inquiry');if(!E||E.getAttribute('data-pnm-ready'))return;E.classList.add('pnm-w');
  if(!E.querySelector('.itabs')){E.innerHTML='<div class="emb"><div class="itabs ch" role="tablist" aria-label="문의 방법"><button type="button" role="tab" data-mode="ai" aria-controls="p-ai" class="ai" aria-selected="true"><span class="bdg">바로 확인</span><b>AI 문의</b><span class="d">조건에 맞는 강사와 추천 프로그램을 보여드리고, 담당자가 문의 내용을 확인해 안내드립니다.</span></button><button type="button" role="tab" data-mode="staff" aria-controls="p-staff" aria-selected="false"><b>일반 문의 / 컨설팅</b><span class="d">보내주신 내용을 바탕으로 컨설팅 후 제안을 진행합니다.</span></button></div><p class="cap">조건을 넣으면 강사별 추천 결과를 보여드려요. 일정과 섭외는 담당자가 확인합니다.</p><p class="tel">직접 통화: <a href="tel:0317180199">031-718-0199</a></p><p class="note" style="min-height:240px">AI 문의를 준비하고 있어요...</p></div>';}
  var g=gf(E);if(g&&!window.PNM_PENDING_MODE)g.style.display='none';
  E.addEventListener('click',function(ev){if(E.getAttribute('data-pnm-ready'))return;var b=ev.target.closest&&ev.target.closest('[data-mode]');if(!b||!E.contains(b))return;var m=b.getAttribute('data-mode');window.PNM_PENDING_MODE=m;
    [].forEach.call(E.querySelectorAll('[data-mode]'),function(x){x.setAttribute('aria-selected',x.getAttribute('data-mode')===m?'true':'false');});
    var g2=gf(E);if(g2){g2.style.display=m==='staff'?g2.getAttribute('data-pnm-disp'):'none';if(m==='staff'){var y=g2.getBoundingClientRect().top+pageYOffset-(hdr(E)+16);scrollTo(0,Math.max(0,y));}}},true);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',early);else early();
})();
