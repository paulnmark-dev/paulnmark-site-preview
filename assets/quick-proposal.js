/* Paul&Mark EN quick proposal: rule-based, runs only in the browser. No external API. 2026-12-12 */
(function(){
var root=document.getElementById('quick-proposal'); if(!root) return;
var BASE=root.getAttribute('data-base')||'';
var SITE='https://en.paulnmark.com/';
var AREAS={
 ai:{name:'AI',topic:'AI at work',program:'Generative AI for Work Innovation',prog:'c-ai-genai',
  kw:['ai','a.i','generative','chatgpt','gpt','copilot','agent','agents','automation','automate','digital','ax','dx','data','prompt','tool','tools','llm'],
  why:'AI tools are spreading faster than shared ways of working with them. When each person uses AI alone, individual speed goes up but the team does not always get better.',
  what:'How AI changes everyday work, which tasks to hand to AI and which to keep, and a few team rules for using AI well and safely.',
  practice:'participants redesign one real task of their own with AI',
  whatif:'Each person leaves with one task redesigned with AI, and the team agrees on how to share prompts, agents and results.'},
 plan:{name:'Planning & Delivery',topic:'planning and delivery',program:'4MAT Planning · Report Writing & Reporting Skills',prog:'c-plan-4mat',
  kw:['report','reports','reporting','planning','plan','proposal','proposals','presentation','presentations','present','slides','slide','ppt','powerpoint','speech','storytelling','story','writing','write','pitch','logic','message','delivery','persuade','persuasion'],
  why:'Good ideas get lost when the message is not clear. Leaders keep asking the same question: so what are you trying to say?',
  what:'Thinking habits that find the core message, a simple structure that puts the message first, and delivery that people can follow.',
  practice:'participants rebuild one real report, plan or presentation from their own work',
  whatif:'Each person applies the message-first structure to their next real report or presentation, with a one-page check sheet.'},
 teach:{name:'Teaching & Facilitation',topic:'teaching and learning design',program:'Teaching Methods (4MAT) · 4MAT Train-the-Trainer',prog:'c-teach-4mat',
  kw:['teach','teaching','teacher','teachers','trainer','trainers','instructor','instructors','facilitator','facilitation','facilitate','lecture','lectures','class','classes','curriculum','course','learning design','instructional','students','student','in-house trainer','educator','education','school'],
  why:'Content alone does not change people. How the learning is designed decides whether people remember and use it.',
  what:'The 4MAT cycle (Why, What, How, What if), how different learners take in information, and how to design a session that starts from the learner.',
  practice:'participants redesign one of their own lessons or sessions with the 4MAT cycle and try it out',
  whatif:'Each instructor or teacher runs one redesigned session in their real setting and brings it back for feedback.'},
 lead:{name:'Leadership',topic:'leadership',program:'Team Lead & Middle Manager Leadership',prog:'c-lead-team',
  kw:['leader','leaders','leadership','manager','managers','management','team lead','team leader','supervisor','supervisors','executive','executives','decision','decisions','delegation','delegate','promotion','promoted','new leader','middle manager','store manager','boss'],
  why:'Leaders are asked to get results and grow people at the same time, often without being shown how.',
  what:'How a leader sees people, information, results and the future as one picture, and the first questions new and middle leaders face.',
  practice:'leaders work on real situations from their own teams and practice the conversations they need to have',
  whatif:'Each leader picks one team situation, tries a new approach in the next two weeks, and shares what happened.'},
 coach:{name:'Coaching',topic:'coaching and feedback',program:'Feedback · Growth Mindset',prog:'c-coach-feedback',
  kw:['coach','coaching','feedback','mindset','motivation','motivate','stress','burnout','wellbeing','well-being','one-on-one','1:1','growth','resilience','confidence','question','questions','praise','recognition'],
  why:'People grow through conversations, but feedback often feels either too soft to help or too harsh to hear.',
  what:'Coaching questions, feedback that is clear without being harsh, and the mindset that leads to different actions in the same situation.',
  practice:'participants practice real feedback and coaching conversations in pairs and small groups',
  whatif:'Each person holds one real coaching or feedback conversation after the program and reflects on it with a simple guide.'},
 culture:{name:'Culture & Teams',topic:'team culture and communication',program:'4MAT Team Communication',prog:'c-cul-4mat',
  kw:['culture','team','teams','teamwork','collaboration','collaborate','silo','silos','conflict','conflicts','onboarding','new hire','new hires','newcomer','communication','communicate','trust','engagement','change','merger','values','vision','retention','relationship','relationships','generation','generations','mz','cross-cultural','global','diversity','alignment','organization development','team building','teambuilding'],
  why:'People in one team think and work differently. Without a shared language, those differences turn into friction instead of strength.',
  what:'How different people take in and process information, a shared language for those differences, and team agreements that people actually keep.',
  practice:'teams map their own working styles and turn one real stuck point into a conversation',
  whatif:'The team agrees on two or three working agreements and checks them together after a few weeks.'}
};
var FORMATS={
 talk:{label:'2-hour talk',how:function(a){return 'A 2-hour talk that follows the 4MAT cycle in one session: open with your situation, share one clear frame on '+a.topic+', try one short exercise, and close with one action each person will take.';}},
 half:{label:'Half day',how:function(a){return 'Half day (about 4 hours): 1) Why: participants name the situation in their own words. 2) What: the key ideas. 3) How: '+a.practice+'. 4) What if: each person plans one change for next week.';}},
 full:{label:'Full day',how:function(a){return 'Full day (about 8 hours): morning for the Why and What with your real cases, afternoon for the How, where '+a.practice+', then a What if session where teams commit to concrete next steps.';}},
 event:{label:'Full event incl. operations',how:function(a){return 'A full event designed and run with you: we plan the program around your goal, bring the trainers, and can take on the operations on the day, with sessions where '+a.practice+'. We will scope it together.';}},
 multi:{label:'Multi-session',how:function(a){return 'Several sessions over a few weeks: a short check of the current situation first, then sessions where '+a.practice+' with real work in between, and a final review of what changed.';}}
};
var PRICES={
 big:{talk:'KRW 2.8M to 4.2M',half:'KRW 2.8M to 4.2M',full:'KRW 3.2M to 4.8M',multi:null},
 msg:{multi:'Quoted by number of sessions, please contact us',pubOther:'Calculated under your institution\u2019s lecturer-fee rules, please contact us',school:'We will tailor this to your situation, please contact us'}
};
var EVENT_LINE='For a full event or if you want us to run the operations too, please contact us separately.';
function price(type,fmt){
 if(fmt==='event') return {event:true};
 if(type==='large'||type==='sme'){ return PRICES.big[fmt]?{range:PRICES.big[fmt]}:{text:PRICES.msg.multi}; }
 if(type==='public'){ return fmt==='talk'?{range:'KRW 0.7M to 2.0M',sub:'Top tier of Korean government lecturer-fee standards'}:{text:PRICES.msg.pubOther}; }
 if(type==='univ'){ return {range:'KRW 1M to 5M',bold:'Please contact us for an exact quote'}; }
 return {text:PRICES.msg.school};
}
function priceHtml(pr){
 var h='<div class="qp-price" data-slot="price-range"><small>Estimated budget · per session trainer fee, VAT excluded</small>';
 if(pr.event){ h+='<p class="qp-pt">'+EVENT_LINE+'</p><a class="btn sm qp-ctb" href="contact.html">Contact us \u2192</a></div>'; return h; }
 if(pr.range){ h+='<p class="qp-pr">'+pr.range+'</p>'+(pr.sub?'<p class="qp-ps">'+pr.sub+'</p>':'')+(pr.bold?'<p class="qp-pb"><b>'+pr.bold+'</b></p>':'')+'<p class="qp-pn2">VAT, diagnostics, materials and travel excluded. Estimated range; our team will confirm the exact quote.</p>'; }
 else { h+='<p class="qp-pt">'+pr.text+'</p>'; }
 h+='<p class="qp-pe">'+EVENT_LINE+'</p></div>'; return h;
}
function priceText(pr){ if(pr.event) return EVENT_LINE; return (pr.range?pr.range+(pr.sub?' ('+pr.sub+')':'')+(pr.bold?'. '+pr.bold:''):pr.text); }
var TYPES={large:'Large company',sme:'SME',public:'Public sector',univ:'University',school:'School / other'};
/* Case library: only cases already published on Paul&Mark sites (Programs page "Delivered for" lists and Insight articles). Client shown as initial + industry only. */
var CASES=[
 {client:'D Electronics',type:'large',area:['culture','ai'],kw:['ai','agent','agents','trust','culture','silo','silos','team'],challenge:'New silos that AI agents may create between the ways people work',did:'Started a new organizational culture project for the AI era',src:SITE+'article-008-business-ai-agents-trust-team.html',srcl:'Insight No.001'},
 {client:'S Group youth AI talent program',type:'univ',area:['teach','ai'],kw:['ai','youth','students','student','problem','curriculum','university','talent'],challenge:'Growing young talent who find and solve real-world problems in the AI era',did:'4MAT will be applied to the program\u2019s problem-solving curriculum',src:SITE+'article-009-university-sk-aigen-4mat.html',srcl:'Insight No.002'},
 {client:'S Semiconductor',type:'large',area:['ai'],kw:['ai','generative','chatgpt','partner','partners','tool'],challenge:'Using AI as a colleague, not a search box',did:'Generative AI basic course for employees and for partner companies',src:SITE+'programs.html#c-ai-genai',srcl:'Programs: Generative AI for Work Innovation'},
 {client:'S Electronics',type:'large',area:['ai','plan'],kw:['ai','ax','dx','mindset','design thinking','problem','innovation'],challenge:'A mindset for redefining problems in the AI era',did:'AX mindset and design thinking course',src:SITE+'programs.html#c-ai-ax',srcl:'Programs: AX Mindset & Design Thinking'},
 {client:'K Public Institute (health and welfare)',type:'public',area:['ai','teach'],kw:['ai','instructor','instructors','public','trainer','trainers'],challenge:'Developing the people who will teach AI',did:'Public AI instructor development course for the health and welfare sector',src:SITE+'programs.html#c-ai-ttt',srcl:'Programs: AI Instructor Development'},
 {client:'S Retail Group',type:'large',area:['plan'],kw:['report','reports','reporting','new hire','new hires','writing','delivery'],challenge:'One page that works for both the writer and the reader',did:'Report writing and reporting skills (delivery) course for new hires',src:SITE+'programs.html#c-plan-report',srcl:'Programs: Report Writing & Reporting Skills'},
 {client:'G Retail',type:'large',area:['plan'],kw:['speech','presentation','delivery','present','pitch'],challenge:'Speech people hear, presentations that move them',did:'Speech and delivery training',src:SITE+'programs.html#c-plan-speech',srcl:'Programs: Presentation Delivery'},
 {client:'S Telecom',type:'large',area:['teach'],kw:['trainer','trainers','in-house','instructor','instructors','4mat'],challenge:'Growing people who teach 4MAT inside the organisation',did:'4MAT in-house trainer development course',src:SITE+'programs.html#c-teach-ttt',srcl:'Programs: 4MAT Train-the-Trainer'},
 {client:'K National Science and Technology HR Institute',type:'public',area:['teach'],kw:['expert','experts','instructor','instructors','science','research','teach','teaching'],challenge:'Helping experts teach their field well',did:'Instructor development course for quantum information science experts',src:SITE+'programs.html#c-teach-expert',srcl:'Programs: Subject-Expert Instructor Development'},
 {client:'D University',type:'univ',area:['teach'],kw:['students','student','study','learning','university','college'],challenge:'Helping students learn how they learn',did:'Study methods talks, 3 sessions',src:SITE+'programs.html#c-aud-youth',srcl:'Programs: University & Youth Programs'},
 {client:'S Semiconductor',type:'large',area:['lead'],kw:['team lead','team leader','leader','leaders','manager','managers','leadership'],challenge:'Answering the first questions new team leads face',did:'Team leader leadership program, 17 cohorts',src:SITE+'programs.html#c-lead-team',srcl:'Programs: Team Lead & Middle Manager Leadership'},
 {client:'C Luxury Brand',type:'large',area:['lead'],kw:['store','stores','boutique','retail','frontline','manager','managers','sales'],challenge:'Leadership for managers who run stores and frontlines',did:'Boutique manager leadership fundamentals',src:SITE+'programs.html#c-lead-store',srcl:'Programs: Frontline Manager Leadership'},
 {client:'K Bank',type:'large',area:['coach'],kw:['mindset','new hire','new hires','growth','motivation','bank'],challenge:'The mindset that creates different actions in the same situation',did:'Mindset training for new employees',src:SITE+'programs.html#c-coach-mindset',srcl:'Programs: Growth Mindset'},
 {client:'A Semiconductor Equipment (Korea)',type:'large',area:['coach','plan'],kw:['speaker','speech','stage','presentation','event','coaching'],challenge:'One-to-one coaching for the person on stage',did:'Speaker coaching for an internal event',src:SITE+'programs.html#c-coach-speaker',srcl:'Programs: Speaker & Speech Coaching'},
 {client:'C Nonprofit',type:'school',area:['coach'],kw:['stress','burnout','wellbeing','well-being','care'],challenge:'Looking after yourself to work well for the long run',did:'Stress management program',src:SITE+'programs.html#c-coach-stress',srcl:'Programs: Stress Management'},
 {client:'K Energy Research Institute',type:'public',area:['culture'],kw:['communication','team','teams','research','different','4mat'],challenge:'How can people this different work together?',did:'4MAT team communication program',src:SITE+'programs.html#c-cul-4mat',srcl:'Programs: 4MAT Team Communication'},
 {client:'P Automotive (Korea)',type:'large',area:['culture','lead'],kw:['values','vision','alignment','executive','executives','culture'],challenge:'Looking in the same direction as the company',did:'Culture alignment training and an executive core values workshop',src:SITE+'programs.html#c-cul-vision',srcl:'Programs: Vision Alignment · Culture Alignment'},
 {client:'S Public Housing Corporation',type:'public',area:['culture'],kw:['department','departments','organization development','team','teams','public'],challenge:'Teams that diagnose and change themselves',did:'Department-level organisation development with 4MAT',src:SITE+'programs.html#c-cul-od',srcl:'Programs: Organisation Development Workshop'},
 {client:'S Electronics',type:'large',area:['culture','coach'],kw:['change','reskilling','new role','transition','mindset','restructuring'],challenge:'Not stalling in the face of change',did:'Change management mindset course for employees moving to new roles (reskilling)',src:SITE+'programs.html#c-cul-change',srcl:'Programs: Change Management Mindset'},
 {client:'S Semiconductor',type:'large',area:['culture'],kw:['onboarding','new hire','new hires','newcomer','newcomers','one team'],challenge:'From day one to one team',did:'New hire one-team project',src:SITE+'programs.html#c-aud-new',srcl:'Programs: New Hire & Onboarding Programs'},
 {client:'P District Office of Education',type:'school',area:['culture','coach'],kw:['school','students','student','praise','appreciation','dropout','relationship','relationships','youth'],challenge:'Relationships that bloom through appreciation',did:'Pieonada appreciation group program for dropout prevention (2025)',src:SITE+'programs.html#c-tw-pieonada',srcl:'Programs: Pieonada'}
];
function $(s){return root.querySelector(s);}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function norm(t){return ' '+String(t).toLowerCase().replace(/[^a-z0-9:\-\. ]+/g,' ').replace(/\s+/g,' ')+' ';}
function hits(text,kw){var n=0;for(var i=0;i<kw.length;i++){if(text.indexOf(' '+kw[i]+' ')>=0||(kw[i].length>4&&text.indexOf(kw[i])>=0))n++;}return n;}
function pickArea(text,type){var best='culture',bs=0,k;for(k in AREAS){var s=hits(text,AREAS[k].kw);if(s>bs){bs=s;best=k;}}if(bs===0){best=(type==='univ'||type==='school')?'teach':'culture';}return best;}
function pickCases(text,area,type){return CASES.map(function(c){var s=(c.area[0]===area?4:(c.area.indexOf(area)>=0?2:0))+(c.type===type?2:0)+hits(text,c.kw);return {c:c,s:s};}).filter(function(x){return x.s>=3;}).sort(function(a,b){return b.s-a.s;}).slice(0,2).map(function(x){return x.c;});}
function quote(t){t=String(t).replace(/\s+/g,' ').trim();return t.length>160?t.slice(0,157).replace(/\s+\S*$/,'')+'...':t;}
var last=null;
function validate(){
 var f=root.querySelector('form'),ok=true,first=null;
 var rules={org:function(v){return v.length>=2;},name:function(v){return v.length>=2;},email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);},phone:function(v){return v.replace(/\D/g,'').length>=8;},otype:function(v){return !!TYPES[v];},head:function(v){return /^\d{1,6}$/.test(v)&&+v>0;},fmt:function(v){return !!FORMATS[v];},challenge:function(v){return v.length>=10;}};
 Object.keys(rules).forEach(function(n){var el=f.elements[n],v=(el.value||'').trim(),good=rules[n](v);el.setAttribute('aria-invalid',good?'false':'true');var fld=el.closest('.qp-f');if(fld)fld.classList.toggle('qp-bad',!good);if(!good){ok=false;if(!first)first=el;}});
 var c=f.elements.consent;var cf=c.closest('.qp-consent');cf.classList.toggle('qp-bad',!c.checked);if(!c.checked){ok=false;if(!first)first=c;}
 $('.qp-err').hidden=ok; if(first)first.focus();
 return ok;
}
function generate(e){
 e.preventDefault(); if(!validate()) return;
 var f=root.querySelector('form'),d={};['org','name','email','phone','otype','head','fmt','challenge'].forEach(function(n){d[n]=f.elements[n].value.trim();});
 var text=norm(d.challenge),areaK=pickArea(text,d.otype),a=AREAS[areaK],fm=FORMATS[d.fmt],cases=pickCases(text,areaK,d.otype);
 var q=quote(d.challenge);
 var qq=/[.!?]$/.test(q)?q:q+'.';
 var p={why:'You wrote: \u201c'+qq+'\u201d '+a.why+' For about '+d.head+' people at '+d.org+', we would start from that situation, not from theory.',
  what:a.what, how:fm.how(a), whatif:a.whatif+' A short follow-up after the program checks what actually changed.',
  program:a.program, area:a.name, pdf:BASE+'assets/proposals/paulnmark-proposal-'+areaK+'.pdf', progUrl:'programs.html#'+a.prog, cases:cases, price:price(d.otype,d.fmt)};
 last={d:d,p:p};
 var h='<div class="qp-flow">'+
  '<div class="qp-step"><b>Why</b><p>'+esc(p.why)+'</p></div>'+
  '<div class="qp-step"><b>What</b><p>'+esc(p.what)+'</p></div>'+
  '<div class="qp-step"><b>How</b><p>'+esc(p.how)+'</p></div>'+
  '<div class="qp-step"><b>What if</b><p>'+esc(p.whatif)+'</p></div></div>'+
  '<div class="qp-prog"><small>Best-matching program · '+esc(p.area)+'</small><a class="qp-pn" href="'+p.progUrl+'">'+esc(p.program)+'</a><a class="qp-pdf" href="'+p.pdf+'" target="_blank" rel="noopener">View proposal (PDF, Korean)</a></div>'+
  priceHtml(p.price);
 if(cases.length){h+='<div class="qp-cases"><h3>Most similar case'+(cases.length>1?'s':'')+'</h3>'+cases.map(function(c){return '<div class="qp-case"><b>'+esc(c.client)+'</b><p><span>Challenge</span> '+esc(c.challenge)+'</p><p><span>What we did</span> '+esc(c.did)+'</p>'+(c.outcome?'<p><span>Outcome</span> '+esc(c.outcome)+'</p>':'')+'<a href="'+c.src+'" target="_blank" rel="noopener">Source: '+esc(c.srcl)+'</a></div>';}).join('')+'</div>';}
 h+='<div class="qp-send"><a class="btn qp-mail" href="'+mailto()+'">Send this as an inquiry \u2192</a><p class="qp-note">Auto-generated draft. Our team will follow up with a full proposal.</p></div>';
 var out=$('.qp-out'); out.innerHTML=h; out.hidden=false; out.scrollIntoView({behavior:'smooth',block:'start'});
}
function mailto(){
 var d=last.d,p=last.p;
 var lines=['Quick proposal inquiry from en.paulnmark.com','','Organization: '+d.org,'Name: '+d.name,'Email: '+d.email,'Phone: '+d.phone,'Organization type: '+TYPES[d.otype],'Headcount: '+d.head,'Format: '+FORMATS[d.fmt].label,'Consent: yes','','Challenge:',d.challenge,'','Auto-generated draft (4MAT):','Why: '+p.why,'What: '+p.what,'How: '+p.how,'What if: '+p.whatif,'Best-matching program: '+p.program+' ('+p.area+')','Estimated budget: '+priceText(p.price)];
 if(p.cases.length) lines.push('Similar cases: '+p.cases.map(function(c){return c.client+' ('+c.did+')';}).join('; '));
 var body=lines.join('\n'); if(body.length>1300){ lines=lines.filter(function(l){return l.indexOf('How: ')!==0&&l.indexOf('What: ')!==0;}); body=lines.join('\n'); } if(body.length>1300) body=body.slice(0,1297)+'...';
 return 'mailto:info@paulnmark.com?subject='+encodeURIComponent('Quick proposal: '+d.org+' ('+FORMATS[d.fmt].label+')')+'&body='+encodeURIComponent(body);
}
root.querySelector('form').addEventListener('submit',generate);
root.addEventListener('input',function(e){var fld=e.target.closest('.qp-f,.qp-consent');if(fld&&fld.classList.contains('qp-bad')){fld.classList.remove('qp-bad');}});
window.pnmQuickProposal={price:price,areas:AREAS,cases:CASES,pickArea:pickArea,pickCases:pickCases,norm:norm};
})();
