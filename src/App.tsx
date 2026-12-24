import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Github, Menu, X, ExternalLink } from 'lucide-react';
import './styles.css';

const github = 'https://github.com/Adityaraj-Gupta-JI';
const projects = [
  { number: '01', title: 'TRANSOS', discipline: 'GO / SYSTEMS', year: 'IN PROGRESS', pitch: 'MOVE THE MACHINE. KEEP THE FEEL.', description: 'Exploring how Windows environment information can be captured and translated into Linux-oriented configuration artifacts. Native Linux application is future work.', href: `${github}/TransOS`, skin: 'acid', question: 'Can a machine environment be described in a way another system can understand?', approach: 'Capture Windows environment details and translate them into portable configuration artifacts.', boundary: 'Native Linux apply is not implemented.' },
  { number: '02', title: 'RESOLVEX', discipline: 'RUST / COMPUTATION', year: 'RESEARCH', pitch: 'HOW FAR CAN A PROOF TAKE US?', description: 'Proof-guided investigations into Post Correspondence Problem instances and program termination, with the limits of decidability kept in view.', href: `${github}/ResolveX-Research`, skin: 'pink', question: 'Where does computational proof stop being possible?', approach: 'Investigate PCP instances and termination questions with proof-guided Rust experiments.', boundary: 'Exploration is not a general decision procedure.' },
  { number: '03', title: 'SUBSTRATA', discipline: 'TYPESCRIPT / DATA', year: 'EXPERIMENTAL', pitch: 'DATA HAS MORE THAN ONE SHAPE.', description: 'Exploring multitenant data architecture and developer-facing database tooling.', href: `${github}/SubStrata-Engine`, skin: 'blue', question: 'How flexible can data structures be without hiding their costs?', approach: 'Explore multitenant data models and developer-facing database tools.', boundary: 'Experimental engineering; not a production database claim.' },
  { number: '04', title: 'NOVACHAIN', discipline: 'JAVASCRIPT / WEB3', year: 'PROTOTYPE', pitch: 'BREAK OPEN THE BLACK BOX.', description: 'A browser-based environment for exploring blockchain and consensus concepts through interaction.', href: `${github}/NovaChain`, skin: 'orange', question: 'Can complex blockchain ideas become understandable through interaction?', approach: 'Build a browser-based environment for exploring blockchain and consensus behavior.', boundary: 'Educational prototype, not a live financial network.' },
];

function SlimeMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 520 390" fill="none" aria-hidden="true"><path d="M37 158C-1 102 52 45 127 48c53 2 67-31 122-31 53 0 68 33 119 34 81 2 135 56 106 115-18 37-62 30-67 73-4 31 16 70-12 80-28 10-45-19-41-55 2-25-11-36-25-22-15 15-6 80-36 85-35 6-43-35-41-76 1-23-12-27-24-9-16 24-8 89-42 92-31 3-42-36-34-78 5-25-3-33-22-23-39 20-80 3-93-25Z" fill="currentColor" stroke="#09080d" strokeWidth="14" strokeLinejoin="round"/><path d="M100 111c38-37 88-48 125-44M291 69c28 0 49 9 66 24" stroke="#f9ffda" strokeWidth="11" strokeLinecap="round" opacity=".65"/><path d="M132 167c27-12 44-12 66-2M288 161c24-10 46-8 64 4" stroke="#09080d" strokeWidth="9" strokeLinecap="round"/><path d="M159 212c48 42 108 43 160 1" stroke="#09080d" strokeWidth="12" strokeLinecap="round"/><path d="m67 54-23-24m397 21 24-25M18 230l-13 23m468-6 23 20" stroke="#09080d" strokeWidth="11" strokeLinecap="round"/></svg>;
}


