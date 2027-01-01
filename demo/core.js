'use strict';
/* ---------- small helpers ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="M5 12h14M13 6l6 6-6 6"/>',left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',save:'<path d="M6 4h12v17l-6-4.5L6 21z"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9M10 20a2.2 2.2 0 0 0 4 0"/>',map:'<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.500 21a7.500 7.500 0 0 1 15 0"/>',eye:'<circle cx="12" cy="12" r="9"/><path d="m15 9-1.800 4.200L9 15l1.800-4.200z"/>',tune:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',spin:'<path d="M4 7h3c5 0 5 10 10 10h3M17 14l3 3-3 3M4 17h3c1.600 0 2.700-1 3.600-2.300M13.500 9.300C14.400 8 15.400 7 17 7h3M17 4l3 3-3 3"/>',send:'<path d="M21 4 3 11l7 3 3 7z"/>',tick:'<path d="M4 8a2 2 0 0 0 0-3h16v5a2 2 0 0 0 0 4v5H4v-5a2 2 0 0 0 0-4z"/>',data:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.700 3.100 3 7 3s7-1.300 7-3V6M5 12c0 1.700 3.100 3 7 3s7-1.300 7-3"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const store={get(k,d){try{return JSON.parse(localStorage.getItem('er.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('er.'+k,JSON.stringify(v))}catch{}}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=()=>innerWidth<=800;

/* ---------- dates: everything is India time ---------- */
const istDay=t=>new Date(t).toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});
const TODAY=istDay(Date.now());
const D=s=>new Date(s+'T00:00:00Z'),add=(s,n)=>{const d=D(s);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const fmt=(s,o)=>D(s).toLocaleDateString('en-GB',{timeZone:'UTC',...o});
const wd=s=>fmt(s,{weekday:'long'}),dm=s=>fmt(s,{day:'numeric',month:'short',...(s<TODAY.slice(0,8)+'01'&&s.slice(0,4)<TODAY.slice(0,4)||s>add(TODAY,200)?{year:'numeric'}:{})}),wdm=s=>fmt(s,{weekday:'short'})+' '+dm(s);
const nextSat=()=>add(TODAY,(6-D(TODAY).getUTCDay()+7)%7);
const mins=t=>t?+t.slice(0,2)*60+ +t.slice(3):null;
const hm=m=>{m=(m+1440)%1440;const h=Math.floor(m/60),x=m%60;return (h%12||12)+(x?':'+String(x).padStart(2,'0'):'')+(h<12?' am':' pm')};
const dline=e=>e.d?Date.parse(/[Z+]/.test(e.d.slice(10))?e.d:(e.d.length>10?e.d+'+05:30':e.d+'T23:59:00+05:30')):0;

/* ---------- words ---------- */
const CATS={hack:['Hackathons','a hackathon','hack'],tech:['Tech events','a tech event','summit'],startup:['Startups','a startup event','stairs'],student:['Students','a student event','hall'],expo:['Exhibitions','an exhibition','sunset'],career:['Careers','a career event','pitch']};
const cityName=c=>c==='Bangalore'?'Bengaluru':c;
const HOW={free:['Free',e=>e.fr],online:['Online',e=>e.m!=='i'],person:['In person',e=>e.m!=='o'],closing:['Closing in 7 days',e=>{const d=dline(e)-Date.now();return d>0&&d<6048e5}],soon:['Opening soon',e=>e.no||Date.parse(e.o2)>Date.now()],prize:['With prizes',e=>e.p],evening:['Evening',e=>mins(e.b)>=1020]};
const price=e=>e.fee?'₹'+(+e.fee).toLocaleString('en-IN'):e.fr?'Free':'Price not listed';
const place=e=>e.m==='o'?'Online':(e.c?cityName(e.c):(e.v||'').split(',')[0].slice(0,34)||'In person')+(e.m==='h'?' and online':'');
const when=(e,full)=>{if(!e.s)return 'Date not announced';let t=(full?wd(e.s)+' '+fmt(e.s,{day:'numeric',month:'long'}):wdm(e.s));if(e.e&&e.e>e.s)t=dm(e.s)+' to '+dm(e.e);return t};
const time=e=>!e.b?'':e.f?hm(mins(e.b))+' to '+hm(mins(e.f)):'from '+hm(mins(e.b));
const line=e=>[when(e),time(e),place(e)].filter(Boolean).join(', ');
const badge=e=>e.p?`<span class="tag w">${esc(e.p)} prizes</span>`:e.fee||e.fr?`<span class="tag">${esc(price(e))}</span>`:'';
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return ''}};

