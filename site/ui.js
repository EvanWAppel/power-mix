import { T, REF, S, MAX, LU, SF, SQMI, LIM, EGS, ENV } from './data.js';
import { PL, ET, CT, IM, NM, GP, GL } from './content.js';
import { B, FP, mid, total, ix, land, landAll, LP, move, model, eco } from './model.js';
import { money, range, num, sg, pts, list, like, sq, sqs, usr } from './format.js';
// DOM glue. Calls into model.js and format.js are type-checked for arity and for values
// the code computes itself. Element lookups are untyped, so a value read from the DOM
// (an input's .value, an event) is not checked; the golden test covers what renders.
/** @param {string} i @returns {any} */
const $=i=>document.getElementById(i);
const RN=Object.fromEntries(REF.map((x,i)=>[x[0],i+1])),esc=t=>t.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
// [[key]] or [[key,key]] in any text becomes numbered links to the reference list
const cite=t=>t.replace(/\[\[([\w,]+)\]\]/g,(m,k)=>`<sup class="c">${k.split(',').map(x=>`<a href="#ref-${RN[x]}" title="${esc(REF[RN[x]-1][1])}" aria-label="Source ${RN[x]}">${RN[x]}</a>`).join(', ')}</sup>`);
for(const e of document.querySelectorAll('.ct'))e.innerHTML=cite(e.innerHTML);
$('refs').innerHTML=REF.map((x,i)=>`<li id="ref-${i+1}"><a href="${esc(x[2])}">${esc(x[1])}</a></li>`).join('');
let v=[...B],hist=[],firm=true;
const BASE=model(B,true,false);



let space=false;


// radar
const svg=$('radar'),calm=matchMedia('(prefers-reduced-motion:reduce)');let G={},on=-1;
// Each source owns a facet of the shape: the kite between the center, its handle and the
// midpoints of the two edges beside it. Two halves, so one can be shaded.
svg.innerHTML=`<g id="rings"></g><g id="spk"></g><g id="now">${S.map(s=>`<g data-s="${s.id}"><polygon></polygon><polygon></polygon></g>`).join('')}</g><g id="was"><polygon></polygon><polygon></polygon></g><g id="lm"></g><g id="rl"></g><g id="hub" aria-hidden="true"><polygon></polygon><text text-anchor="middle"></text></g><g id="lb"></g>`+
 S.map((s,i)=>`<g class="h" id="h-${s.id}" data-s="${s.id}" data-i="${i}" tabindex="0" role="slider" aria-label="${s.n}, percent of 2025 power" aria-valuemin="0" aria-valuemax="${MAX}"><circle class="hit" r="24"></circle><circle class="dot" r="9"></circle></g>`).join('');
const ang=i=>(-112.5+i*45)*Math.PI/180,HUB=.17;
const rad=p=>G.R*(HUB+(1-HUB)*Math.sqrt(p/MAX)),pt=(i,r)=>[G.x+r*Math.cos(ang(i)),G.y+r*Math.sin(ang(i))];
const xy=p=>p.map(n=>n.toFixed(1)).join();
const poly=f=>S.map((s,i)=>pt(i,f(i)).map(n=>n.toFixed(1)).join()).join(' ');
function size(){cancelAnimationFrame(raf);raf=0;at=[...v];const w=svg.clientWidth;if(!w)return;const m=w<400?68:w<480?76:112,R=Math.min((w/2-m)/.924,300);
 G={w,R,x:w/2,y:R+52,H:2*R+104};svg.setAttribute('height',G.H);svg.setAttribute('viewBox',`0 0 ${w} ${G.H}`);
 const RG=[0,5,15,30,50,75];
 $('rings').innerHTML=RG.map(p=>`<polygon points="${poly(()=>rad(p))}"></polygon>`).reverse().join('');
 $('spk').innerHTML=S.map((s,i)=>{const a=pt(i,rad(0)),b=pt(i,R);return`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"></line>`}).join('');
 $('rl').innerHTML=RG.slice(R<150?2:1).map(p=>{const y=G.y+rad(p)*Math.cos(Math.PI/8);return`<text class="rg" x="${G.x}" y="${y-4}" text-anchor="middle">${p}%</text>`}).join('');
 $('lm').innerHTML=S.map((s,i)=>{if(!LIM[s.id])return'';const[x,y]=pt(i,rad(LP(s.id))),a=ang(i)+Math.PI/2,k=13;return`<line x1="${x-k*Math.cos(a)}" y1="${y-k*Math.sin(a)}" x2="${x+k*Math.cos(a)}" y2="${y+k*Math.sin(a)}"><title>Rough US limit for ${s.n.toLowerCase()}: ${LP(s.id).toFixed(0)}%</title></line>`}).join('');
 for(const p of $('was').children)p.setAttribute('points',poly(i=>rad(B[i])));
 const hub=$('hub').children;hub[0].setAttribute('points',poly(()=>rad(0)));hub[1].setAttribute('x',G.x);hub[1].setAttribute('y',G.y+(R<200?4:6));hub[1].style.fontSize=R<200?'12px':'18px';
 radar()}
