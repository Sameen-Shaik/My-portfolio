"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type View = "desk" | "work" | "notebook" | "toolbox" | "contact";

const projects = [
  {
    no: "A-01",
    title: "Dublin Bikes",
    kind: "Forecasting",
    line: "Can a city tell you where the next empty bike dock will be?",
    detail:
      "A forecasting system built from 163K+ journeys, temporal feature engineering, and XGBoost experimentation.",
    metric: "MAE 4.81 / R² 0.61",
    stack: ["XGBoost", "Pandas", "Scikit-learn"],
    color: "#dfff45",
    href: "https://github.com/Sameen-Shaik/Dubin-Bikes",
  },
  {
    no: "A-02",
    title: "PCB Inspector",
    kind: "Computer vision",
    line: "Six tiny defects. One machine trained to notice all of them.",
    detail:
      "CNN classification and YOLOv8 detection brought together in a Flask inspection workflow.",
    metric: "97% BEST ACCURACY",
    stack: ["PyTorch", "YOLOv8", "Flask"],
    color: "#ff6a3d",
    href: "https://github.com/Sameen-Shaik/PCB-Defect-detection-using-CNN",
  },
  {
    no: "A-03",
    title: "Titanic Talks",
    kind: "Applied GenAI",
    line: "A historical dataset that answers back and checks its answer.",
    detail:
      "A retrieval-augmented data companion with dual-model validation for more dependable responses.",
    metric: "DUAL-LLM VALIDATION",
    stack: ["LangChain", "RAG", "Embeddings"],
    color: "#9f7aea",
    href: "https://github.com/Sameen-Shaik/rag-powered-chatbot",
  },
  {
    no: "A-04",
    title: "Present / Absent",
    kind: "Data product",
    line: "Attendance reimagined as a system people can actually operate.",
    detail:
      "Role-aware student and faculty workflows with tracked state, dashboards, and real-time analytics.",
    metric: "LIVE ROLE-BASED SYSTEM",
    stack: ["Django", "PostgreSQL", "Python"],
    color: "#4dc9ff",
    href: "https://github.com/Sameen-Shaik/Attendance-Management-System-Django",
  },
];

const skillDrawers = [
  { label: "MAKE MODELS", items: "PyTorch · XGBoost · Scikit-learn · Feature Engineering" },
  { label: "MAKE THEM TALK", items: "RAG · LangChain · Embeddings · Chroma · Pinecone" },
  { label: "MAKE THEM USEFUL", items: "FastAPI · Django · Flask · REST · PostgreSQL" },
  { label: "MAKE THEM LAST", items: "Docker · Git · Linux · Pytest · SQL" },
];

function Monitor({ onOpen }: { onOpen: () => void }) {
  return (
    <button className="desk-object monitor-object" type="button" onClick={onOpen} aria-label="Open selected work">
      <span className="monitor-shell">
        <span className="monitor-screen">
          <i className="screen-orbit orbit-a" />
          <i className="screen-orbit orbit-b" />
          <b>4</b>
          <small>BUILDS<br />ONLINE</small>
          <em>OPEN WORK.exe</em>
        </span>
      </span>
      <span className="monitor-neck" />
      <span className="monitor-foot" />
      <span className="object-tag">01 / WORK</span>
    </button>
  );
}

function Notebook({ onOpen }: { onOpen: () => void }) {
  return (
    <button className="desk-object notebook-object" type="button" onClick={onOpen} aria-label="Open field notebook">
      <span className="notebook-cover">
        <i className="notebook-band" />
        <b>FIELD<br />NOTES</b>
        <small>S. SHAIK / VOL. 01</small>
      </span>
      <span className="object-tag">02 / STORY</span>
    </button>
  );
}

function Toolbox({ onOpen }: { onOpen: () => void }) {
  return (
    <button className="desk-object toolbox-object" type="button" onClick={onOpen} aria-label="Open parts cabinet">
      <span className="toolbox-top" />
      <span className="toolbox-case">
        {[0, 1, 2].map((drawer) => <i key={drawer}><b /></i>)}
      </span>
      <span className="object-tag">03 / PARTS</span>
    </button>
  );
}

