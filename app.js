'use strict';
const $=(s,root=document)=>root.querySelector(s), main=$('main'), dialog=$('dialog');
const paths={
 today:'M3 10 12 3l9 7v9q0 2-2 2h-5v-7h-4v7H5q-2 0-2-2z',
 meals:'M4 3v6q0 3 3 3t3-3V3M7 3v18M20 21V3q-5 3-5 12h5',
 workouts:'M6 6L4 4M20 20l-2-2M8 8l8 8M4 10l-2-2 6-6 2 2zM14 20l6-6 2 2-6 6zM2 5l3-3M19 22l3-3',
 progress:'M4 20V11m8 9V4m8 16V8',
 settings:'M9.4 4.2 10 2h4l.6 2.2L17 5.6l2.2-.6 2 3.5-1.6 1.6v3.8l1.6 1.6-2 3.5-2.2-.6-2.4 1.4L14 22h-4l-.6-2.2L7 18.4l-2.2.6-2-3.5 1.6-1.6v-3.8L2.8 8.5l2-3.5 2.2.6z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 calendar:'M6 5H18Q21 5 21 8V18Q21 21 18 21H6Q3 21 3 18V8Q3 5 6 5M8 3v4m8-4v4M3 10h18M8 14h.3m3.7 0h.3m3.7 0h.3M8 17.5h.3m3.7 0h.3',
 left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5 19 19M19 5 5 19',
 edit:'m14 5 5 5M4 16 17 3a1.5 1.5 0 0 1 2 0l2 2a1.5 1.5 0 0 1 0 2L8 20l-5 1z',
 play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',pause:'M6 4h3v16H6ZM15 4h3v16h-3Z',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
 check:'M4 13l5 5L20 6', drop:'M12 2C9 6 5 10.5 5 14.5a7 7 0 0 0 14 0C19 10.5 15 6 12 2Z',
 search:'M17.5 10.5a7 7 0 1 0-14 0 7 7 0 1 0 14 0M16 16l5 5',
 heart:'M12 21C10 19 2 14 2 8.5 2 2 9 1.5 12 6c3-4.5 10-4 10 2.5C22 14 14 19 12 21Z',
 target:'M21 12a9 9 0 1 1-9-9M16.5 12a4.5 4.5 0 1 1-4.5-4.5M12 12l6-6m0 0h4l-1-3-3-1z',
 level:'M5 19v-4m7 4v-9m7 9V5',sound:'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',copy:'M9 8h11v13H9z M15 5V3H4v13h2',
 down:'m6 9 6 6 6-6',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
};
function icon(n,s=21,fill=false){return `<svg width="${s}" height="${s}" class="ico i-${n}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=x=>Math.round(x).toLocaleString('en-US'), grams=x=>Math.round(x*10)/10, pad=x=>String(x).padStart(2,'0');
const dateKey=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,asDate=k=>new Date(k+'T12:00:00');
function shift(k,n){let d=asDate(k);d.setDate(d.getDate()+n);return dateKey(d)}
const fmt=(k,opts={month:'short',day:'numeric'})=>asDate(k).toLocaleDateString('en-US',opts);
const week=k=>Array.from({length:7},(_,i)=>shift(k,i-asDate(k).getDay()));
const tabs={today:'Today',meals:'Food log',workouts:'Workouts',progress:'Progress'}, meals=['Breakfast','Lunch','Dinner','Snacks'];
const keys=['Calories','Protein','Carbs','Fat'], key='daybloom-log-v1', empty=()=>({version:1,name:'',goals:[0,0,0,0],days:{},saved:[],sound:true});
let day=dateKey(), page='today', db=empty(), lastDay=day, noSave=false, timer=null, toastTimer;
function read(){
 try{let value=localStorage.getItem(key);db=value?JSON.parse(value):empty();noSave=false}catch{noSave=true}
}
read();
const record=(k=day)=>db.days[k]||{foods:[],water:0,logs:[]}, editDay=(k=day)=>db.days[k]??=record(k);
function totals(items){return items.reduce((sum,e)=>sum.map((n,i)=>n+e.values[i]*e.count),[0,0,0,0])}
const message=(msg)=>{clearTimeout(toastTimer);const el=$('#toast');el.textContent=msg;el.classList.add('show');toastTimer=setTimeout(()=>el.classList.remove('show'),2500)};
function save(msg){
 try{localStorage.setItem(key,JSON.stringify(db));noSave=false}catch{noSave=true}
 render();if(msg)message(noSave?'Could not save. Export a backup.':msg);
}
window.addEventListener('storage',e=>{if(e.key===key&&!dialog.open){read();render()}});
function show(title,content,wide=false){
 dialog.className=wide?'wide':'';
 dialog.innerHTML=`<div class="modalhead row"><h2 id="dialogtitle">${esc(title)}</h2><button data-do="close" class="circle" aria-label="Close">${icon('close')}</button></div><div class="modalbody">${content}</div>`;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;document.body.classList.add('locked');
}
function closeDialog(){dialog.close();document.body.classList.remove('locked')}
dialog.oncancel=e=>{e.preventDefault();dismiss()};
function dismiss(){if(timer){if(timer.ending)backToTimer();else askEnd()}else closeDialog()}
dialog.onclick=e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}};
const addBtn=()=>`<button class="primary add" data-do="add">${icon('plus')} Add food</button>`;
function dateNav(){
 return `<div class="dates"><button aria-label="Previous day" data-do="prev">${icon('left',19)}</button><button data-do="date">${icon('calendar',18)}${fmt(day,{weekday:'short',month:'short',day:'numeric',...(day.slice(0,4)!==dateKey().slice(0,4)?{year:'numeric'}:{})})}</button><button aria-label="Next day" data-do="next" ${day>=dateKey()?'disabled':''}>${icon('right',19)}</button></div>`;
}
function changePage(p,k){day=k||(p==='today'?dateKey():day);page=p;render();scrollTo(0,0)}
function render(){
 $('nav').innerHTML=Object.entries(tabs).map(([key,title])=>`<button data-do="${key}" ${page===key?'aria-current="page"':''}>${icon(key)}${title}</button>`).join('');
 $('.settings').innerHTML=icon('settings',23);
 const isToday=day===dateKey(),title=page!=='today'?tabs[page]:isToday?'Today':day===shift(dateKey(),-1)?'Yesterday':fmt(day,{weekday:'long'});
 const foodPage=page==='today'||page==='meals';
 main.innerHTML=(noSave?'<p class="warning">Storage unavailable. Export a backup from Settings before closing.</p>':'')+
 `<div class="pagehead row"><div class="flex"><h1>${title}</h1>${foodPage?dateNav():''}</div>${foodPage?addBtn():page==='workouts'?`<button class="primary" data-do="logwork">${icon('plus')} Log workout</button>`:dateNav()}</div>`+
 (page==='today'?`<div class="grid">${nutrition()}${hero()}${mealList()}<div class="stack">${water()}${weekly()}</div></div>`:
 page==='meals'?`<div class="grid foodpage">${mealList(true)}<div class="stack">${nutrition()}${water()}</div></div>`:
 page==='workouts'?workouts():progress());
}
function nutrition(){
 const vals=totals(record().foods),g=db.goals,pct=g[0]?Math.min(vals[0]/g[0],1):0;
 return `<section class="card nutrition"><div class="row"><h2>Nutrition</h2><button class="link" data-do="goals">${icon('target',18)}${g.some(Boolean)?'Edit goals':'Set goals'}</button></div>
 <div class="nutbody"><div class="ring"><svg viewBox="0 0 180 180" aria-hidden="true"><circle cx="90" cy="90" r="81" fill="none" stroke="#eee8fd" stroke-width="15"/>
 ${pct?`<circle cx="90" cy="90" r="81" fill="none" stroke="#8359e6" stroke-width="15" pathLength="100" stroke-dasharray="${pct*100} 100" transform="rotate(-90 90 90)" stroke-linecap="round"/>`:''}</svg>
 <div><svg class="flame" viewBox="0 0 32 36" aria-hidden="true"><path fill="#8760e8" d="M15 1C17 13 3 14 3 23a13 13 0 0 0 26 0c0-6-2-9-5-12 1 6-3 7-3 7S24 8 15 1Z"/><path fill="#d7c3ff" d="M16 18c0 5-6 6-6 11a6 6 0 0 0 12 0c0-4-3-7-6-11"/></svg><strong>${num(vals[0])}</strong><span>${g[0]?'of '+num(g[0])+' kcal':'kcal eaten'}</span></div></div>
 <div class="macros">${[1,2,3].map(i=>`<div class="macro m${i}"><div class="row"><span><i></i>${keys[i]}</span><b>${grams(vals[i])}${g[i]?`<small> / ${g[i]}</small>`:''} g</b></div>${g[i]?`<div class="track"><div style="width:${Math.min(100,100*vals[i]/g[i])}%"></div></div>`:''}</div>`).join('')}</div></div>
 ${record().foods.some(e=>e.partial)?'<small>Macros include only the values you entered.</small>':''}<div class="mobileadd">${addBtn()}</div></section>`
}
function hero(){return featureCard(0)}
function mealList(full=false){
 return `<section class="card meals"><div class="row"><h2>Meals</h2>${full?`<button class="link" data-do="copy">${icon('copy',17)}Copy a meal</button>`:'<button class="link" data-do="meals">View food log</button>'}</div>
 <div class="mealrows">${meals.map((m,i)=>{
 let entries=record().foods.filter(e=>e.meal===i);
 return `<div class="mealgroup"><div class="mealrow"><button class="mealname" data-do="${entries.length?'detail':'add'}" data-i="${i}"><span class="foodimg f${i}"></span><span>${m}${!full&&entries.length?`<small>${entries.map(e=>esc(e.name)).join(', ')}</small>`:''}</span></button><span class="kcal">${num(totals(entries)[0])} kcal</span><button class="plusbtn" data-do="add" data-i="${i}" aria-label="Add to ${m}">${icon('plus',20)}</button></div>${full?entryList(i):''}</div>`
 }).join('')}</div>${full?`<div class="row total"><b>Daily total</b><b>${num(totals(record().foods)[0])} kcal</b></div><div class="mobileadd">${addBtn()}</div>`:''}</section>`
}
const entryList=i=>record().foods.map((e,j)=>e.meal!==i?'':`<button class="entry row" data-do="edit" data-i="${j}"><span>${esc(e.name)}<small>${esc(portion(e))}</small></span><span class="flex">${num(e.count*e.values[0])} kcal ${icon('edit',15)}</span></button>`).join('');
function water(){
 let n=record().water;
 return `<section class="card water"><div class="row"><h2>Water</h2><div class="flex"><button class="circle" data-do="drinkless" aria-label="Remove a glass" ${n?'':'disabled'}>${icon('minus',19)}</button><button class="circle" data-do="drink" aria-label="Add a glass">${icon('plus',19)}</button></div></div>
 <div class="glasses">${Array.from({length:8},(_,i)=>`<button data-do="glasses" data-i="${i+1}" aria-label="Set water to ${i+1} glasses"><svg viewBox="0 0 36 42" aria-hidden="true"><path fill="${i<n?'#74bafa':'#f3f8ff'}" stroke="${i<n?'#418edb':'#9bc6ea'}" stroke-width="2" d="M4 4Q3 2 6 2H30Q33 2 32 4L28 36Q28 39 25 39H11Q8 39 8 36Z"/><path d="M6 13q5-3 12 0t12 0" fill="none" stroke="${i<n?'#d0f1ff':'#bddbf8'}" stroke-width="2"/><path stroke="#fff" d="M10 17l1.6 12" stroke-width="2.2" stroke-linecap="round"/></svg></button>`).join('')}</div><p><strong>${n} ${n===1?'glass':'glasses'}</strong> <span>·</span> ${n*8} fl oz</p></section>`
}
function weekly(){
 return `<section class="card weekly"><div class="row"><h2>${week(day).includes(dateKey())?'This week':'Week of '+fmt(week(day)[0])}</h2><button class="link" data-do="progress">View progress</button></div>
 <div class="weekdays">${week(day).map(k=>{let r=record(k);return `<button data-do="pick" data-day="${k}" aria-label="${fmt(k)}" class="${k===day?'selected':''} ${r.logs.length||r.foods.length||r.water?'logged':''}" ${k>dateKey()?'disabled':''}><span>${fmt(k,{weekday:'short'})}</span><b>${asDate(k).getDate()}</b></button>`}).join('')}</div></section>`
}


function chooser(options,idx,id='meal'){
 return `<div class="select"><select id="${id}" aria-label="${id}">${options.map((m,i)=>`<option value="${i}" ${idx===i?'selected':''}>${esc(m)}</option>`).join('')}</select>${icon('down',17)}</div>`
}
function field(title,id,placeholder='',value='',type='text',attrs=''){
 return `<label>${esc(title)}<input id="${id}" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" ${attrs} ${type==='number'?'step="any" inputmode="decimal" min="0"':'maxlength="140"'}></label>`
}
const form=(html,label)=>`<form>${html}<button type="submit" class="primary full">${label}</button></form>`;
function onSubmit(fn){$('form',dialog).onsubmit=e=>{e.preventDefault();fn()}}
const val=id=>$('#'+id).value.trim(), selectNum=id=>Number(val(id));
function suggestedMeal(){const h=new Date().getHours();return h<11?0:h<15?1:h<17?3:h<21?2:3}
function portion(e){return `${e.count} × ${e.unit||'serving'}`}
function item(x){
 let units=[...x[5],['100 g',100],['g',1],['oz',28.349523125]];
 return {name:x[0],values:x.slice(1,5),units,unit:units[0][0],count:1,base:x.slice(1,5)}
}
function convert(e,idx){
 const [unit,g]=e.units[idx];
 e.unit=unit;e.unitIndex=idx;e.values=e.base.map(v=>v*g/100);
 return e
}
const clean=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g,' ').trim().replace(/\s+/g,' ');
const searchIndex=foods.map(f=>clean(f[0]));
function findFoods(q){
 const query=clean(q),words=query.split(' ').map(w=>w.length>3?w.replace(/ies$/,'i').replace(/s$/,''):w);
 if(!query)return foods.slice(0,17);
 const results=[];
 for(let i=0;i<foods.length;i++){
  const s=searchIndex[i];
  if(!words.every(w=>s.includes(w)))continue;
  const match=words.every(w=>s.startsWith(w)||s.includes(' '+w));
  results.push([i,(s===query?-500:0)+(match?-160:0)+(i<17?-100:0)+(s.startsWith(words[0])?-35:0)+(foods[i][5].length?-12:0)+s.length])
 }
 return results.sort((a,b)=>a[1]-b[1]).slice(0,60).map(([i])=>foods[i])
}
let mealChoice=0,foodTab=0,query='',results=[];
const favoriteKey=e=>JSON.stringify([e.name,e.unit,e.values]);
function recent(){
 let seen=new Set(),list=[];
 for(let d of Object.keys(db.days).sort().reverse()){
  for(let e of [...record(d).foods].reverse()){
   let k=favoriteKey(e);if(!seen.has(k)){seen.add(k);list.push(e)}
   if(list.length>=50)return list
  }
 }
 return list
}
function addFood(idx=suggestedMeal(),tab=0,q=''){
 mealChoice=idx;foodTab=tab;query=q;
 show('Add food',`<div class="row"><b>${fmt(day,{weekday:'short',month:'short',day:'numeric'})}</b>${chooser(meals,idx)}</div>
 <div class="searchbox">${icon('search')}<input id="query" type="search" placeholder="Search 9,000+ foods" aria-label="Search foods" value="${esc(q)}"></div>
 <div class="row"><div class="tabs">${['Foods','Recent','Saved'].map((s,i)=>`<button data-do="foodtab" data-i="${i}">${s}</button>`).join('')}</div><button class="link" data-do="manual">${icon('plus',17)}Quick add</button></div><div id="results"></div>`);
 $('#query').oninput=e=>{query=e.target.value;showResults()};
 $('#meal').onchange=e=>mealChoice=Number(e.target.value);showResults()
}
function showResults(){
 dialog.querySelectorAll('.tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',foodTab===i));
 results=foodTab===0?findFoods(query).map(f=>convert(item(f),0)):(foodTab===1?recent():db.saved).filter(e=>clean(e.name).includes(clean(query)));
 $('#results').innerHTML=(!foodTab?`<small class="hint">USDA estimates. Check labels for packaged foods.</small>`:'')+
 (results.length?results.map((e,i)=>`<button class="entry row" data-do="select" data-i="${i}"><span>${esc(e.name)}<small>${esc(portion(e))}</small></span><span>${num(e.values[0]*e.count)} kcal</span></button>`).join(''):
 `<div class="empty"><p>${query?'No matches here.':foodTab===1?'Your recently logged foods will appear here.':'Tap the heart on a food to save it here.'}</p><button class="link" data-do="manual">Enter a food manually</button></div>`)
}
function foodForm(data,index=-1){
 const edit=index>=0;
 let e=data?JSON.parse(JSON.stringify(data)):{name:query,unit:'',count:1,values:['','','','']};
 const idx=edit?e.meal:mealChoice;
 let saved=db.saved.some(f=>favoriteKey(e)===favoriteKey(f));
 const desc=e.units?`<h3>${esc(e.name)}</h3><div class="unitrow"><label>Quantity<input id="count" inputmode="decimal" type="number" min="0.001" step="any" max="50000" required value="${e.count}"></label><label>Portion${chooser(e.units.map(([u,g])=>u==='g'?'grams':u==='oz'?'ounces':u.endsWith(' g')?u:u+' ('+grams(g)+' g)'),e.unitIndex||0,'units')}</label></div>`:
 `${field('Food name','foodname','e.g. Homemade soup',e.name,'text','required pattern=".*\\S.*"')}<div class="pair">${field('Serving size','serving','e.g. 1 bowl',e.unit)}<label>Servings<input type="number" id="count" min="0.001" step="any" inputmode="decimal" max="50000" value="${e.count}" required></label></div>
 ${field('Calories per serving','v0','kcal',e.values[0],'number','required max="100000"')}
 <div class="triple">${keys.slice(1).map((n,j)=>field(n+' (g)','v'+(j+1),'Optional',e.missing?.[j]?'':e.values[j+1],'number','max="10000"')).join('')}</div>`;
 show(edit?'Edit food':e.units?'Log food':'Quick add',form(`<div class="row">${chooser(meals,idx)}<button type="button" class="link" id="favorite"></button></div>${desc}<div id="estimate"></div>`,edit?'Save changes':'Add to log')+`<button class="full ${edit?'delete':'link'}" data-do="${edit?'removefood':'backfood'}" data-i="${index}">${edit?'Delete entry':'Back to search'}</button>`);
 const fav=$('#favorite');
 function flag(){fav.innerHTML=icon('heart',20,saved)+(saved?'Saved':'Save food');fav.setAttribute('aria-pressed',saved)}
 flag();fav.onclick=()=>{saved=!saved;flag()};
 let original=favoriteKey(e);
 function update(){
  e.count=selectNum('count');e.meal=selectNum('meal');
  if(e.units){convert(e,selectNum('units'))}
  else{e.name=val('foodname');e.unit=val('serving')||'serving';e.values=keys.map((_,i)=>selectNum('v'+i));e.missing=[1,2,3].map(i=>!val('v'+i));e.partial=e.missing.some(Boolean)}
  $('#estimate').innerHTML=`<b>${num(e.values[0]*e.count)} kcal</b><small>${keys.slice(1).map((n,j)=>`${n} ${e.missing?.[j]?'–':grams(e.values[j+1]*e.count)+' g'}`).join(' · ')}</small>`;
 }
 update();$('form',dialog).oninput=update;
 if(e.units)$('#units').onchange=update;
 onSubmit(()=>{
  update();let d=editDay();
  if(edit)d.foods[index]=e;else d.foods.push(e);
  db.saved=db.saved.filter(f=>favoriteKey(f)!==original&&(!saved||favoriteKey(f)!==favoriteKey(e)));
  if(saved)db.saved.unshift(e);
  closeDialog();save(edit?'Food updated':`Added to ${meals[e.meal].toLowerCase()}`)
 })
}
function copyMeal(){
 const choices=Object.keys(db.days).sort().reverse().flatMap(k=>meals.map((m,i)=>({k,i,items:record(k).foods.filter(e=>e.meal===i)})).filter(x=>x.items.length));
 if(!choices.length)return show('Copy a meal','<p>Log a food first. You can then copy a meal to another date.</p>');
 show('Copy a meal',form(`<label>Meal to copy${chooser(choices.map(x=>fmt(x.k,{day:'numeric',month:'short',year:'numeric'})+' · '+meals[x.i]+' · '+num(totals(x.items)[0])+' kcal'),0,'from')}</label><div id="contents"></div><label>Copy to ${fmt(day)}${chooser(meals,choices[0].i)}</label>`,'Add copy'));
 function update(){const x=choices[selectNum('from')];$('#contents').textContent=x.items.map(e=>e.name).join(', ');$('#meal').value=x.i}update();$('#from').onchange=update;
 onSubmit(()=>{const x=choices[selectNum('from')];editDay().foods.push(...x.items.map(e=>({...e,meal:selectNum('meal')})));closeDialog();save('Meal copied')})
}
function datePick(){
 show('Choose a date',form(field('Date','date','',day,'date',`max="${dateKey()}" min="1900-01-01" required`),'View day')+'<button class="full link" data-do="gotoday">Go to today</button>');
 onSubmit(()=>{day=val('date');closeDialog();render()})
}
function goals(){
 show('Daily goals',form(`<p>Set only the goals you want to track. Leave any field blank to see totals without a target.</p>${keys.map((s,i)=>field(s+(i?' (g)':' (kcal)'),'g'+i,'Optional',db.goals[i]||'','number',i?'max="9999"':'max="99999"')).join('')}<small>Needs vary. If you’re unsure what fits you, ask a registered dietitian.</small>`,'Save goals'));
 onSubmit(()=>{db.goals=keys.map((_,i)=>selectNum('g'+i));closeDialog();save('Goals updated')})
}
function settings(){
 show('Settings',`<button class="entry row" data-do="goals">Daily goals ${icon('target')}</button>
 <label class="entry row">Workout chimes<input type="checkbox" id="sound" ${db.sound?'checked':''}></label>
 <h3>Your data</h3><p>Entries stay in this browser or Home Screen app on this device. There’s no account or automatic sync. Clearing site data or removing the app can erase them.</p>
 <button class="secondary full" data-do="export">Save a backup</button><button class="link full" data-do="import">Restore a backup</button>
 <input type="file" id="file" accept=".json,application/json" hidden>
 <small>Backups include all your entries and are unencrypted. Keep them somewhere private.</small>
 <details><summary>Install on iPhone</summary><p>Open Daybloom in Safari. Tap Share, then Add to Home Screen. Turn on Open as Web App if shown and tap Add. Start logging from that icon. If you already logged in Safari, save a backup there and restore it in the installed app.</p></details>
 <details><summary>Food and exercise sources</summary><p>Nutrition estimates use <a href="https://fdc.nal.usda.gov/download-datasets/" target="_blank" rel="noopener noreferrer">USDA FoodData Central</a> records. Portion sizes are approximate. Recipes and products vary. Use Quick add to enter a label.</p>
 <p>Food nutrition data from <a href="https://tempolife.app" target="_blank" rel="noopener noreferrer">TempoLife (tempolife.app)</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC-BY-4.0</a>. We selected SR Legacy records, simplified names and added serving weights from <a href="https://github.com/maxsu/USDA-SR28" target="_blank" rel="noopener noreferrer">USDA SR28</a>. FNDDS 2021–2023 data via <a href="https://github.com/taugr/scranbook/blob/main/docs/nutrition-data.md" target="_blank" rel="noopener noreferrer">Scranbook</a>.</p>
 <p>Movement references from the NHS include <a href="https://www.nhs.uk/live-well/exercise/strength-exercises/" target="_blank" rel="noopener noreferrer">strength</a>, <a href="https://www.nhs.uk/live-well/exercise/sitting-exercises/" target="_blank" rel="noopener noreferrer">seated exercises</a> and <a href="https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/" target="_blank" rel="noopener noreferrer">warm-ups</a>. See also the <a href="https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/warm-up-cool-down" target="_blank" rel="noopener noreferrer">American Heart Association</a> on warm-ups and cool-downs, <a href="https://health.clevelandclinic.org/benefits-of-boxing" target="_blank" rel="noopener noreferrer">Cleveland Clinic</a> on boxing workouts and <a href="https://www.acefitness.org/about-ace/press-room/press-releases/284/ace-helps-exercisers-kick-their-way-to-fitness-with-cardio-kickboxing/" target="_blank" rel="noopener noreferrer">ACE</a> on cardio kickboxing.</p></details>`);
 $('#sound').onchange=e=>{db.sound=e.target.checked;save()};
 $('#file').onchange=restore
}
function backup(){
 let url=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='Daybloom-'+dateKey()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
const validDate=k=>/^\d{4}-\d\d-\d\d$/.test(k)&&dateKey(asDate(k))===k;
function validate(data){
 const ok=x=>Number.isFinite(x)&&x>=0&&x<1e10,range=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
 const list=a=>Array.isArray(a)&&a.length===4&&a.every(ok);
 const str=s=>typeof s==='string'&&s.length<501;
 const food=e=>str(e.name)&&str(e.unit)&&ok(e.count)&&list(e.values)&&range(e.meal,4)&&(!e.units||(Array.isArray(e.units)&&list(e.base)&&range(e.unitIndex,e.units.length)&&e.units.every(([n,g])=>str(n)&&ok(g))));
 return data.version===1&&list(data.goals)&&Array.isArray(data.saved)&&data.saved.every(food)&&data.days&&typeof data.days==='object'&&!Array.isArray(data.days)&&Object.entries(data.days).every(([k,d])=>validDate(k)&&ok(d.water)&&Array.isArray(d.foods)&&d.foods.every(food)&&Array.isArray(d.logs)&&d.logs.every(l=>str(l.name)&&ok(l.seconds)))
}
async function restore(ev){
 const file=ev.target.files[0];if(!file)return;
 try{
  if(file.size>10000000)throw Error();
  let data=JSON.parse(await file.text());if(!validate(data))throw Error();
  show('Restore this backup?',form(`<p>This backup contains ${Object.keys(data.days).length} days. It will replace all current entries, favorites and settings on this device.</p>`,'Replace current log')+'<button class="full link" data-do="settings">Cancel</button>');
  onSubmit(()=>{try{localStorage.setItem(key,JSON.stringify(data))}catch{return show('Restore failed','Your current log was kept. Check available storage and try again.')}db=data;closeDialog();save('Backup restored')})
 }catch{show('Cannot read backup','Choose a valid Daybloom JSON file under 10 MB. Your log is unchanged.')}
}



const prettyTime=steps=>duration(totalSeconds(steps)).trim();
let filter=0,selectedWorkout=null;
function featureCard(i=0){
 const w=routines[i],boxingCard=i===1;
 return `<section class="hero ${boxingCard?'boxing':''}"><div class="feature">
 <div class="label">${icon(boxingCard?'clock':'workouts',19)} ${w.group}</div>
 <h2>${boxingCard?'Shadow<br>flow':'First<br>steps'}</h2>
 <span class="meta">${icon('clock',17)}${prettyTime(plan(w))} <i>·</i> ${boxingCard?'No bag':'Beginner'}</span>
 <button class="start" data-do="routine" data-i="${i}">${icon('play',15,true)} Start workout</button>
 </div></section>`
}
function routineRow(w,i){
 const isBox=!!w.combos;
 let poseTime=({double:.12,oneTwo:.16,twoKick:.315,twoKnee:.315,four:.1,kick:.25})[w.art]??.38;
 return `<button class="entry row routine ${isBox?'boxing':''}" data-do="routine" data-i="${i}">
 <div class="mini">${demo(w.art,poseTime,w.bag&&punchMoves.includes(w.art))}</div>
 <span>${w.name}<small>${prettyTime(plan(w))} · ${w.level}</small><small>${w.equipment}</small></span>${icon('play',17,true)}</button>`
}
function workouts(){
 const matches=w=>filter===0||w.group===groupNames[filter];
 const list=(short)=>routines.map((w,i)=>matches(w)&&!!w.quick===short&&(filter||i>1)?routineRow(w,i):'').join('');
 const quickList=list(true);
 return `<div class="workfilters" role="group" aria-label="Workout type">${groupNames.map((n,i)=>`<button data-do="group" data-i="${i}" aria-pressed="${filter===i}">${n}</button>`).join('')}</div>
 ${filter?'':`<div class="grid pairfeatures">${featureCard(0)}${featureCard(1)}</div>`}
 <div class="grid library"><section class="card">
 <h2>${['More workouts','Calisthenics','Kickboxing','Strength & kickboxing'][filter]}</h2>
 <p class="intro">${['Jump-free sessions with a five-minute warm-up and cool-down.','Start with First steps. Rest between moves, then repeat a set when you feel ready.','Use open space for kicks. Choose shadowboxing to practice without a bag.','Build up with shorter workouts first. Each session includes time to switch to gloves.'][filter]}</p>${list(false)}</section>
 <div class="stack">${quickList?`<section class="card"><h2>Quick routines</h2>${quickList}</section>`:''}<section class="card"><h2>Workout history</h2>${historyRows()}</section></div></div>`
}
function control(id,label,values,chosen,format=x=>x){
 return `<label>${label}<div class="select"><select id="${id}">${values.map(v=>`<option value="${v}" ${v===chosen?'selected':''}>${format(v)}</option>`).join('')}</select>${icon('down',17)}</div></label>`
}
const toggle=(id,label,on)=>`<label class="entry row">${label}<input type="checkbox" id="${id}" ${on?'checked':''}></label>`;
const canSpeak=()=>!!window.speechSynthesis&&!!window.SpeechSynthesisUtterance;
function preview(i){
 const w=routines[i],opt={voice:canSpeak()&&!!db.voice};
 selectedWorkout={i,opt};
 show(w.name,`<div class="session">
 <div class="row"><strong class="category">${w.group}</strong><b id="length"></b></div>
 <p>${w.focus}</p>
 <div id="breakdown"></div>
 <button class="primary full" data-do="begin" data-i="${i}">${icon('play',16,true)} Start timer</button>
 <div class="preferences">
 ${w.bag?toggle('air','Shadowbox without a bag',false):''}
 ${w.combos?toggle('knees','Replace kicks with knee lifts',false):''}
 ${canSpeak()?toggle('voice','Speak each move',opt.voice):''}
 </div>
 <details class="adjust"><summary>Adjust timing</summary>
 ${w.seq?`<div class="pair">${control('sets','Strength sets',[1,2,3],w.sets)}${control('work','Move / rest',[20,25,30,35,40],w.work,x=>x+'s / '+(60-x)+'s')}</div>`:''}
 ${w.combos?`<div class="triple">${control('rounds','Rounds',[1,2,3,4,5,6,7,8],w.rounds)}${control('round','Round',[60,90,120],w.round,seconds)}${control('rest','Rest',[30,45,60,90],w.rest,seconds)}</div>`:''}
 </details>
 <p class="caution" id="equipment"></p>
 <h3>Movement guide</h3><div id="guide"></div>
 </div>`);
 function refresh(){
  const steps=plan(w,opt),bag=steps.some(s=>s.bag);
  $('#length').textContent=prettyTime(steps);
  const line=(name,desc)=>`<div class="row"><span>${name}</span><strong>${desc}</strong></div>`;
  const rounds=opt.rounds||w.rounds;
  $('#breakdown').innerHTML=
    (w.quick?'':line('Warm-up','5 min'))+
    (w.seq?line('Strength',`${opt.sets||w.sets} × ${w.seq.length} moves`)+line('Move / rest',`${opt.work||w.work}s / ${60-(opt.work||w.work)}s`):'')+
    (w.setup?line(bag?'Gear break':'Easy walk',duration(w.setup)):'')+
    (w.combos?line(bag?'Bag & shadow':'Shadowboxing',`${rounds} × ${seconds(opt.round||w.round)}`)+line('Rest per round',seconds(opt.rest||w.rest)):'')+
    (w.quick?'':line('Cool-down','5 min'));
  const chair=w.equipment.includes('Chair');
  $('#equipment').textContent=(chair?'Use a sturdy chair without wheels. ':'')+(w.equipment.includes('wall')||w.equipment==='Wall'?'Use a clear wall. ':'')+
    (bag?'Put on boxing gloves for bag rounds. Use light contact only. Step well away from the bag for kicks, even with shin pads. ':'')+
    (w.combos?'Work at a comfortable pace. Keep kicks low and joints soft. ':'')+
    'Stop if you feel pain, dizziness or discomfort. If unsure, ask a health professional before starting.';
  $('#guide').innerHTML=Array.from(new Set(steps.map(s=>s.move))).filter(id=>!['rest','setup'].includes(id)).map(id=>{
   const time=({double:.12,oneTwo:.16,twoKick:.315,twoKnee:.315,four:.1,kick:.25,knee:.25,jab:.25})[id]??.33;
   return `<details class="move"><summary>${moves[id][0]}</summary><div class="guide">${demo(id,time,bag&&punchMoves.includes(id))}</div><p>${moves[id][1]}</p></details>`
  }).join('')
 }
 $('.session').onchange=e=>{
  const field=e.target;
  if(field.type==='checkbox')opt[field.id]=field.checked;
  else opt[field.id]=Number(field.value);
  if(field.id==='voice'&&field.checked)speak('Voice cues on');
  refresh()
 };refresh()
}

function historyRows(ks=Object.keys(db.days).sort().reverse()){
 const list=ks.flatMap(k=>record(k).logs.map((l,i)=>`<button class="entry row" data-do="logdetail" data-day="${k}" data-i="${i}"><span>${esc(l.name)}<small>${fmt(k,{day:'numeric',month:'short',year:'numeric'})}</small></span><span>${duration(l.seconds)}</span></button>`));
 return list.join('')||'<p class="empty">Your logged workouts will appear here.</p>'
}
function duration(sec){return sec?((sec>=60?Math.floor(sec/60)+' min ':'')+(sec%60?Math.round(sec%60)+' sec':'')):'0 min'}
function logWorkout(){
 show('Log workout',form(field('Workout','workname','e.g. Morning walk','','text','required pattern=".*\\S.*"')+field('Duration in minutes','minutes','Minutes','','number','required max="1440"')+field('Date','date','',dateKey(),'date',`max="${dateKey()}" min="1900-01-01" required`),'Save workout'));
 $('#minutes').min='0.1';
 onSubmit(()=>{editDay(val('date')).logs.unshift({name:val('workname'),seconds:Math.round(selectNum('minutes')*60)});closeDialog();save('Workout logged')})
}
let audioContext,wake;
async function keepAwake(){
 if(!navigator.wakeLock||wake&&!wake.released||!timer||timer.paused)return;
 try{wake=await navigator.wakeLock.request('screen');if(!timer||timer.paused)release()}catch{}
}
function release(){if(wake)wake.release().catch(()=>{});wake=null}
function soundSetup(){
 if(!db.sound)return;
 try{audioContext??=new (window.AudioContext||window.webkitAudioContext)();audioContext.resume().catch(()=>{})}catch{}
}
function chime(hz=640){
 if(!db.sound||!audioContext)return;
 const ctx=audioContext,gain=ctx.createGain(),osc=ctx.createOscillator();osc.frequency.value=hz;osc.connect(gain);gain.connect(ctx.destination);gain.gain.value=.11;gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.55);osc.start();osc.stop(ctx.currentTime+.6)
}
const seconds=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+pad(s%60);