// Geometry follows `at`, which glides to v when a button changes the mix and tracks it exactly on a drag.
let at=[...B],raf=0;
function shape(){const m=S.map((s,i)=>pt(i,rad(at[i]))),n=S.length,o=[G.x,G.y],half=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 [...$('now').children].forEach((g,i)=>{const p=m[i];[m[(i+n-1)%n],m[(i+1)%n]].forEach((q,k)=>g.children[k].setAttribute('points',[o,half(p,q),p].map(xy).join(' ')))});
 S.forEach((s,i)=>$('h-'+s.id).setAttribute('transform',`translate(${xy(m[i])})`))}
function glide(){cancelAnimationFrame(raf);raf=0;const from=[...at],to=[...v];
 if(on>=0||calm.matches||from.every((x,i)=>Math.abs(x-to[i])<1.5)){at=to;return shape()}
 let t0=0;const tick=t=>{t0||=t;const k=Math.min(1,(t-t0)/420),e=1-(1-k)**3;at=from.map((x,i)=>x+(to[i]-x)*e);shape();raf=k<1?requestAnimationFrame(tick):0};raf=requestAnimationFrame(tick)}
function radar(){if(!G.R)return;glide();$('hub').lastChild.textContent=$('s1').textContent;
 $('lb').innerHTML=S.map((s,i)=>{const c=Math.cos(ang(i)),q=Math.sin(ang(i)),top=Math.abs(q)>.8,[x0,y]=pt(i,G.R+(top?14:12)),x=x0+(top&&G.w<=480?(c>0?20:-20):0),d=v[i]-B[i],an=top?'middle':c>0?'start':'end',
  y0=top?(q<0?y-20:y+14):y-4,ch=Math.abs(d)>=.05?` (${sg(d)})`:'';
  return`<text class="nm" x="${x}" y="${y0}" text-anchor="${an}">${s.n}</text><text x="${x}" y="${y0+18}" text-anchor="${an}">${v[i].toFixed(1)}%${top||G.w>480?ch:''}</text>${!top&&G.w<=480&&ch?`<text class="rg" x="${x}" y="${y0+35}" text-anchor="${an}">${sg(d)}</text>`:''}`}).join('');
 S.forEach((s,i)=>{const h=$('h-'+s.id);h.setAttribute('aria-valuenow',v[i].toFixed(1));h.setAttribute('aria-valuetext',`${v[i].toFixed(1)}%, was ${B[i].toFixed(1)}% in 2025`)})}

// state
const push=()=>{hist.push([...v]);if(hist.length>60)hist.shift()};
function set(i,p,snap){p=Math.max(0,Math.min(MAX,p));
 if(snap){const full=100-(total(v)-v[i]);if(Math.abs(p-B[i])<.35)p=B[i];else if(Math.abs(p-full)<.6&&full>=0&&full<=MAX)p=full}
 v[i]=p;draw()}
const step=(i,d)=>{push();let p=v[i]+d;if((v[i]-B[i])*(p-B[i])<-1e-9||Math.abs(p-B[i])<.02)p=B[i];set(i,p)};
// Pointer distance from the center along arm i, in px. grip is how far off its handle a press
// landed when it caught the handle mid-glide, so the first move doesn't jump the value.
let grip=0;const reach=(e,i)=>{const b=svg.getBoundingClientRect();return(e.clientX-b.left-G.x)*Math.cos(ang(i))+(e.clientY-b.top-G.y)*Math.sin(ang(i))};
svg.addEventListener('pointerdown',e=>{const h=e.target.closest('.h');if(!h)return;on=+h.dataset.i;grip=raf?reach(e,on)-rad(v[on]):0;if(raf)glide();push();h.classList.add('on');h.focus({focusVisible:false,preventScroll:true});svg.setPointerCapture(e.pointerId);e.preventDefault()});
svg.addEventListener('pointermove',e=>{if(on<0)return;const r=reach(e,on)-grip,u=Math.max(0,(r/G.R-HUB)/(1-HUB));set(on,u*u*MAX,true)});
for(const t of['pointerup','pointercancel'])svg.addEventListener(t,()=>{if(on<0)return;$('h-'+S[on].id).classList.remove('on');on=-1;
 const l=hist.at(-1);if(l&&l.every((x,i)=>x===v[i])){hist.pop();draw()}});
