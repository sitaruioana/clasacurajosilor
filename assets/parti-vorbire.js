/* Părțile de vorbire: activități în serii de câte șase. */
const SPEECH_LESSONS={cuvant:'Cuvântul – parte de vorbire',substantiv:'Substantivul',adjectiv:'Adjectivul',pronume:'Pronumele personal',verb:'Verbul',numeral:'Numeralul'};
const SPEECH_ACT={cuvant:{grupeaza:'Fabrica de cuvinte',coloreaza:'Colorează cuvintele',intrus:'Găsește intrusul',alegere:'Cuvântul în propoziție'},substantiv:{recunoaste:'Ființe, lucruri și fenomene',propozitie:'Substantivul în propoziție',sortare:'Fabrica de cuvinte',intrus:'Găsește intrusul',coloreaza:'Colorează substantivele',plural:'Scrie pluralul',gen:'Feminin, masculin, neutru',recapitulare:'Recapitulează și consolidează'},adjectiv:{recunoaste:'Descoperă adjectivul',propozitie:'Adjectivul în propoziție',acord:'Potrivește adjectivul',pozitie:'Schimbă poziția adjectivului',formeaza:'Formează adjective',recapitulare:'Recapitulează și consolidează'}};
const SPEECH_INTRUS=[[["bocceluța","bunicul","buclucaș","bujorul"],"buclucaș"],[["caută","cerdacul","codrul","căldarea"],"caută"],[["savantul","scotocea","scaunul","sfoara"],"scotocea"],[["răstimpurile","râul","ramura","răvășit"],"răvășit"],[["zmeul","zburdalnice","zahărul","zăpada"],"zburdalnice"],[["îngăimă","îndemnul","îngerul","încălțămintea"],"îngăimă"],[["mama","morcovul","murmură","mireasma"],"murmură"],[["durdulie","duna","dulapul","drumul"],"durdulie"],[["fetița","frivolă","floarea","fereastra"],"frivolă"],[["apa","alunul","albina","aleargă"],"aleargă"],[["partizanul","pășește","păpădia","papagalul"],"pășește"],[["granița","găleata","ghiduș","ghiozdanul"],"ghiduș"],[["luminișul","lin","lupul","laleaua"],"lin"],[["cristalină","cheseaua","cerdacul","căldarea"],"cristalină"],[["botinele","biblioteca","bucuroasă","banana"],"bucuroasă"],[["elefantul","elevul","elicopterul","etern"],"etern"],[["vitală","vestibulul","vulpea","vioara"],"vitală"],[["taina","tandră","tramvaiul","trenul"],"tandră"],[["eroul","elevul","etern","ecranul"],"etern"],[["două","doisprezece","dormea","doi"],"dormea"],[["povestea","păpușa","prietenul","pășește"],"pășește"],[["aleargă","amabil","ascultă","ajunge"],"amabil"],[["cerdacul","căldarea","codrul","citește"],"citește"],[["frumoasă","frivolă","fetița","falnică"],"fetița"]];
const SPEECH_GROUP=[['fetiță','ființă'],['a scorni','acțiune'],['mărinimos','însușire'],['ninsoare','fenomen al naturii'],['bocceluță','lucru'],['vrabie','ființă'],['a citi','acțiune'],['sprinten','însușire'],['ploaie','fenomen al naturii'],['creion','lucru'],['savant','ființă'],['a murmura','acțiune'],['cristalină','însușire'],['fulger','fenomen al naturii'],['șoșoni','lucru'],['copil','ființă'],['a se răspândi','acțiune'],['încovoiat','însușire'],['tunet','fenomen al naturii'],['căldare','lucru'],['pisică','ființă'],['a căuta','acțiune'],['zburdalnice','însușire'],['ceață','fenomen al naturii']];
const SPEECH_NOUNS=[["cerdac","lucru"],["fetița","ființă"],["bocceluță","lucru"],["Ploaia","fenomen al naturii"],["savantul","ființă"],["chesea","lucru"],["ninsoarea","fenomen al naturii"],["șoșonii","lucru"],["Savantul","ființă"],["cerdac","lucru"],["bocceluță","lucru"],["cheseaua","lucru"],["botinele","lucru"],["Furtuna","fenomen al naturii"],["Bunica","ființă"],["vestibul","lucru"],["vântul","fenomen al naturii"],["bocceluță","lucru"],["vrabie","ființă"],["cerdac","lucru"],["Ceața","fenomen al naturii"],["chesea","lucru"],["fetița","ființă"],["bocceluță","lucru"]];
const SPEECH_NOUN_TEXTS=["În cerdac, fetița și savantul au găsit o bocceluță lângă chesea. Ploaia bătea în geam, iar codrul se zărea dincolo de grădină.","Savantul a pus șoșonii lângă bocceluță. În cerdac, cheseaua stătea pe masă. Afară a început ninsoarea, iar vântul a scuturat copacii.","Bunica a dus botinele și o bocceluță în vestibul. Furtuna a început, iar vântul a zguduit fereastra casei.","Lângă cerdac, fetița și o vrabie au găsit o chesea și o bocceluță. Ceața acoperea codrul, iar liniștea domnea în luminiș."];
const SPEECH_NUMBERS=[['bunic','un'],['bunici','doi'],['mamă','o'],['mame','două'],['cântec','un'],['cântece','două'],['copac','un'],['copaci','doi'],['carte','o'],['cărți','două'],['creion','un'],['creioane','două'],['floare','o'],['flori','două'],['iepure','un'],['iepuri','doi'],['căldare','o'],['căldări','două'],['ghiozdan','un'],['ghiozdane','două'],['fetiță','o'],['fetițe','două'],['savant','un'],['savanți','doi']];
const SPEECH_COUNT=[['dună','singular'],['copaci','plural'],['luminiș','singular'],['flori','plural'],['bocceluță','singular'],['șoșoni','plural'],['pisică','singular'],['cărți','plural'],['râu','singular'],['stele','plural'],['poveste','singular'],['copii','plural'],['savant','singular'],['păduri','plural'],['fulger','singular'],['frunze','plural'],['cerdac','singular'],['bănci','plural'],['floare','singular'],['caiete','plural'],['măr','singular'],['păsări','plural'],['bunic','singular'],['fetițe','plural']];
const SPEECH_PLURAL=[["bocceluță","bocceluțe"],["dună","dune"],["cerdac","cerdacuri"],["căldare","căldări"],["luminiș","luminișuri"],["floare","flori"],["copac","copaci"],["carte","cărți"],["caiet","caiete"],["creion","creioane"],["pisică","pisici"],["vrabie","vrăbii"],["farfurie","farfurii"],["cochilie","cochilii"],["pai","paie"],["os","oase"],["ou","ouă"],["om","oameni"],["copil","copii"],["fiu","fii"],["cuvânt","cuvinte"],["vis","visuri|vise"],["savant","savanți"],["pădure","păduri"]];
const SPEECH_ARTICULATED=[['copil','copii','copiii'],['fiu','fii','fiii'],['geamgiu','geamgii','geamgiii'],['barcagiu','barcagii','barcagiii'],['zarzavagiu','zarzavagii','zarzavagiii'],['macaragiu','macaragii','macaragiii'],['florar','florari','florarii'],['școlar','școlari','școlarii'],['bunic','bunici','bunicii'],['elev','elevi','elevii'],['vecin','vecini','vecinii'],['prieten','prieteni','prietenii'],['iepure','iepuri','iepurii'],['urs','urși','urșii'],['copac','copaci','copacii'],['trandafir','trandafiri','trandafirii'],['lup','lupi','lupii'],['morcov','morcovi','morcovii'],['creion','creioane','creioanele'],['caiet','caiete','caietele'],['floare','flori','florile'],['carte','cărți','cărțile'],['pisică','pisici','pisicile'],['poveste','povești','poveștile']];
const SPEECH_FEMININE=[['învățător','învățătoare'],['bunic','bunică'],['leu','leoaică'],['nepot','nepoată'],['copil','copilă'],['doctor','doctoriță'],['elev','elevă'],['pictor','pictoriță'],['împărat','împărăteasă'],['actor','actriță'],['cântăreț','cântăreață'],['frate','soră'],['unchi','mătușă'],['tată','mamă'],['băiat','fată'],['domn','doamnă'],['prieten','prietenă'],['coleg','colegă'],['vecin','vecină'],['urs','ursoaică'],['lup','lupoaică'],['vulpoi','vulpe'],['cocoș','găină'],['gospodar','gospodină']];
const speechBase='llr/partile-de-vorbire';
FRIENDLY_ROUTES[speechBase]=['llr','vorbire'];
for(const [id] of Object.entries(SPEECH_LESSONS)){FRIENDLY_ROUTES[speechBase+'/'+id]=['llr','vorbire',id];if(SPEECH_ACT[id])for(const p of ['invata',...Object.keys(SPEECH_ACT[id])])FRIENDLY_ROUTES[speechBase+'/'+id+'/'+p]=['llr','vorbire',id,p];}
const speechOldCrumbs=crumbs;crumbs=()=>{let x=speechOldCrumbs().replace('>vorbire</button>','>Părțile de vorbire</button>');for(const [id,name] of Object.entries(SPEECH_LESSONS))x=x.replace('>'+id+'</button>','>'+esc(name)+'</button>');for(const group of Object.values(SPEECH_ACT))for(const [id,name] of Object.entries(group))x=x.replace('>'+id+'</button>','>'+esc(name)+'</button>');if(route[2]==='substantiv'&&route[3]==='coloreaza')x=x.replace('>Colorează cuvintele</button>','>Colorează substantivele</button>');return x;};
const speechOldView=view;view=function(html){if(route[0]==='llr'&&!route[1]&&!html.includes('Părțile de vorbire'))html=html.replace('<div class="cards">','<div class="cards">'+card('🧩 Părțile de vorbire','Descoperă cuvintele și joacă-te cu ele',"go('llr','vorbire')",'2026-11-25T00:00:00+02:00'));return speechOldView(html);};
function speechRows(lesson,act){return ({'cuvant/intrus':SPEECH_INTRUS,'cuvant/grupeaza':SPEECH_GROUP,'substantiv/recunoaste':SPEECH_NOUNS,'substantiv/numara':SPEECH_NUMBERS,'substantiv/numar':SPEECH_COUNT,'substantiv/plural':SPEECH_PLURAL,'substantiv/articulat':SPEECH_ARTICULATED,'substantiv/feminin':SPEECH_FEMININE})[lesson+'/'+act];}
function speechValue(id){return state['speech-'+id]||'';}function speechSet(id,value){state['speech-'+id]=value;let field=document.getElementById('speech-'+id);field.classList.remove('good','bad');let fb=document.getElementById('speech-feedback-'+id);if(fb)fb.textContent='';let result=document.getElementById('score');if(result)result.innerHTML='';}
function speechInput(id,answer){return `<input id="speech-${id}" class="entry" data-speech-answer="${esc(answer)}" data-speech-id="${id}" aria-label="Răspuns" value="${esc(speechValue(id))}" oninput="speechSet('${id}',this.value)" autocomplete="off">`;}
function speechSelect(id,answer,options){return `<select id="speech-${id}" class="entry" data-speech-answer="${esc(answer)}" data-speech-id="${id}" aria-label="Alege răspunsul" onchange="speechSet('${id}',this.value)"><option value="">Alege</option>${options.map(v=>`<option value="${esc(v)}" ${speechValue(id)===v?'selected':''}>${esc(v)}</option>`).join('')}</select>`;}
const speechStyle=document.createElement('style');speechStyle.textContent=`.speech-words{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.speech-word{font:inherit;color:#24334a;background:#fff;border:1px solid #b8cce2;border-radius:10px;padding:9px 13px;min-height:44px}.speech-word[aria-pressed=true]{text-decoration:line-through;text-decoration-thickness:2px;background:#e5efff;border-color:#5578ca}.speech-word.speech-correct{background:#d9f2e1;border:2px solid #398755}.speech-word.speech-wrong{background:#fff0ef;border:2px solid #c86660}.speech-word:focus-visible{outline:3px solid #ffb540;outline-offset:2px}`;document.head.appendChild(speechStyle);
function speechOptions(id,options){state.speechOptions=state.speechOptions||{};return state.speechOptions[id]||(state.speechOptions[id]=vocabShuffle([...options]));}
function speechPick(id,value,button){const field=document.getElementById('speech-'+id),group=button.closest('.speech-words'),next=field.value===value?'':value;field.value=next;state['speech-'+id]=next;group.querySelectorAll('button').forEach(b=>{b.setAttribute('aria-pressed',String(b===button&&!!next));b.classList.remove('speech-correct','speech-wrong');});const fb=document.getElementById('speech-feedback-'+id);if(fb)fb.textContent='';const result=document.getElementById('score');if(result)result.innerHTML='';}
speechStyle.textContent+=`.speech-number{display:flex;position:relative;width:280px;max-width:100%;margin:10px 0 0;padding:4px;background:#edf1f6;border:1px solid #bdccd9;border-radius:24px}.speech-number-option{flex:1;font:inherit;color:#344b65;background:transparent;border:0;border-radius:20px;min-height:44px;padding:8px;cursor:pointer}.speech-number-option[aria-checked=true]{background:#d9e8ff;color:#243c70;font-weight:750}.speech-number-option.speech-correct[aria-checked=true]{background:#d9f2e1;box-shadow:inset 0 0 0 2px #398755}.speech-number-option.speech-wrong[aria-checked=true]{background:#fff0ef;box-shadow:inset 0 0 0 2px #c86660}.speech-number-option:focus-visible{outline:3px solid #ffb540;outline-offset:1px}`;
function speechNumber(id,answer,word){return `<span class="speech-number" role="radiogroup" aria-label="Numărul substantivului ${esc(word)}">${[['singular','Singular'],['plural','Plural']].map(([value,label])=>`<button type="button" role="radio" class="speech-number-option" aria-checked="${speechValue(id)===value}" onclick="speechNumberPick('${id}','${value}',this)" onkeydown="if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();const choices=this.parentElement.querySelectorAll('button');const other=choices[this===choices[0]?1:0];other.click();other.focus()}">${label}</button>`).join('')}<input type="hidden" id="speech-${id}" data-speech-answer="${esc(answer)}" data-speech-id="${id}" value="${esc(speechValue(id))}"></span>`;}
function speechNumberPick(id,value,button){const group=button.parentElement,field=document.getElementById('speech-'+id);field.value=value;group.querySelectorAll('button').forEach(b=>{b.setAttribute('aria-checked',String(b===button));b.classList.remove('speech-correct','speech-wrong');});speechSet(id,value);}
function speechVerify(){const fields=[...document.querySelectorAll('[data-speech-answer]')],correct=[];let attempted=0;for(const f of fields){let v=f.value.trim(),ok=!!v&&f.dataset.speechAnswer.split('|').map(norm).includes(norm(v));if(v)attempted++;f.classList.toggle('good',ok);f.classList.toggle('bad',!!v&&!ok);if(f.type==='hidden'){const selected=f.parentElement.querySelector('.speech-word[aria-pressed="true"],.speech-number-option[aria-checked="true"]');if(selected)selected.classList.add(ok?'speech-correct':'speech-wrong');}let fb=document.getElementById('speech-feedback-'+f.dataset.speechId);if(fb)fb.textContent=!v?'':ok?'Corect!':'Mai încearcă!';if(ok)correct.push(f.dataset.speechId);}let rewardIds=route[3]==='articulat'?[...new Set(correct.map(id=>id.slice(0,-1)))].filter(id=>correct.includes(id+'a')&&correct.includes(id+'b')):correct;let earned=rewardGrant('llr',rewardIds);let result=document.getElementById('score');result.innerHTML=`<div class="result">${attempted?'Răspunsuri completate: '+attempted+'. Corecte: '+correct.length+'.':'Completează un răspuns și verifică.'}</div>`+rewardMessage(earned,'llr');}
function speechIntruderHint(i){
 if(i===19)return 'Trei cuvinte exprimă numere, iar unul exprimă o acțiune.';
 if(i===21)return 'Trei cuvinte exprimă acțiuni, iar unul exprimă o însușire.';
 if(i===23)return 'Trei cuvinte exprimă însușiri, iar unul denumește o ființă, un lucru sau un fenomen al naturii.';
 const action=[1,2,5,6,9,10,20,22].includes(i);
 return 'Trei cuvinte denumesc ființe, lucruri sau fenomene ale naturii, iar unul exprimă '+(action?'o acțiune.':'o însușire.');
}
function speechSeries(n){state.speechSeries=n;render();window.scrollTo(0,0);}function speechRepeat(){state={};render();window.scrollTo(0,0);}
function speechRender(){let lesson=route[2],act=route[3];if(!lesson)return view(`<div class="hero"><h2>🧩 Părțile de vorbire</h2><p>Alege lecția!</p></div><div class="cards">${Object.entries(SPEECH_LESSONS).map(([id,title],i)=>card((i+1)+'. '+title,SPEECH_ACT[id]?'Învață și exersează':'În curând',`go('llr','vorbire','${id}')`,SPEECH_ACT[id]?(id==='adjectiv'?'2026-11-27T00:00:00+02:00':'2026-11-25T00:00:00+02:00'):undefined)).join('')}</div>`);
if(!SPEECH_ACT[lesson])return view(`<div class="hero"><h2>${esc(SPEECH_LESSONS[lesson]||'Lecție')}</h2><p>În curând! 🌱</p></div>`);
if(!act)return view(`<div class="hero"><h2>${esc(SPEECH_LESSONS[lesson])}</h2><p>Alege o activitate!</p></div><div class="cards">${card('📖 Învățăm','Descoperă pe scurt',`go('llr','vorbire','${lesson}','invata')`)}${Object.entries(SPEECH_ACT[lesson]).map(([id,title],i)=>card((i+1)+'. '+title,(lesson==='substantiv'&&['sortare','coloreaza','gen'].includes(id))?'24 de serii · câte 6 cuvinte':(lesson==='substantiv'&&id==='propozitie')?'24 de serii · câte 3 propoziții':(lesson==='cuvant'&&['coloreaza','grupeaza'].includes(id))?'12 serii · câte 6 cuvinte':'24 de exerciții · serii de câte 6',`go('llr','vorbire','${lesson}','${id}')`,(lesson==='adjectiv'||(lesson==='substantiv'&&['gen','recapitulare'].includes(id)))?'2026-11-27T00:00:00+02:00':undefined)).join('')}</div>`);
if(act==='invata'){let body=lesson==='cuvant'?'<p>Cuvintele pot denumi <b>ființe, lucruri sau fenomene</b> (copil, carte, ploaie), pot exprima <b>însușiri</b> (sprinten), <b>acțiuni</b> (citește), <b>numere</b> (trei).</p><p>După ceea ce exprimă, cuvintele se grupează în <b>părți de vorbire</b>. Vom descoperi substantivul, verbul, adjectivul, pronumele și numeralul.</p>':'<p><b>Substantivul</b> este partea de vorbire care denumește ființe, lucruri, fenomene ale naturii și alte aspecte ale lumii.</p><p><b>Numărul singular</b> arată, de obicei, un singur exemplar: un copil, o floare. <b>Numărul plural</b> arată, de obicei, mai multe: doi copii, două flori.</p><p>Unele substantive sunt masculine (un – doi), feminine (o – două) sau neutre (un – două). Unele cuvinte au forme diferite la feminin: bunic – bunică.</p><p><b>Model:</b> un copil → doi copii → copiii.</p>';return view(`<div class="hero"><h2>📖 Învățăm</h2><p>${esc(SPEECH_LESSONS[lesson])}</p></div><div class="panel">${body}</div>`);}
const rows=speechRows(lesson,act);if(!rows)return speechRender();const series=Math.max(0,Math.min(3,Number(state.speechSeries)||0)),start=series*6;const body=rows.slice(start,start+6).map((row,j)=>{let i=start+j,id=String(i),part='';if(lesson==='cuvant'&&act==='intrus')part=`<span class="speech-words" role="group" aria-label="Alege intrusul">${speechOptions(id,row[0]).map(word=>`<button type="button" class="speech-word" aria-pressed="${speechValue(id)===word}" onclick="speechPick('${id}',${esc(JSON.stringify(word))},this)">${esc(word)}</button>`).join('')}</span><input type="hidden" id="speech-${id}" data-speech-answer="${esc(row[1])}" data-speech-id="${id}" value="${esc(speechValue(id))}">`;else if(act==='grupeaza')part=`<b>${esc(row[0])}</b> → ${speechSelect(id,row[1],['ființă','lucru','fenomen al naturii','acțiune','însușire'])}`;else if(act==='recunoaste')part=`<b>${esc(row[0])}</b> → ${speechSelect(id,row[1],['ființă','lucru','fenomen al naturii','nu e substantiv'])}`;else if(act==='numara')part=`${speechSelect(id,row[1],['un','o','doi','două'])} <b>${esc(row[0])}</b>`;else if(act==='numar')part=`<b>${esc(row[0])}</b> ${speechNumber(id,row[1],row[0])}`;else if(act==='articulat'){let a=id+'a',b=id+'b';part=`<b>${esc(row[0])}</b> → ${speechInput(a,row[1])} → ${speechInput(b,row[2])}<div id="speech-feedback-${a}" class="speech-feedback" aria-live="polite"></div><div id="speech-feedback-${b}" class="speech-feedback" aria-live="polite"></div>`;}else part=`<b>${esc(row[0])}</b> → ${speechInput(id,row[1])}`;return `<div class="task"><p><b>${i+1}.</b> ${part}</p>${lesson==='cuvant'&&act==='intrus'?`<details class="speech-hint"><summary>💡 Indiciu</summary><p>${speechIntruderHint(i)}</p></details>`:''}<div id="speech-feedback-${id}" class="speech-feedback" aria-live="polite"></div></div>`;}).join('');let instruction=act==='intrus'?'Apasă pe intrus ca să îl tai, apoi verifică.':act==='articulat'?'Completează după model: copil → copii → copiii.':act==='numara'?'Alege un, o, doi sau două.':act==='plural'?'Scrie forma de plural.':act==='feminin'?'Scrie forma de feminin.':act==='numar'?'Alege numărul substantivului.':'Alege categoria potrivită.';
let textBox=act==='recunoaste'?SPEECH_NOUN_TEXTS[series]:'';return view(`<div class="hero"><p class="section-label">${esc(SPEECH_LESSONS[lesson])}</p><h2>${esc(SPEECH_ACT[lesson][act])}</h2><p>${instruction}</p><p>Seria ${series+1} din 4 · exercițiile ${start+1}–${start+6}</p></div><div class="panel">${body}${textBox?`<p class="rule">📖 ${esc(textBox)}</p>`:''}<div class="row"><button class="btn" onclick="speechVerify()">✓ Verifică</button>${series>0?`<button class="btn alt" onclick="speechSeries(${series-1})">Seria anterioară</button>`:''}${series<3?`<button class="btn" onclick="speechSeries(${series+1})">Seria următoare</button>`:`<button class="btn alt" onclick="speechRepeat()">Repetă</button>`}</div><div id="score" aria-live="polite"></div></div>`);}
/* Jocuri inspirate de Fabrica de Cuvinte. */
const SPEECH_CATEGORIES=[['nume','Ființe, lucruri, fenomene','#fff1bd','🌍'],['insusiri','Însușiri','#fce2ec','🎨'],['actiuni','Acțiuni','#dcefff','🏃'],['numere','Numere','#e2f4d8','🔢']];
const SPEECH_FACTORY=[
 ['savantul','nume'],['sprinten','insusiri'],['murmură','actiuni'],['trei','numere'],['pădurea','nume'],['botinele','nume'],
 ['aștepta','actiuni'],['brambura','insusiri'],['bocceluța','nume'],['patru','numere'],['douăzeci','numere'],['cuminte','insusiri'],
 ['duna','nume'],['încovoiat','insusiri'],['scotocea','actiuni'],['șapte','numere'],['luminoasă','insusiri'],['zboară','actiuni'],
 ['frivolă','insusiri'],['clasifică','actiuni'],['cerdacul','nume'],['aleargă','actiuni'],['zece','numere'],['liniștit','insusiri']
];
// Seria a doua are o însușire clară, nu un adverb.
SPEECH_FACTORY[7]=['cristalină','insusiri'];
const SPEECH_COLOR=[["copilul","nume"],["vesel","insusiri"],["citește","actiuni"],["unu","numere"],["codrul","nume"],["botinele","nume"],["mergea","actiuni"],["ghiduș","insusiri"],["luminișul","nume"],["ploaia","nume"],["șase","numere"],["cuminte","insusiri"],["șapte","numere"],["blândă","insusiri"],["va desena","actiuni"],["opt","numere"],["darnică","insusiri"],["zboară","actiuni"],["zburdalnice","insusiri"],["se joacă","actiuni"],["căldarea","nume"],["desenează","actiuni"],["douăsprezece","numere"],["savantul","nume"]];
// Seriile noi apar primele; fiecare cuvânt are o singură categorie.
SPEECH_FACTORY.unshift(
 ['contaminată','insusiri'],['copacul','nume'],['înflorește','actiuni'],['aleargă','actiuni'],['savantul','nume'],['șoptește','actiuni'],
 ['clasifică','actiuni'],['senină','insusiri'],['bocceluța','nume'],['alterată','insusiri'],['pădurea','nume'],['șapte','numere'],
 ['încovoiat','insusiri'],['flutură','actiuni'],['șoșonii','nume'],['duna','nume'],['codrul','nume'],['mărinimoasă','insusiri'],
 ['bucuroasă','insusiri'],['cerdacul','nume'],['scotocea','actiuni'],['treisprezece','numere'],['durdulie','insusiri'],['caută','actiuni'],
 ['luminișul','nume'],['zburdalnice','insusiri'],['buburuza','nume'],['murmură','actiuni'],['granița','nume'],['țopăie','actiuni'],
 ['partizanul','nume'],['frivolă','insusiri'],['citește','actiuni'],['vioaie','insusiri'],['buclucaș','insusiri'],['cochilia','nume'],
 ['laleaua','nume'],['ploaia','nume'],['construiește','actiuni'],['cristalină','insusiri'],['nouă','numere'],['îngăimă','actiuni'],
 ['cincisprezece','numere'],['bocceluțele','nume'],['sprinten','insusiri'],['pictează','actiuni'],['neastâmpărat','insusiri'],['fulgerul','nume']
);
SPEECH_COLOR.unshift(
 ['duna','nume'],['privește','actiuni'],['strălucește','actiuni'],['buclucașă','insusiri'],['codrul','nume'],['cântă','actiuni'],
 ['senină','insusiri'],['șoșonii','nume'],['vesele','insusiri'],['adună','actiuni'],['paisprezece','numere'],['savantul','nume'],
 ['contaminată','insusiri'],['bocceluța','nume'],['desenează','actiuni'],['vulpea','nume'],['darnică','insusiri'],['tunetul','nume'],
 ['cercetează','actiuni'],['grăbită','insusiri'],['cristalină','insusiri'],['copilul','nume'],['scotocea','actiuni'],['cinci','numere'],
 ['încovoiat','insusiri'],['cartea','nume'],['merg','actiuni'],['îngăimă','actiuni'],['răsfirat','insusiri'],['granița','nume'],
 ['luminișul','nume'],['sprintenă','insusiri'],['legumele','nume'],['clasifică','actiuni'],['ploaia','nume'],['dansa','actiuni'],
 ['prietenos','insusiri'],['căldarea','nume'],['alterată','insusiri'],['murmură','actiuni'],['cincisprezece','numere'],['fluturii','nume'],
 ['fetița','nume'],['zburdalnice','insusiri'],['citește','actiuni'],['doisprezece','numere'],['frivolă','insusiri'],['desenează','actiuni']
);
const SPEECH_CONTEXT=[
 ['Iepurele {sprinten} a sărit gardul.','insusiri'],['Bunica {murmură} un cântec.','actiuni'],['{Bocceluța} conținea merinde.','nume'],['Pe ramură stăteau {trei} vrăbii.','numere'],['Copilul a găsit o floare {parfumată}.','insusiri'],['{Botinele} sunt lângă ușă.','nume'],
 ['Am privit o apă {cristalină}.','insusiri'],['Motanul {scotocea} prin cutie.','actiuni'],['Vântul a format {duna} din nisip.','nume'],['În clasă au sosit {elevii}.','nume'],['{Copiii} îngrijesc plantele.','nume'],['Fetița {cuminte} ascultă povestea.','insusiri'],
 ['O fetiță {mărinimoasă} a ajutat colega.','insusiri'],['Copiii {clasifică} frunzele.','actiuni'],['{Cerdacul} bunicului este însorit.','nume'],['Am cules {două} castane.','numere'],['Fetele {citesc} o poveste.','actiuni'],['Pasărea {zboară} peste pădure.','actiuni'],
 ['Copacul {încovoiat} creștea pe deal.','insusiri'],['Copilul {căuta} cartea.','actiuni'],['{Savantul} cercetează natura.','nume'],['Am desenat {șapte} stele.','numere'],['Un copil {harnic} udă florile.','insusiri'],['Bunicii {pregătesc} prăjituri.','actiuni']
];
const SPEECH_CONTEXT_LABELS={nume:'ființă, lucru, fenomen',insusiri:'însușire',actiuni:'acțiune',numere:'număr'};
const SPEECH_CATEGORY_MAP=Object.fromEntries(SPEECH_CATEGORIES.map(([k,label,color,emoji])=>[k,{label,color,emoji}]));
const speechFactoryStyle=document.createElement('style');speechFactoryStyle.textContent=`.factory-words,.factory-categories{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}.factory-word,.factory-box,.factory-color{font:inherit;color:#24334a;border:2px solid #b8cce2;background:#fff;border-radius:12px;min-height:48px;padding:10px 14px;cursor:pointer}.factory-word[aria-pressed=true]{outline:3px solid #355eb7;outline-offset:2px}.factory-box{flex:1 1 220px;text-align:left;min-height:90px}.factory-box strong,.factory-box small{display:block}.factory-box small{margin-top:8px}.factory-color[aria-pressed=true]{outline:3px solid #244e9b;outline-offset:2px}.factory-right{box-shadow:inset 0 0 0 3px #398755}.factory-wrong{box-shadow:inset 0 0 0 3px #c86660}.factory-status{font-size:.88em;display:block}.factory-context{line-height:1.65}.factory-context mark{background:#fff1bd;border-radius:5px;padding:0 4px}.factory-choice{display:flex;flex-wrap:wrap;gap:8px}.factory-choice button{font:inherit;color:#24334a;background:#fff;border:1px solid #b8cce2;border-radius:10px;min-height:44px;padding:8px 11px}.factory-choice button[aria-pressed=true]{background:#e3edff;border-color:#5578ca}.factory-choice button.factory-right{background:#d9f2e1}.factory-choice button.factory-wrong{background:#fff0ef}.factory-word:focus-visible,.factory-box:focus-visible,.factory-color:focus-visible{outline:3px solid #ffb540;outline-offset:2px}`;document.head.appendChild(speechFactoryStyle);
function sfStore(){
 const m=state.__speechFactory||(state.__speechFactory={answers:{},checks:{},selected:null,color:null});
 if(!m.extraSeriesV1&&['grupeaza','coloreaza'].includes(route[3])){m.answers={};m.checks={};m.selected=null;m.color=null;m.extraSeriesV1=true;}
 if(!m.withoutPronounsV1){
  const changed={grupeaza:[4,9,16,21,23],coloreaza:[4,12,16,21,23],alegere:[4,9,10,16,22,23]}[route[3]]||[];
  for(const i of changed){delete m.answers[i];delete m.checks[i];}
  for(const [i,value] of Object.entries(m.answers))if(!SPEECH_CATEGORY_MAP[value]){delete m.answers[i];delete m.checks[i];}
  if(m.color&&!SPEECH_CATEGORY_MAP[m.color])m.color=null;
  m.selected=null;m.withoutPronounsV1=true;
 }
 return m;
}
function sfPickWord(index){const m=sfStore();m.selected=m.selected===index?null:index;render();}
function sfPlace(category,index){const m=sfStore(),id=index===undefined?m.selected:Number(index);if(id===null||!Number.isInteger(id))return;m.answers[id]=category;delete m.checks[id];m.selected=null;render();}
function sfDrop(event,category){event.preventDefault();const v=event.dataTransfer.getData('text/plain');if(/^\d+$/.test(v))sfPlace(category,Number(v));}
function sfColor(category){sfStore().color=category;render();}
function sfColorWord(index){const m=sfStore();if(!m.color)return;m.answers[index]=m.color;delete m.checks[index];render();}
function sfContextChoose(index,category){const m=sfStore();m.answers[index]=category;delete m.checks[index];render();}
function sfVerify(){const m=sfStore(),mode=route[3],rows=mode==='alegere'?SPEECH_CONTEXT:mode==='coloreaza'?SPEECH_COLOR:SPEECH_FACTORY,size=6,start=(Number(state.speechSeries)||0)*size,correct=[];let attempted=0;for(let i=start;i<start+size;i++){let value=m.answers[i];if(!value){delete m.checks[i];continue;}attempted++;let ok=value===rows[i][1];m.checks[i]=ok?'right':'wrong';if(ok)correct.push(String(i));}const earned=rewardGrant('llr',correct);render();const result=document.getElementById('score');result.innerHTML=`<div class="result">${attempted?'Răspunsuri completate: '+attempted+'. Corecte: '+correct.length+'.':'Completează un răspuns și verifică.'}</div>`+rewardMessage(earned,'llr');}
function sfNav(series,total=4){return `<div class="row"><button class="btn" onclick="sfVerify()">✓ Verifică</button>${series>0?`<button class="btn alt" onclick="speechSeries(${series-1})">Seria anterioară</button>`:''}${series<total-1?`<button class="btn" onclick="speechSeries(${series+1})">Seria următoare</button>`:`<button class="btn alt" onclick="speechRepeat()">Repetă</button>`}</div><div id="score" aria-live="polite"></div>`;}
function sfRender(mode){const m=sfStore(),size=6,total=mode==='alegere'?SPEECH_CONTEXT.length/size:mode==='coloreaza'?SPEECH_COLOR.length/size:SPEECH_FACTORY.length/size,series=Math.max(0,Math.min(total-1,Number(state.speechSeries)||0)),start=series*size,ids=Array.from({length:size},(_,j)=>start+j),title=SPEECH_ACT.cuvant[mode];let body='';if(mode==='grupeaza'){
 const words=speechOptions('factory-boxes-'+series,ids).map((i,position)=>{let [word]=SPEECH_FACTORY[i],placed=m.answers[i],checked=m.checks[i];return `<button type="button" class="factory-word ${checked?'factory-'+checked:''}" draggable="true" aria-pressed="${m.selected===i}" ondragstart="event.dataTransfer.setData('text/plain','${i}')" onclick="sfPickWord(${i})">${esc(word)}${placed?`<span class="factory-status">${SPEECH_CATEGORY_MAP[placed].emoji}${checked==='right'?' ✅':checked==='wrong'?' ❌':''}</span>`:''}</button>`;}).join('');
 const boxes=SPEECH_CATEGORIES.map(([id,label,color,emoji])=>`<button type="button" class="factory-box" style="background:${color}" ondragover="event.preventDefault()" ondrop="sfDrop(event,'${id}')" onclick="sfPlace('${id}')"><strong>📦 ${emoji} ${esc(label)}</strong><small>${ids.filter(i=>m.answers[i]===id).map(i=>esc(SPEECH_FACTORY[i][0])).join(' · ')||'Așază aici cuvintele'}</small></button>`).join('');body=`<p>Trage cuvântul în cutia potrivită sau apasă pe cuvânt, apoi pe cutie.</p><div class="factory-words">${words}</div><div class="factory-categories">${boxes}</div>`;
 }else if(mode==='coloreaza'){
 const palette=SPEECH_CATEGORIES.map(([id,label,color,emoji])=>`<button type="button" class="factory-color" style="background:${color}" aria-pressed="${m.color===id}" onclick="sfColor('${id}')">${emoji} ${esc(label)}</button>`).join('');const words=speechOptions('factory-colors-'+series,ids).map((i,position)=>{let [word]=SPEECH_COLOR[i],category=m.answers[i],checked=m.checks[i];return `<button type="button" class="factory-word ${checked?'factory-'+checked:''}" style="background:${category?SPEECH_CATEGORY_MAP[category].color:'#fff'}" onclick="sfColorWord(${i})">${esc(word)}${category?`<span class="factory-status">${SPEECH_CATEGORY_MAP[category].emoji}${checked==='right'?' ✅':checked==='wrong'?' ❌':''}</span>`:''}</button>`;}).join('');body=`<p>Alege o culoare, apoi apasă pe cuvintele potrivite. Poți schimba culoarea oricând.</p><div class="factory-categories" aria-label="Legenda culorilor">${palette}</div><div class="factory-words">${words}</div>`;
 }else{body=ids.map(i=>{const [sentence,answer]=SPEECH_CONTEXT[i],pieces=sentence.split(/[{}]/),checked=m.checks[i],options=speechOptions('context-'+i,SPEECH_CATEGORIES.map(x=>x[0]));return `<div class="task factory-context"><p><b>${i+1}.</b> ${esc(pieces[0])}<mark>${esc(pieces[1])}</mark>${esc(pieces[2])}</p><div class="factory-choice">${options.map(id=>`<button type="button" aria-pressed="${m.answers[i]===id}" class="${m.answers[i]===id&&checked?'factory-'+checked:''}" onclick="sfContextChoose(${i},'${id}')">${esc(SPEECH_CONTEXT_LABELS[id])}</button>`).join('')}</div><div aria-live="polite">${checked==='right'?'Corect!':checked==='wrong'?'Mai încearcă!':''}</div></div>`;}).join('');}
 return view(`<div class="hero"><p class="section-label">Cuvântul – parte de vorbire</p><h2>${esc(title)}</h2>${mode==='alegere'?'<p>Ce exprimă cuvântul evidențiat?</p>':''}<p>Seria ${series+1} din ${total} · exercițiile ${start+1}–${start+size}</p></div><div class="panel">${body}${sfNav(series,total)}</div>`);}