function speak(txt){
 if(!canSpeak())return;
 try{
  window.speechSynthesis.cancel();
  const utterance=new window.SpeechSynthesisUtterance(txt);
  utterance.lang='en-US';utterance.rate=.98;
  window.speechSynthesis.speak(utterance)
 }catch{}
}
function silence(){if(canSpeak())window.speechSynthesis.cancel()}
function launchCue(t){
 if(!t.voice||t.paused)return;
 const s=t.seq[t.step],next=t.seq[t.step+1];
 const mode=s.bag?'On the bag. ':s.phase==='Shadow'?'In open space. ':s.phase==='Cool-down'?'Cool down. ':'';
 speak(mode+moves[s.move][0]+(s.move==='rest'&&next?'. Next, '+(next.bag?'on the bag, ':next.phase==='Shadow'?'away from the bag, ':'')+moves[next.move][0]:''));
}
function begin(i){
 const w=routines[i],o=selectedWorkout?.i===i?selectedWorkout.opt:{},seq=plan(w,o);
 if(canSpeak()&&Boolean(db.voice)!==Boolean(o.voice)){db.voice=!!o.voice;save()}
 timer={w,seq,step:0,elapsed:0,spent:0,last:performance.now(),paused:false,day:dateKey(),voice:!!o.voice,original:null};
 soundSetup();chime();keepAwake();drawPlayer();launchCue(timer);timer.id=setInterval(tick,100)
}
function drawPlayer(){
 const t=timer,s=t.seq[t.step],move=s.move,rest=move==='rest',next=t.seq[t.step+1];
 const lighter=t.original||easyMoves[move],hasCool=t.seq.some((v,j)=>j>t.step&&v.phase==='Cool-down')&&s.phase!=='Cool-down';
 let description=moves[move][1];
 if(s.bag)description='Light bag contact. '+description;
 if(rest&&next&&(next.bag||next.phase==='Shadow'))description=next.bag?'Get ready for light bag work with gloves.':next.phase==='Shadow'?'Take a breath and check you have clear space.':description;
 if(rest&&!next)description='Last rest. Take a breath and let your shoulders relax.';
 if(s.phase==='Cool-down'&&move==='walk')description='Start to slow down. Walk comfortably, taking gradually smaller steps as you recover.';
 const up=next?(next.phase==='Recovery'?'Rest':(next.bag?'Bag · ':next.phase==='Shadow'?'Shadow · ':'')+moves[next.move][0]):'Finish';
 t.lastDisplay=null;show(t.w.name,`<div class="player">
 <div class="row"><strong>${s.phase} · ${s.label}</strong><button class="circle" data-do="sound" aria-label="Toggle chimes">${icon(db.sound?'sound':'mute')}</button></div>
 <div class="track"><div id="bar"></div></div>
 <div id="pose" class="${s.bag||s.phase==='Shadow'?'boxing':''}">${rest||move==='setup'?`<img src="./logo.svg" width="75" alt="">`:demo(move,.31,s.bag)}</div>
 <h2 aria-live="polite">${moves[move][0]}</h2>
 <div id="clock"></div><small id="remaining"></small>
 <p>${description}</p><div class="upnext">Next · ${up}</div>
 <div class="pair"><button class="primary" data-do="pause" id="pause"></button><button class="secondary" data-do="skip">${next?(rest?'Next move':'Skip'):'Finish'}</button></div>
 <div class="extra">
 ${lighter?`<button class="link" data-do="swap">${t.original?'Original move':'Easier move'}</button>`:''}
 ${rest||move==='setup'?'<button data-do="extend" class="link">Add 30 sec</button>':''}
 ${hasCool?'<button class="link" data-do="cool">Cool down</button>':''}
 <button class="link" data-do="close">End workout</button></div></div>`);updatePlayer()
}
function updatePlayer(){
 const t=timer;if(!t||!$('#clock'))return;
 const s=t.seq[t.step],remaining=Math.ceil(s.length-t.elapsed);
 if(t.lastDisplay!==remaining||!$('#clock').textContent){
  t.lastDisplay=remaining;
  const left=totalSeconds(t.seq.slice(t.step+1))+remaining;
  $('#clock').textContent=seconds(remaining);
  $('#remaining').textContent=seconds(left)+' left in session';
  $('#bar').style.width=100*(1-left/totalSeconds(t.seq))+'%';
 }
 if(!['rest','setup'].includes(s.move)&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#pose').innerHTML=demo(s.move,t.elapsed/(demoSpeed[s.move]||4),s.bag);
 let pause=$('#pause');
 if(pause.dataset.paused!==String(t.paused)){
  pause.dataset.paused=t.paused;pause.innerHTML=t.paused?icon('play',15,true)+'Resume':icon('pause',15,true)+'Pause'
 }
}
function tick(){
 const t=timer;if(!t||t.paused)return;
 const now=performance.now(),delta=Math.max(0,(now-t.last)/1000);t.last=now;
 if(delta>4){pauseWorkout();return}
 const length=t.seq[t.step].length;
 t.elapsed+=delta;t.spent+=delta;
 if(t.elapsed>=length)nextStep(t.elapsed-length);else updatePlayer()
}
function nextStep(extra=0){
 const t=timer;
 t.step++;t.original=null;t.lastDisplay=null;t.elapsed=extra;t.last=performance.now();
 if(t.step>=t.seq.length){t.spent-=extra;chime(880);return finish()}
 if(!t.paused)chime(t.seq[t.step].move==='rest'?480:720);
 drawPlayer();launchCue(t)
}
function swapMove(){
 const t=timer,s=t.seq[t.step];
 if(t.original){s.move=t.original;t.original=null}
 else if(easyMoves[s.move]){t.original=s.move;s.move=easyMoves[s.move]}
 t.lastDisplay=null;drawPlayer();launchCue(t)
}
function coolDown(){
 const index=timer.seq.findIndex((s,i)=>i>timer.step&&s.phase==='Cool-down');
 if(index!==-1){timer.step=index-1;nextStep()}
}
function extendBreak(){
 const t=timer,s=t.seq[t.step];
 if(['rest','setup'].includes(s.move)&&totalSeconds(t.seq)<=5370){s.length+=30;updatePlayer()}
 if(totalSeconds(t.seq)>5370){const el=$('[data-do=extend]');if(el){el.textContent='90 min limit';el.disabled=true}}
}
function pauseWorkout(){timer.paused=true;silence();release();updatePlayer()}
function resume(){timer.paused=false;timer.last=performance.now();soundSetup();keepAwake();updatePlayer();launchCue(timer)}

function askEnd(){
 if(!timer)return closeDialog();
 let wasPaused=timer.paused;pauseWorkout();
 show('End workout?',`<p>${duration(Math.floor(timer.spent))} of ${timer.w.name}, including rests.</p><button class="primary full" data-do="finish" ${timer.spent<1?'disabled':''}>Save time & end</button><button class="secondary full" data-do="continue">Back to workout</button><button class="delete full" data-do="discard">Discard workout</button>`);
 timer.wasPaused=wasPaused;timer.ending=true;
 dialog.oncancel=e=>{e.preventDefault();backToTimer()};
 $('.modalhead button',dialog).dataset.do='continue'
}
function backToTimer(){timer.ending=false;dialog.oncancel=e=>{e.preventDefault();dismiss()};drawPlayer();if(!timer.wasPaused)resume()}
function finish(discard=false){
 const t=timer;silence();clearInterval(t.id);timer=null;release();dialog.oncancel=e=>{e.preventDefault();dismiss()};
 const spent=Math.round(t.spent);
 if(discard||!spent){closeDialog();message('Workout not saved');return}
 editDay(t.day).logs.unshift({name:t.w.name,seconds:spent});save();
 show(noSave?'Workout recorded for this session':'Workout saved',`<div class="finished"><img src="./logo.svg" width="76" alt=""><h2>${t.w.name}</h2><p>${duration(spent)} · ${fmt(t.day)}</p><p>Take a moment to recover at your own pace.</p><button class="primary full" data-do="close">Done</button></div>`)
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(timer&&!timer.paused)pauseWorkout();return}
 if(!dialog.open){if(!noSave)read();if(day===lastDay)day=dateKey();lastDay=dateKey();render()}
});
function progress(){
 const ks=week(day),ds=ks.map(k=>record(k)),logged=ds.filter(d=>d.foods.length),logs=ds.flatMap(d=>d.logs),sums=ds.map(d=>totals(d.foods)[0]),max=Math.max(...sums,db.goals[0],1);
 const average=logged.length?num(sums.reduce((a,b)=>a+b,0)/logged.length):'–';
 return `<div class="grid"><div class="stack"><section class="card"><div class="row"><h2>${fmt(ks[0])} – ${fmt(ks[6])}</h2><div class="flex"><button class="circle" data-do="priorweek" aria-label="Previous week">${icon('left')}</button><button class="circle" data-do="nextweek" aria-label="Next week" ${ks.includes(dateKey())?'disabled':''}>${icon('right')}</button></div></div>
 <div class="stats"><div><b>${average}</b><small>Avg kcal per logged day</small></div><div><b>${logged.length}</b><small>Days with food</small></div></div>
 <div class="chart">${ks.map((k,i)=>`<button data-do="pick" data-day="${k}" aria-label="${fmt(k)} · ${num(sums[i])} kcal" ${k>dateKey()?'disabled':''}><small>${ds[i].foods.length?num(sums[i]):'–'}</small><div><i style="height:${100*sums[i]/max}%"></i></div><span>${fmt(k,{weekday:'short'})}</span></button>`).join('')}</div><small>Select a day to see its log.</small></section>
 <section class="card"><h2>Water this week</h2><div class="stats"><div><b>${ds.reduce((a,d)=>a+d.water,0)}</b><small>Glasses</small></div><div><b>${ds.filter(d=>d.water).length}</b><small>Days with water</small></div></div></section></div>
 <section class="card"><h2>Workouts this week</h2><div class="stats"><div><b>${logs.length}</b><small>Sessions</small></div><div><b>${Math.round(logs.reduce((a,l)=>a+l.seconds,0)/6)/10}</b><small>Minutes</small></div></div>${historyRows(ks.reverse())}</section></div>`
}
function confirmDelete(text,fn){show('Delete entry?',`<p>${esc(text)} will be removed from your log.</p><button class="danger full" id="confirm">Delete</button><button class="link full" data-do="close">Cancel</button>`);$('#confirm').onclick=()=>{fn();closeDialog();save('Entry deleted')}}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('[data-do]');if(!el||el.disabled)return;
 const action=el.dataset.do,i=Number(el.dataset.i),k=el.dataset.day;
 if(Object.hasOwn(tabs,action))return changePage(action);
 switch(action){
 case 'date':datePick();break;
 case 'gotoday':day=dateKey();closeDialog();render();break;
 case 'prev':day=shift(day,-1);render();break;
 case 'next':day=shift(day,1);render();break;
 case 'priorweek':day=shift(day,-7);render();break;
 case 'nextweek':day=[shift(day,7),dateKey()].sort()[0];render();break;
 case 'pick':changePage('today',k);break;
 case 'close':dismiss();break;
 case 'settings':settings();break;
 case 'goals':goals();break;
 case 'import':$('#file').click();break;
 case 'export':backup();break;
 case 'drink':editDay().water++;save();break;
 case 'drinkless':editDay().water=Math.max(0,record().water-1);save();break;
 case 'glasses':editDay().water=i;save();break;
 case 'detail':show(meals[i],entryList(i)+`<button data-do="add" data-i="${i}" class="primary full">Add food</button>`);break;
 case 'add':addFood(Number.isNaN(i)?undefined:i);break;
 case 'foodtab':foodTab=i;showResults();break;
 case 'select':foodForm(results[i]);break;
 case 'manual':foodForm();break;
 case 'backfood':addFood(selectNum('meal'),foodTab,query);break;
 case 'edit':foodForm(record().foods[i],i);break;
 case 'removefood':confirmDelete(record().foods[i].name,()=>editDay().foods.splice(i,1));break;
 case 'copy':copyMeal();break;
 case 'routine':preview(i);break;
 case 'group':filter=i;render();break;
 case 'swap':swapMove();break;
 case 'extend':extendBreak();break;
 case 'cool':coolDown();break;
 case 'logwork':logWorkout();break;
 case 'logdetail':{
  const l=record(k).logs[i];show(l.name,`<p>${fmt(k)} · ${duration(l.seconds)}</p><button class="delete full" data-do="deletelog" data-i="${i}" data-day="${k}">Delete workout</button>`);break}
 case 'deletelog':confirmDelete(record(k).logs[i].name,()=>editDay(k).logs.splice(i,1));break;
 case 'begin':begin(i);break;
 case 'sound':db.sound=!db.sound;soundSetup();chime();el.innerHTML=icon(db.sound?'sound':'mute');save();break;
 case 'pause':timer.paused?resume():pauseWorkout();break;
 case 'continue':backToTimer();break;
 case 'skip':nextStep();break;
 case 'finish':finish();break;
 case 'discard':finish(true);break;
 }
});
render();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});

