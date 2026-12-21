import {validStudyData} from './study-data.js';
const response=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
const cookie=(k,v,s)=>'__Host-'+k+'='+v+'; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age='+s;
const go=(url,c)=>new Response(null,{status:302,headers:{Location:url,'Set-Cookie':c,'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
export async function student(req,env,sql){
 const url=new URL(req.url),op=url.pathname.slice('/api/student/'.length),now=Date.now();
 const read=k=>(req.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('__Host-'+k+'='))?.split('=')[1];
 const run=(q,...args)=>sql.exec(q,...args).toArray();
 const ready=!!(env.GOOGLE_CLIENT_ID&&env.GOOGLE_CLIENT_SECRET);
 const redirect=url.origin+'/api/student/callback';
 if((op==='login'||op==='callback')&&!ready)return go('/?signin=failed#campus',cookie('state','',0));
 if(op==='login'&&ready){
  const state=crypto.randomUUID();
  const params=new URLSearchParams({client_id:env.GOOGLE_CLIENT_ID,response_type:'code',scope:'openid email',redirect_uri:redirect,state,prompt:'select_account'});
  return go('https://accounts.google.com/o/oauth2/v2/auth?'+params,cookie('state',state,600));
 }
 if(op==='callback'){
  const bad=()=>go('/?signin=failed#campus',cookie('state','',0));
  if(!ready||!read('state')||read('state')!==url.searchParams.get('state')||!url.searchParams.get('code'))return bad();
  const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({code:url.searchParams.get('code'),client_id:env.GOOGLE_CLIENT_ID,client_secret:env.GOOGLE_CLIENT_SECRET,redirect_uri:redirect,grant_type:'authorization_code'})});
  if(!r.ok)return bad();
  const t=await r.json();
  const profile=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+t.access_token}});
  if(!profile.ok)return bad();
  const u=await profile.json();
  if(!u.email_verified||!u.sub||!u.email)return bad();
  const id=crypto.randomUUID();
  run('DELETE FROM student_sessions WHERE expires<=?',now);
  run('INSERT INTO student_sessions VALUES(?,?,?,?)',id,u.sub,u.email,now+86400000);
  const res=go('/#campus',cookie('session',id,86400));
  res.headers.append('Set-Cookie',cookie('state','',0));return res;
 }
 const sid=read('session')||'';
 const user=run('SELECT * FROM student_sessions WHERE id=? AND expires>?',sid,now)[0];
 const admin=!!user&&user.email===env.STUDENT_ADMIN_EMAIL;
 if(op==='me')return response({ready,signed:!!user,admin,ai:!!(env.AI&&env.STUDY_LIMIT)});
 if(!user)return response({},401);
 if(req.method!=='POST'||req.headers.get('origin')!==url.origin)return response({},403);
 if(op==='logout'){run('DELETE FROM student_sessions WHERE id=?',sid);return response({ok:true})}
 const b=await req.json(),uid=user.uid,day=new Date(now+19800000).toISOString().slice(0,10);
 const text=(v,n)=>String(v||'').trim().slice(0,n);
 if(op==='copy'){
  const current=run('SELECT version,updated,body FROM study_copies WHERE uid=?',uid)[0];
  const version=current?.version??null;
  if(b.action==='read')return response({version,updated:current?.updated,data:current?JSON.parse(current.body):null});
  if(b.version!==version)return response({error:'changed'},409);
  if(b.action==='delete'){run('DELETE FROM study_copies WHERE uid=?',uid);return response({ok:true})}
  if(b.action!=='put'||!validStudyData(b.data))return response({},400);
  run('INSERT OR REPLACE INTO study_copies VALUES(?,?,?,?)',uid,crypto.randomUUID(),now,JSON.stringify(b.data));
  return response({ok:true});
 }
 if(op==='ask'&&env.AI){
  const question=text(b.question,750);
  if(!question||!env.STUDY_LIMIT||!(await env.STUDY_LIMIT.limit({key:uid})).success)return response({},429);
  const out=await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast',{messages:[
   {role:'system',content:'You are Shivmitra, an exam tutor. Answer in '+(b.language==='en'?'English':'Marathi')+'. Explain maths step by step, study plans, careers and mistakes. Do not invent announcements, cutoffs or eligibility. Refer to official notices for current information.'},
   {role:'user',content:question}],max_tokens:650});
  if(typeof out?.response!=='string'||!out.response.trim())return response({},502);
  return response({answer:out.response});
 }
 if(op==='activity'){
  const exam=text(b.exam,80),district=text(b.district,40);
  run('DELETE FROM study_activity WHERE day<?',new Date(now-31*86400000).toISOString().slice(0,10));
  run('INSERT INTO study_activity VALUES(?,?,?,?,1) ON CONFLICT(day,uid,exam) DO UPDATE SET total=total+1,district=excluded.district',day,uid,exam,district);
  return response({ok:true});
 }
 if(op==='report'&&text(b.note,500)){
  run('INSERT INTO study_reports(note) VALUES(?)',text(b.note,500));return response({ok:true});
 }
 if(op==='admin'&&admin){
  if(Number.isInteger(b.close))run('UPDATE study_reports SET done=1 WHERE id=?',b.close);
  return response({stats:run('SELECT COUNT(DISTINCT uid) users,COUNT(DISTINCT CASE WHEN day=? THEN uid END) active,SUM(CASE WHEN day=? THEN total ELSE 0 END) tests FROM study_activity WHERE day>=?',day,day,new Date(now-30*86400000).toISOString().slice(0,10))[0],
   districts:run('SELECT district,COUNT(DISTINCT uid) n FROM study_activity GROUP BY district ORDER BY n DESC'),
   exams:run('SELECT exam,SUM(total) n FROM study_activity GROUP BY exam ORDER BY n DESC LIMIT 20'),
   issues:run('SELECT id,note FROM study_reports WHERE done=0 ORDER BY id DESC LIMIT 100')});
 }
 if(op==='room'){
  run('DELETE FROM study_rooms WHERE expires<?',now);
  const nick=text(b.nick,22)||'विद्यार्थी';
  const code=b.create?crypto.randomUUID().slice(0,8):text(b.code,8).toLowerCase();
  if(b.create){
   const r=await env.ASSETS.fetch(new Request(url.origin+'/data/quiz.json'));
   const pool=(await r.json()).sets.flatMap(s=>s.qs);
   const qs=Array.from({length:10},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
   run('INSERT INTO study_rooms VALUES(?,?,?)',code,JSON.stringify({host:uid,qs,players:{},start:0}),Date.now()+3600000);
  }
  const row=run('SELECT state FROM study_rooms WHERE code=?',code)[0];
  if(!row)return response({},404);
  const state=JSON.parse(row.state),host=uid===state.host;
  if(!state.players[uid]){
   if(state.start||Object.keys(state.players).length>=20)return response({},409);
   state.players[uid]={nick,answers:{}};
  }
  if(host&&b.start&&!state.start)state.start=now;
  const i=state.start?Math.floor((now-state.start)/20000):-1;
  const q=state.qs[i],me=state.players[uid];
  if(q&&b.index===i&&Number.isInteger(b.choice)&&b.choice>=0&&b.choice<4&&me.answers[i]==null)me.answers[i]=b.choice;
  run('UPDATE study_rooms SET state=? WHERE code=?',JSON.stringify(state),code);
  const players=Object.values(state.players).map(p=>({nick:p.nick,score:state.qs.filter((v,k)=>k<i&&p.answers[k]===v.a).length})).sort((a,b)=>b.score-a.score);
  return response({host,code,players,index:i,done:i>=10,answered:me.answers[i]!=null,seconds:q?20-Math.floor((now-state.start)%20000/1000):0,question:q?{q:q.q,o:q.o}:null});
 }
 return response({},404);
}
