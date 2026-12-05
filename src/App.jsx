import {useEffect,useState,Component} from 'react';
import {Menu,X,ArrowUp} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Portfolio from './pages/Pages';

gsap.registerPlugin(ScrollTrigger);

class ErrorBoundary extends Component{
  state={failed:false};
  static getDerivedStateFromError(){return{failed:true}}
  render(){return this.state.failed?<p style={{padding:40}}>Something went wrong. Please refresh.</p>:this.props.children}
}

function Nav(){
  const [open,setOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{
    const update=()=>setScrolled(scrollY>24);
    update();
    addEventListener('scroll',update);
    return()=>removeEventListener('scroll',update);
  },[]);
  const close=()=>setOpen(false);
  return<>
    <header className={'portfolio-nav'+(scrolled?' scrolled':'')}>
      <a className="brand" href="#home" onClick={close} aria-label="Muhammed Sinan home">
        <span className="brand-mark">MS</span><span>MUHAMMED SINAN</span>
      </a>
      <nav className="portfolio-links" aria-label="Main navigation">
        <a href="#home">Home</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
      </nav>
      <a className="cv-button" href="/Muhammed-Sinan-CV.html" download>Download CV</a>
      <button className="menu-button" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>
        {open?<X/>:<Menu/>}
      </button>
    </header>
    {open&&<div className="mobile-menu"><a href="#home" onClick={close}>Home</a><a href="#about" onClick={close}>About</a><a href="#experience" onClick={close}>Experience</a><a href="#projects" onClick={close}>Projects</a><a href="#contact" onClick={close}>Contact</a></div>}
  </>
}

export default function App(){
  const [top,setTop]=useState(false);
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const lenis=new Lenis({duration:1.15});
    lenis.on('scroll',ScrollTrigger.update);
    const ticker=time=>lenis.raf(time*1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    return()=>{gsap.ticker.remove(ticker);lenis.destroy()};
  },[]);
  useEffect(()=>{
    const update=()=>setTop(scrollY>700);
    update();
    addEventListener('scroll',update);
    return()=>removeEventListener('scroll',update);
  },[]);
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const ctx=gsap.context(()=>{
      gsap.utils.toArray('.portfolio-reveal').forEach(el=>gsap.from(el,{
        y:34,opacity:0,duration:.85,ease:'power3.out',
        scrollTrigger:{trigger:el,start:'top 88%',once:true}
      }));
      gsap.utils.toArray('.portfolio-timeline-item').forEach(el=>gsap.from(el,{
        x:-30,opacity:0,duration:.9,ease:'power3.out',
        scrollTrigger:{trigger:el,start:'top 86%',once:true}
      }));
    });
    const refresh=setTimeout(()=>ScrollTrigger.refresh(),500);
    return()=>{ctx.revert();clearTimeout(refresh)};
  },[]);
  return<ErrorBoundary><Nav/><main><Portfolio/></main>
    {top&&<button className="back-to-top" aria-label="Back to top" onClick={()=>scrollTo({top:0,behavior:'smooth'})}><ArrowUp/></button>}
  </ErrorBoundary>
}
