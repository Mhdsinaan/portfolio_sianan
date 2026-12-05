import {useEffect,useRef,useState} from 'react';
import {
  ArrowRight,ArrowUpRight,BriefcaseBusiness,Code2,Download,Github,Linkedin,
  Mail,MapPin,Palette,Phone,Smartphone,Rocket,Trophy,Layers3,Database,
  Server,CheckCircle2
} from 'lucide-react';

function Counter({value,suffix=''}) {
  const [count,setCount]=useState(0);
  const ref=useRef(null);
  useEffect(()=>{
    const node=ref.current;
    let observer,frame;
    const animate=()=>{
      const duration=1100,start=performance.now();
      const tick=(now)=>{
        const progress=Math.min((now-start)/duration,1);
        setCount(value*(1-Math.pow(1-progress,3)));
        if(progress<1)frame=requestAnimationFrame(tick);
      };
      frame=requestAnimationFrame(tick);
    };
    observer=new IntersectionObserver(entries=>{
      if(entries[0].isIntersecting){animate();observer.disconnect()}
    },{threshold:.5});
    observer.observe(node);
    return()=>{cancelAnimationFrame(frame);observer?.disconnect()};
  },[value]);
  const shown=value===1.5?count.toFixed(1):Math.round(count);
  return<span ref={ref}>{shown}{suffix}</span>
}

const skills=[
  ['ASP.NET Core','Backend'],
  ['React.js','Frontend'],
  ['Entity Framework','ORM'],
  ['SQL Server','Database'],
  ['JavaScript','Language'],
  ['Git','Version control'],
  ['REST APIs','Architecture'],
  ['Tailwind CSS','Styling'],
  ['C#','Language'],
  ['Dapper','Data access'],
  ['ADO.NET','Data access'],
  ['Azure','Cloud']
];

