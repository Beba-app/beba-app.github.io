// A day with Leo (made up): hours go by as the page scrolls.
{
const $=(s,e=document)=>e.querySelector(s),root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const WAKE=7+1/6,BED=20.5,MORNING=24+WAKE,NEXT=14.25;
const STEPS=[7.8,9.1,10.7,13.53,17.4,23.27];           // hour each text is shown at
const NAPS=[[10,11+5/60],[NEXT,15.5]];
const ICON={ // Tabler Icons, MIT License, Copyright (c) 2020-2026 Paweł Kuna; nursing is Beba's own
sun:'M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 12h1m8-9v1m8 8h1m-9 8v1m-6.4-15.4l.7.7m12.1-.7l-.7.7m0 11.4l.7.7m-12.1-.7l-.7.7',
nap:'M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1-8.313-12.454l0 .008',
bed:'M4 12h6l-6 8h6M14 4h6l-6 8h6',
bottle:'M5 10h14M12 2v2M12 4a5 5 0 0 1 5 5v11a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-11a5 5 0 0 1 5-5',
nursing:'M9.2 5.2a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0-5.6 0M4 20.5v-3a8 7 0 0 1 16 0v3M7.6 15.3a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0-3.8 0M8 20.5h4.5a3.8 3.8 0 0 0 3.7-3.8',
solids:'M19 3v12h-5c-.023-3.681.184-7.406 5-12m0 12v6h-1v-3m-10-14v17m-3-17v3a3 3 0 1 0 6 0v-3',
diaper:'M3 8.323c0-.579 0-.868.044-1.11a2.7 2.7 0 0 1 2.17-2.169c.239-.044.529-.044 1.109-.044h11.353c.579 0 .868 0 1.11.044a2.7 2.7 0 0 1 2.169 2.17c.044.24.044.53.044 1.11v2.676a9 9 0 0 1-18 0l.001-2.677M17 9h4M3 9h4M14.25 19.7v-1.4a6.3 6.3 0 0 1 6.3-6.3M9.75 19.7v-1.4a6.3 6.3 0 0 0-6.3-6.3',
waking:'M7 18a4.6 4.4 0 0 1 0-9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-1M13 14l-2 4l3 0l-2 4',
bath:'M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1M6 12v-7a2 2 0 0 1 2-2h3v2.25M4 21l1-1.5M20 21l-1-1.5'};
const COLOR={sun:'#b9501c',bed:'#b9501c',nap:'#5b54d6',bottle:'#1f7f58',nursing:'#1f7f58',solids:'#1f7f58',diaper:'#c0219a',bath:'#1b7fae',waking:'#c8452c'};
// Day and night, like the app's quick buttons
const DAY={bottle:'Biberón',nursing:'Pecho',solids:'Sólidos',diaper:'Pañal',bath:'Baño'};
const NIGHT={bottle:'Biberón',nursing:'Pecho',diaper:'Pañal',waking:'Despertar',sun:'Buenos días'};
const events=[['bath',-4.5],['nursing',5.9],['bottle',7+40/60],['diaper',9],['solids',12.5],['nursing',13.1],['diaper',15.7],['solids',17.1],['bath',19.6],['bottle',20.1]].map(([k,t])=>({k,t}));

const icon=(k,w=1.8)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[k]}"/></svg>`;
const clock=h=>{const m=Math.round(h*60)%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const span=(h,s='m')=>{const m=Math.max(0,Math.round(h*60));return m<60?m+' min':(m/60|0)+'h '+m%60+s};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),css=c=>`rgb(${c.map(Math.round)})`;
const lum=c=>c.map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
const frames=a=>a.map(([h,t,b])=>[h,hex(t),hex(b)]);
const PAGE=frames([[6,'#4d4a86','#e59a86'],[7.2,'#a3bfe2','#ffdcbd'],[9.5,'#9cc9e8','#f1f8fc'],[15,'#93c4e6','#eef6fa'],[17.6,'#a9bfe0','#ffdfb5'],[18.8,'#6f6aa8','#f2a081'],[20,'#2a2a62','#8d5378'],[21.5,'#101436','#262d62'],[31,'#101436','#262d62']]);
const APP=frames([[6,'#3a2858','#b87858'],[7,'#5878a8','#ddc49a'],[9,'#4a80aa','#d0e4f0'],[12,'#3a70a0','#ccdfee'],[15,'#3c78a8','#d0e4ee'],[17.5,'#3a4a80','#d4b87a'],[18.5,'#2a1e50','#b06848'],[19.5,'#1a1038','#803848'],[21,'#0e0c24','#1a1230'],[31,'#0b0a1e','#13112a']]);
const sky=(f,h)=>{let i=0;while(i<f.length-2&&f[i+1][0]<=h)i++;const t=Math.min(1,Math.max(0,(h-f[i][0])/(f[i+1][0]-f[i][0])));return[mix(f[i][1],f[i+1][1],t),mix(f[i][2],f[i+1][2],t)]};

