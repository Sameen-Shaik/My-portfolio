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
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Exhibit = {
  room: string;
  code: string;
  title: string;
  medium: string;
  question: string;
  note: string;
  result: string;
  stack: string[];
  href: string;
  color: string;
};

const exhibits: Exhibit[] = [
  {
    room: "ROOM I",
    code: "DB/163K",
    title: "The City That Predicts",
    medium: "Forecasting installation · 2025",
    question: "What if a bike station could tell you it was about to become empty?",
    note:
      "A temporal forecasting system shaped from more than 163,000 journeys, engineered features, and XGBoost experiments grounded in operational behavior.",
    result: "MAE 4.81  /  R² 0.61",
    stack: ["XGBoost", "Pandas", "Scikit-learn"],
    href: "https://github.com/Sameen-Shaik/Dubin-Bikes",
    color: "#d7ff3f",
  },
  {
    room: "ROOM II",
    code: "PCB/97",
    title: "The Eye in the Board",
    medium: "Computer vision installation · 2025",
    question: "Can a machine learn to notice six defects hidden in plain sight?",
    note:
      "CNN classification and YOLOv8 detection assembled into a Flask workflow that moves computer vision closer to a usable inspection tool.",
    result: "97% BEST ACCURACY",
    stack: ["PyTorch", "YOLOv8", "Flask"],
    href: "https://github.com/Sameen-Shaik/PCB-Defect-detection-using-CNN",
    color: "#ff583d",
  },
  {
    room: "ROOM III",
    code: "RAG/02",
    title: "The Archive Speaks",
    medium: "Retrieval installation · 2025",
    question: "What happens when a historical dataset can answer back and check itself?",
    note:
      "A retrieval-augmented Titanic companion using a dual-LLM validation pattern to make natural-language data exploration more dependable.",
    result: "DUAL-MODEL VALIDATION",
    stack: ["LangChain", "RAG", "Embeddings"],
    href: "https://github.com/Sameen-Shaik/rag-powered-chatbot",
    color: "#a88bff",
  },
  {
    room: "ROOM IV",
    code: "AMS/LIVE",
    title: "The Presence Machine",
    medium: "Data product installation · 2024",
    question: "Can an administrative routine become a system people understand at a glance?",
    note:
      "Separate student and faculty workflows, tracked attendance state, and live analytics turn a common process into a complete data product.",
    result: "ROLE-AWARE / REAL-TIME",
    stack: ["Django", "PostgreSQL", "Python"],
    href: "https://github.com/Sameen-Shaik/Attendance-Management-System-Django",
    color: "#48ccff",
  },
];

const rooms = ["ENTRANCE", "CITY", "VISION", "ARCHIVE", "PRESENCE", "CURATOR"];

function EntranceInstallation() {
  return (
    <div className="entrance-installation installation">
      <div className="name-slab slab-one">SAMEEN</div>
      <div className="name-slab slab-two">SHAIK</div>
      <div className="entrance-orbit"><i /><i /><i /></div>
      <div className="entrance-label">MACHINE LEARNING ENGINEER<br />SYSTEMS BUILDER</div>
    </div>
  );
}

function ForecastInstallation() {
  const stations = [12, 4, 19, 7, 16, 9];
  return (
    <div className="forecast-installation installation">
      <svg className="route-map" viewBox="0 0 600 470" aria-hidden="true">
        <path d="M80 340 C120 110 240 90 300 235 S470 390 530 105" />
        <path d="M60 180 C190 300 320 340 520 260" />
      </svg>
      {stations.map((value, index) => (
        <div key={value} className={`gallery-station gallery-station-${index + 1}`}>
          <span>{value}</span><i /><small>{String(index + 1).padStart(2, "0")}</small>
        </div>
      ))}
      <div className="forecast-wave">{[28, 60, 38, 82, 48, 72, 34, 91, 55, 74].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
    </div>
  );
}

function VisionInstallation() {
  return (
    <div className="vision-installation installation">
      <div className="circuit-slab">
        <span className="circuit-lines" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((chip) => <i key={chip} className={`circuit-chip chip-${chip}`} />)}
        <b className="target target-a">01</b><b className="target target-b">02</b><b className="target target-c">03</b>
        <em>YOLO / ACTIVE</em>
      </div>
      <div className="vision-beam" />
      <div className="vision-readout">CONFIDENCE<br /><strong>0.970</strong></div>
    </div>
  );
}

