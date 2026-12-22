import { useEffect, useRef, useState } from 'react';
import FlyingCard from '../components/FlyingCard.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import CountUp from '../components/CountUp.jsx';
import NotesCarousel from '../components/NotesCarousel.jsx';
import { projects } from '../content/projects.js';
import { trackResume } from '../lib/analytics.js';

const HELP = [
  { title: '01. Understand the system', body: 'Interviews, audits and data before pixels, so the team agrees on the problem first.' },
  { title: '02. Map the logic', body: 'Flows, roles, permissions and edge cases laid out before any screen, so nothing gets designed twice.' },
  { title: '03. Design the system', body: 'Tokens, components and documentation that let a small team ship consistent screens.' },
  { title: '04. Ship with engineers', body: 'Clear handoff, quick prototypes in code with AI, and QA on the real build.' },
];

const STATS = [
  { n: '2+', label: 'Years designing' },
  { n: '10+', label: 'Projects' },
  { n: '5', label: 'Markets: VN, AU, US, ID, PH' },
  { n: '3', label: 'Domains: AI\u00a0·\u00a0Fin\u00a0·\u00a0Health' },
];

const SKILLS = ['UX research', 'Information architecture', 'Design systems', 'Prototyping in code', 'Figma', 'Claude'];

// Below 960px the layout is one column: the flying card has nowhere to travel, so the photo just sits in the hero.
const STACKED_MQ = '(max-width: 960px)';
function useStacked() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(STACKED_MQ).matches);
  useEffect(() => {
    const mq = window.matchMedia(STACKED_MQ);
    const on = () => setM(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return m;
}

export default function Home() {
  const wrapRef = useRef(null);
  const slot0 = useRef(null);
  const slot1 = useRef(null);
  const slot2 = useRef(null);
  const [slotRefs] = useState(() => [slot0, slot1, slot2]);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    document.title = 'Minh Nguyen, product designer';
  }, []);

  const [featured, ...rest] = projects;
  const stacked = useStacked();

  return (
    <div ref={wrapRef} className="home">
      {!stacked && <FlyingCard wrapRef={wrapRef} slotRefs={slotRefs} />}

      {/* HERO: "Product" and "Designer" share one baseline row around the photo; the lead sits under "Designer". */}
      <section id="top" className="container hero">
        <div className="hero-left">
          <p className="d hero-name">Minh Nguyen</p>
          <h1 className="d hero-word">
            Product <span className="sr-only">designer</span>
          </h1>
        </div>
        {stacked ? (
          <figure className="slot hero-slot hero-photo">
            <img src="/assets/img/portrait.jpg" alt="Minh Nguyen at Google Singapore" />
          </figure>
        ) : (
          <div ref={slot0} className="slot hero-slot" aria-hidden="true" />
        )}
        <p className="d hero-word hero-word-right" aria-hidden="true">Designer</p>
        <div className="hero-copy">
          <p className="lead hero-lead">
            Product Designer turning complex healthtech, fintech, and SaaS problems into <span className="mark">shipped products</span> with AI-powered workflows. Cut patient enrolment from 22 steps to 5.
          </p>
          <div className="row-actions">
            <a className="btn btn-primary" href="#work">See the work →</a>
            <a className="btn btn-accent" href="/resume.pdf" target="_blank" rel="noopener" onClick={() => trackResume('CV (hero)')}>CV ↓</a>
          </div>
        </div>
      </section>

      {/* WHAT I CAN HELP WITH */}
      <section id="process" className="container split">
        <div className="split-main">
          <h2 className="d h-section">What I can help with</h2>
          <p className="intro">Strongest where products get complicated: many roles, many settings, many edge cases.</p>
          <div className="rows">
            {HELP.map((h, i) => {
              const isOpen = open === i;
              return (
                <div key={h.title} className="row">
                  <button className="row-head" aria-expanded={isOpen} aria-controls={`help-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="d row-title">{isOpen ? <span className="mark">{h.title}</span> : h.title}</span>
                    <span className="row-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  <div id={`help-${i}`} className="row-body" hidden={!isOpen}>
                    <p>{h.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="split-side">
          <div ref={slot1} className="slot" aria-hidden="true" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="container split">
        <div className="split-main">
          <h2 className="d h-section">About me</h2>
          <p className="about-text">
            I studied business at UEH and have designed products since 2024. I work where business rules and people meet, and I like making that part feel simple.
          </p>
          <div className="stats">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="d stat-n"><CountUp value={s.n} /></div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="tags">
            {SKILLS.map((t) => (
              <span key={t} className="d tag tag-outline">{t}</span>
            ))}
          </div>
        </div>
        <div className="split-side">
          <div ref={slot2} className="slot" aria-hidden="true" />
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="container work">
        <div className="section-head">
          <div>
            <h2 className="d h-section">Selected work</h2>
            <p className="intro">Three client products, one concept study and one bootcamp project.</p>
          </div>
        </div>
        <ProjectCard project={featured} featured />
        <div className="grid-2">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* FREELANCE */}
      <section className="container freelance-wrap">
        <div className="freelance">
          <div>
            <p className="d freelance-title">Also open to small freelance projects</p>
            <p className="muted">UX audits and starter design systems for early-stage SaaS teams.</p>
          </div>
          <a className="btn btn-outline" href="#contact">Ask about a project →</a>
        </div>
      </section>

      {/* NOTES */}
      <NotesCarousel />
    </div>
  );
}
