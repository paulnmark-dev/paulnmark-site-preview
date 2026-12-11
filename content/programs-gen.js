// Generator: builds programs.html, global.html, learning-path.html, books.html (ko/en) and updates nav on all pages.
// Usage in REPL: eval(data) ; eval(this) ; await GEN(fs, root)
var AREAS = [
 {id:'ai', ko:'AI', en:'AI',
  hk:'AI를 쓰는 법보다, AI 에이전트와 함께 일하는 법', he:'Beyond using AI: learning to work alongside AI agents',
  pk:'AI가 스스로 일을 나눠 맡는 AI 에이전트의 시대가 왔습니다. AI를 검색창처럼 쓰는 팀과 에이전트와 함께 일의 방식을 다시 짜는 팀의 차이는 점점 벌어집니다. 폴앤마크는 AI를 소비하는 도구가 아니라 사고방식을 이해하고 현업의 문제를 함께 푸는 동료로 다룹니다. 교육이 끝나면 각자 자기 업무에 맞춘 프롬프트와 작업 흐름을 손에 쥐고 돌아갑니다.',
  pe:'AI agents that take on parts of the work by themselves are here. The gap between teams that use AI like a search box and teams that redesign their work alongside agents keeps growing. We treat AI not as a tool to consume but as a colleague whose way of thinking you understand and who helps solve real problems. Participants leave with prompts and workflows built for their own jobs.',
  bk:[]},
 {id:'plan', ko:'기획력', en:'Planning & Delivery',
  hk:'"그래서 하고 싶은 말이 뭔데?"에 답하는 힘', he:'"So what are you trying to say?" Answering that question',
  pk:'아무리 좋은 아이디어도 상대의 머리와 마음에 닿는 구조가 없으면 통하지 않습니다. 폴앤마크는 기획, 보고, 문서, 발표를 4MAT의 네 질문, 왜·무엇·어떻게·만약에 하나로 연결합니다. 실습 재료는 참여자가 지금 쓰고 있는 실제 기획서와 보고서입니다.',
  pe:'Even a great idea fails if it lacks a structure that reaches both the head and the heart. We connect planning, reporting, slides and presentations through the four 4MAT questions: Why, What, How and If. Practice uses the real plans and reports participants are working on.',
  xk:{t:'『기획의 정석』 속 폴앤마크', p:'기획 분야의 스테디셀러 『기획의 정석』(박신영, 세종서적)에는 폴앤마크의 이야기가 소개되어 있습니다. 박신영 저자는 당시 폴앤마크 연구소장이었고, 책 속 기획 방식은 4MAT을 바탕으로 만들었습니다. 폴앤마크의 기획력 과정은 그 뿌리에서 출발합니다.'},
  xe:{t:'Paul&Mark inside "The Fundamentals of Planning"', p:'Paul&Mark\'s story is featured in the long-selling Korean planning book 기획의 정석 (The Fundamentals of Planning) by Park Shin-young (Sejong Books). Park was then head of the Paul&Mark research lab, and the book\'s planning method was built on 4MAT. Our planning programs grow from the same roots.'},
  bk:['planning','nugu']},
 {id:'teach', ko:'교수법', en:'Teaching & Facilitation',
  hk:'무엇을 전달할까에서, 어떻게 배우게 할까로', he:'From what to deliver, to how people learn',
  pk:'무엇을 전달하는지가 중요하던 시대를 지나 어떻게 전달하는지가 중요한 시대가 되었습니다. 폴앤마크는 뇌가 배우는 순서대로 설계한 4MAT 교수법으로 사내강사, 교사, 퍼실리테이터를 훈련합니다. 자기 이야기로 시작하고, 반복 연습하고, 자기 강의안을 직접 바꿔 보는 것이 핵심입니다.',
  pe:'We have moved from an age that valued what is delivered to one that values how it is delivered. We train in-house instructors, teachers and facilitators with 4MAT, a method designed around the way the brain learns. The core is starting with your own story, practising repeatedly and rewriting your own lesson plan.',
  xk:{t:'변하지 않는 힘, 강의력', p:'최재웅 대표는 『강의력: 비전을 실현하는 힘』, 『수업의 신』, 『누구나 강연할 수 있다』를 쓰고, 버니스 매카시의 『4MAT 강의법』을 우리말로 옮겼습니다. 기업 강사와 학교 선생님을 코칭하며 쌓은 강의법이 이 분야 모든 과정의 바탕입니다.'},
  xe:{t:'The power that never changes: teaching', p:'Jaewoong Choi wrote Lecture Power (Gang-ui-ryeok), Su-eop-ui Sin (The God of Teaching) and Anyone Can Give a Talk, and translated Bernice McCarthy\'s 4MAT teaching book into Korean. The teaching method he built coaching corporate instructors and school teachers underpins every program in this area.'},
  bk:['gangui','sueop','nugu','4matteach','learn4mat','genius','love5']},
 {id:'lead', ko:'리더십', en:'Leadership',
  hk:'혼자 이끄는 리더에서, 함께 결정하는 팀으로', he:'From a leader who decides alone, to a team that decides together',
  pk:'리더 한 사람의 답보다 팀이 함께 만든 결정이 더 오래 갑니다. 폴앤마크의 리더십 과정은 스웨덴 조직문화에서 온 바이킹식 토의와 공동 리더(Co-leader) 관점, 4MAT 리더십 진단(LBI)을 바탕으로 리더가 사람, 정보, 성과, 미래를 한 그림으로 보게 돕습니다.',
  pe:'Decisions made together outlast the answer of a single leader. Our leadership programs build on Viking-style dialogue from Swedish work culture, the co-leader perspective and the 4MAT Leadership Behavior Inventory (LBI), helping leaders see people, information, results and the future as one picture.',
  bk:['choice','nextculture']},
 {id:'coach', ko:'코칭', en:'Coaching',
  hk:'지위로 이끄는 리더에서, 질문으로 깨우는 리더로', he:'From leading by position, to awakening people with questions',
  pk:'질문의 시대입니다. 사람을 움직이는 힘은 지위에서 질문으로 옮겨 가고 있습니다. 답을 정해 주는 리더보다, 좋은 질문으로 스스로 답을 찾게 하는 리더가 조직을 더 멀리 데려갑니다. 폴앤마크의 코칭은 한 사람 안에 잠들어 있는 가능성을 질문으로 깨우는 일입니다. 질문, 경청, 피드백을 실습으로 몸에 익히고, 한 번의 교육이 아니라 지속적인 관리와 피드백으로 이어지게 설계합니다.',
  pe:'This is the age of questions. The power to move people is shifting from position to questions. Leaders who help people find their own answers through good questions take organisations further than leaders who hand out answers. Our coaching is about waking the potential asleep inside each person through questions. Participants practise questioning, listening and feedback, and the work continues through ongoing follow-up rather than a single session.',
  lv:true,
  bk:['sangdam']},
 {id:'culture', ko:'조직문화', en:'Culture & Teams',
  hk:'서로 틀린 게 아니라, 다르게 말하고 있을 뿐', he:'Not wrong, just speaking differently',
  pk:'팀장과 팀원, 선배와 신입이 서로 틀린 말을 하는 것이 아니라 다르게 말하고 있다는 것을 이해하는 순간 팀은 달라집니다. 잘 돌아가는 팀의 조건은 결국 대화입니다. 폴앤마크는 POCA 진단으로 문화를 보고, 4MAT, Smooth Team, Well-Functioning Group 같은 대화 도구로 팀이 직접 일하는 방식을 합의하게 합니다.',
  pe:'A team changes the moment people see that colleagues are not saying the wrong thing, just saying it differently. In the end, a well-functioning team depends on dialogue. We read culture with the POCA diagnostic, then use dialogue tools such as 4MAT, Smooth Team and Well-Functioning Group so teams agree on how they work.',
  xk:{t:'『Next Culture』의 세 가지 주제',p:'폴앤마크가 쓴 『Next Culture』는 한국, 미국, 북유럽의 조직과 교육 현장을 살펴 대한민국 조직문화의 미래를 이야기합니다. 조직문화 과정은 이 책의 세 주제, 다양성과 대화와 성과를 따라 설계합니다. 피어나다, 마음이발소 같은 교육 도구 워크숍도 함께 운영합니다.'},
  xe:{t:'Three themes from Next Culture',p:'Our book Next Culture looks at organisations and classrooms in Korea, the US and the Nordics to describe the future of Korean work culture. Our culture programs follow its three themes: diversity, dialogue and performance, and pair with tool workshops such as Pieonada and Maeum Ibalso.'},
  th:[['다양성','Diversity','다름을 조직의 힘으로','Turning difference into strength'],['대화','Dialogue','모든 변화의 출발점','Where every change begins'],['성과','Performance','대화가 결과로 이어지게','Dialogue that leads to results']],
  bk:['nextculture']}
];
// Books by Paul&Mark people (verified: yes24 author 295450, ridibooks author 27421, chhouse 강의력 listing, paulnmark.com/trainer_paul, millie 기획의 정석)
var SS='https://smartstore.naver.com/paulnmark/products/';
var PDFN={ai:['AI','AI'],plan:['기획력','Planning'],teach:['교수법','Teaching'],lead:['리더십','Leadership'],coach:['코칭','Coaching'],culture:['조직문화','Culture']};
var PDFLINE=function(lang,id){var n=PDFN[id];if(!n)return '';return '<p class="pdf-line"><a class="pdf-btn" href="https://paulnmark-dev.github.io/paulnmark-site-preview/assets/proposals/paulnmark-proposal-'+id+'.pdf" target="_blank" rel="noopener" download>'+(lang==='ko'?n[0]+' 기본 제안서 받기 (PDF)':n[1]+' proposal (PDF, Korean)')+'</a></p>';};
var PICBOOK=function(lang){return lang==="ko"?"<section class=\"sec bk-group\" id=\"picture\"><div class=\"wrap\"><div class=\"sec-h\"><div><div class=\"eyebrow\">그림책·동화</div><h2 class=\"h2\">아이들을 위해 쓴 책</h2></div></div><div class=\"bk-grid au-grid\"><article class=\"bk au\"><div class=\"bk-img\"><span class=\"bk-badge\">품절</span><img loading=\"lazy\" decoding=\"async\" width=\"400\" height=\"400\" src=\"../assets/books/choco.svg\" alt=\"『안녕, 초코』 제목 이미지\"></div><p class=\"au-tag\">그림책</p><h3>『안녕, 초코』</h3><p>최재웅·강성일 글 · 이보람 그림 · 폴앤마크 · 2021 · 품절</p><p>양장 그림책, 부록 「초코를 부탁해」</p><a class=\"btn sm ghost\" href=\"https://www.yes24.com/product/goods/104473618\" target=\"_blank\" rel=\"noopener\">책 정보 보기</a></article></div></div></section>":"<section class=\"sec bk-group\" id=\"picture\"><div class=\"wrap\"><div class=\"sec-h\"><div><div class=\"eyebrow\">Picture books</div><h2 class=\"h2\">A book for children</h2></div></div><div class=\"bk-grid au-grid\"><article class=\"bk au\"><div class=\"bk-img\"><span class=\"bk-badge\">Out of print</span><img loading=\"lazy\" decoding=\"async\" width=\"400\" height=\"400\" src=\"../assets/books/choco.svg\" alt=\"Hello, Choco title image\"></div><p class=\"au-tag\">Picture book</p><h3>Hello, Choco (picture book, in Korean)</h3><p>Text by Jaewoong Choi and Kang Seong-il · illustrated by Lee Bo-ram · Paul&amp;Mark · 2021 · out of print</p><p>Hardcover picture book with the insert “Please Take Care of Choco”</p><a class=\"btn sm ghost\" href=\"https://www.yes24.com/product/goods/104473618\" target=\"_blank\" rel=\"noopener\">Book details</a></article></div></div></section>";};
var ABOOKS = {
 gangui:{k:'강의력: 비전을 실현하는 힘',e:'Lecture Power (Gang-ui-ryeok): The Power to Realize a Vision',ak:'최재웅 지음 · 엔트리 2013 · 폴앤마크 재출간',ae:'By Jaewoong Choi · Entry, 2013 · reissued by Paul&Mark · in Korean',url:SS+'9916153830',own:1},
 sueop:{k:'수업의 신',e:'Su-eop-ui Sin (The God of Teaching)',ak:'최재웅 지음',ae:'By Jaewoong Choi',url:SS+'13516811049',own:1},
 nugu:{k:'누구나 강연할 수 있다',e:'Anyone Can Give a Talk',ak:'최재웅 지음 · 헬로월드',ae:'By Jaewoong Choi · Hello World',url:'https://ridibooks.com/author/27421',own:1},
 sangdam:{k:'상담의 기술',e:'The Art of Counselling',ak:'최재웅·우명훈 지음 · 헬로월드',ae:'By Jaewoong Choi and Woo Myung-hoon · Hello World',nk:'한 사람의 인생을 바꾸는 코칭의 법칙',ne:'Coaching principles that change a life',url:'https://ridibooks.com/author/27421',own:1},
 '4matteach':{k:'4MAT 강의법',e:'4MAT Teaching',ak:'버니스 매카시 지음 · 최재웅 옮김',ae:'By Bernice McCarthy · translated by Jaewoong Choi',url:SS+'9901634016',own:1},
 learn4mat:{k:'학습을 바꾸는 4MAT',e:'Learning about Learning (4MAT)',ak:'버니스 매카시·최재웅 공저 · LTM 진단 코드 포함',ae:'By Bernice McCarthy and Jaewoong Choi · includes LTM code',url:SS+'9917493338',own:1},
 genius:{k:'천재는 어떻게 만들어지는가',e:'How Geniuses Are Made',ak:'바비 드포터 지음 · 최재웅 엮음 · 엔트리(메가스터디북스) · 2014',ae:'By Bobbi DePorter · edited by Jaewoong Choi · Entry (Megastudy Books) · 2014',url:'https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=38453616',own:1},
 love5:{k:'행복한 교실을 만드는 5가지 사랑의 언어',e:'The 5 Love Languages for a Happy Classroom',ak:'게리 채프먼·D. M. 프리드 지음 · 최재웅 옮김 · 생명의말씀사 · 2015',ae:'By Gary Chapman and D. M. Freed · translated by Jaewoong Choi · Word of Life Press · 2015',url:'https://product.kyobobook.co.kr/detail/S000000411979',own:1},
 teen5:{k:'청소년이 알아야 할 5가지 사랑의 언어',e:'A Teen\'s Guide to the 5 Love Languages',ak:'게리 채프먼·페이지 헤일리 드리가스 지음 · 최재웅 옮김 · 생명의말씀사',ae:'By Gary Chapman and Paige Haley Drygas · translated by Jaewoong Choi · Word of Life Press',url:'https://product.kyobobook.co.kr/detail/S000000414077',own:1},
 couplewb:{k:'행복한 부부를 위한 5가지 사랑의 언어 워크북',e:'The 5 Love Languages Workbook for Happy Couples',ak:'게리 채프먼 원저 · 최재웅·박지웅·우명훈 공저 · 생명의말씀사 · 2021',ae:'Based on Gary Chapman · co-authored by Jaewoong Choi, Park Ji-woong and Woo Myung-hoon · Word of Life Press · 2021',url:'https://www.yes24.com/product/goods/102726877',own:1},
 lovewb:{k:'행복한 교실을 위한 5가지 사랑의 언어 워크북',e:'The 5 Love Languages Workbook for a Happy Classroom',ak:'우명훈 지음 · 게리 채프먼 원저 · 생명의말씀사 · 2020 · 현재 품절',ae:'By Woo Myung-hoon · based on Gary Chapman · Word of Life Press · 2020 · currently out of print',url:'https://www.yes24.com/product/goods/91219531',own:0},
 choice:{k:'선택',e:'The Choice Is Yours',ak:'존 맥스웰 지음 · 최재웅 옮김 · 원서 The Choice Is Yours · 생명의말씀사 · 2008 · 절판',ae:'By John C. Maxwell · Korean edition, translated by Jaewoong Choi · Word of Life Press · 2008 · out of print',url:'https://product.kyobobook.co.kr/detail/S000000412980',own:1,op:1},
 nextculture:{k:'Next Culture 넥스트 컬처',e:'Next Culture',ak:'최재웅 지음 · 폴앤마크',ae:'By Jaewoong Choi · Paul&Mark',nk:'한국·미국·북유럽에서 찾은 대한민국 조직문화의 미래',ne:'The future of Korean work culture',url:SS+'13753713639',own:1},
 planning:{k:'기획의 정석',e:'The Fundamentals of Planning (기획의 정석)',ak:'박신영 지음 · 세종서적 · 폴앤마크 이야기 수록',ae:'By Park Shin-young · Sejong Books · features Paul&Mark',url:'https://www.millie.co.kr/v4/book/66dfbb46d5004cda',own:0}
};
function booksBlock(lang,ids){
 if(!ids||!ids.length) return '';
 return '<div class="pg-books"><div class="pg-books-h">'+L(lang,'관련 저서','Related books')+'</div><ul>'+ids.map(function(id){var b=ABOOKS[id];if(!b)return '';
  return '<li><a href="'+b.url+'" target="_blank" rel="noopener"><img class="pg-bk-cv" loading="lazy" decoding="async" width="56" height="78" src="'+AB_IMG(id)+'" alt=""><b>'+esc(L(lang,'『'+b.k+'』',b.e))+'</b><span>'+esc(L(lang,b.ak,b.ae))+'</span>'+((lang==='ko'?b.nk:b.ne)?'<em>'+esc(L(lang,b.nk,b.ne))+'</em>':'')+'</a></li>';}).join('')+'</ul></div>';
}
function areaExtra(lang,a){
 var h='';
 var x = lang==='ko'?a.xk:a.xe;
 if(x) h+='<div class="pg-extra"><h3>'+esc(x.t)+'</h3><p>'+esc(x.p)+'</p></div>';
 if(a.th) h+='<ol class="pg-themes">'+a.th.map(function(t,i){return '<li><b>'+esc(L(lang,t[0],t[1]))+'</b><span>'+esc(L(lang,t[2],t[3]))+'</span></li>';}).join('')+'</ol>';
 if(a.lv){
  var S = lang==='ko'?[['1','나','스스로 성장하는 사람'],['2','나와 그룹','함께 일하며 그룹을 키우는 사람'],['3','내가 없어도 되는 그룹','리더 없이도 돌아가는 그룹'],['4','미래 발전을 이끄는 조직','다음 성장을 스스로 만드는 조직']]
                    :[['1','Me','Growing yourself'],['2','Me and the group','Growing the group while working with it'],['3','A group that works without me','A group that runs without its leader'],['4','An organisation that leads future growth','An organisation that creates its own next growth']];
  h+='<div class="pg-extra pg-lovak"><h3>'+L(lang,'LOVAK 4단계: 나에서, 미래를 이끄는 조직까지','LOVAK four levels: from me to an organisation that leads the future')+'</h3><p>'+L(lang,'5단계 리더십처럼, 스웨덴에서 온 LOVAK 모델은 리더가 성장하는 길을 네 단계로 보여 줍니다. 코칭 과정에서는 지금 내가 어느 단계에 있는지 질문으로 확인하고 다음 단계로 가는 길을 함께 찾습니다.','Like the idea of Level 5 leadership, the LOVAK model from Sweden shows a leader\'s growth in four levels. In coaching we use questions to see where you are now and find the way to the next level together.')+'</p><ol class="lv-steps">'+S.map(function(s){return '<li><i>'+s[0]+'</i><b>'+esc(s[1])+'</b><span>'+esc(s[2])+'</span></li>';}).join('')+'</ol></div>';
 }
 return h;
}
var PNM = 'https://paulnmark.com';
var ALIASES = [ // old or merged names -> card id
 ['신입 팀빌딩','cul-ice'],['팀빌딩 게임','cul-ice'],['피어나다','cul-praise'],['5가지 칭찬의 언어','cul-praise'],['Culture Alignment','cul-vision'],['핵심가치 워크숍','cul-vision'],
 ['Hot Chair 피드백','coach-feedback'],['세바시 스피치','coach-speaker'],['ACT 스피커 코칭','coach-speaker'],['4MAT TTT','teach-ttt'],['사내강사 양성','teach-ttt'],
 ['Strategic Design Thinking','plan-dt'],['Strategic Thinking 워크숍','plan-strategic'],['task management','plan-time'],['4MAT Creative Dynamics','plan-creative'],['4MAT 혁신사고법','plan-creative'],
 ['Group Innovation Consulting','cul-od'],['Expectation Workshop','cul-od'],['글로벌 커뮤니케이션','cul-cross'],['이문화 커뮤니케이션','cul-cross'],['Change management','cul-change'],
 ['My Life','aud-youth'],['4MAT 학습법','aud-youth'],['4MAT 진로 직무분석','aud-youth'],['캠프','aud-youth'],['4MAT for Parents','aud-parent'],['너는 가능성의 연속','aud-parent'],
 ['마켓플레이스','gl-mp'],['Marketplace 경영시뮬레이션','gl-mp'],['Smooth Team TTT','gl-st'],['스무스팀','gl-st'],['4MAT 팀커뮤니케이션','cul-4mat'],['4MAT전사과정','cul-4mat'],
 ['ABC리더십','lead-store'],['Exco Level Leadership','aud-exec'],['신임실장 온보딩','aud-promo'],['가이드북 제작 컨설팅','teach-dev'],['프로그램 개발 컨설팅','teach-dev'],
 ['셀프브랜딩','br-self'],['미디어팀 영상콘텐츠제작','br-video'],['브랜드 기획 워크숍','br-ws'],['NEXT CULTURE 강연회','talk-topic'],['조직문화 컨설팅','cul-poca'],['Higher Leadership','lead-higher'],['5L','aud-5l'],['5가지 사랑의 언어','aud-5l'],['VE 과정','tw-ve'],['Visual Explorer','tw-ve'],['마음이발소','tw-maeum'],['마음쿠킹클래스','tw-cooking']
];

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function L(lang,ko,en){return lang==='ko'?ko:(en||ko);}