const speechBaseRender=speechRender;speechRender=function(){if(route[2]==='cuvant'&&['grupeaza','coloreaza','alegere'].includes(route[3]))return sfRender(route[3]);return speechBaseRender();};

/* Substantivul – activități în serii de șase. */
const NOUN_SORT=[['savantul','substantiv'],['sprinten','alt'],['bocceluța','substantiv'],['murmură','alt'],['trei','alt'],['botinele','substantiv'],['cristalină','alt'],['duna','substantiv'],['scotocea','alt'],['cerdacul','substantiv'],['șoptește','alt'],['cartea','substantiv'],['pădurea','substantiv'],['zburdalnice','alt'],['încovoiat','alt'],['căldarea','substantiv'],['șapte','alt'],['copacul','substantiv'],['îngăimă','alt'],['frivolă','alt'],['copilul','substantiv'],['clasifică','alt'],['luminișul','substantiv'],['mărinimoasă','alt']];
const NOUN_COLORS=[['copilul','singular'],['botinele','plural'],['duna','singular'],['savanții','plural'],['bocceluța','singular'],['poveștile','plural'],['florile','plural'],['cerdacul','singular'],['șoșonii','plural'],['căldarea','singular'],['lacurile','plural'],['ghiozdanul','singular'],['răstimpurile','plural'],['luminișul','singular'],['copacii','plural'],['ploaia','singular'],['pădurile','plural'],['morcovul','singular'],['savantul','singular'],['bocceluțele','plural'],['cochilia','singular'],['mările','plural'],['norul','singular'],['păsările','plural']];
const NOUN_INTRUDERS=[
 {kind:'substantiv',words:['bocceluța','cartea','creionul','sprinten'],answer:'sprinten'},
 {kind:'substantiv',words:['murmură','copacul','duna','cerdacul'],answer:'murmură'},
 {kind:'substantiv',words:['savantul','fetița','mărinimoasă','pădurea'],answer:'mărinimoasă'},
 {kind:'substantiv',words:['sfoara','îngăimă','căldarea','ploaia'],answer:'îngăimă'},
 {kind:'substantiv',words:['botinele','luminișul','zburdalnice','caietul'],answer:'zburdalnice'},
 {kind:'substantiv',words:['norul','floarea','cristalină','povestea'],answer:'cristalină'},
 {kind:'substantiv',words:['cercetătorul','copilul','clasifică','frunza'],answer:'clasifică'},
 {kind:'substantiv',words:['granița','cuminte','ghiozdanul','cerul'],answer:'cuminte'},
 {kind:'gen',words:['bunicul','copacul','iepurele','cartea'],answer:'cartea'},
 {kind:'gen',words:['pisica','bocceluța','fetița','savantul'],answer:'savantul'},
 {kind:'gen',words:['savantul','băiatul','iepurele','floarea'],answer:'floarea'},
 {kind:'gen',words:['băiatul','ursul','floarea','copacul'],answer:'floarea'},
 {kind:'gen',words:['duna','vulpea','ramura','iepurele'],answer:'iepurele'},
 {kind:'gen',words:['bunicul','motanul','cartea','copacul'],answer:'cartea'},
 {kind:'gen',words:['fluturele','băiatul','motanul','pisica'],answer:'pisica'},
 {kind:'gen',words:['fetița','bunica','sora','unchiul'],answer:'unchiul'},
 {kind:'număr',words:['copacii','frunzele','fetița','botinele'],answer:'fetița'},
 {kind:'număr',words:['duna','cerdacul','caietul','florile'],answer:'florile'},
 {kind:'număr',words:['fluturii','bocceluțele','ploaia','savanții'],answer:'ploaia'},
 {kind:'număr',words:['cerul','norii','pădurea','râul'],answer:'norii'},
 {kind:'număr',words:['floarea','morcovii','ghiozdanul','luminișul'],answer:'morcovii'},
 {kind:'număr',words:['copiii','iepurașii','bunicii','fata'],answer:'fata'},
 {kind:'număr',words:['steaua','norul','pisicile','ramura'],answer:'pisicile'},
 {kind:'număr',words:['copacii','căldările','frunza','botinele'],answer:'frunza'}
];
const NOUN_SENTENCES=[["Pe cerdac, savantul a deschis bocceluța cu grijă.",["cerdac","savantul","bocceluța","grijă"]],["Lângă cerdac, duna strălucește sub razele soarelui.",["cerdac","duna","razele","soarelui"]],["În vestibul, șoșonii stau lângă botinele curate.",["vestibul","șoșonii","botinele"]],["Cu bucurie, copilul a descoperit un luminiș în codru.",["bucurie","copilul","luminiș","codru"]],["În bocceluță, fetița a ascuns o chesea mică.",["bocceluță","fetița","chesea"]],["Despre clima rece, savantul scrie într-un caiet.",["clima","savantul","caiet"]],["Sub bancă, botinele au rămas lângă ușa vestibulului.",["bancă","botinele","ușa","vestibulului"]],["Pe lacul liniștit, o undă a mișcat frunza.",["lacul","undă","frunza"]],["Din cerdac, bunica privește spre lunca înverzită.",["cerdac","bunica","lunca"]],["Lângă dună, copacul încovoiat umbrește cărarea îngustă.",["dună","copacul","cărarea"]],["Prin codrul des, fetița sprintenă urmează poteca.",["codrul","fetița","poteca"]],["Cu răbdare, savantul cercetează habitatul unor păsări.",["răbdare","savantul","habitatul","păsări"]],["În luncă, vântul răspândește semințele florilor.",["luncă","vântul","semințele","florilor"]],["Pe cerdacul bunicii, bocceluțele așteaptă lângă ușă.",["cerdacul","bunicii","bocceluțele","ușă"]],["Lângă mal, undele înconjoară barca albastră.",["mal","undele","barca"]],["Deasupra casei, ogeacul scoate fum printre ramuri.",["casei","ogeacul","fum","ramuri"]],["Sub scaun, botinele stau lângă cheseaua mică.",["scaun","botinele","cheseaua"]],["Prin bocceluță, copilul scotocea după o jucărie.",["bocceluță","copilul","jucărie"]],["În codrii deși, un huceag ascunde o potecă.",["codrii","huceag","potecă"]],["Pe vreme ploioasă, șoșonii protejează încălțămintea copiilor.",["vreme","șoșonii","încălțămintea","copiilor"]],["La școală, savanții au explicat articulațiile corpului.",["școală","savanții","articulațiile","corpului"]],["Peste luncă, o bură măruntă udă iarba.",["luncă","bură","iarba"]],["De pe deal, savantul privește dunele aurii.",["deal","savantul","dunele"]],["În luminișul însorit, florile înmiresmate atrag fluturii.",["luminișul","florile","fluturii"]],["La meci, partizanul încurajează echipa favorită.",["meci","partizanul","echipa"]],["În parc, copila mărinimoasă a dăruit o bocceluță.",["parc","copila","bocceluță"]],["Pe hartă, granița trece pe lângă codrul verde.",["hartă","granița","codrul"]],["În pădure, clima influențează habitatul animalelor.",["pădure","clima","habitatul","animalelor"]],["În cheseaua curată, bunica a pus merele coapte.",["cheseaua","bunica","merele"]],["Lângă mare, duna strălucește în lumina soarelui.",["mare","duna","lumina","soarelui"]],["Pe lac, copiii au văzut o undă strălucitoare.",["lac","copiii","undă"]],["În caiet, savantul a desenat un bazin adânc.",["caiet","savantul","bazin"]],["Cu ornamente frumoase, cerdacurile înfrumusețează casele vechi.",["ornamente","cerdacurile","casele"]],["Sub pat, fetița caută botinele pentru plimbare.",["pat","fetița","botinele","plimbare"]],["În vestibul, bocceluța stă pe scaunul bunicii.",["vestibul","bocceluța","scaunul","bunicii"]],["Deasupra cerdacului, ogeacul apare printre ramuri.",["cerdacului","ogeacul","ramuri"]],["Între lecții, un răstimp scurt oferă copiilor odihnă.",["lecții","răstimp","copiilor","odihnă"]],["Pe stadion, partizanii au încurajat echipa preferată.",["stadion","partizanii","echipa"]],["Pentru animale, codrul adăpostește un habitat bogat.",["animale","codrul","habitat"]],["Cu atenție, cercetătorul a privit apa contaminată.",["atenție","cercetătorul","apa"]],["Pe hartă, savantul a observat granița dintre țări.",["hartă","savantul","granița","țări"]],["În vestibul, șoșonii au rămas lângă ușă.",["vestibul","șoșonii","ușă"]],["La malul lacului, unda a mișcat o frunză.",["malul","lacului","unda","frunză"]],["În luncă, printre ierburi, cresc flori înmiresmate.",["luncă","ierburi","flori"]],["Pe potecă, savantul a străbătut codrul umbros.",["potecă","savantul","codrul"]],["Pe cerdac, fata a lăsat cheseaua lângă scaun.",["cerdac","fata","cheseaua","scaun"]],["Pentru viață, animalele au nevoie de un habitat curat.",["viață","animalele","nevoie","habitat"]],["Din apă, plantele absorb substanțe folositoare.",["apă","plantele","substanțe"]],["Într-o seară, bunica citește povestea nepotului curios.",["seară","bunica","povestea","nepotului"]],["Prin poiana însorită, iepurele sprinten urmărește un fluture.",["poiana","iepurele","fluture"]],["În excursie, fetița poartă bocceluța cu merinde.",["excursie","fetița","bocceluța","merinde"]],["Cu grijă, savantul cercetează plantele din luminiș.",["grijă","savantul","plantele","luminiș"]],["După secetă, ploaia udă pământul și florile.",["secetă","ploaia","pământul","florile"]],["În curte, vântul mișcă frunzele copacilor.",["curte","vântul","frunzele","copacilor"]],["Lângă ușă, botinele stau sub o umbrelă.",["ușă","botinele","umbrelă"]],["Sub soarele cald, duna strălucește lângă mare.",["soarele","duna","mare"]],["După ploaie, copiii privesc curcubeul de pe cer.",["ploaie","copiii","curcubeul","cer"]],["La țară, cerdacul casei primește lumina soarelui.",["țară","cerdacul","casei","lumina","soarelui"]],["Prin cutia veche, motanul scotocea după jucării.",["cutia","motanul","jucării"]],["Pe ramura înaltă, vrăbiile ciripesc lângă cuib.",["ramura","vrăbiile","cuib"]],["În curte, fata mărinimoasă ajută vecina obosită.",["curte","fata","vecina"]],["Pentru flori, bunica a umplut căldarea cu apă.",["flori","bunica","căldarea","apă"]],["Pe masa curată, copilul așază caietele de școală.",["masa","copilul","caietele","școală"]],["Peste noapte, zăpada acoperă drumul spre sat.",["noapte","zăpada","drumul","sat"]],["În grădină, florile înmiresmate atrag albinele harnice.",["grădină","florile","albinele"]],["În pădure, un luminiș adăpostește o căprioară.",["pădure","luminiș","căprioară"]],["Deasupra satului, furtuna aduce ploaie și vânt.",["satului","furtuna","ploaie","vânt"]],["În parc, elevii adună castanele de lângă bancă.",["parc","elevii","castanele","bancă"]],["De pe fereastră, pisica privește fluturele colorat.",["fereastră","pisica","fluturele"]],["Pe foaie, copiii desenează o dună aurie.",["foaie","copiii","dună"]],["În coș, bunicul aduce mere și pere coapte.",["coș","bunicul","mere","pere"]],["După iarnă, primăvara trezește natura la viață.",["iarnă","primăvara","natura","viață"]]];
// Seriile noi apar primele; formele articulate ajută la recunoașterea substantivelor.
NOUN_SORT.unshift(...[["mărinimoasă","alt"],["aleargă","alt"],["bocceluța","substantiv"],["încovoiat","alt"],["sprinten","alt"],["cheselele","substantiv"],["huceagul","substantiv"],["scotocea","alt"],["frivolă","alt"],["clasifică","alt"],["cărțile","substantiv"],["dunele","substantiv"],["codrul","substantiv"],["durdulie","alt"],["frunzele","substantiv"],["șoșonii","substantiv"],["fetița","substantiv"],["contaminată","alt"],["bazinul","substantiv"],["buclucaș","alt"],["granițele","substantiv"],["pictează","alt"],["copacii","substantiv"],["caută","alt"],["vestibulul","substantiv"],["privește","alt"],["partizanii","substantiv"],["scotocea","alt"],["alterată","alt"],["citește","alt"],["lunca","substantiv"],["murmură","alt"],["veselă","alt"],["răstimpurile","substantiv"],["durdulie","alt"],["aleargă","alt"],["articulația","substantiv"],["zboară","alt"],["harnic","alt"],["cristalină","alt"],["iepurele","substantiv"],["climele","substantiv"],["floarea","substantiv"],["zburdalnice","alt"],["șoptește","alt"],["frunzele","substantiv"],["bocceluța","substantiv"],["habitatele","substantiv"],["ghiozdanul","substantiv"],["încovoiat","alt"],["botina","substantiv"],["sprinten","alt"],["dunele","substantiv"],["mărinimoasă","alt"],["zboară","alt"],["frivolă","alt"],["scotocea","alt"],["undele","substantiv"],["codrul","substantiv"],["clasifică","alt"],["ogeacul","substantiv"],["durdulie","alt"],["șoptește","alt"],["luminoasă","alt"],["granițele","substantiv"],["contaminată","alt"],["caută","alt"],["buclucaș","alt"],["savanții","substantiv"],["pictează","alt"],["vestibulul","substantiv"],["pădurile","substantiv"],["cerdacul","substantiv"],["alterată","alt"],["floarea","substantiv"],["pisicile","substantiv"],["citește","alt"],["răstimpurile","substantiv"],["cărțile","substantiv"],["aleargă","alt"],["veselă","alt"],["murmură","alt"],["articulația","substantiv"],["luminișurile","substantiv"],["zboară","alt"],["harnic","alt"],["cheseaua","substantiv"],["cristalină","alt"],["habitatele","substantiv"],["buclucaș","alt"],["alterată","alt"],["huceagurile","substantiv"],["zburdalnice","alt"],["șoptește","alt"],["botina","substantiv"],["îngăimă","alt"],["șoșonul","substantiv"],["copilul","substantiv"],["încovoiat","alt"],["mărinimoasă","alt"],["undele","substantiv"],["sprinten","alt"],["scotocea","alt"],["frivolă","alt"],["caietul","substantiv"],["bazinele","substantiv"],["ogeacul","substantiv"],["pisicile","substantiv"],["contaminată","alt"],["durdulie","alt"],["iepurele","substantiv"],["luminoasă","alt"],["partizanul","substantiv"],["savanții","substantiv"],["caută","alt"],["pictează","alt"],["cerdacul","substantiv"],["buclucaș","alt"],["sprinten","alt"],["luncile","substantiv"]]);
NOUN_COLORS.unshift(...[["articulația","singular"],["pisica","singular"],["cheselele","plural"],["bocceluțele","plural"],["botina","singular"],["floarea","singular"],["habitatul","singular"],["cartea","singular"],["dunele","plural"],["huceagurile","plural"],["iepurii","plural"],["unda","singular"],["șoșonii","plural"],["codrii","plural"],["fetițele","plural"],["frunzele","plural"],["ogeacul","singular"],["botina","singular"],["granița","singular"],["copacii","plural"],["ghiozdanele","plural"],["savanții","plural"],["unda","singular"],["bazinul","singular"],["partizanul","singular"],["copilul","singular"],["cerdacurile","plural"],["mărul","singular"],["ogeacurile","plural"],["vestibulul","singular"],["răstimpul","singular"],["luminișul","singular"],["pisica","singular"],["luncile","plural"],["savanții","plural"],["caietul","singular"],["cheseaua","singular"],["articulațiile","plural"],["climele","plural"],["pădurea","singular"],["cerdacurile","plural"],["iepurele","singular"],["frunza","singular"],["bocceluțele","plural"],["habitatele","plural"],["florile","plural"],["luminișurile","plural"],["huceagul","singular"],["duna","singular"],["șoșonul","singular"],["ghiozdanele","plural"],["botinele","plural"],["cărțile","plural"],["cheseaua","singular"],["unda","singular"],["merele","plural"],["bazinele","plural"],["fetița","singular"],["huceagul","singular"],["codrul","singular"],["granița","singular"],["partizanii","plural"],["copacul","singular"],["caietul","singular"],["șoșonii","plural"],["ogeacul","singular"],["savantul","singular"],["vestibulele","plural"],["pădurea","singular"],["luncile","plural"],["bazinele","plural"],["copilul","singular"],["pisica","singular"],["climele","plural"],["răstimpurile","plural"],["cerdacurile","plural"],["partizanii","plural"],["floarea","singular"],["cartea","singular"],["iepurii","plural"],["luminișurile","plural"],["articulațiile","plural"],["lunca","singular"],["bocceluța","singular"],["fetițele","plural"],["cheseaua","singular"],["duna","singular"],["frunzele","plural"],["habitatul","singular"],["clima","singular"],["huceagul","singular"],["bocceluța","singular"],["copacii","plural"],["codrii","plural"],["ghiozdanul","singular"],["botina","singular"],["copiii","plural"],["dunele","plural"],["granițele","plural"],["mărul","singular"],["unda","singular"],["șoșonul","singular"],["bazinul","singular"],["vestibulele","plural"],["codrii","plural"],["pisicile","plural"],["ogeacurile","plural"],["caietul","singular"],["răstimpul","singular"],["partizanii","plural"],["pădurea","singular"],["granițele","plural"],["savanții","plural"],["iepurele","singular"],["vestibulul","singular"],["frunza","singular"],["luncile","plural"],["florile","plural"],["cerdacul","singular"],["articulația","singular"]]);
const NN_BOXES=[['substantiv','📦','Substantive','#fff1bd'],['alt','♻️','Alte părți de vorbire','#e2f4d8']];
const nounGameStyle=document.createElement('style');nounGameStyle.textContent=`.noun-bank,.noun-boxes,.noun-colors{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}.noun-word,.noun-box,.noun-color,.noun-option{font:inherit;color:#24334a;background:#fff;border:2px solid #b8cce2;border-radius:12px;min-height:48px;padding:9px 14px;cursor:pointer}.noun-word[aria-pressed=true],.noun-color[aria-pressed=true]{outline:3px solid #355eb7;outline-offset:2px}.noun-box{flex:1 1 240px;min-height:85px;text-align:left}.noun-box strong,.noun-box small,.noun-status{display:block}.noun-right{box-shadow:inset 0 0 0 3px #398755}.noun-wrong{box-shadow:inset 0 0 0 3px #c86660}.noun-option[aria-pressed=true]{text-decoration:line-through;text-decoration-thickness:2px;background:#e5efff;border-color:#5578ca}.noun-option.noun-right{background:#d9f2e1}.noun-option.noun-wrong{background:#fff0ef}.noun-sentence{font-size:1.17rem;line-height:2.5}.noun-token{display:inline;font:inherit;color:inherit;border:0;border-radius:5px;background:transparent;padding:3px 2px;cursor:pointer}.noun-token[aria-pressed=true]{background:#ffe993;box-shadow:0 0 0 1px #d7a93c}.noun-token.noun-wrong{box-shadow:0 0 0 2px #c86660}.noun-token.noun-right{box-shadow:0 0 0 2px #398755}.noun-word:focus-visible,.noun-box:focus-visible,.noun-color:focus-visible,.noun-token:focus-visible{outline:3px solid #ffb540;outline-offset:2px}`;document.head.appendChild(nounGameStyle);
nounGameStyle.textContent+='.grammar-option[aria-pressed=true]{background:#dfebff;border-color:#416bd1}.grammar-option.noun-right[aria-pressed=true]{background:#d9f2e1;border-color:#398755}.grammar-option.noun-wrong[aria-pressed=true]{background:#fff0ef;border-color:#c86660}';
function nnStore(){const m=state.__nounGames||(state.__nounGames={answers:{},checks:{},selected:null,color:null});if(route[3]==='propozitie'&&!m.expandedSentencesV2){m.answers={};m.checks={};m.selected=null;m.color=null;m.expandedSentencesV2=true;}if(!m.series24V1&&['sortare','coloreaza','propozitie'].includes(route[3])){m.answers={};m.checks={};m.selected=null;m.color=null;m.series24V1=true;}return m;}
function nnLayout(mode){return mode==='propozitie'?{size:3,total:NOUN_SENTENCES.length/3}:mode==='intrus'?{size:6,total:NOUN_INTRUDERS.length/6}:{size:6,total:(mode==='sortare'?NOUN_SORT.length:NOUN_COLORS.length)/6};}
function nnPick(index){const m=nnStore();m.selected=m.selected===index?null:index;render();}
function nnPlace(value,index){const m=nnStore(),id=index===undefined?m.selected:Number(index);if(id===null||!Number.isInteger(id))return;m.answers[id]=value;delete m.checks[id];m.selected=null;render();}
function nnDrop(event,value){event.preventDefault();const id=event.dataTransfer.getData('text/plain');if(/^\d+$/.test(id))nnPlace(value,Number(id));}
function nnColor(value){nnStore().color=value;render();}function nnColorWord(index){const m=nnStore();if(!m.color)return;m.answers[index]=m.color;delete m.checks[index];render();}
function nnIntruder(index,value){const m=nnStore();m.answers[index]=m.answers[index]===value?'':value;delete m.checks[index];render();}
function nnToken(index,token){const m=nnStore(),sel=Array.isArray(m.answers[index])?m.answers[index]:[];m.answers[index]=sel.includes(token)?sel.filter(x=>x!==token):[...sel,token];delete m.checks[index];render();}
function nnTokens(text){return text.match(/\p{L}+(?:[-’']\p{L}+)?|[^\p{L}]+/gu)||[];}
function nnExpected(i){const [text,words]=NOUN_SENTENCES[i],wanted=words.map(norm);return nnTokens(text).flatMap((t,j)=>wanted.includes(norm(t))?[j]:[]);}
function nnVerify(){const m=nnStore(),mode=route[3],{size,total}=nnLayout(mode),series=Math.max(0,Math.min(total-1,Number(state.speechSeries)||0)),start=series*size,correct=[];let attempted=0;for(let i=start;i<start+size;i++){let value=m.answers[i],ok=false;if(mode==='propozitie'){let got=Array.isArray(value)?value:[],expected=nnExpected(i);if(!got.length){delete m.checks[i];continue;}attempted++;ok=got.length===expected.length&&expected.every(x=>got.includes(x));}else{if(!value){delete m.checks[i];continue;}attempted++;ok=value===(mode==='sortare'?NOUN_SORT[i][1]:mode==='coloreaza'?NOUN_COLORS[i][1]:NOUN_INTRUDERS[i].answer);}m.checks[i]=ok?'right':'wrong';if(ok)correct.push(String(i));}let earned=rewardGrant('llr',correct);render();document.getElementById('score').innerHTML=`<div class="result">${attempted?'Răspunsuri completate: '+attempted+'. Corecte: '+correct.length+'.':'Completează un răspuns și verifică.'}</div>`+rewardMessage(earned,'llr');}
function nnNav(series,total){return `<div class="row"><button class="btn" onclick="nnVerify()">✓ Verifică</button>${series>0?`<button class="btn alt" onclick="speechSeries(${series-1})">Seria anterioară</button>`:''}${series<total-1?`<button class="btn" onclick="speechSeries(${series+1})">Seria următoare</button>`:`<button class="btn alt" onclick="speechRepeat()">Repetă</button>`}</div><div id="score" aria-live="polite"></div>`;}
function nnRender(mode){const m=nnStore(),{size,total}=nnLayout(mode),series=Math.max(0,Math.min(total-1,Number(state.speechSeries)||0)),start=series*size,ids=Array.from({length:size},(_,j)=>start+j),title=SPEECH_ACT.substantiv[mode];let body='';
if(mode==='sortare'){let words=speechOptions('nn-sort-'+series,ids).map(i=>{const [word]=NOUN_SORT[i],placed=m.answers[i],check=m.checks[i],box=NN_BOXES.find(x=>x[0]===placed);return `<button type="button" class="noun-word ${check?'noun-'+check:''}" draggable="true" aria-pressed="${m.selected===i}" ondragstart="event.dataTransfer.setData('text/plain','${i}')" onclick="nnPick(${i})">${esc(word)}${box?`<span class="noun-status">${box[1]}${check==='right'?' ✅':check==='wrong'?' ❌':''}</span>`:''}</button>`;}).join('');let boxes=NN_BOXES.map(([id,emoji,label,color])=>`<button type="button" class="noun-box" style="background:${color}" ondragover="event.preventDefault()" ondrop="nnDrop(event,'${id}')" onclick="nnPlace('${id}')"><strong>${emoji} ${esc(label)}</strong><small>${ids.filter(i=>m.answers[i]===id).map(i=>esc(NOUN_SORT[i][0])).join(' · ')||'Așază aici cuvintele'}</small></button>`).join('');body=`<p>Trage cuvântul în cutia potrivită sau apasă pe cuvânt și apoi pe cutie.</p><div class="noun-bank">${words}</div><div class="noun-boxes">${boxes}</div>`;}
else if(mode==='coloreaza'){let palette=[['singular','🟨','Singular','#fff1bd'],['plural','🟩','Plural','#e2f4d8']].map(([id,emoji,label,color])=>`<button type="button" class="noun-color" style="background:${color}" aria-pressed="${m.color===id}" onclick="nnColor('${id}')">${emoji} ${label}</button>`).join('');let words=speechOptions('nn-color-'+series,ids).map(i=>{let word=NOUN_COLORS[i][0],category=m.answers[i],check=m.checks[i];return `<button type="button" class="noun-word ${check?'noun-'+check:''}" style="background:${category==='singular'?'#fff1bd':category==='plural'?'#e2f4d8':'#fff'}" onclick="nnColorWord(${i})">${esc(word)}${category?`<span class="noun-status">${category==='singular'?'🟨':'🟩'}${check==='right'?' ✅':check==='wrong'?' ❌':''}</span>`:''}</button>`;}).join('');body=`<p>Alege galben pentru singular și verde pentru plural, apoi apasă pe fiecare substantiv.</p><div class="noun-colors">${palette}</div><div class="noun-bank">${words}</div>`;}
else if(mode==='intrus'){body=ids.map(i=>{let item=NOUN_INTRUDERS[i],chosen=m.answers[i],check=m.checks[i];let hint=item.kind==='substantiv'?(['murmură','îngăimă','clasifică'].includes(item.answer)?'Intrusul exprimă o acțiune.':'Intrusul este o însușire.'):item.kind==='gen'?'👧 👦 Ce gen au substantivele?':'Ce-ar fi să le numeri?';return `<div class="task"><p><b>${i+1}.</b></p><div class="noun-bank">${speechOptions('nn-intrus-'+i,item.words).map(word=>`<button type="button" class="noun-option ${chosen===word&&check?'noun-'+check:''}" aria-pressed="${chosen===word}" onclick="nnIntruder(${i},${esc(JSON.stringify(word))})">${esc(word)}</button>`).join('')}</div><details><summary>💡 Indiciu</summary><p>${hint}</p></details><div aria-live="polite">${check==='right'?'Corect!':check==='wrong'?'Mai încearcă!':''}</div></div>`;}).join('');}
else if(mode==='propozitie'){body=ids.map(i=>{let [text]=NOUN_SENTENCES[i],selected=Array.isArray(m.answers[i])?m.answers[i]:[],check=m.checks[i],expected=nnExpected(i),tokens=nnTokens(text);return `<div class="task"><p class="noun-sentence"><b>${i+1}.</b> ${tokens.map((word,j)=>/^\p{L}/u.test(word)?`<button type="button" class="noun-token ${check&&selected.includes(j)?(expected.includes(j)?'noun-right':'noun-wrong'):''}" aria-pressed="${selected.includes(j)}" onclick="nnToken(${i},${j})">${esc(word)}</button>`:esc(word)).join('')}</p><div aria-live="polite">${check==='right'?'Corect!':check==='wrong'?'Mai încearcă! Caută toate substantivele.':''}</div></div>`;}).join('');}
let instruction=mode==='propozitie'?'<p>Apasă pe toate substantivele din fiecare propoziție. Substantivele selectate se colorează cu galben.</p>':mode==='intrus'?'<p>Apasă pe intrus ca să îl tai, apoi verifică.</p>':'';return view(`<div class="hero"><p class="section-label">SUBSTANTIVUL</p><h2>${esc(title)}</h2><p>Seria ${series+1} din ${total} · exercițiile ${start+1}–${start+size}</p></div><div class="panel">${instruction}${body}${nnNav(series,total)}</div>`);}
for(const part of ['numara','numar','articulat','feminin'])FRIENDLY_ROUTES[speechBase+'/substantiv/'+part]=['llr','vorbire','substantiv'];
const nnPreviousRender=speechRender;speechRender=function(){if(route[2]==='substantiv'&&route[3]==='invata')return view(`<div class="hero"><h2>📖 Învățăm</h2><p>Substantivul</p></div><div class="panel"><h3>REȚINE!</h3><p>Cuvintele care denumesc ființe (bunic), obiecte (scaun), fenomene ale naturii (ploaie) se numesc <b>substantive</b>. Substantivul este o parte de vorbire.</p><h3>REȚINE!</h3><p>Substantivele își pot schimba forma pentru a denumi mai multe obiecte, ființe, fenomene ale naturii:<br><b>carte – cărți; urs – urși; curcubeu – curcubee.</b></p><p>Substantivele au trei genuri. Le putem recunoaște numărând:</p><ul><li><b>Masculin: un – doi</b> (un coleg, doi colegi);</li><li><b>Feminin: o – două</b> (o colegă, două colege);</li><li><b>Neutru: un – două</b> (un caiet, două caiete).</li></ul></div>`);if(route[2]==='substantiv'&&['sortare','coloreaza','intrus','propozitie'].includes(route[3]))return nnRender(route[3]);return nnPreviousRender();};

/* Activități noi pentru genul substantivului și adjectiv. */
const nounGenderVocab=[['savantul','masculin'],['partizanul','masculin'],['negustorul','masculin'],['bocceluța','feminin'],['duna','feminin'],['granița','feminin'],['lunca','feminin'],['cheseaua','feminin'],['botina','feminin'],['articulația','feminin'],['clima','feminin'],['unda','feminin'],['cerdacul','neutru'],['codrul','masculin'],['luminișul','neutru'],['huceagul','neutru'],['vestibulul','neutru'],['habitatul','neutru'],['bazinul','neutru'],['răstimpul','neutru'],['ogeacul','neutru']];
const nounGenderCommon=[['copilul','masculin'],['bunicul','masculin'],['iepurele','masculin'],['copacul','masculin'],['băiatul','masculin'],['ursul','masculin'],['fetița','feminin'],['cartea','feminin'],['floarea','feminin'],['pisica','feminin'],['vulpea','feminin'],['bunica','feminin'],['caietul','neutru'],['creionul','neutru'],['tabloul','neutru'],['trenul','neutru'],['scaunul','neutru'],['ghiozdanul','neutru']];
const NOUN_GENDER=Array.from({length:24},(_,series)=>{let v=Array.from({length:4},(_,j)=>nounGenderVocab[(series*3+j*5)%nounGenderVocab.length]),c=Array.from({length:2},(_,j)=>nounGenderCommon[(series*2+j*7)%nounGenderCommon.length]);return [...v,...c];}).flat();

// Fiecare exemplu are o singură însușire și un substantiv clar.
const ADJ_EXAMPLES=[
 ['Iepurele sprinten sare gardul.','sprinten','Iepurele','sare'],['Fetița mărinimoasă ajută vecina.','mărinimoasă','Fetița','ajută'],['Apa cristalină curge printre pietre.','cristalină','Apa','curge'],['Motanul buclucaș caută mingea.','buclucaș','Motanul','caută'],['Copacul încovoiat umbrește duna.','încovoiat','Copacul','umbrește'],['Copiii veseli citesc povestea.','veseli','Copiii','citesc'],
 ['Floarea parfumată crește în grădină.','parfumată','Floarea','crește'],['Bunicul blând hrănește pisica.','blând','Bunicul','hrănește'],['Frunzele galbene acoperă drumul.','galbene','Frunzele','acoperă'],['Ploaia rece udă pământul.','rece','Ploaia','udă'],['Vulpea isteață traversează codrul.','isteață','Vulpea','traversează'],['Bocceluța mică încape în cutie.','mică','Bocceluța','încape'],
 ['Savantul curios cercetează plantele.','curios','Savantul','cercetează'],['Mărul roșu cade din pom.','roșu','Mărul','cade'],['Cerdacul vechi privește grădina.','vechi','Cerdacul','privește'],['Apa contaminată afectează plantele.','contaminată','Apa','afectează'],['Mâncarea alterată îmbolnăvește.','alterată','Mâncarea','îmbolnăvește'],['Fetele zburdalnice dansează.','zburdalnice','Fetele','dansează'],
 ['Cățelul jucăuș aleargă prin curte.','jucăuș','Cățelul','aleargă'],['Norii cenușii acoperă cerul.','cenușii','Norii','acoperă'],['Băiatul harnic adună frunzele.','harnic','Băiatul','adună'],['Luminișul însorit atrage fluturii.','însorit','Luminișul','atrage'],['Duna aurie strălucește.','aurie','Duna','strălucește'],['Fata liniștită ascultă ploaia.','liniștită','Fata','ascultă']
];
const ADJ_AGREEMENT=[
 ['Iepurele ___ aleargă.','sprinten',['sprintenă','sprinteni']],['Fetița ___ sare gardul.','sprintenă',['sprinten','sprinteni']],['Copiii ___ aleargă.','sprinteni',['sprinten','sprintenă']],['Fetele ___ dansează.','zburdalnice',['zburdalnic','zburdalnică']],
 ['Apa ___ curge.','cristalină',['cristalin','cristalini']],['Lacul ___ strălucește.','cristalin',['cristalină','cristaline']],['Fetița ___ ajută.','mărinimoasă',['mărinimos','mărinimoși']],['Băiatul ___ ajută.','mărinimos',['mărinimoasă','mărinimoase']],
 ['Copacul ___ crește.','încovoiat',['încovoiată','încovoiate']],['Ramura ___ crește.','încovoiată',['încovoiat','încovoiate']],['Copiii ___ cântă.','veseli',['veselă','vesel']],['Fetele ___ cântă.','vesele',['vesel','veseli']],
 ['Floarea ___ miroase frumos.','parfumată',['parfumat','parfumați']],['Florile ___ miros frumos.','parfumate',['parfumat','parfumați']],['Norii ___ acoperă cerul.','cenușii',['cenușiu','cenușie']],['Norul ___ acoperă cerul.','cenușiu',['cenușie','cenușii']],
 ['Bocceluța ___ este pe masă.','mică',['mic','mici']],['Bocceluțele ___ sunt pe masă.','mici',['mic','mică']],['Fata ___ învață.','harnică',['harnic','harnici']],['Băieții ___ învață.','harnici',['harnic','harnică']],
 ['Apa ___ nu este bună de băut.','contaminată',['contaminat','contaminați']],['Alimentul ___ nu mai este bun.','alterat',['alterată','alterate']],['Bunica ___ citește.','blândă',['blând','blânzi']],['Bunicul ___ citește.','blând',['blândă','blânde']]
];
const ADJ_REORDER=[['copilul vesel','veselul copil'],['fata harnică','harnica fată'],['băiatul curajos','curajosul băiat'],['floarea frumoasă','frumoasa floare'],['iepurele sprinten','sprintenul iepure'],['fetița mărinimoasă','mărinimoasa fetiță'],['copacul înalt','înaltul copac'],['pisica blândă','blânda pisică'],['vulpea isteață','isteața vulpe'],['băiatul harnic','harnicul băiat'],['grădina frumoasă','frumoasa grădină'],['elevul atent','atentul elev'],['copiii veseli','veselii copii'],['fetele harnice','harnicele fete'],['băieții curajoși','curajoșii băieți'],['florile frumoase','frumoasele flori'],['iepurele jucăuș','jucăușul iepure'],['copacul bătrân','bătrânul copac'],['cățelul prietenos','prietenosul cățel'],['bunica blândă','blânda bunică'],['eleva silitoare','silitoarea elevă'],['copiii harnici','harnicii copii'],['ploaia rece','recea ploaie'],['codrul des','desul codru']];
const ADJ_DERIVED=[["blândețe","blând","blândețea","îmblânziră"],["lumină","luminos","lumina","luminează"],["bucurie","bucuros","bucuria","bucură"],["prieten","prietenos","prietenul","împrietenește"],["curățenie","curat","curățenia","curăță"],["curaj","curajos","curajul","încurajează"],["frumusețe","frumos","frumusețea","înfrumusețează"],["nor","noros","norul","înnorează"],["ploaie","ploios","ploaia","plouă"],["frunză","înfrunzit","frunza","înfrunzește"],["vânt","vântos","vântul","vântură"],["praf","prăfuit","praful","prăfuiește"],["noroi","noroios","noroiul","înnoroiește"],["zăpadă","înzăpezit","zăpada","înzăpezește"],["culoare","colorat","culoarea","colorează"],["furie","furios","furia","înfurie"],["veselie","vesel","veselia","înveselește"],["frică","fricos","frica","înfricoșează"],["mirare","mirat","mirarea","miră"],["răceală","rece","răceala","răcește"],["uscăciune","uscat","uscăciunea","usucă"],["supărare","supărat","supărarea","supără"],["oboseală","obosit","oboseala","obosește"],["fericire","fericit","fericirea","fericește"]];

const NOUN_REVIEW=[
 ['Care cuvânt este substantiv?','bocceluța',['sprinten','citește']],['Care cuvânt este substantiv?','savantul',['aleargă','mărinimos']],['Ce denumește substantivul „iepure”?','o ființă',['o acțiune','o însușire']],['Ce denumește substantivul „ploaie”?','un fenomen al naturii',['o acțiune','o însușire']],
 ['Care este pluralul substantivului „dună”?','dune',['dună','dunelor']],['Care este singularul substantivului „botine”?','botină',['botine','botinelor']],['Ce număr are „luminișuri”?','plural',['singular','feminin']],['Ce număr are „graniță”?','singular',['plural','masculin']],
 ['Ce gen are substantivul „savant”?','masculin',['feminin','neutru']],['Ce gen are substantivul „bocceluță”?','feminin',['masculin','neutru']],['Ce gen are substantivul „cerdac”?','neutru',['masculin','feminin']],['Ce gen are substantivul „dună”?','feminin',['neutru','masculin']],
 ['Ce structură folosești pentru „codru”?','un – doi',['un – două','o – două']],['Ce structură folosești pentru „savant”?','un – doi',['o – două','un – două']],['Ce structură folosești pentru „graniță”?','o – două',['un – doi','un – două']],['Ce structură folosești pentru „luminiș”?','un – două',['un – doi','o – două']],
 ['Care cuvânt nu este substantiv?','sprinten',['iepure','bocceluță']],['Care cuvânt nu este substantiv?','murmură',['savant','cerdac']],['Care este pluralul lui „chesea”?','chesele',['chesea','cheselei']],['Care este pluralul lui „savant”?','savanți',['savant','savantului']],
 ['Ce număr are „bocceluțele”?','plural',['singular','neutru']],['Ce număr are „codrul”?','singular',['plural','feminin']],['Care cuvânt denumește un lucru?','botină',['sprinten','aleargă']],['Care cuvânt denumește o ființă?','negustor',['zburdalnic','murmură']]
];
const ADJ_REVIEW=[
 ['Care cuvânt este adjectiv?','sprinten',['iepure','aleargă']],['Care cuvânt este adjectiv?','mărinimoasă',['fetiță','ajută']],['Ce arată adjectivul „cristalină”?','o însușire',['o acțiune','un număr']],['În „iepure sprinten”, ce cuvânt arată însușirea?','sprinten',['iepure','ambele']],
 ['În „cristalina apă”, adjectivul este:','cristalina',['apă','cristal']],['În „fetița mărinimoasă”, ce substantiv are însușirea „mărinimoasă”?','fetița',['mărinimoasă','fetițele']],['Care este adjectivul potrivit: „fata ___”?','harnică',['harnic','harnici']],['Care este adjectivul potrivit: „băieții ___”?','veseli',['veselă','vesel']],
 ['În „copil mâhnit”, adjectivul este așezat:','după substantiv',['înaintea substantivului','nu există adjectiv']],['În „firava floare”, adjectivul este așezat:','înaintea substantivului',['după substantiv','nu există adjectiv']],['Care grup are adjectivul înainte?','sfioasa căprioară',['căprioara sfioasă','căprioara aleargă']],['Care grup are adjectivul după substantiv?','floarea parfumată',['parfumata floare','floarea crește']],
 ['Cu ce substantiv se potrivește „cristalină”?','apă',['băiat','copaci']],['Cu ce substantiv se potrivește „sprinteni”?','iepuri',['iepure','fetiță']],['Care este pluralul lui „sfios”, pentru „copii”?','sfioși',['sfioasă','sfios']],['Care este forma potrivită: „flori ___”?','gingașe',['gingaș','gingașă']],
 ['Care cuvânt exprimă o însușire?','buclucaș',['copil','citește']],['Care cuvânt exprimă o însușire?','alterată',['apă','curge']],['În „copac încovoiat”, adjectivul este:','încovoiat',['copac','copac încovoiat']],['În „auria dună”, adjectivul este:','auria',['dună','aurul']],
 ['Ce adjectiv provine din „curaj”?','curajos',['curajul','încurajează']],['Ce adjectiv provine din „grijă”?','grijuliu',['grija','îngrijește']],['În „zburdalnicele fete”, adjectivul este:','zburdalnicele',['fete','zburdalnicele fete']],['Care grup este corect?','apele cristaline',['apele cristalin','apa cristalini']]
];

function grammarQuizRows(lesson,mode){
 if(lesson==='substantiv'&&mode==='gen')return NOUN_GENDER.map(([word,gender])=>({prompt:word,answer:gender,choices:['masculin','feminin','neutru'],hint:'Numără substantivul: un – doi, o – două sau un – două.'}));
 if(lesson==='substantiv'&&mode==='recapitulare')return NOUN_REVIEW.map(([prompt,answer,wrong])=>({prompt,answer,choices:[answer,...wrong]}));
 if(lesson==='adjectiv'&&mode==='recunoaste')return ADJ_EXAMPLES.map(([sentence,answer,noun,verb])=>({prompt:'',answer,choices:[noun,verb,'trei',answer]}));
 if(lesson==='adjectiv'&&mode==='propozitie')return ADJ_EXAMPLES.map(([sentence,answer,noun,verb])=>({prompt:sentence+' Care este adjectivul?',answer,choices:[noun,verb,answer]}));
 if(lesson==='adjectiv'&&mode==='acord')return ADJ_AGREEMENT.map(([prompt,answer,wrong])=>({prompt,answer,choices:[answer,...wrong]}));
 if(lesson==='adjectiv'&&mode==='pozitie')return ADJ_REORDER.map(([from,answer])=>({prompt:from,answer,input:true}));
 if(lesson==='adjectiv'&&mode==='formeaza')return ADJ_DERIVED.map(([word,answer,noun,verb])=>({prompt:word,answer,choices:[noun,verb,answer]}));
 if(lesson==='adjectiv'&&mode==='recapitulare')return ADJ_REVIEW.map(([prompt,answer,wrong])=>({prompt,answer,choices:[answer,...wrong]}));
 return [];
}
function grammarQuizStore(){return state.__grammarQuiz||(state.__grammarQuiz={answers:{},checks:{}});}
function grammarQuizPick(i,value){const m=grammarQuizStore();m.answers[i]=value;delete m.checks[i];render();}
function grammarQuizType(i,value){const m=grammarQuizStore();m.answers[i]=value;delete m.checks[i];const result=document.getElementById('score');if(result)result.innerHTML='';}
function grammarQuizVerify(){const m=grammarQuizStore(),rows=grammarQuizRows(route[2],route[3]),size=6,series=Math.max(0,Math.min(Math.ceil(rows.length/size)-1,Number(state.speechSeries)||0)),ids=[];let attempted=0;
 for(let i=series*size;i<Math.min(rows.length,(series+1)*size);i++){let value=String(m.answers[i]||'').trim();if(!value){delete m.checks[i];continue;}attempted++;const ok=norm(value)===norm(rows[i].answer);m.checks[i]=ok?'right':'wrong';if(ok)ids.push(String(i));}
 const earned=rewardGrant('llr',ids);render();const el=document.getElementById('score');if(el)el.innerHTML=`<div class="result">${attempted?'Răspunsuri completate: '+attempted+'. Corecte: '+ids.length+'.':'Completează un răspuns și verifică.'}</div>`+rewardMessage(earned,'llr');
}
function grammarQuizRender(lesson,mode){const rows=grammarQuizRows(lesson,mode),m=grammarQuizStore(),size=6,total=Math.ceil(rows.length/size),series=Math.max(0,Math.min(total-1,Number(state.speechSeries)||0)),start=series*size;
 const body=rows.slice(start,start+size).map((row,j)=>{const i=start+j,selected=m.answers[i]||'',check=m.checks[i];if(lesson==='substantiv'&&mode==='gen'){const options=['feminin','masculin','neutru'].map(value=>`<option value="${value}" ${selected===value?'selected':''}>${value}</option>`).join('');return `<div class="task"><p><b>${i+1}. ${esc(row.prompt)}</b> → <select class="entry ${check==='right'?'good':check==='wrong'?'bad':''}" aria-label="Genul substantivului ${esc(row.prompt)}" onchange="grammarQuizPick(${i},this.value)"><option value="">Alege</option>${options}</select></p>${row.hint?`<details><summary>💡 Indiciu</summary><p>${esc(row.hint)}</p></details>`:''}<div aria-live="polite">${check==='right'?'Corect!':check==='wrong'?'Mai încearcă!':''}</div></div>`;}let options=row.input?`<input class="entry ${check==='right'?'good':check==='wrong'?'bad':''}" aria-label="Răspunsul exercițiului ${i+1}" value="${esc(selected)}" oninput="grammarQuizType(${i},this.value)" placeholder="Scrie aici" autocomplete="off">`:`<div class="noun-bank">${speechOptions('grammar-'+lesson+'-'+mode+'-'+i,row.choices).map(value=>`<button type="button" class="noun-word grammar-option ${selected===value&&check?'noun-'+check:''}" aria-pressed="${selected===value}" onclick="grammarQuizPick(${i},${esc(JSON.stringify(value))})">${esc(value)}</button>`).join('')}</div>`;return `<div class="task"><p><b>${i+1}.</b> ${esc(row.prompt)}</p>${options}${row.hint?`<details><summary>💡 Indiciu</summary><p>${esc(row.hint)}</p></details>`:''}<div aria-live="polite">${check==='right'?'Corect!':check==='wrong'?'Mai încearcă!':''}</div></div>`;}).join('');
 return view(`<div class="hero"><p class="section-label">${esc(SPEECH_LESSONS[lesson])}</p><h2>${esc(SPEECH_ACT[lesson][mode])}</h2>${lesson==='substantiv'&&mode==='gen'?'<p>Alege genul substantivului.</p>':''}<p>Seria ${series+1} din ${total} · exercițiile ${start+1}–${Math.min(start+size,rows.length)}</p></div><div class="panel">${body}<div class="row"><button class="btn" onclick="grammarQuizVerify()">✓ Verifică</button>${series>0?`<button class="btn alt" onclick="speechSeries(${series-1})">Seria anterioară</button>`:''}${series<total-1?`<button class="btn" onclick="speechSeries(${series+1})">Seria următoare</button>`:`<button class="btn alt" onclick="speechRepeat()">Repetă</button>`}</div><div id="score" aria-live="polite"></div></div>`);
}

const grammarQuizCrumbs=crumbs;
crumbs=function(){let html=grammarQuizCrumbs(),mode=route[3];if(route[2]==='adjectiv'&&SPEECH_ACT.adjectiv[mode]&&SPEECH_ACT.substantiv[mode])html=html.replace('>'+esc(SPEECH_ACT.substantiv[mode])+'</button>','>'+esc(SPEECH_ACT.adjectiv[mode])+'</button>');return html;};
const grammarQuizPrevious=speechRender;
speechRender=function(){const lesson=route[2],mode=route[3];if(lesson==='adjectiv'&&mode==='invata')return view(`<div class="hero"><h2>📖 Învățăm</h2><p>Adjectivul</p></div><div class="panel"><h3>REȚINE!</h3><p><b>Adjectivul</b> este partea de vorbire care arată însușiri ale ființelor, lucrurilor sau fenomenelor naturii.</p><p>Exemple: iepure <b>sprinten</b>, apă <b>cristalină</b>, fetiță <b>mărinimoasă</b>, ploaie <b>rece</b>.</p><p>Adjectivul poate sta după sau înaintea substantivului: <b>copilul vesel – veselul copil</b>.</p><p>Adjectivul se acordă în gen și număr cu substantivul: <b>băiat harnic – fată harnică – băieți harnici – fete harnice</b>.</p></div>`);if((lesson==='substantiv'&&['gen','recapitulare'].includes(mode))||(lesson==='adjectiv'&&['recunoaste','propozitie','acord','pozitie','formeaza','recapitulare'].includes(mode)))return grammarQuizRender(lesson,mode);return grammarQuizPrevious();};

/* Găsește adjectivele direct în propoziție. */
const ADJECTIVE_SENTENCES=[["Savantul curajos și curios cercetează codrul des.",["curajos","curios","des"]],["Bocceluța roșie alunecă spre prăpastia adâncă.",["roșie","adâncă"]],["Iepurele sprinten traversează luminișul însorit.",["sprinten","însorit"]],["Fetița mărinimoasă ajută un copil timid.",["mărinimoasă","timid"]],["Apa cristalină spală pietrele netede.",["cristalină","netede"]],["Motanul buclucaș caută jucăria albastră.",["buclucaș","albastră"]],["Copacul încovoiat umbrește cărarea îngustă.",["încovoiat","îngustă"]],["O ploaie rece udă frunzele uscate.",["rece","uscate"]],["Vrabia mică zboară spre cerdacul vechi.",["mică","vechi"]],["Bunicii harnici adună castanele maronii.",["harnici","maronii"]],["O fată veselă poartă o bocceluță ușoară.",["veselă","ușoară"]],["Pisica blândă urmărește un fluture galben.",["blândă","galben"]],["Câinele jucăuș împinge mingea rotundă.",["jucăuș","rotundă"]],["Florile înmiresmate colorează pajiștea verde.",["înmiresmate","verde"]],["Savantul atent observă un nor cenușiu.",["atent","cenușiu"]],["Vulpea isteață traversează pădurea deasă.",["isteață","deasă"]],["Bunica grijulie așază cheseaua mică pe cerdac.",["grijulie","mică"]],["Copiii zburdalnici construiesc un castel înalt.",["zburdalnici","înalt"]],["Vântul puternic scutură ramurile fragile.",["puternic","fragile"]],["Fetița curioasă descoperă o dună aurie.",["curioasă","aurie"]],["O lumină caldă cuprinde camera liniștită.",["caldă","liniștită"]],["Negustorul cinstit vinde mere proaspete.",["cinstit","proaspete"]],["O fetiță durdulie strânge frunzele arămii.",["durdulie","arămii"]],["Băiatul harnic desenează un peisaj frumos.",["harnic","frumos"]]];
function adjectiveStore(){return state.__adjectiveSentences||(state.__adjectiveSentences={answers:{},checks:{}});}
function adjectiveExpected(i){const [text,words]=ADJECTIVE_SENTENCES[i],wanted=words.map(norm);return nnTokens(text).flatMap((token,j)=>wanted.includes(norm(token))?[j]:[]);}
function adjectiveToken(i,j){const m=adjectiveStore(),selected=Array.isArray(m.answers[i])?m.answers[i]:[];m.answers[i]=selected.includes(j)?selected.filter(x=>x!==j):[...selected,j];delete m.checks[i];render();}
function adjectiveVerify(){const m=adjectiveStore(),series=Math.max(0,Math.min(3,Number(state.speechSeries)||0)),correct=[];let attempted=0;
 for(let i=series*6;i<series*6+6;i++){const got=Array.isArray(m.answers[i])?m.answers[i]:[],expected=adjectiveExpected(i);if(!got.length){delete m.checks[i];continue;}attempted++;const ok=got.length===expected.length&&expected.every(x=>got.includes(x));m.checks[i]=ok?'right':'wrong';if(ok)correct.push(String(i));}
 const earned=rewardGrant('llr',correct);render();const result=document.getElementById('score');if(result)result.innerHTML=`<div class="result">${attempted?'Răspunsuri completate: '+attempted+'. Corecte: '+correct.length+'.':'Selectează adjectivele și verifică.'}</div>`+rewardMessage(earned,'llr');
}
function adjectiveSentenceRender(){const m=adjectiveStore(),series=Math.max(0,Math.min(3,Number(state.speechSeries)||0)),start=series*6;
 const body=ADJECTIVE_SENTENCES.slice(start,start+6).map(([sentence],j)=>{const i=start+j,selected=Array.isArray(m.answers[i])?m.answers[i]:[],check=m.checks[i],expected=adjectiveExpected(i),tokens=nnTokens(sentence);return `<div class="task"><p class="noun-sentence"><b>${i+1}.</b> ${tokens.map((word,k)=>/^\p{L}/u.test(word)?`<button type="button" class="noun-token ${check&&selected.includes(k)?(expected.includes(k)?'noun-right':'noun-wrong'):''}" aria-pressed="${selected.includes(k)}" onclick="adjectiveToken(${i},${k})">${esc(word)}</button>`:esc(word)).join('')}</p><div aria-live="polite">${check==='right'?'Corect!':check==='wrong'?'Mai încearcă! Caută toate adjectivele.':''}</div></div>`;}).join('');
 return view(`<div class="hero"><p class="section-label">ADJECTIVUL</p><h2>Adjectivul în propoziție</h2><p>Seria ${series+1} din 4 · propozițiile ${start+1}–${start+6}</p></div><div class="panel"><p>Apasă pe toate adjectivele din fiecare propoziție. Cuvintele selectate se colorează cu galben.</p>${body}<div class="row"><button class="btn" onclick="adjectiveVerify()">✓ Verifică</button>${series>0?`<button class="btn alt" onclick="speechSeries(${series-1})">Seria anterioară</button>`:''}${series<3?`<button class="btn" onclick="speechSeries(${series+1})">Seria următoare</button>`:`<button class="btn alt" onclick="speechRepeat()">Repetă</button>`}</div><div id="score" aria-live="polite"></div></div>`);
}
const adjectiveSentencePrevious=speechRender;
speechRender=function(){if(route[2]==='adjectiv'&&route[3]==='propozitie')return adjectiveSentenceRender();return adjectiveSentencePrevious();};




/* Substantivul: cuvinte și propoziții variate din vocabularul actual. */
const nvNouns=[
 ['partizanul','partizanii','masculin','partizan','partizani'],
 ['codrul','codrii','masculin','codru','codri'],
 ['iazul','iazurile','neutru','iaz','iazuri'],
 ['lunca','luncile','feminin','luncă','lunci'],
 ['unda','undele','feminin','undă','unde'],
 ['priveliștea','priveliștile','feminin','priveliște','priveliști'],
 ['firimitura','firimiturile','feminin','firimitură','firimituri'],
 ['cartea','cărțile','feminin','carte','cărți'],
 ['copilul','copiii','masculin','copil','copii'],
 ['caietul','caietele','neutru','caiet','caiete']
];
const nvOther=['sprinten','murmura','cristalină','îngăima','răvășit','clasifica','zburdalnice','chibzuia','frivolă','îndesat','cuviincios','meticulos','arogant','contaminată','alterată','propice','sprinteni','zburdalnică','îmbia','scornea','buclucaș','răspândea','etern','bondoc'];
NOUN_SORT.splice(0,NOUN_SORT.length,...Array.from({length:24},(_,i)=>{
 const nums=[2,3,4,3][i%4],out=[];
 for(let j=0;j<nums;j++){let n=nvNouns[(i*3+j*3)%nvNouns.length];out.push([j%2?n[1]:n[0],'substantiv']);}
 for(let j=nums;j<6;j++)out.push([nvOther[(i*5+j*3)%nvOther.length],'alt']);
 return out;
}).flat());
NOUN_COLORS.splice(0,NOUN_COLORS.length,...Array.from({length:24},(_,i)=>Array.from({length:6},(_,j)=>{
 let n=nvNouns[(i*3+j*3)%nvNouns.length], plural=(i+j+(i%3===0?1:0))%2===0;
 return [n[plural?1:0],plural?'plural':'singular'];
})).flat());
const nvIntruders=[
 ['substantiv',['firimitura','partizanul','codrul','sprinten'],'sprinten'],
 ['substantiv',['cristalină','cartea','unda','iazul'],'cristalină'],
 ['substantiv',['lunca','frivolă','partizanul','priveliștea'],'frivolă'],
 ['substantiv',['firimitura','codrul','răvășit','cartea'],'răvășit'],
 ['substantiv',['copilul','buclucaș','caietul','lunca'],'buclucaș'],
 ['substantiv',['meticulos','iazul','unda','cartea'],'meticulos'],
 ['substantiv',['partizanul','priveliștea','cuviincios','codrul'],'cuviincios'],
 ['substantiv',['copilul','firimitura','lunca','arogant'],'arogant'],
 ['gen',['copilul','partizanul','codrul','cartea'],'cartea'],
 ['gen',['unda','lunca','firimitura','copilul'],'copilul'],
 ['gen',['partizanul','priveliștea','codrul','copilul'],'priveliștea'],
 ['gen',['lunca','cartea','partizanul','unda'],'partizanul'],
 ['gen',['codrul','copilul','firimitura','partizanul'],'firimitura'],
 ['gen',['priveliștea','lunca','cartea','codrul'],'codrul'],
 ['gen',['partizanul','unda','copilul','codrul'],'unda'],
 ['gen',['firimitura','copilul','lunca','cartea'],'copilul'],
 ['număr',['cărțile','codrii','copilul','undele'],'copilul'],
 ['număr',['lunca','partizanul','firimitura','iazurile'],'iazurile'],
 ['număr',['copiii','caietele','priveliștile','cartea'],'cartea'],
 ['număr',['iazul','unda','codrul','partizanii'],'partizanii'],
 ['număr',['firimiturile','luncile','priveliștea','cărțile'],'priveliștea'],
 ['număr',['copilul','caietul','codrii','iazul'],'codrii'],
 ['număr',['undele','cartea','copiii','iazurile'],'cartea'],
 ['număr',['codrul','lunca','partizanul','firimiturile'],'firimiturile']
];
NOUN_INTRUDERS.splice(0,NOUN_INTRUDERS.length,...nvIntruders.map(([kind,words,answer])=>({kind,words,answer})));
const nvSentenceMarkup=[
 'Pe {pernă}, o {rază} se strecura printre {draperii}.',
 '{Fetița} se înfiora când {umbra} se apropia de {fereastră}.',
 '{Copilul} știa cu certitudine că {ursul} își uitase {pălăria} în {gară}.',
 '{Elevul} a construit un {mecanism} sofisticat din {piese}.',
 'Pe {lacul} liniștit, o {undă} atingea {barca}.',
 'La {școală}, {copilul} meticulos își pregătea {caietele}.',
 'Cu {tihnă}, {bunicul} citea {povestea} lângă {fereastră}.',
 'Pe {stadion}, {partizanul} își încuraja {echipa} favorită.',
 'După {ploaie}, {copiii} au găsit un {curcubeu} pe {cer}.',
 'În {poiană}, {iepurele} pregătea {cărți} pentru {prieteni}.',
 '{Broasca} se adăpostea sub {frunzele} adunate lângă {cireș}.',
 'La {circ}, {ursul} privea {publicul} de lângă {cortină}.',
 'Pe {mal}, {pescarii} pregăteau {bărcile}.',
 'În {pădure}, {căprioara} sprintenă traversa {poteca}.',
 '{Copilul} chibzuia la {răspuns} înainte de {concurs}.',
 'Sub {pământ}, {rădăcinile} {plantelor} căutau {apă}.',
 '{Fetița} cuviincioasă saluta {vecinii} din {curte}.',
 'O {undă} cristalină oglindea {norii} de pe {cer}.',
 'În {codru}, {vulpea} a găsit {urmele} {iepurelui}.',
 '{Elevii} clasificau {frunzele} după {formă} și {culoare}.',
 'Peste {câmp}, {vântul} răspândea {semințele} {florilor}.',
 '{Băiatul} buclucaș ascundea {jucăria} sub {pernă}.',
 'La {bibliotecă}, {partizanul} citea despre {echipa} preferată.',
 '{Ploaia} înviorează {plantele} de pe {câmp}.',
 '{Șoricelul} urmărea o {firimitură} uitată pe {farfurie}.',
 'Din {iaz}, {copiii} priveau {apa} cristalină.',
 'În {luncă}, {bunicul} a fotografiat o {barză}.',
 '{Fata} sprintenă a adus {mingea} lângă {poartă}.',
 'În {caiet}, {elevul} nota {observațiile} despre {plante}.',
 'Cu {răbdare}, {învățătoarea} asculta fiecare {răspuns}.',
 'Din {codru}, {păsările} zburau către {luncă}.',
 'Pe {pătură}, {pisica} se odihnea în {tihnă}.',
 '{Partizanul} cuviincios a felicitat {jucătorii} după {meci}.',
 'Lângă {mal}, {undele} mișcau {frunzele} căzute.',
 'În {ghiozdan}, {copilul} și-a așezat {creioanele} și {cărțile}.',
 '{Bunica} îmbia {musafirii} cu {mere} coapte.',
 'Sub {soare}, {fluturii} zburau peste {ierburile} din {luncă}.',
 '{Apa} contaminată poate afecta {plantele} și {animalele}.',
 'Pe {raft}, {caietele} stăteau lângă o {carte}.',
 'În {curte}, {ștrengarul} a ascuns {mingea} după {copac}.',
 'O {ploaie} măruntă uda {frunzele} din {grădină}.',
 '{Băiatul} bondoc privea {peștii} din {iaz}.',
 'După {lecție}, {copiii} au clasificat {animalele} din {imagini}.',
 'Din {cutie}, {fetița} a luat un {creion} și o {foaie}.',
 'O {rază} se strecura printre {draperii}, peste {perna} {fetiței}.',
 'La {fereastră}, {bunicul} urmărea {ninsoarea} în {tihnă}.',
 '{Copiii} zburdalnici alergau prin {parcul} de lângă {școală}.',
 'În {codru}, {vântul} răvășea {frunzele} pe {potecă}.',
 'Cu {compasiune}, {fetița} a îngrijit {cățelul} rănit.',
 'În {luncă}, {florile} atrăgeau {albinele} harnice.',
 '{Partizanii} au aplaudat {echipa} la {sfârșitul} {jocului}.',
 'Pe {lac}, {rațele} pluteau printre {undele} strălucitoare.',
 'Cu {voce} sfioasă, {copilul} îngăima un {răspuns}.',
 '{Eleva} meticuloasă a aranjat {desenele} pe {panou}.',
 'După {furtună}, {frunzele} zăceau brambura pe {drum}.',
 'În {grădină}, {bunica} a semănat {flori} lângă {gard}.',
 'La {muzeu}, {clasa} a privit o {sculptură} impozantă.',
 '{Părinții} au pregătit {gustarea} pentru {excursie}.',
 'O {adiere} a mișcat {florile} de pe {fereastră}.',
 'În {grădină}, {motanul} cerceta {semințele} de lângă {gard}.',
 '{Primăvara} aduce {florile} salcâmilor în {grădină}.',
 'Pe {mal}, {copilul} a observat o {undă} pe {apă}.',
 '{Vrabia} a găsit o {firimitură} sub {masa} din {curte}.',
 'La {concurs}, {partizanul} își susținea {colegul} cu {entuziasm}.',
 'Cu {grijă}, {mama} a pus {borcanul} lângă {fereastră}.',
 'Prin {codru}, {bunicul} urmărea {urmele} {animalelor}.',
 '{Fetița} îndesase {frunzele} într-o {cutie} de {carton}.',
 'Din {iaz}, {înotătoarea} a ieșit la {semnalul} {antrenorului}.',
 'În {luncă}, {copiii} ascultau {povestea} spusă de {bunic}.',
 'Cu {atenție}, {eleva} a desenat {păsările} din {copac}.',
 'În {gară}, {călătorii} au observat un {ursuleț} cu {pălărie}.',
 'Pe {cer}, {norii} negri prevesteau {ploaia}.'
];
NOUN_SENTENCES.splice(0,NOUN_SENTENCES.length,...nvSentenceMarkup.map(marked=>{
 let nouns=Array.from(marked.matchAll(/\{([^{}]+)\}/g),m=>m[1]);
 return [marked.replace(/\{([^{}]+)\}/g,'$1'),nouns];
}));
const nvTexts=[
 ['O rază se strecura printre draperii. În luncă, copilul privea o undă și norii după ploaie.',
  [['rază','lucru'],['se strecura','nu e substantiv'],['copilul','ființă'],['undă','lucru'],['ploaie','fenomen al naturii'],['luncă','lucru']]],
 ['Fetița se înfiora la zgomotul vântului. Bunica citea povestea, lângă o masă cu firimituri.',
  [['fetița','ființă'],['se înfiora','nu e substantiv'],['vântului','fenomen al naturii'],['povestea','lucru'],['bunica','ființă'],['masă','lucru']]],
 ['Mecanicul studia un mecanism sofisticat, cu roți și arcuri. Afară, ninsoarea acoperea grădina.',
  [['mecanicul','ființă'],['sofisticat','nu e substantiv'],['mecanism','lucru'],['ninsoarea','fenomen al naturii'],['roți','lucru'],['grădina','lucru']]],
 ['Partizanul știa cu certitudine rezultatul, iar ceața acoperea geamul. Pe un raft stăteau un caiet și o carte.',
  [['partizanul','ființă'],['cu certitudine','nu e substantiv'],['ceața','fenomen al naturii'],['geamul','lucru'],['caiet','lucru'],['carte','lucru']]]
];
SPEECH_NOUNS.splice(0,SPEECH_NOUNS.length,...nvTexts.flatMap(x=>x[1]));
SPEECH_NOUN_TEXTS.splice(0,SPEECH_NOUN_TEXTS.length,...nvTexts.map(x=>x[0]));
SPEECH_PLURAL.splice(0,SPEECH_PLURAL.length,...[
 ['partizan','partizani'],['codru','codri'],['iaz','iazuri'],['luncă','lunci'],
 ['undă','unde'],['priveliște','priveliști'],['firimitură','firimituri'],['floare','flori'],
 ['copac','copaci'],['carte','cărți'],['caiet','caiete'],['creion','creioane'],
 ['pisică','pisici'],['vrabie','vrăbii'],['farfurie','farfurii'],['cochilie','cochilii'],
 ['pai','paie'],['os','oase'],['ou','ouă'],['om','oameni'],['copil','copii'],
 ['fiu','fii'],['cuvânt','cuvinte'],['vis','visuri|vise']
]);
NOUN_GENDER.splice(0,NOUN_GENDER.length,...Array.from({length:24},(_,i)=>Array.from({length:6},(_,j)=>{
 const n=nvNouns[(i*3+j*3)%nvNouns.length];return [n[(i+j)%3===0?1:0],n[2]];
})).flat());
NOUN_REVIEW.splice(0,NOUN_REVIEW.length,...[
 ['Care cuvânt este substantiv?','partizanul',['sprinten','murmura']],
 ['Care cuvânt este substantiv?','firimitura',['frivolă','îngăima']],
 ['Ce denumește „partizanul”?','o ființă',['o acțiune','o însușire']],
 ['Ce denumește „ploaia”?','un fenomen al naturii',['o acțiune','o însușire']],
 ['Care este pluralul lui „luncă”?','lunci',['luncă','luncilor']],
 ['Care este pluralul lui „codru”?','codri',['codru','codrului']],
 ['Ce număr are „iazuri”?','plural',['singular','feminin']],
 ['Ce număr are „firimitură”?','singular',['plural','masculin']],
 ['Ce gen are „partizan”?','masculin',['feminin','neutru']],
 ['Ce gen are „luncă”?','feminin',['masculin','neutru']],
 ['Ce gen are „iaz”?','neutru',['masculin','feminin']],
 ['Ce gen are „undă”?','feminin',['neutru','masculin']],
 ['Cum numeri „codru”?','un – doi',['un – două','o – două']],
 ['Cum numeri „partizan”?','un – doi',['o – două','un – două']],
 ['Cum numeri „firimitură”?','o – două',['un – doi','un – două']],
 ['Cum numeri „iaz”?','un – două',['un – doi','o – două']],
 ['Care cuvânt nu este substantiv?','sprinten',['partizan','carte']],
 ['Care cuvânt nu este substantiv?','murmura',['copil','codru']],
 ['Care este pluralul lui „firimitură”?','firimituri',['firimitură','firimiturii']],
 ['Care este pluralul lui „partizan”?','partizani',['partizan','partizanului']],
 ['Ce număr are „undele”?','plural',['singular','neutru']],
 ['Ce număr are „codrul”?','singular',['plural','feminin']],
 ['Care cuvânt denumește un lucru?','iaz',['sprinten','murmura']],
 ['Care cuvânt denumește o ființă?','partizan',['zburdalnic','îngăima']]
]);
SPEECH_NUMBERS.splice(0,SPEECH_NUMBERS.length,...[
 ['copil','un'],['copii','doi'],['partizan','un'],['partizani','doi'],
 ['codru','un'],['codri','doi'],['carte','o'],['cărți','două'],
 ['luncă','o'],['lunci','două'],['undă','o'],['unde','două'],
 ['firimitură','o'],['firimituri','două'],['iaz','un'],['iazuri','două'],
 ['caiet','un'],['caiete','două'],['priveliște','o'],['priveliști','două'],
 ['copac','un'],['copaci','doi'],['creion','un'],['creioane','două']
]);
SPEECH_COUNT.splice(0,SPEECH_COUNT.length,...Array.from({length:24},(_,i)=>{
 const n=nvNouns[i%nvNouns.length], plural=i%2===1;
 return [n[plural?1:0],plural?'plural':'singular'];
}));
SPEECH_ARTICULATED.splice(0,2,['copil','copii','copiii'],['partizan','partizani','partizanii']);



/* Fiecare cuvânt apare o singură dată în fiecare joc cu 24 de serii. */
const nvUniqueGroups=[[["partizanul","partizanii"],["codrul","codrii"],["copilul","copiii"],["iepurele","iepurii"],["ursul","urșii"],["băiatul","băieții"],["bunicul","bunicii"],["fluturele","fluturii"],["copacul","copacii"],["motanul","motanii"],["șoricelul","șoriceii"],["ariciul","aricii"],["cireșul","cireșii"],["trandafirul","trandafirii"],["salcâmul","salcâmii"],["norul","norii"],["pescărușul","pescărușii"],["pinguinul","pinguinii"],["rechinul","rechinii"],["delfinul","delfinii"],["profesorul","profesorii"],["pictorul","pictorii"],["sculptorul","sculptorii"],["colegul","colegii"],["prietenul","prietenii"],["vecinul","vecinii"],["doctorul","doctorii"],["pescarul","pescarii"],["barcagiul","barcagiii"],["cititorul","cititorii"],["scriitorul","scriitorii"],["grădinarul","grădinarii"],["croitorul","croitorii"],["morarul","morarii"],["brutarul","brutarii"],["muzicantul","muzicanții"],["actorul","actorii"],["clovnul","clovnii"],["elefantul","elefanții"],["leul","leii"],["dragonul","dragonii"],["licuriciul","licuricii"],["greierul","greierii"],["flăcăul","flăcăii"],["stejarul","stejarii"],["fagul","fagii"],["bradul","brazii"],["cărăbușul","cărăbușii"]],[["lunca","luncile"],["unda","undele"],["firimitura","firimiturile"],["cartea","cărțile"],["tihna",""],["fetița","fetițele"],["bunica","bunicile"],["mama","mamele"],["floarea","florile"],["albina","albinele"],["libelula","libelulele"],["rândunica","rândunicile"],["broasca","broaștele"],["vulpea","vulpile"],["veverița","veverițele"],["căprioara","căprioarele"],["bufnița","bufnițele"],["cămașa","cămășile"],["rochița","rochițele"],["pădurea","pădurile"],["poiana","poienile"],["iarba","ierburile"],["frunza","frunzele"],["ramura","ramurile"],["semința","semințele"],["grădina","grădinile"],["fereastra","ferestrele"],["draperia","draperiile"],["perna","pernele"],["pătura","păturile"],["farfuria","farfuriile"],["lingurița","lingurițele"],["sticluța","sticluțele"],["cutia","cutiile"],["umbra","umbrele"],["lumina","luminile"],["raza","razele"],["povestea","poveștile"],["pagina","paginile"],["coperta","copertele"],["imaginea","imaginile"],["coroana","coroanele"],["cortina","cortinele"],["arena","arenele"],["pălăria","pălăriile"],["valiza","valizele"],["scrisoarea","scrisorile"],["sculptura","sculpturile"]],[["caietul","caietele"],["creionul","creioanele"],["ghiozdanul","ghiozdanele"],["penarul","penarele"],["manualul","manualele"],["dicționarul","dicționarele"],["stiloul","stilourile"],["desenul","desenele"],["tabloul","tablourile"],["paharul","paharele"],["borcanul","borcanele"],["pachetul","pachetele"],["darul","darurile"],["cadoul","cadourile"],["degetarul","degetarele"],["ghemul","ghemurile"],["acul","acele"],["scaunul","scaunele"],["fotoliul","fotoliile"],["dulapul","dulapurile"],["biroul","birourile"],["geamul","geamurile"],["pervazul","pervazurile"],["acoperișul","acoperișurile"],["cuibul","cuiburile"],["adăpostul","adăposturile"],["mușuroiul","mușuroaiele"],["tufișul","tufișurile"],["cuptorul","cuptoarele"],["trenul","trenurile"],["vaporul","vapoarele"],["avionul","avioanele"],["orașul","orașele"],["satul","satele"],["drumul","drumurile"],["tărâmul","tărâmurile"],["râul","râurile"],["lacul","lacurile"],["valul","valurile"],["obiectul","obiectele"],["dealul","dealurile"],["vârful","vârfurile"],["tunetul","tunetele"],["fulgerul","fulgerele"],["curcubeul","curcubeele"],["visul","visurile"],["zâmbetul","zâmbetele"],["zgomotul","zgomotele"]]];
const nvNewOther=["cu certitudine","se strecura","se înfiora","sofisticat","sprinten","murmura","cristalină","îngăima","răvășit","clasifica","zburdalnice","chibzuia","frivolă","îndesat","cuviincios","meticulos","arogant","contaminată","alterată","propice","îmbia","scornea","buclucaș","răspândea","etern","bondoc","citea","alergau","sărea","scria","asculta","privea","desena","cânta","zbura","zâmbea","aduna","croia","căuta","prindea","cădea","plutea","trăgea","alegea","cosea","tăcea","mergea","spunea","lucra","visa","creștea","cobora","urca","dormea","șoptea","topea","venea","pleca","purta","umplea","aștepta","întreba","răspundea","construia","ocrotea","saluta","găsea","observa","cerceta","înflorea","dăruia","călătorea"];
const nvGenderLabels=['masculin','feminin','neutru'];
const nvAllUnique=nvUniqueGroups.flatMap((rows,g)=>rows.map(([s,pl])=>({s,pl,gender:nvGenderLabels[g]})));
const nvMixedUnique=[];
for(let i=0;i<48;i++)for(let g=0;g<3;g++)nvMixedUnique.push(nvAllUnique[g*48+i]);
let nvSeed=20261208;for(let i=nvMixedUnique.length-1;i>0;i--){nvSeed=(Math.imul(nvSeed,1664525)+1013904223)>>>0;const j=nvSeed%(i+1);[nvMixedUnique[i],nvMixedUnique[j]]=[nvMixedUnique[j],nvMixedUnique[i]];}
NOUN_GENDER.splice(0,NOUN_GENDER.length,...nvMixedUnique.map((x,i)=>[i%2&&x.pl?x.pl:x.s,x.gender]));
NOUN_COLORS.splice(0,NOUN_COLORS.length,...nvMixedUnique.map((x,i)=>{
 const usePlural=(i%6<[2,3,4,3][Math.floor(i/6)%4]&&!!x.pl);return [usePlural?x.pl:x.s,usePlural?'plural':'singular'];
}));
let nvNounCursor=0,nvOtherCursor=0;
const nvFactory=Array.from({length:24},(_,i)=>{
 const howMany=[2,3,4,3][i%4],result=[];
 for(let j=0;j<howMany;j++){const x=nvMixedUnique[nvNounCursor++];result.push([((i+j)%2&&x.pl)?x.pl:x.s,'substantiv']);}
 for(let j=howMany;j<6;j++)result.push([nvNewOther[nvOtherCursor++],'alt']);
 return result;
}).flat();
NOUN_SORT.splice(0,NOUN_SORT.length,...nvFactory);
let nvIntruderPos=[0,0,0];
const nvTake=g=>nvAllUnique[g*48+nvIntruderPos[g]++];
const nvIntruderNew=[];
for(let i=0;i<8;i++){
 const words=[nvTake(0).s,nvTake(1).s,nvTake(2).s];
 const answer=['sofisticat','sprinten','cristalină','zburdalnice','frivolă','răvășit','meticulos','cuviincios'][i];
 words.splice((i*3+1)%4,0,answer);nvIntruderNew.push({kind:'substantiv',words,answer});
}
for(let i=0;i<8;i++){
 const majority=i%2,minority=1-majority;
 const words=[nvTake(majority).s,nvTake(majority).s,nvTake(majority).s];
 const answer=nvTake(minority).s;words.splice((i+2)%4,0,answer);
 nvIntruderNew.push({kind:'gen',words,answer});
}
for(let i=0;i<8;i++){
 const majorityPlural=i%2===1,entries=Array.from({length:4},(_,j)=>nvTake((i+j)%3));
 // Pentru „tihnă”, care nu are plural uzual, folosim mereu singularul.
 const canPlural=entries.every(x=>!!x.pl);
 if(!canPlural){let idx=entries.findIndex(x=>!x.pl);let replacement=nvTake(2);entries[idx]=replacement;}
 const words=entries.slice(0,3).map(x=>majorityPlural?x.pl:x.s),other=entries[3];
 const answer=majorityPlural?other.s:other.pl;words.splice((i+1)%4,0,answer);
 nvIntruderNew.push({kind:'număr',words,answer});
}
NOUN_INTRUDERS.splice(0,NOUN_INTRUDERS.length,...nvIntruderNew);

NOUN_REVIEW.splice(0,NOUN_REVIEW.length,...[
 ['Care cuvânt este substantiv?','partizanul',['sprinten','murmura']],
 ['Care cuvânt este substantiv?','firimitura',['frivolă','îngăima']],
 ['Ce denumește „libelula”?','o ființă',['o acțiune','o însușire']],
 ['Ce denumește „ninsoarea”?','un fenomen al naturii',['o acțiune','o însușire']],
 ['Care este pluralul lui „luncă”?','lunci',['luncă','luncilor']],
 ['Care este pluralul lui „codru”?','codri',['codru','codrului']],
 ['Ce număr are „borcane”?','plural',['singular','feminin']],
 ['Ce număr are „fereastră”?','singular',['plural','masculin']],
 ['Ce gen are „iepure”?','masculin',['feminin','neutru']],
 ['Ce gen are „undă”?','feminin',['masculin','neutru']],
 ['Ce gen are „caiet”?','neutru',['masculin','feminin']],
 ['Ce gen are „poveste”?','feminin',['neutru','masculin']],
 ['Cum numeri „arici”?','un – doi',['un – două','o – două']],
 ['Cum numeri „brad”?','un – doi',['o – două','un – două']],
 ['Cum numeri „pălărie”?','o – două',['un – doi','un – două']],
 ['Cum numeri „creion”?','un – două',['un – doi','o – două']],
 ['Care cuvânt nu este substantiv?','sofisticat',['mecanism','piesă']],
 ['Care cuvânt nu este substantiv?','se strecura',['rază','draperie']],
 ['Care este pluralul lui „farfurie”?','farfurii',['farfurie','farfuriei']],
 ['Care este pluralul lui „copil”?','copii',['copil','copilului']],
 ['Ce număr are „valizele”?','plural',['singular','neutru']],
 ['Ce număr are „mușuroiul”?','singular',['plural','feminin']],
 ['Care cuvânt denumește un lucru?','tablou',['se înfiora','cuviincios']],
 ['Care cuvânt denumește o ființă?','rândunică',['cu certitudine','zburdalnic']]
]);

const speechOldRender=render;render=function(){if(route[0]==='llr'&&route[1]==='vorbire')return speechRender();return speechOldRender();};
const speechOldLoad=loadProgress;loadProgress=function(){return route[0]==='llr'&&route[1]==='vorbire'&&route.length>3?{}:speechOldLoad();};
const speechResolved=routeFromPath();if(JSON.stringify(speechResolved)!==JSON.stringify(route)){route=speechResolved;state=loadProgress();}render();