// Ring, with the app's measurements: 300 degrees, open at the bottom
const at=(f,r=130)=>{const a=(120+300*f)*Math.PI/180;return[160+r*Math.cos(a),150+r*Math.sin(a)]};
const arc=(a,b)=>{b=Math.max(b,a+.0005);const[x,y]=at(a),[u,v]=at(b);return`M${x} ${y}A130 130 0 ${(b-a)*300>180?1:0} 1 ${u} ${v}`};
const dayF=h=>(h-WAKE)/(BED-WAKE),nightF=h=>(h-BED)/(MORNING-BED);
const marker=(k,f,o={})=>{const[x,y]=at(f,o.r);return`<g transform="translate(${x} ${y})"><g class="mk ${o.on?'on':''}" ${o.id??''}><circle r="15" fill="${o.dark?'#14172a':'#fff'}" stroke="${o.dark?'#f9a475':COLOR[k]}" stroke-width="1.8" ${o.soon?'stroke-dasharray="3.5 3"':''}/><path transform="translate(-8.5 -8.5) scale(.71)" d="${ICON[k]}" fill="none" stroke="${o.dark?'#f9a475':COLOR[k]}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></g>`};
const ends=(a,b)=>`<text x="${at(0)[0]}" y="294">${a}</text><text x="${at(1)[0]}" y="294">${b}</text>`;
const svg=$('.ring svg');
svg.innerHTML=`<g class="cyc" id="dia"><path d="${arc(0,1)}" stroke="#ffffff73" stroke-width="20" fill="none" stroke-linecap="round"/><path id="paso" stroke="#ffc27a" stroke-opacity=".9" stroke-width="20" fill="none" stroke-linecap="round"/>${NAPS.map((n,i)=>`<path id="siesta${i}" stroke="#6a62d9" stroke-width="20" fill="none" stroke-linecap="round"/>`).join('')}<circle id="ahora" r="7" fill="#fff" stroke="#f4a47c" stroke-width="5"/><g id="marcas">${marker('sun',0,{on:1})}${marker('bed',1,{on:1,soon:1})}${NAPS.map((n,i)=>marker('nap',dayF((n[0]+n[1])/2),{id:`data-nap="${i}"`,soon:i})).join('')}${events.map((e,i)=>marker(e.k,dayF(e.t),{id:`data-i="${i}"`})).join('')}</g>${ends('07:10','20:30')}</g>
<g class="cyc" id="noche"><path d="${arc(0,1)}" stroke="#39407a" stroke-opacity=".75" stroke-width="20" fill="none" stroke-linecap="round"/><path id="pasoN" stroke="#7d86dd" stroke-width="20" fill="none" stroke-linecap="round"/><circle id="ahoraN" r="7" fill="#fff" stroke="#a9b0f5" stroke-width="5"/>${marker('bed',0,{on:1,dark:1})}${marker('sun',1,{on:1,dark:1,soon:1})}<g id="marcasN"></g>${ends('20:30','07:10')}</g>`;
const buttons=list=>$('.btns').innerHTML=Object.entries(list).map(([k,n])=>`<button type="button" data-k="${k}" style="--c:${COLOR[k]}"><i>${icon(k,1.5)}</i><b>${n}</b><small></small></button>`).join('');

let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
$('.stars').innerHTML=Array.from({length:90},()=>{const s=1+rnd()*2;return`<i style="left:${rnd()*100}%;top:${rnd()*100}%;width:${s}px;height:${s}px;animation-delay:${-rnd()*9}s"></i>`}).join('');
$('.clouds').innerHTML=[[4,62,300,.8],[58,12,230,.65],[74,70,340,.85],[33,30,150,.5]].map(([x,y,w,o],i)=>`<svg class="cloud" viewBox="0 0 200 84" style="left:${x}%;top:${y}%;width:clamp(${w*.5}px,${w/12}vw,${w}px);opacity:${o};animation-delay:${-i*17}s"><path d="M34 84a30 30 0 0 1-4-60 34 34 0 0 1 20 3 44 44 0 0 1 82-7 30 30 0 0 1 38 22 21 21 0 0 1-4 42Z"/></svg>`).join('');