function navHtml(lang,on){
 var P = lang==='ko'
  ? [['insights.html','인사이트'],['programs.html','교육 프로그램'],['global.html','글로벌 프로그램'],['learning-path.html','4MAT 전문가 양성'],['consulting.html','POCA 컨설팅'],['studio.html','스튜디오'],['books.html','도서·스토어']]
  : [['insights.html','Insights'],['programs.html','Programs'],['global.html','Global'],['learning-path.html','4MAT Path'],['consulting.html','POCA Consulting'],['studio.html','Studio'],['books.html','Books']];
 var M = lang==='ko'
  ? [['instructors.html','강사·컨설턴트'],['about.html','회사소개'],['news.html','뉴스']]
  : [['instructors.html','Instructors &amp; Consultants'],['about.html','About'],['news.html','News']];
 var a = function(x){return '<a href="'+x[0]+'"'+(x[0]===on?' class="on"':'')+'>'+x[1]+'</a>';};
 var moreOn = M.some(function(x){return x[0]===on;});
 return '<nav class="nav">'+P.map(a).join('')+'<div class="nav-more'+(moreOn?' on':'')+'"><button type="button" class="nav-more-t" aria-haspopup="true">'+L(lang,'더보기','More')+'</button><div class="nav-more-m">'+M.map(a).join('')+'</div></div></nav>';
}

