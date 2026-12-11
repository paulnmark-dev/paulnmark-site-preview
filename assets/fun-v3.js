/* Paul&Mark fun mode v3 font loader · 2026-12-11 · DRAFT, not installed.
   Loads the OFL Google Fonts only while html has class "pnm-fun" (set by the v1 toggle).
   KO: Bagel Fat One (BamBam emphasis, has Hangul), East Sea Dokdo (Korean marker headings), Permanent Marker (Latin marker), Zilla Slab (calm labels).
   EN: Bagel Fat One, Permanent Marker, East Sea Dokdo (Korean lines), Zilla Slab. No DOM text changes. */
(function(){
if(window.__pnmFunV3)return;window.__pnmFunV3=1;
var d=document,H=d.documentElement;
var EN=/^en\./.test(location.hostname)||(H.lang||'').slice(0,2)==='en';
var URL=EN?"https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=East+Sea+Dokdo&family=Permanent+Marker&family=Zilla+Slab:ital,wght@0,400;0,500;0,600;1,400&display=swap":"https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=East+Sea+Dokdo&family=Permanent+Marker&family=Zilla+Slab:wght@400;500;600&display=swap";
function load(){if(!H.classList.contains('pnm-fun')||d.getElementById('pnm-fun-v3-font'))return;
 var p=d.createElement('link');p.rel='preconnect';p.href='https://fonts.gstatic.com';p.crossOrigin='';(d.head||H).appendChild(p);
 var l=d.createElement('link');l.id='pnm-fun-v3-font';l.rel='stylesheet';l.href=URL;(d.head||H).appendChild(l)}
load();
if(window.MutationObserver)new MutationObserver(load).observe(H,{attributes:true,attributeFilter:['class']});
})();