export default function Portfolio(){
  return<>
    <section className="portfolio-hero" id="home">
      <div className="hero-grid"/>
      <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
      <div className="hero-content">
        <p className="availability"><span/> Available for opportunities</p>
        <p className="hero-kicker">Hi, I'm</p>
        <h1>MUHAMMED<br/><em>SINAN</em></h1>
        <h2>Full Stack .NET Developer</h2>
        <p className="hero-description">Building scalable, high-performance web applications with ASP.NET Core, C#, React, and SQL Server.</p>
        <div className="hero-actions">
          <a className="primary-action" href="#experience">View Experience <ArrowRight size={17}/></a>
          <a className="secondary-action" href="#contact">Get in touch <Mail size={16}/></a>
        </div>
        <div className="social-row">
          <a href="https://github.com/Mhdsinaan" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
          <a href="mailto:Sinanmhdt7@gmail.com" aria-label="Email"><Mail/></a>
        </div>
      </div>
      <div className="hero-visual" aria-label="Developer portrait">
        <div className="portrait-rings"><span/><span/><span/></div>
        <div className="code-window code-window-one"><Code2/></div>
        <div className="code-window code-window-two">{'< / >'}</div>
        <div className="portrait-card">
          <div className="portrait-orbit"/>
          <div className="portrait-silhouette"><span className="head"/><span className="body"/></div>
          <div className="portrait-tag"><span>FULL STACK</span><strong>DEVELOPER</strong></div>
        </div>
      </div>
      <aside className="hero-metrics">
        <div><BriefcaseBusiness/><p><strong>2025</strong><span>Internship Start</span></p></div>
        <div><Rocket/><p><strong>50+</strong><span>CRUD Operations</span></p></div>
        <div><Trophy/><p><strong>Clean</strong><span>Architecture</span></p></div>
      </aside>
    </section>

    <section className="bento-section" id="about">
      <div className="section-heading portfolio-reveal">
        <p className="section-kicker">01 · ABOUT</p>
        <h2>Engineering ideas into<br/><em>digital experiences.</em></h2>
      </div>
      <div className="bento-grid">
        <article className="bento-card about-card portfolio-reveal">
          <span className="card-index">01</span>
          <div className="icon-box"><Code2/></div>
          <h3>About Me</h3>
          <p>.NET Full Stack Developer skilled in building scalable, high-performance web applications using ASP.NET Core, C#, and React. Experienced with SQL Server and Clean Architecture for maintainable, secure, and efficient solutions. I deliver user-centric software and continuously improve my expertise through modern development practices.</p>
        </article>
        <article className="bento-card capability-card portfolio-reveal">
          <span className="card-index">02</span>
          <Palette/><h3>UI/UX Design</h3><p>Clean and responsive interfaces</p>
        </article>
        <article className="bento-card capability-card portfolio-reveal">
          <span className="card-index">03</span>
          <Smartphone/><h3>Responsive Design</h3><p>Mobile-first experiences</p>
        </article>
        <article className="bento-card capability-card portfolio-reveal">
          <span className="card-index">04</span>
          <Server/><h3>Backend Systems</h3><p>Secure and scalable APIs</p>
        </article>
        <article className="bento-card capability-card portfolio-reveal">
          <span className="card-index">05</span>
          <Rocket/><h3>Performance</h3><p>Fast, reliable applications</p>
        </article>
      </div>
    </section>

    <section className="experience-section" id="experience">
      <div className="section-heading portfolio-reveal">
        <p className="section-kicker">02 · EXPERIENCE</p>
        <h2>My professional<br/><em>journey.</em></h2>
      </div>
      <div className="experience-layout">
        <div className="timeline">
          <article className="portfolio-timeline-item">
            <div className="timeline-marker"><span/><i/></div>
            <div className="timeline-card">
              <div className="timeline-top"><p>PROFESSIONAL EXPERIENCE</p><span>2025 · PRESENT</span></div>
              <h3>Intern · Full Stack Development</h3>
              <p className="company">Bridgeon Solutions · Calicut</p>
              <ul>
                <li><CheckCircle2/>Engineered a full-stack application using .NET, React.js, Entity Framework, and SQL Server, supporting 50+ CRUD operations.</li>
                <li><CheckCircle2/>Created responsive interfaces with HTML, CSS, and JavaScript, improving mobile usability by 35%.</li>
                <li><CheckCircle2/>Integrated RESTful APIs between front-end and back-end, reducing data handling errors by 20%.</li>
                <li><CheckCircle2/>Maintained version control using Git with 20+ commits across 3 sprints.</li>
                <li><CheckCircle2/>Applied .NET Core and front-end best practices to build maintainable, scalable applications.</li>
              </ul>
            </div>
          </article>
          <article className="portfolio-timeline-item">
            <div className="timeline-marker"><span/><i/></div>
            <div className="timeline-card">
              <div className="timeline-top"><p>EDUCATION</p><span>2018 · 2021</span></div>
              <h3>Bachelor of Commerce — Finance</h3>
              <p className="company">University of Calicut</p>
            </div>
          </article>
        </div>
        <div className="experience-stats stagger">
          <article><span className="stat-icon"><BriefcaseBusiness/></span><p><strong>2025 · Present</strong><span>Bridgeon Internship</span></p></article>
          <article><span className="stat-icon"><Layers3/></span><p><strong><Counter value={50}/>+</strong><span>CRUD Operations</span></p></article>
          <article><span className="stat-icon"><Rocket/></span><p><strong><Counter value={20}/>+ commits</strong><span>Across 3 sprints</span></p></article>
        </div>
      </div>
    </section>

    <section className="skills-section" id="projects">
      <div className="section-heading portfolio-reveal">
        <p className="section-kicker">03 · STACK & PROJECTS</p>
        <h2>Tools I use to<br/><em>build the future.</em></h2>
      </div>
      <div className="project-showcase">
        <article className="project-card portfolio-reveal">
          <div className="project-preview"><div className="browser-bar"><i/><i/><i/></div><div className="project-dashboard"><aside><b/><b/><b/><b/></aside><div><span/><span/><span/></div></div></div>
          <div className="project-copy"><p className="project-label">FEATURED PROJECT</p><h3>Rent Fest</h3><p>Property rental management system with property and booking management for 100+ users, reusable React components, and optimized REST APIs.</p><div className="project-tags"><span>React.js</span><span>Entity Framework</span><span>SQL Server</span></div><a href="https://github.com/Mhdsinaan" target="_blank" rel="noreferrer">View project <ArrowUpRight size={16}/></a></div>
        </article>
        <article className="project-card portfolio-reveal">
          <div className="project-preview"><div className="browser-bar"><i/><i/><i/></div><div className="project-dashboard"><aside><b/><b/><b/><b/></aside><div><span/><span/><span/></div></div></div>
          <div className="project-copy"><p className="project-label">FEATURED PROJECT</p><h3>Fit Flex</h3><p>Gym and fitness management platform for 100+ active users, with registration, trainer assignment, workout tracking, and optimized APIs.</p><div className="project-tags"><span>.NET Core</span><span>React</span><span>SQL Server</span></div><a href="https://github.com/Mhdsinaan" target="_blank" rel="noreferrer">View project <ArrowUpRight size={16}/></a></div>
        </article>
        <article className="stack-card portfolio-reveal"><p className="project-label">TECH STACK</p><div className="stack-grid">{skills.map(([name])=><div key={name}><span><Code2/></span><strong>{name}</strong></div>)}</div></article>
      </div>
    </section>

    <section className="contact-section" id="contact">
      <div className="contact-panel portfolio-reveal">
        <div><p className="section-kicker">04 · CONTACT</p><h2>Let’s build something<br/><em>remarkable.</em></h2><p className="contact-details">+91 90722 76965 · Sinanmhdt7@gmail.com</p></div>
        <div className="contact-actions"><a className="primary-action" href="mailto:Sinanmhdt7@gmail.com">Start a conversation <ArrowRight size={17}/></a><a className="secondary-action" href="tel:+919072276965">Call Muhammed <Phone size={16}/></a></div>
      </div>
      <footer className="portfolio-footer"><div className="brand"><span className="brand-mark">MS</span><span>MUHAMMED SINAN</span></div><p>Full Stack .NET Developer</p><div className="social-row"><a href="https://github.com/Mhdsinaan" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a></div></footer>
    </section>
  </>
}
