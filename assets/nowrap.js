/* Paul&Mark: keep short labels and titles on one line on desktop (shrink slightly instead of wrapping), Korean keep-all. 2026-12-12 */
(function(){
var css='body{word-break:keep-all;overflow-wrap:break-word}'+
 ':lang(ko),:lang(ko) *{word-break:keep-all;overflow-wrap:anywhere}'+
 '@media (min-width:769px){.hd .nav a,.hd nav a,.lang a,.hd .btn,.hd button{white-space:nowrap}}'+
 '@media (min-width:769px) and (max-width:1280px){.hd .nav,.hd nav{column-gap:clamp(12px,1.6vw,28px)}}';
var st=document.createElement('style');st.id='pnm-nowrap';st.textContent=css;(document.head||document.documentElement).appendChild(st);
var LABEL='.hd a,.nav a,.btn,button,.lang a,.kicker,.eyebrow,.chip,.tag,[class*="chip"],[class*="tag"],.pdf-btn,.ftf-slot,.meta,.sec-h a,small,label,[class*="badge"],[class*="pill"],.m-pdf,.tile h3,.tile h4,.tname,.tmeta,.sbadge,.badge,.ftags span,.tchips button,.tchips span,.seg button,.lab,.kind';
var TITLE='h2,h3,h4';
var touched=[];
function lines(e){var r=document.createRange();r.selectNodeContents(e);var tops=[],rs=r.getClientRects();for(var i=0;i<rs.length;i++){var b=rs[i];if(b.width<1||b.height<1)continue;var t=Math.round(b.top),dup=false;for(var j=0;j<tops.length;j++){if(Math.abs(tops[j]-t)<4){dup=true;break;}}if(!dup)tops.push(t);}return tops.length;}
function lh(e){var cs=getComputedStyle(e),v=parseFloat(cs.lineHeight);return isNaN(v)?parseFloat(cs.fontSize)*1.2:v;}
function wrapped(e){var h1=e.getBoundingClientRect().height,L=lh(e);if(h1<L*1.45)return false;var old=e.style.getPropertyValue('white-space'),pr=e.style.getPropertyPriority('white-space');e.style.setProperty('white-space','nowrap','important');var h2=e.getBoundingClientRect().height;if(old)e.style.setProperty('white-space',old,pr);else e.style.removeProperty('white-space');return h1-h2>L*0.5;}
function ancs(e){var a=[],p=e.parentElement;while(p&&p!==document.body&&a.length<10){a.push(p);p=p.parentElement;}a.push(document.documentElement);return a;}
function snap(e){var a=ancs(e);return {a:a,ov:a.map(function(x){return x.scrollWidth-x.clientWidth;}),bw:box(e).getBoundingClientRect().width,sib:sibW(e)};}
function sibW(e){var p=box(e).parentElement;if(!p)return [];return [].map.call(p.children,function(c){return Math.round(c.getBoundingClientRect().width);}).join(',');}
function broke(e,s){for(var i=0;i<s.a.length;i++){if(s.a[i].scrollWidth-s.a[i].clientWidth>s.ov[i]+1)return true;}if(Math.abs(box(e).getBoundingClientRect().width-s.bw)>1)return true;if(sibW(e)!==s.sib)return true;var r=e.getBoundingClientRect();if(r.right>document.documentElement.clientWidth+1)return true;return false;}
function box(e){var p=e.parentElement;while(p&&getComputedStyle(p).display.indexOf('inline')===0)p=p.parentElement;return p||document.body;}
function overflows(e){var cs=getComputedStyle(e);if(cs.display.indexOf('inline')!==0||cs.display==='inline-block'||cs.display==='inline-flex'){if(e.scrollWidth>e.clientWidth+1)return true;}var c=box(e),cr=c.getBoundingClientRect(),ccs=getComputedStyle(c),r=e.getBoundingClientRect();var right=cr.right-parseFloat(ccs.paddingRight||0)-parseFloat(ccs.borderRightWidth||0)+1;if(r.right>right)return true;if(c.scrollWidth>c.clientWidth+1)return true;return false;}
function reset(){for(var i=0;i<touched.length;i++){var e=touched[i];['white-space','font-size','text-wrap','letter-spacing'].forEach(function(p){e.style.removeProperty(p);});e.removeAttribute('data-nw');}touched=[];}
function candidates(){var out=[],seen=new Set();function add(list,max){for(var i=0;i<list.length;i++){var e=list[i];if(seen.has(e))continue;seen.add(e);if(!e.getClientRects().length)continue;var t=(e.textContent||'').replace(/\s+/g,' ').trim();if(!t||t.length>max)continue;if(e.querySelector('div,p,ul,ol,img,iframe,input,select,textarea'))continue;var kids=e.children;if(kids.length>=2){var allc=true;for(var k=0;k<kids.length;k++){if(!/^(BUTTON|A|SPAN)$/.test(kids[k].tagName)){allc=false;break;}}if(allc)continue;}if(e.closest('.m-home,footer,.ft,.b-ticker,[aria-hidden="true"]'))continue;out.push(e);}}
 add(document.querySelectorAll(LABEL),48);add(document.querySelectorAll(TITLE),40);return out;}
function fit(){reset();if(window.innerWidth<769)return;var list=candidates();
 for(var i=0;i<list.length;i++){try{one(list[i]);}catch(err){}}}
function one(e){if(!wrapped(e))return;var s=snap(e);touched.push(e);e.setAttribute('data-nw','1');var base=parseFloat(getComputedStyle(e).fontSize)||16;e.style.setProperty('white-space','nowrap','important');
  if(!overflows(e)&&!broke(e,s))return;var ls=parseFloat(getComputedStyle(e).letterSpacing)||0;if(ls>0.6){e.style.setProperty('letter-spacing','0.02em','important');if(!overflows(e)&&!broke(e,s))return;}var ok=false;for(var f=0.95;f>=0.69;f-=0.03){e.style.setProperty('font-size',(base*f).toFixed(2)+'px','important');if(!overflows(e)&&!broke(e,s)){ok=true;break;}}
  if(!ok){['white-space','font-size','letter-spacing'].forEach(function(p){e.style.removeProperty(p);});e.style.setProperty('text-wrap','balance');e.setAttribute('data-nw','wrap');}
}
var tmr=null;function later(){clearTimeout(tmr);tmr=setTimeout(fit,120);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();
window.addEventListener('load',later);window.addEventListener('resize',later);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);
try{new MutationObserver(later).observe(document.documentElement,{attributes:true,attributeFilter:['class']});}catch(e){}
function watchBody(){try{new MutationObserver(later).observe(document.body,{childList:true,subtree:true});}catch(e){}}
if(document.body)watchBody();else document.addEventListener('DOMContentLoaded',watchBody);
window.pnmNowrapFit=fit;
})();