// card for course-like objects
function card(lang,o,label){
 var ko = lang==='ko';
 var h = '<article class="pg-card" id="c-'+o.id+'">';
 h += '<p class="pg-concept">'+esc(ko?o.c:(o.ce||o.c))+'</p>';
 h += '<h3 class="pg-name">'+esc(ko?o.n:(o.ne||o.n))+'</h3>';
 var meta = [];
 if(o.org) meta.push([L(lang,'출처','Origin'), ko?o.org:(o.orge||o.org)]);
 if(o.t) meta.push([L(lang,'대상','For'), ko?o.t:(o.te||o.t)]);
 if(o.f) meta.push([L(lang,'형식','Format'), ko?o.f:(o.fe||o.f)]);
 if(meta.length) h += '<dl class="pg-meta">'+meta.map(function(m){return '<div><dt>'+m[0]+'</dt><dd>'+esc(m[1])+'</dd></div>';}).join('')+'</dl>';
 var y=ko?o.y:o.ye, w=ko?o.w:o.we, hw=ko?o.h:o.he, i=ko?o.i:o.ie;
 if(y && w && hw && i){
  h += '<ol class="pg-4mat">'
   +'<li><b>'+L(lang,'왜','Why')+'</b><span>'+esc(y)+'</span></li>'
   +'<li><b>'+L(lang,'무엇','What')+'</b><span>'+esc(w)+'</span></li>'
   +'<li><b>'+L(lang,'어떻게','How')+'</b><span>'+esc(hw)+'</span></li>'
   +'<li><b>'+L(lang,'만약','If')+'</b><span>'+esc(i)+'</span></li></ol>';
 } else if(w){ h += '<p class="pg-what">'+esc(w)+'</p>'; }
 else if(!o.d){ h += '<p class="pg-what pg-muted">'+L(lang,'세부 구성은 조직 상황에 맞춰 설계해 안내드립니다.','Detailed design is tailored to your organisation on request.')+'</p>'; }
 if(o.d) h += '<p class="pg-what">'+esc(ko?o.d:(o.de||o.d))+'</p>';
 if(o.see) h += '<p class="pg-what pg-see">'+esc(ko?o.see.k:o.see.e)+' <a href="#c-'+o.see.id+'">'+esc(ko?o.see.lk:o.see.le)+' →</a></p>';
 if(o.refs){
  var r = o.refs.split(', ').slice(0,3).join(', ');
  h += '<p class="pg-refs"><b>'+L(lang,'공개 출강 이력','Delivered for')+'</b> '+esc(r)+'</p>';
 }
 if(o.bk) h += booksBlock(lang,o.bk);
 var links = [];
 if(o.shop) links.push('<a href="'+o.shop+'"'+(o.shop.indexOf('http')===0?' target="_blank" rel="noopener"':'')+'>'+L(lang,'교구 보기','See the tool')+'</a>');
 if(o.src) links.push('<a href="'+PNM+o.src+'" rel="noopener">'+L(lang,'기존 과정 페이지','Original course page')+'</a>');
 if(o.link) links.push('<a href="'+o.link+'">'+L(lang,'자세히','Learn more')+'</a>');
 if(o.gl) links.push('<a href="global.html#'+o.id+'">'+L(lang,'글로벌 프로그램에서 보기','See in Global Programs')+'</a>');
 links.push('<a href="contact.html?type=edu">'+L(lang,'문의','Enquire')+'</a>');
 h += '<div class="pg-links">'+links.join('')+'</div>';
 h += '<p class="pg-old">'+L(lang,'이전 분류','Previously')+': '+esc(o.old||'')+'</p>';
 h += '</article>';
 return h;
}

