import {useEffect,useState,Component} from 'react';
import {Routes,Route,Link,NavLink,useLocation} from 'react-router-dom';
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis';
import {Phone,MessageCircle,Menu,X,ArrowUp} from 'lucide-react';
import {R,NAV} from './data/resort';import {waUrl,DEFAULT} from './utils/wa';
import {Home,About,Rooms,Facilities,Gallery,Reviews,Booking,Contact,NotFound} from './pages/Pages';
gsap.registerPlugin(ScrollTrigger);
class EB extends Component{state={e:0};static getDerivedStateFromError(){return{e:1}}render(){return this.state.e?<p style={{padding:40}}>Something went wrong. Please refresh.</p>:this.props.children}}
const Logo=()=><Link to="/" className="logo" aria-label="Eagle Red Casino Resort home"><svg width="34" height="18" viewBox="0 0 34 18"><path d="M1 17L11 4l6 8 4-5 12 10" fill="none" stroke="#D4AF37" strokeWidth="1.6"/></svg><b>EAGLE RED</b><span>CASINO RESORT</span></Link>;
function Nav(){const[s,setS]=useState(0),[o,setO]=useState(0),l=useLocation();
useEffect(()=>{const f=()=>setS(scrollY>40);f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
useEffect(()=>setO(0),[l.pathname]);
return<><header className={'nav'+(s?' solid':'')}><Logo/><nav className="links" aria-label="Main">{NAV.map(([t,n])=><NavLink key={t} to={t}>{n}</NavLink>)}</nav>
<div className="acts"><a className="pill hide-s" href="tel:+919747718532"><Phone size={15}/>{R.phone}</a><Link className="btn" to="/booking">Book Your Stay</Link>
<button className="burger" aria-label="Menu" aria-expanded={!!o} onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></div></header>
{o&&<div className="mobile">{NAV.map(([t,n])=><Link key={t} to={t}>{n}</Link>)}<Link to="/booking">Booking Enquiry</Link></div>}</>}
const Footer=()=><footer><div className="foot"><div><Logo/><p>Discover a peaceful mountain retreat surrounded by scenic landscapes and distinctive architecture at Eagle Red Casino Resort, Kolahalamedu.</p></div>
<div><h4>Explore</h4>{NAV.map(([t,n])=><Link key={t} to={t}>{n}</Link>)}</div>
<div><h4>Contact</h4><a href="tel:+919747718532">{R.phone}</a><span>{R.loc}</span><a href={waUrl(DEFAULT)} target="_blank" rel="noreferrer">WhatsApp</a><a href={R.maps} target="_blank" rel="noreferrer">Get Directions</a></div></div>
<p className="copy">© {new Date().getFullYear()} {R.name}. Unofficial design demonstration. Designed &amp; Developed by Zynex Solutions.</p></footer>;
export default function App(){const l=useLocation();const[top,setTop]=useState(0);
useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const lenis=new Lenis();window.__lenis=lenis;lenis.on('scroll',ScrollTrigger.update);
const t=time=>lenis.raf(time*1000);gsap.ticker.add(t);gsap.ticker.lagSmoothing(0);
return()=>{gsap.ticker.remove(t);lenis.destroy();window.__lenis=null}},[]);
useEffect(()=>{window.__lenis?window.__lenis.scrollTo(0,{immediate:true}):scrollTo(0,0);
const m=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ctx=gsap.context(()=>{if(m)return;
gsap.utils.toArray('.reveal').forEach(e=>gsap.from(e,{y:50,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 88%'}}));
gsap.utils.toArray('.par').forEach(e=>gsap.fromTo(e,{yPercent:-8,scale:1.12},{yPercent:8,ease:'none',scrollTrigger:{trigger:e.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
gsap.utils.toArray('.stagger').forEach(e=>gsap.from(e.children,{y:40,opacity:0,stagger:.12,duration:.9,scrollTrigger:{trigger:e,start:'top 85%'}}));
const hz=document.querySelector('.hz');if(hz&&innerWidth>900){const tr=hz.querySelector('.track');gsap.to(tr,{x:()=>-(tr.scrollWidth-innerWidth+80),ease:'none',scrollTrigger:{trigger:hz,pin:true,scrub:1,end:()=>'+='+tr.scrollWidth,invalidateOnRefresh:true}})}
const nat=document.querySelector('.nature');if(nat){const ls=nat.querySelectorAll('.nl');gsap.set(ls,{opacity:0});const tl=gsap.timeline({scrollTrigger:{trigger:nat,pin:true,scrub:1,end:'+=2200'}});tl.fromTo(nat.querySelector('img'),{scale:1},{scale:1.2,duration:ls.length*2,ease:'none'},0);ls.forEach((x,i)=>tl.to(x,{opacity:1,y:-10,duration:.6},i*2).to(x,{opacity:0,duration:.6},i*2+1.4))}
const hero=document.querySelector('.hero');if(hero)gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'+=70%',scrub:true,pin:true}}).to(hero.querySelector('img'),{scale:1.2},0).to(hero.querySelector('.hc'),{y:-120,opacity:0},0)});
const r=()=>ScrollTrigger.refresh();addEventListener('load',r);const id=setTimeout(r,600);
return()=>{ctx.revert();removeEventListener('load',r);clearTimeout(id)}},[l.pathname]);
useEffect(()=>{const f=()=>setTop(scrollY>600);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
return<EB><Nav/><main key={l.pathname} className="page"><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/rooms" element={<Rooms/>}/><Route path="/facilities" element={<Facilities/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/reviews" element={<Reviews/>}/><Route path="/booking" element={<Booking/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/>
<a className="wa" href={waUrl(DEFAULT)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>
{top&&<button className="top" aria-label="Back to top" onClick={()=>scrollTo({top:0,behavior:'smooth'})}><ArrowUp/></button>}</EB>}
