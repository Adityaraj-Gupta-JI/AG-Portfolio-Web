import { useState } from 'react';
import { ArrowUpRight, Github, Menu, X } from 'lucide-react';

const github = 'https://github.com/Adityaraj-Gupta-JI';
const work = [
  { id: '01', name: 'TransOS', type: 'SYSTEMS / GO', description: 'Windows environment capture and translation experiments for Linux migration. Native Linux apply remains future work.', href: `${github}/TransOS`, tone: 'lime', detail: 'MIGRATE / TRANSLATE' },
  { id: '02', name: 'ResolveX', type: 'RESEARCH / RUST', description: 'Proof-guided investigations into Post Correspondence Problem instances and program termination.', href: `${github}/ResolveX-Research`, tone: 'pink', detail: 'QUESTION / PROVE' },
  { id: '03', name: 'SubStrata', type: 'DATA / TYPESCRIPT', description: 'Experimental multitenant data architecture and developer-facing database tooling.', href: `${github}/SubStrata-Engine`, tone: 'orange', detail: 'MODEL / BUILD' },
  { id: '04', name: 'NovaChain', type: 'WEB3 / JAVASCRIPT', description: 'An interactive browser environment for exploring blockchain and consensus concepts.', href: `${github}/NovaChain`, tone: 'cyan', detail: 'EXPLORE / LEARN' },
];