function Phone({ onOpen }: { onOpen: () => void }) {
  return (
    <button className="desk-object phone-object" type="button" onClick={onOpen} aria-label="Open contact channel">
      <span className="phone-cord" />
      <span className="phone-body">
        <i className="phone-dial">@</i>
      </span>
      <span className="phone-handset"><i /><i /></span>
      <span className="object-tag">04 / CALL</span>
    </button>
  );
}

function Studio({ setView }: { setView: (view: View) => void }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  const moveScene = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!sceneRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = sceneRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    sceneRef.current.style.setProperty("--look-x", `${x * 14}px`);
    sceneRef.current.style.setProperty("--look-y", `${y * 10}px`);
  };

  return (
    <div className="studio" ref={sceneRef} onPointerMove={moveScene}>
      <div className="sun-shape" />
      <div className="window-frame">
        <span className="cloud cloud-one" />
        <span className="cloud cloud-two" />
        <i /><i /><i />
      </div>
      <div className="wall-poster poster-one"><span>MAKE<br />IT<br />REAL.</span></div>
      <div className="wall-poster poster-two"><span>ML<br />≠<br />MAGIC</span></div>
      <div className="studio-clock"><i /><b /></div>
      <div className="window-light" />
      <div className="hanging-wire" />
      <div className="lamp"><i /><span /><b /></div>
      <div className="plant"><span>{[0, 1, 2, 3, 4].map((leaf) => <i key={leaf} />)}</span><b /></div>

      <div className="desk-stage">
        <div className="desk-top" />
        <div className="desk-front"><span>SAMEEN&apos;S WORKBENCH / KARLSKRONA</span></div>
        <div className="desk-leg leg-left" />
        <div className="desk-leg leg-right" />

        <Monitor onOpen={() => setView("work")} />
        <Notebook onOpen={() => setView("notebook")} />
        <Toolbox onOpen={() => setView("toolbox")} />
        <Phone onOpen={() => setView("contact")} />
        <div className="keyboard"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        <div className="mouse-pad"><i /></div>
        <div className="sticky-note">SHIP IT<br />THEN<br />LEARN ↗</div>
        <div className="coffee"><span>SS</span><i /></div>
      </div>
    </div>
  );
}

function ProjectMachine({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="machine forecast-machine" aria-hidden="true">
        <span className="city-route route-one" /><span className="city-route route-two" />
        {["08:00", "12:30", "17:45", "22:10"].map((time, itemIndex) => (
          <i key={time} className={`station station-${itemIndex + 1}`}><b>{itemIndex * 3 + 4}</b><small>{time}</small></i>
        ))}
        <em>LIVE CITY SIGNAL</em>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="machine pcb-machine" aria-hidden="true">
        <span className="pcb-board">
          {[0, 1, 2, 3, 4, 5].map((chip) => <i key={chip} className={`chip chip-${chip}`} />)}
          <b className="defect defect-one">01</b><b className="defect defect-two">02</b>
        </span>
        <span className="scanner-line" />
        <em>SCANNING / 97.0%</em>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="machine rag-machine" aria-hidden="true">
        <span className="message message-a">ASK</span>
        <span className="message message-b">RETRIEVE</span>
        <span className="message message-c">VALIDATE</span>
        <i className="rag-core">RAG</i>
        <svg viewBox="0 0 400 300"><path d="M60 80 C140 10 250 40 330 90 M65 220 C130 280 270 270 334 205 M105 90 C190 170 220 130 300 205" /></svg>
        <em>TWO MODELS / ONE ANSWER</em>
      </div>
    );
  }

  return (
    <div className="machine attendance-machine" aria-hidden="true">
      <span className="attendance-card"><i>SS</i><b>PRESENT</b><small>09:02:14</small></span>
      <span className="attendance-bars">{[58, 86, 72, 94, 81].map((height, index) => <i key={height} style={{ height: `${height}%` }}><small>{["M", "T", "W", "T", "F"][index]}</small></i>)}</span>
      <em>WEEKLY PRESENCE / 84%</em>
    </div>
  );
}