// S05: Original Rad Dog mascot. All shapes are authored in SVG; no image or font service.
function RadDogMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 520 390" role="img" aria-label="Rad Dog surf mascot riding an electric pink board">
    {/* The wave shares the board's lower contour. Keep it in the same SVG
        coordinate space, so there is no detached water or CSS positioning. */}
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Filled water body: its upper edge follows the board's underside exactly. */}
      <path d="M51 298 Q78 349 159 356 Q367 368 451 315 Q465 345 447 359 Q394 386 302 385 Q180 391 105 365 Q63 349 51 298Z" fill="#59e9f5" stroke="#0b0910" strokeWidth="8"/>
      {/* Deep-pink underside of the breaking wave, not a floating stripe. */}
      <path d="M106 365 Q180 391 302 385 Q394 386 447 359 Q409 386 337 393 Q210 403 139 380Z" fill="#ff55ae" stroke="#0b0910" strokeWidth="5"/>
      {/* Foam highlights remain inside the filled water silhouette. */}
      <path d="M125 365 Q179 381 229 380 M314 380 Q365 379 411 363" fill="none" stroke="#fff1d5" strokeWidth="5"/>
      <path d="M63 347 31 336 41 356 M459 345 491 330 480 354" fill="#59e9f5" stroke="#0b0910" strokeWidth="5"/>
    </g>
    <g stroke="#0b0910" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round">
      {/* Surfboard and spray: deliberately asymmetric, like hand-cut sticker art. */}
      <path d="M51 298 Q190 263 451 315 Q367 368 159 356 Q78 349 51 298Z" fill="#ff55ae"/>
      <path d="M92 314 Q237 291 411 328" fill="none" stroke="#fff0d4" strokeWidth="7"/>
      <path d="M62 283 27 267 46 299 13 316 66 319M452 292l34-27-14 38 34 18-46 4" fill="#60eff5"/>
      <path d="m98 244-34-41 60 14M392 236l55-34-22 56" fill="#ff8c39"/>
      {/* Ears, scruffy cheek tufts and hair: unmistakably canine. */}
      <path d="M147 119 105 24 211 83 282 68 375 18 354 136 Q413 164 393 240 L362 268 332 258 311 295 282 263 247 278 225 255 175 265 146 233 111 231 137 193 Q105 169 147 119Z" fill="#c5ff30"/>
      <path d="M151 100 126 57 188 95M314 89l45-43-18 70" fill="#ff68b6" strokeWidth="6"/>
      <path d="m179 101 23-29 12 31 28-27 12 30 25-24" fill="#f9f1df"/>
      {/* Sunglasses with a lightning-shaped bridge and two cyan lenses. */}
      <path d="M151 143 Q200 121 240 145 L232 188 Q194 207 161 184Z" fill="#16121c"/>
      <path d="M260 144 Q309 124 351 144 L341 184 Q307 208 266 185Z" fill="#16121c"/>
      <path d="m235 150 17-12 16 14M153 152l-24-7m223 8 26-8" fill="none"/>
      <path d="m170 154 45-10-32 34m95-22 48-11-31 35" fill="none" stroke="#5eeefa" strokeWidth="7"/>
      {/* Snout, nose, grin and tongue. */}
      <path d="M224 191 Q251 176 284 193 Q319 201 302 229 Q287 244 256 236 Q229 252 211 228 Q198 207 224 191Z" fill="#fff1d5"/>
      <path d="M240 194q18-12 36 1l-18 16Z" fill="#141018" strokeWidth="5"/>
      <path d="M258 211q-4 26-31 18m31-18q17 25 35 9" fill="none" strokeWidth="6"/>
      <path d="M264 235q7 27 25 31 21-17 8-37" fill="#ff62a9" strokeWidth="6"/>
      {/* Small gnarly paws clutch the deck. */}
      <path d="M177 249q-30 8-25 33l18 8 12-13 14 8 15-23M330 255q27 3 34 31l-18 9-12-14-13 8-13-24" fill="#c5ff30"/>
    </g>
    <g fill="none" strokeLinecap="round" strokeWidth="8">
      <path d="m80 126-36-14m45 40-43 4m363-20 40-17m-35 44 45 8" stroke="#5eeefa"/>
      <path d="m109 68-12-30m297 39 16-28" stroke="#ff5bae"/>
    </g>
    <path d="m389 66 10-30 8 24 24 8-24 7-8 25-8-25-22-7Z" fill="#ff9c3e" stroke="#0b0910" strokeWidth="5"/>
  </svg>;
}