function areaLabel(lang,g){var a=AREAS.find(function(x){return x.id===g;});return a?L(lang,a.ko,a.en):g;}

function extBlock(lang){
 var X = [['teacher','교사용','For teachers','선생님을 위한 4MAT 교수법','4MAT teaching for school teachers','programs.html#c-teach-4mat'],
          ['parent','학부모용','For parents','4MAT for Parents','4MAT for Parents','programs.html#c-aud-parent'],
          ['early','영·유아 교육기관용','For early childhood education centers','영·유아 교육기관을 위한 4MAT','4MAT for early childhood education centers','contact.html?type=4mat-early'],
          ['leader','리더십용','For leaders','4MAT 리더십 (LBI)','4MAT Leadership (LBI)','programs.html#c-lead-4mat']];
 return '<div class="ext4"><h3>'+L(lang,'4MAT 확장 과정','4MAT extension programs')+'</h3><p>'+L(lang,'4MAT을 대상에 맞게 넓힌 과정입니다. 지금 신청할 수 있습니다.','4MAT adapted for specific audiences. Available now.')+'</p><ul>'+X.map(function(x){return '<li><a href="'+x[5]+'"><b>'+L(lang,x[1],x[2])+'</b><span>'+esc(L(lang,x[3],x[4]))+'</span></a></li>';}).join('')+'</ul></div>';
}
function programsMain(lang){
 var ko = lang==='ko', h='';
 var jumps = AREAS.map(function(a){return ['#'+a.id, L(lang,a.ko,a.en)];}).concat([
  ['#global',L(lang,'글로벌 프로그램','Global')],['#audience',L(lang,'대상별 과정','By audience')],['#diagnostics',L(lang,'진단 도구','Diagnostics')],['#tools-ws',L(lang,'교육 도구 워크숍','Tool workshops')],['#brand',L(lang,'브랜드 컨설팅·영상','Brand & video')],['#open',L(lang,'공개과정','Open classes')],['#index',L(lang,'전체 과정 찾기','Find a program')]]);
 h += '<section class="page-hd pg-hd"><div class="wrap"><div class="eyebrow">'+L(lang,'교육 프로그램','Programs')+'</div><h1>'+L(lang,'교육 프로그램','Programs')+'</h1>'
   +'<p class="lead">'+L(lang,'폴앤마크의 교육 프로그램은 과정 이름보다 컨셉에서 시작합니다. 여섯 개 분야마다 우리가 현장에 던지는 질문이 있고, 모든 과정은 4MAT 사이클, 왜·무엇·어떻게·만약에의 순서로 설계합니다.','Our programs start from a concept, not a course title. Each of the six areas begins with the question we bring to the field, and every program follows the 4MAT cycle: Why, What, How, If.')+'</p>'
   +'<nav class="pg-jump" aria-label="'+L(lang,'분야 바로가기','Jump to area')+'">'+jumps.map(function(j){return '<a href="'+j[0]+'">'+j[1]+'</a>';}).join('')+'</nav></div></section>';
 // design principles
 h += '<section class="sec pg-principles"><div class="wrap"><div class="sec-h"><div><div class="eyebrow">'+L(lang,'설계 방식','How we design')+'</div><h2 class="h2">'+L(lang,'모든 과정은 네 개의 질문으로 짜여 있습니다','Every program is built on four questions')+'</h2></div></div>'
   +'<ol class="pg-cycle">'
   +'<li><b>'+L(lang,'왜','Why')+'</b><span>'+L(lang,'이 주제가 우리 조직에 왜 지금 필요한지에서 시작합니다.','Start with why this matters to your organisation now.')+'</span></li>'
   +'<li><b>'+L(lang,'무엇','What')+'</b><span>'+L(lang,'꼭 알아야 할 개념과 도구만 고릅니다.','Choose only the concepts and tools that matter.')+'</span></li>'
   +'<li><b>'+L(lang,'어떻게','How')+'</b><span>'+L(lang,'참여자의 실제 업무와 현장의 언어로 반복해서 연습합니다.','Practise repeatedly with participants\' real work and everyday language.')+'</span></li>'
   +'<li><b>'+L(lang,'만약','If')+'</b><span>'+L(lang,'교육 다음 날 무엇을 다르게 할지 각자의 계획으로 마무리합니다.','Finish with each person\'s plan for what they will do differently tomorrow.')+'</span></li></ol></div></section>';
 // areas
 AREAS.forEach(function(a,ix){
  var list = COURSES.filter(function(c){return c.g===a.id;});
  h += '<section class="sec pg-area'+(ix%2?' paper':'')+'" id="'+a.id+'"><div class="wrap">'
    +'<header class="pg-area-hd"><div class="eyebrow">'+String(ix+1).padStart(2,'0')+' · '+L(lang,a.ko,a.en)+' · '+list.length+L(lang,'개 과정',' programs')+'</div><h2 class="h2">'+esc(L(lang,a.hk,a.he))+'</h2><p class="lead">'+esc(L(lang,a.pk,a.pe))+'</p>'+PDFLINE(lang,a.id)+'</header>'
    +areaExtra(lang,a)+booksBlock(lang,a.bk)+'<div class="pg-grid">'+list.map(function(c){return card(lang,c);}).join('')+'</div></div></section>';
 });
 // global
 h += '<section class="sec dark pg-area pg-global" id="global"><div class="wrap"><header class="pg-area-hd"><div class="eyebrow">'+L(lang,'글로벌 프로그램 · ','Global programs · ')+GLOBAL.length+L(lang,'개','')+'</div><h2 class="h2">'+L(lang,'세계에서 검증된 도구를, 한국의 현장 언어로','Proven tools from around the world, in the language of Korean workplaces')+'</h2><p class="lead">'+L(lang,'미국, 핀란드, 스웨덴 파트너와 협약을 맺고 들여온 프로그램입니다. 폴앤마크는 이 도구들을 번역하는 데서 그치지 않고 한국 조직의 실제 상황에 맞게 다시 설계해 진행합니다.','Programs brought in under agreements with partners in the US, Finland and Sweden. We do not just translate them; we redesign them for the real situations of Korean organisations.')+'</p></header>'
   +'<div class="pg-grid">'+GLOBAL.map(function(c){var o=Object.assign({},c,{gl:true});return card(lang,o);}).join('')+'</div>'
   +extBlock(lang)+'<div class="cta"><a class="btn" href="global.html">'+L(lang,'글로벌 프로그램 자세히','Global programs in detail')+'</a></div></div></section>';
 // audience
 h += '<section class="sec pg-area" id="audience"><div class="wrap"><header class="pg-area-hd"><div class="eyebrow">'+L(lang,'대상별 과정','By audience')+'</div><h2 class="h2">'+L(lang,'누구를 위한 교육인지에서 출발하는 과정','Programs that start from who they are for')+'</h2><p class="lead">'+L(lang,'신입부터 임원까지, 대학생과 학부모까지. 위의 여섯 분야 과정을 대상에 맞게 묶어 운영합니다.','From new hires to executives, students and parents. We combine programs from the six areas for each audience.')+'</p></header>'
   +'<div class="pg-grid">'+AUDIENCE.map(function(c){return card(lang,c);}).join('')+'</div>'
   +'<h3 class="pg-sub" id="talks">'+L(lang,'특강','Talks')+'</h3><div class="pg-grid">'+TALKS.map(function(c){return card(lang,c);}).join('')+'</div></div></section>';
 // diagnostics
 h += '<section class="sec paper pg-area" id="diagnostics"><div class="wrap"><header class="pg-area-hd"><div class="eyebrow">'+L(lang,'진단 도구','Diagnostics')+'</div><h2 class="h2">'+L(lang,'교육은 진단에서 시작합니다','Learning starts with a diagnostic')+'</h2><p class="lead">'+L(lang,'나와 팀, 조직을 먼저 보고 나서 무엇을 배울지 정합니다. 4MAT 진단 코드는 도서에 함께 들어 있어 혼자서도 시작할 수 있습니다.','See yourself, your team and your organisation first, then decide what to learn. 4MAT codes come with our books, so you can start on your own.')+'</p></header>'
   +'<ul class="pg-diag">'+DIAG.map(function(d){return '<li id="c-'+d.id+'"><h3>'+esc(d.n)+'</h3><p>'+esc(ko?d.k:d.e)+'</p>'+(d.link?'<a href="'+d.link+'">'+d.link.replace('https://','')+'</a>':'')+'</li>';}).join('')+'</ul>'
   +'<div class="cta"><a class="btn ghost" href="books.html">'+L(lang,'진단 코드가 들어 있는 도서','Books with diagnostic codes')+'</a><a class="btn ghost" href="learning-path.html">'+L(lang,'4MAT 전문가 양성','4MAT Expert Training')+'</a></div></div></section>';
 // tool workshops
 h += '<section class="sec pg-area" id="tools-ws"><div class="wrap"><header class="pg-area-hd"><div class="eyebrow">'+L(lang,'폴앤마크 교육 도구 워크숍','Workshops with our learning tools')+'</div><h2 class="h2">'+L(lang,'카드 한 장으로 시작하는 대화','Conversations that start with a single card')+'</h2><p class="lead">'+L(lang,'폴앤마크의 교구와 카드로 진행하는 진단과 워크숍입니다. 조직문화, 코칭, 학교 현장 과정과 함께 운영할 수 있고, 교구는 도서·스토어에서 살 수 있습니다.','Diagnostics and workshops run with Paul&Mark cards and tools. They pair with our culture, coaching and school programs, and the tools are available in our store.')+'</p></header>'
   +'<div class="pg-grid">'+TOOLSWS.map(function(c){return card(lang,c);}).join('')+'</div><div class="cta"><a class="btn ghost" href="books.html#tools">'+L(lang,'교구 보기','See the tools')+'</a><a class="btn ghost" href="#culture">'+L(lang,'조직문화 과정','Culture programs')+'</a></div></div></section>';
 // brand
 h += '<section class="sec pg-area" id="brand"><div class="wrap"><header class="pg-area-hd"><div class="eyebrow">'+L(lang,'브랜드 컨설팅 · 영상','Brand consulting · video')+'</div><h2 class="h2">'+L(lang,'교육만 하지 않습니다','We do more than training')+'</h2><p class="lead">'+L(lang,'시디즈, 퍼시스, 데스커 같은 브랜드와 함께 브랜드 철학을 사람의 언어와 교육으로 옮기고, 사내 영상팀이 그 이야기를 콘텐츠로 만듭니다.','With brands like SIDIZ, FURSYS and DESKER, we translate brand philosophy into people\'s language and learning, and the Paul&amp;Mark media marketing team turns those stories into content.')+'</p></header>'
   +'<div class="pg-grid">'+BRAND.map(function(c){return card(lang,c);}).join('')+'</div></div></section>';
 // open classes
 h += '<section class="sec paper pg-area" id="open"><div class="wrap"><header class="pg-area-hd"><div class="eyebrow">'+L(lang,'공개과정 · 원데이클래스','Open classes')+'</div><h2 class="h2">'+L(lang,'누구나 신청할 수 있는 과정','Classes anyone can join')+'</h2><p class="lead">'+L(lang,'공개과정 신청과 결제는 지금처럼 폴앤마크 공개과정 페이지에서 받습니다. 지금까지 열린 공개과정입니다.','Registration and payment stay on our open-class page. These are the open classes we have run.')+'</p></header>'
   +'<ul class="pg-open">'+(ko?OPEN:OPEN_EN).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>'
   +'<div class="cta"><a class="btn" href="'+PNM+'/64">'+L(lang,'공개과정 신청 페이지','Open class registration')+'</a><a class="btn ghost" href="learning-path.html">'+L(lang,'매월 열리는 4MAT 러너','Monthly 4MAT Runner')+'</a></div></div></section>';
 // index
 var rows = [];
 var add = function(name,id,cat,old){rows.push({name:name,id:id,cat:cat,old:old});};
 COURSES.forEach(function(c){add(ko?c.n:(c.ne||c.n),c.id,areaLabel(lang,c.g),c.old);});
 GLOBAL.forEach(function(c){add(ko?c.n:(c.ne||c.n),c.id,L(lang,'글로벌 프로그램','Global'),c.old);});
 AUDIENCE.forEach(function(c){add(ko?c.n:(c.ne||c.n),c.id,L(lang,'대상별 과정','By audience'),c.old);});
 TALKS.forEach(function(c){add(ko?c.n:(c.ne||c.n),c.id,L(lang,'대상별 과정 · 특강','By audience · Talks'),c.old);});
 TOOLSWS.forEach(function(c){add(ko?c.n:(c.ne||c.n),c.id,L(lang,'교육 도구 워크숍','Tool workshops'),c.old);});
 BRAND.forEach(function(c){add(ko?c.n:(c.ne||c.n),c.id,L(lang,'브랜드 컨설팅·영상','Brand & video'),c.old);});
 DIAG.forEach(function(c){add(c.n,c.id,L(lang,'진단 도구','Diagnostics'),'');});
 var all = COURSES.concat(GLOBAL,AUDIENCE,TALKS,BRAND);
 ALIASES.forEach(function(a){var t=all.find(function(c){return c.id===a[1];}); if(t) add(a[0]+' → '+(ko?t.n:(t.ne||t.n)),a[1],L(lang,'다른 이름','Also known as'),'');});
 rows.sort(function(x,y){return x.name.localeCompare(y.name,'ko');});
 h += '<section class="sec pg-index" id="index"><div class="wrap"><div class="sec-h"><div><div class="eyebrow">'+L(lang,'전체 과정 찾기','Find a program')+'</div><h2 class="h2">'+L(lang,'과정 이름으로 찾기','Find by program name')+'</h2></div></div>'
   +'<p class="lead">'+L(lang,'예전 홈페이지의 과정 이름(비즈니스 기본, 조직활성화, 리더십, 특강)과 드라이브 제안서 이름으로도 찾을 수 있습니다. 이름을 누르면 해당 과정으로 이동합니다.','You can also search by the names used on our previous site and in proposals. Click a name to jump to it.')+'</p>'
   +'<table class="pg-idx"><thead><tr><th>'+L(lang,'과정','Program')+'</th><th>'+L(lang,'새 분류','New area')+'</th><th>'+L(lang,'이전 분류','Previously')+'</th></tr></thead><tbody>'
   +rows.map(function(r){return '<tr><td><a href="#c-'+r.id+'">'+esc(r.name)+'</a></td><td>'+esc(r.cat)+'</td><td>'+esc(r.old)+'</td></tr>';}).join('')+'</tbody></table>'
   +'<p class="pg-count">'+L(lang,'과정 ','Programs: ')+all.length+L(lang,'개 · 진단 도구 ',' · Diagnostics: ')+DIAG.length+L(lang,'개','')+'</p></div></section>';
 h += '<section class="sec paper"><div class="wrap grid g2"><div class="card"><div class="kicker">POCA</div><h3>'+L(lang,'조직문화 진단 POCA','POCA culture diagnostic')+'</h3><p>'+L(lang,'진단, 리포트, 1년 변화 설계까지.','Diagnostic, report and a one-year plan for change.')+'</p><a class="btn ghost sm" style="align-self:flex-start" href="consulting.html">'+L(lang,'POCA 컨설팅','POCA Consulting')+'</a></div><div class="card"><div class="kicker">'+L(lang,'문의','Contact')+'</div><h3>'+L(lang,'교육 문의','Program enquiries')+'</h3><p>'+L(lang,'상황을 알려 주시면 담당 컨설턴트가 연락드립니다.','Tell us your situation and a consultant will get back to you.')+'</p><a class="btn sm" style="align-self:flex-start" href="contact.html?type=edu">'+L(lang,'문의하기','Contact us')+'</a></div></div></section>';
 return h;
}