svg.addEventListener('keydown',e=>{const h=e.target.closest('.h');if(!h)return;const i=+h.dataset.i,k={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:5,PageDown:-5}[e.key];
 if(k){step(i,k);e.preventDefault()}else if(e.key==='Home'){push();set(i,0);e.preventDefault()}});

/** @type {[string, () => number[]][]} */
const PRE=[['Replace coal with gas',()=>move('coal',1,{gas:1})],['Replace coal with wind and solar',()=>move('coal',1,{wind:.5,solar:.5})],['Move half of gas to nuclear',()=>move('gas',.5,{nuclear:1})]];
$('pre').innerHTML=PRE.map((p,i)=>`<button id="p${i}" data-i="${i}">${p[0]}</button>`).join('');
$('pre').onclick=e=>{const b=e.target.closest('button');if(b){push();v=PRE[b.dataset.i][1]();draw()}};
$('undo').onclick=()=>{if(hist.length){v=hist.pop();draw()}};
$('reset').onclick=()=>{push();v=[...B];draw()};
$('firm').onchange=e=>{firm=e.target.checked;draw()};
$('gap').onchange=e=>{space=e.target.checked;draw()};
$('lands').innerHTML=S.map(s=>`<div class="lr" id="l-${s.id}" data-s="${s.id}"><span>${s.n}</span><span class="bar"><i></i><u></u></span><span class="v"></span></div>`).join('');


const dl=p=>cite(`<dl>${p.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`);
const tri=a=>`<div class="tri">${a.map(([b,n,t])=>`<div><b>${cite(b)}</b><span class="n">${n}</span><small class="sm">${t}</small></div>`).join('')}</div>`;
const envArt=id=>{const m=820,e=ENV[id],q=LU[id][0]*SF/1e6;return`<h4>Lifetime emissions, grams of CO₂ equivalent per kWh${cite('[[ipcc]]')}</h4><div class="cmp">${S.map(s=>/** @type {[import('./data.js').Source, number]} */ ([s,ENV[s.id][0]])).sort((a,b)=>b[1]-a[1]).map(([s,x])=>`<div class="${s.id===id?'on':''}"><span>${s.n}</span><span class="b"><i class="c1" style="width:${x/m*100}%"></i></span><span class="v">${x}</span></div>`).join('')}</div>`
 +tri([['Water used[[water]]',e[1],'gallons per MWh'],['Land used[[land]]',q<10?q.toFixed(1):Math.round(q),'sq ft for each MWh a year'],['Deaths'+(e[2]===null?'':'[[owid]]'),e[2]??'No figure',e[2]===null?'too little data to compare':'per TWh, accidents and air pollution']])};
const ecoArt=id=>{const m=Math.max(...eco.map(e=>e.t)),o=S[ix(id)];return`<h4>Cost of power from a new plant, dollars per MWh${cite('[[laz,aeo,price,heat,opex]]')}</h4><div class="key"><span><i class="c1"></i>Building it</span><span><i class="c2"></i>Fuel</span><span><i class="c3"></i>Upkeep</span></div><div class="cmp">${[...eco].sort((a,b)=>b.t-a.t).map(e=>`<div class="${e.id===id?'on':''}"><span>${e.n}</span><span class="b" title="Building $${Math.round(e.b)}, fuel $${Math.round(e.f)}, upkeep $${Math.round(e.u)}">${[e.b,e.f,e.u].map((x,i)=>x?`<i class="c${i+1}" style="width:${x/m*100}%"></i>`:'').join('')}</span><span class="v">$${Math.round(e.t)}</span></div>`).join('')}</div>`
 +tri([['Time to build'+(/hydro|bio/.test(id)?'[[aeo]]':'[[laz]]'),CT[id].t,'construction only'],['Working life'+(/hydro|bio/.test(id)?'':'[[laz]]'),id==='nuclear'?'60 to 80 years':o.y+' years','assumed here'],['Average output'+(/gas|coal/.test(id)?'[[cff]]':'[[cfn]]'),Math.round(o.f*100)+'%','of full power over a year']])};
