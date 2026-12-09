
const KEY='escc_notices_v1';
const gbp=p=>'£'+(p/100).toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2});
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const fd=s=>{if(!s)return '';const d=new Date(s+'T00:00:00Z');return d.getUTCDate()+' '+MON[d.getUTCMonth()]+' '+d.getUTCFullYear()};
const todayISO='2026-12-09';
function logs(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return []}}
function saveLogs(a){localStorage.setItem(KEY,JSON.stringify(a))}
function view(c){const l=logs().filter(x=>x.ref===c.ref);if(!l.length)return Object.assign({},c,{chasedToday:false});
 const x=l[l.length-1];return Object.assign({},c,{last:x.stage,lastDate:x.date,chasedToday:true})}
function badge(c){if(c.chasedToday)return '<span class="badge grn">Chased today</span>';
 if(/Deceased|Safeguarding/.test(c.flag))return '<span class="badge red">'+c.flag+'</span>';
 if(c.flag)return '<span class="badge amb">'+c.flag+'</span>';return ''}
function addLog(ref,stage,by){const a=logs();const c=CASES.find(z=>z.ref===ref);if(!c)return {ok:false,msg:'No such reference'};
 const v=view(c);if(v.chasedToday)return {ok:false,msg:ref+': skipped, already chased today'};
 a.push({ref:ref,name:c.name,stage:stage,date:todayISO,by:by||'Harry Fisher, Debt Recovery Officer',amount:c.amount});saveLogs(a);return {ok:true,msg:ref+': logged as '+stage}}
function resetDemo(){localStorage.removeItem(KEY)}
function daysSince(s){return Math.round((new Date(todayISO)-new Date(s))/86400000)}