function RetrievalInstallation() {
  return (
    <div className="retrieval-installation installation">
      <div className="word-orbit word-orbit-a"><span>QUESTION</span></div>
      <div className="word-orbit word-orbit-b"><span>CONTEXT</span></div>
      <div className="word-orbit word-orbit-c"><span>VALIDATE</span></div>
      <div className="retrieval-core"><i>R</i><b>RAG</b><span>ANSWER</span></div>
      <div className="floating-document document-a">PASSENGER / 241<br />AGE 24 / CLASS III</div>
      <div className="floating-document document-b">SOURCE FOUND<br />SIMILARITY 0.89</div>
    </div>
  );
}

function PresenceInstallation() {
  return (
    <div className="presence-installation installation">
      <div className="presence-gate gate-a"><i /><span>STUDENT</span></div>
      <div className="presence-gate gate-b"><i /><span>FACULTY</span></div>
      <div className="presence-screen">
        <span>LIVE / 09:02</span><strong>84%</strong><small>WEEKLY PRESENCE</small>
        <div>{[72, 90, 64, 95, 83].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
      </div>
      <div className="scan-card"><b>SS</b><span>ACCESS<br />GRANTED</span></div>
    </div>
  );
}

function CuratorInstallation() {
  return (
    <div className="curator-installation installation">
      <div className="archive-card archive-card-a"><small>2022—2025</small><b>JNTU</b><span>B.Tech Computer Science<br />India</span></div>
      <div className="archive-card archive-card-b"><small>2025—2026</small><b>BTH</b><span>Computer Science<br />Sweden</span></div>
      <div className="archive-card archive-card-c"><small>WORKING MATERIALS</small><b>ML × SOFTWARE</b><span>Python / PyTorch / RAG<br />APIs / Data / Systems</span></div>
      <div className="curator-seal">SS</div>
    </div>
  );
}

function Installation({ room }: { room: number }) {
  if (room === 0) return <EntranceInstallation />;
  if (room === 1) return <ForecastInstallation />;
  if (room === 2) return <VisionInstallation />;
  if (room === 3) return <RetrievalInstallation />;
  if (room === 4) return <PresenceInstallation />;
  return <CuratorInstallation />;
}

function ExhibitPlacard({ exhibit }: { exhibit: Exhibit }) {
  return (
    <motion.aside
      className="exhibit-placard"
      key={exhibit.code}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ delay: .12, duration: .38 }}
    >
      <div className="placard-meta"><span>{exhibit.room}</span><span>{exhibit.code}</span></div>
      <p>{exhibit.medium}</p>
      <h2>{exhibit.title}</h2>
      <blockquote>{exhibit.question}</blockquote>
      <p className="placard-note">{exhibit.note}</p>
      <div className="placard-result"><span>RECORDED RESULT</span><strong>{exhibit.result}</strong></div>
      <div className="placard-footer">
        <div>{exhibit.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <a href={exhibit.href} target="_blank" rel="noopener noreferrer">SOURCE <ArrowUpRight size={16} /></a>
      </div>
    </motion.aside>
  );
}

function IntroPlacard() {
  return (
    <motion.aside className="intro-placard" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
      <p>NOW SHOWING / 2026</p>
      <h1>MUSEUM OF<br />USEFUL MACHINES</h1>
      <blockquote>Four experiments about cities, sight, language, and people.</blockquote>
      <div><span>CURATED & BUILT BY</span><strong>Sameen Shaik</strong></div>
    </motion.aside>
  );
}