function globalMain(lang){
 var ko=lang==='ko', h='';
 h += '<section class="page-hd"><div class="wrap"><div class="eyebrow">'+L(lang,'글로벌 프로그램','Global Programs')+'</div><h1>'+L(lang,'글로벌 프로그램','Global Programs')+'</h1><p class="lead">'+L(lang,'미국, 핀란드, 스웨덴의 파트너와 협약을 맺고 들여온 교육 프로그램입니다. 폴앤마크는 이 도구를 한국 조직의 실제 상황과 현장의 언어에 맞게 다시 설계해 진행합니다.','Programs brought in under agreements with partners in the US, Finland and Sweden, redesigned for the real situations and language of Korean organisations.')+'</p></div></section>';
 GLOBAL.forEach(function(g,ix){
  h += '<section class="sec gl-item'+(ix%2?' paper':'')+'" id="'+g.id+'"><div class="wrap gl-row"><div class="gl-side"><div class="eyebrow">'+esc(ko?g.org:g.orge)+'</div><h2 class="h2">'+esc(ko?g.n:g.ne)+'</h2><p class="pg-concept">'+esc(ko?g.c:g.ce)+'</p></div><div class="gl-body"><p class="lead">'+esc(ko?g.d:g.de)+'</p>'
   +(g.refs?'<h3 class="gl-h">'+L(lang,'공개된 진행 사례 (폴앤마크 홈페이지 출강 이력)','Public delivery examples (from our client history)')+'</h3><ul class="gl-refs">'+g.refs.split(', ').map(function(r){return '<li>'+esc(r)+'</li>';}).join('')+'</ul>':'')
   +'<div class="pg-links"><a href="'+PNM+g.src+'">'+L(lang,'기존 과정 페이지','Original page')+'</a><a href="programs.html#c-'+g.id+'">'+L(lang,'교육 프로그램에서 보기','See in Programs')+'</a><a href="contact.html?type=global">'+L(lang,'문의','Enquire')+'</a></div></div></div></section>';
 });
 h += '<section class="sec dark"><div class="wrap"><div class="sec-h"><div><div class="eyebrow">'+L(lang,'해외 파트너 강사','International faculty')+'</div><h2 class="h2">'+L(lang,'함께 가르치는 사람들','People who teach with us')+'</h2></div><a href="instructors.html">'+L(lang,'강사·컨설턴트 전체','All faculty')+'</a></div>'
   +'<ul class="gl-people"><li><b>Dr. Bernice McCarthy</b><span>'+L(lang,'미국 파트너사 About Learning 설립자, 4MAT 개발자','Founder of About Learning (US), creator of 4MAT')+'</span></li><li><b>Lars Svorse</b><span>'+L(lang,'스웨덴 파트너사 Lovak 대표','CEO of Lovak (Sweden)')+'</span></li><li><b>Summer Park</b><span>'+L(lang,'글로벌 문화 및 학습법','Global culture and learning')+'</span></li><li><b>Alva</b><span>Artist &amp; Art Instructor</span></li><li><b>Elsa</b><span>Parent &amp; Child Behaviour Trainer</span></li></ul></div></section>';
 h += '<section class="sec"><div class="wrap"><div class="sec-h"><div><div class="eyebrow">'+L(lang,'해외 프로젝트','International projects')+'</div><h2 class="h2">'+L(lang,'해외에서 진행한 교육','Where we have worked abroad')+'</h2></div></div><p class="lead">'+L(lang,'회사소개서와 공개된 저자 소개에 정리된 해외 프로젝트 지역입니다.','Regions listed in our company profile and public author biographies.')+'</p><ul class="gl-world"><li>'+L(lang,'미국 · 컬럼비아대 SIPA','USA · Columbia SIPA')+'</li><li>'+L(lang,'스웨덴','Sweden')+'</li><li>'+L(lang,'몰도바','Moldova')+'</li><li>'+L(lang,'베트남 · UNICEF','Vietnam · UNICEF')+'</li><li>'+L(lang,'에콰도르','Ecuador')+'</li><li>'+L(lang,'몽골','Mongolia')+'</li><li>'+L(lang,'싱가포르','Singapore')+'</li><li>'+L(lang,'대만','Taiwan')+'</li><li>'+L(lang,'중국','China')+'</li></ul><div class="pg-extra gl-link"><h3>LiNK (Liberty in North Korea)</h3><p>'+L(lang,'LiNK(Liberty in North Korea)와 오랜 기간 함께하며 북한이탈주민을 위한 교육을 진행했습니다.','A long-standing partnership with LiNK (Liberty in North Korea), delivering education for North Korean refugees.')+' <a href="https://www.libertyinnorthkorea.org" target="_blank" rel="noopener">libertyinnorthkorea.org</a></p></div><div class="cta"><a class="btn" href="contact.html?type=global">'+L(lang,'글로벌 프로그램 문의','Enquire about global programs')+'</a></div></div></section>';
 return h;
}

