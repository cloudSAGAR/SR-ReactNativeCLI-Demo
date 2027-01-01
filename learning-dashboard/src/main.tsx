import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import tasks from '../../learning-data/tasks.json';
import modules from '../../learning-data/curriculum.json';
import generatedDocs from './docs.generated.json';
const docs: Record<string,string> = generatedDocs;
import './style.css';

const guidance = docs['CLAUDE.md'];
const repo='https://github.com/cloudSAGAR/SR-ReactNativeCLI-Demo';
const sections=['Overview','Assignment Tracker','Learning Center','Prompt Laboratory','Development Journal','Testing Laboratory','Security Center','Evidence Library','Final Submission'] as const;
type Section=typeof sections[number];
const icons:Record<Section,string>={
 'Overview':'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 'Assignment Tracker':'M6 4h12v17H6z M9 8h6 M9 12h6 M9 16h4',
 'Learning Center':'M3 5c4-2 7-1 9 1 2-2 5-3 9-1v14c-4-2-7-1-9 1-2-2-5-3-9-1z M12 6v14',
 'Prompt Laboratory':'M4 5h16v12H9l-5 4z M8 9h8 M8 13h5',
 'Development Journal':'M6 3h13v18H6z M9 7h7 M9 11h7 M9 15h4',
 'Testing Laboratory':'M9 3h6 M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3 M7 16h10',
 'Security Center':'M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M9 12l2 2 4-4',
 'Evidence Library':'M3 6h7l2 3h9v11H3z',
 'Final Submission':'M6 3h9l4 4v14H6z M15 3v5h4 M9 14l2 2 5-5'
};
function Icon({name}:{name:Section}){return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]}/></svg>}
function read<T,>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}}
function write(key:string,value:unknown){try{localStorage.setItem(key,JSON.stringify(value))}catch{/* Storage may be unavailable */}}
const prompts=[
 ['Explain the filter in SearchScreen.tsx using the Apple example.','Names the file and example.','Fix search.','No symptom or scope.','Explain how SearchScreen handles surrounding whitespace and propose a test.'],
 ['Propose a test for an empty search result without changing code.','Defines scope and outcome.','Make it better.','No success criterion.','Suggest one readability improvement in Header.tsx without changing behavior.'],
 ['Explain useState in BasicScreen to an Android engineer.','Names audience and concept.','Teach React.','Too broad.','Explain the counter state in BasicScreen with one example.'],
 ['Compare two ways to type the tab names in App.tsx. List trade-offs.','Requests a bounded comparison.','Write tests.','No target or cases.','Propose a Jest test for switching from Basic to Search.'],
 ['Draft three acceptance checks for the AI Training feed.','Specifies deliverable and count.','Add AI everywhere.','No user need.','Propose a learning feed for the existing app and list its acceptance criteria.']
];
type Notes=Record<string,string>;
type Entry={prompt:string;response:string;decision:string;date:string};
function App(){
 const [section,setSection]=useState<Section>('Overview');
 const [query,setQuery]=useState('');
 const [filter,setFilter]=useState('All statuses');
 const [expanded,setExpanded]=useState<string>('');
 const [moduleId,setModuleId]=useState(1);
 const [notes,setNotes]=useState<Notes>(()=>read('lab-notes',{}));
 const [done,setDone]=useState<Record<string,boolean>>(()=>read('lab-exercises',{}));
 const [entries,setEntries]=useState<Entry[]>(()=>read('lab-prompts',[]));
 const [draft,setDraft]=useState({prompt:'',response:'',decision:''});
 const [doc,setDoc]=useState<{title:string;body:string}|null>(null);
 const [showAnswer,setShowAnswer]=useState('');
 const [notice,setNotice]=useState('');
 const [menu,setMenu]=useState(false);
 const navigate=(s:Section)=>{setSection(s);setQuery('');setFilter('All statuses');setExpanded('');setMenu(false);window.scrollTo(0,0)};
 function saveNote(k:string,v:string){const n={...notes,[k]:v};setNotes(n);write('lab-notes',n)}
 function toggleDone(k:string){const n={...done,[k]:!done[k]};setDone(n);write('lab-exercises',n)}
 function openDoc(t:typeof tasks[number]){
  const key=t.location in docs?t.location:undefined;
  setDoc({title:t.id+' · '+t.title,body:t.location==='CLAUDE.md'?guidance:(key?docs[key]:'Document pending.')});
 }
 const count=Object.values(done).filter(Boolean).length;
 const complete=tasks.filter(t=>['Completed','Approved'].includes(t.status)).length;
 const matches=tasks.filter(t=>(filter==='All statuses'||t.status===filter)&&JSON.stringify(t).toLowerCase().includes(query.toLowerCase()));
 const currentModule=modules.find(m=>m.id===moduleId)!;
 function exportNotes(){
  const blob=new Blob([JSON.stringify({notes,exercises:done,promptHistory:entries},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='lab-personal-records.json';a.click();URL.revokeObjectURL(url);
 }
 const taskRow=(t:typeof tasks[number])=><article className="task" key={t.id}>
  <button className="taskhead" onClick={()=>setExpanded(expanded===t.id?'':t.id)} aria-expanded={expanded===t.id}>
   <span className="taskid">{t.id}</span><span className="taskname"><strong>{t.title}</strong><small>{t.objective}</small></span><span className={'badge '+t.status.replaceAll(' ','-').toLowerCase()}>{t.status}</span><span className="chev">{expanded===t.id?'−':'+'}</span>
  </button>
  {expanded===t.id&&<div className="details"><div className="detailgrid"><div><label>Practice activity</label><p>{t.practice}</p></div><div><label>Evidence / output</label><p>{t.output}</p></div><div><label>Dependencies</label><p>{t.dependencies}</p></div><div><label>Evidence status</label><p>{t.evidence}</p></div></div>
  {t.id==='U01'&&<div className="rules"><label>10 rules from the first session</label><p><a href="https://notebooklm.link.google/53V7l2mdO14p" target="_blank" rel="noreferrer">Foundations of AI-Assisted Software Engineering ↗</a></p><ol>{(docs[t.location]||'').split('## Rules and practical examples')[1]?.split('## Practice exercise')[0].split('\n').filter(line=>/^\d+\. /.test(line)).map((line,i)=><li key={i}>{line.replace(/^\d+\. /,'').replaceAll('**','')}</li>)}</ol></div>}
  <button className="linkbutton" onClick={()=>openDoc(t)}>Read assignment document ↗</button>
  <label>Personal notes</label><textarea value={notes[t.id]||''} onChange={e=>saveNote(t.id,e.target.value)} placeholder="Record your observations…"/></div>}
 </article>;
 return <div className="shell">
 <aside className={menu?'sidebar open':'sidebar'}>
  <div className="brand"><div className="mark">×</div><div><strong>React Native Lab</strong><small>ENGINEERING WORKSPACE</small></div></div>
  <div className="navlabel">WORKSPACE</div>
  <nav>{sections.map(s=><button key={s} className={section===s?'selected':''} onClick={()=>navigate(s)}><Icon name={s}/>{s}</button>)}</nav>
  <div className="sidefoot"><div className="profileIcon">MJ</div><div><strong>Mahesh Joya</strong><small>Project manager</small><a href={repo} target="_blank" rel="noreferrer">GitHub repository ↗</a></div></div>
 </aside>
 <main>
 <header className="top"><button className="menubtn" onClick={()=>setMenu(!menu)}>☰</button><span>Lab workspace <b>/</b> {section}</span><a className="repoButton" href={repo} target="_blank" rel="noreferrer">Repository ↗</a></header>
 <div className="content">
 {section==='Overview'&&<>
  <div className="overviewGrid">
  <section className="hero"><div className="heroText"><div className="eyebrow">PRACTICAL ENGINEERING LAB</div><h1>AI × React Native Lab</h1><p>Learning, implementation and submission workspace for the AI engineering assignment.</p><div className="heroMeta"><span>PROJECT MANAGER</span> Mahesh Joya</div></div>
  <svg className="art" viewBox="0 0 240 190" aria-hidden="true"><defs><linearGradient id="cube" x2="1" y2="1"><stop stopColor="#9bafff"/><stop offset="1" stopColor="#5b72ef"/></linearGradient></defs><g stroke="#a6b7ff" strokeWidth="1.4" strokeLinejoin="round"><path d="M120 15 205 60 120 105 35 60Z" fill="url(#cube)"/><path d="M35 60 120 105 120 166 35 121Z" fill="#4359bf"/><path d="M120 105 205 60 205 121 120 166Z" fill="#33479d"/><path d="M120 32 174 60 120 88 66 60Z" fill="#748af0"/><path d="M90 60 108 51 M90 60 108 69 M150 60 132 51 M150 60 132 69" fill="none" strokeWidth="3"/></g><g fill="#9bafff"><circle cx="17" cy="35" r="3"/><circle cx="218" cy="29" r="4"/><circle cx="222" cy="144" r="2"/></g></svg></section>
  <div className="metricCard"><span className="metricIcon">▤</span><strong>{tasks.length}</strong><small>Requirements</small><div className="miniBars">{tasks.map(t=><i key={t.id} className={t.status==='Not Started'?'dim':''}/>)}</div></div>
  <div className="metricCard"><span className="metricIcon">▥</span><strong>{modules.length}</strong><small>Learning modules</small><div className="miniLine"/></div>
  </div>
  <div className="chartGrid">
   <section className="chartCard"><div className="chartTitle"><div><h2>Assignment status</h2><p>U01–U15 work distribution</p></div><button className="subtle" onClick={()=>navigate('Assignment Tracker')}>View tasks →</button></div>
    <div className="donutArea"><div className="donut" style={{background:statusGradient(tasks)}}><div><strong>{tasks.length}</strong><small>Tasks</small></div></div>
    <div className="legend">{['Completed','Approved','Ready for Review','In Progress','Blocked','Not Started'].map((s,i)=><div key={s}><i style={{background:statusColors[i]}}/><span>{s}</span><b>{tasks.filter(t=>t.status===s).length}</b></div>)}</div></div>
   </section>
   <section className="chartCard"><div className="chartTitle"><div><h2>Learning activity</h2><p>Exercises checked by module</p></div><button className="subtle" onClick={()=>navigate('Learning Center')}>Lessons →</button></div>
    <div className="activityChart">{modules.map(m=>{const checked=m.topics.filter((_,i)=>done['M'+m.id+'.'+(i+1)]).length;return <div className="barRow" key={m.id}><span>M{m.id}</span><div><i style={{width:(checked/m.topics.length*100)+'%'}}/></div><b>{checked}/{m.topics.length}</b></div>})}</div>
   </section>
  </div>
  <div className="stats">{[['15','Assignment requirements','U01–U15 tracked'],['6','Learning modules','Structured curriculum'],[String(complete),'Completed tasks','Evidence-based status'],[String(count),'Exercises checked','Personal progress']].map(([v,t,d])=><div className="stat" key={t}><small>{t}</small><strong>{v}</strong><span>{d}</span></div>)}</div>
  <div className="heading"><div><div className="eyebrow dark">ASSIGNMENT</div><h2>Requirement progress</h2><p>Track the work and evidence for each submission item.</p></div><button className="outline" onClick={()=>navigate('Assignment Tracker')}>View all tasks →</button></div>
  <div className="progress"><div><span>Submission completion</span><strong>{complete} / 15</strong></div><div className="track"><i style={{width:(complete/15*100)+'%'}}/></div></div>
  <div className="tasklist">{tasks.slice(0,5).map(taskRow)}</div>
  <div className="callout"><strong>Pending decisions</strong><p>U05 needs the required course. U06 needs authorized specification approval. U11 review evidence and U15 manager rating remain pending.</p></div>
 </>}
 {section==='Assignment Tracker'&&<><Page title="Assignment Tracker" subtitle="All fifteen requirements, their practice activities and evidence."/><div className="toolbar"><input placeholder="Search requirements…" value={query} onChange={e=>setQuery(e.target.value)}/><select value={filter} onChange={e=>setFilter(e.target.value)}>{['All statuses','Not Started','In Progress','Blocked','Ready for Review','Completed','Approved'].map(s=><option key={s}>{s}</option>)}</select></div><div className="tasklist">{matches.map(taskRow)}{!matches.length&&<p>No matching requirements.</p>}</div></>}
 {section==='Learning Center'&&<><Page title="Learning Center" subtitle="Six modules with examples, exercises and knowledge checks."/><div className="moduleTabs">{modules.map(m=><button className={m.id===moduleId?'active':''} key={m.id} onClick={()=>setModuleId(m.id)}>M{m.id} · {m.title}</button>)}</div>
 <h2>{currentModule.title}</h2><p className="muted">Complete each exercise and answer its knowledge check before marking it done.</p>
 {currentModule.topics.map((t,i)=>{const k='M'+moduleId+'.'+(i+1);return <article className="lesson" key={k}><div className="eyebrow dark">{k}</div><h3>{t.title}</h3><p>{t.what}</p><div className="detailgrid"><div><label>Why it matters</label><p>{t.why}</p></div><div><label>React Native example</label><p>{t.example}</p></div><div><label>Exercise</label><p>{t.exercise}</p></div><div><label>Knowledge check</label><p>{t.question}</p><button className="linkbutton" onClick={()=>setShowAnswer(showAnswer===k?'':k)}>{showAnswer===k?'Hide answer':'Show reference answer'}</button>{showAnswer===k&&<p>{t.answer}</p>}</div></div>
 <textarea placeholder="Record exercise result and your answer…" value={notes[k]||''} onChange={e=>saveNote(k,e.target.value)}/><label className="check"><input type="checkbox" checked={!!done[k]} disabled={!notes[k]?.trim()&&!done[k]} onChange={()=>toggleDone(k)}/> I completed this exercise and knowledge check</label></article>})}</>}
 {section==='Prompt Laboratory'&&<><Page title="Prompt Laboratory" subtitle="U02 teaching examples and your actual prompt history."/>
 {prompts.map(([good,why,bad,problem,improved],i)=><article className="lesson" key={good}><div className="eyebrow dark">EXAMPLE {i+1} · U02</div><div className="detailgrid"><div><label>Good prompt</label><p>{good}</p><small>{why}</small></div><div><label>Bad prompt</label><p>{bad}</p><small>{problem}</small></div></div><label>Improved prompt</label><p>{improved}</p></article>)}
 <article className="lesson"><h3>Record a practice session</h3>{(['prompt','response','decision'] as const).map(k=><label key={k}>{k}<textarea value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/></label>)}<button className="primary" disabled={!draft.prompt.trim()||!draft.decision.trim()} onClick={()=>{const n=[{...draft,date:new Date().toISOString()},...entries];setEntries(n);write('lab-prompts',n);setDraft({prompt:'',response:'',decision:''})}}>Save locally</button></article>
 {entries.map((e,i)=><article className="lesson" key={i}><small>{e.date}</small><h3>{e.prompt}</h3><p>{e.response}</p><label>Decision</label><p>{e.decision}</p></article>)}</>}
 {section==='Development Journal'&&<><Page title="Development Journal" subtitle="Recorded development sessions and decisions."/><article className="lesson"><div className="eyebrow dark">INITIAL SESSION · U04 / U06</div><h3>Workspace setup</h3><p>Created the learning branch, drafted project guidance and U06, and prepared shared learning records. Mobile implementation awaits specification approval.</p><button className="linkbutton" onClick={()=>setDoc({title:'Development journal',body:docs['docs/development-log/2027-01-01-initial.md']||'Journal pending.'})}>Read session record ↗</button></article></>}
 {section==='Testing Laboratory'&&<><Page title="Testing Laboratory" subtitle="Actual test execution records and regression evidence."/><div className="callout"><strong>Feature validation pending</strong><p>Mobile feature tests and simulator evidence await U06 approval. Recorded results will appear here when documented.</p></div><button className="outline" onClick={()=>openDoc(tasks.find(t=>t.id==='U10')!)}>Read U10 record</button></>}
 {section==='Security Center'&&<><Page title="Security Center" subtitle="U11 external review evidence tracker."/><div className="callout"><strong>External review pending</strong><p>No scan results or reviewer findings have been supplied. Record authorized review evidence, severity, remediation and verification when available.</p></div><button className="outline" onClick={()=>openDoc(tasks.find(t=>t.id==='U11')!)}>Read U11 record</button></>}
 {section==='Evidence Library'&&<><Page title="Evidence Library" subtitle="Assignment documents and evidence availability."/><div className="tasklist">{tasks.map(taskRow)}</div></>}
 {section==='Final Submission'&&<><Page title="Final Submission" subtitle="Review the two submission links and outstanding evidence."/><article className="lesson"><h3>GitHub repository</h3><a href={repo} target="_blank" rel="noreferrer">{repo} ↗</a><p>Repository source and assignment documents.</p></article><article className="lesson"><h3>Dashboard link</h3><p>GitHub Pages deployment is configured. Use the published URL from the successful Actions run when available.</p></article><div className="callout"><strong>Manager review pending</strong><p>Final demo, certificate, approved specification and manager rating require actual evidence.</p></div><button className="primary" onClick={exportNotes}>Export personal records</button></>}
 <footer><span>AI × React Native Lab · Learning workspace</span><button className="linkbutton" onClick={()=>{exportNotes();setNotice('Personal records exported.')}}>Export local records</button></footer>
 {notice&&<div role="status" className="notice" onClick={()=>setNotice('')}>{notice} ×</div>}
 <p className="storageNote">Notes and exercise checks are stored in this browser only. Export records to retain or share them. Version-controlled documents remain the source of truth.</p>
 </div></main>
 {doc&&<div className="overlay" onClick={()=>setDoc(null)}><section className="dialog" role="dialog" aria-modal="true" aria-label={doc.title} onClick={e=>e.stopPropagation()}><div className="dialoghead"><h2>{doc.title}</h2><button className="outline" onClick={()=>setDoc(null)}>Close ×</button></div><pre>{doc.body}</pre></section></div>}
 </div>
}
const statusColors=['#6dd5b2','#4ab7d0','#a895ef','#6886ff','#e9ad62','#49576c'];
function statusGradient(items:typeof tasks){
 const statuses=['Completed','Approved','Ready for Review','In Progress','Blocked','Not Started'];
 let position=0;
 const stops=statuses.map((status,i)=>{const start=position;position+=items.filter(t=>t.status===status).length/items.length*100;return statusColors[i]+' '+start+'% '+position+'%'});
 return 'conic-gradient('+stops.join(',')+')';
}
function Page({title,subtitle}:{title:string;subtitle:string}){return <div className="pagehead"><div className="eyebrow dark">AI × REACT NATIVE LAB</div><h1>{title}</h1><p>{subtitle}</p></div>}
createRoot(document.getElementById('root')!).render(<App/>);
