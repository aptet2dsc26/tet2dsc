
(function(){
var views=["home","textbooks","mocktests","dashboard","syllabus","resources"];
function route(){
  var h=(location.hash||"#home").slice(1); if(views.indexOf(h)<0)h="home";
  views.forEach(function(v){document.getElementById(v).classList.toggle("on",v===h)});
  document.querySelectorAll("nav a").forEach(function(a){
    if(a.dataset.v===h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(h==="dashboard")dash();window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);route();

/* Comfort */
var R=document.documentElement,fsz=18;
function setTheme(t){if(t==="paper")R.removeAttribute("data-theme");else R.setAttribute("data-theme",t);
 document.querySelectorAll("[data-t]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.t===t))});
 try{localStorage.setItem("apt-theme",t)}catch(e){}}
function setFs(n){fsz=Math.max(15,Math.min(24,n));R.style.setProperty("--fs",fsz+"px");try{localStorage.setItem("apt-fs",fsz)}catch(e){}}
document.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){setTheme(b.dataset.t)}});
document.getElementById("fsm").onclick=function(){setFs(fsz-1)};
document.getElementById("fsp").onclick=function(){setFs(fsz+1)};
var st="paper",sf=18;try{st=localStorage.getItem("apt-theme")||"paper";sf=+localStorage.getItem("apt-fs")||18}catch(e){}
setTheme(st);setFs(sf);
var fl=1500,fmode="Study",ftm=null,fe=document.getElementById("ftime"),fg=document.getElementById("fgo");
function fshow(){var m=Math.floor(fl/60),s=fl%60;fe.textContent=fmode+" "+m+":"+(s<10?"0":"")+s}
fg.onclick=function(){if(ftm){clearInterval(ftm);ftm=null;fg.textContent="Resume";return}
 fg.textContent="Pause";ftm=setInterval(function(){fl--;if(fl<=0){fmode=fmode==="Study"?"Rest":"Study";fl=fmode==="Study"?1500:300}fshow()},1000)};
document.getElementById("frst").onclick=function(){clearInterval(ftm);ftm=null;fl=1500;fmode="Study";fg.textContent="Start";fshow()};
/* Textbooks */
var sub={
 p:["Telugu","English","Mathematics","Environmental Studies"],
 u:["Telugu","Hindi","English","Mathematics","General Science","Social Studies"],
 h:["Telugu","Hindi","English","Mathematics","Physical Science","Biological Science","Social Studies"]};
function group(c){return c<=5?"p":c<=8?"u":"h"}
var cc=document.getElementById("classChips"),tb=document.getElementById("tbBody");
function showClass(c){
  cc.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",String(+b.dataset.c===c))});
  tb.innerHTML=sub[group(c)].map(function(s){
    return "<tr><td>"+s+" <small>Class "+c+"</small></td><td>Telugu and English</td><td><a href=\"https://cse.ap.gov.in/loadacademictextbookpublicview\" target=\"_blank\" rel=\"noopener\">Read online</a></td></tr>"}).join("");
}
for(var c=1;c<=10;c++){var b=document.createElement("button");b.className="chip";b.textContent="Class "+c;b.dataset.c=c;
  b.onclick=function(){showClass(+this.dataset.c)};cc.appendChild(b)}
showClass(1);

/* Mock tests */
var tests={
"Child development":[
["Who proposed the four stages of cognitive development?",["Vygotsky","Piaget","Skinner","Kohlberg"],1],
["The Zone of Proximal Development is associated with:",["Bruner","Pavlov","Vygotsky","Freud"],2],
["The Right to Education Act came into force in:",["2005","2009","2010","2012"],2],
["Operant conditioning is associated with:",["Skinner","Thorndike","Bandura","Erikson"],0],
["Kohlberg’s theory describes the development of:",["Language","Moral reasoning","Memory","Motor skills"],1]],
"Mathematics":[
["What is 15% of 240?",["30","32","36","40"],2],
["What is the LCM of 12 and 18?",["6","36","54","72"],1],
["Find the next number: 2, 6, 12, 20, ?",["28","30","32","36"],1],
["Simple interest on ₹1000 at 5% for 2 years is:",["₹50","₹100","₹110","₹150"],1],
["The angles of a triangle add up to:",["90°","180°","270°","360°"],1]],
"English":[
["Choose the synonym of “abundant”:",["Scarce","Plentiful","Tiny","Rare"],1],
["She ___ to school every day.",["go","going","goes","gone"],2],
["Choose the antonym of “ancient”:",["Old","Modern","Historic","Classic"],1],
["Passive voice of “She writes a letter”:",["A letter is written by her","A letter was written by her","A letter has written her","She is written a letter"],0],
["The word “quickly” is a(n):",["Adjective","Noun","Adverb","Verb"],2]],
"General knowledge":[
["The Godavari is also known as:",["Vriddha Ganga","Dakshina Ganga","Uttara Ganga","Swarna Ganga"],1],
["Kuchipudi is a classical dance form from:",["Kerala","Odisha","Andhra Pradesh","Manipur"],2],
["Nagarjuna Sagar dam is built on the river:",["Godavari","Pennar","Krishna","Tungabhadra"],2],
["Who is known as the Father of the Indian Constitution?",["B. R. Ambedkar","J. Nehru","M. Gandhi","S. Patel"],0],
["Pothana is famous for translating which text into Telugu?",["Ramayana","Bhagavatam","Mahabharata","Bhagavad Gita"],1]]};
/* CBT */
var cb=document.getElementById('cbt'),P,I,AT,cur=0,left=0,ct=null,done=false,q0=0,clr=false;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ld(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return []}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function fmt(t){t=Math.max(0,Math.round(t));var h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return (h?h+':':'')+(h&&m<10?'0':'')+m+':'+(s<10?'0':'')+s}
var EX=['The Godavari is called Dakshina Ganga because of its length and its sacred status in South India.','Kuchipudi is a classical dance named after Kuchipudi village in Andhra Pradesh.','Nagarjuna Sagar Dam is built across the Krishna river on the Andhra Pradesh and Telangana border.','B. R. Ambedkar chaired the Drafting Committee of the Constituent Assembly.','Pothana translated the Bhagavatam into Telugu as Andhra Maha Bhagavatam.',
'The Hunter Commission (1882) reviewed education in India and stressed primary education.','Wood’s Despatch (1854) laid the foundation of the modern education system in India.','NEP 2020 replaces the 10+2 structure with 5+3+3+4: foundational, preparatory, middle and secondary stages.',
'Piaget described four stages: sensorimotor, preoperational, concrete operational and formal operational.','Vygotsky’s Zone of Proximal Development is the gap between what a child can do alone and what they can do with help.','The Right to Education Act, 2009 came into force on 1 April 2010.','Operant conditioning is B. F. Skinner’s theory: behaviour is shaped by its consequences.','Kohlberg proposed three levels of moral development: pre-conventional, conventional and post-conventional.',
'“Abundant” means existing in large quantity, so “plentiful” is its synonym.','With the singular subject “She”, the present simple verb takes -es: goes.','“Ancient” means very old, and its opposite is “modern”.','In the passive voice the object becomes the subject, and the verb is “is/are + past participle”.','“Quickly” tells how an action is done, so it is an adverb.',
'15% of 240 = 15/100 × 240 = 36.','12 = 2² × 3 and 18 = 2 × 3². LCM = 2² × 3² = 36.','The differences are 4, 6, 8, so the next difference is 10 and the next term is 20 + 10 = 30.','Simple interest = P × R × T / 100 = 1000 × 5 × 2 / 100 = ₹100.','The three interior angles of any triangle add up to 180°.',
'Sodium’s symbol Na comes from its Latin name natrium.','Plants absorb carbon dioxide and, with water and sunlight, make glucose and release oxygen.','Force is measured in newtons: 1 N = 1 kg·m/s².',
'Jawaharlal Nehru became the first Prime Minister on 15 August 1947.','At about 1,465 km, the Godavari is the longest river of peninsular India.','The Constitution was adopted on 26 November 1949 and came into effect on 26 January 1950.'];
var DEMO={id:'demo1',cat:'model',series:'SGT Full Tests',title:'SGT full-length practice paper 1',min:40,mpq:1,secs:[
{n:'General Knowledge',q:tests['General knowledge']},
{n:'Perspectives in Education',q:[['The Hunter Commission on education was appointed in:',['1854','1882','1904','1948'],1],['Wood’s Despatch was issued in:',['1813','1835','1854','1882'],2],['NEP 2020 proposes the school structure:',['10+2','5+3+3+4','8+4','6+3+3'],1]]},
{n:'Educational Psychology',q:tests['Child development']},
{n:'English',q:tests['English']},
{n:'Mathematics',q:tests['Mathematics']},
{n:'Science',q:[['The chemical symbol of sodium is:',['So','Na','Sd','N'],1],['Plants take in which gas for photosynthesis?',['Oxygen','Nitrogen','Carbon dioxide','Hydrogen'],2],['The SI unit of force is:',['Joule','Watt','Newton','Pascal'],2]]},
{n:'Social Studies',q:[['Who was the first Prime Minister of India?',['S. Patel','J. Nehru','R. Prasad','L. Shastri'],1],['The longest river of peninsular India is:',['Krishna','Godavari','Kaveri','Narmada'],1],['The Constitution of India came into effect on:',['15 August 1947','26 November 1949','26 January 1950','2 October 1950'],2]]}]};
var ei=0;DEMO.secs.forEach(function(s){s.q.forEach(function(q){q[3]=EX[ei++]})});
var SUBJ=Object.keys(tests).map(function(n){return{id:'s:'+n,title:n+' subject test',cat:'model',series:'Subject Tests',type:'Subject Test',min:5,mpq:1,secs:[{n:n,q:tests[n]}]}});
function qimg(k){return PP1.img[+k.split(':')[1]]}
function qh(q){return q[4]?'<img class="qimg'+(qz?'':' fit')+'" src="'+qimg(q[4])+'" alt="Question image"'+(qz?' style="width:'+(qz*100)+'%;max-width:none"':'')+'>':'<p style="font-weight:600;margin:0 0 12px">'+esc(q[0])+'</p>'}
var SEC13=['General Knowledge and Current Affairs','Perspectives in Education','Educational Psychology','Language I: Telugu','Language II: English','Mathematics','Science','Social Studies'],SZ13=[16,8,16,24,24,24,24,24];
var PREV13={id:'sgt-2025-06-13-s2',title:'AP DSC SGT 13 June 2025 Shift 2',cat:'previous',series:'2025',type:'Full Test',min:150,mpq:0.5,secs:[]};
(function(){var o=0;SEC13.forEach(function(n,k){var q=[];for(var j=0;j<SZ13[k];j++,o++)q.push(['Question '+(o+1),['Option 1','Option 2','Option 3','Option 4'],PP1.ans[o],'The official answer key marks Option '+(PP1.ans[o]+1)+' as correct.','sgt1:'+o]);PREV13.secs.push({n:n,q:q})})})();
function teOf(q){if(q[5])return q[5];if(q[4]&&String(q[4]).indexOf('sgt1:')===0)return TE13[+q[4].split(':')[1]+1]||'';return ''}
var curF='all';
function all(){return [DEMO].concat(SUBJ,[PREV13],ld('apt-papers'))}
function nq(p){return p.secs.reduce(function(a,s){return a+s.q.length},0)}
var mode='mock',sr=null,flt='All',FL=['All','Full Test','Mini Full Test','Subject Test'];
function typ(p){return p.type||(nq(p)>=100?'Full Test':'Mini Full Test')}
function byId(id){return all().filter(function(p){return String(p.id)===id})[0]}
function lib(){var H=ld('apt-att'),want=mode==='pyp'?'previous':'model',L=all().filter(function(p){return (p.cat||'previous')===want}),ser=[],h='';
L.forEach(function(p){if(ser.indexOf(p.series)<0)ser.push(p.series)});
if(!ser.length)ser=[mode==='pyp'?'Previous papers':'Mock tests'];
if(ser.indexOf(sr)<0)sr=ser[0];
document.getElementById('modeChips').innerHTML=[['mock','Mock Tests'],['pyp','PYPs']].map(function(x){return '<button class="pill" data-m="'+x[0]+'" aria-pressed="'+(mode===x[0])+'">'+x[1]+'</button>'}).join('')+(fsOK()?'<button class="pill fsb" data-fsp style="margin-left:auto">'+fsLabel()+'</button>':'');
document.getElementById('tabs').innerHTML=ser.map(function(t,i){return '<button class="tb-tab" role="tab" data-t="'+i+'" aria-selected="'+(t===sr)+'">'+esc(t)+' ('+L.filter(function(p){return p.series===t}).length+')</button>'}).join('');
document.getElementById('fltChips').innerHTML=FL.map(function(f){return '<button class="fl" data-f="'+f+'" aria-pressed="'+(flt===f)+'">'+f+'</button>'}).join('');
L.filter(function(p){return p.series===sr&&(flt==='All'||typ(p)===flt)}).forEach(function(p){
var hi=-1;H.some(function(A,i){if(A.title===p.title){hi=i;return true}});var A=H[hi],n=nq(p),tot=+(n*p.mpq).toFixed(2),id=esc(p.id),inf,pct=0,cls='',btn,foot;
if(A){var o=A.items.filter(function(y){return y.a===y.q[2]}).length,at=A.items.filter(function(y){return y.a!==null}).length;pct=Math.round(o/A.items.length*100);cls=pct<40?'':pct<70?' mid':' hi';
inf='Score '+(+(o*A.mpq).toFixed(2))+'/'+(+(A.items.length*A.mpq).toFixed(2))+' | Accuracy '+(at?Math.round(o/at*100):0)+'%';
btn='<button class="ob" data-k="sol" data-a="'+hi+'">Solution</button><button class="ob" data-k="ana" data-a="'+hi+'">Analysis</button>';
foot='<span>Attempted on '+new Date(A.id).toLocaleDateString('en-IN',{day:'numeric',month:'short'})+'</span><button class="lk" data-k="go" data-i="'+id+'">Reattempt &rarr;</button>'}
else{inf=n+' questions | '+p.min+' min | '+tot+' marks';btn='<button class="ob go" data-k="go" data-i="'+id+'">Start test</button>';foot='<span>Not attempted yet</span>'}
h+='<article class="tcard"><div class="tbody">'+(A?'<div class="tfill'+cls+'" style="width:'+Math.max(pct,4)+'%"></div>':'')+'<div class="tinfo"><span class="free">FREE</span><h3>'+esc(p.title)+'</h3><p>'+inf+'</p></div><div class="tbtn">'+btn+'</div></div><div class="tft"><a href="#syllabus">Syllabus</a>'+foot+(typeof p.id==='number'?'<button class="lk" data-k="rm" data-i="'+id+'">Remove</button>':'')+'<button class="lk sh" data-k="sh">Share</button></div></article>'});
if(!h)h='<div class="card"><p>'+(mode==='pyp'?'No previous papers are available yet.':'No tests match this filter.')+'</p></div>';
document.getElementById('lib').innerHTML=h}
function build(p){P=p;I=[];p.secs.forEach(function(s,k){s.q.forEach(function(q,n){I.push({s:k,n:n,q:q,a:null,m:false,v:false,t:0})})})}
function stt(y){return !y.v?'nv':(y.a!==null&&y.m)?'am':y.m?'mr':y.a!==null?'an':'na'}
function hms(t){t=Math.max(0,Math.round(t));var h=Math.floor(t/3600),m=Math.floor(t%3600/60),q=t%60;return (h<10?'0':'')+h+':'+(m<10?'0':'')+m+':'+(q<10?'0':'')+q}
function showT(){var e=document.getElementById('tt');if(e){e.textContent=hms(left);e.classList.toggle('low',left<300)}}
function lap(){var n=Date.now();if(I&&I[cur])I[cur].t+=(n-q0)/1000;q0=n}
function isFs(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function fsOK(){return !!(document.fullscreenEnabled||document.webkitFullscreenEnabled)}
function enterFs(){var e=document.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;if(f&&fsOK())try{var r=f.call(e);if(r&&r.catch)r.catch(function(){})}catch(x){}}
function exitFs(){var f=document.exitFullscreen||document.webkitExitFullscreen;if(f&&isFs())try{var r=f.call(document);if(r&&r.catch)r.catch(function(){})}catch(x){}}
function toggleFs(){if(isFs())exitFs();else enterFs()}
function fsLabel(){return isFs()?'Exit Full Screen':'Full Screen'}
function fsBtn(){return fsOK()?'<button class="tb2 fsb" data-a="fs">'+fsLabel()+'</button>':''}
var fsByExam=false;
function onFs(){document.querySelectorAll('.fsb').forEach(function(b){b.textContent=fsLabel()});setTimeout(function(){if(!cb.hidden)fitImg()},150)}
document.addEventListener('fullscreenchange',onFs);document.addEventListener('webkitfullscreenchange',onFs);
function bar(t,x){return '<div class="tc-top"><div class="tc-gov"><b>APTET2DSC</b><span>Practice computer-based test</span></div><div class="tc-name">'+esc(t)+'</div><div class="tc-cand">'+x+fsBtn()+'</div></div>'}
function cand(){return '<div class="tc-av"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="#7b8a96"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" fill="#7b8a96"/></svg></div><div><small>Candidate Name</small><b>Aspirant</b></div>'}
var showIns=false,qz=0;
function rt(){return '<div class="tc-rt">Remaining Time: <span id="tt" class="tc-tm"></span></div>'}
function insHtml(){var l=function(k,t){return '<li><span class="pn '+k+' sm">1</span> '+t+'</li>'};
return '<ol class="tc-ol"><li>Total duration of the examination is '+P.min+' minutes.</li><li>The countdown timer at the top right of the screen shows the time left. When it reaches zero the examination ends by itself and the answers you saved are submitted.</li><li>The Question Palette on the right shows the status of each question:<ul class="tc-ul">'+l('nv','You have not visited the question yet.')+l('na','You have not answered the question.')+l('an','You have answered the question.')+l('mr','You have not answered the question, but have marked it for review.')+'<li><span class="pn am sm">1</span> You have answered the question and marked it for review. This answer will be considered for evaluation.</li></ul></li><li>Click a question number in the palette to go to that question. This does NOT save the answer you selected.</li><li>Click Save &amp; Next to save your answer and go to the next question. Click Mark for Review &amp; Next to save your answer, mark the question for review and go to the next question.</li><li>To select an answer, click one option. Click the same option again, or press Clear Response, to remove it. Your answer counts only after you press Save &amp; Next or Mark for Review &amp; Next.</li><li>Each question carries '+P.mpq+' mark. There is no negative marking.</li><li>Use the section names above the question to move between sections.</li><li>After you submit, you get an analysis with solutions, and you can reattempt the questions you got wrong or skipped.</li></ol>'}
function iv(n){cb.classList.remove('exam');cb.innerHTML=bar(P.title,'<div class="tc-av"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="#7b8a96"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" fill="#7b8a96"/></svg></div><div><small>Candidate Name</small><br><b>Aspirant</b></div>')+(n===1?'<div class="tc-in"><p class="tc-note">This is a practice exam in the style of the AP DSC computer-based test. It is not conducted by the Government.</p><h2>General Instructions</h2>'+insHtml()+'<div class="tc-bot2"><button class="tb2" data-a="exit">Back to tests</button><button class="tb2 pri" data-a="i2">Next &gt;</button></div></div>':'<div class="tc-in"><h2>Declaration</h2><p>Default language: <b>English</b> (the question images show English and Telugu together).</p><p><label><input type="checkbox" id="agree"> I have read and understood the instructions. I will take this practice test honestly and without using any other help.</label></p><div class="tc-bot2"><button class="tb2" data-a="i1">&lt; Previous</button><button class="tb2 pri" data-a="begin" disabled>I am ready to begin</button></div></div>')}
function intro(p){fsByExam=!isFs();if(fsByExam)enterFs();build(p);left=p.min*60;done=false;showIns=false;document.body.style.overflow='hidden';cb.hidden=false;cb.scrollTop=0;iv(1)}
function start(){done=false;cur=0;left=P.min*60;q0=Date.now();clearInterval(ct);ct=setInterval(function(){left--;showT();if(left<=0){lap();finish()}},1000);render()}
function fitImg(){var im=cb.querySelector('.qimg.fit'),qb=cb.querySelector('.tc-qb');if(!im||!qb||!im.naturalWidth)return;var o=cb.querySelector('.tc-opts'),aw=qb.clientWidth-34,ah=qb.clientHeight-34-(o?o.offsetHeight:0)-12,s=Math.min(aw/im.naturalWidth,ah/im.naturalHeight);s=Math.max(.75,Math.min(1.5,s));im.style.width=Math.round(im.naturalWidth*s)+'px'}
window.addEventListener('resize',function(){if(!cb.hidden)fitImg()});
function render(){var x=I[cur];x.v=true;if(x.d===undefined)x.d=x.a;var c={an:0,na:0,nv:0,mr:0,am:0},op='',pal='';
I.forEach(function(y,i){if(y.s===x.s){var t=stt(y);c[t]++;pal+='<button class="pn '+t+(i===cur?' cur':'')+'" data-g="'+i+'" aria-label="Question '+(y.n+1)+'">'+(y.n+1)+'</button>'}});
x.q[1].forEach(function(o,j){op+='<label class="tc-opt"><input type="radio" name="o" data-o="'+j+'"'+(x.d===j?' checked':'')+'> <span>'+(x.q[4]?(j+1):(j+1)+'. '+esc(o))+'</span></label>'});
var lg=function(k,n,t){return '<div><span class="pn '+k+' sm">'+n+'</span>'+t+'</div>'};
var h=bar(P.title,rt())+'<div class="tc-sec"><span>Sections</span>'+P.secs.map(function(s,k){return '<button data-s="'+k+'" class="'+(k===x.s?'on':'')+'">'+esc(s.n)+'</button>'}).join('')+'</div><div class="tc-main"><div class="tc-left"><div class="tc-qh"><b>Question No. '+(x.n+1)+'</b><span>Marks for correct answer '+P.mpq+' | Negative Marks 0</span>'+(x.q[4]?'<span class="tc-zm">Zoom <button class="tb2" data-a="zo" aria-label="Zoom out">&minus;</button><button class="tb2" data-a="zf">Fit</button><button class="tb2" data-a="zi" aria-label="Zoom in">+</button></span>':'')+'</div><div class="tc-qb">'+qh(x.q)+'<div class="tc-opts'+(x.q[4]?' row':'')+'">'+op+'</div></div><div class="tc-foot"><div class="tc-bot"><div><button class="tb2" data-a="mr">Mark for Review &amp; Next</button><button class="tb2" data-a="cl">Clear Response</button></div><button class="tb2 pri" data-a="sn">Save &amp; Next</button></div><div class="tc-bot2"><button class="tb2" data-a="pv">&lt;&lt; Back</button><button class="tb2" data-a="nx">Next &gt;&gt;</button></div></div></div><aside class="tc-pal"><div class="tc-pc">'+cand()+'</div><div class="tc-leg">'+lg('an',c.an,'Answered')+lg('na',c.na,'Not Answered')+lg('nv',c.nv,'Not Visited')+lg('mr',c.mr,'Marked for Review')+'<div class="wide"><span class="pn am sm">'+c.am+'</span>Answered &amp; Marked for Review (will be considered for evaluation)</div></div><div class="tc-ph">'+esc(P.secs[x.s].n)+'</div><p class="tc-ch">Choose a Question</p><div class="pal">'+pal+'</div><div class="tc-pb"><button class="tb2" data-a="ins">Instructions</button><button class="tb2 pri" data-a="sb">Submit</button></div></aside></div>'+(showIns?'<div class="tc-insp"><div class="tc-in"><h2>Instructions</h2>'+insHtml()+'<button class="tb2 pri" data-a="ins">Close</button></div></div>':'');
cb.classList.add('exam');cb.innerHTML=h;showT();var fi=cb.querySelector('.qimg.fit');if(fi){fitImg();fi.onload=fitImg}var on=cb.querySelector('.tc-sec .on');if(on&&on.scrollIntoView)on.scrollIntoView({inline:'center',block:'nearest'})}
function confirmSub(){cb.classList.remove('exam');var h=bar(P.title,rt())+'<div class="tc-in"><h2>Exam Summary</h2><div class="scroll"><table><thead><tr><th>Section Name</th><th>No. of Questions</th><th>Answered</th><th>Not Answered</th><th>Marked for Review</th><th>Answered &amp; Marked for Review</th><th>Not Visited</th></tr></thead><tbody>';
P.secs.forEach(function(s,k){var a=I.filter(function(y){return y.s===k}),n=function(t){return a.filter(function(y){return stt(y)===t}).length};h+='<tr><td>'+esc(s.n)+'</td><td>'+a.length+'</td><td>'+n('an')+'</td><td>'+n('na')+'</td><td>'+n('mr')+'</td><td>'+n('am')+'</td><td>'+n('nv')+'</td></tr>'});
cb.innerHTML=h+'</tbody></table></div><p><b>Are you sure you want to submit this group?</b> You cannot change your answers after submitting.</p><button class="tb2 pri" data-a="yes">Yes</button><button class="tb2" data-a="no">No</button></div>';showT()}
function finish(){clearInterval(ct);done=true;
var A={id:Date.now(),date:new Date().toLocaleString('en-IN'),title:P.title,mpq:P.mpq,min:P.min,used:P.min*60-Math.max(0,left),secs:P.secs.map(function(s){return s.n}),items:I.map(function(y){return{s:y.s,n:y.n,q:y.q,a:y.a,t:Math.round(y.t),m:y.m}})};
var H=ld('apt-att');H.unshift(A);H=H.slice(0,12);while(H.length&&!sv('apt-att',H))H.pop();
result(A);cb.scrollTop=0}
function result(A,f){cb.classList.remove('exam');AT=A;f=f||'all';curF=f;var it=A.items,m=function(v){return +(v*A.mpq).toFixed(2)};
var S=function(y){return y.a===null?'skip':y.a===y.q[2]?'ok':'bad'},c={ok:0,bad:0,skip:0};
it.forEach(function(y){c[S(y)]++});var at=c.ok+c.bad,ac=at?Math.round(c.ok/at*100):0;
var h=bar(A.title,'<span>Analysis</span>')+'<div class="tc-q" style="max-width:860px;margin:auto"><div class="score" role="status">You scored '+m(c.ok)+' out of '+m(it.length)+'</div><div class="grid">'+[['Accuracy',ac+'%'],['Correct',c.ok],['Wrong',c.bad],['Skipped',c.skip],['Time used',fmt(A.used)]].map(function(x){return '<div class="card"><p class="big">'+x[1]+'</p><p>'+x[0]+'</p></div>'}).join('')+'</div>';
h+='<h2>Section-wise analysis</h2><div class="scroll"><table><thead><tr><th>Section</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Accuracy</th><th>Time</th></tr></thead><tbody>';
A.secs.forEach(function(n,k){var a=it.filter(function(y){return y.s===k}),o=a.filter(function(y){return S(y)==='ok'}).length,w=a.filter(function(y){return S(y)==='bad'}).length,t=a.reduce(function(s,y){return s+y.t},0);h+='<tr><td>'+esc(n)+'</td><td>'+o+'</td><td>'+w+'</td><td>'+(a.length-o-w)+'</td><td>'+(o+w?Math.round(o/(o+w)*100):0)+'%</td><td>'+fmt(t)+'</td></tr>'});
h+='</tbody></table></div><h2 id="qwise">Question-wise analysis</h2><div class="chips">'+[['all','All'],['bad','Wrong'],['skip','Skipped'],['ok','Correct']].map(function(x){return '<button class="chip" data-f="'+x[0]+'" aria-pressed="'+(f===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>';
it.forEach(function(y,i){var s=S(y);if(f!=='all'&&f!==s)return;
h+='<div class="q" style="border-left:5px solid var(--'+(s==='ok'?'ok':s==='bad'?'bad':'line')+')"><p>'+(i+1)+'. '+(y.q[4]?'':esc(y.q[0]))+'</p>'+(y.q[4]?'<img class="qimg" src="'+qimg(y.q[4])+'" alt="Question image">':'')+'<p style="font-weight:400;font-size:.9rem;color:var(--muted);margin:0 0 8px">'+esc(A.secs[y.s])+' | '+({ok:'Correct',bad:'Wrong',skip:'Skipped'})[s]+' | Time '+fmt(y.t)+'</p>';
y.q[1].forEach(function(o,j){h+='<div class="opt'+(j===y.q[2]?' ok':j===y.a?' bad':'')+'">'+esc(o)+(j===y.q[2]?' (correct)':j===y.a?' (your answer)':'')+'</div>'});
var tx=teOf(y.q);h+='<p class="exp"><b>Explanation:</b> '+esc(y.q[3]||'No explanation was added for this question. The correct answer is '+y.q[1][y.q[2]]+'.')+'</p>'+(tx?'<p class="exp" lang="te"><b>వివరణ:</b> '+esc(tx)+'</p>':'')+'</div>'});
cb.innerHTML=h+'<div class="tc-act">'+(c.bad+c.skip?'<button class="btn" data-a="re">Reattempt wrong and skipped</button>':'')+'<button class="btn ghost" data-a="exit">Close</button></div></div>'}
function reat(){var secs=[];AT.secs.forEach(function(n,k){var q=AT.items.filter(function(y){return y.s===k&&y.a!==y.q[2]}).map(function(y){return y.q});if(q.length)secs.push({n:n,q:q})});
var n=secs.reduce(function(a,s){return a+s.q.length},0);intro({title:'Reattempt: '+AT.title.replace(/^Reattempt: /,''),min:Math.max(5,Math.ceil(AT.min*n/AT.items.length)),mpq:AT.mpq,secs:secs})}
function closeCbt(){cb.classList.remove('exam');if(fsByExam)exitFs();fsByExam=false;clearInterval(ct);cb.hidden=true;cb.innerHTML='';document.body.style.overflow='';dash();lib()}
function dash(){var H=ld('apt-att'),el=document.getElementById('dashBody');clr=false;
if(!H.length){el.innerHTML='<div class="card"><p>No attempts yet. Take a mock test and your analysis will appear here.</p></div>';return}
var S=function(y){return y.a===null?'skip':y.a===y.q[2]?'ok':'bad'},agg={},tp=0,to=0,tw=0,best=0,rows='';
H.forEach(function(A,i){var o=0,w=0;A.items.forEach(function(y){var s=S(y),g=agg[A.secs[y.s]]||(agg[A.secs[y.s]]={o:0,n:0,t:0});g.n++;g.t+=y.t;if(s==='ok'){o++;g.o++}else if(s==='bad')w++});
var pct=Math.round(o/A.items.length*100);tp+=pct;to+=o;tw+=w;best=Math.max(best,pct);
rows+='<tr><td>'+esc(A.date)+'</td><td>'+esc(A.title)+'</td><td>'+(+(o*A.mpq).toFixed(2))+' / '+(+(A.items.length*A.mpq).toFixed(2))+'</td><td>'+(o+w?Math.round(o/(o+w)*100):0)+'%</td><td>'+fmt(A.used)+'</td><td><button class="chip" data-v="'+i+'">Analysis</button></td></tr>'});
var sec=Object.keys(agg).map(function(n){var g=agg[n];return{n:n,p:Math.round(g.o/g.n*100),t:g.t/g.n}}).sort(function(a,b){return a.p-b.p});
el.innerHTML='<div class="grid">'+[['Tests attempted',H.length],['Average score',Math.round(tp/H.length)+'%'],['Best score',best+'%'],['Accuracy',(to+tw?Math.round(to/(to+tw)*100):0)+'%']].map(function(x){return '<div class="card"><p class="big">'+x[1]+'</p><p>'+x[0]+'</p></div>'}).join('')+'</div>'+
'<h2>Strong and weak sections</h2>'+(sec.length>1?'<p class="lead">Start with <b>'+esc(sec[0].n)+'</b> and <b>'+esc(sec[1].n)+'</b>, your lowest scoring sections.</p>':'')+
'<div class="scroll"><table><thead><tr><th>Section</th><th>Questions correct</th><th>Avg time per question</th></tr></thead><tbody>'+sec.map(function(s){return '<tr><td>'+esc(s.n)+'</td><td><div class="pc"><i style="width:'+s.p+'%"></i></div>'+s.p+'%</td><td>'+Math.round(s.t)+' sec</td></tr>'}).join('')+'</tbody></table></div>'+
'<h2>Recent attempts</h2><div class="scroll"><table><thead><tr><th>Date</th><th>Test</th><th>Score</th><th>Accuracy</th><th>Time</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div><p style="margin-top:16px"><button class="btn ghost" id="clr">Clear history</button></p>'}
cb.onchange=function(e){if(e.target.id==='agree')cb.querySelector('[data-a=begin]').disabled=!e.target.checked};
cb.onclick=function(e){var t=e.target.closest('[data-a],[data-o],[data-g],[data-s],[data-f]');if(!t)return;var d=t.dataset,L=I?I.length-1:0,x=I&&I[cur];
if(d.f!==undefined)return result(AT,d.f);
if(d.a==='re')return reat();
if(d.a==='fs')return toggleFs();
if(d.a==='exit')return closeCbt();
if(d.a==='i2')return iv(2);
if(d.a==='i1')return iv(1);
if(d.a==='begin')return start();
if(d.a==='yes')return finish();
if(d.a==='no'){q0=Date.now();return render()}
if(done)return;
if(d.a==='zi'||d.a==='zo'||d.a==='zf'){var ZL=[0,1,1.25,1.5,2],zk=ZL.indexOf(qz);qz=d.a==='zf'?0:d.a==='zi'?ZL[Math.min(zk+1,4)]:ZL[Math.max(zk-1,0)];var qb=cb.querySelector('.tc-qb'),sc=qb?qb.scrollTop:0;render();qb=cb.querySelector('.tc-qb');if(qb)qb.scrollTop=sc;return}
if(d.a==='ins'){showIns=!showIns;return render()}
lap();
if(d.o!==undefined)x.d=(x.d===+d.o)?null:+d.o;
else{var go=function(i){x.d=x.a;cur=Math.max(0,Math.min(i,L))};
if(d.g!==undefined)go(+d.g);
else if(d.s!==undefined)go(I.findIndex(function(y){return y.s===+d.s}));
else switch(d.a){case 'sn':x.a=x.d===undefined?x.a:x.d;x.m=false;cur=Math.min(cur+1,L);break;case 'mr':x.a=x.d===undefined?x.a:x.d;x.m=true;cur=Math.min(cur+1,L);break;case 'cl':x.a=null;x.d=null;x.m=false;break;case 'pv':go(cur-1);break;case 'nx':go(cur+1);break;case 'sb':x.d=x.a;return confirmSub()}
cb.scrollTop=0}
render()};
document.getElementById('dashBody').onclick=function(e){var t=e.target.closest('button');if(!t)return;
if(t.dataset.v!==undefined){cb.hidden=false;document.body.style.overflow='hidden';result(ld('apt-att')[+t.dataset.v]);cb.scrollTop=0}
else if(t.id==='clr'){if(!clr){clr=true;t.textContent='Click again to clear all history'}else{sv('apt-att',[]);dash()}}};
document.getElementById('modeChips').onclick=function(e){if(e.target.closest('[data-fsp]'))return toggleFs();var b=e.target.closest('[data-m]');if(!b)return;mode=b.dataset.m;sr=null;flt='All';lib()};
document.getElementById('fltChips').onclick=function(e){var b=e.target.closest('[data-f]');if(!b)return;flt=b.dataset.f;lib()};
document.getElementById('tabs').onclick=function(e){var b=e.target.closest('[data-t]');if(!b)return;sr=b.textContent.replace(/ \(\d+\)$/,'');lib()};
document.getElementById('tabL').onclick=function(){document.getElementById('tabs').scrollBy({left:-240,behavior:'smooth'})};
document.getElementById('tabR').onclick=function(){document.getElementById('tabs').scrollBy({left:240,behavior:'smooth'})};
document.getElementById('lib').onclick=function(e){var b=e.target.closest('[data-k]');if(!b)return;var k=b.dataset.k,id=b.dataset.i;
if(k==='go')intro(byId(id));
else if(k==='sol'||k==='ana'){var A=ld('apt-att')[+b.dataset.a];if(!A)return;cb.hidden=false;document.body.style.overflow='hidden';result(A);cb.scrollTop=0;if(k==='sol')document.getElementById('qwise').scrollIntoView()}
else if(k==='rm'){sv('apt-papers',ld('apt-papers').filter(function(p){return String(p.id)!==id}));lib()}
else if(k==='sh'){var u=location.href.split('#')[0]+'#mocktests';try{if(navigator.share)navigator.share({title:'APTET2DSC mock tests',url:u});else navigator.clipboard.writeText(u).then(function(){b.textContent='Link copied'})}catch(x){}}};
lib();
})();