/* ---------- state ---------- */
let EV=[],BY={};
const st={q:{day:nextSat(),city:'all',cat:'all',how:[]},saved:store.get('saved',[]),plan:store.get('plan',[]),regs:store.get('regs',[]),mine:store.get('mine',[]),pday:null,n:24,mode:'closing',build:{city:null,lock:[0,0,0],pick:[null,null,null]},mcity:null};
const onDay=(e,d)=>e.s&&(e.s===d||(e.e&&e.s<=d&&d<=e.e&&(D(e.e)-D(e.s))/864e5<=7));
const inDay=(e,d)=>d==='any'||(d==='week'?e.s&&e.s<add(TODAY,7)&&(e.e||e.s)>=TODAY:onDay(e,d));
const inCity=(e,c)=>c==='all'||(c==='online'?e.m!=='i':e.c===c);
const hit=(e,q)=>inDay(e,q.day)&&inCity(e,q.city)&&(q.cat==='all'||(q.cat==='you'?foryou().has(e.k):e.k===q.cat))&&q.how.every(h=>HOW[h][1](e));
const foryou=()=>{const s=new Set(st.saved.concat(st.plan).map(i=>BY[i]?.k).filter(Boolean));return s.size?s:new Set(['hack','tech','student'])};
const find=q=>EV.filter(e=>hit(e,q)),count=o=>{let n=0;const q={...st.q,...o};for(const e of EV)if(hit(e,q))n++;return n};
const rank=e=>(e.b?0:2)+(e.fr?0:1)+(e.v||e.m==='o'?0:1)+(e.i%7)/7;
const uniq=a=>{const s=new Set;return a.filter(e=>{const k=e.n.toLowerCase().replace(/[\d. ]+$/,'').slice(0,18);return !s.has(k)&&s.add(k)})};
const dayWord=d=>d==='any'?'any day':d==='week'?'the next 7 days':d===TODAY?'today':d===add(TODAY,1)?'tomorrow':(D(d)-D(TODAY))/864e5<7?wd(d):fmt(d,{day:'numeric',month:'long'});
const cityWord=c=>c==='all'?'all of India':c==='online'?'online':cityName(c),catWord=c=>c==='all'?'anything':c==='you'?'my kind of thing':CATS[c][1];