const words=[...document.querySelectorAll('.words>*')],mid=$('.mid').children,stage=$('.stage'),skyEl=$('.sky'),sun=$('.sun'),moon=$('.moon');
const day=$('.day'),header=$('header'),cue=$('.cue');
let hour=0,tried=false,shown;
const draw=(h,step)=>{
 hour=h;
 const night=h>=BED,nap=NAPS.findIndex(n=>h>=n[0]&&h<n[1]),[pt,pb]=sky(PAGE,h),[at0,ab]=sky(APP,h),set=(k,v)=>root.style.setProperty(k,v);
 const light=lum(mix(pt,pb,.35))<.19,appLight=lum(mix(at0,ab,.45))<.24,dark=Math.min(1,Math.max(0,(h-19)/2));
 set('--top',css(pt));set('--bottom',css(pb));set('--atop',css(at0));set('--abottom',css(ab));set('--dark',dark);
 set('--ink',light?'#fbfaff':'#14203a');set('--cue',light?'#14203a':'#fff');set('--app',appLight?'#fff':'#1f2333');
 const glassLight=innerWidth<=820?light:appLight;set('--glass',glassLight?'#14172a66':'#ffffff8c');
 stage.classList.toggle('dusk',h>19);
 const list=night?NIGHT:DAY;if(shown!==list){shown=list;buttons(list)}
 // The sun crosses the sky; then Beba's moon rises
 const wide=innerWidth>820,path=f=>wide?[innerWidth*(.44+.5*f),innerHeight*(.98-.9*Math.sin(Math.PI*f))]:[innerWidth*(.02+.84*f),innerHeight*(.75-.4*Math.sin(Math.PI*f))];
 const sf=(h-6.2)/13.4,[sx,sy]=path(sf);sun.style.transform=`translate(${sx}px,${sy}px)`;sun.style.opacity=Math.max(0,Math.min(.9,(19.6-h)*2));
 const rest=scrollY>day.offsetTop+day.offsetHeight-$('.pin').offsetHeight+2;header.classList.toggle('gone',rest);
 moon.style.transform=`translate(${innerWidth*.3}px,${innerHeight*(.5-.38*dark)}px)`;moon.style.opacity=wide&&!rest?dark*.95:0;
 // Ring
 $('#dia').style.opacity=night?0:1;$('#noche').style.opacity=night?1:0;
 if(night){$('#pasoN').setAttribute('d',arc(0,nightF(h)));const[x,y]=at(nightF(h));$('#ahoraN').setAttribute('transform',`translate(${x} ${y})`)}
 else{
  const f=Math.max(0,dayF(h)),[x,y]=at(f);$('#paso').setAttribute('d',arc(0,f));$('#ahora').setAttribute('transform',`translate(${x} ${y})`);
  NAPS.forEach((n,i)=>{const p=$('#siesta'+i),known=i===0,ahead=h<n[0];p.style.display=ahead&&(i===1&&h<11.1)?'none':'';p.style.opacity=ahead?.45:1;p.setAttribute('d',arc(dayF(n[0]),dayF(ahead?n[1]:Math.min(h,n[1]))));
   const m=$(`[data-nap="${i}"]`);m.classList.toggle('on',known||h>=11.1);$('circle',m).setAttribute('stroke-dasharray',ahead?'3.5 3':'none')});
  $('#marcas').querySelectorAll('[data-i]').forEach(g=>{const e=events[g.dataset.i];g.classList.toggle('on',e.t>=WAKE&&h>=e.t)});
 }
 const ended=NAPS.filter(n=>h>=n[1]).pop(),awake=h-(ended?ended[1]:WAKE),next=NAPS.find(n=>h<n[0]),mins=x=>Math.round(x*60)/60;
 const t=night?['Durmiendo',span(h-BED),'Despertará entre 06:55 y 07:25','']
 :nap>=0?['Durmiendo',span(h-NAPS[nap][0]),`Hasta las ${clock(NAPS[nap][1])} aprox.`,`Quedan unos ${span(NAPS[nap][1]-h)}`]
 :[next?'Próxima siesta en':'Hora de dormir en',span((next?next[0]:BED)-mins(h)),`entre ${clock((next?next[0]:BED)-.25)} y ${clock((next?next[0]:BED)+.25)}`,`Lleva despierto ${span(awake)}`];
 t.forEach((v,i)=>{if(mid[i].textContent!==v)mid[i].textContent=v});
 $('.bar time').textContent=clock(h);
 document.querySelectorAll('.btns button').forEach(b=>{const last=Math.max(...events.filter(e=>e.k===b.dataset.k&&e.t<=h+.001).map(e=>e.t));$('small',b).textContent=h-last<.02?'ahora':last===-Infinity?'–':span(h-last)});
 $('.nap u').style.width=Math.min(1,Math.max(0,(h-10)/(65/60)))*100+'%';
 cue.classList.toggle('full',step<.3);
 const near=i=>Math.abs(step-i)<.36;
 stage.classList.toggle('show-nap',near(2));stage.classList.toggle('show-ask',near(4));stage.classList.toggle('try-on',near(1)&&!tried);
 words.forEach((w,i)=>{const d=step-i,o=Math.max(0,Math.min(1,(.46-Math.abs(d))/.12));w.style.opacity=o;w.style.visibility=o?'visible':'hidden';w.style.transform=`translateY(${-d*60}px)`});
};
const last=STEPS.length-1;
const pin=$('.pin'),track=()=>day.offsetHeight-pin.offsetHeight;
const place=()=>{const p=Math.min(1,Math.max(0,(scrollY-day.offsetTop)/track()))*last,i=Math.min(last-1,p|0),f=p-i;
 const e=Math.max(0,Math.min(1,(f-.22)/.56)),ease=e*e*(3-2*e);return[STEPS[i]+(STEPS[i+1]-STEPS[i])*ease,p]};
