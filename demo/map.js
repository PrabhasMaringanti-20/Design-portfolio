'use strict';
/* CityMap: a small map with no outside service. It draws land, streets, water, parks and metro
   lines on a canvas from the files in /map, and puts pins on top as normal buttons.
   Street data: OpenStreetMap contributors (ODbL). Coast outline: Natural Earth. */
const MAPFILE=c=>'map/'+c.toLowerCase().replace(/ /g,'-')+'.json';
const mercX=o=>(o+180)/360,mercY=a=>{const r=a*Math.PI/180;return (1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2};
const unX=x=>x*360-180,unY=y=>Math.atan(Math.sinh(Math.PI*(1-2*y)))*180/Math.PI;
const mapCache={};let landP=null;
const K=1e6; /* path units per world, local to each city, keeps numbers small and exact */
const loadLand=()=>landP??=fetch('map/land.json').then(r=>r.json()).then(L=>{const p=new Path2D;for(const poly of L)for(const r of poly)for(let i=0;i<r.length;i+=2){const x=mercX(r[i])*1e4,y=mercY(r[i+1])*1e4;i?p.lineTo(x,y):p.moveTo(x,y)}return p});
const loadCity=c=>mapCache[c]??=fetch(MAPFILE(c)).then(r=>r.json()).then(d=>{const ox=mercX(d.c[1]/1e5),oy=mercY(d.c[0]/1e5),X=o=>(mercX(o/1e5)-ox)*K*10,Y=a=>(mercY(a/1e5)-oy)*K*10;
  const pts=l=>{let a=d.c[0],o=d.c[1];const r=[];for(let i=0;i<l.length;i+=2){a+=l[i];o+=l[i+1];r.push(X(o),Y(a))}return r};
  const add=(p,l,close)=>{const r=pts(l);for(let i=0;i<r.length;i+=2)i?p.lineTo(r[i],r[i+1]):p.moveTo(r[i],r[i+1]);if(close)p.closePath();return r};
  const o={name:c,ox,oy,box:[X(d.b[1]),Y(d.b[2]),X(d.b[3]),Y(d.b[0])],r:{},names:[]};
  for(const z of 'mpst'){const p=new Path2D;for(const e of d[z]){const r=add(p,e[0]);if(e[1]&&/^[\x20-\u024f]+$/.test(e[1])){let b=0,bi=0;for(let i=2;i<r.length;i+=2){const L=Math.hypot(r[i]-r[i-2],r[i+1]-r[i-1]);if(L>b){b=L;bi=i}}o.names.push({n:e[1],x:(r[bi]+r[bi-2])/2,y:(r[bi+1]+r[bi-1])/2,a:Math.atan2(r[bi+1]-r[bi-1],r[bi]-r[bi-2]),L:b,z})}}o.r[z]=p}
  o.names.sort((a,b)=>b.L-a.L);o.w=new Path2D;for(const poly of d.w)for(const r of poly)add(o.w,r,1);o.g=new Path2D;for(const r of d.g)add(o.g,r,1);o.l=new Path2D;for(const r of d.l)add(o.l,r);
  const at=(a,b)=>[X(d.c[1]+b),Y(d.c[0]+a)];o.st=d.st.map(s=>[s[0],...at(s[1],s[2])]);o.n=d.n.map(s=>[s[0],...at(s[1],s[2]),s[3]]);return o}).catch(e=>{delete mapCache[c];throw e});

function CityMap(box,o={}){
  const calmM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  box.classList.add('cm');box.innerHTML='<canvas aria-hidden="true"></canvas><div class="cmp"></div>';
  const cv=box.firstChild,cx=cv.getContext('2d'),c2=document.createElement('canvas'),g2=c2.getContext('2d'),lay=box.lastChild;let W=0,H=0,dpr=1,pad=o.pad||{l:0,t:0,r:0,b:0};
  let v={x:mercX(79.5),y:mercY(21.5),z:4.6},drawn=null,raf=0,anim=0,late=0,land=null,cities=new Map,pins=[],groups=[],hot=null,dead=false;
  const S=(z=v.z)=>256*2**z,MIN=3.6,MAX=15.4;
  const mid=()=>[pad.l+(W-pad.l-pad.r)/2,pad.t+(H-pad.t-pad.b)/2];
  const scr=(x,y,u=v)=>{const m=mid(),s=S(u.z);return[(x-u.x)*s+m[0],(y-u.y)*s+m[1]]};
  function size(){const r=box.getBoundingClientRect(),w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;W=w;H=h;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;c2.width=cv.width;c2.height=cv.height;cv.style.width=W+'px';cv.style.height=H+'px';paint();place()}
  function want(){if(v.z<8.2)return;for(const c in CITY){const[p,q]=scr(mercX(CITY[c][1]),mercY(CITY[c][0])),r=S()*.0011;if(p>-r&&p<W+r&&q>-r&&q<H+r&&!cities.has(c)){cities.set(c,null);loadCity(c).then(d=>{cities.set(c,d);if(!dead){paint();place()}}).catch(()=>cities.delete(c))}}}
  function paint(){if(dead||!W)return;want();let g=cx;const G0=cx,s=S(),m=mid();drawn={...v};cv.style.transform='';g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#d3dcde';g.fillRect(0,0,W,H);
    if(land){const f=s/1e4*dpr;g.setTransform(f,0,0,f,(m[0]-v.x*s)*dpr,(m[1]-v.y*s)*dpr);g.fillStyle='#eceae6';g.fill(land,'evenodd');g.strokeStyle='#b9c4c7';g.lineWidth=1/(s/1e4);g.stroke(land)}
    if(v.z>=8.2)for(const c of cities.values()){if(!c)continue;const f=s/(K*10),tx=(c.ox-v.x)*s+m[0],ty=(c.oy-v.y)*s+m[1];if(tx+c.box[2]*f<0||tx+c.box[0]*f>W||ty+c.box[3]*f<0||ty+c.box[1]*f>H)continue;
      /* when a city file ends inside the view, fade its edges instead of cutting them */
      const x0=tx+c.box[0]*f,x1=tx+c.box[2]*f,y0=ty+c.box[1]*f,y1=ty+c.box[3]*f,edge=x0>0||y0>0||x1<W||y1<H;if(edge){g=g2;g.globalCompositeOperation='source-over';g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c2.width,c2.height)}
      g.globalAlpha=edge?1:Math.min(1,(v.z-8.2)/.9);g.setTransform(f*dpr,0,0,f*dpr,tx*dpr,ty*dpr);g.lineJoin=g.lineCap='round';const px=n=>n/f;
      g.fillStyle='#eceae6';g.fillRect(c.box[0],c.box[1],c.box[2]-c.box[0],c.box[3]-c.box[1]);g.fillStyle='#dadfd0';g.fill(c.g);g.fillStyle='#cfd9dc';g.fill(c.w,'evenodd');
      const k=Math.max(.35,2**((v.z-12)*.55)),line=(p,w,col)=>{g.strokeStyle=col;g.lineWidth=px(w);g.stroke(p)};
      if(v.z>=11.3)line(c.r.t,1.7*k,'#fbfaf8');if(v.z>=12){line(c.r.s,3.4*k+1.6,'#d8d3cc');line(c.r.p,4.6*k+1.6,'#d2ccc4')}
      line(c.r.s,v.z<10?.8:3.1*k,'#fff');line(c.r.p,4.4*k,'#fff');line(c.r.m,5.6*k+1.6,'#cfc5bb');line(c.r.m,5.6*k,'#f7ece2');
      if(v.z>=10.4){g.setLineDash([px(7),px(5)]);line(c.l,1.8*Math.max(1,k*.8),'#a3707a');g.setLineDash([])}
      if(edge){g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='destination-in';for(const[a,b,h]of[[x0,x1,1],[y0,y1,0]]){const q=h?g.createLinearGradient(a,0,b,0):g.createLinearGradient(0,a,0,b);q.addColorStop(0,'#0000');q.addColorStop(.1,'#000');q.addColorStop(.9,'#000');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,W,H)}g=G0;g.setTransform(1,0,0,1,0,0);g.globalAlpha=Math.min(1,(v.z-8.2)/.9);g.drawImage(c2,0,0)}g.globalAlpha=1}
    labels(g,s,m)}
  function labels(g,s,m){g.setTransform(dpr,0,0,dpr,0,0);const used=[];for(const q of groups)if(q.sx!=null)used.push([q.sx-34,q.sy-22,q.sx+34,q.sy+22]);const free=(a,b,c,d)=>{if(a<2||c>W-2||b<(o.labelTop||2)||d>H-2)return false;for(const u of used)if(a<u[2]&&c>u[0]&&b<u[3]&&d>u[1])return false;used.push([a,b,c,d]);return true};
    g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const put=(t,x,y,font,col,h)=>{g.font=font;const w=g.measureText(t).width/2+5;if(!free(x-w,y-h,x+w,y+h))return;g.strokeStyle='rgba(243,241,238,.92)';g.lineWidth=3.5;g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y)};
    if(v.z>=8.2)for(const c of cities.values()){if(!c)continue;const f=s/(K*10),tx=(c.ox-v.x)*s+m[0],ty=(c.oy-v.y)*s+m[1];
      for(const[n,x,y,r]of c.n){if(v.z<(r===0?8.4:r===1?9.6:r===2?10.6:12.6))continue;put(n,x*f+tx,y*f+ty,r===0?'650 17px Sans':r===1?'600 14px Sans':'550 13px Sans',r<2?'#2b2624':'#5d5651',9)}
      if(v.z>=12.2)for(const[n,x,y]of c.st){const a=x*f+tx,b=y*f+ty;if(a<0||b<0||a>W||b>H)continue;g.fillStyle='#fff';g.strokeStyle='#8a4a55';g.lineWidth=2;g.beginPath();g.arc(a,b,4,0,7);g.fill();g.stroke();if(v.z>=12.9)put(n,a,b+14,'500 12px Sans','#7b3f4a',8)}
      if(v.z>=12.6){const seen={};for(const e of c.names){const a=e.x*f+tx,b=e.y*f+ty;if(a<0||b<0||a>W||b>H||e.L*f<46)continue;if((seen[e.n]||[]).some(p=>Math.hypot(p[0]-a,p[1]-b)<340))continue;g.font='500 11.5px Sans';const w=g.measureText(e.n).width;if(w>e.L*f*2.2+30)continue;const an=e.a>Math.PI/2?e.a-Math.PI:e.a<-Math.PI/2?e.a+Math.PI:e.a,q=Math.abs(Math.cos(an))*w/2+8,r=Math.abs(Math.sin(an))*w/2+8;if(!free(a-q,b-r,a+q,b+r))continue;(seen[e.n]??=[]).push([a,b]);g.save();g.translate(a,b);g.rotate(an);g.strokeStyle='#fff';g.lineWidth=3;g.strokeText(e.n,0,0);g.fillStyle='#746c66';g.fillText(e.n,0,0);g.restore()}}}}
  /* pins: nearby ones join into one pin with a count */
  function group(){const s=S(),out=[];for(const p of pins){let g=null;for(const q of out)if(!p.city&&!q.city&&Math.abs(q.x-p.x)*s<70&&Math.abs(q.y-p.y)*s<36){g=q;break}if(g){g.items.push(p);const n=g.items.length;g.x+=(p.x-g.x)/n;g.y+=(p.y-g.y)/n}else out.push({x:p.x,y:p.y,items:[p],city:p.city})}
    const key=g=>g.items.map(p=>p.id).join();const old=new Map(groups.map(g=>[key(g),g]));lay.replaceChildren();groups=out.map(g=>{const e=old.get(key(g))?.el||make(g);e._g=g;g.el=e;lay.append(e);return g});mark()}
  function make(g){const b=document.createElement('button'),n=g.items.length,p=g.items[0];b.className='pin'+(p.city?' pc':n>1?' pn':'')+(n===1&&p.soft?' soft':'');
    if(p.city){b.style.setProperty('--r',p.r+'px');b.innerHTML='<i></i><span></span>';b.lastChild.textContent=p.label;if(p.left)b.classList.add('lf');if(p.below)b.classList.add('bw');const s=document.createElement('em');s.textContent=p.n;b.lastChild.append(s);b.setAttribute('aria-label',p.label+', '+p.n+' events')}else{b.textContent=n>1?n+' events':p.label;b.setAttribute('aria-label',n>1?n+' events here':p.aria||p.label)}
    b.addEventListener('click',()=>{if(moved)return;const q=b._g;if(q.items[0].city)return o.onCity?.(q.items[0].id);const same=q.items.every(i=>Math.abs(i.x-q.x)*S(MAX)<30&&Math.abs(i.y-q.y)*S(MAX)<30);if(q.items.length>1&&!same&&v.z<MAX-.2)fit(q.items.map(i=>[i.x,i.y]),MAX);else o.onPin?.(q.items.map(i=>i.id))});return b}
  function place(){for(const g of groups){const[a,b]=scr(g.x,g.y);g.sx=a;g.sy=b;const off=a<-90||b<-60||a>W+90||b>H+60;g.el.style.display=off?'none':'';if(!off)g.el.style.transform=`translate(${a.toFixed(1)}px,${b.toFixed(1)}px)`}}
  function mark(){for(const g of groups)g.el.classList.toggle('on',hot!=null&&g.items.some(i=>i.id===hot))}
  let gz=null;function move(now){const b=Math.round(v.z*3);if(b!==gz){gz=b;group()}place();if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(!drawn)return;const f=S()/S(drawn.z),m=mid(),p=scr(drawn.x,drawn.y);cv.style.transformOrigin='0 0';cv.style.transform=`translate(${p[0]-m[0]*f}px,${p[1]-m[1]*f}px) scale(${f})`;const t=performance.now();if(now||t-late>(anim?70:110)){late=t;paint()}});clearTimeout(move.t);move.t=setTimeout(()=>{paint()},90)}
  const lim=()=>{v.z=Math.max(MIN,Math.min(MAX,v.z));v.x=Math.max(mercX(62),Math.min(mercX(100),v.x));v.y=Math.max(mercY(38),Math.min(mercY(4),v.y))};
  function fly(x,y,z,ms=1100){cancelAnimationFrame(anim);z=Math.max(MIN,Math.min(MAX,z));const a={...v},t0=performance.now(),d=Math.hypot(x-a.x,y-a.y)*S(Math.min(a.z,z)),dip=calmM?0:Math.min(2.4,Math.max(0,Math.log2(d/(W*1.1||1))));if(calmM||!W){v={x,y,z};lim();size();return}
    const go=t=>{const k=Math.min(1,(t-t0)/ms),e=k<.5?4*k*k*k:1-(-2*k+2)**3/2;v.z=a.z+(z-a.z)*e-Math.sin(Math.PI*k)*dip;/* move so the target stays steady while the zoom changes */const h=Math.abs(z-a.z)<.05?e:(1-2**(-(z-a.z)*e))/(1-2**(-(z-a.z)));v.x=a.x+(x-a.x)*h;v.y=a.y+(y-a.y)*h;move();if(k<1)anim=requestAnimationFrame(go);else{anim=0;v={x,y,z};move(1);o.onMove?.(v.z)}};anim=requestAnimationFrame(go)}
  function fit(P,mx=13.4,ms,mn=MIN,g=120){if(!P.length)return;const x=P.map(p=>p[0]),y=P.map(p=>p[1]),a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),d=Math.max(...y),w=Math.max(120,W-pad.l-pad.r-g),h=Math.max(100,H-pad.t-pad.b-110);fly((a+b)/2,(c+d)/2,Math.max(mn,Math.min(mx,Math.log2(Math.min(w/Math.max(b-a,1e-9),h/Math.max(d-c,1e-9))/256))),ms)}
  const zoom=(dz,px,py,ms)=>{const m=mid(),X=px??m[0],Y=py??m[1],z=Math.max(MIN,Math.min(MAX,v.z+dz)),wx=v.x+(X-m[0])/S(),wy=v.y+(Y-m[1])/S(),nx=wx-(X-m[0])/S(z),ny=wy-(Y-m[1])/S(z);if(ms)fly(nx,ny,z,ms);else{cancelAnimationFrame(anim);anim=0;v={x:nx,y:ny,z};lim();move();o.onMove?.(v.z)}};
  /* drag, pinch, wheel, double tap, keys */
  const P=new Map;let moved=false,vel=[0,0,0],tapT=0;
  box.addEventListener('pointerdown',e=>{if(e.button)return;const r=box.getBoundingClientRect(),k=r.width/box.clientWidth||1;cancelAnimationFrame(anim);anim=0;P.set(e.pointerId,[(e.clientX-r.left)/k,(e.clientY-r.top)/k]);moved=false;vel=[0,0,e.timeStamp];box._s=[e.clientX,e.clientY]});
  const pm=e=>{if(!P.has(e.pointerId))return;const r=box.getBoundingClientRect(),k=r.width/box.clientWidth||1,n=[(e.clientX-r.left)/k,(e.clientY-r.top)/k],p=P.get(e.pointerId);if(P.size===1){if(!moved&&Math.hypot(e.clientX-box._s[0],e.clientY-box._s[1])<5)return;if(!moved){moved=true;box.classList.add('drag')}const dx=n[0]-p[0],dy=n[1]-p[1],dt=Math.max(1,e.timeStamp-vel[2]);vel=[.7*vel[0]+.3*dx/dt,.7*vel[1]+.3*dy/dt,e.timeStamp];v.x-=dx/S();v.y-=dy/S();P.set(e.pointerId,n);lim();move()}
    else{moved=true;const q=[...P.entries()].find(x=>x[0]!==e.pointerId)[1],d0=Math.hypot(p[0]-q[0],p[1]-q[1]),d1=Math.hypot(n[0]-q[0],n[1]-q[1]);P.set(e.pointerId,n);v.x-=(n[0]-p[0])/2/S();v.y-=(n[1]-p[1])/2/S();zoom(Math.log2(d1/Math.max(1,d0)),(n[0]+q[0])/2,(n[1]+q[1])/2)}};
  const pu=e=>{if(!P.delete(e.pointerId))return;box.classList.remove('drag');if(moved&&!P.size){const sp=Math.hypot(vel[0],vel[1]);if(sp>.25&&e.timeStamp-vel[2]<60&&!calmM)fly(v.x-vel[0]*190/S(),v.y-vel[1]*190/S(),v.z,420);else paint();setTimeout(()=>moved=false,30)}else if(e.type==='pointerup'&&!e.target.closest?.('.pin')){if(e.timeStamp-tapT<320){const r=box.getBoundingClientRect(),k=r.width/box.clientWidth||1;zoom(1.2,(e.clientX-r.left)/k,(e.clientY-r.top)/k,320);tapT=0}else tapT=e.timeStamp}};
  addEventListener('pointermove',pm);addEventListener('pointerup',pu);addEventListener('pointercancel',pu);
  box.addEventListener('wheel',e=>{if(o.still)return;e.preventDefault();const r=box.getBoundingClientRect(),k=r.width/box.clientWidth||1;zoom(-e.deltaY*(e.deltaMode?.06:e.ctrlKey?.012:.0026),(e.clientX-r.left)/k,(e.clientY-r.top)/k)},{passive:false});
  box.addEventListener('keydown',e=>{const d={ArrowLeft:[-90,0],ArrowRight:[90,0],ArrowUp:[0,-90],ArrowDown:[0,90]}[e.key];if(d){e.preventDefault();fly(v.x+d[0]/S(),v.y+d[1]/S(),v.z,220)}if(e.key==='+'||e.key==='=')zoom(.8,null,null,240);if(e.key==='-')zoom(-.8,null,null,240)});
  const ro=new ResizeObserver(size);ro.observe(box);size();loadLand().then(p=>{land=p;paint()}).catch(()=>{});document.fonts?.ready.then(()=>paint());
  return{setPins(l){pins=l;gz=null;group();place();paint()},hot(id){hot=id;mark()},fit,fly,zoom:d=>zoom(d,null,null,260),pad(p){pad=p;if(W){paint();place()}},view:()=>({...v}),set(x,y,z){v={x,y,z};lim();size()},fill:(w,h)=>Math.log2(Math.max((W-pad.l-pad.r)/w,(H-pad.t-pad.b)/h)/256),onScreen(x,y){const[a,b]=scr(x,y);return a>pad.l+40&&b>pad.t+40&&a<W-pad.r-40&&b<H-pad.b-40},kill(){dead=true;ro.disconnect();removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);removeEventListener('pointercancel',pu)}}}

