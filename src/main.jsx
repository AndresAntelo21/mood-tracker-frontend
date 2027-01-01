import React, { useState, useEffect, useRef } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { createRoot } from 'react-dom/client'
import seed from '../data.json'
import './style.css'

const asset = (name) => `/assets/images/${name}`
const moods = {'-2': ['Very Sad', 'very-sad', '#ff9b99'], '-1': ['Sad', 'sad', '#b8b1ff'], 0: ['Neutral', 'neutral', '#89caff'], 1: ['Happy', 'happy', '#89e780'], 2: ['Very Happy', 'very-happy', '#ffc97c']}
const sleepLabel = (n) => n >= 9 ? '9+ hours' : n >= 7 ? '7-8 hours' : n >= 5 ? '5-6 hours' : n >= 3 ? '3-4 hours' : '0-2 hours'
const tags = ['Joyful','Down','Anxious','Calm','Excited','Frustrated','Lonely','Grateful','Overwhelmed','Motivated','Irritable','Peaceful','Tired','Hopeful','Confident','Stressed','Content','Disappointed','Optimistic','Restless']
const dateText = (date, options) => new Date(date).toLocaleDateString('en-US', options)
function Icon({name, className = ''}) { return <img className={className} src={asset(name)} alt="" /> }

const emptyDates = () => Array.from({length:11}, (_,i) => { const d=new Date();d.setDate(d.getDate()-10+i);return d })
const transition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
function useTransitionProps(distance = 12) {
  const reduced = useReducedMotion()
  return { initial: { opacity: 0, y: reduced ? 0 : distance }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: reduced ? 0 : -distance }, transition: reduced ? {duration: 0.1} : transition }
}
const localDate = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }
async function api(path, {method='GET', body, token}={}) { let r; try { r=await fetch((import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? 'https://mood-tracker-backend-navy.vercel.app' : '/backend'))+path, {method,headers:{...(body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:`Bearer ${token}`}:{})},body:body?JSON.stringify(body):undefined}) } catch { throw new Error('Cannot connect to the server. Please try again.') } const data=await r.json().catch(()=>({})); if(!r.ok) throw new Error(Array.isArray(data.message)?data.message.join(', '):data.message||'Something went wrong'); return data }
function Upload({avatar, setAvatar, setError}) { return <div className="upload"><img src={avatar || asset('avatar-placeholder.svg')} alt="Profile preview" /><div><p>Upload Image</p><small>Max 250KB, PNG or JPEG</small><label className="upload-button">Upload<input type="file" accept="image/png,image/jpeg" onChange={e=>{const f=e.target.files[0];if(!f)return;if(!['image/png','image/jpeg'].includes(f.type)||f.size>250*1024){setError('Please select a PNG or JPEG up to 250KB.');e.target.value='';return}const reader=new FileReader();reader.onload=()=>{setAvatar(reader.result);setError('')};reader.readAsDataURL(f)}} /></label></div></div> }
function ProfileForm({user, token, onSave, onClose}) { const [name,setName]=useState(user.name||'');const [avatar,setAvatar]=useState(user.avatar||'');const [error,setError]=useState('');const [busy,setBusy]=useState(false);return <form className={onClose?'modal':'auth-card'} onSubmit={async e=>{e.preventDefault();setBusy(true);setError('');try{const u=await api('/profile',{method:'PATCH',token,body:{name:name.trim(),...(avatar?{avatar}:{})}});onSave(u)}catch(err){setError(err.message)}finally{setBusy(false)}}}>{onClose&&<button type="button" className="close" onClick={onClose} aria-label="Close">×</button>}<h2>{onClose?'Settings':'Personalize your experience'}</h2><p className="auth-subtitle">{onClose?'Update your profile.':'Add your name and a profile picture to make Mood yours.'}</p><label className="auth-label">Name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Jane Appleseed" maxLength="30" required /></label><Upload avatar={avatar} setAvatar={setAvatar} setError={setError}/>{error&&<p className="error" role="alert">{error}</p>}<button className="primary auth-submit" disabled={busy}>{busy?'Saving...':onClose?'Save changes':'Start Tracking'}</button></form> }
function AuthCard({mode, onAuth, onSwitch, shouldFocus}) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const title = useRef(null)
  const animation = useTransitionProps(10)
  useEffect(() => { if (shouldFocus) title.current?.focus({preventScroll: true}) }, [shouldFocus])
  return <motion.form className="auth-card" {...animation} onSubmit={async e => {
    e.preventDefault(); setBusy(true); setError('')
    const f = new FormData(e.currentTarget)
    try { onAuth(await api('/auth/' + (mode === 'signup' ? 'register' : 'login'), {method:'POST', body:{email:f.get('email'), password:f.get('password')}})) }
    catch (err) { setError(err.message) } finally { setBusy(false) }
  }}>
    <div><h1 ref={title} tabIndex={-1}>{mode === 'signup' ? 'Create an account' : 'Welcome back!'}</h1><p className="auth-subtitle">{mode === 'signup' ? 'Join to track your daily mood and sleep with ease.' : 'Log in to continue tracking your mood and sleep.'}</p></div>
    <div className="auth-fields"><label className="auth-label">Email address<input type="email" name="email" placeholder="name@mail.com" autoComplete="email" required /></label><label className="auth-label">Password<input type="password" name="password" minLength="8" maxLength="72" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required /></label></div>
    {error && <p className="error" role="alert">{error}</p>}
    <div><button className="primary auth-submit" disabled={busy}>{busy ? 'Please wait...' : mode === 'signup' ? 'Sign Up' : 'Log In'}</button><p className="auth-switch">{mode === 'signup' ? 'Already got an account?' : "Haven’t got an account?"} <button type="button" disabled={busy} onClick={onSwitch}>{mode === 'signup' ? 'Log in.' : 'Sign up.'}</button></p></div>
  </motion.form>
}
function Auth({onAuth}) {
  const [mode, setMode] = useState('signup')
  const [hasSwitched, setHasSwitched] = useState(false)
  return <main className="auth-page"><img className="auth-logo" src={asset('logo.svg')} alt="Mood tracker"/><AnimatePresence mode="wait" initial={false}><AuthCard key={mode} mode={mode} onAuth={onAuth} shouldFocus={hasSwitched} onSwitch={() => {setHasSwitched(true);setMode(mode === 'signup' ? 'login' : 'signup')}} /></AnimatePresence></main>
}

