// Number and text formatting. Pure; output feeds the page verbatim.
import { SQMI, ST } from './data.js';

/** Billions of dollars, e.g. $12B, $1.5T, −$3.0B. @param {number} b */
export const money=b=>{if(Math.abs(b)<.05)return'$0';const n=Math.abs(b),s=b<0&&n>=.05?'−':'';return s+(n>=999.5?`$${(n/1000).toFixed(n>=9995?0:1)}T`:n>=9.95||n<.05?`$${Math.round(n)}B`:`$${n.toFixed(1)}B`)};
/** A low–high $B range, or '' when the ends match. @param {number[]} c */
export const range=c=>Math.abs(c[1]-c[0])<.05?'':`${money(c[0])} to ${money(c[1])}`;
/** One decimal below 10, grouped whole numbers above. @param {number} x */
export const num=x=>x.toLocaleString('en-US',{maximumFractionDigits:x<10?1:0});
/** A signed change with a true minus, e.g. +1.2. @param {number} d */
export const sg=d=>(d>0?'+':'−')+Math.abs(d).toFixed(1);
/** Percentage points, singular at 1.0. @param {number} x */
export const pts=x=>`${x.toFixed(1)} ${x.toFixed(1)==='1.0'?'point':'points'}`;
/** Join with commas and a final 'and'. @param {string[]} a */
export const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
/** Compare square feet with the nearest state by area. @param {number} q */
export const like=q=>{const m=q/SQMI,b=ST.reduce((x,y)=>Math.abs(Math.log(y[1]/m))<Math.abs(Math.log(x[1]/m))?y:x),k=m/b[1];return k<.5?`less than half of ${b[0]}`:k>1.5?`more than ${b[0]}`:`${k<.93?'a little smaller than':k>1.07?'a little larger than':'about the size of'} ${b[0]}`};
/** Square feet in words: 2.5 million, 20 billion, 1.23 trillion. @param {number} q */
export const sq=q=>{const n=Math.abs(q);return n>=9.995e11?`${(n/1e12).toFixed(2)} trillion`:n>=9.95e9?`${Math.round(n/1e9)} billion`:n>=9.995e8?`${(n/1e9).toFixed(1)} billion`:n<5e5?'0':`${num(n/1e6)} million`};
/** Short form of sq: 20B. @param {number} q */
export const sqs=q=>sq(q).replace(' trillion','T').replace(' billion','B').replace(' million','M');
/** Millions of dollars in words; usr gives a range sharing the unit. @param {number} x */
export const usd=x=>x>=995?`$${(x/1000).toFixed(x<9950?1:0)} billion`:`$${Math.round(x/10)*10} million`;
/** @param {number} a @param {number} b */
export const usr=(a,b)=>{const x=usd(a),y=usd(b);if(x===y)return x;const u=y.split(' ')[1];return x.endsWith(u)?`${x.split(' ')[0]} to ${y}`:`${x} to ${y}`};
