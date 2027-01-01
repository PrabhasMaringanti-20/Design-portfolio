/* THE SEVEN PLAYABLE BRANDS: coffee, pickle, lunch box, lamp, rain, perfume, kites.
   This file is drawing code. Names and sentences are in content.js, part 5. */
'use strict';
/* Seven invented brands. All art is drawn in code. */
const Lab=(()=>{
const T=(x,y,s,t,f,c,o='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" class="${f}" ${o}>${t}</text>`;
let uid=0;
/* metal shapes, shaded with flat bands */
const metal=(d,x,w,y,h,P)=>{const i='m'+uid++;return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${P[1]}"/><rect x="${x}" y="${y}" width="${w*.16}" height="${h}" fill="${P[2]}"/><rect x="${x+w*.27}" y="${y}" width="${w*.13}" height="${h}" fill="${P[0]}"/><rect x="${x+w*.78}" y="${y}" width="${w*.22}" height="${h}" fill="${P[2]}"/></g>`};
const BR=['#ffe3a1','#dda236','#a86f17'],ST=['#ffffff','#cfd8dd','#8fa0a9'];
const tumbler='M-62 0L-48 150Q-47 160-38 160H38Q47 160 48 150L62 0Z',bowl='M-160 0L-118 14L-100 98Q-98 108-86 108H86Q98 108 100 98L118 14L160 0Z';
const tum=()=>metal(tumbler,-62,124,0,160,BR)+`<path d="M-66 0H66" stroke="${BR[0]}" stroke-width="9" stroke-linecap="round"/>`;
const dav=(f=18)=>`<path d="M-108 4C-100 ${-f*1.7} 100 ${-f*1.7} 108 4Z" fill="#f2dcb5"/><circle cx="-40" cy="${-f*.55}" r="${f*.22}" fill="#d9b27c"/><circle cx="26" cy="${-f*.8}" r="${f*.16}" fill="#d9b27c"/><circle cx="62" cy="${-f*.3}" r="${f*.2}" fill="#d9b27c"/>`+metal(bowl,-160,320,0,108,BR)+`<path d="M-160 0H160" stroke="${BR[0]}" stroke-width="8" stroke-linecap="round"/>`;
const cup=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${BR[1]}"/><circle cx="${x}" cy="${y}" r="${r*.9}" fill="${BR[0]}"/><circle cx="${x}" cy="${y}" r="${r*.84}" fill="${c}"/>`;
/* vinyl umbrella, centred on its point, radius 200 */
const umb=(k='#14125c',l='#ffd23e')=>{const i='u'+uid++;let g='';for(let r=92;r<196;r+=13)g+=`<circle r="${r}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"/>`;
 return `<clipPath id="${i}"><path d="M-200 0A200 200 0 0 1 200 0Q160-34 120 0Q80-34 40 0Q0-34-40 0Q-80-34-120 0Q-160-34-200 0Z"/></clipPath><path d="M0-10V190a34 34 0 0 1-68 0" fill="none" stroke="${k}" stroke-width="13" stroke-linecap="round"/><path d="M0-198V-226" stroke="${k}" stroke-width="13" stroke-linecap="round"/><g clip-path="url(#${i})"><circle r="200" fill="${k}"/>${g}<g class="spin"><path d="M0 0L-200-70V-130Z" fill="#fff" opacity=".16"/><path d="M0 0L200 70V130Z" fill="#fff" opacity=".16"/><path d="M0 0L150-200H200Z" fill="#fff" opacity=".1"/></g><circle r="72" fill="${l}"/><circle r="10" cy="-36" fill="${k}"/></g>`};
/* kite: 200 wide, 240 tall */
const kite=(p,[a,b,c])=>{const i='k'+uid++,S={0:`<path d="M-100-10H100V130H-100Z" fill="${b}"/><circle cy="-10" r="44" fill="${c}"/>`,1:`<path d="M0-120V130H-110V-120Z" fill="${b}"/><path d="M-60-10L0-70L60-10L0 50Z" fill="${c}"/>`,2:[0,1,2,3].map(j=>`<path d="M-120 ${-90+j*56}H120v28H-120Z" fill="${j%2?c:b}"/>`).join(''),3:`<circle cy="-10" r="82" fill="${b}"/><circle cy="-10" r="54" fill="${a}"/><circle cy="-10" r="28" fill="${c}"/>`}[p];
 return `<clipPath id="${i}"><path d="M0-120L100-10L0 120L-100-10Z"/></clipPath><path d="M0 112L-26 166L0 152L26 166Z" fill="${c}"/><g clip-path="url(#${i})"><rect x="-110" y="-130" width="220" height="260" fill="${a}"/>${S}</g><path d="M0-120V120M-100-10Q0-62 100-10" fill="none" stroke="#2b1230" stroke-width="3"/>`};
const K=[['#e0195c','#ffcf33','#fff'],['#0d8c86','#ffe9c9','#e0195c'],['#ffcf33','#e0195c','#0d8c86'],['#3b1f78','#ffcf33','#ff7a3c'],['#fff','#0d8c86','#e0195c']];
const at=(x,y,s,h,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${h}</g>`;
/* lunch tier, rim at y=0 */
const tier=(w=170,h=92)=>metal(`M${-w} 0V${h-14}Q${-w} ${h} ${-w+14} ${h}H${w-14}Q${w} ${h} ${w} ${h-14}V0Z`,-w,w*2,0,h,ST)+`<path d="M${-w-7} 0H${w+7}" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`;
const food=(c,d,w=158)=>{let o='';const r=(n=>()=>(n=n*16807%2147483647)/2147483647)(c.length*991+d.charCodeAt(2)*77);for(let i=0;i<22;i++){const x=(r()*2-1)*w*.84,t=1-(x/w)**2;o+=`<circle cx="${x.toFixed(0)}" cy="${(-6-r()*48*t).toFixed(0)}" r="${(4+r()*5).toFixed(1)}" fill="${d}"/>`}return `<path d="M${-w} 4C${-w*.8} -84 ${w*.8} -84 ${w} 4Z" fill="${c}"/>${o}`};

const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
/* pickle jar, base at y=0, 300 wide, 412 tall. t runs 0 to 1 */
const jar=(t,label='')=>{const i='j'+uid++,c=mix('#cfc24d','#b3260e',t),d=mix('#8fa03a','#7c1206',t),h=mix('#eef0a6','#f0852c',t);let o='';const n=(k=>()=>(k=k*16807%2147483647)/2147483647)(4711);for(let y=-24;y>-300;y-=46)for(let x=-126;x<140;x+=58){const a=n()*90-45,q=x+n()*22-11,z=y+n()*16-8;o+=`<g transform="translate(${q.toFixed(0)} ${z.toFixed(0)}) rotate(${a.toFixed(0)})"><path d="M-25-13Q0-27 25-13L21 15Q0 23-21 15Z" fill="${n()>.45?d:h}"/></g>`}
 return `<clipPath id="${i}"><path d="M-126-360Q-150-332-150-300V-28Q-150 0-122 0H122Q150 0 150-28V-300Q150-332 126-360Z"/></clipPath><g clip-path="url(#${i})"><rect x="-150" y="-360" width="300" height="360" fill="#fffaf0"/><rect x="-150" y="-318" width="300" height="318" fill="${c}"/>${o}<rect x="-132" y="-360" width="24" height="360" fill="#fff" opacity=".5"/><rect x="118" y="-360" width="32" height="360" fill="#3a0a04" opacity=".16"/></g>${metal('M-138-412H138V-356H-138Z',-138,276,-412,56,BR)}${label?`<rect x="-92" y="-214" width="184" height="112" fill="#fff3d6"/><text y="-140" text-anchor="middle" font-size="50" fill="#5c160c" class="cN">${label}</text>`:''}`};
/* brass lamp, base at y=0. Five flames: four on the bowl, one on top */
const FX=[[0,-556],[-104,-398],[104,-398],[-166,-398],[166,-398]];
const flame=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><g class="flm"><path d="M0 4C-34-22-20-58 0-98C20-58 34-22 0 4Z" fill="#f58a1f"/><path d="M0 2C-18-14-11-36 0-62C11-36 18-14 0 2Z" fill="#fff0b8"/></g></g>`;
const lamp=(n=5,P=BR)=>metal('M-14-396V-456Q-44-488 0-552Q44-488 14-456V-396Z',-34,68,-552,156,P)+metal('M-15-340H15V-36H-15Z',-15,30,-340,304,P)+[[-286,46,24],[-196,62,34],[-100,46,24]].map(([y,w,h])=>metal(`M${-w+10} ${y}H${w-10}Q${w} ${y} ${w} ${y+h/2}Q${w} ${y+h} ${w-10} ${y+h}H${-w+10}Q${-w} ${y+h} ${-w} ${y+h/2}Q${-w} ${y} ${-w+10} ${y}Z`,-w,w*2,y,h,P)).join('')+metal('M-190-396Q-168-328-40-322H40Q168-328 190-396Z',-190,380,-396,74,P)+`<path d="M-190-396H190" stroke="${P[0]}" stroke-width="9" stroke-linecap="round"/>`+metal('M-150 0Q-150-36-56-46H56Q150-36 150 0Z',-150,300,-46,46,P)+FX.slice(0,n).map(([x,y])=>flame(x,y)).join('');
/* attar bottle, base at y=0, and the flower that opens out of it. t runs 0 to 1 */
const HUE=[['#ff8fa8','#e8476d','#ffd9df'],['#fffaf0','#f1e2bd','#ffd24d'],['#d98a3a','#8f4a1c','#ffd08a']];
const bloom=t=>{const k=Math.min(1.999,t*2),j=k|0,u=k-j,C=HUE[j].map((c,i)=>mix(c,HUE[j+1][i],u)),sp=12+t*146;let o='';[[9,300,62,C[1]],[8,236,54,C[0]],[7,150,40,C[2]]].forEach(([n,l,w,c])=>{const a=[...Array(n)].map((_,i)=>(i/(n-1)*2-1)*sp).sort((x,y)=>Math.abs(y)-Math.abs(x));a.forEach(q=>o+=`<path transform="rotate(${q.toFixed(1)})" d="M0 0C${-w*1.15} ${-l*.38} ${-w} ${-l*.84} 0 ${-l}C${w} ${-l*.84} ${w*1.15} ${-l*.38} 0 0Z" fill="${c}" stroke="#0b3640" stroke-width="3"/>`)});return o};
const bottle=(c='#f2a7b5')=>{const i='b'+uid++;return `<clipPath id="${i}"><path d="M-44-236L-128-176V-34L-92 0H92L128-34V-176L44-236Z"/></clipPath><g clip-path="url(#${i})"><rect x="-130" y="-240" width="260" height="240" fill="#d9eef0"/><rect x="-130" y="-150" width="260" height="150" fill="${c}"/><path d="M-130-240H-66V0H-130Z" fill="#fff" opacity=".38"/><path d="M66-240H130V0H66Z" fill="#0b3640" opacity=".2"/><path d="M-66-176L0-104L66-176M-66-34L0-104L66-34" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/></g>${metal('M-50-278H50V-234H-50Z',-50,100,-278,44,BR)}`};

/* One entry per scene: background, text and accent colour, then its slider or button.
   The name and the sentence come from content.js, part 5. */
const SCENES=[
  { id: 'metre', bg: '#12382b', fg: '#f8ebd0', ac: '#dda236',
    ctl: '<label for="pour">Raise the tumbler</label><input id="pour" type="range" min="30" max="100" value="62"><output id="cm" for="pour">62 cm</output>' },
  { id: 'forty', bg: '#f7e6c4', fg: '#5c160c', ac: '#c8401a',
    ctl: '<label for="sun">Leave it in the sun</label><input id="sun" type="range" min="1" max="40" value="26"><output id="day" for="sun"></output>' },
  { id: 'dabba', bg: '#f6b21b', fg: '#2a1206', ac: '#d63a1e',
    ctl: '<button class="cbtn" id="lid">Open the box</button><p id="menu" role="status">Then tap a layer to change it.</p>' },
  { id: 'deepa', bg: '#1e1747', fg: '#ffe9c2', ac: '#f0b03c',
    ctl: '<label for="wick">Light the wicks</label><input id="wick" type="range" min="0" max="5" value="3"><output id="lit" for="wick"></output>' },
  { id: 'monsoon', bg: '#ff6242', fg: '#14125c', ac: '#ffd23e',
    ctl: '<label for="rain">Make it rain</label><input id="rain" type="range" min="1" max="10" value="5"><p class="hintm">Move the umbrella across the rain.</p>' },
  { id: 'attar', bg: '#0e4450', fg: '#fdeee6', ac: '#f2a7b5',
    ctl: '<label for="hour">Wear it through the day</label><input id="hour" type="range" min="6" max="24" value="13"><output id="note" for="hour"></output>' },
  { id: 'patang', bg: '#f9c3d3', fg: '#3a0f38', ac: '#e0195c',
    ctl: '<p class="hintm">Tap a kite to cut its string.</p><p id="cut" role="status">0 kites cut</p>' },
];
const B=SITE.brands.list.map(b=>({...SCENES.find(s=>s.id===b.scene),name:b.name,k:b.kind,say:b.line})).filter(b=>b.id);
const art={
 metre:`<svg class="art" viewBox="0 0 800 900" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g id="rule" stroke="#dda236" stroke-width="3"></g><path id="st1" fill="none" stroke="#5a2b14" stroke-width="24" stroke-linecap="round"/><path id="st2" fill="none" stroke="#9a5429" stroke-width="6" stroke-linecap="round"/><g id="tumb">${tum()}</g><g id="davara" transform="translate(470 748) scale(1.25)"></g></svg>`,
 forty:'<svg class="art" viewBox="0 0 800 900" preserveAspectRatio="xMidYMax meet" aria-hidden="true"></svg>',
 deepa:'<svg class="art" viewBox="0 0 800 900" preserveAspectRatio="xMidYMax meet" aria-hidden="true"></svg>',
 attar:'<svg class="art" viewBox="0 0 800 900" preserveAspectRatio="xMidYMax meet" aria-hidden="true"></svg>',
 dabba:'<svg class="art" viewBox="0 -24 800 924" preserveAspectRatio="xMidYMid meet"></svg>',
 monsoon:`<canvas class="art"></canvas><svg class="float" viewBox="-210 -235 420 470" aria-hidden="true">${umb('#14125c','#ffd23e')}</svg>`,
 patang:'<svg class="art" aria-hidden="true"></svg>'};

function mount(root,calm){
 root.innerHTML=B.map(b=>`<article class="brand${/forty|deepa|attar/.test(b.id)?' one':''}" id="c-${b.id}" style="--bb:${b.bg};--bf:${b.fg};--ba:${b.ac}"><div class="bst">${art[b.id]}</div><div class="bin"><p>${b.k}</p><h3>${b.name}</h3><p class="bs">${b.say}</p><div class="ctl">${b.ctl}</div></div></article>`).join('');
 const q=(s,r=root)=>r.querySelector(s);
 const live=(el,f)=>{let on=0,r=0;const t=n=>{f(n);if(on)r=requestAnimationFrame(t)};if(calm){addEventListener('resize',()=>f(0));return f(0)}new IntersectionObserver(([x])=>{if(x.isIntersecting&&!on){on=1;r=requestAnimationFrame(t)}else if(!x.isIntersecting){on=0;cancelAnimationFrame(r)}}).observe(el)};

 /* coffee */
 if(q("#c-metre")){
 const pour=q('#pour'),P=()=>{const v=+pour.value,y=748-v*6.2,x=300,lx=x-26,ly=y+68;q('#tumb').setAttribute('transform',`translate(${x} ${y}) rotate(112) scale(1.18)`);
  const d=`M${lx} ${ly}C${lx+90} ${ly+4} 470 ${ly+30} 470 ${ly+120}V738`;q('#st1').setAttribute('d',d);q('#st2').setAttribute('d',d);q('#davara').innerHTML=dav(8+(v-30)*.62);
  let o='';for(let c=0;c<=100;c+=10)o+=`<path d="M700 ${748-c*6.2}h${c%50?-26:-54}" opacity="${c<=v?1:.3}"/>`;q('#rule').innerHTML=o+`<path d="M640 ${y}H430" stroke-dasharray="4 10"/>`;q('#cm').textContent=v===100?'One full metre':v+' cm'};pour.oninput=P;P();
 }

 /* sliders that redraw one object */
 const draw=(id,inp,out,f)=>{if(!q('#c-'+id))return;const i=q(inp),go=()=>{const [h,t]=f(+i.value);q(`#c-${id} .art`).innerHTML=h;q(out).textContent=t;i.setAttribute('aria-valuetext',t)};i.oninput=go;go()};
 draw('forty','#sun','#day',v=>{let o='';for(let d=1;d<=40;d++){const a=Math.PI*(1-(d-1)/39),x=400+345*Math.cos(a),y=560-345*Math.sin(a);o+=d===v?`<circle cx="${x}" cy="${y}" r="52" fill="#f09a1a"/>`:`<circle cx="${x}" cy="${y}" r="8" fill="#c8401a" opacity="${d<v?1:.25}"/>`}return[o+at(400,856,1,jar((v-1)/39,'Day '+v)),v===40?'Ready to eat':`${40-v} ${v===39?'day':'days'} to go`]});
 draw('deepa','#wick','#lit',v=>{let o='';for(let k=v;k>0;k--)o+=`<circle cx="400" cy="400" r="${110+k*84}" fill="#f0a03c" opacity=".13"/>`;return[o+at(400,862,1.12,lamp(v)),v?`${v} of 5 lit`:'Nobody home yet']});
 draw('attar','#hour','#note',v=>{const t=(v-6)/18,n=v<11?'rose':v<19?'jasmine':'oud',h=v===24?'Midnight':v===12?'Noon':v<12?v+' am':v-12+' pm';return[at(400,548,.98,bloom(t))+at(400,856,1.14,bottle(mix(t<.5?'#e8476d':'#f1d58a',t<.5?'#f1d58a':'#8f4a1c',t<.5?t*2:t*2-1))),`${h}, ${n}`]});

 /* lunch box */
 if(q("#c-dabba")){
 const F=[[['Laddu','#e98a15','#ffd27a'],['Gulab jamun','#7a2f14','#b75a2c'],['Payasam','#fff6e3','#e0a85a']],[['Beans poriyal','#4c8a3a','#dff0c8'],['Aloo gobi','#e5a92e','#fff0c9'],['Beetroot','#a3184b','#f0a6bf']],[['Sambar','#c65a1a','#f4b25f'],['Dal tadka','#e8b322','#a53214'],['Rajma','#8a2a1c','#d8765b']],[['Lemon rice','#f7dc55','#4c8a3a'],['Curd rice','#fffdf4','#4c8a3a'],['Tomato rice','#e4653a','#ffd7a8']]];
 const box=q('#c-dabba .art'),pick=[0,0,0,0];let op=false;
 box.innerHTML=`<g class="hnd"><path d="M-206 0V-92Q-206-132-166-132H166Q206-132 206-92V0" fill="none" stroke="#8fa0a9" stroke-width="20" stroke-linecap="round"/><path d="M-60-132H60" stroke="#2a1206" stroke-width="30" stroke-linecap="round"/>${metal('M-186 0C-170-52 170-52 186 0Z',-186,372,-60,60,ST)}</g>`+[0,1,2,3].map(i=>`<g class="tr" data-i="${i}" role="button" tabindex="-1"><g class="fd"></g>${tier(186,118)}<text y="74" text-anchor="middle" font-size="34" fill="#2a1206" class="cB"></text></g>`).join('');
 const gs=[...box.querySelectorAll('.tr')],lay=()=>{const g=op?180:121,y0=op?262:292;q('.hnd',box).style.transform=`translate(400px,${op?128:y0-4}px)`;gs.forEach((t,i)=>{const f=F[i][pick[i]];t.style.transform=`translate(400px,${y0+i*g-(op?24:0)}px)`;q('.fd',t).innerHTML=food(f[1],f[2],172);q('.fd',t).style.opacity=op?1:0;q('text',t).textContent=op?f[0]:'';t.setAttribute('aria-label',`Change ${f[0]}`);t.setAttribute('tabindex',op?0:-1)});q('#lid').textContent=op?'Close the box':'Open the box';q('#menu').textContent=op?F.map((f,i)=>f[pick[i]][0]).join(', '):'Then tap a layer to change it.'};
 q('#lid').onclick=()=>{op=!op;lay()};gs.forEach((t,i)=>{const n=()=>{if(op)pick[i]=(pick[i]+1)%3;else op=true;lay()};t.onclick=n;t.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();n()}}});lay();
 }

 /* rain */
 if(q("#c-monsoon")){
 const mo=q('#c-monsoon'),cv=q('canvas',mo),cx=cv.getContext('2d'),fl=q('.float',mo),sp=q('.spin',fl);let D=[],ux=.68,cu=.68,sz=0;
 mo.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();ux=(e.clientX-r.left)/r.width;if(calm)rain(0)});
 const rain=n=>{const w=cv.clientWidth,h=cv.clientHeight,dp=Math.min(devicePixelRatio,2);if(cv.width!==Math.round(w*dp)||cv.height!==Math.round(h*dp)){cv.width=Math.round(w*dp);cv.height=Math.round(h*dp);D=[...Array(420)].map(()=>[Math.random()*1.3-.1,Math.random(),.6+Math.random()*.7])}
  const wide=innerWidth>900,lo=wide?.5:.22,R=Math.min(w*(wide?.17:.34),h*.3);cu+=(Math.min(wide?.84:.78,Math.max(lo,ux))-cu)*(calm?1:.1);const X=cu*w,Y=h*(wide?.52:.56);
  fl.style.width=R*2.1+'px';fl.style.transform=`translate(${X-R*1.05}px,${Y-R*1.175}px) rotate(${(ux-cu)*26}deg)`;if(!calm)sp.style.transform=`rotate(${n/22}deg)`;
  cx.setTransform(dp,0,0,dp,0,0);cx.clearRect(0,0,w,h);cx.strokeStyle='#14125c';cx.lineWidth=3;cx.lineCap='round';const N=+q('#rain').value*42;
  for(let i=0;i<N;i++){const d=D[i];if(!calm)d[1]+=d[2]*.014;if(d[1]>1.05){d[1]=-.08;d[0]=Math.random()*1.3-.1}const x=d[0]*w-d[1]*h*.12,y=d[1]*h,l=26*d[2],u=x-X;if(Math.abs(u)<R&&y+l>Y-Math.sqrt(R*R-u*u))continue;const a=wide?Math.min(1,Math.max(0,(x/w-.4)/.12)):1;if(a<=0)continue;cx.globalAlpha=a*.85;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-l*.12*1,y+l);cx.stroke()}cx.globalAlpha=1};
 q('#rain').oninput=()=>calm&&rain(0);live(mo,rain);
 }

 /* kites */
 if(q("#c-patang")){
 const pa=q('#c-patang'),sv=q('.art',pa),Z=[[.53,.3,.95,0,0],[.72,.2,.7,1,1],[.88,.36,1.05,2,2],[.64,.58,.72,3,3],[.83,.68,.6,0,4]];let cut=0,px=0,py=0;
 sv.innerHTML=Z.map(()=>'<path fill="none" stroke="#3a0f38" stroke-width="2"/>').join('')+Z.map((z,i)=>`<g class="kt" data-i="${i}">${kite(z[3],K[z[4]])}</g>`).join('');
 const ks=[...sv.querySelectorAll('.kt')],ss=[...sv.children].slice(0,5),off=Z.map(()=>0);
 pa.addEventListener('pointermove',e=>{const r=sv.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.7;py=(e.clientY-r.top)/r.height-.4});
 let sx=0,sy=0;const fly=n=>{const w=sv.clientWidth,h=sv.clientHeight,wide=innerWidth>900,t=n/1000;sx+=(px-sx)*.05;sy+=(py-sy)*.05;const k0=Math.min(w/(wide?1400:620),h/800);
  Z.forEach((z,i)=>{const bx=wide?z[0]:(z[0]-.44)*1.9,q1=off[i]?(n-off[i])/1000:0;if(q1>3.2)off[i]=0;const back=off[i]?q1:0,x=w*(bx+Math.sin(t*.7+i*2)*.012+sx*.1*z[2]+back*back*.09),y=h*(z[1]+Math.sin(t*.9+i)*.018+sy*.08*z[2]-back*.34),r=Math.sin(t*.8+i*1.7)*7+sx*26+(back?back*150:0),s=k0*z[2]*1.15;
   ks[i].setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${s})`);ss[i].setAttribute('d',off[i]?'':`M${x} ${y}Q${w*(wide?.66:.5)+(x-w*.6)*.5} ${h*.8} ${w*(wide?.68:.5)} ${h+10}`)})};
 ks.forEach((g,i)=>g.onclick=()=>{if(off[i])return;cut++;q('#cut').textContent=cut+(cut===1?' kite cut':' kites cut');if(!calm)off[i]=performance.now()});live(pa,fly)
 }
}
return{B,mount}})();