const impArt=id=>`<p>${cite(IM[id].l)}</p><div class="ideas">${IM[id].i.map(([h,s,a,b,t],k)=>{const m=Math.max(a[2],b[2]);return`<div class="idea"><div class="g"><span>${['More efficient','Cheaper','Cleaner'][k]}</span><span>${s}</span></div><h4>${h}</h4><div class="ab">${[a,b].map((x,j)=>`<div class="${j?'to':''}"><span>${x[0]}<b>${x[1]}</b></span>${x[2]===null?'':`<i style="width:${x[2]/m*100}%"></i>`}</div>`).join('')}</div><p>${cite(t)}</p></div>`}).join('')}</div>`;
const numArt=id=>{const s=S[ix(id)],[mw,ef,et]=NM[id],lz=/hydro|bio/.test(id)?'[[aeo]]':'[[laz,aeo]]',gwh=mw*s.f*8.76,hm=gwh/10.791*1000;
 return`<div class="hero"><div><b>Cost to build one typical plant</b><span class="n">${usr(mw*s.k[0]/1000,mw*s.k[1]/1000)}</span><span>${cite(`for ${mw.toLocaleString('en-US')} MW, before tax credits and grid connection.${lz}`)}</span></div><div><b>Efficiency</b><span class="n">${ef}</span><span>${cite(et)}</span></div><div><b>Homes one plant can supply</b><span class="n">${hm>=1e6?(hm/1e6).toFixed(1)+' million':(Math.round(hm/1000)*1000).toLocaleString('en-US')}</span><span>${cite('over a year, at average US home use.[[aeo,home]]')}</span></div></div>`};
const numGrid=id=>{const s=S[ix(id)],o=/hydro|bio/.test(id),np=NM[id][3],l=o?'[[aeo]]':'[[laz]]';return tri([
['Share of US power[[gen25]]',(s.g/T*100).toFixed(1)+'%','in 2025'],
['Power made[[gen25]]',Math.round(s.g).toLocaleString('en-US'),'TWh in 2025'],
['All US plants[[cap]]',s.c<10?s.c.toFixed(1):Math.round(s.c),'GW at full power'],
...(np?[['Number of plants[[plants]]',np.toLocaleString('en-US'),'in the US in 2025']]:[]),
['Average output'+(/gas|coal/.test(id)?'[[cff]]':'[[cfn]]'),Math.round(s.f*100)+'%','of full power over a year'],
['Cost to build'+l,s.k[0]===s.k[1]?'$'+s.k[0].toLocaleString('en-US'):s.k.map(k=>'$'+k.toLocaleString('en-US')).join(' to '),'per kW'],
['Cost to run'+(id==='hydro'?'[[opex]]':id==='biomass'?'[[aeo]]':'[[laz]]'),'$'+Math.round(s.r),'per MWh'],
['Time to build'+l,CT[id].t,'construction only'],
['Working life'+(o?'':'[[laz]]'),id==='nuclear'?'60 to 80 years':s.y+' years','assumed here']])};
$('car').innerHTML=PL.map((p,k)=>`<article id="g-${p.id}" data-s="${p.id}" aria-label="${k+1} of ${PL.length}"><div class="p" data-p="how"><svg class="art" viewBox="0 0 480 320" role="img" aria-label="Diagram of a ${p.id} plant, explained in the numbered steps">${p.d()}</svg><div><h3>${S[ix(p.id)].n}</h3><p>${cite(p.lead)}</p><ol>${p.st.map((t,j)=>`<li><b>${j+1}</b><span>${cite(t)}</span></li>`).join('')}</ol></div></div><div class="p" data-p="env"><div>${envArt(p.id)}</div><div><h3>${S[ix(p.id)].n}</h3><p>${cite(ET[p.id].l)}</p>${dl(ET[p.id].p)}</div></div><div class="p" data-p="eco"><div>${ecoArt(p.id)}</div><div><h3>${S[ix(p.id)].n}</h3><p>${cite(CT[p.id].l)}</p>${dl(CT[p.id].p)}</div></div><div class="p" data-p="imp"><div class="wide"><h3>${S[ix(p.id)].n}</h3>${impArt(p.id)}</div></div><div class="p" data-p="num"><h3 class="wide" style="margin:0">${S[ix(p.id)].n}</h3><div>${numArt(p.id)}</div><div class="ng">${numGrid(p.id)}</div></div></article>`).join('');
$('tabs').innerHTML=PL.map((p,k)=>`<button data-k="${k}" id="t-${p.id}" data-s="${p.id}">${S[ix(p.id)].n}</button>`).join('');
let view='how';const show=k=>{view=k;$('gp').textContent=GP[k];for(const b of $('view').children)b.setAttribute('aria-pressed',b.dataset.v===k);for(const e of $('car').querySelectorAll('.p'))e.hidden=e.dataset.p!==k};
$('view').onclick=e=>{const b=e.target.closest('button');if(b){show(b.dataset.v);save()}};show(view);
let pg=0,goal=-1;const car=$('car');
const mark=k=>{pg=k;[...$('tabs').children].forEach((b,i)=>b.setAttribute('aria-current',i===k));$('prev').disabled=!k;$('next').disabled=k===PL.length-1;
 const b=$('tabs').children[k],t=$('tabs');t.scrollLeft=b.offsetLeft-t.offsetLeft-t.clientWidth/2+b.clientWidth/2};