let queued=false,rising=!still&&scrollY<40;
const update=()=>{queued=false;if(!rising)draw(...place())};
const ask=()=>{rising=false;if(!queued){queued=true;requestAnimationFrame(update)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
if(rising){const t0=performance.now(),rise=t=>{if(!rising)return;const p=Math.min(1,Math.max(0,(t-t0)/2200)),e=1-(1-p)**3;draw(WAKE+(STEPS[0]-WAKE)*e,0);p<1?requestAnimationFrame(rise):rising=false};draw(WAKE,0);requestAnimationFrame(rise)}else update();

// The arrow goes to the next moment and, once the day ends, to what follows
const go=i=>scrollTo({top:day.offsetTop+(i>last?day.offsetHeight:track()*i/last),behavior:still?'auto':'smooth'});
cue.addEventListener('click',()=>go(Math.floor(place()[1]+.05)+1));
// On touch screens any swipe over the day, short or slow, moves exactly one moment.
// CSS scroll snapping takes care of coming back up from the rest of the page
{let y=null,x=0,to=0,when=0;day.style.touchAction='pan-x pinch-zoom';
 day.addEventListener('touchstart',e=>{y=e.touches.length===1?e.touches[0].clientY:null;x=e.touches[0].clientX},{passive:true});
 day.addEventListener('touchmove',e=>{if(y===null)return;if(e.touches.length>1){y=null;return}const d=y-e.touches[0].clientY;
  if(Math.abs(d)<24||Math.abs(d)<Math.abs(x-e.touches[0].clientX))return;y=null;
  const now=performance.now(),next=(now-when<500?to:Math.round(place()[1]))+Math.sign(d);if(next<0||next>last+1)return;to=next;when=now;go(to)},{passive:true})}
// With a mouse or keyboard, finish the move in the direction it was going
if(!matchMedia('(pointer:coarse)').matches){let from=scrollY,timer;
 addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(()=>{const at=(scrollY-day.offsetTop)/track()*last,down=scrollY>from;from=scrollY;
  if(at>last+.02||Math.abs(at-Math.round(at))<.01)return;go(down?Math.ceil(at-.06):Math.floor(at+.06))},150)},{passive:true})}

// Logging works: it shows on the ring at the page's current hour
$('.btns').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;tried=true;const k=b.dataset.k,night=hour>=BED;
 if(k==='sun'){$('.dawn').scrollIntoView({behavior:still?'auto':'smooth',block:'end'});return}
 events.push({k,t:hour});
 {const clash=events.slice(0,-1).some(e=>Math.abs(e.t-hour)<(night?.4:.55));const tmp=document.createElementNS('http://www.w3.org/2000/svg','g');tmp.innerHTML=marker(k,(night?nightF:dayF)(hour),{on:night,dark:night,id:`data-i="${events.length-1}"`,r:clash?164:130});$(night?'#marcasN':'#marcas').append(tmp);tmp.getBoundingClientRect()}
 b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');$('[role=status]').textContent=`${shown[k]}, apuntado a las ${clock(hour)}`;draw(...place())});

// Two months of nights, made up. Each digit is that night's wakings
const MONTHS=[['Noviembre',6,'221212312120212213121212112221'],['Diciembre',1,'2110211011201001010010100100100']];
$('.months').innerHTML=MONTHS.map(([name,off,n])=>`<div><h3>${name}</h3><div class="grid">${'<b></b>'.repeat(off)}${[...n].map((w,i)=>`<i class="${w==='0'?'full':''}" style="--n:${w*6}px;--d:${i}"></i>`).join('')}</div></div>`).join('')+'<p>Las lunas llenas son noches del tirón. Cada punto, un despertar. Datos de ejemplo.</p>';
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{threshold:.25});
document.querySelectorAll('.months,.cards').forEach(e=>seen.observe(e));
}
