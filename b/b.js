/* Fun(cute) mode toggle + per-letter jitter. Theme CSS is scoped to .pnm-b on <body>. Default = basic. */
(function(){
  var KEY='pnm-mode', body=document.body;
  var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sel='.hero h1, .page-hd h1, .sec-h h2, .mani-h, .trio-big b, .h2, .pg-area-hd h2';
  var seed=7; function rnd(){seed=(seed*9301+49297)%233280;return seed/233280;}
  var io=null;
  function jitter(el){
    if(el.dataset.bj) return; el.dataset.bj=1; el.__o=el.innerHTML; el.__al=el.getAttribute('aria-label');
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
  function on(){
    if(window.__pnmFonts) window.__pnmFonts();
    body.classList.add('pnm-b'); seed=7;
    Array.prototype.forEach.call(body.querySelectorAll(sel),jitter);
    if(!calm && 'IntersectionObserver' in window){
      io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){Array.prototype.forEach.call(e.target.querySelectorAll('.b-j'),function(s,i){s.style.animationDelay=(i*0.035)+'s';});e.target.classList.add('b-pop');io.unobserve(e.target);}});},{threshold:.2});
      Array.prototype.forEach.call(body.querySelectorAll('[data-bj]'),function(el){io.observe(el);});
    }
  }
  function off(){
    body.classList.remove('pnm-b'); if(io){io.disconnect();io=null;}
    Array.prototype.forEach.call(body.querySelectorAll('[data-bj]'),function(el){
      if(el.__o!=null) el.innerHTML=el.__o;
      if(el.__al==null) el.removeAttribute('aria-label'); else el.setAttribute('aria-label',el.__al);
      delete el.dataset.bj; el.classList.remove('b-pop');
    });
  }
  var btns=document.querySelectorAll('.mode-t');
  function sync(c){Array.prototype.forEach.call(btns,function(b){b.setAttribute('aria-pressed',c?'true':'false');});}
  var cute=body.classList.contains('pnm-b');
  if(cute) on(); sync(cute);
  Array.prototype.forEach.call(btns,function(b){b.addEventListener('click',function(){
    cute=!cute; try{localStorage.setItem(KEY,cute?'cute':'basic');}catch(e){}
    if(cute) on(); else off(); sync(cute);
  });});
})();