function pathMain(lang){
 var ko=lang==='ko', h='';
 h += '<section class="page-hd"><div class="wrap"><div class="eyebrow">'+L(lang,'4MAT 전문가 양성','4MAT Expert Training')+'</div><h1>'+L(lang,'4MAT 전문가 양성','4MAT Expert Training')+'</h1><p class="lead">'+L(lang,'사람마다 배우는 방식이 다르다는 데서 출발한 4MAT을 나를 이해하는 데서 시작해 다른 사람을 가르치는 데까지 단계별로 배웁니다. 미국 About Learning의 4MAT을 폴앤마크가 한국에서 진행합니다.','Learn 4MAT step by step, from understanding yourself to teaching others. Paul&Mark runs 4MAT in Korea as the partner of About Learning (US).')+'</p></div></section>';
 h += '<section class="sec"><div class="wrap"><ol class="lp-steps">'
  +'<li class="lp-step lp-entry"><div class="lp-n">00</div><div><div class="eyebrow">'+L(lang,'입구','Start here')+'</div><h3>'+L(lang,'진단과 도서로 먼저 만나는 4MAT','Meet 4MAT through a diagnostic and a book')+'</h3><p>'+L(lang,'4MAT 관련 도서에는 나의 사고 유형을 보는 LTM 온라인 진단 코드(1회용)가, 『수업의 신』에는 나의 교수 유형을 보는 TSI 코드가 들어 있습니다.','Our 4MAT books include a one-time LTM code for your thinking type; Su-eop-ui Sin includes a TSI code for your teaching style.')+'</p><a class="btn ghost sm" href="books.html">'+L(lang,'도서 보기','See books')+'</a></div></li>'
  +'<li class="lp-step lp-main"><div class="lp-n">01</div><div><div class="eyebrow">'+L(lang,'4MAT 러너 · 매월 개강','4MAT Runner · every month')+'</div><h3>'+L(lang,'4MAT 러너','4MAT Runner')+'</h3><p>'+L(lang,'4시간 동안 4MAT의 네 가지 유형과 사이클을 배우고 내 유형을 해석합니다.','Four hours to learn the four types and the cycle, and interpret your own type.')+'</p>'
  +'<dl class="lp-price"><div><dt>'+L(lang,'온라인','Online')+'</dt><dd>100,000'+L(lang,'원',' KRW')+'</dd></div><div><dt>'+L(lang,'오프라인 · 데스커 라운지','Onsite · DESKER Lounge')+'</dt><dd>150,000'+L(lang,'원',' KRW')+'</dd></div></dl>'
  +'<p class="lp-note">'+L(lang,'온라인·오프라인 모두 4MAT 도서와 LTM 진단 코드 포함. 온라인: 4MAT 도서 배송 + LTM 진단 코드 자동 발송(준비 중).','Both formats include a 4MAT book and an LTM diagnostic code. Online: 4MAT book shipped to you + LTM diagnostic code sent automatically (coming soon).')+'</p>'
  +'<a class="btn sm" href="contact.html?type=4mat-runner">'+L(lang,'러너 신청 문의','Apply for Runner')+'</a></div></li>'
  +'<li class="lp-step"><div class="lp-n">02</div><div><div class="eyebrow">'+L(lang,'1일 · 격월 · 러너 수료자','1 day · every other month · Runner graduates')+'</div><h3>'+L(lang,'4MAT 인터프리터','4MAT Interpreter')+'</h3><p>'+L(lang,'다른 사람의 4MAT 진단 결과를 해석하고 대화로 풀어 주는 단계입니다.','Learn to interpret other people\'s 4MAT results and discuss them.')+'</p><p class="lp-note">'+L(lang,'가격은 개강 시 안내','Fees announced at launch')+'</p></div></li>'
  +'<li class="lp-step"><div class="lp-n">03</div><div><div class="eyebrow">'+L(lang,'3일','3 days')+'</div><h3>'+L(lang,'4MAT 트레이너','4MAT Trainer')+'</h3><p>'+L(lang,'자기 조직에서 4MAT을 강의할 수 있도록 훈련합니다.','Trained to teach 4MAT in your own organisation.')+'</p><p class="lp-note">'+L(lang,'가격은 개강 시 안내','Fees announced at launch')+'</p></div></li>'
  +'<li class="lp-step"><div class="lp-n">04</div><div><div class="eyebrow">'+L(lang,'2.5~3일','2.5 to 3 days')+'</div><h3>'+L(lang,'4MAT 어드밴스드 트레이너','4MAT Advanced Trainer')+'</h3><p>'+L(lang,'트레이너를 양성하는 단계로, 최종 발표로 마무리합니다.','The level that develops trainers, finishing with a final presentation.')+'</p><p class="lp-note">'+L(lang,'가격은 개강 시 안내','Fees announced at launch')+'</p></div></li>'
  +'</ol></div></section>';
 h += '<section class="sec paper"><div class="wrap"><div class="sec-h"><div><div class="eyebrow">'+L(lang,'기업·기관 단체 과정','For organisations')+'</div><h2 class="h2">'+L(lang,'우리 조직 안에서 진행하기','Running it inside your organisation')+'</h2></div></div><p class="lead">'+L(lang,'4MAT 팀 커뮤니케이션, 4MAT 교수법, 4MAT 조직 리더십, 4MAT 사내강사 양성은 조직 단위로 맞춰 진행합니다.','4MAT team communication, teaching, organisational leadership and train-the-trainer can be run for your organisation.')+'</p><div class="cta"><a class="btn ghost" href="programs.html#c-cul-4mat">'+L(lang,'4MAT 팀 커뮤니케이션','4MAT Team Communication')+'</a><a class="btn ghost" href="programs.html#c-teach-4mat">'+L(lang,'4MAT 교수법','4MAT Teaching')+'</a><a class="btn ghost" href="programs.html#c-teach-ttt">'+L(lang,'4MAT 사내강사 양성','4MAT Train-the-Trainer')+'</a></div>'
  +extBlock(lang)+'</div></section>';
 h += '<section class="sec dark lp-teaser"><div class="wrap"><div class="eyebrow">2027</div><h2 class="h2">'+L(lang,'학교를 다시 쓰다','Rewriting school')+'</h2><p class="lead">'+L(lang,'4MAT 프로젝트 · 준비 중','A 4MAT project · in preparation')+'</p></div></section>';
 return h;
}

