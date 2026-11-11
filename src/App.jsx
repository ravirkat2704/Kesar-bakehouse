import React,{useEffect,useReducer,useRef,useState} from 'react';import {AnimatePresence,motion} from 'framer-motion';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Img,inr} from './shared.jsx';import {Kolam,Fest,NowBaking,FestSection,BoxBuilder,MoodPanel,useNow,PAL} from './extras.jsx';import Dust from './Hero3D.jsx';import Logo from './Logo.jsx';gsap.registerPlugin(ScrollTrigger);import VisitorCount from './VisitorCount.jsx';
class Guard extends React.Component{state={x:0};static getDerivedStateFromError(){return{x:1}}render(){return this.state.x?null:this.props.children}}
const P={bag:'M6 8h12l-1 12H7L6 8zM9 8a3 3 0 016 0',x:'M6 6l12 12M18 6L6 18',plus:'M12 5v14M5 12h14',minus:'M5 12h14',arrow:'M5 12h14M13 6l6 6-6 6'};
const I=({d,s=20})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>;
const cartR=(s,a)=>{if(a.t==='clear')return{};const n={...s},v=a.t==='add'?(s[a.id]||0)+(a.n||1):a.n;v<=0?delete n[a.id]:n[a.id]=Math.min(20,v);return n};
function Qty({n,set}){return <div className="qty"><button aria-label="One less" onClick={()=>set(n-1)}><I d={P.minus}/></button><b aria-live="polite">{n}</b><button aria-label="One more" onClick={()=>set(n+1)}><I d={P.plus}/></button></div>}
function Modal({m,cat,onClose,add}){const [n,setN]=useState(1);
 useEffect(()=>{const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
 return <motion.div className="scrim" onClick={onClose} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
 <motion.div className="modal" role="dialog" aria-modal="true" aria-label={m.name} onClick={e=>e.stopPropagation()} initial={{y:70,rotate:-1.5}} animate={{y:0,rotate:0}} exit={{y:50,opacity:0}} transition={{type:'spring',damping:24,stiffness:260}}>
 <button className="x" aria-label="Close" onClick={onClose}><I d={P.x}/></button>
 <motion.div layoutId={'i'+m.id} className="arch big"><Img m={m}/></motion.div>
 <div className="mt"><p className="hi">{cat.name} · {cat.hi}</p><h2><span className="veg" title="Pure vegetarian"/>{m.name}</h2><p>{m.desc}</p>
 <dl><dt>Taste</dt><dd>{cat.taste}</dd><dt>Made with</dt><dd>{cat.made}</dd><dt>Enjoy with</dt><dd>{cat.pair}</dd><dt>Stays fresh</dt><dd>{cat.fresh}</dd><dt>Diet</dt><dd>100% pure vegetarian, egg-free</dd></dl>
 <div className="row"><span className="big">{inr(m.price)}<small> / {m.unit}</small></span><Qty n={n} set={v=>setN(Math.max(1,Math.min(20,v)))}/></div>
 <button className="btn" onClick={()=>{add(m.id,n);onClose()}}>Add to basket · {inr(m.price*n)}</button></div></motion.div></motion.div>}
function Drawer({lines,dispatch,onClose}){const [step,setStep]=useState('cart'),[f,setF]=useState({name:'',phone:'',mode:'pickup',address:'',note:''}),[err,setErr]=useState(''),[done,setDone]=useState(null);
 const sub=lines.reduce((s,l)=>s+l.m.price*l.n,0),fee=f.mode==='delivery'&&sub<500?40:0,set=k=>e=>setF({...f,[k]:e.target.value});
 const send=async e=>{e.preventDefault();setErr('');const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...f,items:lines.map(l=>({id:l.m.id,n:l.n}))})}),d=await r.json();if(!r.ok)return setErr(d.error);dispatch({t:'clear'});setDone(d)};
 return <motion.aside className="drawer" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring',damping:30,stiffness:280}} aria-label="Basket">
 <div className="row"><h2>Your basket</h2><button className="x static" aria-label="Close basket" onClick={onClose}><I d={P.x}/></button></div>
 {done?<div><h3>Dhanyavaad, {done.name}.</h3><p>Order <b>{done.id}</b> is confirmed, {inr(done.total)}. We will call {done.phone} shortly.</p></div>
 :!lines.length?<p>Nothing here yet. The oven is on, go pick something.</p>
 :step==='cart'?<>{lines.map(({m,n})=><div className="line" key={m.id}><div className="th"><Img m={m}/></div><div><b>{m.name}</b><br/><small>{inr(m.price)} / {m.unit}</small></div><Qty n={n} set={v=>dispatch({t:'set',id:m.id,n:v})}/></div>)}
  <div className="row"><span>Subtotal</span><b>{inr(sub)}</b></div><button className="btn" onClick={()=>setStep('form')}>Checkout <I d={P.arrow}/></button></>
 :<form className="f" onSubmit={send}><label>Name<input value={f.name} onChange={set('name')} autoComplete="name"/></label><label>Mobile number<input inputMode="numeric" value={f.phone} onChange={set('phone')} autoComplete="tel"/></label>
  <label>How do you want it?<select value={f.mode} onChange={set('mode')}><option value="pickup">Pickup from the shop</option><option value="delivery">Home delivery (free above ₹500)</option></select></label>
  {f.mode==='delivery'&&<label>Delivery address<textarea value={f.address} onChange={set('address')}/></label>}<label>Note or cake message<textarea value={f.note} onChange={set('note')}/></label>
  <div className="row"><span>Total</span><b>{inr(sub+fee)}</b></div>{err&&<p className="err" role="alert">{err}</p>}<button className="btn">Place order</button><button type="button" className="link" onClick={()=>setStep('cart')}>Back to basket</button></form>}
 </motion.aside>}
