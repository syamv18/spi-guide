(function(){
var G=window.GUIDE,F={},S=window.SHOTS,main=document.getElementById('main'),$=function(i){return document.getElementById(i)};
Object.keys(G.features).forEach(function(k){F[k]=G.features[k]});
var R={};G.roles.forEach(function(r){R[r.id]=r});
function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function md(s){return e(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')}
function get(k){try{return localStorage.getItem('spi-guide:'+k)}catch(x){return null}}function set(k,v){try{localStorage.setItem('spi-guide:'+k,v)}catch(x){}}
var done={};try{done=JSON.parse(get('done')||'{}')||{}}catch(x){}
function ul(a){return'<ul>'+a.map(function(x){return'<li>'+md(x)+'</li>'}).join('')+'</ul>'}
function tbl(h,rows,raw){return'<div class="tw"><table><thead><tr>'+h.map(function(x){return'<th>'+e(x)+'</th>'}).join('')+'</tr></thead><tbody>'+rows.map(function(r){return'<tr>'+r.map(function(c){return'<td>'+(raw?c:md(c))+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}
function shot(id){var s=S[id];return'<figure><button type="button" class="shot" data-shot="'+id+'" aria-label="Enlarge: '+e(s.alt)+'"><img loading="lazy" src="assets/img/'+id+'.webp" width="'+s.w+'" height="'+s.h+'" alt="'+e(s.alt)+'">'+s.boxes.map(function(b){return'<span class="box" data-n="'+b.n+'" style="left:'+b.x+'%;top:'+b.y+'%;width:'+b.w+'%;height:'+b.h+'%"><b>'+b.n+'</b></span>'}).join('')+'</button><figcaption>'+e(s.alt)+'. Made-up data.</figcaption></figure>'}
function feat(k){var x=F[k],marked={};x.shots.forEach(function(i){S[i].boxes.forEach(function(b){marked[b.n]=1})});
return'<details class="f" id="'+x.id+'"><summary><h3>'+e(x.title)+'</h3><span class="dn">'+(done[x.id]?'✓ Done':'')+'</span></summary><div class="in"><p>'+md(x.why)+'</p>'
+'<div class="note where"><span><strong>Where:</strong> '+e(x.menu)+'</span>'+(x.url?'<code>'+e(x.url)+'</code><button type="button" class="btn" data-copy="'+e(x.url)+'">Copy</button>':'')+'</div>'
+(x.before.length?'<h4>Before you start</h4>'+ul(x.before):'')
+'<div class="body'+(x.shots.length?'':' solo')+'"><div><h4 style="margin-top:0">Steps</h4><ol class="steps">'+x.steps.map(function(s,i){var n=i+1;return'<li'+(marked[n]?' class="has" data-n="'+n+'"':'')+'><span class="num">'+n+'</span><span>'+md(s)+'</span></li>'}).join('')+'</ol></div>'+(x.shots.length?'<div>'+x.shots.map(shot).join('')+'</div>':'')+'</div>'
+(x.outcome.length||x.watch.length?'<div class="two">'+(x.outcome.length?'<div class="note green"><strong>What you get</strong>'+ul(x.outcome)+'</div>':'')+(x.watch.length?'<div class="note yellow"><strong>Watch out</strong>'+ul(x.watch)+'</div>':'')+'</div>':'')
+'<p style="margin-top:14px"><label><input type="checkbox" data-done="'+x.id+'"'+(done[x.id]?' checked':'')+'> I have done this</label></p></div></details>'}
function card(h,i,t,d){return'<a class="card" href="#'+h+'"><strong>'+i+' '+e(t)+'</strong><span>'+e(d)+'</span></a>'}
function head(i,t,l){return'<div class="ico" aria-hidden="true">'+i+'</div><h1>'+e(t)+'</h1><p class="lead">'+md(l)+'</p>'}
function H2(id,t){return'<h2 id="'+id+'">'+e(t)+'</h2>'}
var P={
home:['🏠','Home',function(){return head('📘','SPI Guide','How to use the NIAT SPI Dashboard, step by step. Pick your role and start.')
+'<div class="note blue"><p><strong>New here?</strong> Read <a href="#how-score-works">How the score works</a> first (it is short). Then open your role below.</p></div>'
+H2('roles','Pick your role')+'<div class="cards">'+G.roles.map(function(r){return card('role-'+r.id,r.icon,r.name,r.purpose)}).join('')+'</div>'
+H2('basics','Learn the basics')+'<div class="cards">'+['what-is-spi','how-score-works','flows','shared','glossary','troubleshooting','faq'].map(function(k){return card(k,P[k][0],P[k][1],P[k][3])}).join('')+'</div>'
+H2('who','Who can do what')+tbl(['Role','Sees','Main job'],G.roles.map(function(r){return['<a href="#role-'+r.id+'">'+e(r.name)+'</a>',e(r.scope),e(r.purpose)]}),1)
+H2('about','About this guide')+ul(['Open a task to see its steps. **Orange numbers** on a picture match the step numbers. Click a picture to enlarge it.','Tick "I have done this" to track your progress. It is saved only in this browser.','Every student, college and number in the pictures is **made up**.'])}],
'what-is-spi':['💡','What SPI is',function(){return head('💡','What SPI is','SPI means Skill Performance Index. It is one number from 0 to 10 that sums up how a student did in a semester.')
+H2('why','Why it exists')+'<p>Attendance and quiz marks sit in different places. SPI brings them together, so a student knows what to improve and staff know who needs help.</p>'
+H2('parts','What is on the dashboard')+tbl(['Part','What it answers'],[['Attendance','Is the student coming to NIAT classes?'],['Assessments','How are quizzes and skill assessments going?'],['Interim SPI','Where does the student stand so far?'],['Final SPI','What is the semester result?'],['SPI Outreach','Has every section been told about SPI?']])
+H2('rules','What a student must do to earn an SPI')+ul(['Attendance of **80% or more in every course**.','Write the **Final Skill Assessment** in every course.','No malpractice.'])
+H2('tiers','Attendance groups')+tbl(['Group','Attendance'],[['Eligible','80% or more'],['Recovery','60% to 79%'],['At Risk','50% to 59%'],['Ineligible','Below 50%']])
+'<div class="note"><p>Only NIAT subject classes count: Tech, Math, Aptitude and English. Intro to NIAT and college subjects do not. So the number can differ from the Learning Portal.</p></div>'},'SPI in simple words, and who earns it.'],
'how-score-works':['🧮','How the score works',function(){var L=[['90 to 100','A+','10'],['80 to 89.99','A','9'],['70 to 79.99','B','8'],['60 to 69.99','C','7'],['50 to 59.99','D','6'],['Below 50','F','0'],['Absent','Ab','0']];
return head('🧮','How the score works','Three steps: a score for each course, a level for each course, then one SPI.')
+H2('step1','1. Each course gets a score out of 100')+'<div class="bar" role="img" aria-label="Classroom Quizzes 10%, Module Quizzes 15%, Skill Assessments 25%, Final Skill Assessment 50%"><span style="width:10%;background:#5b7bb5">10%</span><span style="width:15%;background:#3f63ad">15%</span><span style="width:25%;background:#2563eb">25%</span><span style="width:50%;background:#0b1f4d">Final 50%</span></div>'
+tbl(['Part','Counts for'],[['Classroom Quizzes (CQ)','10%'],['Module Quizzes (MQ)','15%'],['Skill Assessments (SA)','25%'],['Final Skill Assessment (FSA)','50%']])
+ul(['A missed quiz counts as **0**.','A part below **50%** earns **nothing** for that part.'])
+'<div class="note green"><p><strong>Example.</strong> CQ 80, MQ 70, SA 90, FSA 85.</p><p>(80 × 10%) + (70 × 15%) + (90 × 25%) + (85 × 50%) = 8 + 10.5 + 22.5 + 42.5 = <strong>83.5</strong>, which is level A.</p></div>'
+'<div class="note yellow"><p><strong>Same student, but MQ 40.</strong> 40 is below 50, so MQ earns 0.</p><p>8 + 0 + 22.5 + 42.5 = <strong>73</strong>, which is level B.</p></div>'
+H2('step2','2. The score becomes a level and points')+tbl(['Course score','Level','Points'],L)+'<p>F and Ab are a <strong>Skill Debt</strong>.</p>'
+H2('step3','3. The points become the SPI')+'<p>Multiply each course\'s points by its credits. Add them up. Divide by the total credits.</p>'+tbl(['Course','Level','Points','Credits','Points × credits'],[['Web Development','A','9','4','36'],['Mathematics','B','8','4','32'],['English','A+','10','2','20'],['**Total**','','','**10**','**88**']])+'<p><strong>SPI = 88 ÷ 10 = 8.8</strong></p>'
+H2('interim','Interim and final')+ul(['**Interim SPI** uses only what has been held so far, scaled to 100. With CQ 80, MQ 70 and SA 90: (8 + 10.5 + 22.5) ÷ 50 × 100 = **82%**.','**Final SPI** includes the FSA and is published by a Super Admin.','For some batches the method is **FSA only**. Then the FSA counts for 100% of the course score.'])
+H2('debt','Skill Debt')+ul(['Any F or Ab puts the **SPI on hold**. The report shows Skill Debt in place of the number.','To clear it, re-attempt that course\'s FSA and score **50% or more**.','Until it is cleared, it pauses MINT, BRAVE, GRIT, placements and internships.','The report asks students to clear it within the next cycle.'])},'Weights, levels and a worked example.'],
flows:['🔁','Who does what, when',function(){return head('🔁','Who does what, when','The main jobs from start to end. Each box shows who acts.')+G.flows.map(function(f,i){return H2('flow-'+(i+1),f[0])+'<p class="mut">'+e(f[1])+'</p><ol class="flow">'+f[2].map(function(s,j){return'<li class="r-'+s[0]+'"><b>'+(j+1)+'. '+e(R[s[0]].name)+'</b>'+e(s[1])+'</li>'}).join('')+'</ol>'}).join('')},'The main jobs from start to end.'],
shared:['🧰','Tasks for everyone',function(){return head('🧰','Tasks for everyone','Signing in, filters, exports and your profile work the same for all staff.')+G.shared.map(feat).join('')},'Sign in, filter, export, profile.'],
glossary:['📖','Glossary',function(){return head('📖','Glossary','Short meanings of the words you see on the dashboard.')+tbl(['Word','Meaning'],G.glossary.map(function(g){return['**'+g[0]+'**',g[1]]}))},'Short meanings of SPI words.'],
troubleshooting:['🩺','Troubleshooting',function(){return head('🩺','Troubleshooting','Find what you see, then try the fix.')+tbl(['What you see','Likely reason','What to do'],G.trouble)+H2('byrole','Problems by role')+G.roles.map(function(r){return'<h4>'+r.icon+' '+e(r.name)+'</h4>'+tbl(['What you see','Likely reason','What to do'],r.problems)}).join('')},'What you see and how to fix it.'],
faq:['❓','Questions',function(){return head('❓','Questions','Short answers to common questions.')+G.faq.map(function(q,i){return'<h2 id="q'+i+'" style="font-size:19px;margin-top:24px">'+e(q[0])+'</h2><p>'+e(q[1])+'</p>'}).join('')},'Short answers to common questions.']};
function rolePage(r){var n=r.features.length;return head(r.icon,r.name,r.purpose)
+'<div class="note"><p><strong>You see:</strong> '+e(r.scope)+'</p><p><strong>Your menu:</strong> '+r.menu.map(function(m){return'<span class="chip">'+e(m)+'</span>'}).join('')+'</p><p><strong>You work with:</strong> '+r.works.map(function(w){return'<a class="chip" href="#role-'+w+'">'+e(R[w].name)+'</a>'}).join('')+'</p></div>'
+H2('know-first','Know this first')+ul(r.rules)+(r.id==='superadmin'?'<p><a href="#role-admin">Open the Admin guide</a> for all other tasks.</p>':'')
+(n?H2('tasks','Your tasks')+'<p class="mut">'+(r.id==='student'?'Click a task to open its steps.':'Click a task to open its steps. For signing in, filters and exports see <a href="#shared">Tasks for everyone</a>.')+'</p>'+r.features.map(feat).join(''):'')
+H2('problems','If something goes wrong')+tbl(['What you see','Likely reason','What to do'],r.problems)}
var cur;
function find(h){if(!h)return{p:'home'};if(P[h])return{p:h};if(h.indexOf('role-')===0&&R[h.slice(5)])return{p:h};
 var i=h.indexOf('/');if(i>0){var a=find(h.slice(0,i));if(a)return{p:a.p,t:h.slice(i+1)}}
 var k=Object.keys(F).filter(function(k){return F[k].id===h})[0];if(k){if(cur&&cur.indexOf('role-')===0&&R[cur.slice(5)].features.indexOf(k)>=0)return{p:cur,t:h};if(G.shared.indexOf(k)>=0)return{p:'shared',t:h};var r=G.roles.filter(function(r){return r.features.indexOf(k)>=0})[0];return{p:'role-'+r.id,t:h}}
 if(cur&&$(h))return{p:cur,t:h};return null}
function nav(){function a(id,i,t,x){return'<a class="nl" href="#'+id+'"'+(cur===id?' aria-current="page"':'')+'><i aria-hidden="true">'+i+'</i>'+e(t)+(x?'<b>'+x+'</b>':'')+'</a>'}
$('nav').innerHTML=a('home','🏠','Home')+'<p class="nh">Start here</p>'+['what-is-spi','how-score-works','flows','shared'].map(function(k){return a(k,P[k][0],P[k][1])}).join('')+'<p class="nh">Role guides</p>'+G.roles.map(function(r){var d=r.features.filter(function(k){return done[F[k].id]}).length;return a('role-'+r.id,r.icon,r.name,r.features.length?d+'/'+r.features.length:'')}).join('')+'<p class="nh">Help</p>'+['glossary','troubleshooting','faq'].map(function(k){return a(k,P[k][0],P[k][1])}).join('')}
function render(){var h=decodeURIComponent(location.hash.slice(1)),r=find(h)||{p:'home'},re=cur!==r.p;cur=r.p;if(re){var isR=cur.indexOf('role-')===0,name=isR?R[cur.slice(5)].name:P[cur][1];main.innerHTML=isR?rolePage(R[cur.slice(5)]):P[cur][2]();document.title=cur==='home'?'SPI Guide':name+' · SPI Guide';$('crumbs').innerHTML=cur==='home'?'SPI Guide':'<a href="#home">SPI Guide</a> / '+(isR?'Role guides / ':'')+e(name);
$('toc').innerHTML=[].map.call(main.querySelectorAll('h2[id],details.f'),function(x){return'<a href="#'+(x.id)+'"'+(x.tagName==='DETAILS'?' style="padding-left:16px"':'')+'>'+e(x.tagName==='H2'?x.textContent:x.querySelector('h3').textContent)+'</a>'}).join('');nav()}
close();var t=r.t&&$(r.t);if(t){if(t.tagName==='DETAILS')t.open=true;t.scrollIntoView()}else{scrollTo(0,0);if(re)main.focus({preventScroll:true})}}
function close(){$('side').classList.remove('open');$('scrim').hidden=true;$('menu').setAttribute('aria-expanded','false')}
var lbFrom;function lbClose(){$('lb').hidden=true;$('lbc').innerHTML='';if(lbFrom)lbFrom.focus()}
document.addEventListener('click',function(ev){var t=ev.target,x;
if(!t.closest('.find,#results'))$('results').hidden=true;
if(!$('lb').hidden&&t.closest('#lb')){lbClose();return}
if(x=t.closest('[data-shot]')){lbFrom=x;$('lbc').innerHTML=x.outerHTML;$('lb').hidden=false;$('lbx').focus();return}
if(x=t.closest('[data-copy]')){var u=x.dataset.copy;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){x.textContent='Copied'},function(){x.textContent='Select and copy'});setTimeout(function(){x.textContent='Copy'},1500);return}
if(x=t.closest('.steps li.has')){var d=x.closest('details'),on=!x.classList.contains('on');d.querySelectorAll('.on').forEach(function(y){y.classList.remove('on')});if(on){x.classList.add('on');d.querySelectorAll('.box[data-n="'+x.dataset.n+'"]').forEach(function(y,i){y.classList.add('on');if(!i)y.closest('.shot').scrollIntoView({block:'nearest'})})}return}
if((x=t.closest('a[href^="#"]'))&&x.getAttribute('href')===location.hash){ev.preventDefault();render()}});
document.addEventListener('change',function(ev){var i=ev.target.dataset.done;if(!i)return;if(ev.target.checked)done[i]=1;else delete done[i];set('done',JSON.stringify(done));ev.target.closest('details').querySelector('.dn').textContent=done[i]?'✓ Done':'';nav()});
var IX=[];Object.keys(P).forEach(function(k){IX.push([P[k][1],k,k==='home'?'':'Page',''])});G.roles.forEach(function(r){IX.push([r.name,'role-'+r.id,'Role guide',r.purpose]);r.features.forEach(function(k){var x=F[k];IX.push([x.title,'role-'+r.id+'/'+x.id,r.name,x.why+x.menu+x.steps.join(' ')+x.watch.join(' ')])})});G.shared.forEach(function(k){IX.push([F[k].title,'shared/'+F[k].id,'Tasks for everyone',F[k].why+F[k].steps.join(' ')])});G.glossary.forEach(function(g){IX.push([g[0],'glossary','Glossary: '+g[1],''])});G.faq.forEach(function(q,i){IX.push([q[0],'faq/q'+i,'Questions',q[1]])});G.trouble.forEach(function(q){IX.push([q[0],'troubleshooting','Troubleshooting',q[1]+q[2]])});
var q=$('q'),sel=0;function links(){return $('results').querySelectorAll('a')}
q.addEventListener('input',function(){var w=q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);sel=0;if(!w.length){$('results').hidden=true;return}
var m=IX.map(function(i){var t=i[0].toLowerCase(),a=(t+' '+i[2]+' '+i[3]).toLowerCase();if(!w.every(function(x){return a.indexOf(x)>=0}))return null;return[w.every(function(x){return t.indexOf(x)>=0})?(t.indexOf(w[0])===0?0:1):2,i]}).filter(Boolean).sort(function(a,b){return a[0]-b[0]}).slice(0,14);
$('results').innerHTML=m.length?m.map(function(x,i){return'<a href="#'+x[1][1]+'"'+(i?'':' class="on"')+'>'+e(x[1][0])+'<small>'+e(x[1][2])+'</small></a>'}).join(''):'<p>Nothing found. Try one word, such as "publish".</p>';$('results').hidden=false});
q.addEventListener('keydown',function(ev){var l=links();if(ev.key==='Escape'){$('results').hidden=true}else if((ev.key==='ArrowDown'||ev.key==='ArrowUp')&&l.length){ev.preventDefault();l[sel].className='';sel=(sel+(ev.key==='ArrowDown'?1:-1)+l.length)%l.length;l[sel].className='on';l[sel].scrollIntoView({block:'nearest'})}else if(ev.key==='Enter'&&l[sel])l[sel].click()});
$('results').addEventListener('click',function(ev){if(ev.target.closest('a')){$('results').hidden=true;q.value=''}});
document.addEventListener('keydown',function(ev){if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();openMenu();q.focus()}if(ev.key==='Escape'){if(!$('lb').hidden)lbClose();close()}});
function openMenu(){$('side').classList.add('open');$('scrim').hidden=innerWidth>900;$('menu').setAttribute('aria-expanded','true')}
$('menu').onclick=openMenu;$('scrim').onclick=close;
function theme(t){document.documentElement.dataset.theme=t;$('theme').textContent=t==='dark'?'☀️ Light':'🌙 Dark'}
theme(get('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));$('theme').onclick=function(){var t=document.documentElement.dataset.theme==='dark'?'light':'dark';set('theme',t);theme(t)};
$('ver').textContent='v'+G.version+' · '+G.date;addEventListener('hashchange',render);render()})();