function WorkPanel() {
  const [projectIndex, setProjectIndex] = useState(0);
  const project = projects[projectIndex];

  return (
    <div className="work-app" style={{ "--project": project.color } as React.CSSProperties}>
      <div className="app-toolbar">
        <span>PROJECT_ARCHIVE</span>
        <span>{project.no} / 04</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.article
          key={project.no}
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -35 }}
          transition={{ duration: 0.28 }}
        >
          <div className={`project-visual visual-${projectIndex}`}>
            <div className="visual-grid" />
            <span>{project.no}</span>
            <ProjectMachine index={projectIndex} />
            <b>{project.metric}</b>
          </div>
          <div className="project-copy">
            <p>{project.kind}</p>
            <h2>{project.title}</h2>
            <h3>{project.line}</h3>
            <p className="project-detail">{project.detail}</p>
            <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <a href={project.href} target="_blank" rel="noopener noreferrer">VIEW THE BUILD <ArrowUpRight size={18} /></a>
          </div>
        </motion.article>
      </AnimatePresence>
      <div className="project-controls">
        <button type="button" onClick={() => setProjectIndex((projectIndex - 1 + projects.length) % projects.length)}><ArrowLeft /></button>
        <div>{projects.map((item, index) => <button key={item.no} aria-label={`Open ${item.title}`} className={index === projectIndex ? "active" : ""} onClick={() => setProjectIndex(index)} />)}</div>
        <button type="button" onClick={() => setProjectIndex((projectIndex + 1) % projects.length)}><ArrowRight /></button>
      </div>
    </div>
  );
}

function NotebookPanel() {
  return (
    <div className="notebook-app">
      <div className="paper page-left">
        <span className="page-number">12</span>
        <p className="scribble">WHO IS SAMEEN?</p>
        <h2>I like the point where a model stops being an experiment and starts being useful.</h2>
        <p className="hand-copy">
          I&apos;m a machine learning engineer studying Computer Science in Sweden. I build
          forecasting, computer vision, retrieval, and data products with equal attention
          to the model and the software wrapped around it.
        </p>
        <div className="taped-note">MODELS CHANGE.<br />GOOD STRUCTURE SURVIVES.</div>
      </div>
      <div className="paper page-right">
        <span className="page-number">13</span>
        <p className="scribble">ROUTE SO FAR</p>
        <div className="route-line">
          <article><i>2022</i><h3>JNTU / INDIA</h3><p>B.Tech Computer Science. Programming, software engineering, and systems foundations.</p></article>
          <article><i>2025</i><h3>BTH / SWEDEN</h3><p>Dual-degree Computer Science. Advanced study focused on AI and ML systems.</p></article>
          <article><i>NOW</i><h3>BUILDING THE NEXT THING</h3><p>Looking for applied AI and ML engineering work where experiments become products.</p></article>
        </div>
        <a className="resume-stamp" href="/Resume%20-%20Sameen%20Shaik.pdf" download>TAKE MY RESUME <ArrowDownToLine size={17} /></a>
      </div>
    </div>
  );
}

function ToolboxPanel() {
  const [openDrawer, setOpenDrawer] = useState(0);
  return (
    <div className="toolbox-app">
      <div className="parts-heading">
        <p>PARTS CABINET / INVENTORY 2026</p>
        <h2>WHAT I<br />BUILD WITH.</h2>
        <span>Tools are listed by what they help me make, not by how many logos fit on a page.</span>
      </div>
      <div className="parts-drawers">
        {skillDrawers.map((drawer, index) => (
          <button key={drawer.label} type="button" className={openDrawer === index ? "open" : ""} onClick={() => setOpenDrawer(index)}>
            <i>{String(index + 1).padStart(2, "0")}</i>
            <b>{drawer.label}</b>
            <span>{drawer.items}</span>
            <em>{openDrawer === index ? "—" : "+"}</em>
          </button>
        ))}
      </div>
    </div>
  );
}