/* ---------- posters: drawn from the event, so none is ever empty ---------- */
const PAL=[['#262f3b','#e9e4dc'],['#662227','#f1dfd9'],['#dbd5ca','#1c1817'],['#343a31','#e6e4d8'],['#191616','#ece6e0'],['#53433f','#f0e6df'],['#a9a49b','#181514'],['#3f2a3a','#ecdfe6']];
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const ART=[
 r=>{let o='';const n=3+Math.floor(r()*3);for(let i=0;i<=n;i++)o+=`<path d="M${i*300/n-150/n} 330a${150/n} ${40+r()*30+150/n} 0 0 1 ${300/n} 0"/>`;return o+'<path d="M0 330h300"/>'},
 r=>{let o='';for(let i=0;i<9;i++)o+=`<circle cx="150" cy="265" r="${8+i*11}"/>`;return o},
 r=>{let o='';const a=20+r()*30;for(let i=0;i<11;i++)o+=`<path d="M0 ${190+i*13}C100 ${190+i*13-a} 190 ${190+i*(6+r()*2)+a} 300 ${175+i*15}"/>`;return o},
 r=>{let o='';for(let i=0;i<8;i++)o+=`<rect x="${70+i*13}" y="${165+i*15}" width="78" height="78"/>`;return o},
 r=>{let o='';for(let y=0;y<4;y++)for(let x=0;x<5;x++){const c=r();o+=c<.3?`<rect x="${32+x*48}" y="${175+y*46}" width="36" height="36" fill="currentColor"/>`:c<.65?`<circle cx="${50+x*48}" cy="${193+y*46}" r="18"/>`:`<rect x="${32+x*48}" y="${175+y*46}" width="36" height="36"/>`}return o},
 r=>{let o='';for(let i=0;i<24;i++){const a=i*Math.PI/12,l=70+r()*55;o+=`<path d="M${150+20*Math.cos(a)} ${265+20*Math.sin(a)}L${150+l*Math.cos(a)} ${265+l*Math.sin(a)}"/>`}return o},
 r=>{let o='';for(let i=0;i<5;i++)o+=`<circle cx="${62+i*44}" cy="265" r="52"/>`;return o},
 r=>{let o='';for(let i=0;i<20;i++){const h=20+r()*r()*150;o+=`<rect x="${18+i*13.500}" y="${350-h}" width="7" height="${h}" fill="currentColor" stroke="none"/>`}return o},
 r=>{const p=[...Array(9)].map(()=>[35+r()*230,175+r()*165]);let o='';p.forEach((a,i)=>p.slice(i+1).forEach(b=>{if(Math.hypot(a[0]-b[0],a[1]-b[1])<115)o+=`<path d="M${a}L${b}"/>`}));return o+p.map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="6" fill="currentColor"/>`).join('')},
 r=>{let o='';for(let i=0;i<7;i++)o+=`<path d="M${40+i*20} ${345-i*24}h${220-i*40}"/><path d="M${40+i*20} ${345-i*24}v-24"/><path d="M${260-i*20} ${345-i*24}v-24"/>`;return o}];
const isLand=e=>e.land??((e.i*7919)%11<2);
const isPhoto=e=>e.photo??((e.i*31)%9<2);
const ital=n=>{const w=n.split(' ');if(w.length<2)return esc(n);const l=w.pop();return esc(w.join(' '))+' <i>'+esc(l)+'</i>'};
const fsize=n=>{const L=Math.max(...n.split(' ').map(w=>w.length)),t=n.length;return Math.min(t<13?16.500:t<22?13.500:t<32?11.500:10,132/Math.max(L,6)).toFixed(1)};
function poster(e,cls=''){
  const land=isLand(e),ph=e.img||isPhoto(e),p=PAL[e.pal??(e.i*13)%PAL.length],r=rnd(e.i*97+11);for(let i=0;i<3;i++)r();
  const art=e.img?`<img src="${e.img}" alt="">`:ph?`<img src="img/${CATS[e.k][2]}.webp" alt="" style="object-position:${20+(e.i*17)%60}% 50%">`:
   `<svg viewBox="${land?([0,2].includes(e.art??(e.i*7+3)%ART.length)?'0 160 300 200':'-150 130 450 260'):'0 0 300 400'}" preserveAspectRatio="${land?'xMaxYMid':'xMidYMid'} slice" fill="none" stroke="currentColor" stroke-width="1.500" aria-hidden="true">${ART[e.art??(e.i*7+3)%ART.length](r)}</svg>`;
  return `<span class="po ${land?'land':''} ${ph?'ph':''} ${cls}" style="--pb:${p[0]};--pf:${ph?'#fff':p[1]};--fs:${fsize(e.n)}">${art}<h3 role="presentation">${ital(e.n)}</h3><small><span>${esc(e.s?(e.e?dm(e.s)+' to '+dm(e.e):wdm(e.s)):'Date to come')}</span><span>${esc(e.m==='o'?'Online':e.c?cityName(e.c):'')}</span></small></span>`}
const saveB=(e,c='sv')=>{const on=st.saved.includes(e.i);return `<button class="${c} ${on?'on':''}" data-do="save" data-id="${e.i}" aria-pressed="${on}" aria-label="Save ${esc(e.n)}">${ic('save')}</button>`};
const card=e=>`<article class="card ${isLand(e)?'land':''}"><button class="open" data-do="open" data-id="${e.i}">${poster(e)}<b>${esc(e.n)}</b><span class="m">${esc(line(e))}</span>${badge(e)||'<span class="m">Price not listed</span>'}</button>${saveB(e)}<button class="qa" data-do="plan" data-id="${e.i}">${ic(st.plan.includes(e.i)?'check':'plus')}${st.plan.includes(e.i)?'In my plan':'Add to my plan'}</button></article>`;
const row=(e,act='')=>`<div class="wr"><button class="open" data-do="open" data-id="${e.i}" style="display:flex;gap:16px;align-items:center;flex:1">${poster(e,'mini')}<span class="tx"><b>${esc(e.n)}</b><span>${esc(line(e))}</span></span></button>${act}</div>`;

const QUICK=()=>[[TODAY,'Today'],[nextSat(),wdm(nextSat())],[add(nextSat(),1),wdm(add(nextSat(),1))],['week','Next 7 days'],['any','Any day']].filter((a,i,l)=>l.findIndex(b=>b[0]===a[0])===i);
function calls(){const now=Date.now();let L=EV.filter(e=>e.k==='hack'||e.d);
  if(st.mode==='opening')return EV.filter(e=>Date.parse(e.o2)>now||(e.no&&e.s)).sort((a,b)=>(Date.parse(a.o2)||9e15)-(Date.parse(b.o2)||9e15)).slice(0,7);
  L=L.filter(e=>dline(e)>now);if(st.mode==='online')L=L.filter(e=>e.m!=='i');if(st.mode==='prize')L=L.filter(e=>e.p);
  const c={};return uniq(L.sort((a,b)=>dline(a)-dline(b))).filter(e=>{const k=(e.u.match(/techkriti|craft-n-code/)||[e.i])[0];return (c[k]=(c[k]||0)+1)<3}).slice(0,7)}
const left=t=>{const s=Math.max(0,Math.floor((t-Date.now())/1000)),d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60,p=x=>String(x).padStart(2,'0');return d>1?`${d}d ${p(h)}h`:`${p(Math.floor(s/3600))}:${p(m)}:${p(s%60)}`};
const PART=[['Morning',0,720],['Afternoon',720,1020],['Evening',1020,1440]];
const bday=()=>/^\d/.test(st.q.day)?st.q.day:nextSat(),endOf=e=>e.f?mins(e.f):mins(e.b)+120;
function bcity(){const c={};EV.forEach(e=>{if(e.b&&e.c&&e.m!=='o'&&e.s===bday())c[e.c]=(c[e.c]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
function options(p,pick){const c=st.build.city;return EV.filter(e=>e.s===bday()&&e.b&&(e.c===c||e.m==='o')&&mins(e.b)>=PART[p][1]&&mins(e.b)<PART[p][2]&&pick.every((x,i)=>i===p||!x||endOf(e)<=mins(BY[x].b)||mins(e.b)>=endOf(BY[x])))}
const CITY={Bangalore:[12.970,77.590],'Delhi NCR':[28.610,77.210],Chennai:[13.080,80.270],Pune:[18.520,73.860],Mumbai:[19.080,72.880],Hyderabad:[17.390,78.490],Kolkata:[22.570,88.360],Jaipur:[26.910,75.790],Coimbatore:[11.020,76.960],Ahmedabad:[23.020,72.570],Indore:[22.720,75.860],Chandigarh:[30.730,76.780],Kochi:[9.930,76.270],Nagpur:[21.150,79.090],Bhopal:[23.260,77.410],Mysuru:[12.300,76.640]};
const cityCount=()=>{const c={};EV.forEach(e=>{if(e.c&&CITY[e.c]&&e.m!=='o'&&hit(e,{...st.q,city:'all'}))c[e.c]=(c[e.c]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1])};
const istWhen=t=>new Date(t).toLocaleString('en-GB',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',hour12:true}).replace(/ (am|pm)/i,(m,a)=>' '+a.toLowerCase());
function gcal(e){const z=s=>s.replaceAll('-','');let d;if(e.b&&(!e.e||e.e===e.s)){const E=endOf(e);d=z(e.s)+'T'+e.b.replace(':','')+'00/'+z(E>=1440?add(e.s,1):e.s)+'T'+String(Math.floor(E/60)%24).padStart(2,'0')+String(E%60).padStart(2,'0')+'00'}else d=z(e.s)+'/'+z(add(e.e||e.s,1));return 'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:e.n,dates:d,ctz:'Asia/Kolkata',location:e.v||place(e),details:e.u||''})}
function month(ym,f,sel,act){const a=D(ym+'-01'),o=(a.getUTCDay()+6)%7,n=new Date(Date.UTC(a.getUTCFullYear(),a.getUTCMonth()+1,0)).getUTCDate(),pv=add(ym+'-01',-1).slice(0,7),nx=add(ym+'-28',5).slice(0,7);
  return `<div class="mh"><b class="se" style="font-size:23px">${fmt(ym+'-01',{month:'long',year:'numeric'})}</b><span style="display:flex"><button class="ib" data-do="month" data-act="${act}" data-m="${pv}" aria-label="Previous month" ${pv<TODAY.slice(0,7)?'disabled style="opacity:.3"':''}>${ic('left')}</button><button class="ib" data-do="month" data-act="${act}" data-m="${nx}" aria-label="Next month">${ic('right')}</button></span></div><div class="mon">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>`<span>${x}</span>`).join('')}${'<span></span>'.repeat(o)}${[...Array(n)].map((_,i)=>{const d=ym+'-'+String(i+1).padStart(2,'0'),c=d<TODAY?0:f(d);return `<button data-do="${act}" data-d="${d}" ${d<TODAY?'disabled':''} class="${d===sel?'on':''} ${act==='pday'&&c?'has':''}" aria-label="${esc(wdm(d))}, ${c} events">${i+1}${c&&d>=TODAY?`<small>${c}</small>`:''}</button>`}).join('')}</div>`}
const dayCount=d=>count({day:d});
st.draft=store.get('draft',{n:'',s:nextSat(),b:'10:00',f:'16:00',c:'',k:'tech',u:'',pal:2,art:4,land:false,i:5});
const linkOK=u=>{try{const x=new URL(/^https?:/i.test(u)?u:'https://'+u);return x.protocol==='https:'&&/\.[a-z]{2,}$/i.test(x.hostname)?x:null}catch{return null}};
const TI={hack:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.500 5l-3 14"/>',tech:'<rect x="7" y="7" width="10" height="10" rx="1.500"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',startup:'<path d="M12 15 9 12c.700-4 3.500-8 10.500-8.500C19 10.500 15 13.300 12 15zM9 12H5l2.500-4H11M12 15v4l4-2.500V13M5.500 16c-1.500 1-1.500 4-1.500 4s3 0 4-1.500"/>',student:'<path d="M2.500 9.500 12 5l9.500 4.500L12 14zM6.500 11.500V16c1.500 1.700 9.500 1.700 11 0v-4.500M21.500 9.500V15"/>',expo:'<rect x="4" y="7.500" width="16" height="12.500" rx="1"/><path d="m8.500 7.500 3.500-4 3.500 4M7.500 16.500l3-3.500 2.500 2.500 1.500-1.500 2 2.500"/>',career:'<rect x="3.500" y="8" width="17" height="11.500" rx="1.500"/><path d="M9 8V5.500h6V8M3.500 13h17M12 12v2"/>'};
Object.assign(IC,TI);
const load=()=>fetch('events.json').then(r=>r.json()).then(j=>{EV=j.filter(e=>!(e.e&&e.m!=='o'&&e.e>add(e.s,200))).filter(e=>(e.s&&(e.e||e.s)>=TODAY)||dline(e)>Date.now()||Date.parse(e.o2)>Date.now());EV.forEach(e=>{BY[e.i]=e;if(e.v&&e.c&&[e.c,cityName(e.c)].includes(e.v.split(',')[0].trim()))delete e.v});if(!count())st.q.day='any'});