function ScratchStar({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 200 200" aria-hidden="true"><path d="m101 5 22 59 58-31-29 59 43 36-62 2-13 63-27-53-59 32 27-59L6 85l63-4Z" fill="currentColor" stroke="#09080d" strokeWidth="8" strokeLinejoin="round"/></svg>;
}

type SlimeLinkProps = { label: string; href: string; tone: 'lime' | 'pink' | 'cyan' | 'orange'; onNavigate?: () => void; external?: boolean };

function SlimeLink({ label, href, tone, onNavigate, external = false }: SlimeLinkProps) {
  return <a className={`slime-link slime-link--${tone}`} href={href} onClick={onNavigate}
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
    <svg className="slime-link__shape" viewBox="0 0 200 86" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="slime-link__blob" d="M14 29 C8 12 32 7 52 13 C65 0 88 5 98 12 C120 2 143 7 151 16 C174 10 191 19 187 34 C200 49 184 60 166 61 C165 75 153 84 143 70 C127 76 113 66 104 72 C92 83 77 76 74 66 C55 74 43 67 37 62 C17 66 4 52 14 29Z"/>
      <path className="slime-link__shine" d="M35 24 C49 16 59 18 68 20 M116 18 Q129 15 139 20"/>
      <circle className="slime-link__drop slime-link__drop--a" cx="10" cy="11" r="5"/>
      <circle className="slime-link__drop slime-link__drop--b" cx="190" cy="72" r="4"/>
      <circle className="slime-link__drop slime-link__drop--c" cx="100" cy="82" r="3"/>
    </svg>
    <span className="slime-link__label">{label}{external && <span aria-hidden="true"> ↗</span>}</span>
  </a>;
}

function SectionLabel({ children }: { children: string }) { return <span className="section-label"><span className="label-square"/> {children}</span>; }

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [channel, setChannel] = useState<'BUILD' | 'BREAK' | 'REPEAT'>('BUILD');
  return <div className="site" id="top">
    <a className="skip-link" href="#projects">Skip to projects</a>
    <div className="signal"><span>YOU ARE NOW ENTERING THE PERSONAL FREQUENCY</span><span>✳ INDEPENDENT WORK / OPEN QUESTIONS ✳</span></div>
    <header className="header shell">
      <a className="brand" href="#top" aria-label="Adityaraj Gupta, back to top"><span className="brand-main">AG<span>!</span></span><span className="brand-small">ODD IDEAS<br/>REAL BUILDS</span></a>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}<span>{menuOpen ? 'CLOSE' : 'MENU'}</span></button>
      <nav id="main-nav" className={`navigation navigation--slime ${menuOpen ? 'navigation-open' : ''}`} aria-label="Primary navigation">
        <SlimeLink label="EXPERIMENTS" href="#projects" tone="lime" onNavigate={() => setMenuOpen(false)}/>
        <SlimeLink label="THE HUMAN" href="#about" tone="pink" onNavigate={() => setMenuOpen(false)}/>
        <SlimeLink label="CONTACT" href="#contact" tone="cyan" onNavigate={() => setMenuOpen(false)}/>
        <SlimeLink label="GITHUB" href={github} tone="orange" external onNavigate={() => setMenuOpen(false)}/>
      </nav>
    </header>

    <main>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-overline"><span>INDEPENDENT BUILDER / RESEARCH EXPLORER</span><span className="hero-index">EST. ON THE INTERNET · VOL. 001</span></div>
        <div className="hero-composition">
          <span className="hero-vertical" aria-hidden="true">THE STRANGE SIDE OF ENGINEERING — 2026</span>
          <div className="hero-headline"><span className="line-one">THINK</span><span className="line-two">WEIRD<span className="bang">!</span></span><span className="line-three">BUILD <i>REAL.</i></span></div>
          <div className="hero-art hero-art--shark" aria-hidden="true"><div className="hero-art-rings"/><img className="hero-shark" src="/art/shark-tribal.svg" alt=""/><div className="hero-art-tag">100%<br/>UNFINISHED<br/>CURIOSITY</div></div>
          <ScratchStar className="hero-star"/><div className="hero-sticker" aria-hidden="true">IDEAS<br/>WITH<br/>TEETH ↗</div>
        </div>
        <div className="hero-foot"><p>Hey, I'm <strong>Adityaraj.</strong> I research hard questions, engineer experimental systems, and make things that probably shouldn't fit in one category.</p><a className="loud-button" href="#projects">ENTER THE LAB <ArrowDownRight size={24}/></a></div>
        <div className="hero-bottom-rule"><span>SCROLL TO INVESTIGATE ↓</span><span>ENGINEERING / RESEARCH / INVENTION</span></div>
      </section>

      <div className="ribbon" aria-label="Question everything. Build something. Repeat."><div className="ribbon-track" aria-hidden="true">{Array.from({length:4}, (_, i) => <span key={i}>QUESTION EVERYTHING ✳ BUILD SOMETHING ✳ REPEAT ✳ </span>)}</div></div>

      <section id="projects" className="projects shell" aria-labelledby="projects-title"><div className="projects-heading"><div><SectionLabel>01 / SELECTED EXPERIMENTS</SectionLabel><h2 id="projects-title">STUFF<br/><em>I MAKE.</em></h2></div><p>Not a trophy shelf. A trail of questions, prototypes and systems that I'm actually working on.</p></div>
        <div className="project-index">{projects.map((p) => {
          const selected = activeProject === p.number;
          return <article className={`project project-${p.skin} specimen ${selected ? 'specimen--open' : ''}`} key={p.number}>
            <div className="project-meta"><span>{p.number} / {p.discipline}</span><span>{p.year}</span></div>
            <button className="specimen-trigger" type="button" aria-expanded={selected} aria-controls={selected ? `specimen-${p.number}` : undefined} onClick={() => setActiveProject(selected ? null : p.number)}>
              <span className="project-center"><span className="project-name">{p.title}</span><span className="project-symbol" aria-hidden="true">✳</span></span>
              <span className="project-bottom"><span><strong>{p.pitch}</strong><span className="project-description">{p.description}</span></span><span className="project-arrow" aria-hidden="true"><ArrowDownRight size={31}/></span></span>
            </button>
            {selected && <div className="specimen-sheet" id={`specimen-${p.number}`}>
              <div className="specimen-stamp" aria-hidden="true">FIELD<br/>NOTES<br/>/{p.number}</div>
              <div><span className="specimen-kicker">OPEN SPECIMEN / {p.discipline}</span><p><b>QUESTION.</b> {p.question}</p><p><b>APPROACH.</b> {p.approach}</p><p><b>BOUNDARY.</b> {p.boundary}</p><span className="specimen-status">CURRENT STATE — {p.year}</span></div>
              <a className="specimen-link" href={p.href} target="_blank" rel="noopener noreferrer">EXPLORE THE REPOSITORY <ExternalLink size={18}/></a>
            </div>}
          </article>;
        })}</div>
        <a className="all-projects" href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">OPEN THE FULL REPOSITORY ARCHIVE <ArrowUpRight size={22}/></a>
      </section>

      <section className="breakout" aria-label="Creative philosophy"><div className="breakout-shell shell"><span className="breakout-mini">A SMALL PUBLIC SERVICE ANNOUNCEMENT</span><p>GOOD IDEAS<br/>GET <em>MESSY.</em></p><div className="breakout-splat" aria-hidden="true"><SlimeMark/></div><span className="breakout-foot">DON'T CLEAN UP THE INTERESTING PARTS.</span></div></section>

      <section className="frequency shell" aria-labelledby="frequency-title">
        <div className="frequency-head"><SectionLabel>02 / THE INTERNET IS STILL WEIRD</SectionLabel><span className="frequency-id">PERSONAL FREQUENCY · INTERACTIVE NOTE</span></div>
        <div className="frequency-grid"><div><h2 id="frequency-title">TUNE INTO<br/><em>THE STRANGE.</em></h2><p>Curiosity is not a straight line. Pick a frequency and see how I approach the work.</p><div className="frequency-switch" role="group" aria-label="Choose a creative frequency">{(['BUILD','BREAK','REPEAT'] as const).map(item => <button type="button" key={item} className={channel === item ? 'is-active' : ''} aria-pressed={channel === item} onClick={() => setChannel(item)}>{item}</button>)}</div></div><div className={`frequency-display frequency-display--${channel.toLowerCase()}`} aria-live="polite"><div className="frequency-orbit" aria-hidden="true"><span>✳</span><span>✦</span><span>✳</span></div><RadDogMark className="frequency-dog"/><span className="frequency-display-label">NOW PLAYING / {channel}</span><strong>{channel === 'BUILD' ? 'MAKE IT EXIST.' : channel === 'BREAK' ? 'FIND THE EDGE.' : 'TRY AGAIN. BETTER.'}</strong><p>{channel === 'BUILD' ? 'Turn a question into a working experiment.' : channel === 'BREAK' ? 'Test assumptions. Find out what fails and why.' : 'Keep what holds up. Rework what does not.'}</p><span className="frequency-display-foot">BUILD / TEST / LEARN</span></div></div>
      </section>

      <section id="about" className="about shell" aria-labelledby="about-title"><div className="about-heading"><SectionLabel>03 / MEET THE HUMAN</SectionLabel><h2 id="about-title">NOT A<br/><em>ROBOT.</em></h2></div><div className="about-layout"><div className="photo-zone"><div className="photo-scrawl" aria-hidden="true">THIS IS<br/>ME ↘</div><div className="photo-cutout"><img src="/portrait.jpg" alt="Portrait of Adityaraj Gupta" onLoad={(e) => { e.currentTarget.parentElement?.classList.add('has-photo'); }} onError={(e) => { e.currentTarget.style.display = 'none'; }}/><div className="photo-placeholder"><span>PHOTO<br/>INCOMING</span><small>REAL HUMAN / NO SYNTHETIC FACE</small></div></div><div className="photo-caption">FIG 01 — PERSONAL PHOTO SLOT</div></div><div className="about-copy"><p className="about-lead">COMPUTER SCIENCE STUDENT.<br/>RESEARCH-MINDED BUILDER.<br/><span>PROFESSIONALLY CURIOUS.</span></p><p>I jump between software systems, theoretical questions, creative technology and product experiments. Sometimes the interesting part is the thing that doesn't work yet.</p><p>This is my corner of the internet: a living record of the work, the detours and the ideas worth chasing.</p><a className="text-link" href={github} target="_blank" rel="noopener noreferrer">LOOK THROUGH THE CODE <ArrowUpRight size={21}/></a></div></div></section>

      <section id="contact" className="contact" aria-labelledby="contact-title"><div className="shell contact-inner"><SectionLabel>04 / KEEP THE SIGNAL ALIVE</SectionLabel><h2 id="contact-title">LET'S MAKE<br/><em>SOME NOISE.</em></h2><div className="contact-bottom"><p>Research question? Engineering rabbit hole? Weirdly ambitious collaboration? Start with the work.</p><a className="contact-link" href={github} target="_blank" rel="noopener noreferrer"><Github size={22}/> FIND ME ON GITHUB <ArrowUpRight size={24}/></a></div><ScratchStar className="contact-star"/></div></section>
    </main>
    <footer className="footer shell"><span>© {new Date().getFullYear()} ADITYARAJ GUPTA · ALL RIGHTS RESERVED</span><a href="#top">BACK TO THE TOP ↑</a><span>MADE BY A PERSON, FOR PEOPLE.</span></footer>
  </div>;
}
