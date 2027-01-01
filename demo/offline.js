/* Portfolio copy only. 1: the saved listings are from 31 December 2026, so the clock starts there. 2: lets the demo open without a server. */
{const R=Date,off=R.now()-R.parse('2026-12-31T11:31:00Z');
window.Date=class extends R{constructor(...a){a.length?super(...a):super(R.now()-off)}static now(){return R.now()-off}};
if(location.protocol==='file:'){window.fetch=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='offline/'+String(u).replace('/','_')+'.js';s.onload=()=>ok({ok:true,json:async()=>structuredClone(window.__off[u])});s.onerror=no;document.head.append(s)})}}