function Ooze({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 560 480" fill="none" aria-hidden="true"><path d="M73 105C116 34 238 11 320 52c45 22 64 52 112 51 65-1 87 51 51 95-26 32-54 41-52 80 3 50-28 76-59 51-18-14-15-63-38-60-25 3-18 71-50 92-25 17-50-8-47-43 3-31-13-44-33-23-17 17-7 80-42 88-29 7-42-29-37-65 6-43-11-46-42-46-72 0-94-93-10-167Z" fill="currentColor" stroke="#111" strokeWidth="12" strokeLinejoin="round"/><path d="M132 111c46-48 121-52 169-33M360 107c31 9 52 26 61 45" stroke="#fff" strokeWidth="12" strokeLinecap="round" opacity=".4"/><path d="M153 203c52-30 108-25 148-1" stroke="#111" strokeWidth="8" strokeLinecap="round"/><circle cx="155" cy="166" r="13" fill="#111"/><circle cx="324" cy="166" r="13" fill="#111"/><path d="m74 91-30-27m14 73-42-3m405-65 30-32m-6 169 45 13" stroke="#111" strokeWidth="9" strokeLinecap="round"/></svg>;
}

function Burst({ label, className = '' }: { label: string; className?: string }) {
  return <div className={`burst ${className}`} aria-hidden="true"><svg viewBox="0 0 200 200"><path d="M100 4 120 37 156 18 155 58 193 62 166 93 196 120 156 133 164 172 126 160 104 196 86 159 48 181 49 142 10 130 36 99 6 69 47 66 40 27 78 42Z" fill="currentColor" stroke="#141414" strokeWidth="5"/></svg><span>{label}</span></div>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  return <div className="site" id="top">
    <a className="skip" href="#work">Skip to work</a>
    <div className="top-strip"><span>ADITYARAJ GUPTA // INDEPENDENT BUILDER</span><span>MADE WITH HUMAN CURIOSITY ★ EST. 2026</span></div>
    <header className="masthead wrap"><a className="wordmark" href="#top" aria-label="Back to top">AG<span className="wordmark-star">✳</span><small>THE PERSONAL<br/>EXPERIMENT</small></a><button className="menu-button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="site-nav">{menu ? <X size={22}/> : <Menu size={22}/>}<span>MENU</span></button><nav id="site-nav" className={menu ? 'nav open' : 'nav'} aria-label="Primary"><a onClick={() => setMenu(false)} href="#work">THE WORK</a><a onClick={() => setMenu(false)} href="#about">THE HUMAN</a><a onClick={() => setMenu(false)} href="#contact">SAY HEY!</a><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20}/></a></nav></header>

    <main>
      <section className="hero wrap" aria-labelledby="hero-title"><div className="hero-kicker">✳ ENGINEERING / RESEARCH / BEAUTIFULLY WEIRD IDEAS ✳</div><div className="hero-stage"><div className="scribble scribble-left" aria-hidden="true">↝</div><h1 id="hero-title">BUILT<br/><span className="hero-tilt">DIFFERENT<span className="punctuation">!</span></span></h1><div className="hero-art" aria-hidden="true"><div className="hero-orbit">✳ &nbsp; ★ &nbsp; ✳</div><Ooze className="hero-ooze"/><div className="hero-eye">WHAT<br/>IF?</div></div><Burst label="100% CURIOUS" className="hero-burst"/><span className="hero-side-note">NOT ANOTHER TEMPLATE / VOL. 01</span></div><div className="hero-bottom"><p>I'm <strong>Adityaraj.</strong> I chase difficult questions, build experimental systems and turn strange ideas into things you can actually explore.</p><a className="cta" href="#work">DIVE INTO THE WORK <ArrowUpRight size={22}/></a></div></section>

      <div className="ticker" aria-label="Research, build, experiment, repeat"><div className="ticker-inner">{Array.from({length:4},(_,i)=><span key={i}>RESEARCH ✳ BUILD ★ BREAK IT ✳ FIX IT ★ MAKE IT WEIRDER ✳ </span>)}</div></div>

      <section id="work" className="work wrap"><div className="section-intro"><span className="section-number">01 / THE GOOD STUFF</span><h2>THE <em>WORK.</em></h2><p>Real repositories. Ongoing experiments. No imaginary product mockups.</p></div><div className="work-list">{work.map((item)=><a className={`work-item ${item.tone}`} href={item.href} key={item.id} target="_blank" rel="noreferrer"><div className="work-number">{item.id}<span>✳</span></div><div className="work-body"><span className="work-type">{item.type}</span><h3>{item.name}</h3><p>{item.description}</p></div><div className="work-end"><span>{item.detail}</span><ArrowUpRight size={34}/></div></a>)}</div><a className="more-work" href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">ALL THE OTHER EXPERIMENTS <ArrowUpRight size={21}/></a></section>

      <section className="intermission"><div className="intermission-inner wrap"><div className="flower" aria-hidden="true">✿</div><p>GOOD IDEAS<br/>GET <span>MESSY.</span></p><small>THAT'S WHERE THE FUN STARTS.</small><div className="intermission-squiggle" aria-hidden="true">〰〰〰</div></div></section>

      <section id="about" className="about wrap"><div className="section-intro"><span className="section-number">02 / THE PERSON BEHIND THE CHAOS</span><h2>HELLO,<br/><em>HUMAN.</em></h2></div><div className="about-grid"><div className="portrait-frame"><div className="portrait-pattern" aria-hidden="true">✳ ✳ ✳</div><img src="/portrait.jpg" alt="Portrait of Adityaraj Gupta" onError={(e)=>{e.currentTarget.style.display='none'}}/><div className="portrait-placeholder">YOUR PHOTO<br/>GOES HERE<span>↗</span></div><div className="portrait-caption">FIG. 001 / ACTUAL HUMAN, NOT AI GENERATED</div></div><div className="about-text"><span className="handwritten">a little about me ↘</span><p>Computer science engineering student. Curious researcher. Relentless tinkerer.</p><p>I move between systems engineering, theoretical questions, creative technology and product ideas. Some experiments work. Some teach me why they don't. Both count.</p><p className="about-stamp">CURRENT STATUS: <strong>STILL EXPERIMENTING ✳</strong></p><a className="inline-link" href={github} target="_blank" rel="noreferrer">FIND ME ON GITHUB <ArrowUpRight size={19}/></a></div></div></section>

      <section id="contact" className="contact"><div className="wrap contact-content"><span className="section-number">03 / THE NEXT BIG THING</span><h2>LET'S MAKE<br/><em>SOMETHING</em><br/>HAPPEN<span>!</span></h2><p>Research rabbit hole? Odd technical challenge? Ambitious idea? Find me where the code lives.</p><a href={github} target="_blank" rel="noreferrer" className="contact-button">GITHUB / SAY HELLO <ArrowUpRight size={24}/></a><Burst label="KEEP MAKING" className="contact-burst"/></div></section>
    </main><footer className="footer wrap"><span>© {new Date().getFullYear()} ADITYARAJ GUPTA. ALL RIGHTS RESERVED.</span><a href="#top">BACK TO TOP ↑</a><span>NO STOCK ROBOTS WERE HARMED.</span></footer>
  </div>;
}
