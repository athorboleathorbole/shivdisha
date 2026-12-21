const str=v=>typeof v==='string';
const num=v=>Number.isSafeInteger(v)&&v>=0;
const records=(v,fn)=>Array.isArray(v)&&v.length<=1000&&v.every(x=>x&&fn(x));
const checks={
 'sd-note':str,
 'sd-goal':v=>num(v)&&v>0&&v<=1440,
 'sd-run':v=>records(v,str),
 'sd-results':v=>records(v,x=>str(x.date)&&str(x.name)&&num(x.right)&&num(x.total)&&x.right<=x.total),
 'sd-tracked':v=>records(v,x=>str(x.key)&&num(x.status)&&x.status<=4),
 'vd-study':v=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([k,n])=>/^\d+$/.test(k)&&num(n)),
 'vd-streak':v=>v&&num(v.last)&&num(v.n)&&num(v.best)
};
export function validStudyData(data){
 return !!data&&typeof data==='object'&&!Array.isArray(data)&&Object.keys(data).length>0&&Object.entries(data).every(([k,v])=>Object.hasOwn(checks,k)&&checks[k](v))&&new TextEncoder().encode(JSON.stringify(data)).length<=524288;
}