const go=k=>{k=Math.max(0,Math.min(PL.length-1,k));goal=k;mark(k);car.scrollTo({left:k*car.clientWidth,behavior:calm.matches?'auto':'smooth'})};
car.addEventListener('scroll',()=>{if(!car.clientWidth)return;const k=Math.round(car.scrollLeft/car.clientWidth);if(goal>=0){if(Math.abs(car.scrollLeft-goal*car.clientWidth)<2)goal=-1}else if(k!==pg)mark(k)});
for(const t of['pointerdown','wheel','touchstart'])car.addEventListener(t,()=>{goal=-1},{passive:true});
$('prev').onclick=()=>go(pg-1);$('next').onclick=()=>go(pg+1);
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.k)};
car.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(pg+d)}});
let cw=0;const cro=new ResizeObserver(()=>{if(car.clientWidth!==cw){cw=car.clientWidth;car.scrollTo({left:pg*cw,behavior:'instant'})}});cro.observe(car);mark(0);

$('m1').innerHTML=S.map(s=>`<i data-s="${s.id}"></i>`).join('')+'<i></i>';
// table and fill rows are built once so focus survives updates
$('tb').innerHTML=S.map((s,i)=>`<tr data-s="${s.id}"><td>${s.n}</td><td data-l="Share"><span class="st"><button id="d-${s.id}" data-i="${i}" data-d="-1" aria-label="One point less ${s.n.toLowerCase()}">−</button><span id="q-${s.id}"></span><button id="u-${s.id}" data-i="${i}" data-d="1" aria-label="One point more ${s.n.toLowerCase()}">+</button></span></td><td data-l="In 2025">${B[i].toFixed(1)}%</td><td data-l="Plants, GW" id="w-${s.id}"></td><td data-l="Average output">${Math.round(s.f*100)}%</td><td data-l="To run, per MWh">$${Math.round(s.r)}</td><td data-l="To build, per kW">${s.k[0]===s.k[1]?'$'+s.k[0].toLocaleString('en-US'):s.k.map(k=>'$'+k.toLocaleString('en-US')).join(' to ')}</td></tr>`).join('');
$('tb').onclick=e=>{const b=e.target.closest('button');if(b)step(+b.dataset.i,+b.dataset.d)};
$('fill').innerHTML=S.map((s,i)=>`<button id="f-${s.id}" data-s="${s.id}" data-i="${i}"><span>${s.n}</span><span class="bar"><i></i></span><span class="v"></span><small></small></button>`).join('');
let amt=1;$('fill').onclick=e=>{const b=e.target.closest('button');if(b){push();const i=+b.dataset.i;set(i,v[i]+amt)}};

