// The math behind the page. Pure: no DOM, no state. Shares are percent of 2025 generation.
import { BAT, BE, FIX, FUEL, HOOK, LIM, LU, RATE, S, SF, T } from "./data.js";

/** 2025 share of each source, percent. */
export const B = S.map(s=>s.g/T*100);
/** Share of the fixed minor sources, percent. */
export const FP = FIX/T*100;

/** Capital recovery factor: yearly payment per dollar borrowed over y years. @param {number} y */
export const crf=y=>RATE/(1-(1+RATE)**-y);
/** @param {number[]} a */
export const mid=a=>(a[0]+a[1])/2;
/** @param {number[]} a */
export const sum=a=>a.reduce((x,y)=>x+y,0);
/** Total supplied, percent, counting the fixed sources. @param {number[]} a */
export const total=a=>sum(a)+FP;
/** Index of a source by id. @param {string} n */
export const ix=n=>S.findIndex(s=>s.id===n);

/**
 * Land for source i at share p, square feet.
 * @param {number} i @param {number} p @param {boolean} space count open space between turbines and wells
 */
export const land=(i,p,space)=>p*T/100*LU[S[i].id][+space]*SF;
/** Land for a whole mix, square feet. @param {number[]} a @param {boolean} space */
export const landAll=(a,space)=>sum(a.map((p,i)=>land(i,p,space)));
/** Limit for a capped source as a share, percent. NaN for uncapped ones. @param {string} k */
export const LP=k=>LIM[k]/T*100;

/**
 * Move a share of one source's 2025 power to others.
 * @param {string} from @param {number} share fraction of `from` to move
 * @param {Record<string, number>} to fractions of the moved power each source takes
 */
export const move=(from,share,to)=>{const a=[...B],i=ix(from),d=a[i]*share;a[i]-=d;for(const k in to)a[ix(k)]+=d*to[k];return a};

/**
 * @typedef {{t: string, w: number, c: number[], q?: number, x?: number}} Line
 *   t label, w GW, c $B low/high, q change in land (sq ft), x 1 for closures
 * @typedef {{L: Line[], bw: number, lo: number, hi: number, mid: number,
 *   run: number, co: number, pay: number}} Bill
 *   bw battery GW, lo/hi/mid one-time $B, run $B a year, co t CO2 a year,
 *   pay yearly repayment $B
 */

/**
 * What a mix costs to reach from 2025 and to run.
 * @param {number[]} a shares, percent, in S order
 * @param {boolean} bat buy batteries to cover lost dependable capacity
 * @param {boolean} space count open space in land changes
 * @returns {Bill}
 */
export function model(a,bat,space){
 let L=[],lostF=0,gainF=0,lostE=0,gainE=0,gw=0,pay=0,run=0,co=0;
 S.forEach((s,i)=>{const e=a[i]*T/100,d=e-s.g;run+=e*s.r/1000;co+=e*s.co;
  if(d>.01){const w=d/(s.f*8.76);gw+=w;gainF+=w*s.e;gainE+=d;const c=s.k.map(k=>w*k/1000);L.push({t:`Build ${s.n.toLowerCase()}`,w,c,q:land(i,a[i],space)-land(i,B[i],space)});pay+=(mid(c)+w*HOOK/1000)*crf(s.y)}
  if(d<-.01){const w=-d/s.g*s.c;lostF+=w*s.e;lostE-=d;L.push({t:`Close ${s.n.toLowerCase()}`,w,c:[w*s.d/1000,w*s.d/1000],x:1,q:land(i,a[i],space)-land(i,B[i],space)})}});
 if(gw)L.push({t:'Connect new plants to the grid',w:gw,c:[gw*HOOK/1000,gw*HOOK/1000]});
 const need=lostE?Math.max(0,lostF*Math.min(1,gainE/lostE)-gainF)/BE:0;
 let bw=0;if(bat&&need>.05){bw=need;const c=BAT.map(k=>need*4*k/1000);L.push({t:'Build batteries',w:need,c});pay+=mid(c)*crf(20)}
 const lo=sum(L.map(l=>l.c[0])),hi=sum(L.map(l=>l.c[1]));
 return{L,bw,lo,hi,mid:(lo+hi)/2,run,co,pay}}

/** Cost of power from a new plant, $/MWh: b build repayment, f fuel, u upkeep, t total. */
export const eco=S.map(s=>{const b=mid(s.k)*crf(s.y)/(s.f*8.76),f=FUEL[s.id]||0;return{id:s.id,n:s.n,b,f,u:s.r-f,t:b+s.r}});
