import React, {useEffect,useMemo,useState} from 'react';
import {createClient} from '@supabase/supabase-js';
import {jsPDF} from 'jspdf';
import {Activity,CalendarDays,Clock3,Pencil,Plus,Trash2,BookOpen,ChevronDown,RefreshCw,AlertTriangle,Check,X,Users,NotebookPen,Eye,EyeOff,ArrowUpRight,LockKeyhole,MessageCircle,Send,Code2,Copy,LogOut} from 'lucide-react';
import {ResponsiveContainer,BarChart,Bar,XAxis,YAxis,CartesianGrid,Tooltip,Legend} from 'recharts';

const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_ANON_KEY;
const db=url&&key?createClient(url,key):null;
const QUOTES = [
  "The problem that takes you three hours today might take you three minutes tomorrow.",
  "Every wrong submission teaches you something the accepted one never could.",
  "Behind every efficient algorithm is a thousand inefficient attempts.",
  "You aren't just solving problems. You're training your mind to think differently.",
  "The goal isn't to solve more problems. It's to become someone who can solve harder ones.",
  "Progress is quiet: one concept understood, one bug fixed, one attempt improved.",
  "An hour of focused practice beats an evening of distracted studying.",
  "Your future skill is built by the problems you refuse to give up on.",
  "Don't fear the blank editor. It's where every solution begins.",
  "Understanding why code fails is part of learning how to make it work.",
  "One more problem today is one less unknown tomorrow.",
  "Consistency turns difficult topics into familiar territory.",
  "Debugging isn't a detour; it's part of the route.",
  "Every edge case you discover makes your thinking sharper.",
  "Slow progress is still progress, as long as you keep moving.",
  "Learn the pattern, not just the answer.",
  "Your first solution doesn't need to be optimal. It needs to teach you something.",
  "Every time you trace an algorithm, you train your reasoning.",
  "Hard problems become manageable when you break them into smaller ones.",
  "Don't compare your chapter one to someone else's chapter twenty.",
  "The code you write today is practice for the code you'll understand tomorrow.",
  "An accepted submission is a checkpoint, not the finish line.",
  "Master the basics until they become tools you can trust.",
  "Keep showing up, especially when motivation doesn't.",
  "One clear thought is worth more than ten rushed lines of code.",
  "Every bug has something to teach if you investigate it patiently.",
  "Build your logic one small step at a time.",
  "Struggle isn't proof you can't do it; it's evidence you're learning.",
  "Today's confusion can become tomorrow's intuition.",
  "Read the problem twice. Think once. Then start coding.",
  "Train yourself to explain the solution before you type it.",
  "Strong problem solvers are made through deliberate practice.",
  "Your pace matters less than your direction.",
  "Don't memorize complexity; understand what makes an algorithm expensive.",
  "A failed test case is useful information, not a personal failure.",
  "Keep asking what happens at the boundaries.",
  "Every revision makes your fundamentals more reliable.",
  "Patience is a technical skill too.",
  "Make your next attempt more informed than your last.",
  "Small daily wins compound into serious ability.",
  "Think clearly, code carefully, test thoroughly.",
  "Learn to enjoy the process of finding the mistake.",
  "One data structure understood deeply beats five memorized vaguely.",
  "Your logic improves every time you challenge an assumption.",
  "Don't rush past the fundamentals; they support everything ahead.",
  "Practice until the pattern feels familiar, then until you can explain it.",
  "Every problem is a chance to improve how you think.",
  "Stay curious when a solution surprises you.",
  "Efficiency comes after correctness and understanding.",
  "Be consistent enough that progress has no choice but to accumulate.",
  "Some days you solve the problem; some days the problem teaches you.",
  "Make your reasoning stronger with every submission.",
  "Focus on the next step, not the entire mountain.",
  "Great solutions begin with patient problem analysis.",
  "Learn from editorials, then rebuild the idea yourself.",
  "Your ability grows when you work just beyond your comfort zone.",
  "Don't let one difficult question define your ability.",
  "Every concept clicks when you give it focused attention.",
  "Keep a note of mistakes; don't keep repeating them.",
  "Think in examples before you think in code.",
  "Clarity first. Optimization next.",
  "One focused session can change how you see a topic.",
  "Build habits that keep working after motivation fades.",
  "Treat each constraint as a clue.",
  "Practice makes your first instinct more accurate.",
  "Don't chase shortcuts around concepts you haven't understood.",
  "Strengthen a weak topic before it becomes a bigger gap.",
  "Every solved problem adds another tool to your toolkit.",
  "Be proud of the reasoning, not just the green tick.",
  "Learn when a simple solution is enough.",
  "Good code comes from clear thinking.",
  "Every attempt is useful when you review it honestly.",
  "Keep your curiosity bigger than your frustration.",
  "Make time to revisit what you learned.",
  "Your future self will thank you for today's discipline.",
  "Don't stop at “it works”; ask why it works.",
  "Learn the trade-offs behind every approach.",
  "Turn mistakes into test cases for your understanding.",
  "Stay deliberate: understand, implement, test, reflect.",
  "Even ten focused minutes can keep a learning streak alive.",
  "Complexity is less intimidating when you calculate it step by step.",
  "Strong fundamentals make unfamiliar problems less frightening.",
  "Don't wait to feel ready; start with what you know.",
  "Every problem you revisit becomes less intimidating.",
  "Let curiosity lead when the answer isn't obvious.",
  "Practice recognizing patterns across different problems.",
  "Your solution improves when your questions improve.",
  "Be methodical when the output doesn't match your expectation.",
  "One concept at a time is a powerful way forward.",
  "Don't confuse being stuck with standing still.",
  "Make deliberate practice part of your daily routine.",
  "Every clean explanation is proof of deeper understanding.",
  "Learn to spot the simplest correct approach.",
  "Keep going until the idea makes sense, not just until code compiles.",
  "Today's effort is building tomorrow's confidence.",
  "Reviewing an old problem can reveal how much you've grown.",
  "Take breaks, reset, and return with a clearer mind.",
  "Your consistency is an advantage that grows with time.",
  "Think independently before looking for a hint.",
  "Measure progress by understanding, not only problem counts."
];
const MORNING=['M1','M2','M3'],EVENING=['E1','E2','E3','E4'];
const TIMES={M1:'9:00 AM – 11:00 AM',M2:'10:00 AM – 12:00 PM',M3:'11:00 AM – 1:00 PM',E1:'5:00 PM – 7:00 PM',E2:'7:00 PM – 9:00 PM',E3:'9:00 PM – 11:00 PM',E4:'3:00 PM – 5:00 PM'};
const ROADMAP=[['Week 1','Flowcharts, variables, conditionals, loops, patterns, functions'],['Week 2','Arrays, 2D arrays'],['Week 3','Sorting, time and space complexity, binary search'],['Week 4','Strings, Java Collections'],['Week 5','Bit manipulation, recursion basics'],['Week 6','Backtracking'],['Week 7','Divide and conquer, OOP'],['Week 8','Linked lists'],['Week 9','Stacks, queues'],['Week 10','Binary trees, BST (part 1)'],['Week 11','Binary trees, BST (part 2)'],['Week 12','Heaps, hashing'],['Week 13','Tries, graphs (BFS/DFS)'],['Week 14','Graphs (topological sort, union find, shortest paths)'],['Week 15','Greedy'],['Week 16','Dynamic programming (part 1)'],['Week 17','Dynamic programming (part 2), segment trees if time remains']];
const COLORS=['#38E8E1','#579BEE','#9B78F5','#E879B5','#F2B45B','#70C98B','#F18472','#A6A9F7'];
const pad=n=>String(n).padStart(2,'0'),dateKey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parseDate=s=>{const a=s.split('-').map(Number);return new Date(a[0],a[1]-1,a[2]);};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const weekStart=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x;};
const pretty=s=>parseDate(s).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});
const hours=r=>(r.slots||[]).reduce((n,s)=>n+(s==='C1'?1:2),0);
const overlap=s=>s.includes('M1')&&s.includes('M2')?'M1 and M2 overlap from 10:00–11:00 AM.':s.includes('M2')&&s.includes('M3')?'M2 and M3 overlap from 11:00 AM–12:00 PM.':'';
const tone=i=>'tone-'+(i%COLORS.length);
function getStats(rows,name,today){const mine=rows.filter(r=>r.person===name),monday=dateKey(weekStart(today)),sunday=dateKey(addDays(weekStart(today),6)),week=mine.filter(r=>r.study_date>=monday&&r.study_date<=sunday),days=new Set(week.map(r=>r.study_date));let d=new Date(today);if(!mine.some(r=>r.study_date===dateKey(today)))d=addDays(d,-1);const logged=new Set(mine.map(r=>r.study_date));let streak=0;while(logged.has(dateKey(d))){streak++;d=addDays(d,-1);}return {week:week.reduce((n,r)=>n+hours(r),0),all:mine.reduce((n,r)=>n+hours(r),0),days:days.size,streak};}
function chartData(rows,today,profiles,weekly){const start=weekly?weekStart(today):addDays(today,-13),count=weekly?7:14;return Array.from({length:count},(_,i)=>{const d=addDays(start,i),day=rows.filter(r=>r.study_date===dateKey(d)),o={date:d.toLocaleDateString(undefined,weekly?{weekday:'short'}:{month:'short',day:'numeric'})};profiles.forEach(p=>o[p.username]=day.filter(r=>r.person===p.username).reduce((n,r)=>n+hours(r),0));return o;});}
function report(rows,today,profiles){const end=new Date(today),start=addDays(end,-29),list=rows.filter(r=>r.study_date>=dateKey(start)&&r.study_date<=dateKey(end)),daily=Array.from({length:30},(_,i)=>{const d=addDays(start,i),rs=list.filter(r=>r.study_date===dateKey(d));return {d,values:profiles.map(p=>rs.filter(r=>r.person===p.username).reduce((n,r)=>n+hours(r),0))};}),pdf=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'}),w=pdf.internal.pageSize.getWidth(),max=Math.max(2,...daily.flatMap(d=>d.values));pdf.setFont('helvetica','bold');pdf.setFontSize(19);pdf.text('Friends DSA Tracker — Monthly Report',14,18);pdf.setFont('helvetica','normal');pdf.setFontSize(9);pdf.text(start.toLocaleDateString()+' – '+end.toLocaleDateString()+' | Last 30 days',14,25);let xx=14;profiles.forEach((p,i)=>{pdf.setTextColor(i%2?90:107,i%2?112:144,i%2?140:113);pdf.text(p.username+': '+daily.reduce((n,d)=>n+d.values[i],0)+' hrs',xx,33);xx+=Math.min(55,(w-28)/Math.max(1,profiles.length));});const x0=18,y=105,cw=w-36,ch=58,gw=cw/30;daily.forEach((d,i)=>{d.values.forEach((v,j)=>{const bw=Math.max(.6,gw*.7/Math.max(1,profiles.length));pdf.setFillColor(...(j%2?[90,112,140]:[107,144,113]));pdf.rect(x0+i*gw+j*bw,y-v/max*ch,bw,v/max*ch,'F');});if(i%3===0||i===29){pdf.setFontSize(6);pdf.setTextColor(75);pdf.text(d.d.toLocaleDateString(undefined,{day:'numeric',month:'short'}),x0+i*gw+gw/2,y+5,{align:'center'});}});let yy=122;pdf.setFont('helvetica','bold');pdf.setFontSize(12);pdf.setTextColor(30);pdf.text('Topics covered',14,yy);yy+=8;pdf.setFont('helvetica','normal');pdf.setFontSize(8);list.sort((a,b)=>a.study_date.localeCompare(b.study_date)).forEach(r=>{const lines=pdf.splitTextToSize(pretty(r.study_date)+' | '+r.person+' | '+r.topic+' | '+hours(r)+' hrs',w-28);if(yy+lines.length*5>190){pdf.addPage();yy=18;}pdf.text(lines,14,yy);yy+=lines.length*5+2;});pdf.save('Friends-DSA-report-'+dateKey(end)+'.pdf');}
function StatCard({name,stats,index}){return <section className="stat-card"><div className="stat-head"><span className={'avatar '+tone(index)}>{name[0]?.toUpperCase()}</span><strong>{name}</strong><span className="muted tiny">Personal stats</span></div><div className="week-hours"><strong>{stats.week}</strong><span>hrs this week</span></div><div className="stat-grid"><div><Clock3/><strong>{stats.all}h</strong><span>All time</span></div><div><CalendarDays/><strong>{stats.days}</strong><span>Days logged this week</span></div><div><span className="streak-emoji" role="img" aria-label="fire">🔥</span><strong>{stats.streak}</strong><span>Current streak</span></div></div></section>;}

function LoginScreen({onDone}){const [mode,setMode]=useState('login'),[username,setUsername]=useState(''),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[visible,setVisible]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false);
async function submit(e){e.preventDefault();if(!db){setError('Supabase is not configured.');return;}setBusy(true);setError('');setNotice('');try{if(mode==='signup'){const n=username.trim();if(n.length<2||n.length>24)throw new Error('Display name must be 2–24 characters.');const {data,error}=await db.auth.signUp({email:email.trim(),password,options:{data:{username:n}}});if(error)throw error;if(data.session)onDone(data.session);else setNotice('Account created. Confirm your email, then sign in.');}else{const {data,error}=await db.auth.signInWithPassword({email:email.trim(),password});if(error)throw error;onDone(data.session);}}catch(e){setError(e.message||'Authentication failed.');}finally{setBusy(false);}}
return <main className="login-screen"><header className="login-topbar"><div className="login-brand-mark"><Activity size={20}/></div><span>FRIENDS DSA TRACKER</span></header><section className="login-card"><div className="login-profile"><span className="login-avatar samarth">F</span><span className="login-profile-copy"><strong>DSA STUDY HUB</strong><small>INDIVIDUAL ACCOUNTS · SHARED PROGRESS</small></span></div><div className="login-heading"><h1>{mode==='signup'?'Create your account':'Welcome back'}</h1><p>{mode==='signup'?'Join the shared DSA progress space':'Sign in to your workspace'}</p></div><form onSubmit={submit}>{mode==='signup'&&<><label className="login-label" htmlFor="username">DISPLAY NAME</label><div className="login-input-wrap"><Users size={18}/><input id="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Your name" required minLength={2} maxLength={24}/></div></>}<label className="login-label" htmlFor="email">EMAIL ADDRESS</label><div className="login-input-wrap"><Activity size={18}/><input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required autoComplete="email"/></div><label className="login-label" htmlFor="password">PASSWORD</label><div className={'login-input-wrap '+(error?'invalid':'')}><LockKeyhole size={18}/><input id="password" type={visible?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters" required minLength={8}/><button type="button" onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>{error&&<p className="login-error">{error}</p>}{notice&&<p className="login-private">{notice}</p>}<button className="login-submit" type="submit" disabled={busy}><LockKeyhole size={16}/>{busy?'Please wait…':mode==='signup'?'Create account':'Sign in'}</button></form><div className="login-footnote">{mode==='signup'?'Already registered?':'New here?'} <button className="auth-mode-btn" type="button" onClick={()=>{setMode(mode==='signup'?'login':'signup');setError('');setNotice('');}}>{mode==='signup'?'Sign in':'Create an account'}</button></div></section></main>;}

export default function App(){
const [quoteIndex,setQuoteIndex]=useState(0),[session,setSession]=useState(null),[authReady,setAuthReady]=useState(false),[profiles,setProfiles]=useState([]),[rows,setRows]=useState([]),[messages,setMessages]=useState([]);
const [date,setDate]=useState(dateKey(new Date())),[slots,setSlots]=useState([]),[topic,setTopic]=useState(''),[notes,setNotes]=useState(''),[customTopic,setCustomTopic]=useState('');
const [loading,setLoading]=useState(true),[error,setError]=useState(''),[notice,setNotice]=useState(''),[editing,setEditing]=useState(null),[showSettings,setShowSettings]=useState(false),[saving,setSaving]=useState(false);
const [selectedContact,setSelectedContact]=useState(''),[chatOpen,setChatOpen]=useState(false),[messageDraft,setMessageDraft]=useState(''),[codeMode,setCodeMode]=useState(false),[codeLanguage,setCodeLanguage]=useState('Python'),[chatLoading,setChatLoading]=useState(false),[chatSending,setChatSending]=useState(false),[chatError,setChatError]=useState('');
const today=useMemo(()=>new Date(),[]),user=session?.user,loginPerson=profiles.find(p=>p.id===user?.id)?.username||'';
useEffect(()=>{const t=setInterval(()=>setQuoteIndex(i=>(i+1)%QUOTES.length),5000);return()=>clearInterval(t);},[]);
useEffect(()=>{if(!db){setAuthReady(true);setLoading(false);return;}db.auth.getSession().then(({data})=>{setSession(data.session);setAuthReady(true);});const {data:{subscription}}=db.auth.onAuthStateChange((_e,s)=>{setSession(s);if(!s){setProfiles([]);setRows([]);setMessages([]);setSelectedContact('');}});return()=>subscription.unsubscribe();},[]);
useEffect(()=>{document.body.classList.toggle('is-auth-locked',!session);return()=>document.body.classList.remove('is-auth-locked');},[session]);
async function loadProfiles(){if(!db||!user)return;const {data,error}=await db.from('profiles').select('id,username,created_at').order('username');if(error){setError(error.message);return;}setProfiles(data||[]);if(!selectedContact){const first=(data||[]).find(p=>p.id!==user.id);if(first)setSelectedContact(first.id);}}
async function loadRows(){if(!db||!user){setLoading(false);return;}setLoading(true);const {data,error}=await db.from('study_logs').select('*').order('study_date',{ascending:false}).order('created_at',{ascending:false});if(error)setError(error.message);else{setRows(data||[]);setError('');}setLoading(false);}
async function loadMessages(){if(!db||!user)return;setChatLoading(true);const {data,error}=await db.from('messages').select('*').or('sender_id.eq.'+user.id+',recipient_id.eq.'+user.id).order('created_at');if(error)setChatError('Messaging is unavailable. Check the database setup.');else{setMessages(data||[]);setChatError('');}setChatLoading(false);}
useEffect(()=>{if(!user)return;loadProfiles();loadRows();loadMessages();},[user?.id]);
useEffect(()=>{if(!db||!user)return;const ch=db.channel('friends-tracker-live').on('postgres_changes',{event:'*',schema:'public',table:'study_logs'},loadRows).on('postgres_changes',{event:'*',schema:'public',table:'profiles'},loadProfiles).on('postgres_changes',{event:'*',schema:'public',table:'messages'},loadMessages).subscribe();return()=>db.removeChannel(ch);},[user?.id]);
const contacts=profiles.filter(p=>p.id!==user?.id),other=profiles.find(p=>p.id===selectedContact),conversation=messages.filter(m=>(m.sender_id===user?.id&&m.recipient_id===selectedContact)||(m.sender_id===selectedContact&&m.recipient_id===user?.id)),unread=messages.filter(m=>m.sender_id===selectedContact&&m.recipient_id===user?.id&&!m.read_at).length;
const chosenTopic=customTopic.trim()||topic.trim(),conflict=overlap(slots),stats=useMemo(()=>Object.fromEntries(profiles.map(p=>[p.username,getStats(rows,p.username,today)])),[profiles,rows,today]);
const weekChart=useMemo(()=>chartData(rows,today,profiles,true),[rows,today,profiles]),fortnight=useMemo(()=>chartData(rows,today,profiles,false),[rows,today,profiles]),topics=ROADMAP.map(x=>({label:x[0]+' · '+x[1],value:x[1]}));
function toggleSlot(s){setSlots(old=>old.includes(s)?old.filter(x=>x!==s):old.concat(s));}
function resetForm(){setSlots([]);setTopic('');setCustomTopic('');setNotes('');setEditing(null);}
function startEdit(r){if(r.user_id!==user.id)return;setEditing(r.id);setDate(r.study_date);setSlots(r.slots||[]);setTopic(r.topic);setCustomTopic('');setNotes(r.notes||'');window.scrollTo({top:0,behavior:'smooth'});}
async function saveEntry(e){e.preventDefault();if(!db||!user||!slots.length||!chosenTopic||conflict)return;setSaving(true);setError('');setNotice('');const payload={user_id:user.id,person:loginPerson,study_date:date,slots:slots.slice().sort(),topic:chosenTopic,notes};const result=editing?await db.from('study_logs').update({...payload,updated_at:new Date().toISOString()}).eq('id',editing).eq('user_id',user.id):await db.from('study_logs').insert(payload);if(result.error)setError(result.error.message);else{setNotice(editing?'Entry updated.':'Study session saved.');resetForm();await loadRows();}setSaving(false);}
async function deleteEntry(id){if(!window.confirm('Delete this study entry?'))return;const {error}=await db.from('study_logs').delete().eq('id',id).eq('user_id',user.id);if(error)setError(error.message);else{setNotice('Entry deleted.');await loadRows();}}
async function openChat(id){setSelectedContact(id);setChatOpen(true);const {error}=await db.from('messages').update({read_at:new Date().toISOString()}).eq('sender_id',id).eq('recipient_id',user.id).is('read_at',null);if(error)setChatError(error.message);else loadMessages();}
async function sendMessage(e){e.preventDefault();if(!messageDraft.trim()||!selectedContact||chatSending)return;setChatSending(true);const {error}=await db.from('messages').insert({sender_id:user.id,recipient_id:selectedContact,body:messageDraft.trim(),message_type:codeMode?'code':'text',code_language:codeMode?codeLanguage:null});if(error)setChatError(error.message);else{setMessageDraft('');loadMessages();}setChatSending(false);}
async function signOut(){await db.auth.signOut();setSession(null);}
const grouped=rows.reduce((a,r)=>{(a[r.study_date]||(a[r.study_date]=[])).push(r);return a;},{});
if(!authReady)return <main className="login-screen"><div className="login-card">Loading workspace…</div></main>;
if(!db)return <main className="page"><div className="setup-card"><div className="brand-mark"><Activity/></div><h1>Connect the friends database</h1><p className="muted">Add this portal's separate Supabase URL and public key in the GitHub repository secrets. It does not share the original tracker database.</p></div></main>;
if(!session)return <LoginScreen onDone={setSession}/>;
return <main className="page">
<header className="topbar"><div className="brand"><div className="brand-mark"><Activity/></div><div><div className="eyebrow">FRIENDS COMMUNITY</div><h1>DSA Study Tracker</h1></div></div><div className="topbar-actions"><div className="live-pill"><span/>{profiles.length} members</div><span className="muted tiny">{loginPerson||user.email}</span><button className="lock-btn" onClick={signOut}><LogOut size={14}/> Sign out</button></div></header>
<section className="intro"><div><div className="eyebrow">CONSISTENCY OVER INTENSITY</div><h2>Your progress, <em>in hours.</em></h2><p className="rotating-quote" key={quoteIndex}>{QUOTES[quoteIndex]}</p></div><div className="intro-icon"><BookOpen size={30}/></div></section>
{error&&<div className="alert error"><AlertTriangle size={17}/>{error}</div>}{notice&&<div className="alert success"><Check size={17}/>{notice}<button className="icon-btn" onClick={()=>setNotice('')}><X size={15}/></button></div>}
<section className="section-head"><div><div className="eyebrow">OVERVIEW</div><h3>Community stats</h3></div><div className="overview-actions"><button className="ghost-btn" onClick={()=>report(rows,today,profiles)} disabled={loading}><NotebookPen size={15}/> Download monthly report PDF</button><button className="ghost-btn" onClick={loadRows}><RefreshCw size={15}/> Refresh</button></div></section>
<div className="stats-row">{profiles.map((p,i)=><StatCard key={p.id} name={p.username} stats={stats[p.username]||{week:0,all:0,days:0,streak:0}} index={i}/>)}</div>
<section className="charts-grid"><div className="panel chart-panel"><div className="panel-title"><div><div className="eyebrow">THIS WEEK</div><h3>Daily study hours</h3></div><span className="chart-tag">Mon – Sun</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={weekChart} barGap={5} margin={{top:10,right:8,left:-18,bottom:0}}><defs><linearGradient id="nycWeekBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#38E8E1"/><stop offset="52%" stopColor="#48B8D0"/><stop offset="100%" stopColor="#5B78C7"/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8ebef"/><XAxis dataKey="date" tick={{fontSize:11,fill:'#7b8492'}} axisLine={false} tickLine={false}/><YAxis allowDecimals={false}/><Tooltip/><Legend/>{profiles.map((p,i)=><Bar key={p.id} dataKey={p.username} fill={COLORS[i%COLORS.length]} radius={[4,4,0,0]}/>)}</BarChart></ResponsiveContainer></div></div>
<div className="panel chart-panel"><div className="panel-title"><div><div className="eyebrow">LAST 14 DAYS</div><h3>Study consistency</h3></div><span className="chart-tag">Hours / day</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={fortnight} barGap={3} margin={{top:10,right:8,left:-18,bottom:0}}><defs><linearGradient id="nycFortnightBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#38E8E1"/><stop offset="52%" stopColor="#48B8D0"/><stop offset="100%" stopColor="#5B78C7"/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8ebef"/><XAxis dataKey="date" interval={1}/><YAxis allowDecimals={false}/><Tooltip/><Legend/>{profiles.map((p,i)=><Bar key={p.id} dataKey={p.username} fill={COLORS[i%COLORS.length]} radius={[3,3,0,0]}/>)}</BarChart></ResponsiveContainer></div></div></section>
<div className="chat-section-wrap"><section className="section-head chat-heading"><div><div className="eyebrow">YOUR CONVERSATIONS</div><h3><MessageCircle size={19}/> Direct messages</h3><p>Message any registered member or exchange code snippets.</p></div></section>
{contacts.length===0?<div className="empty-state">Invite friends to register; their profiles will appear here.</div>:<><div className="chat-contacts-list">{contacts.map(p=>{const i=profiles.findIndex(x=>x.id===p.id),n=messages.filter(m=>m.sender_id===p.id&&m.recipient_id===user.id&&!m.read_at).length;return <button type="button" className="chat-contact" key={p.id} onClick={()=>openChat(p.id)}><span className={'chat-contact-avatar '+tone(i)}>{p.username[0].toUpperCase()}</span><span className="chat-contact-details"><strong>{p.username}</strong><small>{chatOpen&&selectedContact===p.id?'Conversation open':'Open conversation'}</small></span>{n>0&&<span className="chat-unread-dot" aria-label={n+' unread messages'}/>}<span className="chat-contact-arrow">View chat <ArrowUpRight size={14}/></span></button>;})}</div>
{chatOpen&&other&&<section className="panel chat-panel"><div className="chat-panel-top"><strong>Chat with {other.username}</strong><button className="ghost-btn" onClick={()=>setChatOpen(false)}><X size={14}/> Close</button></div><div className="chat-thread" aria-live="polite">{chatLoading?<div className="empty-state">Loading conversation…</div>:conversation.length===0?<div className="empty-state"><MessageCircle size={24}/><strong>No messages yet</strong><span>Start your conversation with {other.username}.</span></div>:conversation.map(m=><article className={'chat-message '+(m.sender_id===user.id?'mine':'theirs')} key={m.id}><div className="chat-message-meta"><strong>{m.sender_id===user.id?loginPerson:other.username}</strong><time>{new Date(m.created_at).toLocaleString([],{dateStyle:'medium',timeStyle:'short'})}</time></div>{m.message_type==='code'?<div className="code-message"><div className="code-message-head"><span><Code2 size={14}/> {m.code_language||'Code'}</span><button className="icon-btn" title="Copy code" onClick={()=>navigator.clipboard?.writeText(m.body)}><Copy size={14}/></button></div><pre><code>{m.body}</code></pre></div>:<p className="chat-message-body">{m.body}</p>}</article>)}</div>{chatError&&<div className="alert error compact">{chatError}</div>}<form className="chat-composer" onSubmit={sendMessage}><div className="chat-composer-tools"><button type="button" className={'ghost-btn '+(codeMode?'active-tool':'')} onClick={()=>setCodeMode(v=>!v)}><Code2 size={15}/>{codeMode?'Code message':'Add code'}</button>{codeMode&&<label className="language-select">Language<select value={codeLanguage} onChange={e=>setCodeLanguage(e.target.value)}><option>Python</option><option>C++</option><option>Java</option><option>JavaScript</option><option>C</option><option>SQL</option><option>Other</option></select></label>}</div><textarea className={codeMode?'chat-input code-input':'chat-input'} rows={codeMode?9:3} value={messageDraft} onChange={e=>setMessageDraft(e.target.value)} placeholder={codeMode?'Write or paste your code here…':'Write a message…'}/><div className="chat-send-row"><span>{codeMode?'Code is sent as text; no execution takes place.':'Messages are shared with '+other.username+'.'}</span><button className="primary-btn" type="submit" disabled={!messageDraft.trim()||chatSending}><Send size={15}/>{chatSending?'Sending…':'Send'}</button></div></form></section>}</>}
</div>
<section className="section-head log-heading"><div><div className="eyebrow">DAILY CHECK-IN</div><h3>{editing?'Edit your entry':'Log a study session'}</h3><p>Each selected slot counts for the hours shown.</p></div></section>
<form className="panel form-panel" onSubmit={saveEntry}><div className="field-label">I'M LOGGING AS</div><div className="person-switch"><button type="button" className="selected" disabled><span className="avatar small">{loginPerson[0]?.toUpperCase()}</span>{loginPerson}</button></div>
<div className="field"><label htmlFor="study-date">Study date</label><input id="study-date" type="date" value={date} onChange={e=>setDate(e.target.value)} required/></div>
<div className="slot-columns"><div><div className="field-label">MORNING SLOTS</div><div className="slot-grid morning">{MORNING.map(s=><button type="button" key={s} className={'slot '+(slots.includes(s)?'active':'')} onClick={()=>toggleSlot(s)}><strong>{s}</strong><small className="slot-time">{TIMES[s]}</small><small>2 study hours</small></button>)}<button type="button" className={'slot custom-slot '+(slots.includes('C1')?'active':'')} onClick={()=>toggleSlot('C1')}><strong>C1 <span className="custom-slot-name">(Custom)</span></strong><small className="slot-time">Flexible study block</small><small>1 study hour</small></button><button type="button" className={'slot custom-slot '+(slots.includes('C2')?'active':'')} onClick={()=>toggleSlot('C2')}><strong>C2 <span className="custom-slot-name">(Custom)</span></strong><small className="slot-time">Flexible study block</small><small>2 study hours</small></button></div></div><div><div className="field-label">EVENING / NIGHT SLOTS</div><div className="slot-grid evening">{EVENING.map(s=><button type="button" key={s} className={'slot '+(slots.includes(s)?'active':'')} onClick={()=>toggleSlot(s)}><strong>{s}</strong><small className="slot-time">{TIMES[s]}</small><small>2 study hours</small></button>)}</div></div></div>
{conflict&&<div className="alert error compact"><AlertTriangle size={16}/>{conflict} Remove one overlapping slot.</div>}<div className="hours-summary"><div><span className="muted">Selected slots</span><strong>{slots.length} <small>/ 9</small></strong></div><div className="hours-total"><span className="muted">Total study time</span><strong>{slots.reduce((n,s)=>n+(s==='C1'?1:2),0)}<small> hrs</small></strong></div></div>
<div className="field"><label htmlFor="topic">Topic studied</label><select id="topic" value={topic} onChange={e=>{setTopic(e.target.value);setCustomTopic('');}}><option value="">Choose a SigmaX roadmap topic…</option>{topics.map(t=><option key={t.label} value={t.value}>{t.label}</option>)}</select></div><div className="field"><label htmlFor="custom-topic">Or enter a custom topic</label><input id="custom-topic" value={customTopic} onChange={e=>setCustomTopic(e.target.value)} placeholder="e.g. Two pointers, recursion practice"/></div><div className="field"><label htmlFor="notes">Additional details / comments <span className="muted">(optional)</span></label><textarea id="notes" rows="4" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="What did you cover? What was difficult? Add any notes for later…"/></div><div className="form-actions"><button className="primary-btn" type="submit" disabled={saving||!slots.length||!chosenTopic||!!conflict}>{saving?'Saving…':<><Plus size={17}/> {editing?'Save changes':'Add study entry'}</>}</button>{editing&&<button className="ghost-btn" type="button" onClick={resetForm}>Cancel edit</button>}</div></form>
<details className="settings panel" open={showSettings} onToggle={e=>setShowSettings(e.currentTarget.open)}><summary><span><Users size={17}/> Members & preferences</span><ChevronDown size={17}/></summary><div className="settings-content"><p>Registered members in this independent portal.</p><div className="name-pills">{profiles.map(p=><span key={p.id}>{p.username}</span>)}</div><small>Everyone can view community progress. Only you can edit or delete your own study entries.</small></div></details>
<section className="section-head activity-heading"><div><div className="eyebrow">COMMUNITY HISTORY</div><h3>Study log</h3><p>All members' entries, grouped by date. Only your entries have edit and delete controls.</p></div></section>
<div className="shared-log">{loading?<div className="empty-state">Loading study history…</div>:!Object.keys(grouped).length?<div className="empty-state"><NotebookPen size={25}/><strong>No sessions logged yet</strong><span>Your first study entry will appear here.</span></div>:Object.keys(grouped).sort((a,b)=>b.localeCompare(a)).map(day=><section className="day-group" key={day}><div className="day-heading"><CalendarDays size={16}/><strong>{pretty(day)}</strong><span>{grouped[day].reduce((n,r)=>n+hours(r),0)} total hrs logged</span></div>{grouped[day].map(r=>{const i=profiles.findIndex(p=>p.username===r.person);return <article className="log-entry" key={r.id}><div className={'avatar '+tone(Math.max(0,i))}>{r.person[0]?.toUpperCase()}</div><div className="entry-main"><div className="entry-top"><strong>{r.person}</strong><span className="entry-hours">{hours(r)} hrs</span></div><div className="entry-topic">{r.topic}</div><div className="entry-slots">{(r.slots||[]).map(s=><span key={s}>{s}</span>)}</div>{r.notes&&<p className="entry-notes">{r.notes}</p>}</div>{r.user_id===user.id&&<div className="entry-actions"><button className="icon-btn" title="Edit your entry" onClick={()=>startEdit(r)}><Pencil size={15}/></button><button className="icon-btn danger-icon" title="Delete entry" onClick={()=>deleteEntry(r.id)}><Trash2 size={15}/></button></div>}</article>;})}</section>)}</div>
<footer><span>FRIENDS DSA TRACKER</span><span>Built for consistency · 17-week SigmaX roadmap</span></footer></main>;
}
