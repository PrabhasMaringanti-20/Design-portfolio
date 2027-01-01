/* THE POSTER MAKER. The same name and number always draw the same poster.
   PAL = the colour pairs [paper, ink]. Add a pair to add a colour button.
   ART = the ten patterns. */
const Poster=(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
const ital=n=>{const w=n.split(' ');if(w.length<2)return esc(n);const l=w.pop();return esc(w.join(' '))+' <i>'+esc(l)+'</i>'};
const fsize=n=>{const L=Math.max(...n.split(' ').map(w=>w.length)),t=n.length;return Math.min(t<13?16.500:t<22?13.500:t<32?11.500:10,132/Math.max(L,6)).toFixed(1)};
const draw=e=>{const p=PAL[e.pal],r=rnd(e.i*97+11);for(let i=0;i<3;i++)r();
 return `<span class="po" style="--pb:${p[0]};--pf:${p[1]};--fs:${fsize(e.n)}"><svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${ART[e.art](r)}</svg><span class="pt">${ital(e.n)}</span><small><span>${esc(e.l)}</span><span>${esc(e.r)}</span></small></span>`};
return{draw,PAL,ART}})();
