// Static storefront enhancements. The release links also work without scripting.
(() => {
if(!window.BerryScene || !window.HTMLDialogElement)return;
const shots = {
  "pc": [
    [
      "assets/berryclean-home-dark-1200.webp",
      1200,
      768
    ],
    [
      "assets/berryclean-home-light-1200.webp",
      1200,
      768
    ]
  ],
  "clean": [
    [
      "assets/bc.4cadcaa7baedb7d38b.webp",
      1220,
      800
    ],
    [
      "assets/bc.4ee416cbd92bb29581.webp",
      1220,
      800
    ]
  ],
  "apps": [
    [
      "assets/bc.3eff41d7a588d8ba72.webp",
      1220,
      800
    ],
    [
      "assets/bc.3d6d800a1d50283bf8.webp",
      1220,
      800
    ]
  ],
  "startup": [
    [
      "assets/bc.8e84661bb63bc4b6b6.webp",
      1220,
      800
    ],
    [
      "assets/bc.cf4a6938deb8b8652c.webp",
      1220,
      800
    ]
  ],
  "tweak": [
    [
      "assets/bc.a459dfa1a89afb22fb.webp",
      1220,
      800
    ],
    [
      "assets/bc.4c759c5e1437ea6705.webp",
      1220,
      800
    ]
  ],
  "privacy": [
    [
      "assets/bc.b0bda862ea622b25ab.webp",
      1220,
      800
    ],
    [
      "assets/bc.6d6f211140aeb7685c.webp",
      1220,
      800
    ]
  ],
  "game": [
    [
      "assets/bc.2e4a7afa577766f028.webp",
      1220,
      800
    ],
    [
      "assets/bc.d442a9fb4d72a72199.webp",
      1220,
      800
    ]
  ],
  "services": [
    [
      "assets/berryclean-toolbox-dark.webp",
      2400,
      1572
    ],
    [
      "assets/berryclean-toolbox-light.webp",
      2400,
      1572
    ]
  ]
};
  function lightPlan(entries, share, spared=new Set()) {
    if (![80,90,95,100].includes(share)) throw Error('Choose a review target.');
    const seen=new Set(), available=[], totals=new Map();
    let total=0, remaining=0;
    for (const file of entries) {
      const {id,bytes,owner}=file;
      if (!Number.isSafeInteger(id) || id<=0 || seen.has(id) || !Number.isSafeInteger(bytes) ||
          bytes<=0 || typeof owner!=='string' || !owner.trim() || !Number.isSafeInteger(total+bytes)) {
        throw Error('Cannot verify this list. Scan again.');
      }
      seen.add(id);
      total+=bytes;
      totals.set(owner,(totals.get(owner)||0)+bytes);
      if (!spared.has(owner)) { available.push(file); remaining+=bytes; }
    }
    const goal=Number((BigInt(total)*BigInt(share)+99n)/100n);
    const locations=[...totals].sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0]));
    const base={total,goal,locations,short:Math.max(0,goal-remaining)};
    if (!goal || base.short) return base;
    available.sort((a,b)=>b.bytes-a.bytes || a.id-b.id);
    function take(allowed) {
      const ids=[], counts=new Map();
      let bytes=0;
      for (const file of available) {
        if (allowed && !allowed.has(file.owner)) continue;
        ids.push(file.id);
        counts.set(file.owner,(counts.get(file.owner)||0)+1);
        bytes+=file.bytes;
        if (bytes>=goal) break;
      }
      return {ids,counts,bytes};
    }
    const files=take(), enough=new Set();
    let sum=0;
    for (const [label,size] of locations) {
      if (spared.has(label)) continue;
      enough.add(label);
      sum+=size;
      if (sum>=goal) break;
    }
    const groups=files.counts.size===enough.size ? files : take(enough);
    return {...base,files,groups};
  }

const root=document.documentElement, $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const preview=$('.edition strong').textContent;
const photo=$('.photo'), enlarged=$('#zoom'),mode=$('#modeBtn');