var BOOKS = {
 teacher:[
  ['4MAT 강의법 (개정판)','4MAT Teaching (revised)','9901634016','버니스 매카시의 4MAT 교실 적용 안내서','Bernice McCarthy\'s guide to applying 4MAT in class',''],
  ['수업의 신','Su-eop-ui Sin','13516811049','일방향 강의가 아닌 양방향 소통형 수업을 위한 책','For two-way, interactive teaching','TSI'],
  ['강의력 (비전을 실현하는 힘)','Lecture Power (Gang-ui-ryeok)','9916153830','"강의력이 생기면 인생이 바뀐다"','"When you can teach, your life changes"',''],
  ['학습을 바꾸는 4MAT','Learning about Learning (4MAT)','9917493338','뇌가 움직이는 방식대로 설계된 4MAT 입문서','A 4MAT introduction designed the way the brain works','LTM'],
  ['[세트] 선생님 필독서 4MAT (4MAT 강의법 개정판 + 학습을 바꾸는 4MAT)','[Set] Teacher essentials: 4MAT','9958932587','','','LTM'],
  ['[세트] 선생님 필독서2 (수업의 신 + 강의력)','[Set] Teacher essentials 2','13537231975','','','TSI']],
 parent:[
  ['학부모를 바꾸는 4MAT','4MAT for Parents','10348733095','나를 이해하고 아이의 학습을 바꾸는 4MAT','Understand yourself and change how your child learns','LTM'],
  ['[세트] 학부모 필독서 4MAT (학부모를 바꾸는 4MAT + 학습을 바꾸는 4MAT)','[Set] Parent essentials: 4MAT','10357884575','','','LTM'],
  ['[세트] 아기 돼지 4형제 + 학부모를 바꾸는 4MAT','[Set] Four Little Pigs + 4MAT for Parents','13638118902','','','LTM'],
  ['아기 돼지 4형제','Four Little Pigs','13638091398','4MAT 네 유형을 담은 그림책','A picture book about the four 4MAT types',''],
  ['공룡 박사가 되자 (공룡대백과)','Become a Dinosaur Expert','9916177712','아이의 눈으로 바라본 공룡 세계','The dinosaur world through a child\'s eyes','']],
 biz:[
  ['Next Culture 넥스트 컬처 (조직문화의 미래)','Next Culture: The Future of Organisational Culture','13753713639','한국·미국·북유럽에서 찾은 대한민국 조직문화의 미래','The future of Korean work culture, drawn from Korea, the US and the Nordics',''],
  ['[세트] 기업 대화 필독서 (Next Culture + 강의력)','[Set] Workplace dialogue essentials','13753722435','','',''],
  ['학습을 바꾸는 4MAT','Learning about Learning (4MAT)','9917493338','팀의 사고 유형을 이해하는 4MAT 입문서','A 4MAT introduction for understanding team thinking styles','LTM']],
 tools:[
  ['마음이발소 대화카드','Maeum Ibalso dialogue cards','12298713100','대화를 여는 카드','Cards that open conversations',''],
  ['피어나다 칭찬 대화 나눔 카드','Pieonada appreciation cards','12298615193','칭찬으로 대화를 나누는 카드 (2인, 3~6인 룰)','Appreciation conversation cards (2 or 3 to 6 players)',''],
  ['더랜드 보드게임 (성경카드게임)','The Land board game','12379785653','','','']]
};
var BOOK_IMG = {"9901634016":"../assets/books/store-9901634016.jpg","13516811049":"../assets/books/store-13516811049.jpg","9916153830":"../assets/books/store-9916153830.jpg","9917493338":"../assets/books/store-9917493338.jpg","9958932587":"../assets/books/store-9958932587.jpg","13537231975":"../assets/books/store-13537231975.jpg","10348733095":"../assets/books/store-10348733095.jpg","10357884575":"../assets/books/store-10357884575.jpg","13638118902":"../assets/books/store-13638118902.jpg","13638091398":"../assets/books/store-13638091398.jpg","9916177712":"../assets/books/store-9916177712.jpg","13753713639":"../assets/books/store-13753713639.jpg","13753722435":"../assets/books/store-13753722435.jpg","12298713100":"../assets/books/store-12298713100.jpg","12298615193":"../assets/books/store-12298615193.jpg","12379785653":"../assets/books/store-12379785653.jpg"};
var AB_IMG = function(id){var m={gangui:"9916153830",sueop:"13516811049","4matteach":"9901634016",learn4mat:"9917493338",nextculture:"13753713639"};return m[id]?BOOK_IMG[m[id]]:"../assets/books/"+id+".jpg";};

function booksMain(lang){
 var ko=lang==='ko', h='';
 var item = function(b){
  var img = BOOK_IMG[b[2]];
  return '<article class="bk"><div class="bk-img">'+(img?'<img loading="lazy" decoding="async" width="400" height="400" src="'+img+'" alt="'+esc(ko?b[0]:b[1])+'">':'<span>'+esc((ko?b[0]:b[1]).replace(/^\[[^\]]+\]\s*/,''))+'</span>')+'</div>'
   +'<h3>'+esc(ko?b[0]:b[1])+'</h3>'+((ko?b[3]:b[4])?'<p>'+esc(ko?b[3]:b[4])+'</p>':'')
   +(b[5]?'<p class="bk-code">'+(b[5]==='LTM'?L(lang,'4MAT LTM 진단 코드 포함 (1회용)','Includes a one-time 4MAT LTM code'):L(lang,'4MAT TSI 진단 코드 포함 (1회용)','Includes a one-time 4MAT TSI code'))+'</p>':'')
   +'<a class="btn sm" href="https://smartstore.naver.com/paulnmark/products/'+b[2]+'" rel="noopener">'+L(lang,'네이버 스토어에서 구매','Buy on Naver Store')+'</a></article>';
 };
 var group = function(id,eyebrow,title,lead,list){return '<section class="sec bk-group'+(id==='parent'||id==='tools'?' paper':'')+'" id="'+id+'"><div class="wrap"><div class="sec-h"><div><div class="eyebrow">'+eyebrow+'</div><h2 class="h2">'+title+'</h2></div></div>'+(lead?'<p class="lead">'+lead+'</p>':'')+'<div class="bk-grid">'+list.map(item).join('')+'</div></div></section>';};
 h += '<section class="page-hd"><div class="wrap"><div class="eyebrow">'+L(lang,'도서·스토어','Books & Store')+'</div><h1>'+L(lang,'도서·스토어','Books & Store')+'</h1><p class="lead">'+L(lang,'폴앤마크가 쓰고 옮긴 책과 교육 현장에서 쓰는 교구입니다. 구매는 네이버 스마트스토어에서 네이버페이로 할 수 있습니다. 4MAT 도서에는 온라인 진단 코드가 들어 있어 책과 함께 나를 진단해 볼 수 있습니다.','Books we have written and translated, and tools we use in our classrooms. Purchases go through our Naver Smart Store. 4MAT books include an online diagnostic code.')+'</p><nav class="pg-jump"><a href="#author">'+L(lang,'우리가 쓴 책','Our books')+'</a><a href="#teacher">'+L(lang,'선생님·강사','Teachers & instructors')+'</a><a href="#parent">'+L(lang,'학부모·아이','Parents & children')+'</a><a href="#biz">'+L(lang,'기업 리더·HR','Leaders & HR')+'</a><a href="#tools">'+L(lang,'교구','Learning tools')+'</a><a href="#bulk">'+L(lang,'대량 구매','Bulk orders')+'</a></nav></div></section>';
 h += (function(){var tags={gangui:['교수법','Teaching'],sueop:['교수법','Teaching'],nugu:['교수법 · 기획력','Teaching · Planning'],sangdam:['코칭','Coaching'],'4matteach':['교수법','Teaching'],genius:['교수법','Teaching'],learn4mat:['교수법 · 4MAT','Teaching · 4MAT'],love5:['교수법 · 대상별(교사)','Teaching · Teachers'],teen5:['대상별(교사·청소년)','Teachers · Youth'],lovewb:['대상별(교사)','Teachers'],couplewb:['대상별(부부)','Couples'],choice:['리더십','Leadership'],nextculture:['조직문화 · 리더십','Culture · Leadership'],planning:['기획력','Planning']};
 var ids=['gangui','nextculture','sueop','nugu','sangdam','4matteach','learn4mat','genius','love5','lovewb','couplewb','teen5','choice','planning'];
 return '<section class="sec bk-group" id="author"><div class="wrap"><div class="sec-h"><div><div class="eyebrow">'+L(lang,'폴앤마크의 책','Our books')+'</div><h2 class="h2">'+L(lang,'우리가 쓰고 옮긴 책','Books we wrote and translated')+'</h2></div></div><p class="lead">'+L(lang,'교육 프로그램의 뿌리가 된 책입니다. 각 책이 어느 분야 과정과 이어지는지 함께 표시했습니다.','The books our programs grow from, tagged with the program area each connects to.')+'</p><div class="bk-grid au-grid">'+ids.map(function(id){var b=ABOOKS[id];return '<article class="bk au"><div class="bk-img">'+(b.op?'<span class="bk-badge">'+L(lang,'절판','Out of print')+'</span>':'')+'<img loading="lazy" decoding="async" width="400" height="400" src="'+AB_IMG(id)+'" alt="'+esc(L(lang,'『'+b.k+'』 표지',b.e+' cover'))+'"></div><p class="au-tag">'+L(lang,tags[id][0],tags[id][1])+'</p><h3>'+esc(L(lang,'『'+b.k+'』',b.e))+'</h3><p>'+esc(L(lang,b.ak,b.ae))+'</p>'+((lang==='ko'?b.nk:b.ne)?'<p>'+esc(L(lang,b.nk,b.ne))+'</p>':'')+'<a class="btn sm ghost" href="'+b.url+'" target="_blank" rel="noopener">'+(b.url.indexOf('smartstore')>0?L(lang,'네이버 스토어에서 구매','Buy on Naver Store'):L(lang,'책 정보 보기','Book details'))+'</a></article>';}).join('')+'</div></div></section>'+PICBOOK(lang);})();
 h += group('teacher',L(lang,'선생님·강사','Teachers & instructors'),L(lang,'가르치는 사람을 위한 책','Books for people who teach'),L(lang,'『수업의 신』에는 TSI 교수 유형 진단 코드가, 4MAT 도서에는 LTM 사고 유형 진단 코드가 들어 있습니다.','Su-eop-ui Sin includes a TSI code; 4MAT books include an LTM code.'),BOOKS.teacher);
 h += group('parent',L(lang,'학부모·아이','Parents & children'),L(lang,'아이의 배움을 이해하는 책','Books for understanding how children learn'),'',BOOKS.parent);
 h += group('biz',L(lang,'기업 리더·HR','Leaders & HR'),L(lang,'조직문화와 대화를 위한 책','Books on culture and dialogue'),'',BOOKS.biz);
 h += group('tools',L(lang,'교구','Learning tools'),L(lang,'교육 현장에서 쓰는 카드와 게임','Cards and games we use in class'),L(lang,'Visual Explorer 카드와 아이템 카드는 폴앤마크 교구 페이지에서 볼 수 있습니다.','Visual Explorer and Item cards are on our learning-tools page.')+' <a href="'+PNM+'/24">'+L(lang,'교구 페이지','Tools page')+'</a>',BOOKS.tools);
 h += '<section class="sec dark" id="bulk"><div class="wrap"><div class="eyebrow">'+L(lang,'대량 구매 · 기관 구매','Bulk & institutional orders')+'</div><h2 class="h2">'+L(lang,'교육과 함께 책을 준비하시나요','Ordering books for a program?')+'</h2><p class="lead">'+L(lang,'교육 교재, 북클럽, 기관 구매처럼 많은 수량이 필요하면 따로 안내해 드립니다. 대량 주문은 지금처럼 폴앤마크 홈페이지 도서 페이지와 문의로 받습니다.','For course materials, book clubs and institutional purchases, contact us. Bulk orders continue through our existing book page and enquiries.')+'</p><div class="cta"><a class="btn" href="contact.html?type=books">'+L(lang,'대량 구매 문의','Bulk order enquiry')+'</a><a class="btn ghost" style="color:#fff;border-color:#fff" href="'+PNM+'/22">'+L(lang,'기존 도서 페이지','Existing book page')+'</a></div></div></section>';
 return h;
}

