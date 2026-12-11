/* Paul&Mark fun mode + KO/EN switch v1.4 (2026-12-11). One snippet for imweb Header code, en.paulnmark.com and preview.
   Theme layer only: no letter splitting, no heading font change, no width change. Scope: html.pnm-fun + .pnm-root (whole page on en/preview). */
(function(){
if(window.__pnmFunV1)return;window.__pnmFunV1=1;
var d=document,H=d.documentElement,KEY='pnm-fun',host=location.hostname;
var isEN=/^en\./.test(host), isKO=!isEN&&/(^|\.)paulnmark\.com$/.test(host);
var en=isEN||(!isKO&&(H.lang||'').slice(0,2)==='en');
if(!isKO)H.classList.add('pnm-whole');
var on=false;try{on=localStorage.getItem(KEY)==='1'}catch(e){}
/* ---- language map (KO imweb slug <-> en.paulnmark.com file) ---- */
var EN_BASE='https://en.paulnmark.com/',KO_BASE='https://paulnmark.com/';
var A={"008":"article-008-business-ai-agents-trust-team.html","009":"article-009-university-sk-aigen-4mat.html","010":"article-010-youth-age-of-criminal-responsibility.html","007":"article-007-youth-same-vote-two-stories.html","001":"article-001-global-hr-gallup-manager-engagement.html","002":"article-002-korea-hr-ai-budget-back-to-classroom.html","003":"article-003-k12-finland-essays-back-in-class.html","004":"article-004-global-hr-board-ai-employee-trust.html","005":"article-005-k12-harvard-ai-guidance-by-age.html","006":"article-006-korea-hr-ai-training-starts-with-real-work.html","kedi":"article-kedi-students.html"};
var K2E={'':'','new-home':'','new-programs':'programs.html','new-instructors':'instructors.html','new-learning-path':'learning-path.html','new-about':'about.html','new-contact':'contact.html','new-insights':'insights.html','new-global':'about.html#global','new-books':'books.html','aboutus':'about.html','trainer':'instructors.html','contents':'programs.html','contacts':'contact.html','news':'news.html','64':'learning-path.html'};
for(var k in A)K2E['new-insight-'+k]=A[k];
var E2K={'':'','index.html':'','programs.html':'new-programs','instructors.html':'new-instructors','learning-path.html':'new-learning-path','about.html':'new-about','contact.html':'new-contact','insights.html':'new-insights','global.html':'new-about#global','books.html':'new-books','news.html':'news','consulting.html':'','studio.html':''};
for(var k2 in A)E2K[A[k2]]=(k2==='kedi'?'new-insights':'new-insight-'+k2);
function seg(){return decodeURIComponent(location.pathname.replace(/\/+$/,'').split('/').pop()||'')}
function enUrl(){var s=seg();return EN_BASE+(K2E.hasOwnProperty(s)?K2E[s]:'')}  /* shop and other pages -> EN home */
function koUrl(){var s=seg();return KO_BASE+(E2K.hasOwnProperty(s)?E2K[s]:'')}
window.pnmLang={K2E:K2E,E2K:E2K,enUrl:enUrl,koUrl:koUrl};
/* ---- theme CSS ---- */
var S='html.pnm-fun :is(.pnm-root,html.pnm-whole>body) ';
var star="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M20 3l4.6 11 11.9.9-9.1 7.7 2.9 11.6L20 27.9 9.7 34.2l2.9-11.6L3.5 14.9l11.9-.9z' fill='%23ffd43b' stroke='%2315131a' stroke-width='2' stroke-linejoin='round'/%3E%3C/svg%3E\")";
var squig="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 20'%3E%3Cpath d='M3 12c9-10 15 8 24 0s15-8 24 0 15 8 24 0 9-6 12-4' fill='none' stroke='%23ff6f9c' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E\")";
var heart="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 36'%3E%3Cpath d='M20 33S4 23 4 12a8 8 0 0116-3 8 8 0 0116 3c0 11-16 21-16 21z' fill='%23ffd6e3' stroke='%235b34d1' stroke-width='2.5' stroke-linejoin='round'/%3E%3C/svg%3E\")";
var css=[
'.pnm-fun-t{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:999px;border:1px solid #e4e1dc;background:#fff;color:#141414;font:600 13px/1 Inter,Pretendard,"Noto Sans KR",system-ui,sans-serif;letter-spacing:0;cursor:pointer;white-space:nowrap;flex:none;transition:background .2s,color .2s}',
'.pnm-fun-t .st{color:#e0a800;font-size:14px;line-height:1}.pnm-fun-t:hover{border-color:#ff6f9c}',
'.pnm-fun-t[aria-pressed=true]{background:#ff6f9c;border-color:#ff6f9c;color:#fff}.pnm-fun-t[aria-pressed=true] .st{color:#fff}',
'.pnm-fun-dock{position:fixed;left:12px;bottom:12px;z-index:2147483000;display:flex;gap:6px;align-items:center}',
'.pnm-fun-dock .pnm-fun-t,.pnm-fun-dock .pnm-lang-a{box-shadow:0 4px 14px rgba(0,0,0,.14)}',
'.pnm-lang-a{display:inline-flex;align-items:center;height:30px;padding:0 12px;border-radius:999px;border:1px solid #e4e1dc;background:#fff;color:#141414!important;font:700 13px/1 Inter,Pretendard,system-ui,sans-serif;text-decoration:none!important;white-space:nowrap}',
'.pnm-fun-t.cmp{padding:0;width:32px;justify-content:center}.pnm-fun-t.cmp .lbl{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
'.nav .pnm-fun-t{align-self:flex-start;margin:10px 0 4px}',
'@media (max-width:680px){.pnm-fun-dock{left:auto;right:10px;bottom:10px}.pnm-fun-dock .pnm-fun-t{padding:0;width:30px;justify-content:center}.pnm-fun-dock .pnm-fun-t .lbl{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.pnm-fun-dock .pnm-lang-a{padding:0 9px}}',
/* theme */
'html.pnm-fun.pnm-whole body,html.pnm-fun .pnm-root{background:#fff8ee}',
S+'{--paper:#fff0d9;--line:#f1dcc0}',
S+'.hd{background:#fff8ee;border-bottom:2px dashed #ff9cbc}'+S+'.nav,'+S+'.nav-more-m{background:#fff8ee}'+S+'.nav a{color:#3a2a5c}'+S+'.nav a.on,'+S+'.nav a:hover{color:#ff4f86}'+S+'.hd .lang{border-color:#5b34d1;border-radius:999px;overflow:hidden}'+S+'.hd .lang a{color:#5b34d1}'+S+'.hd .lang a.on{background:#5b34d1;color:#fff}'+S+'.menu-t{color:#5b34d1}',
S+'.nav a:hover,'+S+'.nav-more-m a:hover{color:#ff4f86}',
S+'.hero,'+S+'.page-hd{background-color:#fff0d9;background-image:'+star+','+squig+';background-repeat:no-repeat;background-size:46px 46px,88px 20px;background-position:right 5% top 22px,left 4% bottom 18px}',
S+'.sec.paper{background-color:#fff0d9;background-image:'+heart+';background-repeat:no-repeat;background-size:34px 31px;background-position:right 4% top 26px}',
S+'.eyebrow,'+S+'.kicker,'+S+'.cl-ey,'+S+'.pg-concept{font-family:Gaegu,"Gamja Flower",Pretendard,"Noto Sans KR",sans-serif;font-weight:700;font-size:1.32em;letter-spacing:0;text-transform:none;line-height:1.2;color:#5b34d1}',
S+'.eyebrow::before,'+S+'.kicker::before{content:"\\2726";display:inline;margin-right:.3em;color:#ff6f9c;font-family:system-ui,sans-serif;font-size:.8em}',
S+'.sec:nth-of-type(3n+2) .eyebrow{color:#1f9d57}'+S+'.sec:nth-of-type(3n) .eyebrow{color:#e8507f}',
S+'.btn{border-radius:999px;background:#ff6f9c;color:#fff}'+S+'.btn:hover{background:#e8507f;animation:pnmWiggle .45s ease}',
S+'.btn.ghost{background:transparent;color:#15131a;border-style:dashed;border-color:#5b34d1}'+S+'.btn.ghost:hover{background:#5b34d1;color:#fff}',
S+'.pdf-btn,'+S+'.hub-tabs button,'+S+'.pg-jump a,'+S+'.form input,'+S+'.form select,'+S+'.form textarea{border-radius:14px}',
S+'.pdf-btn:hover,'+S+'.hub-tabs button:hover,'+S+'.pg-jump a:hover{animation:pnmWiggle .45s ease}',
S+'.lang{border-color:#f1dcc0;background:#fff}'+S+'.lang a.on{background:#5b34d1}',
S+'.thumb,'+S+'.yt,'+S+'.bk-img,'+S+'.hc-ph,'+S+'.short{border-radius:18px;overflow:hidden}',
S+'.hero-issue,'+S+'.pg-card,'+S+'.pg-diag li,'+S+'.lp-n,'+S+'.lp-main>div:last-child,'+S+'.pg-themes li,'+S+'.lv-steps li,'+S+'.pg-books a,'+S+'.ext4,'+S+'.keynum,'+S+'.pub-note,'+S+'.lbc,'+S+'.pb,'+S+'.sol .tags span{border-radius:18px;box-shadow:4px 4px 0 #ffd6e3}',
S+'.pg-card:hover,'+S+'.lbc:hover,'+S+'.pg-books a:hover{box-shadow:4px 4px 0 #ffd43b}',
S+'.list-row{border-radius:14px;transition:background .2s,box-shadow .2s}'+S+'.list-row:hover{background:#fff1b8;box-shadow:0 0 0 10px #fff1b8}',
S+'.ft{background-color:#2b2140;background-image:radial-gradient(rgba(255,212,59,.18) 1.5px,transparent 1.6px);background-size:26px 26px}',
'@keyframes pnmWiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-2deg)}50%{transform:rotate(1.6deg)}75%{transform:rotate(-1deg)}}',
'@media (prefers-reduced-motion:reduce){'+S+'.btn:hover,'+S+'.pdf-btn:hover,'+S+'.hub-tabs button:hover,'+S+'.pg-jump a:hover{animation:none}}'
].join('\n');
function addCss(){if(d.getElementById('pnm-fun-css'))return;var s=d.createElement('style');s.id='pnm-fun-css';s.textContent=css;(d.head||H).appendChild(s)}
function addFont(){if(d.getElementById('pnm-fun-font'))return;var l=d.createElement('link');l.id='pnm-fun-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&display=swap';(d.head||H).appendChild(l)}
addCss();
function apply(v){on=v;H.classList.toggle('pnm-fun',v);if(v)addFont();try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}
 var bs=d.querySelectorAll('.pnm-fun-t');for(var i=0;i<bs.length;i++)bs[i].setAttribute('aria-pressed',v?'true':'false')}
if(on){H.classList.add('pnm-fun');addFont()}
function mkBtn(){var b=d.createElement('button');b.type='button';b.className='pnm-fun-t';b.setAttribute('aria-pressed',on?'true':'false');
 var t=en?'Fun mode':'\uADC0\uC5EC\uC6C0 \uBAA8\uB4DC';b.title=t;b.setAttribute('aria-label',t);
 b.innerHTML='<span class="st" aria-hidden="true">\u2605</span><span class="lbl">'+t+'</span>';b.addEventListener('click',function(){apply(!on)});return b}
function mount(){
 if(d.querySelector('.pnm-fun-t'))return;
 var slot=d.getElementById('pnm-fun-slot'), hr=d.querySelector('.hd .hd-r');
 if(slot){slot.appendChild(mkBtn())}
 else if(hr){var lg=hr.querySelector('.lang'),hb=mkBtn(),nav=d.querySelector('.hd .nav'),mt=d.querySelector('.hd .menu-t');var w=d.querySelector('.hd .wrap'),tm,mq=window.matchMedia('(max-width:1299px)');var ov=function(){return w&&w.scrollWidth>w.clientWidth+1};var fit=function(){var mob=!!mt&&mq.matches;hb.classList.remove('cmp');if(mob&&nav){if(hb.parentNode!==nav)nav.appendChild(hb);return}if(hb.parentNode!==hr)hr.insertBefore(hb,lg?lg.nextSibling:hr.firstChild);if(ov())hb.classList.add('cmp')};hr.insertBefore(hb,lg?lg.nextSibling:hr.firstChild);fit();window.addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(fit,100)});if(mq.addEventListener)mq.addEventListener('change',fit);window.addEventListener('load',fit);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit)}
 else{var dk=d.createElement('div');dk.className='pnm-fun-dock';dk.appendChild(mkBtn());(slot=dk);d.body.appendChild(dk)}
 if(isKO){ /* imweb Korean pages: add EN link */
  var a=d.createElement('a');a.className='pnm-lang-a';a.href=enUrl();a.hreflang='en';a.lang='en';a.textContent='EN';a.title='English';
  var dock=d.querySelector('.pnm-fun-dock');(d.getElementById('pnm-fun-slot')||dock).appendChild(a);
 }
 if(isEN){ /* en.paulnmark.com: KO links to matching paulnmark.com page */
  var ks=d.querySelectorAll('.lang a');for(var j=0;j<ks.length;j++){if(/^KO$/.test(ks[j].textContent.trim()))ks[j].href=koUrl()}
 }
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',mount);else mount();
})();