const srcOf=t=>t==='Build batteries'?'[[laz,pjm]]':/^Connect/.test(t)?'[[hook]]':/^Close (gas|coal|wind|solar)/.test(t)?'[[rff]]':/^Close nuc/.test(t)?'[[nrc]]':/^Build (hydro|bio)/.test(t)?'[[aeo]]':/^Build/.test(t)?'[[laz]]':'';
function draw(){
 const t=total(v),gap=100-t,short=gap>=.05,over=gap<=-.05,m=model(v,firm,space),chg=v.some((x,i)=>Math.abs(x-B[i])>.001);
 $('s1').textContent=(short||over?t.toFixed(1):'100')+'%';radar();
 // the bar holds 125%, so 100% sits at the 80% mark; past 125% the scale stretches and the mark moves in
 const k=Math.min(.8,100/t);[...$('m1').children].forEach((e,i)=>{e.style.width=(i<v.length?v[i]:FP)*k+'%'});
 /** @type {HTMLElement} */ (document.querySelector('#pw u')).style.left=100*k+'%';
 $('s1b').textContent=short?`Short by ${num(gap*T/100)} TWh a year. The country needs another ${pts(gap)}.`:over?`${num(-gap*T/100)} TWh a year more than the US generated in 2025.`:'4,425 TWh a year, all the power the US generated in 2025.';
 $('s2').textContent=money(m.mid);$('s2b').textContent=chg?(range([m.lo,m.hi])||'To close plants'):'Nothing built or closed yet';
 const dr=m.run-BASE.run;$('s3').textContent=money(m.run);
 $('s3b').textContent=!chg?'Fuel, staff and upkeep in 2025':(Math.abs(dr)<.05?'Same as 2025':`${money(Math.abs(dr))} ${dr<0?'less':'more'} than 2025`)+(m.pay>.05?`, plus ${money(m.pay)} a year to repay construction`:'');
 // fill
 const pmt=short?gap:1;amt=pmt;
 $('fh').textContent=short?`Fill the ${gap.toFixed(1)}-point gap`:'What one more point costs';
 $('fp').textContent=short?'Added infrastructure cost if one source makes up the whole gap. Choose one to apply it.':'One point is 44 TWh a year, 1% of US power. Batteries aren’t counted here. Choose a source to add a point.';
 const m0=model(v,firm&&short,space),F=S.map((s,i)=>{const a=[...v];a[i]+=pmt;const n=model(a,firm&&short,space);return{ok:a[i]<=MAX,c:n.mid-m0.mid,b:n.bw-m0.bw,w:Math.max(0,a[i]-Math.max(v[i],B[i]))*T/100/(s.f*8.76)}}),mx=Math.max(...F.filter(f=>f.ok).map(f=>f.c),.1);
 S.forEach((s,i)=>{const b=$('f-'+s.id),f=F[i];b.disabled=!f.ok;b.querySelector('i').style.width=f.ok?Math.max(0,f.c/mx*100)+'%':'0';b.querySelector('.v').textContent=f.ok?money(f.c):'';
  b.querySelector('small').textContent=!f.ok?`Would pass the chart’s ${MAX}% limit`:f.w<.05?'Keeps existing plants open':`${num(f.w)} GW of new plants${f.b>.5?`, ${num(f.b)} GW of batteries`:''}${LIM[s.id]&&v[i]+pmt>LP(s.id)?'. Past the rough US limit':''}`});
 // land
 const q=landAll(v,space),q0=landAll(B,space),dq=q-q0;
 $('s4').textContent=sq(q)+' sq ft';$('s4b').textContent=`${num(q/SQMI)} square miles, ${like(q)}. `+(Math.abs(dq)<5e5?'':`${sq(dq)} sq ft ${dq<0?'less':'more'} than 2025.`);
 $('lp').textContent=`${sq(q)} square feet in all${space?', including open space between turbines and wells':', counting mines, wells and reservoirs as well as the plants themselves'}. Squares are to scale. The dashed outline is 2025.`;
 const lm=Math.max(...S.map((s,i)=>Math.max(land(i,v[i],space),land(i,B[i],space))));
 // squares to scale: area is land, so the side is its square root
 S.forEach((s,i)=>{const e=$('l-'+s.id),k=x=>Math.sqrt(x/lm).toFixed(4);e.style.setProperty('--now',k(land(i,v[i],space)));e.style.setProperty('--was',k(land(i,B[i],space)));e.querySelector('.v').textContent=sqs(land(i,v[i],space))});
 // limits
 const tw=k=>v[ix(k)]*T/100,ex=k=>tw(k)-S[ix(k)].g,yr=x=>x>=1e4?'10,000+':num(Math.round(x));
 const gy=2973/Math.max(.1,34.52+ex('gas')*.00742),cy=250000/Math.max(1,594+ex('coal')*.57),ub=44.5*tw('nuclear')/785.3,uy=ub>.01?1227/ub:0;
 const cap=k=>({h:`${(tw(k)/LIM[k]*100).toFixed(0)}% of the limit`,b:tw(k)/LIM[k]}),pc=x=>x<1?x.toFixed(1):x.toFixed(0);
 $('lims').innerHTML=/** @type {[string, {h: string, b?: number}, string][]} */ ([
 ['Geothermal',cap('geothermal'),`Conventional plants need naturally hot, wet rock near tectonic plate boundaries or volcanic hotspots, which in the US mostly means the West.[[geofut]] Known and likely undiscovered sites total about 39 GW,[[geoconv]] or ${LP('geothermal').toFixed(0)}% of US power. “Enhanced” wells work in hot rock without natural water flow. USGS puts the Great Basin alone at 135 GW, which would lift the ceiling to about ${(EGS/T*100).toFixed(0)}%, but calls that estimate provisional because the method is not yet widely used.[[egs]]`],
 ['Hydro',cap('hydro'),`Needs a river with enough flow and drop. Undeveloped streams outside protected land could add about 347 TWh a year and existing dams without generators 31 TWh,[[doehydro]] for a ceiling near ${LP('hydro').toFixed(0)}% of US power. That is what is technically possible, not what would be approved or affordable.`],
 ['Biomass',cap('biomass'),`Limited by what can be cut or collected each year. About 350 million dry tons a year beyond current use are within reach in the near term,[[btr]] enough for roughly ${LP('biomass').toFixed(0)}% of US power if none went to fuel or materials. Growing crops just to burn takes about 450 times the land of using waste.[[land]]`],
 ['Nuclear',{h:uy?`${yr(uy)} years of US uranium`:'No fuel needed'},`That is how long US reserves, last fully estimated in 2008,[[ures]] would last at this mix if reactors used nothing else. They don’t: only 7% of the uranium bought in 2025 was American, and most came from Canada, Kazakhstan and Australia.[[umar]] Known world resources are about 7.9 million metric tons, enough to meet high demand to 2050 and beyond.[[redbook]]`],
 ['Gas',{h:`${yr(gy)} years of US gas`},`Based on 2,973 trillion cubic feet that could be recovered with today’s technology, and counting every use of gas, not just power. Only about 445 trillion of that is proven.[[gasleft,burn]]`],
 ['Coal',{h:`${yr(cy)} years of US coal`},`Based on 250 billion tons that could be recovered. Mines already open hold only about 12 billion tons, around 20 years at the 2022 rate, so the longer figure means opening new mines.[[coalleft,burn]]`],
 ['Wind',{h:`${pc(tw('wind')/30575*100)}% of US potential`},`Suitable land could yield about 30,600 TWh a year,[[nrel]] seven times all US power. The resource isn’t the limit. Output that comes and goes, and the power lines to move it, matter more.`],
 ['Solar',{h:`${pc(tw('solar')/181964*100)}% of US potential`},`Suitable land could yield about 182,000 TWh a year,[[nrel]] 41 times all US power. The resource isn’t the limit. Nights, winter and storage matter more.`]
 ]).map(([n,x,t])=>`<div data-s="${n.toLowerCase()}"><b>${n}</b><span class="n">${x.h}</span>${x.b!=null?`<div class="meter"><i style="width:${Math.min(100,x.b*100)}%"></i></div>`:''}<p>${cite(t)}</p></div>`).join('');
 gloss($('lims'));gloss($('s1b'));if(tg&&!tg.isConnected)untip();
 const past=Object.keys(LIM).filter(k=>tw(k)>LIM[k]+.5);
 $('warn').textContent=past.length?past.map(k=>k==='geothermal'?(tw(k)>EGS?'Geothermal is past even the provisional estimate for enhanced wells.':'Geothermal is past its conventional limit. This would depend on enhanced wells that are barely in use yet.'):`${S[ix(k)].n} is past what US ${k==='hydro'?'rivers':'supplies'} could likely provide.`).join(' '):'';
 // bill
 const dn=S.filter((s,i)=>B[i]-v[i]>=.05).map(s=>`${pts(B[ix(s.id)]-v[ix(s.id)])} from ${s.n.toLowerCase()}`),up=S.filter((s,i)=>v[i]-B[i]>=.05).map(s=>`${pts(v[ix(s.id)]-B[ix(s.id)])} to ${s.n.toLowerCase()}`);
 $('say').textContent=!dn.length&&!up.length?'Change the mix and each cost appears here.':[dn.length?`You took ${list(dn)}.`:'',up.length?`You gave ${list(up)}.`:''].join(' ').trim();
 const dc=(m.co-BASE.co);
 $('bill').innerHTML=m.L.sort((a,b)=>mid(b.c)-mid(a.c)).map(l=>`<div><span>${l.t}${cite(srcOf(l.t))}</span><span class="v">${l.x&&!l.c[0]?'No figure':money(mid(l.c))}</span><small>${num(l.w)} GW${l.q?`, ${l.q>0?'uses':'frees'} ${sq(l.q)} sq ft`:''}</small><small>${range(l.c)}</small></div>`).join('')+
 `<div class="t"><span class="n">Total</span><span class="n v">${money(m.mid)}</span><small>One-time cost</small><small>${range([m.lo,m.hi])}</small></div>
 <div><span>Carbon dioxide from coal and gas${cite('[[co2]]')}</span><span class="v">${num(m.co)} million tons</span><small>Metric tons a year</small><small>${Math.abs(dc)<.5?'Same as 2025':`${num(Math.abs(dc))} million ${dc<0?'less':'more'} than 2025`}</small></div>`;
 S.forEach((s,i)=>{$('q-'+s.id).textContent=v[i].toFixed(1)+'%';const w=v[i]>=B[i]?s.c+(v[i]-B[i])*T/100/(s.f*8.76):s.c*v[i]/B[i];$('w-'+s.id).textContent=num(w);$('d-'+s.id).disabled=v[i]<=0;$('u-'+s.id).disabled=v[i]>=MAX});
 $('undo').disabled=!hist.length;$('reset').disabled=!chg;
 save()}
