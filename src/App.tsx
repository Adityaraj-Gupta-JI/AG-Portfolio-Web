import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowDownRight, ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Menu, X, Cpu, FlaskConical, Zap, Terminal, Orbit, MoveUpRight } from 'lucide-react';

type Project = { number: string; title: string; category: string; summary: string; stack: string[]; url: string; style: string; symbol: string };
const projects: Project[] = [
  { number: '01', title: 'TransOS', category: 'SYSTEMS / TOOLING', summary: 'Exploring cross-platform migration through structured environment capture, translation and reproducible configuration.', stack: ['GO', 'CLI', 'SYSTEMS'], url: 'https://github.com/Adityaraj-Gupta-JI/TransOS', style: 'transos', symbol: '>_' },
  { number: '02', title: 'ResolveX', category: 'RESEARCH / THEORY', summary: 'Research-oriented software investigating Post Correspondence Problem instances and program termination.', stack: ['RUST', 'FORMAL METHODS'], url: 'https://github.com/Adityaraj-Gupta-JI/ResolveX-Research', style: 'resolvex', symbol: '∑' },
  { number: '03', title: 'SubStrata Engine', category: 'DATABASE / ARCHITECTURE', summary: 'An experimental data platform exploring multitenant data models and developer-facing database tooling.', stack: ['TYPESCRIPT', 'DATA SYSTEMS'], url: 'https://github.com/Adityaraj-Gupta-JI/SubStrata-Engine', style: 'substrata', symbol: '▦' },
  { number: '04', title: 'NovaChain', category: 'WEB3 / EDUCATION', summary: 'A browser-based blockchain learning environment built to make distributed-system concepts tangible.', stack: ['JAVASCRIPT', 'BLOCKCHAIN'], url: 'https://github.com/Adityaraj-Gupta-JI/NovaChain', style: 'novachain', symbol: '◇' },
];
const github = 'https://github.com/Adityaraj-Gupta-JI';