function CuratorPlacard() {
  return (
    <motion.aside className="curator-placard" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
      <p>THE CURATOR / SAMEEN SHAIK</p>
      <h2>I build at the point where a model becomes something people can use.</h2>
      <blockquote>
        Currently studying Computer Science at Blekinge Institute of Technology in Karlskrona,
        after completing my B.Tech foundation at JNTU in India.
      </blockquote>
      <div className="curator-actions">
        <a href="mailto:sameenshaik17@outlook.com"><Mail size={17} /> EMAIL</a>
        <a href="https://github.com/Sameen-Shaik" target="_blank" rel="noopener noreferrer"><Github size={17} /> GITHUB</a>
        <a href="https://www.linkedin.com/in/muhammad-sameen-shaik-b937b43a2/" target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LINKEDIN</a>
        <a href="/Resume%20-%20Sameen%20Shaik.pdf" download><ArrowDownToLine size={17} /> RESUME</a>
      </div>
    </motion.aside>
  );
}

export default function Experience() {
  const [activeRoom, setActiveRoom] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState(1);
  const galleryRef = useRef<HTMLDivElement>(null);
  const wheelLocked = useRef(false);

  const goTo = (next: number) => {
    const bounded = Math.max(0, Math.min(rooms.length - 1, next));
    if (bounded === activeRoom) return;
    setTransitionDirection(bounded > activeRoom ? 1 : -1);
    setActiveRoom(bounded);
  };

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", "PageDown"].includes(event.key)) goTo(activeRoom + 1);
      if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) goTo(activeRoom - 1);
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(rooms.length - 1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [activeRoom]);

  const onWheel = (event: React.WheelEvent) => {
    if (wheelLocked.current || Math.abs(event.deltaY) < 18) return;
    wheelLocked.current = true;
    goTo(activeRoom + (event.deltaY > 0 ? 1 : -1));
    window.setTimeout(() => { wheelLocked.current = false; }, 750);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!galleryRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = event.clientX / window.innerWidth - .5;
    const y = event.clientY / window.innerHeight - .5;
    galleryRef.current.style.setProperty("--gallery-x", `${x * 16}deg`);
    galleryRef.current.style.setProperty("--gallery-y", `${-y * 10}deg`);
  };

  return (
    <main className="gallery" onWheel={onWheel} onPointerMove={onPointerMove} ref={galleryRef}>
      <header className="gallery-header">
        <button type="button" onClick={() => goTo(0)}><i>SS</i><span>MUSEUM OF<br />USEFUL MACHINES</span></button>
        <p>AN INTERACTIVE EXHIBITION<br />KARLSKRONA / SWEDEN</p>
        <div><span>ROOM {String(activeRoom).padStart(2, "0")}</span><b>{rooms[activeRoom]}</b></div>
      </header>

      <div className="gallery-shell">
        <div className="ceiling-lines"><i /><i /><i /><i /><i /></div>
        <div className="floor-lines"><i /><i /><i /><i /><i /><i /></div>
        <div className="gallery-wall wall-left" /><div className="gallery-wall wall-right" />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoom}
            className="room-stage"
            initial={{ opacity: 0, z: -700, x: transitionDirection * 180, filter: "blur(12px)" }}
            animate={{ opacity: 1, z: 0, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, z: 400, x: transitionDirection * -120, filter: "blur(10px)" }}
            transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Installation room={activeRoom} />
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {activeRoom === 0 && <IntroPlacard key="intro" />}
        {activeRoom > 0 && activeRoom < 5 && <ExhibitPlacard key={activeRoom} exhibit={exhibits[activeRoom - 1]} />}
        {activeRoom === 5 && <CuratorPlacard key="curator" />}
      </AnimatePresence>

      <nav className="floor-map" aria-label="Exhibition rooms">
        <button type="button" onClick={() => goTo(activeRoom - 1)} disabled={activeRoom === 0} aria-label="Previous room"><ArrowLeft /></button>
        <div>
          {rooms.map((room, index) => (
            <button key={room} type="button" onClick={() => goTo(index)} className={index === activeRoom ? "active" : ""}>
              <i>{String(index).padStart(2, "0")}</i><span>{room}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => goTo(activeRoom + 1)} disabled={activeRoom === rooms.length - 1} aria-label="Next room"><ArrowRight /></button>
      </nav>

      <div className="gallery-hint">SCROLL / ARROWS TO WALK <span>→</span></div>
    </main>
  );
}