/* what the map shows for the current choices */
const LEFT=/Mumbai|Ahmed|Kochi|Coimb|Bang/;
const cityPins=()=>cityCount().map(([k,n])=>({id:k,city:1,x:mercX(CITY[k][1]),y:mercY(CITY[k][0]),label:cityName(k),n,r:Math.min(30,9+Math.sqrt(n)*2.6),left:LEFT.test(k),below:/Indore|Mysuru/.test(k)}));
const evPin=e=>({id:e.i,x:mercX(e.at[1]),y:mercY(e.at[0]),label:e.b?hm(mins(e.b)):st.q.day==='any'||st.q.day==='week'?dm(e.s):'All day',soft:e.at[2]===1,aria:e.n+', '+line(e)});
const cityEvents=c=>find({...st.q,city:c}).filter(e=>e.m!=='o').sort((a,b)=>(b.at?1:0)-(a.at?1:0)||(a.s||'9').localeCompare(b.s||'9')||mins(a.b||'23:59')-mins(b.b||'23:59'));
const pinned=e=>e.at&&e.at[2]!==2;
const whereOf=e=>e.at?.[2]===2?(e.v||place(e)).split(',')[0]+', outside this map':!e.at?'Exact place is on the host’s page':e.at[2]?'Shown by area':(e.v||place(e)).split(',')[0];
const dirs=e=>'https://www.google.com/maps/dir/?api=1&destination='+(e.at[2]===1&&e.v?encodeURIComponent(e.v+', '+cityName(e.c)):e.at[0]+','+e.at[1]);
/* half height and half width of each city file, in degrees */
const HALF={'Delhi NCR':[.21,.24],Mumbai:[.2,.16],Bangalore:[.16,.17],Chennai:[.16,.13],Ahmedabad:[.17,.13],Pune:[.13,.16],Hyderabad:[.13,.17],Kolkata:[.13,.13],Jaipur:[.13,.13],Kochi:[.12,.11],Coimbatore:[.11,.12],Mysuru:[.09,.09]};
const fillZ=(m,c)=>{const[h,w]=HALF[c]||[.1,.1],a=CITY[c][0];return m.fill(w*2/360,mercY(a-h)-mercY(a+h))};
const cityView=(m,c)=>[mercX(CITY[c][1]),mercY(CITY[c][0]),fillZ(m,c)-.1];
const showCity=(m,c,l,ms=1500)=>{const p=l.filter(pinned).map(e=>[mercX(e.at[1]),mercY(e.at[0])]);if(p.length)m.fit(p,13.2,ms,fillZ(m,c)-.75);else m.fly(...cityView(m,c),ms)};
const showIndia=(m,ms,g)=>m.fit(Object.values(CITY).map(c=>[mercX(c[1]),mercY(c[0])]),6,ms,3.6,g);