const stories={
 pc:['How much space do you need?', 'Set a free-space goal in Space planner. It counts what’s already free, then suggests files to cover the gap.', ['Clean less','Compare two ways to reach your goal. You might be able to keep the whole browser cache.'],['Cache Replay','Spot files that came back after cleanup, even if the total stayed the same.']],
 clean:['What can you leave alone?', 'Pick a few groups below, then compare clearing fewer files with clearing fewer cache groups.',null,null],
 apps:['What did that app leave behind?', 'After an uninstall, review leftover folders, shortcuts, registry entries & scheduled tasks.', ['Shared files','Shared installations get extra protection.'],['Before you confirm','Check every selected app, even those hidden by a filter.']],
 startup:['A quieter sign-in.', 'Keep an app installed without opening it every time you start Windows.', ['Impact','Low, medium & high are estimates, not measured boot times.'],['Drift check','See if a startup choice changed back.']],
 tweak:['Set up Windows your way.', 'Choose how windows snap or show full folder paths in File Explorer.', ['Services','Review the startup mode before you change it.'],['After a change','See which changes Windows confirmed, even if a later step failed.']],
 privacy:['See what Windows allows.', 'Review a permission or check an earlier backup before you change it.', ['Managed settings','Some permissions are set by a policy.'],['Restore original','Bring back the saved value when a backup is available.']],
 game:['Set a plan for each game.', 'Choose CPU cores for a game or lower the priority of background apps while you play.', ['Core Map','Pick the cores you want to use for each game.'],['Live Boost','If a paused service fails to restart, its recovery record stays available.']],
 services:['Work on your files offline.', 'Merge PDFs, tidy a CSV or trim audio without uploading your files.', ['Find a tool','Press Ctrl+K to search by task or file type. Star a tool to pin it.'],['Save a copy','Keep a result before leaving the editor. Toolbox remembers your pins, not your file contents.']]
};
let chosen=$('[data-tool][aria-pressed=true]');
function describeTool(){
 const key=chosen.dataset.tool, info=stories[key], name=chosen.querySelector('span').textContent;
 $('#tour-title').textContent=info[0];$('#tour-text').textContent=info[1];
 $('.ticket-count').textContent = `${pagesList.indexOf(chosen)+1} / ${pagesList.length}`;
  const demo=key==='clean';$('#guide').hidden=demo;$('#picks').parentElement.hidden=!demo;
 if(!demo){
   $('.next-tool').textContent=key==='pc'?'Try Clean less →':'Next: '+pagesList[(pagesList.indexOf(chosen)+1)%pagesList.length].querySelector('span').textContent+' →';
   $('#guide-icon').src=chosen.querySelector('img').src;$('#guide-name').textContent=name;
   const list=$('#guide-lines');list.replaceChildren();
   for(const [term,explanation] of info.slice(2)){list.append(node('dt',term),node('dd',explanation))}
   $('.browse-tour').hidden=key!=='services';$('.next-tool').hidden=key==='services';
 }
}
function loadDayArt(layer){
  if(root.dataset.mode!=='light')return;
  for(const image of layer.querySelectorAll('[data-day-src]')){
    const attr=image.localName==='img'?'src':'href';
    if(image.hasAttribute(attr))continue;
    image.onload=()=>{image.classList.add('bc-ready');image.removeAttribute('data-day-src')};
    image.onerror=()=>image.removeAttribute(attr);
    image.setAttribute(attr,image.dataset.daySrc);
  }
}
function render(){
  const label=chosen.querySelector('span').textContent, light=root.dataset.mode==='light';
  const img=photo.querySelector('img');
  const [src,w,h]=shots[chosen.dataset.tool][light?1:0];img.width=w;img.height=h;if(img.getAttribute('src')!==src||img.complete&&!img.naturalWidth)img.src=src;
  const nativeShot=['pc','services'].includes(chosen.dataset.tool);
  const theme = light ? 'Milk Tea' : 'Brown Sugar';
  const detail = {pc:'Home with the drive & scan categories on a café receipt', services:'Toolbox with search, categories & the tools grid'};
  img.alt=(detail[chosen.dataset.tool] || label+' with sample data')+' · '+theme;
  const caption=preview+(nativeShot?' · Windows':' · Sample data');
  $('figcaption span:nth-child(2)').textContent=caption;
  $('#shot-title').textContent=label+' · '+caption;
  photo.href=src.replace('-1200.webp','.webp');
  photo.setAttribute('aria-haspopup','dialog');
  photo.setAttribute('aria-label','Enlarge '+label+' screenshot · '+caption);
  $('figcaption span').textContent=label;
  mode.title=light?'Switch to brown sugar (dark)':'Switch to milk tea (light)';
  mode.setAttribute('aria-label',mode.title);mode.removeAttribute('aria-pressed');
  if($('.daylight')){$('.daylight').setAttribute('aria-label',mode.title);$('.daylight').title=mode.title;}
}
mode.onclick=()=>{
  root.dataset.mode=root.dataset.mode==='light'?'dark':'light';
  loadDayArt($('.booth .bc-rounds'));
  render();
};
photo.querySelector('img').addEventListener('error',()=>{
  $('#image-error').hidden=false;
  photo.removeAttribute('href');
});
photo.querySelector('img').addEventListener('load',()=>{
  $('#image-error').hidden=true;
  photo.href=photo.querySelector('img').src.replace('-1200.webp','.webp');
});
const pagesList=Array.from(all('[data-tool]'));
function openScreen(btn){
 chosen=btn;pagesList.forEach(b=>b.setAttribute('aria-pressed',b===btn));render();describeTool();
}
for(const [i,btn] of pagesList.entries()){
 btn.onclick=()=>{
   openScreen(btn);const rect=$('#tour').getBoundingClientRect();
   if(rect.top>innerHeight*.13||rect.top< -115)$('#tour').scrollIntoView({block:'start'});
 };
 btn.addEventListener('keydown',ev=>{
  const target={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:pagesList.length-1}[ev.key];if(target==null)return;
  ev.preventDefault();const next=pagesList[(target+pagesList.length)%pagesList.length];next.focus({preventScroll:true});next.click();
 });
}
$('.next-tool').onclick=()=>{const next=pagesList[pagesList.indexOf(chosen)+1]||pagesList[0];next.focus({preventScroll:true});next.click()};
describeTool();
all('[data-download]').forEach(link=>{
  link.setAttribute('aria-haspopup','dialog');
  link.onclick=event=>{
    if(event.ctrlKey||event.shiftKey||event.altKey||event.metaKey)return;
    $('#download-options').showModal();event.preventDefault();
  };
});
const zoomImage=$('#zoom img'),zoomError=$('#zoom-error');
zoomImage.onerror=()=>{zoomImage.hidden=true;zoomError.hidden=false};
enlarged.addEventListener('close',()=>{if(!enlarged.open)zoomImage.removeAttribute('src')});
photo.onclick=event=>{
  if(!photo.hasAttribute('href') || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
  event.preventDefault();
  zoomImage.hidden=false;zoomError.hidden=true;
  zoomImage.src=photo.href;zoomImage.alt=photo.querySelector('img').alt;
  enlarged.showModal();$('.scroll').scrollTo(0,0);
};
all('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.addEventListener('close',()=>{d.scrollTop=0})});
render();
const crew=window.BerryScene.mount($('.cafe-scene'));

// Fine rain (or spring petals) on the shop window, behind the original cast.
const weather=node('div',null,'outside');weather.setAttribute('aria-hidden','true');
for(const [x,y,seconds] of [[8,18,3.7],[14,59,4.6],[24,6,3.1],[39,44,5.4],[54,32,4.1],[64,22,3.7],[79,36,5.6],[86,69,3.4],[94,9,4.9]]){
 const drop=node('i');drop.style.cssText=`left:${x}%;top:${y}%;--fall:${seconds}s;--offset:-${x/17}s`;weather.append(drop);
}
$('.bc-rounds .bc-ink-layer').before(weather);
const stage=$('.bc-stage');
const lamp=node('button',null,'daylight');lamp.type='button';lamp.title=mode.title;lamp.setAttribute('aria-label',mode.title);lamp.onclick=()=>mode.click();stage.append(lamp);
for(const c of all('[data-reaction]'))c.title=c.getAttribute('aria-label');
const motions=matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
function canMove(){return !motions.matches && stage.classList.contains('bc-live')&&!document.hidden}
function offer(b){
 for(const a of $('.palette').getAnimations({subtree:true}))if(a.id==='serve')a.cancel();
 if(!canMove())return;
 const cup=b.querySelector('svg');cup.animate([{transform:'translateY(0) rotate(0deg)'},{offset:.44,transform:'translateY(-11px) rotate(-7deg)'},{offset:.76,transform:'translateY(0) rotate(3deg)'},{transform:'translateY(0) rotate(0deg)'}],{id:'serve',duration:495,easing:'ease-out'});
}
all('.flavor-btn').forEach(btn=>btn.onclick=()=>{
  root.dataset.theme=btn.dataset.theme;
  all('.flavor-btn').forEach(b=>b.setAttribute('aria-pressed',btn===b));
  offer(btn);crew.write(true,pickedCount());
});
function node(tag,text,cls){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n}
// Fictional, eligible picks. No paths or operating system access.
const groups=[['Temporary files',[400,30,30,10,10,10,10]],['Browser cache',[60,40,20,10]],['App cache',[40]]];
const mb=n=>`${n/1000000} MB`, count=(n,label)=>`${n} ${label}${n===1?'':'s'}`;
const sample=groups.flatMap(([owner,values],g)=>values.map((v,j)=>({id:100*g+j+1,owner,bytes:v*1000000})));
const sum=files=>files.reduce((t,f)=>t+f.bytes,0);
const pickedCount=()=>all('#picks :checked').length;
let picks=[], strategy='files';
for(const [owner] of groups){
 const row=node('label'), box=node('input');box.type='checkbox';box.checked=true;box.value=owner;
 row.append(box,node('span',owner),node('i'),node('strong',mb(sum(sample.filter(f=>f.owner===owner)))));
 $('#picks').append(row);
 box.onchange=()=>{update();crew.write(box.checked,pickedCount())};
}
function update(){
 const on=new Set([...all('#picks :checked')].map(box=>box.value));picks=sample.filter(f=>on.has(f.owner));
 $('#sum').textContent=picks.length===1?'Add another group':picks.length?`${mb(sum(picks))} picked`:'Pick a group';
 $('#compare').disabled=picks.length<2;
}
update();crew.settle(pickedCount());
const samplePanel=$('#plan'),largeDesk=matchMedia('(min-width:890px) and (min-height:600px) and (forced-colors:none)');
let handoff=null, slipData=null;
function releaseSheet(){if(handoff){handoff.destroy();handoff=null}}
function showSheet(){
 if(!samplePanel.open||!largeDesk.matches||!slipData){releaseSheet();return}
 const {entries,total}=slipData;
 if(!handoff){
   handoff=window.BerryScene.mount($('.slip-cell'));
   $('.slip-cell .bc-pause').setAttribute('aria-label','Pause sample animation');

   if(stage.dataset.paused==='true')$('.slip-cell .bc-pause').click();
   handoff.finish(entries,total); $('.slip-cell .bc-sheet text').textContent='Sample';
   loadDayArt($('.slip-cell .bc-nap'));
 }else handoff.receipt(entries,total);
}
largeDesk.addEventListener('change',showSheet);
samplePanel.addEventListener('close',()=>{if(!samplePanel.open)releaseSheet()});
function showChoice(){
 const data=lightPlan(picks,parseInt($('#share').value,10)), short=data[strategy];
 $('#goal').textContent=`${mb(data.goal)} of ${mb(data.total)}`;
 const entries=[];for(const [name] of data.locations){const n=short.counts.get(name)||0;if(n)entries.push({label:name==='Temporary files'?'Temp files':name==='Browser cache'?'Browser':'App cache',value:count(n,'file')})}
 slipData={entries,total:mb(short.bytes)};
 $('#serve-total').textContent=mb(short.bytes)+' to clear';
 $('#retained').textContent=short.bytes===data.total?'Every selected file is in this plan.':mb(data.total-short.bytes)+' left untouched.';
 showSheet();
 $('#outcome').textContent=`${mb(short.bytes)} · ${count(short.ids.length,'file')} in ${count(short.counts.size,'group')}`;
 const lines=$('#lines');lines.replaceChildren();
 for(const [name] of data.locations){const n=short.counts.get(name)||0;
 const line=node('div');line.append(node('span',name),node('i'),node('span',n?count(n,'file'):'Left out'));lines.append(line)}
 $('#kept').textContent=short.ids.length===picks.length?'This target needs every selected file.':`${count(picks.length-short.ids.length,'file')} left off the list (${mb(data.total-short.bytes)}).`;
}
$('#compare').onclick=()=>{samplePanel.showModal();showChoice()};$('#adjust').onclick=()=>$('#plan').close();
$('#share').onchange=showChoice;all('[data-strategy]').forEach(b=>b.onclick=()=>{strategy=b.dataset.strategy;all('[data-strategy]').forEach(x=>x.setAttribute('aria-pressed',x===b));showChoice()});
// Catalog only: the website never reads a file or runs an editor.
const categories={all:'All categories',images:'Images',pdf:'PDF',data:'Data',developer:'Developer',text:'Text',design:'Design',files:'Files',utilities:'Utilities',business:'Business',social:'Social',security:'Security',media:'Media'};
const q=$('#query'),filter=$('#group'),page=$('#page'),list=$('#results'),per=6;
const chosenFirst=['photo-editor','pdf-merge','audio-trimmer','csv-studio','invoice-generator','qr-generator','image-compress','json-formatter','zip-create','unit-converter','word-counter','color-tools'];
const priority=({id})=>{const order=chosenFirst.indexOf(id);return order<0?chosenFirst.length:order};
// Match common task wording & file suffixes without changing the shared directory.
const aliases=new Map([['jpeg','jpg'],['yml','yaml'],['md','markdown'],['txt','text'],
  ['pdfs','pdf'],['photos','image'],['photo','image'],['images','image']]);
function terms(text){
  const lower=text.toLowerCase().replace(/\bsha[ -](?=\d)/g,'sha').replace(/\bwi[ -]fi\b/g,'wifi');
  return (lower.match(/[\p{L}\p{N}]+/gu)||[]).map(word=>aliases.get(word)||word);
}
const tasks={'pdf-merge':'join', 'csv-cleaner':'tidy', 'zip-tool':'unzip'};
function indexTool(t){
  let formats='';
  if (/^(image-|batch-(resize|compress|convert|crop|rotate|images)|photo-editor|remove-metadata|images-to-pdf)/.test(t.id)) formats='jpg png webp avif';
  if (/^(audio-|reverse-audio|normalize-audio|remove-silence|stereo-to-mono)/.test(t.id)) formats='mp3 wav m4a flac opus';
  if (/^(video-|extract-audio|mute-video)/.test(t.id)) formats='mp4 mov webm mkv';
  const name=terms(t.title).join(' ');
  const search=terms([t.title,t.id,t.detail,...t.categories,tasks[t.id],formats].join(' ')).join(' ');
  return {...t,name,search:' '+search+' '};
}
let tools;
for(const [key,label] of Object.entries(categories))filter.add(new Option(label,key));

const pen={
 images:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 16l5-5 6 6 3-3 4 4M17 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 pdf:'M5 4q0-2 2-2h7l5 5v13q0 2-2 2H7q-2 0-2-2ZM13 2v6h6M9 12h6m-6 4h4',
 data:'M4 4h16v16H4ZM4 10h16M4 15h16M10 10v10',
 developer:'M7 6l-5 6 5 6m10-12 5 6-5 6M14 3l-4 18',
 text:'M4 8V5h16v3M12 5v15m-5 0h10',
 design:'M9 3a10 10 0 0 0 1 19q3 0 3-3c-1-3 0-4 3-4q6 0 6-4C22 4 14 1 9 3Zm-2 7h1m3-4h1m4 2h1M6 14h1',
 files:'M2 7q0-3 3-3h5l3 3h6q3 0 3 3v7q0 3-3 3H5q-3 0-3-3ZM3 11h18',
 utilities:'M2 8l4-2 2-4 2 4 4 2-4 2-2 5-2-5ZM12 16l3-1 2-4 2 4 3 1-3 2-2 4-2-4Z',
 business:'M9 7V4h6v3M4 7h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM2 12q10 4 20 0m-10 1v3',
 social:'M7 4h10a5 5 0 0 1 5 5v4a5 5 0 0 1-5 5h-6l-5 4v-4q-4-1-4-5V9a5 5 0 0 1 5-5Zm1 7h.2m3.8 0h.2m3.8 0h.2',
 security:'M12 2 3 5q0 14 9 17 9-3 9-17ZM8 12l3 3 5-6',
 media:'M3 10v4m4-9v14m5-17v20m5-15v10m4-8v6'
};
function toolLabel(group){
 const tag=node('span',categories[group],group);
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('class','line');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');path.setAttribute('d',pen[group]);svg.append(path);tag.prepend(svg);return tag;
}
let hits=[],index=0;
function search(){
 $('#erase').hidden=!q.value;$('kbd').hidden=!!q.value;
 if(!tools)return;
 const words=terms(q.value);
 if(words[0]==='convert'&&words.includes('to'))words.shift();
 const phrase=words.join(' ');
 const extensions=(q.value.match(/\.[a-z0-9]+/gi)||[]).flatMap(terms);
 hits=!phrase&&q.value.trim()?[]:tools.filter(t=>(filter.value==='all'||t.categories.includes(filter.value))&&
   words.every(word=>t.search.includes(word))&&extensions.every(ext=>t.search.includes(' '+ext+' ')));
 // A named conversion is directional. Also recognize inputs like “MP3 to WAV”
 // where the tool title describes a family of formats, not one file type.
 if(words.length===3&&words[1]==='to'){
   const id=words.join('-');
   const direct=hits.filter(t=>t.id===id||t.name===phrase);
   const outputs=hits.filter(t=>t.name.includes(' to '+words[2]));
   if(direct.length||outputs.length)hits=direct.length?direct:outputs;
 }else if(phrase)hits.sort((a,b)=>Number(b.name.includes(phrase))-Number(a.name.includes(phrase)));
 const pages=Math.ceil(hits.length/per);
 if(page.options.length!==pages){
   const options=document.createDocumentFragment();
   for(let i=1;i<=pages;i++)options.append(new Option(String(i),String(i-1)));
   page.replaceChildren(options);
 }
 $('#of').textContent='of '+pages;
 display(0);
}
function display(n){
 index=n;page.value=String(index);const start=per*index;const end=Math.min(start+per,hits.length);
 $('#matches').textContent=hits.length>per?`${start+1}–${end} of ${count(hits.length,'tool')}`:count(hits.length,'tool');
 list.replaceChildren();list.hidden=!hits.length;$('#no-results').hidden=!!hits.length;
 for(const t of hits.slice(start,end)){
 const item=node('li'),name=node('strong',t.title);item.dataset.id=t.id;
 const txt=node('div');txt.append(name,node('p',t.detail));item.append(toolLabel(t.group),txt);list.append(item);
 }
 $('.paging').hidden=hits.length<=per;$('#prev').disabled=!index;$('#next').disabled=end>=hits.length;
}
function gotoPage(n){
 display(n);
 const matches=$('#matches');
 matches.focus({preventScroll:true});
 matches.scrollIntoView({block:'start',behavior:'instant'});
}
q.oninput=filter.onchange=search;page.onchange=()=>gotoPage(Number(page.value));
$('#prev').onclick=()=>gotoPage(index-1);$('#next').onclick=()=>gotoPage(index+1);
$('#erase').onclick=()=>{q.value='';search();q.focus()};$('#reset').onclick=()=>{filter.value='all';$('#erase').click()};
q.addEventListener('keydown',e=>{if(e.key==='Escape'&&q.value){e.preventDefault();q.value='';search()}});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='k'&&!$('dialog[open]')){e.preventDefault();q.focus({preventScroll:true});q.select();$('#toolbox').scrollIntoView({behavior:'instant'})}});
// Import the integrity-checked directory when near Toolbox or on direct keyboard access.
const nearby=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting))loadTools();
},{rootMargin:'200px'});
let loading=false;
function loadTools(){
  if(loading||tools)return;
  loading=true;
  nearby.disconnect();
  $('.finder').removeEventListener('focusin',loadTools);
  $('#retry-tools').hidden=true;
  $('#matches').textContent='Loading tools…';
  const script=document.importNode($('#catalog-source').content.firstElementChild,true);
  script.onerror=()=>{
    loading=false;
    script.remove();
    $('#matches').textContent='The tool list couldn’t load.';
    $('#retry-tools').hidden=false;
  };
  script.onload=()=>{
    loading=false;
    tools=catalog.map(indexTool).sort((a,b)=>priority(a)-priority(b));
    search();
  };
  document.head.append(script);
}
nearby.observe($('#toolbox'));
$('.finder').addEventListener('focusin',loadTools);
$('#retry-tools').onclick=()=>{loadTools();q.focus()};
function stopSips(){if(!canMove())for(const a of $('.palette').getAnimations({subtree:true}))if(a.id==='serve')a.cancel()}
new MutationObserver(stopSips).observe(stage,{attributes:true,attributeFilter:['class','data-paused']});motions.addEventListener('change',stopSips);

root.classList.add("enhanced");
})();