function Root() {
  const [token,setToken]=useState(()=>localStorage.getItem('mood-token')||'')
  const [user,setUser]=useState(null)
  const [loading,setLoading]=useState(Boolean(token))
  const [loadError,setLoadError]=useState('')
  const animation = useTransitionProps(8)
  const logout=()=>{localStorage.removeItem('mood-token');setToken('');setUser(null)}
  useEffect(()=>{if(!token){setLoading(false);return}if(!user)setLoading(true);api('/profile',{token}).then(setUser).catch(e=>{if(e.message==='Please log in again')logout();else setLoadError(e.message)}).finally(()=>setLoading(false))},[token])
  let page, key
  if(loading) { key='loading'; page=<main className="auth-page">Loading...</main> }
  else if(loadError) { key='error'; page=<main className="auth-page"><p>{loadError}</p><button onClick={()=>location.reload()}>Retry</button></main> }
  else if(!token||!user) { key='auth'; page=<Auth onAuth={data=>{localStorage.setItem('mood-token',data.accessToken);setUser(data.user);setToken(data.accessToken)}}/> }
  else if(!user.name) { key='onboarding'; page=<main className="auth-page"><img className="auth-logo" src={asset('logo.svg')} alt="Mood tracker"/><ProfileForm user={user} token={token} onSave={setUser}/></main> }
  else { key='dashboard'; page=<App user={user} setUser={setUser} token={token} logout={logout}/> }
  return <AnimatePresence mode="wait" initial={false}><motion.div key={key} {...animation}>{page}</motion.div></AnimatePresence>
}

