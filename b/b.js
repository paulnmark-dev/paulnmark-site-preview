/* B안: per-letter jitter for hand-lettered headlines. Scoped to .pnm-b. Accessible: original text kept in aria-label. */
(function(){
  var root=document.querySelector('.pnm-b'); if(!root) return;
  var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sel='.hero h1, .page-hd h1, .sec-h h2, .mani-h, .trio-big b, .h2, .pg-area-hd h2';
  var seed=7; function rnd(){seed=(seed*9301+49297)%233280;return seed/233280;}
  function jitter(el){
    if(el.dataset.bj) return; el.dataset.bj=1;
    var label=el.textContent.replace(/\s+/g,' ').trim(); el.setAttribute('aria-label',label);
    (function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var frag=document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(word){
            if(!word) return;
            if(/^\s+$/.test(word)){frag.appendChild(document.createTextNode(' '));return;}
            var w=document.createElement('span'); w.className='b-w'; w.setAttribute('aria-hidden','true');
            Array.from(word).forEach(function(ch){
              var s=document.createElement('span'); s.className='b-j'; s.textContent=ch;
              var r=(rnd()-.5)*(calm?6:14), y=(rnd()-.5)*(calm?3:8), k=1+(rnd()-.5)*.16;
              s.style.transform='translateY('+y.toFixed(1)+'px) rotate('+r.toFixed(1)+'deg) scale('+k.toFixed(2)+')';
              w.appendChild(s);
            });
            frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag,n);
        } else if(n.nodeType===1 && !/^(BR|IMG|SVG)$/i.test(n.tagName)) walk(n);
      });
    })(el);
  }
  Array.prototype.forEach.call(root.querySelectorAll(sel),jitter);
  if(!calm && 'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var js=e.target.querySelectorAll('.b-j');Array.prototype.forEach.call(js,function(s,i){s.style.animationDelay=(i*0.035)+'s';});e.target.classList.add('b-pop');io.unobserve(e.target);}});},{threshold:.2});
    Array.prototype.forEach.call(root.querySelectorAll('[data-bj]'),function(el){io.observe(el);});
  }
})();