const GX=new RegExp('(?<![\\w-])(?:'+GL.map(g=>`(${g[0]})`).join('|')+')(?!\\w)','g');
// marks the first use of each term inside el
function gloss(el){const seen=new Set(),w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];
 while(w.nextNode())if(!w.currentNode.parentElement.closest('a,button,label,svg,.n,.gl,.ab,.key,.cmp,h2,h3,.idea h4'))ns.push(w.currentNode);
 for(const t of ns){const s=t.data,f=document.createDocumentFragment();let at=0;
  for(const m of s.matchAll(GX)){const k=m.slice(1).findIndex(x=>x!==undefined);if(seen.has(k))continue;seen.add(k);
   const g=document.createElement('span');g.className='gl';g.tabIndex=0;g.setAttribute('role','button');g.dataset.k=k;g.textContent=m[0];f.append(s.slice(at,m.index),g);at=m.index+m[0].length}
  if(at){f.append(s.slice(at));t.replaceWith(f)}}}
for(const e of document.querySelectorAll('#car .p,.notes>div,.stack thead'))gloss(e);
const tip=$('tip');let tg=null;
/** @type {ReturnType<typeof setTimeout> | number} */
let tt=0;
function place(){if(!tg)return;const b=tg.getClientRects()[0];if(!b||b.bottom<0||b.top>innerHeight||b.right<0||b.left>innerWidth)return untip();
 const w=tip.offsetWidth,q=tip.offsetHeight,x=Math.max(12,Math.min(document.documentElement.clientWidth-w-12,b.left+b.width/2-w/2)),y=b.top-q-8;
 tip.style.transform=`translate(${Math.round(x)}px,${Math.round(y<8?b.bottom+8:y)}px)`}