var PAGE_META = {
 programs:{ko:['교육 프로그램 | AI·기획력·교수법·리더십·코칭·조직문화 | 폴앤마크','AI, 기획력, 교수법, 리더십, 코칭, 조직문화 여섯 분야와 글로벌 프로그램, 대상별 과정, 진단 도구. 컨셉에서 시작해 4MAT로 설계한 폴앤마크 교육 프로그램.'],en:['Programs | AI, Planning, Teaching, Leadership, Coaching, Culture | Paul&Mark','Six areas (AI, planning, teaching, leadership, coaching, culture) plus global programs, audience tracks and diagnostics, all designed with 4MAT.']},
 global:{ko:['글로벌 프로그램 | 4MAT · MARKETPLACE · Smooth Team · LOVAK | 폴앤마크','미국 About Learning의 4MAT, 테네시 ILS의 MARKETPLACE 경영 시뮬레이션, 핀란드 Smooth Team, 스웨덴 LOVAK. 폴앤마크가 한국에서 진행하는 글로벌 교육 프로그램.'],en:['Global Programs | 4MAT, MARKETPLACE, Smooth Team, LOVAK | Paul&Mark','4MAT (About Learning, US), MARKETPLACE simulation (ILS, Tennessee), Smooth Team (Finland) and LOVAK (Sweden), delivered in Korea by Paul&Mark.']},
 'learning-path':{ko:['4MAT 전문가 양성 | 러너 · 인터프리터 · 트레이너 | 폴앤마크','매월 개강하는 4MAT 러너(4시간, 온라인 10만원, 오프라인 15만원, 개강 2주 전까지 얼리버드 10만원, 도서와 진단 코드 포함)부터 인터프리터, 트레이너, 어드밴스드 트레이너까지 4MAT을 단계별로 배우는 길.'],en:['4MAT Expert Training | Runner, Interpreter, Trainer | Paul&Mark','From the monthly 4MAT Runner to Interpreter, Trainer and Advanced Trainer: learn 4MAT step by step.']},
 books:{ko:['도서·스토어 | 4MAT 도서, 넥스트 컬처, 수업의 신, 교구 | 폴앤마크','넥스트 컬처, 수업의 신, 강의력, 4MAT 도서와 마음이발소 대화카드, 피어나다 칭찬카드. 4MAT 도서에는 온라인 진단 코드 포함. 네이버 스마트스토어 구매.'],en:['Books & Store | 4MAT books, Next Culture, learning tools | Paul&Mark','Next Culture, 4MAT books with diagnostic codes, and dialogue cards. Available on our Naver Smart Store.']}
};

function buildPage(tpl, lang, key, main){
 var m = PAGE_META[key][lang], file = key+'.html';
 var head = tpl.slice(0, tpl.indexOf('</head>'));
 head = head.replace(/<title>[\s\S]*?<\/title>/, '<title>'+esc(m[0])+'</title>')
  .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="'+esc(m[1])+'">')
  .replace(/programs\.html/g, file)
  .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="'+esc(m[0])+'">')
  .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="'+esc(m[1])+'">');
 // drop old ItemList JSON-LD
 head = head.replace(/<script type="application\/ld\+json">\{\s*"@context": "https:\/\/schema.org",\s*"@type": "ItemList"[\s\S]*?<\/script>/, '');
 if(key==='programs'){
  var items = AREAS.map(function(a,i){return {"@type":"ListItem","position":i+1,"name":L(lang,a.ko,a.en),"url":"https://paulnmark.com/"+lang+"/programs.html#"+a.id};});
  head += '<script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@type":"ItemList","name":L(lang,'폴앤마크 교육 프로그램','Paul&Mark programs'),"itemListElement":items})+'</script>\n';
 }
 if(key==='learning-path'){
  head += '<script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@type":"Course","name":L(lang,'4MAT 러너','4MAT Runner'),"description":L(lang,'4시간 4MAT 입문 과정, 매월 개강','Four-hour 4MAT introduction, every month'),"provider":{"@type":"Organization","name":"Paul&Mark","url":"https://paulnmark.com"},"offers":[{"@type":"Offer","price":"100000","priceCurrency":"KRW","category":"Online"},{"@type":"Offer","price":"150000","priceCurrency":"KRW","category":"Onsite"}]})+'</script>\n';
 }
 var bodyStart = tpl.indexOf('</head>');
 var mainStart = tpl.indexOf('<main>')+6, mainEnd = tpl.indexOf('</main>');
 var mid = tpl.slice(bodyStart, mainStart).replace(/programs\.html/g, file).replace(/<nav class="nav">[\s\S]*?<\/nav>/, navHtml(lang,file));
 var tail = tpl.slice(mainEnd);
 return head + mid + main + tail;
}

async function GEN(fs, root){
 var out = [];
 for (var lang of ['ko','en']){
  var tpl = await fs.readFile(root+'\\content\\tpl-'+lang+'-programs.html','utf8').catch(function(){return null;});
  if(!tpl){ tpl = await fs.readFile(root+'\\'+lang+'\\programs.html','utf8'); await fs.writeFile(root+'\\content\\tpl-'+lang+'-programs.html', tpl); }
  var pages = {programs:programsMain(lang), global:globalMain(lang), 'learning-path':pathMain(lang), books:booksMain(lang)};
  for (var k in pages){ await fs.writeFile(root+'\\'+lang+'\\'+k+'.html', buildPage(tpl, lang, k, pages[k])); out.push(lang+'/'+k); }
  // nav update on all other pages
  var files = await fs.readdir(root+'\\'+lang);
  for (var f of files){
   if(!/\.html$/.test(f) || pages[f.replace('.html','')]) continue;
   var p = root+'\\'+lang+'\\'+f, s = await fs.readFile(p,'utf8');
   var on = (s.match(/<nav class="nav">[\s\S]*?<a href="([^"]+)" class="on">/)||[])[1] || '';
   if(/^article-/.test(f)) on='insights.html';
   var s2 = s.replace(/<nav class="nav">[\s\S]*?<\/nav>/, navHtml(lang,on||f));
   if(s2!==s){ await fs.writeFile(p,s2); out.push('nav:'+lang+'/'+f); }
  }
 }
 return out;
}