function ContactPanel() {
  return (
    <div className="contact-app">
      <div className="contact-rings"><i /><i /><i /><span>@</span></div>
      <div className="contact-copy">
        <p>LINE IS OPEN / KARLSKRONA, SWEDEN</p>
        <h2>LET&apos;S MAKE<br />SOMETHING<br />USEFUL.</h2>
        <a className="big-mail" href="mailto:sameenshaik17@outlook.com">sameenshaik17<br />@outlook.com <ArrowUpRight /></a>
        <div className="contact-links">
          <a href="https://github.com/Sameen-Shaik" target="_blank" rel="noopener noreferrer"><Github /> GITHUB</a>
          <a href="https://www.linkedin.com/in/muhammad-sameen-shaik-b937b43a2/" target="_blank" rel="noopener noreferrer"><Linkedin /> LINKEDIN</a>
          <a href="tel:+46793254110"><Mail /> +46 793 254 110</a>
        </div>
      </div>
    </div>
  );
}

const panelItems: { view: Exclude<View, "desk">; label: string; number: string }[] = [
  { view: "work", label: "WORK", number: "01" },
  { view: "notebook", label: "STORY", number: "02" },
  { view: "toolbox", label: "PARTS", number: "03" },
  { view: "contact", label: "CALL", number: "04" },
];

function ObjectPanel({ view, onClose, onChange }: { view: Exclude<View, "desk">; onClose: () => void; onChange: (view: Exclude<View, "desk">) => void }) {
  return (
    <motion.section
      className={`object-panel ${view}-panel`}
      initial={{ opacity: 0, scale: 0.82, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.88, rotate: 2 }}
      transition={{ type: "spring", damping: 26, stiffness: 250 }}
    >
      <button className="panel-close" type="button" onClick={onClose}><X size={18} /> BACK TO DESK</button>
      <nav className="artifact-dock" aria-label="Studio objects">
        {panelItems.map((item) => (
          <button key={item.view} type="button" className={item.view === view ? "active" : ""} onClick={() => onChange(item.view)}>
            <i>{item.number}</i><span>{item.label}</span>
          </button>
        ))}
      </nav>
      {view === "work" && <WorkPanel />}
      {view === "notebook" && <NotebookPanel />}
      {view === "toolbox" && <ToolboxPanel />}
      {view === "contact" && <ContactPanel />}
    </motion.section>
  );
}

export default function Experience() {
  const [view, setView] = useState<View>("desk");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1150);
    const close = (event: KeyboardEvent) => event.key === "Escape" && setView("desk");
    window.addEventListener("keydown", close);
    return () => { window.clearTimeout(timer); window.removeEventListener("keydown", close); };
  }, []);

  return (
    <main className="workbench">
      <AnimatePresence>
        {!loaded && (
          <motion.div className="curtain" exit={{ y: "-100%" }} transition={{ duration: .65, ease: [0.76, 0, 0.24, 1] }}>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, ease: "linear", repeat: Infinity }}>SS</motion.div>
            <p>UNLOCKING THE STUDIO</p>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="studio-header">
        <button type="button" onClick={() => setView("desk")}><span>S</span> SAMEEN&apos;S STUDIO</button>
        <p>MACHINE LEARNING ENGINEER<br />KARLSKRONA, SWEDEN</p>
        <div><i /> AVAILABLE FOR A GOOD PROBLEM</div>
      </header>

      <div className="side-name">SAMEEN SHAIK™</div>
      <div className="studio-prompt"><span>CLICK AN OBJECT</span><i>↘</i></div>
      <Studio setView={setView} />

      <footer className="studio-footer">
        <span>PORTFOLIO / 2026</span>
        <span>MODELS × SOFTWARE × PEOPLE</span>
        <a href="mailto:sameenshaik17@outlook.com">SAY HELLO <ArrowUpRight size={14} /></a>
      </footer>

      <AnimatePresence>
        {view !== "desk" && <ObjectPanel view={view} onClose={() => setView("desk")} onChange={setView} />}
      </AnimatePresence>
    </main>
  );
}