function App({user, setUser, token, logout}) {
  const modalAnimation = useTransitionProps(12)
  const [entries, setEntries] = useState([])
  const [error, setError] = useState('')
  const name = user.name
  useEffect(() => { api('/entries', {token}).then(setEntries).catch(e => setError(e.message)) }, [token])
  const [menu, setMenu] = useState(false), [settings, setSettings] = useState(false), [step, setStep] = useState(0), [selected, setSelected] = useState(null)
  const [draft, setDraft] = useState({mood: null, feelings: [], journalEntry: '', sleepHours: null})
  const latest = entries.at(-1), recent = entries.slice(-11), today = localDate(), loggedToday = entries.some(e => e.date === today)
  const avg = (items, key) => items.reduce((sum, e) => sum + e[key], 0) / items.length
  const last = entries.slice(-5), previous = entries.slice(-10,-5), moodAverage = last.length ? Math.max(-2, Math.min(2, Math.round(avg(last,'mood')))) : 0, sleepAverage = avg(last,'sleepHours')
  const compare = (key) => { if (previous.length < 5) return 'Not enough previous check-ins'; const delta = avg(last,key) - avg(previous,key); return Math.abs(delta) < .1 ? 'Same as the previous 5 check-ins' : `${delta > 0 ? 'Increase' : 'Decrease'} from the previous 5 check-ins` }
  const submit = async () => { try { const entry = await api('/entries', {method:'POST', token, body:{...draft,date:localDate()}}); setEntries([...entries,entry]); setStep(0); setDraft({mood:null,feelings:[],journalEntry:'',sleepHours:null}); setError('') } catch(e) { setError(e.message) } }
  const canContinue = step === 1 ? draft.mood !== null : step === 2 ? draft.feelings.length > 0 : step === 3 ? draft.journalEntry.trim().length > 0 : draft.sleepHours !== null
  return <main className="page"><div className="container">
    <header className="nav"><img className="logo" src={asset('logo.svg')} alt="Mood tracker" /><div className="profile-wrap"><button className="profile" aria-label="Profile menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><img src={user.avatar || asset('avatar-placeholder.svg')} alt="" /><Icon name="icon-dropdown-arrow.svg" /></button><AnimatePresence>{menu && <motion.div className="dropdown" initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={transition}><button onClick={() => {setSettings(true); setMenu(false)}}><Icon name="icon-settings.svg" /> Settings</button><button onClick={logout}><Icon name="icon-logout.svg" /> Log out</button></motion.div>}</AnimatePresence></div></header>
    <section className="greeting"><p>Hello, {name}!</p><h1>How are you feeling today?</h1><time>{dateText(new Date(), {weekday:'long', month:'long',day:'numeric',year:'numeric'})}</time>{!loggedToday && <button className="primary log-button" onClick={() => setStep(1)}>Log today's mood</button>}</section>
    {loggedToday && <section className="today-grid"><article className="card feeling"><div><span>I'm feeling</span><h2>{moods[latest.mood][0]}</h2></div><div className="quote"><Icon name="icon-quote.svg" /><p>“{seed.moodQuotes[latest.mood][0]}”</p></div><img className="big-mood" src={asset(`icon-${moods[latest.mood][1]}-color.svg`)} alt="" /></article><div className="today-side"><article className="card sleep-card"><div className="card-label"><Icon name="icon-sleep.svg" />Sleep</div><h2>{sleepLabel(latest.sleepHours)}</h2></article><article className="card reflection"><div className="card-label"><Icon name="icon-reflection.svg" />Reflection of the day</div><p>{latest.journalEntry}</p><div className="tags">{latest.feelings.map(t => <span key={t}>#{t}</span>)}</div></article></div></section>}
    {error && <p className="error" role="alert">{error}</p>}<section className="dashboard"><article className="card averages"><div><h3>Average Mood <small>(Last 5 check-ins)</small></h3>{last.length < 5 ? <div className="average-box empty-average"><div className="average-title">Keep tracking!</div><p>Log 5 check-ins to see your average mood.</p></div> : <div className="average-box mood-average" style={{backgroundColor:moods[moodAverage][2]}}><div className="average-title"><Icon name={`icon-${moods[moodAverage][1]}-white.svg`} />{moods[moodAverage][0]}</div><p>→ &nbsp;{compare('mood')}</p></div>}</div><div><h3>Average Sleep <small>(Last 5 check-ins)</small></h3>{last.length < 5 ? <div className="average-box empty-average"><div className="average-title">Not enough data yet!</div><p>Track 5 nights to view average sleep.</p></div> : <div className="average-box sleep-average"><div className="average-title"><Icon name="icon-sleep.svg" />{sleepLabel(sleepAverage)}</div><p>↗ &nbsp;{compare('sleepHours')}</p></div>}</div></article>
    <article className="card trends"><h2>Mood and sleep trends</h2><div className="chart-scroll"><div className="chart"><div className="axis">{['9+ hours','7-8 hours','5-6 hours','3-4 hours','0-2 hours'].map(s=><span key={s}><Icon name="icon-sleep.svg" />{s}</span>)}</div><div className="bars">{recent.map((entry,i) => <div className="bar-column" key={entry.createdAt + i}><button className="bar" style={{height:`${({1:53,3.5:104,5.5:165,7.5:214,9:263})[entry.sleepHours] || 53}px`,backgroundColor:moods[entry.mood][2]}} onClick={() => setSelected(selected === i ? null : i)} aria-label={`${dateText(entry.createdAt,{month:'long',day:'numeric'})}: ${moods[entry.mood][0]}, ${sleepLabel(entry.sleepHours)}`}><Icon name={`icon-${moods[entry.mood][1]}-white.svg`} /></button><div className="bar-date">{dateText(entry.createdAt,{month:'short'})}<b>{dateText(entry.createdAt,{day:'2-digit'})}</b></div></div>)}{recent.length === 0 && emptyDates().map((date,i)=><div className="bar-column" key={i}><div className="bar-date">{dateText(date,{month:'short'})}<b>{dateText(date,{day:'2-digit'})}</b></div></div>)}</div></div></div>{selected !== null && recent[selected] && <div className="chart-detail"><strong>{moods[recent[selected].mood][0]} · {sleepLabel(recent[selected].sleepHours)}</strong><p>{recent[selected].journalEntry}</p><span>{recent[selected].feelings.map(t => `#${t}`).join(' ')}</span></div>}</article></section>
  </div>
  <AnimatePresence>{step > 0 && <motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={transition} onMouseDown={e => {if(e.target === e.currentTarget) setStep(0)}}><motion.section className="modal" {...modalAnimation} role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="close" aria-label="Close" onClick={() => setStep(0)}>×</button><h2 id="modal-title">Log your mood</h2><div className="progress">{[1,2,3,4].map(n=><span className={n <= step ? 'active' : ''} key={n}/>)}</div><AnimatePresence mode="wait" initial={false}><motion.div key={step} {...modalAnimation}><h3>{['','How was your mood today?','How did you feel?','Write about your day...','How many hours did you sleep last night?'][step]}</h3>{step === 1 && <div className="options">{[2,1,0,-1,-2].map(n=><label key={n}><input type="radio" name="mood" checked={draft.mood===n} onChange={()=>setDraft({...draft,mood:n})}/><span>{moods[n][0]}</span><Icon name={`icon-${moods[n][1]}-color.svg`} /></label>)}</div>}{step === 2 && <><p className="hint">Select up to three tags:</p><div className="tag-options">{tags.map(t=><label key={t}><input type="checkbox" checked={draft.feelings.includes(t)} disabled={!draft.feelings.includes(t) && draft.feelings.length===3} onChange={()=>setDraft({...draft,feelings:draft.feelings.includes(t) ? draft.feelings.filter(x=>x!==t) : [...draft.feelings,t]})}/>{t}</label>)}</div></>}{step === 3 && <><textarea maxLength="150" placeholder="Today, I felt..." value={draft.journalEntry} onChange={e=>setDraft({...draft,journalEntry:e.target.value})}/><p className="hint count">{draft.journalEntry.length}/150</p></>}{step === 4 && <div className="options">{[9,7.5,5.5,3.5,1].map(n=><label key={n}><input type="radio" name="sleep" checked={draft.sleepHours===n} onChange={()=>setDraft({...draft,sleepHours:n})}/><span>{sleepLabel(n)}</span></label>)}</div>}</motion.div></AnimatePresence>{error && <p className="error" role="alert">{error}</p>}<button className="primary modal-next" disabled={!canContinue} onClick={()=>step===4 ? submit() : setStep(step+1)}>{step===4 ? 'Submit' : 'Continue'}</button>{step>1 && <button className="back" onClick={()=>setStep(step-1)}>Go back</button>}</motion.section></motion.div>}</AnimatePresence>
  <AnimatePresence>{settings && <motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={transition}><ProfileForm user={user} token={token} onSave={u=>{setUser(u);setSettings(false)}} onClose={()=>setSettings(false)} /></motion.div>}</AnimatePresence>
  </main>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><MotionConfig reducedMotion="user"><Root /></MotionConfig></React.StrictMode>)