function Clock() {
  const [time, setTime] = useState('');
  useEffect(() => { const tick = () => setTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }) + ' IST'); tick(); const id = window.setInterval(tick, 30000); return () => window.clearInterval(id); }, []);
  return <span>{time || 'INDIA / IST'}</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [photoAvailable, setPhotoAvailable] = useState(false);
  useEffect(() => { const img = new Image(); img.onload = () => setPhotoAvailable(true); img.src = '/portrait.jpg'; }, []);
  useEffect(() => { const move = (event: MouseEvent) => setCursor({ x: event.clientX, y: event.clientY }); window.addEventListener('pointermove', move, { passive: true }); return () => window.removeEventListener('pointermove', move); }, []);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="site" style={{ '--cursor-x': `${cursor.x}px`, '--cursor-y': `${cursor.y}px` } as CSSProperties}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="ambient-grid" aria-hidden="true" />
      <header className="header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Adityaraj Gupta home"><span className="brand-mark">AG<span className="brand-dot">.</span></span><span className="brand-label">EXPERIMENTAL<br/>UNIVERSE <span className="brand-version">/ 26</span></span></a>
        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>WORK <span>↗</span></a><a href="#about" onClick={closeMenu}>ABOUT <span>↗</span></a><a href="#contact" onClick={closeMenu}>CONTACT <span>↗</span></a>
        </nav>
        <div className="header-right"><span className="header-status"><i /> OPEN TO IDEAS</span><a className="header-github" href={github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18}/></a><button className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div>
      </header>

      <main id="main">
        <section id="top" className="hero section-wrap">
          <div className="hero-topline"><span><span className="asterisk">✳</span> INDEPENDENT BUILDER / CURIOUS BY DESIGN</span><span><Clock /></span></div>
          <div className="hero-content"><div className="hero-copy"><div className="eyebrow"><span className="line"/> HELLO, WORLD. I'M ADITYARAJ.</div><h1>I MAKE<br/><span className="outline-word">IDEAS</span><span className="hero-spark">✳</span><br/><span className="highlight-word">REAL<span className="period">.</span></span></h1><p className="hero-description">Researching the unlikely. Engineering the ambitious. Building things that probably started with <em>“what if?”</em></p><div className="hero-actions"><a className="button button-primary" href="#work">EXPLORE MY WORK <ArrowUpRight size={18}/></a><a className="text-link" href="#about">MEET THE HUMAN <ArrowDownRight size={18}/></a></div></div>
          <div className={`hero-art ${photoAvailable ? 'has-photo' : ''}`}><div className="orbit orbit-outer"/><div className="orbit orbit-inner"/><div className="hero-art-noise"/><div className="hero-art-portrait"/><div className="hero-art-center"><div className="core-ring"><span>AG</span></div></div><div className="orbit-tag orbit-tag-top">[ ALWAYS IN BETA ]</div><div className="orbit-tag orbit-tag-bottom">FIG 001. / HUMAN + MACHINE</div><span className="art-star art-star-a">✳</span><span className="art-star art-star-b">+</span></div></div>
          <div className="hero-footer"><span>SCROLL TO EXPLORE <ArrowDownRight size={16}/></span><span>ENGINEERING <b>×</b> RESEARCH <b>×</b> INNOVATION</span><span>EST. CURIOSITY ∞</span></div>
        </section>

        <div className="marquee" aria-label="Research, build, experiment, repeat"><div className="marquee-track">{Array.from({ length: 4 }, (_, i) => <span key={i}>RESEARCH <b>✳</b> BUILD <b>✳</b> EXPERIMENT <b>✳</b> REPEAT <b>✳</b> </span>)}</div></div>

        <section id="work" className="work section-wrap"><div className="section-heading"><div><span className="section-kicker">/ 01 — SELECTED EXPERIMENTS</span><h2>PROOF OF<br/><em>CURIOSITY.</em></h2></div><p>Not just ideas in a notebook. A selection of projects, prototypes, and research explorations. <span>Click through to see the source.</span></p></div><div className="project-grid">{projects.map((project) => <a className={`project-card ${project.style}`} key={project.number} href={project.url} target="_blank" rel="noreferrer" aria-label={`Explore ${project.title} on GitHub`}><div className="project-visual"><div className="visual-grid"/><span className="visual-corner">AG / {project.number}</span><span className="project-symbol" aria-hidden="true">{project.symbol}</span><span className="visual-arrow"><ArrowUpRight size={22}/></span></div><div className="project-info"><div className="project-meta"><span>{project.category}</span><span>/{project.number}</span></div><h3>{project.title}<MoveUpRight size={20}/></h3><p>{project.summary}</p><div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div></a>)}</div><a className="all-projects" href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">VIEW ALL PUBLIC REPOSITORIES <ArrowUpRight size={20}/></a></section>

        <section className="manifesto"><div className="manifesto-inner section-wrap"><span className="section-kicker">/ A SMALL MANIFESTO</span><p>THE BEST WAY TO UNDERSTAND SOMETHING IS TO <span>BREAK IT DOWN.</span> THE BEST WAY TO CHANGE SOMETHING IS TO <em>BUILD IT UP.</em></p><div className="manifesto-stamp"><Orbit size={35}/><span>STAY<br/>CURIOUS</span></div></div></section>

        <section id="about" className="about section-wrap"><div className="section-heading about-heading"><div><span className="section-kicker">/ 02 — BEHIND THE TERMINAL</span><h2>MORE THAN<br/><em>ONE THING.</em></h2></div></div><div className="about-layout"><div className="about-copy"><p className="about-lead">I'm Adityaraj — a computer science engineering student drawn to the messy, exciting intersection of <strong>research, systems, and ambitious ideas.</strong></p><p>I like asking difficult questions, building practical experiments, and learning by making. My interests move across software engineering, theoretical computer science, emerging technologies, and product thinking.</p><p>This site is a living archive, not a finished story.</p><a className="text-link about-link" href="#contact">LET'S CONNECT <ArrowUpRight size={19}/></a></div><div className="about-panels"><div className="discipline"><Cpu size={28}/><span>01 / BUILD</span><h3>ENGINEERING</h3><p>Systems, platforms, and prototypes.</p></div><div className="discipline"><FlaskConical size={28}/><span>02 / QUESTION</span><h3>RESEARCH</h3><p>Problems worth investigating deeply.</p></div><div className="discipline"><Zap size={28}/><span>03 / CREATE</span><h3>INNOVATION</h3><p>Ideas with room to become something bigger.</p></div><div className="discipline discipline-accent"><Terminal size={28}/><span>04 / REPEAT</span><h3>EXPERIMENT</h3><p>Always learning. Never quite done.</p></div></div></div></section>

        <section id="contact" className="contact"><div className="contact-inner section-wrap"><span className="section-kicker">/ 03 — START A CONVERSATION</span><h2>GOT A<br/><span>WILD IDEA?</span></h2><div className="contact-bottom"><p>Interesting problem? Research direction? Something unconventional? I'd love to hear about it.</p><div className="contact-links"><a href={github} target="_blank" rel="noreferrer"><Github size={20}/> GITHUB <ArrowUpRight size={18}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={20}/> LINKEDIN <ArrowUpRight size={18}/></a><a href="mailto:hello@example.com" onClick={(e) => e.preventDefault()} aria-disabled="true" title="Contact email coming soon"><Mail size={20}/> EMAIL (SOON) <ArrowRight size={18}/></a></div></div></div></section>
      </main>
      <footer className="footer section-wrap"><a href="#top" className="footer-brand">AG<span>.</span></a><span>© {new Date().getFullYear()} ADITYARAJ GUPTA · ALL RIGHTS RESERVED</span><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}
export default App;