function untip(){clearTimeout(tt);if(tg)tg.removeAttribute('aria-describedby');tg=null;tip.hidden=true}
function showTip(e){clearTimeout(tt);if(tg===e)return;untip();tg=e;const g=GL[e.dataset.k],b=document.createElement('b');b.textContent=g[1];tip.replaceChildren(b,g[2]);tip.hidden=false;e.setAttribute('aria-describedby','tip');place()}
const gOf=e=>e.target.closest?.('.gl'),later=()=>{clearTimeout(tt);tt=setTimeout(untip,150)};
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const g=gOf(e);if(g)showTip(g);else if(tip.contains(e.target))clearTimeout(tt);else if(tg&&document.activeElement!==tg)later()});
document.addEventListener('focusin',e=>{const g=gOf(e);if(g)showTip(g);else untip()});
document.addEventListener('click',e=>{const g=gOf(e);if(g)showTip(g);else if(!tip.contains(e.target))untip()});
document.addEventListener('focusout',e=>{if(gOf(e))later()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')untip();else if((e.key==='Enter'||e.key===' ')&&gOf(e)){e.preventDefault();showTip(gOf(e))}});
addEventListener('scroll',place,{capture:true,passive:true});addEventListener('resize',place);
let booted=false;
function save(){if(booted)try{localStorage.setItem('powermix1',JSON.stringify({v,firm,space,view}))}catch{}}
function start(d){booted=true;let s=d&&d.v?d:null;if(!s)try{s=JSON.parse(localStorage.getItem('powermix1'))}catch{}
 if(s&&Array.isArray(s.v)&&s.v.length===S.length&&s.v.every(x=>Number.isFinite(x)&&x>=0&&x<=MAX)){v=s.v;firm=s.firm!==false;space=!!s.space;$('gap').checked=space;if(GP[s.view])show(s.view);$('firm').checked=firm}
 draw();size()}
// Present only when the page runs as a claude.ai artifact.
const hot=/** @type {any} */ (window).claude?.hot;hot?.snapshot?.(()=>({v,firm,space,view}));
draw();const ro=new ResizeObserver(size);ro.observe($('chart'));
hot?.ready?hot.ready(start):start(hot?.data);