export default function App(){
 const [meta,setMeta]=useState({cats:{},items:[]}),[items,setItems]=useState([]),[cat,setCat]=useState('all'),[q,setQ]=useState(''),[sel,setSel]=useState(null),[open,setOpen]=useState(false),[cart,dispatch]=useReducer(cartR,{});
 const ring=useRef(),wrap=useRef();
 const now=useNow(),[mood,setMood]=useState(localStorage.getItem('km')||'auto'),[fest,setFest]=useState(localStorage.getItem('kf')||''),[intro,setIntro]=useState(!sessionStorage.getItem('kd')&&!matchMedia('(prefers-reduced-motion:reduce)').matches),[minT,setMinT]=useState(false);
 const hr=now.getHours(),eff=mood==='auto'?(hr>=19||hr<5?'tandoor':'irani'):mood;
 useEffect(()=>{const r=document.documentElement;r.dataset.mood=eff;fest?r.dataset.fest=fest:delete r.dataset.fest;localStorage.setItem('km',mood);localStorage.setItem('kf',fest)},[eff,fest,mood]);
 useEffect(()=>{const r=document.documentElement,mv=e=>{r.style.setProperty('--mx',e.clientX+'px');r.style.setProperty('--my',e.clientY+'px')};addEventListener('pointermove',mv);const t=setTimeout(()=>setMinT(true),2600);return()=>{removeEventListener('pointermove',mv);clearTimeout(t)}},[]);
 useEffect(()=>{if(minT&&meta.items.length){setIntro(false);sessionStorage.setItem('kd','1')}},[minT,meta.items.length]);
 useEffect(()=>{fetch('/api/menu').then(r=>r.json()).then(d=>{setMeta(d);setItems(d.items)})},[]);
 useEffect(()=>{const t=setTimeout(()=>fetch(`/api/menu?cat=${cat}&q=${encodeURIComponent(q)}`).then(r=>r.json()).then(d=>setItems(d.items)),180);return()=>clearTimeout(t)},[cat,q]);
 const ringItems=[...Object.keys(meta.cats).map(k=>meta.items.find(m=>m.c===k)),meta.items.filter(m=>m.c==='cake')[3]].filter(Boolean).slice(0,8);
 useEffect(()=>{if(!ringItems.length||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const c=gsap.context(()=>{gsap.set(ring.current,{rotationX:-7});const t=gsap.to(ring.current,{rotationY:360,duration:46,repeat:-1,ease:'none'});
  const w=wrap.current;w.onpointerenter=()=>gsap.to(t,{timeScale:.12,duration:.6});w.onpointerleave=()=>gsap.to(t,{timeScale:1,duration:.6});
  gsap.to(w,{y:-90,scale:.82,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  matchMedia('(min-width:901px)').matches&&gsap.to('.tier',{y:(i)=>i*14,scrollTrigger:{trigger:'.menu',start:'top 70%',end:'bottom bottom',scrub:true}});gsap.utils.toArray('.rv').forEach(e=>gsap.from(e,{clipPath:'inset(0 0 100% 0)',y:40,duration:1,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 88%'}}))});return()=>c.revert()},[ringItems.length]);
 const lines=Object.entries(cart).map(([id,n])=>({m:meta.items.find(x=>x.id==id),n})).filter(l=>l.m),count=lines.reduce((s,l)=>s+l.n,0);
 return <>
 <AnimatePresence>{intro&&<Kolam key="k" skip={()=>{setIntro(false);sessionStorage.setItem('kd','1')}}/>}</AnimatePresence><Fest k={fest}/>
 <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><filter id="heat"><feTurbulence type="fractalNoise" baseFrequency="0 .02" numOctaves="2" seed="2"><animate attributeName="baseFrequency" dur="3s" values="0 .02;0 .035;0 .02" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" scale="8"/></filter></svg>
 <header><Logo/><nav aria-label="Main"><a href="#menu">Menu</a><a href="#promise">Promise</a><a href="#visit">Visit</a></nav>
 <button className="pill dark" onClick={()=>setOpen(true)}><I d={P.bag}/> Basket <b>{count}</b></button></header>
 <section className="hero" id="top">{(fest==='diwali'||fest==='xmas')&&<div className="lights" aria-hidden="true"/>}<Guard><Dust key={eff} pal={PAL[eff]} speed={eff==='tandoor'?2.2:1}/></Guard><div className="hin"><div className="htxt">
 <p className="hi sub">गरम · ताज़ा · देसी</p>
 <h1 aria-label="Garam. Taaza. Desi.">{['Garam.','Taaza.','Desi.'].map((w,i)=><span key={w} className="ln" aria-hidden="true"><motion.span initial={{y:'112%'}} animate={{y:0}} transition={{duration:.9,delay:.14*i,ease:[.2,.8,.2,1]}}>{w}</motion.span></span>)}</h1>
 <motion.p className="lede" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.6,duration:.8}}>Pav out at 6:30. Nankhatai by nine. Eggless cakes whenever you need a reason. 100% pure vegetarian and completely egg-free, baked in small batches every single morning.</motion.p>
 <motion.a className="btn" href="#menu" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}>See what is baking <I d={P.arrow}/></motion.a></div>
 <div className="ringwrap" ref={wrap} role="group" aria-label="A rotating selection of our bakes"><div className="ring3" ref={ring}>{ringItems.map((m,i)=><div className="face" key={m.id} style={{'--i':i}}><div className="arch"><Img m={m}/></div><span className="chip">{m.name}</span></div>)}</div></div>
 <svg className="stamp" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="c" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0"/></defs><circle cx="100" cy="100" r="96" fill="#14185A"/><text fill="#F5B301" fontSize="17" fontWeight="700"><textPath href="#c">Baked at 3 a.m. · 100% pure veg · no egg, ever ·</textPath></text><circle cx="100" cy="100" r="30" fill="#D8352A"/><path d="M100 80v40M80 100h40" stroke="#fff" strokeWidth="5" strokeLinecap="round"/></svg></div></section>
 <div className="gingham" aria-hidden="true"/><div className="ticker" aria-hidden="true"><div>{[0,1].map(k=>meta.items.filter((_,i)=>i%2===0).map(m=><span key={k+m.slug}>{m.name}<i/></span>))}</div></div>
 <NowBaking now={now} items={meta.items} open={setSel}/>{fest&&<FestSection k={fest} items={meta.items} open={setSel}/>}<div className="awning" aria-hidden="true"/>
 <main className="menu" id="menu"><div className="mhead rv"><h2>The shelf</h2><p className="hi">आज क्या खाएँगे?</p><span className="vegbadge"><span className="veg"/>100% pure vegetarian · egg-free</span></div>
 <div className="mgrid"><aside className="ledger" aria-label="Filter menu"><label className="sr" htmlFor="q">Search the menu</label><input id="q" type="search" placeholder="Search: pav, jeera, mango…" value={q} onChange={e=>setQ(e.target.value)}/>
 <div className="dabba"><div className="handle" aria-hidden="true"/><div className="tiers"><button className="tier" aria-pressed={cat==='all'} onClick={()=>setCat('all')}>Everything<span>{meta.items.length}</span></button>{Object.entries(meta.cats).map(([k,v])=><button key={k} className="tier" aria-pressed={cat===k} onClick={()=>setCat(k)}>{v.name}<span>{meta.items.filter(m=>m.c===k).length}</span></button>)}</div></div></aside>
 <motion.div className="grid" layout><AnimatePresence mode="popLayout">{items.map(m=>
  <motion.button layout key={m.id} className="card" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.9}} transition={{type:'spring',damping:26,stiffness:240}} onClick={()=>setSel(m)}>
  <motion.div layoutId={'i'+m.id} className="arch"><Img m={m}/><span className="price">{inr(m.price)}</span>{m.tag&&<span className="tag">{m.tag}</span>}</motion.div>
  <h3><span className="veg"/>{m.name}</h3><p>{m.desc}</p></motion.button>)}</AnimatePresence></motion.div></div>
 {!items.length&&<p className="none">Nothing like that on the shelf. Try “pav”, “cake” or “jeera”.</p>}</main>
 <BoxBuilder items={meta.items}/>
 <section className="promise" id="promise"><h2 className="rv">Three things we never skip.</h2><div className="three"><p className="rv"><b>100% pure veg.</b> Everything on the shelf is egg-free and gelatin-free, with vegetarian cheese.</p><p className="rv"><b>Before sunrise.</b> Ovens on at 3 a.m. Nothing from yesterday, nothing frozen.</p><p className="rv"><b>Real ghee, real kesar.</b> Old family recipes. No premixes, no shortcuts.</p></div></section>
 <footer id="visit"><h2>Namaste.</h2><div className="fcols"><div><h3>Find us</h3><p>12, Station Road, Market Chowk<br/>(demo address)</p></div><div><h3>Hours</h3><p>Mon–Fri · 6:30 am – 9:30 pm<br/>Sat–Sun · 6:30 am – 10:30 pm</p></div><div><h3>Call</h3><p>+91 98765 43210<br/>hello@kesarbakehouse.in</p></div></div><VisitorCount/><p className="cred">Photos are stock images from Pexels and Pixabay, placeholders until your own shoot.</p></footer>
 <AnimatePresence>{sel&&<Modal key="m" m={sel} cat={meta.cats[sel.c]} onClose={()=>setSel(null)} add={(id,n)=>{dispatch({t:'add',id,n});setOpen(true)}}/>}</AnimatePresence>
 <AnimatePresence>{open&&<><motion.div className="scrim" style={{zIndex:85}} onClick={()=>setOpen(false)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}/><Drawer key="d" lines={lines} dispatch={dispatch} onClose={()=>setOpen(false)}/></>}</AnimatePresence><MoodPanel mood={mood} setMood={setMood} fest={fest} setFest={setFest}/></>}
